---
name: threejs-building-props
description: Benda pelengkap 3D gaya mainan three.js — pohon (rindang, kelapa, pisang, cemara), semak, bunga, rumput, batu, pot, tempat sampah, bangku, halte, tiang listrik, pos ronda, gerobak, dan pagar. Pakai setiap kali diminta menambah tanaman, perabot jalan, atau dekorasi lingkungan 3D, walau user tidak menyebut "three.js".
---

# Benda pelengkap three.js

Pelengkap `threejs-building` dan `threejs-building-street`, bisa dipakai sendiri. Skalanya sama dengan karakter chibi.

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/benda.js`, `nature.js`, `props.js`, lalu:

```js
const p = buatBenda(THREE, 'Kelapa');
p.group.position.set(6, 0, -4); scene.add(p.group);
```

- Nama benda: kunci di `ALAM` (`nature.js`) dan `PROPS` (`props.js`).
- Untuk banyak benda (hutan, taman), jangan panggil `buatBenda` berulang. Pakai `pasangBenda(nama, taruh, x, y, z, skala, putar)` dengan kumpulan instance sendiri, seperti di `street.js`.
- Kalau skill ini terpasang di sebelah `threejs-building-street`, demo jalan otomatis memakai pohon, bangku, halte, dan tempat sampah dari sini.

## Menambah benda

Satu entri `a => {...}` di `ALAM` atau `PROPS`, memakai `a.box`, `a.tab`, `a.bola`, `a.kon`. Dasar di y=0, muka ke +z.

## Cek

Depan dan samping, di sebelah satu karakter untuk skala. Kalau tidak bisa merender, bilang belum diverifikasi.
