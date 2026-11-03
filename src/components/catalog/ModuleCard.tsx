import type { CurriculumModuleRecord } from '../../types/curriculum'
import { ModuleAccordion } from '../curriculum/ModuleAccordion'

interface ModuleCardProps {
  module: CurriculumModuleRecord
  isExpanded: boolean
  onToggle: () => void
  matchedLeafIds: Set<string>
}

export function ModuleCard({
  module,
  isExpanded,
  onToggle,
  matchedLeafIds,
}: ModuleCardProps) {
  return (
    <ModuleAccordion
      module={module}
      leaves={module.leaves}
      isExpanded={isExpanded}
      onToggle={onToggle}
      matchedLeafIds={matchedLeafIds}
      idPrefix="module"
    />
  )
}
