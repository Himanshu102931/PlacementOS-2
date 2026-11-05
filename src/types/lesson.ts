export type LessonStatus =
  | 'INVENTORY_OUTLINE'
  | 'AUTHOR_DRAFT'
  | 'EDITORIAL_REVIEW'
  | 'CODE_OR_RUBRIC_VERIFIED'
  | 'ACCESSIBILITY_RIGHTS_REVIEW'
  | 'READY_FOR_PILOT'
  | 'PUBLISHED'
  | 'REVISION_DUE'
  | 'RETIRED'

export type LessonQAStatus =
  | 'authored'
  | 'technically_checked'
  | 'ai_editorial_checked'
  | 'published'
  | 'externally_human_reviewed'
  | 'novice_piloted'

export interface LessonSourceProvenance {
  canonicalId: string
  sourceDocumentRef?: string
  authoringMethod: 'structured_manual' | 'ai_assisted_curated' | 'human_expert'
  license: string
  rightsAttribution?: string
  externalReviewer?: string
  pilotReceipt?: string
}

export interface LessonPrerequisite {
  id: string
  title: string
  status: 'satisfied' | 'recommended' | 'none'
  detail?: string
}

export interface LessonReference {
  title: string
  url?: string
  note: string
}

export interface LessonMetadata {
  id: string // e.g. 'CM-001-L01'
  moduleId: string // e.g. 'CM-001'
  moduleTitle: string // e.g. 'File and device literacy'
  competencyId: string // e.g. 'DIG-01'
  competencyTitle: string
  title?: string // Human-readable lesson title (e.g. 'Files, Folders, and Project Organization')
  family: string // e.g. 'Foundations'
  level: 'Absolute Beginner' | 'Beginner' | 'Intermediate' | 'Advanced'
  estimatedMinutes: number
  estimatedMinutesLabel: string
  prerequisites: LessonPrerequisite[]
  learningObjectives: string[]
  status: LessonStatus
  version: string
  contentRevision?: string // Stable content revision identifier or commit hash
  qaStatus?: LessonQAStatus // Verifiable quality gate stage
  provenanceDetails?: LessonSourceProvenance
  lastReviewed: string
  author: string
  license: string
  references: LessonReference[]
}

export interface KeyTerm {
  term: string
  definition: string
}

export interface CalloutBox {
  type: 'analogy' | 'note' | 'warning' | 'tip'
  title: string
  content: string
  limitation?: string // Explicit limitation when using analogies
}

export interface TraceTableRow {
  step: number
  line?: number
  variables: Record<string, string>
  explanation: string
}

export interface LessonCodeBlock {
  language: string
  code: string
  caption?: string
  expectedOutput?: string
  traceTable?: TraceTableRow[]
}

export interface LessonTable {
  id: string
  caption: string
  headers: string[]
  rows: (string | number)[][]
  alignment?: ('left' | 'center' | 'right')[]
}

export interface SqlTableFixture {
  tableName: string
  columns: string[]
  rows: (string | number)[][]
}

export interface SqlExampleBlock {
  id: string
  title: string
  seedTable?: SqlTableFixture
  query: string
  expectedResult?: {
    columns: string[]
    rows: (string | number)[][]
  }
  explanation: string
}

export interface MathExpressionBlock {
  id: string
  title?: string
  expression: string
  ariaLabel: string
  explanation?: string
}

export interface TeachingSection {
  id: string
  title: string
  lead?: string
  paragraphs: string[]
  keyTerms?: KeyTerm[]
  callout?: CalloutBox
  codeBlocks?: LessonCodeBlock[]
  tables?: LessonTable[]
  sqlExamples?: SqlExampleBlock[]
  mathExpressions?: MathExpressionBlock[]
}

export interface WorkedExampleStep {
  stepNumber: number
  title: string
  action: string
  explanation: string
  codeOrStructure?: string
  expectedOutcome: string
}

export interface WorkedExample {
  id: string
  title: string
  context: string
  scenario: string
  steps: WorkedExampleStep[]
  takeaway: string
}

export interface Misconception {
  id: string
  misconception: string
  reality: string
  whyItMatters: string
}

export interface QuestionOption {
  id: string
  text: string
  isCorrect: boolean
  explanation: string
}

export interface InteractiveCheck {
  id: string
  type: 'multiple-choice'
  title: string
  prompt: string
  context?: string
  codeSnippet?: string
  options: QuestionOption[]
  hint?: string
  evidenceNote: string
  version?: string
  answerKeyRevision?: string
}

export interface PracticeRubric {
  observableCriteria: string[]
  evidenceMethod: string
  targetDepth: string
}

export interface IndependentPractice {
  id: string
  title: string
  scenario: string
  codeSnippet?: string
  prompt: string
  options: QuestionOption[]
  rubric: PracticeRubric
  evidenceNote: string
  version?: string
  rubricRevision?: string
}

export interface LessonDiagram {
  id: string
  title: string
  caption: string
  ariaLabel?: string
  type?: 'project-structure' | 'ascii-flow' | 'svg-plate' | 'custom'
  asciiArt?: string
  content?: string
  plateLabelEditorial?: string
}

export interface LessonRecap {
  summaryPoints: string[]
  deliberatePracticePrompt: string
  nextSuggestedOutcome: {
    id: string
    title: string
    status: string
  }
}

export interface TechnicalNote {
  id: string
  number: string
  title: string
  content: string
}

export interface LessonEpigraph {
  quote: string
  citation: string
}

export interface LessonDefinition {
  metadata: LessonMetadata
  epigraph?: LessonEpigraph
  why: {
    context: string
    importance: string
    successCriteria: string[]
  }
  beforeYouBegin: {
    assumedKnowledge: string[]
    reassurance: string
  }
  sections: TeachingSection[]
  technicalNotes?: TechnicalNote[]
  diagram?: LessonDiagram
  workedExample?: WorkedExample
  misconceptions: Misconception[]
  guidedCheck: InteractiveCheck
  independentPractice: IndependentPractice
  recap: LessonRecap
}
