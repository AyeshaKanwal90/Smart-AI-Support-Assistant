import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

_api_key = os.getenv("GEMINI_API_KEY")
_model_name = os.getenv("GEMINI_MODEL", "models/gemini-flash-latest")

# Initialize the Gemini client at import time so requests stay fast.
# If the API key is missing, we set `_model=None` and return a clear error on /ask.
if _api_key:
    genai.configure(api_key=_api_key)
    _model = genai.GenerativeModel(_model_name)
else:
    _model = None

NO_ANSWER_RESPONSE = "I don't have enough information to answer that."

SYSTEM_PROMPT = """You are a helpful assistant that answers questions STRICTLY based on the provided context.

Rules:
1. Answer ONLY using information found in the context below.
2. Do NOT use any outside knowledge, assumptions, or general knowledge.
3. If the answer is not present in the context, respond exactly with: "{no_answer}"
4. Keep answers clear, concise, and accurate.
5. Do not mention that you are "reading" or "checking" the context.

Context:
{context}
""".format(no_answer=NO_ANSWER_RESPONSE, context="{context}")

def generate_answer(question: str, context_chunks: list[str]) -> str:
    """Generate an answer strictly from the provided context chunks."""
    if not context_chunks:
        return NO_ANSWER_RESPONSE

    context = "\n\n---\n\n".join(context_chunks)
    prompt = f"""{SYSTEM_PROMPT.replace('{context}', context)}

Question: {question}

Answer:"""

    try:
        if _model is None:
            return "Error generating answer: GEMINI_API_KEY is not set. Add it to `backend/.env`."
        response = _model.generate_content(prompt)
        answer = response.text.strip()
        return answer if answer else NO_ANSWER_RESPONSE
    except Exception as e:
        # Keep the raw exception message so the UI can show actionable info.
        return f"Error generating answer: {str(e)}"
