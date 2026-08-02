#!/usr/bin/env python3
"""Normalise sourced press logos so the strip reads as one set.

Drop whatever you can get (SVG or PNG, any size, any colour, any padding) into
content/press-source/ and run:

    python3 scripts/normalize-logos.py

It writes cleaned files to public/img/press/ and prints the entries to paste into
src/data/press.js.

WHY THIS IS NOT JUST "SET THEM ALL TO THE SAME HEIGHT"
Look at the Trusted By strip: Apple sits at 42px, GoPro at 17px. A tall compact
mark and a long thin wordmark set to the same height look nothing alike. What the
eye actually balances is how much ink is on the page, so this script measures the
ink each logo puts down and solves for the height that matches the rest of the set.

WHAT IT DOES
1. Trims transparent or white padding, which every source file has a different
   amount of, and which alone will make a row look ragged.
2. Flattens to a single colour. Press logos arrive in brand colours; the strip is
   monochrome ink at 62% opacity. SVGs get their fills stripped and set to
   currentColor so the page controls them. PNGs become a tinted alpha mask.
3. Measures ink coverage and computes the display height that puts each logo at the
   same visual weight as the others.
"""
import io, os, re, sys, json, math

# Working files live outside public/ so they are not deployed with the site.
SRC = "content/press-source"
OUT = "public/img/press"
RASTER_W = 900          # measurement resolution; not the output size
# Displayed ink area to aim for, in square pixels. Calibrated against the existing
# Trusted By logos: Apple (h42, tall mark) and GoPro (h17, long wordmark) both land
# near 800 once you multiply height squared by aspect by ink coverage, which is why
# they look like they belong together despite a 25px height difference.
TARGET_AREA = 800.0
MIN_H, MAX_H = 14, 44

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow missing: pip install pillow --break-system-packages")

HAS_CAIRO = True
try:
    import cairosvg
except ImportError:
    HAS_CAIRO = False


def strip_svg_colour(svg: str) -> str:
    """Remove baked-in colour so the page can set it. Gradients and images cannot
    be flattened this way, so they are reported rather than silently mangled."""
    warn = []
    if re.search(r"<(linearGradient|radialGradient|image)\b", svg):
        warn.append("contains a gradient or embedded image; needs manual flattening")
    svg = re.sub(r'\s(fill|stroke)="(?!none)[^"]*"', r' \1="currentColor"', svg)
    svg = re.sub(r'(fill|stroke)\s*:\s*(?!none)[^;"}]+', r'\1:currentColor', svg)
    if "currentColor" not in svg:
        svg = svg.replace("<svg", '<svg fill="currentColor"', 1)
    return svg, warn


def raster(path):
    """Return an RGBA image of the source at a known width."""
    if path.lower().endswith(".svg"):
        if not HAS_CAIRO:
            return None
        png = cairosvg.svg2png(url=path, output_width=RASTER_W)
        return Image.open(io.BytesIO(png)).convert("RGBA")
    im = Image.open(path).convert("RGBA")
    if im.width != RASTER_W:
        im = im.resize((RASTER_W, max(1, round(im.height * RASTER_W / im.width))))
    return im


def ink_bbox(im):
    """Bounding box and ink fraction. Treats near-white on opaque images as
    background, since plenty of sourced logos are JPEG-style with a white plate."""
    px = im.load()
    w, h = im.size
    xs, ys, ink = [], [], 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            solid = a > 40 and not (r > 235 and g > 235 and b > 235)
            if solid:
                ink += 1
                xs.append(x); ys.append(y)
    if not xs:
        return None, 0.0
    return (min(xs), min(ys), max(xs) + 1, max(ys) + 1), ink / float(w * h)


