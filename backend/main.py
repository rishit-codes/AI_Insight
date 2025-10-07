from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import routes_projects, routes_auth
from db import models, session

# Drop and recreate tables to handle schema changes
models.Base.metadata.drop_all(bind=session.engine)
models.Base.metadata.create_all(bind=session.engine)

app = FastAPI(
    title="AI Insights Hub",
    description="A platform for accessing various machine learning models and insights.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes_auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(routes_projects.router, prefix="/api/projects", tags=["Projects"])

@app.get("/", tags=["Root"])
def read_root():
    """A simple health check endpoint."""
    return {"status": "ok", "message": "Welcome to the AI Insights Hub API!"}