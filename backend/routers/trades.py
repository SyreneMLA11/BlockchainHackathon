from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

from services import liquid_service
from db import trades_db

router = APIRouter()


class OrderRequest(BaseModel):
    symbol: str
    side: str  # "buy" | "sell"
    amount: float
    strategy_id: Optional[str] = None


@router.get("/account")
async def get_account():
    """Account balances. TODO: Connect real exchange."""
    return await liquid_service.get_account()


@router.post("/order")
async def execute_order(req: OrderRequest):
    if req.side not in ("buy", "sell"):
        raise HTTPException(400, "side must be 'buy' or 'sell'")
    if req.amount <= 0:
        raise HTTPException(400, "amount must be positive")

    trade = await liquid_service.execute_order(req.symbol, req.side, req.amount)
    if req.strategy_id:
        trade["strategy_id"] = req.strategy_id
    return trade


@router.get("/history")
async def get_history():
    return list(reversed(trades_db))
