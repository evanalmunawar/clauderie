# Visualisasi dan simulasi

## Kejujuran visual
- Sebutkan satuan, skala, dan penyederhanaan. Simulasi ilustratif dilabeli ilustratif; jangan mengarang data.
- Posisi dan panjang lebih akurat dibaca daripada volume dan warna. 3D hanya kalau datanya memang spasial; kalau tidak, sarankan 2D.
- Palet ramah buta warna (misal viridis), legenda dan label di HTML overlay (`Vector3.project(camera)` atau `CSS2DRenderer`).
- Beri kontrol: play/pause, reset, kecepatan, slider parameter utama.

## Langkah waktu tetap
Fisika dengan dt variabel jadi tidak stabil dan beda hasil antar perangkat.
```js
const STEP = 1 / 120;
let acc = 0;
function update(dt) {
  acc += Math.min(dt, 0.1) * speed;
  while (acc >= STEP) { prev.copy(state); simulate(state, STEP); acc -= STEP; }
  render(prev, state, acc / STEP); // interpolasi
}
```
- Acak pakai generator ber-seed supaya bisa diulang.
- Integrator: semi-implicit Euler untuk pegas/gravitasi; Verlet untuk kain/tali; RK4 kalau akurasi orbit penting.
- Rigid body dan tabrakan rumit: pakai Rapier, jangan tulis sendiri.

## Skala jumlah objek
| Jumlah | Teknik |
|---|---|
| < 200 | Mesh biasa |
| ratusan–puluhan ribu, geometry sama | `InstancedMesh` |
| geometry beda, material sama | `BatchedMesh` |
| ratusan ribu titik | `Points`, gerak di vertex shader |
| partikel saling mempengaruhi | `GPUComputationRenderer` atau WebGPU compute |

```js
const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
const dummy = new THREE.Object3D();
for (let i = 0; i < COUNT; i++) {
  dummy.position.fromArray(positions, i * 3);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}
mesh.instanceMatrix.needsUpdate = true;
mesh.computeBoundingSphere(); // ulangi kalau instance berpindah jauh, untuk culling & raycast
```
Raycast ke InstancedMesh mengembalikan `hit.instanceId`.
