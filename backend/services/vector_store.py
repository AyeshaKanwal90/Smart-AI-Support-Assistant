import chromadb
from chromadb.config import Settings

# In-memory ChromaDB — resets on server restart (fine for a session-based app)
_client = chromadb.Client(Settings(anonymized_telemetry=False))
_collection = None

COLLECTION_NAME = "knowledge_base"

def get_collection():
    global _collection
    if _collection is None:
        _collection = _client.get_or_create_collection(
            name=COLLECTION_NAME,
            metadata={"hnsw:space": "cosine"}
        )
    return _collection

def reset_collection():
    """Clear existing data and create a fresh collection."""
    global _collection
    try:
        _client.delete_collection(COLLECTION_NAME)
    except Exception:
        pass
    _collection = _client.create_collection(
        name=COLLECTION_NAME,
        metadata={"hnsw:space": "cosine"}
    )
    return _collection

def store_chunks(chunks: list[str], embeddings: list[list[float]]):
    """Store text chunks with their embeddings."""
    col = reset_collection()
    ids = [f"chunk_{i}" for i in range(len(chunks))]
    col.add(
        ids=ids,
        documents=chunks,
        embeddings=embeddings
    )

def retrieve_relevant_chunks(query_embedding: list[float], top_k: int = 4) -> list[str]:
    """Retrieve the most relevant chunks for a query embedding."""
    col = get_collection()
    if col.count() == 0:
        return []
    results = col.query(
        query_embeddings=[query_embedding],
        n_results=min(top_k, col.count())
    )
    return results["documents"][0] if results["documents"] else []
