import { ExternalLink, Newspaper } from 'lucide-react'
import type { NewsHeadline } from '../../types'

// Mock headlines — wire to Kathy's /api/analysis response when ready
const MOCK_NEWS: NewsHeadline[] = [
  { title: 'Bitcoin ETF sees record $2.4B inflows as institutions pile in', source: 'CoinDesk', url: '#', sentiment: 'positive', published_at: new Date(Date.now() - 3600000).toISOString() },
  { title: 'Ethereum L2 TVL hits all-time high of $45B', source: 'The Block', url: '#', sentiment: 'positive', published_at: new Date(Date.now() - 7200000).toISOString() },
  { title: 'Fed signals potential rate cuts in Q2, crypto markets react', source: 'Reuters', url: '#', sentiment: 'neutral', published_at: new Date(Date.now() - 10800000).toISOString() },
  { title: 'Solana DeFi volumes surpass Ethereum for the first time', source: 'Decrypt', url: '#', sentiment: 'positive', published_at: new Date(Date.now() - 14400000).toISOString() },
  { title: 'SEC delays decision on spot Ethereum ETF options', source: 'Bloomberg', url: '#', sentiment: 'negative', published_at: new Date(Date.now() - 18000000).toISOString() },
]

const SENTIMENT_DOT: Record<string, string> = {
  positive: 'bg-[#00ff88]',
  negative: 'bg-[#ef4444]',
  neutral:  'bg-[#64748b]',
}

function timeAgo(iso: string): string {
  const diff = (Date.now() - new Date(iso).getTime()) / 3600000
  if (diff < 1) return `${Math.round(diff * 60)}m ago`
  return `${Math.round(diff)}h ago`
}

export function NewsHeadlines() {
  return (
    <div className="p-3 rounded-xl border border-[#1e1e2e] bg-[#12121a]">
      <div className="flex items-center gap-2 mb-3">
        <Newspaper size={13} className="text-[#0ea5e9]" />
        <span className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">News</span>
      </div>

      <div className="space-y-2.5">
        {MOCK_NEWS.map((item, i) => (
          <div key={i} className="flex gap-2">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${SENTIMENT_DOT[item.sentiment]}`} />
            <div className="flex-1 min-w-0">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#94a3b8] hover:text-[#e2e8f0] leading-snug line-clamp-2 transition-colors"
              >
                {item.title}
                <ExternalLink size={9} className="inline ml-1 opacity-50" />
              </a>
              <div className="text-[10px] text-[#64748b] mt-0.5">{item.source} · {timeAgo(item.published_at)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
