#!/usr/bin/env python3
"""Buat demo kendaraan satu file. Pakai: pasang.py keluaran.html"""
import sys
from pathlib import Path
A = Path(__file__).resolve().parents[1] / 'assets'
html = (A / 'demo.html').read_text(encoding='utf-8')
if '// KENDARAAN' not in html: sys.exit('penanda "// KENDARAAN" tidak ada')
js = (A / 'vehicle.js').read_text(encoding='utf-8')
Path(sys.argv[1]).write_text(html.replace('// KENDARAAN', js, 1), encoding='utf-8')
