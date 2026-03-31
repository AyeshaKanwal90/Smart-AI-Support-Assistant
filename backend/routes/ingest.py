from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from services.chunker import chunk_text
from services.embedder import embed_texts
from services.vector_store import store_chunks
from pydantic import BaseModel

router = APIRouter()

class IngestTextRequest(BaseModel):
    text: str

@router.post("/ingest")
async def ingest(
    text: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None),
):
    """
    Accept raw text OR a .txt file upload.
    Chunks, embeds, and stores content in the vector store.
    """
    raw_text = ""

    if file is not None:
        if not file.filename.endswith(".txt"):
            raise HTTPException(status_code=400, detail="Only .txt files are supported.")
        content = await file.read()
        raw_text = content.decode("utf-8", errors="ignore")
    elif text:
        raw_text = text
    else:
        raise HTTPException(status_code=400, detail="Provide either 'text' or a file upload.")

    raw_text = raw_text.strip()
    if not raw_text:
        raise HTTPException(status_code=400, detail="Content is empty.")

    chunks = chunk_text(raw_text)
    if not chunks:
        raise HTTPException(status_code=400, detail="No valid chunks could be extracted.")

    embeddings = embed_texts(chunks)
    store_chunks(chunks, embeddings)

    return {
        "status": "success",
        "chunks_stored": len(chunks),
        "message": f"Successfully processed {len(chunks)} chunks. You can now ask questions.",
    }
