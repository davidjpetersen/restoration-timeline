import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { supabase as defaultClient } from '@/lib/supabase'
import { roleFromAccessToken, type AppRole } from './role'

type AuthState = {
  /** false when no Supabase env is configured. */
  configured: boolean
  loading: boolean
  session: Session | null
  role: AppRole
  signInWithEmail: (email: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({
  client = defaultClient,
  children,
}: {
  client?: SupabaseClient | null
  children: ReactNode
}) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(client !== null)

  useEffect(() => {
    if (!client) return
    let active = true
    void client.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setLoading(false)
    })
    const { data } = client.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [client])

  const value = useMemo<AuthState>(
    () => ({
      configured: client !== null,
      loading,
      session,
      role: roleFromAccessToken(session?.access_token),
      signInWithEmail: async (email) => {
        if (!client) return { error: 'Sign-in is not configured for this deployment.' }
        const { error } = await client.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin },
        })
        return { error: error ? error.message : null }
      },
      signOut: async () => {
        await client?.auth.signOut()
      },
    }),
    [client, loading, session],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
