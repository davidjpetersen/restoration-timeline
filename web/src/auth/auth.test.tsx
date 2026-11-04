import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { createAppRouter } from '@/app/router'
import { AuthProvider } from './auth-provider'
import { roleFromAccessToken } from './role'

const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')
const token = (claims: object) => `${b64({ alg: 'none' })}.${b64(claims)}.sig`

function fakeClient(
  session: Session | null,
  signInWithOtp = vi.fn().mockResolvedValue({ error: null }),
) {
  return {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session } }),
      onAuthStateChange: vi
        .fn()
        .mockReturnValue({ data: { subscription: { unsubscribe: vi.fn() } } }),
      signInWithOtp,
      signOut: vi.fn().mockResolvedValue({ error: null }),
    },
  } as unknown as SupabaseClient
}

const sessionWith = (claims: object) => ({ access_token: token(claims) }) as unknown as Session

function renderAt(url: string, client: SupabaseClient | null) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [url] }))
  render(
    <AuthProvider client={client}>
      <RouterProvider router={router} />
    </AuthProvider>,
  )
  return router
}

test('roleFromAccessToken reads the claim and never trusts garbage', () => {
  expect(roleFromAccessToken(token({ user_role: 'editor' }))).toBe('editor')
  expect(roleFromAccessToken(token({ user_role: 'admin' }))).toBe('admin')
  expect(roleFromAccessToken(token({ user_role: 'superuser' }))).toBe('reader')
  expect(roleFromAccessToken(token({}))).toBe('reader')
  expect(roleFromAccessToken('not-a-jwt')).toBe('reader')
  expect(roleFromAccessToken(undefined)).toBe('reader')
})

test('signed-out visitors are sent from /admin to sign-in', async () => {
  const router = renderAt('/admin', fakeClient(null))
  expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/sign-in')
})

test('a reader is redirected away from /admin', async () => {
  const router = renderAt('/admin', fakeClient(sessionWith({ user_role: 'reader' })))
  expect(await screen.findByRole('heading', { name: 'Restoration Timeline' })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/timeline')
})

test('an editor reaches /admin', async () => {
  const router = renderAt('/admin', fakeClient(sessionWith({ user_role: 'editor' })))
  expect(await screen.findByRole('heading', { name: 'Editor' })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/admin')
})

test('the sign-in form requests a magic link', async () => {
  const otp = vi.fn().mockResolvedValue({ error: null })
  renderAt('/sign-in', fakeClient(null, otp))
  await userEvent.type(await screen.findByLabelText('Email address'), 'me@example.test')
  await userEvent.click(screen.getByRole('button', { name: /email me a sign-in link/i }))
  expect(otp).toHaveBeenCalledWith(expect.objectContaining({ email: 'me@example.test' }))
  expect(await screen.findByRole('status')).toHaveTextContent(/check your email/i)
})

test('sign-in says so when the deployment has no backend configured', async () => {
  renderAt('/sign-in', null)
  expect(await screen.findByText(/not configured/i)).toBeInTheDocument()
})
