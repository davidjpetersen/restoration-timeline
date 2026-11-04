import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // Violations are enforced in CI by e2e/stories.spec.ts (axe + 44px hit-area audit).
    a11y: { test: 'todo' },
  },
}
export default preview
