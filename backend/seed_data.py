from datetime import datetime, timezone
from db import strategies_db

SEED_STRATEGIES = [
    {
        "id": "seed-0001-0000-0000-000000000001",
        "name": "BTC Dip Hunter",
        "asset": "BTC",
        "entry_type": "dip_buy",
        "entry_threshold": 4.0,
        "timeframe": "1h",
        "exit_profit": 3.0,
        "stop_loss": 1.5,
        "position_size_pct": 20,
        "forked_from": None,
        "backtest_result": {
            "total_return_pct": 18.4,
            "win_rate": 67.0,
            "num_trades": 12,
            "max_drawdown_pct": 4.2,
            "avg_trade_duration_hrs": 6.5,
        },
        "ai_risk_score": 35,
        "is_public": True,
        "deployed": False,
        "creator": "system",
        "created_at": datetime.now(timezone.utc).isoformat(),
    },
    {
        "id": "seed-0002-0000-0000-000000000002",
        "name": "ETH RSI Swing",
        "asset": "ETH",
        "entry_type": "rsi",
        "entry_threshold": 30.0,
        "timeframe": "4h",
        "exit_profit": 5.0,
        "stop_loss": 2.0,
        "position_size_pct": 15,
        "forked_from": None,
        "backtest_result": {
            "total_return_pct": 24.1,
            "win_rate": 72.0,
            "num_trades": 8,
            "max_drawdown_pct": 6.1,
            "avg_trade_duration_hrs": 18.2,
        },
        "ai_risk_score": 42,
        "is_public": True,
        "deployed": False,
        "creator": "system",
        "created_at": datetime.now(timezone.utc).isoformat(),
    },
    {
        "id": "seed-0003-0000-0000-000000000003",
        "name": "SOL Momentum Rider",
        "asset": "SOL",
        "entry_type": "momentum",
        "entry_threshold": 3.5,
        "timeframe": "30m",
        "exit_profit": 2.5,
        "stop_loss": 1.2,
        "position_size_pct": 25,
        "forked_from": None,
        "backtest_result": {
            "total_return_pct": 31.7,
            "win_rate": 58.0,
            "num_trades": 24,
            "max_drawdown_pct": 9.3,
            "avg_trade_duration_hrs": 3.1,
        },
        "ai_risk_score": 68,
        "is_public": True,
        "deployed": False,
        "creator": "system",
        "created_at": datetime.now(timezone.utc).isoformat(),
    },
]


def seed_strategies():
    for s in SEED_STRATEGIES:
        strategies_db[s["id"]] = s
    print(f"[Seed] Loaded {len(SEED_STRATEGIES)} strategies into memory")
