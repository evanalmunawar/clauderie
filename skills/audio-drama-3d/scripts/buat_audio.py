#!/usr/bin/env python3
"""naskah.json -> audio.wav + tl.json. Semua waktu dalam detik."""
import argparse, json, re, subprocess
from pathlib import Path
import numpy as np

SR = 44100
ap = argparse.ArgumentParser(); ap.add_argument('proyek'); ap.add_argument('--draf', action='store_true', help='tanpa suara: durasi diperkirakan')
args = ap.parse_args(); P = Path(args.proyek)
n = json.loads((P / 'naskah.json').read_text(encoding='utf-8'))
g = np.random.default_rng(1); kurang = []

def baca(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)

def ucap(nomor, teks):
    ada = sorted(f for f in (P / 'suara').glob(f'{nomor:02d}.*') if f.suffix.lower() in ('.wav', '.mp3', '.m4a', '.ogg', '.flac'))
    if ada: return baca(ada[0])
    if args.draf: return np.zeros(int(max(1.2, len(teks.split()) / 2.3) * SR))
    kurang.append(f'{nomor:02d}'); return np.zeros(SR)

t, baris, sfx, adegan, klip, nomor = .8, [], [], [], [], 0
for a in n['adegan']:
    mulai = t if adegan else 0
    for i in a['isi']:
        if 'sfx' in i:
            sfx.append({'jenis': i['sfx'], 'pada': round(t, 3)}); t += i.get('jeda', .4)
        else:
            nomor += 1
            bersih = ' '.join(re.sub(r'<[^<>]*>|\|[^|]*\|', ' ', i['teks']).split())  # tag tidak tampil di subtitle
            x = ucap(nomor, bersih)
            d = len(x) / SR; klip.append((t, x))
            baris.append({'siapa': i['siapa'], 'teks': bersih, 'ekspresi': i.get('ekspresi', ''), 'mulai': t, 'selesai': t + d, 'adegan': a['id']}); t += d + .45
    adegan.append({'id': a['id'], 'mulai': mulai, 'selesai': t, 'suasana': a.get('suasana', ''), 'musik': a.get('musik', '')})
if kurang: raise SystemExit('suara belum ada di folder suara/: ' + ', '.join(kurang))
total = t + 1.2; adegan[-1]['selesai'] = total; N = int(total * SR)
mix, duck, T = np.zeros(N), np.ones(N), np.arange(N) / SR

def tambah(pada, x, v=1.0):
    a = int(pada * SR); b = min(N, a + len(x))
    if b > a: mix[a:b] += x[:b - a] * v

def halus(x, k): return np.convolve(x, np.ones(k) / k, 'same')
def waktu(d): return np.arange(int(d * SR)) / SR

HEWAN = ('ayam', 'kucing', 'anjing', 'jangkrik', 'burung', 'katak')

def nada(d, f0, f1, harmonik=(1,), lengkung=0.0):
    """Nada meluncur f0 -> f1 Hz; lengkung menambah puncak di tengah."""
    tt = waktu(d); u = tt / d
    fase = 2 * np.pi * np.cumsum(f0 + (f1 - f0) * u + lengkung * np.sin(np.pi * u)) / SR
    x = sum(np.sin(h * fase) / h for h in harmonik)
    return x * np.sin(np.pi * u) ** .5

def susun(potongan, keras=.3):
    out = np.zeros(int(max(off + len(x) / SR for off, x in potongan) * SR) + 1)
    for off, x in potongan:
        a = int(off * SR); out[a:a + len(x)] += x
    return out / np.abs(out).max() * keras

def hewan(j):
    if j == 'ayam': return susun([(0, nada(.18, 500, 700, (1, 2, 3, 4))), (.22, nada(.14, 650, 750, (1, 2, 3, 4))), (.42, nada(.8, 800, 500, (1, 2, 3, 4), 350))])
    if j == 'kucing': return susun([(0, nada(.7, 500, 420, (1, 2, 3), 350))])
    if j == 'anjing':
        gonggong = nada(.18, 420, 200, (1, 2, 3, 4, 5)); gonggong = gonggong + halus(g.standard_normal(len(gonggong)), 6) * np.abs(gonggong)
        return susun([(0, gonggong), (.34, gonggong)])
    if j == 'burung': return susun([(k * .17, nada(.11, 2600, 3400, lengkung=900)) for k in range(5)], .2)
    if j == 'katak': return susun([(k * .4 + m * .03, nada(.028, 420, 380, (1, 2, 3))) for k in range(3) for m in range(7)])
    return susun([(k * .5 + m * .045, nada(.025, 4300, 4300)) for k in range(4) for m in range(4)], .15)

