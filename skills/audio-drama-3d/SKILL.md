---
name: audio-drama-3d
description: Menggabungkan suara pemeran buatan user (dari AI lain atau rekaman) dengan efek suara benda jatuh, pecah, hewan, cuaca, dan musik latar sintetis dari naskah.json; menghasilkan audio.wav dan tl.json. Pakai saat butuh efek suara, ambience, musik, atau menyatukan dubbing untuk video.
---

# Audio drama 3D

**Jangan membuat suara orang/TTS.** Itu tugas user. Claude hanya membuat efek, suasana, dan musik.

```bash
pip install numpy --break-system-packages
python3 scripts/buat_audio.py <folder-proyek>          # butuh suara/01.*, 02.*, ...
python3 scripts/buat_audio.py <folder-proyek> --draf   # pratinjau tanpa suara
```

- File suara: wav, mp3, m4a, ogg, atau flac, satu per nomor baris di `naskah.md`. Kalau user mengirim satu rekaman panjang, minta dipisah per baris.
- Skrip berhenti dan menyebut nomor yang belum ada. Urutan nomor berubah kalau naskah diubah; cocokkan ulang.
- Efek: petir, jatuh, pecah, ketuk, langkah, ayam, kucing, anjing, jangkrik, burung, katak. Suasana: hujan, angin, malam.
- Semua efek sintetis dan sederhana, terutama suara hewan. Kamu tidak bisa mendengarnya: minta user mendengarkan. Pengganti dari user: `sfx/<jenis>.wav` atau `musik/<nama>.wav`.
