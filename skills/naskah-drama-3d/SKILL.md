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

## Format `naskah.json`

```json
{"judul": "...",
 "pemeran": {"Sari": {"gaya": "perempuan muda, ceria, agak cepat"}},
 "adegan": [{"id": "warung", "suasana": "hujan", "musik": "santai",
   "isi": [{"sfx": "petir"}, {"siapa": "Sari", "ekspresi": "kaget, suara meninggi", "teks": "..."}, {"sfx": "jatuh", "jeda": 0.9}]}]}
```

`suasana`: hujan, angin, atau kosong. `musik`: santai, tegang, sedih, atau kosong. `sfx`: petir, jatuh, pecah, ketuk, langkah, ayam, kucing, anjing, jangkrik, burung, katak. `suasana` juga bisa `malam` (jangkrik). `jeda` = detik hening yang disediakan untuk efek.

Suara pemeran dibuat user di AI lain, jadi `naskah.md` harus lengkap untuk disalin: `gaya` tiap pemeran (usia, gender, karakter suara), nomor baris, dan `ekspresi` tiap baris (emosi, tempo, tekanan). `naskah.md` dibuat otomatis oleh skrip. Jalankan `python3 scripts/cek_naskah.py naskah.json` untuk validasi sekaligus membuat `naskah.md`, lalu minta persetujuan user.
