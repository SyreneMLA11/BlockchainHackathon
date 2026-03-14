"""
Exchange Service — Mock Implementation

NOTE: Liquid Exchange (by Quoine) was acquired by FTX in 2022 and shut down
after FTX's collapse. The Liquid API is no longer operational.

TODO: Replace this mock with a real exchange integration. Options:
  - Binance: pip install python-binance
  - Coinbase Advanced Trade: pip install coinbase-advanced-py
  - CCXT (100+ exchanges): pip install ccxt — recommended for flexibility
      import ccxt
      exchange = ccxt.binance({'apiKey': ..., 'secret': ...})
      order = exchange.create_market_buy_order('ETH/USDT', amount)
  - Update EXCHANGE_API_KEY and EXCHANGE_SECRET in .env
"""

import uuid
from datetime import datetime, timezone
from typing import Dict, Any

from db import mock_balance, trades_db


async def get_account() -> Dict[str, Any]:
    """
    Returns mock account balance.
    TODO: Replace with real exchange account balance API call.
    """
    mock_prices = {"BTC": 85420.0, "ETH": 3218.50, "SOL": 152.30}
    total_usd = sum(
        mock_balance.get(sym, 0) * price for sym, price in mock_prices.items()
    ) + mock_balance.get("USD", 0)

    return {
        "balances": mock_balance.copy(),
        "total_usd_value": round(total_usd, 2),
        "_mock": True,  # TODO: Remove when real exchange is connected
    }


async def execute_order(symbol: str, side: str, amount: float) -> Dict[str, Any]:
    """
    Simulates trade execution with realistic fill price and slippage.
    TODO: Replace with real exchange order call (see module docstring above).
    """
    mock_prices = {"BTC": 85420.0, "ETH": 3218.50, "SOL": 152.30}
    base_price = mock_prices.get(symbol.upper(), 100.0)

    # Simulate 0.05% slippage
    fill_price = base_price * (1.0005 if side == "buy" else 0.9995)

    order_id = str(uuid.uuid4())[:8].upper()
    trade = {
        "id": str(uuid.uuid4()),
        "strategy_id": None,
        "symbol": symbol.upper(),
        "side": side,
        "amount": amount,
        "price": round(fill_price, 2),
        "status": "filled",
        "liquid_order_id": f"MOCK-{order_id}",  # TODO: rename to exchange_order_id
        "created_at": datetime.now(timezone.utc).isoformat(),
        "_mock": True,
    }

    # Update mock balances
    usd_value = amount * fill_price
    if side == "buy":
        mock_balance[symbol.upper()] = round(
            mock_balance.get(symbol.upper(), 0) + amount, 8
        )
        mock_balance["USD"] = round(max(0, mock_balance.get("USD", 0) - usd_value), 2)
    else:
        mock_balance[symbol.upper()] = round(
            max(0, mock_balance.get(symbol.upper(), 0) - amount), 8
        )
        mock_balance["USD"] = round(mock_balance.get("USD", 0) + usd_value, 2)

    trades_db.append(trade)
    return trade
