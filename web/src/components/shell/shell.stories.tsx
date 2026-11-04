import type { Meta, StoryObj } from '@storybook/react-vite'
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { createAppRouter } from '@/app/router'
import { AuthProvider } from '@/auth/auth-provider'

const meta = { title: 'Shell' } satisfies Meta
export default meta

function ShellAt({ url }: { url: string }) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [url] }))
  return (
    <AuthProvider client={null}>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

/** Resize the preview: >= 1024px shows the full sidebar, below it the icon rail. */
export const Timeline: StoryObj = { render: () => <ShellAt url="/timeline" /> }
export const SourcesWithTabs: StoryObj = { render: () => <ShellAt url="/sources" /> }
export const SignIn: StoryObj = { render: () => <ShellAt url="/sign-in" /> }
