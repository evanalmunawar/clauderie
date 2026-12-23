---
name: threejs-character-action
description: Gerakan karakter chibi three.js — diam, lambai, lompat, jalan, lari, nangis, ketawa, manjat, jatuh, duduk, berbaring, bangun dari duduk, dan bangun dari tidur, lengkap dengan lutut dan siku yang menekuk. Pakai setiap kali karakter perlu bergerak, beraksi, atau berekspresi dengan badan, atau saat menambah gerakan baru. Dipakai bersama threejs-character.
---

# Aksi karakter

Pelengkap `threejs-character` (harus terpasang bersebelahan).

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: `const aksi = buatAksi(); aksi.segarkan(); aksi.mulai('Jalan')`, lalu `aksi.update(dt)` tiap frame.
- Sebelum mengganti baju atau aksesori: `aksi.lepas()`; sesudahnya `aksi.segarkan()`.
- Drama 3D: `k.pose(t, {...}); k.aksi('Duduk', detikSejakAksiMulai)`.

## Menambah gerakan

- Satu entri di `AKSI` pada `assets/action.js`: fungsi `t => P({...})`. Gerak berulang pakai `sin`; sekali jalan pakai `urut()` berisi pose kunci.
- Nilai pose: paha dan lengan positif = ke depan; lutut dan siku positif = menekuk; `buka` = lengan menjauh dari badan.
- Jangan menggeser `chibi` atau `group`; itu milik adegan. Gerakkan lewat `y`, `miring`, `putar`, `geser`.
- Jalan dan lari bergerak di tempat; perpindahan posisi diatur adegan.

## Batasan

- Tekukan mengubah vertex, bukan tulang: sudut ekstrem bisa membuat sambungan terlihat menipis.
- Rambut panjang, hijab, dan jubah tidak ikut fisika, jadi bisa tembus lantai saat berbaring.

## Cek

Uji di halaman langsung dengan **mengklik** tombol aksi lalu lihat dari samping; `setel()` saja tidak membuktikan mode langsung jalan.

Tiap gerakan di umur Anak dan Dewasa, dengan celana dan rok panjang, dilihat di tengah dan akhir gerakan. Kalau tidak bisa merender, bilang belum diverifikasi.
