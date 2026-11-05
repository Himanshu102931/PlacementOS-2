import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM043_L03: LessonDefinition = {
  metadata: {
    id: 'CM-043-L03',
    moduleId: 'CM-043',
    moduleTitle: 'Networking foundations',
    competencyId: 'CS-05',
    competencyTitle: 'Describe network models, IP routing, TCP/UDP and basic web security',
    title: 'Network Ports, Packet Routing, and HTTPS Security Foundations',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-043-L02',
        title: 'Transport Layer Protocols: TCP vs. UDP Trade-offs and Connection Mechanics',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Explain the purpose of port numbers and differentiate well-known ports from ephemeral client ports.',
      'Trace how an IP packet is routed across routers hop-by-hop using routing tables and the TTL decrement.',
      'Explain the three core security guarantees of HTTPS/TLS: Encryption, Authentication, and Integrity.',
      'Analyze what HTTPS does NOT protect (metadata, DNS queries, endpoint compromise, and malicious domain intent).',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm043l03-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3',
        url: 'https://datatracker.ietf.org/doc/html/rfc8446',
        note: 'The modern standard specification for encrypted web communications.',
      },
      {
        title: 'Computer Networks (Tanenbaum & Wetherall) — Routing and Network Security',
        note: 'Covers hop-by-hop IP forwarding, routing algorithms, and symmetric/asymmetric cryptography.',
      },
    ],
  },

  why: {
    context:
      'Connecting to the internet requires sending packets across multiple intermediate routers owned by third parties, ISPs, and public Wi-Fi providers. Without encryption and routing boundaries, anyone along the path can eavesdrop, modify, or misroute sensitive communication.',
    importance:
      'Understanding ports allows developers to bind backend microservices cleanly without collisions. Understanding HTTPS clarifies the real security boundary: protecting data in transit from eavesdroppers, while recognizing that the green padlock does not guarantee a website is legitimate or virus-free.',
    successCriteria: [
      'Identify common well-known ports (HTTP=80, HTTPS=443, SSH=22, DNS=53).',
      'Explain how routers forward packets using the destination IP and decrement TTL to prevent infinite routing loops.',
      'Enumerate the limits of HTTPS protection in real-world security audits.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of IP addresses and DNS resolution (from CM-043-L01).',
      'Understanding of TCP/IP communication (from CM-043-L02).',
    ],
    reassurance:
      'Think of an IP address as a street address for an apartment building, and a port number as the specific apartment room number inside that building.',
  },

  sections: [
    {
      id: 'sec-network-ports',
      title: '1. Network Ports and Process Multiplexing',
      paragraphs: [
        'An IP address directs packets to a specific physical or virtual machine. However, a single computer often runs dozens of network applications simultaneously (a web server, a database, an SSH daemon, and multiple web browser tabs).',
        'Port numbers (16-bit integers from 0 to 65,535) provide transport-layer multiplexing, directing incoming packets to the exact operating system process listening on that port:',
        '• Well-Known Ports (0–1023): Reserved for privileged system services (HTTP=80, HTTPS=443, SSH=22, DNS=53). In UNIX-like OSs, binding to ports below 1024 requires root/administrator privileges.',
        '• Registered Ports (1024–49151): Assigned to specific user applications (PostgreSQL=5432, MySQL=3306, Redis=6379).',
        '• Ephemeral / Dynamic Ports (49152–65535): Temporarily assigned by the OS kernel to client applications (like your browser tab) as source ports when initiating outbound connections.',
      ],
      keyTerms: [
        {
          term: 'Socket Pair (4-Tuple)',
          definition:
            'The unique combination of Source IP, Source Port, Destination IP, and Destination Port that identifies a specific network connection.',
        },
        {
          term: 'Hop',
          definition:
            'A single intermediate router traversed by an IP packet on its journey from source to destination.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'The Office Mailroom Analogy',
        content:
          'The IP address gets the letter to the corporate office building. The port number specifies the specific employee\'s desk extension inside the building.',
      },
    },
    {
      id: 'sec-packet-routing',
      title: '2. Hop-by-Hop Packet Routing and TTL',
      paragraphs: [
        'The internet is an interconnected mesh of networks. When your laptop sends a packet to a server on another continent, it does not travel along a pre-wired direct line; it hops through 10 to 20 intermediate routers.',
        'At each hop:',
        '1. The router inspects the destination IP address in the packet header.',
        '2. It queries its internal Routing Table using Longest Prefix Match to determine the best next-hop interface.',
        '3. It decrements the packet\'s Time to Live (TTL) field by 1. If TTL hits 0, the router drops the packet and sends an ICMP "Time Exceeded" message back to the sender. This critical safeguard prevents packets caught in misconfigured routing loops from circulating forever and choking the internet.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Simulating Packet Hop Routing and TTL Decrement',
          code: `def route_packet(packet, routing_table):
    # Step 1: Check TTL to prevent infinite routing loops
    if packet["ttl"] <= 1:
        return "DROP: TTL expired in transit (ICMP Time Exceeded)"

    packet["ttl"] -= 1

    # Step 2: Next-hop lookup
    dest_ip = packet["dest_ip"]
    next_hop = routing_table.get(dest_ip, routing_table["default_gateway"])

    return f"Forwarding packet (TTL={packet['ttl']}) to next router at {next_hop}"

# Example routing test:
pkt = {"dest_ip": "93.184.216.34", "ttl": 64, "payload": "GET /"}
table = {"default_gateway": "192.168.1.1"}
print(route_packet(pkt, table))`,
        },
      ],
    },
    {
      id: 'sec-https-protection',
      title: '3. HTTPS and What It Does (and Does NOT) Protect',
      paragraphs: [
        'Hypertext Transfer Protocol Secure (HTTPS) layers the Transport Layer Security (TLS) protocol beneath standard HTTP. HTTPS provides three cryptographic pillars:',
        '1. Encryption: All payload data, URLs, headers, and cookies are encrypted using AES/ChaCha20. Intermediate routers, ISPs, and public Wi-Fi snoops see only meaningless ciphertext.',
        '2. Authentication: The server presents an X.509 digital certificate signed by a trusted Certificate Authority (CA), mathematically proving you are connected to the genuine owner of the domain (preventing Man-in-the-Middle impersonation).',
        '3. Integrity: Cryptographic MACs (Message Authentication Codes) ensure that packets cannot be tampered with or modified in transit.',
        'CRITICAL LIMITATION: HTTPS does NOT guarantee that a website is trustworthy or free of malware. Phishing scams and malicious websites can easily obtain valid HTTPS certificates! Furthermore, HTTPS does not hide the destination IP or domain name (SNI), nor does it protect your computer if your browser or endpoint is already compromised.',
      ],
      callout: {
        type: 'warning',
        title: 'Common HTTPS Security Fallacy',
        content:
          'A green padlock or HTTPS URL means: "Your connection to this server is encrypted and authenticated." It does NOT mean: "The company running this server is honest, will protect your data, or is not running a credit card scam."',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-sni-inspection',
      number: '1.1',
      title: 'Server Name Indication (SNI) Leakage',
      content:
        'During the initial TLS handshake, the client sends the hostname in plaintext via Server Name Indication (SNI) so multi-tenant servers know which certificate to present. Eavesdroppers can observe which domain you visit, even though all HTTP content that follows is encrypted.',
    },
  ],

  diagram: {
    id: 'diag-routing-and-https',
    title: 'Packet Routing Across Untrusted Internet Routers with HTTPS',
    caption: 'Intermediate routers inspect IP headers to forward packets, but cannot read encrypted HTTPS payloads.',
    type: 'ascii-flow',
    asciiArt: `
Client Laptop                Local Router            ISP Core Router          Target Server (443)
┌─────────────┐             ┌─────────────┐          ┌─────────────┐          ┌─────────────┐
│ Source:     │             │ Receives    │          │ Receives    │          │ Decrypts    │
│ 192.168.1.5 │             │ packet      │          │ packet      │          │ with private│
│ Dest:       │──── Hop 1 ─►│ TTL: 64->63 ├── Hop 2─►│ TTL: 63->62 ├── Hop 3─►│ key         │
│ 93.184.216  │             │ Forwards to │          │ Forwards to │          │             │
│ Port: 443   │             │ Gateway     │          │ Backbone    │          │             │
└──────┬──────┘             └─────────────┘          └─────────────┘          └─────────────┘
       │
       ▼
 [ Encrypted Payload ] = [ Eavesdroppers on intermediate routers see ONLY gibberish ]
`,
  },

  workedExample: {
    id: 'we-trace-traceroute',
    title: 'Tracing Packet Path and TTL Expiration with Traceroute',
    context: 'A network administrator uses `traceroute example.com` to locate a network outage.',
    scenario:
      'Traceroute intentionally sends packets with artificially low TTL values (TTL=1, then TTL=2, then TTL=3) to map each hop along the path.',
    steps: [
      {
        stepNumber: 1,
        title: 'Send Packet with TTL=1',
        action: 'Packet reaches the local Wi-Fi router.',
        codeOrStructure: `Local Router decrements TTL from 1 to 0.\nPacket dropped! Router sends back ICMP Time Exceeded from 192.168.1.1.`,
        explanation: 'The sender learns the IP of Hop 1 (the local home router).',
        expectedOutcome: 'Hop 1 discovered: 192.168.1.1.',
      },
      {
        stepNumber: 2,
        title: 'Send Packet with TTL=2',
        action: 'Packet passes Hop 1 (TTL becomes 1) and reaches ISP router.',
        codeOrStructure: `ISP Router decrements TTL from 1 to 0.\nPacket dropped! ISP router sends back ICMP Time Exceeded from 10.20.0.1.`,
        explanation: 'The sender learns the IP of Hop 2.',
        expectedOutcome: 'Hop 2 discovered: 10.20.0.1.',
      },
    ],
    takeaway: 'TTL expiration is the fundamental mechanism that enables network path tracing.',
  },

  misconceptions: [
    {
      id: 'misc-https-anonymous',
      misconception: 'Using HTTPS makes my internet browsing completely anonymous.',
      reality:
        'HTTPS encrypts the message content and URL path, but your ISP, network administrator, and government can still see the destination IP address, the domain name (via DNS and SNI), and the exact timestamps and packet sizes.',
      whyItMatters:
        'Confidentiality is not anonymity. To mask destination IP addresses, users require additional mechanisms like VPNs or Tor.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm043-l03',
    type: 'multiple-choice',
    title: 'Guided Check: The Purpose of the IP TTL Field',
    prompt:
      'What happens when an IP packet enters an intermediate router with a Time To Live (TTL) value of 1?',
    options: [
      {
        id: 'opt-a',
        text: 'The router decrements the TTL to 0, drops the packet, and transmits an ICMP Time Exceeded message back to the sender.',
        isCorrect: true,
        explanation:
          'Correct! The router decrements TTL by 1. Because the result is 0, the packet cannot be forwarded and is discarded, preventing endless loops.',
      },
      {
        id: 'opt-b',
        text: 'The router recharges the TTL back to 64 and forwards it to the next hop.',
        isCorrect: false,
        explanation: 'Routers never recharge TTL; only the original sender sets the initial value.',
      },
      {
        id: 'opt-c',
        text: 'The packet is immediately encrypted with HTTPS.',
        isCorrect: false,
        explanation: 'Routing operates at Layer 3; it has nothing to do with HTTPS encryption.',
      },
    ],
    evidenceNote: 'Verifies understanding of TTL decrement and routing loop prevention.',
  },

  independentPractice: {
    id: 'prac-cm043-l03',
    title: 'Evaluating HTTPS Protection Boundaries',
    scenario:
      'A user connects their laptop to an untrusted public airport Wi-Fi network and accesses their bank account at `https://mybank.example.com/transfer`. An attacker running Wireshark on the same Wi-Fi network captures all radio packets.',
    prompt:
      'Which pieces of information can the attacker see, and which are completely hidden by HTTPS?',
    options: [
      {
        id: 'opt-1',
        text: 'The attacker can see the bank\'s IP address and domain name, but the bank password, account balance, and transfer path (`/transfer`) are completely hidden by encryption.',
        isCorrect: true,
        explanation:
          'Correct! The IP and domain (via DNS and SNI) are visible for routing, but all HTTP headers, path URLs, form bodies, and cookies are encrypted inside TLS.',
      },
      {
        id: 'opt-2',
        text: 'The attacker can read the user\'s password because public Wi-Fi disables HTTPS encryption.',
        isCorrect: false,
        explanation: 'Public Wi-Fi cannot break TLS end-to-end encryption.',
      },
      {
        id: 'opt-3',
        text: 'The attacker cannot even see that any packets are being transmitted.',
        isCorrect: false,
        explanation: 'Radio packets are broadcast through the air and can be observed by any listener.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly demarcates visible routing metadata (IP, domain) from encrypted payload data (HTTP path, credentials).',
        'Accurately explains the security boundary of transport-layer encryption on untrusted networks.',
      ],
      evidenceMethod: 'Threat modeling and packet capture scenario analysis.',
      targetDepth: 'Network security, transport encryption, and threat modeling.',
    },
    evidenceNote: 'Candidate identifies visible metadata vs encrypted payload under TLS.',
  },

  recap: {
    summaryPoints: [
      'Ports (0–65535) direct packets to specific processes on a host machine.',
      'Routers forward packets using destination IP addresses and decrement TTL to prevent loops.',
      'HTTPS provides Encryption, Authentication, and Integrity across untrusted networks.',
      'HTTPS protects data in transit, but does not hide destination IPs or guarantee web safety.',
    ],
    deliberatePracticePrompt:
      'Run `traceroute 8.8.8.8` (or `tracert 8.8.8.8` on Windows) to view the real sequence of intermediate router hops between your computer and Google DNS.',
    nextSuggestedOutcome: {
      id: 'CM-044-L01',
      title: 'Trace an HTTP request, response and headers',
      status: 'Planned Lesson',
    },
  },
}
