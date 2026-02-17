import uvicorn
import os

if __name__ == "__main__":
    env = os.getenv("ENVIRONMENT", "development")
    debug = env == "development"

    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=debug,
        log_level="info"
    )
