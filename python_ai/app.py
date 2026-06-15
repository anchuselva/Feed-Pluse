"""Local, dependency-free NLP service for FeedPulse."""

from collections import Counter
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import re

CATEGORIES = {
    "Bug": ("bug", "error", "crash", "broken", "fails", "failed", "not working", "issue"),
    "Feature Request": ("feature", "add", "wish", "would like", "need", "support", "allow"),
    "Improvement": ("improve", "better", "faster", "optimize", "upgrade", "simplify", "enhance"),
}
POSITIVE = {"great", "love", "excellent", "amazing", "helpful", "easy", "fast", "good"}
NEGATIVE = {"bad", "broken", "crash", "error", "slow", "frustrating", "difficult", "failed", "urgent"}
URGENT = {"urgent", "critical", "blocking", "blocked", "security", "payment", "data loss", "crash"}
STOP_WORDS = {
    "about", "after", "again", "also", "because", "being", "could", "from", "have", "into",
    "just", "more", "please", "should", "that", "their", "there", "these", "they", "this",
    "very", "want", "when", "where", "which", "with", "would", "your",
}


def tokens(text):
    return re.findall(r"[a-z][a-z0-9-]{2,}", text.lower())


def analyze(title, description):
    combined = f"{title}. {description}".strip()
    lower = combined.lower()
    words = tokens(combined)

    category_scores = {
        category: sum(2 if phrase in lower else 0 for phrase in phrases)
        for category, phrases in CATEGORIES.items()
    }
    category = max(category_scores, key=category_scores.get)
    if category_scores[category] == 0:
        category = "Other"

    sentiment_score = sum(word in POSITIVE for word in words) - sum(word in NEGATIVE for word in words)
    sentiment = "Positive" if sentiment_score > 0 else "Negative" if sentiment_score < 0 else "Neutral"

    urgency_hits = sum(phrase in lower for phrase in URGENT)
    priority = 4 + urgency_hits * 2 + (2 if category == "Bug" else 0) + (1 if sentiment == "Negative" else 0)
    priority = max(1, min(10, priority))

    candidates = [word for word in words if word not in STOP_WORDS and len(word) > 3]
    tags = [word for word, _ in Counter(candidates).most_common(5)] or ["feedback"]

    sentences = [item.strip() for item in re.split(r"[.!?]+", description) if item.strip()]
    summary = ". ".join(sentences[:2])[:220].strip()
    if summary and not summary.endswith("."):
        summary += "."

    suggestions = []
    if len(description) < 80:
        suggestions.append("Add more detail about what happened and what you expected.")
    if not any(word in lower for word in ("when", "after", "before", "steps", "click", "open")):
        suggestions.append("Describe the steps or situation that triggers this feedback.")
    if category == "Bug" and not any(word in lower for word in ("expected", "instead", "should")):
        suggestions.append("Explain the expected result and the actual result.")
    if not any(word in lower for word in ("user", "customer", "team", "business", "work")):
        suggestions.append("Mention who is affected and why this matters.")

    confidence = min(0.97, 0.58 + max(category_scores.values()) * 0.05 + min(len(words), 80) * 0.003)
    return {
        "category": category,
        "sentiment": sentiment,
        "priority_score": priority,
        "summary": summary or description[:220],
        "tags": tags,
        "suggestions": suggestions[:3],
        "confidence": round(confidence, 2),
        "ai_processed": True,
        "engine": "python-local-nlp",
    }


class Handler(BaseHTTPRequestHandler):
    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            self.send_json(200, {"status": "ok", "engine": "python-local-nlp"})
        else:
            self.send_json(404, {"error": "Not found"})

    def do_POST(self):
        if self.path != "/analyze":
            return self.send_json(404, {"error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length) or "{}")
            title = str(payload.get("title", "")).strip()
            description = str(payload.get("description", "")).strip()
            if not title or len(description) < 20:
                return self.send_json(400, {"error": "Title and a 20-character description are required"})
            self.send_json(200, analyze(title, description))
        except (ValueError, json.JSONDecodeError) as error:
            self.send_json(400, {"error": str(error)})

    def log_message(self, format_string, *args):
        print(f"[FeedPulse AI] {format_string % args}")


if __name__ == "__main__":
    port = int(os.getenv("AI_PORT", "8000"))
    print(f"FeedPulse Python AI listening on http://127.0.0.1:{port}")
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()
