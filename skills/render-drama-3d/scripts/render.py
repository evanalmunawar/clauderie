#!/usr/bin/env python3
import argparse, json, mimetypes, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser(); ap.add_argument('proyek'); ap.add_argument('--skills'); ap.add_argument('--fps', type=int, default=24)
ap.add_argument('--ukuran', default='960x540'); ap.add_argument('--cek', type=float, nargs='+'); ap.add_argument('--batas', type=float, default=1e9)
a = ap.parse_args(); P = Path(a.proyek).resolve(); W, H = map(int, a.ukuran.split('x')); mulai_jam = time.time()
S = Path(a.skills).resolve() if a.skills else Path(__file__).resolve().parents[2]
TL = json.loads((P / 'tl.json').read_text(encoding='utf-8'))
(P / 'gen').mkdir(exist_ok=True)
subprocess.run([sys.executable, str(S / 'threejs-character/scripts/ekspor_karakter.py'), str(P / 'gen/karakter.js')], check=True)
AKAR = {'skill': S, 'three': Path('node_modules/three').resolve(), 'gen': P / 'gen', 'proyek': P}
HTML = f'''<!doctype html><meta charset="utf-8"><style>body{{margin:0;overflow:hidden}}canvas{{position:absolute;left:0;top:0}}</style>
<script type="importmap">{{"imports":{{"three":"/three/build/three.module.js"}}}}</script><canvas id="o" width="{W}" height="{H}"></canvas>
<script type="module">
import * as THREE from 'three'; import {{buat}} from '/proyek/adegan.js';
const renderer = new THREE.WebGLRenderer({{antialias: true, preserveDrawingBuffer: true}}); renderer.setSize({W}, {H}); document.body.prepend(renderer.domElement);
window.seek = await buat({{THREE, renderer, overlay: document.getElementById('o').getContext('2d'), tl: {json.dumps(TL)}}});
</script>'''

def layani(route):
    path = route.request.url.split('drama.local/', 1)[1].split('?')[0]
    if not path: return route.fulfill(body=HTML, content_type='text/html')
    akar, _, sisa = path.partition('/'); f = (AKAR.get(akar, P) / sisa).resolve()
    if akar not in AKAR or AKAR[akar] not in f.parents or not f.is_file(): return route.fulfill(status=404, body='')
    route.fulfill(path=str(f), content_type=mimetypes.types_map.get(f.suffix, 'text/javascript'))

with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = br.new_page(viewport={'width': W, 'height': H}); galat = []
    pg.on('pageerror', lambda e: galat.append(str(e))); pg.on('console', lambda m: m.type == 'error' and galat.append(m.text))
    pg.route('http://drama.local/**', layani); pg.goto('http://drama.local/')
    try: pg.wait_for_function('!!window.seek', timeout=30000)
    except Exception: sys.exit('adegan gagal dimuat: ' + '; '.join(galat))
    def frame(t, **kw):
        pg.evaluate(f'seek({t})')
        if galat: sys.exit('; '.join(galat))
        return pg.screenshot(**kw)
    if a.cek:
        for t in a.cek: frame(t, path=str(P / f'cek-{t:g}.png'))
        sys.exit(0)
    total = int(TL['total'] * a.fps); per = 5 * a.fps; D = P / 'potongan'; D.mkdir(exist_ok=True); daftar = []
    for k, awal in enumerate(range(0, total, per)):
        f = D / f'{k:04d}.mp4'; daftar.append(f"file '{f.name}'")
        if f.exists(): continue
        if time.time() - mulai_jam > a.batas - 60: sys.exit(f'batas waktu: jalankan lagi (sampai potongan {k})')
        tmp = D / 'sementara.mp4'
        ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(a.fps), '-i', '-', '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p', str(tmp)], stdin=subprocess.PIPE)
        for i in range(awal, min(total, awal + per)): ff.stdin.write(frame(i / a.fps, type='jpeg', quality=90))
        ff.stdin.close()
        if ff.wait(): sys.exit('ffmpeg gagal')
        tmp.rename(f)
(D / 'daftar.txt').write_text('\n'.join(daftar))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(D / 'daftar.txt'), '-i', str(P / 'audio.wav'), '-c:v', 'copy', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', str(P / 'video.mp4')], check=True)
print('selesai:', P / 'video.mp4')
