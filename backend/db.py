# In-memory storage for hackathon MVP
# TODO: Replace with Supabase client for persistent storage across restarts
# from supabase import create_client
# import os
# supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_SERVICE_KEY"))

from typing import Dict, List, Any

def _seed_strategy(id: str, name: str, asset: str, entry_type: str, entry_threshold: float,
                    timeframe: str, exit_profit: float, stop_loss: float, win_rate: float, risk: int) -> Dict[str, Any]:
    return {
        "id": id,
        "name": name,
        "asset": asset,
        "entry_type": entry_type,
        "entry_threshold": entry_threshold,
        "timeframe": timeframe,
        "exit_profit": exit_profit,
        "stop_loss": stop_loss,
        "position_size_pct": 20,
        "forked_from": None,
        "is_public": True,
        "deployed": False,
        "creator": "system",
        "created_at": "2025-01-01T00:00:00+00:00",
        "ai_risk_score": risk,
        "backtest_result": {
            "total_trades": 42,
            "win_rate": win_rate,
            "total_return_pct": round(win_rate * 0.8 - 30, 2),
            "max_drawdown_pct": round(stop_loss * 3, 2),
            "sharpe_ratio": round(win_rate / 60, 2),
        },
    }

strategies_db: Dict[str, Any] = {
    "1": _seed_strategy("1", "ETH Momentum", "ETH", "breakout", 2.0, "30m", 1.5, 1.0, 64.0, 35),
    "2": _seed_strategy("2", "BTC Dip Buy",  "BTC", "dip",      2.0, "1h",  1.2, 1.0, 58.0, 40),
    "3": _seed_strategy("3", "SOL Breakout", "SOL", "breakout", 1.5, "1h",  2.0, 1.2, 71.0, 30),
}
trades_db: List[Any] = []

# Mock account balance
# TODO: Replace with real exchange balance fetch (see services/liquid_service.py)
mock_balance: Dict[str, float] = {
    "BTC": 0.15,
    "ETH": 2.3,
    "SOL": 12.5,
    "USD": 5000.0,
}
