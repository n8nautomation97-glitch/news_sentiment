import asyncio
import json
from contextlib import asynccontextmanager
from typing import AsyncGenerator

import httpx
from fastapi import FastAPI, HTTPException, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.config import settings
from app.routes import sentiment, trending, countries

# Global httpx client
client: httpx.AsyncClient | None = None


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator:
    """Lifespan context manager for managing httpx client."""
    global client
    # Startup
    client = httpx.AsyncClient(timeout=10.0)
    yield
    # Shutdown
    await client.aclose()


app = FastAPI(
    title="News Sentiment Visualizer API",
    description="Analyze global news sentiment across countries",
    version="2.0.0",
    lifespan=lifespan,
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(sentiment.router, prefix="/api", tags=["sentiment"])
app.include_router(trending.router, prefix="/api", tags=["trending"])
app.include_router(countries.router, prefix="/api", tags=["countries"])

# WebSocket manager for broadcasting
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass


manager = ConnectionManager()


async def broadcast_sentiment_updates():
    """Background task that broadcasts sentiment updates every 5 minutes."""
    while True:
        try:
            await asyncio.sleep(300)  # 5 minutes

            # Fetch fresh sentiment data for India news
            from app.services import news_service, sentiment_service

            try:
                news_data = await news_service.get_india_news()
                if news_data and news_data.get('articles'):
                    avg_sentiment = sentiment_service.get_sentiment_service().calculate_average_sentiment(
                        news_data['articles'][:5]  # Limit to first 5 for performance
                    )
                    results = [{
                        'country': 'India',
                        'code': 'in',
                        'flag': '🇮🇳',
                        'latlng': [20.5937, 78.9629],
                        'sentiment': avg_sentiment
                    }]
                    await manager.broadcast({'type': 'sentiment_update', 'data': results})
            except Exception:
                pass
        except Exception:
            pass


@app.websocket("/ws/live")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time sentiment updates."""
    await manager.connect(websocket)
    try:
        while True:
            # Keep connection alive
            await websocket.receive_text()
    except Exception:
        pass
    finally:
        manager.disconnect(websocket)


@app.on_event("startup")
async def startup_event():
    """Start background task on app startup."""
    asyncio.create_task(broadcast_sentiment_updates())


@app.get("/")
async def root():
    """Serve index.html for SPA."""
    return FileResponse("../frontend/dist/index.html")


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
