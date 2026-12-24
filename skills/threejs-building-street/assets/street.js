// Potongan jalan gaya mainan, memanjang di sumbu x, pusat di (0,0,0). Lalu lintas lajur kiri:
// lajur z<0 menuju +x, lajur z>0 menuju -x. Satuan sama dengan karakter chibi.
const JALAN = {
  'Jalan Kota':      {panjang:48, lebar:12},
  'Jalan Taman':     {panjang:48, lebar:5},
  'Jalan Desa':      {panjang:48, lebar:7},
  'Jalan Rusak':     {panjang:48, lebar:10},
  'Jalan Tol':       {panjang:60, lebar:24},
  'Gerbang Tol':     {panjang:48, lebar:24},
  'Jalan Layang':    {panjang:80, lebar:12},
  'Jalan Bawah Tanah': {panjang:48, lebar:12},
  'Tikungan':        {panjang:32, lebar:12},
  'Pertigaan':       {panjang:48, lebar:12},
  'Perempatan':      {panjang:48, lebar:12},
  'Rambu':           {panjang:28, lebar:10},
  'Rel Kereta':      {panjang:60, lebar:12},
};

// Rambu penting, digambar di canvas 256x256.
const RAMBU = ['stop', 'dilarangMasuk', 'dilarangParkir', 'dilarangBerhenti', 'batas40', 'batas100',
  'penyeberangan', 'belokKiri', 'belokKanan', 'simpang', 'jalanRusak', 'anak', 'kereta'];
