import { Navigate } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useAuth } from './auth-provider'
import { isEditorRole } from './role'

/** Editor-only area. Signed-out users go to sign-in; signed-in readers go back to the timeline. */
export function RequireEditor({ children }: { children: ReactNode }) {
  const { loading, session, role } = useAuth()
  if (loading) return <p className="p-6 text-ink-2">Checking your session…</p>
  if (!session) return <Navigate to="/sign-in" />
  if (!isEditorRole(role)) return <Navigate to="/timeline" search={{ level: 'decade' }} />
  return <>{children}</>
}
