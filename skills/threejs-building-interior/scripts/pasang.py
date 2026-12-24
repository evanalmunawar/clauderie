#!/usr/bin/env python3
"""Buat demo perabot satu file. Pakai: pasang.py keluaran.html"""
import sys
from pathlib import Path
A = Path(__file__).resolve().parents[1] / 'assets'
html = (A / 'demo.html').read_text(encoding='utf-8')
if '// PERABOT' not in html: sys.exit('penanda "// PERABOT" tidak ada')
js = (A / 'perabot.js').read_text(encoding='utf-8')
Path(sys.argv[1]).write_text(html.replace('// PERABOT', js, 1), encoding='utf-8')
