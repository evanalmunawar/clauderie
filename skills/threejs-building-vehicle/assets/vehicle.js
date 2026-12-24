// Kendaraan gaya mainan. Satuan = karakter chibi. Muka ke +x, roda menapak di y=0.

// Gabungkan semua mesh berwarna polos di bawah `akar` jadi satu mesh (satu draw call), memakai warna per titik.
// Mesh bercahaya, tembus pandang, bertekstur, atau multi-material dibiarkan.
function gabungMesh(THREE, akar) {
  akar.updateMatrixWorld(true);
  const balik = akar.matrixWorld.clone().invert(), pos = [], nor = [], col = [], buang = [];
  const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), n = new THREE.Matrix3();
  akar.traverse(o => {
    const m = o.material;
    if (!o.isMesh || Array.isArray(m) || !m.isMeshStandardMaterial || m.map || m.transparent || m.emissive.getHex()) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < (o.isInstancedMesh ? o.count : 1); i++) {
      if (o.isInstancedMesh) { o.getMatrixAt(i, m4); m4.premultiply(o.matrixWorld); } else m4.copy(o.matrixWorld);
      m4.premultiply(balik); n.getNormalMatrix(m4);
      for (let k = 0; k < P.count; k++) {
        v.fromBufferAttribute(P, k).applyMatrix4(m4); pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, k).applyMatrix3(n).normalize(); nor.push(v.x, v.y, v.z);
        col.push(m.color.r, m.color.g, m.color.b);
      }
    }
    if (g !== o.geometry) g.dispose();
    buang.push(o);
  });
  buang.forEach(o => o.removeFromParent());
  const g = new THREE.BufferGeometry();
  for (const [nama, data] of [['position', pos], ['normal', nor], ['color', col]]) g.setAttribute(nama, new THREE.Float32BufferAttribute(data, 3));
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({vertexColors:true, roughness:.75}));
  mesh.receiveShadow = mesh.castShadow = true; akar.add(mesh); return mesh;
}

const KENDARAAN = {
  'Motor':  {panjang:4.2, warna:'#d8443c', laju:9},
  'Sepeda': {panjang:4,   warna:'#2f8f6b', laju:4},
  'Mobil':  {panjang:7,   warna:'#3f7dd1', laju:9},
  'Becak':  {panjang:5.8, warna:'#2f9fb0', laju:3.5},
  'Bajaj':  {panjang:5,   warna:'#f28a2e', laju:6},
  'Bus':    {panjang:13,  warna:'#f2b934', laju:7},
  'Truk':   {panjang:11,  warna:'#d8443c', laju:6.5},
};

