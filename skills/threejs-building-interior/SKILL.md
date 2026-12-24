---
name: threejs-building-interior
description: Perabot rumah tangga dan ruangan diorama 3D gaya mainan three.js — sofa, TV, kasur, lemari, meja, komputer/PC, kompor gas, kulkas, dispenser galon, bak mandi, kloset, dan lainnya, plus ruang tamu, kamar tidur, dapur, dan kamar mandi. Pakai setiap kali diminta membuat interior, ruangan, kamar, atau perabot 3D, walau user tidak menyebut "three.js".
---

# Interior three.js

Pelengkap `threejs-building` (bangunannya tidak punya bagian dalam), bisa dipakai sendiri. Skalanya sama dengan karakter chibi.

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/perabot.js`, lalu:

```js
const r = buatRuang(THREE, 'Dapur'); scene.add(r.group);
const s = buatPerabot(THREE, 'Sofa'); scene.add(s.group);
```

Keduanya mengembalikan `{group, gerak(t), buang()}`. Panggil `gerak(detik)` tiap frame supaya kipas angin, kipas PC, dan jarum jam berputar.

## Menambah

- Perabot: satu entri `a => {...}` di `PERABOT`. Dasar y=0, muka ke +z.
- Ruangan: satu entri di `RUANGAN` berisi warna dan daftar `[perabot, x, z, putar]`. Ruang 14 x 11, dinding di belakang dan kiri supaya kamera bebas.

## Cek

Pastikan perabot tidak saling tembus atau menembus dinding, dan taruh satu karakter untuk skala. Kalau tidak bisa merender, bilang belum diverifikasi.
