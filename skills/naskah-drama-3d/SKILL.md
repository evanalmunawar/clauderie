---
name: naskah-drama-3d
description: Menulis naskah drama/film pendek multi-pemeran untuk video 3D — dialog, narasi, adegan, suasana, musik, dan efek suara dalam naskah.md (dibaca user) dan naskah.json (dipakai audio dan render). Pakai saat diminta membuat atau merevisi naskah, skenario, dialog, atau storyboard video.
---

# Naskah drama 3D

Kalau topik, penonton, atau durasi belum jelas, tanya dulu.

## Cara menulis

- Buka dengan pertanyaan atau konflik dalam 5 detik pertama; jawab di akhir.
- Satu baris = satu pikiran, maksimal ±15 kata, bahasa lisan.
- Kira-kira 2,3 kata per detik. Video 60 detik ≈ 110 kata.
- Ganti adegan tiap tempat/waktu berubah. Angka dan istilah dijelaskan lewat adegan papan tulis.
- Tulis angka yang diucapkan dengan huruf ("tiga ribu"), supaya suara AI membacanya benar.
- Karakter dan cerita buatan sendiri; jangan menyalin dari video contoh.

## Kartu suara

Buat pemeran saling kontras (nada dan tempo berbeda) supaya mudah dibedakan. `ekspresi` per baris boleh berubah, kartu suara tetap. Jangan meminta suara yang meniru orang nyata.

## Aturan Gemini TTS (AI Studio)

Teks dibaca apa adanya, jadi pisahkan:

- `style` (bahasa Inggris, pendek): emosi, tempo, volume untuk satu baris. Boleh `""`. Jangan isi umur, gender, atau nama.
- Tag `<...>` di dalam `teks` (bahasa Inggris): bunyi vokal sesaat di titik tertentu, mis. `<laugh> <chuckle> <sigh> <gasp> <cough> <cry> <sob> <breath> <yawn> <short pause> <long pause>`. Daftar lengkap ada di `scripts/cek_naskah.py`.
- Tag hanya untuk suara manusia. Benda jatuh, hewan, dan cuaca tetap lewat `sfx`.
- Pakai tag seperlunya (umumnya 0–1 per baris). HURUF BESAR memberi tekanan.

Kalau user memakai AI suara lain, sesuaikan dengan sintaks AI itu.

## Format `naskah.json`

```json
{"judul": "...",
 "pemeran": {"Sari": {"gender": "perempuan", "usia": "sekitar 22 tahun", "warna_suara": "jernih, sedikit manja",
   "nada": "ringan, agak tinggi", "gaya": "ramah dan ceria", "tempo": "agak cepat", "logat": "Indonesia santai",
   "sifat": "gampang panik, tapi optimis", "contoh": "Selamat datang, mau kopi apa, Kak?", "filter": {"gender": "Female", "pitch": "High"}}},
 "adegan": [{"id": "warung", "suasana": "hujan", "musik": "santai",
   "isi": [{"sfx": "petir"}, {"siapa": "Sari", "ekspresi": "kaget, suara meninggi", "style": "startled, high pitch", "teks": "<gasp> Aduh! ..."}, {"sfx": "jatuh", "jeda": 0.9}]}]}
```

`suasana`: hujan, angin, atau kosong. `musik`: santai, tegang, sedih, atau kosong. `sfx`: petir, jatuh, pecah, ketuk, langkah, ayam, kucing, anjing, jangkrik, burung, katak. `suasana` juga bisa `malam` (jangkrik). `jeda` = detik hening yang disediakan untuk efek.

Suara pemeran dibuat user di AI lain, jadi `naskah.md` harus lengkap untuk disalin: kartu suara tiap pemeran (semua kolom di contoh wajib; `nada` = berat/sedang/ringan), nomor baris, dan `ekspresi` tiap baris (emosi, tempo, tekanan). `naskah.md` dibuat otomatis oleh skrip. Jalankan `python3 scripts/cek_naskah.py naskah.json` untuk validasi sekaligus membuat `naskah.md`, lalu minta persetujuan user.
