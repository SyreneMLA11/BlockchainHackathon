import { useEffect, useRef } from 'react'

interface ProgressBarProps {
  value: number      // 0-100
  color?: string
  label?: string
  score?: number
  animate?: boolean
  delay?: number     // ms delay for stagger
}

export function ProgressBar({
  value,
  color = '#00F5C4',
  label,
  score,
  animate = true,
  delay = 0,
}: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate || !barRef.current) return
    const el = barRef.current
    el.style.width = '0%'
    const timer = setTimeout(() => {
      el.style.transition = 'width 0.8s ease-out'
      el.style.width = `${Math.min(100, Math.max(0, value))}%`
    }, delay)
    return () => clearTimeout(timer)
  }, [value, animate, delay])

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex items-center justify-between text-xs text-[#94a3b8]">
          <span>{label}</span>
          {score !== undefined && (
            <span style={{ color }}>{score}/100</span>
          )}
        </div>
      )}
      <div className="h-1.5 w-full rounded-full bg-[#1e2a3b] overflow-hidden">
        <div
          ref={barRef}
          style={{
            width: animate ? '0%' : `${Math.min(100, Math.max(0, value))}%`,
            background: color,
            height: '100%',
            borderRadius: '999px',
          }}
        />
      </div>
    </div>
  )
}
