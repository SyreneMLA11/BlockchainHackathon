"""
Backtester: loops through 168 1h candles (7 days), simulates entry/exit,
returns performance metrics. All logic is pure Python — no external deps.
"""

from typing import List, Dict, Any


def run_backtest(candles: List[Dict], strategy: Dict) -> Dict[str, Any]:
    entry_type = strategy.get("entry_type", "momentum")
    threshold = float(strategy.get("entry_threshold", 3.0))
    exit_profit = float(strategy.get("exit_profit", 2.0))
    stop_loss = float(strategy.get("stop_loss", 1.0))

    if not candles or len(candles) < 20:
        return {
            "total_return_pct": 0.0,
            "win_rate": 0.0,
            "num_trades": 0,
            "max_drawdown_pct": 0.0,
            "avg_trade_duration_hrs": 0.0,
        }

    closes = [c["close"] for c in candles]
    in_trade = False
    entry_price = 0.0
    entry_idx = 0
    trades = []

    for i in range(20, len(candles) - 1):
        if not in_trade:
            if _check_entry(closes, i, entry_type, threshold):
                in_trade = True
                entry_price = candles[i + 1]["open"]
                entry_idx = i
        else:
            current_close = candles[i]["close"]
            pct = (current_close - entry_price) / entry_price * 100

            if pct >= exit_profit:
                trades.append({"pnl_pct": pct, "duration_hrs": i - entry_idx, "win": True})
                in_trade = False
            elif pct <= -stop_loss:
                trades.append({"pnl_pct": pct, "duration_hrs": i - entry_idx, "win": False})
                in_trade = False

    if not trades:
        return {
            "total_return_pct": 0.0,
            "win_rate": 0.0,
            "num_trades": 0,
            "max_drawdown_pct": 0.0,
            "avg_trade_duration_hrs": 0.0,
        }

    wins = [t for t in trades if t["win"]]
    total_return = sum(t["pnl_pct"] for t in trades)
    win_rate = len(wins) / len(trades) * 100
    avg_duration = sum(t["duration_hrs"] for t in trades) / len(trades)

    # Max drawdown
    cumulative, peak, max_dd = 0.0, 0.0, 0.0
    for t in trades:
        cumulative += t["pnl_pct"]
        peak = max(peak, cumulative)
        max_dd = max(max_dd, peak - cumulative)

    return {
        "total_return_pct": round(total_return, 2),
        "win_rate": round(win_rate, 1),
        "num_trades": len(trades),
        "max_drawdown_pct": round(max_dd, 2),
        "avg_trade_duration_hrs": round(avg_duration, 1),
    }


def _check_entry(closes: List[float], i: int, entry_type: str, threshold: float) -> bool:
    current = closes[i]

    if entry_type == "momentum":
        lookback = min(i, 4)
        prev = closes[i - lookback]
        return (current - prev) / prev * 100 >= threshold

    elif entry_type == "dip_buy":
        lookback = min(i, 24)
        recent_high = max(closes[i - lookback : i + 1])
        return (recent_high - current) / recent_high * 100 >= threshold

    elif entry_type == "rsi":
        if i < 14:
            return False
        rsi = _rsi(closes[max(0, i - 28) : i + 1])
        return rsi < threshold  # buy when RSI oversold

    elif entry_type == "breakout":
        lookback = min(i, 20)
        recent_high = max(closes[i - lookback : i])
        return (current - recent_high) / recent_high * 100 >= threshold

    else:  # custom → defaults to momentum
        lookback = min(i, 4)
        prev = closes[i - lookback]
        return (current - prev) / prev * 100 >= threshold


def _rsi(closes: List[float], period: int = 14) -> float:
    if len(closes) < period + 1:
        return 50.0
    deltas = [closes[j] - closes[j - 1] for j in range(1, len(closes))]
    gains = [d for d in deltas[-period:] if d > 0]
    losses = [-d for d in deltas[-period:] if d < 0]
    avg_gain = sum(gains) / period if gains else 0
    avg_loss = sum(losses) / period if losses else 0.001
    rs = avg_gain / avg_loss
    return round(100 - (100 / (1 + rs)), 1)
