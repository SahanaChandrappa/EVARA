"""Blur the background of Sahana's photo by:
1) downloading the source image,
2) using rembg to produce an alpha mask of the subject,
3) compositing: heavily Gaussian-blurred background + sharp subject on top.
"""
from pathlib import Path
import io
import httpx
from PIL import Image, ImageFilter
from rembg import remove

SRC_URL = "https://customer-assets.emergentagent.com/job_wellness-hub-1604/artifacts/pbn8g76r_52cd911b-3697-4d3e-ae8e-7f3e6ec17e6d.jpeg"
OUT_PATH = Path("/app/frontend/public/team/sahana_blurred.jpg")
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

print("Downloading source…", flush=True)
src_bytes = httpx.get(SRC_URL, timeout=60).content
print(f"  {len(src_bytes)} bytes", flush=True)

orig = Image.open(io.BytesIO(src_bytes)).convert("RGB")
print(f"Original size: {orig.size}", flush=True)

print("Running rembg subject segmentation…", flush=True)
fg_rgba = remove(orig)  # PIL Image RGBA with subject preserved, bg alpha=0
alpha = fg_rgba.split()[-1]

# Soften mask edges so composite looks natural
alpha = alpha.filter(ImageFilter.GaussianBlur(radius=2))

print("Blurring background…", flush=True)
bg_blurred = orig.filter(ImageFilter.GaussianBlur(radius=28))

print("Compositing…", flush=True)
final = Image.composite(orig, bg_blurred, alpha)

final.save(OUT_PATH, "JPEG", quality=88, optimize=True)
print(f"Saved {OUT_PATH} ({OUT_PATH.stat().st_size} bytes)", flush=True)
