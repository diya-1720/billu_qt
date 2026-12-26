"""
Stage 1: Data Ingestion (Free, Legal, Real-Time Sources)
--------------------------------------------------------
Starter helper for fetching Google News India RSS & Reddit public JSON.
Run this directly to test pulling real posts without paying for X/Instagram APIs!
"""

import feedparser
import requests


def fetch_google_news_india(query: str = "water supply OR exam OR traffic", limit: int = 10) -> list[dict]:
    """Fetch free real-time Indian news headlines via Google News RSS."""
    url = (
        "https://news.google.com/rss/search"
        f"?q={requests.utils.quote(query)}&hl=en-IN&gl=IN&ceid=IN:en"
    )
    feed = feedparser.parse(url)
    items = []
    for entry in feed.entries[:limit]:
        items.append(
            {
                "source": "Google News RSS",
                "title": entry.get("title", ""),
                "published": entry.get("published", ""),
                "link": entry.get("link", ""),
            }
        )
    return items


def fetch_reddit_posts(subreddit: str = "india", limit: int = 10) -> list[dict]:
    """Fetch latest posts from a public subreddit via Reddit's .json endpoint."""
    url = f"https://www.reddit.com/r/{subreddit}/new.json?limit={limit}"
    headers = {"User-Agent": "PulseStudentProject/0.1"}
    resp = requests.get(url, headers=headers, timeout=10)
    resp.raise_for_status()
    children = resp.json().get("data", {}).get("children", [])
    return [
        {
            "source": f"Reddit r/{subreddit}",
            "title": c["data"].get("title", ""),
            "text": c["data"].get("selftext", ""),
            "created_utc": c["data"].get("created_utc", 0),
            "score": c["data"].get("score", 0),
        }
        for c in children
    ]


if __name__ == "__main__":
    print("Testing Google News India RSS...")
    news = fetch_google_news_india(limit=3)
    for n in news:
        print("-", n["title"])
