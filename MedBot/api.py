from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from train_medbot import fetch_pubmed, fetch_clinical_trials, fetch_fda_info, fetch_drug_interactions, ask_gemini, DISCLAIMER
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="MedBot API")
# Allow your frontend to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class ChatRequest(BaseModel):
    message: str

# Response model
class ChatResponse(BaseModel):
    reply: str

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    user_input = request.message

    try:
        # Fetch external info
        pubmed_info = fetch_pubmed(user_input)
        clinical_trials_info = fetch_clinical_trials(user_input)
        fda_info = fetch_fda_info(user_input)
        drug_interactions_info = fetch_drug_interactions(user_input)

        # Build prompt for Gemini
        full_prompt = (
            f"User question: {user_input}\n\n"
            f"Extra context from APIs (for your reference, do not show technical details to the patient):\n"
            f"- {pubmed_info}\n"
            f"- {clinical_trials_info}\n"
            f"- {fda_info}\n"
            f"- {drug_interactions_info}\n\n"
            f"Assistant: You are a friendly and knowledgeable doctor. "
            f"Answer the patient in simple terms. "
            f"Provide only the likely causes and practical suggestions for managing the problem. "
            f"If it is safe and very certain, you may mention a common over-the-counter tablet name. "
            f"Do not show chemical details, PubMed citations, trial IDs, or FDA warnings. "
            f"Keep the response short, clear, and conversational."
        )

        # Ask Gemini
        answer = ask_gemini(full_prompt)

        return {"reply": answer + DISCLAIMER}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