function buatKendaraan(THREE, cfg = 'Mobil') {
  const nama = typeof cfg === 'string' ? cfg : cfg.jenis || 'Mobil';
  const c = {...KENDARAAN[nama], ...(typeof cfg === 'object' ? cfg : {})};
  const group = new THREE.Group(), badan = new THREE.Group(), roda = [], mat = {};
  const w = (h, o) => mat[h] ||= new THREE.MeshStandardMaterial({color:h, roughness:.7, ...o});
  const lampu = w('#fff6c4', {emissive:'#ffdd66', emissiveIntensity:.15}), rem = w('#ff4040', {emissive:'#ff2020', emissiveIntensity:.15});
  const geo = {box:new THREE.BoxGeometry(1, 1, 1), tab:new THREE.CylinderGeometry(.5, .5, 1, 14), bola:new THREE.SphereGeometry(.5, 12, 8)};
  const taruh = (p, b, m, x, y, z, sx, sy, sz, rz = 0, rx = 0) => {
    const o = new THREE.Mesh(geo[b], typeof m === 'string' ? w(m) : m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, 0, rz); p.add(o); return o;
  };
  const box = (...a) => taruh(badan, 'box', ...a), tab = (...a) => taruh(badan, 'tab', ...a), bola = (...a) => taruh(badan, 'bola', ...a);
  const batang = (h, x1, y1, x2, y2, z = 0, t = .16) => box(h, (x1 + x2)/2, (y1 + y2)/2, z, Math.hypot(x2 - x1, y2 - y1), t, t, Math.atan2(y2 - y1, x2 - x1));
  const Q = Math.PI/2;
  const ban = (x, r, z, tebal = .4, jari = false) => { // satu roda, poros di sumbu z
    const g = new THREE.Group();
    if (jari) { // roda jari-jari (sepeda, becak)
      const cincin = new THREE.Mesh(new THREE.TorusGeometry(r - .08, .08, 6, 20), w('#22262a')); g.add(cincin);
      for (let i = 0; i < 4; i++) taruh(g, 'box', '#b7c0c8', 0, 0, 0, r*1.9, .05, .05, i*Math.PI/4);
    } else {
      taruh(g, 'tab', '#22262a', 0, 0, 0, r*2, tebal, r*2, 0, Q); taruh(g, 'tab', '#c8ced4', 0, 0, 0, r, tebal + .06, r, 0, Q);
      taruh(g, 'box', '#77818a', 0, 0, 0, r*.9, .14, tebal + .1);
    }
    gabungMesh(THREE, g); g.position.set(x, r, z); group.add(g); roda.push({g, r});
  };
  const pasangan = (x, r, z, t) => { ban(x, r, z, t); ban(x, r, -z, t); };
  const lampuDepan = (x, y, z) => { for (const s of z ? [-z, z] : [0]) box(lampu, x, y, s, .12, .3, .45); };
  const lampuBelakang = (x, y, z) => { for (const s of z ? [-z, z] : [0]) box(rem, x, y, s, .1, .25, .35); };
  const orang = (x, y, baju, helm = true) => { // pengendara sederhana, duduk di y
    tab(baju, x, y + .75, 0, .9, 1.3, 1); bola('#ffd7bd', x + .1, y + 1.95, 0, 1.15, 1.15, 1.15);
    bola(helm ? '#33393f' : '#4a2f27', x + .03, y + 2.2, 0, 1.3, .95, 1.3);
    for (const s of [-.3, .3]) { batang('#4b5575', x, y + .15, x + .9, y - .05, s, .35); batang('#4b5575', x + .9, y - .05, x + 1.05, y - .9, s, .3); batang(baju, x + .1, y + 1.2, x + 1.2, y + .65, s*1.6, .25); }
  };

  if (nama === 'Motor') {
    ban(1.4, .75, 0, .45); ban(-1.4, .75, 0, .45);
    box(c.warna, -.3, 1.35, 0, 2.3, .65, .8); box('#22262a', -.65, 1.78, 0, 1.6, .22, .7); box('#77818a', 0, .85, 0, 1.2, .55, .65);
    batang('#77818a', 1.4, .75, .95, 2.5, .25); batang('#77818a', 1.4, .75, .95, 2.5, -.25); box(c.warna, 1, 2.05, 0, .55, .8, .85); box('#22262a', .9, 2.55, 0, .14, .14, 1.5);
    lampuDepan(1.32, 2.15, 0); lampuBelakang(-1.9, 1.4, 0); orang(-.55, 1.85, '#2f7f86');
  } else if (nama === 'Sepeda') {
    ban(1.35, .95, 0, .2, true); ban(-1.35, .95, 0, .2, true);
    batang(c.warna, -1.35, .95, -.2, .95); batang(c.warna, -.2, .95, -.6, 2.1); batang(c.warna, -1.35, .95, -.6, 2.1); batang(c.warna, -.6, 1.95, .9, 2.05); batang(c.warna, -.2, .95, .9, 2.05); batang(c.warna, 1.35, .95, .85, 2.5);
    box('#22262a', -.65, 2.18, 0, .7, .16, .4); box('#22262a', .85, 2.55, 0, .14, .14, 1.2); orang(-.65, 2.2, '#e8884e', false);
  } else if (nama === 'Mobil') {
    pasangan(2.2, .75, 1.55, .5); pasangan(-2.2, .75, 1.55, .5);
    box(c.warna, 0, 1.45, 0, 7, 1.4, 3.3); box(c.warna, -.5, 3.35, 0, 3.9, .2, 3.1); box('#9fd4f0', -.5, 2.7, 0, 3.7, 1.15, 3);
    for (const x of [-2.35, -.6, 1.35]) for (const z of [-1.52, 1.52]) box(c.warna, x, 2.7, z, .22, 1.2, .1);
    box('#33393f', 3.55, 1.05, 0, .2, .45, 3.2); box('#33393f', -3.55, 1.05, 0, .2, .45, 3.2); lampuDepan(3.52, 1.7, 1.1); lampuBelakang(-3.52, 1.75, 1.2);
  } else if (nama === 'Becak') {
    ban(1.5, .85, 1.25, .16, true); ban(1.5, .85, -1.25, .16, true); ban(-2, .95, 0, .18, true);
    box(c.warna, 1.6, 1.25, 0, 2.2, .35, 2.3); box('#e8554e', 1.25, 1.75, 0, 1.2, .65, 2); box(c.warna, .65, 2.3, 0, .25, 1.8, 2.2);
    for (const z of [-1.1, 1.1]) { box(c.warna, 1.6, 1.8, z, 2, .85, .14); batang('#3c434a', .75, 2.3, .9, 3.9, z, .1); }
    box('#f2b134', 1.45, 4, 0, 1.9, .16, 2.4); batang('#3c434a', .6, 1.2, -2, .95); batang('#3c434a', -.9, 1.1, -1.25, 2.3); box('#22262a', -1.3, 2.38, 0, .7, .16, .45);
    batang('#3c434a', -.3, 1.2, -.3, 2.8); box('#22262a', -.3, 2.85, 0, .14, .14, 1.5); orang(-1.3, 2.4, '#7bb04a', false); box('#d9a441', -1.2, 4.95, 0, 1.6, .14, 1.6);
  } else if (nama === 'Bajaj') {
    ban(1.85, .65, 0, .4); pasangan(-1.5, .65, 1.2, .4);
    box(c.warna, -.5, 1.35, 0, 3.8, 1, 2.7); box(c.warna, 1.75, 1.6, 0, .9, 1.3, 1.5); box(c.warna, -2.2, 2.5, 0, .4, 1.6, 2.7);
    for (const z of [-1.28, 1.28]) for (const x of [1.3, -.2, -2.2]) box('#33393f', x, 2.8, z, .14, 1.9, .14);
    box('#9fd4f0', 1.38, 2.85, 0, .1, 1.3, 2.4); box('#2f4f8f', -.45, 3.85, 0, 3.9, .3, 2.8); box('#22262a', -1.4, 2.05, 0, .9, .4, 2.3);
    orang(.2, 1, '#3f7d8c', false); lampuDepan(2.22, 1.9, 0); lampuBelakang(-2.42, 1.6, 1);
  } else if (nama === 'Bus') {
    for (const x of [4.3, -4]) pasangan(x, .95, 1.85, .6);
    box(c.warna, 0, 2.1, 0, 13, 1.9, 4); box('#9fd4f0', 0, 3.8, 0, 12.7, 1.5, 3.85); box('#f4f1e6', 0, 4.85, 0, 13, .6, 4);
    for (let x = -6.3; x <= 6.4; x += 2.1) for (const z of [-1.95, 1.95]) box(c.warna, x, 3.8, z, .25, 1.55, .12);
    box('#2f4f8f', 0, 1.9, 0, 13.05, .35, 4.05); box('#33393f', 3.9, 2.4, 2.02, 1.3, 2.4, .08); box('#33393f', 3.9, 2.4, -2.02, 1.3, 2.4, .08);
    lampuDepan(6.52, 1.7, 1.35); lampuBelakang(-6.52, 1.8, 1.5);
  } else { // Truk
    for (const x of [3.6, -2, -4]) pasangan(x, .95, 1.8, .65);
    box('#33393f', -.3, 1.45, 0, 10.6, .5, 2.6); box(c.warna, 3.8, 2.6, 0, 2.8, 2, 3.9); box('#9fd4f0', 3.75, 4.15, 0, 2.75, 1.1, 3.75); box(c.warna, 3.7, 4.85, 0, 2.95, .35, 3.95);
    for (const z of [-1.9, 1.9]) { box(c.warna, 2.45, 4.15, z, .3, 1.2, .14); box(c.warna, 5.05, 4.15, z, .2, 1.2, .14); }
    box('#a86b3c', -1.8, 1.9, 0, 7.4, .35, 3.9); for (const z of [-1.9, 1.9]) for (const y of [2.5, 3.2]) box('#8a5a36', -1.8, y, z, 7.4, .5, .18);
    for (const x of [-5.45, 1.85]) box('#8a5a36', x, 2.85, 0, .18, 1.5, 3.9);
    for (let i = 0; i < 6; i++) box(i % 2 ? '#d9b77e' : '#c9a36a', -4.4 + (i % 3)*2.1, 2.7, i < 3 ? -.9 : .9, 1.8, 1.3, 1.6);
    lampuDepan(5.22, 2, 1.3); lampuBelakang(-5.6, 1.7, 1.4);
  }
  // lampu sein: [x depan, x belakang, y, setengah lebar]. Kiri kendaraan = -z.
  const SEIN = {Motor:[1.2, -1.85, 1.65, .5], Mobil:[3.5, -3.5, 1.35, 1.6], Bajaj:[2, -2.4, 1.45, 1.3], Bus:[6.5, -6.5, 1.3, 1.9], Truk:[5.2, -5.55, 1.55, 1.85]}[nama];
  const sein = [-1, 1].map(sisi => {
    const m = new THREE.MeshStandardMaterial({color:'#b36b00', emissive:'#ff9d00', emissiveIntensity:.02});
    mat['sein' + sisi] = m;
    if (SEIN) for (const x of [SEIN[0], SEIN[1]]) box(m, x, SEIN[2], sisi*SEIN[3], .28, .28, .22);
    return m;
  });
  gabungMesh(THREE, badan); group.add(badan);

  return {
    group, nama, panjang:c.panjang, laju:c.laju,
    gerak(jarak) { for (const {g, r} of roda) g.rotation.z = -jarak/r; }, // jarak tempuh total
    malam(v) { lampu.emissiveIntensity = .15 + 1.8*v; rem.emissiveIntensity = .15 + .8*v; },
    sein(arah, nyala) { sein.forEach((m, i) => m.emissiveIntensity = nyala && arah === (i ? 1 : -1) ? 2.2 : .02); }, // -1 kiri, 1 kanan
    buang() { group.traverse(o => o.isMesh && o.geometry.dispose()); Object.values(geo).forEach(x => x.dispose()); Object.values(mat).forEach(x => x.dispose()); group.removeFromParent(); },
  };
}

