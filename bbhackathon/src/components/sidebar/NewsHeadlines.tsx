import { Newspaper, ExternalLink } from 'lucide-react'

// TODO: Replace mock headlines with real news from CRYPTOPANIC_API_KEY or NEWS_API_KEY
const MOCK_HEADLINES = [
  { title: 'Bitcoin ETFs see record $2.4B inflows in single week', sentiment: 'positive' },
  { title: 'Ethereum Layer 2 volumes surpass mainnet for first time', sentiment: 'positive' },
  { title: 'Fed holds rates steady — crypto markets react positively', sentiment: 'positive' },
  { title: 'Solana DeFi TVL hits new all-time high at $12B', sentiment: 'positive' },
  { title: 'Crypto sentiment index moves into "Greed" territory', sentiment: 'neutral' },
]

const sentimentDot: Record<string, string> = {
  positive: '#10B981',
  negative: '#EF4444',
  neutral: '#F59E0B',
}

export function NewsHeadlines() {
  return (
    <div className="rounded-lg border border-[#1e2a3b] bg-[#111827] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Newspaper size={12} style={{ color: '#F59E0B' }} />
          <span className="text-xs font-bold uppercase tracking-widest text-[#94a3b8]">News</span>
        </div>
        <span className="text-xs text-[#64748b] border border-[#1e2a3b] rounded px-1">MOCK</span>
      </div>

      <div className="space-y-2.5">
        {MOCK_HEADLINES.map((h, i) => (
          <div key={i} className="flex items-start gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
              style={{ background: sentimentDot[h.sentiment] }}
            />
            <p className="text-xs text-[#94a3b8] leading-relaxed line-clamp-2 flex-1">
              {h.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
