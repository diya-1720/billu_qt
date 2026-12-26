# Pulse — Early Trend & Public Issue Intelligence Platform

**Pulse** is an **Early-Warning Radar** that automatically discovers emerging public issues and user pain points from scattered online conversations—*without needing predefined keywords*—and flags abnormal spikes before they blow up.

Built for a 2-person Data Science & Full-Stack team (2nd Year / 4th Sem) to **learn real ML engineering**, **stand out at hackathons**, and **adapt into a sellable micro-SaaS**.

---

## 1. What Problem Does Pulse Solve?

Most student sentiment dashboards work like this: you type a keyword (e.g., `"Zomato"`), and it counts positive vs. negative tweets. That is reactive—you only find issues you already knew to search for.

**Pulse flips that workflow:**
1. Continuously ingests public posts, news, and reviews from free, legal sources.
2. Automatically groups similar complaints into **Emerging Issue Clusters** using Unsupervised ML (zero hardcoded keywords).
3. Tracks hourly mention velocity against a rolling historical baseline using **Statistical Spike Detection (Z-Score)**.
4. Scores **Frequency × Urgency** so teams know *what broke right now* and *what to fix first*, backed by real sample posts.

---

## 2. Why Pulse Stands Out & How It Can Be Sold

Instead of competing head-on with $800+/month enterprise tools (Brandwatch, Sprinklr, Meltwater), Pulse targets two focused, high-value modes powered by the **exact same ML engine**:

1. **Civic & Public Issue Radar (Hackathons / SIH / Campuses):**
   - Spots sudden local issues (water outages, university portal crashes, transit bottlenecks) across city subreddits and Indian news feeds before official complaint lines catch up.
2. **SaaS & App Pain-Point Radar (Sellable Micro-SaaS — ₹1,500–₹4,999/mo):**
   - Monitors **Google Play Store reviews, Reddit, and YouTube comments** for Indian apps, FinTechs, and D2C brands to detect emerging bugs and churn risks (e.g., *"UPI payment failing after v4.2.1 update — +380% spike"*).
3. **Hinglish / Code-Mixed Indian NLP Advantage:**
   - Global tools struggle with Indian code-mixed text (*"subah se paani nahi aa raha"*, *"paise kat gaye order nahi hua"*). Pulse normalizes Hinglish and English together so real complaints aren't missed.

### Free, Legal Data Sources (No Paid X / Instagram API Needed)
- **Google News India RSS** (`hl=en-IN&gl=IN`)
- **Reddit Public JSON / RSS** (`r/india`, `r/bangalore`, `r/delhi`, `r/IndianAcademia`, etc.)
- **Bluesky Jetstream (WebSocket)** — tokenless real-time stream
- **Google Play Store Scraper & YouTube Data API v3** (free daily quota)

---

## 3. End-to-End Architecture (5-Step Pipeline)

```text
[1. Collect] ──▶ [2. Clean Hinglish] ──▶ [3. Group into Issues] ──▶ [4. Detect Spikes] ──▶ [5. Dashboard UI]
  (Backend)          (Backend)                 (Backend)                (Backend)             (Frontend)
```

| Stage | Module | What It Does |
| :--- | :--- | :--- |
| **1. Ingestion** | `backend/pipelines/ingestion.py` | Fetches raw posts/headlines + timestamps from RSS, Reddit, and review feeds. |
| **2. Hinglish Cleaning** | `backend/pipelines/hinglish_cleaner.py` | Removes noise and normalizes Hinglish/slang tokens so English + Hinglish complaints align. |
| **3. Topic Clustering** | `backend/pipelines/clustering.py` | Uses unsupervised ML (TF-IDF + K-Means starter → Multilingual Embeddings + HDBSCAN) to discover topics automatically. |
| **4. Spike Detection** | `backend/pipelines/spike_detector.py` | Computes rolling Z-score `Z = (x - μ) / σ` to flag abnormal volume bursts (`Z >= 2.5`) and urgency levels. |
| **5. API & Dashboard** | `backend/app/main.py` → `frontend/src/` | FastAPI serves JSON matching the frontend contract; React renders the live radar. |

### How the Frontend Maps to User Decisions

| Component | Question It Answers |
| :--- | :--- |
| `Navbar.jsx` | Switch between **Civic Radar** and **SaaS Pain-Points**, search/filter clusters, check Mock vs. Live API status. |
| `KpiCards.jsx` | Snapshot of active spike alerts, 24h signals ingested, top velocity `%`, and Hinglish share. |
| `ClusterCard.jsx` | Ranked list of auto-discovered issues with severity badges, Z-score, and dominant emotion. |
| `ClusterDetailPanel.jsx` | Deep inspector: Hourly Velocity vs. Baseline + 6h forecast chart, top terms, and raw evidence posts. |
| `OpportunityMatrix.jsx` | **Frequency × Urgency** scatter plot highlighting top-right *"Act Now"* issues. |
| `SignalSimulator.jsx` | Sandbox to paste any Hinglish/English post and test language, urgency, and cluster routing manually. |

---

## 4. Project Structure

```text
pulse/
├── .gitignore
├── README.md
├── ROADMAP.md                 # Hinglish 6-week roadmap, team split & selling guide
├── frontend/                  # React + Vite Dashboard (Frontend Lead base)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── data/mockPulseData.js
│       ├── services/api.js
│       └── components/
└── backend/                   # FastAPI + Python ML Pipelines (Backend/ML Lead base)
    ├── requirements.txt
    ├── app/main.py
    └── pipelines/
```

---

## 5. Quick Start

### Run Frontend (Works immediately with Mock Data)
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### Run Backend (FastAPI + ML Starters)
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Once running, set `USE_MOCK_API = false` in `frontend/src/services/api.js` to connect the React UI to your live FastAPI server.
