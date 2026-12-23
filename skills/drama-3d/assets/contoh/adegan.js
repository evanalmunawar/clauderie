import {buatKarakter} from '/gen/karakter.js';
import {buatRuangan, papanNama, mejaKasir, kamera} from '/skill/set-drama-3d/assets/set.js';
import {gambarPapan, gambarTeks} from '/skill/papan-tulis-drama-3d/assets/papan.js';

export function buat({THREE, renderer, overlay, tl}) {
  const set = buatRuangan(THREE, renderer, {jendela: true});
  papanNama(THREE, set.scene, 'KOPI SARI', {x: -1.6, y: 2.7, z: -2.88});
  const sari = buatKarakter(THREE, set.scene, {preset: 'Mahasiswi'});
  const dimas = buatKarakter(THREE, set.scene, {preset: 'Anak SD', umur: 'Dewasa', kacamata: 'Bulat'});
  sari.group.position.set(1.8, 0, .5); dimas.group.position.set(-1.2, 0, .6);
  sari.group.scale.setScalar(.55); dimas.group.scale.setScalar(.55);
  const jatuh = tl.sfx.find(s => s.jenis === 'pecah').pada;
  const meja = mejaKasir(THREE, set.scene, jatuh);
  const papan = tl.adegan.find(a => a.id === 'papan');
  const [modal, untung] = tl.baris.filter(b => b.adegan === 'papan');
  const cam = kamera(THREE, renderer, [
    {t: 0, dari: [2.8, 3.6, 9.4], lihat: [0, 1.3, -.3]},
    {t: tl.baris[1].mulai, dari: [.4, 2.6, 6.6], lihat: [-.3, 1.4, -.3]},
    {t: jatuh, dari: [1.4, 3, 7.4], lihat: [.2, 1.2, -.3]}
  ]);
  return t => {
    const b = tl.baris.find(x => t >= x.mulai && t < x.selesai);
    set.seek(t, tl); meja(t);
    sari.pose(t, {bicara: b?.siapa === 'Sari', kaget: t > jatuh && t < jatuh + 2.2, senang: b?.siapa === 'Sari' && /senang|girang/.test(b.ekspresi), hadap: -.25});
    dimas.pose(t, {bicara: b?.siapa === 'Dimas', hadap: .25});
    renderer.render(set.scene, cam(t));
    overlay.clearRect(0, 0, overlay.canvas.width, overlay.canvas.height);
    if (t >= papan.mulai) gambarPapan(overlay, t, [
      {teks: 'Untung per gelas', x: .09, y: .18, mulai: papan.mulai + .2, warna: '#f3e3a0', ukuran: .095},
      {teks: 'Modal', x: .09, y: .42, mulai: modal.mulai + .2, warna: '#ffb3ad'},
      {teks: 'Rp3.000', x: .48, y: .42, mulai: modal.mulai + .2 + .6, warna: '#ffb3ad'},
      {teks: 'Harga jual', x: .09, y: .55, mulai: modal.mulai + 2},
      {teks: 'Rp8.000', x: .48, y: .55, mulai: modal.mulai + 2 + .6},
      {teks: 'Untung', x: .09, y: .72, mulai: untung.mulai + .4, warna: '#b9f5b0'},
      {teks: 'Rp5.000', x: .48, y: .72, mulai: untung.mulai + .4 + .6, warna: '#b9f5b0'}
    ]);
    gambarTeks(overlay, b ? `${b.siapa}: ${b.teks}` : '');
  };
}
