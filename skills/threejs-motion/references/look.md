# Cahaya, material, shader, efek

## Dasar yang paling berpengaruh
```js
renderer.toneMapping = THREE.ACESFilmicToneMapping; // atau AgX / Neutral (Neutral: warna produk akurat)
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();
```
Tanpa environment map, material metal terlihat hitam dan plastik terlihat mati.

- Texture warna: `texture.colorSpace = THREE.SRGBColorSpace`. Normal/roughness/metalness dibiarkan linear.

## Resep
| Suasana | Susunan |
|---|---|
| Studio produk | environment + 1 directional lembut + contact shadow |
| Dramatis | latar gelap, 1 key kuat, 1 rim warna kontras dari belakang, environment redup |
| Ramah/ilustratif | HemisphereLight + 1 directional, material matte (roughness 0.8+) |
| Sains/data | latar netral, cahaya rata, warna dipakai untuk data, bukan hiasan |

- Bayangan hanya dari 1 lampu. Kecilkan frustum `light.shadow.camera` ke area objek, atur `bias`/`normalBias`.
- `MeshPhysicalMaterial` (transmission, clearcoat) mahal: pakai hanya di objek fokus.
- Kedalaman: fog senada latar, variasi ukuran dan kecepatan antar lapisan.

## Shader: kalau material bawaan tidak cukup
Mulai dari pola ini; uniform diperbarui di loop, jangan bikin material baru.
```js
const mat = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color('#4cc9f0') } },
  vertexShader: /* glsl */`
    uniform float uTime;
    varying vec3 vN; varying vec3 vV;
    void main() {
      vec3 p = position + normal * sin(position.y * 4.0 + uTime * 2.0) * 0.05;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vN = normalize(normalMatrix * normal);
      vV = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */`
    uniform vec3 uColor;
    varying vec3 vN; varying vec3 vV;
    void main() {
      float fresnel = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 3.0);
      gl_FragColor = vec4(uColor * (0.15 + fresnel), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
});
```
Untuk sekadar memodifikasi PBR, pakai `onBeforeCompile` (WebGL) daripada menulis ulang lighting.
`ShaderMaterial` dan `onBeforeCompile` tidak jalan di `WebGPURenderer`; di sana pakai node material + TSL (`three/tsl`).

## Post-processing
```js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.4, 0.4, 0.85));
composer.addPass(new OutputPass()); // wajib terakhir: tone mapping + color space
// resize: composer.setPixelRatio(...) dan composer.setSize(w, h); loop: composer.render(dt)
```
Bloom tipis dan hanya untuk yang memang bercahaya. Antialias di composer: `SMAAPass` setelah OutputPass. Di HP pertimbangkan tanpa composer.
