import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM044_L01: LessonDefinition = {
  metadata: {
    id: 'CM-044-L01',
    moduleId: 'CM-044',
    moduleTitle: 'HTTP communication',
    competencyId: 'CS-06',
    competencyTitle: 'Trace HTTP request-response cycles, methods, headers and status codes',
    title: 'HTTP Request-Response Lifecycle: Methods, Status Codes, and Headers',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-043-L03',
        title: 'Network Ports, Packet Routing, and HTTPS Security Foundations',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Deconstruct the exact textual wire format of an HTTP/1.1 request and response.',
      'Differentiate standard HTTP methods (GET, POST, PUT, DELETE, PATCH) by safety and idempotence.',
      'Interpret core HTTP status code categories (2xx, 3xx, 4xx, 5xx) and common response codes.',
      'Explain the purpose of fundamental request and response headers (Host, Content-Type, Authorization, Set-Cookie).',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm044l01-v2',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'RFC 9110 — HTTP Semantics (IETF Standard)',
        url: 'https://datatracker.ietf.org/doc/html/rfc9110',
        note: 'The authoritative current standard for HTTP methods, status codes, and header fields.',
      },
      {
        title: 'MDN Web Docs — An overview of HTTP',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
        note: 'Comprehensive developer documentation of request-response lifecycles and caching.',
      },
    ],
  },

  why: {
    context:
      'The World Wide Web, RESTful microservices, and mobile app APIs all communicate using the Hypertext Transfer Protocol (HTTP). When a browser renders a web page or an app submits a form, plain text messages flow over network sockets.',
    importance:
      'Understanding the anatomy of HTTP requests and responses allows developers to debug API integrations, design clean REST interfaces, handle authentication cookies, and correctly interpret server error codes without guessing.',
    successCriteria: [
      'Parse an HTTP raw request string into Method, Request-URI, HTTP-Version, Headers, and Body.',
      'Identify whether a method is safe (no side effects) and idempotent (repeatable with identical outcome).',
      'Distinguish client-side errors (400, 401, 403, 404) from server-side crashes (500, 502, 503, 504).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of TCP socket streams and port 80/443 (from CM-043-L02 and CM-043-L03).',
      'Basic familiarity with client-server interactions.',
    ],
    reassurance:
      'At its core, HTTP/1.1 is just plain human-readable ASCII text separated by newlines (`\\r\\n`). Seeing the raw text makes the entire web feel simple and transparent.',
  },

  sections: [
    {
      id: 'sec-request-format',
      title: '1. The Anatomical Wire Format of an HTTP Request',
      paragraphs: [
        'An HTTP request consists of three distinct parts separated by carriage-return line-feeds (`\\r\\n`):',
        '1. The Request Line: Contains the HTTP Method, the target URI path, and the protocol version (e.g., `GET /index.html HTTP/1.1`).',
        '2. Request Headers: Key-value metadata pairs providing context (e.g., `Host: api.example.com`, `Accept: application/json`, `User-Agent: Mozilla/5.0`). In HTTP/1.1, the `Host` header is mandatory.',
        '3. Empty Line (`\\r\\n\\r\\n`): Signals the end of the header block.',
        '4. Optional Message Body: Contains binary or textual payload data (such as JSON, form data, or file uploads), primarily used in POST, PUT, and PATCH requests.',
      ],
      keyTerms: [
        {
          term: 'Safe Method',
          definition:
            'An HTTP method that does not modify server state (e.g. GET, HEAD, OPTIONS). Safe methods can be pre-fetched or cached without side effects.',
        },
        {
          term: 'Idempotent Method',
          definition:
            'An HTTP method where executing the identical request multiple times produces the exact same server state as executing it once (e.g. GET, PUT, DELETE).',
        },
      ],
      callout: {
        type: 'note',
        title: 'Safety vs. Idempotence',
        content:
          '• GET is both safe and idempotent (reading data changes nothing).\n• PUT and DELETE are idempotent but NOT safe (they modify state, but repeating the request leaves state unchanged).\n• POST is neither safe nor idempotent (repeating POST `/pay` charges your credit card multiple times!).',
      },
    },
    {
      id: 'sec-response-and-status',
      title: '2. The HTTP Response and Status Code Hierarchy',
      paragraphs: [
        'An HTTP server replies with a structured response consisting of a Status Line, Response Headers, an empty line, and the Response Body.',
        'The status code is a 3-digit integer categorized by its hundreds digit:',
        '• 1xx (Informational): Request received, continuing process (e.g., 101 Switching Protocols for WebSockets).',
        '• 2xx (Success): Action successfully received and accepted (e.g., 200 OK, 201 Created, 204 No Content).',
        '• 3xx (Redirection): Further action must be taken to complete request (e.g., 301 Moved Permanently, 304 Not Modified for caching).',
        '• 4xx (Client Error): The request contains bad syntax or cannot be fulfilled (e.g., 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests).',
        '• 5xx (Server Error): The server failed to fulfill an apparently valid request (e.g., 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout).',
      ],
      codeBlocks: [
        {
          language: 'http',
          caption: 'Raw Textual Wire Format of a GET Request and 200 OK Response',
          code: `--- Client Request ---
GET /api/v1/profile HTTP/1.1\r\n
Host: example.com\r\n
User-Agent: MyApp/1.0\r\n
Accept: application/json\r\n
Authorization: Bearer secret_token_123\r\n
\r\n

--- Server Response ---
HTTP/1.1 200 OK\r\n
Date: Wed, 04 Nov 2026 14:00:00 GMT\r\n
Content-Type: application/json; charset=utf-8\r\n
Content-Length: 48\r\n
Cache-Control: private, max-age=60\r\n
\r\n
{"user_id": 42, "username": "alex", "tier": "pro"}`,
        },
      ],
    },
    {
      id: 'sec-headers-and-cookies',
      title: '3. Essential Headers: Content-Type, Cookies, and Caching',
      paragraphs: [
        'Headers govern how clients and servers interpret data and maintain state across inherently stateless HTTP requests:',
        '• `Content-Type`: Tells the receiver how to parse the body (e.g., `application/json`, `text/html`, `multipart/form-data`).',
        '• `Set-Cookie` & `Cookie`: Allows the server to store a session identifier in the browser (`Set-Cookie: session_id=xyz; HttpOnly; Secure`). The browser automatically sends this cookie back on future requests, enabling stateful login sessions.',
        '• `Cache-Control`: Controls intermediate proxies and browser caches (`no-store` forbids caching; `max-age=3600` caches for 1 hour).',
      ],
      callout: {
        type: 'warning',
        title: '401 Unauthorized vs. 403 Forbidden',
        content:
          '• 401 Unauthorized actually means "Unauthenticated": the server does not know who you are (missing or invalid credentials).\n• 403 Forbidden means "Authenticated, but no permission": the server knows who you are, but you do not have permission to view that resource.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-http2-binary',
      number: '1.1',
      title: 'HTTP/2 and HTTP/3 Protocol Evolution',
      content:
        'While HTTP/1.1 transmits plaintext ASCII headers and suffers from application-layer head-of-line blocking on sequential requests over a single TCP connection, HTTP/2 introduced a binary framing layer with bidirectional stream multiplexing and HPACK header compression. HTTP/3 further evolves this by running over QUIC (built on UDP), eliminating transport-layer TCP head-of-line blocking (packet loss on one stream does not stall independent parallel streams) while supporting 0-RTT handshakes and seamless connection migration. Across HTTP/1.1, HTTP/2, and HTTP/3, the core application semantics (methods, status codes, headers, and URI structures) remain invariant.',
    },
  ],

  diagram: {
    id: 'diag-http-wire-format',
    title: 'Anatomy of HTTP/1.1 Request and Response Wire Format',
    caption: 'Plaintext lines terminated by CRLF (\\r\\n), with an empty line separating headers from body.',
    type: 'ascii-flow',
    asciiArt: `
  === HTTP REQUEST ===                            === HTTP RESPONSE ===
┌─────────────────────────────────┐             ┌─────────────────────────────────┐
│ POST /login HTTP/1.1            │ ◄─ Request  │ HTTP/1.1 200 OK                 │ ◄─ Status Line
├─────────────────────────────────┤    Line     ├─────────────────────────────────┤
│ Host: auth.example.com          │             │ Content-Type: application/json  │
│ Content-Type: application/json  │ ◄─ Headers  │ Set-Cookie: session=xyz; Secure │ ◄─ Headers
│ Content-Length: 32              │             │ Content-Length: 22              │
├─────────────────────────────────┤             ├─────────────────────────────────┤
│ [Empty Line: \\r\\n]             │             │ [Empty Line: \\r\\n]             │
├─────────────────────────────────┤             ├─────────────────────────────────┤
│ {"user":"himanshu","pass":"x"}  │ ◄─ Body     │ {"status": "authenticated"}     │ ◄─ Body
└─────────────────────────────────┘             └─────────────────────────────────┘
`,
  },

  workedExample: {
    id: 'we-trace-api-fetch',
    title: 'Tracing an End-to-End API Request and Response',
    context: 'A single-page application issues a `fetch("/api/cart")` call.',
    scenario:
      'We trace the HTTP exchange from client transmission through server response evaluation.',
    steps: [
      {
        stepNumber: 1,
        title: 'Client Transmits Request',
        action: 'Browser sends formatted ASCII request over established TLS socket.',
        codeOrStructure: `GET /api/cart HTTP/1.1\\r\\nHost: store.com\\r\\nCookie: sid=abc123\\r\\nAccept: application/json\\r\\n\\r\\n`,
        explanation: 'The request line specifies GET; the Cookie header transmits the session token.',
        expectedOutcome: 'Server receives and parses request headers.',
      },
      {
        stepNumber: 2,
        title: 'Server Validates Session and Responds',
        action: 'Server checks database for session `abc123` and returns cart items.',
        codeOrStructure: `HTTP/1.1 200 OK\\r\\nContent-Type: application/json\\r\\nContent-Length: 28\\r\\n\\r\\n{"item_count": 2, "total": 45}`,
        explanation: 'Status line 200 indicates success; body contains JSON data.',
        expectedOutcome: 'Client JavaScript unpacks JSON payload and updates UI.',
      },
    ],
    takeaway: 'HTTP is a stateless request-response protocol; state is maintained via explicit headers like Cookies.',
  },

  misconceptions: [
    {
      id: 'misc-get-body',
      misconception: 'GET requests should include a JSON request body to pass search filters.',
      reality:
        'While not strictly forbidden by ancient specs, RFC 9110 states that a request body on a GET has no defined semantics. Many proxies, caching engines, and firewalls discard GET bodies entirely.',
      whyItMatters:
        'Always pass GET parameters in the query string (`/search?q=laptop`), never in a request body.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm044-l01',
    type: 'multiple-choice',
    title: 'Guided Check: Understanding HTTP Status Codes',
    prompt:
      'A client submits an order to an API, but the database behind the API gateway crashed and failed to respond within the gateway\'s timeout threshold. Which HTTP status code should the gateway return?',
    options: [
      {
        id: 'opt-a',
        text: '504 Gateway Timeout',
        isCorrect: true,
        explanation:
          'Correct! 504 indicates that an intermediate gateway or reverse proxy did not receive a timely response from the upstream backend server.',
      },
      {
        id: 'opt-b',
        text: '404 Not Found',
        isCorrect: false,
        explanation: '404 indicates the requested URL endpoint does not exist, which is a client-side route error.',
      },
      {
        id: 'opt-c',
        text: '400 Bad Request',
        isCorrect: false,
        explanation: '400 indicates the client sent invalid syntax or malformed JSON.',
      },
    ],
    evidenceNote: 'Verifies identification of server gateway timeout error code 504.',
  },

  independentPractice: {
    id: 'prac-cm044-l01',
    title: 'Evaluating HTTP Method Idempotence',
    scenario:
      'A flaky mobile network causes a user\'s phone to submit the same HTTP request three times in rapid succession.',
    prompt:
      'For which of the following HTTP requests will repeating the request three times produce an IDENTICAL server state as executing it once (Idempotent)?',
    options: [
      {
        id: 'opt-1',
        text: '`PUT /users/42` with body `{"email": "new@example.com"}`',
        isCorrect: true,
        explanation:
          'Correct! PUT is idempotent: overwriting user 42\'s email to `new@example.com` once or ten times leaves the user with that exact email address.',
      },
      {
        id: 'opt-2',
        text: '`POST /users/42/charge` with body `{"amount": 50}`',
        isCorrect: false,
        explanation: 'POST is NOT idempotent: repeating it charges the user three times ($150 total).',
      },
      {
        id: 'opt-3',
        text: '`POST /messages` with body `{"text": "Hello"}`',
        isCorrect: false,
        explanation: 'POST creates a new message each time, resulting in three duplicate messages.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly defines and identifies idempotent HTTP operations.',
        'Distinguishes idempotent updates (PUT) from non-idempotent creations/actions (POST).',
      ],
      evidenceMethod: 'API design and idempotence classification.',
      targetDepth: 'Web protocols, REST API design, and network reliability.',
    },
    evidenceNote: 'Candidate correctly identifies idempotent PUT request behavior.',
  },

  recap: {
    summaryPoints: [
      'HTTP requests and responses follow a strict ASCII line-oriented structure separated by CRLF.',
      'Methods define intent: GET is safe; PUT/DELETE are idempotent; POST is neither.',
      'Status codes communicate outcome: 2xx (Success), 3xx (Redirect), 4xx (Client Error), 5xx (Server Error).',
      'Headers convey metadata including media types, credentials, cookies, and cache lifetimes.',
    ],
    deliberatePracticePrompt:
      'Open your browser Developer Tools (Network tab) and inspect the raw request and response headers for any web page you load.',
    nextSuggestedOutcome: {
      id: 'CM-058-L03',
      title: 'Fix common off-by-one binary-search variants',
      status: 'Planned Lesson',
    },
  },
}
