const RISK_STYLES = {
  LOW:    'bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30',
  MEDIUM: 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30',
  HIGH:   'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/30',
}

export function RiskBadge({ label }: { label: 'LOW' | 'MEDIUM' | 'HIGH' }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${RISK_STYLES[label]}`}>
      {label}
    </span>
  )
}
