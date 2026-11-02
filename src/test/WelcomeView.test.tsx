import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { WelcomeView } from '../views/WelcomeView'

describe('WelcomeView (P01 First-Visit Screen)', () => {
  it('renders the primary mission heading', () => {
    render(<WelcomeView />)
    const heading = screen.getByRole('heading', {
      name: /Master Computer Science & Prepare for Tech Placements/i,
      level: 1,
    })
    expect(heading).toBeInTheDocument()
  })

  it('renders the three primary working action pathways', () => {
    render(<WelcomeView />)

    const foundationsLink = screen.getByRole('link', { name: /Start Foundations/i })
    expect(foundationsLink).toHaveAttribute('href', '#/foundations')

    const subjectsLink = screen.getByRole('link', { name: /Browse Curriculum Catalog/i })
    expect(subjectsLink).toHaveAttribute('href', '#/subjects')

    const careersLink = screen.getByRole('link', { name: /Explore Career Paths/i })
    expect(careersLink).toHaveAttribute('href', '#/careers')
  })

  it('honestly discloses curriculum status (127 modules, 427 outcomes, outline only)', () => {
    render(<WelcomeView />)

    expect(screen.getByText(/127 modules/i)).toBeInTheDocument()
    expect(screen.getByText(/427 leaf outcomes/i)).toBeInTheDocument()
    expect(screen.getByText(/structured planning outlines/i)).toBeInTheDocument()
    expect(screen.getByText(/Milestone 2 \(Task 01\)/i)).toBeInTheDocument()
  })

  it('clearly explains the non-AI structured teaching philosophy', () => {
    render(<WelcomeView />)

    expect(
      screen.getByRole('heading', { name: /Structured Non-AI Instruction/i, level: 3 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Real Free Tools/i, level: 3 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Honest Evidence Provenance/i, level: 3 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Open & Local-First/i, level: 3 }),
    ).toBeInTheDocument()
  })
})
