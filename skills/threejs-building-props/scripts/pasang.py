#!/usr/bin/env python3
"""Buat demo benda satu file. Pakai: pasang.py keluaran.html"""
import sys
from pathlib import Path
A = Path(__file__).resolve().parents[1] / 'assets'
html = (A / 'demo.html').read_text(encoding='utf-8')
if '// BENDA' not in html: sys.exit('penanda "// BENDA" tidak ada')
js = '\n'.join((A / f).read_text(encoding='utf-8') for f in ('benda.js', 'nature.js', 'props.js'))
Path(sys.argv[1]).write_text(html.replace('// BENDA', js, 1), encoding='utf-8')