function gambarRambu(g, jenis) {
  const poli = (titik, isi) => { g.beginPath(); titik.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fillStyle = isi; g.fill(); };
  const bulat = (x, y, r, isi) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI*2); g.fillStyle = isi; g.fill(); };
  const garis = (titik, c = '#111', t = 18) => { g.beginPath(); titik.forEach(([x, y]) => g.lineTo(x, y));
    g.strokeStyle = c; g.lineWidth = t; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  const huruf = (isi, ukuran, c) => { g.fillStyle = c; g.font = `bold ${ukuran}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(isi, 128, 136); };
  const orang = (x, y, c) => { bulat(x, y - 38, 13, c); garis([[x, y - 22], [x, y + 8], [x - 18, y + 40]], c, 13);
    garis([[x, y + 8], [x + 18, y + 40]], c, 13); garis([[x - 22, y], [x, y - 16], [x + 22, y - 2]], c, 10); };

  if (jenis === 'stop') {
    poli([...Array(8)].map((_, i) => [128 + 124*Math.cos((i + .5)*Math.PI/4), 128 + 124*Math.sin((i + .5)*Math.PI/4)]), '#d62828');
    huruf('STOP', 72, '#fff');
  } else if (jenis === 'dilarangMasuk') {
    bulat(128, 128, 122, '#d62828'); g.fillStyle = '#fff'; g.fillRect(45, 104, 166, 48);
  } else if (/^(dilarang|batas)/.test(jenis)) {
    bulat(128, 128, 122, '#d62828'); bulat(128, 128, 96, '#fff');
    if (jenis.startsWith('batas')) huruf(jenis.slice(5), jenis.length > 7 ? 88 : 112, '#111');
    else { huruf(jenis === 'dilarangParkir' ? 'P' : 'S', 140, '#111'); garis([[58, 58], [198, 198]], '#d62828', 24); }
  } else if (jenis === 'penyeberangan') {
    g.fillStyle = '#1565c0'; g.fillRect(6, 6, 244, 244);
    poli([[128, 26], [236, 222], [20, 222]], '#fff'); orang(128, 160, '#111');
  } else { // peringatan: belah ketupat kuning
    poli([[128, 2], [254, 128], [128, 254], [2, 128]], '#111'); poli([[128, 14], [242, 128], [128, 242], [14, 128]], '#ffcc00');
    if (jenis.startsWith('belok')) {
      const a = jenis === 'belokKanan' ? 1 : -1, x = v => 128 + a*v;
      garis([[x(-28), 190], [x(-28), 122], [x(-12), 100], [x(34), 100]], '#111', 24);
      poli([[x(68), 100], [x(28), 66], [x(28), 134]], '#111');
    } else if (jenis === 'simpang') { garis([[128, 62], [128, 194]], '#111', 28); garis([[64, 128], [192, 128]], '#111', 28); }
    else if (jenis === 'anak') { orang(102, 138, '#111'); orang(160, 146, '#111'); }
    else if (jenis === 'kereta') {
      g.fillStyle = '#111'; g.fillRect(84, 68, 88, 94); g.fillStyle = '#ffcc00'; g.fillRect(96, 84, 64, 34);
      bulat(106, 140, 9, '#ffcc00'); bulat(150, 140, 9, '#ffcc00'); garis([[100, 164], [78, 196]], '#111', 12); garis([[156, 164], [178, 196]], '#111', 12);
    } else { // jalan rusak
      garis([[58, 150], [88, 150], [102, 172], [128, 144], [150, 170], [168, 150], [198, 150]], '#111', 16);
      for (const [x, y] of [[106, 100], [140, 82], [154, 114]]) bulat(x, y, 11, '#111');
    }
  }
}

function buatJalan(THREE, cfg = 'Jalan Kota') {
  const nama = typeof cfg === 'string' ? cfg : cfg.jenis || 'Jalan Kota';
  const {panjang:L, lebar:W, tujuan = {}, rambu:tambahan = []} = {...JALAN[nama], ...(typeof cfg === 'object' ? cfg : {})};
  const group = new THREE.Group(), antre = new Map(), milik = [], warna = {}, palang = [];
  const simpan = x => (milik.push(x), x);
  const w = (h, o) => warna[h] ||= simpan(new THREE.MeshStandardMaterial({color:h, roughness:.85, ...o}));
  const nyala = w('#fff2b0', {emissive:'#ffcf55', emissiveIntensity:.15});
  const kotak = simpan(new THREE.BoxGeometry(1, 1, 1));
  const silinder = simpan(new THREE.CylinderGeometry(.5, .5, 1, 14));
  const bola = simpan(new THREE.SphereGeometry(.5, 12, 8));
  const o = new THREE.Object3D();
  // Cahaya lampu = lingkaran terang di aspal + kerucut tipis, tanpa PointLight supaya tetap ringan.
  const kv = document.createElement('canvas'); kv.width = kv.height = 128;
  const kg = kv.getContext('2d'), gr = kg.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,214,130,1)'); gr.addColorStop(.45, 'rgba(255,190,90,.45)'); gr.addColorStop(1, 'rgba(255,170,60,0)');
  kg.fillStyle = gr; kg.fillRect(0, 0, 128, 128);
  const peta = simpan(new THREE.CanvasTexture(kv)); peta.colorSpace = THREE.SRGBColorSpace;
  const efek = {transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, opacity:0, visible:false};
  const kolam = simpan(new THREE.MeshBasicMaterial({map:peta, ...efek}));
  const sorot = simpan(new THREE.MeshBasicMaterial({color:'#ffc766', side:THREE.DoubleSide, ...efek}));
  const bidang = simpan(new THREE.PlaneGeometry(1, 1)); bidang.rotateX(-Math.PI/2);
  const kerucut = simpan(new THREE.ConeGeometry(.5, 1, 20, 1, true));
  const cahaya = (x, y, z, dasar, d = 9) => { // lampu di (x,y,z) menyinari permukaan setinggi dasar
    taruh(bidang, kolam, x, dasar, z, d, 1, d);
    taruh(kerucut, sorot, x, (y + dasar)/2, z, d*.5, y - dasar, d*.5);
  };
  const taruh = (geo, m, x, y, z, sx, sy, sz, ry = 0, rz = 0) => {
    o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(0, ry, rz); o.updateMatrix();
    const k = geo.uuid + m.uuid;
    if (!antre.has(k)) antre.set(k, {geo, m, list:[]});
    antre.get(k).list.push(o.matrix.clone());
  };
  const box = (c, x, y, z, a, b, d, ry, rz) => taruh(kotak, typeof c === 'string' ? w(c) : c, x, y, z, a, b, d, ry, rz);
  const acak = i => Math.abs(Math.sin(i*127.1 + 3.7)*43758.5453) % 1; // acak tapi selalu sama
  const tiap = (jarak, f) => { const n = Math.floor(L/jarak); for (let i = 0; i < n; i++) f(-L/2 + L/n*(i + .5), i); };
  const putus = (z, y = .13) => tiap(4, x => box('#f4f1e6', x, y, z, 2, .04, .22));
  const garis = (z, c = '#f4f1e6', y = .13) => box(c, 0, y, z, L, .04, .2);
  const lampu = (x, z, t = 7, dasar = .45, arah = [0, -Math.sign(z) || 1]) => {
    const [dx, dz] = arah, hx = x + dx*1.3, hz = z + dz*1.3;
    taruh(silinder, w('#59636b'), x, t/2, z, .22, t, .22);
    box('#59636b', x + dx*.7, t, z + dz*.7, dx ? 1.5 : .18, .18, dz ? 1.5 : .18);
    box(nyala, hx, t - .18, hz, dx ? .7 : .5, .22, dz ? .7 : .5);
    cahaya(hx, t - .3, hz, dasar);
  };
  const kon = simpan(new THREE.ConeGeometry(.5, 1, 14));
  const ada = typeof pasangBenda === 'function'; // skill threejs-building-props terpasang
  const benda = (nama, x, y, z, s = 1, putar = 0) => ada && pasangBenda(nama,
    (b, h, ...r) => taruh({box:kotak, tab:silinder, bola, kon}[b], w(h), ...r), x, y, z, s, putar);
  const pohon = (x, z, s = 1, jenis = 'Pohon Rindang') => {
    if (ada) return benda(jenis, x, 0, z, s);
    taruh(silinder, w('#7a5233'), x, 1.1*s, z, .45*s, 2.2*s, .45*s);
    taruh(bola, w('#4f9a45'), x, 2.9*s, z, 2.4*s, 2.2*s, 2.4*s);
    taruh(bola, w('#66b355'), x + .5*s, 3.6*s, z, 1.5*s, 1.4*s, 1.5*s);
  };
  const aspal = (c = '#4a4d55', lebar = W) => box(c, 0, .05, 0, L, .1, lebar);
  const pagar = (z, y = .1) => { // guardrail
    box('#c8ced4', 0, y + .9, z, L, .35, .15);
    tiap(3, x => box('#8d969e', x, y + .45, z, .2, .9, .2));
  };
  const teks = (isi, x, y, z, lebar, latar = '#1f7a4d') => { // papan menghadap arus (sumbu x)
    const k = document.createElement('canvas'); k.width = 512; k.height = 128;
    const g = k.getContext('2d'); g.fillStyle = latar; g.fillRect(0, 0, 512, 128);
    g.fillStyle = '#fff'; g.font = 'bold 66px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(isi, 256, 68, 480);
    const map = simpan(new THREE.CanvasTexture(k)); map.colorSpace = THREE.SRGBColorSpace;
    const geo = simpan(new THREE.PlaneGeometry(lebar, lebar/4)), m = simpan(new THREE.MeshBasicMaterial({map}));
    for (const s of [-1, 1]) { const p = new THREE.Mesh(geo, m); p.position.set(x + s*.06, y, z); p.rotation.y = s*Math.PI/2; group.add(p); }
  };

  // Rambu petunjuk hijau. baris: [panah, nama, jarak]. (fx,fz) = arah muka papan.
  const papanArah = (baris, x, y, z, fx, fz, lebar = 6) => {
    const tb = 100, k = document.createElement('canvas'); k.width = 640; k.height = baris.length*tb + 40;
    const c = k.getContext('2d');
    c.fillStyle = '#0a6b3b'; c.fillRect(0, 0, k.width, k.height);
    c.strokeStyle = '#fff'; c.lineWidth = 8; c.strokeRect(12, 12, k.width - 24, k.height - 24);
    c.fillStyle = '#fff'; c.textBaseline = 'middle';
    baris.forEach(([panah, isi, km = ''], i) => {
      const yy = 20 + tb*(i + .5);
      c.font = 'bold 64px sans-serif'; c.textAlign = 'left'; c.fillText(panah, 36, yy);
      c.font = 'bold 50px sans-serif'; c.fillText(isi, 120, yy, km ? 350 : 480);
      c.textAlign = 'right'; c.fillText(km, 604, yy, 130);
    });
    const map = simpan(new THREE.CanvasTexture(k)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    const t = lebar*k.height/k.width, geo = simpan(new THREE.PlaneGeometry(lebar, t));
    const muka = new THREE.Mesh(geo, simpan(new THREE.MeshBasicMaterial({map})));
    const belakang = new THREE.Mesh(geo, w('#8d969e'));
    for (const [m, arah] of [[muka, 1], [belakang, -1]]) {
      m.position.set(x + fx*.08*arah, y, z + fz*.08*arah); m.rotation.y = Math.atan2(fx*arah, fz*arah); group.add(m);
    }
  };
  // Tiang di kiri pengendara, lengannya menjorok ke atas lajur.
  const rambu = (baris, ax, az, d) => {
    const kx = -az, kz = ax, h = W/2;
    const px = ax*d + kx*(h + 1), pz = az*d + kz*(h + 1);
    const x = ax*d + kx*h/2, z = az*d + kz*h/2;
    taruh(silinder, w('#77818a'), px, 4.8, pz, .4, 9.6, .4);
    box('#77818a', (px + x)/2, 9.2, (pz + z)/2, kx ? h/2 + 1 : .25, .25, kz ? h/2 + 1 : .25);
    papanArah(baris, x, 7.25, z, ax, az, Math.min(6.4, h + .8));
  };
  const TUJUAN = {lurus:'PUSAT KOTA', kiri:'PASAR', kanan:'STASIUN', ...tujuan};

  const rambuMat = {};
  const plang = (jenis, x, z, fx, fz, ukuran = 1.8, dasar = 0) => { // (fx,fz): arah muka rambu
    if (!rambuMat[jenis]) {
      const k = document.createElement('canvas'); k.width = k.height = 256; gambarRambu(k.getContext('2d'), jenis);
      const map = simpan(new THREE.CanvasTexture(k)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
      rambuMat[jenis] = [simpan(new THREE.MeshBasicMaterial({map, alphaTest:.5})), // muka
        simpan(new THREE.MeshBasicMaterial({color:'#7d868e', map, alphaTest:.5}))];
      rambuMat[jenis][1].onBeforeCompile = sh => { // belakang: siluet abu-abu
        sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', 'diffuseColor.a *= texture2D(map, vMapUv).a;');
      };
    }
    const geo = simpan(new THREE.PlaneGeometry(ukuran, ukuran));
    taruh(silinder, w('#8d969e'), x, dasar + 1.6, z, .18, 3.2, .18);
    rambuMat[jenis].forEach((m, i) => {
      const a = i ? -1 : 1, p = new THREE.Mesh(geo, m);
      p.position.set(x + fx*.12*a, dasar + 3.6, z + fz*.12*a); p.rotation.y = Math.atan2(fx*a, fz*a); group.add(p);
    });
  };
  // Sepasang rambu untuk dua arah di jalan lurus, selalu di kiri pengendara.
  const pasangan = (jenis, x, dasar = 0, tepi = W/2 + 1.2) => {
    plang(jenis, -x, -tepi, -1, 0, 1.8, dasar); plang(jenis, x, tepi, 1, 0, 1.8, dasar);
  };

  const sinyal = {}; // lampu lalu lintas per sumbu
  for (const sb of ['x', 'z']) sinyal[sb] = ['#ff3b30', '#ffcc00', '#34c759'].map(h =>
    simpan(new THREE.MeshStandardMaterial({color:h, emissive:h, emissiveIntensity:.05})));
  const hk = document.createElement('canvas'); hk.width = hk.height = 64;
  const hg = hk.getContext('2d'), hr = hg.createRadialGradient(32, 32, 0, 32, 32, 32);
  hr.addColorStop(0, '#fff'); hr.addColorStop(.35, 'rgba(255,255,255,.55)'); hr.addColorStop(1, 'rgba(255,255,255,0)');
  hg.fillStyle = hr; hg.fillRect(0, 0, 64, 64);
  const halo = simpan(new THREE.CanvasTexture(hk)), pijar = {};
  for (const sb of ['x', 'z']) pijar[sb] = ['#ff3b30', '#ffcc00', '#34c759'].map(h =>
    simpan(new THREE.SpriteMaterial({map:halo, color:h, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, visible:false})));
  const atur = fase => { // 0: arah x hijau, 1: kuning, 2: arah z hijau, 3: kuning
    const nyalaKe = {x:[2, 1, 0, 0][fase % 4], z:[0, 0, 2, 1][fase % 4]};
    for (const sb of ['x', 'z']) sinyal[sb].forEach((m, i) => {
      const on = i === nyalaKe[sb]; pijar[sb][i].visible = on; m.emissiveIntensity = on ? 1.6 : .03; m.color.set(['#ff3b30', '#ffcc00', '#34c759'][i]).multiplyScalar(on ? 1 : .2);
    });
  };
  const lampuMerah = (x, z, fx, fz) => { // tiang di kiri, lengan ke atas lajur; (fx,fz): arah muka lampu
    const tx = fz, tz = -fx, jauh = W/2 + .8 - W/4; // arah dan panjang lengan ke tengah lajur
    taruh(silinder, w('#3c434a'), x, 3.6, z, .36, 7.2, .36);
    box('#3c434a', x + tx*jauh/2, 7, z + tz*jauh/2, tx ? jauh : .25, .25, tz ? jauh : .25);
    for (const [px, pz, y] of [[x + tx*jauh, z + tz*jauh, 6.9], [x, z, 4]]) { // kepala di lengan dan di tiang
      box('#1d2024', px, y, pz, fx ? .8 : 1.1, 2.7, fz ? .8 : 1.1);
      [.82, 0, -.82].forEach((dy, i) => {
        const sb = fx ? 'x' : 'z';
        taruh(bola, sinyal[sb][i], px + fx*.42, y + dy, pz + fz*.42, .7, .7, .7);
        box('#1d2024', px + fx*.65, y + dy + .39, pz + fz*.65, fx ? .5 : .8, .08, fz ? .5 : .8); // tudung
        const h = new THREE.Sprite(pijar[sb][i]); h.scale.set(1.8, 1.8, 1); h.position.set(px + fx*.85, y + dy, pz + fz*.85); group.add(h);
      });
    }
  };
  const simpang = empat => {
    const h = W/2, P = L/2 - h, T = h + P/2; // panjang lengan dan titik tengahnya
    box('#4a4d55', 0, .05, 0, L, .1, W);
    box('#4a4d55', 0, .05, T, W, .1, P);
    if (empat) box('#4a4d55', 0, .05, -T, W, .1, P); else box('#c9c4bb', 0, .2, -h - 1.6, L, .4, 3.2);
    for (const sx of [-1, 1]) for (const sz of empat ? [-1, 1] : [1]) { // trotoar sudut
      box('#c9c4bb', sx*T, .2, sz*(h + 1.6), P, .4, 3.2);
      box('#c9c4bb', sx*(h + 1.6), .2, sz*(h + 3.2 + (P - 3.2)/2), 3.2, .4, P - 3.2);
    }
    const lengan = empat ? [[-1, 0], [1, 0], [0, 1], [0, -1]] : [[-1, 0], [1, 0], [0, 1]];
    for (const [ax, az] of lengan) {
      const px = -az, pz = ax; // tegak lurus lengan
      for (let u = -h + 1; u < h - .5; u += 1.4) // zebra cross
        box('#f4f1e6', ax*(h + 2) + px*u, .13, az*(h + 2) + pz*u, ax ? 3 : .7, .04, az ? 3 : .7);
      for (let d = h + 6.5; d < L/2 - 1; d += 4) box('#f4f1e6', ax*d, .13, az*d, ax ? 2 : .22, .04, az ? 2 : .22);
      // lajur kiri: garis henti dan lampu di sisi kiri pengendara yang datang
      const kx = -az, kz = ax;
      box('#f4f1e6', ax*(h + 4.2) + kx*h/2, .13, az*(h + 4.2) + kz*h/2, ax ? .5 : h, .04, az ? .5 : h);
      const arah = [['←', TUJUAN.kiri, '1 km'], ['↑', TUJUAN.lurus, '3 km'], ['→', TUJUAN.kanan, '2 km']];
      // di pertigaan, buang arah yang tidak ada jalannya
      rambu(empat ? arah : arah.filter((_, i) => i !== (ax < 0 ? 0 : ax > 0 ? 2 : 1)), ax, az, h + 11);
      plang('simpang', ax*(h + 15) + kx*(h + 1.2), az*(h + 15) + kz*(h + 1.2), ax, az);
      lampuMerah(ax*(h + 4.2) + kx*(h + .8), az*(h + 4.2) + kz*(h + .8), ax, az);
    }
    for (const sx of [-1, 1]) {
      lampu(sx*(h + 1.2), h + 1.2, 8, .45, [-sx*.7, -.7]);
      lampu(sx*(h + 1.2), -h - 1.2, 8, .45, [-sx*.7, .7]);
    }
    atur(0);
  };

  const BUAT = {
    'Rambu'() { // semua rambu dijajar, untuk dilihat atau dipilih
      RAMBU.forEach((j, i) => plang(j, (i % 7 - 3)*3.4 + (i > 6 ? 1.7 : 0), i > 6 ? 8 : -6, 0, 1, 2.6));
    },
    'Pertigaan'() { simpang(false); },
    'Perempatan'() { simpang(true); },
    'Tikungan'() { // masuk dari (-R,0), keluar di (0,R)
      const R = L/2, h = W/2;
      plang('belokKanan', -R + 2, -h - 1.5, -1, 0); plang('belokKiri', -h - 1.5, R - 2, 0, 1);
      const busur = (r1, r2, y, c, a0 = 0, da = Math.PI/2) => {
        const m = new THREE.Mesh(simpan(new THREE.RingGeometry(r1, r2, 24, 1, a0, da)), w(c));
        m.rotation.x = -Math.PI/2; m.position.set(-R, y, R); group.add(m);
      };
      busur(R - h, R + h, .12, '#4a4d55');
      busur(R - h - 3, R - h, .3, '#c9c4bb'); busur(R + h, R + h + 3, .3, '#c9c4bb');
      for (const r of [R - h + .4, R + h - .5]) busur(r, r + .2, .14, '#f4f1e6');
      for (let i = 0; i < 7; i++) busur(R - .11, R + .11, .14, '#f4f1e6', i*Math.PI/14 + .05, .11);
      for (const a of [.25, .79, 1.32]) {
        const c = Math.cos(a), sn = Math.sin(a), r = R + h + 1;
        lampu(-R + r*c, R - r*sn, 7, .35, [-c, sn]);
      }
    },
    'Jalan Kota'() {
      aspal(); putus(0); garis(-W/2 + .4); garis(W/2 - .4);
      for (const s of [-1, 1]) box('#c9c4bb', 0, .2, s*(W/2 + 1.6), L, .4, 3.2);
      for (let z = -W/2 + 1; z < W/2 - .5; z += 1.4) box('#f4f1e6', 0, .14, z, 3.5, .04, .7); // zebra cross
      tiap(16, x => { lampu(x, -W/2 - .8); lampu(x + 8, W/2 + .8); });
      benda('Halte', 10, .4, -W/2 - 2.1); benda('Sampah Pilah', 5.5, .4, -W/2 - 2.6, .8);
      pasangan('penyeberangan', 6.5, .4);
      lampuMerah(-3.2, -W/2 - .8, -1, 0); lampuMerah(3.2, W/2 + .8, 1, 0); atur(0);
      box('#f4f1e6', -2.6, .13, -W/4, .4, .04, W/2); box('#f4f1e6', 2.6, .13, W/4, .4, .04, W/2); // garis henti pasangan('batas40', 20, .4); pasangan('dilarangParkir', 15, .4);
      for (const s of [-1, 1]) rambu([['↑', TUJUAN.lurus, '3 km'], ['↑', 'BANDARA', '12 km']], s, 0, 11);
    },
    'Jalan Taman'() {
      box('#79b857', 0, .03, 0, L, .06, W + 12);
      tiap(1.3, (x, i) => { for (let j = 0; j < 4; j++) box(acak(i*4 + j) > .5 ? '#d8cbb0' : '#c6b597', x, .12, -W/2 + W/4*(j + .5), 1.15, .12, W/4 - .12); });
      tiap(9, (x, i) => { pohon(x, -W/2 - 3, .9 + acak(i)*.3); pohon(x + 4, W/2 + 4, .8); });
      tiap(1.6, (x, i) => { const s = i % 2 ? 1 : -1; taruh(bola, w(['#f06292','#ffd54f','#ffffff'][i % 3]), x, .35, s*(W/2 + .6), .4, .4, .4); });
      tiap(16, x => { // bangku taman
        const z = -W/2 - 1.2;
        if (ada) { benda('Bangku', x, 0, z); benda('Tempat Sampah', x + 2.4, 0, z); benda('Semak', x + 8, 0, z - .5); return lampu(x + 6, W/2 + .8, 5); }
        box('#9b6a3f', x, .9, z, 3, .18, .8); box('#9b6a3f', x, 1.6, z - .4, 3, .7, .12);
        for (const s of [-1, 1]) box('#4c3726', x + s*1.2, .45, z, .18, .9, .7);
        lampu(x + 6, W/2 + .8, 5);
      });
    },
    'Jalan Desa'() {
      pasangan('anak', 14, 0, W/2 + 1);
      box('#8cbc5a', 0, .03, 0, L, .06, W + 10);
      box('#b08556', 0, .08, 0, L, .08, W);
      for (const s of [-1, 1]) box('#8f6a43', 0, .13, s*1.7, L, .03, 1);
      tiap(1.5, (x, i) => { for (const s of [-1, 1]) taruh(bola, w('#6fa03f'), x + acak(i), .2, s*(W/2 + acak(i + 9)*.8), .7, .5, .7); });
      tiap(2, x => box('#a9794c', x, .8, -W/2 - 2, .22, 1.5, .22));
      for (const y of [.7, 1.25]) box('#a9794c', 0, y, -W/2 - 2, L, .16, .1);
      tiap(16, x => lampu(x + 3, -W/2 - 1.2, 5, .15));
      tiap(12, (x, i) => { pohon(x, -W/2 - 3.8, .9 + acak(i)*.3, i % 2 ? 'Kelapa' : 'Pohon Rindang'); pohon(x + 6, W/2 + 3.5, .8, 'Pisang'); });
      benda('Pos Ronda', -6, 0, -W/2 - 5.5, .8);
    },
    'Jalan Rusak'() {
      pasangan('jalanRusak', 19);
      aspal('#5b5a58'); box('#a08a68', 0, .02, 0, L, .04, W + 4);
      tiap(6, (x, i) => {
        const z = (acak(i) - .5)*(W - 3), d = 1.6 + acak(i + 20)*1.8;
        taruh(silinder, w('#6b4f36'), x, .11, z, d*1.3, .03, d);
        taruh(silinder, w(i % 3 ? '#3b2c20' : '#5f87a0', i % 3 ? {} : {roughness:.15}), x + .1, .13, z, d*.9, .03, d*.65); // lubang atau genangan
        for (let k = 0; k < 6; k++) taruh(bola, w('#77736c'), x + (acak(i*7 + k) - .5)*4, .18, z + (acak(i*11 + k) - .5)*3, .3, .2, .25);
        for (let k = 0; k < 4; k++) box('#2e2d2c', x + 2 + k*.6, .12, -z + (k % 2)*.4, .8, .03, .1, k % 2 ? .6 : -.6); // retakan
      });
      for (const x of [-7, 5]) { taruh(silinder, w('#f57c23'), x, .75, W/2 - 1, .45, 1.3, .45); box('#f57c23', x, .15, W/2 - 1, .9, .1, .9); box('#fff', x, .9, W/2 - 1, .5, .2, .5); }
    },
    'Jalan Tol'() {
      pasangan('batas100', 18); pasangan('dilarangBerhenti', 2);
      aspal('#43464d');
      for (const s of [-1, 1]) { garis(s*1.2, '#f2b934'); putus(s*6); garis(s*(W/2 - 1)); pagar(s*(W/2 - .2)); }
      box('#b9bfc4', 0, .6, 0, L, 1, .8); // pembatas tengah
      tiap(20, x => { lampu(x, -W/2 - .9, 9, .13); lampu(x + 10, W/2 + .9, 9, .13); });
      for (const z of [-W/2 - .5, W/2 + .5]) box('#77818a', 8, 4.5, z, .4, 9, .4);
      box('#77818a', 8, 9, 0, .4, .4, W + 1);
      papanArah([['↑', 'JAKARTA', '12 km'], ['↖', 'KELUAR BEKASI', '2 km']], 7.7, 7.05, -6, -1, 0, 9);
      papanArah([['↑', 'BOGOR', '40 km'], ['↖', 'KELUAR CIBUBUR', '5 km']], 8.3, 7.05, 6, 1, 0, 9);
    },
    'Gerbang Tol'() {
      aspal('#43464d');
      box('#e9edf0', 0, 7.6, 0, 9, .8, W + 3); box('#1f6fb2', 0, 8.15, 0, 9.2, .3, W + 3.2);
      for (const z of [-W/2 - .8, W/2 + .8]) box('#c8ced4', 0, 3.8, z, .8, 7.6, .8);
      putus(-6.75); garis(0, '#f2b934');
      for (const z of [-9, -4.5, 0, 4.5, 9]) { // gardu pemisah 4 lajur
        box('#f2b934', 0, .35, z, 7, .5, 1.4);
        box('#1f6fb2', 0, 1.6, z, 2.4, 2, 1.2); box('#bfe4f5', 0, 3.2, z, 2.4, 1.2, 1.2); box('#e9edf0', 0, 4, z, 2.8, .4, 1.5);
        box('#c8ced4', 0, 5.7, z, .35, 3, .35);
        box(nyala, 0, 7.1, z + (z < 9 ? 2.25 : 0), 1, .15, .5);
        if (z < 9) cahaya(0, 7, z + 2.25, .14, 7);
      }
      const geo = simpan(new THREE.BoxGeometry(.25, .25, 3.7)); geo.translate(0, 0, 1.85);
      for (const [z, x] of [[-9, 2.5], [-4.5, 2.5], [0, -2.5], [4.5, -2.5]]) { // palang otomatis, satu per lajur
        const p = new THREE.Mesh(geo, w('#e53935'));
        p.position.set(x, 1.8, z + .5); group.add(p); palang.push(p);
        box('#f2b934', x, .9, z + .5, .5, 1.8, .5);
      }
      teks('GERBANG TOL MASUK', -4.7, 7.7, -W/4, 10, '#1f6fb2');
      teks('GERBANG TOL KELUAR', 4.7, 7.7, W/4, 10, '#1f6fb2');
    },
    'Jalan Layang'() {
      const T = 8, datar = L*.3, naik = (L - datar)/2, sudut = Math.atan(T/naik), p = Math.hypot(naik, T);
      const bagian = (x, y, len, rz) => {
        box('#4a4d55', x, y, 0, len, .6, W, 0, rz);
        box('#f4f1e6', x, y + .33, 0, len, .03, .25, 0, rz);
        for (const s of [-1, 1]) box('#c9c4bb', x, y + .8, s*(W/2 - .2), len, 1, .4, 0, rz);
      };
      bagian(0, T, datar, 0);
      for (const s of [-1, 1]) bagian(s*(datar + naik)/2, T/2, p, -s*sudut);
      for (const x of [-datar/2, 0, datar/2]) { box('#aeb4ba', x, T/2 - .2, 0, 1.6, T, 2.6); box('#aeb4ba', x, T - .7, 0, 2, .9, W - 1); }
      for (const x of [-8, 8]) { lampu(x, -W/2 + .3, T + 6, T + .36); lampu(x + 4, W/2 - .3, T + 6, T + .36); }
      box('#5c5f66', 0, .03, 0, L, .06, 8); // jalan di bawahnya
    },
    'Jalan Bawah Tanah'() { // potongan diorama: sisi depan dibuka supaya terlihat
      aspal(); putus(0); garis(-W/2 + .4); garis(W/2 - .4);
      box('#d9d3c4', 0, 3.5, -W/2 - .5, L, 7, 1); box('#e8a33c', 0, 2, -W/2 + .05, L, .5, .1);
      box('#8b8780', 0, 7.5, -W/4 - .5, L, 1, W/2 + 1); box('#79b857', 0, 8.15, -W/4 - .5, L, .3, W/2 + 1);
      for (const s of [-1, 1]) { // mulut terowongan
        box('#aeb4ba', s*(L/2 - .6), 7.5, 0, 1.2, 1.4, W + 2);
        box('#aeb4ba', s*(L/2 - .6), 3.5, W/2 + .5, 1.2, 7, 1);
      }
      tiap(8, x => { box(nyala, x, 6.9, -W/4, 2.5, .2, .6); cahaya(x, 6.8, -W/4, .14, 8); });
      teks('TEROWONGAN', -L/2 - .05, 7.5, 0, 6, '#33261f');
    },
    'Rel Kereta'() {
      pasangan('kereta', 24);
      box('#8a857d', 0, .1, 0, L, .2, W);
      tiap(1.2, x => { for (const z of [-3, 3]) box('#5d4330', x, .3, z, .55, .22, 3.6); });
      for (const z of [-3, 3]) for (const s of [-1, 1]) box('#b7c0c8', 0, .55, z + s*1.1, L, .28, .22);
      tiap(20, x => lampu(x + 8, W/2 + .8, 7, .22));
      tiap(20, x => { // tiang sinyal
        taruh(silinder, w('#59636b'), x, 2.5, -W/2 - .6, .25, 5, .25);
        box('#2b2f33', x, 5.3, -W/2 - .6, .6, 1.3, .6);
        taruh(bola, w('#e53935', {emissive:'#e53935', emissiveIntensity:.8}), x, 5.6, -W/2 - .25, .35, .35, .2);
        taruh(bola, w('#2e7d32'), x, 5, -W/2 - .25, .35, .35, .2);
      });
    },
  };
  BUAT[nama]();
  for (const r of tambahan) plang(r.jenis, r.x, r.z, ...(r.hadap || [0, 1]), 1.8, r.y || 0);

  for (const {geo, m, list} of antre.values()) {
    const im = new THREE.InstancedMesh(geo, m, list.length);
    list.forEach((mx, i) => im.setMatrixAt(i, mx));
    group.add(im);
  }
  group.traverse(x => { if (x.isMesh) { x.receiveShadow = !x.material.transparent; x.castShadow = !x.material.transparent; } });

  return {
    group, nama,
    ukuran: {panjang:L, lebar:W},
    malam(v) {
      nyala.emissiveIntensity = .15 + 1.6*v;
      kolam.opacity = .75*v; sorot.opacity = .07*v; kolam.visible = sorot.visible = v > 0;
    },
    fase:atur, // lampu merah di pertigaan dan perempatan
    buka(v) { for (const p of palang) p.rotation.x = -v*Math.PI/2.2; }, // palang tol: 0 tutup, 1 buka
    buang() { group.traverse(x => x.isInstancedMesh && x.dispose()); milik.forEach(x => x.dispose()); group.removeFromParent(); },
  };
}
