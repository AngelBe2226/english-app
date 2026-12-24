import asyncio
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from . import db
from .routers import content, progress

# Where Vite writes its production build (frontend/dist).
FRONTEND_DIST = Path(__file__).resolve().parent.parent.parent / "frontend" / "dist"


async def _periodic_backup():
    while True:
        await asyncio.sleep(db.BACKUP_EVERY_H * 3600)
        try:
            await asyncio.to_thread(db.backup_now)
        except Exception as exc:  # una copia fallida no debe tumbar el servidor
            print("backup falló:", exc)


@asynccontextmanager
async def lifespan(app: FastAPI):
    db.init_db()
    try:
        db.backup_now()
    except Exception as exc:
        print("backup inicial falló:", exc)
    task = asyncio.create_task(_periodic_backup())
    yield
    task.cancel()


app = FastAPI(title="Índice de Inglés", lifespan=lifespan)

# In dev the frontend runs on Vite (localhost:5173) and calls this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(content.router)
app.include_router(progress.router)


@app.get("/api/health")
def health():
    return {"ok": True}


# In production, serve the built React app. Any non-API path falls back to
# index.html so client-side navigation works.
if FRONTEND_DIST.exists():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST / "assets"), name="assets")

    @app.get("/{full_path:path}")
    def spa(full_path: str):
        # Root-level static files copied verbatim from frontend/public
        # (favicon, robots.txt, etc.) take priority over the SPA fallback.
        candidate = (FRONTEND_DIST / full_path).resolve()
        if (
            full_path
            and candidate.is_file()
            and candidate.is_relative_to(FRONTEND_DIST.resolve())
        ):
            return FileResponse(candidate)
        return FileResponse(FRONTEND_DIST / "index.html")
