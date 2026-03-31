## Smart AI Support Assistant

Minimal steps to run the full system locally.

### 1. Backend (FastAPI + RAG)
- From the project root, create and/or activate the virtual environment (if not already):
  ```bash
  .\.venv\Scripts\activate
  ```
- Install backend dependencies (once):
  ```bash
  pip install -r backend/requirements.txt uvicorn
  ```
- Start the API server from the `backend` folder:
  ```bash
  python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
  ```

### 2. Frontend (Next.js app)
- From the `frontend` folder, install dependencies (once):
  ```bash
  npm install
  ```
- Run the dev server:
  ```bash
  npm run dev
  ```
- Open `http://localhost:3000` in your browser.

### 3. Use the app
- On the **Knowledge** page, paste text or upload a `.txt` file and click **Process Content**.
- Switch to the **Chat** page and ask questions; answers are generated strictly from the content you ingested.
