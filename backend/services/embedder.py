from functools import lru_cache
from sentence_transformers import SentenceTransformer

# Lazy-load the embedding model on first use.
# This keeps /health responsive instead of blocking during initial downloads/startup.
@lru_cache(maxsize=1)
def _get_model() -> SentenceTransformer:
    return SentenceTransformer("all-MiniLM-L6-v2")

def embed_texts(texts: list[str]) -> list[list[float]]:
    """Generate embeddings for a list of text chunks."""
    model = _get_model()
    return model.encode(texts, convert_to_numpy=True).tolist()

def embed_query(query: str) -> list[float]:
    """Generate embedding for a single query string."""
    model = _get_model()
    return model.encode([query], convert_to_numpy=True)[0].tolist()
