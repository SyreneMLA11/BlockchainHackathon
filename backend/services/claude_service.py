import os
import json
from typing import Dict, Any, Optional
from anthropic import AsyncAnthropic

# TODO: Update model ID as newer versions release
MODEL = os.getenv("CLAUDE_MODEL", "claude-sonnet-4-5-20251001")

_client: Optional[AsyncAnthropic] = None


def get_client() -> AsyncAnthropic:
    global _client
    if _client is None:
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise RuntimeError("ANTHROPIC_API_KEY is not set. Add it to backend/.env")
        _client = AsyncAnthropic(api_key=api_key)
    return _client


def _strip_markdown(text: str) -> str:
    """Strip ```json ``` fences that Claude sometimes adds."""
    text = text.strip()
    if text.startswith("```"):
        lines = text.split("\n")
        lines = [l for l in lines if not l.startswith("```")]
        text = "\n".join(lines).strip()
    return text


INTENT_PROMPT = """\
You are an intent parser for a crypto trading platform. Parse the user message and return ONLY valid JSON — no explanation, no markdown fences.

Return exactly this structure:
{
  "intent": "buy | sell | price | analysis | strategy_create | strategy_fork | deploy | leaderboard | history | unknown",
  "asset": "BTC | ETH | SOL | null",
  "amount": number_or_null,
  "strategy_params": {
    "name": "string or null",
    "entry_type": "momentum | dip_buy | breakout | rsi | custom | null",
    "entry_threshold": number_or_null,
    "timeframe": "15m | 30m | 1h | 4h | null",
    "exit_profit": number_or_null,
    "stop_loss": number_or_null
  },
  "raw_nl": "original message"
}

Rules:
- "check price BTC", "what is ETH at" → intent: "price"
- "is now a good time to buy ETH?", "should I buy X?" → intent: "analysis"
- "buy 0.1 SOL" → intent: "buy", amount: 0.1
- "sell 0.05 ETH" → intent: "sell", amount: 0.05
- "create a strategy: buy ETH when..." → intent: "strategy_create"
- "show leaderboard", "which strategy is winning" → intent: "leaderboard"
- "what happened to my trades", "history" → intent: "history"
- Unrecognized → intent: "unknown"
"""

ANALYSIS_PROMPT = """\
You are a professional crypto market analyst. Analyze the market data provided and return ONLY valid JSON — no explanation, no markdown fences.

Return exactly:
{
  "verdict": "BUY | HOLD | SELL",
  "confidence": 0-100,
  "signals": {
    "technical": {"score": 0-100, "label": "Bullish | Neutral | Bearish"},
    "financial": {"score": 0-100, "label": "Positive | Neutral | Negative"},
    "news": {"score": 0-100, "label": "Positive | Neutral | Negative"}
  },
  "summary": "2-3 sentence plain English analysis mentioning specific RSI/MACD values"
}

Weights: technicals 50%, financial 30%, news 20%.
Confidence = weighted average of signal scores.
"""

RISK_PROMPT = """\
You are a trading risk analyst. Evaluate the strategy and backtest, return ONLY valid JSON — no explanation, no fences.

Return:
{
  "risk_score": 0-100,
  "label": "LOW RISK | MEDIUM RISK | HIGH RISK",
  "reasoning": "1 sentence"
}

Thresholds: LOW = 0-30, MEDIUM = 31-60, HIGH = 61-100.
Consider: position_size_pct, stop_loss tightness, win_rate, max_drawdown, trade count.
"""

NL_STRATEGY_PROMPT = """\
Parse this trading strategy description into JSON. Return ONLY valid JSON — no fences, no explanation.

{
  "name": "descriptive name or null",
  "asset": "BTC | ETH | SOL",
  "entry_type": "momentum | dip_buy | breakout | rsi | custom",
  "entry_threshold": number,
  "timeframe": "15m | 30m | 1h | 4h",
  "exit_profit": number,
  "stop_loss": number,
  "position_size_pct": 20
}

Examples:
- "buy when RSI below 30" → entry_type:"rsi", entry_threshold:30
- "buy when it rises 3% in 30 minutes" → entry_type:"momentum", entry_threshold:3.0, timeframe:"30m"
- "buy on 5% dip" → entry_type:"dip_buy", entry_threshold:5.0
"""


async def parse_intent(message: str) -> Dict[str, Any]:
    try:
        client = get_client()
        resp = await client.messages.create(
            model=MODEL,
            max_tokens=500,
            system=INTENT_PROMPT,
            messages=[{"role": "user", "content": message}],
        )
        return json.loads(_strip_markdown(resp.content[0].text))
    except Exception:
        return _fallback_parse(message)


