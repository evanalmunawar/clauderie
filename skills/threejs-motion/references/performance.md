# Performa, terutama HP

Angka di bawah titik awal, bukan jaminan; ukur di perangkat nyata.

| Item | Target HP |
|---|---|
| Draw call | < 100 |
| Segitiga | < 300 ribu |
| Pixel ratio | maksimal 1.5–2 |
| Texture | ≤ 2048 px, KTX2 kalau banyak |
| Lampu berbayangan | 0–1, map 1024 |

## Urutan penanganan saat lag
1. Ukur: `renderer.info.render` (calls, triangles) dan frame time.
2. Fill rate (kecilkan jendela jadi lancar?): turunkan pixel ratio, kurangi post-processing, transparansi, transmission.
3. Draw call: instancing, batching, gabung geometry.
4. CPU: alokasi di loop, raycast berlebihan.
5. Loading: kompres model (`gltf-transform optimize`), lazy-load three.js untuk hero.

- Hentikan loop saat canvas di luar layar (`IntersectionObserver`) atau tab tersembunyi.
- Scene diam: render hanya saat berubah.
- Kualitas adaptif: kalau rata-rata frame > 22 ms selama 2 detik, turunkan pixel ratio; jangan naik-turun terus.
- `await renderer.compileAsync(scene, camera)` sebelum tampil supaya tidak tersendat di frame pertama.

## Bersih-bersih (SPA)
`setAnimationLoop(null)`, putuskan observer dan event listener, `controls.dispose()`, traverse scene untuk dispose geometry, material, **dan texture-nya**, lalu `renderer.dispose()`.
