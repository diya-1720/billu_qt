# Pulse — Complete Hinglish Roadmap, Work Division & Selling Guide

> **Team:** Tu (Frontend & Product UX Lead) + Krishna (Data Science & Backend Lead)  
> **Level:** 2nd Year / 4th Semester (Beginners friendly — step-by-step!)  
> **Main Target:**
> 1. Project ko genuinely **samajhna aur seekhna** (sirf copy-paste nahi).
> 2. Hackathons / college projects mein **standout** karna.
> 3. Isse itna practical banana ki hum isse **aage sell bhi kar sakein**.

---

## 1. Sabse Pehle: Pulse Hai Kya? (Quick Hinglish Recap)

Normally log ek basic **"Sentiment Analysis Dashboard"** bana dete hain: keyword daalo (`"Zomato"`), aur positive/negative graph dekh lo. **Yeh bahut common aur boring ho gaya hai.**

**Pulse ek "Early-Warning Radar" hai:**
1. Yeh alag-alag public sources (Reddit, Google News RSS, Play Store reviews, YouTube comments, Bluesky) se posts uthata hai.
2. Bina kisi hardcoded keyword ke, **Machine Learning khud similar complaints ko ek group (Cluster) mein daalti hai** (jaise: *"paani nahi aa raha"* aur *"dirty tap water"* ek hi cluster ban jaayenge).
3. Yeh track karta hai ki koi topic **normal daily average se kitni tezi se badh raha hai**.
4. Jab achanak spike aaye (jaise 2 ghante mein **3x–4x jump**), Pulse **Alert** deta hai, **real sample posts** dikhata hai, aur **Frequency × Urgency Matrix** mein batata hai ki sabse pehle kya fix karna zaroori hai.

### ChatGPT Chat se Aage: Humara Asli Differentiator Kya Hai?
1. **Paid Twitter/Instagram API ka jhanjhat nahi:** Hum 100% **free & legal** data sources use kar rahe hain (Google News India RSS, Reddit `.json`, Bluesky Jetstream, Google Play Store reviews, YouTube API).
2. **Hinglish / Code-Mixed Edge:** Brandwatch/Sprinklr jaise $800+/month tools Indian Hinglish (*"bhai portal 502 de raha hai"*, *"paise kat gaye"*) mein weak hote hain. Pulse **English + Hinglish** dono ko clean karke saath cluster karega.
3. **Dual Mode = Hackathon + Sellable Product:**
   - **Civic & Public Radar Mode:** Hackathons / SIH / Campus issues ke liye (water cut, exam crash, traffic).
   - **SaaS & App Pain-Point Mode:** Startups aur D2C brands ko bechne ke liye (Play Store + Reddit se app update ke bugs aur churn spikes turant pakadna).

---

## 2. Kaam Kaise Divide Karein? (Tu vs Krishna)

Sabse smart rule: **Humne Day 1 par hi JSON API Contract fix kar diya hai** (`frontend/src/data/mockPulseData.js` aur `backend/app/main.py` dono bilkul same format return karte hain).  
Iska fayda: **Tujhe Krishna ke ML models ka wait nahi karna padega**, aur Krishna ko tere UI ka wait nahi karna padega!

### 6-Week Step-by-Step Roadmap

| Week | Tera Kaam (Frontend & UX — Start Now!) | Krishna ka Kaam (Data, ML & FastAPI) | Milestone Goal |
| :--- | :--- | :--- | :--- |
| **Week 1: Base Samajhna & Setup** | `frontend/` ko `npm run dev` se chalao. `App.jsx`, `Navbar.jsx`, `ClusterCard.jsx` aur `mockPulseData.js` ka flow line-by-line samjho. Colors, branding, aur layout apne hisaab se tweak karo. | `backend/` mein Python `.venv` banao, `requirements.txt` install karo, aur `ingestion.py` run karke Google News India RSS + Reddit se real posts fetch karke dekho. | Dono ka local setup bina error chale. |
| **Week 2: UI Control & Real Dataset** | Dashboard mein interactive improvements add karo: sort options (by Z-Score / Mentions / Velocity), empty/loading UI polish, aur `SignalSimulator.jsx` mein naye Hinglish test examples add karo. | `ingestion.py` ko extend karke 500–1,000 real posts (Civic + ek Indian app ke Play Store reviews) CSV ya SQLite database mein store karo. `hinglish_cleaner.py` mein aur Hinglish words add karo. | Frontend polished ho; Backend ke paas apna real dataset ready ho. |
| **Week 3: Zero-Keyword Clustering & New UI Page** | Ek **"Sources / Target Monitor"** panel ya modal banao jahan user apni city, subreddit, ya app name add kar sake. Detail panel mein "Copy Summary" button add karo. | `clustering.py` ko real collected posts par run karo. Pehle **TF-IDF + K-Means** samjho aur chalao, phir **Multilingual Sentence-Transformers + HDBSCAN** par upgrade karo taaki cluster count automatic nikle. | Bina keywords ke real clusters nikalne lagein! |
| **Week 4: Spike Math & Live Integration** | `frontend/src/services/api.js` mein `USE_MOCK_API = false` karo aur Krishna ke `localhost:8000` FastAPI se real data dashboard par load karo. Edge cases aur error messages handle karo. | `spike_detector.py` ka **Rolling Z-Score** hourly time-buckets par lagao. Simple Urgency/Emotion scorer aur 6-hour trend slope forecast `main.py` ke `/api/dashboard` aur `/api/analyze` mein connect karo. | **Pehli baar End-to-End Live System chale!** |
| **Week 5: Sellable Features & Evaluation** | **"Export Report (CSV / Printable Brief)"** button add karo (startup founders aur judges ko yeh feature bahut pasand aata hai!). Mobile responsiveness check karo. | Clustering quality check karo (false positives kitne aa rahe hain?), Hinglish test cases (e.g., Hugging Face `COMI-LINGUA` / `Hinglish-dataset`) se accuracy verify karo. | Product demo-ready aur business-ready lage. |
| **Week 6: Deploy & Hackathon / Client Pitch** | Frontend ko **Vercel** par free deploy karo. 3-minute ka crisp demo story prepare karo (Problem → Live Spike → Matrix → Business Value). | Backend ko **Render / Railway** par deploy karo. 3 clean slides banao jo Z-Score, Clustering, aur Hinglish NLP ka math judges ko clearly samjhayein. | **Live URL + Ready Pitch!** |

