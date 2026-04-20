from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal
from datetime import datetime
import hashlib

from core.legacy_engine import BryanSKME

app = FastAPI(title="Abby Protocol — SKME", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

_engine = BryanSKME()


class AskRequest(BaseModel):
    question: str
    abby_age: int = 14
    mode: Literal["normal", "comfort", "strength", "growth"] = "normal"


@app.post("/api/abby/ask")
async def ask_dad(request: AskRequest):
    try:
        response = await _engine.answer_abby(
            request.question,
            request.abby_age,
            request.mode,
        )
        audio_checksum = (
            hashlib.sha256(response["audio_bytes"]).hexdigest()[:16]
            if response["audio_bytes"]
            else None
        )
        return {
            "text": response["text"],
            "provenance": response["provenance"],
            "sources": response["sources"],
            "tone": response["tone"],
            "audio_checksum": audio_checksum,
            "timestamp": response["timestamp"],
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/timeline")
async def get_timeline():
    nodes = _engine.local_graph.get("nodes", [])
    events = [
        {
            "year": n.get("date", "").split("-")[0] if n.get("date") else "Unknown",
            "title": n.get("label", "Untitled"),
            "kind": n.get("category", "life"),
            "description": n.get("content", ""),
            "has_audio": n.get("audio_file") is not None,
        }
        for n in nodes
        if n.get("type") == "milestone"
    ]
    events.sort(key=lambda x: x.get("year", "0"))
    return {"data": events}


@app.get("/api/hear-dad/tracks")
async def get_tracks():
    recordings = _engine.voice_manifest.get("recordings", [])
    tracks = [
        {
            "id": r.get("id"),
            "title": r.get("title", "Untitled Recording"),
            "date": r.get("date", "Unknown"),
            "length": r.get("duration", "0:00"),
            "provenance": "real_recording",
        }
        for r in recordings
    ]
    return {"tracks": tracks}


@app.get("/api/content/{category}")
async def get_content(category: str):
    if category not in {"letters", "family", "strength", "comfort", "marked"}:
        raise HTTPException(status_code=400, detail=f"Unknown category: {category}")

    tag = category

    items = [
        {
            "id": n.get("id"),
            "title": n.get("label"),
            "text": n.get("content", ""),
            "date": n.get("date"),
            "has_audio": n.get("audio_file") is not None,
        }
        for n in _engine.local_graph.get("nodes", [])
        if tag in n.get("tags", [])
    ]
    return {"category": category, "items": items}


@app.get("/api/presence/status")
async def presence_status():
    return {
        "persona": "bryan_spruk",
        "status": "present",
        "version": "2.0.0",
        "memories_indexed": len(_engine.local_graph.get("nodes", [])),
        "substrate_connected": getattr(_engine, "skg", None) is not None,
        "orb_priority": _engine.ORB_PRIORITY,
        "voice_samples": len(_engine.voice_manifest.get("recordings", [])),
        "timestamp": datetime.now().isoformat(),
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001, reload=True)
