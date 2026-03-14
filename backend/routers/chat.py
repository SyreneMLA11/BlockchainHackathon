from fastapi import APIRouter
from pydantic import BaseModel

from services import claude_service, market_service
from db import strategies_db, trades_db

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


def _compute_score(s: dict) -> float:
    bt = s.get("backtest_result") or {}
    win = bt.get("win_rate", 0) / 100
    risk = s.get("ai_risk_score", 50) / 100
    return win * 0.5 + (1 - risk) * 0.5


@router.post("/chat")
async def chat(req: ChatRequest):
    """Main chat handler — parses intent, routes to service, returns typed response."""
    parsed = await claude_service.parse_intent(req.message)
    intent = parsed.get("intent", "unknown")
    asset = (parsed.get("asset") or "ETH").upper()
    amount = parsed.get("amount") or 0.1

    if intent == "price":
        data = await market_service.get_price(asset)
        return {"type": "price", "content": f"{asset} live price", "data": data}

    if intent == "analysis":
        raw = await market_service.get_market_analysis_data(asset)
        analysis = await claude_service.synthesize_analysis(raw)
        return {
            "type": "analysis",
            "content": f"AI analysis for {asset}",
            "data": {
                "asset": asset,
                "timestamp": raw["price"].get("timestamp", ""),
                "price": raw["price"].get("price", 0),
                **analysis,
            },
        }

    if intent in ("buy", "sell"):
        price_data = await market_service.get_price(asset)
        return {
            "type": "trade_confirm",
            "content": f"Confirm {intent} order",
            "data": {
                "asset": asset,
                "side": intent,
                "amount": amount,
                "estimated_price": price_data.get("price", 0),
                "strategy_id": None,
            },
        }

    if intent == "strategy_create":
        params = await claude_service.parse_strategy_from_nl(req.message)
        return {
            "type": "strategy",
            "content": "Strategy parsed — opening builder",
            "data": {**params, "action": "open_builder", "_from_nl": True},
        }

    if intent == "leaderboard":
        ranked = sorted(
            [s for s in strategies_db.values() if s.get("backtest_result")],
            key=_compute_score,
            reverse=True,
        )[:3]
        return {
            "type": "leaderboard_snippet",
            "content": "Top strategies on the leaderboard",
            "data": {"strategies": ranked},
        }

    if intent == "history":
        recent = list(reversed(trades_db))[:5]
        return {
            "type": "text",
            "content": f"You have {len(trades_db)} trade(s). Showing the most recent:",
            "data": {"trades": recent},
        }

    # Fallback: plain text from Claude
    text = await claude_service.generate_text_response(req.message)
    return {"type": "text", "content": text, "data": None}
