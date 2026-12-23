---
name: threejs-motion
description: Panduan menulis kode three.js berkualitas untuk motion dan 3D — animasi frame-rate independent, easing/spring, model glTF, interaksi, lighting/material/shader/efek, visualisasi & simulasi, performa di HP, dan verifikasi hasil. Pakai setiap kali membuat atau memperbaiki sesuatu dengan three.js, WebGL, atau visual 3D bergerak, walau user tidak menyebut "three.js".
---

# Three.js Motion & 3D

three.js sudah kuat. Yang membedakan hasil bagus dan hasil "demo kubus" adalah cara menulisnya.

## Alur kerja

1. **Tentukan apa yang harus terasa**, satu kalimat: apa fokusnya, apa yang bergerak, kenapa bergerak. Gerak tanpa alasan dibuang.
2. **Cek versi**: `npm ls three` atau URL di import map. Ikuti versi project; jangan upgrade tanpa diminta. Project baru: versi stabil yang sudah berumur minimal 2 minggu, di-pin persis.
3. **Mulai dari `assets/starter.html`** (loop, resize, DPR, reduced motion, jeda saat tak terlihat sudah beres). Di project yang sudah ada, pakai strukturnya dan ambil bagian yang kurang saja.
4. **Bangun berurutan**: komposisi & kamera → cahaya & material → gerak → interaksi → efek. Efek tidak menyelamatkan komposisi yang lemah.
5. **Verifikasi** (lihat bawah) sebelum menyerahkan.

## Baca referensi sesuai kebutuhan

| Kalau mengerjakan | Baca |
|---|---|
| Animasi, transisi, kamera, klik/hover/drag, model glTF | `references/motion.md` |
| Lighting, material, shader, bloom, warna | `references/look.md` |
| Data, ribuan objek, partikel, fisika | `references/simulation.md` |
| Lag, HP, memori, loading | `references/performance.md` |

## Aturan yang selalu berlaku

- Semua gerak memakai **delta time** dalam detik, bukan `+= 0.01` per frame.
- Batasi delta (`Math.min(dt, 1/30)`) supaya tidak melompat setelah tab ditinggal.
- Jangan membuat `Vector3`, geometry, atau material di dalam loop.
- `setPixelRatio(Math.min(devicePixelRatio, 2))`.
- Hormati `prefers-reduced-motion`: matikan gerak otomatis, interaksi tetap jalan.
- Selalu ada fallback kalau WebGL gagal.
- Yang dibuang dari scene harus di-`dispose()`.

## API yang sering salah

| Jangan | Pakai | Sejak |
|---|---|---|
| `new THREE.Clock()` | `new THREE.Timer()` | r183 |
| `PCFSoftShadowMap` (WebGLRenderer) | `PCFShadowMap` atau `VSMShadowMap` | r182 |
| `RGBELoader` | `HDRLoader` | r180 |
| `outputEncoding`, `sRGBEncoding` | `outputColorSpace`, `SRGBColorSpace` | r152 |
| `<script src=".../three.min.js">` | ES module + import map | r161 |
| `PostProcessing` (WebGPU) | `RenderPipeline` | r183 |
| `renderAsync()` | `await renderer.init()` lalu `render()` | r181 |

Kalau project masih versi lama (misalnya lingkungan yang cuma menyediakan r128), tulis untuk versi itu.

Cek otomatis: `python3 scripts/check_three.py <file-atau-folder>`.

## Verifikasi

Kalau bisa menjalankan browser:
1. Buka halamannya, pastikan console bersih.
2. Screenshot di ukuran desktop dan HP (390×844). **Lihat gambarnya**: objek terpotong? terlalu gelap atau terbakar? fokus jelas?
3. Untuk gerak, ambil dua screenshot berjarak ~1 detik dan pastikan berbeda (dan sama saat reduced motion).
4. Cek `renderer.info.render.calls`.

Kalau tidak bisa, bilang terus terang bahwa hasil visual belum diverifikasi.
