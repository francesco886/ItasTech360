from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    # App
    APP_NAME: str = "Claims AI Service"
    DEBUG: bool = False
    
    # Database
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@postgres:5432/insurtech_claims"
    
    # Redis
    REDIS_URL: str = "redis://redis:6379/0"
    
    # RabbitMQ
    RABBITMQ_URL: str = "amqp://guest:guest@rabbitmq:5672/"
    
    # S3/MinIO
    S3_ENDPOINT: str = "http://minio:9000"
    S3_ACCESS_KEY: str = "minioadmin"
    S3_SECRET_KEY: str = "minioadmin"
    S3_BUCKET: str = "claims-media"
    
    # AI Models
    YOLO_MODEL_PATH: str = "/app/models/yolov8n.pt"
    DAMAGE_MODEL_PATH: str = "/app/models/damage_classifier.h5"
    COST_MODEL_PATH: str = "/app/models/cost_estimator.pkl"
    
    # Thresholds
    AUTO_APPROVAL_THRESHOLD: float = 3000.0  # Euro
    HIGH_CONFIDENCE_THRESHOLD: float = 0.85
    
    # CORS
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:19006"]
    
    # JWT
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    class Config:
        env_file = ".env"

settings = Settings()
