#!/usr/bin/env python3
"""Validasi naskah.json lalu tulis naskah.md di folder yang sama."""
import json, re, sys
TAG = set("argh|breath|heavy breath|exhales|cackle|cheer|chuckle|chuckles|cough|cry|gasp|giggle|groan|growl|grunt|grr|hiss|laugh|laughter|moan|pant|pff|phew|scream|shout|shriek|sigh|sighs|sneeze|snicker|snort|sob|throat-clearing|tsk|whimper|whispers|whispering|yawn|short pause|long pause".split('|'))
from pathlib import Path
p = Path(sys.argv[1]); n = json.loads(p.read_text(encoding='utf-8'))
KARTU = [('gender', 'Gender'), ('usia', 'Usia'), ('warna_suara', 'Warna suara'), ('nada', 'Berat/ringan'), ('gaya', 'Gaya bicara'),
         ('tempo', 'Tempo'), ('logat', 'Logat/bahasa'), ('sifat', 'Sifat'), ('contoh', 'Contoh kalimat untuk tes suara')]
err, out, kata, no = [], [f"# {n['judul']}", '', '## Kartu suara pemeran', ''], 0, 0
for nama, v in n['pemeran'].items():
    out += [f'### {nama}', '']
    for k, label in KARTU:
        if not v.get(k): err.append(f'{nama}: "{k}" belum diisi')
        out.append(f"- {label}: {v.get(k, '')}")
    f = v.get('filter') or {}
    if not (f.get('gender') and f.get('pitch')): err.append(f'{nama}: "filter.gender" dan "filter.pitch" belum diisi')
    out += ['', f"**Filter AI Studio:** Language: Indonesian · Gender: {f.get('gender')} · Pitch: {f.get('pitch')}",
            f"**Suara terpilih:** {v.get('suara') or '_(isi nama suaranya di sini)_'}"]
    out += ['', 'Deskripsi untuk Voice design (opsional, jangan ditaruh di kolom Style):', '',
            f"> Suara {v.get('gender')} usia {v.get('usia')}, {v.get('warna_suara')}, nada {v.get('nada')}. Gaya {v.get('gaya')}, tempo {v.get('tempo')}, {v.get('logat')}.", '']
out += ['## Cara mengirim', '', 'Pakai satu suara yang sama untuk satu pemeran. Buat satu file per nomor (01.wav, 02.wav, ...). Di Gemini TTS: salin Style ke kolom Style, salin Teks ke kotak dialog (tag <...> ikut disalin). Arahan bahasa Indonesia dalam kurung hanya untuk dibaca.', '']
for a in n['adegan']:
    out += [f"## [{a['id']}] suasana: {a.get('suasana') or '-'}, musik: {a.get('musik') or '-'}", '']
    for i in a['isi']:
        if 'sfx' in i:
            if i['sfx'] not in ('petir', 'jatuh', 'pecah', 'ketuk', 'langkah', 'ayam', 'kucing', 'anjing', 'jangkrik', 'burung', 'katak'): err.append(f"sfx tidak dikenal: {i['sfx']}")
            out += [f"[SFX: {i['sfx']}]", '']
        else:
            if i['siapa'] not in n['pemeran']: err.append(f"pemeran belum didaftarkan: {i['siapa']}")
            for tag in re.findall(r'<([^<>]*)>', i['teks']):
                if tag not in TAG: err.append(f'tag tidak dikenal: <{tag}>')
            w = len(re.sub(r'<[^<>]*>|\|[^|]*\|', ' ', i['teks']).split()); kata += w
            if w > 20: err.append(f"baris terlalu panjang ({w} kata): {i['teks'][:40]}")
            no += 1
            if 'style' not in i: err.append(f"style belum diisi di baris {no} (boleh string kosong)")
            if not i.get('ekspresi'): err.append(f"ekspresi belum diisi di baris {no}")
            out += [f"**{no:02d}. {i['siapa'].upper()}** _({i.get('ekspresi', '')})_", '', f"Style: `{i.get('style', '')}`", '', 'Teks:', '```', i['teks'], '```', '']
if err: sys.exit('\n'.join(err))
p.with_name('naskah.md').write_text('\n'.join(out), encoding='utf-8')
print(f'OK: {kata} kata, perkiraan {kata / 2.3:.0f} detik')
