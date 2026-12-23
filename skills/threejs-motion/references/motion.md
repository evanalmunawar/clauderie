# Motion, interaksi, dan model

## Pilih jenis gerak

| Kebutuhan | Teknik |
|---|---|
| Mengejar target yang bisa berubah (pointer, kamera follow) | damping |
| Terasa punya massa, boleh overshoot | spring |
| Transisi A→B berdurasi pasti | tween + easing |
| Gerak latar yang hidup | sinus beberapa frekuensi / noise, amplitudo kecil |

```js
// Damping: hasil sama di 60 Hz maupun 120 Hz
obj.position.x = THREE.MathUtils.damp(obj.position.x, targetX, 8, dt);
camera.quaternion.slerp(targetQuat, 1 - Math.exp(-8 * dt));

// Spring (semi-implicit Euler)
function spring(s, target, dt, k = 170, c = 20) {
  s.v += (k * (target - s.x) - c * s.v) * dt;
  s.x += s.v * dt;
  return s.x;
}

// Tween kecil tanpa library
const easeOutCubic = t => 1 - (1 - t) ** 3;
const easeInOutCubic = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
function progress(elapsed, start, duration) {
  return THREE.MathUtils.clamp((elapsed - start) / duration, 0, 1);
}
```

## Ritme
- Umpan balik UI 0.15–0.25 dtk, perpindahan objek 0.4–0.8 dtk, gerak kamera 0.8–1.6 dtk.
- Masuk pakai ease-out, pindah pakai ease-in-out. Linear hanya untuk rotasi/aliran konstan.
- Banyak objek: stagger 30–80 ms, total dijaga di bawah ~1 dtk.
- Satu gerak utama; sisanya pelan. Kalau semua bergerak, tidak ada yang menonjol.
- Gerak bisa dipotong: input baru mengganti target dari posisi sekarang, jangan antre.

## Kamera dan interaksi
- `OrbitControls` dengan `enableDamping = true`, panggil `controls.update(dt)` tiap frame. Batasi `minDistance`, `maxDistance`, `maxPolarAngle`.
- Jangan animasikan kamera sambil controls aktif: set `controls.enabled = false`, animasikan posisi dan `controls.target`, lalu aktifkan lagi.
- Pakai Pointer Events (mouse + sentuh), hitung NDC dari `getBoundingClientRect()`, bukan ukuran window.
- Bedakan tap dari drag: anggap klik hanya kalau pointer bergeser < 6 px.
- Raycast maksimal sekali per frame, hanya ke daftar objek yang bisa diklik.
- Set `touch-action: none` di canvas yang bisa di-drag; kalau canvas cuma latar, jangan blokir scroll.
- Sediakan tombol HTML untuk aksi penting supaya bisa dipakai lewat keyboard.

## Model glTF dan animasinya

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const loader = new GLTFLoader();
const draco = new DRACOLoader().setDecoderPath('/draco/'); // salin dari examples/jsm/libs/draco/
loader.setDRACOLoader(draco); // hanya kalau model terkompresi Draco

const gltf = await loader.loadAsync(url);
const model = gltf.scene;

// Normalisasi ukuran & posisi, model dari luar skalanya acak
const box = new THREE.Box3().setFromObject(model);
const size = box.getSize(new THREE.Vector3());
model.scale.setScalar(2 / Math.max(size.x, size.y, size.z));
box.setFromObject(model);
const center = box.getCenter(new THREE.Vector3());
model.position.x -= center.x;
model.position.z -= center.z;
model.position.y -= box.min.y; // berdiri di lantai
scene.add(model);

const mixer = new THREE.AnimationMixer(model);
const actions = Object.fromEntries(gltf.animations.map(c => [c.name, mixer.clipAction(c)]));
let current;
function play(name, fade = 0.3) {
  const next = actions[name];
  if (!next || next === current) return;
  next.reset().fadeIn(fade).play();
  current?.fadeOut(fade);
  current = next;
}
// di loop: mixer.update(dt)
```

- Cek nama clip yang benar-benar ada, jangan menebak.
- Clone model berkerangka pakai `SkeletonUtils.clone`, bukan `.clone()`.
- Tampilkan progres loading dan pesan kalau gagal.
- Tidak ada model? Susun dari primitive yang proporsional; jangan mengarang URL.
