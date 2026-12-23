---
name: threejs-character
description: Induk karakter 3D chibi/mainan three.js dari bentuk dasar tanpa file model — tubuh manekin polos berlutut dan bersiku, varian umur dan gender, mata, mulut, rambut, kerudung, topi, kacamata, ekspresi, dan preset NPC. Pakai setiap kali diminta membuat karakter, avatar, maskot, atau NPC, walau user tidak menyebut "three.js".
---

# Karakter three.js

Gaya: vinyl toy. Kepala bulat, badan sederhana, warna rata, wajah kecil di bagian depan. Semua dari geometry bawaan.

## Pembagian

Skill ini induknya: **tubuh** manekin polos (kepala, leher, badan, bahu, lengan bersiku, tangan, kaki berlutut, telapak), mata, mulut, dan rambut. Tubuhnya tanpa detail anatomi. Baju ada di `threejs-character-fashion`; tanpa skill itu karakter tampil polos.

## Alur

1. Baca `assets/chibi-wardrobe.html`. Itu implementasi lengkap yang jadi acuan gaya; pakai ulang fungsinya, jangan tulis dari nol.
2. Tentukan kebutuhan: satu karakter, beberapa NPC, atau halaman ganti baju. Ambil hanya bagian yang perlu; panel UI tidak ikut kalau tidak diminta.
3. Untuk menambah model baju, rambut, kerudung, atau aksesori, baca `references/anatomy.md`.
4. Cek dari depan, samping, **dan belakang**, di umur Anak dan Dewasa. Bagian kepala yang pas di anak bisa tembus bahu di dewasa. Kalau tidak bisa menjalankan browser, bilang belum diverifikasi.

Dasi, jam tangan, jepit rambut, dan aksesori lain yang harus menempel rapi: pakai skill `threejs-character-aksesoris`.

Atasan, celana, rok, outer, sepatu, bentuk kepala, dan paket outfit: pakai skill `threejs-character-fashion`.

Gaya lain (realistis, anime detail, model glTF) di luar cakupan skill ini.

## Prinsip

- Karakter adalah **data**: `{umur, gender, kepala, baju, topi, kumis, kacamata, warna}`. NPC baru = objek baru, bukan kode baru.
- Tiap bagian adalah fungsi `g => {...}` dalam satu kamus; diganti lewat `swap()` yang men-dispose geometry lama.
- Material dipakai bersama per peran (`skin, cloth, acc, hair, pants`), jadi ganti warna cukup `material.color.set()`.

## Banyak NPC dalam satu scene

Demo ini untuk **satu** karakter: material dan `slot` bersifat global. Untuk beberapa karakter, bungkus jadi `createCharacter(config)` yang punya `slot` dan material warnanya sendiri, lalu kembalikan `{group, update(dt), dispose()}`. Geometry yang sama sebaiknya di-cache. Satu karakter bisa puluhan sampai ratusan mesh (keriting paling berat), jadi untuk kerumunan gabungkan geometry per material dan cek `renderer.info.render.calls`.

Gerakan badan (jalan, duduk, lambai, dan lainnya) ada di skill `threejs-character-action`.

Gerak (damping, delta time, reduced motion): ikuti skill `threejs-motion` kalau terpasang.

## Banyak pemeran untuk video (drama-3d)

`python3 scripts/ekspor_karakter.py karakter.js` membuat `buatKarakter(THREE, scene, cfg)` dari demo wardrobe, tiap pemeran berdiri sendiri. `cfg`: `preset` (nama NPC di demo) dan/atau `umur, gender, kepala, baju, topi, kumis, kacamata, warnaBaju, warnaAksen, warnaRambut`. Kembaliannya `{group, head, pose(t, {bicara, kaget, senang, lambai, hadap})}`. Skrip memotong demo di penanda `const mat=`, `// UI`, `const NPC={`, `const keys=`; jangan hapus penanda itu saat mengubah demo.
