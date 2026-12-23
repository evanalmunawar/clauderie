---
name: threejs-character-fashion
description: Pakaian untuk karakter chibi three.js yang bisa dicampur atau dipakai sepaket — atasan, celana, rok, outer (jaket, blazer, cardigan), sepatu, kerudung, bentuk kepala, warna kulit, dan paket seperti seragam, kantor, koko, muslimah. Pakai saat menambah atau mengganti baju, sepatu, outfit, atau bentuk kepala karakter. Dipakai bersama threejs-character.
---

# Fashion karakter

Pelengkap `threejs-character` (harus terpasang bersebelahan). Topi, kacamata, tas, dasi, jam, dan jepit ada di `threejs-character-aksesoris`.

## Pakai

- Demo: `python3 scripts/pasang.py keluaran.html`.
- Di kode sendiri: sisipkan `assets/fashion.js` sesudah inti karakter, lalu `const f = buatFashion(); f.pasang({atas:'Kemeja', bawah:'Rok panjang', luar:'Blazer', alas:'Flat', bentuk:'Oval'})`. Aksesori dipasang **sesudahnya**.
- Drama 3D: `buatKarakter(THREE, scene, {fashion: 'Kantor pria'})` atau objek pilihan seperti di atas.

## Menambah model

- Kerudung ada di `assets/hijab.js` (`hood()` + lilitan dagu + `cape()`).
- Gamis, Dress, Overall, dan baju bawaan lain ada di `assets/dasar.js`; tubuhnya milik `threejs-character`.
- Data di `assets/fashion.js`: `atasan`, `bawahan`, `outer`, `sepatu`, `kepala`, `PAKET`. Model baru = satu entri.
- Lapisan radius badan: atasan ≤ .55, outer ≥ .57. Outer terbuka di depan (`celah`) supaya atasan dan dasi terlihat.
- Lengan outer berhenti di atas pergelangan supaya jam tidak tertelan.
- `terusan: true` menghapus bawahan.
- Sepatu dibangun per kaki di `x`, alas di y = 0.
- Bentuk kepala hanya skala grup `head`, supaya rambut dan kacamata tetap menempel. Mengubah geometri kepala akan membuat rambut tembus.

## Cek

Depan dan samping 45°, umur Anak dan Dewasa, outer di atas terusan, rok dengan sepatu boots. Kalau tidak bisa merender, bilang belum diverifikasi.
