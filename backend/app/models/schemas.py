from typing import Literal
from pydantic import BaseModel, Field


class SentimentScore(BaseModel):
    """Sentiment analysis score for an article or aggregate."""
    score: float = Field(..., ge=-1.0, le=1.0, description="Compound sentiment score from -1 (negative) to 1 (positive)")
    label: Literal["positive", "neutral", "negative"] = Field(..., description="Sentiment classification")
    article_count: int = Field(default=1, description="Number of articles analyzed for this score")


class CountrySentiment(BaseModel):
    """Sentiment data for a single country."""
    country: str = Field(..., description="Country name")
    code: str = Field(..., description="ISO 3166-1 alpha-2 country code")
    flag: str = Field(..., description="URL to country flag emoji or image")
    latlng: list[float] = Field(..., min_items=2, max_items=2, description="[latitude, longitude]")
    sentiment: SentimentScore = Field(..., description="Overall sentiment score")


class ArticleWithSentiment(BaseModel):
    """News article with its sentiment analysis."""
    title: str = Field(..., description="Article headline")
    description: str | None = Field(None, description="Article summary or excerpt")
    url: str = Field(..., description="Link to full article")
    source: str = Field(..., description="News source name")
    publishedAt: str = Field(..., description="Publication timestamp (ISO 8601)")
    sentiment: SentimentScore = Field(..., description="Article sentiment analysis")


class CountryDetail(BaseModel):
    """Detailed sentiment data for a single country."""
    country: dict = Field(..., description="Country metadata (name, capital, population, region, etc.)")
    sentiment: SentimentScore = Field(..., description="Overall country sentiment score")
    articles: list[ArticleWithSentiment] = Field(default_factory=list, description="Recent articles analyzed")


class CountryInfo(BaseModel):
    """Basic country information."""
    name: str
    code: str
    flag: str
    capital: str | None = None
    population: int | None = None
    region: str | None = None
    latlng: list[float]
