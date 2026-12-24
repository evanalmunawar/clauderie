---
name: threejs-building-street
description: Jalan 3D gaya mainan three.js — jalan kota, taman, desa, jalan rusak, jalan tol, gerbang tol, jalan layang, jalan bawah tanah, tikungan, pertigaan, perempatan berlampu merah, dan rel kereta api. Pakai setiap kali diminta membuat jalan, rel, terowongan, gerbang tol, atau tata kota/desa 3D, walau user tidak menyebut "three.js".
---

# Jalan three.js

Pelengkap `threejs-building`, tetapi bisa dipakai sendiri. Skalanya sama dengan karakter chibi. Belum ada: kendaraan.

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/street.js`, lalu:

```js
const j = buatJalan(THREE, {jenis: 'Jalan Kota', panjang: 96});
scene.add(j.group);
```

`jenis` = kunci di `JALAN`; `panjang` dan `lebar` bisa diganti (lebar paling aman untuk kota, taman, desa, rusak; jenis lain memakai posisi tetap). Kembalian: `{group, nama, ukuran, malam(v), fase(n), buka(v), buang()}`. `buka` hanya berpengaruh di gerbang tol.

## Aturan

- Jalan memanjang di sumbu x. Lalu lintas lajur kiri: z<0 menuju +x, z>0 menuju -x.
- Sambung potongan dengan menggeser `group.position.x` sebesar `panjang`. Jalan layang sudah punya tanjakan di kedua ujung.
- Jalan bawah tanah adalah potongan diorama di y=0, sisi depannya terbuka.
- Bangunan diletakkan di luar trotoar atau bahu jalan, muka menghadap jalan.

## Tikungan, simpang, dan cahaya

- `Tikungan` belok 90°: ujungnya di (-16,0) dan (0,16). Arah lain: putar `group.rotation.y` kelipatan 90°.
- `Pertigaan` bercabang ke +z. Lampu merah ada di pertigaan, perempatan, dan zebra cross jalan kota; diganti dengan `fase(n)`: 0 arah x hijau, 2 arah z hijau, 1 dan 3 kuning.
- Cahaya lampu jalan adalah tiruan (lingkaran terang dan sorot) yang muncul saat `malam(1)`. Cahaya ini tidak menerangi karakter atau bangunan.

## Rambu petunjuk

Rambu hijau ada di jalan kota, pertigaan, perempatan, dan tol, mukanya menghadap arus yang datang. Di jalan kota dan simpang, tujuan bisa diganti: `buatJalan(THREE, {jenis:'Perempatan', tujuan:{kiri:'ALUN-ALUN', lurus:'TERMINAL', kanan:'RUMAH SAKIT'}})`. Teks tol diubah di `papanArah` pada `Jalan Tol`.

## Rambu lalu lintas

Sudah terpasang di jalan yang sesuai. Jenisnya ada di `RAMBU`; `jenis: 'Rambu'` menampilkan semuanya. Rambu tambahan (`y` = tinggi permukaan, trotoar .4):

```js
buatJalan(THREE, {jenis: 'Jalan Kota', rambu: [{jenis: 'stop', x: 8, z: -7.2, hadap: [-1, 0], y: .4}]});
```

Ini versi gaya mainan, bukan gambar rambu resmi. Rambu baru = satu cabang di `gambarRambu` dan satu nama di `RAMBU`.

## Cek

Siang dan malam, dari depan dan ujung jalan, dengan satu karakter untuk skala. Kalau tidak bisa merender, bilang belum diverifikasi.
