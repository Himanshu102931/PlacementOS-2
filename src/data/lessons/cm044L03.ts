import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM044_L03: LessonDefinition = {
  metadata: {
    id: 'CM-044-L03',
    moduleId: 'CM-044',
    moduleTitle: 'HTTP communication',
    competencyId: 'CS-06',
    competencyTitle: 'Trace HTTP request-response cycles, methods, headers and status codes',
    title: 'Debugging HTTP Failures: Missing Resources, Malformed Payloads, and Network Errors',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-044-L01',
        title: 'HTTP Request-Response Lifecycle: Methods, Status Codes, and Headers',
        status: 'satisfied',
        detail: 'HTTP headers and wire protocol basics.',
      },
      {
        id: 'CM-044-L02',
        title: 'Selecting HTTP Methods and Status Codes: Safe, Idempotent, and REST Semantics',
        status: 'satisfied',
        detail: 'Methods and status code taxonomy.',
      },
    ],
    learningObjectives: [
      'Differentiate true network-layer failures (DNS, TLS, connection refused) from application-layer HTTP status errors (404, 500).',
      'Explain why fetch() promises do NOT reject on 404 or 500 status codes, and check response.ok defensively.',
      'Diagnose the classic SyntaxError: Unexpected token < in JSON caused by HTML error pages from reverse proxies.',
      'Inspect Content-Type response headers before attempting JSON deserialization.',
      'Use browser Network DevTools to inspect request payloads, response headers, and timing waterfalls.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm044l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-044-L03',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-09',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'WHATWG Fetch Standard: Response Objects and Error Handling',
        url: 'https://fetch.spec.whatwg.org/#concept-response',
        note: 'Authoritative specification for response.ok, network error promise rejections, and body parsing.',
      },
      {
        title: 'Chrome DevTools: Inspect Network Activity',
        url: 'https://developer.chrome.com/docs/devtools/network',
        note: 'Official guide to analyzing HTTP headers, response bodies, and network timing.',
      },
    ],
  },

  epigraph: {
    quote: 'A 500 Internal Server Error is not a network error; it is a successful network conversation about a failed program. Know the difference between the wire and the application.',
    citation: 'Systems Networking Maxim',
  },

  why: {
    context:
      'When an API request fails, beginners often write code that blindly calls `res.json()`, leading to a crash: `SyntaxError: Unexpected token \'<\', "<!DOCTYPE "... is not valid JSON`. Furthermore, many developers wrap `fetch()` in a `try/catch` block and wonder why a `404 Not Found` or `500 Server Error` was never caught by `catch`.',
    importance:
      'Understanding the boundary between low-level network failures and HTTP status responses is essential for building resilient web applications with informative user error states.',
    successCriteria: [
      'Explain why `fetch()` only rejects on network failures and how to handle `res.ok === false`.',
      'Diagnose why reverse proxies like Nginx or Cloudflare return HTML pages on 502/504 errors.',
      'Write a robust fetch wrapper that checks HTTP status, inspects Content-Type, and surfaces clean diagnostic errors.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic JavaScript Promises and `async/await`.',
      'HTTP status codes (200, 404, 500).',
    ],
    reassurance:
      'We trace the exact journey of a network packet from browser to server and back, showing you exactly where each error happens and how to capture it cleanly.',
  },

  sections: [
    {
      id: 'sec-network-vs-http-error',
      title: '1. Network Failures vs. HTTP Status Errors',
      lead: 'A network failure happens when no HTTP response is received; an HTTP error is a successful network exchange about a failure.',
      paragraphs: [
        'A **Network Error** occurs before an HTTP connection can complete:',
        '- DNS failure (the domain name cannot be resolved to an IP address).',
        '- TCP connection refused (the server is offline or no process is listening on the port).',
        '- TLS/SSL handshake failure (expired or invalid certificate).',
        '- CORS preflight failure or device is completely offline.',
        'In a network error, NO HTTP response exists, NO status code is returned, and JavaScript\'s `fetch()` rejects with a `TypeError: Failed to fetch`.',
        'An **HTTP Error** (`400`, `404`, `500`) is completely different: the network worked flawlessly! The packet reached the server, the server generated an HTTP response, and transmitted it back to your client. Therefore, in `fetch()`, the Promise **resolves successfully**. The response object has `res.ok === false` and `res.status === 404`.',
      ],
      keyTerms: [
        {
          term: 'Network Error',
          definition: 'A low-level connection failure occurring before an HTTP response can be received, causing client request libraries to reject.',
        },
        {
          term: 'response.ok',
          definition: 'A boolean property on WHATWG Response objects that evaluates to true if response.status is in the range 200–299, and false otherwise.',
        },
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `async function fetchUserData(userId) {
  try {
    const res = await fetch(\`/api/v1/users/\${userId}\`);

    // ❌ Common bug: forgetting to check res.ok!
    // A 404 or 500 does NOT jump to the catch block!
    if (!res.ok) {
      throw new Error(\`HTTP Error \${res.status}: \${res.statusText}\`);
    }

    return await res.json();
  } catch (err) {
    // This catches BOTH network errors (TypeError) AND our manual HTTP error
    console.error("Network or HTTP failure:", err.message);
    return null;
  }
}`,
          caption: 'Handling both network-level and HTTP status errors defensively.',
        },
      ],
    },
    {
      id: 'sec-malformed-json-html-trap',
      title: '2. The "Unexpected token <" HTML Error Trap',
      lead: 'When servers crash or reverse proxies fail, they return HTML error pages; parsing them as JSON causes a crash.',
      paragraphs: [
        'One of the most famous error messages in web development is: `SyntaxError: Unexpected token \'<\', "<!DOCTYPE "... is not valid JSON`.',
        'How does this happen? Your frontend code calls `const data = await res.json()`, expecting JSON data. However, an upstream crash (like an out-of-memory crash in Node or Python) caused the reverse proxy (Nginx, Apache, or Cloudflare) to return a `502 Bad Gateway` error page formatted in **HTML**: `<!DOCTYPE html><html><head><title>502 Bad Gateway</title>...`.',
        'Because the first character of the HTML response is `<`, Python or JavaScript\'s JSON parser immediately halts with a syntax error, completely hiding the actual 502 status code!',
        '**Defense**: Check `res.ok` first, and verify the `Content-Type` header contains `"application/json"` before calling `res.json()`.',
      ],
      codeBlocks: [
        {
          language: 'javascript',
          code: `async function safeApiCall(url) {
  const res = await fetch(url);

  // 1. Check HTTP status first:
  if (!res.ok) {
    // If server returned an error, capture text body rather than crashing on json():
    const errorBody = await res.text();
    throw new Error(\`API returned status \${res.status}: \${errorBody.slice(0, 100)}\`);
  }

  // 2. Validate Content-Type before calling json():
  const contentType = res.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    const rawText = await res.text();
    throw new TypeError(\`Expected JSON response, but received "\${contentType}": \${rawText.slice(0, 50)}\`);
  }

  return await res.json();
}`,
          caption: 'Defending against HTML proxy error responses and malformed payloads.',
        },
      ],
    },
    {
      id: 'sec-debugging-404',
      title: '3. Root Causes of 404 Not Found Errors',
      lead: 'A 404 indicates the requested URI path does not match any route handler registered on the server.',
      paragraphs: [
        'When debugging a 404 Not Found error, systematically audit these four causes:',
        '1. **URL Typos**: Misspelled path segments (`/api/v1/usres` instead of `/api/v1/users`).',
        '2. **Trailing Slash Mismatch**: Some web frameworks strictly differentiate `/users` from `/users/`. If the route is registered without a trailing slash, requesting it with a slash may return 404.',
        '3. **HTTP Method Mismatch**: If an endpoint is registered for `POST /users`, sending a `GET /users` request will return `404 Not Found` (or `405 Method Not Allowed`).',
        '4. **Missing Route Parameters**: Calling `/users/undefined` because a client variable was not initialized before constructing the request URL.',
      ],
      callout: {
        type: 'tip',
        title: 'Check the Network Tab Request URL',
        content:
          'Open DevTools Network tab. Look at the literal Request URL sent over the wire. Frequently, you will spot an accidental string like "http://localhost:5173/api/undefined" or a double slash "//api//users".',
      },
    },
    {
      id: 'sec-client-vs-server-responsibility',
      title: '4. Triage Protocol: Who is Responsible? (4xx vs 5xx)',
      lead: 'The status code family immediately directs investigation to either frontend code or backend systems.',
      paragraphs: [
        '- **4xx (Client Responsibility)**: The issue is in the frontend or API caller. Check request parameters, headers, authentication tokens, and request body JSON validity.',
        '- **5xx (Server Responsibility)**: The issue is in the backend, database, or network proxy. Check backend application logs, server exception stack traces, database connectivity, and reverse proxy timeouts.',
        'Never write frontend workarounds for 5xx errors; 5xx errors indicate a backend bug that must be fixed on the server.',
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm044-l03-devtools-inspection',
      title: 'Diagnosing a Failed Authentication API Request',
      context: 'Users report that clicking login shows an infinite loading spinner.',
      scenario: 'Open DevTools Network tab and trace the POST /api/v1/login transaction.',
      steps: [
        {
          stepNumber: 1,
          title: 'Inspect the status code in the Network panel',
          action: 'Filter by Fetch/XHR and locate login request',
          explanation: 'The request is highlighted in red with status (failed) or status 400.',
          codeOrStructure: 'DevTools Network -> /api/v1/login -> Status: 400 Bad Request',
          expectedOutcome: 'Confirmed client-side bad request',
        },
        {
          stepNumber: 2,
          title: 'Inspect the Request Payload',
          action: 'Click "Payload" tab in DevTools',
          explanation: 'Verify what JSON the frontend actually sent.',
          codeOrStructure: '{"user": "alice", "pass": undefined}',
          expectedOutcome: 'Found bug: frontend sent "pass": undefined, which serialized as invalid or omitted JSON',
        },
        {
          stepNumber: 3,
          title: 'Inspect the Response Body',
          action: 'Click "Response" tab to read the server error detail',
          explanation: 'Server returned {"error": "Missing required field \'password\'"}.',
          codeOrStructure: '{"error": "Missing required field \'password\'"}',
          expectedOutcome: 'Root cause identified: field name mismatch (pass vs password)',
        },
      ],
      takeaway: 'Inspecting the exact Payload and Response tabs in DevTools reveals payload mismatches in seconds.',
    },

  misconceptions: [
    {
      id: 'misc-cm044-l03-fetch-rejects-on-404',
      misconception: 'If a server returns a 404 or 500 status code, fetch() will reject and trigger the catch block.',
      reality: 'fetch() resolves normally on any HTTP response (including 404 and 500). It only rejects on true network failures (e.g. offline, DNS failure, CORS block).',
      whyItMatters: 'Assuming fetch() catches 404s leads to broken error handling and unhandled promise states.',
    },
    {
      id: 'misc-cm044-l03-unexpected-token-is-json-bug',
      misconception: 'SyntaxError: Unexpected token < means my JSON has a typo on line 1.',
      reality: 'It almost always means the server returned an HTML error page (starting with <!DOCTYPE) instead of JSON.',
      whyItMatters: 'Searching your JSON for typos when the server sent HTML wastes hours; check the Network response tab to see the HTML page.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm044-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: fetch() Promise Rejection Semantics',
    prompt:
      'Consider the following JavaScript code making an API request:\n\n```javascript\nasync function loadDashboard() {\n  try {\n    const response = await fetch("https://api.example.com/reports");\n    console.log("Stage 1");\n    const data = await response.json();\n    console.log("Stage 2");\n  } catch (err) {\n    console.log("Stage 3 (Error)");\n  }\n}\n```\n\nIf the server is running normally but `/reports` does not exist, returning `404 Not Found` with a JSON body `{"error": "Not Found"}`, what gets printed to the console?',
    options: [
      {
        id: 'opt-a',
        text: '`"Stage 1"` followed by `"Stage 2"`, because `fetch()` resolves normally on a 404 status, and `response.json()` successfully parses the JSON error body.',
        isCorrect: true,
        explanation:
          'Correct! In the WHATWG Fetch API, a 404 status is a successful HTTP exchange, so the Promise resolves and prints "Stage 1". Because the server returned a valid JSON body, `response.json()` also resolves and prints "Stage 2". It NEVER jumps to the catch block unless you explicitly check `if (!response.ok) throw ...`.',
      },
      {
        id: 'opt-b',
        text: '`"Stage 3 (Error)"`, because 404 status codes automatically reject the fetch Promise.',
        isCorrect: false,
        explanation: 'Incorrect: fetch() only rejects on true network failures, never on HTTP 4xx or 5xx status codes.',
      },
      {
        id: 'opt-c',
        text: '`"Stage 1"` followed by `"Stage 3 (Error)"` because response.json() refuses to parse 404 responses.',
        isCorrect: false,
        explanation: 'Incorrect: response.json() parses any valid JSON string regardless of the HTTP status code.',
      },
      {
        id: 'opt-d',
        text: 'Nothing is printed because 404 halts JavaScript execution.',
        isCorrect: false,
        explanation: 'Incorrect: HTTP status codes do not halt JavaScript execution.',
      },
    ],
    hint: 'Does fetch() reject on 404? And can response.json() parse a valid JSON error body?',
    evidenceNote: 'Checks precise understanding of fetch() resolution vs rejection semantics on 4xx status codes.',
    version: '1.0.0',
    answerKeyRevision: 'cm044l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm044-l03',
    title: 'Independent Practice: Robust Fetch Client Wrapper',
    scenario:
      'You are building a production API client wrapper `requestJson(url)`. It must:\n1. Catch network failures (e.g. offline, DNS failure) and throw an informative error.\n2. Check `response.ok`; if false, read the response as text and throw `Error(`HTTP ${status}: ${text}`)`.\n3. Verify `Content-Type` includes `"application/json"`; if not, throw `TypeError(`Expected JSON, got ${contentType}`)`.\n4. If all checks pass, parse and return the JSON data.',
    prompt:
      'Which implementation correctly satisfies all four defensive requirements?',
    options: [
      {
        id: 'p-opt-a',
        text: '```javascript\nasync function requestJson(url) {\n  let response;\n  try {\n    response = await fetch(url);\n  } catch (netErr) {\n    throw new Error(`Network failure connecting to ${url}: ${netErr.message}`);\n  }\n\n  if (!response.ok) {\n    const errText = await response.text();\n    throw new Error(`HTTP ${response.status}: ${errText}`);\n  }\n\n  const contentType = response.headers.get("content-type") || "";\n  if (!contentType.includes("application/json")) {\n    throw new TypeError(`Expected JSON, got ${contentType}`);\n  }\n\n  return await response.json();\n}\n```',
        isCorrect: true,
        explanation:
          'Correct! (1) Catches true network fetch rejections and labels them. (2) Checks response.ok, reads body as text (preventing JSON parse crashes), and throws with HTTP status. (3) Verifies Content-Type before calling .json(). (4) Returns parsed JSON safely.',
      },
      {
        id: 'p-opt-b',
        text: '```javascript\nasync function requestJson(url) {\n  const res = await fetch(url);\n  return await res.json();\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Crashes on network failures, ignores 4xx/5xx status codes, and crashes with "Unexpected token <" if the server returns HTML.',
      },
      {
        id: 'p-opt-c',
        text: '```javascript\nasync function requestJson(url) {\n  try {\n    const res = await fetch(url);\n    return await res.json();\n  } catch {\n    return null;\n  }\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Silently swallows all errors, returns null without diagnostic details, and ignores response.ok.',
      },
      {
        id: 'p-opt-d',
        text: '```javascript\nasync function requestJson(url) {\n  const res = await fetch(url);\n  if (res.status === 404) return [];\n  return res.json();\n}\n```',
        isCorrect: false,
        explanation: 'Incorrect: Only handles 404, ignores all 5xx server errors, ignores network failures, and does not validate Content-Type.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Separates network-level fetch Promise rejection from application HTTP status verification.',
        'Checks response.ok and reads error payloads safely as text.',
        'Validates Content-Type header before invoking .json() to avoid HTML syntax parse crashes.',
        'Returns deserialized JSON cleanly on successful responses.',
      ],
      evidenceMethod: 'API client wrapper code selection and error tier differentiation audit',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies defensive API client implementation across all failure modes.',
  },

  recap: {
    summaryPoints: [
      'A network error occurs before an HTTP connection is established; fetch() rejects with TypeError.',
      'An HTTP error (404, 500) is a completed network request; fetch() resolves with response.ok === false.',
      'SyntaxError: Unexpected token < happens when an HTML error page is passed to response.json().',
      'Always check response.ok and inspect the Content-Type header before calling .json().',
      'Use DevTools Network tab to inspect the literal Request URL, Payload, and Response tabs.',
    ],
    deliberatePracticePrompt:
      'In a browser console, execute `fetch("https://httpstat.us/502")`. Observe that the Promise resolves. Inspect `res.ok`, `res.status`, and `await res.text()`. Notice why calling `res.json()` would have crashed.',
    nextSuggestedOutcome: {
      id: 'CM-045-L01',
      title: 'Model tables, keys and row grain',
      status: 'Planned Outcome',
    },
  },
}
