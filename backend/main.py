from fastapi import FastAPI
from api import routes_projects

app = FastAPI(
    title="AI Insights Hub",
    description="A platform for accessing various machine learning models and insights.",
    version="1.0.0"
)

app.include_router(routes_projects.router, prefix="/api/projects", tags=["Projects"])

@app.get("/", tags=["Root"])
def read_root():
    """A simple health check endpoint."""
    return {"status": "ok", "message": "Welcome to the AI Insights Hub API!"}