"""
Stage 2: Hinglish & Social Text Cleaning
--------------------------------------
Why this matters: Standard English NLP fails on Indian code-mixed posts like
"paani nahi aa raha" or "paise kat gaye". Normalizing common Hinglish tokens
lets TF-IDF and embeddings group English + Hinglish complaints together!
"""

import re

# Expand this dictionary as you collect real Indian social/app posts
HINGLISH_MAP = {
    "paani": "water",
    "pani": "water",
    "paise": "money",
    "paisa": "money",
    "nahi": "not",
    "nhi": "not",
    "band": "closed down",
    "ganda": "dirty",
    "kharab": "broken",
    "kat": "deducted",
    "gaye": "gone",
    "kal": "tomorrow",
    "aaj": "today",
    "subah": "morning",
    "bhai": "",
    "yaar": "",
}


def normalize_hinglish(text: str) -> str:
    text = text.lower()
    text = re.sub(r"http\S+|www\.\S+", "", text)
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    tokens = text.split()
    mapped = [HINGLISH_MAP.get(tok, tok) for tok in tokens]
    return " ".join(tok for tok in mapped if tok)


def detect_language_hint(text: str) -> str:
    tokens = set(re.findall(r"[a-zA-Z]+", text.lower()))
    hinglish_markers = set(HINGLISH_MAP.keys()) | {"hai", "mein", "kya", "ho", "raha", "karo"}
    if tokens & hinglish_markers:
        return "Hinglish (Code-Mixed)"
    return "English"