---

## 3. Git & GitHub Rules (Taaki Code Kabhi Corrupt Na Ho)

Jab dono saath code karoge toh yeh 4 simple rules follow karna:
1. Root `.gitignore` already bana hua hai (`node_modules/`, `.venv/`, `__pycache__/` GitHub par push **mat** karna).
2. `main` branch ko hamesha clean/working rakho.
3. **Alag branches par kaam karo:**
   - Tu kaam kar `feat/frontend-ui` branch par (sirf `frontend/` folder edit karna).
   - Krishna kaam kare `feat/ml-backend` branch par (sirf `backend/` folder edit karna).
4. Week ke end mein dono apni branch `main` mein Pull Request (PR) se merge karo — kyunki folders alag hain, **zero merge conflicts** aayenge!

---

## 4. Is Project se Tum Dono Real Data Science Kya Seekhoge?

Interview aur hackathon judges puchte hain: *"Sirf LLM API call kiya hai ya asli Data Science bhi hai?"* — Yeh 5 concepts tum khud code karoge aur confidently defend kar paoge:

1. **Text Preprocessing & Code-Mixed Normalization:** Regex cleaning, deduplication, aur Hinglish-to-English semantic mapping.
2. **Text Vectorization:** Pehle **TF-IDF** (math samajhne ke liye), phir **Multilingual Embeddings** (`paraphrase-multilingual-MiniLM-L12-v2`).
3. **Unsupervised Learning:** **K-Means** vs **HDBSCAN** (density-based clustering jo noise ignore karta hai aur khud topics dhundhta hai).
4. **Time-Series Anomaly Detection:** Rolling Mean ($\mu$), Standard Deviation ($\sigma$), aur **Z-Score** ($Z = \frac{x - \mu}{\sigma}$). Jab $Z \ge 2.5$, matlab abnormal spike!
5. **Prioritization & Forecasting:** **Frequency × Urgency Matrix** aur linear/exponential momentum slope with confidence range.

---

## 5. Is Project ko Sell Kaise Karein? (3 Practical Ways)

"Everyone ke liye tool" koi nahi kharidta. Sell karne ke liye **ek specific customer** pakdo:

1. **Path 1 — App / SaaS / FinTech Founders ke liye "Bug & Review Radar" (Sabse Fast Paisa — ₹1,500 to ₹4,999/mo):**
   - Har week naye Indian apps ke Play Store updates ke baad bugs aate hain aur unhe late pata chalta hai.
   - **Kaise becho:** Kisi growing Indian app/D2C brand ke Play Store + Reddit reviews Pulse mein daalo, unhe **free 1-page PDF report** bhejo (*"Aapke pichle update ke baad yeh 3 hidden bugs +240% spike ho rahe hain"*). Report dekh kar hi founder demo ya subscription ke liye ready ho jaata hai!
2. **Path 2 — Digital Marketing / PR Agencies:**
   - Agencies Brandwatch ($800+/mo) afford nahi kar paatin. Tum unhe white-label weekly **"Client Issue & Trend Brief"** subscription par de sakte ho.
3. **Path 3 — College / Campus / Civic Pilot:**
   - Apne college ya local civic body ke liye **Student Grievance / Campus Pulse** pilot pitch karo (resume + recommendation + paid pilot chance).

---

## 6. Aaj Ka Immediate Action Plan

- **Tere liye (Frontend):** `frontend/` folder mein `npm run dev` chalao, browser mein dashboard dekho, aur mujhe batao kaunsa React component pehle samajhna ya customize karna hai!
- **Krishna ke liye (Data/ML):** `backend/` mein `.venv` banakar `python pipelines/ingestion.py` run kare aur dekhe ki Google News India RSS se live headlines kaise aati hain.
