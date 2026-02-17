import os
from flask import Flask
from flask_cors import CORS
from flask_caching import Cache

cache = Cache()

def create_app(config_name='default'):
    # Get the root directory (parent of the app folder)
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

    # Create Flask app with explicit template and static folders
    app = Flask(__name__,
                template_folder=os.path.join(root_dir, 'templates'),
                static_folder=os.path.join(root_dir, 'static'))

    # Load config
    from config import config
    app.config.from_object(config[config_name])

    # Initialize extensions
    CORS(app)
    cache.init_app(app)

    # Register blueprints
    from app.routes import main_bp, api_bp
    app.register_blueprint(main_bp)
    app.register_blueprint(api_bp, url_prefix='/api')

    return app
