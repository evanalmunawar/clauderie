// Perabot gaya mainan. Satuan = karakter chibi (tinggi ±3,7). Dasar y=0, muka ke +z.
// Tiap perabot memakai a.box / a.tab / a.bola / a.kon (warna, x, y, z, lebar, tinggi, dalam, ry, rz).
// Bagian berputar: a.putar(x, y, z, radianPerDetik, b => {...}), koordinat di dalamnya relatif ke poros.
const kaki = (a, w, d, t, warna = '#6e4326') => { for (const x of [-1, 1]) for (const z of [-1, 1]) a.box(warna, x*(w/2 - .15), t/2, z*(d/2 - .15), .18, t, .18); };
const kursiMakan = (a, x, z, s) => { // s: arah sandaran (+1 di sisi z+)
  a.box('#a86b3c', x, .95, z, 1.1, .16, 1.1); a.box('#a86b3c', x, 1.85, z + s*.5, 1.1, .9, .12);
  for (const i of [-.45, .45]) { for (const k of [-.45, .45]) a.box('#6e4326', x + i, .45, z + k, .14, .9, .14); a.box('#6e4326', x + i, 1.4, z + s*.5, .14, .9, .12); }
};
const PERABOT = {
  // ruang tamu
  'Sofa'(a) {
    a.box('#2f7f86', 0, .55, 0, 4.6, .7, 1.8); a.box('#2f7f86', 0, 1.5, -.7, 4.6, 1.6, .45);
    for (const x of [-2.4, 2.4]) a.box('#266a70', x, .95, 0, .45, 1.5, 1.9);
    for (const x of [-1.1, 1.1]) { a.box('#3b97a0', x, 1, .15, 2.1, .3, 1.4); a.box('#f2b134', x*1.45, 1.55, -.35, .8, .8, .3); }
  },
  'Meja Tamu'(a) { a.box('#a86b3c', 0, 1, 0, 2.8, .18, 1.5); kaki(a, 2.8, 1.5, .95); a.tab('#f4f1e6', .6, 1.22, 0, .35, .28, .35); a.box('#e8554e', -.6, 1.13, .1, .8, .08, .6); },
  'TV'(a) {
    a.box('#8a5a36', 0, .65, 0, 4.4, 1.3, 1.1); for (const x of [-1.1, 1.1]) a.box('#6e4326', x, .65, .57, 1.9, .9, .05);
    a.box('#22262a', 0, 2.75, 0, 3.6, 2.1, .2); a.box('#5fa8d3', 0, 2.75, .12, 3.35, 1.85, .04); a.box('#22262a', 0, 1.5, 0, .6, .4, .4);
  },
  'Karpet'(a) { a.box('#c0503f', 0, .04, 0, 6, .08, 4); a.box('#f3d9b1', 0, .09, 0, 5.3, .04, 3.3); a.box('#c0503f', 0, .12, 0, 4.4, .03, 2.4); },
  'Lampu Berdiri'(a) { a.tab('#3c434a', 0, .08, 0, 1, .16, 1); a.tab('#3c434a', 0, 1.9, 0, .1, 3.7, .1); a.kon('#ffe3a0', 0, 3.9, 0, 1.4, 1, 1.4); },
  'Jam Dinding'(a) { // menempel di dinding
    a.bola('#6e4326', 0, 5.3, 0, 1.3, 1.3, .15); a.bola('#fffaf0', 0, 5.3, .06, 1.05, 1.05, .12); a.putar(0, 5.3, .15, -.6, b => b.box('#22262a', 0, .2, 0, .06, .42, .02));
    a.putar(0, 5.3, .18, -.05, b => b.box('#22262a', .13, 0, 0, .3, .08, .02));
  },
  'Kipas Angin'(a) {
    a.tab('#e9edf0', 0, .1, 0, 1.2, .2, 1.2); a.tab('#8d969e', 0, 1.5, 0, .12, 2.8, .12); a.bola('#dfe6ea', 0, 3.1, 0, 1.5, 1.5, .3);
    a.putar(0, 3.1, .2, 9, b => { for (let i = 0; i < 3; i++) { const s = i*Math.PI*2/3; b.bola('#4fa3d1', Math.cos(s)*.33, Math.sin(s)*.33, 0, .65, .3, .08, 0, s); } });
    a.bola('#e9edf0', 0, 3.1, .27, .25, .25, .2);
  },
  // kamar tidur
  'Kasur'(a) {
    a.box('#8a5a36', 0, .45, 0, 3.4, .7, 5); a.box('#f4f1e6', 0, 1, 0, 3.2, .45, 4.8); a.box('#6c8fd6', 0, 1.27, .8, 3.3, .14, 3.2);
    a.box('#8a5a36', 0, 1.4, -2.55, 3.6, 2.6, .25); for (const x of [-.75, .75]) a.bola('#ffffff', x, 1.4, -1.75, 1.3, .45, .9);
  },
  'Lemari'(a) {
    a.box('#a86b3c', 0, 2.6, 0, 3, 5.2, 1.4); for (const x of [-.74, .74]) { a.box('#b97a48', x, 2.6, .72, 1.36, 4.8, .06); a.box('#f2d27a', x*.2, 2.6, .8, .1, .7, .08); }
  },
  'Nakas'(a) {
    a.box('#a86b3c', 0, .65, 0, 1.3, 1.3, 1.2); a.box('#8a5a36', 0, .9, .62, 1.05, .4, .05);
    a.tab('#3c434a', 0, 1.6, 0, .12, .6, .12); a.kon('#ffe3a0', 0, 2.05, 0, .9, .65, .9);
  },
  'Meja Belajar'(a) {
    a.box('#c98d55', 0, 1.8, 0, 3, .16, 1.4); kaki(a, 3, 1.4, 1.75);
    for (let i = 0; i < 4; i++) a.box(['#e8554e', '#3f7d8c', '#f2b134', '#7bb04a'][i], -1.2 + i*.22, 2.25, -.35, .18, .75, .55);
    a.box('#22262a', .5, 1.92, 0, 1.1, .08, .7); a.box('#5fa8d3', .5, 2.3, -.4, 1.1, .75, .08); kursiMakan(a, .4, 1.4, 1);
  },
  'Komputer'(a) {
    a.box('#4a3a30', 0, 1.8, 0, 3.6, .16, 1.6); kaki(a, 3.6, 1.6, 1.75, '#22262a');
    a.box('#22262a', -.45, 2.85, -.4, 2, 1.3, .14); a.box('#5fd0e8', -.45, 2.85, -.32, 1.8, 1.1, .03); // monitor
    a.box('#22262a', -.45, 2.1, -.45, .2, .5, .14); a.box('#22262a', -.45, 1.91, -.4, .9, .06, .5);
    a.box('#33393f', -.5, 1.93, .4, 1.4, .1, .5); a.box('#8fd0f0', -.5, 1.99, .4, 1.25, .02, .36); a.box('#22262a', .55, 1.95, .4, .25, .14, .38); // keyboard, mouse
    a.box('#2b2f36', 1.25, 2.65, -.15, .9, 1.55, 1.1); a.box('#12151a', 1.25, 2.65, .41, .74, 1.38, .03); // casing
    for (const y of [3, 2.3]) a.putar(1.25, y, .46, 11, b => { for (let i = 0; i < 4; i++) b.box('#ff4fa3', Math.cos(i*Math.PI/2)*.15, Math.sin(i*Math.PI/2)*.15, 0, .26, .11, .02, 0, i*Math.PI/2 + .4); b.bola('#e9edf0', 0, 0, .02, .12, .12, .05); });
    kursiMakan(a, -.4, 1.5, 1);
  },
  'Cermin'(a) { a.box('#6e4326', 0, 2.6, 0, 1.7, 4, .14); a.box('#cfeaf5', 0, 2.6, .09, 1.4, 3.7, .04); a.box('#ffffff', -.3, 3.3, .12, .12, 1.6, .02, 0, -.5); },
  // dapur & makan
  'Kompor Gas'(a) {
    a.box('#d9d3c4', 0, .9, 0, 3.4, 1.8, 1.4); a.box('#8d8a84', 0, 1.86, 0, 3.6, .12, 1.5); a.box('#b7c0c8', -.5, 2.1, 0, 2, .36, 1);
    for (const x of [-1, 0]) { a.tab('#22262a', x, 2.32, 0, .7, .1, .7); a.tab('#22262a', x, 2.1, .53, .2, .2, .1); }
    a.tab('#77818a', -1, 2.6, 0, .85, .45, .85); // panci
    a.tab('#6fbf4a', 2.4, .65, .1, 1, 1.1, 1); a.bola('#6fbf4a', 2.4, 1.2, .1, 1, .55, 1); a.tab('#5a9e3c', 2.4, 1.55, .1, .5, .25, .5); // tabung melon
  },
  'Wastafel'(a) {
    a.box('#d9d3c4', 0, .9, 0, 2.4, 1.8, 1.4); a.box('#8d8a84', 0, 1.86, 0, 2.5, .12, 1.5); a.box('#b7c0c8', 0, 1.94, .05, 1.6, .06, 1);
    a.tab('#77818a', 0, 2.3, -.5, .14, .8, .14); a.box('#77818a', 0, 2.68, -.22, .14, .14, .65);
  },
  'Kulkas'(a) { a.box('#e9edf0', 0, 2.3, 0, 2.2, 4.6, 1.6); a.box('#aeb8c0', 0, 3.2, .81, 2.2, .07, .03); for (const y of [3.8, 2.5]) a.box('#77818a', -.8, y, .9, .14, .8, .14); },
  'Dispenser Galon'(a) {
    a.box('#f4f1e6', 0, 1.3, 0, 1.2, 2.6, 1.1); a.box('#c9d3da', 0, 1.6, .57, .9, .8, .05); for (const [x, w] of [[-.22, '#d8443c'], [.22, '#2f7fd1']]) a.box(w, x, 2.05, .65, .16, .2, .2);
    a.tab('#8fd0f0', 0, 3.4, 0, 1.15, 1.3, 1.15); a.bola('#8fd0f0', 0, 4.05, 0, 1.15, .55, 1.15); a.tab('#2f7fd1', 0, 2.7, 0, .45, .2, .45);
  },
  'Rice Cooker'(a) {
    a.box('#a86b3c', 0, .9, 0, 1.6, 1.8, 1.2); a.tab('#f4f1e6', 0, 2.2, 0, 1.2, .75, 1.2); a.bola('#d8443c', 0, 2.57, 0, 1.2, .6, 1.2); a.box('#22262a', 0, 2.15, .62, .35, .25, .05);
  },
  'Meja Makan'(a) {
    a.box('#c98d55', 0, 1.8, 0, 3.8, .18, 2.2); kaki(a, 3.8, 2.2, 1.75);
    for (const x of [-1, 1]) { kursiMakan(a, x, -1.6, -1); kursiMakan(a, x, 1.6, 1); a.tab('#ffffff', x, 1.93, .5, .8, .08, .8); a.tab('#ffffff', x, 1.93, -.5, .8, .08, .8); }
    a.bola('#e76f51', 0, 2.15, 0, .5, .5, .5); a.bola('#f4d03f', .35, 2.08, .15, .35, .35, .35);
  },
  // kamar mandi
  'Bak Mandi'(a) {
    a.box('#4fa3b8', 0, .15, 0, 2.6, .3, 2.2); for (const z of [-1, 1]) a.box('#4fa3b8', 0, 1.15, z, 2.6, 1.7, .25); for (const x of [-1.18, 1.18]) a.box('#4fa3b8', x, 1.15, 0, .25, 1.7, 1.8);
    a.box('#9fdcf0', 0, 1.6, 0, 2.15, .1, 1.8);
    a.tab('#e8554e', 1.1, 2.25, 1, .6, .45, .6); a.box('#e8554e', 1.6, 2.35, 1, .6, .1, .14); // gayung
  },
  'Kloset Jongkok'(a) {
    a.box('#b9c4c9', 0, .2, 0, 2, .4, 2.4); a.bola('#ffffff', 0, .4, .1, 1.3, .2, 1.9); a.bola('#9fc4d4', 0, .48, .2, .6, .1, 1); for (const x of [-.7, .7]) a.box('#ffffff', x, .48, 0, .45, .16, 1.1);
  },
  'Kloset Duduk'(a) {
    a.tab('#ffffff', 0, .4, 0, .8, .8, .9); a.bola('#ffffff', 0, .95, .15, 1.4, .6, 1.7); a.bola('#9fc4d4', 0, 1.24, .25, .8, .08, 1); a.box('#ffffff', 0, 1.65, -.75, 1.5, 1.3, .5); a.box('#77818a', 0, 2.33, -.75, .3, .08, .2);
  },
  'Ember'(a) { a.tab('#2f7fd1', 0, .55, 0, 1.1, 1.1, 1.1); a.tab('#9fdcf0', 0, 1.12, 0, .95, .05, .95); a.tab('#2566a8', 0, 1.1, 0, 1.2, .04, 1.2); },
  'Rak Handuk'(a) { // menempel di dinding
    a.box('#8d969e', 0, 3.8, .2, 2.6, .12, .12); for (const x of [-1.2, 1.2]) a.box('#8d969e', x, 3.8, .08, .12, .12, .25);
    a.box('#f06292', -.5, 3, .3, 1, 1.7, .1); a.box('#ffd54f', .65, 3.2, .3, .9, 1.3, .1);
  },
};

