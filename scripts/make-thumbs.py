#!/usr/bin/env python3
"""Generate small thumbnails for the project-page carousel strip.

The strip renders each gallery image at 72x48 CSS pixels, but was pointing at the
full-size photo. A project page with nine images therefore pulled about 2 MB of
JPEG to paint nine postage stamps. These derivatives are ~4 KB each.

They are committed rather than built on deploy: Vercel's Node image has no
guaranteed Python or Pillow, and a build-time dependency that might vanish is a
worse trade than 1 MB of checked-in files.

Re-run this after adding images to a gallery:
    python3 scripts/make-thumbs.py
"""
import os
import re
import sys

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PUBLIC = os.path.join(ROOT, "public")
OUT_DIR = os.path.join(PUBLIC, "img", "thumbs")

# 2x the 72px display width, so the strip stays sharp on a retina screen.
WIDTH = 144
QUALITY = 72


def referenced_images():
    """Every image experiences.js points at, so we never generate strays."""
    src = os.path.join(ROOT, "src", "data", "experiences.js")
    with open(src, encoding="utf-8") as fh:
        text = fh.read()
    found = re.findall(r'"(/img/[^"]+\.(?:jpg|jpeg|png))"', text)
    return sorted(set(found))


def thumb_name(web_path):
    """/img/foo.jpeg -> foo.jpg   (always JPEG, flattened onto the paper colour)"""
    base = os.path.basename(web_path)
    return os.path.splitext(base)[0] + ".jpg"


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    paths = referenced_images()
    if not paths:
        sys.exit("no images found in src/data/experiences.js — did it move?")

    made = skipped = 0
    before = after = 0
    for web in paths:
        src = os.path.join(PUBLIC, web.lstrip("/"))
        if not os.path.exists(src):
            print("  missing source, skipped: %s" % web)
            skipped += 1
            continue
        dst = os.path.join(OUT_DIR, thumb_name(web))

        im = Image.open(src)
        # draft() lets the JPEG decoder downscale while reading. Much faster and
        # much less memory than decoding a 4000px photo just to shrink it.
        im.draft("RGB", (WIDTH, WIDTH))
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            flat = Image.new("RGB", im.size, (250, 247, 242))  # T.bg
            flat.paste(im, mask=im.split()[-1])
            im = flat
        else:
            im = im.convert("RGB")
        im.thumbnail((WIDTH, WIDTH), Image.LANCZOS)
        im.save(dst, "JPEG", quality=QUALITY, optimize=True, progressive=True)

        before += os.path.getsize(src)
        after += os.path.getsize(dst)
        made += 1

    print("thumbnails: %d written, %d skipped" % (made, skipped))
    print("sources %.1f MB -> thumbs %.1f MB (%.0f%% smaller)"
          % (before / 1048576, after / 1048576, 100 * (1 - after / before) if before else 0))


if __name__ == "__main__":
    main()
