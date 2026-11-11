/**
 * PlacementOS 2.0 - Authoritative Canonical Curriculum Catalog
 *
 * PROVENANCE AND VERIFICATION NOTICE:
 * This catalog is derived directly from the canonical curriculum specification files:
 * - docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_127_MODULE_INDEX.csv
 * - docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv
 *
 * INVARIANTS:
 * - 127 canonical modules (CM-001 through CM-127)
 * - 427 total leaf outlines (392 module leaves + 35 gap supplement leaves)
 * - 30 gap supplement clusters (CG-01 through CG-30)
 * - 160 authored & published lessons across 53 modules (48 fully published, 5 partially authored)
 * - Zero fabricated lessons or false claims of mastery
 */

import type {
  CurriculumDivisionMeta,
  CurriculumLeafRecord,
  CurriculumModuleRecord,
} from '../../types/curriculum'

export const CANONICAL_MODULE_COUNT = 127
export const CANONICAL_LEAF_COUNT = 427
export const CANONICAL_PRIMARY_LEAF_COUNT = 392
export const CANONICAL_GAP_LEAF_COUNT = 35
export const CANONICAL_GAP_CLUSTER_COUNT = 30

export const CURRICULUM_DIVISIONS: CurriculumDivisionMeta[] = [
  {
    "id": "foundations-programming",
    "label": "Foundations & Programming",
    "range": "CM-001 – CM-038",
    "moduleCount": 38,
    "leafCount": 118,
    "description": "Digital fluency, computational thinking, mathematical foundations for CS, and initial programming fundamentals (Python & JavaScript)."
  },
  {
    "id": "cs-core",
    "label": "Core Computer Science",
    "range": "CM-039 – CM-055",
    "moduleCount": 17,
    "leafCount": 51,
    "description": "Essential systems fundamentals required for software engineering competence: Operating Systems, Computer Networks, Database Systems, and Architecture."
  },
  {
    "id": "dsa",
    "label": "Data Structures & Algorithms",
    "range": "CM-056 – CM-069",
    "moduleCount": 14,
    "leafCount": 43,
    "description": "Algorithmic problem-solving with time and space complexity proofs, practical data structures, and systematic pattern recognition."
  },
  {
    "id": "placement",
    "label": "Campus Placement Core",
    "range": "CM-070 – CM-077",
    "moduleCount": 8,
    "leafCount": 30,
    "description": "Parallel placement preparation track running alongside technical study: Quantitative Aptitude, Logical Reasoning, Verbal Ability, and Technical Interview Readiness."
  },
  {
    "id": "tracks-exploration",
    "label": "Role-Specific Tracks & Exploration",
    "range": "CM-078 – CM-127",
    "moduleCount": 50,
    "leafCount": 150,
    "description": "Applied career tracks leading to verified capstone projects: Frontend, Backend, Full-Stack, Data Analytics, and Applied ML."
  },
  {
    "id": "gap-supplements",
    "label": "Curriculum Gap Supplements",
    "range": "CG-01 – CG-30",
    "moduleCount": 30,
    "leafCount": 35,
    "description": "Audited curriculum bridge outcomes and edge-case mastery units addressing real learner transitions across systems."
  }
]

