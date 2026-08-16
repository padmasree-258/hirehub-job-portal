import os
import requests
import PyPDF2
import json
import re

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"
MODEL = "llama3.2:1b"   # fast model


# -----------------------------
# 1. Extract PDF text
# -----------------------------
def extract_text(file_path):
    text = ""
    with open(file_path, "rb") as file:
        reader = PyPDF2.PdfReader(file)

        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"

    return text.strip()


# -----------------------------
# 2. Call Ollama
# -----------------------------
def call_ollama(prompt):
    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": MODEL,
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.2,
                    "num_predict": 250
                }
            },
            timeout=60
        )

        return response.json().get("response", "")

    except Exception as e:
        print("Ollama Error:", e)
        return ""


# -----------------------------
# 3. SAFE JSON PARSER
# -----------------------------
def extract_json(text):
    try:
        text = text.replace("```json", "").replace("```", "")
        match = re.search(r"\{.*\}", text, re.DOTALL)

        if match:
            return json.loads(match.group())

    except Exception as e:
        print("JSON Parse Error:", e)

    return {
        "skills": [],
        "strengths": [],
        "weaknesses": [],
        "jobs": [],
        "ats_score": 0,
        "recommendations": []
    }


# -----------------------------
# 4. MAIN ANALYZER (FINAL FIXED)
# -----------------------------
def analyze_resume(file_path):
    if not os.path.exists(file_path):
        return {"error": "File not found"}

    text = extract_text(file_path)

    if not text:
        return {"error": "No text extracted"}

    # speed optimization
    text = text[:1200]

    # 🔥 FINAL STRONG PROMPT (NO EMPTY OUTPUTS)
    prompt = f"""
You are an expert ATS Resume Analyzer.

TASK:
Analyze resume and generate complete professional evaluation.

IMPORTANT RULES:
- Return ONLY valid JSON
- DO NOT leave empty arrays
- ALWAYS infer missing skills/strengths from context
- Be realistic and professional
- No explanation or markdown
- You MUST NOT leave any field empty
- If unsure, infer realistic values
- Weakness MUST always contain at least 2 items
- Skills MUST include technical + soft skills
- Recommendations MUST be actionable
- Do NOT add explanation or markdown

OUTPUT FORMAT:
{{
  "skills": ["skill1", "skill2"],
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "jobs": ["job roles or domains"],
  "ats_score": 0,
  "recommendations": [
    "improvement 1",
    "improvement 2",
    "improvement 3"
  ]
}}

SCORING RULE:
- 0–40 weak resume
- 40–60 average resume
- 60–80 good resume
- 80–100 strong resume

Resume:
{text}
"""

    raw_output = call_ollama(prompt)

    print("🔥 RAW OUTPUT:\n", raw_output)

    parsed = extract_json(raw_output)

    return {
        "analysis": parsed,
        "raw_output": raw_output
    }