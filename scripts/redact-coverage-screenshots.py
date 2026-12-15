"""Crop and irreversibly redact the documented Chrome captures; never alter results."""

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("private_input", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    mr = Image.open(args.private_input / "mr-raw.jpg").convert("RGB")
    web = Image.open(args.private_input / "web-raw.jpg").convert("RGB")
    if mr.size != (2552, 1247) or web.size != (2552, 1303):
        parser.error("Capture geometry changed. Review all crops and masks before exporting.")
    args.output.mkdir(parents=True, exist_ok=True)
    font = ImageFont.load_default(size=18)

    # Only the actual GitLab line gutter survives; all source text is opaque.
    mr = mr.crop((762, 595, 1062, 1172))
    draw = ImageDraw.Draw(mr)
    draw.rectangle((116, 0, 300, 577), fill="#e5e7eb")
    draw.text((135, 250), "Source code", fill="#475569", font=font)
    draw.text((135, 275), "redacted", fill="#475569", font=font)
    mr.save(args.output / "ios-gitlab-lines.webp", lossless=True)

    # Preserve the measured summary and state/source columns. Remove identities,
    # dates, repository paths and every source character. No blur is reversible.
    web = web.crop((0, 0, 2552, 850))
    draw = ImageDraw.Draw(web)
    for box in [(140, 44, 620, 68), (2140, 44, 2552, 68),
                (40, 285, 2250, 329), (40, 340, 620, 850),
                (942, 340, 2552, 850)]:
        draw.rectangle(box, fill="#252b36")
    draw.text((60, 460), "Repository paths redacted", fill="#b8c0ce", font=font)
    draw.text((990, 560), "Source code redacted", fill="#b8c0ce", font=font)
    # A close crop keeps real state and provenance labels readable on phones.
    web.crop((640, 340, 942, 845)).save(
        args.output / "ios-web-evidence.webp", lossless=True)
    web.resize((1532, 510), Image.Resampling.LANCZOS).save(
        args.output / "ios-web-report.webp", quality=88, method=6)


if __name__ == "__main__":
    main()
