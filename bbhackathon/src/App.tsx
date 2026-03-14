import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { TickerStrip } from './components/layout/TickerStrip'
import { Dashboard } from './pages/Dashboard'
import { LeaderboardPage } from './pages/LeaderboardPage'
import { StrategiesPage } from './pages/StrategiesPage'
import { HistoryPage } from './pages/HistoryPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-full bg-[#0a0a0f]">
        <Header />
        <TickerStrip />
        <main className="flex flex-1 min-h-0 overflow-hidden">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/strategies" element={<StrategiesPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