// Lalu lintas di perempatan pada (0,0): lajur kiri, lurus / belok kiri / belok kanan, antre, patuh lampu merah.
// daftar: [jenis, arahX, arahZ, posisiAwal, belok?]. belok: -1 kiri, 0 lurus, 1 kanan (dipilih acak bila kosong).
// fase sama dengan buatJalan: 0 = arah x hijau, 2 = arah z hijau.
function buatRute(dx, dz, belok, ujung, lajur) {
  const kiri = [dz, -dx], e = [dx, dz];
  const f = belok ? [-belok*dz, belok*dx] : e; // arah keluar
  const awal = s => [e[0]*s + kiri[0]*lajur, e[1]*s + kiri[1]*lajur];
  if (!belok) return {f, s0:Infinity, titik:awal, sisa:s => ujung - s, keluarDi:h => h};
  const r = belok < 0 ? 5 : 9;                        // jari-jari: kiri pendek, kanan lebar
  const s0 = (belok < 0 ? -lajur : lajur) - r;        // mulai berbelok
  const u0 = (belok < 0 ? lajur : -lajur) + r;        // posisi di jalan keluar setelah belok
  const busur = r*Math.PI/2, p0 = awal(s0), kiri2 = [f[1], -f[0]];
  return {f, s0,
    titik(s) {
      if (s <= s0) return awal(s);
      if (s <= s0 + busur) { const a = (s - s0)/r, k = r*(1 - Math.cos(a)), m = r*Math.sin(a); return [p0[0] + f[0]*k + e[0]*m, p0[1] + f[1]*k + e[1]*m]; }
      const u = u0 + s - s0 - busur;
      return [f[0]*u + kiri2[0]*lajur, f[1]*u + kiri2[1]*lajur];
    },
    sisa:s => ujung - (u0 + s - s0 - busur),
    keluarDi:h => s0 + busur + h - u0,                // nilai s saat sudah h satuan melewati pusat
  };
}

