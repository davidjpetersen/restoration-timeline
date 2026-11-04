import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
  type RouterHistory,
} from '@tanstack/react-router'
import { Sidebar } from '@/components/shell/sidebar'
import { PageFrame, PlaceholderCard, type HeroVariant } from '@/components/shell/page-frame'
import { RequireEditor } from '@/auth/require-editor'
import { SignInPage } from '@/auth/sign-in-page'
import { timelineSearchSchema } from '@/lib/timeline-search'

function AppShell() {
  return (
    <div className="flex h-full bg-ivory">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}

const rootRoute = createRootRoute({ component: AppShell })

type PlaceholderSpec = {
  path: string
  title: string
  subtitle: string
  milestone: string
  note: string
  heroVariant?: HeroVariant
  tabs?: string[]
}

const placeholders: PlaceholderSpec[] = [
  {
    path: '/people',
    title: 'People',
    subtitle: 'Who shaped the Restoration',
    milestone: 'M1',
    note: 'People index and person pages ship in milestone M1.',
    heroVariant: 'people',
  },
  {
    path: '/places',
    title: 'Places & Maps',
    subtitle: 'The geography of the Restoration',
    milestone: 'M1 / M2',
    note: 'Places list in M1; map and journeys in M2.',
  },
  {
    path: '/themes',
    title: 'Themes',
    subtitle: 'Threads that run through the story',
    milestone: 'M2',
    note: 'Themes index and filtered timeline pages ship in M2.',
  },
  {
    path: '/sources',
    title: 'Sources',
    subtitle: 'Documents, books and evidence',
    milestone: 'M3',
    note: 'Source library, claims and the stance matrix ship in M3.',
    heroVariant: 'sources',
    tabs: ['Library', 'Documents', 'Books', 'Articles', 'Evidence', 'Claims'],
  },
  {
    path: '/search',
    title: 'Search',
    subtitle: 'Find events, people, places and sources',
    milestone: 'M1',
    note: 'Keyword search and the command palette ship in M1.',
  },
  {
    path: '/workspace/saved',
    title: 'Saved',
    subtitle: 'My Workspace',
    milestone: 'M5',
    note: 'Saved items ship in M5.',
  },
  {
    path: '/workspace/collections',
    title: 'Collections',
    subtitle: 'My Workspace',
    milestone: 'M5',
    note: 'Collections ship in M5.',
  },
  {
    path: '/workspace/notes',
    title: 'Notes',
    subtitle: 'My Workspace',
    milestone: 'M5',
    note: 'Notes ship in M5.',
  },
  {
    path: '/workspace/history',
    title: 'History',
    subtitle: 'My Workspace',
    milestone: 'M5',
    note: 'History ships in M5.',
  },
  {
    path: '/settings',
    title: 'Settings',
    subtitle: 'Preferences',
    milestone: 'M5',
    note: 'Settings ship in M5.',
  },
]

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/timeline', search: { level: 'decade' } })
  },
})

const timelineRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/timeline',
  validateSearch: timelineSearchSchema,
  component: function TimelinePage() {
    const search = timelineRoute.useSearch()
    return (
      <PageFrame title="Restoration Timeline" subtitle="Explore the history of the Restoration">
        <PlaceholderCard milestone="M1">
          The timeline canvas ships in M1. View state lives in the URL: level{' '}
          <code data-testid="level">{search.level}</code>
          {search.lo !== undefined ? (
            <>
              , window <code data-testid="window">{`${search.lo}–${search.hi ?? '…'}`}</code>
            </>
          ) : null}
          .
        </PlaceholderCard>
      </PageFrame>
    )
  },
})

const placeholderRoutes = placeholders.map((p) =>
  createRoute({
    getParentRoute: () => rootRoute,
    path: p.path,
    component: () => (
      <PageFrame
        title={p.title}
        subtitle={p.subtitle}
        {...(p.heroVariant ? { heroVariant: p.heroVariant } : {})}
        {...(p.tabs ? { tabs: p.tabs } : {})}
      >
        <PlaceholderCard milestone={p.milestone}>{p.note}</PlaceholderCard>
      </PageFrame>
    ),
  }),
)

const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sign-in',
  component: SignInPage,
})

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <RequireEditor>
      <PageFrame title="Editor" subtitle="Draft and publish content">
        <PlaceholderCard milestone="M1">
          The editor area (entity CRUD, publish workflow) ships in M1.
        </PlaceholderCard>
      </PageFrame>
    </RequireEditor>
  ),
})

const routeTree = rootRoute.addChildren([
  indexRoute,
  timelineRoute,
  signInRoute,
  adminRoute,
  ...placeholderRoutes,
])

export function createAppRouter(history?: RouterHistory) {
  return createRouter({ routeTree, ...(history ? { history } : {}) })
}

export const router = createAppRouter()

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
