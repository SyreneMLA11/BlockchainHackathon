import { Zap } from 'lucide-react'
import { Nav } from './Nav'

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-[#1e2a3b] bg-[#111827] px-6 py-3 shrink-0">
      <div className="flex items-center gap-2">
        <Zap size={20} style={{ color: '#00F5C4' }} fill="#00F5C4" />
        <span className="text-sm font-bold tracking-widest uppercase text-glow-teal" style={{ color: '#00F5C4' }}>
          LIQUID ARENA
        </span>
      </div>
      <Nav />
    </header>
  )
}
