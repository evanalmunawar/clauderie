// Inti benda pelengkap. Tiap benda = fungsi a => {...} memakai a.box / a.tab / a.bola / a.kon
// (warna, x, y, z, lebar, tinggi, dalam, ry, rz). Dasar di y=0, muka ke +z. Satuan = karakter chibi (tinggi ±3,7).
// pasangBenda menaruh benda lewat fungsi taruh milik pemanggil, jadi bisa ikut di-instance.
function pasangBenda(nama, taruh, X = 0, Y = 0, Z = 0, s = 1, putar = 0) {
  const c = Math.cos(putar), n = Math.sin(putar);
  const alat = bentuk => (warna, x, y, z, sx, sy, sz, ry = 0, rz = 0) =>
    taruh(bentuk, warna, X + (c*x + n*z)*s, Y + y*s, Z + (c*z - n*x)*s, sx*s, sy*s, sz*s, ry + putar, rz);
  ({...ALAM, ...PROPS})[nama]({box:alat('box'), tab:alat('tab'), bola:alat('bola'), kon:alat('kon')});
}

function buatBenda(THREE, nama) {
  const group = new THREE.Group(), antre = new Map(), warna = {}, o = new THREE.Object3D();
  const geo = {box:new THREE.BoxGeometry(1, 1, 1), tab:new THREE.CylinderGeometry(.5, .5, 1, 14),
    bola:new THREE.SphereGeometry(.5, 14, 10), kon:new THREE.ConeGeometry(.5, 1, 14)};
  pasangBenda(nama, (b, h, x, y, z, sx, sy, sz, ry, rz) => {
    o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(0, ry, rz); o.updateMatrix();
    warna[h] ||= new THREE.MeshStandardMaterial({color:h, roughness:.85});
    const k = b + h;
    if (!antre.has(k)) antre.set(k, {b, h, list:[]});
    antre.get(k).list.push(o.matrix.clone());
  });
  for (const {b, h, list} of antre.values()) {
    const im = new THREE.InstancedMesh(geo[b], warna[h], list.length);
    list.forEach((m, i) => im.setMatrixAt(i, m));
    im.castShadow = im.receiveShadow = true; group.add(im);
  }
  return {group, nama,
    buang() { group.children.forEach(x => x.dispose()); [...Object.values(geo), ...Object.values(warna)].forEach(x => x.dispose()); group.removeFromParent(); }};
}
