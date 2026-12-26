"""
Pulse FastAPI Backend Starter (Krishna's Base)
----------------------------------------------
Starts with clean endpoints matching the React frontend's exact JSON contract.
Once Krishna plugs in real RSS/Reddit ingestion + clustering + Z-score spike detection,
the frontend switches USE_MOCK_API = false and connects automatically.
"""

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from pipelines.hinglish_cleaner import detect_language_hint, normalize_hinglish
from pipelines.spike_detector import compute_z_score

app = FastAPI(title="Pulse Intelligence API", version="0.1.0")

# Allow React dev server on localhost:5173
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    text: str
    mode: str = "civic"


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "pulse-api"}


@app.get("/api/dashboard")
def get_dashboard(mode: str = Query("civic", pattern="^(civic|product)$")):
    """
    Phase 1: Returns sample structured data + live Z-score check demo.
    Phase 2: Krishna replaces this with results from PostgreSQL / SQLite / live ML pipeline.
    """
    sample_series = [12, 15, 16, 18, 19, 20]
    current_mentions = 175
    z_score = round(compute_z_score(current_mentions, sample_series), 2)

    return {
        "modeLabel": "Civic & Public Issue Radar (Live API)"
        if mode == "civic"
        else "SaaS & App Pain-Point Radar (Live API)",
        "kpis": [
            {
                "id": "spikes",
                "label": "Active Spike Alerts",
                "value": "1",
                "meta": f"Live FastAPI Z-score engine active (Z={z_score})",
            },
            {
                "id": "signals",
                "label": "Signals Ingested (24h)",
                "value": "120",
                "meta": "Starter pipeline connected",
            },
            {
                "id": "velocity",
                "label": "Top Cluster Velocity",
                "value": "+310%",
                "meta": "Calculated via rolling baseline",
            },
            {
                "id": "hinglish",
                "label": "Hinglish / Code-Mixed",
                "value": "40%",
                "meta": "Normalized by hinglish_cleaner.py",
            },
        ],
        "clusters": [
            {
                "id": "live-01",
                "title": "Starter Cluster from FastAPI Backend",
                "category": "Pipeline Verification",
                "severity": "critical" if z_score > 2.5 else "emerging",
                "zScore": z_score,
                "velocityPct": 310,
                "mentionCount": current_mentions,
                "frequencyScore": 82,
                "urgencyScore": 88,
                "discoveryMethod": "FastAPI + Rolling Z-Score",
                "primaryEmotion": "Urgency (70%)",
                "forecastNext6h": "Monitoring (+20% ± 10%)",
                "whyTrending": "Returned directly from Krishna's FastAPI backend! Replace this with real HDBSCAN clusters in Milestone 3.",
                "keywords": ["fastapi", "live", "z-score", mode],
                "hourlySeries": [
                    {"hour": "10:00", "count": 16, "baseline": 15},
                    {"hour": "12:00", "count": 18, "baseline": 16},
                    {"hour": "14:00", "count": 64, "baseline": 18},
                    {"hour": "16:00", "count": current_mentions, "baseline": 19, "forecast": False},
                    {"hour": "18:00", "count": 205, "baseline": 19, "forecast": True},
                ],
                "posts": [
                    {
                        "id": "b1",
                        "source": "FastAPI Backend",
                        "language": "Hinglish",
                        "time": "Just now",
                        "emotion": "Urgency",
                        "text": "Backend connected! Ab real RSS/Reddit posts yahan feed karne hain.",
                    }
                ],
            }
        ],
        "sources": [
            {"name": "FastAPI Pipeline", "status": "Connected", "rate": "Ready for ingestion"}
        ],
    }


@app.post("/api/analyze")
def analyze_signal(payload: AnalyzeRequest):
    """
    Normalizes Hinglish text and detects language + urgency hints.
    Krishna will plug trained TF-IDF / Transformer classifier here.
    """
    cleaned = normalize_hinglish(payload.text)
    lang = detect_language_hint(payload.text)
    urgent_tokens = {"crash", "failed", "502", "water", "stuck", "down", "urgent", "refund"}
    is_urgent = any(tok in cleaned.split() for tok in urgent_tokens)

    return {
        "language": lang,
        "emotion": "Urgency / Frustration" if is_urgent else "Neutral / Informational",
        "severity": "high" if is_urgent else "low",
        "predictedCluster": f"Normalized preview: '{cleaned[:60]}'",
        "note": "Served live from Krishna's FastAPI /api/analyze endpoint",
    }
