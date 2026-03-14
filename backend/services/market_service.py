import httpx
import math
import time
import random
from typing import List, Dict, Any
from datetime import datetime, timezone

COINGECKO_BASE = "https://api.coingecko.com/api/v3"

SYMBOL_TO_ID = {
    "BTC": "bitcoin",
    "ETH": "ethereum",
    "SOL": "solana",
}

# TODO: Set COINGECKO_API_KEY in .env for higher rate limits (50 calls/min free vs 500/min paid)
# headers = {"x-cg-demo-api-key": os.getenv("COINGECKO_API_KEY", "")}


async def get_price(symbol: str) -> Dict[str, Any]:
    """Fetch live price from CoinGecko free API. Falls back to mock if unavailable."""
    coin_id = SYMBOL_TO_ID.get(symbol.upper(), "")
    if not coin_id:
        return {"error": f"Unsupported symbol: {symbol}"}

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(
                f"{COINGECKO_BASE}/simple/price",
                params={
                    "ids": coin_id,
                    "vs_currencies": "usd",
                    "include_24hr_change": "true",
                    "include_24hr_vol": "true",
                    "include_market_cap": "true",
                },
            )
            resp.raise_for_status()
            data = resp.json().get(coin_id, {})
            return {
                "symbol": symbol.upper(),
                "price": data.get("usd", 0),
                "change_24h": round(data.get("usd_24h_change", 0), 2),
                "volume_24h": data.get("usd_24h_vol", 0),
                "market_cap": data.get("usd_market_cap", 0),
                "timestamp": datetime.now(timezone.utc).isoformat(),
            }
    except Exception:
        # Fallback mock prices when CoinGecko is unavailable
        # TODO: Add Redis caching to avoid hitting rate limits
        mock = {"BTC": 85420.0, "ETH": 3218.50, "SOL": 152.30}
        return {
            "symbol": symbol.upper(),
            "price": mock.get(symbol.upper(), 100.0),
            "change_24h": round(random.uniform(-3, 3), 2),
            "volume_24h": 28_000_000_000,
            "market_cap": 0,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "_mock": True,
        }


async def get_candles(symbol: str, timeframe: str = "1h", limit: int = 168) -> List[Dict]:
    """Fetch OHLCV candle data from CoinGecko. Falls back to generated mock data."""
    coin_id = SYMBOL_TO_ID.get(symbol.upper(), "")
    if not coin_id:
        return []

    tf_to_days = {"15m": 1, "30m": 2, "1h": 7, "4h": 14}
    days = tf_to_days.get(timeframe, 7)

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.get(
                f"{COINGECKO_BASE}/coins/{coin_id}/ohlc",
                params={"vs_currency": "usd", "days": days},
            )
            resp.raise_for_status()
            raw = resp.json()  # [[timestamp, open, high, low, close], ...]
            return [
                {
                    "timestamp": c[0],
                    "open": c[1],
                    "high": c[2],
                    "low": c[3],
                    "close": c[4],
                    "volume": 0,  # CoinGecko OHLC endpoint doesn't include volume
                }
                for c in raw[-limit:]
            ]
    except Exception:
        return _generate_mock_candles(symbol, limit)


def _generate_mock_candles(symbol: str, count: int) -> List[Dict]:
    """Generate realistic mock OHLCV data for backtesting fallback."""
    base_prices = {"BTC": 85000, "ETH": 3200, "SOL": 150}
    price = float(base_prices.get(symbol.upper(), 100))
    candles = []
    ts = int(time.time() * 1000) - (count * 3600 * 1000)
    for i in range(count):
        change = random.gauss(0, 0.012)
        open_p = price
        close_p = price * (1 + change)
        high_p = max(open_p, close_p) * (1 + abs(random.gauss(0, 0.004)))
        low_p = min(open_p, close_p) * (1 - abs(random.gauss(0, 0.004)))
        volume = random.uniform(400_000_000, 1_800_000_000)
        candles.append({
            "timestamp": ts + (i * 3600 * 1000),
            "open": round(open_p, 2),
            "high": round(high_p, 2),
            "low": round(low_p, 2),
            "close": round(close_p, 2),
            "volume": round(volume, 2),
        })
        price = close_p
    return candles


