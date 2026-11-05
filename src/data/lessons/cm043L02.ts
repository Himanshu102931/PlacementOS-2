import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM043_L02: LessonDefinition = {
  metadata: {
    id: 'CM-043-L02',
    moduleId: 'CM-043',
    moduleTitle: 'Networking foundations',
    competencyId: 'CS-05',
    competencyTitle: 'Describe network models, IP routing, TCP/UDP and basic web security',
    title: 'Transport Layer Protocols: TCP vs. UDP Trade-offs and Connection Mechanics',
    family: 'CS-Core',
    level: 'Intermediate',
    estimatedMinutes: 25,
    estimatedMinutesLabel: '20–25 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-043-L01',
        title: 'DNS Resolution and IP Network Connections: From Hostname to Socket',
        status: 'satisfied',
      },
    ],
    learningObjectives: [
      'Compare TCP and UDP transport protocols across reliability, ordering, latency, and connection overhead.',
      'Trace the TCP three-way handshake (SYN, SYN-ACK, ACK) and four-way termination sequence (FIN/ACK).',
      'Explain TCP flow control (sliding window), congestion control, and the head-of-line blocking problem.',
      'Select the appropriate transport protocol for concrete application scenarios (HTTP, VoIP, gaming, DNS).',
    ],
    status: 'PUBLISHED',
    version: '1.0.0',
    contentRevision: 'm4-a1-cm043l02-v1',
    qaStatus: 'published',
    lastReviewed: '2026-11-04',
    author: 'PlacementOS Curriculum Architecture Team',
    license: 'CC-BY-4.0',
    references: [
      {
        title: 'RFC 793 / RFC 9293 — Transmission Control Protocol (TCP)',
        url: 'https://datatracker.ietf.org/doc/html/rfc9293',
        note: 'The authoritative IETF standard specification for TCP state machines and mechanics.',
      },
      {
        title: 'RFC 768 — User Datagram Protocol (UDP)',
        url: 'https://datatracker.ietf.org/doc/html/rfc768',
        note: 'The original lightweight stateless datagram protocol definition.',
      },
    ],
  },

  why: {
    context:
      'The underlying Internet Protocol (IP) provides only "best-effort" packet delivery: packets can be dropped, delayed, duplicated, or arrive completely out of order. The transport layer sits above IP to provide either reliable ordered streams or low-latency lightweight datagrams.',
    importance:
      'Choosing between TCP and UDP is one of the most foundational architectural decisions in network engineering. Using TCP for fast-paced multiplayer gaming causes unacceptable lag spikes during packet loss, while using raw UDP for financial transactions leads to silent data corruption.',
    successCriteria: [
      'Diagram the 3-way TCP handshake and explain why initial sequence numbers (ISNs) are exchanged.',
      'Explain how TCP guarantees reliable in-order byte stream delivery via ACKs and retransmissions.',
      'Justify why video conferencing and DNS queries prefer UDP over TCP.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Understanding of IP addresses and network socket creation (from CM-043-L01).',
      'Basic concept of packets traveling over routers and physical networks.',
    ],
    reassurance:
      'Think of TCP as a registered postal letter with delivery receipts, and UDP as a postcard: one guarantees delivery and order, while the other prioritizes speed and simplicity.',
  },

  sections: [
    {
      id: 'sec-tcp-mechanics',
      title: '1. TCP: Reliable Connection-Oriented Streaming',
      paragraphs: [
        'The Transmission Control Protocol (TCP) provides a reliable, ordered, error-checked stream of octets (bytes) between two hosts over an unreliable IP network. Key features of TCP include:',
        '• Connection-Oriented: A logical connection state must be negotiated via a 3-way handshake before any application payload data can be transferred.',
        '• Sequence Numbers & ACKs: Every byte sent has a 32-bit sequence number. The receiver acknowledges bytes received via ACK packets. Lost packets are automatically detected and retransmitted.',
        '• Flow Control: The receiver advertises a "receive window" (rwnd) indicating available buffer space, preventing a fast sender from overflowing a slow receiver.',
        '• Congestion Control: Algorithms (like Reno, Cubic, or BBR) probe network capacity and throttle sending rates to prevent saturating intermediate internet routers.',
      ],
      keyTerms: [
        {
          term: 'Three-Way Handshake',
          definition:
            'The initial connection establishment sequence in TCP consisting of SYN (synchronize), SYN-ACK (synchronize-acknowledge), and ACK (acknowledge).',
        },
        {
          term: 'Head-of-Line (HoL) Blocking',
          definition:
            'A delay in TCP where packet loss on a single segment halts the delivery of all subsequent arrived packets to the application until the lost segment is retransmitted.',
        },
      ],
      callout: {
        type: 'warning',
        title: 'The Cost of Reliability',
        content:
          'If Packet #2 is dropped on an unstable Wi-Fi network, the receiver cannot deliver Packets #3, #4, or #5 to the application, even if they have already arrived! The entire stream pauses until Packet #2 is re-sent.',
      },
    },
    {
      id: 'sec-udp-mechanics',
      title: '2. UDP: Lightweight Connectionless Datagrams',
      paragraphs: [
        'The User Datagram Protocol (UDP) is a minimal, connectionless transport layer protocol with almost zero overhead. A UDP header is only 8 bytes long (Source Port, Destination Port, Length, Checksum), compared to TCP\'s 20–60 byte header.',
        'UDP provides no connection handshake, no acknowledgments, no packet retransmissions, no flow control, and no congestion control. The application sends independent packets called datagrams directly into the network. If a packet is lost, it is gone forever.',
        'Because UDP does not enforce in-order delivery or retransmissions, it experiences ZERO Head-of-Line blocking. An application receives whatever packets arrive immediately without waiting for lost past packets.',
      ],
      codeBlocks: [
        {
          language: 'python',
          caption: 'Comparing TCP Client vs. UDP Client in Python',
          code: `import socket

# --- 1. TCP Client (Connection-oriented, 3-way handshake) ---
tcp_sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
tcp_sock.connect(("127.0.0.1", 8080))  # Handshake happens here!
tcp_sock.sendall(b"GET / HTTP/1.1\\r\\nHost: localhost\\r\\n\\r\\n")
response = tcp_sock.recv(4096)
tcp_sock.close()

# --- 2. UDP Client (Connectionless, fire-and-forget datagram) ---
udp_sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
# No connect() handshake required! Send directly to IP:port
udp_sock.sendto(b"PING: timestamp=1730700000", ("127.0.0.1", 9999))
# May or may not receive a reply if packet dropped in transit:
udp_sock.settimeout(1.0)
try:
    data, addr = udp_sock.recvfrom(1024)
    print("Received UDP response:", data)
except socket.timeout:
    print("UDP packet dropped or server did not reply (expected in UDP)")`,
        },
      ],
    },
    {
      id: 'sec-concrete-use-cases',
      title: '3. Architectural Protocol Selection Matrix',
      paragraphs: [
        'Developers choose between TCP and UDP based on the tolerance for packet loss versus latency sensitivity:',
        '• Use TCP for: Web browsing (HTTP/1.1, HTTP/2), file downloads (FTP, SFTP), email (SMTP, IMAP), database connections (PostgreSQL, MySQL), and financial transactions. In these applications, missing a single byte corrupts the entire document or transaction.',
        '• Use UDP for: Real-time multiplayer gaming (player coordinates), live audio/video calls (VoIP, Zoom, WebRTC media), DNS queries, and network time synchronization (NTP). In a voice call, hearing a packet from 200 ms ago is useless; dropping a millisecond of audio is far better than freezing the conversation.',
      ],
      callout: {
        type: 'note',
        title: 'Modern Evolution: QUIC and HTTP/3',
        content:
          'Modern web engineering uses HTTP/3, which is built on QUIC running over UDP! QUIC implements custom encryption and multiplexing over UDP to eliminate TCP\'s head-of-line blocking while maintaining complete reliability.',
      },
    },
  ],

  technicalNotes: [
    {
      id: 'tn-ephemeral-ports',
      number: '1.1',
      title: 'TCP TIME_WAIT State',
      content:
        'When a TCP connection closes, the active closer enters the `TIME_WAIT` state for 2 times the Maximum Segment Lifetime (2MSL, usually 60–120s). This ensures lingering delayed packets from the old connection do not accidentally corrupt a newly opened connection reusing the same port.',
    },
  ],

  diagram: {
    id: 'diag-tcp-handshake',
    title: 'TCP 3-Way Handshake vs UDP Datagram',
    caption: 'TCP requires 1.5 round-trip times (RTT) before sending data; UDP transmits immediately.',
    type: 'ascii-flow',
    asciiArt: `
         --- TCP Connection Setup ---                   --- UDP Datagram ---
Client                                Server      Client                    Server
  │                                     │           │                         │
  ├── 1. SYN (seq=100) ────────────────►│           ├── 1. Datagram ─────────►│
  │                                     │           │   (Immediate delivery,  │
  │◄─ 2. SYN-ACK (seq=500, ack=101) ────┤           │    no connection setup) │
  │                                     │           ▼                         ▼
  ├── 3. ACK (seq=101, ack=501) ───────►│
  │   (Connection ESTABLISHED!)         │
  ▼                                     ▼
  [Now application data can transfer]
`,
  },

  workedExample: {
    id: 'we-choose-protocol',
    title: 'Selecting Transport Protocol for a Multiplayer Game',
    context: 'A game studio is designing a 60 FPS multiplayer racing game.',
    scenario:
      'Vehicles send position updates (`x, y, z, velocity`) 60 times per second. We must decide between TCP and UDP for player coordinate packets.',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze Data Freshness Requirement',
        action: 'Determine whether stale historical packets have value.',
        codeOrStructure: `Frame 10: x=100\nFrame 11: x=102 (DROPPED)\nFrame 12: x=104 (ARRIVED)`,
        explanation:
          'If Frame 11 is dropped, Frame 12 already supersedes it with newer coordinate data. We do NOT want to stop the game to retransmit Frame 11.',
        expectedOutcome: 'Retransmissions are undesirable.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate Protocol Behavior under Packet Loss',
        action: 'Compare TCP head-of-line blocking vs UDP immediate consumption.',
        codeOrStructure: `TCP: Pauses game rendering for 150ms until Frame 11 re-arrives.\nUDP: Discards Frame 11 and renders Frame 12 immediately.`,
        explanation: 'UDP delivers a smooth 60 FPS visual experience without lag freezes.',
        expectedOutcome: 'UDP is the optimal choice for real-time positional telemetry.',
      },
    ],
    takeaway: 'When latest state supersedes past state, UDP avoids head-of-line blocking stalls.',
  },

  misconceptions: [
    {
      id: 'misc-udp-faster',
      misconception: 'UDP has higher network bandwidth than TCP.',
      reality:
        'Physical network bandwidth (e.g. 1 Gbps fiber) is identical for both. UDP has lower latency and smaller header overhead, but on stable networks with large files, TCP can match or exceed UDP throughput due to mature windowing and congestion algorithms.',
      whyItMatters:
        'Do not use UDP to download huge files expecting higher speed; TCP is specifically engineered for bulk reliable throughput.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm043-l02',
    type: 'multiple-choice',
    title: 'Guided Check: Transport Protocol Characteristics',
    prompt:
      'Which transport layer protocol guarantees that packets will be delivered in the exact sequential order they were transmitted, without missing segments or duplicates?',
    options: [
      {
        id: 'opt-a',
        text: 'TCP (Transmission Control Protocol)',
        isCorrect: true,
        explanation:
          'Correct! TCP uses sequence numbers, acknowledgments, and reassembly buffers to guarantee complete, in-order, duplicate-free byte stream delivery.',
      },
      {
        id: 'opt-b',
        text: 'UDP (User Datagram Protocol)',
        isCorrect: false,
        explanation: 'UDP is connectionless and does not guarantee delivery or ordering.',
      },
      {
        id: 'opt-c',
        text: 'IP (Internet Protocol)',
        isCorrect: false,
        explanation: 'IP provides only best-effort delivery and packets may be lost or reordered.',
      },
    ],
    evidenceNote: 'Verifies knowledge of TCP in-order reliability guarantees.',
  },

  independentPractice: {
    id: 'prac-cm043-l02',
    title: 'Protocol Selection Trade-off Matrix',
    scenario:
      'An engineering team is building an automated stock trading platform. The system has two communication requirements: (1) Transmitting executed trade orders and balances, (2) Broadcasting live market ticker updates to 10,000 mobile screens at 20 ticks per second.',
    prompt:
      'Which protocol combination correctly aligns with the application requirements?',
    options: [
      {
        id: 'opt-1',
        text: 'Requirement 1 must use TCP (zero data loss permitted); Requirement 2 can use UDP/Multicast (latest price supersedes dropped ticks).',
        isCorrect: true,
        explanation:
          'Correct! Financial execution orders cannot tolerate dropped or corrupted bytes (requiring TCP). Live ticker feeds are time-sensitive streams where a dropped tick is immediately replaced by the next tick (ideal for UDP).',
      },
      {
        id: 'opt-2',
        text: 'Requirement 1 should use UDP for speed, and Requirement 2 should use TCP for safety.',
        isCorrect: false,
        explanation: 'Executing trades over UDP risks silent loss of monetary transactions.',
      },
      {
        id: 'opt-3',
        text: 'Both requirements must use UDP because TCP is obsolete.',
        isCorrect: false,
        explanation: 'TCP remains the bedrock of modern reliable internet communication.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Correctly categorizes lossless requirements to TCP and latency-sensitive streaming to UDP.',
        'Justifies decisions based on protocol properties (reliability vs head-of-line blocking).',
      ],
      evidenceMethod: 'Application architecture requirement mapping.',
      targetDepth: 'Systems architecture and networking design.',
    },
    evidenceNote: 'Candidate correctly allocates TCP and UDP to architectural subcomponents.',
  },

  recap: {
    summaryPoints: [
      'TCP provides connection-oriented, reliable, ordered byte streams via a 3-way handshake.',
      'UDP provides lightweight, connectionless, unordered datagrams with minimal overhead.',
      'TCP suffers from Head-of-Line blocking when packets are dropped.',
      'Use TCP for documents, web assets, and transactions; use UDP for audio, video, and real-time gaming.',
    ],
    deliberatePracticePrompt:
      'Inspect active TCP and UDP sockets on your local computer using `netstat -an` or `ss -tuna` in the terminal.',
    nextSuggestedOutcome: {
      id: 'CM-043-L03',
      title: 'Explain ports, routing and HTTPS protection at a basic level',
      status: 'Planned Lesson',
    },
  },
}
