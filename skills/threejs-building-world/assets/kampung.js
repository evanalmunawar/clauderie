// Merakit satu kampung dari skill bangunan, jalan, benda, dan karakter.
function buatKampung(THREE, scene) {
  const bagian = [];
  const jalan = buatJalan(THREE, {jenis:'Perempatan', panjang:96, tujuan:{kiri:'PASAR', lurus:'BALAI DESA', kanan:'SAWAH'}});
  scene.add(jalan.group); bagian.push(jalan);

  const rumah = (cfg, x, z, putar = 0) => {
    const b = buatBangunan(THREE, cfg); b.group.position.set(x, 0, z); b.group.rotation.y = putar;
    scene.add(b.group); bagian.push(b); return b;
  };
  rumah('Warung Jajanan', -18, -19);
  rumah({jenis:'Rumah', dinding:'#a9d3e8', warnaAtap:'#8a4b32'}, -33, -17);
  rumah('Warung Makan', 18, -16);
  rumah('Rumah', 32, -17);
  rumah('Masjid', -23, 21, Math.PI/2);
  rumah({jenis:'Rumah', dinding:'#f4c2c2'}, 32, 19);

  const benda = (nama, x, z, putar = 0, s = 1, y = 0) => {
    const p = buatBenda(THREE, nama); p.group.position.set(x, y, z); p.group.rotation.y = putar; p.group.scale.setScalar(s);
    scene.add(p.group); bagian.push(p);
  };
  benda('Pos Ronda', 16, 16); benda('Bangku', 23, 13); benda('Tempat Sampah', 26, 13); benda('Gerobak', 12, 12, 0, .9);
  benda('Sampah Pilah', -12, 11.5);
  [[-26, -24], [-10, -25], [10, -23], [26, -25], [40, -14], [-40, -24], [40, 22], [-36, 32]].forEach(([x, z], i) => benda(i % 2 ? 'Kelapa' : 'Pohon Rindang', x, z, i, 1.1));
  [[24, 22], [12, 26], [-12, 30], [-42, -13]].forEach(([x, z], i) => benda('Pisang', x, z, i));
  [[-12, -12], [27, -11], [11, 20], [-13, 20], [38, 13]].forEach(([x, z], i) => benda(i % 2 ? 'Bunga' : 'Semak', x, z, i));
  for (let x = 12; x <= 36; x += 6.4) benda('Pagar', x, 31);
  benda('Tiang Listrik', -44, -10.5); benda('Tiang Listrik', 44, -10.5);

  // Warga berjalan bolak-balik di trotoar; y = tinggi permukaan yang diinjak.
  const orang = cfg => { const k = buatKarakter(THREE, scene, cfg); return k; };
  const jalanKaki = [
    ['Bu Guru', [-40, 8.5], [-9, 8.5], 2.6], ['Anak SD', [9, -8.5], [34, -8.5], 3.2], ['Pak Kantor', [40, 8.5], [10, 8.5], 2.4],
    ['Pak Ustadz', [-8.5, 40], [-8.5, 10], 2], ['Mahasiswi', [-9, -8.5], [-38, -8.5], 2.8],
  ].map(([preset, a, b, laju], i) => ({k:orang({preset}), a, b, laju, mulai:i*7}));
  const santai = [['Nenek', 16, .1, 19.5, 0, 'Lambai'], ['Anak SD', -13, .2, -13, -.5, 'Lompat']]
    .map(([preset, x, y, z, hadap, aksi]) => { const k = orang({preset, warnaBaju:'#3f9d8f'}); k.group.position.set(x, y, z); return {k, hadap, aksi}; });

  // [jenis, arahX, arahZ, posisi awal]
  const lalu = buatLaluLintas(THREE, scene, [['Mobil', 1, 0, -28], ['Motor', 1, 0, -40], ['Bus', -1, 0, -30], ['Becak', -1, 0, 20],
    ['Truk', 0, 1, -32], ['Sepeda', 0, 1, 24], ['Bajaj', 0, -1, -22], ['Motor', 0, -1, -38]]);
  bagian.push(lalu);

  // Ringankan untuk HP: benda diam jadi satu mesh, bayangan bergerak diganti lingkaran.
  const diam = new THREE.Group();
  for (const x of bagian) if (x.group) diam.add(x.group);
  scene.add(diam); gabungMesh(THREE, diam);
  const bulat = new THREE.CircleGeometry(1, 16), gelap = new THREE.MeshBasicMaterial({color:'#000', transparent:true, opacity:.2, depthWrite:false});
  for (const {k} of [...jalanKaki, ...santai]) {
    k.group.traverse(o => o.castShadow = false);
    const b = new THREE.Mesh(bulat, gelap); b.rotation.x = -Math.PI/2; b.position.y = .03; k.group.add(b);
  }
  const lampuAsli = []; diam.traverse(o => o.isPointLight && lampuAsli.push(o));
  lampuAsli.forEach(o => o.visible = false); // siang tidak perlu dihitung

  let lalu_t = 0;
  function gerak(t) { // t dalam detik
    const fase = Math.floor(t/4), dt = Math.min(.05, Math.max(0, t - lalu_t)); lalu_t = t;
    jalan.fase(fase); lalu.maju(dt, fase);
    for (const w of jalanKaki) {
      const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], panjang = Math.hypot(dx, dz);
      const s = (t*w.laju + w.mulai) % (panjang*2), balik = s > panjang, u = (balik ? panjang*2 - s : s)/panjang;
      w.k.group.position.set(w.a[0] + dx*u, .4, w.a[1] + dz*u);
      w.k.pose(t, {hadap:Math.atan2(dx, dz) + (balik ? Math.PI : 0)});
      w.k.aksi?.('Jalan', t + w.mulai);
    }
    for (const w of santai) { w.k.pose(t, {hadap:w.hadap, senang:true}); w.k.aksi?.(w.aksi, t); }
  }
  gerak(0);
  return {gerak, malam(v) { for (const x of bagian) x.malam?.(v); lampuAsli.forEach(o => o.visible = v > 0); }};
}
