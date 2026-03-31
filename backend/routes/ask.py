from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.embedder import embed_query
from services.vector_store import retrieve_relevant_chunks
from services.llm import generate_answer

router = APIRouter()

class AskRequest(BaseModel):
    question: str

@router.post("/ask")
async def ask(body: AskRequest):
    """
    Embed the question, retrieve top-K chunks, call Gemini to generate an answer
    strictly from the retrieved context.
    """
    question = body.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    query_embedding = embed_query(question)
    chunks = retrieve_relevant_chunks(query_embedding, top_k=4)
    answer = generate_answer(question, chunks)

    return {
        "answer": answer,
        "sources_used": len(chunks),
    }