def compute_rsi(closes: List[float], period: int = 14) -> float:
    if len(closes) < period + 1:
        return 50.0
    deltas = [closes[i] - closes[i - 1] for i in range(1, len(closes))]
    gains = [d for d in deltas[-period:] if d > 0]
    losses = [-d for d in deltas[-period:] if d < 0]
    avg_gain = sum(gains) / period if gains else 0
    avg_loss = sum(losses) / period if losses else 0.001
    rs = avg_gain / avg_loss
    return round(100 - (100 / (1 + rs)), 1)


def compute_macd(closes: List[float]) -> Dict[str, float]:
    def ema(data: List[float], period: int) -> float:
        if not data:
            return 0.0
        k = 2 / (period + 1)
        val = data[0]
        for d in data[1:]:
            val = d * k + val * (1 - k)
        return val

    if len(closes) < 26:
        return {"macd": 0.0, "signal": 0.0, "histogram": 0.0}

    ema12 = ema(closes[-26:], 12)
    ema26 = ema(closes[-26:], 26)
    macd_line = ema12 - ema26
    macd_values = [
        ema(closes[max(0, i - 26) : i], 12) - ema(closes[max(0, i - 26) : i], 26)
        for i in range(len(closes) - 8, len(closes) + 1)
    ]
    signal_line = ema(macd_values, 9)
    return {
        "macd": round(macd_line, 2),
        "signal": round(signal_line, 2),
        "histogram": round(macd_line - signal_line, 2),
    }


def compute_bollinger(closes: List[float], period: int = 20) -> Dict[str, float]:
    if len(closes) < period:
        return {"position": 50.0, "upper": 0.0, "lower": 0.0, "middle": 0.0}
    recent = closes[-period:]
    mean = sum(recent) / period
    std = math.sqrt(sum((x - mean) ** 2 for x in recent) / period)
    upper = mean + 2 * std
    lower = mean - 2 * std
    current = closes[-1]
    position = ((current - lower) / (upper - lower) * 100) if upper != lower else 50.0
    return {
        "position": round(max(0, min(100, position)), 1),
        "upper": round(upper, 2),
        "lower": round(lower, 2),
        "middle": round(mean, 2),
    }


async def get_market_analysis_data(symbol: str) -> Dict[str, Any]:
    """Aggregate all signals for AI analysis synthesis."""
    candles = await get_candles(symbol, "1h", 168)
    price_data = await get_price(symbol)

    closes = [c["close"] for c in candles]
    volumes = [c["volume"] for c in candles]

    rsi = compute_rsi(closes)
    macd_data = compute_macd(closes)
    bb_data = compute_bollinger(closes)

    avg_volume = sum(volumes) / len(volumes) if volumes else 1
    current_volume = volumes[-1] if volumes else 0
    volume_ratio = current_volume / avg_volume if avg_volume > 0 else 1.0

    week_ago_price = closes[0] if closes else price_data.get("price", 1)
    current_price = closes[-1] if closes else price_data.get("price", 1)
    week_change = ((current_price - week_ago_price) / week_ago_price * 100) if week_ago_price > 0 else 0

    # TODO: Integrate real on-chain data (e.g. Glassnode, Nansen, Dune Analytics)
    mock_onchain = {
        "large_wallet_activity": "accumulating",
        "exchange_outflows": "elevated",
        "label": "estimated (mock data - not real)",
    }

    # TODO: Connect CRYPTOPANIC_API_KEY or NEWS_API_KEY for real sentiment
    mock_news = {
        "score": 72,
        "label": "Positive",
        "headlines": [
            f"{symbol} shows strong institutional demand as ETFs see record inflows",
            f"Analysts predict {symbol} could break resistance level this week",
            "Crypto market sentiment turns bullish amid macro stabilization",
            f"{symbol} network activity hits 30-day high",
            "Major exchange reports surge in retail trading volume",
        ],
        "_mock": True,
    }

    return {
        "symbol": symbol,
        "price": price_data,
        "technical": {
            "rsi": rsi,
            "macd": macd_data,
            "bollinger": bb_data,
            "week_change_pct": round(week_change, 2),
            "volume_ratio": round(volume_ratio, 2),
            "change_24h": price_data.get("change_24h", 0),
        },
        "financial": {
            "week_change_pct": round(week_change, 2),
            "market_cap": price_data.get("market_cap", 0),
            "funding_rate": round(0.01 * (rsi - 50) / 50, 4),
        },
        "news": mock_news,
        "onchain": mock_onchain,
    }
