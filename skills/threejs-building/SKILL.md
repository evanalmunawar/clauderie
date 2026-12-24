---
name: threejs-building
description: Bangunan 3D gaya mainan three.js dari bentuk dasar tanpa file model — rumah, warung, ruko, sekolah, masjid, apartemen, dengan jumlah lantai, atap, warna, papan nama, dan lampu malam yang bisa diatur. Pakai setiap kali diminta membuat bangunan, gedung, rumah, toko, desa, atau kota 3D, walau user tidak menyebut "three.js".
---

# Bangunan three.js

Gaya dan skalanya cocok dengan `threejs-character` (tinggi karakter ±3,7; satu lantai 5). Bisa dipakai tanpa skill karakter. Di luar cakupan: interior, arsitektur realistis, model glTF.

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/building.js`, lalu:

```js
const r = buatBangunan(THREE, {jenis: 'Ruko', lantai: 4, dinding: '#e8a0a0', papan: 'BAKSO'});
r.group.position.set(10, 0, 0); scene.add(r.group);
```

| Opsi | Isi |
|---|---|
| `jenis` | `Rumah`, `Warung`, `Ruko`, `Sekolah`, `Masjid`, `Apartemen` |
| `lebar`, `dalam`, `lantai` | ukuran dan jumlah lantai |
| `atap` | `pelana`, `limas`, `datar`, `kubah` |
| `dinding`, `warnaAtap`, `kanopi` | warna |
| `papan`, `menara` | teks papan nama, menara di samping |

Kembalian: `{group, nama, ukuran, pintu, malam(v), buang()}`. `pintu` relatif terhadap `group`; untuk posisi dunia pakai `group.localToWorld(pintu.clone())`.

Kalau karakter di-scale (di drama 3D sekitar 0,55), scale `group` bangunan dengan angka yang sama.

## Menambah jenis

Jenis baru = satu entri di `BANGUNAN`. Bentuk baru pakai `taruh()` atau `box()` supaya tetap ter-instance. Muka bangunan selalu ke +z, dasar di y=0.

## Desa atau kota

Tiap bangunan sekitar 6–10 draw call. Untuk puluhan bangunan, cek `renderer.info.render.calls` dan bagikan material antar bangunan.

## Cek

Depan, samping, dan belakang, siang dan malam, dengan satu karakter di `pintu` untuk membandingkan skala. Kalau tidak bisa merender, bilang belum diverifikasi.
