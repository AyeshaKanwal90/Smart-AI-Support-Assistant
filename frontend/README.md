## Smart AI Support Assistant – Frontend

 Steps to run the full system locally:

1. **Backend (FastAPI + RAG)**
   - In the project root, create and/or activate the virtual env (if not already):
      `.\.venv\Scripts\activate`
   - Install backend deps (once):  
      `pip install -r backend/requirements.txt uvicorn`
   - Start the API server from the `backend` folder:  
      `python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000`

2. **Frontend (Next.js app)**
   - From the `frontend` folder, install deps (once):  
     `npm install`
   - Run the dev server:  
     `npm run dev` (opens `http://localhost:3000`)

3. **Use the app**
   - Open `http://localhost:3000` → paste text or upload a `.txt` file and click **Process Content**.
   - Then go to the **Chat** page and ask questions; answers are generated strictly from your uploaded content.
