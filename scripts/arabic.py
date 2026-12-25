"""Draws the Arabic chapter names as pixels, into src/arabic.js.

The pixel font (Handjet) joins Arabic letters only in some browsers: its joining rules are not
registered for the Arabic script, so iPhones show the letters apart. Pixels look the same everywhere.
Run again after changing a name in src/content.js:
    pip install fonttools brotli uharfbuzz && python scripts/arabic.py
"""
import io
import re
from pathlib import Path

import uharfbuzz as hb
from fontTools.ttLib import TTFont

HALF = 240  # half a pixel of the font, in font units; dots can sit between two columns

root = Path(__file__).resolve().parent.parent
font = TTFont(root / "node_modules/@fontsource-variable/handjet/files/handjet-arabic-wght-normal.woff2")
font.flavor = None
data = io.BytesIO()
font.save(data)
shaper, glyf = hb.Font(hb.Face(data.getvalue())), font["glyf"]


def pixels(name, x, y):
    if name == "pixel":
        yield round(x / HALF), round(y / HALF)
    elif glyf[name].isComposite():
        for part in glyf[name].components:
            yield from pixels(part.glyphName, x + part.x, y + part.y)


lines = []
for word in re.findall(r"^\s+ar: '(.+?)'", (root / "src/content.js").read_text("utf8"), re.M):
    text = hb.Buffer()
    text.add_str(word)
    text.guess_segment_properties()
    hb.shape(shaper, text)
    x, dots = 0, set()
    for info, pos in zip(text.glyph_infos, text.glyph_positions):
        dots |= set(pixels(font.getGlyphName(info.codepoint), x + pos.x_offset, pos.y_offset))
        x += pos.x_advance
    left, right = min(p[0] for p in dots), max(p[0] for p in dots) + 2
    top, low = max(p[1] for p in dots) + 2, min(p[1] for p in dots)
    path = []
    for row in sorted({p[1] for p in dots}, reverse=True):
        runs = []
        for start in sorted(p[0] for p in dots if p[1] == row):
            if runs and start <= runs[-1][1]:
                runs[-1][1] = start + 2
            else:
                runs.append([start, start + 2])
        path += [f"M{a - left} {top - row - 2}h{b - a}v2h{a - b}z" for a, b in runs]
    lines.append(f"  '{word}': {{ w: {right - left}, h: {top - low}, below: {max(0, -low)}, d: '{''.join(path)}' }},")

(root / "src/arabic.js").write_text(
    "// Made by scripts/arabic.py: the Arabic chapter names, in half pixels. `below` is the part under the line.\n"
    "export const ARABIC = {\n" + "\n".join(lines) + "\n};\n",
    "utf8",
)