def process(fname):
    path = os.path.join(SRC, fname)
    stem = re.sub(r"[^a-z0-9]+", "-", os.path.splitext(fname)[0].lower()).strip("-")
    im = raster(path)
    if im is None:
        return {"name": stem, "error": "SVG rasteriser unavailable; install cairosvg"}

    box, _ = ink_bbox(im)
    if not box:
        return {"name": stem, "error": "no visible content found"}

    cropped = im.crop(box)
    _, ink_frac = ink_bbox(cropped)
    cw, ch = cropped.size
    aspect = cw / float(ch)

    # At display height H the logo occupies H*H*aspect px, of which ink_frac is ink.
    # Solve H*H*aspect*ink_frac = TARGET_AREA.
    height = math.sqrt(TARGET_AREA / max(aspect * ink_frac, 0.01))
    height = max(MIN_H, min(MAX_H, round(height)))

    warn = []
    if fname.lower().endswith(".svg"):
        svg = io.open(path, encoding="utf-8").read()
        svg, warn = strip_svg_colour(svg)
        outname = stem + ".svg"
        io.open(os.path.join(OUT, outname), "w", encoding="utf-8").write(svg)
    else:
        # Two kinds of source file need opposite treatment, and getting this wrong
        # is what turns a knockout logo into a solid block:
        #
        #  - Transparent PNG (Vice, Billboard, LA Times): the artwork IS the opaque
        #    region, whatever colour it is. Use alpha as the mask and ignore colour.
        #  - Flat rectangle (Pollstar on white, Sightline on pink): there is no
        #    transparency to read, so the background is whatever fills the corners
        #    and the ink is everything far away from it. On Sightline that correctly
        #    picks the white lettering rather than the pink plate.
        cp = cropped.load()
        w, h = cropped.size

        # Both of these must be read from the ORIGINAL image, not the crop.
        # The crop is tight to the artwork, so its corners sit inside letterforms
        # and sampling them picks the ink as the background, inverting the logo.
        ow, oh = im.size
        op = im.load()
        samp = [(x, y) for y in range(0, oh, 3) for x in range(0, ow, 3)]
        soft = sum(1 for x, y in samp if op[x, y][3] < 250)
        # A rounded-corner badge is ~15% transparent but is not a cut-out logo, so
        # the threshold has to sit well above that.
        has_alpha = soft > len(samp) * 0.40

        mask = Image.new("L", cropped.size)
        mp = mask.load()
        if has_alpha:
            # Alpha alone gives the silhouette, which loses any knockout detail
            # drawn in white INSIDE the artwork. Reddit's Snoo is the case in point:
            # its face is opaque white on opaque orange, so a pure alpha mask turns
            # the mascot into a featureless blob. Near-white opaque pixels are
            # therefore treated as holes.
            keep = 0
            for y in range(h):
                for x in range(w):
                    r, g, b, a = cp[x, y]
                    lum = (r + g + b) / 3.0
                    v = int(a * max(0.0, min(1.0, (240.0 - lum) / 40.0)))
                    mp[x, y] = v
                    if v > 128:
                        keep += 1
            # Guard: a logo that is genuinely white artwork on transparency would be
            # erased entirely by that rule, so fall back if almost nothing survives.
            opaque = sum(1 for y in range(0, h, 3) for x in range(0, w, 3)
                         if cp[x, y][3] > 200) * 9
            if opaque and keep < opaque * 0.25:
                for y in range(h):
                    for x in range(w):
                        mp[x, y] = cp[x, y][3]
                warn.append("mostly light artwork; kept the full silhouette")
        else:
            # Only opaque corners carry background colour. A rounded badge has
            # transparent corners, and averaging those in drags the reference toward
            # black, at which point every pixel looks "far from background" and the
            # whole logo floods to solid.
            corners = [op[0, 0], op[ow - 1, 0], op[0, oh - 1], op[ow - 1, oh - 1]]
            corners = [c for c in corners if c[3] > 200] or corners
            n = float(len(corners))
            br = sum(c[0] for c in corners) / n
            bg = sum(c[1] for c in corners) / n
            bb = sum(c[2] for c in corners) / n
            for y in range(h):
                for x in range(w):
                    r, g, b, a = cp[x, y]
                    dist = ((r - br) ** 2 + (g - bg) ** 2 + (b - bb) ** 2) ** 0.5
                    # Dead zone before ink starts. Without it, near-white pixels
                    # pick up 20-30% ink, which fills in knockout detail: Reddit's
                    # Snoo loses its face and becomes a featureless blob.
                    mp[x, y] = max(0, min(255, int((dist - 45) / 55.0 * 255)))
            warn.append("flat background detected; ink taken as everything unlike the corners")

        flat = Image.new("RGBA", cropped.size, (33, 30, 25, 0))
        flat.putalpha(mask)
        # 3x this logo's own display height, not 3x the tallest possible one.
        # Retina-sharp with nothing wasted: a 16px wordmark does not need a 132px file.
        target_h = height * 3
        flat = flat.resize((max(1, round(target_h * aspect)), target_h), Image.LANCZOS)
        outname = stem + ".png"
        flat.save(os.path.join(OUT, outname))
        warn.append("raster source: an SVG from the outlet would look sharper")

    return {"name": stem, "file": "/img/press/" + outname,
            "height": height, "aspect": round(aspect, 2), "warn": warn}


def main():
    if not os.path.isdir(SRC):
        os.makedirs(SRC, exist_ok=True)
        print("Created %s. Put the logo files in there and run this again." % SRC)
        return
    files = [f for f in sorted(os.listdir(SRC))
             if f.lower().endswith((".svg", ".png", ".jpg", ".jpeg", ".webp"))]
    if not files:
        print("No logo files in %s yet." % SRC)
        return

    results = [process(f) for f in files]
    ok = [r for r in results if "error" not in r]

    print("\nProcessed %d file(s).\n" % len(results))
    for r in results:
        if "error" in r:
            print("  FAILED  %-22s %s" % (r["name"], r["error"]))
        else:
            print("  ok      %-22s h=%-3d aspect=%s" % (r["name"], r["height"], r["aspect"]))
            for w in r.get("warn", []):
                print("          note: %s" % w)

    if ok:
        print("\nPaste into src/data/press.js, matching each to its entry:\n")
        for r in ok:
            print('  logo: "%s", logoHeight: %d,' % (r["file"], r["height"]))
        print("\nHeights are a starting point from ink coverage, not gospel. Eyeball the")
        print("row and nudge any that sit heavy or light.")


if __name__ == "__main__":
    main()
