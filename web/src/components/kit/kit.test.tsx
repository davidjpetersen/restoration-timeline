import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { Pill } from './pill'
import { Segmented } from './segmented'

function Harness() {
  const [v, setV] = useState<'timeline' | 'map'>('timeline')
  return (
    <Segmented
      aria-label="View"
      value={v}
      onValueChange={setV}
      options={[
        { value: 'timeline', label: 'Timeline' },
        { value: 'map', label: 'Map' },
      ]}
    />
  )
}

test('Segmented switches the selected option', async () => {
  render(<Harness />)
  const map = screen.getByRole('radio', { name: 'Map' })
  expect(screen.getByRole('radio', { name: 'Timeline' })).toBeChecked()
  await userEvent.click(map)
  expect(map).toBeChecked()
})

test('Pill renders its content', () => {
  render(<Pill tone="people">People</Pill>)
  expect(screen.getByText('People')).toBeInTheDocument()
})
