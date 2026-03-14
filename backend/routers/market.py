from fastapi import APIRouter, HTTPException, Query
from services import market_service, claude_service

router = APIRouter()

SUPPORTED = {"BTC", "ETH", "SOL"}


def _validate(symbol: str) -> str:
    sym = symbol.upper()
    if sym not in SUPPORTED:
        raise HTTPException(400, f"Unsupported symbol '{sym}'. Use: BTC, ETH, SOL")
    return sym


@router.get("/price/{symbol}")
async def get_price(symbol: str):
    return await market_service.get_price(_validate(symbol))


@router.get("/candles/{symbol}")
async def get_candles(
    symbol: str,
    timeframe: str = Query("1h"),
    limit: int = Query(168, ge=10, le=500),
):
    if timeframe not in ("15m", "30m", "1h", "4h"):
        raise HTTPException(400, "timeframe must be 15m, 30m, 1h, or 4h")
    sym = _validate(symbol)
    candles = await market_service.get_candles(sym, timeframe, limit)
    return {"symbol": sym, "timeframe": timeframe, "candles": candles}


@router.get("/analysis/{symbol}")
async def get_analysis(symbol: str):
    """Full AI market analysis — all signals + Claude synthesis."""
    sym = _validate(symbol)
    raw = await market_service.get_market_analysis_data(sym)
    analysis = await claude_service.synthesize_analysis(raw)
    return {
        "asset": sym,
        "timestamp": raw["price"].get("timestamp", ""),
        "price": raw["price"].get("price", 0),
        **analysis,
        "raw_signals": {
            "rsi": raw["technical"]["rsi"],
            "macd": raw["technical"]["macd"],
            "volume_ratio": raw["technical"]["volume_ratio"],
        },
    }
