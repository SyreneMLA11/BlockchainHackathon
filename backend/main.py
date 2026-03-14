import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import uvicorn

load_dotenv()

from routers import chat, market, strategies, trades
from seed_data import seed_strategies

app = FastAPI(title="LIQUID ARENA API", version="1.0.0")

frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api")
app.include_router(market.router, prefix="/api")
app.include_router(strategies.router, prefix="/api")
app.include_router(trades.router, prefix="/api")


@app.on_event("startup")
async def startup_event():
    seed_strategies()
    print("LIQUID ARENA API started. Visit http://localhost:8000/docs for API explorer.")


@app.get("/")
async def root():
    return {"status": "LIQUID ARENA API running", "version": "1.0.0", "docs": "/docs"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
