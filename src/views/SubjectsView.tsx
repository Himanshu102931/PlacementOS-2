import { useMemo, useState } from 'react'
import '../components/catalog/catalog.css'
import { CatalogSearchFilter } from '../components/catalog/CatalogSearchFilter'
import { ModuleCard } from '../components/catalog/ModuleCard'
import type { CatalogFilterState, CurriculumDivisionId } from '../types/curriculum'
import {
  filterCatalog,
  getAllModules,
  getCatalogStats,
  getCurriculumDivisions,
} from '../utils/curriculumCatalog'

export function SubjectsView() {
  const allModules = useMemo(() => getAllModules(true), [])
  const stats = useMemo(() => getCatalogStats(), [])
  const divisions = useMemo(() => getCurriculumDivisions(), [])

  // Filter state
  const [filterState, setFilterState] = useState<CatalogFilterState>({
    searchQuery: '',
    divisionFilter: 'all',
    availabilityFilter: 'all',
  })

  // Browse Topics: All top-level groups (divisions) are collapsed by default
  const [expandedDivisionIds, setExpandedDivisionIds] = useState<Set<string>>(new Set())

  // Browse Topics: All module detail panels are collapsed by default
  const [expandedModuleIds, setExpandedModuleIds] = useState<Set<string>>(new Set())

  // Filter computation
  const filterResult = useMemo(() => {
    return filterCatalog(allModules, filterState)
  }, [allModules, filterState])

  const handleFilterChange = (updates: Partial<CatalogFilterState>) => {
    setFilterState(prev => {
      const nextFilter = { ...prev, ...updates }
      if (updates.searchQuery !== undefined) {
        const query = updates.searchQuery.trim()
        if (query) {
          const result = filterCatalog(allModules, nextFilter)
          // Search auto-expands matching divisions and modules
          if (result.modules.length > 0) {
            setExpandedDivisionIds(current => {
              const next = new Set(current)
              result.modules.forEach(m => next.add(m.division))
              return next
            })
          }
          if (result.autoExpandedModuleIds.size > 0) {
            setExpandedModuleIds(current => {
              const next = new Set(current)
              result.autoExpandedModuleIds.forEach(id => next.add(id))
              return next
            })
          }
        }
      }
      return nextFilter
    })
  }

  const handleResetFilters = () => {
    setFilterState({
      searchQuery: '',
      divisionFilter: 'all',
      availabilityFilter: 'all',
    })
    setExpandedDivisionIds(new Set())
    setExpandedModuleIds(new Set())
  }

  // Toggling an individual division group
  const handleToggleDivision = (divisionId: string) => {
    setExpandedDivisionIds(prev => {
      const next = new Set(prev)
      if (next.has(divisionId)) {
        next.delete(divisionId)
      } else {
        next.add(divisionId)
      }
      return next
    })
  }

  // Toggling an individual module explicitly opens or closes only that module
  const handleToggleModule = (moduleId: string) => {
    setExpandedModuleIds(prev => {
      const next = new Set(prev)
      if (next.has(moduleId)) {
        next.delete(moduleId)
      } else {
        next.add(moduleId)
      }
      return next
    })
  }

  // Visible modules in current filtered view
  const visibleModuleIds = useMemo(
    () => filterResult.modules.map(m => m.id),
    [filterResult.modules],
  )

  const isAllExpanded =
    visibleModuleIds.length > 0 &&
    visibleModuleIds.every(id => expandedModuleIds.has(id)) &&
    divisions.every(d => expandedDivisionIds.has(d.id))

  const handleToggleAllExpanded = () => {
    if (isAllExpanded) {
      setExpandedDivisionIds(new Set())
      setExpandedModuleIds(new Set())
    } else {
      setExpandedDivisionIds(new Set(divisions.map(d => d.id)))
      setExpandedModuleIds(new Set(visibleModuleIds))
    }
  }

  const isModuleExpanded = (moduleId: string): boolean => {
    return expandedModuleIds.has(moduleId)
  }

  // Group filtered modules by division
  const modulesByDivision = useMemo(() => {
    const map = new Map<CurriculumDivisionId, typeof filterResult.modules>()
    divisions.forEach(d => {
      map.set(d.id, [])
    })

    filterResult.modules.forEach(module => {
      const list = map.get(module.division)
      if (list) {
        list.push(module)
      }
    })

    return map
  }, [divisions, filterResult])

  return (
    <article className="view subjects-view">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Home</a>
        <span aria-hidden="true">&rsaquo;</span>
        <span aria-current="page">Browse Topics</span>
      </nav>

      <div className="view-header">
        <span className="view-pill">Structured Curriculum</span>
        <h1 className="view-title">
          Curriculum Catalog &amp; Knowledge Register
        </h1>
        <p className="view-lead">
          PlacementOS 2.0 organizes computer science learning into 127 canonical modules and 427 leaf outcomes across six divisions. Any published lesson is accessible directly without locks or required accounts.
        </p>
      </div>

      {/* Overview Stat Counters: accurately distinguishing core modules from bridge groups */}
      <section className="catalog-stats-grid" aria-label="Curriculum summary statistics">
        <div className="stat-card">
          <span className="stat-number">{stats.totalPrimaryModules}</span>
          <span className="stat-label">Core Modules</span>
          <span className="stat-sublabel">Foundations through Specializations</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.totalSupplementClusters}</span>
          <span className="stat-label">Supplemental Groups</span>
          <span className="stat-sublabel">Bridge &amp; Transition Units</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.totalLeaves}</span>
          <span className="stat-label">Learning Outcomes</span>
          <span className="stat-sublabel">{stats.totalPrimaryLeaves} Core &bull; {stats.totalSupplementLeaves} Supplemental</span>
        </div>
        <div className="stat-card stat-card-active">
          <span className="stat-number">{stats.publishedLessonsCount}</span>
          <span className="stat-label">
            {stats.publishedLessonsCount === 1 ? 'Published Lesson' : 'Published Lessons'}
          </span>
          <span className="stat-sublabel">Available now across the curriculum</span>
        </div>
      </section>

      {/* Transparent Learner Policy Notice */}
      <div className="notice-banner" role="status">
        <div className="notice-badge" aria-hidden="true">Free &amp; Open Access Policy</div>
        <div>
          <p className="notice-text">
            <strong>Open Exploration:</strong> Any published lesson in PlacementOS 2.0 can be opened at any time. There are no compulsory lockouts, paid gates, or mandatory diagnostics. Registered outlines preview our sequential learning roadmap as new lessons are progressively authored.
          </p>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <CatalogSearchFilter
        filterState={filterState}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
        divisions={divisions}
        stats={stats}
        primaryModulesCount={filterResult.primaryModulesCount}
        supplementClustersCount={filterResult.supplementClustersCount}
        totalMatchingModules={filterResult.totalMatchingModules}
        totalMatchingLeaves={filterResult.totalMatchingLeaves}
        isAllExpanded={isAllExpanded}
        onToggleAllExpanded={handleToggleAllExpanded}
      />

      {/* Catalog Divisions & Modules List */}
      <div className="catalog-content-area">
        {filterResult.totalMatchingModules === 0 ? (
          <div className="catalog-empty-state" role="region" aria-label="No search results">
            <div className="empty-icon" aria-hidden="true">🔍</div>
            <h2 className="empty-title">No curriculum entries matched your criteria</h2>
            <p className="empty-desc">
              No subjects or learning outcomes matched &ldquo;{filterState.searchQuery}&rdquo; within the selected filters.
            </p>
            <button
              type="button"
              className="button button-primary empty-reset-btn"
              onClick={handleResetFilters}
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          divisions.map(division => {
            const divisionModules = modulesByDivision.get(division.id) || []
            if (divisionModules.length === 0) return null

            const divisionLeafCount = divisionModules.reduce((acc, m) => acc + m.totalLeafCount, 0)
            const isSupplement = division.id === 'gap-supplements'
            const isDivisionExpanded = expandedDivisionIds.has(division.id)
            const divisionHeadingId = `division-heading-${division.id}`
            const divisionPanelId = `division-panel-${division.id}`

            return (
              <section
                key={division.id}
                className="division-section"
                data-expanded={isDivisionExpanded}
                aria-labelledby={divisionHeadingId}
              >
                <button
                  type="button"
                  id={divisionHeadingId}
                  className="division-header-toggle"
                  aria-expanded={isDivisionExpanded}
                  aria-controls={divisionPanelId}
                  onClick={() => handleToggleDivision(division.id)}
                >
                  <div className="division-header-main">
                    <div className="division-header-top">
                      <h2 className="division-title">
                        {division.label}
                      </h2>
                      <span className="division-counts-pill">
                        {divisionModules.length} {isSupplement ? 'Bridge Groups' : 'Modules'} &bull; {divisionLeafCount} Outcomes
                      </span>
                    </div>
                    <p className="division-desc">{division.description}</p>
                  </div>
                  <span className="division-chevron" aria-hidden="true">
                    ▾
                  </span>
                </button>

                {isDivisionExpanded && (
                  <div
                    id={divisionPanelId}
                    role="region"
                    aria-labelledby={divisionHeadingId}
                    className="division-modules-list"
                  >
                    {divisionModules.map(module => (
                      <ModuleCard
                        key={module.id}
                        module={module}
                        isExpanded={isModuleExpanded(module.id)}
                        onToggle={() => handleToggleModule(module.id)}
                        matchedLeafIds={filterResult.matchedLeafIds}
                      />
                    ))}
                  </div>
                )}
              </section>
            )
          })
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="view-actions">
        <a href="#/" className="button button-secondary">
          &larr; Return to Welcome
        </a>
        <a href="#/lesson/CM-001-L01" className="button button-primary">
          Start Live Lesson: Files &amp; Folders &rarr;
        </a>
        <a href="#/careers" className="button button-secondary">
          Explore Career Paths &rarr;
        </a>
      </div>
    </article>
  )
}
