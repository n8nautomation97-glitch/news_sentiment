from flask import Blueprint, render_template, jsonify, request
from app.services.news_service import NewsService
from app.services.sentiment_service import SentimentService
from app import cache
from config import Config

main_bp = Blueprint('main', __name__)
api_bp = Blueprint('api', __name__)

news_service = NewsService()
sentiment_service = SentimentService(method='vader')


@main_bp.route('/')
def index():
    """Main dashboard for Indian news sentiment"""
    return render_template('index.html')


@main_bp.route('/state/<state_code>')
def state_detail(state_code):
    """State-specific news page"""
    return render_template('state.html', state_code=state_code)


@api_bp.route('/sentiment/india')
@cache.cached(timeout=300)  # Cache for 5 minutes
def india_sentiment():
    """Get India's overall news sentiment"""
    news_data = news_service.get_top_headlines(country='in', page_size=50)

    if not news_data or not news_data.get('articles'):
        return jsonify({'error': 'No news found'}), 404

    # Analyze sentiment
    avg_sentiment = sentiment_service.calculate_average_sentiment(
        news_data['articles']
    )

    return jsonify({
        'country': 'India',
        'code': 'in',
        'sentiment': avg_sentiment,
        'total_articles': len(news_data.get('articles', []))
    })


@api_bp.route('/news/india')
@cache.cached(timeout=300)
def india_news():
    """Get latest Indian news with sentiment analysis"""
    news_data = news_service.get_top_headlines(country='in', page_size=30)

    if not news_data or not news_data.get('articles'):
        return jsonify({'error': 'No news found'}), 404

    # Analyze each article
    analyzed_articles = sentiment_service.analyze_articles(news_data['articles'])

    # Calculate average
    avg_sentiment = sentiment_service.calculate_average_sentiment(news_data['articles'])

    return jsonify({
        'country': 'India',
        'sentiment': avg_sentiment,
        'articles': analyzed_articles,
        'total_articles': len(analyzed_articles)
    })


@api_bp.route('/sentiment/state/<state_name>')
@cache.cached(timeout=300)
def state_sentiment(state_name):
    """Get sentiment for articles about a specific Indian state"""
    # Search for news about the specific state
    news_data = news_service.search_news(state_name, page_size=30)

    if not news_data or not news_data.get('articles'):
        return jsonify({'error': f'No news found for {state_name}'}), 404

    # Analyze each article
    analyzed_articles = sentiment_service.analyze_articles(news_data['articles'])

    # Calculate average
    avg_sentiment = sentiment_service.calculate_average_sentiment(news_data['articles'])

    return jsonify({
        'state': state_name,
        'sentiment': avg_sentiment,
        'articles': analyzed_articles,
        'total_articles': len(analyzed_articles)
    })


@api_bp.route('/trending/india')
@cache.cached(timeout=600)
def trending_topics():
    """Get trending topics in Indian news"""
    news_data = news_service.search_news('India trending', page_size=20)

    if news_data and news_data.get('articles'):
        analyzed = sentiment_service.analyze_articles(news_data['articles'])
        return jsonify(analyzed)

    return jsonify([])


@api_bp.route('/states')
@cache.cached(timeout=3600)
def get_states():
    """Get list of all Indian states"""
    return jsonify(Config.INDIAN_STATES)
