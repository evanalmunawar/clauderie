---
name: drama-3d
description: Peta utama untuk membuat video drama/cerita/edukasi 3D (MP4) bergaya chibi dengan three.js — bertanya dulu ke user, lalu memanggil skill naskah, karakter, set, papan tulis, audio, dan render. Pakai setiap kali user minta video animasi 3D, drama 3D, film pendek, atau video cerita seperti "kisah usaha" dengan narasi, walau tidak menyebut three.js.
---

# Drama 3D (peta)

Skill ini hanya mengatur alur. Isi tiap tahap ada di skill masing-masing: baca SKILL.md-nya saat sampai di tahap itu, jangan semuanya sekaligus.

## 1. Tanya dulu

Sebelum membuat video, tanyakan yang belum dijawab user. Instruksi tidak jelas = wajib tanya, jangan menebak.

- Cerita/topiknya apa, dan penonton harus paham/merasa apa di akhir?
- Panjang video dan rasio (16:9 atau 9:16)?
- Siapa pemerannya (atau boleh dikarang)?
- Suara dibuat user di AI lain: AI apa yang dipakai (supaya arahan ekspresinya cocok)?
- Musik dan suasana: ada permintaan khusus?

Kalau user sudah jelas, atau bilang "terserah", sebutkan asumsi lalu lanjut.

## 2. Alur

| Tahap | Skill | Hasil di folder proyek |
|---|---|---|
| Naskah | `naskah-drama-3d` | `naskah.json`, `naskah.md` |
| Audio | `audio-drama-3d` | `audio.wav`, `tl.json` |
| Pemeran | `threejs-character` | dipakai di `adegan.js` |
| Tempat & kamera | `set-drama-3d` | dipakai di `adegan.js` |
| Penjelasan (opsional) | `papan-tulis-drama-3d` | dipakai di `adegan.js` |
| Video | `render-drama-3d` | `video.mp4` |

Gerak dan cahaya yang lebih halus: `threejs-motion`.

**Kirim `naskah.md` ke user, lalu berhenti.** Claude tidak membuat suara pemeran. User membuatnya di AI lain dan mengirim file per baris; simpan sebagai `suara/01.mp3`, dst. Baru setelah itu lanjut ke audio, karena waktu video mengikuti durasi suara. Sebelum render penuh, tampilkan beberapa frame cek.

## 3. Kontrak antar skill

Selama ini tidak berubah, tiap skill bisa di-update sendiri.

- `naskah.json`: formatnya dimiliki `naskah-drama-3d`.
- `tl.json`: `{total, adegan:[{id,mulai,selesai,suasana}], baris:[{siapa,teks,mulai,selesai,adegan}], sfx:[{jenis,pada}]}` (detik).
- `adegan.js`: modul yang mengekspor `buat({THREE, renderer, tl})` dan mengembalikan `seek(t)`. `seek` harus menghitung semua gerak dari `t` saja (tanpa `Math.random`, `Date`, atau delta), supaya frame bisa dirender terpisah. `overlay` (canvas 2D) juga dikirim ke `buat`.

Contoh lengkap: `assets/contoh/`.