def efek(j):
    f = P / 'sfx' / f'{j}.wav'
    if f.exists(): return baca(f)
    if j == 'petir':
        tt = waktu(3); x = halus(halus(g.standard_normal(len(tt)), 300), 120)
        return x / np.abs(x).max() * np.minimum(tt / .08, 1) * np.exp(-tt * 1.3) * .5
    if j in HEWAN: return hewan(j)
    if j == 'pecah':
        out = np.zeros(int(1.2 * SR))
        for _ in range(40):
            off = g.random() ** 2 * .5; tt = waktu(.25)
            x = np.sin(2 * np.pi * (1800 + g.random() * 6000) * tt) * np.exp(-tt * (25 + g.random() * 30))
            a = int(off * SR); out[a:a + len(x)] += x * .08 * (1 - off)
        tt = waktu(.15); out[:len(tt)] += g.standard_normal(len(tt)) * np.exp(-tt * 40) * .25
        return out
    out = np.zeros(int(1.6 * SR))
    pola = {'jatuh': [(0, .6), (.18, .25), (.3, .1)], 'ketuk': [(0, .5), (.25, .5), (.5, .5)], 'langkah': [(0, .3), (.45, .3), (.9, .3)]}[j]
    for off, v in pola:
        tt = waktu(.4)
        if j == 'jatuh': x = (np.sin(2 * np.pi * 90 * tt) + halus(g.standard_normal(len(tt)), 12)) * np.exp(-tt * 22)
        else: x = (np.sin(2 * np.pi * 140 * tt) + halus(g.standard_normal(len(tt)), 30)) * np.exp(-tt * 30)
        a = int(off * SR); out[a:a + len(x)] += x * v
    return out

for s in sfx: tambah(s['pada'], efek(s['jenis']))
for at, x in klip:
    if not x.any(): continue
    x = x / np.abs(x).max(); tambah(at, x, .75)
    a = int(max(0, at - .15) * SR); duck[a:a + len(x) + int(.3 * SR)] = .45
duck = halus(duck, 4000)

AKOR = {'santai': ([(220, 261.6, 329.6), (174.6, 220, 261.6), (196, 246.9, 293.7), (164.8, 207.7, 246.9)], .5),
        'tegang': ([(110, 130.8, 155.6), (103.8, 123.5, 146.8)], .3),
        'sedih': ([(220, 261.6, 329.6), (146.8, 174.6, 220)], .8)}
for a in adegan:
    i0, i1 = int(a['mulai'] * SR), min(N, int(a['selesai'] * SR))
    if a['suasana'] == 'hujan': mix[i0:i1] += halus(g.standard_normal(i1 - i0), 4) * .045
    if a['suasana'] == 'angin': mix[i0:i1] += halus(g.standard_normal(i1 - i0), 200) * (.6 + .4 * np.sin(T[i0:i1])) * .35
    if a['suasana'] == 'malam':
        jk = np.resize(np.pad(hewan('jangkrik'), (0, SR // 2)), i1 - i0); mix[i0:i1] += jk * .35 * duck[i0:i1]
    nama = a['musik']
    if not nama: continue
    lapis = np.zeros(i1 - i0); f = P / 'musik' / f'{nama}.wav'
    if f.exists():
        lapis = np.resize(baca(f), i1 - i0) * .15
    else:
        akor, beat = AKOR[nama]; k = 0
        while k * beat * SR < len(lapis):
            hz = akor[(k // 4) % len(akor)][[0, 1, 2, 1][k % 4]]; tt = waktu(1.1)
            x = (np.sin(2 * np.pi * hz * tt) + .3 * np.sin(4 * np.pi * hz * tt)) * np.minimum(tt / .01, 1) * np.exp(-tt * 3.5)
            at = int(k * beat * SR); b = min(len(lapis), at + len(x)); lapis[at:b] += x[:b - at] * .07; k += 1
    mix[i0:i1] += lapis * duck[i0:i1]
mix *= np.clip(np.minimum(T / .5, (total - T) / 1.0), 0, 1)
mix /= max(1, np.abs(mix).max() / .95)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', str(P / 'audio.wav')], input=mix.astype(np.float32).tobytes(), check=True)
(P / 'tl.json').write_text(json.dumps({'total': total, 'adegan': adegan, 'baris': baris, 'sfx': sfx}, ensure_ascii=False), encoding='utf-8')
print(f'audio.wav dan tl.json selesai: {total:.1f} detik, {len(baris)} baris')
