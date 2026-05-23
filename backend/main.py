from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.config import get_settings
from core.database import Base, engine
from routers import auth, jars, experiences, memories, upload

settings = get_settings()

# Create all tables on startup (use Alembic for production)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CHANCE API",
    description="Backend for the CHANCE bucket-list jar app",
    version="1.0.0",
)

# ── CORS ──────────────────────────────────────────────────────────────
origins = [o.strip() for o in settings.CORS_ORIGINS.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── ROUTERS ───────────────────────────────────────────────────────────
app.include_router(auth.router,        prefix="/api")
app.include_router(jars.router,        prefix="/api")
app.include_router(experiences.router, prefix="/api")
app.include_router(memories.router,    prefix="/api")
app.include_router(upload.router,      prefix="/api")


@app.get("/api/health")
def health():
    return {"status": "ok", "app": settings.APP_NAME}
