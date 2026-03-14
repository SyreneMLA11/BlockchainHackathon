import { NavLink } from 'react-router-dom'
import { Zap } from 'lucide-react'
import { cn } from '../../lib/utils'

const NAV_LINKS = [
  { to: '/', label: 'Dashboard' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/strategies', label: 'Strategies' },
  { to: '/history', label: 'History' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 h-14 border-b border-[#1e1e2e] bg-[#0a0a0f]/90 backdrop-blur-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <Zap size={20} className="text-[#00ff88]" style={{ filter: 'drop-shadow(0 0 6px #00ff88)' }} />
        <span
          className="text-base font-bold tracking-widest text-[#00ff88] uppercase"
          style={{ textShadow: '0 0 8px rgba(0,255,136,0.6)' }}
        >
          Liquid Arena
        </span>
      </div>

      {/* Nav */}
      <nav className="flex items-center gap-1">
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-[#7c3aed]/20 text-[#9d5cf5] border border-[#7c3aed]/40'
                  : 'text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#1a1a27]'
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Status indicator */}
      <div className="flex items-center gap-2 text-xs text-[#64748b]">
        <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
        <span>Live</span>
      </div>
    </header>
  )
}
