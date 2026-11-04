import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { expect, test } from 'vitest'
import { createAppRouter } from '@/app/router'
import { AuthProvider } from '@/auth/auth-provider'

function renderAt(url: string) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [url] }))
  render(
    <AuthProvider client={null}>
      <RouterProvider router={router} />
    </AuthProvider>,
  )
  return router
}

test('root redirects to the timeline at decade level', async () => {
  const router = renderAt('/')
  expect(await screen.findByRole('heading', { name: /restoration timeline/i })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/timeline')
  expect(await screen.findByTestId('level')).toHaveTextContent('decade')
})

test('timeline view state is read from the URL', async () => {
  renderAt('/timeline?level=year&lo=1829&hi=1830')
  expect(await screen.findByTestId('level')).toHaveTextContent('year')
  expect(screen.getByTestId('window')).toHaveTextContent('1829–1830')
})

test('sidebar navigates between sections and marks the current one', async () => {
  const router = renderAt('/timeline')
  await screen.findByRole('heading', { name: /restoration timeline/i })
  await userEvent.click(screen.getByRole('link', { name: 'People' }))
  expect(await screen.findByRole('heading', { name: 'People' })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/people')
  expect(screen.getByRole('link', { name: 'People' })).toHaveAttribute('aria-current', 'page')
})
