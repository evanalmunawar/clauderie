#!/usr/bin/env python3
"""Buat lemari chibi dengan aksi (plus fashion dan aksesori kalau terpasang). Pakai: pasang.py keluaran.html"""
import subprocess, sys
from pathlib import Path
S = Path(__file__).resolve().parents[2]
out = Path(sys.argv[1])
for skill in ('threejs-character-fashion', 'threejs-character-aksesoris'):
    skrip = S / skill / 'scripts/pasang.py'
    if skrip.exists():
        subprocess.run([sys.executable, str(skrip), str(out)], check=True)
        html = out.read_text(encoding='utf-8'); break
else:
    html = (S / 'threejs-character/assets/chibi-wardrobe.html').read_text(encoding='utf-8')
A = S / 'threejs-character-action/assets'
for tanda in ('// UI', '// GERAK', 'renderer.render(scene,camera);'):
    if tanda not in html: sys.exit(f'penanda "{tanda}" tidak ada')
html = html.replace('// UI', (A / 'action.js').read_text(encoding='utf-8') + '\n// UI', 1)
html = html.replace('// GERAK', (A / 'ui.js').read_text(encoding='utf-8') + '// GERAK', 1)
html = html.replace('renderer.render(scene,camera);', 'aksi.update(dt);camera.zoom=damp(camera.zoom,aksi.zoom,4,dt);camera.updateProjectionMatrix();\n  renderer.render(scene,camera);', 1)
out.write_text(html, encoding='utf-8')
