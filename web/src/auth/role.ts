export type AppRole = 'reader' | 'editor' | 'admin'

/** Reads the `user_role` claim added by the custom access token hook. Defaults to reader. */
export function roleFromAccessToken(token: string | undefined): AppRole {
  if (!token) return 'reader'
  try {
    const payload = token.split('.')[1]
    if (!payload) return 'reader'
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    const claim = (JSON.parse(json) as { user_role?: unknown }).user_role
    return claim === 'editor' || claim === 'admin' ? claim : 'reader'
  } catch {
    return 'reader'
  }
}

export const isEditorRole = (role: AppRole) => role === 'editor' || role === 'admin'
