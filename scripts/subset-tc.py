"""Rebuild the optional Noto Serif TC subset after editing Traditional Chinese text."""
from argparse import ArgumentParser
from pathlib import Path
from tempfile import TemporaryDirectory

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

src = Path(__file__).resolve().parents[1] / "src"
parser = ArgumentParser(description=__doc__)
parser.add_argument("font", type=Path, help="Path to NotoSerifTC[wght].ttf")
parser.add_argument("--output", type=Path, default=src / "assets/serif-tc.woff2")
args = parser.parse_args()

# The date is formatted by the browser. Latin text is covered by Newsreader and Inter.
chars = set("年月日")
for path in src.rglob("*"):
    if path.suffix in {".njk", ".js"}:
        chars.update(c for c in path.read_text(encoding="utf-8") if 0x3000 <= ord(c) <= 0xFFFF)
text = "--text=" + "".join(sorted(chars))

with TemporaryDirectory() as folder:
    variable = Path(folder) / "subset.ttf"
    static = Path(folder) / "static.ttf"
    result = Path(folder) / "serif-tc.woff2"
    subset.main([str(args.font), text, f"--output-file={variable}",
                 "--name-IDs=0,1,2,4,5,6,13,14,16,17"])
    instancer.main([str(variable), "wght=475", f"--output={static}", "--no-recalc-timestamp"])
    subset.main([str(static), text, "--no-hinting", "--flavor=woff2", f"--output-file={result}"])
    with TTFont(result) as font:
        missing = chars.difference(map(chr, font.getBestCmap()))
        if missing:
            parser.error("Missing characters: " + "".join(sorted(missing)))
    args.output.write_bytes(result.read_bytes())
print(f"{args.output} ({len(chars)} characters)")
