import { TransactionHistory } from '../components/history/TransactionHistory'

export function History() {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mb-6">
        <h1 className="text-sm font-bold uppercase tracking-widest text-[#00F5C4]">Trade History</h1>
        <p className="text-xs text-[#94a3b8] mt-1">All executed orders this session</p>
      </div>
      <TransactionHistory />
    </div>
  )
}