// [perabot, x, z, putar]. Ruang 14 x 11: dinding belakang z=-5.5, dinding kiri x=-7.
const Q = Math.PI/2;
const RUANGAN = {
  'Ruang Tamu': {lantai:'#c99a6b', dinding:'#f3e3c3', isi:[['TV', 0, -4.8], ['Karpet', 0, .2], ['Meja Tamu', 0, .2], ['Sofa', 0, 3.4, 2*Q],
    ['Lampu Berdiri', -5.7, -4.3], ['Kipas Angin', 5, -3.8, -.5], ['Jam Dinding', 3.8, -5.35]]},
  'Kamar Tidur': {lantai:'#b98a62', dinding:'#cfe0f2', isi:[['Kasur', -.8, -2.7], ['Nakas', -3.5, -4.7], ['Lemari', 4.6, -4.7],
    ['Meja Belajar', -6.1, 0, Q], ['Komputer', -6, 3.5, Q], ['Cermin', -6.85, -2.4, Q], ['Karpet', 2.3, 2]]},
  'Dapur': {lantai:'#d8d0c0', dinding:'#ffe1b8', isi:[['Kompor Gas', -4.4, -4.7], ['Wastafel', 0, -4.7], ['Rice Cooker', 2.4, -4.8], ['Kulkas', 5.2, -4.6],
    ['Dispenser Galon', -6.3, -1.5, Q], ['Meja Makan', .8, 1.2]]},
  'Kamar Mandi': {lantai:'#9fc9cf', dinding:'#dff1f2', isi:[['Bak Mandi', -5.4, -4.2], ['Ember', -3.3, -4.5], ['Kloset Jongkok', -.6, -3.6],
    ['Kloset Duduk', 3.8, -4.4], ['Rak Handuk', -6.9, .8, Q]]},
};

