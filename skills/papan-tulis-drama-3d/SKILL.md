---
name: papan-tulis-drama-3d
description: Overlay 2D untuk video drama 3D — papan tulis kapur yang menulis sendiri untuk menjelaskan hitungan atau istilah, dan subtitle. Pakai saat video perlu penjelasan angka, konsep, daftar, atau teks di layar.
---

# Papan tulis & teks

`assets/papan.js`:

- `gambarPapan(ctx, t, butir)`: `butir = [{teks, x, y, mulai, durasi, warna, ukuran}]`. `x`, `y`, `ukuran` berupa pecahan lebar/tinggi layar, jadi cocok untuk 16:9 dan 9:16.
- `gambarTeks(ctx, teks)`: subtitle di bawah, otomatis turun baris.

Waktu `mulai` diambil dari `tl.baris` supaya tulisan muncul bersamaan dengan ucapannya. Maksimal ±6 baris per papan, dan sisakan ruang bawah untuk subtitle. Grafik atau ikon baru: tambah fungsi di file ini, digambar bertahap dari `t`.
