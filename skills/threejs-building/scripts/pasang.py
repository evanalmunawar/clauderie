#!/usr/bin/env python3
"""Buat demo bangunan satu file. Pakai: pasang.py keluaran.html"""
import sys
from pathlib import Path
A = Path(__file__).resolve().parents[1] / 'assets'
html = (A / 'demo.html').read_text(encoding='utf-8')
if '// BANGUNAN' not in html: sys.exit('penanda "// BANGUNAN" tidak ada')
Path(sys.argv[1]).write_text(html.replace('// BANGUNAN', (A / 'building.js').read_text(encoding='utf-8'), 1), encoding='utf-8')
