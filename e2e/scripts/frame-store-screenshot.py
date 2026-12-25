#!/usr/bin/env python3
"""Puts a screenshot on the branded background with its title, for Google Play.

Usage: frame-store-screenshot.py <device set> <screenshot name> <input png> <output jpg>
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageStat

ROOT_DIR = Path(__file__).resolve().parents[2]
BACKGROUNDS_DIR = ROOT_DIR / "e2e/maestro/store-screenshots/backgrounds"
FONT = ROOT_DIR / "docs/whats-new-2026/video/fonts/rubik-latin-700-normal.woff2"

TITLES = {
    "01-home": "Collect field data,\neven offline",
    "02-form": "Forms that match\nyour own survey",
    "03-navigate": "Find your way\nto every plot",
    "04-code-images": "Choose the right class\nfrom photos",
    "05-species-images": "Identify species with\nreference photos",
    "06-records-map": "See all your records\non the map",
    "07-geo-polygon": "Draw boundaries\non satellite images",
    "08-offline-map": "Download maps\nto use offline",
    "09-table": "Record every tree\nin a clear table",
    "10-dark-mode": "Comfortable to read\nin dark mode",
}
MAP_SHOTS = ("06-records-map", "07-geo-polygon", "08-offline-map")
# expected width, height of the capture; height of the title; width of the capture in the image; font size; corner radius
SETS = {
    "phone": ((1080, 1800), 310, 940, 66, 38),
    "tablet-7-inch": ((1200, 1920), 430, 1260, 88, 25),
    "tablet-10-inch": ((2560, 1320), 250, 2180, 88, 44),
}


def is_map_blank(capture):
    width, height = capture.size
    center = capture.crop((width // 10, height * 2 // 5, width * 4 // 5, height * 7 // 10))
    return max(ImageStat.Stat(center).stddev) < 3


def main():
    set_name, name, input_file, output_file = sys.argv[1:5]
    input_size, title_height, width, font_size, radius = SETS[set_name]
    image = Image.open(BACKGROUNDS_DIR / f"{set_name}.jpg").convert("RGB")
    capture = Image.open(input_file).convert("RGB")
    if capture.size != input_size:
        sys.exit(f"{input_file} is {capture.size}, expected {input_size}")

    if name in MAP_SHOTS and is_map_blank(capture):
        sys.exit(f"{input_file}: the map is blank, check GOOGLE_MAPS_API_KEY_ANDROID and the connection")

    title = TITLES[name]
    if image.width > image.height:
        title = title.replace("\n", " ")
    font = ImageFont.truetype(str(FONT), font_size)
    ImageDraw.Draw(image).multiline_text(
        (image.width / 2, title_height / 2), title, font=font, fill="white", anchor="mm", align="center", spacing=font_size * 0.2
    )

    capture = capture.resize((width, round(capture.height * width / capture.width)), Image.LANCZOS)
    position = ((image.width - width) // 2, title_height)
    box = (*position, position[0] + width, position[1] + capture.height)

    shadow = Image.new("L", image.size, 0)
    ImageDraw.Draw(shadow).rounded_rectangle([box[0], box[1] + radius // 2, box[2], box[3] + radius // 2], radius, fill=115)
    image.paste((4, 24, 36), mask=shadow.filter(ImageFilter.GaussianBlur(radius * 0.8)))

    mask = Image.new("L", (capture.width * 2, capture.height * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, mask.width - 1, mask.height - 1], radius * 2, fill=255)
    image.paste(capture, position, mask.resize(capture.size, Image.LANCZOS))

    output = Path(output_file)
    output.parent.mkdir(parents=True, exist_ok=True)
    image.save(output, quality=93, subsampling=0)
    print(f"OK: {output}")


if __name__ == "__main__":
    main()
