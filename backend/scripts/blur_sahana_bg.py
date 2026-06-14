"""One-shot script to blur the background of Sahana's photo using Gemini Nano Banana."""
import asyncio
import os
import base64
import sys
import httpx
from pathlib import Path
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage, ImageContent

ROOT = Path(__file__).parent
load_dotenv(ROOT / ".env")

SRC_URL = "https://customer-assets.emergentagent.com/job_wellness-hub-1604/artifacts/pbn8g76r_52cd911b-3697-4d3e-ae8e-7f3e6ec17e6d.jpeg"
OUT_PATH = Path("/app/frontend/public/team/sahana_blurred.jpg")
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)


async def main() -> int:
    api_key = os.getenv("EMERGENT_LLM_KEY")
    if not api_key:
        print("ERROR: EMERGENT_LLM_KEY missing", flush=True)
        return 1

    print("Downloading source image…", flush=True)
    async with httpx.AsyncClient(timeout=60) as client:
        r = await client.get(SRC_URL)
        r.raise_for_status()
        src_bytes = r.content
    print(f"Downloaded {len(src_bytes)} bytes", flush=True)

    image_b64 = base64.b64encode(src_bytes).decode("utf-8")

    chat = LlmChat(
        api_key=api_key,
        session_id="evara-sahana-blur",
        system_message="You are a photo editor.",
    )
    chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
        modalities=["image", "text"]
    )

    msg = UserMessage(
        text=(
            "Professional portrait re-edit task. KEEP the woman (the subject — her face, glasses, "
            "hair, skin tone, expression, clothing, body, pose) ABSOLUTELY UNCHANGED and IN SHARP "
            "FOCUS. AGGRESSIVELY blur EVERYTHING behind her into a creamy, soft, professional "
            "studio-style background — heavy gaussian / shallow depth-of-field bokeh so individual "
            "background elements (the palm tree, the deck floor, the seating, the columns, the "
            "window) become unrecognisable smooth color tones. The final result must look like a "
            "headshot taken with an 85mm f/1.4 lens. Crop is the same as input. Do not change her "
            "in any way. Return the edited image only."
        ),
        file_contents=[ImageContent(image_b64)],
    )

    print("Calling Gemini Nano Banana…", flush=True)
    text, images = await chat.send_message_multimodal_response(msg)
    print(f"Got text reply (len={len(text or '')}), images={len(images or [])}", flush=True)

    if not images:
        print("ERROR: model returned no images", flush=True)
        print("Text:", (text or "")[:300], flush=True)
        return 2

    out_bytes = base64.b64decode(images[0]["data"])
    OUT_PATH.write_bytes(out_bytes)
    print(f"Saved blurred image to {OUT_PATH} ({len(out_bytes)} bytes)", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
