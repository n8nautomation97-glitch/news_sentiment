from pydantic_settings import BaseSettings
from pydantic import field_validator


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # API Keys
    newsdata_api_key: str = "pub_d59e3011a9f047b6a4bf94abdbe1d14f"  # NewsData.io API key for India news

    # CORS - comma-separated in env, parsed as list
    cors_origins: list[str] | str = "http://localhost:5173,http://localhost:3000"

    # Cache
    cache_ttl: int = 300  # 5 minutes

    # Indian States and Union Territories
    supported_states: list[str] = [
        # States (28)
        'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
        'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
        'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
        'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
        'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
        # Union Territories (8)
        'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
        'Lakshadweep', 'Delhi', 'Puducherry', 'Ladakh', 'Jammu and Kashmir'
    ]

    # Sentiment thresholds
    positive_threshold: float = 0.05
    negative_threshold: float = -0.05

    # API endpoints
    newsdata_base_url: str = "https://newsdata.io/api/1"

    @field_validator('cors_origins', mode='before')
    @classmethod
    def parse_cors_origins(cls, v):
        """Parse CORS origins from comma-separated string."""
        if isinstance(v, str):
            return [origin.strip() for origin in v.split(',')]
        return v

    class Config:
        env_file = ".env"
        case_sensitive = False
        extra = "ignore"  # Ignore extra environment variables


settings = Settings()
