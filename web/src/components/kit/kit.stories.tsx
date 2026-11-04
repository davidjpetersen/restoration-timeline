import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Eyebrow } from './eyebrow'
import { Pill } from './pill'
import { Segmented } from './segmented'

const meta = { title: 'Kit' } satisfies Meta
export default meta

export const Pills: StoryObj = {
  render: () => (
    <div className="flex flex-wrap gap-2 p-6">
      <Pill>Secondary</Pill>
      <Pill tone="primary">Primary</Pill>
      <Pill tone="people">People ✓</Pill>
      <Pill tone="dark">Dark</Pill>
    </div>
  ),
}

export const SegmentedControl: StoryObj = {
  render: () => {
    const [v, setV] = useState('timeline')
    return (
      <div className="p-6">
        <Segmented
          aria-label="View"
          value={v}
          onValueChange={setV}
          options={['timeline', 'map', 'network', 'sources'].map((x) => ({
            value: x,
            label: x[0]!.toUpperCase() + x.slice(1),
          }))}
        />
      </div>
    )
  },
}

export const EyebrowLabel: StoryObj = {
  render: () => (
    <div className="p-6">
      <Eyebrow>Eyebrow · letter-spaced caps</Eyebrow>
    </div>
  ),
}
