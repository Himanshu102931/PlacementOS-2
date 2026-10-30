import { screen } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

test('testing tools find and activate an accessible button', async () => {
  const onClick = vi.fn()
  const button = document.createElement('button')

  button.type = 'button'
  button.textContent = 'Start learning'
  button.addEventListener('click', onClick)
  document.body.appendChild(button)

  try {
    expect(
      screen.getByRole('button', { name: 'Start learning' }),
    ).toBeInTheDocument()

    const user = userEvent.setup()
    await user.click(button)

    expect(onClick).toHaveBeenCalledOnce()
  } finally {
    button.remove()
  }
})
