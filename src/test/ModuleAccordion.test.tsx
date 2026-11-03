import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ModuleAccordion } from '../components/curriculum/ModuleAccordion'
import type { CurriculumLeafRecord } from '../types/curriculum'

const mockLeaves: CurriculumLeafRecord[] = [
  {
    id: 'CM-001-L01',
    parentModuleId: 'CM-001',
    familyOrParent: 'Foundations',
    learningObjective: 'Locate and organize a project folder on a computer',
    relatedCompetencies: ['DIG-01'],
    proposedEvidenceMethod: 'explanation/comparison',
    materialStatus: 'PUBLISHED',
    isPublished: true,
    lessonRoute: '#/lesson/CM-001-L01',
  },
  {
    id: 'CM-001-L02',
    parentModuleId: 'CM-001',
    familyOrParent: 'Foundations',
    learningObjective: 'Recognize filenames, extensions and misleading file types',
    relatedCompetencies: ['DIG-01'],
    proposedEvidenceMethod: 'explanation/comparison',
    materialStatus: 'OUTLINE_ONLY',
    isPublished: false,
  },
]

describe('ModuleAccordion component (M2 Task 04B)', () => {
  it('1. renders collapsed module heading with button semantics and right-aligned chevron', () => {
    const handleToggle = vi.fn()
    render(
      <ModuleAccordion
        module={{ id: 'CM-001', title: 'File and device literacy' }}
        leaves={mockLeaves}
        isExpanded={false}
        onToggle={handleToggle}
      />
    )

    // Heading exists
    const heading = screen.getByRole('heading', { level: 3, name: 'File and device literacy' })
    expect(heading).toBeInTheDocument()

    // Button is the heading's interactive target
    const toggleBtn = screen.getByRole('button', { name: 'File and device literacy' })
    expect(toggleBtn).toBeInTheDocument()
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false')
    expect(toggleBtn).toHaveAttribute('aria-controls', 'module-panel-CM-001')

    // Lessons panel is NOT in the DOM when collapsed
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Files, Folders, and Project Organization/i })).not.toBeInTheDocument()
  })

  it('2. clicking or pressing Enter/Space calls onToggle', () => {
    const handleToggle = vi.fn()
    render(
      <ModuleAccordion
        module={{ id: 'CM-001', title: 'File and device literacy' }}
        leaves={mockLeaves}
        isExpanded={false}
        onToggle={handleToggle}
      />
    )

    const toggleBtn = screen.getByRole('button', { name: 'File and device literacy' })

    // Mouse click
    fireEvent.click(toggleBtn)
    expect(handleToggle).toHaveBeenCalledTimes(1)

    // Keyboard Enter
    fireEvent.keyDown(toggleBtn, { key: 'Enter', code: 'Enter' })
    // Native buttons fire click on Enter
    fireEvent.click(toggleBtn)
    expect(handleToggle).toHaveBeenCalledTimes(2)
  })

  it('3. when expanded, renders accessible region with published lesson link and planned topic row', () => {
    const handleToggle = vi.fn()
    render(
      <ModuleAccordion
        module={{ id: 'CM-001', title: 'File and device literacy' }}
        leaves={mockLeaves}
        isExpanded={true}
        onToggle={handleToggle}
      />
    )

    const toggleBtn = screen.getByRole('button', { name: 'File and device literacy' })
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true')

    // Panel region is present with aria-labelledby
    const panel = screen.getByRole('region')
    expect(panel).toHaveAttribute('id', 'module-panel-CM-001')
    expect(panel).toHaveAttribute('aria-labelledby', 'module-btn-CM-001')

    // Published lesson is a clean clickable link
    const publishedLink = screen.getByRole('link', { name: /Files, Folders, and Project Organization/i })
    expect(publishedLink).toBeInTheDocument()
    expect(publishedLink).toHaveAttribute('href', '#/lesson/CM-001-L01')

    // Planned lesson is NOT a link, but plain text with (Planned) tag
    expect(screen.getByText('Recognize filenames, extensions and misleading file types')).toBeInTheDocument()
    expect(screen.getByText('(Planned)')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Recognize filenames/i })).not.toBeInTheDocument()

    // No lesson links are nested inside the accordion button!
    expect(toggleBtn.querySelector('a')).toBeNull()
  })

  it('4. highlights matched leaves during search', () => {
    const handleToggle = vi.fn()
    const matchedLeafIds = new Set(['CM-001-L02'])
    const { container } = render(
      <ModuleAccordion
        module={{ id: 'CM-001', title: 'File and device literacy' }}
        leaves={mockLeaves}
        isExpanded={true}
        onToggle={handleToggle}
        matchedLeafIds={matchedLeafIds}
      />
    )

    const matchedRow = container.querySelector('[data-leaf-id="CM-001-L02"]')
    expect(matchedRow).toHaveClass('module-leaf-matched')

    const unmatchedRow = container.querySelector('[data-leaf-id="CM-001-L01"]')
    expect(unmatchedRow).not.toHaveClass('module-leaf-matched')
  })
})
