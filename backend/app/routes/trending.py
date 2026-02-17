from fastapi import APIRouter, HTTPException
from app.models.schemas import ArticleWithSentiment
from app.services import news_service, sentiment_service

router = APIRouter()


@router.get("/trending", response_model=list[ArticleWithSentiment])
async def trending_topics():
    """Get trending topics from India news."""
    try:
        # Use India news for trending topics
        news_data = await news_service.get_india_news()

        if not news_data or not news_data.get('articles'):
            return []

        # Get first 10 articles as trending
        articles = news_data.get('articles', [])[:10]

        sentiment_service_instance = sentiment_service.get_sentiment_service()
        analyzed = sentiment_service_instance.analyze_articles(articles)

        return analyzed
    except Exception as e:
        print(f"Error fetching trending topics: {e}")
        raise HTTPException(status_code=500, detail=f"Error fetching trending topics: {str(e)}")
