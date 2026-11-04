import {
  BookOpen,
  Bookmark,
  FolderClosed,
  History,
  Layers,
  ListTree,
  MapPin,
  Pencil,
  Search,
  Settings,
  UserRound,
  type LucideIcon,
} from 'lucide-react'

export type SectionKey = 'timeline' | 'people' | 'places' | 'themes' | 'sources' | 'search'

export type NavItem = { key: string; label: string; to: string; icon: LucideIcon }

/** Core sections. Each owns one accent color (design: Timeline violet, People green, Places blue). */
export const SECTIONS: (NavItem & { key: SectionKey })[] = [
  { key: 'timeline', label: 'Timeline', to: '/timeline', icon: ListTree },
  { key: 'people', label: 'People', to: '/people', icon: UserRound },
  { key: 'places', label: 'Places', to: '/places', icon: MapPin },
  { key: 'themes', label: 'Themes', to: '/themes', icon: Layers },
  { key: 'sources', label: 'Sources', to: '/sources', icon: BookOpen },
  { key: 'search', label: 'Search', to: '/search', icon: Search },
]

export const WORKSPACE: NavItem[] = [
  { key: 'saved', label: 'Saved', to: '/workspace/saved', icon: Bookmark },
  { key: 'collections', label: 'Collections', to: '/workspace/collections', icon: FolderClosed },
  { key: 'notes', label: 'Notes', to: '/workspace/notes', icon: Pencil },
  { key: 'history', label: 'History', to: '/workspace/history', icon: History },
]

export const SETTINGS: NavItem = {
  key: 'settings',
  label: 'Settings',
  to: '/settings',
  icon: Settings,
}
