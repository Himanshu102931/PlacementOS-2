import { getLessonById, CANONICAL_FIRST_LESSON_ID } from '../data/lessons'
import { LessonReader } from '../components/lesson/LessonReader'

interface LessonViewProps {
  lessonId?: string
  preferredPathId?: string
}

export function LessonView({
  lessonId = CANONICAL_FIRST_LESSON_ID,
  preferredPathId,
}: LessonViewProps) {
  const lesson = getLessonById(lessonId)

  if (!lesson) {
    return (
      <article className="view lesson-view-missing">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Welcome</a>
          <span aria-hidden="true">&rsaquo;</span>
          <a href="#/foundations">Foundations</a>
          <span aria-hidden="true">&rsaquo;</span>
          <span aria-current="page">Unavailable Lesson</span>
        </nav>

        <div className="view-header">
          <span className="view-pill">Curriculum Register Status</span>
          <h1 className="view-title">Lesson Not Yet Published</h1>
          <p className="view-lead">
            The requested unit identifier (<code>{lessonId}</code>) is currently held as a curriculum outline in the register. It has not yet undergone editorial review and authoring.
          </p>
        </div>

        <div className="notice-banner" role="status">
          <div className="notice-badge" aria-hidden="true">Status: Outline Only</div>
          <div>
            <p className="notice-text">
              <strong>Honest Curriculum Scope:</strong> PlacementOS does not fabricate lesson text. You can start with our fully authored and verified first exemplar lesson below.
            </p>
          </div>
        </div>

        <div className="view-actions">
          <a href={`#/lesson/${CANONICAL_FIRST_LESSON_ID}`} className="button button-primary">
            Open Canonical First Lesson ({CANONICAL_FIRST_LESSON_ID}) &rarr;
          </a>
          <a href="#/foundations" className="button button-secondary">
            &larr; Return to Foundations
          </a>
        </div>
      </article>
    )
  }

  return (
    <div className="view lesson-view-container">
      {/* Shared Unified Lesson Reader Component */}
      <LessonReader lesson={lesson} preferredPathId={preferredPathId} />
    </div>
  )
}
