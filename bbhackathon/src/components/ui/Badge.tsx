interface BadgeProps {
  label: string
  color?: string
  bg?: string
}

export function Badge({ label, color, bg }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider"
      style={{ color: color ?? '#e2e8f0', background: bg ?? 'rgba(255,255,255,0.08)' }}
    >
      {label}
    </span>
  )
}
