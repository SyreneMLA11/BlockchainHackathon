import { PortfolioBalance } from './PortfolioBalance'
import { SentimentCard } from './SentimentCard'
import { NewsHeadlines } from './NewsHeadlines'

export function InsightsSidebar() {
  return (
    <aside className="w-72 shrink-0 flex flex-col gap-3 overflow-y-auto px-3 py-4">
      <PortfolioBalance />
      <SentimentCard />
      <NewsHeadlines />
    </aside>
  )
}
