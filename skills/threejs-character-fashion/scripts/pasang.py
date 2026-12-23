#!/usr/bin/env python3
"""Buat lemari chibi dengan fashion (plus aksesori kalau terpasang). Pakai: pasang.py keluaran.html"""
import subprocess, sys
from pathlib import Path
S = Path(__file__).resolve().parents[2]
out = Path(sys.argv[1])
aks = S / 'threejs-character-aksesoris/scripts/pasang.py'
if aks.exists():
    subprocess.run([sys.executable, str(aks), str(out)], check=True)
    html, tanda = out.read_text(encoding='utf-8'), 'const aks=buatAksesoris()'
else:
    html, tanda = (S / 'threejs-character/assets/chibi-wardrobe.html').read_text(encoding='utf-8'), '// GERAK'
js = (S / 'threejs-character-fashion/assets/fashion.js').read_text(encoding='utf-8')
ui = (S / 'threejs-character-fashion/assets/ui.js').read_text(encoding='utf-8')
dasar = (S / 'threejs-character-fashion/assets/dasar.js').read_text(encoding='utf-8')
hijab = (S / 'threejs-character-fashion/assets/hijab.js').read_text(encoding='utf-8')
for t in ('// HIJAB', '// PAKAIAN', '// UI', tanda):
    if t not in html: sys.exit(f'penanda "{t}" tidak ada')
html = html.replace('// HIJAB', hijab, 1).replace('// PAKAIAN', dasar, 1).replace('// UI', js + '\n// UI', 1).replace(tanda, ui + tanda, 1)
out.write_text(html, encoding='utf-8')
