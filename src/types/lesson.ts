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
  family: string // e.g. 'Foundations'
  level: 'Absolute Beginner' | 'Beginner' | 'Intermediate' | 'Advanced'
  estimatedMinutes: number
  estimatedMinutesLabel: string
  prerequisites: LessonPrerequisite[]
  learningObjectives: string[]
  status: LessonStatus
  version: string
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

export interface TeachingSection {
  id: string
  title: string
  lead?: string
  paragraphs: string[]
  keyTerms?: KeyTerm[]
  callout?: CalloutBox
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
}

export interface LessonDiagram {
  id: string
  title: string
  caption: string
  ariaLabel: string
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

export interface LessonDefinition {
  metadata: LessonMetadata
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
  technicalNotes: TechnicalNote[]
  diagram: LessonDiagram
  workedExample: WorkedExample
  misconceptions: Misconception[]
  guidedCheck: InteractiveCheck
  independentPractice: IndependentPractice
  recap: LessonRecap
}
