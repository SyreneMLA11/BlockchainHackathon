import uuid
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from db import strategies_db
from services import backtester, market_service, claude_service

router = APIRouter()


def compute_score(s: dict) -> float:
    """Leaderboard composite: (win_rate * 0.5) + ((100 - risk) / 100 * 0.5)"""
    bt = s.get("backtest_result") or {}
    win = bt.get("win_rate", 0) / 100
    risk = s.get("ai_risk_score", 50) / 100
    return round(win * 0.5 + (1 - risk) * 0.5, 4)


class StrategyCreate(BaseModel):
    name: str
    asset: str
    entry_type: str
    entry_threshold: float
    timeframe: str
    exit_profit: float
    stop_loss: float
    position_size_pct: int = 20
    is_public: bool = True
    forked_from: Optional[str] = None


@router.get("/strategies")
async def list_strategies():
    return list(strategies_db.values())


@router.post("/strategies")
async def create_strategy(payload: StrategyCreate):
    """Create → backtest → AI risk score → save → return."""
    candles = await market_service.get_candles(payload.asset.upper(), payload.timeframe, 168)
    bt_result = backtester.run_backtest(candles, payload.model_dump())
    risk_data = await claude_service.score_strategy_risk(payload.model_dump(), bt_result)

    strategy = {
        "id": str(uuid.uuid4()),
        "name": payload.name,
        "asset": payload.asset.upper(),
        "entry_type": payload.entry_type,
        "entry_threshold": payload.entry_threshold,
        "timeframe": payload.timeframe,
        "exit_profit": payload.exit_profit,
        "stop_loss": payload.stop_loss,
        "position_size_pct": payload.position_size_pct,
        "forked_from": payload.forked_from,
        "backtest_result": bt_result,
        "ai_risk_score": risk_data.get("risk_score", 50),
        "is_public": payload.is_public,
        "deployed": False,
        "creator": "user",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    strategies_db[strategy["id"]] = strategy
    return strategy


@router.post("/strategies/{strategy_id}/fork")
async def fork_strategy(strategy_id: str):
    original = strategies_db.get(strategy_id)
    if not original:
        raise HTTPException(404, "Strategy not found")

    forked = {
        **original,
        "id": str(uuid.uuid4()),
        "name": f"{original['name']} (Fork)",
        "forked_from": strategy_id,
        "deployed": False,
        "creator": "user",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    strategies_db[forked["id"]] = forked
    return forked


@router.post("/strategies/{strategy_id}/backtest")
async def backtest_strategy(strategy_id: str):
    s = strategies_db.get(strategy_id)
    if not s:
        raise HTTPException(404, "Strategy not found")

    candles = await market_service.get_candles(s["asset"], s.get("timeframe", "1h"), 168)
    bt_result = backtester.run_backtest(candles, s)
    risk_data = await claude_service.score_strategy_risk(s, bt_result)

    s["backtest_result"] = bt_result
    s["ai_risk_score"] = risk_data.get("risk_score", 50)
    strategies_db[strategy_id] = s

    return {"backtest_result": bt_result, "ai_risk_score": s["ai_risk_score"]}


@router.post("/strategies/{strategy_id}/deploy")
async def deploy_strategy(strategy_id: str):
    s = strategies_db.get(strategy_id)
    if not s:
        raise HTTPException(404, "Strategy not found")
    s["deployed"] = True
    strategies_db[strategy_id] = s
    return {"deployed": True, "strategy_id": strategy_id}


@router.get("/leaderboard")
async def get_leaderboard():
    public = [s for s in strategies_db.values() if s.get("is_public") and s.get("backtest_result")]
    ranked = sorted(public, key=compute_score, reverse=True)
    return [{"composite_score": compute_score(s), **s} for s in ranked]
