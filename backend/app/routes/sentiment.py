from fastapi import APIRouter, HTTPException, Query
from app.models.schemas import CountrySentiment, CountryDetail
from app.config import settings
from app.services import news_service, sentiment_service

router = APIRouter()


@router.get("/sentiment/global", response_model=list[CountrySentiment])
async def global_sentiment(states: str = Query(None)):
    """Get sentiment data for all Indian states or filtered by state names.

    Since we fetch all India news at once, this returns articles grouped by state.
    Frontend filters articles by state keywords.

    Args:
        states: Comma-separated state names (filtered on frontend, not used here)
    """
    try:
        print("Fetching India news from NewsData.io...")

        # Fetch all India news once
        news_data = await news_service.get_india_news()

        if not news_data or not news_data.get('articles'):
            raise HTTPException(status_code=503, detail="No India news available")

        # Limit to first 10 articles for performance
        articles = news_data.get('articles', [])[:10]

        # Analyze sentiment quickly - only on limited articles
        sentiment_service_instance = sentiment_service.get_sentiment_service()

        # Fast sentiment analysis - just on first 5 for speed
        if articles:
            avg_sentiment = sentiment_service_instance.calculate_average_sentiment(articles[:5])
        else:
            avg_sentiment = {'label': 'neutral', 'score': 0, 'article_count': 0}

        # Return India news as one entry
        # Frontend will handle state-based filtering
        results = [
            {
                'country': 'India',
                'code': 'in',
                'flag': '🇮🇳',  # Using emoji as flag
                'latlng': [20.5937, 78.9629],  # Center of India
                'sentiment': avg_sentiment,
                'articles': articles  # Include articles for state filtering on frontend
            }
        ]

        return results

    except Exception as e:
        import traceback
        error_msg = f"Error processing India sentiment: {e}\n{traceback.format_exc()}"
        print(error_msg)
        import sys
        sys.stderr.write(error_msg + "\n")
        sys.stderr.flush()
        raise HTTPException(status_code=500, detail=f"Error processing sentiment data: {str(e)}")


@router.get("/sentiment/state/{state_name}", response_model=CountryDetail)
async def state_sentiment(state_name: str):
    """Get detailed sentiment for a specific Indian state.

    Filters articles by state name keywords.
    """
    try:
        print(f"Fetching sentiment for state: {state_name}")

        # Fetch all India news
        news_data = await news_service.get_india_news()

        if not news_data or not news_data.get('articles'):
            raise HTTPException(status_code=404, detail="No news found")

        articles = news_data.get('articles', [])

        # Filter articles by state name (case-insensitive)
        state_lower = state_name.lower()
        filtered_articles = [
            article for article in articles
            if state_lower in article.get('title', '').lower() or
               state_lower in article.get('description', '').lower()
        ]

        if not filtered_articles:
            # Return all articles with generic sentiment if no specific state match
            print(f"No specific articles found for {state_name}, returning all India news")
            filtered_articles = articles[:20]

        # Analyze sentiment
        sentiment_service_instance = sentiment_service.get_sentiment_service()
        analyzed_articles = sentiment_service_instance.analyze_articles(filtered_articles)
        avg_sentiment = sentiment_service_instance.calculate_average_sentiment(filtered_articles)

        return {
            'country': {
                'name': state_name,
                'code': state_name.lower().replace(' ', '-'),
                'capital': '',  # Would need separate mapping
                'population': '',
                'region': 'India',
                'flag': '🇮🇳',
            },
            'sentiment': avg_sentiment,
            'articles': analyzed_articles
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"Error processing state {state_name}: {e}")
        raise HTTPException(status_code=500, detail=f"Error processing state: {str(e)}")
