from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from app.config import settings


class SentimentService:
    """Sentiment analysis using VADER."""

    def __init__(self):
        self.analyzer = SentimentIntensityAnalyzer()

    def analyze_text(self, text: str) -> dict:
        """Analyze sentiment of a text string."""
        if not text:
            return {'score': 0.0, 'label': 'neutral', 'positive': 0, 'negative': 0, 'neutral': 1}

        scores = self.analyzer.polarity_scores(text)
        compound = scores['compound']

        # Classify based on thresholds
        if compound >= settings.positive_threshold:
            label = 'positive'
        elif compound <= settings.negative_threshold:
            label = 'negative'
        else:
            label = 'neutral'

        return {
            'score': round(compound, 3),
            'label': label,
            'positive': round(scores['pos'], 3),
            'negative': round(scores['neg'], 3),
            'neutral': round(scores['neu'], 3),
        }

    def analyze_articles(self, articles: list[dict]) -> list[dict]:
        """Analyze sentiment for a list of articles."""
        result = []

        for article in articles:
            # Combine title and description
            text = f"{article.get('title', '')} {article.get('description', '')}".strip()
            sentiment = self.analyze_text(text)

            result.append({
                'title': article.get('title'),
                'description': article.get('description'),
                'url': article.get('link') or article.get('url'),  # NewsData.io uses 'link', NewsAPI uses 'url'
                'source': article.get('source_name') or article.get('source', {}).get('name', 'Unknown'),  # NewsData.io uses 'source_name'
                'publishedAt': article.get('pubDate') or article.get('publishedAt'),  # NewsData.io uses 'pubDate'
                'sentiment': sentiment,
            })

        return result

    def calculate_average_sentiment(self, articles: list[dict]) -> dict:
        """Calculate average sentiment across articles."""
        if not articles:
            return {'score': 0.0, 'label': 'neutral', 'article_count': 0}

        # Analyze all articles
        analyzed = self.analyze_articles(articles)

        # Calculate average compound score
        scores = [a['sentiment']['score'] for a in analyzed]
        avg_score = sum(scores) / len(scores) if scores else 0.0

        # Classify
        if avg_score >= settings.positive_threshold:
            label = 'positive'
        elif avg_score <= settings.negative_threshold:
            label = 'negative'
        else:
            label = 'neutral'

        return {
            'score': round(avg_score, 3),
            'label': label,
            'article_count': len(articles),
        }


# Singleton instance
_sentiment_service = None


def get_sentiment_service() -> SentimentService:
    """Get or create sentiment service instance."""
    global _sentiment_service
    if _sentiment_service is None:
        _sentiment_service = SentimentService()
    return _sentiment_service
