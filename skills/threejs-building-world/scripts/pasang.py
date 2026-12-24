#!/usr/bin/env python3
"""Buat demo kampung satu file. Pakai: pasang.py keluaran.html
Butuh skill threejs-building, -street, -props, -vehicle, dan threejs-character terpasang bersebelahan."""
import subprocess, sys, tempfile
from pathlib import Path
A = Path(__file__).resolve().parents[1] / 'assets'
S = A.parents[1]
with tempfile.TemporaryDirectory() as t:
    k = Path(t) / 'karakter.js'
    subprocess.run([sys.executable, str(S / 'threejs-character/scripts/ekspor_karakter.py'), str(k)], check=True)
    karakter = k.read_text(encoding='utf-8').replace('export function', 'function', 1)
# karakter versi ringan: segmen geometri dikurangi (bentuk tetap, segitiga jauh lebih sedikit)
for lama, baru in [(',32,24)', ',14,10)'), (',48,32', ',20,14'), ('),40),m,p)', '),16),m,p)'), (',10,48,arc)', ',6,20,arc)'), (',8,16),m', ',3,10),m')]:
    karakter = karakter.replace(lama, baru)
# kepala dan rambut digabung jadi satu mesh; mata dan mulut tetap terpisah supaya ekspresi jalan
tanda = 'shadow.removeFromParent();'
if tanda not in karakter: sys.exit('penanda karakter tidak ada')
karakter = karakter.replace(tanda, tanda + ' { const muka = [...eyes.map(e => e.g), mouth]; muka.forEach(o => head.remove(o)); gabungMesh(THREE, head); muka.forEach(o => head.add(o)); }', 1)
files = ['threejs-building/assets/building.js', 'threejs-building-props/assets/benda.js', 'threejs-building-props/assets/nature.js',
         'threejs-building-props/assets/props.js', 'threejs-building-street/assets/street.js', 'threejs-building-vehicle/assets/vehicle.js']
js = '\n'.join([karakter] + [(S / f).read_text(encoding='utf-8') for f in files] + [(A / 'kampung.js').read_text(encoding='utf-8')])
html = (A / 'demo.html').read_text(encoding='utf-8')
if '// KAMPUNG' not in html: sys.exit('penanda "// KAMPUNG" tidak ada')
Path(sys.argv[1]).write_text(html.replace('// KAMPUNG', js, 1), encoding='utf-8')
