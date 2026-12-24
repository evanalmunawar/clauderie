// Bangunan gaya mainan. Satuan = karakter chibi (tinggi ±3,7). Kaki di y=0, muka ke +z.
const BANGUNAN = {
  Rumah:     {lebar:9,  dalam:7, lantai:1, atap:'pelana', dinding:'#f3d9b1', warnaAtap:'#b5523b'},
  'Warung Jajanan': {lebar:9, dalam:5, lantai:1, atap:'limas', dinding:'#9fd0c4', warnaAtap:'#8a4b32', kanopi:'#e8554e', papan:'WARUNG JAJAN', depan:'jajanan'},
  'Warung Makan':   {lebar:9, dalam:5, lantai:1, atap:'limas', dinding:'#f3dc8f', warnaAtap:'#9a4a34', kanopi:'#2f8f6b', papan:'WARUNG NASI', depan:'masakan'},
  Ruko:      {lebar:7,  dalam:7, lantai:3, atap:'datar',  dinding:'#f2b56b', warnaAtap:'#7a6a60', kanopi:'#3f7d8c', papan:'TOKO'},
  Sekolah:   {lebar:19, dalam:7, lantai:2, atap:'pelana', dinding:'#fff1d0', warnaAtap:'#c2452f', papan:'SEKOLAH'},
  Masjid:    {lebar:11, dalam:9, lantai:1, atap:'kubah',  dinding:'#f4f1e6', warnaAtap:'#2f8f6b', menara:true},
  'Rumah Sakit': {lebar:17, dalam:8, lantai:3, atap:'datar', dinding:'#f7fafc', warnaAtap:'#4a9fb5', papan:'RUMAH SAKIT', salib:true},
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

  const warna = {};
  const w = h => warna[h] ||= mat(h);
  const duduk = []; // titik duduk NPC: {posisi, hadap}
  const lampu = [];
  const bohlam = mat('#fff4c2', {emissive:'#ffd35a', emissiveIntensity:1});
  const F = D/2, KAYU = w('#a86b3c'), TUA = w('#6e4326');
  const bola = simpan(new THREE.SphereGeometry(.5, 14, 10));
  const kursi = (x, z, panjang, ry, sandaran) => { // muka kursi ke +z lokal
    const c = Math.cos(ry), s = Math.sin(ry);
    const b = (u, y, v, p, t, l, m = KAYU) => box(m, x + c*u + s*v, y, z - s*u + c*v, p, t, l, ry);
    b(0, .9, 0, panjang, .18, .75);
    for (const u of [-1, 1]) { b(u*(panjang/2 - .2), .41, 0, .16, .82, .6, TUA);
      if (sandaran) b(u*(panjang/2 - .2), 1.55, -.34, .14, 1.2, .12, TUA); }
    if (sandaran) for (const y of [1.6, 2.05]) b(0, y, -.34, panjang, .28, .1);
    for (const u of [-.25, .25]) duduk.push({posisi:new THREE.Vector3(x + c*u*panjang, .99, z - s*u*panjang), hadap:ry});
  };
  const toples = (x, y, z, isi) => {
    taruh(silinder, w(isi), x, y + .3, z, .5, .6, .5);
    taruh(silinder, w('#d8443c'), x, y + .68, z, .56, .16, .56);
  };
  function warung() {
    box(w('#b9a58c'), 0, .1, 1.5, W + 1, .2, D + 5);
    box(M.dinding, 0, H/2 + .3, -F + .15, W, H, .3);
    for (const s of [-1, 1]) {
      box(M.dinding, s*(W/2 - .15), H/2 + .3, 0, .3, H, D);
      box(TUA, s*(W/2 - .2), H/2 + .3, F - .2, .35, H, .35);
    }
    box(M.trim, 0, H + .3, 0, W + .25, .25, D + .25);
    for (const y of [2.6, 3.7]) { // rak belakang
      box(KAYU, 0, y, -F + .6, W - 1, .12, .6);
      for (let i = 0; i < 12; i++) box(w(['#e8554e','#f2b134','#3f7d8c','#7bb04a'][i % 4]), -3.6 + i*.65, y + .36, -F + .6, .45, .6, .35);
    }
    if (c.depan === 'jajanan') {
      box(KAYU, -2.1, 1.1, F - .4, 4.4, 1.8, .8);
      box(M.trim, -2.1, 2.08, F - .25, 4.6, .16, 1.2);
      ['#f2b134','#e8884e','#f6e3a1','#7bb04a','#c96a9b','#d9a066'].forEach((h, i) => toples(-3.9 + i*.72, 2.16, F - .1, h));
      box(TUA, -2.1, 4.55, F, 4.6, .12, .12);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) // renteng sachet
        box(w(['#e8554e','#3f7d8c','#f2b134','#8a5bb5'][i % 4]), -4 + i*.54, 4.25 - j*.33, F + .05, .34, .28, .08);
      for (let i = 0; i < 5; i++) taruh(bola, w('#f4d03f'), 1 + (i % 3)*.12, 3.9 - i*.3, F, .34, .42, .34); // pisang gantung
      const x = 2.2, z = F + 2.7;
      box(KAYU, x, 1.65, z, 1.3, .16, 3.2);
      for (const a of [-1, 1]) for (const b of [-1, 1]) box(TUA, x + a*.5, .9, z + b*1.35, .16, 1.4, .16);
      for (const s of [-1, 1]) kursi(x + s*1.45, z, 3.4, -s*Math.PI/2, true); // berhadapan
      toples(x, 1.73, z - .9, '#f6e3a1'); toples(x, 1.73, z - .2, '#d9a066');
    } else {
      const L = W - 1.4, z = F - .4;
      box(KAYU, 0, .95, z, L, 1.5, 1.1);
      box(M.trim, 0, 1.73, z, L + .1, .1, 1.15);
      const lauk = ['#b5651d','#d9a441','#c0392b','#4e8f3a','#f1e3b0','#7a4a2e'];
      for (const [y, dz] of [[1.83, .2], [2.62, -.2]]) lauk.forEach((h, i) => {
        const x = -L/2 + L/6*(i + .5), m = w(y > 2 ? lauk[(i + 3) % 6] : h);
        taruh(silinder, M.trim, x, y, z + dz, 1.05, .08, .7);
        for (let k = 0; k < 5; k++) taruh(bola, m, x + (k % 3 - 1)*.27, y + .14 + (k > 2 ? .14 : 0), z + dz + (k % 2 - .5)*.2, .36, .26, .3);
      });
      box(M.trim, 0, 2.55, z - .2, L, .06, .7); // rak kaca atas
      const kaca = mat('#cfefff', {transparent:true, opacity:.18, roughness:.1, depthWrite:false});
      box(kaca, 0, 2.55, z + .53, L, 1.55, .04);
      for (const s of [-1, 1]) box(kaca, s*L/2, 2.55, z, .04, 1.55, 1.05);
      box(TUA, 0, 3.36, z, L + .15, .1, 1.15);
      for (let i = 0; i <= 3; i++) box(TUA, -L/2 + L/3*i, 2.55, z + .53, .1, 1.6, .1);
      box(KAYU, 0, 1.62, F + .65, L + .3, .16, 1.1); // meja menyatu ke etalase
      for (const x of [-L/2, 0, L/2]) box(TUA, x, .87, F + 1.05, .14, 1.34, .14);
      kursi(0, F + 2, L, Math.PI, false); // bangku tanpa sandaran
    }
  }

  // Bohlam gantung: bola menyala + satu PointLight per warung.
  function pasangLampu() {
    const z = F + 1.1;
    for (const x of [-2.8, 0, 2.8]) {
      box(TUA, x, 4.45, z, .04, .7, .04);
      taruh(silinder, TUA, x, 4.08, z, .2, .2, .2);
      taruh(bola, bohlam, x, 3.82, z, .4, .46, .4);
    }
    const p = new THREE.PointLight('#ffc45c', 10, 16, 2);
    p.position.set(0, 3.6, z); group.add(p); lampu.push(p);
  }

  if (c.depan) { warung(); pasangLampu(); } else {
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
  }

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

  if (c.salib) {
    const merah = mat('#d92f2f'), y = atas + 2;
    box(M.trim, 0, y, D/2 - .2, 3.2, 3.2, .3);
    box(merah, 0, y, D/2, 2.4, .8, .15);
    box(merah, 0, y, D/2, .8, 2.4, .15);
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
  group.traverse(x => { if (x.isMesh) { x.receiveShadow = true; x.castShadow = !x.material.transparent; } });

  return {
    group, nama,
    ukuran: {lebar:W, dalam:D, tinggi:H},
    pintu: new THREE.Vector3(c.depan === 'jajanan' ? -2 : 0, 0, D/2 + (c.depan === 'masakan' ? 3.2 : 1.6)), // titik berdiri NPC di depan
    duduk,
    malam(v) { // 0 siang, 1 malam
      M.kaca.emissiveIntensity = v;
      bohlam.emissiveIntensity = 1 + v;
      for (const p of lampu) p.intensity = 10 + 30*v;
    },
    buang() { group.traverse(x => x.isInstancedMesh && x.dispose()); milik.forEach(x => x.dispose()); group.removeFromParent(); },
  };
}
