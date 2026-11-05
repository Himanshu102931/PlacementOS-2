/**
 * PlacementOS 2.0 - Typed Curriculum Entities
 * Authority: docs/research-baseline/02_SPECIFICATIONS/CURRICULUM_AND_TEACHING_CONTRACT.md
 * Authority: docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md
 * Source: docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_127_MODULE_INDEX.csv
 * Source: docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv
 */

export type CurriculumDivisionId =
  | 'foundations-programming'
  | 'cs-core'
  | 'dsa'
  | 'placement'
  | 'tracks-exploration'
  | 'gap-supplements'

export interface CurriculumDivisionMeta {
  id: CurriculumDivisionId
  label: string
  range: string
  moduleCount: number
  leafCount: number
  description: string
}

export type ModuleFamily =
  | 'Foundations'
  | 'Math'
  | 'Programming'
  | 'Python'
  | 'JavaScript'
  | 'Engineering'
  | 'CS-Core'
  | 'DSA'
  | 'Placement'
  | 'Exploration'
  | 'Frontend'
  | 'Backend'
  | 'FullStack'
  | 'DataAnalyst'
  | 'AppliedML'
  | 'GapSupplement'

export type PublicationStatus = 'published' | 'partially_authored' | 'planned'

export interface CurriculumLeafRecord {
  /** Stable canonical leaf ID, e.g. "CM-001-L01", "CG-01-S01" */
  id: string
  /** Parent module or gap supplement ID, e.g. "CM-001", "CG-01" */
  parentModuleId: string
  /** Verbatim family/parent reference from canonical register */
  familyOrParent: string
  /** Verbatim learning objective from canonical register */
  learningObjective: string
  /** Parsed clean array of candidate competency codes, e.g. ["DIG-01"] */
  relatedCompetencies: string[]
  /** Verbatim evidence method or evaluation status from canonical register */
  proposedEvidenceMethod: string
  /** Canonical material status: "OUTLINE_ONLY" | "GAP_OUTLINE_ONLY" */
  materialStatus: string
  /** Derived dynamically: true only when authored content exists in LESSON_REGISTRY */
  isPublished: boolean
  /** Valid hash route if published, e.g. "#/lesson/CM-001-L01" */
  lessonRoute?: string
}

export interface CurriculumModuleRecord {
  /** Stable canonical module ID, e.g. "CM-001" through "CM-127", or "CG-01" through "CG-30" */
  id: string
  /** Curriculum family */
  family: ModuleFamily
  /** Major curriculum division */
  division: CurriculumDivisionId
  /** Verbatim module title from canonical register */
  title: string
  /** Parsed candidate competency codes */
  candidateCompetencyIds: string[]
  /** Verbatim proposed topics from canonical register */
  proposedTopics: string
  /** Verbatim original material status, e.g. "SPEC-ONLY" */
  originalMaterialStatus: string
  /** Canonical leaf outcomes belonging to this module */
  leaves: CurriculumLeafRecord[]
  /** Count of fully published lessons in this module */
  publishedLeafCount: number
  /** Total count of planned leaf outcomes */
  totalLeafCount: number
  /** Publication status: 'published' | 'partially_authored' | 'planned' */
  publicationStatus: PublicationStatus
}

export type AvailabilityFilter = 'all' | 'published' | 'partially_authored' | 'planned'

export interface CatalogFilterState {
  searchQuery: string
  divisionFilter: 'all' | CurriculumDivisionId
  availabilityFilter: AvailabilityFilter
}

export interface CatalogStats {
  totalModules: number
  totalPrimaryModules: number
  totalSupplementClusters: number
  totalLeaves: number
  totalPrimaryLeaves: number
  totalSupplementLeaves: number
  publishedLessonsCount: number
  publishedModulesCount: number
  fullyAuthoredModulesCount?: number
  partiallyAuthoredModulesCount: number
  plannedModulesCount: number
}
