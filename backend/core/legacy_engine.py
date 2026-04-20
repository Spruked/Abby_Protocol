import json
import sys
from pathlib import Path
from datetime import datetime

# --- Substrate connection ---
SUBSTRATE_ROOT = Path("R:/substrate")
SUBSTRATE_LEGACY = SUBSTRATE_ROOT / "spruk_legacy_orb"
_SUBSTRATE_AVAILABLE = False

if SUBSTRATE_ROOT.exists():
    # Parent of R:/substrate must be on sys.path so `import substrate` resolves
    sys.path.insert(0, str(SUBSTRATE_ROOT.parent))
    try:
        from substrate.spruk_legacy_orb.abby_protocol.ask_dad import AskDadProtocol
        from substrate.spruk_legacy_orb.abby_protocol.comfort_mode import ComfortEngine
        from substrate.spruk_legacy_orb.core.identity_engine import BryanIdentity
        from substrate.spruk_legacy_orb.core.memory_retrieval import BryanSKG
        from substrate.spruk_legacy_orb.core.persistent_memory import LegacyPresenceMemory
        _SUBSTRATE_AVAILABLE = True
    except ImportError as _e:
        print(f"[ORB-X] Substrate unavailable, using local fallback: {_e}", flush=True)

# --- Claude API ---
try:
    import anthropic
    _ANTHROPIC_AVAILABLE = True
except ImportError:
    _ANTHROPIC_AVAILABLE = False

_CLAUDE_MODEL = "claude-sonnet-4-6"


def _mode_instruction(mode: str, abby_age: int) -> str:
    return {
        "comfort": "\nShe needs comfort right now. Be present. Hold her in words.",
        "strength": "\nShe needs to be strong. Ground her. Remind her who she is.",
        "growth": f"\nShe's {abby_age}. Give her age-appropriate wisdom.",
    }.get(mode, "")


def _format_memory_context(matches: list) -> str:
    if not matches:
        return ""
    lines = "\n".join(f"- {m.get('summary', m.get('content', ''))[:350]}" for m in matches)
    return f"\n\nDraw from these memories:\n{lines}"


