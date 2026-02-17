import httpx
from app.config import settings


# Create a separate client for news service if main client is not available
_news_client = None

async def get_news_client():
    """Get or create httpx client for news requests."""
    global _news_client
    if _news_client is None:
        _news_client = httpx.AsyncClient(timeout=30.0)
    return _news_client


async def get_india_news() -> dict | None:
    """Fetch India news using NewsData.io API."""
    try:
        client = await get_news_client()

        params = {
            'apikey': settings.newsdata_api_key,
            'q': 'india',
            'country': 'in',
            'language': 'en',
        }

        url = f"{settings.newsdata_base_url}/latest"
        response = await client.get(url, params=params)
        response.raise_for_status()

        data = response.json()
        if data.get('status') == 'success':
            # Return results matching our schema
            articles = data.get('results', [])
            print(f"Fetched {len(articles)} articles from NewsData.io")
            return {
                'status': 'ok',
                'articles': articles,
                'totalResults': len(articles)
            }
        else:
            error_msg = data.get('results', {}).get('message', 'Unknown error')
            print(f"NewsData.io error: {error_msg}")
            raise Exception(f"NewsData.io error: {error_msg}")

    except Exception as e:
        print(f"Error fetching India news from NewsData.io: {e}")
        raise
