#!/usr/bin/env python3
"""Buat demo jalan satu file. Pakai: pasang.py keluaran.html"""
import sys
from pathlib import Path
A = Path(__file__).resolve().parents[1] / 'assets'
html = (A / 'demo.html').read_text(encoding='utf-8')
if '// JALAN' not in html: sys.exit('penanda "// JALAN" tidak ada')
js = (A / 'street.js').read_text(encoding='utf-8')
P = A.parents[1] / 'threejs-building-props/assets'
if P.exists():
    js = '\n'.join((P / f).read_text(encoding='utf-8') for f in ('benda.js', 'nature.js', 'props.js')) + '\n' + js
Path(sys.argv[1]).write_text(html.replace('// JALAN', js, 1), encoding='utf-8')