export const CANONICAL_MODULES: CurriculumModuleRecord[] = [
  {
    "id": "CM-001",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "File and device literacy",
    "candidateCompetencyIds": [
      "DIG-01"
    ],
    "proposedTopics": "folders, extensions, safe downloads, copy/backup, file location",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-001-L01",
        "parentModuleId": "CM-001",
        "familyOrParent": "Foundations / CM-001 File and device literacy",
        "learningObjective": "Locate and organize a project folder on a computer",
        "relatedCompetencies": [
          "DIG-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-001-L01"
      },
      {
        "id": "CM-001-L02",
        "parentModuleId": "CM-001",
        "familyOrParent": "Foundations / CM-001 File and device literacy",
        "learningObjective": "Recognize filenames, extensions and misleading file types",
        "relatedCompetencies": [
          "DIG-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-001-L02"
      },
      {
        "id": "CM-001-L03",
        "parentModuleId": "CM-001",
        "familyOrParent": "Foundations / CM-001 File and device literacy",
        "learningObjective": "Copy, rename and back up a small project safely",
        "relatedCompetencies": [
          "DIG-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-001-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-002",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Editor, terminal and browser orientation",
    "candidateCompetencyIds": [
      "DIG-02"
    ],
    "proposedTopics": "editor versus runtime, terminal current directory, devtools, file paths",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-002-L01",
        "parentModuleId": "CM-002",
        "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
        "learningObjective": "Distinguish editor, shell, runtime and browser",
        "relatedCompetencies": [
          "DIG-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-002-L01"
      },
      {
        "id": "CM-002-L02",
        "parentModuleId": "CM-002",
        "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
        "learningObjective": "Navigate a folder using an authorized terminal",
        "relatedCompetencies": [
          "DIG-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-002-L02"
      },
      {
        "id": "CM-002-L03",
        "parentModuleId": "CM-002",
        "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
        "learningObjective": "Find a file and interpret its absolute and relative paths",
        "relatedCompetencies": [
          "DIG-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-002-L03"
      },
      {
        "id": "CM-002-L04",
        "parentModuleId": "CM-002",
        "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
        "learningObjective": "Inspect a webpage with browser developer tools",
        "relatedCompetencies": [
          "DIG-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-002-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-003",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Web and online safety",
    "candidateCompetencyIds": [
      "DIG-03",
      "DIG-05"
    ],
    "proposedTopics": "URL/origin, browser-server relationship, privacy/accessibility habits, unsafe downloads",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-003-L01",
        "parentModuleId": "CM-003",
        "familyOrParent": "Foundations / CM-003 Web and online safety",
        "learningObjective": "Explain URLs, domains, protocols and site origins",
        "relatedCompetencies": [
          "DIG-03",
          "DIG-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-003-L01"
      },
      {
        "id": "CM-003-L02",
        "parentModuleId": "CM-003",
        "familyOrParent": "Foundations / CM-003 Web and online safety",
        "learningObjective": "Recognize risky downloads, permissions and phishing prompts",
        "relatedCompetencies": [
          "DIG-03",
          "DIG-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-003-L02"
      },
      {
        "id": "CM-003-L03",
        "parentModuleId": "CM-003",
        "familyOrParent": "Foundations / CM-003 Web and online safety",
        "learningObjective": "Explain what data a browser and a website may retain",
        "relatedCompetencies": [
          "DIG-03",
          "DIG-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-003-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-004",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Documentation and reliable search",
    "candidateCompetencyIds": [
      "DIG-04"
    ],
    "proposedTopics": "read docs, compare evidence, cite original sources, verify AI claims",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-004-L01",
        "parentModuleId": "CM-004",
        "familyOrParent": "Foundations / CM-004 Documentation and reliable search",
        "learningObjective": "Find official documentation for a technical problem",
        "relatedCompetencies": [
          "DIG-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-004-L01"
      },
      {
        "id": "CM-004-L02",
        "parentModuleId": "CM-004",
        "familyOrParent": "Foundations / CM-004 Documentation and reliable search",
        "learningObjective": "Compare claims with original sources and version dates",
        "relatedCompetencies": [
          "DIG-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-004-L02"
      },
      {
        "id": "CM-004-L03",
        "parentModuleId": "CM-004",
        "familyOrParent": "Foundations / CM-004 Documentation and reliable search",
        "learningObjective": "Verify an AI-generated instruction without trusting it blindly",
        "relatedCompetencies": [
          "DIG-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-004-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-005",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Execution tracing and state",
    "candidateCompetencyIds": [
      "LOG-01"
    ],
    "proposedTopics": "sequence, assignment, expression, predict state and output",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-005-L01",
        "parentModuleId": "CM-005",
        "familyOrParent": "Foundations / CM-005 Execution tracing and state",
        "learningObjective": "Trace sequential variable assignments by hand",
        "relatedCompetencies": [
          "LOG-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-005-L01"
      },
      {
        "id": "CM-005-L02",
        "parentModuleId": "CM-005",
        "familyOrParent": "Foundations / CM-005 Execution tracing and state",
        "learningObjective": "Predict outputs after arithmetic and string operations",
        "relatedCompetencies": [
          "LOG-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-005-L02"
      },
      {
        "id": "CM-005-L03",
        "parentModuleId": "CM-005",
        "familyOrParent": "Foundations / CM-005 Execution tracing and state",
        "learningObjective": "Explain state changes in a short program",
        "relatedCompetencies": [
          "LOG-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-005-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-006",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Boolean and conditional reasoning",
    "candidateCompetencyIds": [
      "LOG-02"
    ],
    "proposedTopics": "true/false, comparisons, truth table, nested conditions",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-006-L01",
        "parentModuleId": "CM-006",
        "familyOrParent": "Foundations / CM-006 Boolean and conditional reasoning",
        "learningObjective": "Evaluate Boolean operators and comparison cases",
        "relatedCompetencies": [
          "LOG-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-006-L02",
        "parentModuleId": "CM-006",
        "familyOrParent": "Foundations / CM-006 Boolean and conditional reasoning",
        "learningObjective": "Draw a truth table for combined conditions",
        "relatedCompetencies": [
          "LOG-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-006-L03",
        "parentModuleId": "CM-006",
        "familyOrParent": "Foundations / CM-006 Boolean and conditional reasoning",
        "learningObjective": "Trace nested conditional branches and edge inputs",
        "relatedCompetencies": [
          "LOG-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-007",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Problem decomposition",
    "candidateCompetencyIds": [
      "LOG-03"
    ],
    "proposedTopics": "inputs/outputs, examples, constraints, algorithm outline",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-007-L01",
        "parentModuleId": "CM-007",
        "familyOrParent": "Foundations / CM-007 Problem decomposition",
        "learningObjective": "Define inputs, outputs and constraints for a simple task",
        "relatedCompetencies": [
          "LOG-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-007-L02",
        "parentModuleId": "CM-007",
        "familyOrParent": "Foundations / CM-007 Problem decomposition",
        "learningObjective": "Decompose a task into smaller deterministic steps",
        "relatedCompetencies": [
          "LOG-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-007-L03",
        "parentModuleId": "CM-007",
        "familyOrParent": "Foundations / CM-007 Problem decomposition",
        "learningObjective": "Write and check language-neutral pseudocode",
        "relatedCompetencies": [
          "LOG-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-008",
    "family": "Foundations",
    "division": "foundations-programming",
    "title": "Debugging and edge-case thinking",
    "candidateCompetencyIds": [
      "LOG-04",
      "LOG-05"
    ],
    "proposedTopics": "reproduce, hypothesis, test cases, boundaries and invalid inputs",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-008-L01",
        "parentModuleId": "CM-008",
        "familyOrParent": "Foundations / CM-008 Debugging and edge-case thinking",
        "learningObjective": "Reproduce a mistake and distinguish error categories",
        "relatedCompetencies": [
          "LOG-04",
          "LOG-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-008-L02",
        "parentModuleId": "CM-008",
        "familyOrParent": "Foundations / CM-008 Debugging and edge-case thinking",
        "learningObjective": "Choose boundary, empty and invalid-input tests",
        "relatedCompetencies": [
          "LOG-04",
          "LOG-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-008-L03",
        "parentModuleId": "CM-008",
        "familyOrParent": "Foundations / CM-008 Debugging and edge-case thinking",
        "learningObjective": "Change one hypothesis at a time and document the fix",
        "relatedCompetencies": [
          "LOG-04",
          "LOG-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-009",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Numeracy and percentages",
    "candidateCompetencyIds": [
      "MATH-01"
    ],
    "proposedTopics": "fractions, decimals, proportions, units, ratios and percentage changes",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-009-L01",
        "parentModuleId": "CM-009",
        "familyOrParent": "Math / CM-009 Numeracy and percentages",
        "learningObjective": "Operate with fractions, signed numbers and decimals",
        "relatedCompetencies": [
          "MATH-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-009-L01"
      },
      {
        "id": "CM-009-L02",
        "parentModuleId": "CM-009",
        "familyOrParent": "Math / CM-009 Numeracy and percentages",
        "learningObjective": "Compute and interpret ratios and proportions",
        "relatedCompetencies": [
          "MATH-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-009-L02"
      },
      {
        "id": "CM-009-L03",
        "parentModuleId": "CM-009",
        "familyOrParent": "Math / CM-009 Numeracy and percentages",
        "learningObjective": "Explain percentage change and percentage points",
        "relatedCompetencies": [
          "MATH-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-009-L03"
      },
      {
        "id": "CM-009-L04",
        "parentModuleId": "CM-009",
        "familyOrParent": "Math / CM-009 Numeracy and percentages",
        "learningObjective": "Convert units and check magnitude",
        "relatedCompetencies": [
          "MATH-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-009-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-010",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Algebra and functions",
    "candidateCompetencyIds": [
      "MATH-02"
    ],
    "proposedTopics": "equations, inequalities, functions, graphs and symbolic manipulation",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-010-L01",
        "parentModuleId": "CM-010",
        "familyOrParent": "Math / CM-010 Algebra and functions",
        "learningObjective": "Solve single-variable and simultaneous equations",
        "relatedCompetencies": [
          "MATH-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-010-L01"
      },
      {
        "id": "CM-010-L02",
        "parentModuleId": "CM-010",
        "familyOrParent": "Math / CM-010 Algebra and functions",
        "learningObjective": "Interpret inequalities and their solution ranges",
        "relatedCompetencies": [
          "MATH-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-010-L02"
      },
      {
        "id": "CM-010-L03",
        "parentModuleId": "CM-010",
        "familyOrParent": "Math / CM-010 Algebra and functions",
        "learningObjective": "Relate a function table to a graph",
        "relatedCompetencies": [
          "MATH-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-010-L03"
      },
      {
        "id": "CM-010-L04",
        "parentModuleId": "CM-010",
        "familyOrParent": "Math / CM-010 Algebra and functions",
        "learningObjective": "Apply algebra to a quantitative word problem",
        "relatedCompetencies": [
          "MATH-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-010-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-011",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Discrete reasoning",
    "candidateCompetencyIds": [
      "MATH-03"
    ],
    "proposedTopics": "sets, relations, functions, quantifiers, discrete logic and proof awareness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-011-L01",
        "parentModuleId": "CM-011",
        "familyOrParent": "Math / CM-011 Discrete reasoning",
        "learningObjective": "Represent simple problems using sets and relations",
        "relatedCompetencies": [
          "MATH-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-011-L01"
      },
      {
        "id": "CM-011-L02",
        "parentModuleId": "CM-011",
        "familyOrParent": "Math / CM-011 Discrete reasoning",
        "learningObjective": "Translate plain-language claims into Boolean logic",
        "relatedCompetencies": [
          "MATH-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-011-L02"
      },
      {
        "id": "CM-011-L03",
        "parentModuleId": "CM-011",
        "familyOrParent": "Math / CM-011 Discrete reasoning",
        "learningObjective": "Distinguish examples, counterexamples and informal proofs",
        "relatedCompetencies": [
          "MATH-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-011-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-012",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Counting and probability",
    "candidateCompetencyIds": [
      "MATH-04"
    ],
    "proposedTopics": "permutations, combinations, events, conditional probability",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-012-L01",
        "parentModuleId": "CM-012",
        "familyOrParent": "Math / CM-012 Counting and probability",
        "learningObjective": "Count arrangements and selections without double counting",
        "relatedCompetencies": [
          "MATH-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-012-L01"
      },
      {
        "id": "CM-012-L02",
        "parentModuleId": "CM-012",
        "familyOrParent": "Math / CM-012 Counting and probability",
        "learningObjective": "Model events and compute elementary probabilities",
        "relatedCompetencies": [
          "MATH-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-012-L02"
      },
      {
        "id": "CM-012-L03",
        "parentModuleId": "CM-012",
        "familyOrParent": "Math / CM-012 Counting and probability",
        "learningObjective": "Calculate conditional probability and explain assumptions",
        "relatedCompetencies": [
          "MATH-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-012-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-013",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Data descriptions",
    "candidateCompetencyIds": [
      "MATH-05"
    ],
    "proposedTopics": "means, medians, spread, distributions, outliers and chart reading",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-013-L01",
        "parentModuleId": "CM-013",
        "familyOrParent": "Math / CM-013 Data descriptions",
        "learningObjective": "Calculate mean, median, mode and spread",
        "relatedCompetencies": [
          "MATH-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-013-L01"
      },
      {
        "id": "CM-013-L02",
        "parentModuleId": "CM-013",
        "familyOrParent": "Math / CM-013 Data descriptions",
        "learningObjective": "Recognize outliers and shape in charts",
        "relatedCompetencies": [
          "MATH-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-013-L02"
      },
      {
        "id": "CM-013-L03",
        "parentModuleId": "CM-013",
        "familyOrParent": "Math / CM-013 Data descriptions",
        "learningObjective": "Compare distributions without misleading summary statistics",
        "relatedCompetencies": [
          "MATH-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-013-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-014",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Statistical conclusions",
    "candidateCompetencyIds": [
      "MATH-06",
      "MATH-09"
    ],
    "proposedTopics": "sampling, confidence, tests, association versus causation, uncertainty",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-014-L01",
        "parentModuleId": "CM-014",
        "familyOrParent": "Math / CM-014 Statistical conclusions",
        "learningObjective": "Identify populations, samples and selection bias",
        "relatedCompetencies": [
          "MATH-06",
          "MATH-09"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-014-L02",
        "parentModuleId": "CM-014",
        "familyOrParent": "Math / CM-014 Statistical conclusions",
        "learningObjective": "Interpret uncertainty and confidence intervals cautiously",
        "relatedCompetencies": [
          "MATH-06",
          "MATH-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-014-L03",
        "parentModuleId": "CM-014",
        "familyOrParent": "Math / CM-014 Statistical conclusions",
        "learningObjective": "Distinguish correlation, hypothesis claims and causality",
        "relatedCompetencies": [
          "MATH-06",
          "MATH-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-015",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Linear algebra for ML",
    "candidateCompetencyIds": [
      "MATH-07"
    ],
    "proposedTopics": "vectors, matrices, products, dimensions and transformations",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-015-L01",
        "parentModuleId": "CM-015",
        "familyOrParent": "Math / CM-015 Linear algebra for ML",
        "learningObjective": "Represent vectors and matrices with compatible dimensions",
        "relatedCompetencies": [
          "MATH-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-015-L02",
        "parentModuleId": "CM-015",
        "familyOrParent": "Math / CM-015 Linear algebra for ML",
        "learningObjective": "Compute basic products and vector operations",
        "relatedCompetencies": [
          "MATH-07"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-015-L03",
        "parentModuleId": "CM-015",
        "familyOrParent": "Math / CM-015 Linear algebra for ML",
        "learningObjective": "Interpret geometric transformations used in data models",
        "relatedCompetencies": [
          "MATH-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-016",
    "family": "Math",
    "division": "foundations-programming",
    "title": "Change and calculus awareness",
    "candidateCompetencyIds": [
      "MATH-08"
    ],
    "proposedTopics": "rates of change, graphs, derivative intuition and optimization limits",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-016-L01",
        "parentModuleId": "CM-016",
        "familyOrParent": "Math / CM-016 Change and calculus awareness",
        "learningObjective": "Explain slopes and rates of change from graphs",
        "relatedCompetencies": [
          "MATH-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-016-L02",
        "parentModuleId": "CM-016",
        "familyOrParent": "Math / CM-016 Change and calculus awareness",
        "learningObjective": "Use derivative intuition to reason about optimization",
        "relatedCompetencies": [
          "MATH-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-016-L03",
        "parentModuleId": "CM-016",
        "familyOrParent": "Math / CM-016 Change and calculus awareness",
        "learningObjective": "Recognize cases requiring advanced calculus beyond introduction",
        "relatedCompetencies": [
          "MATH-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-017",
    "family": "Programming",
    "division": "foundations-programming",
    "title": "Program semantics in any chosen language",
    "candidateCompetencyIds": [
      "PROG-01",
      "PROG-04"
    ],
    "proposedTopics": "values, names, control flow, references, mutable versus immutable",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-017-L01",
        "parentModuleId": "CM-017",
        "familyOrParent": "Programming / CM-017 Program semantics in any chosen language",
        "learningObjective": "Distinguish values, variables, expressions and state",
        "relatedCompetencies": [
          "PROG-01",
          "PROG-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-017-L01"
      },
      {
        "id": "CM-017-L02",
        "parentModuleId": "CM-017",
        "familyOrParent": "Programming / CM-017 Program semantics in any chosen language",
        "learningObjective": "Trace selection, iteration and function calls in a chosen language",
        "relatedCompetencies": [
          "PROG-01",
          "PROG-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-017-L02"
      },
      {
        "id": "CM-017-L03",
        "parentModuleId": "CM-017",
        "familyOrParent": "Programming / CM-017 Program semantics in any chosen language",
        "learningObjective": "Explain mutability, aliasing and references with examples",
        "relatedCompetencies": [
          "PROG-01",
          "PROG-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-017-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-018",
    "family": "Programming",
    "division": "foundations-programming",
    "title": "Algorithms as code",
    "candidateCompetencyIds": [
      "PROG-02",
      "PROG-03"
    ],
    "proposedTopics": "pseudocode, functions, parameters, returns, modular breakdown",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-018-L01",
        "parentModuleId": "CM-018",
        "familyOrParent": "Programming / CM-018 Algorithms as code",
        "learningObjective": "Convert pseudocode into a callable function",
        "relatedCompetencies": [
          "PROG-02",
          "PROG-03"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-018-L01"
      },
      {
        "id": "CM-018-L02",
        "parentModuleId": "CM-018",
        "familyOrParent": "Programming / CM-018 Algorithms as code",
        "learningObjective": "Design inputs, outputs and return values",
        "relatedCompetencies": [
          "PROG-02",
          "PROG-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-018-L03",
        "parentModuleId": "CM-018",
        "familyOrParent": "Programming / CM-018 Algorithms as code",
        "learningObjective": "Break an algorithm into named, testable subprocedures",
        "relatedCompetencies": [
          "PROG-02",
          "PROG-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 1,
    "totalLeafCount": 3,
    "publicationStatus": "partially_authored"
  },
  {
    "id": "CM-019",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Python first run and expressions",
    "candidateCompetencyIds": [
      "PROG-PY-01"
    ],
    "proposedTopics": "safe first run, names, arithmetic, boolean evaluations and output",
    "originalMaterialStatus": "R06 PILOT-REFERENCE; full scope unverified",
    "leaves": [
      {
        "id": "CM-019-L01",
        "parentModuleId": "CM-019",
        "familyOrParent": "Python / CM-019 Python first run and expressions",
        "learningObjective": "Verify a trusted Python interpreter and run a first script",
        "relatedCompetencies": [
          "PROG-PY-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-019-L01"
      },
      {
        "id": "CM-019-L02",
        "parentModuleId": "CM-019",
        "familyOrParent": "Python / CM-019 Python first run and expressions",
        "learningObjective": "Evaluate Python literals, variables and expressions",
        "relatedCompetencies": [
          "PROG-PY-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-019-L02"
      },
      {
        "id": "CM-019-L03",
        "parentModuleId": "CM-019",
        "familyOrParent": "Python / CM-019 Python first run and expressions",
        "learningObjective": "Read console output and distinguish save from run",
        "relatedCompetencies": [
          "PROG-PY-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-019-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-020",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Python strings and input",
    "candidateCompetencyIds": [
      "PROG-PY-02"
    ],
    "proposedTopics": "strings, conversion, reading input, malformed inputs",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-020-L01",
        "parentModuleId": "CM-020",
        "familyOrParent": "Python / CM-020 Python strings and input",
        "learningObjective": "Create and transform strings using indexing and methods",
        "relatedCompetencies": [
          "PROG-PY-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-020-L01"
      },
      {
        "id": "CM-020-L02",
        "parentModuleId": "CM-020",
        "familyOrParent": "Python / CM-020 Python strings and input",
        "learningObjective": "Convert textual input to numbers safely",
        "relatedCompetencies": [
          "PROG-PY-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-020-L02"
      },
      {
        "id": "CM-020-L03",
        "parentModuleId": "CM-020",
        "familyOrParent": "Python / CM-020 Python strings and input",
        "learningObjective": "Handle missing and invalid user input",
        "relatedCompetencies": [
          "PROG-PY-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-020-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-021",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Branches and loops",
    "candidateCompetencyIds": [
      "PROG-PY-03"
    ],
    "proposedTopics": "if/elif/else, for/while, loop traces, termination and boundaries",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-021-L01",
        "parentModuleId": "CM-021",
        "familyOrParent": "Python / CM-021 Branches and loops",
        "learningObjective": "Trace if, elif and else decisions",
        "relatedCompetencies": [
          "PROG-PY-03"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-021-L01"
      },
      {
        "id": "CM-021-L02",
        "parentModuleId": "CM-021",
        "familyOrParent": "Python / CM-021 Branches and loops",
        "learningObjective": "Implement for loops over bounded collections",
        "relatedCompetencies": [
          "PROG-PY-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-021-L02"
      },
      {
        "id": "CM-021-L03",
        "parentModuleId": "CM-021",
        "familyOrParent": "Python / CM-021 Branches and loops",
        "learningObjective": "Implement while loops and avoid infinite termination errors",
        "relatedCompetencies": [
          "PROG-PY-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-021-L03"
      },
      {
        "id": "CM-021-L04",
        "parentModuleId": "CM-021",
        "familyOrParent": "Python / CM-021 Branches and loops",
        "learningObjective": "Compare nested loop state on small inputs",
        "relatedCompetencies": [
          "PROG-PY-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-021-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-022",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Functions and modular tasks",
    "candidateCompetencyIds": [
      "PROG-PY-04"
    ],
    "proposedTopics": "arguments, return, scopes at beginner level, decomposition",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-022-L01",
        "parentModuleId": "CM-022",
        "familyOrParent": "Python / CM-022 Functions and modular tasks",
        "learningObjective": "Define functions with parameters and return results",
        "relatedCompetencies": [
          "PROG-PY-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-022-L01"
      },
      {
        "id": "CM-022-L02",
        "parentModuleId": "CM-022",
        "familyOrParent": "Python / CM-022 Functions and modular tasks",
        "learningObjective": "Explain local variables and call scope at beginner level",
        "relatedCompetencies": [
          "PROG-PY-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-022-L02"
      },
      {
        "id": "CM-022-L03",
        "parentModuleId": "CM-022",
        "familyOrParent": "Python / CM-022 Functions and modular tasks",
        "learningObjective": "Refactor repeated program logic into functions",
        "relatedCompetencies": [
          "PROG-PY-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-022-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-023",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Sequences and text",
    "candidateCompetencyIds": [
      "PROG-PY-05"
    ],
    "proposedTopics": "indexing, slicing, traversal, transformations, off-by-one errors",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-023-L01",
        "parentModuleId": "CM-023",
        "familyOrParent": "Python / CM-023 Sequences and text",
        "learningObjective": "Index and slice sequences safely",
        "relatedCompetencies": [
          "PROG-PY-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-023-L01"
      },
      {
        "id": "CM-023-L02",
        "parentModuleId": "CM-023",
        "familyOrParent": "Python / CM-023 Sequences and text",
        "learningObjective": "Traverse and transform a list or string",
        "relatedCompetencies": [
          "PROG-PY-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-023-L02"
      },
      {
        "id": "CM-023-L03",
        "parentModuleId": "CM-023",
        "familyOrParent": "Python / CM-023 Sequences and text",
        "learningObjective": "Identify and repair off-by-one errors",
        "relatedCompetencies": [
          "PROG-PY-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-023-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-024",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Collections and lookup",
    "candidateCompetencyIds": [
      "PROG-PY-06"
    ],
    "proposedTopics": "lists, tuples, sets, dicts, lookups and mutation",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-024-L01",
        "parentModuleId": "CM-024",
        "familyOrParent": "Python / CM-024 Collections and lookup",
        "learningObjective": "Choose lists, tuples, sets and dictionaries appropriately",
        "relatedCompetencies": [
          "PROG-PY-06"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-024-L01"
      },
      {
        "id": "CM-024-L02",
        "parentModuleId": "CM-024",
        "familyOrParent": "Python / CM-024 Collections and lookup",
        "learningObjective": "Perform lookup, mutation and counting tasks",
        "relatedCompetencies": [
          "PROG-PY-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-024-L02"
      },
      {
        "id": "CM-024-L03",
        "parentModuleId": "CM-024",
        "familyOrParent": "Python / CM-024 Collections and lookup",
        "learningObjective": "Explain missing-key and duplicate-value behavior",
        "relatedCompetencies": [
          "PROG-PY-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-024-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-025",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Files and JSON data",
    "candidateCompetencyIds": [
      "PROG-PY-07"
    ],
    "proposedTopics": "open/read/write, encoding basics, JSON, absent/malformed data",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-025-L01",
        "parentModuleId": "CM-025",
        "familyOrParent": "Python / CM-025 Files and JSON data",
        "learningObjective": "Read and write UTF-8 text safely",
        "relatedCompetencies": [
          "PROG-PY-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-025-L01"
      },
      {
        "id": "CM-025-L02",
        "parentModuleId": "CM-025",
        "familyOrParent": "Python / CM-025 Files and JSON data",
        "learningObjective": "Serialize and deserialize simple JSON data",
        "relatedCompetencies": [
          "PROG-PY-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-025-L02"
      },
      {
        "id": "CM-025-L03",
        "parentModuleId": "CM-025",
        "familyOrParent": "Python / CM-025 Files and JSON data",
        "learningObjective": "Handle absent files, malformed JSON and paths",
        "relatedCompetencies": [
          "PROG-PY-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-025-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-026",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Testing, exceptions and debugging",
    "candidateCompetencyIds": [
      "PROG-PY-08"
    ],
    "proposedTopics": "traceback, assert, test cases, exceptions, reproducibility",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-026-L01",
        "parentModuleId": "CM-026",
        "familyOrParent": "Python / CM-026 Testing, exceptions and debugging",
        "learningObjective": "Read Python tracebacks and isolate the failing statement",
        "relatedCompetencies": [
          "PROG-PY-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-026-L02",
        "parentModuleId": "CM-026",
        "familyOrParent": "Python / CM-026 Testing, exceptions and debugging",
        "learningObjective": "Write assertions for normal and edge cases",
        "relatedCompetencies": [
          "PROG-PY-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-026-L03",
        "parentModuleId": "CM-026",
        "familyOrParent": "Python / CM-026 Testing, exceptions and debugging",
        "learningObjective": "Catch expected exceptions without hiding bugs",
        "relatedCompetencies": [
          "PROG-PY-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-027",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Scope, identity and imports",
    "candidateCompetencyIds": [
      "PROG-PY-09"
    ],
    "proposedTopics": "mutability, aliasing, local scope, imports and debugging",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-027-L01",
        "parentModuleId": "CM-027",
        "familyOrParent": "Python / CM-027 Scope, identity and imports",
        "learningObjective": "Explain local versus enclosing or global name lookup",
        "relatedCompetencies": [
          "PROG-PY-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-027-L02",
        "parentModuleId": "CM-027",
        "familyOrParent": "Python / CM-027 Scope, identity and imports",
        "learningObjective": "Trace aliasing and mutable-object behavior",
        "relatedCompetencies": [
          "PROG-PY-09"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-027-L03",
        "parentModuleId": "CM-027",
        "familyOrParent": "Python / CM-027 Scope, identity and imports",
        "learningObjective": "Import a module and locate its documentation",
        "relatedCompetencies": [
          "PROG-PY-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-028",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Modules and isolated environments",
    "candidateCompetencyIds": [
      "PROG-PY-10"
    ],
    "proposedTopics": "virtual environments, package documentation, versions, packages",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-028-L01",
        "parentModuleId": "CM-028",
        "familyOrParent": "Python / CM-028 Modules and isolated environments",
        "learningObjective": "Create and activate a project virtual environment",
        "relatedCompetencies": [
          "PROG-PY-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-028-L02",
        "parentModuleId": "CM-028",
        "familyOrParent": "Python / CM-028 Modules and isolated environments",
        "learningObjective": "Install a package from a trusted source with version awareness",
        "relatedCompetencies": [
          "PROG-PY-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-028-L03",
        "parentModuleId": "CM-028",
        "familyOrParent": "Python / CM-028 Modules and isolated environments",
        "learningObjective": "Reproduce an environment from documented dependencies",
        "relatedCompetencies": [
          "PROG-PY-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-029",
    "family": "Python",
    "division": "foundations-programming",
    "title": "Python OOP introduction",
    "candidateCompetencyIds": [
      "PROG-PY-11"
    ],
    "proposedTopics": "classes, composition, object state, interfaces and trade-offs",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-029-L01",
        "parentModuleId": "CM-029",
        "familyOrParent": "Python / CM-029 Python OOP introduction",
        "learningObjective": "Define a class with meaningful state and methods",
        "relatedCompetencies": [
          "PROG-PY-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-029-L02",
        "parentModuleId": "CM-029",
        "familyOrParent": "Python / CM-029 Python OOP introduction",
        "learningObjective": "Compare composition, inheritance and plain functions",
        "relatedCompetencies": [
          "PROG-PY-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-029-L03",
        "parentModuleId": "CM-029",
        "familyOrParent": "Python / CM-029 Python OOP introduction",
        "learningObjective": "Test class behavior without unnecessary abstraction",
        "relatedCompetencies": [
          "PROG-PY-11"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-030",
    "family": "JavaScript",
    "division": "foundations-programming",
    "title": "JavaScript first principles",
    "candidateCompetencyIds": [
      "PROG-JS-01"
    ],
    "proposedTopics": "browser console, declarations, values, equality and type conversions",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-030-L01",
        "parentModuleId": "CM-030",
        "familyOrParent": "JavaScript / CM-030 JavaScript first principles",
        "learningObjective": "Run JavaScript in a browser developer console",
        "relatedCompetencies": [
          "PROG-JS-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-030-L01"
      },
      {
        "id": "CM-030-L02",
        "parentModuleId": "CM-030",
        "familyOrParent": "JavaScript / CM-030 JavaScript first principles",
        "learningObjective": "Compare declarations, values and type conversions",
        "relatedCompetencies": [
          "PROG-JS-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-030-L02"
      },
      {
        "id": "CM-030-L03",
        "parentModuleId": "CM-030",
        "familyOrParent": "JavaScript / CM-030 JavaScript first principles",
        "learningObjective": "Explain equality behavior with representative cases",
        "relatedCompetencies": [
          "PROG-JS-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-030-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-031",
    "family": "JavaScript",
    "division": "foundations-programming",
    "title": "JavaScript program control",
    "candidateCompetencyIds": [
      "PROG-JS-02"
    ],
    "proposedTopics": "conditions, loops, functions, outputs and errors",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-031-L01",
        "parentModuleId": "CM-031",
        "familyOrParent": "JavaScript / CM-031 JavaScript program control",
        "learningObjective": "Implement conditions and loops in JavaScript",
        "relatedCompetencies": [
          "PROG-JS-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-031-L01"
      },
      {
        "id": "CM-031-L02",
        "parentModuleId": "CM-031",
        "familyOrParent": "JavaScript / CM-031 JavaScript program control",
        "learningObjective": "Design a function with parameters and return values",
        "relatedCompetencies": [
          "PROG-JS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-031-L02"
      },
      {
        "id": "CM-031-L03",
        "parentModuleId": "CM-031",
        "familyOrParent": "JavaScript / CM-031 JavaScript program control",
        "learningObjective": "Debug typical JavaScript errors and unintended coercion",
        "relatedCompetencies": [
          "PROG-JS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-031-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-032",
    "family": "JavaScript",
    "division": "foundations-programming",
    "title": "Arrays, objects and modules",
    "candidateCompetencyIds": [
      "PROG-JS-03"
    ],
    "proposedTopics": "array methods, object data, imports, decomposition",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-032-L01",
        "parentModuleId": "CM-032",
        "familyOrParent": "JavaScript / CM-032 Arrays, objects and modules",
        "learningObjective": "Transform arrays without accidental mutation",
        "relatedCompetencies": [
          "PROG-JS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-032-L01"
      },
      {
        "id": "CM-032-L02",
        "parentModuleId": "CM-032",
        "familyOrParent": "JavaScript / CM-032 Arrays, objects and modules",
        "learningObjective": "Represent related fields in objects",
        "relatedCompetencies": [
          "PROG-JS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-032-L02"
      },
      {
        "id": "CM-032-L03",
        "parentModuleId": "CM-032",
        "familyOrParent": "JavaScript / CM-032 Arrays, objects and modules",
        "learningObjective": "Split and import JavaScript code using modules",
        "relatedCompetencies": [
          "PROG-JS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 2,
    "totalLeafCount": 3,
    "publicationStatus": "partially_authored"
  },
  {
    "id": "CM-033",
    "family": "JavaScript",
    "division": "foundations-programming",
    "title": "Async operations",
    "candidateCompetencyIds": [
      "PROG-JS-04"
    ],
    "proposedTopics": "promises, async/await, thrown errors, loading/failure flows",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-033-L01",
        "parentModuleId": "CM-033",
        "familyOrParent": "JavaScript / CM-033 Async operations",
        "learningObjective": "Explain asynchronous requests and promise states",
        "relatedCompetencies": [
          "PROG-JS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-033-L02",
        "parentModuleId": "CM-033",
        "familyOrParent": "JavaScript / CM-033 Async operations",
        "learningObjective": "Use async and await with successful and failing operations",
        "relatedCompetencies": [
          "PROG-JS-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-033-L03",
        "parentModuleId": "CM-033",
        "familyOrParent": "JavaScript / CM-033 Async operations",
        "learningObjective": "Implement error and loading transitions",
        "relatedCompetencies": [
          "PROG-JS-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-034",
    "family": "Engineering",
    "division": "foundations-programming",
    "title": "Version-control basics",
    "candidateCompetencyIds": [
      "TOOL-01"
    ],
    "proposedTopics": "diff, status, stage, commit, recovery and history",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-034-L01",
        "parentModuleId": "CM-034",
        "familyOrParent": "Engineering / CM-034 Version-control basics",
        "learningObjective": "Inspect Git status and changes before committing",
        "relatedCompetencies": [
          "TOOL-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-034-L01"
      },
      {
        "id": "CM-034-L02",
        "parentModuleId": "CM-034",
        "familyOrParent": "Engineering / CM-034 Version-control basics",
        "learningObjective": "Create a local commit and inspect history",
        "relatedCompetencies": [
          "TOOL-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-034-L02"
      },
      {
        "id": "CM-034-L03",
        "parentModuleId": "CM-034",
        "familyOrParent": "Engineering / CM-034 Version-control basics",
        "learningObjective": "Undo a safe local change without erasing unrelated work",
        "relatedCompetencies": [
          "TOOL-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-034-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-035",
    "family": "Engineering",
    "division": "foundations-programming",
    "title": "Branches and reviewed changes",
    "candidateCompetencyIds": [
      "TOOL-02"
    ],
    "proposedTopics": "branch, merge, PR awareness, conflicts and rollback concepts",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-035-L01",
        "parentModuleId": "CM-035",
        "familyOrParent": "Engineering / CM-035 Branches and reviewed changes",
        "learningObjective": "Create and switch branches for isolated changes",
        "relatedCompetencies": [
          "TOOL-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-035-L01"
      },
      {
        "id": "CM-035-L02",
        "parentModuleId": "CM-035",
        "familyOrParent": "Engineering / CM-035 Branches and reviewed changes",
        "learningObjective": "Explain a pull request review and merge conflict",
        "relatedCompetencies": [
          "TOOL-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-035-L02"
      },
      {
        "id": "CM-035-L03",
        "parentModuleId": "CM-035",
        "familyOrParent": "Engineering / CM-035 Branches and reviewed changes",
        "learningObjective": "Practice non-destructive branch recovery",
        "relatedCompetencies": [
          "TOOL-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-035-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-036",
    "family": "Engineering",
    "division": "foundations-programming",
    "title": "Executable testing and diagnosis",
    "candidateCompetencyIds": [
      "TOOL-03",
      "TOOL-04"
    ],
    "proposedTopics": "test pyramid awareness, reproduce, troubleshoot, report errors",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-036-L01",
        "parentModuleId": "CM-036",
        "familyOrParent": "Engineering / CM-036 Executable testing and diagnosis",
        "learningObjective": "Write small deterministic automated tests",
        "relatedCompetencies": [
          "TOOL-03",
          "TOOL-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-036-L01"
      },
      {
        "id": "CM-036-L02",
        "parentModuleId": "CM-036",
        "familyOrParent": "Engineering / CM-036 Executable testing and diagnosis",
        "learningObjective": "Reproduce and isolate a failing test",
        "relatedCompetencies": [
          "TOOL-03",
          "TOOL-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-036-L02"
      },
      {
        "id": "CM-036-L03",
        "parentModuleId": "CM-036",
        "familyOrParent": "Engineering / CM-036 Executable testing and diagnosis",
        "learningObjective": "Create an actionable bug report with expected versus actual behavior",
        "relatedCompetencies": [
          "TOOL-03",
          "TOOL-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-036-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-037",
    "family": "Engineering",
    "division": "foundations-programming",
    "title": "Documentation and responsible projects",
    "candidateCompetencyIds": [
      "TOOL-05"
    ],
    "proposedTopics": "README, reproducible demo, portfolio claims and change notes",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-037-L01",
        "parentModuleId": "CM-037",
        "familyOrParent": "Engineering / CM-037 Documentation and responsible projects",
        "learningObjective": "Write a README with setup and reproduction steps",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-037-L01"
      },
      {
        "id": "CM-037-L02",
        "parentModuleId": "CM-037",
        "familyOrParent": "Engineering / CM-037 Documentation and responsible projects",
        "learningObjective": "Explain project decisions, trade-offs and limitations",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-037-L03",
        "parentModuleId": "CM-037",
        "familyOrParent": "Engineering / CM-037 Documentation and responsible projects",
        "learningObjective": "Prepare honest evidence for a project demonstration",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 1,
    "totalLeafCount": 3,
    "publicationStatus": "partially_authored"
  },
  {
    "id": "CM-038",
    "family": "Engineering",
    "division": "foundations-programming",
    "title": "Secrets, dependency hygiene and licenses",
    "candidateCompetencyIds": [
      "TOOL-06"
    ],
    "proposedTopics": "API keys, secrets, ignored files, dependency review, safe reuse",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-038-L01",
        "parentModuleId": "CM-038",
        "familyOrParent": "Engineering / CM-038 Secrets, dependency hygiene and licenses",
        "learningObjective": "Keep secrets outside source control and logs",
        "relatedCompetencies": [
          "TOOL-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-038-L02",
        "parentModuleId": "CM-038",
        "familyOrParent": "Engineering / CM-038 Secrets, dependency hygiene and licenses",
        "learningObjective": "Identify risky dependency and license assumptions",
        "relatedCompetencies": [
          "TOOL-06"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-038-L03",
        "parentModuleId": "CM-038",
        "familyOrParent": "Engineering / CM-038 Secrets, dependency hygiene and licenses",
        "learningObjective": "Explain safe attribution and third-party asset reuse",
        "relatedCompetencies": [
          "TOOL-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-039",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Computer representation",
    "candidateCompetencyIds": [
      "CS-01"
    ],
    "proposedTopics": "binary, bits, bytes, CPU, memory, file representation and units",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-039-L01",
        "parentModuleId": "CM-039",
        "familyOrParent": "CS-Core / CM-039 Computer representation",
        "learningObjective": "Represent numbers and text as bits and bytes",
        "relatedCompetencies": [
          "CS-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-039-L01"
      },
      {
        "id": "CM-039-L02",
        "parentModuleId": "CM-039",
        "familyOrParent": "CS-Core / CM-039 Computer representation",
        "learningObjective": "Compare CPU, RAM, storage and basic instruction execution",
        "relatedCompetencies": [
          "CS-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-039-L02"
      },
      {
        "id": "CM-039-L03",
        "parentModuleId": "CM-039",
        "familyOrParent": "CS-Core / CM-039 Computer representation",
        "learningObjective": "Convert storage units and reason about encoding",
        "relatedCompetencies": [
          "CS-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-039-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-040",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Processes and scheduling",
    "candidateCompetencyIds": [
      "CS-02"
    ],
    "proposedTopics": "process/thread, context switch, scheduling and timing diagrams",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-040-L01",
        "parentModuleId": "CM-040",
        "familyOrParent": "CS-Core / CM-040 Processes and scheduling",
        "learningObjective": "Distinguish processes, threads and programs",
        "relatedCompetencies": [
          "CS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-040-L01"
      },
      {
        "id": "CM-040-L02",
        "parentModuleId": "CM-040",
        "familyOrParent": "CS-Core / CM-040 Processes and scheduling",
        "learningObjective": "Trace a simple scheduling timeline",
        "relatedCompetencies": [
          "CS-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-040-L02"
      },
      {
        "id": "CM-040-L03",
        "parentModuleId": "CM-040",
        "familyOrParent": "CS-Core / CM-040 Processes and scheduling",
        "learningObjective": "Explain context switching and scheduling trade-offs",
        "relatedCompetencies": [
          "CS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-040-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-041",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Concurrency and deadlock",
    "candidateCompetencyIds": [
      "CS-03"
    ],
    "proposedTopics": "races, locks, critical sections, wait graphs and deadlock",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-041-L01",
        "parentModuleId": "CM-041",
        "familyOrParent": "CS-Core / CM-041 Concurrency and deadlock",
        "learningObjective": "Illustrate race conditions with interleaved steps",
        "relatedCompetencies": [
          "CS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-041-L01"
      },
      {
        "id": "CM-041-L02",
        "parentModuleId": "CM-041",
        "familyOrParent": "CS-Core / CM-041 Concurrency and deadlock",
        "learningObjective": "Compare locking and critical sections",
        "relatedCompetencies": [
          "CS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-041-L02"
      },
      {
        "id": "CM-041-L03",
        "parentModuleId": "CM-041",
        "familyOrParent": "CS-Core / CM-041 Concurrency and deadlock",
        "learningObjective": "Diagnose deadlock using a wait-for graph",
        "relatedCompetencies": [
          "CS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-041-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-042",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Memory, files and I/O",
    "candidateCompetencyIds": [
      "CS-04"
    ],
    "proposedTopics": "virtual memory, address space, files, permissions, process I/O",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-042-L01",
        "parentModuleId": "CM-042",
        "familyOrParent": "CS-Core / CM-042 Memory, files and I/O",
        "learningObjective": "Explain virtual memory and address spaces",
        "relatedCompetencies": [
          "CS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-042-L01"
      },
      {
        "id": "CM-042-L02",
        "parentModuleId": "CM-042",
        "familyOrParent": "CS-Core / CM-042 Memory, files and I/O",
        "learningObjective": "Interpret file permissions and process I/O",
        "relatedCompetencies": [
          "CS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-042-L02"
      },
      {
        "id": "CM-042-L03",
        "parentModuleId": "CM-042",
        "familyOrParent": "CS-Core / CM-042 Memory, files and I/O",
        "learningObjective": "Compare buffered I/O and storage access scenarios",
        "relatedCompetencies": [
          "CS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-042-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-043",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Networking foundations",
    "candidateCompetencyIds": [
      "CS-05"
    ],
    "proposedTopics": "DNS, IP, ports, TCP/UDP, routing intuition, HTTPS",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-043-L01",
        "parentModuleId": "CM-043",
        "familyOrParent": "CS-Core / CM-043 Networking foundations",
        "learningObjective": "Trace DNS resolution and an IP-based connection",
        "relatedCompetencies": [
          "CS-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-043-L01"
      },
      {
        "id": "CM-043-L02",
        "parentModuleId": "CM-043",
        "familyOrParent": "CS-Core / CM-043 Networking foundations",
        "learningObjective": "Compare TCP and UDP for concrete use cases",
        "relatedCompetencies": [
          "CS-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-043-L02"
      },
      {
        "id": "CM-043-L03",
        "parentModuleId": "CM-043",
        "familyOrParent": "CS-Core / CM-043 Networking foundations",
        "learningObjective": "Explain ports, routing and HTTPS protection at a basic level",
        "relatedCompetencies": [
          "CS-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-043-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-044",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "HTTP communication",
    "candidateCompetencyIds": [
      "CS-06"
    ],
    "proposedTopics": "request, response, methods, status, headers, JSON and error cases",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-044-L01",
        "parentModuleId": "CM-044",
        "familyOrParent": "CS-Core / CM-044 HTTP communication",
        "learningObjective": "Trace an HTTP request, response and headers",
        "relatedCompetencies": [
          "CS-06"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-044-L01"
      },
      {
        "id": "CM-044-L02",
        "parentModuleId": "CM-044",
        "familyOrParent": "CS-Core / CM-044 HTTP communication",
        "learningObjective": "Select methods and status codes for typical actions",
        "relatedCompetencies": [
          "CS-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-044-L02"
      },
      {
        "id": "CM-044-L03",
        "parentModuleId": "CM-044",
        "familyOrParent": "CS-Core / CM-044 HTTP communication",
        "learningObjective": "Debug missing resources, malformed JSON and network errors",
        "relatedCompetencies": [
          "CS-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-044-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-045",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Relational structure",
    "candidateCompetencyIds": [
      "CS-07"
    ],
    "proposedTopics": "tables, row grain, keys, nulls, referential integrity",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-045-L01",
        "parentModuleId": "CM-045",
        "familyOrParent": "CS-Core / CM-045 Relational structure",
        "learningObjective": "Identify rows, columns, keys and table grain",
        "relatedCompetencies": [
          "CS-07"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-045-L01"
      },
      {
        "id": "CM-045-L02",
        "parentModuleId": "CM-045",
        "familyOrParent": "CS-Core / CM-045 Relational structure",
        "learningObjective": "Explain NULL and referential integrity",
        "relatedCompetencies": [
          "CS-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-045-L02"
      },
      {
        "id": "CM-045-L03",
        "parentModuleId": "CM-045",
        "familyOrParent": "CS-Core / CM-045 Relational structure",
        "learningObjective": "Find duplicate keys and inconsistent relationships",
        "relatedCompetencies": [
          "CS-07"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-045-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-046",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "SQL foundations",
    "candidateCompetencyIds": [
      "CS-08"
    ],
    "proposedTopics": "SELECT, WHERE, ORDER BY, LIMIT, NULL, safe conditions",
    "originalMaterialStatus": "R06 PILOT-REFERENCE; full scope unverified",
    "leaves": [
      {
        "id": "CM-046-L01",
        "parentModuleId": "CM-046",
        "familyOrParent": "CS-Core / CM-046 SQL foundations",
        "learningObjective": "Write SELECT and WHERE queries on prepared data",
        "relatedCompetencies": [
          "CS-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-046-L01"
      },
      {
        "id": "CM-046-L02",
        "parentModuleId": "CM-046",
        "familyOrParent": "CS-Core / CM-046 SQL foundations",
        "learningObjective": "Handle NULL, ordering and limiting results",
        "relatedCompetencies": [
          "CS-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-046-L02"
      },
      {
        "id": "CM-046-L03",
        "parentModuleId": "CM-046",
        "familyOrParent": "CS-Core / CM-046 SQL foundations",
        "learningObjective": "Predict SQL output for edge-case records",
        "relatedCompetencies": [
          "CS-08"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-046-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-047",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Joins and aggregation",
    "candidateCompetencyIds": [
      "CS-09"
    ],
    "proposedTopics": "joins, one-to-many grain, GROUP BY, HAVING, aggregates",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-047-L01",
        "parentModuleId": "CM-047",
        "familyOrParent": "CS-Core / CM-047 Joins and aggregation",
        "learningObjective": "Build joins and predict row multiplication",
        "relatedCompetencies": [
          "CS-09"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-047-L01"
      },
      {
        "id": "CM-047-L02",
        "parentModuleId": "CM-047",
        "familyOrParent": "CS-Core / CM-047 Joins and aggregation",
        "learningObjective": "Aggregate at the correct grain with GROUP BY",
        "relatedCompetencies": [
          "CS-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-047-L02"
      },
      {
        "id": "CM-047-L03",
        "parentModuleId": "CM-047",
        "familyOrParent": "CS-Core / CM-047 Joins and aggregation",
        "learningObjective": "Distinguish WHERE and HAVING in grouped queries",
        "relatedCompetencies": [
          "CS-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-047-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-048",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "DB design and transactions",
    "candidateCompetencyIds": [
      "CS-10"
    ],
    "proposedTopics": "normalization, indexes, ACID, transactions and isolation awareness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-048-L01",
        "parentModuleId": "CM-048",
        "familyOrParent": "CS-Core / CM-048 DB design and transactions",
        "learningObjective": "Normalize a simple relational schema",
        "relatedCompetencies": [
          "CS-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-048-L01"
      },
      {
        "id": "CM-048-L02",
        "parentModuleId": "CM-048",
        "familyOrParent": "CS-Core / CM-048 DB design and transactions",
        "learningObjective": "Explain index trade-offs with a query example",
        "relatedCompetencies": [
          "CS-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-048-L02"
      },
      {
        "id": "CM-048-L03",
        "parentModuleId": "CM-048",
        "familyOrParent": "CS-Core / CM-048 DB design and transactions",
        "learningObjective": "Trace ACID properties and transaction anomalies",
        "relatedCompetencies": [
          "CS-10"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-048-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-049",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "OOP principles",
    "candidateCompetencyIds": [
      "CS-11"
    ],
    "proposedTopics": "abstraction, encapsulation, polymorphism and interface contracts",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-049-L01",
        "parentModuleId": "CM-049",
        "familyOrParent": "CS-Core / CM-049 OOP principles",
        "learningObjective": "Explain abstraction and encapsulation with code",
        "relatedCompetencies": [
          "CS-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-049-L01"
      },
      {
        "id": "CM-049-L02",
        "parentModuleId": "CM-049",
        "familyOrParent": "CS-Core / CM-049 OOP principles",
        "learningObjective": "Compare composition and inheritance",
        "relatedCompetencies": [
          "CS-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-049-L02"
      },
      {
        "id": "CM-049-L03",
        "parentModuleId": "CM-049",
        "familyOrParent": "CS-Core / CM-049 OOP principles",
        "learningObjective": "Reason about polymorphism and interface contracts",
        "relatedCompetencies": [
          "CS-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-049-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-050",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Requirements and SDLC",
    "candidateCompetencyIds": [
      "CS-12"
    ],
    "proposedTopics": "requirements, acceptance tests, change impact, release lifecycle",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-050-L01",
        "parentModuleId": "CM-050",
        "familyOrParent": "CS-Core / CM-050 Requirements and SDLC",
        "learningObjective": "Elicit requirements and identify acceptance criteria",
        "relatedCompetencies": [
          "CS-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-050-L01"
      },
      {
        "id": "CM-050-L02",
        "parentModuleId": "CM-050",
        "familyOrParent": "CS-Core / CM-050 Requirements and SDLC",
        "learningObjective": "Map change impact across files or services",
        "relatedCompetencies": [
          "CS-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-050-L03",
        "parentModuleId": "CM-050",
        "familyOrParent": "CS-Core / CM-050 Requirements and SDLC",
        "learningObjective": "Compare iterative testing, delivery and maintenance stages",
        "relatedCompetencies": [
          "CS-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 1,
    "totalLeafCount": 3,
    "publicationStatus": "partially_authored"
  },
  {
    "id": "CM-051",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Security and privacy",
    "candidateCompetencyIds": [
      "CS-13"
    ],
    "proposedTopics": "authentication versus authorization, secrets, abuse and privacy",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-051-L01",
        "parentModuleId": "CM-051",
        "familyOrParent": "CS-Core / CM-051 Security and privacy",
        "learningObjective": "Distinguish authentication, authorization and identity",
        "relatedCompetencies": [
          "CS-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-051-L02",
        "parentModuleId": "CM-051",
        "familyOrParent": "CS-Core / CM-051 Security and privacy",
        "learningObjective": "Identify insecure storage and exposed secrets",
        "relatedCompetencies": [
          "CS-13"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-051-L03",
        "parentModuleId": "CM-051",
        "familyOrParent": "CS-Core / CM-051 Security and privacy",
        "learningObjective": "Explain safe data handling and common web risks",
        "relatedCompetencies": [
          "CS-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-052",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Responsible AI",
    "candidateCompetencyIds": [
      "CS-14"
    ],
    "proposedTopics": "bias, consent, provenance, evaluation and limits",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-052-L01",
        "parentModuleId": "CM-052",
        "familyOrParent": "CS-Core / CM-052 Responsible AI",
        "learningObjective": "Identify data provenance and consent concerns",
        "relatedCompetencies": [
          "CS-14"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-052-L02",
        "parentModuleId": "CM-052",
        "familyOrParent": "CS-Core / CM-052 Responsible AI",
        "learningObjective": "Discuss bias and evaluation limitations of AI outputs",
        "relatedCompetencies": [
          "CS-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-052-L03",
        "parentModuleId": "CM-052",
        "familyOrParent": "CS-Core / CM-052 Responsible AI",
        "learningObjective": "Design a human-verifiable AI-assisted workflow",
        "relatedCompetencies": [
          "CS-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-053",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Distributed-system awareness",
    "candidateCompetencyIds": [
      "CS-15"
    ],
    "proposedTopics": "parallel work, failures, partial availability and consistency trade-offs",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-053-L01",
        "parentModuleId": "CM-053",
        "familyOrParent": "CS-Core / CM-053 Distributed-system awareness",
        "learningObjective": "Recognize concurrency and partial network failure",
        "relatedCompetencies": [
          "CS-15"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-053-L02",
        "parentModuleId": "CM-053",
        "familyOrParent": "CS-Core / CM-053 Distributed-system awareness",
        "learningObjective": "Explain replication and consistency trade-offs",
        "relatedCompetencies": [
          "CS-15"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-053-L03",
        "parentModuleId": "CM-053",
        "familyOrParent": "CS-Core / CM-053 Distributed-system awareness",
        "learningObjective": "Reason about retries and idempotency at introduction level",
        "relatedCompetencies": [
          "CS-15"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-054",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Human-computer interaction",
    "candidateCompetencyIds": [
      "CS-16"
    ],
    "proposedTopics": "usability, accessible controls, errors and user flows",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-054-L01",
        "parentModuleId": "CM-054",
        "familyOrParent": "CS-Core / CM-054 Human-computer interaction",
        "learningObjective": "Observe a user journey for accessibility obstacles",
        "relatedCompetencies": [
          "CS-16"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-054-L02",
        "parentModuleId": "CM-054",
        "familyOrParent": "CS-Core / CM-054 Human-computer interaction",
        "learningObjective": "Compare error states and actionable recovery guidance",
        "relatedCompetencies": [
          "CS-16"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-054-L03",
        "parentModuleId": "CM-054",
        "familyOrParent": "CS-Core / CM-054 Human-computer interaction",
        "learningObjective": "Evaluate labels, focus order and usability assumptions",
        "relatedCompetencies": [
          "CS-16"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-055",
    "family": "CS-Core",
    "division": "cs-core",
    "title": "Architecture literacy",
    "candidateCompetencyIds": [
      "CS-17"
    ],
    "proposedTopics": "components, data flow, boundaries, interfaces and alternatives",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-055-L01",
        "parentModuleId": "CM-055",
        "familyOrParent": "CS-Core / CM-055 Architecture literacy",
        "learningObjective": "Draw a component and data-flow diagram",
        "relatedCompetencies": [
          "CS-17"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-055-L02",
        "parentModuleId": "CM-055",
        "familyOrParent": "CS-Core / CM-055 Architecture literacy",
        "learningObjective": "Describe boundaries, inputs, outputs and dependencies",
        "relatedCompetencies": [
          "CS-17"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-055-L03",
        "parentModuleId": "CM-055",
        "familyOrParent": "CS-Core / CM-055 Architecture literacy",
        "learningObjective": "Compare maintainability trade-offs between alternative designs",
        "relatedCompetencies": [
          "CS-17"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-056",
    "family": "DSA",
    "division": "dsa",
    "title": "Collections and complexity",
    "candidateCompetencyIds": [
      "DSA-01",
      "DSA-02"
    ],
    "proposedTopics": "operations, time and space reasoning, complexity examples",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-056-L01",
        "parentModuleId": "CM-056",
        "familyOrParent": "DSA / CM-056 Collections and complexity",
        "learningObjective": "Compare core data structure operations and costs",
        "relatedCompetencies": [
          "DSA-01",
          "DSA-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-056-L01"
      },
      {
        "id": "CM-056-L02",
        "parentModuleId": "CM-056",
        "familyOrParent": "DSA / CM-056 Collections and complexity",
        "learningObjective": "Estimate time and space for simple loops",
        "relatedCompetencies": [
          "DSA-01",
          "DSA-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-056-L02"
      },
      {
        "id": "CM-056-L03",
        "parentModuleId": "CM-056",
        "familyOrParent": "DSA / CM-056 Collections and complexity",
        "learningObjective": "Relate input growth to asymptotic notation",
        "relatedCompetencies": [
          "DSA-01",
          "DSA-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-056-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-057",
    "family": "DSA",
    "division": "dsa",
    "title": "Arrays, strings and hashing",
    "candidateCompetencyIds": [
      "DSA-03"
    ],
    "proposedTopics": "traversal, frequencies, lookups, complexity, edge cases",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-057-L01",
        "parentModuleId": "CM-057",
        "familyOrParent": "DSA / CM-057 Arrays, strings and hashing",
        "learningObjective": "Traverse arrays and strings with boundaries",
        "relatedCompetencies": [
          "DSA-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-057-L01"
      },
      {
        "id": "CM-057-L02",
        "parentModuleId": "CM-057",
        "familyOrParent": "DSA / CM-057 Arrays, strings and hashing",
        "learningObjective": "Solve frequency and hash lookup problems",
        "relatedCompetencies": [
          "DSA-03"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-057-L02"
      },
      {
        "id": "CM-057-L03",
        "parentModuleId": "CM-057",
        "familyOrParent": "DSA / CM-057 Arrays, strings and hashing",
        "learningObjective": "Explain complexity and collision-related assumptions",
        "relatedCompetencies": [
          "DSA-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-057-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-058",
    "family": "DSA",
    "division": "dsa",
    "title": "Sorting and binary search",
    "candidateCompetencyIds": [
      "DSA-04"
    ],
    "proposedTopics": "sort strategies, sorted invariant, binary search variants",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-058-L01",
        "parentModuleId": "CM-058",
        "familyOrParent": "DSA / CM-058 Sorting and binary search",
        "learningObjective": "Compare elementary sort strategies",
        "relatedCompetencies": [
          "DSA-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-058-L01"
      },
      {
        "id": "CM-058-L02",
        "parentModuleId": "CM-058",
        "familyOrParent": "DSA / CM-058 Sorting and binary search",
        "learningObjective": "Trace binary search and its sorted-data invariant",
        "relatedCompetencies": [
          "DSA-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-058-L02"
      },
      {
        "id": "CM-058-L03",
        "parentModuleId": "CM-058",
        "familyOrParent": "DSA / CM-058 Sorting and binary search",
        "learningObjective": "Fix common off-by-one binary-search variants",
        "relatedCompetencies": [
          "DSA-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-058-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-059",
    "family": "DSA",
    "division": "dsa",
    "title": "Two pointers and windows",
    "candidateCompetencyIds": [
      "DSA-05"
    ],
    "proposedTopics": "two pointers, sliding windows, prefix sums, correctness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-059-L01",
        "parentModuleId": "CM-059",
        "familyOrParent": "DSA / CM-059 Two pointers and windows",
        "learningObjective": "Use two pointers to narrow a search space",
        "relatedCompetencies": [
          "DSA-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-059-L01"
      },
      {
        "id": "CM-059-L02",
        "parentModuleId": "CM-059",
        "familyOrParent": "DSA / CM-059 Two pointers and windows",
        "learningObjective": "Apply a sliding window to a sequence",
        "relatedCompetencies": [
          "DSA-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-059-L02"
      },
      {
        "id": "CM-059-L03",
        "parentModuleId": "CM-059",
        "familyOrParent": "DSA / CM-059 Two pointers and windows",
        "learningObjective": "Compute prefix sums and explain correctness",
        "relatedCompetencies": [
          "DSA-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-059-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-060",
    "family": "DSA",
    "division": "dsa",
    "title": "Recursion",
    "candidateCompetencyIds": [
      "DSA-06"
    ],
    "proposedTopics": "base cases, stack frames, recursion trees and iteration alternatives",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-060-L01",
        "parentModuleId": "CM-060",
        "familyOrParent": "DSA / CM-060 Recursion",
        "learningObjective": "Trace recursive calls and base cases",
        "relatedCompetencies": [
          "DSA-06"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-060-L01"
      },
      {
        "id": "CM-060-L02",
        "parentModuleId": "CM-060",
        "familyOrParent": "DSA / CM-060 Recursion",
        "learningObjective": "Explain recursion stack frames and termination",
        "relatedCompetencies": [
          "DSA-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-060-L02"
      },
      {
        "id": "CM-060-L03",
        "parentModuleId": "CM-060",
        "familyOrParent": "DSA / CM-060 Recursion",
        "learningObjective": "Convert a simple recursion to iteration",
        "relatedCompetencies": [
          "DSA-06"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-060-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-061",
    "family": "DSA",
    "division": "dsa",
    "title": "Lists, stacks and queues",
    "candidateCompetencyIds": [
      "DSA-07"
    ],
    "proposedTopics": "linked pointers, FIFO/LIFO, amortized operations and stack exercises",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-061-L01",
        "parentModuleId": "CM-061",
        "familyOrParent": "DSA / CM-061 Lists, stacks and queues",
        "learningObjective": "Implement stack and queue operations",
        "relatedCompetencies": [
          "DSA-07"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-061-L01"
      },
      {
        "id": "CM-061-L02",
        "parentModuleId": "CM-061",
        "familyOrParent": "DSA / CM-061 Lists, stacks and queues",
        "learningObjective": "Use linked structures and explain pointer updates",
        "relatedCompetencies": [
          "DSA-07"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-061-L02"
      },
      {
        "id": "CM-061-L03",
        "parentModuleId": "CM-061",
        "familyOrParent": "DSA / CM-061 Lists, stacks and queues",
        "learningObjective": "Solve a task using FIFO or LIFO behavior",
        "relatedCompetencies": [
          "DSA-07"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-061-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-062",
    "family": "DSA",
    "division": "dsa",
    "title": "Trees",
    "candidateCompetencyIds": [
      "DSA-08"
    ],
    "proposedTopics": "traversals, BST property, heights and structural edge cases",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-062-L01",
        "parentModuleId": "CM-062",
        "familyOrParent": "DSA / CM-062 Trees",
        "learningObjective": "Traverse binary trees in multiple orders",
        "relatedCompetencies": [
          "DSA-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-062-L01"
      },
      {
        "id": "CM-062-L02",
        "parentModuleId": "CM-062",
        "familyOrParent": "DSA / CM-062 Trees",
        "learningObjective": "Maintain BST ordering through searches",
        "relatedCompetencies": [
          "DSA-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-062-L02"
      },
      {
        "id": "CM-062-L03",
        "parentModuleId": "CM-062",
        "familyOrParent": "DSA / CM-062 Trees",
        "learningObjective": "Reason about depth, balance and empty-tree cases",
        "relatedCompetencies": [
          "DSA-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-062-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-063",
    "family": "DSA",
    "division": "dsa",
    "title": "Heaps and priority",
    "candidateCompetencyIds": [
      "DSA-09"
    ],
    "proposedTopics": "heap operations, priority queues, common patterns",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-063-L01",
        "parentModuleId": "CM-063",
        "familyOrParent": "DSA / CM-063 Heaps and priority",
        "learningObjective": "Implement heap insertion and extraction conceptually",
        "relatedCompetencies": [
          "DSA-09"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-063-L01"
      },
      {
        "id": "CM-063-L02",
        "parentModuleId": "CM-063",
        "familyOrParent": "DSA / CM-063 Heaps and priority",
        "learningObjective": "Use a priority queue for ordered processing",
        "relatedCompetencies": [
          "DSA-09"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-063-L02"
      },
      {
        "id": "CM-063-L03",
        "parentModuleId": "CM-063",
        "familyOrParent": "DSA / CM-063 Heaps and priority",
        "learningObjective": "Compare heap selection with sorting alternatives",
        "relatedCompetencies": [
          "DSA-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-063-L03"
      }
    ],
    "publishedLeafCount": 3,
    "totalLeafCount": 3,
    "publicationStatus": "published"
  },
  {
    "id": "CM-064",
    "family": "DSA",
    "division": "dsa",
    "title": "Graphs and traversal",
    "candidateCompetencyIds": [
      "DSA-10"
    ],
    "proposedTopics": "adjacency, BFS queue, DFS stack/recursion, visited sets",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-064-L01",
        "parentModuleId": "CM-064",
        "familyOrParent": "DSA / CM-064 Graphs and traversal",
        "learningObjective": "Represent graphs as adjacency lists",
        "relatedCompetencies": [
          "DSA-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-064-L01"
      },
      {
        "id": "CM-064-L02",
        "parentModuleId": "CM-064",
        "familyOrParent": "DSA / CM-064 Graphs and traversal",
        "learningObjective": "Implement BFS with a queue and visited structure",
        "relatedCompetencies": [
          "DSA-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-064-L02"
      },
      {
        "id": "CM-064-L03",
        "parentModuleId": "CM-064",
        "familyOrParent": "DSA / CM-064 Graphs and traversal",
        "learningObjective": "Implement DFS with explicit stack or recursion",
        "relatedCompetencies": [
          "DSA-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-064-L03"
      },
      {
        "id": "CM-064-L04",
        "parentModuleId": "CM-064",
        "familyOrParent": "DSA / CM-064 Graphs and traversal",
        "learningObjective": "Diagnose traversal cycles and disconnected components",
        "relatedCompetencies": [
          "DSA-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-064-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-065",
    "family": "DSA",
    "division": "dsa",
    "title": "Greedy design",
    "candidateCompetencyIds": [
      "DSA-11"
    ],
    "proposedTopics": "exchange idea, counterexample, sorting and proof intuition",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-065-L01",
        "parentModuleId": "CM-065",
        "familyOrParent": "DSA / CM-065 Greedy design",
        "learningObjective": "Choose a plausible greedy ordering",
        "relatedCompetencies": [
          "DSA-11"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-065-L01"
      },
      {
        "id": "CM-065-L02",
        "parentModuleId": "CM-065",
        "familyOrParent": "DSA / CM-065 Greedy design",
        "learningObjective": "Construct counterexamples to greedy proposals",
        "relatedCompetencies": [
          "DSA-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-065-L03",
        "parentModuleId": "CM-065",
        "familyOrParent": "DSA / CM-065 Greedy design",
        "learningObjective": "Explain an exchange argument on a simple example",
        "relatedCompetencies": [
          "DSA-11"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 1,
    "totalLeafCount": 3,
    "publicationStatus": "partially_authored"
  },
  {
    "id": "CM-066",
    "family": "DSA",
    "division": "dsa",
    "title": "Backtracking and search",
    "candidateCompetencyIds": [
      "DSA-12"
    ],
    "proposedTopics": "state trees, pruning, combination generation",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-066-L01",
        "parentModuleId": "CM-066",
        "familyOrParent": "DSA / CM-066 Backtracking and search",
        "learningObjective": "Model a state tree for combinational search",
        "relatedCompetencies": [
          "DSA-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-066-L02",
        "parentModuleId": "CM-066",
        "familyOrParent": "DSA / CM-066 Backtracking and search",
        "learningObjective": "Apply pruning without omitting valid solutions",
        "relatedCompetencies": [
          "DSA-12"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-066-L03",
        "parentModuleId": "CM-066",
        "familyOrParent": "DSA / CM-066 Backtracking and search",
        "learningObjective": "Analyze branching and memory trade-offs",
        "relatedCompetencies": [
          "DSA-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-067",
    "family": "DSA",
    "division": "dsa",
    "title": "Dynamic programming",
    "candidateCompetencyIds": [
      "DSA-13"
    ],
    "proposedTopics": "state, recurrence, memoization, tabulation, limits",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-067-L01",
        "parentModuleId": "CM-067",
        "familyOrParent": "DSA / CM-067 Dynamic programming",
        "learningObjective": "Define a dynamic-programming state and recurrence",
        "relatedCompetencies": [
          "DSA-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-067-L02",
        "parentModuleId": "CM-067",
        "familyOrParent": "DSA / CM-067 Dynamic programming",
        "learningObjective": "Compare memoization and tabulation",
        "relatedCompetencies": [
          "DSA-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-067-L03",
        "parentModuleId": "CM-067",
        "familyOrParent": "DSA / CM-067 Dynamic programming",
        "learningObjective": "Recognize overlapping subproblems and invalid state design",
        "relatedCompetencies": [
          "DSA-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-068",
    "family": "DSA",
    "division": "dsa",
    "title": "Bitwise and representation",
    "candidateCompetencyIds": [
      "DSA-14"
    ],
    "proposedTopics": "bit operators, masks, integer boundaries",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-068-L01",
        "parentModuleId": "CM-068",
        "familyOrParent": "DSA / CM-068 Bitwise and representation",
        "learningObjective": "Trace bitwise AND, OR, XOR and shifts",
        "relatedCompetencies": [
          "DSA-14"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-068-L02",
        "parentModuleId": "CM-068",
        "familyOrParent": "DSA / CM-068 Bitwise and representation",
        "learningObjective": "Use bit masks for set membership",
        "relatedCompetencies": [
          "DSA-14"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-068-L03",
        "parentModuleId": "CM-068",
        "familyOrParent": "DSA / CM-068 Bitwise and representation",
        "learningObjective": "Reason about signed integer and width boundaries",
        "relatedCompetencies": [
          "DSA-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-069",
    "family": "DSA",
    "division": "dsa",
    "title": "Mixed unfamiliar interviews",
    "candidateCompetencyIds": [
      "DSA-15"
    ],
    "proposedTopics": "varied novel tasks, timing as separate evidence, explanation",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-069-L01",
        "parentModuleId": "CM-069",
        "familyOrParent": "DSA / CM-069 Mixed unfamiliar interviews",
        "learningObjective": "Analyze an unseen mixed-pattern coding question",
        "relatedCompetencies": [
          "DSA-15"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-069-L02",
        "parentModuleId": "CM-069",
        "familyOrParent": "DSA / CM-069 Mixed unfamiliar interviews",
        "learningObjective": "Explain a solution with complexity and counterexamples",
        "relatedCompetencies": [
          "DSA-15"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-069-L03",
        "parentModuleId": "CM-069",
        "familyOrParent": "DSA / CM-069 Mixed unfamiliar interviews",
        "learningObjective": "Practice optional timed coding under documented conditions",
        "relatedCompetencies": [
          "DSA-15"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-070",
    "family": "Placement",
    "division": "placement",
    "title": "Arithmetic aptitude",
    "candidateCompetencyIds": [
      "APT-01"
    ],
    "proposedTopics": "ratios, percentages, profit/loss, rates, time strategy",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-070-L01",
        "parentModuleId": "CM-070",
        "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
        "learningObjective": "Compute ratios, averages and percent changes",
        "relatedCompetencies": [
          "APT-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-070-L01"
      },
      {
        "id": "CM-070-L02",
        "parentModuleId": "CM-070",
        "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
        "learningObjective": "Solve profit, loss, discounts and interest problems",
        "relatedCompetencies": [
          "APT-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-070-L02"
      },
      {
        "id": "CM-070-L03",
        "parentModuleId": "CM-070",
        "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
        "learningObjective": "Compare shortcut methods with mathematically justified methods",
        "relatedCompetencies": [
          "APT-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-070-L03"
      },
      {
        "id": "CM-070-L04",
        "parentModuleId": "CM-070",
        "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
        "learningObjective": "Solve mixtures and weighted-average cases",
        "relatedCompetencies": [
          "APT-01"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-070-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-071",
    "family": "Placement",
    "division": "placement",
    "title": "Applied aptitude and interpretation",
    "candidateCompetencyIds": [
      "APT-02"
    ],
    "proposedTopics": "series, work/rates, speed-distance, tables and graphs",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-071-L01",
        "parentModuleId": "CM-071",
        "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
        "learningObjective": "Solve work-rate and combined-work questions",
        "relatedCompetencies": [
          "APT-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-071-L01"
      },
      {
        "id": "CM-071-L02",
        "parentModuleId": "CM-071",
        "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
        "learningObjective": "Solve speed, distance and time questions",
        "relatedCompetencies": [
          "APT-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-071-L02"
      },
      {
        "id": "CM-071-L03",
        "parentModuleId": "CM-071",
        "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
        "learningObjective": "Interpret multi-table charts and data sets",
        "relatedCompetencies": [
          "APT-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-071-L03"
      },
      {
        "id": "CM-071-L04",
        "parentModuleId": "CM-071",
        "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
        "learningObjective": "Analyze numeric series and patterns",
        "relatedCompetencies": [
          "APT-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-071-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-072",
    "family": "Placement",
    "division": "placement",
    "title": "Logical reasoning",
    "candidateCompetencyIds": [
      "APT-03"
    ],
    "proposedTopics": "arrangements, deductions, syllogisms, patterns, constraints",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-072-L01",
        "parentModuleId": "CM-072",
        "familyOrParent": "Placement / CM-072 Logical reasoning",
        "learningObjective": "Represent arrangements as explicit constraints",
        "relatedCompetencies": [
          "APT-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-072-L01"
      },
      {
        "id": "CM-072-L02",
        "parentModuleId": "CM-072",
        "familyOrParent": "Placement / CM-072 Logical reasoning",
        "learningObjective": "Solve syllogisms and logical deductions",
        "relatedCompetencies": [
          "APT-03"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-072-L02"
      },
      {
        "id": "CM-072-L03",
        "parentModuleId": "CM-072",
        "familyOrParent": "Placement / CM-072 Logical reasoning",
        "learningObjective": "Distinguish valid inference from plausible guessing",
        "relatedCompetencies": [
          "APT-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-072-L03"
      },
      {
        "id": "CM-072-L04",
        "parentModuleId": "CM-072",
        "familyOrParent": "Placement / CM-072 Logical reasoning",
        "learningObjective": "Practice multi-step reasoning puzzles",
        "relatedCompetencies": [
          "APT-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-072-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-073",
    "family": "Placement",
    "division": "placement",
    "title": "Verbal ability",
    "candidateCompetencyIds": [
      "APT-04"
    ],
    "proposedTopics": "reading, grammar, inference, vocabulary and context",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-073-L01",
        "parentModuleId": "CM-073",
        "familyOrParent": "Placement / CM-073 Verbal ability",
        "learningObjective": "Find claims and evidence in reading passages",
        "relatedCompetencies": [
          "APT-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-073-L01"
      },
      {
        "id": "CM-073-L02",
        "parentModuleId": "CM-073",
        "familyOrParent": "Placement / CM-073 Verbal ability",
        "learningObjective": "Choose grammar and sentence-correction alternatives",
        "relatedCompetencies": [
          "APT-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-073-L02"
      },
      {
        "id": "CM-073-L03",
        "parentModuleId": "CM-073",
        "familyOrParent": "Placement / CM-073 Verbal ability",
        "learningObjective": "Infer context-sensitive word meanings",
        "relatedCompetencies": [
          "APT-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-073-L03"
      },
      {
        "id": "CM-073-L04",
        "parentModuleId": "CM-073",
        "familyOrParent": "Placement / CM-073 Verbal ability",
        "learningObjective": "Summarize an argument without adding unsupported facts",
        "relatedCompetencies": [
          "APT-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-073-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-074",
    "family": "Placement",
    "division": "placement",
    "title": "Mock screening strategy",
    "candidateCompetencyIds": [
      "APT-05"
    ],
    "proposedTopics": "timed/untimed, error review, reasoning/coding sections",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-074-L01",
        "parentModuleId": "CM-074",
        "familyOrParent": "Placement / CM-074 Mock screening strategy",
        "learningObjective": "Distinguish untimed learning from timed simulation",
        "relatedCompetencies": [
          "APT-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-074-L01"
      },
      {
        "id": "CM-074-L02",
        "parentModuleId": "CM-074",
        "familyOrParent": "Placement / CM-074 Mock screening strategy",
        "learningObjective": "Review section-specific errors without inflated scores",
        "relatedCompetencies": [
          "APT-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-074-L02"
      },
      {
        "id": "CM-074-L03",
        "parentModuleId": "CM-074",
        "familyOrParent": "Placement / CM-074 Mock screening strategy",
        "learningObjective": "Plan aptitude and coding time allocation",
        "relatedCompetencies": [
          "APT-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-074-L03"
      },
      {
        "id": "CM-074-L04",
        "parentModuleId": "CM-074",
        "familyOrParent": "Placement / CM-074 Mock screening strategy",
        "learningObjective": "Identify accommodations and test-condition limits",
        "relatedCompetencies": [
          "APT-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": true,
        "lessonRoute": "#/lesson/CM-074-L04"
      }
    ],
    "publishedLeafCount": 4,
    "totalLeafCount": 4,
    "publicationStatus": "published"
  },
  {
    "id": "CM-075",
    "family": "Placement",
    "division": "placement",
    "title": "Technical communication",
    "candidateCompetencyIds": [
      "APT-06"
    ],
    "proposedTopics": "explain code, reasoning, trade-offs, design and debugging",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-075-L01",
        "parentModuleId": "CM-075",
        "familyOrParent": "Placement / CM-075 Technical communication",
        "learningObjective": "Explain a programming solution aloud or in writing",
        "relatedCompetencies": [
          "APT-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-075-L02",
        "parentModuleId": "CM-075",
        "familyOrParent": "Placement / CM-075 Technical communication",
        "learningObjective": "Compare technical design alternatives clearly",
        "relatedCompetencies": [
          "APT-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-075-L03",
        "parentModuleId": "CM-075",
        "familyOrParent": "Placement / CM-075 Technical communication",
        "learningObjective": "Describe debugging evidence and uncertainty",
        "relatedCompetencies": [
          "APT-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-076",
    "family": "Placement",
    "division": "placement",
    "title": "Resume and portfolio evidence",
    "candidateCompetencyIds": [
      "APT-07"
    ],
    "proposedTopics": "truthful skills/project claims, README and demonstration",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-076-L01",
        "parentModuleId": "CM-076",
        "familyOrParent": "Placement / CM-076 Resume and portfolio evidence",
        "learningObjective": "Prepare a factually defensible resume entry",
        "relatedCompetencies": [
          "APT-07"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-076-L02",
        "parentModuleId": "CM-076",
        "familyOrParent": "Placement / CM-076 Resume and portfolio evidence",
        "learningObjective": "Show project setup, screenshots and test artifacts",
        "relatedCompetencies": [
          "APT-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-076-L03",
        "parentModuleId": "CM-076",
        "familyOrParent": "Placement / CM-076 Resume and portfolio evidence",
        "learningObjective": "Explain personal contributions and AI assistance honestly",
        "relatedCompetencies": [
          "APT-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-077",
    "family": "Placement",
    "division": "placement",
    "title": "Interviews and teamwork",
    "candidateCompetencyIds": [
      "APT-08"
    ],
    "proposedTopics": "STAR, listening, conversation, appropriate group discussions",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-077-L01",
        "parentModuleId": "CM-077",
        "familyOrParent": "Placement / CM-077 Interviews and teamwork",
        "learningObjective": "Structure an interview example using a situation/task/action/result pattern",
        "relatedCompetencies": [
          "APT-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-077-L02",
        "parentModuleId": "CM-077",
        "familyOrParent": "Placement / CM-077 Interviews and teamwork",
        "learningObjective": "Practice listening and clarifying questions",
        "relatedCompetencies": [
          "APT-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-077-L03",
        "parentModuleId": "CM-077",
        "familyOrParent": "Placement / CM-077 Interviews and teamwork",
        "learningObjective": "Participate respectfully in a group discussion",
        "relatedCompetencies": [
          "APT-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-077-L04",
        "parentModuleId": "CM-077",
        "familyOrParent": "Placement / CM-077 Interviews and teamwork",
        "learningObjective": "Explain eligibility checks and safe job-application practices",
        "relatedCompetencies": [
          "APT-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 4,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-078",
    "family": "Exploration",
    "division": "tracks-exploration",
    "title": "Try a web page",
    "candidateCompetencyIds": [
      "EXP-01"
    ],
    "proposedTopics": "semantic page, basic styling, preview and explain work",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-078-L01",
        "parentModuleId": "CM-078",
        "familyOrParent": "Exploration / CM-078 Try a web page",
        "learningObjective": "Build a small semantic HTML page",
        "relatedCompetencies": [
          "EXP-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-078-L02",
        "parentModuleId": "CM-078",
        "familyOrParent": "Exploration / CM-078 Try a web page",
        "learningObjective": "Style and preview the page in a browser",
        "relatedCompetencies": [
          "EXP-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-078-L03",
        "parentModuleId": "CM-078",
        "familyOrParent": "Exploration / CM-078 Try a web page",
        "learningObjective": "Explain and revise a visible accessibility issue",
        "relatedCompetencies": [
          "EXP-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-079",
    "family": "Exploration",
    "division": "tracks-exploration",
    "title": "Try real SQL",
    "candidateCompetencyIds": [
      "EXP-02"
    ],
    "proposedTopics": "query linked prepared tables and explain join rows",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-079-L01",
        "parentModuleId": "CM-079",
        "familyOrParent": "Exploration / CM-079 Try real SQL",
        "learningObjective": "Load prepared tables and make a first SQL query",
        "relatedCompetencies": [
          "EXP-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-079-L02",
        "parentModuleId": "CM-079",
        "familyOrParent": "Exploration / CM-079 Try real SQL",
        "learningObjective": "Join two prepared tables and predict duplicates",
        "relatedCompetencies": [
          "EXP-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-079-L03",
        "parentModuleId": "CM-079",
        "familyOrParent": "Exploration / CM-079 Try real SQL",
        "learningObjective": "Explain why returned rows are correct",
        "relatedCompetencies": [
          "EXP-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-080",
    "family": "Exploration",
    "division": "tracks-exploration",
    "title": "Try HTTP/API",
    "candidateCompetencyIds": [
      "EXP-03"
    ],
    "proposedTopics": "make request, inspect response and errors with scaffold",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-080-L01",
        "parentModuleId": "CM-080",
        "familyOrParent": "Exploration / CM-080 Try HTTP/API",
        "learningObjective": "Send a safe sample HTTP request",
        "relatedCompetencies": [
          "EXP-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-080-L02",
        "parentModuleId": "CM-080",
        "familyOrParent": "Exploration / CM-080 Try HTTP/API",
        "learningObjective": "Inspect a response status, headers and JSON",
        "relatedCompetencies": [
          "EXP-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-080-L03",
        "parentModuleId": "CM-080",
        "familyOrParent": "Exploration / CM-080 Try HTTP/API",
        "learningObjective": "Explain a failed request and next diagnostic step",
        "relatedCompetencies": [
          "EXP-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-081",
    "family": "Exploration",
    "division": "tracks-exploration",
    "title": "Try a chart",
    "candidateCompetencyIds": [
      "EXP-04"
    ],
    "proposedTopics": "interpret provided chart, identify misleading choices",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-081-L01",
        "parentModuleId": "CM-081",
        "familyOrParent": "Exploration / CM-081 Try a chart",
        "learningObjective": "Choose a chart for a simple comparison",
        "relatedCompetencies": [
          "EXP-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-081-L02",
        "parentModuleId": "CM-081",
        "familyOrParent": "Exploration / CM-081 Try a chart",
        "learningObjective": "Identify truncated axes and misleading labels",
        "relatedCompetencies": [
          "EXP-04"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-081-L03",
        "parentModuleId": "CM-081",
        "familyOrParent": "Exploration / CM-081 Try a chart",
        "learningObjective": "Write a cautious finding based on plotted data",
        "relatedCompetencies": [
          "EXP-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-082",
    "family": "Exploration",
    "division": "tracks-exploration",
    "title": "Try ML concepts",
    "candidateCompetencyIds": [
      "EXP-05"
    ],
    "proposedTopics": "features, target, baseline, leakage awareness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-082-L01",
        "parentModuleId": "CM-082",
        "familyOrParent": "Exploration / CM-082 Try ML concepts",
        "learningObjective": "Identify features, targets and training data",
        "relatedCompetencies": [
          "EXP-05"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-082-L02",
        "parentModuleId": "CM-082",
        "familyOrParent": "Exploration / CM-082 Try ML concepts",
        "learningObjective": "Compare a trivial baseline with model predictions",
        "relatedCompetencies": [
          "EXP-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-082-L03",
        "parentModuleId": "CM-082",
        "familyOrParent": "Exploration / CM-082 Try ML concepts",
        "learningObjective": "Explain what test leakage means conceptually",
        "relatedCompetencies": [
          "EXP-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-083",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Semantic HTML",
    "candidateCompetencyIds": [
      "FE-01"
    ],
    "proposedTopics": "forms, headings, landmarks, lists, links and images",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-083-L01",
        "parentModuleId": "CM-083",
        "familyOrParent": "Frontend / CM-083 Semantic HTML",
        "learningObjective": "Use semantic headings and landmark structure",
        "relatedCompetencies": [
          "FE-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-083-L02",
        "parentModuleId": "CM-083",
        "familyOrParent": "Frontend / CM-083 Semantic HTML",
        "learningObjective": "Build a labeled form with appropriate control types",
        "relatedCompetencies": [
          "FE-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-083-L03",
        "parentModuleId": "CM-083",
        "familyOrParent": "Frontend / CM-083 Semantic HTML",
        "learningObjective": "Add meaningful links, lists and image alternatives",
        "relatedCompetencies": [
          "FE-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-084",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Accessible controls and focus",
    "candidateCompetencyIds": [
      "FE-02",
      "FE-10"
    ],
    "proposedTopics": "labels, focus order, keyboard use, audit and fix",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-084-L01",
        "parentModuleId": "CM-084",
        "familyOrParent": "Frontend / CM-084 Accessible controls and focus",
        "learningObjective": "Implement keyboard-accessible controls",
        "relatedCompetencies": [
          "FE-02",
          "FE-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-084-L02",
        "parentModuleId": "CM-084",
        "familyOrParent": "Frontend / CM-084 Accessible controls and focus",
        "learningObjective": "Trace and repair focus order and visibility",
        "relatedCompetencies": [
          "FE-02",
          "FE-10"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-084-L03",
        "parentModuleId": "CM-084",
        "familyOrParent": "Frontend / CM-084 Accessible controls and focus",
        "learningObjective": "Verify accessible labels and error messages",
        "relatedCompetencies": [
          "FE-02",
          "FE-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-085",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "CSS basics and typography",
    "candidateCompetencyIds": [
      "FE-03"
    ],
    "proposedTopics": "cascade, specificity, box model, text layout",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-085-L01",
        "parentModuleId": "CM-085",
        "familyOrParent": "Frontend / CM-085 CSS basics and typography",
        "learningObjective": "Explain cascade, specificity and inheritance",
        "relatedCompetencies": [
          "FE-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-085-L02",
        "parentModuleId": "CM-085",
        "familyOrParent": "Frontend / CM-085 CSS basics and typography",
        "learningObjective": "Construct layouts using the CSS box model",
        "relatedCompetencies": [
          "FE-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-085-L03",
        "parentModuleId": "CM-085",
        "familyOrParent": "Frontend / CM-085 CSS basics and typography",
        "learningObjective": "Style readable text and responsive spacing",
        "relatedCompetencies": [
          "FE-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-086",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Responsive design",
    "candidateCompetencyIds": [
      "FE-04"
    ],
    "proposedTopics": "flex, grid, breakpoints, overflow, mobile navigation",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-086-L01",
        "parentModuleId": "CM-086",
        "familyOrParent": "Frontend / CM-086 Responsive design",
        "learningObjective": "Build a flexible Flexbox layout",
        "relatedCompetencies": [
          "FE-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-086-L02",
        "parentModuleId": "CM-086",
        "familyOrParent": "Frontend / CM-086 Responsive design",
        "learningObjective": "Build a Grid layout and prevent overflow",
        "relatedCompetencies": [
          "FE-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-086-L03",
        "parentModuleId": "CM-086",
        "familyOrParent": "Frontend / CM-086 Responsive design",
        "learningObjective": "Test a page at narrow widths and zoom",
        "relatedCompetencies": [
          "FE-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-087",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Browser interactivity",
    "candidateCompetencyIds": [
      "FE-05"
    ],
    "proposedTopics": "DOM, event handling, state and data binding",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-087-L01",
        "parentModuleId": "CM-087",
        "familyOrParent": "Frontend / CM-087 Browser interactivity",
        "learningObjective": "Select and update DOM elements safely",
        "relatedCompetencies": [
          "FE-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-087-L02",
        "parentModuleId": "CM-087",
        "familyOrParent": "Frontend / CM-087 Browser interactivity",
        "learningObjective": "Handle events and derive visible state",
        "relatedCompetencies": [
          "FE-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-087-L03",
        "parentModuleId": "CM-087",
        "familyOrParent": "Frontend / CM-087 Browser interactivity",
        "learningObjective": "Explain the flow from input through event to output",
        "relatedCompetencies": [
          "FE-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-088",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Fetch and API failure",
    "candidateCompetencyIds": [
      "FE-06"
    ],
    "proposedTopics": "promises, JSON, loading, errors, network conditions",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-088-L01",
        "parentModuleId": "CM-088",
        "familyOrParent": "Frontend / CM-088 Fetch and API failure",
        "learningObjective": "Fetch JSON and present valid results",
        "relatedCompetencies": [
          "FE-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-088-L02",
        "parentModuleId": "CM-088",
        "familyOrParent": "Frontend / CM-088 Fetch and API failure",
        "learningObjective": "Design loading, empty and retry states",
        "relatedCompetencies": [
          "FE-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-088-L03",
        "parentModuleId": "CM-088",
        "familyOrParent": "Frontend / CM-088 Fetch and API failure",
        "learningObjective": "Handle HTTP and network failure without misleading UI",
        "relatedCompetencies": [
          "FE-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-089",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Components and UI state",
    "candidateCompetencyIds": [
      "FE-07",
      "FE-08"
    ],
    "proposedTopics": "components, forms, validation, navigation, shared state",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-089-L01",
        "parentModuleId": "CM-089",
        "familyOrParent": "Frontend / CM-089 Components and UI state",
        "learningObjective": "Decompose a UI into components",
        "relatedCompetencies": [
          "FE-07",
          "FE-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-089-L02",
        "parentModuleId": "CM-089",
        "familyOrParent": "Frontend / CM-089 Components and UI state",
        "learningObjective": "Validate form values and show targeted errors",
        "relatedCompetencies": [
          "FE-07",
          "FE-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-089-L03",
        "parentModuleId": "CM-089",
        "familyOrParent": "Frontend / CM-089 Components and UI state",
        "learningObjective": "Manage navigation and shared UI state consistently",
        "relatedCompetencies": [
          "FE-07",
          "FE-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-090",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "All application states",
    "candidateCompetencyIds": [
      "FE-09"
    ],
    "proposedTopics": "loading, empty, error, retry, no-permission, offline",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-090-L01",
        "parentModuleId": "CM-090",
        "familyOrParent": "Frontend / CM-090 All application states",
        "learningObjective": "Represent loading, empty, unauthorized and offline states",
        "relatedCompetencies": [
          "FE-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-090-L02",
        "parentModuleId": "CM-090",
        "familyOrParent": "Frontend / CM-090 All application states",
        "learningObjective": "Build a retry route without losing input",
        "relatedCompetencies": [
          "FE-09"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-090-L03",
        "parentModuleId": "CM-090",
        "familyOrParent": "Frontend / CM-090 All application states",
        "learningObjective": "Check focus and screen-reader announcements after errors",
        "relatedCompetencies": [
          "FE-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-091",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Testing and performance",
    "candidateCompetencyIds": [
      "FE-11",
      "FE-14"
    ],
    "proposedTopics": "unit tests, user journeys, metrics, performance regressions",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-091-L01",
        "parentModuleId": "CM-091",
        "familyOrParent": "Frontend / CM-091 Testing and performance",
        "learningObjective": "Test UI units and critical user journeys",
        "relatedCompetencies": [
          "FE-11",
          "FE-14"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-091-L02",
        "parentModuleId": "CM-091",
        "familyOrParent": "Frontend / CM-091 Testing and performance",
        "learningObjective": "Measure and explain a performance regression",
        "relatedCompetencies": [
          "FE-11",
          "FE-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-091-L03",
        "parentModuleId": "CM-091",
        "familyOrParent": "Frontend / CM-091 Testing and performance",
        "learningObjective": "Verify keyboard and accessible usage in a test plan",
        "relatedCompetencies": [
          "FE-11",
          "FE-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-092",
    "family": "Frontend",
    "division": "tracks-exploration",
    "title": "Deployment and independent capstone",
    "candidateCompetencyIds": [
      "FE-12",
      "FE-13"
    ],
    "proposedTopics": "build, deploy, docs, tests, UX and transfer modifications",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-092-L01",
        "parentModuleId": "CM-092",
        "familyOrParent": "Frontend / CM-092 Deployment and independent capstone",
        "learningObjective": "Build and deploy a small static frontend safely",
        "relatedCompetencies": [
          "FE-12",
          "FE-13"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-092-L02",
        "parentModuleId": "CM-092",
        "familyOrParent": "Frontend / CM-092 Deployment and independent capstone",
        "learningObjective": "Prepare frontend project documentation and tests",
        "relatedCompetencies": [
          "FE-12",
          "FE-13"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-092-L03",
        "parentModuleId": "CM-092",
        "familyOrParent": "Frontend / CM-092 Deployment and independent capstone",
        "learningObjective": "Complete an independently explainable accessible frontend capstone",
        "relatedCompetencies": [
          "FE-12",
          "FE-13"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-093",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "HTTP services and CRUD",
    "candidateCompetencyIds": [
      "BE-01",
      "BE-02"
    ],
    "proposedTopics": "routes, JSON, methods, status, resources and response semantics",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-093-L01",
        "parentModuleId": "CM-093",
        "familyOrParent": "Backend / CM-093 HTTP services and CRUD",
        "learningObjective": "Create a small HTTP endpoint and JSON response",
        "relatedCompetencies": [
          "BE-01",
          "BE-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-093-L02",
        "parentModuleId": "CM-093",
        "familyOrParent": "Backend / CM-093 HTTP services and CRUD",
        "learningObjective": "Implement CRUD resource operations",
        "relatedCompetencies": [
          "BE-01",
          "BE-02"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-093-L03",
        "parentModuleId": "CM-093",
        "familyOrParent": "Backend / CM-093 HTTP services and CRUD",
        "learningObjective": "Choose correct HTTP statuses and response contracts",
        "relatedCompetencies": [
          "BE-01",
          "BE-02"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-094",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Input validation and errors",
    "candidateCompetencyIds": [
      "BE-03"
    ],
    "proposedTopics": "schemas, negative cases, safe errors, invalid input",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-094-L01",
        "parentModuleId": "CM-094",
        "familyOrParent": "Backend / CM-094 Input validation and errors",
        "learningObjective": "Validate malformed and missing request inputs",
        "relatedCompetencies": [
          "BE-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-094-L02",
        "parentModuleId": "CM-094",
        "familyOrParent": "Backend / CM-094 Input validation and errors",
        "learningObjective": "Return safe, useful errors without revealing secrets",
        "relatedCompetencies": [
          "BE-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-094-L03",
        "parentModuleId": "CM-094",
        "familyOrParent": "Backend / CM-094 Input validation and errors",
        "learningObjective": "Test negative cases against a boundary schema",
        "relatedCompetencies": [
          "BE-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-095",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Relational schemas and migration",
    "candidateCompetencyIds": [
      "BE-04"
    ],
    "proposedTopics": "keys, constraints, migration changes, rollback",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-095-L01",
        "parentModuleId": "CM-095",
        "familyOrParent": "Backend / CM-095 Relational schemas and migration",
        "learningObjective": "Design relational keys and constraints for an API",
        "relatedCompetencies": [
          "BE-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-095-L02",
        "parentModuleId": "CM-095",
        "familyOrParent": "Backend / CM-095 Relational schemas and migration",
        "learningObjective": "Write a safe schema migration",
        "relatedCompetencies": [
          "BE-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-095-L03",
        "parentModuleId": "CM-095",
        "familyOrParent": "Backend / CM-095 Relational schemas and migration",
        "learningObjective": "Explain rollback and compatibility after a schema change",
        "relatedCompetencies": [
          "BE-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-096",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Parameterized SQL and reporting",
    "candidateCompetencyIds": [
      "BE-05"
    ],
    "proposedTopics": "queries, parameters, aggregate accuracy, indexes awareness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-096-L01",
        "parentModuleId": "CM-096",
        "familyOrParent": "Backend / CM-096 Parameterized SQL and reporting",
        "learningObjective": "Use parameterized SQL against untrusted inputs",
        "relatedCompetencies": [
          "BE-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-096-L02",
        "parentModuleId": "CM-096",
        "familyOrParent": "Backend / CM-096 Parameterized SQL and reporting",
        "learningObjective": "Write grouped reporting queries without wrong grain",
        "relatedCompetencies": [
          "BE-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-096-L03",
        "parentModuleId": "CM-096",
        "familyOrParent": "Backend / CM-096 Parameterized SQL and reporting",
        "learningObjective": "Inspect a simple query plan and indexing trade-off",
        "relatedCompetencies": [
          "BE-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-097",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Authentication",
    "candidateCompetencyIds": [
      "BE-06"
    ],
    "proposedTopics": "sessions/password hashes, safe defaults, secure boundaries",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-097-L01",
        "parentModuleId": "CM-097",
        "familyOrParent": "Backend / CM-097 Authentication",
        "learningObjective": "Explain authentication and session lifecycles",
        "relatedCompetencies": [
          "BE-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-097-L02",
        "parentModuleId": "CM-097",
        "familyOrParent": "Backend / CM-097 Authentication",
        "learningObjective": "Store password verifier data safely in principle",
        "relatedCompetencies": [
          "BE-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-097-L03",
        "parentModuleId": "CM-097",
        "familyOrParent": "Backend / CM-097 Authentication",
        "learningObjective": "Test login and logout boundary cases",
        "relatedCompetencies": [
          "BE-06"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-098",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Resource authorization",
    "candidateCompetencyIds": [
      "BE-07"
    ],
    "proposedTopics": "ownership, roles, object-level checks, negative abuse tests",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-098-L01",
        "parentModuleId": "CM-098",
        "familyOrParent": "Backend / CM-098 Resource authorization",
        "learningObjective": "Enforce resource ownership on server requests",
        "relatedCompetencies": [
          "BE-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-098-L02",
        "parentModuleId": "CM-098",
        "familyOrParent": "Backend / CM-098 Resource authorization",
        "learningObjective": "Test an unauthorized object-ID substitution",
        "relatedCompetencies": [
          "BE-07"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-098-L03",
        "parentModuleId": "CM-098",
        "familyOrParent": "Backend / CM-098 Resource authorization",
        "learningObjective": "Explain difference between UI hiding and server authorization",
        "relatedCompetencies": [
          "BE-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-099",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Transactions and consistency",
    "candidateCompetencyIds": [
      "BE-08"
    ],
    "proposedTopics": "atomic changes, partial failure, idempotency awareness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-099-L01",
        "parentModuleId": "CM-099",
        "familyOrParent": "Backend / CM-099 Transactions and consistency",
        "learningObjective": "Group data changes within transactions",
        "relatedCompetencies": [
          "BE-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-099-L02",
        "parentModuleId": "CM-099",
        "familyOrParent": "Backend / CM-099 Transactions and consistency",
        "learningObjective": "Reproduce a partial-failure consistency bug",
        "relatedCompetencies": [
          "BE-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-099-L03",
        "parentModuleId": "CM-099",
        "familyOrParent": "Backend / CM-099 Transactions and consistency",
        "learningObjective": "Reason about safe retries and idempotency",
        "relatedCompetencies": [
          "BE-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-100",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "API testing and observability",
    "candidateCompetencyIds": [
      "BE-09",
      "BE-10"
    ],
    "proposedTopics": "integration tests, logs, correlation, safe failure reports",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-100-L01",
        "parentModuleId": "CM-100",
        "familyOrParent": "Backend / CM-100 API testing and observability",
        "learningObjective": "Write API integration tests with isolated fixtures",
        "relatedCompetencies": [
          "BE-09",
          "BE-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-100-L02",
        "parentModuleId": "CM-100",
        "familyOrParent": "Backend / CM-100 API testing and observability",
        "learningObjective": "Record diagnostic logs without leaking personal data",
        "relatedCompetencies": [
          "BE-09",
          "BE-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-100-L03",
        "parentModuleId": "CM-100",
        "familyOrParent": "Backend / CM-100 API testing and observability",
        "learningObjective": "Trace a failed request across services",
        "relatedCompetencies": [
          "BE-09",
          "BE-10"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-101",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Secrets, deployment and maintenance",
    "candidateCompetencyIds": [
      "BE-11",
      "BE-12"
    ],
    "proposedTopics": "env vars, health checks, deployment, no credentials in source",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-101-L01",
        "parentModuleId": "CM-101",
        "familyOrParent": "Backend / CM-101 Secrets, deployment and maintenance",
        "learningObjective": "Load configuration from environment secrets",
        "relatedCompetencies": [
          "BE-11",
          "BE-12"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-101-L02",
        "parentModuleId": "CM-101",
        "familyOrParent": "Backend / CM-101 Secrets, deployment and maintenance",
        "learningObjective": "Define a basic health check and deployment procedure",
        "relatedCompetencies": [
          "BE-11",
          "BE-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-101-L03",
        "parentModuleId": "CM-101",
        "familyOrParent": "Backend / CM-101 Secrets, deployment and maintenance",
        "learningObjective": "Explain safe rollback and incident triage",
        "relatedCompetencies": [
          "BE-11",
          "BE-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-102",
    "family": "Backend",
    "division": "tracks-exploration",
    "title": "Independent secured API capstone",
    "candidateCompetencyIds": [
      "BE-13"
    ],
    "proposedTopics": "valid requirements, correct API, security gate, tests and explanation",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-102-L01",
        "parentModuleId": "CM-102",
        "familyOrParent": "Backend / CM-102 Independent secured API capstone",
        "learningObjective": "Define a secure API capstone's acceptance criteria",
        "relatedCompetencies": [
          "BE-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-102-L02",
        "parentModuleId": "CM-102",
        "familyOrParent": "Backend / CM-102 Independent secured API capstone",
        "learningObjective": "Implement and test its critical workflows",
        "relatedCompetencies": [
          "BE-13"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-102-L03",
        "parentModuleId": "CM-102",
        "familyOrParent": "Backend / CM-102 Independent secured API capstone",
        "learningObjective": "Demonstrate security negative tests and explain the design",
        "relatedCompetencies": [
          "BE-13"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-103",
    "family": "FullStack",
    "division": "tracks-exploration",
    "title": "Client/API integration",
    "candidateCompetencyIds": [
      "FS-01",
      "FS-02"
    ],
    "proposedTopics": "request and data contracts, errors, versions and response handling",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-103-L01",
        "parentModuleId": "CM-103",
        "familyOrParent": "FullStack / CM-103 Client/API integration",
        "learningObjective": "Define frontend-backend request and response contracts",
        "relatedCompetencies": [
          "FS-01",
          "FS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-103-L02",
        "parentModuleId": "CM-103",
        "familyOrParent": "FullStack / CM-103 Client/API integration",
        "learningObjective": "Integrate a client with a real API endpoint",
        "relatedCompetencies": [
          "FS-01",
          "FS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-103-L03",
        "parentModuleId": "CM-103",
        "familyOrParent": "FullStack / CM-103 Client/API integration",
        "learningObjective": "Handle version mismatches and error propagation",
        "relatedCompetencies": [
          "FS-01",
          "FS-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-104",
    "family": "FullStack",
    "division": "tracks-exploration",
    "title": "Cross-layer authentication",
    "candidateCompetencyIds": [
      "FS-03"
    ],
    "proposedTopics": "session, UI authorization limits, server checks and edge cases",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-104-L01",
        "parentModuleId": "CM-104",
        "familyOrParent": "FullStack / CM-104 Cross-layer authentication",
        "learningObjective": "Compare cookie session and token approaches",
        "relatedCompetencies": [
          "FS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-104-L02",
        "parentModuleId": "CM-104",
        "familyOrParent": "FullStack / CM-104 Cross-layer authentication",
        "learningObjective": "Enforce server-side authorization for cross-layer features",
        "relatedCompetencies": [
          "FS-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-104-L03",
        "parentModuleId": "CM-104",
        "familyOrParent": "FullStack / CM-104 Cross-layer authentication",
        "learningObjective": "Test expired and unauthorized sessions in the UI and API",
        "relatedCompetencies": [
          "FS-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-105",
    "family": "FullStack",
    "division": "tracks-exploration",
    "title": "End-to-end testing",
    "candidateCompetencyIds": [
      "FS-04"
    ],
    "proposedTopics": "browser/API/database flows, assertions, isolation and failure modes",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-105-L01",
        "parentModuleId": "CM-105",
        "familyOrParent": "FullStack / CM-105 End-to-end testing",
        "learningObjective": "Design one end-to-end browser-API-database test",
        "relatedCompetencies": [
          "FS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-105-L02",
        "parentModuleId": "CM-105",
        "familyOrParent": "FullStack / CM-105 End-to-end testing",
        "learningObjective": "Isolate test data and restore state",
        "relatedCompetencies": [
          "FS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-105-L03",
        "parentModuleId": "CM-105",
        "familyOrParent": "FullStack / CM-105 End-to-end testing",
        "learningObjective": "Diagnose cross-layer failures from reproducible evidence",
        "relatedCompetencies": [
          "FS-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-106",
    "family": "FullStack",
    "division": "tracks-exploration",
    "title": "Deployment and integrated capstone",
    "candidateCompetencyIds": [
      "FS-05",
      "FS-06"
    ],
    "proposedTopics": "build and debug multiple layers, evidence, critical gates",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-106-L01",
        "parentModuleId": "CM-106",
        "familyOrParent": "FullStack / CM-106 Deployment and integrated capstone",
        "learningObjective": "Deploy an integrated small application",
        "relatedCompetencies": [
          "FS-05",
          "FS-06"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-106-L02",
        "parentModuleId": "CM-106",
        "familyOrParent": "FullStack / CM-106 Deployment and integrated capstone",
        "learningObjective": "Diagnose partial failures across frontend and API",
        "relatedCompetencies": [
          "FS-05",
          "FS-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-106-L03",
        "parentModuleId": "CM-106",
        "familyOrParent": "FullStack / CM-106 Deployment and integrated capstone",
        "learningObjective": "Build and explain a secure independently evaluated full-stack capstone",
        "relatedCompetencies": [
          "FS-05",
          "FS-06"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-107",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Spreadsheets and formulas",
    "candidateCompetencyIds": [
      "DA-01"
    ],
    "proposedTopics": "tables, formulas, filtering, types, open/free alternatives",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-107-L01",
        "parentModuleId": "CM-107",
        "familyOrParent": "DataAnalyst / CM-107 Spreadsheets and formulas",
        "learningObjective": "Use a free spreadsheet tool and create a clean table",
        "relatedCompetencies": [
          "DA-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-107-L02",
        "parentModuleId": "CM-107",
        "familyOrParent": "DataAnalyst / CM-107 Spreadsheets and formulas",
        "learningObjective": "Apply formulas and filtering to structured data",
        "relatedCompetencies": [
          "DA-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-107-L03",
        "parentModuleId": "CM-107",
        "familyOrParent": "DataAnalyst / CM-107 Spreadsheets and formulas",
        "learningObjective": "Validate data types and missing-cell behavior",
        "relatedCompetencies": [
          "DA-01"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-108",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Data cleaning",
    "candidateCompetencyIds": [
      "DA-02",
      "DA-06"
    ],
    "proposedTopics": "missing values, duplicates, schema, validation rules and lineage",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-108-L01",
        "parentModuleId": "CM-108",
        "familyOrParent": "DataAnalyst / CM-108 Data cleaning",
        "learningObjective": "Detect and explain duplicate or missing records",
        "relatedCompetencies": [
          "DA-02",
          "DA-06"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-108-L02",
        "parentModuleId": "CM-108",
        "familyOrParent": "DataAnalyst / CM-108 Data cleaning",
        "learningObjective": "Apply a documented data-cleaning rule",
        "relatedCompetencies": [
          "DA-02",
          "DA-06"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-108-L03",
        "parentModuleId": "CM-108",
        "familyOrParent": "DataAnalyst / CM-108 Data cleaning",
        "learningObjective": "Record source lineage and validation results",
        "relatedCompetencies": [
          "DA-02",
          "DA-06"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-109",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "SQL filtering",
    "candidateCompetencyIds": [
      "DA-03"
    ],
    "proposedTopics": "SQL filters, expressions, sorting, reuse CS-08 content",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-109-L01",
        "parentModuleId": "CM-109",
        "familyOrParent": "DataAnalyst / CM-109 SQL filtering",
        "learningObjective": "Filter and sort data in SQL",
        "relatedCompetencies": [
          "DA-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-109-L02",
        "parentModuleId": "CM-109",
        "familyOrParent": "DataAnalyst / CM-109 SQL filtering",
        "learningObjective": "Apply safe calculated expressions and NULL conditions",
        "relatedCompetencies": [
          "DA-03"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-109-L03",
        "parentModuleId": "CM-109",
        "familyOrParent": "DataAnalyst / CM-109 SQL filtering",
        "learningObjective": "Reuse shared SQL foundation exercises at analyst depth",
        "relatedCompetencies": [
          "DA-03"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-110",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "SQL joins and grain",
    "candidateCompetencyIds": [
      "DA-04"
    ],
    "proposedTopics": "one-to-many joins, row grain, accidental duplication",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-110-L01",
        "parentModuleId": "CM-110",
        "familyOrParent": "DataAnalyst / CM-110 SQL joins and grain",
        "learningObjective": "Recognize table grain before joining",
        "relatedCompetencies": [
          "DA-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-110-L02",
        "parentModuleId": "CM-110",
        "familyOrParent": "DataAnalyst / CM-110 SQL joins and grain",
        "learningObjective": "Investigate one-to-many row multiplication",
        "relatedCompetencies": [
          "DA-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-110-L03",
        "parentModuleId": "CM-110",
        "familyOrParent": "DataAnalyst / CM-110 SQL joins and grain",
        "learningObjective": "Repair a join that inflates a KPI",
        "relatedCompetencies": [
          "DA-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-111",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "KPI and aggregation",
    "candidateCompetencyIds": [
      "DA-05",
      "DA-07"
    ],
    "proposedTopics": "groups, time windows, correct denominator, business objective",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-111-L01",
        "parentModuleId": "CM-111",
        "familyOrParent": "DataAnalyst / CM-111 KPI and aggregation",
        "learningObjective": "Define business metrics and correct denominators",
        "relatedCompetencies": [
          "DA-05",
          "DA-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-111-L02",
        "parentModuleId": "CM-111",
        "familyOrParent": "DataAnalyst / CM-111 KPI and aggregation",
        "learningObjective": "Aggregate by meaningful time windows",
        "relatedCompetencies": [
          "DA-05",
          "DA-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-111-L03",
        "parentModuleId": "CM-111",
        "familyOrParent": "DataAnalyst / CM-111 KPI and aggregation",
        "learningObjective": "Explain how filtering changes an analytic KPI",
        "relatedCompetencies": [
          "DA-05",
          "DA-07"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-112",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Descriptive stats",
    "candidateCompetencyIds": [
      "DA-08"
    ],
    "proposedTopics": "sampling, correlations, outliers, uncertainty in business context",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-112-L01",
        "parentModuleId": "CM-112",
        "familyOrParent": "DataAnalyst / CM-112 Descriptive stats",
        "learningObjective": "Use descriptive statistics to compare cohorts",
        "relatedCompetencies": [
          "DA-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-112-L02",
        "parentModuleId": "CM-112",
        "familyOrParent": "DataAnalyst / CM-112 Descriptive stats",
        "learningObjective": "Distinguish correlation and causation in a report",
        "relatedCompetencies": [
          "DA-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-112-L03",
        "parentModuleId": "CM-112",
        "familyOrParent": "DataAnalyst / CM-112 Descriptive stats",
        "learningObjective": "Explain sampling limitations and outliers",
        "relatedCompetencies": [
          "DA-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-113",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Visual reasoning",
    "candidateCompetencyIds": [
      "DA-09"
    ],
    "proposedTopics": "chart choice, scales, labels, misleading visualization",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-113-L01",
        "parentModuleId": "CM-113",
        "familyOrParent": "DataAnalyst / CM-113 Visual reasoning",
        "learningObjective": "Choose a graph type for an analytic question",
        "relatedCompetencies": [
          "DA-09"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-113-L02",
        "parentModuleId": "CM-113",
        "familyOrParent": "DataAnalyst / CM-113 Visual reasoning",
        "learningObjective": "Detect misleading scales and truncated axes",
        "relatedCompetencies": [
          "DA-09"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-113-L03",
        "parentModuleId": "CM-113",
        "familyOrParent": "DataAnalyst / CM-113 Visual reasoning",
        "learningObjective": "Improve captions, labels and nonvisual descriptions",
        "relatedCompetencies": [
          "DA-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-114",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Reports and dashboards",
    "candidateCompetencyIds": [
      "DA-10"
    ],
    "proposedTopics": "filters, navigable views, clear communication and accessibility",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-114-L01",
        "parentModuleId": "CM-114",
        "familyOrParent": "DataAnalyst / CM-114 Reports and dashboards",
        "learningObjective": "Build a navigable multi-view report",
        "relatedCompetencies": [
          "DA-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-114-L02",
        "parentModuleId": "CM-114",
        "familyOrParent": "DataAnalyst / CM-114 Reports and dashboards",
        "learningObjective": "Apply accessible filters without breaking metrics",
        "relatedCompetencies": [
          "DA-10"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-114-L03",
        "parentModuleId": "CM-114",
        "familyOrParent": "DataAnalyst / CM-114 Reports and dashboards",
        "learningObjective": "Present a concise stakeholder summary",
        "relatedCompetencies": [
          "DA-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-115",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Stakeholder communication and privacy",
    "candidateCompetencyIds": [
      "DA-11",
      "DA-12"
    ],
    "proposedTopics": "interpret limits, recommendations, consent, minimize data",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-115-L01",
        "parentModuleId": "CM-115",
        "familyOrParent": "DataAnalyst / CM-115 Stakeholder communication and privacy",
        "learningObjective": "Explain uncertainty and limitations to stakeholders",
        "relatedCompetencies": [
          "DA-11",
          "DA-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-115-L02",
        "parentModuleId": "CM-115",
        "familyOrParent": "DataAnalyst / CM-115 Stakeholder communication and privacy",
        "learningObjective": "Minimize personal data in an analysis",
        "relatedCompetencies": [
          "DA-11",
          "DA-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-115-L03",
        "parentModuleId": "CM-115",
        "familyOrParent": "DataAnalyst / CM-115 Stakeholder communication and privacy",
        "learningObjective": "Propose an ethical evidence-supported recommendation",
        "relatedCompetencies": [
          "DA-11",
          "DA-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-116",
    "family": "DataAnalyst",
    "division": "tracks-exploration",
    "title": "Analyst advanced SQL and capstone",
    "candidateCompetencyIds": [
      "DA-13",
      "DA-14"
    ],
    "proposedTopics": "window functions, reproducible analysis and evidence checks",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-116-L01",
        "parentModuleId": "CM-116",
        "familyOrParent": "DataAnalyst / CM-116 Analyst advanced SQL and capstone",
        "learningObjective": "Use a window function for row-aware analysis",
        "relatedCompetencies": [
          "DA-13",
          "DA-14"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-116-L02",
        "parentModuleId": "CM-116",
        "familyOrParent": "DataAnalyst / CM-116 Analyst advanced SQL and capstone",
        "learningObjective": "Validate an advanced SQL finding independently",
        "relatedCompetencies": [
          "DA-13",
          "DA-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-116-L03",
        "parentModuleId": "CM-116",
        "familyOrParent": "DataAnalyst / CM-116 Analyst advanced SQL and capstone",
        "learningObjective": "Deliver a reproducible analyst capstone with a defensible KPI",
        "relatedCompetencies": [
          "DA-13",
          "DA-14"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-117",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Python numerical data",
    "candidateCompetencyIds": [
      "ML-01"
    ],
    "proposedTopics": "pandas, NumPy, loading, cleaning, reproducibility",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-117-L01",
        "parentModuleId": "CM-117",
        "familyOrParent": "AppliedML / CM-117 Python numerical data",
        "learningObjective": "Load and inspect tabular data with Python",
        "relatedCompetencies": [
          "ML-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-117-L02",
        "parentModuleId": "CM-117",
        "familyOrParent": "AppliedML / CM-117 Python numerical data",
        "learningObjective": "Apply NumPy and pandas operations appropriately",
        "relatedCompetencies": [
          "ML-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-117-L03",
        "parentModuleId": "CM-117",
        "familyOrParent": "AppliedML / CM-117 Python numerical data",
        "learningObjective": "Save reproducible data-cleaning and environment steps",
        "relatedCompetencies": [
          "ML-01"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-118",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "ML problem framing",
    "candidateCompetencyIds": [
      "ML-02"
    ],
    "proposedTopics": "features, labels, training, inference, baselines intuition",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-118-L01",
        "parentModuleId": "CM-118",
        "familyOrParent": "AppliedML / CM-118 ML problem framing",
        "learningObjective": "Translate a question into features, targets and evaluation",
        "relatedCompetencies": [
          "ML-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-118-L02",
        "parentModuleId": "CM-118",
        "familyOrParent": "AppliedML / CM-118 ML problem framing",
        "learningObjective": "Explain training versus prediction",
        "relatedCompetencies": [
          "ML-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-118-L03",
        "parentModuleId": "CM-118",
        "familyOrParent": "AppliedML / CM-118 ML problem framing",
        "learningObjective": "Design a trivial baseline and its limitations",
        "relatedCompetencies": [
          "ML-02"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-119",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Dataset split and baseline",
    "candidateCompetencyIds": [
      "ML-03",
      "ML-04"
    ],
    "proposedTopics": "time/group split, simple baseline, no leakage",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-119-L01",
        "parentModuleId": "CM-119",
        "familyOrParent": "AppliedML / CM-119 Dataset split and baseline",
        "learningObjective": "Create train-test splits suited to data grouping or time",
        "relatedCompetencies": [
          "ML-03",
          "ML-04"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-119-L02",
        "parentModuleId": "CM-119",
        "familyOrParent": "AppliedML / CM-119 Dataset split and baseline",
        "learningObjective": "Measure a baseline before model selection",
        "relatedCompetencies": [
          "ML-03",
          "ML-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-119-L03",
        "parentModuleId": "CM-119",
        "familyOrParent": "AppliedML / CM-119 Dataset split and baseline",
        "learningObjective": "Demonstrate why leakage changes reported performance",
        "relatedCompetencies": [
          "ML-03",
          "ML-04"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-120",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Regression",
    "candidateCompetencyIds": [
      "ML-05"
    ],
    "proposedTopics": "metrics, fit, error, overfitting and generalization",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-120-L01",
        "parentModuleId": "CM-120",
        "familyOrParent": "AppliedML / CM-120 Regression",
        "learningObjective": "Train and interpret a basic regression model",
        "relatedCompetencies": [
          "ML-05"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-120-L02",
        "parentModuleId": "CM-120",
        "familyOrParent": "AppliedML / CM-120 Regression",
        "learningObjective": "Compare numerical regression metrics",
        "relatedCompetencies": [
          "ML-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-120-L03",
        "parentModuleId": "CM-120",
        "familyOrParent": "AppliedML / CM-120 Regression",
        "learningObjective": "Diagnose overfitting and generalization problems",
        "relatedCompetencies": [
          "ML-05"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-121",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Classification",
    "candidateCompetencyIds": [
      "ML-06"
    ],
    "proposedTopics": "class balance, thresholds, confusion matrix, precision/recall",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-121-L01",
        "parentModuleId": "CM-121",
        "familyOrParent": "AppliedML / CM-121 Classification",
        "learningObjective": "Train a simple classification model",
        "relatedCompetencies": [
          "ML-06"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-121-L02",
        "parentModuleId": "CM-121",
        "familyOrParent": "AppliedML / CM-121 Classification",
        "learningObjective": "Interpret confusion matrices and class imbalance",
        "relatedCompetencies": [
          "ML-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-121-L03",
        "parentModuleId": "CM-121",
        "familyOrParent": "AppliedML / CM-121 Classification",
        "learningObjective": "Compare precision, recall and threshold choices",
        "relatedCompetencies": [
          "ML-06"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-122",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Validation and safe preprocessing",
    "candidateCompetencyIds": [
      "ML-07",
      "ML-08"
    ],
    "proposedTopics": "cross-validation, train-only fit, pipelines, leak prevention",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-122-L01",
        "parentModuleId": "CM-122",
        "familyOrParent": "AppliedML / CM-122 Validation and safe preprocessing",
        "learningObjective": "Apply cross-validation correctly",
        "relatedCompetencies": [
          "ML-07",
          "ML-08"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-122-L02",
        "parentModuleId": "CM-122",
        "familyOrParent": "AppliedML / CM-122 Validation and safe preprocessing",
        "learningObjective": "Fit transformations within training-only pipelines",
        "relatedCompetencies": [
          "ML-07",
          "ML-08"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-122-L03",
        "parentModuleId": "CM-122",
        "familyOrParent": "AppliedML / CM-122 Validation and safe preprocessing",
        "learningObjective": "Find and repair common preprocessing leakage bugs",
        "relatedCompetencies": [
          "ML-07",
          "ML-08"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-123",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Tuning and model selection",
    "candidateCompetencyIds": [
      "ML-09"
    ],
    "proposedTopics": "validation, tuning, test isolation and failure reports",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-123-L01",
        "parentModuleId": "CM-123",
        "familyOrParent": "AppliedML / CM-123 Tuning and model selection",
        "learningObjective": "Separate tuning data from the final test set",
        "relatedCompetencies": [
          "ML-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-123-L02",
        "parentModuleId": "CM-123",
        "familyOrParent": "AppliedML / CM-123 Tuning and model selection",
        "learningObjective": "Compare candidate models with a justified criterion",
        "relatedCompetencies": [
          "ML-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-123-L03",
        "parentModuleId": "CM-123",
        "familyOrParent": "AppliedML / CM-123 Tuning and model selection",
        "learningObjective": "Document unsuccessful trials and model-selection uncertainty",
        "relatedCompetencies": [
          "ML-09"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-124",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Error and fairness analysis",
    "candidateCompetencyIds": [
      "ML-10"
    ],
    "proposedTopics": "subgroup limits, error slices, incomplete datasets",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-124-L01",
        "parentModuleId": "CM-124",
        "familyOrParent": "AppliedML / CM-124 Error and fairness analysis",
        "learningObjective": "Analyze model errors by subgroup",
        "relatedCompetencies": [
          "ML-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-124-L02",
        "parentModuleId": "CM-124",
        "familyOrParent": "AppliedML / CM-124 Error and fairness analysis",
        "learningObjective": "Explain dataset coverage and fairness limitations",
        "relatedCompetencies": [
          "ML-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-124-L03",
        "parentModuleId": "CM-124",
        "familyOrParent": "AppliedML / CM-124 Error and fairness analysis",
        "learningObjective": "Present uncertainty without unwarranted deployment claims",
        "relatedCompetencies": [
          "ML-10"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-125",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Reproducibility and records",
    "candidateCompetencyIds": [
      "ML-11"
    ],
    "proposedTopics": "license, seeds, versions, dataset lineage, model card awareness",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-125-L01",
        "parentModuleId": "CM-125",
        "familyOrParent": "AppliedML / CM-125 Reproducibility and records",
        "learningObjective": "Record data rights, versions and provenance",
        "relatedCompetencies": [
          "ML-11"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-125-L02",
        "parentModuleId": "CM-125",
        "familyOrParent": "AppliedML / CM-125 Reproducibility and records",
        "learningObjective": "Reproduce training outcomes with controlled randomness",
        "relatedCompetencies": [
          "ML-11"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-125-L03",
        "parentModuleId": "CM-125",
        "familyOrParent": "AppliedML / CM-125 Reproducibility and records",
        "learningObjective": "Create an honest concise model documentation record",
        "relatedCompetencies": [
          "ML-11"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-126",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Independent ML capstone",
    "candidateCompetencyIds": [
      "ML-12"
    ],
    "proposedTopics": "baseline, pipeline, honest performance and reproducible artifact",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-126-L01",
        "parentModuleId": "CM-126",
        "familyOrParent": "AppliedML / CM-126 Independent ML capstone",
        "learningObjective": "State acceptance criteria for an ML capstone",
        "relatedCompetencies": [
          "ML-12"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-126-L02",
        "parentModuleId": "CM-126",
        "familyOrParent": "AppliedML / CM-126 Independent ML capstone",
        "learningObjective": "Train and evaluate a leakage-safe baseline and final model",
        "relatedCompetencies": [
          "ML-12"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-126-L03",
        "parentModuleId": "CM-126",
        "familyOrParent": "AppliedML / CM-126 Independent ML capstone",
        "learningObjective": "Deliver reproducible artifacts and defend model limitations",
        "relatedCompetencies": [
          "ML-12"
        ],
        "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  },
  {
    "id": "CM-127",
    "family": "AppliedML",
    "division": "tracks-exploration",
    "title": "Serving and monitoring extensions",
    "candidateCompetencyIds": [
      "ML-13",
      "ML-14"
    ],
    "proposedTopics": "inference, bad inputs, shift/drift, bounded resources",
    "originalMaterialStatus": "SPEC-ONLY",
    "leaves": [
      {
        "id": "CM-127-L01",
        "parentModuleId": "CM-127",
        "familyOrParent": "AppliedML / CM-127 Serving and monitoring extensions",
        "learningObjective": "Demonstrate a safe inference interface for known inputs",
        "relatedCompetencies": [
          "ML-13",
          "ML-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-127-L02",
        "parentModuleId": "CM-127",
        "familyOrParent": "AppliedML / CM-127 Serving and monitoring extensions",
        "learningObjective": "Detect invalid inputs and monitor simple data shift",
        "relatedCompetencies": [
          "ML-13",
          "ML-14"
        ],
        "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CM-127-L03",
        "parentModuleId": "CM-127",
        "familyOrParent": "AppliedML / CM-127 Serving and monitoring extensions",
        "learningObjective": "Distinguish optional serving and drift work from first-capstone requirements",
        "relatedCompetencies": [
          "ML-13",
          "ML-14"
        ],
        "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
        "materialStatus": "OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 3,
    "publicationStatus": "planned"
  }
]

export const CANONICAL_GAP_SUPPLEMENTS: CurriculumModuleRecord[] = [
  {
    "id": "CG-01",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-01",
    "candidateCompetencyIds": [
      "DIG-01",
      "DIG-02"
    ],
    "proposedTopics": "Compare supported Windows/macOS/Linux setup routes; Resolve blocked installs without reducing device security",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-01-S01",
        "parentModuleId": "CG-01",
        "familyOrParent": "Gap supplement / CG-01",
        "learningObjective": "Compare supported Windows/macOS/Linux setup routes",
        "relatedCompetencies": [
          "DIG-01",
          "DIG-02"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CG-01-S02",
        "parentModuleId": "CG-01",
        "familyOrParent": "Gap supplement / CG-01",
        "learningObjective": "Resolve blocked installs without reducing device security",
        "relatedCompetencies": [
          "DIG-02"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 2,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-02",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-02",
    "candidateCompetencyIds": [
      "LOG-04",
      "PROG-PY-08"
    ],
    "proposedTopics": "Classify install, syntax, runtime, logic and permission errors",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-02-S03",
        "parentModuleId": "CG-02",
        "familyOrParent": "Gap supplement / CG-02",
        "learningObjective": "Classify install, syntax, runtime, logic and permission errors",
        "relatedCompetencies": [
          "LOG-04",
          "PROG-PY-08"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-03",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-03",
    "candidateCompetencyIds": [
      "MATH-01"
    ],
    "proposedTopics": "Repair signed-number and fraction misconceptions",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-03-S04",
        "parentModuleId": "CG-03",
        "familyOrParent": "Gap supplement / CG-03",
        "learningObjective": "Repair signed-number and fraction misconceptions",
        "relatedCompetencies": [
          "MATH-01"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-04",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-04",
    "candidateCompetencyIds": [
      "APT-01"
    ],
    "proposedTopics": "Solve compound interest and successive percentage applications",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-04-S05",
        "parentModuleId": "CG-04",
        "familyOrParent": "Gap supplement / CG-04",
        "learningObjective": "Solve compound interest and successive percentage applications",
        "relatedCompetencies": [
          "APT-01"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-05",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-05",
    "candidateCompetencyIds": [
      "APT-04"
    ],
    "proposedTopics": "Interpret verbal analogies and sentence-order puzzles",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-05-S06",
        "parentModuleId": "CG-05",
        "familyOrParent": "Gap supplement / CG-05",
        "learningObjective": "Interpret verbal analogies and sentence-order puzzles",
        "relatedCompetencies": [
          "APT-04"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-06",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-06",
    "candidateCompetencyIds": [
      "APT-06",
      "APT-08"
    ],
    "proposedTopics": "Practice listening and summarizing a spoken explanation; Describe a project clearly to a nontechnical interviewer",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-06-S07",
        "parentModuleId": "CG-06",
        "familyOrParent": "Gap supplement / CG-06",
        "learningObjective": "Practice listening and summarizing a spoken explanation",
        "relatedCompetencies": [
          "APT-06",
          "APT-08"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CG-06-S08",
        "parentModuleId": "CG-06",
        "familyOrParent": "Gap supplement / CG-06",
        "learningObjective": "Describe a project clearly to a nontechnical interviewer",
        "relatedCompetencies": [
          "APT-06"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 2,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-07",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-07",
    "candidateCompetencyIds": [
      "DSA-15",
      "DSA-10"
    ],
    "proposedTopics": "Use monotonic stack and interval patterns on unfamiliar problems; Distinguish graph shortest-path and traversal problems",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-07-S09",
        "parentModuleId": "CG-07",
        "familyOrParent": "Gap supplement / CG-07",
        "learningObjective": "Use monotonic stack and interval patterns on unfamiliar problems",
        "relatedCompetencies": [
          "DSA-15"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CG-07-S10",
        "parentModuleId": "CG-07",
        "familyOrParent": "Gap supplement / CG-07",
        "learningObjective": "Distinguish graph shortest-path and traversal problems",
        "relatedCompetencies": [
          "DSA-10",
          "DSA-15"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 2,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-08",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-08",
    "candidateCompetencyIds": [
      "MATH-03",
      "DSA-04"
    ],
    "proposedTopics": "Explain loop invariants with a counterexample and proof sketch",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-08-S11",
        "parentModuleId": "CG-08",
        "familyOrParent": "Gap supplement / CG-08",
        "learningObjective": "Explain loop invariants with a counterexample and proof sketch",
        "relatedCompetencies": [
          "MATH-03",
          "DSA-04"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-09",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-09",
    "candidateCompetencyIds": [
      "CS-02",
      "CS-03"
    ],
    "proposedTopics": "Diagnose an OS scheduling or deadlock scenario",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-09-S12",
        "parentModuleId": "CG-09",
        "familyOrParent": "Gap supplement / CG-09",
        "learningObjective": "Diagnose an OS scheduling or deadlock scenario",
        "relatedCompetencies": [
          "CS-02",
          "CS-03"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-10",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-10",
    "candidateCompetencyIds": [
      "CS-05",
      "CS-06"
    ],
    "proposedTopics": "Troubleshoot a failed DNS/TLS/HTTP request safely",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-10-S13",
        "parentModuleId": "CG-10",
        "familyOrParent": "Gap supplement / CG-10",
        "learningObjective": "Troubleshoot a failed DNS/TLS/HTTP request safely",
        "relatedCompetencies": [
          "CS-05",
          "CS-06"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-11",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-11",
    "candidateCompetencyIds": [
      "CS-10"
    ],
    "proposedTopics": "Analyze a transaction isolation anomaly",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-11-S14",
        "parentModuleId": "CG-11",
        "familyOrParent": "Gap supplement / CG-11",
        "learningObjective": "Analyze a transaction isolation anomaly",
        "relatedCompetencies": [
          "CS-10"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-12",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-12",
    "candidateCompetencyIds": [
      "CS-11"
    ],
    "proposedTopics": "Implement a small interface contract in one supported language",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-12-S15",
        "parentModuleId": "CG-12",
        "familyOrParent": "Gap supplement / CG-12",
        "learningObjective": "Implement a small interface contract in one supported language",
        "relatedCompetencies": [
          "CS-11"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-13",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-13",
    "candidateCompetencyIds": [
      "APT-07",
      "APT-08"
    ],
    "proposedTopics": "Compare current company eligibility rules to personal circumstances without predicting selection; Identify fraudulent recruitment payments or requests",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-13-S16",
        "parentModuleId": "CG-13",
        "familyOrParent": "Gap supplement / CG-13",
        "learningObjective": "Compare current company eligibility rules to personal circumstances without predicting selection",
        "relatedCompetencies": [
          "APT-07"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CG-13-S17",
        "parentModuleId": "CG-13",
        "familyOrParent": "Gap supplement / CG-13",
        "learningObjective": "Identify fraudulent recruitment payments or requests",
        "relatedCompetencies": [
          "APT-08"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 2,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-14",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-14",
    "candidateCompetencyIds": [
      "TOOL-05"
    ],
    "proposedTopics": "Review a capstone against noncompensable criteria",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-14-S18",
        "parentModuleId": "CG-14",
        "familyOrParent": "Gap supplement / CG-14",
        "learningObjective": "Review a capstone against noncompensable criteria",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-15",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-15",
    "candidateCompetencyIds": [
      "EXP-01",
      "EXP-05"
    ],
    "proposedTopics": "Choose next learning steps after multiple career samplers",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-15-S19",
        "parentModuleId": "CG-15",
        "familyOrParent": "Gap supplement / CG-15",
        "learningObjective": "Choose next learning steps after multiple career samplers",
        "relatedCompetencies": [
          "EXP-01",
          "EXP-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-16",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-16",
    "candidateCompetencyIds": [
      "FE-02"
    ],
    "proposedTopics": "Repair a keyboard-inaccessible form",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-16-S20",
        "parentModuleId": "CG-16",
        "familyOrParent": "Gap supplement / CG-16",
        "learningObjective": "Repair a keyboard-inaccessible form",
        "relatedCompetencies": [
          "FE-02"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-17",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-17",
    "candidateCompetencyIds": [
      "FE-06"
    ],
    "proposedTopics": "Test asynchronous UI error and cancellation cases",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-17-S21",
        "parentModuleId": "CG-17",
        "familyOrParent": "Gap supplement / CG-17",
        "learningObjective": "Test asynchronous UI error and cancellation cases",
        "relatedCompetencies": [
          "FE-06"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-18",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-18",
    "candidateCompetencyIds": [
      "BE-07"
    ],
    "proposedTopics": "Run a harmless object-level authorization negative test in an isolated API",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-18-S22",
        "parentModuleId": "CG-18",
        "familyOrParent": "Gap supplement / CG-18",
        "learningObjective": "Run a harmless object-level authorization negative test in an isolated API",
        "relatedCompetencies": [
          "BE-07"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-19",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-19",
    "candidateCompetencyIds": [
      "FS-04"
    ],
    "proposedTopics": "Trace cross-layer failure and recovery without data loss",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-19-S23",
        "parentModuleId": "CG-19",
        "familyOrParent": "Gap supplement / CG-19",
        "learningObjective": "Trace cross-layer failure and recovery without data loss",
        "relatedCompetencies": [
          "FS-04"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-20",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-20",
    "candidateCompetencyIds": [
      "DA-05"
    ],
    "proposedTopics": "Compare KPI definitions using an independent data fixture",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-20-S24",
        "parentModuleId": "CG-20",
        "familyOrParent": "Gap supplement / CG-20",
        "learningObjective": "Compare KPI definitions using an independent data fixture",
        "relatedCompetencies": [
          "DA-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-21",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-21",
    "candidateCompetencyIds": [
      "ML-08"
    ],
    "proposedTopics": "Diagnose data leakage in an applied ML pipeline",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-21-S25",
        "parentModuleId": "CG-21",
        "familyOrParent": "Gap supplement / CG-21",
        "learningObjective": "Diagnose data leakage in an applied ML pipeline",
        "relatedCompetencies": [
          "ML-08"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-22",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-22",
    "candidateCompetencyIds": [
      "ML-13"
    ],
    "proposedTopics": "Explain when model serving and drift monitoring become necessary",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-22-S26",
        "parentModuleId": "CG-22",
        "familyOrParent": "Gap supplement / CG-22",
        "learningObjective": "Explain when model serving and drift monitoring become necessary",
        "relatedCompetencies": [
          "ML-13"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-23",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-23",
    "candidateCompetencyIds": [
      "CS-17"
    ],
    "proposedTopics": "Recognize regular expressions, automata and language acceptors conceptually; Explain compiler lexing, parsing and basic execution stages",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-23-S27",
        "parentModuleId": "CG-23",
        "familyOrParent": "Gap supplement / CG-23",
        "learningObjective": "Recognize regular expressions, automata and language acceptors conceptually",
        "relatedCompetencies": [
          "CS-17"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      },
      {
        "id": "CG-23-S28",
        "parentModuleId": "CG-23",
        "familyOrParent": "Gap supplement / CG-23",
        "learningObjective": "Explain compiler lexing, parsing and basic execution stages",
        "relatedCompetencies": [
          "CS-17"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 2,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-24",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-24",
    "candidateCompetencyIds": [
      "DSA-03"
    ],
    "proposedTopics": "Compare an algorithm implementation in two chosen languages without demanding both",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-24-S29",
        "parentModuleId": "CG-24",
        "familyOrParent": "Gap supplement / CG-24",
        "learningObjective": "Compare an algorithm implementation in two chosen languages without demanding both",
        "relatedCompetencies": [
          "DSA-03"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-25",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-25",
    "candidateCompetencyIds": [
      "APT-05"
    ],
    "proposedTopics": "Explain the difference between untimed mastery and timed screening results",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-25-S30",
        "parentModuleId": "CG-25",
        "familyOrParent": "Gap supplement / CG-25",
        "learningObjective": "Explain the difference between untimed mastery and timed screening results",
        "relatedCompetencies": [
          "APT-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-26",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-26",
    "candidateCompetencyIds": [
      "TOOL-05"
    ],
    "proposedTopics": "Explain a nonvisual algorithm trace using accessible text",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-26-S31",
        "parentModuleId": "CG-26",
        "familyOrParent": "Gap supplement / CG-26",
        "learningObjective": "Explain a nonvisual algorithm trace using accessible text",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-27",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-27",
    "candidateCompetencyIds": [
      "DIG-02"
    ],
    "proposedTopics": "Resume a laptop coding task from mobile reading without claiming execution",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-27-S32",
        "parentModuleId": "CG-27",
        "familyOrParent": "Gap supplement / CG-27",
        "learningObjective": "Resume a laptop coding task from mobile reading without claiming execution",
        "relatedCompetencies": [
          "DIG-02"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-28",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-28",
    "candidateCompetencyIds": [
      "APT-05"
    ],
    "proposedTopics": "Complete a delayed retrieval practice using an unfamiliar question",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-28-S33",
        "parentModuleId": "CG-28",
        "familyOrParent": "Gap supplement / CG-28",
        "learningObjective": "Complete a delayed retrieval practice using an unfamiliar question",
        "relatedCompetencies": [
          "APT-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-29",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-29",
    "candidateCompetencyIds": [
      "TOOL-05"
    ],
    "proposedTopics": "Trace an old exercise attempt to its original content revision",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-29-S34",
        "parentModuleId": "CG-29",
        "familyOrParent": "Gap supplement / CG-29",
        "learningObjective": "Trace an old exercise attempt to its original content revision",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  },
  {
    "id": "CG-30",
    "family": "GapSupplement",
    "division": "gap-supplements",
    "title": "Gap Supplement: CG-30",
    "candidateCompetencyIds": [
      "TOOL-05"
    ],
    "proposedTopics": "Measure research, drafting, test, review and rework time on a complete lesson",
    "originalMaterialStatus": "GAP_OUTLINE_ONLY",
    "leaves": [
      {
        "id": "CG-30-S35",
        "parentModuleId": "CG-30",
        "familyOrParent": "Gap supplement / CG-30",
        "learningObjective": "Measure research, drafting, test, review and rework time on a complete lesson",
        "relatedCompetencies": [
          "TOOL-05"
        ],
        "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
        "materialStatus": "GAP_OUTLINE_ONLY",
        "isPublished": false
      }
    ],
    "publishedLeafCount": 0,
    "totalLeafCount": 1,
    "publicationStatus": "planned"
  }
]

export const ALL_CANONICAL_LEAVES: CurriculumLeafRecord[] = [
  {
    "id": "CM-001-L01",
    "parentModuleId": "CM-001",
    "familyOrParent": "Foundations / CM-001 File and device literacy",
    "learningObjective": "Locate and organize a project folder on a computer",
    "relatedCompetencies": [
      "DIG-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-001-L01"
  },
  {
    "id": "CM-001-L02",
    "parentModuleId": "CM-001",
    "familyOrParent": "Foundations / CM-001 File and device literacy",
    "learningObjective": "Recognize filenames, extensions and misleading file types",
    "relatedCompetencies": [
      "DIG-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-001-L02"
  },
  {
    "id": "CM-001-L03",
    "parentModuleId": "CM-001",
    "familyOrParent": "Foundations / CM-001 File and device literacy",
    "learningObjective": "Copy, rename and back up a small project safely",
    "relatedCompetencies": [
      "DIG-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-001-L03"
  },
  {
    "id": "CM-002-L01",
    "parentModuleId": "CM-002",
    "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
    "learningObjective": "Distinguish editor, shell, runtime and browser",
    "relatedCompetencies": [
      "DIG-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-002-L01"
  },
  {
    "id": "CM-002-L02",
    "parentModuleId": "CM-002",
    "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
    "learningObjective": "Navigate a folder using an authorized terminal",
    "relatedCompetencies": [
      "DIG-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-002-L02"
  },
  {
    "id": "CM-002-L03",
    "parentModuleId": "CM-002",
    "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
    "learningObjective": "Find a file and interpret its absolute and relative paths",
    "relatedCompetencies": [
      "DIG-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-002-L03"
  },
  {
    "id": "CM-002-L04",
    "parentModuleId": "CM-002",
    "familyOrParent": "Foundations / CM-002 Editor, terminal and browser orientation",
    "learningObjective": "Inspect a webpage with browser developer tools",
    "relatedCompetencies": [
      "DIG-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-002-L04"
  },
  {
    "id": "CM-003-L01",
    "parentModuleId": "CM-003",
    "familyOrParent": "Foundations / CM-003 Web and online safety",
    "learningObjective": "Explain URLs, domains, protocols and site origins",
    "relatedCompetencies": [
      "DIG-03",
      "DIG-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-003-L01"
  },
  {
    "id": "CM-003-L02",
    "parentModuleId": "CM-003",
    "familyOrParent": "Foundations / CM-003 Web and online safety",
    "learningObjective": "Recognize risky downloads, permissions and phishing prompts",
    "relatedCompetencies": [
      "DIG-03",
      "DIG-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-003-L02"
  },
  {
    "id": "CM-003-L03",
    "parentModuleId": "CM-003",
    "familyOrParent": "Foundations / CM-003 Web and online safety",
    "learningObjective": "Explain what data a browser and a website may retain",
    "relatedCompetencies": [
      "DIG-03",
      "DIG-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-003-L03"
  },
  {
    "id": "CM-004-L01",
    "parentModuleId": "CM-004",
    "familyOrParent": "Foundations / CM-004 Documentation and reliable search",
    "learningObjective": "Find official documentation for a technical problem",
    "relatedCompetencies": [
      "DIG-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-004-L01"
  },
  {
    "id": "CM-004-L02",
    "parentModuleId": "CM-004",
    "familyOrParent": "Foundations / CM-004 Documentation and reliable search",
    "learningObjective": "Compare claims with original sources and version dates",
    "relatedCompetencies": [
      "DIG-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-004-L02"
  },
  {
    "id": "CM-004-L03",
    "parentModuleId": "CM-004",
    "familyOrParent": "Foundations / CM-004 Documentation and reliable search",
    "learningObjective": "Verify an AI-generated instruction without trusting it blindly",
    "relatedCompetencies": [
      "DIG-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-004-L03"
  },
  {
    "id": "CM-005-L01",
    "parentModuleId": "CM-005",
    "familyOrParent": "Foundations / CM-005 Execution tracing and state",
    "learningObjective": "Trace sequential variable assignments by hand",
    "relatedCompetencies": [
      "LOG-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-005-L01"
  },
  {
    "id": "CM-005-L02",
    "parentModuleId": "CM-005",
    "familyOrParent": "Foundations / CM-005 Execution tracing and state",
    "learningObjective": "Predict outputs after arithmetic and string operations",
    "relatedCompetencies": [
      "LOG-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-005-L02"
  },
  {
    "id": "CM-005-L03",
    "parentModuleId": "CM-005",
    "familyOrParent": "Foundations / CM-005 Execution tracing and state",
    "learningObjective": "Explain state changes in a short program",
    "relatedCompetencies": [
      "LOG-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-005-L03"
  },
  {
    "id": "CM-006-L01",
    "parentModuleId": "CM-006",
    "familyOrParent": "Foundations / CM-006 Boolean and conditional reasoning",
    "learningObjective": "Evaluate Boolean operators and comparison cases",
    "relatedCompetencies": [
      "LOG-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-006-L02",
    "parentModuleId": "CM-006",
    "familyOrParent": "Foundations / CM-006 Boolean and conditional reasoning",
    "learningObjective": "Draw a truth table for combined conditions",
    "relatedCompetencies": [
      "LOG-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-006-L03",
    "parentModuleId": "CM-006",
    "familyOrParent": "Foundations / CM-006 Boolean and conditional reasoning",
    "learningObjective": "Trace nested conditional branches and edge inputs",
    "relatedCompetencies": [
      "LOG-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-007-L01",
    "parentModuleId": "CM-007",
    "familyOrParent": "Foundations / CM-007 Problem decomposition",
    "learningObjective": "Define inputs, outputs and constraints for a simple task",
    "relatedCompetencies": [
      "LOG-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-007-L02",
    "parentModuleId": "CM-007",
    "familyOrParent": "Foundations / CM-007 Problem decomposition",
    "learningObjective": "Decompose a task into smaller deterministic steps",
    "relatedCompetencies": [
      "LOG-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-007-L03",
    "parentModuleId": "CM-007",
    "familyOrParent": "Foundations / CM-007 Problem decomposition",
    "learningObjective": "Write and check language-neutral pseudocode",
    "relatedCompetencies": [
      "LOG-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-008-L01",
    "parentModuleId": "CM-008",
    "familyOrParent": "Foundations / CM-008 Debugging and edge-case thinking",
    "learningObjective": "Reproduce a mistake and distinguish error categories",
    "relatedCompetencies": [
      "LOG-04",
      "LOG-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-008-L02",
    "parentModuleId": "CM-008",
    "familyOrParent": "Foundations / CM-008 Debugging and edge-case thinking",
    "learningObjective": "Choose boundary, empty and invalid-input tests",
    "relatedCompetencies": [
      "LOG-04",
      "LOG-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-008-L03",
    "parentModuleId": "CM-008",
    "familyOrParent": "Foundations / CM-008 Debugging and edge-case thinking",
    "learningObjective": "Change one hypothesis at a time and document the fix",
    "relatedCompetencies": [
      "LOG-04",
      "LOG-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-009-L01",
    "parentModuleId": "CM-009",
    "familyOrParent": "Math / CM-009 Numeracy and percentages",
    "learningObjective": "Operate with fractions, signed numbers and decimals",
    "relatedCompetencies": [
      "MATH-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-009-L01"
  },
  {
    "id": "CM-009-L02",
    "parentModuleId": "CM-009",
    "familyOrParent": "Math / CM-009 Numeracy and percentages",
    "learningObjective": "Compute and interpret ratios and proportions",
    "relatedCompetencies": [
      "MATH-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-009-L02"
  },
  {
    "id": "CM-009-L03",
    "parentModuleId": "CM-009",
    "familyOrParent": "Math / CM-009 Numeracy and percentages",
    "learningObjective": "Explain percentage change and percentage points",
    "relatedCompetencies": [
      "MATH-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-009-L03"
  },
  {
    "id": "CM-009-L04",
    "parentModuleId": "CM-009",
    "familyOrParent": "Math / CM-009 Numeracy and percentages",
    "learningObjective": "Convert units and check magnitude",
    "relatedCompetencies": [
      "MATH-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-009-L04"
  },
  {
    "id": "CM-010-L01",
    "parentModuleId": "CM-010",
    "familyOrParent": "Math / CM-010 Algebra and functions",
    "learningObjective": "Solve single-variable and simultaneous equations",
    "relatedCompetencies": [
      "MATH-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-010-L01"
  },
  {
    "id": "CM-010-L02",
    "parentModuleId": "CM-010",
    "familyOrParent": "Math / CM-010 Algebra and functions",
    "learningObjective": "Interpret inequalities and their solution ranges",
    "relatedCompetencies": [
      "MATH-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-010-L02"
  },
  {
    "id": "CM-010-L03",
    "parentModuleId": "CM-010",
    "familyOrParent": "Math / CM-010 Algebra and functions",
    "learningObjective": "Relate a function table to a graph",
    "relatedCompetencies": [
      "MATH-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-010-L03"
  },
  {
    "id": "CM-010-L04",
    "parentModuleId": "CM-010",
    "familyOrParent": "Math / CM-010 Algebra and functions",
    "learningObjective": "Apply algebra to a quantitative word problem",
    "relatedCompetencies": [
      "MATH-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-010-L04"
  },
  {
    "id": "CM-011-L01",
    "parentModuleId": "CM-011",
    "familyOrParent": "Math / CM-011 Discrete reasoning",
    "learningObjective": "Represent simple problems using sets and relations",
    "relatedCompetencies": [
      "MATH-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-011-L01"
  },
  {
    "id": "CM-011-L02",
    "parentModuleId": "CM-011",
    "familyOrParent": "Math / CM-011 Discrete reasoning",
    "learningObjective": "Translate plain-language claims into Boolean logic",
    "relatedCompetencies": [
      "MATH-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-011-L02"
  },
  {
    "id": "CM-011-L03",
    "parentModuleId": "CM-011",
    "familyOrParent": "Math / CM-011 Discrete reasoning",
    "learningObjective": "Distinguish examples, counterexamples and informal proofs",
    "relatedCompetencies": [
      "MATH-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-011-L03"
  },
  {
    "id": "CM-012-L01",
    "parentModuleId": "CM-012",
    "familyOrParent": "Math / CM-012 Counting and probability",
    "learningObjective": "Count arrangements and selections without double counting",
    "relatedCompetencies": [
      "MATH-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-012-L01"
  },
  {
    "id": "CM-012-L02",
    "parentModuleId": "CM-012",
    "familyOrParent": "Math / CM-012 Counting and probability",
    "learningObjective": "Model events and compute elementary probabilities",
    "relatedCompetencies": [
      "MATH-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-012-L02"
  },
  {
    "id": "CM-012-L03",
    "parentModuleId": "CM-012",
    "familyOrParent": "Math / CM-012 Counting and probability",
    "learningObjective": "Calculate conditional probability and explain assumptions",
    "relatedCompetencies": [
      "MATH-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-012-L03"
  },
  {
    "id": "CM-013-L01",
    "parentModuleId": "CM-013",
    "familyOrParent": "Math / CM-013 Data descriptions",
    "learningObjective": "Calculate mean, median, mode and spread",
    "relatedCompetencies": [
      "MATH-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-013-L01"
  },
  {
    "id": "CM-013-L02",
    "parentModuleId": "CM-013",
    "familyOrParent": "Math / CM-013 Data descriptions",
    "learningObjective": "Recognize outliers and shape in charts",
    "relatedCompetencies": [
      "MATH-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-013-L02"
  },
  {
    "id": "CM-013-L03",
    "parentModuleId": "CM-013",
    "familyOrParent": "Math / CM-013 Data descriptions",
    "learningObjective": "Compare distributions without misleading summary statistics",
    "relatedCompetencies": [
      "MATH-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-013-L03"
  },
  {
    "id": "CM-014-L01",
    "parentModuleId": "CM-014",
    "familyOrParent": "Math / CM-014 Statistical conclusions",
    "learningObjective": "Identify populations, samples and selection bias",
    "relatedCompetencies": [
      "MATH-06",
      "MATH-09"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-014-L02",
    "parentModuleId": "CM-014",
    "familyOrParent": "Math / CM-014 Statistical conclusions",
    "learningObjective": "Interpret uncertainty and confidence intervals cautiously",
    "relatedCompetencies": [
      "MATH-06",
      "MATH-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-014-L03",
    "parentModuleId": "CM-014",
    "familyOrParent": "Math / CM-014 Statistical conclusions",
    "learningObjective": "Distinguish correlation, hypothesis claims and causality",
    "relatedCompetencies": [
      "MATH-06",
      "MATH-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-015-L01",
    "parentModuleId": "CM-015",
    "familyOrParent": "Math / CM-015 Linear algebra for ML",
    "learningObjective": "Represent vectors and matrices with compatible dimensions",
    "relatedCompetencies": [
      "MATH-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-015-L02",
    "parentModuleId": "CM-015",
    "familyOrParent": "Math / CM-015 Linear algebra for ML",
    "learningObjective": "Compute basic products and vector operations",
    "relatedCompetencies": [
      "MATH-07"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-015-L03",
    "parentModuleId": "CM-015",
    "familyOrParent": "Math / CM-015 Linear algebra for ML",
    "learningObjective": "Interpret geometric transformations used in data models",
    "relatedCompetencies": [
      "MATH-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-016-L01",
    "parentModuleId": "CM-016",
    "familyOrParent": "Math / CM-016 Change and calculus awareness",
    "learningObjective": "Explain slopes and rates of change from graphs",
    "relatedCompetencies": [
      "MATH-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-016-L02",
    "parentModuleId": "CM-016",
    "familyOrParent": "Math / CM-016 Change and calculus awareness",
    "learningObjective": "Use derivative intuition to reason about optimization",
    "relatedCompetencies": [
      "MATH-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-016-L03",
    "parentModuleId": "CM-016",
    "familyOrParent": "Math / CM-016 Change and calculus awareness",
    "learningObjective": "Recognize cases requiring advanced calculus beyond introduction",
    "relatedCompetencies": [
      "MATH-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-017-L01",
    "parentModuleId": "CM-017",
    "familyOrParent": "Programming / CM-017 Program semantics in any chosen language",
    "learningObjective": "Distinguish values, variables, expressions and state",
    "relatedCompetencies": [
      "PROG-01",
      "PROG-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-017-L01"
  },
  {
    "id": "CM-017-L02",
    "parentModuleId": "CM-017",
    "familyOrParent": "Programming / CM-017 Program semantics in any chosen language",
    "learningObjective": "Trace selection, iteration and function calls in a chosen language",
    "relatedCompetencies": [
      "PROG-01",
      "PROG-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-017-L02"
  },
  {
    "id": "CM-017-L03",
    "parentModuleId": "CM-017",
    "familyOrParent": "Programming / CM-017 Program semantics in any chosen language",
    "learningObjective": "Explain mutability, aliasing and references with examples",
    "relatedCompetencies": [
      "PROG-01",
      "PROG-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-017-L03"
  },
  {
    "id": "CM-018-L01",
    "parentModuleId": "CM-018",
    "familyOrParent": "Programming / CM-018 Algorithms as code",
    "learningObjective": "Convert pseudocode into a callable function",
    "relatedCompetencies": [
      "PROG-02",
      "PROG-03"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-018-L01"
  },
  {
    "id": "CM-018-L02",
    "parentModuleId": "CM-018",
    "familyOrParent": "Programming / CM-018 Algorithms as code",
    "learningObjective": "Design inputs, outputs and return values",
    "relatedCompetencies": [
      "PROG-02",
      "PROG-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-018-L03",
    "parentModuleId": "CM-018",
    "familyOrParent": "Programming / CM-018 Algorithms as code",
    "learningObjective": "Break an algorithm into named, testable subprocedures",
    "relatedCompetencies": [
      "PROG-02",
      "PROG-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-019-L01",
    "parentModuleId": "CM-019",
    "familyOrParent": "Python / CM-019 Python first run and expressions",
    "learningObjective": "Verify a trusted Python interpreter and run a first script",
    "relatedCompetencies": [
      "PROG-PY-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-019-L01"
  },
  {
    "id": "CM-019-L02",
    "parentModuleId": "CM-019",
    "familyOrParent": "Python / CM-019 Python first run and expressions",
    "learningObjective": "Evaluate Python literals, variables and expressions",
    "relatedCompetencies": [
      "PROG-PY-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-019-L02"
  },
  {
    "id": "CM-019-L03",
    "parentModuleId": "CM-019",
    "familyOrParent": "Python / CM-019 Python first run and expressions",
    "learningObjective": "Read console output and distinguish save from run",
    "relatedCompetencies": [
      "PROG-PY-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-019-L03"
  },
  {
    "id": "CM-020-L01",
    "parentModuleId": "CM-020",
    "familyOrParent": "Python / CM-020 Python strings and input",
    "learningObjective": "Create and transform strings using indexing and methods",
    "relatedCompetencies": [
      "PROG-PY-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-020-L01"
  },
  {
    "id": "CM-020-L02",
    "parentModuleId": "CM-020",
    "familyOrParent": "Python / CM-020 Python strings and input",
    "learningObjective": "Convert textual input to numbers safely",
    "relatedCompetencies": [
      "PROG-PY-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-020-L02"
  },
  {
    "id": "CM-020-L03",
    "parentModuleId": "CM-020",
    "familyOrParent": "Python / CM-020 Python strings and input",
    "learningObjective": "Handle missing and invalid user input",
    "relatedCompetencies": [
      "PROG-PY-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-020-L03"
  },
  {
    "id": "CM-021-L01",
    "parentModuleId": "CM-021",
    "familyOrParent": "Python / CM-021 Branches and loops",
    "learningObjective": "Trace if, elif and else decisions",
    "relatedCompetencies": [
      "PROG-PY-03"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-021-L01"
  },
  {
    "id": "CM-021-L02",
    "parentModuleId": "CM-021",
    "familyOrParent": "Python / CM-021 Branches and loops",
    "learningObjective": "Implement for loops over bounded collections",
    "relatedCompetencies": [
      "PROG-PY-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-021-L02"
  },
  {
    "id": "CM-021-L03",
    "parentModuleId": "CM-021",
    "familyOrParent": "Python / CM-021 Branches and loops",
    "learningObjective": "Implement while loops and avoid infinite termination errors",
    "relatedCompetencies": [
      "PROG-PY-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-021-L03"
  },
  {
    "id": "CM-021-L04",
    "parentModuleId": "CM-021",
    "familyOrParent": "Python / CM-021 Branches and loops",
    "learningObjective": "Compare nested loop state on small inputs",
    "relatedCompetencies": [
      "PROG-PY-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-021-L04"
  },
  {
    "id": "CM-022-L01",
    "parentModuleId": "CM-022",
    "familyOrParent": "Python / CM-022 Functions and modular tasks",
    "learningObjective": "Define functions with parameters and return results",
    "relatedCompetencies": [
      "PROG-PY-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-022-L01"
  },
  {
    "id": "CM-022-L02",
    "parentModuleId": "CM-022",
    "familyOrParent": "Python / CM-022 Functions and modular tasks",
    "learningObjective": "Explain local variables and call scope at beginner level",
    "relatedCompetencies": [
      "PROG-PY-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-022-L02"
  },
  {
    "id": "CM-022-L03",
    "parentModuleId": "CM-022",
    "familyOrParent": "Python / CM-022 Functions and modular tasks",
    "learningObjective": "Refactor repeated program logic into functions",
    "relatedCompetencies": [
      "PROG-PY-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-022-L03"
  },
  {
    "id": "CM-023-L01",
    "parentModuleId": "CM-023",
    "familyOrParent": "Python / CM-023 Sequences and text",
    "learningObjective": "Index and slice sequences safely",
    "relatedCompetencies": [
      "PROG-PY-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-023-L01"
  },
  {
    "id": "CM-023-L02",
    "parentModuleId": "CM-023",
    "familyOrParent": "Python / CM-023 Sequences and text",
    "learningObjective": "Traverse and transform a list or string",
    "relatedCompetencies": [
      "PROG-PY-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-023-L02"
  },
  {
    "id": "CM-023-L03",
    "parentModuleId": "CM-023",
    "familyOrParent": "Python / CM-023 Sequences and text",
    "learningObjective": "Identify and repair off-by-one errors",
    "relatedCompetencies": [
      "PROG-PY-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-023-L03"
  },
  {
    "id": "CM-024-L01",
    "parentModuleId": "CM-024",
    "familyOrParent": "Python / CM-024 Collections and lookup",
    "learningObjective": "Choose lists, tuples, sets and dictionaries appropriately",
    "relatedCompetencies": [
      "PROG-PY-06"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-024-L01"
  },
  {
    "id": "CM-024-L02",
    "parentModuleId": "CM-024",
    "familyOrParent": "Python / CM-024 Collections and lookup",
    "learningObjective": "Perform lookup, mutation and counting tasks",
    "relatedCompetencies": [
      "PROG-PY-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-024-L02"
  },
  {
    "id": "CM-024-L03",
    "parentModuleId": "CM-024",
    "familyOrParent": "Python / CM-024 Collections and lookup",
    "learningObjective": "Explain missing-key and duplicate-value behavior",
    "relatedCompetencies": [
      "PROG-PY-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-024-L03"
  },
  {
    "id": "CM-025-L01",
    "parentModuleId": "CM-025",
    "familyOrParent": "Python / CM-025 Files and JSON data",
    "learningObjective": "Read and write UTF-8 text safely",
    "relatedCompetencies": [
      "PROG-PY-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-025-L01"
  },
  {
    "id": "CM-025-L02",
    "parentModuleId": "CM-025",
    "familyOrParent": "Python / CM-025 Files and JSON data",
    "learningObjective": "Serialize and deserialize simple JSON data",
    "relatedCompetencies": [
      "PROG-PY-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-025-L02"
  },
  {
    "id": "CM-025-L03",
    "parentModuleId": "CM-025",
    "familyOrParent": "Python / CM-025 Files and JSON data",
    "learningObjective": "Handle absent files, malformed JSON and paths",
    "relatedCompetencies": [
      "PROG-PY-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-025-L03"
  },
  {
    "id": "CM-026-L01",
    "parentModuleId": "CM-026",
    "familyOrParent": "Python / CM-026 Testing, exceptions and debugging",
    "learningObjective": "Read Python tracebacks and isolate the failing statement",
    "relatedCompetencies": [
      "PROG-PY-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-026-L02",
    "parentModuleId": "CM-026",
    "familyOrParent": "Python / CM-026 Testing, exceptions and debugging",
    "learningObjective": "Write assertions for normal and edge cases",
    "relatedCompetencies": [
      "PROG-PY-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-026-L03",
    "parentModuleId": "CM-026",
    "familyOrParent": "Python / CM-026 Testing, exceptions and debugging",
    "learningObjective": "Catch expected exceptions without hiding bugs",
    "relatedCompetencies": [
      "PROG-PY-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-027-L01",
    "parentModuleId": "CM-027",
    "familyOrParent": "Python / CM-027 Scope, identity and imports",
    "learningObjective": "Explain local versus enclosing or global name lookup",
    "relatedCompetencies": [
      "PROG-PY-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-027-L02",
    "parentModuleId": "CM-027",
    "familyOrParent": "Python / CM-027 Scope, identity and imports",
    "learningObjective": "Trace aliasing and mutable-object behavior",
    "relatedCompetencies": [
      "PROG-PY-09"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-027-L03",
    "parentModuleId": "CM-027",
    "familyOrParent": "Python / CM-027 Scope, identity and imports",
    "learningObjective": "Import a module and locate its documentation",
    "relatedCompetencies": [
      "PROG-PY-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-028-L01",
    "parentModuleId": "CM-028",
    "familyOrParent": "Python / CM-028 Modules and isolated environments",
    "learningObjective": "Create and activate a project virtual environment",
    "relatedCompetencies": [
      "PROG-PY-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-028-L02",
    "parentModuleId": "CM-028",
    "familyOrParent": "Python / CM-028 Modules and isolated environments",
    "learningObjective": "Install a package from a trusted source with version awareness",
    "relatedCompetencies": [
      "PROG-PY-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-028-L03",
    "parentModuleId": "CM-028",
    "familyOrParent": "Python / CM-028 Modules and isolated environments",
    "learningObjective": "Reproduce an environment from documented dependencies",
    "relatedCompetencies": [
      "PROG-PY-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-029-L01",
    "parentModuleId": "CM-029",
    "familyOrParent": "Python / CM-029 Python OOP introduction",
    "learningObjective": "Define a class with meaningful state and methods",
    "relatedCompetencies": [
      "PROG-PY-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-029-L02",
    "parentModuleId": "CM-029",
    "familyOrParent": "Python / CM-029 Python OOP introduction",
    "learningObjective": "Compare composition, inheritance and plain functions",
    "relatedCompetencies": [
      "PROG-PY-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-029-L03",
    "parentModuleId": "CM-029",
    "familyOrParent": "Python / CM-029 Python OOP introduction",
    "learningObjective": "Test class behavior without unnecessary abstraction",
    "relatedCompetencies": [
      "PROG-PY-11"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-030-L01",
    "parentModuleId": "CM-030",
    "familyOrParent": "JavaScript / CM-030 JavaScript first principles",
    "learningObjective": "Run JavaScript in a browser developer console",
    "relatedCompetencies": [
      "PROG-JS-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-030-L01"
  },
  {
    "id": "CM-030-L02",
    "parentModuleId": "CM-030",
    "familyOrParent": "JavaScript / CM-030 JavaScript first principles",
    "learningObjective": "Compare declarations, values and type conversions",
    "relatedCompetencies": [
      "PROG-JS-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-030-L02"
  },
  {
    "id": "CM-030-L03",
    "parentModuleId": "CM-030",
    "familyOrParent": "JavaScript / CM-030 JavaScript first principles",
    "learningObjective": "Explain equality behavior with representative cases",
    "relatedCompetencies": [
      "PROG-JS-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-030-L03"
  },
  {
    "id": "CM-031-L01",
    "parentModuleId": "CM-031",
    "familyOrParent": "JavaScript / CM-031 JavaScript program control",
    "learningObjective": "Implement conditions and loops in JavaScript",
    "relatedCompetencies": [
      "PROG-JS-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-031-L01"
  },
  {
    "id": "CM-031-L02",
    "parentModuleId": "CM-031",
    "familyOrParent": "JavaScript / CM-031 JavaScript program control",
    "learningObjective": "Design a function with parameters and return values",
    "relatedCompetencies": [
      "PROG-JS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-031-L02"
  },
  {
    "id": "CM-031-L03",
    "parentModuleId": "CM-031",
    "familyOrParent": "JavaScript / CM-031 JavaScript program control",
    "learningObjective": "Debug typical JavaScript errors and unintended coercion",
    "relatedCompetencies": [
      "PROG-JS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-031-L03"
  },
  {
    "id": "CM-032-L01",
    "parentModuleId": "CM-032",
    "familyOrParent": "JavaScript / CM-032 Arrays, objects and modules",
    "learningObjective": "Transform arrays without accidental mutation",
    "relatedCompetencies": [
      "PROG-JS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-032-L01"
  },
  {
    "id": "CM-032-L02",
    "parentModuleId": "CM-032",
    "familyOrParent": "JavaScript / CM-032 Arrays, objects and modules",
    "learningObjective": "Represent related fields in objects",
    "relatedCompetencies": [
      "PROG-JS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-032-L02"
  },
  {
    "id": "CM-032-L03",
    "parentModuleId": "CM-032",
    "familyOrParent": "JavaScript / CM-032 Arrays, objects and modules",
    "learningObjective": "Split and import JavaScript code using modules",
    "relatedCompetencies": [
      "PROG-JS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-033-L01",
    "parentModuleId": "CM-033",
    "familyOrParent": "JavaScript / CM-033 Async operations",
    "learningObjective": "Explain asynchronous requests and promise states",
    "relatedCompetencies": [
      "PROG-JS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-033-L02",
    "parentModuleId": "CM-033",
    "familyOrParent": "JavaScript / CM-033 Async operations",
    "learningObjective": "Use async and await with successful and failing operations",
    "relatedCompetencies": [
      "PROG-JS-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-033-L03",
    "parentModuleId": "CM-033",
    "familyOrParent": "JavaScript / CM-033 Async operations",
    "learningObjective": "Implement error and loading transitions",
    "relatedCompetencies": [
      "PROG-JS-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-034-L01",
    "parentModuleId": "CM-034",
    "familyOrParent": "Engineering / CM-034 Version-control basics",
    "learningObjective": "Inspect Git status and changes before committing",
    "relatedCompetencies": [
      "TOOL-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-034-L01"
  },
  {
    "id": "CM-034-L02",
    "parentModuleId": "CM-034",
    "familyOrParent": "Engineering / CM-034 Version-control basics",
    "learningObjective": "Create a local commit and inspect history",
    "relatedCompetencies": [
      "TOOL-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-034-L02"
  },
  {
    "id": "CM-034-L03",
    "parentModuleId": "CM-034",
    "familyOrParent": "Engineering / CM-034 Version-control basics",
    "learningObjective": "Undo a safe local change without erasing unrelated work",
    "relatedCompetencies": [
      "TOOL-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-034-L03"
  },
  {
    "id": "CM-035-L01",
    "parentModuleId": "CM-035",
    "familyOrParent": "Engineering / CM-035 Branches and reviewed changes",
    "learningObjective": "Create and switch branches for isolated changes",
    "relatedCompetencies": [
      "TOOL-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-035-L01"
  },
  {
    "id": "CM-035-L02",
    "parentModuleId": "CM-035",
    "familyOrParent": "Engineering / CM-035 Branches and reviewed changes",
    "learningObjective": "Explain a pull request review and merge conflict",
    "relatedCompetencies": [
      "TOOL-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-035-L02"
  },
  {
    "id": "CM-035-L03",
    "parentModuleId": "CM-035",
    "familyOrParent": "Engineering / CM-035 Branches and reviewed changes",
    "learningObjective": "Practice non-destructive branch recovery",
    "relatedCompetencies": [
      "TOOL-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-035-L03"
  },
  {
    "id": "CM-036-L01",
    "parentModuleId": "CM-036",
    "familyOrParent": "Engineering / CM-036 Executable testing and diagnosis",
    "learningObjective": "Write small deterministic automated tests",
    "relatedCompetencies": [
      "TOOL-03",
      "TOOL-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-036-L01"
  },
  {
    "id": "CM-036-L02",
    "parentModuleId": "CM-036",
    "familyOrParent": "Engineering / CM-036 Executable testing and diagnosis",
    "learningObjective": "Reproduce and isolate a failing test",
    "relatedCompetencies": [
      "TOOL-03",
      "TOOL-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-036-L02"
  },
  {
    "id": "CM-036-L03",
    "parentModuleId": "CM-036",
    "familyOrParent": "Engineering / CM-036 Executable testing and diagnosis",
    "learningObjective": "Create an actionable bug report with expected versus actual behavior",
    "relatedCompetencies": [
      "TOOL-03",
      "TOOL-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-036-L03"
  },
  {
    "id": "CM-037-L01",
    "parentModuleId": "CM-037",
    "familyOrParent": "Engineering / CM-037 Documentation and responsible projects",
    "learningObjective": "Write a README with setup and reproduction steps",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-037-L01"
  },
  {
    "id": "CM-037-L02",
    "parentModuleId": "CM-037",
    "familyOrParent": "Engineering / CM-037 Documentation and responsible projects",
    "learningObjective": "Explain project decisions, trade-offs and limitations",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-037-L03",
    "parentModuleId": "CM-037",
    "familyOrParent": "Engineering / CM-037 Documentation and responsible projects",
    "learningObjective": "Prepare honest evidence for a project demonstration",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-038-L01",
    "parentModuleId": "CM-038",
    "familyOrParent": "Engineering / CM-038 Secrets, dependency hygiene and licenses",
    "learningObjective": "Keep secrets outside source control and logs",
    "relatedCompetencies": [
      "TOOL-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-038-L02",
    "parentModuleId": "CM-038",
    "familyOrParent": "Engineering / CM-038 Secrets, dependency hygiene and licenses",
    "learningObjective": "Identify risky dependency and license assumptions",
    "relatedCompetencies": [
      "TOOL-06"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-038-L03",
    "parentModuleId": "CM-038",
    "familyOrParent": "Engineering / CM-038 Secrets, dependency hygiene and licenses",
    "learningObjective": "Explain safe attribution and third-party asset reuse",
    "relatedCompetencies": [
      "TOOL-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-039-L01",
    "parentModuleId": "CM-039",
    "familyOrParent": "CS-Core / CM-039 Computer representation",
    "learningObjective": "Represent numbers and text as bits and bytes",
    "relatedCompetencies": [
      "CS-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-039-L01"
  },
  {
    "id": "CM-039-L02",
    "parentModuleId": "CM-039",
    "familyOrParent": "CS-Core / CM-039 Computer representation",
    "learningObjective": "Compare CPU, RAM, storage and basic instruction execution",
    "relatedCompetencies": [
      "CS-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-039-L02"
  },
  {
    "id": "CM-039-L03",
    "parentModuleId": "CM-039",
    "familyOrParent": "CS-Core / CM-039 Computer representation",
    "learningObjective": "Convert storage units and reason about encoding",
    "relatedCompetencies": [
      "CS-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-039-L03"
  },
  {
    "id": "CM-040-L01",
    "parentModuleId": "CM-040",
    "familyOrParent": "CS-Core / CM-040 Processes and scheduling",
    "learningObjective": "Distinguish processes, threads and programs",
    "relatedCompetencies": [
      "CS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-040-L01"
  },
  {
    "id": "CM-040-L02",
    "parentModuleId": "CM-040",
    "familyOrParent": "CS-Core / CM-040 Processes and scheduling",
    "learningObjective": "Trace a simple scheduling timeline",
    "relatedCompetencies": [
      "CS-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-040-L02"
  },
  {
    "id": "CM-040-L03",
    "parentModuleId": "CM-040",
    "familyOrParent": "CS-Core / CM-040 Processes and scheduling",
    "learningObjective": "Explain context switching and scheduling trade-offs",
    "relatedCompetencies": [
      "CS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-040-L03"
  },
  {
    "id": "CM-041-L01",
    "parentModuleId": "CM-041",
    "familyOrParent": "CS-Core / CM-041 Concurrency and deadlock",
    "learningObjective": "Illustrate race conditions with interleaved steps",
    "relatedCompetencies": [
      "CS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-041-L01"
  },
  {
    "id": "CM-041-L02",
    "parentModuleId": "CM-041",
    "familyOrParent": "CS-Core / CM-041 Concurrency and deadlock",
    "learningObjective": "Compare locking and critical sections",
    "relatedCompetencies": [
      "CS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-041-L02"
  },
  {
    "id": "CM-041-L03",
    "parentModuleId": "CM-041",
    "familyOrParent": "CS-Core / CM-041 Concurrency and deadlock",
    "learningObjective": "Diagnose deadlock using a wait-for graph",
    "relatedCompetencies": [
      "CS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-041-L03"
  },
  {
    "id": "CM-042-L01",
    "parentModuleId": "CM-042",
    "familyOrParent": "CS-Core / CM-042 Memory, files and I/O",
    "learningObjective": "Explain virtual memory and address spaces",
    "relatedCompetencies": [
      "CS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-042-L01"
  },
  {
    "id": "CM-042-L02",
    "parentModuleId": "CM-042",
    "familyOrParent": "CS-Core / CM-042 Memory, files and I/O",
    "learningObjective": "Interpret file permissions and process I/O",
    "relatedCompetencies": [
      "CS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-042-L02"
  },
  {
    "id": "CM-042-L03",
    "parentModuleId": "CM-042",
    "familyOrParent": "CS-Core / CM-042 Memory, files and I/O",
    "learningObjective": "Compare buffered I/O and storage access scenarios",
    "relatedCompetencies": [
      "CS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-042-L03"
  },
  {
    "id": "CM-043-L01",
    "parentModuleId": "CM-043",
    "familyOrParent": "CS-Core / CM-043 Networking foundations",
    "learningObjective": "Trace DNS resolution and an IP-based connection",
    "relatedCompetencies": [
      "CS-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-043-L01"
  },
  {
    "id": "CM-043-L02",
    "parentModuleId": "CM-043",
    "familyOrParent": "CS-Core / CM-043 Networking foundations",
    "learningObjective": "Compare TCP and UDP for concrete use cases",
    "relatedCompetencies": [
      "CS-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-043-L02"
  },
  {
    "id": "CM-043-L03",
    "parentModuleId": "CM-043",
    "familyOrParent": "CS-Core / CM-043 Networking foundations",
    "learningObjective": "Explain ports, routing and HTTPS protection at a basic level",
    "relatedCompetencies": [
      "CS-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-043-L03"
  },
  {
    "id": "CM-044-L01",
    "parentModuleId": "CM-044",
    "familyOrParent": "CS-Core / CM-044 HTTP communication",
    "learningObjective": "Trace an HTTP request, response and headers",
    "relatedCompetencies": [
      "CS-06"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-044-L01"
  },
  {
    "id": "CM-044-L02",
    "parentModuleId": "CM-044",
    "familyOrParent": "CS-Core / CM-044 HTTP communication",
    "learningObjective": "Select methods and status codes for typical actions",
    "relatedCompetencies": [
      "CS-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-044-L02"
  },
  {
    "id": "CM-044-L03",
    "parentModuleId": "CM-044",
    "familyOrParent": "CS-Core / CM-044 HTTP communication",
    "learningObjective": "Debug missing resources, malformed JSON and network errors",
    "relatedCompetencies": [
      "CS-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-044-L03"
  },
  {
    "id": "CM-045-L01",
    "parentModuleId": "CM-045",
    "familyOrParent": "CS-Core / CM-045 Relational structure",
    "learningObjective": "Identify rows, columns, keys and table grain",
    "relatedCompetencies": [
      "CS-07"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-045-L01"
  },
  {
    "id": "CM-045-L02",
    "parentModuleId": "CM-045",
    "familyOrParent": "CS-Core / CM-045 Relational structure",
    "learningObjective": "Explain NULL and referential integrity",
    "relatedCompetencies": [
      "CS-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-045-L02"
  },
  {
    "id": "CM-045-L03",
    "parentModuleId": "CM-045",
    "familyOrParent": "CS-Core / CM-045 Relational structure",
    "learningObjective": "Find duplicate keys and inconsistent relationships",
    "relatedCompetencies": [
      "CS-07"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-045-L03"
  },
  {
    "id": "CM-046-L01",
    "parentModuleId": "CM-046",
    "familyOrParent": "CS-Core / CM-046 SQL foundations",
    "learningObjective": "Write SELECT and WHERE queries on prepared data",
    "relatedCompetencies": [
      "CS-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-046-L01"
  },
  {
    "id": "CM-046-L02",
    "parentModuleId": "CM-046",
    "familyOrParent": "CS-Core / CM-046 SQL foundations",
    "learningObjective": "Handle NULL, ordering and limiting results",
    "relatedCompetencies": [
      "CS-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-046-L02"
  },
  {
    "id": "CM-046-L03",
    "parentModuleId": "CM-046",
    "familyOrParent": "CS-Core / CM-046 SQL foundations",
    "learningObjective": "Predict SQL output for edge-case records",
    "relatedCompetencies": [
      "CS-08"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-046-L03"
  },
  {
    "id": "CM-047-L01",
    "parentModuleId": "CM-047",
    "familyOrParent": "CS-Core / CM-047 Joins and aggregation",
    "learningObjective": "Build joins and predict row multiplication",
    "relatedCompetencies": [
      "CS-09"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-047-L01"
  },
  {
    "id": "CM-047-L02",
    "parentModuleId": "CM-047",
    "familyOrParent": "CS-Core / CM-047 Joins and aggregation",
    "learningObjective": "Aggregate at the correct grain with GROUP BY",
    "relatedCompetencies": [
      "CS-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-047-L02"
  },
  {
    "id": "CM-047-L03",
    "parentModuleId": "CM-047",
    "familyOrParent": "CS-Core / CM-047 Joins and aggregation",
    "learningObjective": "Distinguish WHERE and HAVING in grouped queries",
    "relatedCompetencies": [
      "CS-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-047-L03"
  },
  {
    "id": "CM-048-L01",
    "parentModuleId": "CM-048",
    "familyOrParent": "CS-Core / CM-048 DB design and transactions",
    "learningObjective": "Normalize a simple relational schema",
    "relatedCompetencies": [
      "CS-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-048-L01"
  },
  {
    "id": "CM-048-L02",
    "parentModuleId": "CM-048",
    "familyOrParent": "CS-Core / CM-048 DB design and transactions",
    "learningObjective": "Explain index trade-offs with a query example",
    "relatedCompetencies": [
      "CS-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-048-L02"
  },
  {
    "id": "CM-048-L03",
    "parentModuleId": "CM-048",
    "familyOrParent": "CS-Core / CM-048 DB design and transactions",
    "learningObjective": "Trace ACID properties and transaction anomalies",
    "relatedCompetencies": [
      "CS-10"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-048-L03"
  },
  {
    "id": "CM-049-L01",
    "parentModuleId": "CM-049",
    "familyOrParent": "CS-Core / CM-049 OOP principles",
    "learningObjective": "Explain abstraction and encapsulation with code",
    "relatedCompetencies": [
      "CS-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-049-L01"
  },
  {
    "id": "CM-049-L02",
    "parentModuleId": "CM-049",
    "familyOrParent": "CS-Core / CM-049 OOP principles",
    "learningObjective": "Compare composition and inheritance",
    "relatedCompetencies": [
      "CS-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-049-L02"
  },
  {
    "id": "CM-049-L03",
    "parentModuleId": "CM-049",
    "familyOrParent": "CS-Core / CM-049 OOP principles",
    "learningObjective": "Reason about polymorphism and interface contracts",
    "relatedCompetencies": [
      "CS-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-049-L03"
  },
  {
    "id": "CM-050-L01",
    "parentModuleId": "CM-050",
    "familyOrParent": "CS-Core / CM-050 Requirements and SDLC",
    "learningObjective": "Elicit requirements and identify acceptance criteria",
    "relatedCompetencies": [
      "CS-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-050-L01"
  },
  {
    "id": "CM-050-L02",
    "parentModuleId": "CM-050",
    "familyOrParent": "CS-Core / CM-050 Requirements and SDLC",
    "learningObjective": "Map change impact across files or services",
    "relatedCompetencies": [
      "CS-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-050-L03",
    "parentModuleId": "CM-050",
    "familyOrParent": "CS-Core / CM-050 Requirements and SDLC",
    "learningObjective": "Compare iterative testing, delivery and maintenance stages",
    "relatedCompetencies": [
      "CS-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-051-L01",
    "parentModuleId": "CM-051",
    "familyOrParent": "CS-Core / CM-051 Security and privacy",
    "learningObjective": "Distinguish authentication, authorization and identity",
    "relatedCompetencies": [
      "CS-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-051-L02",
    "parentModuleId": "CM-051",
    "familyOrParent": "CS-Core / CM-051 Security and privacy",
    "learningObjective": "Identify insecure storage and exposed secrets",
    "relatedCompetencies": [
      "CS-13"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-051-L03",
    "parentModuleId": "CM-051",
    "familyOrParent": "CS-Core / CM-051 Security and privacy",
    "learningObjective": "Explain safe data handling and common web risks",
    "relatedCompetencies": [
      "CS-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-052-L01",
    "parentModuleId": "CM-052",
    "familyOrParent": "CS-Core / CM-052 Responsible AI",
    "learningObjective": "Identify data provenance and consent concerns",
    "relatedCompetencies": [
      "CS-14"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-052-L02",
    "parentModuleId": "CM-052",
    "familyOrParent": "CS-Core / CM-052 Responsible AI",
    "learningObjective": "Discuss bias and evaluation limitations of AI outputs",
    "relatedCompetencies": [
      "CS-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-052-L03",
    "parentModuleId": "CM-052",
    "familyOrParent": "CS-Core / CM-052 Responsible AI",
    "learningObjective": "Design a human-verifiable AI-assisted workflow",
    "relatedCompetencies": [
      "CS-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-053-L01",
    "parentModuleId": "CM-053",
    "familyOrParent": "CS-Core / CM-053 Distributed-system awareness",
    "learningObjective": "Recognize concurrency and partial network failure",
    "relatedCompetencies": [
      "CS-15"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-053-L02",
    "parentModuleId": "CM-053",
    "familyOrParent": "CS-Core / CM-053 Distributed-system awareness",
    "learningObjective": "Explain replication and consistency trade-offs",
    "relatedCompetencies": [
      "CS-15"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-053-L03",
    "parentModuleId": "CM-053",
    "familyOrParent": "CS-Core / CM-053 Distributed-system awareness",
    "learningObjective": "Reason about retries and idempotency at introduction level",
    "relatedCompetencies": [
      "CS-15"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-054-L01",
    "parentModuleId": "CM-054",
    "familyOrParent": "CS-Core / CM-054 Human-computer interaction",
    "learningObjective": "Observe a user journey for accessibility obstacles",
    "relatedCompetencies": [
      "CS-16"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-054-L02",
    "parentModuleId": "CM-054",
    "familyOrParent": "CS-Core / CM-054 Human-computer interaction",
    "learningObjective": "Compare error states and actionable recovery guidance",
    "relatedCompetencies": [
      "CS-16"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-054-L03",
    "parentModuleId": "CM-054",
    "familyOrParent": "CS-Core / CM-054 Human-computer interaction",
    "learningObjective": "Evaluate labels, focus order and usability assumptions",
    "relatedCompetencies": [
      "CS-16"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-055-L01",
    "parentModuleId": "CM-055",
    "familyOrParent": "CS-Core / CM-055 Architecture literacy",
    "learningObjective": "Draw a component and data-flow diagram",
    "relatedCompetencies": [
      "CS-17"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-055-L02",
    "parentModuleId": "CM-055",
    "familyOrParent": "CS-Core / CM-055 Architecture literacy",
    "learningObjective": "Describe boundaries, inputs, outputs and dependencies",
    "relatedCompetencies": [
      "CS-17"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-055-L03",
    "parentModuleId": "CM-055",
    "familyOrParent": "CS-Core / CM-055 Architecture literacy",
    "learningObjective": "Compare maintainability trade-offs between alternative designs",
    "relatedCompetencies": [
      "CS-17"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-056-L01",
    "parentModuleId": "CM-056",
    "familyOrParent": "DSA / CM-056 Collections and complexity",
    "learningObjective": "Compare core data structure operations and costs",
    "relatedCompetencies": [
      "DSA-01",
      "DSA-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-056-L01"
  },
  {
    "id": "CM-056-L02",
    "parentModuleId": "CM-056",
    "familyOrParent": "DSA / CM-056 Collections and complexity",
    "learningObjective": "Estimate time and space for simple loops",
    "relatedCompetencies": [
      "DSA-01",
      "DSA-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-056-L02"
  },
  {
    "id": "CM-056-L03",
    "parentModuleId": "CM-056",
    "familyOrParent": "DSA / CM-056 Collections and complexity",
    "learningObjective": "Relate input growth to asymptotic notation",
    "relatedCompetencies": [
      "DSA-01",
      "DSA-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-056-L03"
  },
  {
    "id": "CM-057-L01",
    "parentModuleId": "CM-057",
    "familyOrParent": "DSA / CM-057 Arrays, strings and hashing",
    "learningObjective": "Traverse arrays and strings with boundaries",
    "relatedCompetencies": [
      "DSA-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-057-L01"
  },
  {
    "id": "CM-057-L02",
    "parentModuleId": "CM-057",
    "familyOrParent": "DSA / CM-057 Arrays, strings and hashing",
    "learningObjective": "Solve frequency and hash lookup problems",
    "relatedCompetencies": [
      "DSA-03"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-057-L02"
  },
  {
    "id": "CM-057-L03",
    "parentModuleId": "CM-057",
    "familyOrParent": "DSA / CM-057 Arrays, strings and hashing",
    "learningObjective": "Explain complexity and collision-related assumptions",
    "relatedCompetencies": [
      "DSA-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-057-L03"
  },
  {
    "id": "CM-058-L01",
    "parentModuleId": "CM-058",
    "familyOrParent": "DSA / CM-058 Sorting and binary search",
    "learningObjective": "Compare elementary sort strategies",
    "relatedCompetencies": [
      "DSA-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-058-L01"
  },
  {
    "id": "CM-058-L02",
    "parentModuleId": "CM-058",
    "familyOrParent": "DSA / CM-058 Sorting and binary search",
    "learningObjective": "Trace binary search and its sorted-data invariant",
    "relatedCompetencies": [
      "DSA-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-058-L02"
  },
  {
    "id": "CM-058-L03",
    "parentModuleId": "CM-058",
    "familyOrParent": "DSA / CM-058 Sorting and binary search",
    "learningObjective": "Fix common off-by-one binary-search variants",
    "relatedCompetencies": [
      "DSA-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-058-L03"
  },
  {
    "id": "CM-059-L01",
    "parentModuleId": "CM-059",
    "familyOrParent": "DSA / CM-059 Two pointers and windows",
    "learningObjective": "Use two pointers to narrow a search space",
    "relatedCompetencies": [
      "DSA-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-059-L01"
  },
  {
    "id": "CM-059-L02",
    "parentModuleId": "CM-059",
    "familyOrParent": "DSA / CM-059 Two pointers and windows",
    "learningObjective": "Apply a sliding window to a sequence",
    "relatedCompetencies": [
      "DSA-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-059-L02"
  },
  {
    "id": "CM-059-L03",
    "parentModuleId": "CM-059",
    "familyOrParent": "DSA / CM-059 Two pointers and windows",
    "learningObjective": "Compute prefix sums and explain correctness",
    "relatedCompetencies": [
      "DSA-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-059-L03"
  },
  {
    "id": "CM-060-L01",
    "parentModuleId": "CM-060",
    "familyOrParent": "DSA / CM-060 Recursion",
    "learningObjective": "Trace recursive calls and base cases",
    "relatedCompetencies": [
      "DSA-06"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-060-L01"
  },
  {
    "id": "CM-060-L02",
    "parentModuleId": "CM-060",
    "familyOrParent": "DSA / CM-060 Recursion",
    "learningObjective": "Explain recursion stack frames and termination",
    "relatedCompetencies": [
      "DSA-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-060-L02"
  },
  {
    "id": "CM-060-L03",
    "parentModuleId": "CM-060",
    "familyOrParent": "DSA / CM-060 Recursion",
    "learningObjective": "Convert a simple recursion to iteration",
    "relatedCompetencies": [
      "DSA-06"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-060-L03"
  },
  {
    "id": "CM-061-L01",
    "parentModuleId": "CM-061",
    "familyOrParent": "DSA / CM-061 Lists, stacks and queues",
    "learningObjective": "Implement stack and queue operations",
    "relatedCompetencies": [
      "DSA-07"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-061-L01"
  },
  {
    "id": "CM-061-L02",
    "parentModuleId": "CM-061",
    "familyOrParent": "DSA / CM-061 Lists, stacks and queues",
    "learningObjective": "Use linked structures and explain pointer updates",
    "relatedCompetencies": [
      "DSA-07"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-061-L02"
  },
  {
    "id": "CM-061-L03",
    "parentModuleId": "CM-061",
    "familyOrParent": "DSA / CM-061 Lists, stacks and queues",
    "learningObjective": "Solve a task using FIFO or LIFO behavior",
    "relatedCompetencies": [
      "DSA-07"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-061-L03"
  },
  {
    "id": "CM-062-L01",
    "parentModuleId": "CM-062",
    "familyOrParent": "DSA / CM-062 Trees",
    "learningObjective": "Traverse binary trees in multiple orders",
    "relatedCompetencies": [
      "DSA-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-062-L01"
  },
  {
    "id": "CM-062-L02",
    "parentModuleId": "CM-062",
    "familyOrParent": "DSA / CM-062 Trees",
    "learningObjective": "Maintain BST ordering through searches",
    "relatedCompetencies": [
      "DSA-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-062-L02"
  },
  {
    "id": "CM-062-L03",
    "parentModuleId": "CM-062",
    "familyOrParent": "DSA / CM-062 Trees",
    "learningObjective": "Reason about depth, balance and empty-tree cases",
    "relatedCompetencies": [
      "DSA-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-062-L03"
  },
  {
    "id": "CM-063-L01",
    "parentModuleId": "CM-063",
    "familyOrParent": "DSA / CM-063 Heaps and priority",
    "learningObjective": "Implement heap insertion and extraction conceptually",
    "relatedCompetencies": [
      "DSA-09"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-063-L01"
  },
  {
    "id": "CM-063-L02",
    "parentModuleId": "CM-063",
    "familyOrParent": "DSA / CM-063 Heaps and priority",
    "learningObjective": "Use a priority queue for ordered processing",
    "relatedCompetencies": [
      "DSA-09"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-063-L02"
  },
  {
    "id": "CM-063-L03",
    "parentModuleId": "CM-063",
    "familyOrParent": "DSA / CM-063 Heaps and priority",
    "learningObjective": "Compare heap selection with sorting alternatives",
    "relatedCompetencies": [
      "DSA-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-063-L03"
  },
  {
    "id": "CM-064-L01",
    "parentModuleId": "CM-064",
    "familyOrParent": "DSA / CM-064 Graphs and traversal",
    "learningObjective": "Represent graphs as adjacency lists",
    "relatedCompetencies": [
      "DSA-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-064-L01"
  },
  {
    "id": "CM-064-L02",
    "parentModuleId": "CM-064",
    "familyOrParent": "DSA / CM-064 Graphs and traversal",
    "learningObjective": "Implement BFS with a queue and visited structure",
    "relatedCompetencies": [
      "DSA-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-064-L02"
  },
  {
    "id": "CM-064-L03",
    "parentModuleId": "CM-064",
    "familyOrParent": "DSA / CM-064 Graphs and traversal",
    "learningObjective": "Implement DFS with explicit stack or recursion",
    "relatedCompetencies": [
      "DSA-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-064-L03"
  },
  {
    "id": "CM-064-L04",
    "parentModuleId": "CM-064",
    "familyOrParent": "DSA / CM-064 Graphs and traversal",
    "learningObjective": "Diagnose traversal cycles and disconnected components",
    "relatedCompetencies": [
      "DSA-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-064-L04"
  },
  {
    "id": "CM-065-L01",
    "parentModuleId": "CM-065",
    "familyOrParent": "DSA / CM-065 Greedy design",
    "learningObjective": "Choose a plausible greedy ordering",
    "relatedCompetencies": [
      "DSA-11"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-065-L01"
  },
  {
    "id": "CM-065-L02",
    "parentModuleId": "CM-065",
    "familyOrParent": "DSA / CM-065 Greedy design",
    "learningObjective": "Construct counterexamples to greedy proposals",
    "relatedCompetencies": [
      "DSA-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-065-L03",
    "parentModuleId": "CM-065",
    "familyOrParent": "DSA / CM-065 Greedy design",
    "learningObjective": "Explain an exchange argument on a simple example",
    "relatedCompetencies": [
      "DSA-11"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-066-L01",
    "parentModuleId": "CM-066",
    "familyOrParent": "DSA / CM-066 Backtracking and search",
    "learningObjective": "Model a state tree for combinational search",
    "relatedCompetencies": [
      "DSA-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-066-L02",
    "parentModuleId": "CM-066",
    "familyOrParent": "DSA / CM-066 Backtracking and search",
    "learningObjective": "Apply pruning without omitting valid solutions",
    "relatedCompetencies": [
      "DSA-12"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-066-L03",
    "parentModuleId": "CM-066",
    "familyOrParent": "DSA / CM-066 Backtracking and search",
    "learningObjective": "Analyze branching and memory trade-offs",
    "relatedCompetencies": [
      "DSA-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-067-L01",
    "parentModuleId": "CM-067",
    "familyOrParent": "DSA / CM-067 Dynamic programming",
    "learningObjective": "Define a dynamic-programming state and recurrence",
    "relatedCompetencies": [
      "DSA-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-067-L02",
    "parentModuleId": "CM-067",
    "familyOrParent": "DSA / CM-067 Dynamic programming",
    "learningObjective": "Compare memoization and tabulation",
    "relatedCompetencies": [
      "DSA-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-067-L03",
    "parentModuleId": "CM-067",
    "familyOrParent": "DSA / CM-067 Dynamic programming",
    "learningObjective": "Recognize overlapping subproblems and invalid state design",
    "relatedCompetencies": [
      "DSA-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-068-L01",
    "parentModuleId": "CM-068",
    "familyOrParent": "DSA / CM-068 Bitwise and representation",
    "learningObjective": "Trace bitwise AND, OR, XOR and shifts",
    "relatedCompetencies": [
      "DSA-14"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-068-L02",
    "parentModuleId": "CM-068",
    "familyOrParent": "DSA / CM-068 Bitwise and representation",
    "learningObjective": "Use bit masks for set membership",
    "relatedCompetencies": [
      "DSA-14"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-068-L03",
    "parentModuleId": "CM-068",
    "familyOrParent": "DSA / CM-068 Bitwise and representation",
    "learningObjective": "Reason about signed integer and width boundaries",
    "relatedCompetencies": [
      "DSA-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-069-L01",
    "parentModuleId": "CM-069",
    "familyOrParent": "DSA / CM-069 Mixed unfamiliar interviews",
    "learningObjective": "Analyze an unseen mixed-pattern coding question",
    "relatedCompetencies": [
      "DSA-15"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-069-L02",
    "parentModuleId": "CM-069",
    "familyOrParent": "DSA / CM-069 Mixed unfamiliar interviews",
    "learningObjective": "Explain a solution with complexity and counterexamples",
    "relatedCompetencies": [
      "DSA-15"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-069-L03",
    "parentModuleId": "CM-069",
    "familyOrParent": "DSA / CM-069 Mixed unfamiliar interviews",
    "learningObjective": "Practice optional timed coding under documented conditions",
    "relatedCompetencies": [
      "DSA-15"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-070-L01",
    "parentModuleId": "CM-070",
    "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
    "learningObjective": "Compute ratios, averages and percent changes",
    "relatedCompetencies": [
      "APT-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-070-L01"
  },
  {
    "id": "CM-070-L02",
    "parentModuleId": "CM-070",
    "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
    "learningObjective": "Solve profit, loss, discounts and interest problems",
    "relatedCompetencies": [
      "APT-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-070-L02"
  },
  {
    "id": "CM-070-L03",
    "parentModuleId": "CM-070",
    "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
    "learningObjective": "Compare shortcut methods with mathematically justified methods",
    "relatedCompetencies": [
      "APT-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-070-L03"
  },
  {
    "id": "CM-070-L04",
    "parentModuleId": "CM-070",
    "familyOrParent": "Placement / CM-070 Arithmetic aptitude",
    "learningObjective": "Solve mixtures and weighted-average cases",
    "relatedCompetencies": [
      "APT-01"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-070-L04"
  },
  {
    "id": "CM-071-L01",
    "parentModuleId": "CM-071",
    "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
    "learningObjective": "Solve work-rate and combined-work questions",
    "relatedCompetencies": [
      "APT-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-071-L01"
  },
  {
    "id": "CM-071-L02",
    "parentModuleId": "CM-071",
    "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
    "learningObjective": "Solve speed, distance and time questions",
    "relatedCompetencies": [
      "APT-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-071-L02"
  },
  {
    "id": "CM-071-L03",
    "parentModuleId": "CM-071",
    "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
    "learningObjective": "Interpret multi-table charts and data sets",
    "relatedCompetencies": [
      "APT-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-071-L03"
  },
  {
    "id": "CM-071-L04",
    "parentModuleId": "CM-071",
    "familyOrParent": "Placement / CM-071 Applied aptitude and interpretation",
    "learningObjective": "Analyze numeric series and patterns",
    "relatedCompetencies": [
      "APT-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-071-L04"
  },
  {
    "id": "CM-072-L01",
    "parentModuleId": "CM-072",
    "familyOrParent": "Placement / CM-072 Logical reasoning",
    "learningObjective": "Represent arrangements as explicit constraints",
    "relatedCompetencies": [
      "APT-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-072-L01"
  },
  {
    "id": "CM-072-L02",
    "parentModuleId": "CM-072",
    "familyOrParent": "Placement / CM-072 Logical reasoning",
    "learningObjective": "Solve syllogisms and logical deductions",
    "relatedCompetencies": [
      "APT-03"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-072-L02"
  },
  {
    "id": "CM-072-L03",
    "parentModuleId": "CM-072",
    "familyOrParent": "Placement / CM-072 Logical reasoning",
    "learningObjective": "Distinguish valid inference from plausible guessing",
    "relatedCompetencies": [
      "APT-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-072-L03"
  },
  {
    "id": "CM-072-L04",
    "parentModuleId": "CM-072",
    "familyOrParent": "Placement / CM-072 Logical reasoning",
    "learningObjective": "Practice multi-step reasoning puzzles",
    "relatedCompetencies": [
      "APT-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-072-L04"
  },
  {
    "id": "CM-073-L01",
    "parentModuleId": "CM-073",
    "familyOrParent": "Placement / CM-073 Verbal ability",
    "learningObjective": "Find claims and evidence in reading passages",
    "relatedCompetencies": [
      "APT-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-073-L01"
  },
  {
    "id": "CM-073-L02",
    "parentModuleId": "CM-073",
    "familyOrParent": "Placement / CM-073 Verbal ability",
    "learningObjective": "Choose grammar and sentence-correction alternatives",
    "relatedCompetencies": [
      "APT-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-073-L02"
  },
  {
    "id": "CM-073-L03",
    "parentModuleId": "CM-073",
    "familyOrParent": "Placement / CM-073 Verbal ability",
    "learningObjective": "Infer context-sensitive word meanings",
    "relatedCompetencies": [
      "APT-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-073-L03"
  },
  {
    "id": "CM-073-L04",
    "parentModuleId": "CM-073",
    "familyOrParent": "Placement / CM-073 Verbal ability",
    "learningObjective": "Summarize an argument without adding unsupported facts",
    "relatedCompetencies": [
      "APT-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-073-L04"
  },
  {
    "id": "CM-074-L01",
    "parentModuleId": "CM-074",
    "familyOrParent": "Placement / CM-074 Mock screening strategy",
    "learningObjective": "Distinguish untimed learning from timed simulation",
    "relatedCompetencies": [
      "APT-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-074-L01"
  },
  {
    "id": "CM-074-L02",
    "parentModuleId": "CM-074",
    "familyOrParent": "Placement / CM-074 Mock screening strategy",
    "learningObjective": "Review section-specific errors without inflated scores",
    "relatedCompetencies": [
      "APT-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-074-L02"
  },
  {
    "id": "CM-074-L03",
    "parentModuleId": "CM-074",
    "familyOrParent": "Placement / CM-074 Mock screening strategy",
    "learningObjective": "Plan aptitude and coding time allocation",
    "relatedCompetencies": [
      "APT-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-074-L03"
  },
  {
    "id": "CM-074-L04",
    "parentModuleId": "CM-074",
    "familyOrParent": "Placement / CM-074 Mock screening strategy",
    "learningObjective": "Identify accommodations and test-condition limits",
    "relatedCompetencies": [
      "APT-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": true,
    "lessonRoute": "#/lesson/CM-074-L04"
  },
  {
    "id": "CM-075-L01",
    "parentModuleId": "CM-075",
    "familyOrParent": "Placement / CM-075 Technical communication",
    "learningObjective": "Explain a programming solution aloud or in writing",
    "relatedCompetencies": [
      "APT-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-075-L02",
    "parentModuleId": "CM-075",
    "familyOrParent": "Placement / CM-075 Technical communication",
    "learningObjective": "Compare technical design alternatives clearly",
    "relatedCompetencies": [
      "APT-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-075-L03",
    "parentModuleId": "CM-075",
    "familyOrParent": "Placement / CM-075 Technical communication",
    "learningObjective": "Describe debugging evidence and uncertainty",
    "relatedCompetencies": [
      "APT-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-076-L01",
    "parentModuleId": "CM-076",
    "familyOrParent": "Placement / CM-076 Resume and portfolio evidence",
    "learningObjective": "Prepare a factually defensible resume entry",
    "relatedCompetencies": [
      "APT-07"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-076-L02",
    "parentModuleId": "CM-076",
    "familyOrParent": "Placement / CM-076 Resume and portfolio evidence",
    "learningObjective": "Show project setup, screenshots and test artifacts",
    "relatedCompetencies": [
      "APT-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-076-L03",
    "parentModuleId": "CM-076",
    "familyOrParent": "Placement / CM-076 Resume and portfolio evidence",
    "learningObjective": "Explain personal contributions and AI assistance honestly",
    "relatedCompetencies": [
      "APT-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-077-L01",
    "parentModuleId": "CM-077",
    "familyOrParent": "Placement / CM-077 Interviews and teamwork",
    "learningObjective": "Structure an interview example using a situation/task/action/result pattern",
    "relatedCompetencies": [
      "APT-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-077-L02",
    "parentModuleId": "CM-077",
    "familyOrParent": "Placement / CM-077 Interviews and teamwork",
    "learningObjective": "Practice listening and clarifying questions",
    "relatedCompetencies": [
      "APT-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-077-L03",
    "parentModuleId": "CM-077",
    "familyOrParent": "Placement / CM-077 Interviews and teamwork",
    "learningObjective": "Participate respectfully in a group discussion",
    "relatedCompetencies": [
      "APT-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-077-L04",
    "parentModuleId": "CM-077",
    "familyOrParent": "Placement / CM-077 Interviews and teamwork",
    "learningObjective": "Explain eligibility checks and safe job-application practices",
    "relatedCompetencies": [
      "APT-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-078-L01",
    "parentModuleId": "CM-078",
    "familyOrParent": "Exploration / CM-078 Try a web page",
    "learningObjective": "Build a small semantic HTML page",
    "relatedCompetencies": [
      "EXP-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-078-L02",
    "parentModuleId": "CM-078",
    "familyOrParent": "Exploration / CM-078 Try a web page",
    "learningObjective": "Style and preview the page in a browser",
    "relatedCompetencies": [
      "EXP-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-078-L03",
    "parentModuleId": "CM-078",
    "familyOrParent": "Exploration / CM-078 Try a web page",
    "learningObjective": "Explain and revise a visible accessibility issue",
    "relatedCompetencies": [
      "EXP-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-079-L01",
    "parentModuleId": "CM-079",
    "familyOrParent": "Exploration / CM-079 Try real SQL",
    "learningObjective": "Load prepared tables and make a first SQL query",
    "relatedCompetencies": [
      "EXP-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-079-L02",
    "parentModuleId": "CM-079",
    "familyOrParent": "Exploration / CM-079 Try real SQL",
    "learningObjective": "Join two prepared tables and predict duplicates",
    "relatedCompetencies": [
      "EXP-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-079-L03",
    "parentModuleId": "CM-079",
    "familyOrParent": "Exploration / CM-079 Try real SQL",
    "learningObjective": "Explain why returned rows are correct",
    "relatedCompetencies": [
      "EXP-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-080-L01",
    "parentModuleId": "CM-080",
    "familyOrParent": "Exploration / CM-080 Try HTTP/API",
    "learningObjective": "Send a safe sample HTTP request",
    "relatedCompetencies": [
      "EXP-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-080-L02",
    "parentModuleId": "CM-080",
    "familyOrParent": "Exploration / CM-080 Try HTTP/API",
    "learningObjective": "Inspect a response status, headers and JSON",
    "relatedCompetencies": [
      "EXP-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-080-L03",
    "parentModuleId": "CM-080",
    "familyOrParent": "Exploration / CM-080 Try HTTP/API",
    "learningObjective": "Explain a failed request and next diagnostic step",
    "relatedCompetencies": [
      "EXP-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-081-L01",
    "parentModuleId": "CM-081",
    "familyOrParent": "Exploration / CM-081 Try a chart",
    "learningObjective": "Choose a chart for a simple comparison",
    "relatedCompetencies": [
      "EXP-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-081-L02",
    "parentModuleId": "CM-081",
    "familyOrParent": "Exploration / CM-081 Try a chart",
    "learningObjective": "Identify truncated axes and misleading labels",
    "relatedCompetencies": [
      "EXP-04"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-081-L03",
    "parentModuleId": "CM-081",
    "familyOrParent": "Exploration / CM-081 Try a chart",
    "learningObjective": "Write a cautious finding based on plotted data",
    "relatedCompetencies": [
      "EXP-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-082-L01",
    "parentModuleId": "CM-082",
    "familyOrParent": "Exploration / CM-082 Try ML concepts",
    "learningObjective": "Identify features, targets and training data",
    "relatedCompetencies": [
      "EXP-05"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-082-L02",
    "parentModuleId": "CM-082",
    "familyOrParent": "Exploration / CM-082 Try ML concepts",
    "learningObjective": "Compare a trivial baseline with model predictions",
    "relatedCompetencies": [
      "EXP-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-082-L03",
    "parentModuleId": "CM-082",
    "familyOrParent": "Exploration / CM-082 Try ML concepts",
    "learningObjective": "Explain what test leakage means conceptually",
    "relatedCompetencies": [
      "EXP-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-083-L01",
    "parentModuleId": "CM-083",
    "familyOrParent": "Frontend / CM-083 Semantic HTML",
    "learningObjective": "Use semantic headings and landmark structure",
    "relatedCompetencies": [
      "FE-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-083-L02",
    "parentModuleId": "CM-083",
    "familyOrParent": "Frontend / CM-083 Semantic HTML",
    "learningObjective": "Build a labeled form with appropriate control types",
    "relatedCompetencies": [
      "FE-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-083-L03",
    "parentModuleId": "CM-083",
    "familyOrParent": "Frontend / CM-083 Semantic HTML",
    "learningObjective": "Add meaningful links, lists and image alternatives",
    "relatedCompetencies": [
      "FE-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-084-L01",
    "parentModuleId": "CM-084",
    "familyOrParent": "Frontend / CM-084 Accessible controls and focus",
    "learningObjective": "Implement keyboard-accessible controls",
    "relatedCompetencies": [
      "FE-02",
      "FE-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-084-L02",
    "parentModuleId": "CM-084",
    "familyOrParent": "Frontend / CM-084 Accessible controls and focus",
    "learningObjective": "Trace and repair focus order and visibility",
    "relatedCompetencies": [
      "FE-02",
      "FE-10"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-084-L03",
    "parentModuleId": "CM-084",
    "familyOrParent": "Frontend / CM-084 Accessible controls and focus",
    "learningObjective": "Verify accessible labels and error messages",
    "relatedCompetencies": [
      "FE-02",
      "FE-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-085-L01",
    "parentModuleId": "CM-085",
    "familyOrParent": "Frontend / CM-085 CSS basics and typography",
    "learningObjective": "Explain cascade, specificity and inheritance",
    "relatedCompetencies": [
      "FE-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-085-L02",
    "parentModuleId": "CM-085",
    "familyOrParent": "Frontend / CM-085 CSS basics and typography",
    "learningObjective": "Construct layouts using the CSS box model",
    "relatedCompetencies": [
      "FE-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-085-L03",
    "parentModuleId": "CM-085",
    "familyOrParent": "Frontend / CM-085 CSS basics and typography",
    "learningObjective": "Style readable text and responsive spacing",
    "relatedCompetencies": [
      "FE-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-086-L01",
    "parentModuleId": "CM-086",
    "familyOrParent": "Frontend / CM-086 Responsive design",
    "learningObjective": "Build a flexible Flexbox layout",
    "relatedCompetencies": [
      "FE-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-086-L02",
    "parentModuleId": "CM-086",
    "familyOrParent": "Frontend / CM-086 Responsive design",
    "learningObjective": "Build a Grid layout and prevent overflow",
    "relatedCompetencies": [
      "FE-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-086-L03",
    "parentModuleId": "CM-086",
    "familyOrParent": "Frontend / CM-086 Responsive design",
    "learningObjective": "Test a page at narrow widths and zoom",
    "relatedCompetencies": [
      "FE-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-087-L01",
    "parentModuleId": "CM-087",
    "familyOrParent": "Frontend / CM-087 Browser interactivity",
    "learningObjective": "Select and update DOM elements safely",
    "relatedCompetencies": [
      "FE-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-087-L02",
    "parentModuleId": "CM-087",
    "familyOrParent": "Frontend / CM-087 Browser interactivity",
    "learningObjective": "Handle events and derive visible state",
    "relatedCompetencies": [
      "FE-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-087-L03",
    "parentModuleId": "CM-087",
    "familyOrParent": "Frontend / CM-087 Browser interactivity",
    "learningObjective": "Explain the flow from input through event to output",
    "relatedCompetencies": [
      "FE-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-088-L01",
    "parentModuleId": "CM-088",
    "familyOrParent": "Frontend / CM-088 Fetch and API failure",
    "learningObjective": "Fetch JSON and present valid results",
    "relatedCompetencies": [
      "FE-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-088-L02",
    "parentModuleId": "CM-088",
    "familyOrParent": "Frontend / CM-088 Fetch and API failure",
    "learningObjective": "Design loading, empty and retry states",
    "relatedCompetencies": [
      "FE-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-088-L03",
    "parentModuleId": "CM-088",
    "familyOrParent": "Frontend / CM-088 Fetch and API failure",
    "learningObjective": "Handle HTTP and network failure without misleading UI",
    "relatedCompetencies": [
      "FE-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-089-L01",
    "parentModuleId": "CM-089",
    "familyOrParent": "Frontend / CM-089 Components and UI state",
    "learningObjective": "Decompose a UI into components",
    "relatedCompetencies": [
      "FE-07",
      "FE-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-089-L02",
    "parentModuleId": "CM-089",
    "familyOrParent": "Frontend / CM-089 Components and UI state",
    "learningObjective": "Validate form values and show targeted errors",
    "relatedCompetencies": [
      "FE-07",
      "FE-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-089-L03",
    "parentModuleId": "CM-089",
    "familyOrParent": "Frontend / CM-089 Components and UI state",
    "learningObjective": "Manage navigation and shared UI state consistently",
    "relatedCompetencies": [
      "FE-07",
      "FE-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-090-L01",
    "parentModuleId": "CM-090",
    "familyOrParent": "Frontend / CM-090 All application states",
    "learningObjective": "Represent loading, empty, unauthorized and offline states",
    "relatedCompetencies": [
      "FE-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-090-L02",
    "parentModuleId": "CM-090",
    "familyOrParent": "Frontend / CM-090 All application states",
    "learningObjective": "Build a retry route without losing input",
    "relatedCompetencies": [
      "FE-09"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-090-L03",
    "parentModuleId": "CM-090",
    "familyOrParent": "Frontend / CM-090 All application states",
    "learningObjective": "Check focus and screen-reader announcements after errors",
    "relatedCompetencies": [
      "FE-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-091-L01",
    "parentModuleId": "CM-091",
    "familyOrParent": "Frontend / CM-091 Testing and performance",
    "learningObjective": "Test UI units and critical user journeys",
    "relatedCompetencies": [
      "FE-11",
      "FE-14"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-091-L02",
    "parentModuleId": "CM-091",
    "familyOrParent": "Frontend / CM-091 Testing and performance",
    "learningObjective": "Measure and explain a performance regression",
    "relatedCompetencies": [
      "FE-11",
      "FE-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-091-L03",
    "parentModuleId": "CM-091",
    "familyOrParent": "Frontend / CM-091 Testing and performance",
    "learningObjective": "Verify keyboard and accessible usage in a test plan",
    "relatedCompetencies": [
      "FE-11",
      "FE-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-092-L01",
    "parentModuleId": "CM-092",
    "familyOrParent": "Frontend / CM-092 Deployment and independent capstone",
    "learningObjective": "Build and deploy a small static frontend safely",
    "relatedCompetencies": [
      "FE-12",
      "FE-13"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-092-L02",
    "parentModuleId": "CM-092",
    "familyOrParent": "Frontend / CM-092 Deployment and independent capstone",
    "learningObjective": "Prepare frontend project documentation and tests",
    "relatedCompetencies": [
      "FE-12",
      "FE-13"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-092-L03",
    "parentModuleId": "CM-092",
    "familyOrParent": "Frontend / CM-092 Deployment and independent capstone",
    "learningObjective": "Complete an independently explainable accessible frontend capstone",
    "relatedCompetencies": [
      "FE-12",
      "FE-13"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-093-L01",
    "parentModuleId": "CM-093",
    "familyOrParent": "Backend / CM-093 HTTP services and CRUD",
    "learningObjective": "Create a small HTTP endpoint and JSON response",
    "relatedCompetencies": [
      "BE-01",
      "BE-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-093-L02",
    "parentModuleId": "CM-093",
    "familyOrParent": "Backend / CM-093 HTTP services and CRUD",
    "learningObjective": "Implement CRUD resource operations",
    "relatedCompetencies": [
      "BE-01",
      "BE-02"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-093-L03",
    "parentModuleId": "CM-093",
    "familyOrParent": "Backend / CM-093 HTTP services and CRUD",
    "learningObjective": "Choose correct HTTP statuses and response contracts",
    "relatedCompetencies": [
      "BE-01",
      "BE-02"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-094-L01",
    "parentModuleId": "CM-094",
    "familyOrParent": "Backend / CM-094 Input validation and errors",
    "learningObjective": "Validate malformed and missing request inputs",
    "relatedCompetencies": [
      "BE-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-094-L02",
    "parentModuleId": "CM-094",
    "familyOrParent": "Backend / CM-094 Input validation and errors",
    "learningObjective": "Return safe, useful errors without revealing secrets",
    "relatedCompetencies": [
      "BE-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-094-L03",
    "parentModuleId": "CM-094",
    "familyOrParent": "Backend / CM-094 Input validation and errors",
    "learningObjective": "Test negative cases against a boundary schema",
    "relatedCompetencies": [
      "BE-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-095-L01",
    "parentModuleId": "CM-095",
    "familyOrParent": "Backend / CM-095 Relational schemas and migration",
    "learningObjective": "Design relational keys and constraints for an API",
    "relatedCompetencies": [
      "BE-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-095-L02",
    "parentModuleId": "CM-095",
    "familyOrParent": "Backend / CM-095 Relational schemas and migration",
    "learningObjective": "Write a safe schema migration",
    "relatedCompetencies": [
      "BE-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-095-L03",
    "parentModuleId": "CM-095",
    "familyOrParent": "Backend / CM-095 Relational schemas and migration",
    "learningObjective": "Explain rollback and compatibility after a schema change",
    "relatedCompetencies": [
      "BE-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-096-L01",
    "parentModuleId": "CM-096",
    "familyOrParent": "Backend / CM-096 Parameterized SQL and reporting",
    "learningObjective": "Use parameterized SQL against untrusted inputs",
    "relatedCompetencies": [
      "BE-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-096-L02",
    "parentModuleId": "CM-096",
    "familyOrParent": "Backend / CM-096 Parameterized SQL and reporting",
    "learningObjective": "Write grouped reporting queries without wrong grain",
    "relatedCompetencies": [
      "BE-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-096-L03",
    "parentModuleId": "CM-096",
    "familyOrParent": "Backend / CM-096 Parameterized SQL and reporting",
    "learningObjective": "Inspect a simple query plan and indexing trade-off",
    "relatedCompetencies": [
      "BE-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-097-L01",
    "parentModuleId": "CM-097",
    "familyOrParent": "Backend / CM-097 Authentication",
    "learningObjective": "Explain authentication and session lifecycles",
    "relatedCompetencies": [
      "BE-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-097-L02",
    "parentModuleId": "CM-097",
    "familyOrParent": "Backend / CM-097 Authentication",
    "learningObjective": "Store password verifier data safely in principle",
    "relatedCompetencies": [
      "BE-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-097-L03",
    "parentModuleId": "CM-097",
    "familyOrParent": "Backend / CM-097 Authentication",
    "learningObjective": "Test login and logout boundary cases",
    "relatedCompetencies": [
      "BE-06"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-098-L01",
    "parentModuleId": "CM-098",
    "familyOrParent": "Backend / CM-098 Resource authorization",
    "learningObjective": "Enforce resource ownership on server requests",
    "relatedCompetencies": [
      "BE-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-098-L02",
    "parentModuleId": "CM-098",
    "familyOrParent": "Backend / CM-098 Resource authorization",
    "learningObjective": "Test an unauthorized object-ID substitution",
    "relatedCompetencies": [
      "BE-07"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-098-L03",
    "parentModuleId": "CM-098",
    "familyOrParent": "Backend / CM-098 Resource authorization",
    "learningObjective": "Explain difference between UI hiding and server authorization",
    "relatedCompetencies": [
      "BE-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-099-L01",
    "parentModuleId": "CM-099",
    "familyOrParent": "Backend / CM-099 Transactions and consistency",
    "learningObjective": "Group data changes within transactions",
    "relatedCompetencies": [
      "BE-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-099-L02",
    "parentModuleId": "CM-099",
    "familyOrParent": "Backend / CM-099 Transactions and consistency",
    "learningObjective": "Reproduce a partial-failure consistency bug",
    "relatedCompetencies": [
      "BE-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-099-L03",
    "parentModuleId": "CM-099",
    "familyOrParent": "Backend / CM-099 Transactions and consistency",
    "learningObjective": "Reason about safe retries and idempotency",
    "relatedCompetencies": [
      "BE-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-100-L01",
    "parentModuleId": "CM-100",
    "familyOrParent": "Backend / CM-100 API testing and observability",
    "learningObjective": "Write API integration tests with isolated fixtures",
    "relatedCompetencies": [
      "BE-09",
      "BE-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-100-L02",
    "parentModuleId": "CM-100",
    "familyOrParent": "Backend / CM-100 API testing and observability",
    "learningObjective": "Record diagnostic logs without leaking personal data",
    "relatedCompetencies": [
      "BE-09",
      "BE-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-100-L03",
    "parentModuleId": "CM-100",
    "familyOrParent": "Backend / CM-100 API testing and observability",
    "learningObjective": "Trace a failed request across services",
    "relatedCompetencies": [
      "BE-09",
      "BE-10"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-101-L01",
    "parentModuleId": "CM-101",
    "familyOrParent": "Backend / CM-101 Secrets, deployment and maintenance",
    "learningObjective": "Load configuration from environment secrets",
    "relatedCompetencies": [
      "BE-11",
      "BE-12"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-101-L02",
    "parentModuleId": "CM-101",
    "familyOrParent": "Backend / CM-101 Secrets, deployment and maintenance",
    "learningObjective": "Define a basic health check and deployment procedure",
    "relatedCompetencies": [
      "BE-11",
      "BE-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-101-L03",
    "parentModuleId": "CM-101",
    "familyOrParent": "Backend / CM-101 Secrets, deployment and maintenance",
    "learningObjective": "Explain safe rollback and incident triage",
    "relatedCompetencies": [
      "BE-11",
      "BE-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-102-L01",
    "parentModuleId": "CM-102",
    "familyOrParent": "Backend / CM-102 Independent secured API capstone",
    "learningObjective": "Define a secure API capstone's acceptance criteria",
    "relatedCompetencies": [
      "BE-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-102-L02",
    "parentModuleId": "CM-102",
    "familyOrParent": "Backend / CM-102 Independent secured API capstone",
    "learningObjective": "Implement and test its critical workflows",
    "relatedCompetencies": [
      "BE-13"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-102-L03",
    "parentModuleId": "CM-102",
    "familyOrParent": "Backend / CM-102 Independent secured API capstone",
    "learningObjective": "Demonstrate security negative tests and explain the design",
    "relatedCompetencies": [
      "BE-13"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-103-L01",
    "parentModuleId": "CM-103",
    "familyOrParent": "FullStack / CM-103 Client/API integration",
    "learningObjective": "Define frontend-backend request and response contracts",
    "relatedCompetencies": [
      "FS-01",
      "FS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-103-L02",
    "parentModuleId": "CM-103",
    "familyOrParent": "FullStack / CM-103 Client/API integration",
    "learningObjective": "Integrate a client with a real API endpoint",
    "relatedCompetencies": [
      "FS-01",
      "FS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-103-L03",
    "parentModuleId": "CM-103",
    "familyOrParent": "FullStack / CM-103 Client/API integration",
    "learningObjective": "Handle version mismatches and error propagation",
    "relatedCompetencies": [
      "FS-01",
      "FS-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-104-L01",
    "parentModuleId": "CM-104",
    "familyOrParent": "FullStack / CM-104 Cross-layer authentication",
    "learningObjective": "Compare cookie session and token approaches",
    "relatedCompetencies": [
      "FS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-104-L02",
    "parentModuleId": "CM-104",
    "familyOrParent": "FullStack / CM-104 Cross-layer authentication",
    "learningObjective": "Enforce server-side authorization for cross-layer features",
    "relatedCompetencies": [
      "FS-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-104-L03",
    "parentModuleId": "CM-104",
    "familyOrParent": "FullStack / CM-104 Cross-layer authentication",
    "learningObjective": "Test expired and unauthorized sessions in the UI and API",
    "relatedCompetencies": [
      "FS-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-105-L01",
    "parentModuleId": "CM-105",
    "familyOrParent": "FullStack / CM-105 End-to-end testing",
    "learningObjective": "Design one end-to-end browser-API-database test",
    "relatedCompetencies": [
      "FS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-105-L02",
    "parentModuleId": "CM-105",
    "familyOrParent": "FullStack / CM-105 End-to-end testing",
    "learningObjective": "Isolate test data and restore state",
    "relatedCompetencies": [
      "FS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-105-L03",
    "parentModuleId": "CM-105",
    "familyOrParent": "FullStack / CM-105 End-to-end testing",
    "learningObjective": "Diagnose cross-layer failures from reproducible evidence",
    "relatedCompetencies": [
      "FS-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-106-L01",
    "parentModuleId": "CM-106",
    "familyOrParent": "FullStack / CM-106 Deployment and integrated capstone",
    "learningObjective": "Deploy an integrated small application",
    "relatedCompetencies": [
      "FS-05",
      "FS-06"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-106-L02",
    "parentModuleId": "CM-106",
    "familyOrParent": "FullStack / CM-106 Deployment and integrated capstone",
    "learningObjective": "Diagnose partial failures across frontend and API",
    "relatedCompetencies": [
      "FS-05",
      "FS-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-106-L03",
    "parentModuleId": "CM-106",
    "familyOrParent": "FullStack / CM-106 Deployment and integrated capstone",
    "learningObjective": "Build and explain a secure independently evaluated full-stack capstone",
    "relatedCompetencies": [
      "FS-05",
      "FS-06"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-107-L01",
    "parentModuleId": "CM-107",
    "familyOrParent": "DataAnalyst / CM-107 Spreadsheets and formulas",
    "learningObjective": "Use a free spreadsheet tool and create a clean table",
    "relatedCompetencies": [
      "DA-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-107-L02",
    "parentModuleId": "CM-107",
    "familyOrParent": "DataAnalyst / CM-107 Spreadsheets and formulas",
    "learningObjective": "Apply formulas and filtering to structured data",
    "relatedCompetencies": [
      "DA-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-107-L03",
    "parentModuleId": "CM-107",
    "familyOrParent": "DataAnalyst / CM-107 Spreadsheets and formulas",
    "learningObjective": "Validate data types and missing-cell behavior",
    "relatedCompetencies": [
      "DA-01"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-108-L01",
    "parentModuleId": "CM-108",
    "familyOrParent": "DataAnalyst / CM-108 Data cleaning",
    "learningObjective": "Detect and explain duplicate or missing records",
    "relatedCompetencies": [
      "DA-02",
      "DA-06"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-108-L02",
    "parentModuleId": "CM-108",
    "familyOrParent": "DataAnalyst / CM-108 Data cleaning",
    "learningObjective": "Apply a documented data-cleaning rule",
    "relatedCompetencies": [
      "DA-02",
      "DA-06"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-108-L03",
    "parentModuleId": "CM-108",
    "familyOrParent": "DataAnalyst / CM-108 Data cleaning",
    "learningObjective": "Record source lineage and validation results",
    "relatedCompetencies": [
      "DA-02",
      "DA-06"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-109-L01",
    "parentModuleId": "CM-109",
    "familyOrParent": "DataAnalyst / CM-109 SQL filtering",
    "learningObjective": "Filter and sort data in SQL",
    "relatedCompetencies": [
      "DA-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-109-L02",
    "parentModuleId": "CM-109",
    "familyOrParent": "DataAnalyst / CM-109 SQL filtering",
    "learningObjective": "Apply safe calculated expressions and NULL conditions",
    "relatedCompetencies": [
      "DA-03"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-109-L03",
    "parentModuleId": "CM-109",
    "familyOrParent": "DataAnalyst / CM-109 SQL filtering",
    "learningObjective": "Reuse shared SQL foundation exercises at analyst depth",
    "relatedCompetencies": [
      "DA-03"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-110-L01",
    "parentModuleId": "CM-110",
    "familyOrParent": "DataAnalyst / CM-110 SQL joins and grain",
    "learningObjective": "Recognize table grain before joining",
    "relatedCompetencies": [
      "DA-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-110-L02",
    "parentModuleId": "CM-110",
    "familyOrParent": "DataAnalyst / CM-110 SQL joins and grain",
    "learningObjective": "Investigate one-to-many row multiplication",
    "relatedCompetencies": [
      "DA-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-110-L03",
    "parentModuleId": "CM-110",
    "familyOrParent": "DataAnalyst / CM-110 SQL joins and grain",
    "learningObjective": "Repair a join that inflates a KPI",
    "relatedCompetencies": [
      "DA-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-111-L01",
    "parentModuleId": "CM-111",
    "familyOrParent": "DataAnalyst / CM-111 KPI and aggregation",
    "learningObjective": "Define business metrics and correct denominators",
    "relatedCompetencies": [
      "DA-05",
      "DA-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-111-L02",
    "parentModuleId": "CM-111",
    "familyOrParent": "DataAnalyst / CM-111 KPI and aggregation",
    "learningObjective": "Aggregate by meaningful time windows",
    "relatedCompetencies": [
      "DA-05",
      "DA-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-111-L03",
    "parentModuleId": "CM-111",
    "familyOrParent": "DataAnalyst / CM-111 KPI and aggregation",
    "learningObjective": "Explain how filtering changes an analytic KPI",
    "relatedCompetencies": [
      "DA-05",
      "DA-07"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-112-L01",
    "parentModuleId": "CM-112",
    "familyOrParent": "DataAnalyst / CM-112 Descriptive stats",
    "learningObjective": "Use descriptive statistics to compare cohorts",
    "relatedCompetencies": [
      "DA-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-112-L02",
    "parentModuleId": "CM-112",
    "familyOrParent": "DataAnalyst / CM-112 Descriptive stats",
    "learningObjective": "Distinguish correlation and causation in a report",
    "relatedCompetencies": [
      "DA-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-112-L03",
    "parentModuleId": "CM-112",
    "familyOrParent": "DataAnalyst / CM-112 Descriptive stats",
    "learningObjective": "Explain sampling limitations and outliers",
    "relatedCompetencies": [
      "DA-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-113-L01",
    "parentModuleId": "CM-113",
    "familyOrParent": "DataAnalyst / CM-113 Visual reasoning",
    "learningObjective": "Choose a graph type for an analytic question",
    "relatedCompetencies": [
      "DA-09"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-113-L02",
    "parentModuleId": "CM-113",
    "familyOrParent": "DataAnalyst / CM-113 Visual reasoning",
    "learningObjective": "Detect misleading scales and truncated axes",
    "relatedCompetencies": [
      "DA-09"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-113-L03",
    "parentModuleId": "CM-113",
    "familyOrParent": "DataAnalyst / CM-113 Visual reasoning",
    "learningObjective": "Improve captions, labels and nonvisual descriptions",
    "relatedCompetencies": [
      "DA-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-114-L01",
    "parentModuleId": "CM-114",
    "familyOrParent": "DataAnalyst / CM-114 Reports and dashboards",
    "learningObjective": "Build a navigable multi-view report",
    "relatedCompetencies": [
      "DA-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-114-L02",
    "parentModuleId": "CM-114",
    "familyOrParent": "DataAnalyst / CM-114 Reports and dashboards",
    "learningObjective": "Apply accessible filters without breaking metrics",
    "relatedCompetencies": [
      "DA-10"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-114-L03",
    "parentModuleId": "CM-114",
    "familyOrParent": "DataAnalyst / CM-114 Reports and dashboards",
    "learningObjective": "Present a concise stakeholder summary",
    "relatedCompetencies": [
      "DA-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-115-L01",
    "parentModuleId": "CM-115",
    "familyOrParent": "DataAnalyst / CM-115 Stakeholder communication and privacy",
    "learningObjective": "Explain uncertainty and limitations to stakeholders",
    "relatedCompetencies": [
      "DA-11",
      "DA-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-115-L02",
    "parentModuleId": "CM-115",
    "familyOrParent": "DataAnalyst / CM-115 Stakeholder communication and privacy",
    "learningObjective": "Minimize personal data in an analysis",
    "relatedCompetencies": [
      "DA-11",
      "DA-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-115-L03",
    "parentModuleId": "CM-115",
    "familyOrParent": "DataAnalyst / CM-115 Stakeholder communication and privacy",
    "learningObjective": "Propose an ethical evidence-supported recommendation",
    "relatedCompetencies": [
      "DA-11",
      "DA-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-116-L01",
    "parentModuleId": "CM-116",
    "familyOrParent": "DataAnalyst / CM-116 Analyst advanced SQL and capstone",
    "learningObjective": "Use a window function for row-aware analysis",
    "relatedCompetencies": [
      "DA-13",
      "DA-14"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-116-L02",
    "parentModuleId": "CM-116",
    "familyOrParent": "DataAnalyst / CM-116 Analyst advanced SQL and capstone",
    "learningObjective": "Validate an advanced SQL finding independently",
    "relatedCompetencies": [
      "DA-13",
      "DA-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-116-L03",
    "parentModuleId": "CM-116",
    "familyOrParent": "DataAnalyst / CM-116 Analyst advanced SQL and capstone",
    "learningObjective": "Deliver a reproducible analyst capstone with a defensible KPI",
    "relatedCompetencies": [
      "DA-13",
      "DA-14"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-117-L01",
    "parentModuleId": "CM-117",
    "familyOrParent": "AppliedML / CM-117 Python numerical data",
    "learningObjective": "Load and inspect tabular data with Python",
    "relatedCompetencies": [
      "ML-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-117-L02",
    "parentModuleId": "CM-117",
    "familyOrParent": "AppliedML / CM-117 Python numerical data",
    "learningObjective": "Apply NumPy and pandas operations appropriately",
    "relatedCompetencies": [
      "ML-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-117-L03",
    "parentModuleId": "CM-117",
    "familyOrParent": "AppliedML / CM-117 Python numerical data",
    "learningObjective": "Save reproducible data-cleaning and environment steps",
    "relatedCompetencies": [
      "ML-01"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-118-L01",
    "parentModuleId": "CM-118",
    "familyOrParent": "AppliedML / CM-118 ML problem framing",
    "learningObjective": "Translate a question into features, targets and evaluation",
    "relatedCompetencies": [
      "ML-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-118-L02",
    "parentModuleId": "CM-118",
    "familyOrParent": "AppliedML / CM-118 ML problem framing",
    "learningObjective": "Explain training versus prediction",
    "relatedCompetencies": [
      "ML-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-118-L03",
    "parentModuleId": "CM-118",
    "familyOrParent": "AppliedML / CM-118 ML problem framing",
    "learningObjective": "Design a trivial baseline and its limitations",
    "relatedCompetencies": [
      "ML-02"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-119-L01",
    "parentModuleId": "CM-119",
    "familyOrParent": "AppliedML / CM-119 Dataset split and baseline",
    "learningObjective": "Create train-test splits suited to data grouping or time",
    "relatedCompetencies": [
      "ML-03",
      "ML-04"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-119-L02",
    "parentModuleId": "CM-119",
    "familyOrParent": "AppliedML / CM-119 Dataset split and baseline",
    "learningObjective": "Measure a baseline before model selection",
    "relatedCompetencies": [
      "ML-03",
      "ML-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-119-L03",
    "parentModuleId": "CM-119",
    "familyOrParent": "AppliedML / CM-119 Dataset split and baseline",
    "learningObjective": "Demonstrate why leakage changes reported performance",
    "relatedCompetencies": [
      "ML-03",
      "ML-04"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-120-L01",
    "parentModuleId": "CM-120",
    "familyOrParent": "AppliedML / CM-120 Regression",
    "learningObjective": "Train and interpret a basic regression model",
    "relatedCompetencies": [
      "ML-05"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-120-L02",
    "parentModuleId": "CM-120",
    "familyOrParent": "AppliedML / CM-120 Regression",
    "learningObjective": "Compare numerical regression metrics",
    "relatedCompetencies": [
      "ML-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-120-L03",
    "parentModuleId": "CM-120",
    "familyOrParent": "AppliedML / CM-120 Regression",
    "learningObjective": "Diagnose overfitting and generalization problems",
    "relatedCompetencies": [
      "ML-05"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-121-L01",
    "parentModuleId": "CM-121",
    "familyOrParent": "AppliedML / CM-121 Classification",
    "learningObjective": "Train a simple classification model",
    "relatedCompetencies": [
      "ML-06"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-121-L02",
    "parentModuleId": "CM-121",
    "familyOrParent": "AppliedML / CM-121 Classification",
    "learningObjective": "Interpret confusion matrices and class imbalance",
    "relatedCompetencies": [
      "ML-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-121-L03",
    "parentModuleId": "CM-121",
    "familyOrParent": "AppliedML / CM-121 Classification",
    "learningObjective": "Compare precision, recall and threshold choices",
    "relatedCompetencies": [
      "ML-06"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-122-L01",
    "parentModuleId": "CM-122",
    "familyOrParent": "AppliedML / CM-122 Validation and safe preprocessing",
    "learningObjective": "Apply cross-validation correctly",
    "relatedCompetencies": [
      "ML-07",
      "ML-08"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-122-L02",
    "parentModuleId": "CM-122",
    "familyOrParent": "AppliedML / CM-122 Validation and safe preprocessing",
    "learningObjective": "Fit transformations within training-only pipelines",
    "relatedCompetencies": [
      "ML-07",
      "ML-08"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-122-L03",
    "parentModuleId": "CM-122",
    "familyOrParent": "AppliedML / CM-122 Validation and safe preprocessing",
    "learningObjective": "Find and repair common preprocessing leakage bugs",
    "relatedCompetencies": [
      "ML-07",
      "ML-08"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-123-L01",
    "parentModuleId": "CM-123",
    "familyOrParent": "AppliedML / CM-123 Tuning and model selection",
    "learningObjective": "Separate tuning data from the final test set",
    "relatedCompetencies": [
      "ML-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-123-L02",
    "parentModuleId": "CM-123",
    "familyOrParent": "AppliedML / CM-123 Tuning and model selection",
    "learningObjective": "Compare candidate models with a justified criterion",
    "relatedCompetencies": [
      "ML-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-123-L03",
    "parentModuleId": "CM-123",
    "familyOrParent": "AppliedML / CM-123 Tuning and model selection",
    "learningObjective": "Document unsuccessful trials and model-selection uncertainty",
    "relatedCompetencies": [
      "ML-09"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-124-L01",
    "parentModuleId": "CM-124",
    "familyOrParent": "AppliedML / CM-124 Error and fairness analysis",
    "learningObjective": "Analyze model errors by subgroup",
    "relatedCompetencies": [
      "ML-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-124-L02",
    "parentModuleId": "CM-124",
    "familyOrParent": "AppliedML / CM-124 Error and fairness analysis",
    "learningObjective": "Explain dataset coverage and fairness limitations",
    "relatedCompetencies": [
      "ML-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-124-L03",
    "parentModuleId": "CM-124",
    "familyOrParent": "AppliedML / CM-124 Error and fairness analysis",
    "learningObjective": "Present uncertainty without unwarranted deployment claims",
    "relatedCompetencies": [
      "ML-10"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-125-L01",
    "parentModuleId": "CM-125",
    "familyOrParent": "AppliedML / CM-125 Reproducibility and records",
    "learningObjective": "Record data rights, versions and provenance",
    "relatedCompetencies": [
      "ML-11"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-125-L02",
    "parentModuleId": "CM-125",
    "familyOrParent": "AppliedML / CM-125 Reproducibility and records",
    "learningObjective": "Reproduce training outcomes with controlled randomness",
    "relatedCompetencies": [
      "ML-11"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-125-L03",
    "parentModuleId": "CM-125",
    "familyOrParent": "AppliedML / CM-125 Reproducibility and records",
    "learningObjective": "Create an honest concise model documentation record",
    "relatedCompetencies": [
      "ML-11"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-126-L01",
    "parentModuleId": "CM-126",
    "familyOrParent": "AppliedML / CM-126 Independent ML capstone",
    "learningObjective": "State acceptance criteria for an ML capstone",
    "relatedCompetencies": [
      "ML-12"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-126-L02",
    "parentModuleId": "CM-126",
    "familyOrParent": "AppliedML / CM-126 Independent ML capstone",
    "learningObjective": "Train and evaluate a leakage-safe baseline and final model",
    "relatedCompetencies": [
      "ML-12"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-126-L03",
    "parentModuleId": "CM-126",
    "familyOrParent": "AppliedML / CM-126 Independent ML capstone",
    "learningObjective": "Deliver reproducible artifacts and defend model limitations",
    "relatedCompetencies": [
      "ML-12"
    ],
    "proposedEvidenceMethod": "practical artifact + observed or self-reported verification separated",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-127-L01",
    "parentModuleId": "CM-127",
    "familyOrParent": "AppliedML / CM-127 Serving and monitoring extensions",
    "learningObjective": "Demonstrate a safe inference interface for known inputs",
    "relatedCompetencies": [
      "ML-13",
      "ML-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-127-L02",
    "parentModuleId": "CM-127",
    "familyOrParent": "AppliedML / CM-127 Serving and monitoring extensions",
    "learningObjective": "Detect invalid inputs and monitor simple data shift",
    "relatedCompetencies": [
      "ML-13",
      "ML-14"
    ],
    "proposedEvidenceMethod": "unfamiliar worked response + correctness and reasoning rubric",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CM-127-L03",
    "parentModuleId": "CM-127",
    "familyOrParent": "AppliedML / CM-127 Serving and monitoring extensions",
    "learningObjective": "Distinguish optional serving and drift work from first-capstone requirements",
    "relatedCompetencies": [
      "ML-13",
      "ML-14"
    ],
    "proposedEvidenceMethod": "explanation/comparison + novel scenario or counterexample",
    "materialStatus": "OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-01-S01",
    "parentModuleId": "CG-01",
    "familyOrParent": "Gap supplement / CG-01",
    "learningObjective": "Compare supported Windows/macOS/Linux setup routes",
    "relatedCompetencies": [
      "DIG-01",
      "DIG-02"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-01-S02",
    "parentModuleId": "CG-01",
    "familyOrParent": "Gap supplement / CG-01",
    "learningObjective": "Resolve blocked installs without reducing device security",
    "relatedCompetencies": [
      "DIG-02"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-02-S03",
    "parentModuleId": "CG-02",
    "familyOrParent": "Gap supplement / CG-02",
    "learningObjective": "Classify install, syntax, runtime, logic and permission errors",
    "relatedCompetencies": [
      "LOG-04",
      "PROG-PY-08"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-03-S04",
    "parentModuleId": "CG-03",
    "familyOrParent": "Gap supplement / CG-03",
    "learningObjective": "Repair signed-number and fraction misconceptions",
    "relatedCompetencies": [
      "MATH-01"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-04-S05",
    "parentModuleId": "CG-04",
    "familyOrParent": "Gap supplement / CG-04",
    "learningObjective": "Solve compound interest and successive percentage applications",
    "relatedCompetencies": [
      "APT-01"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-05-S06",
    "parentModuleId": "CG-05",
    "familyOrParent": "Gap supplement / CG-05",
    "learningObjective": "Interpret verbal analogies and sentence-order puzzles",
    "relatedCompetencies": [
      "APT-04"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-06-S07",
    "parentModuleId": "CG-06",
    "familyOrParent": "Gap supplement / CG-06",
    "learningObjective": "Practice listening and summarizing a spoken explanation",
    "relatedCompetencies": [
      "APT-06",
      "APT-08"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-06-S08",
    "parentModuleId": "CG-06",
    "familyOrParent": "Gap supplement / CG-06",
    "learningObjective": "Describe a project clearly to a nontechnical interviewer",
    "relatedCompetencies": [
      "APT-06"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-07-S09",
    "parentModuleId": "CG-07",
    "familyOrParent": "Gap supplement / CG-07",
    "learningObjective": "Use monotonic stack and interval patterns on unfamiliar problems",
    "relatedCompetencies": [
      "DSA-15"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-07-S10",
    "parentModuleId": "CG-07",
    "familyOrParent": "Gap supplement / CG-07",
    "learningObjective": "Distinguish graph shortest-path and traversal problems",
    "relatedCompetencies": [
      "DSA-10",
      "DSA-15"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-08-S11",
    "parentModuleId": "CG-08",
    "familyOrParent": "Gap supplement / CG-08",
    "learningObjective": "Explain loop invariants with a counterexample and proof sketch",
    "relatedCompetencies": [
      "MATH-03",
      "DSA-04"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-09-S12",
    "parentModuleId": "CG-09",
    "familyOrParent": "Gap supplement / CG-09",
    "learningObjective": "Diagnose an OS scheduling or deadlock scenario",
    "relatedCompetencies": [
      "CS-02",
      "CS-03"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-10-S13",
    "parentModuleId": "CG-10",
    "familyOrParent": "Gap supplement / CG-10",
    "learningObjective": "Troubleshoot a failed DNS/TLS/HTTP request safely",
    "relatedCompetencies": [
      "CS-05",
      "CS-06"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-11-S14",
    "parentModuleId": "CG-11",
    "familyOrParent": "Gap supplement / CG-11",
    "learningObjective": "Analyze a transaction isolation anomaly",
    "relatedCompetencies": [
      "CS-10"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-12-S15",
    "parentModuleId": "CG-12",
    "familyOrParent": "Gap supplement / CG-12",
    "learningObjective": "Implement a small interface contract in one supported language",
    "relatedCompetencies": [
      "CS-11"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-13-S16",
    "parentModuleId": "CG-13",
    "familyOrParent": "Gap supplement / CG-13",
    "learningObjective": "Compare current company eligibility rules to personal circumstances without predicting selection",
    "relatedCompetencies": [
      "APT-07"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-13-S17",
    "parentModuleId": "CG-13",
    "familyOrParent": "Gap supplement / CG-13",
    "learningObjective": "Identify fraudulent recruitment payments or requests",
    "relatedCompetencies": [
      "APT-08"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-14-S18",
    "parentModuleId": "CG-14",
    "familyOrParent": "Gap supplement / CG-14",
    "learningObjective": "Review a capstone against noncompensable criteria",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-15-S19",
    "parentModuleId": "CG-15",
    "familyOrParent": "Gap supplement / CG-15",
    "learningObjective": "Choose next learning steps after multiple career samplers",
    "relatedCompetencies": [
      "EXP-01",
      "EXP-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-16-S20",
    "parentModuleId": "CG-16",
    "familyOrParent": "Gap supplement / CG-16",
    "learningObjective": "Repair a keyboard-inaccessible form",
    "relatedCompetencies": [
      "FE-02"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-17-S21",
    "parentModuleId": "CG-17",
    "familyOrParent": "Gap supplement / CG-17",
    "learningObjective": "Test asynchronous UI error and cancellation cases",
    "relatedCompetencies": [
      "FE-06"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-18-S22",
    "parentModuleId": "CG-18",
    "familyOrParent": "Gap supplement / CG-18",
    "learningObjective": "Run a harmless object-level authorization negative test in an isolated API",
    "relatedCompetencies": [
      "BE-07"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-19-S23",
    "parentModuleId": "CG-19",
    "familyOrParent": "Gap supplement / CG-19",
    "learningObjective": "Trace cross-layer failure and recovery without data loss",
    "relatedCompetencies": [
      "FS-04"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-20-S24",
    "parentModuleId": "CG-20",
    "familyOrParent": "Gap supplement / CG-20",
    "learningObjective": "Compare KPI definitions using an independent data fixture",
    "relatedCompetencies": [
      "DA-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-21-S25",
    "parentModuleId": "CG-21",
    "familyOrParent": "Gap supplement / CG-21",
    "learningObjective": "Diagnose data leakage in an applied ML pipeline",
    "relatedCompetencies": [
      "ML-08"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-22-S26",
    "parentModuleId": "CG-22",
    "familyOrParent": "Gap supplement / CG-22",
    "learningObjective": "Explain when model serving and drift monitoring become necessary",
    "relatedCompetencies": [
      "ML-13"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-23-S27",
    "parentModuleId": "CG-23",
    "familyOrParent": "Gap supplement / CG-23",
    "learningObjective": "Recognize regular expressions, automata and language acceptors conceptually",
    "relatedCompetencies": [
      "CS-17"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-23-S28",
    "parentModuleId": "CG-23",
    "familyOrParent": "Gap supplement / CG-23",
    "learningObjective": "Explain compiler lexing, parsing and basic execution stages",
    "relatedCompetencies": [
      "CS-17"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-24-S29",
    "parentModuleId": "CG-24",
    "familyOrParent": "Gap supplement / CG-24",
    "learningObjective": "Compare an algorithm implementation in two chosen languages without demanding both",
    "relatedCompetencies": [
      "DSA-03"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-25-S30",
    "parentModuleId": "CG-25",
    "familyOrParent": "Gap supplement / CG-25",
    "learningObjective": "Explain the difference between untimed mastery and timed screening results",
    "relatedCompetencies": [
      "APT-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-26-S31",
    "parentModuleId": "CG-26",
    "familyOrParent": "Gap supplement / CG-26",
    "learningObjective": "Explain a nonvisual algorithm trace using accessible text",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-27-S32",
    "parentModuleId": "CG-27",
    "familyOrParent": "Gap supplement / CG-27",
    "learningObjective": "Resume a laptop coding task from mobile reading without claiming execution",
    "relatedCompetencies": [
      "DIG-02"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-28-S33",
    "parentModuleId": "CG-28",
    "familyOrParent": "Gap supplement / CG-28",
    "learningObjective": "Complete a delayed retrieval practice using an unfamiliar question",
    "relatedCompetencies": [
      "APT-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-29-S34",
    "parentModuleId": "CG-29",
    "familyOrParent": "Gap supplement / CG-29",
    "learningObjective": "Trace an old exercise attempt to its original content revision",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  },
  {
    "id": "CG-30-S35",
    "parentModuleId": "CG-30",
    "familyOrParent": "Gap supplement / CG-30",
    "learningObjective": "Measure research, drafting, test, review and rework time on a complete lesson",
    "relatedCompetencies": [
      "TOOL-05"
    ],
    "proposedEvidenceMethod": "GAP_OUTLINE_ONLY",
    "materialStatus": "GAP_OUTLINE_ONLY",
    "isPublished": false
  }
]
