import { AlertCircle } from 'lucide-react'

export function ErrorCard({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-[#EF4444]/30 bg-[#EF4444]/05 p-3 max-w-[380px]">
      <div className="flex items-start gap-2">
        <AlertCircle size={14} className="mt-0.5 shrink-0" style={{ color: '#EF4444' }} />
        <p className="text-xs text-[#cbd5e1] leading-relaxed">{message}</p>
      </div>
    </div>
  )
}
