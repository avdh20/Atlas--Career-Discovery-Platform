"""
ai.py — the only file that talks to the Gemini API.

How it works (interview explanation):
1. We read the API key from a .env file (simple key=value text file).
2. We send a POST request to Google's Gemini REST endpoint with our prompt.
3. We ask Gemini to reply in pure JSON ("response_mime_type": "application/json")
   so the frontend can render it directly.
4. If there is no key, or the request fails, we return None and the caller
   falls back to built-in sample data — so the app never breaks in a demo.
"""

import os
import json
import requests

# ---------- tiny .env loader (no extra library needed) ----------
def load_env():
    env_path = os.path.join(os.path.dirname(__file__), ".env")
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, _, value = line.partition("=")
                    os.environ.setdefault(key.strip(), value.strip())

load_env()

GEMINI_KEY = os.environ.get("GEMINI_API_KEY", "")
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-3.5-flash")
GEMINI_URL = (
    "https://generativelanguage.googleapis.com/v1beta/models/"
    f"{GEMINI_MODEL}:generateContent"
)


def _call_gemini(prompt: str, want_json: bool):
    """Send one prompt to Gemini and return the raw text reply (or None on failure)."""
    if not GEMINI_KEY:
        return None
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.7},
    }
    if want_json:
        body["generationConfig"]["response_mime_type"] = "application/json"
    try:
        # New "AQ." auth keys (2026 format) must be sent in this header —
        # the old ?key= query parameter only worked for legacy AIza keys.
        resp = requests.post(
            GEMINI_URL,
            headers={"x-goog-api-key": GEMINI_KEY},
            json=body,
            timeout=40,
        )
        resp.raise_for_status()
        data = resp.json()
        return data["candidates"][0]["content"]["parts"][0]["text"]
    except Exception as e:
        print(f"[Gemini] request failed: {e}")
        return None


def ask_json(prompt: str):
    """Ask Gemini for a JSON answer. Returns parsed dict/list, or None."""
    text = _call_gemini(prompt, want_json=True)
    if text is None:
        return None
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        # Sometimes models wrap JSON in ```json fences — strip and retry once.
        cleaned = text.strip()
        if cleaned.startswith("```"):
            cleaned = cleaned.strip("`")
            if cleaned.startswith("json"):
                cleaned = cleaned[4:]
        try:
            return json.loads(cleaned)
        except json.JSONDecodeError:
            print("[Gemini] could not parse JSON reply")
            return None


def ask_text(prompt: str):
    """Ask Gemini for a plain-text answer (used by the AI Mentor chat)."""
    return _call_gemini(prompt, want_json=False)


def ask_json_grounded(prompt: str):
    """
    Ask Gemini WITH Google Search grounding — the model runs real Google
    searches and answers from live results (used by Day in the Life so the
    videos/blogs are real, current content with working links).
    Note: JSON response mode can't be combined with the search tool, so we
    ask for JSON in the prompt and parse it out of the text reply.
    """
    if not GEMINI_KEY:
        return None
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "tools": [{"google_search": {}}],
        "generationConfig": {"temperature": 0.4},
    }
    try:
        resp = requests.post(
            GEMINI_URL,
            headers={"x-goog-api-key": GEMINI_KEY},
            json=body,
            timeout=60,
        )
        resp.raise_for_status()
        data = resp.json()
        parts = data["candidates"][0]["content"]["parts"]
        text = "".join(p.get("text", "") for p in parts)
        # Extract the JSON object from the reply (may be wrapped in prose/fences).
        start = text.find("{")
        end = text.rfind("}")
        if start == -1 or end == -1:
            return None
        return json.loads(text[start:end + 1])
    except Exception as e:
        print(f"[Gemini grounded] request failed: {e}")
        return None


def has_key() -> bool:
    return bool(GEMINI_KEY)
