from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from config import Config


class SentimentService:
    def __init__(self, method='vader'):
        """
        method: 'vader' (recommended for news/social media)
        VADER is better for social media/news short texts
        """
        self.method = method
        if method == 'vader':
            self.analyzer = SentimentIntensityAnalyzer()

    def analyze_text(self, text):
        """Analyze sentiment of a single text"""
        if not text:
            return {'score': 0, 'label': 'neutral'}

        scores = self.analyzer.polarity_scores(text)
        compound = scores['compound']

        if compound >= Config.SENTIMENT_THRESHOLDS['positive']:
            label = 'positive'
        elif compound <= Config.SENTIMENT_THRESHOLDS['negative']:
            label = 'negative'
        else:
            label = 'neutral'

        return {
            'score': compound,
            'label': label,
            'positive': scores['pos'],
            'negative': scores['neg'],
            'neutral': scores['neu']
        }

    def analyze_articles(self, articles):
        """Analyze sentiment for multiple articles"""
        results = []

        for article in articles:
            # Combine title and description for better analysis
            text = f"{article.get('title', '')} {article.get('description', '')}"
            sentiment = self.analyze_text(text)

            source = article.get('source', {})
            source_name = source.get('name') if isinstance(source, dict) else source

            results.append({
                'title': article.get('title'),
                'description': article.get('description'),
                'url': article.get('url'),
                'image': article.get('image'),
                'source': source_name,
                'publishedAt': article.get('publishedAt'),
                'sentiment': sentiment
            })

        return results

    def calculate_average_sentiment(self, articles):
        """Calculate average sentiment for a list of articles"""
        if not articles:
            return {'score': 0, 'label': 'neutral'}

        total_score = 0
        for article in articles:
            text = f"{article.get('title', '')} {article.get('description', '')}"
            sentiment = self.analyze_text(text)
            total_score += sentiment['score']

        avg_score = total_score / len(articles)

        if avg_score >= Config.SENTIMENT_THRESHOLDS['positive']:
            label = 'positive'
        elif avg_score <= Config.SENTIMENT_THRESHOLDS['negative']:
            label = 'negative'
        else:
            label = 'neutral'

        return {
            'score': avg_score,
            'label': label,
            'article_count': len(articles)
        }
