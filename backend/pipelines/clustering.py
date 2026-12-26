"""
Stage 4: Unsupervised Topic Clustering (Zero-Keyword Discovery!)
----------------------------------------------------------------
Starter implementation using TF-IDF + KMeans (zero heavy GPU downloads needed).
In Phase 2, upgrade TfidfVectorizer -> SentenceTransformer('paraphrase-multilingual-MiniLM-L12-v2')
and KMeans -> HDBSCAN so the number of clusters is discovered automatically!
"""

from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import TfidfVectorizer

from pipelines.hinglish_cleaner import normalize_hinglish


def cluster_posts(raw_posts: list[str], n_clusters: int = 3) -> list[dict]:
    if len(raw_posts) < n_clusters:
        return [{"cluster_id": 0, "keywords": [], "posts": raw_posts}]

    cleaned = [normalize_hinglish(p) for p in raw_posts]
    vectorizer = TfidfVectorizer(stop_words="english", max_features=500)
    matrix = vectorizer.fit_transform(cleaned)

    model = KMeans(n_clusters=n_clusters, random_state=42, n_init="auto")
    labels = model.fit_predict(matrix)
    terms = vectorizer.get_feature_names_out()

    clusters = []
    for cid in range(n_clusters):
        indices = [i for i, lbl in enumerate(labels) if lbl == cid]
        centroid = model.cluster_centers_[cid]
        top_term_idx = centroid.argsort()[-5:][::-1]
        clusters.append(
            {
                "cluster_id": cid,
                "keywords": [terms[i] for i in top_term_idx],
                "posts": [raw_posts[i] for i in indices],
            }
        )
    return clusters
