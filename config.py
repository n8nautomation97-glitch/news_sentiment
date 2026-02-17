import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-key-change-in-production')
    NEWSDATA_API_KEY = os.getenv('NEWSDATA_API_KEY')

    # API URLs
    NEWSDATA_API_URL = 'https://newsdata.io/api/1'
    COUNTRIES_API_URL = 'https://restcountries.com/v3.1'

    # India only
    SUPPORTED_COUNTRIES = ['in']

    # Indian states
    INDIAN_STATES = {
        'AP': 'Andhra Pradesh', 'AR': 'Arunachal Pradesh', 'AS': 'Assam',
        'BR': 'Bihar', 'CT': 'Chhattisgarh', 'GA': 'Goa', 'GJ': 'Gujarat',
        'HR': 'Haryana', 'HP': 'Himachal Pradesh', 'JK': 'Jharkhand',
        'KA': 'Karnataka', 'KL': 'Kerala', 'MP': 'Madhya Pradesh',
        'MH': 'Maharashtra', 'MN': 'Manipur', 'ML': 'Meghalaya',
        'MZ': 'Mizoram', 'NL': 'Nagaland', 'OD': 'Odisha', 'PB': 'Punjab',
        'RJ': 'Rajasthan', 'SK': 'Sikkim', 'TN': 'Tamil Nadu',
        'TG': 'Telangana', 'TR': 'Tripura', 'UP': 'Uttar Pradesh',
        'UK': 'Uttarakhand', 'WB': 'West Bengal', 'DL': 'Delhi',
        'LA': 'Ladakh'
    }

    # Sentiment thresholds
    SENTIMENT_THRESHOLDS = {
        'positive': 0.05,
        'negative': -0.05
    }

    # Caching
    CACHE_TYPE = os.getenv('CACHE_TYPE', 'simple')
    CACHE_DEFAULT_TIMEOUT = int(os.getenv('CACHE_DEFAULT_TIMEOUT', 300))


config = {
    'development': Config,
    'production': Config,
    'default': Config
}
