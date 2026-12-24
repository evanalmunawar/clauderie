// Bangunan gaya mainan. Satuan = karakter chibi (tinggi ±3,7). Kaki di y=0, muka ke +z.
const BANGUNAN = {
  Rumah:     {lebar:9,  dalam:7, lantai:1, atap:'pelana', dinding:'#f3d9b1', warnaAtap:'#b5523b'},
  Warung:    {lebar:7,  dalam:5, lantai:1, atap:'limas',  dinding:'#9fd0c4', warnaAtap:'#8a4b32', kanopi:'#e8554e', papan:'WARUNG'},
  Ruko:      {lebar:7,  dalam:7, lantai:3, atap:'datar',  dinding:'#f2b56b', warnaAtap:'#7a6a60', kanopi:'#3f7d8c', papan:'TOKO'},
  Sekolah:   {lebar:19, dalam:7, lantai:2, atap:'pelana', dinding:'#fff1d0', warnaAtap:'#c2452f', papan:'SEKOLAH'},
  Masjid:    {lebar:11, dalam:9, lantai:1, atap:'kubah',  dinding:'#f4f1e6', warnaAtap:'#2f8f6b', menara:true},
  Apartemen: {lebar:11, dalam:8, lantai:5, atap:'datar',  dinding:'#c9d3e8', warnaAtap:'#5b6478'},
};