function penyusun(THREE) {
  const group = new THREE.Group(), antre = new Map(), warna = {}, o = new THREE.Object3D();
  const geo = {box:new THREE.BoxGeometry(1, 1, 1), tab:new THREE.CylinderGeometry(.5, .5, 1, 18),
    bola:new THREE.SphereGeometry(.5, 18, 12), kon:new THREE.ConeGeometry(.5, 1, 18)};
  const rotor = [];
  return {
    taruh(nama, X = 0, Z = 0, putar = 0) {
      const c = Math.cos(putar), n = Math.sin(putar);
      const alat = b => (h, x, y, z, sx, sy, sz, ry = 0, rz = 0) => {
        o.position.set(X + c*x + n*z, y, Z + c*z - n*x); o.scale.set(sx, sy, sz); o.rotation.set(0, ry + putar, rz); o.updateMatrix();
        warna[h] ||= new THREE.MeshStandardMaterial({color:h, roughness:.8});
        if (!antre.has(b + h)) antre.set(b + h, {b, h, list:[]});
        antre.get(b + h).list.push(o.matrix.clone());
      };
      const poros = (x, y, z, laju, isi) => {
        const luar = new THREE.Group(), dalam = new THREE.Group();
        luar.position.set(X + c*x + n*z, y, Z + c*z - n*x); luar.rotation.y = putar; luar.add(dalam); group.add(luar);
        const bagian = b => (h, px, py, pz, sx, sy, sz, ry = 0, rz = 0) => {
          warna[h] ||= new THREE.MeshStandardMaterial({color:h, roughness:.8});
          const m = new THREE.Mesh(geo[b], warna[h]); m.position.set(px, py, pz); m.scale.set(sx, sy, sz); m.rotation.set(0, ry, rz); m.castShadow = true; dalam.add(m);
        };
        isi({box:bagian('box'), tab:bagian('tab'), bola:bagian('bola'), kon:bagian('kon')});
        rotor.push({dalam, laju});
      };
      PERABOT[nama]({box:alat('box'), tab:alat('tab'), bola:alat('bola'), kon:alat('kon'), putar:poros});
    },
    taruhKotak(h, x, y, z, w, t, d) {
      warna[h] ||= new THREE.MeshStandardMaterial({color:h, roughness:.9});
      if (!antre.has('box' + h)) antre.set('box' + h, {b:'box', h, list:[]});
      o.position.set(x, y, z); o.scale.set(w, t, d); o.rotation.set(0, 0, 0); o.updateMatrix(); antre.get('box' + h).list.push(o.matrix.clone());
    },
    jadi() {
      for (const {b, h, list} of antre.values()) {
        const im = new THREE.InstancedMesh(geo[b], warna[h], list.length);
        list.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = im.receiveShadow = true; group.add(im);
      }
      return {group,
        gerak(t) { for (const r of rotor) r.dalam.rotation.z = t*r.laju; }, // t dalam detik
        buang() { group.traverse(x => x.isInstancedMesh && x.dispose()); [...Object.values(geo), ...Object.values(warna)].forEach(x => x.dispose()); group.removeFromParent(); }};
    },
  };
}
function buatPerabot(THREE, nama) { const p = penyusun(THREE); p.taruh(nama); return p.jadi(); }
function buatRuang(THREE, nama = 'Ruang Tamu') {
  const r = RUANGAN[nama], p = penyusun(THREE);
  p.taruhKotak(r.lantai, 0, -.2, 0, 14, .4, 11);
  p.taruhKotak(r.dinding, -.2, 3.3, -5.7, 14.4, 7, .4);
  p.taruhKotak(r.dinding, -7.2, 3.3, 0, .4, 7, 11);
  r.isi.forEach(([n, x, z, putar]) => p.taruh(n, x, z, putar));
  return p.jadi();
}
