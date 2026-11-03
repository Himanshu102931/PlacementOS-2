# PlacementOS 2.0

**A research-driven learning and placement preparation platform for computer science students.**

PlacementOS 2.0 aims to help learners strengthen their computer science foundations, develop practical skills, explore career directions, and prepare for assessments and interviews.

The platform is being developed from scratch, using original structured teaching content and evidence-aware learning progress.

> **Project status:** Milestone M3 Complete (Verified 3 November 2026). Native browser IndexedDB local-first storage, Editorial Night first-visit default, Continue Learning experience on Home, authentic Progress View with evidence provenance tiers (Tiers 1–4), clean colored sidebar lesson border states (blue active, green completed), deterministic spaced revision retrieval engine (`[1, 3, 7, 14, 30]` days), honest curriculum checkpoint availability gates, and atomic JSON backup export/restore. Exactly 1 canonical lesson (`CM-001-L01`) is published in the lesson registry; all other 426 leaf outcomes represent curriculum planning outlines. This repository is private and under active development.

## Product Principles

- General CS Foundations without forcing an early career choice
- Structured, original, non-AI learner-facing teaching
- Progressive learning and practical problem-solving
- Placement preparation alongside foundational education
- Honest separation of verified, assisted, and self-reported progress
- Local-first learner data and privacy-conscious architecture
- Accessible, responsive, and original interface design

## Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, TypeScript |
| Build | Vite 8 |
| Testing | Vitest, React Testing Library |
| Code quality | ESLint |
| Version control | Git and GitHub |

Additional libraries will be selected as development requirements become concrete.

## Getting Started

Requirements: Node.js 24.x and npm.

```bash
npm ci
npm run dev
```

Open the local URL displayed by Vite.

### Development Checks

```bash
npm run test
npm run lint
npm run build
```

## Repository Structure

- `src/` - Application code and automated tests
- `public/` - Public assets and branding
- `docs/PROJECT_STATUS.md` - Current verified project status
- `docs/research-baseline/` - Preserved planning and research specifications
- `.agents/skills/` - Development-agent skills and procedures
- `AGENTS.md` - Project-wide agent instructions

## Development Roadmap

1. **M1 - Environment foundation:** Complete (30 October 2026).
2. **M2 - First learning experience:** Complete (3 November 2026). Application shell, four visual presets, All Paths discovery, centered Path Syllabus, Browse Topics catalog (127 modules / 427 leaf outcomes), TOP-inspired three-column Lesson Reader, and canonical first lesson (`CM-001-L01`).
3. **M3 - Local-first progress & persistence:** Complete (3 November 2026). Native browser IndexedDB local storage, Continue Learning dashboard, evidence provenance, clean sidebar border states, deterministic spaced revision lifecycle, assessment availability gates, and JSON backup/restore portability.
4. **Later milestones:** Curriculum expansion, capstone rubrics, career track specialization, and release gates.

Scope and acceptance criteria are governed by the development master and approved project decisions.

## Project Documentation

- [Current Project Status](docs/PROJECT_STATUS.md)
- [Development Master Plan](docs/research-baseline/01_MASTER_PLAN/PLACEMENTOS2_DEVELOPMENT_MASTER_v1.0.md)
- [Architecture Contract](docs/research-baseline/02_SPECIFICATIONS/ARCHITECTURE_AND_DATA_CONTRACT.md)
- [Curriculum Contract](docs/research-baseline/02_SPECIFICATIONS/CURRICULUM_AND_TEACHING_CONTRACT.md)
- [Agent Operating Rules](AGENTS.md)

The curriculum inventories describe planning structure, not completed or published lessons.

## Repository Policy

This is a private development repository. Changes are reviewed, tested, and committed at meaningful milestones. Secrets, private learner data, generated outputs, and unrelated project files must not be committed.
