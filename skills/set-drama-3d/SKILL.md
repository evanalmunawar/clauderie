---
name: set-drama-3d
description: Membangun tempat, properti, cahaya, cuaca, dan kamera untuk adegan drama 3D three.js bergaya diorama (ruangan terbuka, jendela hujan, papan nama). Pakai saat butuh latar, ruangan, warung, kamar, jalan, atau gerak kamera untuk video cerita.
---

# Set drama 3D

`assets/set.js`:

- `buatRuangan(THREE, renderer, {jendela, lantai, dinding, langit})` → `{scene, seek(t, tl)}`. `seek` mengatur hujan dan kilat petir dari `tl`.
- `mejaKasir(THREE, scene, pada)` → `update(t)`: meja dengan gelas yang jatuh pada detik `pada`.
- `papanNama(THREE, scene, teks, {x, y, z, w, h, latar, warna})`
- `kamera(THREE, renderer, [{t, dari:[x,y,z], lihat:[x,y,z]}])` → `cam(t)`, berpindah halus 0,8 detik ke tiap titik.

Skala: lantai 9×6, dinding belakang di z=-3, tinggi 3,6. Karakter chibi di-scale sekitar 0,55.

Tempat baru: tambah fungsi di `set.js` dari geometry dasar, dengan bentuk dan nama kembalian yang sama. Dua dinding saja (belakang dan kiri) supaya kamera bebas. Semua gerak dihitung dari `t`.
