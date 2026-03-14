# In-memory storage for hackathon MVP
# TODO: Replace with Supabase client for persistent storage across restarts
# from supabase import create_client
# import os
# supabase = create_client(os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_SERVICE_KEY"))

from typing import Dict, List, Any

strategies_db: Dict[str, Any] = {}
trades_db: List[Any] = []

# Mock account balance
# TODO: Replace with real exchange balance fetch (see services/liquid_service.py)
mock_balance: Dict[str, float] = {
    "BTC": 0.15,
    "ETH": 2.3,
    "SOL": 12.5,
    "USD": 5000.0,
}
