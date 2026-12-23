---
name: threejs-character-aksesoris
description: Aksesori luar untuk karakter chibi three.js yang menempel rapi dan tidak ngambang — tas (ransel, sekolah, selempang, bahu, jinjing, belanja), kacamata (10 model), dasi, jam tangan, jepit rambut, topi. Pakai saat menambah, memperbaiki, atau membuat aksesori baru pada karakter, termasuk keluhan aksesori melayang atau tembus. Dipakai bersama threejs-character.
---

# Aksesori karakter

Pelengkap `threejs-character` (harus terpasang bersebelahan). Gaya tetap vinyl toy; yang dibuat realistis adalah cara menempelnya.

## Pakai

- Demo dengan tombol aksesori: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/aksesoris.js` sesudah inti karakter, lalu `const aks = buatAksesoris(); aks.pasang({dasi: true, jam: true, jepit: true})`.
- Drama 3D: `buatKarakter(THREE, scene, {aksesoris: {dasi: true}})`.
- Panggil `pasang()` lagi setiap baju, kepala, topi, atau umur berubah.

## Topi

`assets/topi.js` mengisi `hats`: Bucket, Kupluk, Topi pet, Peci, Pita. Saat bertopi, inti memangkas rambut bagian atas (`hatOn`) supaya tidak tembus.

## Kacamata

`assets/kacamata.js` mengisi `glasses`: Oval, Bulat, Kotak, Wayfarer, Cat eye, Aviator, Browline, Tanpa bingkai, Baca, Hitam. Model baru = satu entri `model({...})`. Pilih lewat baris Kacamata di demo, atau `cfg.kacamata` dan `cfg.warnaBingkai` di drama 3D. Gagang berjarak sekitar 1.11 dari pusat kepala supaya lewat di atas telinga dan hijab.

## Tas

`assets/tas.js` disisipkan di penanda `// TAS`. Pakai `aks.pasang({tas:'Ransel', warnaTas:'#b3242f'})`; semua model untuk laki-laki maupun perempuan. Tas gendong dan selempang menempel dengan raycast ke badan dan baju. Jinjing dan Belanja mengikuti tangan kanan dan selalu tergantung lurus. Rambut panjang dan jubah hijab tidak bergeser oleh tas, dan tas punggung bisa tembus lantai saat berbaring.

## Aturan menempel

1. **Jangan pakai koordinat tetap di permukaan yang berubah-ubah.** Baju, rambut, dan topi beda bentuk; cari permukaannya dengan `Raycaster`.
2. **Bentuk mengikuti lekuk.** Benda panjang (dasi, jepit, selempang, sabuk) dibuat dari banyak titik permukaan, bukan satu kotak atau kapsul.
3. **Jarak dari permukaan kecil:** .015–.025. Lebih besar terlihat melayang, nol akan berkedip (z-fighting).
4. **Melingkar kalau aslinya melingkar.** Jam, gelang, sabuk harus mengelilingi bagian tubuh, bukan tempelan di depan.
5. **Jadi anak dari bagian yang bergerak:** dasi dan tas gendong di `inner`, jam di `arms[1]`, topi, kacamata, dan jepit di `head`, tas jinjing mengikuti tangan.
6. **Yang tertutup jangan digambar:** jepit di bawah topi atau hijab.

## Cek

Lihat dari depan, samping 45°, dan dekat; di umur Anak dan Dewasa; minimal dua baju dan dua rambut; jam juga saat melambai. Kalau tidak bisa merender, bilang belum diverifikasi.
