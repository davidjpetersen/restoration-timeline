import { useSyncExternalStore } from 'react'

/**
 * dock: iPad landscape and desktop (>= 1024px). Sidebar is full width, detail panel docks right.
 * rail: iPad portrait (< 1024px). Sidebar collapses to an icon rail, detail panel becomes a sheet (D5).
 */
export type LayoutMode = 'dock' | 'rail'

const QUERY = '(min-width: 1024px)'

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

export function useLayoutMode(): LayoutMode {
  return useSyncExternalStore(
    subscribe,
    () => (window.matchMedia(QUERY).matches ? 'dock' : 'rail'),
    () => 'dock',
  )
}
