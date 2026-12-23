---
name: threejs-character
description: Induk karakter 3D chibi/mainan three.js dari bentuk dasar tanpa file model — tubuh manekin polos berlutut dan bersiku, varian umur dan gender, mata, mulut, rambut, kumis, ekspresi, dan preset NPC. Pakai setiap kali diminta membuat karakter, avatar, maskot, atau NPC, walau user tidak menyebut "three.js".
---

# Karakter three.js

Induk keluarga skill karakter. Gaya vinyl toy: kepala bulat, warna rata, semua dari geometry bawaan. Gaya lain (realistis, anime detail, model glTF) di luar cakupan.

## Pembagian

| Skill | Isi |
|---|---|
| `threejs-character` | tubuh manekin polos (tanpa detail anatomi), mata, mulut, rambut, kumis/janggut, umur, gender, preset NPC, ekspor video |
| `threejs-character-fashion` | atasan, bawahan, outer, sepatu, kerudung, bentuk kepala, warna kulit, paket |
| `threejs-character-aksesoris` | topi, kacamata, tas, dasi, jam tangan, jepit rambut |
| `threejs-character-action` | gerakan badan |

Pelengkap dipasang bersebelahan dengan skill ini. Tanpa pelengkap, karakter tampil polos.

## Alur

1. Baca `assets/chibi-wardrobe.html` dan pakai ulang fungsinya, jangan tulis dari nol.
2. Tentukan kebutuhan (satu karakter, beberapa NPC, atau halaman ganti baju), lalu ambil pelengkap yang perlu saja.
3. Untuk mengubah tubuh atau rambut, baca `references/anatomy.md`. Untuk baju, aksesori, atau gerakan, baca `SKILL.md` pelengkapnya.
4. Demo lengkap: jalankan `scripts/pasang.py keluaran.html` milik `threejs-character-action`; ia ikut memasang fashion dan aksesori.
5. Cek dari depan, samping, **dan belakang**, di umur Anak dan Dewasa. Kalau tidak bisa menjalankan browser, bilang belum diverifikasi.

## Prinsip

- Karakter adalah **data**. NPC baru = objek baru, bukan kode baru.
- Tiap bagian adalah fungsi `g => {...}` dalam satu kamus; diganti lewat `swap()` yang men-dispose geometry lama.
- Material dipakai bersama per peran (`skin, cloth, acc, hair, pants`), jadi ganti warna cukup `material.color.set()`.
- Gerak halus (damping, delta time, reduced motion): ikuti `threejs-motion` kalau terpasang.

## Banyak NPC dalam satu scene

Demo ini untuk **satu** karakter: material dan `slot` bersifat global. Untuk beberapa karakter, bungkus jadi `createCharacter(config)` dengan `slot` dan material sendiri. Untuk kerumunan, gabungkan geometry per material dan cek `renderer.info.render.calls`.

## Banyak pemeran untuk video (drama-3d)

`python3 scripts/ekspor_karakter.py karakter.js` membuat `buatKarakter(THREE, scene, cfg)`; tiap pemeran berdiri sendiri. Pelengkap yang terpasang ikut otomatis.

- Inti: `preset`, `umur`, `gender`, `kepala`, `kumis`, `warnaBaju`, `warnaAksen`, `warnaRambut`.
- Fashion: `fashion` (nama paket atau objek pilihan), `baju`.
- Aksesori: `topi`, `kacamata`, `warnaBingkai`, `aksesoris: {tas, warnaTas, dasi, jam, jepit}`.

Kembaliannya `{group, head, pose(t, {bicara, kaget, senang, lambai, hadap}), aksi(nama, detik)}`; `aksi` hanya ada kalau skill action terpasang.

Skrip memotong demo di penanda `const mat=`, `// UI`, `const NPC={`, `const keys=`, dan menyisipkan pelengkap di `// HIJAB`, `// PAKAIAN`, `// TOPI`, `// KACAMATA`. Jangan hapus penanda itu.
