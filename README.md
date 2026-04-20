# Abby Protocol

A digital legacy system — Bryan Anthony Spruk built this for his daughter Abby. She can ask him questions, hear his voice, and find the things he wanted her to have after he was gone.

## Architecture

```
frontend/           React (Vite) — single App.jsx, port 5173
backend/            FastAPI — port 8001, Claude Sonnet 4.6 powered
  core/
    legacy_engine.py    BryanSKME — substrate + Claude answering as Bryan
  memory_skg/
    bryan_graph.json    25 nodes: timeline, letters, family, strength, comfort
  seed_vault/
    biography/          personality_profile.json
    values/             core_values.json (7 values)
    voice_corpus/       voice_manifest.json (track stubs)
ORB_X/              PySide6 desktop shell — UCM Core-4 cognition engine
```

**Substrate** (`R:/substrate/spruk_legacy_orb/`) — when present, replaces local seed data with the real identity/memory/persistence layer. ORB-X is priority rank 2 (rank 1 = Desktop Orb, Bryan's primary assistant).

## API Surface

```
POST /api/abby/ask          BryanSKME answers as Bryan (Claude-powered)
GET  /api/timeline          Milestone nodes from local SKG
GET  /api/hear-dad/tracks   Voice manifest tracks
GET  /api/content/{cat}     letters | family | strength | comfort | marked
GET  /api/presence/status   Engine health + substrate connection state
```

## Running

**Backend** (port 8001):
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

**Frontend** (port 5173, proxies `/api` → `localhost:8001`):
```bash
cd frontend
npm install
npm run dev
```

**ORB_X desktop shell** (requires PySide6):
```bash
cd ORB_X
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

## Environment

Set `ANTHROPIC_API_KEY` before starting the backend. Without it, the engine falls back to local keyword matching.

Substrate at `R:/substrate/spruk_legacy_orb/` is optional. Without it, the engine uses the local `seed_vault/` and `memory_skg/` data.
