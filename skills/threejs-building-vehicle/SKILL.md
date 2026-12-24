---
name: threejs-building-vehicle
description: Kendaraan 3D gaya mainan three.js — motor, sepeda, mobil, becak, bajaj, bus, dan truk, dengan roda berputar, lampu malam, dan lalu lintas sederhana yang berhenti di lampu merah. Pakai setiap kali diminta membuat kendaraan, mobil, motor, atau lalu lintas 3D, walau user tidak menyebut "three.js".
---

# Kendaraan three.js

Skalanya sama dengan karakter chibi. Muka kendaraan ke +x.

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/vehicle.js`, lalu `const m = buatKendaraan(THREE, {jenis: 'Mobil', warna: '#e8554e'})`. Kembalian: `{group, panjang, laju, gerak(jarakTempuh), malam(v), buang()}`.
- Lalu lintas: `buatLaluLintas(THREE, scene, [['Bus', 1, 0, -30]])`, lalu tiap frame `maju(dt, fase)` dengan `fase` yang sama dengan `jalan.fase()`.

## Belok dan batasan

Di perempatan, kendaraan memilih lurus (50%), kiri (25%), atau kanan (25%); bisa ditentukan lewat elemen kelima: `['Mobil', 1, 0, -30, 1]` (1 kanan, -1 kiri, 0 lurus). Sein menyala sebelum belok. Yang belok kanan menunggu arus lawan.

Hanya untuk satu perempatan di (0,0). Kendaraan yang sampai ujung peta muncul lagi dari ujung jalan yang sama. Belum ada pertigaan, tikungan, atau pindah lajur.

## Ringan di HP

Badan tiap kendaraan digabung jadi satu mesh oleh `gabungMesh(THREE, group)`. Fungsi yang sama bisa dipakai untuk menggabungkan benda diam lain.

## Cek

Roda berputar searah jalan, berhenti di belakang garis henti, tidak saling tembus. Kalau tidak bisa merender, bilang belum diverifikasi.