def _fallback_parse(message: str) -> Dict[str, Any]:
    """Keyword fallback when Claude is unavailable."""
    msg = message.lower()
    intent = "unknown"
    asset = next((s.upper() for s in ["btc", "eth", "sol"] if s in msg), None)
    amount = None

    if any(w in msg for w in ["good time", "should i", "analyze", "analysis"]):
        intent = "analysis"
    elif any(w in msg for w in ["price", "how much", "what is"]):
        intent = "price"
    elif any(w in msg for w in ["buy", "long", "purchase"]) and intent == "unknown":
        intent = "buy"
    elif any(w in msg for w in ["sell", "short"]):
        intent = "sell"
    elif any(w in msg for w in ["leaderboard", "top strategy", "winning"]):
        intent = "leaderboard"
    elif any(w in msg for w in ["history", "trades", "last trade"]):
        intent = "history"
    elif any(w in msg for w in ["create strategy", "new strategy"]):
        intent = "strategy_create"

    return {
        "intent": intent,
        "asset": asset,
        "amount": amount,
        "strategy_params": {},
        "raw_nl": message,
    }


async def synthesize_analysis(market_data: Dict[str, Any]) -> Dict[str, Any]:
    try:
        client = get_client()
        resp = await client.messages.create(
            model=MODEL,
            max_tokens=600,
            system=ANALYSIS_PROMPT,
            messages=[{"role": "user", "content": json.dumps(market_data, indent=2)}],
        )
        return json.loads(_strip_markdown(resp.content[0].text))
    except Exception:
        rsi = market_data.get("technical", {}).get("rsi", 50)
        verdict = "BUY" if rsi < 35 else "SELL" if rsi > 70 else "HOLD"
        tech_score = int(100 - rsi) if rsi > 50 else int(rsi + 50)
        confidence = int(abs(50 - rsi) * 1.5 + 45)
        return {
            "verdict": verdict,
            "confidence": min(92, max(45, confidence)),
            "signals": {
                "technical": {"score": tech_score, "label": "Neutral"},
                "financial": {"score": 60, "label": "Neutral"},
                "news": {"score": 65, "label": "Positive"},
            },
            "summary": f"RSI at {rsi} indicates {'oversold — potential bounce incoming' if rsi < 35 else 'overbought — watch for reversal' if rsi > 70 else 'neutral momentum — no strong signal'}. Monitor key support levels before entering.",
        }


async def score_strategy_risk(strategy: Dict, backtest: Dict) -> Dict[str, Any]:
    try:
        client = get_client()
        payload = {"strategy": strategy, "backtest": backtest}
        resp = await client.messages.create(
            model=MODEL,
            max_tokens=300,
            system=RISK_PROMPT,
            messages=[{"role": "user", "content": json.dumps(payload, indent=2)}],
        )
        return json.loads(_strip_markdown(resp.content[0].text))
    except Exception:
        score = min(100, int(
            strategy.get("position_size_pct", 20) * 1.2
            + (20 if strategy.get("stop_loss", 2) < 1 else 0)
            + (15 if backtest.get("win_rate", 50) < 50 else 0)
        ))
        label = "LOW RISK" if score <= 30 else "MEDIUM RISK" if score <= 60 else "HIGH RISK"
        return {"risk_score": score, "label": label, "reasoning": "Scored from position size and stop loss."}


async def generate_text_response(message: str) -> str:
    try:
        client = get_client()
        resp = await client.messages.create(
            model=MODEL,
            max_tokens=300,
            system=(
                "You are LIQUID ARENA, a concise crypto AI trading assistant. "
                "Help with: price checks ('check price ETH'), market analysis ('is now a good time to buy BTC?'), "
                "strategy creation, leaderboard, and trade execution. Keep responses under 3 sentences."
            ),
            messages=[{"role": "user", "content": message}],
        )
        return resp.content[0].text
    except Exception:
        return "Try: 'check price ETH', 'is now a good time to buy BTC?', 'show leaderboard', or 'buy 0.1 SOL'."


async def parse_strategy_from_nl(text: str) -> Dict[str, Any]:
    try:
        client = get_client()
        resp = await client.messages.create(
            model=MODEL,
            max_tokens=400,
            system=NL_STRATEGY_PROMPT,
            messages=[{"role": "user", "content": f'Strategy: "{text}"'}],
        )
        return json.loads(_strip_markdown(resp.content[0].text))
    except Exception:
        return {
            "name": None,
            "asset": "ETH",
            "entry_type": "momentum",
            "entry_threshold": 3.0,
            "timeframe": "1h",
            "exit_profit": 2.0,
            "stop_loss": 1.0,
            "position_size_pct": 20,
        }
