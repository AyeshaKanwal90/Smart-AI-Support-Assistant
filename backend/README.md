## Backend – FastAPI RAG API

This folder contains the FastAPI backend that powers the Smart AI Support Assistant.

### What it does
- Exposes `/ingest` to accept raw text or a `.txt` file, chunk it, embed it, and store it in a vector database.
- Exposes `/ask` to take a question, retrieve the most relevant chunks, and call the LLM to answer **only** from that context.

### Run locally
1. Activate the virtual environment from the project root:
   ```bash
   .\.venv\Scripts\activate
   ```
2. Install dependencies (if not already done):
   ```bash
   pip install -r backend/requirements.txt uvicorn
   ```
3. Start the API server from the `backend` directory:
   ```bash
   python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
   ```

The frontend expects the backend to be available at `http://127.0.0.1:8000`.

