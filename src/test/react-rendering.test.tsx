import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

function LearningDemo() {
  const [started, setStarted] = useState(false)

  return (
    <section aria-label="Learning demo">
      <h2>Learning demo</h2>
      <p role="status">
        {started ? 'Learning started' : 'Not started'}
      </p>
      <button type="button" onClick={() => setStarted(true)}>
        Start learning
      </button>
    </section>
  )
}

test('React updates the lesson status after a click', async () => {
  const user = userEvent.setup()

  render(<LearningDemo />)

  expect(
    screen.getByRole('heading', { name: 'Learning demo' }),
  ).toBeInTheDocument()

  expect(screen.getByRole('status')).toHaveTextContent(
    'Not started',
  )

  await user.click(
    screen.getByRole('button', { name: 'Start learning' }),
  )

  expect(screen.getByRole('status')).toHaveTextContent(
    'Learning started',
  )
})
