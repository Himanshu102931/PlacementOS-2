import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM043_L01: LessonDefinition = {
  metadata: {
    id: 'CM-043-L01',
    moduleId: 'CM-043',
    moduleTitle: 'Networking foundations',
    competencyId: 'CS-05',
    competencyTitle: 'Describe network models, IP routing, TCP/UDP and basic web security',
    title: 'DNS Resolution and IP Network Connections: From Hostname to Socket',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-042-L02',
        title: 'POSIX File Permissions, File Descriptors, and Process Input/Output Streams',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Trace the complete hierarchical resolution of a domain name to an IP address.',
      'Differentiate between recursive and iterative DNS query modes.',
      'Explain the purpose of local DNS caching and TTL (Time to Live) values.',
      'Describe how an operating system establishes a network socket connection using the resolved IP address.',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm043l01-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'RFC 1034 / RFC 1035 — Domain Names: Concepts and Facilities',
        url: 'https://datatracker.ietf.org/doc/html/rfc1034',
        note: 'The foundational IETF specifications defining the global Domain Name System.',
      },
      {
        title: 'Computer Networking: A Top-Down Approach (Kurose & Ross) — Chapter 2: DNS',
        note: 'Canonical textbook coverage of hierarchical name servers, records, and caching.',
      },
    ],
  },

  why: {
    context:
      'Computers and routers across the internet communicate using numerical IP addresses (like `93.184.216.34`), but humans navigate using memorable alphanumeric names (like `example.com`). The Domain Name System (DNS) is the global decentralized phonebook that translates between the two.',
    importance:
      'DNS resolution is the very first step in almost every network communication. Understanding DNS lookup hierarchy, caching delays, and socket connection setup enables developers to diagnose connection timeouts, configure domain records, and optimize web latency.',
    successCriteria: [
      'Diagram the step-by-step traversal: Browser Cache -> OS Resolver -> Local DNS Server -> Root -> TLD -> Authoritative Nameserver.',
      'Explain how TTL protects nameservers from excessive query traffic while delaying record updates.',
      'Trace a network socket lifecycle from `socket()` to `connect()`.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of file descriptors and process I/O (from CM-042-L02).',
      'Basic familiarity with web URLs and client-server communication.',
    ],
    reassurance:
      'DNS works just like looking up a phone number in an office building: you ask the front desk (Root), who points you to the floor manager (TLD), who points you to the specific room (Authoritative).',
  },

  sections: [
    {
      id: 'sec-dns-hierarchy',
      title: '1. The Hierarchical Domain Name System',
      paragraphs: [
        'The Domain Name System is organized as an inverted tree structure. When your browser requests an address such as `api.example.com`, resolution proceeds from right to left through distinct layers:',
        '1. Root Level (`.`): Thirteen logical root server clusters operated worldwide (named A through M). Root servers do not know individual website IPs; they direct clients to the appropriate Top-Level Domain (TLD) servers.',
        '2. Top-Level Domain (TLD) Servers: Manage specific domain extensions (`.com`, `.org`, `.net`, `.edu`, `.io`). The `.com` TLD servers maintain the list of authoritative nameservers for all registered `.com` domains.',
        '3. Authoritative Nameservers: The definitive servers (typically managed by a hosting provider like AWS Route 53 or Cloudflare) that store the actual DNS resource records (A, AAAA, CNAME, MX) for `example.com`.',
      ],
      keyTerms: [
        {
          term: 'DNS Record (A Record)',
          definition:
            'An Address record that maps a domain name directly to a 32-bit IPv4 address (e.g., example.com -> 93.184.216.34).',
        },
        {
          term: 'Time To Live (TTL)',
          definition:
            'A 32-bit integer in a DNS record specifying the number of seconds intermediate resolvers are permitted to cache the record before querying upstream again.',
        },
      ],
      callout: {
        type: 'note',
        title: 'Recursive vs. Iterative Queries',
        content:
          'Your computer makes a recursive query to your ISP/resolver ("Please find the final IP for me and return the answer"). The resolver makes a series of iterative queries to the Root, TLD, and Authoritative servers ("I don\'t know the IP, but ask this next server").',
      },
    },
    {
      id: 'sec-dns-caching',
      title: '2. Multi-Level Caching and Resolution Lifecycle',
      paragraphs: [
        'To prevent global network congestion, DNS relies heavily on hierarchical caching. A request for `example.com` checks caches in strict order before touching the network:',
        '• Browser Cache: Modern browsers cache DNS entries for several minutes.',
        '• OS Resolver Cache: Operating systems maintain a local DNS cache (inspectable via `ipconfig /displaydns` on Windows or `systemd-resolved` on Linux), alongside static mappings in the `/etc/hosts` file.',
        '• Recursive Resolver (ISP or Public DNS like 1.1.1.1 / 8.8.8.8): Caches records according to their TTL.',
        'If the record is cached at any layer and its TTL has not expired, the lookup returns in under 1 millisecond without generating global network traffic.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Resolving Hostnames to IP Addresses in Python',
          code: `import socket

hostname = "example.com"

# getaddrinfo performs standard OS resolver lookup (RFC 3493)
addr_info = socket.getaddrinfo(
    hostname,
    80,
    socket.AF_INET,      # IPv4
    socket.SOCK_STREAM   # TCP stream
)

for entry in addr_info:
    family, socktype, proto, canonname, sockaddr = entry
    ip, port = sockaddr
    print(f"Resolved {hostname} -> IP: {ip}, Port: {port}")`,
        },
      ],
    },
    {
      id: 'sec-socket-connection',
      title: '3. Connecting the Network Socket',
      paragraphs: [
        'Once the DNS query resolves the hostname to an IP address (e.g. `93.184.216.34`), the application can establish a network connection using the Operating System Socket API:',
        '1. `socket()`: Requests a new file descriptor from the OS kernel configured for TCP stream communication (`AF_INET`, `SOCK_STREAM`).',
        '2. `connect()`: The client initiates an IP-level connection to the remote server\'s IP address and destination port (e.g. port 80 or 443).',
        'Under the hood, the kernel network stack constructs an IP packet containing the source IP, destination IP, and an initial TCP synchronization request (SYN), routing it across the local gateway onto the wider internet.',
      ],
      callout: {
        type: 'warning',
        title: 'DNS Latency vs. Connection Latency',
        content:
          'A slow first page load is frequently caused by DNS resolution (~50–200 ms if uncached), which must complete before the TCP handshake (~30–100 ms) and TLS cryptographic handshake (~50–150 ms) can even begin.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-anycast',
      number: '1.1',
      title: 'Anycast Routing for DNS Root Servers',
      content:
        'Although there are only 13 logical root server IP addresses (A.ROOT-SERVERS.NET through M.ROOT-SERVERS.NET), each address uses BGP Anycast routing to broadcast to over 1,500 physical server locations globally, routing clients to the nearest data center.',
    },
  ],

  diagram: {
    id: 'diag-dns-resolution-flow',
    title: 'Hierarchical DNS Resolution and Connection Flow',
    caption: 'Recursive resolver queries Root, TLD, and Authoritative nameservers.',
    type: 'ascii-flow',
    asciiArt: `
Client (Browser)        Recursive Resolver          Root (.)          TLD (.com)       Authoritative (example.com)
      │                         │                      │                  │                     │
      ├── 1. Resolve example ──►│                      │                  │                     │
      │                         ├── 2. Where is .com? ─►│                  │                     │
      │                         │◄─ 3. Ask .com TLD ───┘                  │                     │
      │                         │                                         │                     │
      │                         ├── 4. Where is example.com? ────────────►│                     │
      │                         │◄─ 5. Ask ns1.example.com ──────────────┘                     │
      │                         │                                                               │
      │                         ├── 6. What is IP for example.com? ────────────────────────────►│
      │                         │◄─ 7. IP is 93.184.216.34 (TTL=3600) ─────────────────────────┘
      │◄── 8. Return IP ────────┤
      │
      ▼
   Establish TCP Socket -> [93.184.216.34:443]
`,
  },

  workedExample: {
    id: 'we-trace-dns-lookup',
    title: 'Tracing an Uncached DNS Resolution',
    context: 'A developer queries `blog.company.org` for the first time.',
    scenario:
      'The local cache is empty. We trace each network hop taken by the recursive resolver.',
    steps: [
      {
        stepNumber: 1,
        title: 'Query Root Nameserver',
        action: 'Resolver sends UDP datagram on port 53 to root server (`198.41.0.4`).',
        codeOrStructure: `Query: "blog.company.org"\nResponse: Referral to .org TLD nameserver (e.g. 199.19.56.1)`,
        explanation: 'Root server points down the tree to the `.org` registry.',
        expectedOutcome: 'TLD server IP identified.',
      },
      {
        stepNumber: 2,
        title: 'Query TLD Nameserver',
        action: 'Resolver queries the `.org` TLD server.',
        codeOrStructure: `Query: "blog.company.org"\nResponse: Referral to ns1.company.org (e.g. 203.0.113.10)`,
        explanation: 'The TLD server identifies who owns the domain registration for `company.org`.',
        expectedOutcome: 'Authoritative nameserver IP identified.',
      },
      {
        stepNumber: 3,
        title: 'Query Authoritative Nameserver',
        action: 'Resolver queries `ns1.company.org`.',
        codeOrStructure: `Query: "blog.company.org"\nResponse: A Record = 198.51.100.25 (TTL=300)`,
        explanation: 'The authoritative nameserver returns the definitive IPv4 address and sets a 300-second TTL.',
        expectedOutcome: 'Final IP returned to client; resolver caches result for 5 minutes.',
      },
    ],
    takeaway: 'DNS resolution is a hierarchical delegation chain ending at the authoritative nameserver.',
  },

  misconceptions: [
    {
      id: 'misc-dns-instant-updates',
      misconception: 'When I update my domain IP at my registrar, all users worldwide see the update immediately.',
      reality:
        'Resolvers worldwide cache DNS records until their TTL expires (which can be hours or days). Stale caches will continue serving the old IP until the TTL counts down to zero.',
      whyItMatters:
        'Before migrating servers, reduce your DNS record TTL to 300 seconds a day in advance to minimize downtime.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm043-l01',
    type: 'multiple-choice',
    title: 'Guided Check: Role of Authoritative Nameservers',
    prompt:
      'Which DNS entity holds the actual, definitive IP mapping for a specific custom website (such as `mycompany.com`)?',
    options: [
      {
        id: 'opt-a',
        text: 'The Authoritative Nameserver designated for that domain.',
        isCorrect: true,
        explanation:
          'Correct! The authoritative nameserver (configured at the domain registrar) stores the definitive zone records (A, AAAA, CNAME) for that specific domain.',
      },
      {
        id: 'opt-b',
        text: 'The Root server cluster.',
        isCorrect: false,
        explanation: 'Root servers only know the locations of the TLD servers (like .com and .org).',
      },
      {
        id: 'opt-c',
        text: 'The web browser on the client machine.',
        isCorrect: false,
        explanation: 'The browser merely caches previous responses; it is not the authoritative source.',
      },
    ],
    evidenceNote: 'Verifies identification of authoritative nameservers in DNS hierarchy.',
  },

  independentPractice: {
    id: 'prac-cm043-l01',
    title: 'Diagnosing Domain Migration Caching Issues',
    scenario:
      'A team points `api.store.com` to a new server IP (`203.0.113.50`). The previous DNS record had a TTL of 86400 seconds (24 hours). Five minutes after the change, half their customers report that requests still reach the old decommissioned server.',
    prompt:
      'Why are customers still hitting the old IP address, and what caused this behavior?',
    options: [
      {
        id: 'opt-1',
        text: 'The old record is still cached in recursive resolvers across the internet because the 24-hour TTL has not yet expired.',
        isCorrect: true,
        explanation:
          'Correct! Resolvers respect the TTL provided by the authoritative server. An 86,400-second TTL instructs resolvers to keep using the old cached IP for up to 24 hours without querying the upstream nameserver.',
      },
      {
        id: 'opt-2',
        text: 'The operating system socket API only supports one IP address per century.',
        isCorrect: false,
        explanation: 'Socket APIs dynamically connect to whatever IP is resolved.',
      },
      {
        id: 'opt-3',
        text: 'The Root DNS servers blocked the new IP address due to traffic overload.',
        isCorrect: false,
        explanation: 'Root servers do not process domain-level IP migrations.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly diagnoses TTL caching as the cause of delayed DNS propagation.',
        'Explains why intermediate resolvers do not immediately reflect upstream record updates.',
      ],
      evidenceMethod: 'Scenario-based DNS propagation failure diagnosis.',
      targetDepth: 'Network engineering, DNS administration, and production operations.',
    },
    evidenceNote: 'Candidate diagnoses DNS TTL caching propagation latency.',
  },

  recap: {
    summaryPoints: [
      'DNS translates human-readable hostnames to numeric IP addresses.',
      'Resolution delegates hierarchically: Root (.) -> TLD (.com) -> Authoritative Nameserver.',
      'TTL controls how long intermediate resolvers cache records before re-querying.',
      'After resolution, the OS Socket API initiates the physical network connection to the target IP.',
    ],
    deliberatePracticePrompt:
      'Use the command-line tool `nslookup example.com` or `dig example.com +trace` to observe each delegation hop from root to authoritative server.',
    nextSuggestedOutcome: {
      id: 'CM-043-L02',
      title: 'Compare TCP and UDP for concrete use cases',
      status: 'Planned Lesson',
    },
  },
}
