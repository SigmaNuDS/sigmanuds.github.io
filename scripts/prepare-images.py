#!/usr/bin/env python3
"""Prepare responsive assets without cropping or upscaling chapter photographs.

Requires Pillow. Run from any directory:
    python scripts/prepare-images.py --manifest path/to/optimized-images.json

Original files stay untouched. The optional manifest records source hashes,
dimensions, byte counts and every verified output. It is also printed to stdout.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "images" / "optimized"


def relative(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def prepare(src: str, widths: tuple[int, ...], quality: int, fmt: str = "WEBP") -> dict:
    source = ROOT / src
    original_hash = sha256(source)
    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened)
        image.load()
        image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
        original_width, original_height = image.size
        icc = opened.info.get("icc_profile")
    variants = []
    # A requested width larger than the source produces its native width once.
    for width in sorted({min(target, original_width) for target in widths}):
        height = round(original_height * width / original_width)
        resized = image.resize((width, height), Image.Resampling.LANCZOS)
        extension = "png" if fmt == "PNG" else "webp"
        destination = OUTPUT / f"{source.stem}-{width}.{extension}"
        options = {"icc_profile": icc} if icc else {}
        if fmt == "PNG":
            options.update(optimize=True)
        else:
            options.update(quality=quality, method=6)
        resized.save(destination, format=fmt, **options)
        with Image.open(destination) as check:
            check.load()
            assert check.size == (width, height), destination
            assert check.format == fmt, destination
        variants.append({
            "path": relative(destination), "width": width, "height": height,
            "bytes": destination.stat().st_size,
        })
    assert sha256(source) == original_hash, f"Original changed: {source}"
    return {
        "src": src, "originalWidth": original_width,
        "originalHeight": original_height, "originalBytes": source.stat().st_size,
        "originalSha256": original_hash, "format": fmt,
        "quality": quality if fmt == "WEBP" else None, "variants": variants,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", type=Path)
    args = parser.parse_args()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    specs = [
        ("images/formal26.jpeg", (480, 960, 1440), 86),
        ("images/chapter-cookout.webp", (640, 1200), 85),
        ("images/chapter-quad-return.webp", (640, 1200), 85),
        ("images/carnival2026.jpg", (640, 1200), 86),
        ("images/props/chapter-letters.png", (320, 640), 87),
        ("images/props/house-neon-sign.png", (320, 640), 87),
    ]
    # Recent chapter photographs supplied through the shared photo albums.
    # Keep the full originals and frames; never upscale a smaller source.
    for source in sorted((ROOT / "images").glob("chapter-202[56]-*")):
        if source.is_file() and source.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
            specs.append((relative(source), (480, 960, 1440), 86))
    for source in sorted((ROOT / "images" / "officers").glob("*.png")):
        specs.append((relative(source), (480, 768), 86))
    template = (ROOT / "build-pages.mjs").read_text(encoding="utf-8")
    for name in ("alumswithfood.jpg", "alumswithfood_2.jpg"):
        if name in template:
            specs.append((f"images/{name}", (640, 1200), 86))
    entries = [prepare(*spec) for spec in specs]
    bcg = ROOT / "images" / "companies" / "bcg.png"
    if bcg.exists():
        with Image.open(bcg) as logo:
            oversized = logo.width > 1500
        if oversized:
            entries.append(prepare(relative(bcg), (640,), 100, "PNG"))
    robot_logo = ROOT / "images" / "companies" / "one-robot.png"
    if robot_logo.exists():
        entries.append(prepare(relative(robot_logo), (320,), 100, "PNG"))
    original_bytes = sum(entry["originalBytes"] for entry in entries)
    variant_bytes = sum(v["bytes"] for entry in entries for v in entry["variants"])
    largest_bytes = sum(entry["variants"][-1]["bytes"] for entry in entries)
    report = {
        "entries": entries,
        "summary": {
            "originalBytes": original_bytes,
            "allVariantBytes": variant_bytes,
            "allVariantsBytesSaved": original_bytes - variant_bytes,
            "largestVariantBytes": largest_bytes,
            "largestVariantsBytesSaved": original_bytes - largest_bytes,
        },
    }
    report["natural"] = {}
    for folder in (ROOT / "images", ROOT / "images/officers", ROOT / "images/archive", ROOT / "images/companies"):
        for source in folder.glob("*"):
            if source.is_file() and source.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"):
                with Image.open(source) as image:
                    report["natural"][relative(source)] = list(image.size)
    text = json.dumps(report, indent=2) + "\n"
    (OUTPUT / "manifest.json").write_text(text, encoding="utf-8")
    if args.manifest:
        args.manifest.parent.mkdir(parents=True, exist_ok=True)
        args.manifest.write_text(text, encoding="utf-8")
    print(text, end="")


if __name__ == "__main__":
    main()
