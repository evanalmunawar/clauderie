export function buatRuangan(THREE, renderer, o = {}) {
  const {jendela = false, lantai = 0x8a5a36, dinding = 0x6f8577, langit = 0x221a3d} = o;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(langit);
  const hemi = new THREE.HemisphereLight(0xc3c9ff, 0x4a3020, 1.6);
  const sun = new THREE.DirectionalLight(0xffe0b0, 1.6); sun.position.set(4, 8, 6); sun.castShadow = true;
  const lamp = new THREE.PointLight(0xffb060, 8, 12); lamp.position.set(0, 3, 0);
  scene.add(hemi, sun, lamp);
  const box = (w, h, d, c, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), c.isMaterial ? c : new THREE.MeshStandardMaterial({color: c, roughness: .75}));
    m.position.set(x, y, z); m.receiveShadow = true; scene.add(m); return m;
  };
  box(9, .3, 6, lantai, 0, -.15, 0); box(9, 3.6, .2, dinding, 0, 1.8, -3); box(.2, 3.6, 6, dinding, -4.5, 1.8, 0);
  let tetes = [];
  if (jendela) {
    box(2.2, 1.5, .05, 0x0d1430, 1.9, 2.2, -2.87); box(.07, 1.5, .08, 0xd9c9a8, 1.9, 2.2, -2.83); box(2.3, .1, .15, 0xd9c9a8, 1.9, 1.43, -2.83);
    const air = new THREE.MeshBasicMaterial({color: 0x8fb4ff});
    tetes = [...Array(50)].map((_, i) => ({m: box(.012, .16, .01, air, .85 + (i * .617 % 1) * 2.1, 0, -2.82), o: i * i * .173 % 1}));
  }
  const gelap = new THREE.Color(langit), terang = new THREE.Color(0x8f9be0);
  return {scene, seek(t, tl) {
    const hujan = tl.adegan.some(a => a.suasana === 'hujan' && t >= a.mulai && t < a.selesai);
    let kilat = 0;
    for (const s of tl.sfx) if (s.jenis === 'petir' && t > s.pada && t < s.pada + .5) kilat += Math.abs(Math.sin((t - s.pada) * 25)) * (1 - (t - s.pada) * 2);
    hemi.intensity = 1.6 + kilat * 4; scene.background.copy(gelap).lerp(terang, Math.min(1, kilat));
    for (const d of tetes) { d.m.visible = hujan; d.m.position.y = 2.88 - ((t * 1.8 + d.o) % 1) * 1.36; }
  }};
}

export function papanNama(THREE, scene, teks, {x, y, z, w = 2.4, h = .6, latar = '#e8b04a', warna = '#3a2213'}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w);
  const q = c.getContext('2d'); q.fillStyle = latar; q.fillRect(0, 0, 512, c.height);
  q.fillStyle = warna; q.font = 'bold 58px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(teks, 256, c.height / 2, 480);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map})); m.position.set(x, y, z); scene.add(m); return m;
}

export function kamera(THREE, renderer, titik) {
  const {width, height} = renderer.domElement;
  const c = new THREE.PerspectiveCamera(36, width / height, .1, 100);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), look = new THREE.Vector3();
  return t => {
    a.fromArray(titik[0].dari); look.fromArray(titik[0].lihat);
    for (const p of titik.slice(1)) {
      let k = Math.min(1, Math.max(0, (t - p.t) / .8)); k = k * k * (3 - 2 * k);
      a.lerp(b.fromArray(p.dari), k); look.lerp(b.fromArray(p.lihat), k);
    }
    c.position.copy(a); if (c.aspect < 1) c.position.multiplyScalar(1.6); c.lookAt(look); return c;
  };
}

// Meja kasir dengan satu gelas yang bisa jatuh dan pecah pada detik `pada`.
export function mejaKasir(THREE, scene, pada = Infinity) {
  const mat = c => new THREE.MeshStandardMaterial({color: c, roughness: .75});
  const tambah = (g, c, x, y, z) => { const m = new THREE.Mesh(g, mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  tambah(new THREE.BoxGeometry(2.6, .85, .7), 0x6b3e22, -.2, .42, -1);
  tambah(new THREE.BoxGeometry(2.8, .1, .85), 0xd8b98a, -.2, .9, -1);
  const gelas = new THREE.CylinderGeometry(.11, .09, .24, 20);
  for (const x of [-1.2, -.8]) tambah(gelas, 0xf1ece2, x, 1.07, -1);
  const jatuh = tambah(gelas, 0xf1ece2, 1.05, 1.07, -.75);
  const serpih = [...Array(9)].map(() => tambah(new THREE.BoxGeometry(.1, .04, .07), 0xf1ece2, 0, 0, 0));
  return t => {
    const f = Math.min(1, Math.max(0, (t - pada + .45) / .45)), k = Math.min(1, Math.max(0, (t - pada) / .35));
    jatuh.visible = t < pada; jatuh.position.set(1.05 + f * .4, 1.07 - f * f * .95, -.75 + f * .7); jatuh.rotation.z = -f * 2.5;
    serpih.forEach((m, i) => { const s = i * 2.4; m.visible = t >= pada; m.rotation.y = s; m.position.set(1.45 + Math.cos(s) * k * .55, .03 + Math.sin(k * 3.14) * .25, .05 + Math.sin(s) * k * .4); });
  };
}
