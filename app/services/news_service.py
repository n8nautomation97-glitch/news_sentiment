import requests
from config import Config


class NewsService:
    def __init__(self):
        self.api_key = Config.NEWSDATA_API_KEY
        self.base_url = Config.NEWSDATA_API_URL

    def get_top_headlines(self, country='us', category=None, page_size=20):
        """Fetch latest news for a country using NewsData.io"""
        endpoint = f"{self.base_url}/latest"

        # Map country code to NewsData.io country format if needed
        country_map = {
            'us': 'US', 'gb': 'GB', 'ca': 'CA', 'au': 'AU', 'in': 'IN',
            'de': 'DE', 'fr': 'FR', 'it': 'IT', 'br': 'BR', 'mx': 'MX',
            'ar': 'AR', 'za': 'ZA', 'jp': 'JP', 'kr': 'KR', 'cn': 'CN',
            'ru': 'RU', 'ae': 'AE', 'sa': 'SA', 'eg': 'EG', 'ng': 'NG'
        }

        country_code = country_map.get(country, country.upper())

        params = {
            'apikey': self.api_key,
            'country': country_code,
            'language': 'en'
        }

        if category:
            params['category'] = category

        try:
            response = requests.get(endpoint, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()

            # Convert NewsData.io format to a format compatible with the rest of the app
            if data.get('status') == 'success' and data.get('results'):
                # Convert results to articles format
                articles = []
                for result in data.get('results', []):
                    articles.append({
                        'title': result.get('title'),
                        'description': result.get('description'),
                        'url': result.get('link'),
                        'source': {'name': result.get('source_name')},
                        'publishedAt': result.get('pubDate'),
                        'image': result.get('image_url'),
                        'country': result.get('country', [country_code])[0] if isinstance(result.get('country'), list) else country_code
                    })

                return {'status': 'ok', 'articles': articles, 'totalResults': len(articles)}
            return {'status': 'ok', 'articles': [], 'totalResults': 0}
        except requests.exceptions.RequestException as e:
            print(f"Error fetching news from NewsData.io: {e}")
            return None

    def search_news(self, query, language='en', page_size=20):
        """Search for news articles using NewsData.io"""
        endpoint = f"{self.base_url}/latest"

        params = {
            'apikey': self.api_key,
            'q': query,
            'language': language
        }

        try:
            response = requests.get(endpoint, params=params, timeout=10)
            response.raise_for_status()
            data = response.json()

            # Convert NewsData.io format to articles format
            if data.get('status') == 'success' and data.get('results'):
                articles = []
                for result in data.get('results', []):
                    articles.append({
                        'title': result.get('title'),
                        'description': result.get('description'),
                        'url': result.get('link'),
                        'source': {'name': result.get('source_name')},
                        'publishedAt': result.get('pubDate')
                    })

                return {'status': 'ok', 'articles': articles, 'totalResults': len(articles)}
            return {'status': 'ok', 'articles': [], 'totalResults': 0}
        except requests.exceptions.RequestException as e:
            print(f"Error searching news on NewsData.io: {e}")
            return None
