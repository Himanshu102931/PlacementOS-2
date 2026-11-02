/**
 * Canonical Content Model for PlacementOS 2.0 Welcome Screen
 *
 * Invariant: All visual presets and design families (Studio & Editorial)
 * MUST present the EXACT SAME underlying educational facts, outcomes,
 * pathways, and diagram models. Visual themes may alter typography,
 * geometry, lines, and palette, but NEVER the educational content.
 */

export interface DiagramLayer {
  id: string
  sequence: number
  levelTag: string        // e.g. "LAYER 01" / "LEVEL I"
  title: string           // Canonical educational label — MUST match exactly in both renderers
  shortTitle: string      // Abbreviated title safe for narrow layouts (≤12 chars)
  shortSummary: string    // One-line topic summary for the layer header
  topics: string[]        // Canonical topic strings — MUST render identically in both designs
  editorialDetail: string // Full subtitle line for classical plate layout
}

export interface EvidenceFrameworkModel {
  id: string
  title: string
  statusBadge: string     // Truthful architectural badge, e.g. "Pedagogical Specification"
  description: string     // Single canonical description string
  descriptionLine1: string
  descriptionLine2: string
  tiers: Array<{
    id: string
    tierNumber: number
    name: string          // Short name shown in both diagrams, e.g. "Read Cursor"
    role: string          // Role label, e.g. "Orientation only"
    detail: string        // Full prose description for the Progress view / Editorial diagram
  }>
}

export interface CanonicalDiagramModel {
  id: string              // Stable diagram identifier
  title: string
  plateFig: string
  specificationNote: string
  accessibilityLabel: string  // Shared aria-label for both SVG renderers
  layers: DiagramLayer[]
  layerEdges: Array<{     // Canonical prerequisite relationships
    from: string          // layer id
    to: string            // layer id
    label: string         // e.g. "prerequisite"
  }>
  evidenceFramework: EvidenceFrameworkModel
}

export interface ActionPathway {
  id: string
  href: string
  title: string
  studioTag: string
  editorialTag: string
  description: string
  buttonLabel: string
}

export interface CanonicalWelcomeContent {
  hero: {
    badge: {
      studio: string
      editorial: string
    }
    title: string
    lead: string
    guarantees: string[]
  }
  pathways: ActionPathway[]
  diagram: CanonicalDiagramModel
  statusDisclosure: {
    pill: string
    title: string
    moduleCount: number
    outcomeCount: number
    bodyText: string
  }
}

