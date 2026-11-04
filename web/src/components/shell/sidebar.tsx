import { Link } from '@tanstack/react-router'
import { LogIn, LogOut, ShieldCheck } from 'lucide-react'
import { SECTIONS, SETTINGS, WORKSPACE, type NavItem } from '@/app/sections'
import { useAuth } from '@/auth/auth-provider'
import { isEditorRole } from '@/auth/role'

function NavLink({ item }: { item: NavItem }) {
  const Icon = item.icon
  return (
    <Link
      to={item.to}
      aria-label={item.label}
      className="flex h-11 items-center justify-center gap-3.5 rounded-xl text-sm text-[#e4ddce] lg:justify-start lg:px-3.5"
      activeProps={{
        className: 'bg-white/13 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]',
        'aria-current': 'page',
      }}
    >
      <Icon className="size-5 flex-none" strokeWidth={1.7} aria-hidden="true" />
      <span className="hidden lg:inline">{item.label}</span>
    </Link>
  )
}

function AccountLinks() {
  const { session, role, signOut } = useAuth()
  const rowClass =
    'flex h-11 w-full items-center justify-center gap-3.5 rounded-xl text-sm text-[#e4ddce] lg:justify-start lg:px-3.5'
  if (!session) {
    return <NavLink item={{ key: 'sign-in', label: 'Sign in', to: '/sign-in', icon: LogIn }} />
  }
  return (
    <>
      {isEditorRole(role) ? (
        <NavLink item={{ key: 'admin', label: 'Editor', to: '/admin', icon: ShieldCheck }} />
      ) : null}
      <button
        type="button"
        aria-label="Sign out"
        className={rowClass}
        onClick={() => void signOut()}
      >
        <LogOut className="size-5 flex-none" strokeWidth={1.7} aria-hidden="true" />
        <span className="hidden lg:inline">Sign out</span>
      </button>
    </>
  )
}

/** Full sidebar at >= 1024px (dock), icon rail below (rail). Labels stay available via aria-label. */
export function Sidebar() {
  return (
    <nav
      aria-label="Primary"
      className="flex h-full w-[72px] flex-none flex-col bg-gradient-to-b from-[#23272d] to-[#14171b] px-2 pt-6 pb-5 text-[#e9e3d6] lg:w-[190px] lg:px-3.5"
    >
      <div className="relative mb-2.5 pb-4 text-center font-serif text-[#f4eee0] after:absolute after:bottom-0 after:left-1/2 after:w-8 after:-translate-x-1/2 after:border-t after:border-[#f4eee0]/45">
        <span className="hidden text-[23px] leading-[1.15] lg:block">Restoration Timeline</span>
        <span className="text-xl lg:hidden" aria-hidden="true">
          RT
        </span>
      </div>
      {SECTIONS.map((s) => (
        <NavLink key={s.key} item={s} />
      ))}
      <hr className="mx-1.5 my-3 border-t border-white/15" />
      <div className="mb-1 hidden px-3.5 font-serif text-[13px] text-[#c4bdad] italic lg:block">
        My Workspace
      </div>
      {WORKSPACE.map((w) => (
        <NavLink key={w.key} item={w} />
      ))}
      <hr className="mx-1.5 my-3 border-t border-white/15" />
      <NavLink item={SETTINGS} />
      <AccountLinks />
    </nav>
  )
}
