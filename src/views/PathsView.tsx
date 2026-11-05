import { useEffect, useMemo, useState } from 'react'
import '../components/paths/paths.css'
import { PathCard } from '../components/paths/PathCard'
import { PathSyllabus } from '../components/paths/PathSyllabus'
import {
  getAllResolvedLearningPaths,
  getResolvedLearningPathById,
} from '../data/curriculum/learningPaths'
import { getProgressRepository } from '../storage/progressRepository'
import type { LearnerProfile } from '../storage/types'

interface PathsViewProps {
  pathId?: string
}

export function PathsView({ pathId }: PathsViewProps) {
  const allPaths = useMemo(() => getAllResolvedLearningPaths(), [])
  const [profile, setProfile] = useState<LearnerProfile | null>(null)

  useEffect(() => {
    let isCancelled = false
    const repo = getProgressRepository()
    repo.getProfile().then((p) => {
      if (!isCancelled) {
        setProfile(p)
      }
    }).catch(() => { })

    return () => {
      isCancelled = true
    }
  }, [])

  // If a specific path was requested, attempt to resolve it
  const selectedPath = useMemo(() => {
    if (!pathId) return undefined
    return getResolvedLearningPathById(pathId)
  }, [pathId])

  // If a valid path is selected, render its centered syllabus
  if (selectedPath) {
    return <PathSyllabus path={selectedPath} />
  }

  // Otherwise, render the All Paths discovery overview
  return (
    <article className="view paths-view" aria-labelledby="all-paths-heading">
      {/* Breadcrumb Navigation */}
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Paths</span>
      </nav>

      {/* Screen Header */}
      <div className="view-header">
        <span className="view-pill">Structured Curricula</span>
        <h1 id="all-paths-heading" className="view-title">
          Explore Learning Paths
        </h1>
        <p className="view-lead">
          Structured, step-by-step pathways designed to take you from first principles to engineering competence. Choose our recommended Computer Science Foundations path to begin, or explore specialized role tracks with zero commitment.
        </p>
      </div>

      {/* Honest Boundary Notice */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Zero Lock-in &bull; Free Access</div>
        <div>
          <p className="notice-text">
            <strong>No Mandatory Diagnostic or Forced Commitment:</strong> PlacementOS never forces an upfront career choice or diagnostic test. All paths share the same underlying canonical modules, and any published lesson can be explored freely at any time. Specialized career track modules are scheduled for Milestone 5 (M5); all currently published lessons represent shared core foundations.
          </p>
        </div>
      </div>

      {/* Learning Paths Grid */}
      <section className="paths-section" aria-labelledby="available-paths-heading">
        <h2 id="available-paths-heading" className="visually-hidden">
          Available Learning Paths
        </h2>

        <div className="paths-grid">
          {allPaths.map((path) => (
            <PathCard
              key={path.id}
              path={path}
              isActivePath={profile?.selectedPathId === path.id}
            />
          ))}
        </div>
      </section>

      {/* Bottom Exploration Link */}
      <section className="catalog-bottom-cta">
        <div className="cta-content">
          <h2 className="cta-title">Prefer Unfiltered Topic Exploration?</h2>
          <p className="cta-desc">
            Examine our entire canonical curriculum index with comprehensive search, division filters, and complete module registers.
          </p>
          <div className="cta-actions">
            <a href="#/subjects" className="button button-outline">
              Browse All Topics &rarr;
            </a>
          </div>
        </div>
      </section>
    </article>
  )
}
