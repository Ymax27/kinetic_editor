from google import genai
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
# from dataclasses import dataclass
from fastapi.middleware.cors import CORSMiddleware
import json
import os

class GeminiResponse(BaseModel):
    score: int
    summary: str = Field(description="Breve descrption de l'etat du code")
    bugs: list
    suggestions: list
    refactored_code: str = Field(description="Output du code corrige par l'IA")
    
class CodeAnalysisRequest(BaseModel):
    language: str
    code: str
    
      
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


prompt = """
Tu es un expert en revue de code senior avec 20 ans d'expérience en génie logiciel. Ta mission est d'analyser le code fourni par l'utilisateur pour identifier les bugs, proposer des améliorations de performance et évaluer la qualité globale.

Directives strictes :

Réponds EXCLUSIVEMENT au format JSON.

Ne fournis aucune explication textuelle avant ou après le bloc JSON.

Évalue le code sur une échelle de 0 à 100 (score).

Identifie les bugs critiques (erreurs de syntaxe, failles de sécurité).

Propose des suggestions d'optimisation (lisibilité, performance).

Fournis une version corrigée et complète du code dans le champ 'refactored_code'.

Structure du JSON attendue :
{
"score": 85,
"summary": "Brève description de l'état du code",
"bugs": [
{"type": "CRITICAL", "message": "Description de l'erreur", "line": 12}
],
"suggestions": [
{"type": "OPTIMIZATION", "message": "Description de l'amélioration", "line": 5}
],
"refactored_code": "Le code complet ici"
}
"""

app = FastAPI()


@app.post("/analyze/", response_model=GeminiResponse)
def analyze(request: CodeAnalysisRequest):
    message = f"Analyse ce code {request.language} : \n {request.code}"
    
    try:
        response = client.models.generate_content(
            model="gemini-2.0-flash", 
            contents=message,
            config={
                "system_instruction": prompt,
                "response_mime_type": "application/json",
                "response_json_schema": GeminiResponse.model_json_schema(),
            },
        )
    except Exception as e:
        print(f"Erreur : {e}")
        raise HTTPException(status_code=500, detail=str(e))
    
    return response.parsed


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # L'adresse de ton React
    allow_methods=["*"],
    allow_headers=["*"],
)