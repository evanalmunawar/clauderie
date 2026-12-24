---
name: threejs-building-world
description: Merakit dunia 3D gaya mainan three.js (kampung, desa, kota kecil) dari skill bangunan, jalan, benda, dan karakter, dengan warga berjalan, lampu merah, dan mode malam. Pakai setiap kali diminta membuat kampung, desa, kota, peta, atau scene 3D berisi banyak bangunan dan orang, walau user tidak menyebut "three.js".
---

# Dunia three.js

Butuh `threejs-building`, `threejs-building-street`, `threejs-building-props`, `threejs-building-vehicle`, dan `threejs-character` (gerakan jalan dari `threejs-character-action`).

## Pakai

`python3 scripts/pasang.py keluaran.html`, lalu ubah tata letak di `assets/kampung.js`.

## Aturan tata letak

- Perempatan menempati jalur |x| atau |z| sampai 9,2 (aspal plus trotoar). Bangunan di luar itu, mukanya ke jalan atau ke kamera.
- Permukaan yang diinjak: trotoar y=.4, aspal y=.12, tanah y=0.
- Warga: titik awal dan akhir, berjalan bolak-balik. Belum ada tabrakan atau pencarian jalan.

## Ringan di HP

Benda diam digabung dengan `gabungMesh`, karakter dibuat dengan segmen lebih sedikit, bayangan dihitung sekali, lampu `PointLight` hanya menyala malam hari. Pertahankan ini saat menambah isi: benda diam dimasukkan ke `bagian` sebelum penggabungan.

## Cek

Siang dan malam, dekat dan jauh, di layar HP. Lihat `renderer.info.render.calls` kalau menambah banyak bangunan atau karakter. Kalau tidak bisa merender, bilang belum diverifikasi.