function buatBangunan(THREE, cfg = 'Rumah') {
  const nama = typeof cfg === 'string' ? cfg : cfg.jenis || 'Rumah';
  const c = {...BANGUNAN[nama], ...(typeof cfg === 'object' ? cfg : {})};
  const {lebar:W, dalam:D, lantai:N} = c, T = 5, H = N * T;
  const group = new THREE.Group(), antre = new Map(), milik = [];
  const simpan = x => (milik.push(x), x);
  const mat = (color, o) => simpan(new THREE.MeshStandardMaterial({color, roughness:.8, ...o}));
  const M = {dinding:mat(c.dinding), atap:mat(c.warnaAtap), trim:mat('#fffaf0'), pintu:mat('#7a4a2e'),
    kaca:mat('#8fc7e8', {roughness:.25, emissive:'#ffc860', emissiveIntensity:0}), kanopi:mat(c.kanopi || c.warnaAtap)};
  const kotak = simpan(new THREE.BoxGeometry(1, 1, 1));
  const silinder = simpan(new THREE.CylinderGeometry(.5, .5, 1, 20));
  const kubah = simpan(new THREE.SphereGeometry(.5, 32, 16, 0, Math.PI*2, 0, Math.PI/2));
  const o = new THREE.Object3D();
  // Bentuk berulang dikumpulkan dulu, lalu jadi InstancedMesh: draw call tetap sedikit.
  const taruh = (geo, m, x, y, z, sx, sy, sz, ry = 0) => {
    o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(0, ry, 0); o.updateMatrix();
    const k = geo.uuid + m.uuid;
    if (!antre.has(k)) antre.set(k, {geo, m, list:[]});
    antre.get(k).list.push(o.matrix.clone());
  };
  const box = (m, x, y, z, w, h, d, ry) => taruh(kotak, m, x, y, z, w, h, d, ry);

  box(M.trim, 0, .15, 0, W + .6, .3, D + .6);
  box(M.dinding, 0, H/2 + .3, 0, W, H, D);
  for (let i = 1; i <= N; i++) box(M.trim, 0, i*T + .3, 0, W + .25, .25, D + .25);

  // Jendela di empat sisi; lantai dasar depan menyisakan tempat pintu.
  const sisi = [[0, D/2, W, 0], [0, -D/2, W, Math.PI], [W/2, 0, D, Math.PI/2], [-W/2, 0, D, -Math.PI/2]];
  sisi.forEach(([sx, sz, p, ry], s) => {
    const n = Math.max(1, Math.floor(p / 3)), jarak = p / n;
    const nx = Math.sin(ry), nz = Math.cos(ry);
    for (let l = 0; l < N; l++) for (let i = 0; i < n; i++) {
      const u = -p/2 + jarak*(i + .5);
      if (s === 0 && l === 0 && Math.abs(u) < 2.3) continue;
      const x = sx + Math.cos(ry)*u, z = sz - Math.sin(ry)*u, y = l*T + 3.1;
      box(M.trim, x + nx*.04, y, z + nz*.04, 1.8, 2, .12, ry);
      box(M.kaca, x + nx*.12, y, z + nz*.12, 1.5, 1.7, .06, ry);
      box(M.trim, x + nx*.17, y, z + nz*.17, .1, 1.7, .06, ry);
      box(M.trim, x + nx*.2, y - 1.1, z + nz*.2, 2.1, .18, .4, ry);
    }
  });

  // Pintu setinggi 4,2 supaya chibi muat.
  box(M.trim, 0, 2.5, D/2 + .05, 2.5, 4.45, .12);
  box(M.pintu, 0, 2.4, D/2 + .13, 2.1, 4.2, .1);
  box(M.trim, .65, 2.3, D/2 + .22, .18, .18, .12);
  box(M.trim, 0, .1, D/2 + .9, 3.2, .2, 1.2);

  if (c.kanopi) for (let i = 0, n = Math.round(W/.8); i < n; i++)
    box(i % 2 ? M.trim : M.kanopi, -W/2 + W/n*(i + .5), 4.85, D/2 + .8, W/n, .2, 1.7);

  const atas = H + .42;
  if (c.atap === 'pelana') {
    const s = new THREE.Shape([[-D/2 - .6, 0], [D/2 + .6, 0], [0, D*.38]].map(([x, y]) => new THREE.Vector2(x, y)));
    const g = simpan(new THREE.ExtrudeGeometry(s, {depth:W + .8, bevelEnabled:false}));
    g.translate(0, 0, -(W + .8)/2); g.rotateY(Math.PI/2);
    const m = new THREE.Mesh(g, [M.dinding, M.atap]); // [ujung segitiga, bidang miring]
    m.position.y = atas; group.add(m);
  } else if (c.atap === 'limas') {
    const g = simpan(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4));
    g.rotateY(Math.PI/4);
    taruh(g, M.atap, 0, atas + 1.4, 0, W + 1.2, 2.8, D + 1.2);
  } else {
    for (const s of [-1, 1]) {
      box(M.atap, 0, atas + .3, s*(D/2 - .15), W, .6, .3);
      box(M.atap, s*(W/2 - .15), atas + .3, 0, .3, .6, D - .6);
    }
    if (c.atap === 'kubah') {
      const r = Math.min(W, D)*.62;
      taruh(silinder, M.trim, 0, atas + .5, 0, r, 1, r);
      taruh(kubah, M.atap, 0, atas + 1, 0, r, r*1.15, r);
      taruh(silinder, M.pintu, 0, atas + 1.4 + r*.575, 0, .15, 1, .15);
    } else box(M.trim, W/4, atas + .6, -D/4, 1.8, 1.2, 1.8);
  }

  if (c.menara) {
    const x = W/2 + 1.6, t = H + 6;
    taruh(silinder, M.dinding, x, t/2, 0, 1.6, t, 1.6);
    taruh(silinder, M.trim, x, t, 0, 2.3, .35, 2.3);
    taruh(kubah, M.atap, x, t + .17, 0, 1.8, 2.4, 1.8);
  }

  if (c.papan) {
    const k = document.createElement('canvas'); k.width = 512; k.height = 96;
    const g = k.getContext('2d');
    g.fillStyle = '#33261f'; g.fillRect(0, 0, 512, 96);
    g.fillStyle = '#fff3d6'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(c.papan, 256, 52, 480);
    const tex = simpan(new THREE.CanvasTexture(k)); tex.colorSpace = THREE.SRGBColorSpace;
    const w = Math.min(W*.75, 6);
    const p = new THREE.Mesh(simpan(new THREE.PlaneGeometry(w, w*96/512)), simpan(new THREE.MeshBasicMaterial({map:tex})));
    p.position.set(0, c.kanopi ? 5.55 : 5.3, D/2 + (c.kanopi ? 1.0 : .25)); group.add(p);
  }

  for (const {geo, m, list} of antre.values()) {
    const im = new THREE.InstancedMesh(geo, m, list.length);
    list.forEach((mx, i) => im.setMatrixAt(i, mx));
    group.add(im);
  }
  group.traverse(x => { if (x.isMesh) x.castShadow = x.receiveShadow = true; });

  return {
    group, nama,
    ukuran: {lebar:W, dalam:D, tinggi:H},
    pintu: new THREE.Vector3(0, 0, D/2 + 1.6), // titik berdiri NPC di depan pintu
    malam(v) { M.kaca.emissiveIntensity = v; }, // 0 siang, 1 malam
    buang() { group.traverse(x => x.isInstancedMesh && x.dispose()); milik.forEach(x => x.dispose()); group.removeFromParent(); },
  };
}
