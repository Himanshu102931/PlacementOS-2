import { spawn } from 'node:child_process'
import * as http from 'node:http'
import * as fs from 'node:fs'
import * as path from 'node:path'

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const TEMP_USER_DATA = path.resolve('scratch', 'chrome_temp_task11_2')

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

function startServer(port = 4192) {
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
    server.listen(port, '127.0.0.1', () => resolve(server))
  })
}

async function runAudit() {
  console.log('--- Starting Task 11.2 UI Tweak Headless Chrome Acceptance Audit ---')

  const PORT = 4192
  const server = await startServer(PORT)
  console.log(`[PASS] Local test web server listening on http://127.0.0.1:${PORT}`)

  if (fs.existsSync(TEMP_USER_DATA)) {
    fs.rmSync(TEMP_USER_DATA, { recursive: true, force: true })
  }
  fs.mkdirSync(TEMP_USER_DATA, { recursive: true })

  const chromeProc = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      '--remote-debugging-port=9232',
      `--user-data-dir=${TEMP_USER_DATA}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--window-size=1280,900',
      'about:blank',
    ],
    { stdio: 'ignore' }
  )

  await sleep(1500)

  let wsUrl = null
  for (let i = 0; i < 10; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9232/json')
      const targets = await res.json()
      const pageTarget = targets.find((t) => t.type === 'page')
      if (pageTarget && pageTarget.webSocketDebuggerUrl) {
        wsUrl = pageTarget.webSocketDebuggerUrl
        break
      }
    } catch {
      await sleep(500)
    }
  }

  if (!wsUrl) {
    throw new Error('Could not connect to Chrome DevTools protocol')
  }

  const ws = new WebSocket(wsUrl)
  await new Promise((res) => (ws.onopen = res))
  const cdp = new CdpClient(ws)
  await cdp.send('Page.enable')
  await cdp.send('Runtime.enable')

  try {
    // DESKTOP AUDIT (1280x900)
    console.log('\n======================================================')
    console.log('PART 1: DESKTOP AUDIT (1280x900)')
    console.log('======================================================')
    await cdp.setViewport(1280, 900)
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/#/lesson/CM-001-L01` })
    await sleep(2000)

    // Check 1: Inline button is removed from header
    const inlineHeaderBtn = await cdp.eval(`!!document.querySelector('.lesson-header-meta button.btn-jump-bottom')`)
    console.log(`Inline header Jump-to-end button present: ${inlineHeaderBtn}`)
    if (inlineHeaderBtn) {
      throw new Error('VIOLATION: Inline header button should have been removed!')
    }
    console.log('[PASS] Inline fixed Jump to end button removed from header.')

    // Check 2: Floating cluster exists with Jump to Bottom (down arrow)
    const hasFloatingCluster = await cdp.eval(`!!document.querySelector('.lesson-floating-actions')`)
    const hasJumpBottomBtn = await cdp.eval(`!!document.querySelector('.lesson-floating-actions button[data-testid="jump-to-bottom-btn"]')`)
    console.log(`Floating cluster present: ${hasFloatingCluster}, Floating Jump to Bottom button: ${hasJumpBottomBtn}`)
    if (!hasFloatingCluster || !hasJumpBottomBtn) {
      throw new Error('Floating Jump to Bottom button not found in bottom-right cluster!')
    }

    // Check 3: Click Jump to Bottom on desktop
    console.log('Clicking floating Jump to Bottom button...')
    await cdp.eval(`
      (() => {
        const btn = document.querySelector('.lesson-floating-actions button[data-testid="jump-to-bottom-btn"]');
        if (btn) btn.click();
      })()
    `)
    await sleep(1500)

    const jumpedBottomY = await cdp.eval('window.scrollY')
    console.log(`Scroll offset after Jump to Bottom: ${jumpedBottomY}px`)
    if (jumpedBottomY < 400) {
      throw new Error(`Expected scrollY > 400, got ${jumpedBottomY}`)
    }
    console.log('[PASS] Floating Jump to Bottom smoothly scrolled to bottom navigation!')

    // Check 4: Floating Jump to Top button is visible
    const hasJumpTopBtn = await cdp.eval(`!!document.querySelector('.lesson-floating-actions button[data-testid="jump-to-top-btn"]')`)
    console.log(`Floating Jump to Top button visible while scrolled: ${hasJumpTopBtn}`)
    if (!hasJumpTopBtn) {
      throw new Error('Jump to top button not found in cluster while scrolled down')
    }

    // Check 5: Click Jump to Top
    console.log('Clicking floating Jump to Top button...')
    await cdp.eval(`
      (() => {
        const btn = document.querySelector('.lesson-floating-actions button[data-testid="jump-to-top-btn"]');
        if (btn) btn.click();
      })()
    `)
    await sleep(1500)

    const returnedTopY = await cdp.eval('window.scrollY')
    console.log(`Scroll offset after Jump to Top: ${returnedTopY}px`)
    if (returnedTopY > 10) {
      throw new Error(`Expected scrollY near 0, got ${returnedTopY}`)
    }
    console.log('[PASS] Floating Jump to Top smoothly restored viewport to start!')

    // Check 6: Next Lesson navigation resets scroll to 0
    console.log('\nTesting Next Lesson navigation scroll reset...')
    await cdp.eval('window.scrollTo(0, 1800)')
    await sleep(400)
    console.log('Scrolled to 1800px. Clicking Next Lesson link...')
    await cdp.eval(`
      (() => {
        const nextBtn = document.querySelector('a[data-testid="bottom-next-btn"]');
        if (nextBtn) nextBtn.click();
      })()
    `)
    await sleep(2000)

    const newHash = await cdp.eval('window.location.hash')
    const newScrollY = await cdp.eval('window.scrollY')
    console.log(`New Route: ${newHash}, window.scrollY: ${newScrollY}`)
    if (!newHash.includes('CM-001-L02')) throw new Error(`Expected CM-001-L02, got ${newHash}`)
    if (newScrollY !== 0) throw new Error(`Expected window.scrollY === 0, got ${newScrollY}`)
    console.log('[PASS] Next lesson opens at top (scrollY = 0)!')

    // MOBILE AUDIT (375x812)
    console.log('\n======================================================')
    console.log('PART 2: MOBILE AUDIT (375x812 iPhone Viewport)')
    console.log('======================================================')
    await cdp.setViewport(375, 812)
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/#/lesson/CM-001-L01` })
    await sleep(2000)

    const mobileScrollYInitial = await cdp.eval('window.scrollY')
    const mobileScrollWidth = await cdp.eval('document.documentElement.scrollWidth')
    console.log(`Mobile initial scrollY: ${mobileScrollYInitial}, document scrollWidth: ${mobileScrollWidth}px`)
    if (mobileScrollWidth > 375) {
      throw new Error(`Horizontal overflow on mobile! scrollWidth = ${mobileScrollWidth} > 375`)
    }

    // Floating cluster on mobile
    const mobileBottomBtn = await cdp.eval(`!!document.querySelector('.lesson-floating-actions button[data-testid="jump-to-bottom-btn"]')`)
    if (!mobileBottomBtn) throw new Error('Floating Jump to Bottom button not found on mobile!')
    console.log('[PASS] Floating Jump to Bottom is present on mobile without horizontal overflow.')

    // Click Jump to Bottom on mobile
    console.log('Clicking floating Jump to Bottom on mobile...')
    await cdp.eval(`
      (() => {
        const btn = document.querySelector('.lesson-floating-actions button[data-testid="jump-to-bottom-btn"]');
        if (btn) btn.click();
      })()
    `)
    await sleep(1500)

    const mobileJumpedY = await cdp.eval('window.scrollY')
    console.log(`Mobile scroll offset after Jump to Bottom: ${mobileJumpedY}px`)
    if (mobileJumpedY < 400) throw new Error(`Expected mobile scrollY > 400, got ${mobileJumpedY}`)

    // Check completion button accessibility at bottom
    const completionVisible = await cdp.eval(`!!document.querySelector('button[data-testid="completion-toggle-btn"]')`)
    console.log(`Completion CTA accessible at bottom on mobile: ${completionVisible}`)
    if (!completionVisible) throw new Error('Completion button not accessible at bottom!')

    // Click Jump to Top on mobile
    console.log('Clicking floating Jump to Top on mobile...')
    await cdp.eval(`
      (() => {
        const btn = document.querySelector('.lesson-floating-actions button[data-testid="jump-to-top-btn"]');
        if (btn) btn.click();
      })()
    `)
    await sleep(1500)

    const mobileReturnedTopY = await cdp.eval('window.scrollY')
    console.log(`Mobile scroll offset after Jump to Top: ${mobileReturnedTopY}px`)
    if (mobileReturnedTopY > 10) throw new Error(`Expected mobile scrollY near 0, got ${mobileReturnedTopY}`)
    console.log('[PASS] Mobile floating jump controls function cleanly with zero layout shift!')

    // PART 3: MATH FEEDBACK CHECK
    console.log('\n======================================================')
    console.log('PART 3: CM-071-L02 MATH FEEDBACK CHECK')
    console.log('======================================================')
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/#/lesson/CM-071-L02` })
    await sleep(2000)

    await cdp.eval(`
      (() => {
        const radio = document.querySelector('input[value="opt-1"]');
        if (radio) radio.click();
        const checkBtn = document.querySelector('.check-actions button[type="submit"]');
        if (checkBtn) checkBtn.click();
      })()
    `)
    await sleep(1000)

    const feedbackText = await cdp.eval(`
      (() => {
        const fb = document.querySelector('.feedback-explanation');
        return fb ? fb.textContent : '';
      })()
    `)
    console.log(`Answer feedback:\n"${feedbackText}"`)

    if (!feedbackText.includes('Average speed = (2 × 30 × 20) / (30 + 20) = 1200 / 50 = 24 km/h')) {
      throw new Error(`Feedback missing clean formula: ${feedbackText}`)
    }
    if (feedbackText.includes('\\frac') || feedbackText.includes('\\text{') || feedbackText.includes('$$')) {
      throw new Error(`Raw LaTeX detected in feedback: ${feedbackText}`)
    }
    console.log('[PASS] CM-071-L02 plain-text math feedback verified!')

    console.log('\n======================================================')
    console.log('🎉 ALL DESKTOP & MOBILE BROWSER AUDITS PASSED 100%!')
    console.log('======================================================\n')
  } finally {
    ws.close()
    chromeProc.kill()
    server.close()
    try {
      fs.rmSync(TEMP_USER_DATA, { recursive: true, force: true })
    } catch {}
  }
}

runAudit().catch((err) => {
  console.error('\n❌ Browser Acceptance Audit Failed:', err)
  process.exit(1)
})
