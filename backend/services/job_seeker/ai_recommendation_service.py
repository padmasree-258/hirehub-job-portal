import requests
import time
import json

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"
MODEL = "llama3.2:1b"


def safe_list(data):
    """Ensure no empty lists break AI"""
    if not data:
        return ["general skills"]
    return data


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
                    "num_predict": 200
                }
            },
            timeout=60
        )

        if response.status_code == 200:
            return response.json().get("response", "")

        return ""

    except Exception as e:
        print("AI ERROR:", e)
        return ""


def extract_json(text):
    """Safe JSON extraction"""
    try:
        text = text.replace("```json", "").replace("```", "")
        start = text.find("{")
        end = text.rfind("}")

        if start != -1 and end != -1:
            return json.loads(text[start:end+1])

    except Exception as e:
        print("JSON parse error:", e)

    return {
        "match_level": "unknown",
        "strengths": [],
        "missing_skills": [],
        "recommendation": "AI analysis failed"
    }


def get_ai_recommendation(user_skills, job_skills, job_title):

    # 🔥 FIX: prevent empty input issue
    user_skills = safe_list(user_skills)
    job_skills = safe_list(job_skills)

    prompt = f"""
You are an expert AI hiring assistant.

TASK:
Compare candidate with job and give structured evaluation.

RULES:
- Return ONLY valid JSON
- No explanation, no markdown
- Be strict and realistic
- Always fill all fields

OUTPUT FORMAT:
{{
  "job_title": "{job_title}",
  "match_level": "High/Medium/Low",
  "match_score": 0,
  "strengths": ["...","..."],
  "missing_skills": ["...","..."],
  "recommendation": "short advice"
}}

CANDIDATE SKILLS:
{", ".join(user_skills)}

JOB SKILLS:
{", ".join(job_skills)}
"""

    print("\n===== AI REQUEST STARTED =====")
    print("Job:", job_title)
    print("User Skills:", user_skills)
    print("Job Skills:", job_skills)

    start = time.time()

    raw = call_ollama(prompt)

    end = time.time()

    print(f"AI Response Time: {end - start:.2f}s")
    print("RAW OUTPUT:\n", raw)

    parsed = extract_json(raw)

    print("===== AI REQUEST COMPLETED =====\n")

    return {
        "analysis": parsed,
        "raw_output": raw
    }