function buatLaluLintas(THREE, scene, daftar, {ujung = 48, henti = 10.6, lajur = 3, acak = Math.random} = {}) {
  const pilihBelok = () => { const n = acak(); return n < .5 ? 0 : n < .75 ? -1 : 1; };
  const mobil = daftar.map(([jenis, dx, dz, s, belok = pilihBelok()]) => {
    const k = buatKendaraan(THREE, jenis); k.group.traverse(o => o.castShadow = false);
    const bayang = new THREE.Mesh(new THREE.PlaneGeometry(k.panjang, 2.4), new THREE.MeshBasicMaterial({color:'#000', transparent:true, opacity:.22, depthWrite:false}));
    bayang.rotation.x = -Math.PI/2; bayang.position.y = .16; k.group.add(bayang);
    scene.add(k.group);
    if (s > buatRute(dx, dz, belok, ujung, lajur).s0 - 6) belok = 0; // posisi awal sudah lewat titik belok
    return {k, dx, dz, s, belok, rute:buatRute(dx, dz, belok, ujung, lajur), v:0, tempuh:0, tunggu:false};
  });
  const muka = m => m.s + m.k.panjang/2, ekor = m => m.s - m.k.panjang/2;
  const diSimpang = m => !m.tunggu && muka(m) > -henti + .05 && ekor(m) < m.rute.keluarDi(henti);
  // Boleh bersamaan di simpang: satu arah datang, atau berhadapan tanpa ada yang belok kanan dan tujuannya beda.
  const cocok = (a, b) => (a.dx === b.dx && a.dz === b.dz) ||
    (a.dx === -b.dx && a.dz === -b.dz && a.belok < 1 && b.belok < 1 && (a.rute.f[0] !== b.rute.f[0] || a.rute.f[1] !== b.rute.f[1]));
  let waktu = 0;

  function tempatkan(m) {
    const d = m.k.panjang*.35, a = m.rute.titik(m.s - d), b = m.rute.titik(m.s + d); // dua titik: badan mengikuti tikungan
    m.k.group.position.set((a[0] + b[0])/2, 0, (a[1] + b[1])/2);
    m.k.group.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
  }
  mobil.forEach(tempatkan);

  return {
    mobil,
    maju(dt, fase) {
      waktu += dt;
      for (const m of mobil) {
        if (m.tunggu) { // muncul lagi dari ujung jalan kalau mulut jalannya kosong
          if (mobil.some(d => d !== m && !d.tunggu && d.dx === m.dx && d.dz === m.dz && ekor(d) < -ujung + m.k.panjang + 2)) continue;
          m.tunggu = false; m.k.group.visible = true; m.s = -ujung;
        }
        const hijau = fase % 4 === (m.dx ? 0 : 2);
        let ruang = Infinity;
        if (muka(m) <= -henti + .05 && (!hijau || mobil.some(d => d !== m && diSimpang(d) && !cocok(m, d)))) ruang = -henti - muka(m);
        for (const d of mobil) {
          if (d === m || d.tunggu) continue;
          const jeda = (d.k.panjang + m.k.panjang)/2 + 1.5;
          if (d.dx === m.dx && d.dz === m.dz && d.s > m.s && m.s < m.rute.s0) ruang = Math.min(ruang, d.s - m.s - jeda);
          const searah = d.rute.f[0] === m.rute.f[0] && d.rute.f[1] === m.rute.f[1];
          const beda = m.rute.sisa(m.s) - d.rute.sisa(d.s); // jarak ke depan di jalan keluar yang sama
          if (searah && muka(m) > -henti + .05 && muka(d) > -henti + .05 && beda > 0) ruang = Math.min(ruang, beda - jeda);
        }
        ruang = Math.max(0, ruang);
        const batas = m.belok && m.s > m.rute.s0 - 6 && m.rute.sisa(m.s) > ujung - 9 ? Math.min(4.5, m.k.laju) : m.k.laju; // pelan saat belok
        m.v = Math.min(batas, m.v + 5*dt, Math.sqrt(2*7*ruang));
        const langkah = Math.min(m.v*dt, ruang);
        m.s += langkah; m.tempuh += langkah;
        if (m.rute.sisa(m.s) < 0) { // ujung peta: berbalik lewat jalan yang sama dengan tujuan baru
          m.dx = -m.rute.f[0]; m.dz = -m.rute.f[1]; m.belok = pilihBelok(); m.rute = buatRute(m.dx, m.dz, m.belok, ujung, lajur);
          m.tunggu = true; m.k.group.visible = false; m.s = -ujung; continue;
        }
        tempatkan(m); m.k.gerak(m.tempuh);
        m.k.sein(m.rute.sisa(m.s) > ujung - 14 ? m.belok : 0, waktu % .8 < .4);
      }
    },
    malam(v) { mobil.forEach(m => m.k.malam(v)); },
  };
}