export const CANONICAL_WELCOME_CONTENT: CanonicalWelcomeContent = {
  hero: {
    badge: {
      studio: '// ZERO COMPULSORY DIAGNOSTICS • ZERO CLOUD WALLS',
      editorial: 'CHAPTER I: FOUNDATION PRINCIPLES',
    },
    title: 'Master Computer Science & Prepare for Tech Placements',
    lead: 'A structured, non-AI learning platform for beginners and college students. Learn core computing from first principles, practice with real local tools, and build independent evidence toward software roles — without accounts, paywalls, or forced career decisions.',
    guarantees: [
      'Zero compulsory diagnostics',
      'Local-first by design',
      'Structured non-AI curriculum',
    ],
  },

  pathways: [
    {
      id: 'foundations',
      href: '#/foundations',
      title: 'Start Foundations',
      studioTag: 'Recommended Entry',
      editorialTag: 'Volume I • Foundations',
      description: 'Build fundamental computational literacy, understand machine models, and learn programming logic. No prior knowledge or career choice required.',
      buttonLabel: 'Start Foundations',
    },
    {
      id: 'subjects',
      href: '#/subjects',
      title: 'Browse Subjects',
      studioTag: 'Knowledge Register',
      editorialTag: 'Volume II • Subjects',
      description: 'Examine the 127 planned curriculum modules across programming, computer systems, databases, and algorithms.',
      buttonLabel: 'Browse Curriculum Catalog',
    },
    {
      id: 'careers',
      href: '#/careers',
      title: 'Explore Career Paths',
      studioTag: 'Optional & Reversible',
      editorialTag: 'Volume III • Careers',
      description: 'Preview 5 specialized career tracks (Frontend, Backend, Full-Stack, Data, Systems) with reversible goals and zero lock-in.',
      buttonLabel: 'Explore Career Paths',
    },
  ],

  diagram: {
    id: 'curriculum-architecture-v1',
    title: 'Curriculum Progression & Evidence Architecture',
    plateFig: 'FIG. 1.0 • PEDAGOGICAL STACK',
    specificationNote: 'Curriculum Specification • Architectural Model',
    accessibilityLabel: 'Three-layer curriculum progression: Layer 1 Bits, Logic & Literacy leads to Layer 2 Architecture & Memory leads to Layer 3 Systems & Abstractions, all anchored by the four-tier Evidence Provenance Framework below.',
    layers: [
      {
        id: 'layer-bits-logic',
        sequence: 1,
        levelTag: '01',
        title: 'Bits, Logic & Literacy',
        shortTitle: 'Bits & Logic',
        shortSummary: 'Digital Fluency & Hardware Basics',
        topics: [
          'Boolean logic & ALU',
          'Data representations',
          'Terminal & dev environment',
        ],
        editorialDetail: 'Boolean Logic • Binary Arithmetic • ALU • Files & Terminal Navigation',
      },
      {
        id: 'layer-architecture-memory',
        sequence: 2,
        levelTag: '02',
        title: 'Architecture & Memory',
        shortTitle: 'Arch & Memory',
        shortSummary: 'Virtual Memory & Code Execution',
        topics: [
          'Instruction fetch cycles',
          'Stack frames & locals',
          'Dynamic heap & pointers',
        ],
        editorialDetail: 'Instruction Cycles • Stack Frames • Dynamic Heap • Pointer Semantics',
      },
      {
        id: 'layer-systems-abstractions',
        sequence: 3,
        levelTag: '03',
        title: 'Systems & Abstractions',
        shortTitle: 'Systems Core',
        shortSummary: 'Kernels, Concurrency & Networks',
        topics: [
          'Processes & file systems',
          'Concurrent execution',
          'Networked state & protocols',
        ],
        editorialDetail: 'Processes • File Systems • Concurrency • Network Protocols',
      },
    ],
    layerEdges: [
      { from: 'layer-bits-logic', to: 'layer-architecture-memory', label: 'prerequisite' },
      { from: 'layer-architecture-memory', to: 'layer-systems-abstractions', label: 'prerequisite' },
    ],
    evidenceFramework: {
      id: 'tier-evidence-provenance',
      title: 'Evidence Provenance Framework',
      statusBadge: 'Pedagogical Standard',
      description: 'Differentiates reading orientation, self-checked practice, assisted exercises, and independent code demonstrations.',
      descriptionLine1: 'Differentiates reading orientation, self-checked practice,',
      descriptionLine2: 'assisted exercises, and independent code demonstrations.',
      tiers: [
        { id: 't1', tierNumber: 1, name: 'Read Cursor', role: 'Orientation only', detail: 'Records that a learner has opened and scrolled through a lesson. Not evidence of competence.' },
        { id: 't2', tierNumber: 2, name: 'Self-Check', role: 'Reflective practice', detail: 'Self-assessed exercises where the learner checks their answer against a model. Labeled as self-reported.' },
        { id: 't3', tierNumber: 3, name: 'Assisted', role: 'Guided with hints', detail: 'Interactive exercises where hints or reveals were accessed. Degree of assistance permanently logged.' },
        { id: 't4', tierNumber: 4, name: 'Independent', role: 'Verified code', detail: 'Novel unseen challenges solved without hints. The gold standard for competency claims.' },
      ],
    },
  },

  statusDisclosure: {
    pill: 'Curriculum & Milestone Disclosure',
    title: 'Current Development Status',
    moduleCount: 127,
    outcomeCount: 427,
    bodyText: 'The curriculum register contains 127 modules and 427 leaf outcomes, which are currently registered as structured planning outlines. Production lessons are not yet published. The first fully authored introductory lesson reader will be integrated in upcoming release modules (Task 02).',
  },
}
