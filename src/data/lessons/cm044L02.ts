import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM044_L02: LessonDefinition = {
  metadata: {
    id: 'CM-044-L02',
    moduleId: 'CM-044',
    moduleTitle: 'HTTP communication',
    competencyId: 'CS-06',
    competencyTitle: 'Trace HTTP request-response cycles, methods, headers and status codes',
    title: 'Selecting HTTP Methods and Status Codes: Safe, Idempotent, and REST Semantics',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-044-L01',
        title: 'HTTP Request-Response Lifecycle: Methods, Status Codes, and Headers',
        status: 'satisfied',
        detail: 'HTTP/1.1 wire format, headers, and request-response lifecycle.',
      },
    ],
    learningObjectives: [
      'Categorize HTTP methods (GET, POST, PUT, PATCH, DELETE) by Safety and Idempotence.',
      'Select the standard HTTP method for Create, Read, Update, and Delete (CRUD) operations.',
      'Assign precise HTTP status codes across the 2xx, 3xx, 4xx, and 5xx families.',
      'Distinguish 401 Unauthorized (unauthenticated) from 403 Forbidden (authenticated but unprivileged).',
      'Explain the semantic distinction between PUT (full replacement) and PATCH (partial modification).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm044l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-044-L02',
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
        title: 'RFC 9110: HTTP Semantics (Sections 9 & 15)',
        url: 'https://datatracker.ietf.org/doc/html/rfc9110',
        note: 'Authoritative IETF standard defining method safety, idempotence, and status code categories.',
      },
      {
        title: 'MDN Web Docs: HTTP request methods and status codes',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods',
        note: 'Comprehensive developer reference for REST method selection and response codes.',
      },
    ],
  },

  epigraph: {
    quote: 'HTTP is not just a transport protocol; it is an application-level architecture. When you misuse methods and status codes, you break caches, CDNs, proxies, and browser retry semantics.',
    citation: 'Roy Fielding, Architectural Styles and the Design of Network-based Software Architectures (2000)',
  },

  why: {
    context:
      'Beginners frequently build APIs that send every request as `GET` or `POST`, and return `200 OK` for every response—even when an error occurred (e.g. `{"status": "error", "message": "User not found"}`). This "200-OK antipattern" breaks browser caching, prevents reverse proxies from routing traffic, and makes automated client monitoring impossible.',
    importance:
      'Understanding the formal semantics of HTTP methods (safety, idempotence) and status codes (2xx, 3xx, 4xx, 5xx) allows you to design professional, scalable, and resilient RESTful APIs.',
    successCriteria: [
      'Correctly state whether GET, POST, PUT, PATCH, and DELETE are safe and/or idempotent.',
      'Differentiate between 200 OK, 201 Created, and 204 No Content for successful API responses.',
      'Select between 400, 401, 403, 404, 409, and 422 for client error scenarios.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic understanding of client-server requests and responses.',
      'URL structure (path, query parameters).',
    ],
    reassurance:
      'We organize HTTP methods and status codes into clear mathematical properties (Safe, Idempotent) and intuitive mnemonic categories so you never have to guess.',
  },

  sections: [
    {
      id: 'sec-safety-and-idempotence',
      title: '1. The Core Architectural Axioms: Safe and Idempotent',
      lead: 'HTTP methods are classified by two mathematical contracts: Safety and Idempotence.',
      paragraphs: [
        'To understand why HTTP has multiple methods instead of just one, you must understand two architectural guarantees defined in RFC 9110:',
        '1. **Safe Methods**: A method is **safe** if it is purely read-only and causes NO state changes on the server. Clients can call safe methods repeatedly, pre-fetch them, or cache them without risk. `GET` and `HEAD` are safe; `POST`, `PUT`, `PATCH`, and `DELETE` are NOT safe.',
        '2. **Idempotent Methods**: A method is **idempotent** if making $N$ identical requests has the EXACT same effect on the server state as making $1$ request ($f(f(x)) = f(x)$). If a network blip occurs during an idempotent request, browsers and proxies can automatically re-send it safely without creating duplicate charges or records.',
        '- `GET`, `HEAD`, `PUT`, and `DELETE` are idempotent.',
        '- `POST` is NOT idempotent: submitting a payment POST request twice may charge the user twice!',
      ],
      tables: [
        {
          id: 'tbl-method-properties',
          caption: 'Classification of Standard HTTP Methods',
          headers: ['Method', 'CRUD Operation', 'Safe? (Read-Only)', 'Idempotent? (Retryable)'],
          rows: [
            ['GET', 'Read', 'Yes', 'Yes'],
            ['POST', 'Create / Action', 'No', 'No (Creates duplicates on retry)'],
            ['PUT', 'Replace (Full)', 'No', 'Yes (Re-sending overwrites with same state)'],
            ['PATCH', 'Modify (Partial)', 'No', 'No (Usually not idempotent, e.g. append)'],
            ['DELETE', 'Delete', 'No', 'Yes (Deleting an already-deleted item leaves it deleted)'],
          ],
        },
      ],
    },
    {
      id: 'sec-put-vs-patch',
      title: '2. PUT vs. PATCH: Full Replacement vs. Partial Update',
      lead: 'PUT replaces the entire resource representation; PATCH modifies only the specified fields.',
      paragraphs: [
        'A frequent point of confusion is choosing between `PUT` and `PATCH` for updates:',
        '- **`PUT /users/42`**: The request body contains the complete new resource. Any omitted fields are erased or reset to defaults. If user 42 has `{ name: "Bob", email: "bob@test.com", role: "admin" }` and you send `PUT` with `{ name: "Robert" }`, the user\'s email and role are wiped!',
        '- **`PATCH /users/42`**: The request body contains only the delta (the fields being modified). Sending `{ name: "Robert" }` updates the name while preserving the existing email and role intact.',
      ],
      codeBlocks: [
        {
          language: 'http',
          code: `# PUT: Full replacement (Omitted fields will be wiped!)
PUT /api/v1/articles/99 HTTP/1.1
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated full body text",
  "tags": ["web", "http"]
}

# PATCH: Delta modification (Only title is updated; content and tags preserved)
PATCH /api/v1/articles/99 HTTP/1.1
Content-Type: application/json

{
  "title": "Updated Title"
}`,
          caption: 'PUT full replacement vs. PATCH partial delta update.',
        },
      ],
    },
    {
      id: 'sec-status-codes-2xx-3xx',
      title: '3. Status Codes: Success (2xx) and Redirection (3xx)',
      lead: '2xx confirms successful execution; 3xx directs the client to another URL or cached resource.',
      paragraphs: [
        '**2xx Success Family**:',
        '- **`200 OK`**: Standard success for `GET`, `PUT`, or `PATCH`. The response body contains the requested resource or updated representation.',
        '- **`201 Created`**: Standard success for `POST` when a new resource was successfully created. MUST be accompanied by a `Location` header pointing to the new resource URL (e.g. `Location: /api/v1/users/105`).',
        '- **`204 No Content`**: Success for operations where no response body is returned (typical for `DELETE` or silent background updates).',
        '**3xx Redirection Family**:',
        '- **`301 Moved Permanently`**: The resource has a new permanent URL. Search engines and browsers update bookmarks.',
        '- **`304 Not Modified`**: Conditional request response (via `If-None-Match` / `ETag`). Tells the browser: "Your cached copy is still fresh; do not re-download bytes."',
      ],
    },
    {
      id: 'sec-status-codes-4xx-5xx',
      title: '4. Status Codes: Client Errors (4xx) vs. Server Errors (5xx)',
      lead: '4xx means the client made a mistake; 5xx means the server or gateway crashed.',
      paragraphs: [
        '**4xx Client Error Family** (Client should adjust request before retrying):',
        '- **`400 Bad Request`**: Malformed syntax, invalid JSON, or unparseable query params.',
        '- **`401 Unauthorized`**: Authentication missing or invalid (e.g. absent API key, expired JWT token). Mnemonic: "Who are you?"',
        '- **`403 Forbidden`**: Authenticated successfully, but client lacks permission. Mnemonic: "I know who you are, but you cannot enter."',
        '- **`404 Not Found`**: The requested URI does not exist.',
        '- **`409 Conflict`**: State conflict (e.g. trying to register an email that already exists).',
        '- **`422 Unprocessable Content`**: Syntactically valid JSON, but fails business validation rules (e.g. age is negative, password too short).',
        '**5xx Server Error Family** (Server\'s fault; client may retry later):',
        '- **`500 Internal Server Error`**: Unhandled exception or crash in application code.',
        '- **`502 Bad Gateway`**: Upstream server (Node.js/Python) returned an invalid response to the reverse proxy (Nginx/Cloudflare).',
        '- **`503 Service Unavailable`**: Server overloaded or down for maintenance.',
        '- **`504 Gateway Timeout`**: Upstream server took too long to respond.',
      ],
      codeBlocks: [
        {
          language: 'http',
          code: `# ❌ Antipattern: "200 OK" error masking
HTTP/1.1 200 OK
Content-Type: application/json

{"status": "error", "code": 404, "message": "User not found"}

# ✅ RESTful Standard: Honest HTTP status code
HTTP/1.1 404 Not Found
Content-Type: application/problem+json

{
  "type": "https://example.com/errors/not-found",
  "title": "Resource Not Found",
  "status": 404,
  "detail": "User with ID 999 does not exist."
}`,
          caption: '200 OK error-masking antipattern vs RFC 7807/9457 Problem Details standard.',
        },
      ],
    },
  ],

  workedExample: {
      id: 'ex-cm044-l02-rest-design',
      title: 'Designing REST Endpoints for an Order Management System',
      context: 'Mapping e-commerce order workflows to standard HTTP methods and status codes.',
      scenario: 'Define method, path, and expected success status code for: (1) Placing a new order, (2) Cancelling an order, and (3) Checking order status.',
      steps: [
        {
          stepNumber: 1,
          title: 'Place a new order',
          action: 'POST /api/v1/orders -> 201 Created',
          explanation: 'Creating a new order is non-idempotent. Success returns 201 Created with Location: /api/v1/orders/789.',
          codeOrStructure: 'POST /api/v1/orders\nResponse: 201 Created\nLocation: /api/v1/orders/789',
          expectedOutcome: 'Order created with unique URI',
        },
        {
          stepNumber: 2,
          title: 'Check order status',
          action: 'GET /api/v1/orders/789 -> 200 OK',
          explanation: 'Reading state is safe and idempotent. Returns 200 OK with order JSON.',
          codeOrStructure: 'GET /api/v1/orders/789\nResponse: 200 OK',
          expectedOutcome: 'Safe read operation',
        },
        {
          stepNumber: 3,
          title: 'Cancel / Delete order',
          action: 'DELETE /api/v1/orders/789 -> 204 No Content',
          explanation: 'Deleting is idempotent. Success without response body returns 204 No Content.',
          codeOrStructure: 'DELETE /api/v1/orders/789\nResponse: 204 No Content',
          expectedOutcome: 'Idempotent deletion confirmed',
        },
      ],
      takeaway: 'Adhering to REST semantics provides self-descriptive APIs that integrate cleanly with caching proxies.',
    },

  misconceptions: [
    {
      id: 'misc-cm044-l02-401-vs-403',
      misconception: '401 Unauthorized means you are not allowed to access the page.',
      reality: '401 means "Unauthenticated" (you must log in or provide credentials). 403 means "Forbidden" (you are logged in, but your role lacks permission).',
      whyItMatters: 'Returning 401 when a logged-in user lacks permissions causes client apps to incorrectly prompt for login again.',
    },
    {
      id: 'misc-cm044-l02-delete-not-idempotent',
      misconception: 'DELETE is not idempotent because the second time you call it, the item is already gone and returns 404.',
      reality: 'Idempotence measures SERVER STATE, not response codes. After 1 call or 10 calls, the item remains deleted. The final state of the server is identical.',
      whyItMatters: 'Recognizing DELETE as idempotent allows networks to retry failed network packets safely.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm044-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Distinguishing 401 Unauthorized from 403 Forbidden',
    prompt:
      'A user logs into an enterprise platform using valid username and password credentials. They attempt to access an administrative payroll dashboard at `/api/v1/admin/payroll`. Their user account has the role `"INTERN"`, whereas the endpoint strictly requires the role `"FINANCE_DIRECTOR"`. Which HTTP status code should the API return?',
    options: [
      {
        id: 'opt-a',
        text: '`403 Forbidden`',
        isCorrect: true,
        explanation:
          'Correct! The user is successfully authenticated (their identity is known), but they lack the necessary permissions to access this specific resource. 403 Forbidden is the exact RFC 9110 code for this condition.',
      },
      {
        id: 'opt-b',
        text: '`401 Unauthorized`',
        isCorrect: false,
        explanation:
          'Incorrect: 401 indicates that authentication is missing or invalid. Returning 401 would trick the frontend into asking the intern to log in again, which would not solve the permission problem.',
      },
      {
        id: 'opt-c',
        text: '`400 Bad Request`',
        isCorrect: false,
        explanation: 'Incorrect: The request syntax and headers were perfectly valid; the failure is an authorization permission check.',
      },
      {
        id: 'opt-d',
        text: '`500 Internal Server Error`',
        isCorrect: false,
        explanation: 'Incorrect: A user lacking permissions is not a server crash; it is an expected client authorization failure.',
      },
    ],
    hint: 'Is the user\'s identity known? If identity is known but rights are denied, is it 401 or 403?',
    evidenceNote: 'Checks precision in distinguishing authentication (401) from authorization (403).',
    version: '1.0.0',
    answerKeyRevision: 'cm044l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm044-l02',
    title: 'Independent Practice: Mapping RESTful API Operations',
    scenario:
      'You are building a REST API for a task management app. Map the following four requirements to their standard HTTP methods and status codes:\n1. Creating a new task.\n2. Fetching task details.\n3. Changing only the `completed: true` status flag on a task.\n4. Deleting a task.',
    prompt:
      'Which mapping represents the correct RESTful specification according to RFC 9110?',
    options: [
      {
        id: 'p-opt-a',
        text: '1. `POST /tasks` -> `201 Created`\n2. `GET /tasks/:id` -> `200 OK`\n3. `PATCH /tasks/:id` -> `200 OK`\n4. `DELETE /tasks/:id` -> `204 No Content`',
        isCorrect: true,
        explanation:
          'Correct! POST creates and returns 201 Created; GET reads and returns 200 OK; PATCH performs partial modification of a single field (completed) and returns 200 OK; DELETE removes the task and returns 204 No Content.',
      },
      {
        id: 'p-opt-b',
        text: '1. `POST /tasks` -> `200 OK`\n2. `GET /tasks/:id` -> `200 OK`\n3. `PUT /tasks/:id` -> `204 No Content`\n4. `POST /tasks/:id/delete` -> `200 OK`',
        isCorrect: false,
        explanation: 'Incorrect: Using POST for deletion is non-standard, creating should return 201, and partial updates should use PATCH.',
      },
      {
        id: 'p-opt-c',
        text: '1. `PUT /tasks` -> `201 Created`\n2. `GET /tasks/:id` -> `200 OK`\n3. `POST /tasks/:id` -> `200 OK`\n4. `DELETE /tasks/:id` -> `404 Not Found`',
        isCorrect: false,
        explanation: 'Incorrect: Creating new items with server-generated IDs uses POST, and successful deletion returns 204, not 404.',
      },
      {
        id: 'p-opt-d',
        text: '1. `GET /tasks/create` -> `200 OK`\n2. `GET /tasks/:id` -> `200 OK`\n3. `GET /tasks/:id/edit` -> `200 OK`\n4. `GET /tasks/:id/remove` -> `200 OK`',
        isCorrect: false,
        explanation: 'Incorrect: Using GET for state-mutating actions violates the core Safety contract of HTTP and risks automated search crawler devastation.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects POST with 201 Created for resource creation.',
        'Selects GET with 200 OK for safe reads.',
        'Selects PATCH for single-field partial updates.',
        'Selects DELETE with 204 No Content for removals.',
      ],
      evidenceMethod: 'REST API mapping specification and status code validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of REST method and status code selection.',
  },

  recap: {
    summaryPoints: [
      'Safe methods (GET, HEAD) are read-only and never modify server state.',
      'Idempotent methods (GET, HEAD, PUT, DELETE) produce the identical server state when repeated.',
      'PUT replaces an entire resource; PATCH updates specified fields (a delta).',
      '2xx = Success (200 OK, 201 Created, 204 No Content).',
      '3xx = Redirection (301 Permanent, 304 Not Modified).',
      '4xx = Client Error (400 Bad Request, 401 Unauthenticated, 403 Forbidden, 404 Not Found, 409 Conflict).',
      '5xx = Server Error (500 Internal, 502 Bad Gateway, 503 Unavailable, 504 Timeout).',
    ],
    deliberatePracticePrompt:
      'Inspect the Network tab in your browser DevTools while browsing three different web applications. Identify every status code returned: find at least one 200, 204, 304, and trigger a 404 intentionally.',
    nextSuggestedOutcome: {
      id: 'CM-044-L03',
      title: 'Debug missing resources, malformed JSON and network errors',
      status: 'Planned Outcome',
    },
  },
}
