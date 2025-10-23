# Configuration file for AI Career Recommendation System

# Flask Configuration
FLASK_ENV = 'development'  # Change to 'production' for deployment
FLASK_DEBUG = True         # Set to False in production
FLASK_PORT = 5000

# MySQL Database Configuration
MYSQL_HOST = 'localhost'
MYSQL_USER = 'root'
MYSQL_PASSWORD = ''        # Add your MySQL password here
MYSQL_DB = 'career_recommendation_db'

# Security Configuration
SECRET_KEY = 'your_secret_key_here_change_in_production'  # Change this!

# Session Configuration
SESSION_COOKIE_SECURE = False  # Set to True when using HTTPS
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = 'Lax'

# Model Configuration
MODEL_PATH = 'models/career_model.pkl'
PREPROCESSOR_PATH = 'models/preprocessor.pkl'

# Application Settings
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
UPLOAD_FOLDER = 'uploads'

# Logging Configuration
LOG_LEVEL = 'INFO'
LOG_FILE = 'app.log'

# Email Configuration (for future use)
# MAIL_SERVER = 'smtp.gmail.com'
# MAIL_PORT = 587
# MAIL_USE_TLS = True
# MAIL_USERNAME = 'your_email@gmail.com'
# MAIL_PASSWORD = 'your_password'

# Admin Configuration
DEFAULT_ADMIN_USERNAME = 'admin'
DEFAULT_ADMIN_PASSWORD = 'admin123'  # Change this in production!

# Career Paths
AVAILABLE_CAREERS = [
    'AI/ML Engineer',
    'Web Developer',
    'Data Scientist',
    'Cyber Security Specialist',
    'Network Engineer',
    'Mobile App Developer',
    'Cloud Engineer'
]

# Feature Importance Weights (optional, for future fine-tuning)
FEATURE_WEIGHTS = {
    'math': 1.0,
    'science': 1.0,
    'programming': 1.2,  # Slightly higher weight
    'networking': 1.0,
    'interests': 1.1     # Interests slightly weighted
}

# UI Configuration
PARTICLES_COUNT = 10
ANIMATION_DURATION = 15  # seconds
THEME_PRIMARY_COLOR = '#667eea'
THEME_SECONDARY_COLOR = '#764ba2'

# Performance Settings
CACHE_TIMEOUT = 300  # 5 minutes
MAX_STUDENTS_PER_PAGE = 100

# API Rate Limiting (for future implementation)
# RATELIMIT_DEFAULT = "100 per hour"
# RATELIMIT_STORAGE_URL = "redis://localhost:6379"

# Notes:
# - In production, use environment variables instead of this file
# - Never commit sensitive credentials to version control
# - Use strong passwords and secret keys
# - Enable HTTPS in production
# - Regular security audits recommended
