# AI Insights Hub - Backend

FastAPI backend providing machine learning APIs for customer insights, fraud detection, and fake news classification.

## File Structure

```
backend/
├── api/                          # API routes and dependencies
│   ├── deps.py                   # Dependency injection functions
│   ├── routes_auth.py            # Authentication endpoints
│   └── routes_projects.py        # Project management endpoints
├── core/                         # Core application configuration
│   ├── config.py                 # Application settings and environment variables
│   └── security.py               # Password hashing and security utilities
├── db/                           # Database layer
│   ├── models.py                 # SQLAlchemy database models
│   ├── schemas.py                # Pydantic request/response schemas
│   └── session.py                # Database session configuration
├── ml_models/                    # Machine learning modules
│   ├── customer_insights.py      # Customer segmentation and churn prediction
│   ├── fake_news.py              # News classification and topic extraction
│   └── fraud_detection.py        # Transaction fraud detection
├── .env                          # Environment variables (not in version control)
├── main.py                       # FastAPI application entry point
├── README.md                     # Project documentation
└── requirements.txt              # Python dependencies
```

## Getting Started

```bash
# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload
```

API documentation available at: http://127.0.0.1:8000/docs