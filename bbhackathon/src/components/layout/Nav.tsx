import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/strategies', label: 'Strategies' },
  { to: '/history', label: 'History' },
]

export function Nav() {
  return (
    <nav className="flex items-center gap-1">
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded transition-colors ${
              isActive
                ? 'text-[#00F5C4] bg-[#00F5C4]/10'
                : 'text-[#94a3b8] hover:text-[#e2e8f0]'
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
