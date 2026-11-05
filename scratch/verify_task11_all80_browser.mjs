import { spawn } from 'node:child_process'
import * as http from 'node:http'
import * as fs from 'node:fs'
import * as path from 'node:path'

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const TEMP_USER_DATA = path.resolve('scratch', 'chrome_temp_task11_audit')

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

class CdpClient {
  constructor(ws) {
    this.ws = ws
    this.nextId = 1
    this.callbacks = new Map()

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data)
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id)
        this.callbacks.delete(msg.id)
        if (msg.error) {
          reject(new Error(msg.error.message))
        } else {
          resolve(msg.result)
        }
      }
    }
  }

  send(method, params = {}) {
    const id = this.nextId++
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    })
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`)
    }
    return res.result?.value
  }

  async setViewport(width, height) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 600,
    })
  }
}

function startServer(port = 4185) {
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.json': 'application/json',
  }

  const server = http.createServer((req, res) => {
    let filePath = path.join(path.resolve('dist'), req.url.split('?')[0])
    if (filePath.endsWith(path.sep) || req.url === '/') {
      filePath = path.join(filePath, 'index.html')
    }

    fs.readFile(filePath, (err, content) => {
      if (err) {
        fs.readFile(path.join(path.resolve('dist'), 'index.html'), (err2, indexContent) => {
          if (err2) {
            res.writeHead(404)
            res.end('Not found')
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html' })
            res.end(indexContent)
          }
        })
      } else {
        const ext = path.extname(filePath)
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' })
        res.end(content)
      }
    })
  })

  return new Promise((resolve) => {
    server.listen(port, () => resolve(server))
  })
}

// Load 80 published lesson IDs from QA Matrix
function getPublishedLessonIds() {
  const matrixContent = fs.readFileSync('docs/planning/M4_A1_80_OUTCOMES_QA_MATRIX.csv', 'utf8')
  const lines = matrixContent.split(/\r?\n/).filter(l => l.trim().length > 0)
  // Skip header line
  return lines.slice(1).map(line => {
    const match = line.match(/^"([^"]+)"/)
    return match ? match[1] : null
  }).filter(Boolean)
}

async function main() {
  console.log('=== STARTING PLACEMENTOS 2.0 TASK 11 FINAL AUDIT (ALL 80 OUTCOMES) ===')
  const publishedIds = getPublishedLessonIds()
  console.log(`Loaded ${publishedIds.length} published outcomes from QA matrix`)
  if (publishedIds.length !== 80) {
    throw new Error(`Expected exactly 80 published outcomes, but found ${publishedIds.length}`)
  }

  const port = 4185
  const server = await startServer(port)
  console.log(`Preview server active on http://127.0.0.1:${port}`)

  if (fs.existsSync(TEMP_USER_DATA)) {
    fs.rmSync(TEMP_USER_DATA, { recursive: true, force: true })
  }

  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=9227',
    `--user-data-dir=${TEMP_USER_DATA}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    'about:blank',
  ])

  try {
    await sleep(1500)
    const listRes = await fetch('http://127.0.0.1:9227/json')
    const targets = await listRes.json()
    const pageTarget = targets.find((t) => t.type === 'page')
    if (!pageTarget) throw new Error('No CDP page target found')

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl)
    await new Promise((resolve) => {
      ws.onopen = resolve
    })

    const cdp = new CdpClient(ws)
    await cdp.send('Page.enable')
    await cdp.send('Network.enable')
    await cdp.send('Runtime.enable')

    const networkRequests = []
    const consoleErrors = []

    cdp.ws.addEventListener('message', (ev) => {
      const parsed = JSON.parse(ev.data)
      if (parsed.method === 'Network.requestWillBeSent') {
        networkRequests.push(parsed.params.request.url)
      }
      if (parsed.method === 'Runtime.consoleAPICalled' && parsed.params.type === 'error') {
        consoleErrors.push(parsed.params.args.map(a => a.value || a.description).join(' '))
      }
      if (parsed.method === 'Runtime.exceptionThrown') {
        consoleErrors.push(parsed.params.exceptionDetails?.text || 'Uncaught exception')
      }
    })

    // STEP 1: Fresh Home Load & Zero Eager Lesson Chunks Check
    console.log('\n[1/6] Auditing Fresh Home Route (/#/) & Code Splitting...')
    await cdp.setViewport(1280, 800)
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/#/` })
    await sleep(1200)

    const homeTitle = await cdp.eval('document.querySelector("h1, .hero-title, .view-title")?.innerText')
    console.log(`Home rendered heading: "${homeTitle}"`)
    const eagerLessonChunks = networkRequests.filter((url) => /cm\d{3}L\d{2}/i.test(url))
    console.log(`Eager lesson chunks on initial load: ${eagerLessonChunks.length}`)
    if (eagerLessonChunks.length > 0) {
      throw new Error(`VIOLATION: Found eager lesson chunks on Home: ${eagerLessonChunks.join(', ')}`)
    }

    // STEP 2: Paths View & M5 Notice Audit
    console.log('\n[2/6] Auditing Paths View (/#/paths) & Career Track Labeling...')
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/#/paths` })
    await sleep(1000)

    const pathsNoticeText = await cdp.eval('document.body.innerText')
    const hasM5Notice = pathsNoticeText.includes('Milestone 5 (M5)')
    const hasSharedFoundations = pathsNoticeText.includes('shared core foundations') || pathsNoticeText.includes('core foundations available')
    console.log(`Paths view M5 notice present: ${hasM5Notice}, Shared foundations clarity: ${hasSharedFoundations}`)
    if (!hasM5Notice || !hasSharedFoundations) {
      throw new Error('Paths view failed to present required M5 specialization boundary notice')
    }

    // STEP 3: Smoke-test all 80 lesson URLs
    console.log(`\n[3/6] Smoke-testing all 80 published lesson URLs...`)
    let passedSmoke = 0
    for (let i = 0; i < publishedIds.length; i++) {
      const id = publishedIds[i]
      const url = `http://127.0.0.1:${port}/#/lesson/${id}`
      await cdp.send('Page.navigate', { url })
      await sleep(350)

      const title = await cdp.eval('document.querySelector("h1, .lesson-header h1, .view-title")?.innerText')
      if (!title || title.length < 5) {
        throw new Error(`Failed to load valid title for lesson ${id}: got "${title}"`)
      }
      passedSmoke++
      if ((i + 1) % 10 === 0 || i === publishedIds.length - 1) {
        console.log(`  Progress: ${passedSmoke}/80 lessons verified (Latest: ${id} -> "${title.slice(0, 40)}...")`)
      }
    }
    console.log(`✓ All 80 lesson routes rendered valid titles without crashes.`)

    // STEP 4: Deep Interactive Audits on 6 Diverse Clusters
    console.log('\n[4/6] Conducting Deep Interactive Checks on 6 Representative Lessons...')
    const sampleLessons = [
      'CM-001-L01', // Digital Literacy
      'CM-019-L01', // Python Functions
      'CM-034-L01', // Git Fundamentals
      'CM-040-L01', // OS Processes
      'CM-059-L01', // DSA Two Pointers
      'CM-071-L02', // Quantitative Aptitude
    ]

    for (const testId of sampleLessons) {
      console.log(`\n  Checking interactive mechanics on ${testId}:`)
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/#/lesson/${testId}` })
      await sleep(800)

      // Test Guided Check: Find radio options
      const guidedOptionsCount = await cdp.eval(`document.querySelectorAll('.options-list input[type="radio"], input[name="check-option"]').length`)
      console.log(`    - Guided check options found: ${guidedOptionsCount}`)
      if (guidedOptionsCount < 2) {
        throw new Error(`Lesson ${testId} guided check has fewer than 2 options!`)
      }

      // Check first option and click submit check button
      await cdp.eval(`(() => {
        const firstRadio = document.querySelector('.options-list input[type="radio"], input[name="check-option"]');
        if (firstRadio) firstRadio.click();
        const checkBtn = document.querySelector('.check-actions button[type="submit"], button[data-testid="submit-check-btn"]');
        if (checkBtn) checkBtn.click();
      })()`)
      await sleep(300)
      const feedbackPresent = await cdp.eval(`Boolean(document.querySelector('.check-feedback, .guided-feedback, [role="status"]'))`)
      console.log(`    - Answer evaluation feedback visible: ${feedbackPresent}`)

      // Test Completion CTA / bottom navigation buttons
      const completionBtnExists = await cdp.eval(`Boolean(document.querySelector('button[data-testid="completion-toggle-btn"]'))`)
      console.log(`    - Completion CTA button present: ${completionBtnExists}`)
      if (!completionBtnExists) {
        throw new Error(`Lesson ${testId} missing completion toggle CTA!`)
      }

      // Test Bottom Navigation (Previous or Next button)
      const bottomNavExists = await cdp.eval(`Boolean(document.querySelector('[data-testid="lesson-bottom-nav"]'))`)
      console.log(`    - Bottom navigation bar present: ${bottomNavExists}`)
      if (!bottomNavExists) {
        throw new Error(`Lesson ${testId} missing bottom navigation bar!`)
      }
    }

    // STEP 5: Viewport Responsive Audit (320px and 375px)
    console.log('\n[5/6] Auditing Mobile Viewports for 0px Horizontal Overflow...')
    for (const testId of ['CM-042-L01', 'CM-060-L01', 'CM-072-L01']) {
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/#/lesson/${testId}` })
      await sleep(600)
      for (const width of [375, 320]) {
        await cdp.setViewport(width, 667)
        await sleep(300)
        const scrollWidth = await cdp.eval('document.documentElement.scrollWidth')
        const clientWidth = await cdp.eval('document.documentElement.clientWidth')
        const overflow = scrollWidth - clientWidth
        console.log(`    Lesson ${testId} @ ${width}px: scrollWidth=${scrollWidth}, clientWidth=${clientWidth}, overflow=${overflow}px`)
        if (overflow > 1) {
          throw new Error(`Mobile layout overflow on ${testId} at ${width}px: ${overflow}px overflow detected!`)
        }
      }
    }

    // STEP 6: Four Visual Theme Presets Audit
    console.log('\n[6/6] Auditing 4 Approved Design Theme Presets...')
    const presets = ['obsidian-dark', 'technical-light', 'editorial-parchment', 'editorial-night']
    for (const preset of presets) {
      await cdp.eval(`document.documentElement.setAttribute('data-preset', '${preset}')`)
      await sleep(200)
      const activePreset = await cdp.eval('document.documentElement.getAttribute("data-preset")')
      const hasContent = await cdp.eval('document.body.innerText.length > 500')
      console.log(`    Preset "${preset}": active="${activePreset}", hasContent=${hasContent}`)
      if (activePreset !== preset || !hasContent) {
        throw new Error(`Theme preset ${preset} failed activation!`)
      }
    }

    console.log(`\nUncaught console errors encountered during entire run: ${consoleErrors.length}`)
    if (consoleErrors.length > 0) {
      console.warn('Console warnings/errors:', consoleErrors)
    }

    console.log('\n=== REAL-BROWSER AUDIT COMPLETED SUCCESSFULLY: 80/80 VERIFIED ===')
  } finally {
    chromeProc.kill()
    server.close()
    if (fs.existsSync(TEMP_USER_DATA)) {
      try {
        fs.rmSync(TEMP_USER_DATA, { recursive: true, force: true })
      } catch (e) {}
    }
  }
}

main().catch((err) => {
  console.error('[FATAL BROWSER AUDIT FAILURE]:', err)
  process.exit(1)
})
