"""Chuyển các frame PNG (ezgif-frame-NNN.png) thành WebP nhẹ hơn cho scrollytelling.

Dùng: python tools/img-processing/frames_to_webp.py [thư_mục] [--width 1600] [--quality 78]
Kết quả: frame-NNN.webp nằm cùng thư mục. PNG gốc được giữ nguyên.
"""
import argparse
from pathlib import Path
from PIL import Image

parser = argparse.ArgumentParser()
parser.add_argument("folder", nargs="?", default="public/assets/frames")
parser.add_argument("--width", type=int, default=1600)
parser.add_argument("--quality", type=int, default=78)
args = parser.parse_args()

folder = Path(args.folder)
total_in = total_out = 0
for src in sorted(folder.glob("ezgif-frame-*.png")):
    dst = folder / src.name.replace("ezgif-frame-", "frame-").replace(".png", ".webp")
    img = Image.open(src).convert("RGB")
    if img.width > args.width:
        img = img.resize((args.width, round(img.height * args.width / img.width)), Image.LANCZOS)
    img.save(dst, "WEBP", quality=args.quality, method=6)
    total_in += src.stat().st_size
    total_out += dst.stat().st_size
print(f"{total_in/1e6:.1f} MB -> {total_out/1e6:.1f} MB")
