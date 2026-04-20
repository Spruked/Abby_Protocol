import base64


class SubstrateClient:
    """
    Stub client for Cochlear 3.0 (voice synthesis) and Vault (encryption).
    Connects to R:/substrate services once they're available.
    """

    async def synthesize_voice(self, text: str, speaker_emb_path, emotion: str = "neutral") -> bytes:
        # Cochlear 3.0 not yet connected
        return b""

    async def encrypt(self, data: str, key_id: str) -> str:
        # Local base64 until Vault is connected
        return base64.b64encode(data.encode()).decode()
