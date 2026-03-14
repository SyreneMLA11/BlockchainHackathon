import { PortfolioBalance } from './PortfolioBalance'
import { PriceTicker } from './PriceTicker'
import { SentimentCard } from './SentimentCard'
import { NewsHeadlines } from './NewsHeadlines'

export function InsightsSidebar() {
  return (
    <div className="overflow-y-auto p-4 space-y-3">
      <PortfolioBalance />
      <PriceTicker />
      <SentimentCard />
      <NewsHeadlines />
    </div>
  )
}
