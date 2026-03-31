from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.ingest import router as ingest_router
from routes.ask import router as ask_router

app = FastAPI(
    title="Smart AI Support Assistant",
    description="RAG-powered Q&A over user-provided content",
    version="1.0.0",
)

# Allow the Next.js dev server to talk to us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ingest_router)
app.include_router(ask_router)

@app.get("/health")
def health():
    return {"status": "ok"}
