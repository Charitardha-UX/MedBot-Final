import requests
import google.generativeai as genai
import json
import os
from dotenv import load_dotenv

# === LOAD ENV VARIABLES ===
load_dotenv()
GEMINI_API_KEY = os.getenv("GOOGLE_API_KEY")

# === CONFIGURE GEMINI API ===
genai.configure(api_key=GEMINI_API_KEY)

DISCLAIMER = "\n\n⚠️ Disclaimer: I am an AI assistant. This information is for educational purposes only and not a substitute for professional medical advice."

# === FUNCTION TO FETCH PUBMED INFO ===
def fetch_pubmed(query):
    url = f"https://api.ncbi.nlm.nih.gov/lit/ctxp/v1/pubmed/?format=json&term={query}"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            if "records" in data and len(data["records"]) > 0:
                rec = data["records"][0]
                title = rec.get("title", "")
                abstract = rec.get("abstract", "")
                return f"PubMed Info: {title} {abstract}"
        return "No relevant medical info found from PubMed."
    except Exception:
        return "Could not fetch medical data from PubMed."

# === FUNCTION TO FETCH CLINICAL TRIALS INFO ===
def fetch_clinical_trials(query):
    url = f"https://clinicaltrials.gov/api/v2/studies?query.term={query}&pageSize=1"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            if "studies" in data and len(data["studies"]) > 0:
                study = data["studies"][0]["protocolSection"]
                title = study["identificationModule"]["officialTitle"]
                status = study["statusModule"]["overallStatus"]
                return f"ClinicalTrials.gov Info: Study Title: {title}, Status: {status}."
        return "No relevant clinical trials found."
    except Exception:
        return "Could not fetch clinical trials data."

# === FUNCTION TO FETCH FDA DRUG INFO ===
def fetch_fda_info(query):
    url = f"https://api.fda.gov/drug/label.json?search=openfda.brand_name.exact={query}&limit=1"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            if "results" in data and len(data["results"]) > 0:
                result = data["results"][0]
                warnings = result.get("warnings", ["N/A"])[0]
                return f"FDA Drug Info: Warnings: {warnings}"
        return "No relevant FDA drug info found."
    except Exception:
        return "Could not fetch FDA drug data."

# === FUNCTION TO FETCH DRUG INTERACTIONS ===
def fetch_drug_interactions(query):
    # This is a two-step process: first, get the RxCUI, then use it for interactions
    url_rxcui = f"https://rxnav.nlm.nih.gov/REST/rxcui.json?name={query}"
    try:
        rxcui_response = requests.get(url_rxcui, timeout=5)
        if rxcui_response.status_code == 200:
            rxcui_data = rxcui_response.json()
            if "idGroup" in rxcui_data and "rxnormId" in rxcui_data["idGroup"]:
                rxcui = rxcui_data["idGroup"]["rxnormId"][0]
                url_interactions = f"https://rxnav.nlm.nih.gov/REST/interaction/interaction.json?rxcui={rxcui}"
                interactions_response = requests.get(url_interactions, timeout=5)
                if interactions_response.status_code == 200:
                    interactions_data = interactions_response.json()
                    if "fullInteractionTypeGroup" in interactions_data:
                        interaction_text = interactions_data["fullInteractionTypeGroup"][0]["fullInteractionType"][0]["interactionPair"][0]["description"]
                        return f"Drug Interaction Info: {interaction_text}"
        return "No drug interaction info found."
    except Exception:
        return "Could not fetch drug interaction data."

# === FUNCTION TO ASK GEMINI ===
def ask_gemini(prompt):
    model_name = "gemini-1.5-flash"
    try:
        model = genai.GenerativeModel(model_name)
        response = model.generate_content(
            prompt,
            generation_config={"temperature": 0.7, "max_output_tokens": 512}
        )
        if response.candidates and response.candidates[0].finish_reason.name == "SAFETY":
            return "The model's response was blocked due to safety concerns."
        else:
            return response.text
    except Exception as e:
        return f"Sorry, something went wrong with the Gemini API call: {e}"

# === MAIN CHATBOT LOOP ===
def medbot():
    print("Welcome to MedBot! Type 'exit' to quit.")
    while True:
        user_input = input("\nYou: ")
        if user_input.lower() in ["exit", "quit"]:
            print("MedBot: Goodbye!")
            break
        
        print("Searching for medical information...")
        pubmed_info = fetch_pubmed(user_input)
        clinical_trials_info = fetch_clinical_trials(user_input)
        fda_info = fetch_fda_info(user_input)
        drug_interactions_info = fetch_drug_interactions(user_input)
        
        # Build a comprehensive prompt with all fetched information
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



        answer = ask_gemini(full_prompt)
        print("\nMedBot:", answer + DISCLAIMER)

# === RUN BOT ===
if __name__ == "__main__":
    medbot()
