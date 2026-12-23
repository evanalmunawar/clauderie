#!/usr/bin/env python3
"""Validasi naskah.json lalu tulis naskah.md di folder yang sama."""
import json, sys
from pathlib import Path
p = Path(sys.argv[1]); n = json.loads(p.read_text(encoding='utf-8'))
err, out, kata, no = [], [f"# {n['judul']}", '', '## Pemeran', ''] + [f"- {k}: {v.get('gaya', '-')}" for k, v in n['pemeran'].items()] + ['', 'Buat satu file suara per nomor (01.mp3, 02.mp3, ...), lalu kirim kembali. Teks dalam kurung adalah arahan, jangan diucapkan.', ''], 0, 0
for a in n['adegan']:
    out += [f"## [{a['id']}] suasana: {a.get('suasana') or '-'}, musik: {a.get('musik') or '-'}", '']
    for i in a['isi']:
        if 'sfx' in i:
            if i['sfx'] not in ('petir', 'jatuh', 'pecah', 'ketuk', 'langkah', 'ayam', 'kucing', 'anjing', 'jangkrik', 'burung', 'katak'): err.append(f"sfx tidak dikenal: {i['sfx']}")
            out += [f"[SFX: {i['sfx']}]", '']
        else:
            if i['siapa'] not in n['pemeran']: err.append(f"pemeran belum didaftarkan: {i['siapa']}")
            w = len(i['teks'].split()); kata += w
            if w > 20: err.append(f"baris terlalu panjang ({w} kata): {i['teks'][:40]}")
            no += 1
            if not i.get('ekspresi'): err.append(f"ekspresi belum diisi di baris {no}")
            out += [f"**{no:02d}. {i['siapa'].upper()}** _({i.get('ekspresi', '')})_", '', i['teks'], '']
if err: sys.exit('\n'.join(err))
p.with_name('naskah.md').write_text('\n'.join(out), encoding='utf-8')
print(f'OK: {kata} kata, perkiraan {kata / 2.3:.0f} detik')