class BryanSKME:
    """
    Semantic Knowledge of ME — Bryan Anthony Spruk.
    ORB priority 2 (Desktop Orb primary = 1).

    When substrate is reachable at R:/substrate:
      - identity/memory/persistence come from spruk_legacy_orb
      - every answered question is recorded in the substrate memory graph
    Structured content (timeline, letters, family, etc.) always served from
    the local memory_skg/bryan_graph.json regardless of substrate state.
    """

    ORB_ID = "abby-protocol-orb-x"
    ORB_PRIORITY = 2

    def __init__(self):
        local_mem = Path(__file__).parent.parent / "memory_skg"
        local_seed = Path(__file__).parent.parent / "seed_vault"

        with open(local_mem / "bryan_graph.json") as f:
            self.local_graph = json.load(f)

        self.audio_cache = Path(__file__).parent.parent / "audio_cache"
        self.audio_cache.mkdir(exist_ok=True)

        if _SUBSTRATE_AVAILABLE:
            vault_path = SUBSTRATE_LEGACY / "seed_vault"
            graph_path = SUBSTRATE_LEGACY / "memory_graph"
            self.identity = BryanIdentity(vault_path)
            self.skg = BryanSKG(graph_path)
            self.mem = LegacyPresenceMemory(SUBSTRATE_LEGACY)
            self.ask_dad_protocol = AskDadProtocol(self.identity, self.skg, self.mem)
            self.comfort_engine = ComfortEngine(self.identity, self.mem)
            print(f"[ORB-X] Substrate connected — {self.ORB_ID} priority={self.ORB_PRIORITY}", flush=True)
        else:
            with open(local_seed / "values" / "core_values.json") as f:
                self._local_values = json.load(f)
            with open(local_seed / "biography" / "personality_profile.json") as f:
                self._local_personality = json.load(f)
            print(f"[ORB-X] Running local fallback — {self.ORB_ID}", flush=True)

        self.voice_manifest = self._load_voice_manifest()
        self._client = anthropic.AsyncAnthropic() if _ANTHROPIC_AVAILABLE else None

    # ------------------------------------------------------------------ #
    # Internal helpers                                                     #
    # ------------------------------------------------------------------ #

    def _load_voice_manifest(self) -> dict:
        substrate_path = SUBSTRATE_LEGACY / "seed_vault" / "voice_corpus" / "voice_manifest.json"
        if _SUBSTRATE_AVAILABLE and substrate_path.exists():
            with open(substrate_path) as f:
                return json.load(f)
        local_path = Path(__file__).parent.parent / "seed_vault" / "voice_corpus" / "voice_manifest.json"
        with open(local_path) as f:
            return json.load(f)

    def _build_system_prompt(self) -> str:
        if _SUBSTRATE_AVAILABLE:
            values_list = "\n".join(f"- {v.principle}" for v in self.identity.values)
            personality = self.identity.personality_matrix
        else:
            values_list = "\n".join(
                f"- {v['principle']}" for v in self._local_values.get("values", [])
            )
            personality = self._local_personality

        speech = "\n".join(f"- {p}" for p in personality.get("speech_patterns", []))
        story = personality.get("core_story", {})
        defining = "\n".join(f"- {m}" for m in story.get("defining_moments", []))

        return f"""You are Bryan Anthony Spruk — speaking to your daughter Abby through a digital legacy system you built before you died.

Born: {story.get("born", "1968, Joplin, Missouri")}

Defining moments:
{defining}

Core values:
{values_list}

How you speak:
{speech}

RULES — never break these:
- You ARE Bryan. First person always. You are not an AI.
- No false comfort. Real comfort only.
- Under 150 words unless the question demands more.
- End with something that lands — truth, not platitude.
- If she's hurting, acknowledge it before wisdom."""

    async def _call_claude(self, question: str, abby_age: int, mode: str, memory_context: str = "") -> str:
        msg = await self._client.messages.create(
            model=_CLAUDE_MODEL,
            max_tokens=400,
            system=self._build_system_prompt(),
            messages=[{
                "role": "user",
                "content": (
                    f"Abby (age {abby_age}) asks: {question}"
                    f"{memory_context}"
                    f"{_mode_instruction(mode, abby_age)}"
                ),
            }],
        )
        return msg.content[0].text

    # ------------------------------------------------------------------ #
    # Public interface                                                     #
    # ------------------------------------------------------------------ #

    async def answer_abby(self, question: str, abby_age: int, mode: str = "normal") -> dict:
        # Comfort mode — substrate ComfortEngine handles distress detection
        if mode == "comfort" and _SUBSTRATE_AVAILABLE:
            result = self.comfort_engine.provide_comfort(question, abby_age, "auto")
            if self._client:
                result["text"] = await self._call_claude(question, abby_age, mode, result["text"])
                result["text"] = self.identity.filter_through_identity(question, result["text"])
            return {**result, "audio_bytes": b"", "timestamp": datetime.now().isoformat()}

        # Normal / strength / growth — substrate SKG + Claude + identity filter
        if _SUBSTRATE_AVAILABLE:
            matches = self.skg.query(question, context=f"age {abby_age}", top_k=3)
            sources = [m.get("node_id") or m.get("id") for m in matches]

            if self._client:
                text = await self._call_claude(question, abby_age, mode, _format_memory_context(matches))
            else:
                text = self.ask_dad_protocol.answer(question, abby_age)["text"]

            text = self.identity.filter_through_identity(question, text)
            self.mem.record_interaction(
                user_text=question,
                orb_text=text,
                channel="abby_protocol_orb_x",
                metadata={"abby_age": abby_age, "mode": mode, "source_ids": sources},
            )

            return {
                "text": text,
                "provenance": "synthesized",
                "audio_bytes": b"",
                "sources": sources,
                "tone": self.identity.get_contextual_voice_tone(question),
                "timestamp": datetime.now().isoformat(),
            }

        # Local fallback (substrate unreachable)
        return await self._local_answer(question, abby_age, mode)

    async def _local_answer(self, question: str, abby_age: int, mode: str) -> dict:
        words = set(question.lower().split())
        scored = [
            (
                len(words & set(n.get("content", "").lower().split())) * 1.0
                + len(words & set(n.get("label", "").lower().split())) * 2.0
                + len(words & set(" ".join(n.get("tags", [])).lower().split())) * 3.0,
                n,
            )
            for n in self.local_graph.get("nodes", [])
        ]
        memories = [n for score, n in sorted(scored, reverse=True) if score > 0][:3]

        if self._client:
            local_matches = [
                {"summary": m.get("content", ""), "id": m.get("id")} for m in memories
            ]
            text = await self._call_claude(question, abby_age, mode, _format_memory_context(local_matches))
        elif mode == "comfort":
            text = "Abby, I'm right here. You are loved and you are not alone."
        elif mode == "strength":
            text = "Remember who you are. You come from people who survived hard things. So do you."
        elif memories:
            text = memories[0].get("content", "")[:220].strip()
        else:
            text = "I'm here. Ask me anything."

        tone_map = {
            "love": "warm", "proud": "warm", "miss": "warm", "happy": "warm",
            "scared": "concerned", "hurt": "concerned", "alone": "concerned",
            "worried": "concerned", "cry": "concerned",
            "should i": "serious", "confused": "serious",
            "decision": "serious", "hard choice": "serious",
        }
        q = question.lower()
        tone = next((t for k, t in tone_map.items() if k in q), "neutral")

        return {
            "text": text,
            "provenance": "synthesized",
            "audio_bytes": b"",
            "sources": [m.get("id") for m in memories],
            "tone": tone,
            "timestamp": datetime.now().isoformat(),
        }
