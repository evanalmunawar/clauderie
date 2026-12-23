#!/usr/bin/env python3
"""Cari pola three.js usang atau berisiko. Heuristik: hasilnya perlu dibaca, bukan ditelan mentah.

Pakai: python3 check_three.py <file-atau-folder> ...
Exit 1 kalau ada temuan. Temuan bergantung versi three.js yang dipakai project.
"""
import re
import sys
from pathlib import Path

RULES = [
    (r"\bTHREE\.Clock\b|new Clock\(", "Clock usang sejak r183, pakai Timer"),
    (r"\bPCFSoftShadowMap\b", "PCFSoftShadowMap usang di WebGLRenderer sejak r182"),
    (r"\bRGBELoader\b", "RGBELoader usang sejak r180, pakai HDRLoader"),
    (r"\boutputEncoding\b|\bsRGBEncoding\b", "API encoding sudah dihapus, pakai colorSpace"),
    (r"three(\.min)?\.js[\"']\s*>\s*</script>", "build UMD dihapus sejak r161, pakai ES module"),
    (r"\bnew THREE\.PostProcessing\b", "PostProcessing ganti nama jadi RenderPipeline (r183)"),
    (r"\.renderAsync\(", "renderAsync usang sejak r181"),
    (r"setPixelRatio\(\s*(window\.)?devicePixelRatio\s*\)", "batasi pixel ratio: Math.min(devicePixelRatio, 2)"),
]
EXTS = {".js", ".mjs", ".ts", ".jsx", ".tsx", ".html", ".vue", ".svelte"}
SKIP = {"node_modules", "dist", "build", ".git"}


def files(target: Path):
    if target.is_file():
        yield target
        return
    for p in target.rglob("*"):
        if p.is_file() and p.suffix in EXTS and not SKIP & set(p.relative_to(target).parts):
            yield p


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    found = 0
    for arg in sys.argv[1:]:
        target = Path(arg)
        if not target.exists():
            sys.exit(f"Tidak ditemukan: {arg}")
        for path in files(target):
            for no, line in enumerate(path.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
                for pattern, message in RULES:
                    if re.search(pattern, line):
                        print(f"{path}:{no}: {message}")
                        found += 1
    print(f"{found} temuan" if found else "Tidak ada pola bermasalah yang dikenal")
    sys.exit(1 if found else 0)


if __name__ == "__main__":
    main()
