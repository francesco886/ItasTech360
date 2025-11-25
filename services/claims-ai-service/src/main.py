from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import uvicorn
from typing import Optional, List
import redis.asyncio as redis
from prometheus_client import Counter, Histogram, generate_latest
import logging

from .config import settings
from .models.database import engine, Base
from .routers import claims, analysis, damage_assessment
from .services.ai_vision import AIVisionService
from .utils.logger import setup_logger

logger = setup_logger(__name__)

# Prometheus metrics
claims_processed = Counter('claims_processed_total', 'Total claims processed')
claims_duration = Histogram('claims_processing_seconds', 'Time spent processing claims')

# Redis client
redis_client: Optional[redis.Redis] = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting Claims AI Service...")
    
    # Initialize database
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    # Initialize Redis
    global redis_client
    redis_client = redis.from_url(settings.REDIS_URL)
    
    # Initialize AI models
    app.state.ai_service = AIVisionService()
    await app.state.ai_service.load_models()
    
    logger.info("Claims AI Service started successfully")
    
    yield
    
    # Shutdown
    logger.info("Shutting down Claims AI Service...")
    if redis_client:
        await redis_client.close()
    logger.info("Claims AI Service stopped")

app = FastAPI(
    title="Claims AI Service",
    description="AI-powered vehicle damage assessment and claims processing",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "claims-ai-service",
        "version": "1.0.0"
    }

# Metrics endpoint
@app.get("/metrics")
async def metrics():
    return generate_latest()

# Include routers
app.include_router(claims.router, prefix="/api/claims", tags=["claims"])
app.include_router(analysis.router, prefix="/api/analysis", tags=["analysis"])
app.include_router(damage_assessment.router, prefix="/api/damage", tags=["damage"])

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8001,
        reload=settings.DEBUG
    )
