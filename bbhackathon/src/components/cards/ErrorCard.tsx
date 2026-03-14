import { AlertTriangle } from 'lucide-react'

export function ErrorCard({ data }: { data: { message: string; code?: string } }) {
  return (
    <div className="rounded-xl border border-[#ef4444]/30 bg-[#ef4444]/5 p-3 mt-2 w-full max-w-xs">
      <div className="flex items-start gap-2">
        <AlertTriangle size={14} className="text-[#ef4444] mt-0.5 shrink-0" />
        <div>
          <p className="text-xs text-[#ef4444] font-medium">{data.message}</p>
          {data.code && (
            <p className="text-[10px] text-[#64748b] font-mono mt-0.5">{data.code}</p>
          )}
        </div>
      </div>
    </div>
  )
}
