import type { ChangeEvent } from 'react'
import type {
  AvailabilityFilter,
  CatalogFilterState,
  CatalogStats,
  CurriculumDivisionId,
  CurriculumDivisionMeta,
} from '../../types/curriculum'

interface CatalogSearchFilterProps {
  filterState: CatalogFilterState
  onFilterChange: (updates: Partial<CatalogFilterState>) => void
  onReset: () => void
  divisions: CurriculumDivisionMeta[]
  stats: CatalogStats
  primaryModulesCount: number
  supplementClustersCount: number
  totalMatchingModules: number
  totalMatchingLeaves: number
  isAllExpanded: boolean
  onToggleAllExpanded: () => void
}

export function CatalogSearchFilter({
  filterState,
  onFilterChange,
  onReset,
  divisions,
  stats,
  primaryModulesCount,
  supplementClustersCount,
  totalMatchingLeaves,
  isAllExpanded,
  onToggleAllExpanded,
}: CatalogSearchFilterProps) {
  const isFiltered =
    filterState.searchQuery.trim().length > 0 ||
    filterState.divisionFilter !== 'all' ||
    filterState.availabilityFilter !== 'all'

  const handleSearchInput = (e: ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ searchQuery: e.target.value })
  }

  const handleClearSearch = () => {
    onFilterChange({ searchQuery: '' })
  }

  const handleDivisionChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ divisionFilter: e.target.value as 'all' | CurriculumDivisionId })
  }

  const handleAvailabilityChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ availabilityFilter: e.target.value as AvailabilityFilter })
  }

  return (
    <section className="catalog-toolbar" aria-label="Curriculum catalog search and filters">
      <div className="search-row">
        <div className="search-input-wrapper">
          <label htmlFor="curriculum-search" className="visually-hidden">
            Search curriculum subjects, topics, or learning outcomes
          </label>
          <input
            id="curriculum-search"
            type="search"
            className="search-input"
            placeholder="Search subjects, topics, and learning outcomes (e.g. Files, SQL, Trees, Git, Python)..."
            value={filterState.searchQuery}
            onChange={handleSearchInput}
            aria-describedby="search-results-count"
          />
          {filterState.searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClearSearch}
              aria-label="Clear search text"
            >
              &times;
            </button>
          )}
        </div>

        <div className="filter-controls-group">
          {/* Division Filter */}
          <div className="filter-select-wrapper">
            <label htmlFor="division-select" className="filter-label">
              Category:
            </label>
            <select
              id="division-select"
              className="filter-select"
              value={filterState.divisionFilter}
              onChange={handleDivisionChange}
            >
              <option value="all">
                All Categories ({stats.totalPrimaryModules} modules + {stats.totalSupplementClusters} bridge groups)
              </option>
              {divisions.map(d => (
                <option key={d.id} value={d.id}>
                  {d.label} ({d.moduleCount} {d.id === 'gap-supplements' ? 'bridge groups' : 'modules'})
                </option>
              ))}
            </select>
          </div>

          {/* Availability Filter */}
          <div className="filter-select-wrapper">
            <label htmlFor="availability-select" className="filter-label">
              Availability:
            </label>
            <select
              id="availability-select"
              className="filter-select"
              value={filterState.availabilityFilter}
              onChange={handleAvailabilityChange}
            >
              <option value="all">All Lessons</option>
              <option value="published">Available Lessons Only (1 live)</option>
              <option value="partially_authored">Partially Available Modules (1 module)</option>
              <option value="planned">
                Planned Outlines ({stats.plannedModulesCount} modules + {stats.totalSupplementClusters} bridge groups)
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Toolbar Status Bar */}
      <div className="toolbar-status-bar">
        <div className="status-counts" id="search-results-count" role="status" aria-live="polite">
          <span className="results-badge">
            Showing{' '}
            {supplementClustersCount === 0 ? (
              <>
                <strong>{primaryModulesCount}</strong> modules
              </>
            ) : primaryModulesCount === 0 ? (
              <>
                <strong>{supplementClustersCount}</strong> supplemental groups
              </>
            ) : (
              <>
                <strong>{primaryModulesCount}</strong> modules + <strong>{supplementClustersCount}</strong> supplemental groups
              </>
            )}
            {' '}&bull; <strong>{totalMatchingLeaves}</strong> outcomes
          </span>
          {isFiltered && (
            <span className="active-filters-label">
              (Filtered from {stats.totalPrimaryModules} modules + {stats.totalSupplementClusters} supplemental groups &bull; {stats.totalLeaves} outcomes)
            </span>
          )}
        </div>

        <div className="toolbar-actions">
          <button
            type="button"
            className="button button-secondary button-sm"
            onClick={onToggleAllExpanded}
            aria-label={isAllExpanded ? 'Collapse all topics' : 'Expand all topics'}
          >
            {isAllExpanded ? 'Collapse All' : 'Expand All'}
          </button>

          {isFiltered && (
            <button
              type="button"
              className="button button-ghost button-sm reset-filter-btn"
              onClick={onReset}
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
