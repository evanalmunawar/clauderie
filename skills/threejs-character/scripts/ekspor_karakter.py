#!/usr/bin/env python3
"""Bangun karakter.js (bisa banyak pemeran) dari assets/chibi-wardrobe.html, supaya sumbernya tetap satu."""
import re, sys
from pathlib import Path
html = (Path(__file__).resolve().parent.parent / 'assets/chibi-wardrobe.html').read_text(encoding='utf-8')
def potong(awal, akhir):
    a = html.index(awal); return html[a:html.index(akhir, a)]
inti = potong('const mat=', '// UI')
npc = potong('const NPC={', 'const keys=')
js = '''export function buatKarakter(THREE, scene, cfg = {}) {
''' + inti + npc + '''
const p = NPC[cfg.preset ?? 'Mahasiswi'];
const W3 = ['#e86a92','#6c63b5','#3f9d8f','#f2a541','#40455a'], A3 = ['#8fb8de','#f4c7d3','#a8c69f','#f6e3b4','#5b4b6e','#f0e4da','#b9a7d6','#2b2630','#cfae98'], R3 = ['#4a2f27','#1f1b24','#c4813f','#d9668a','#b9b6bd','#5a474d','#9b8278'];
me.age = cfg.umur ?? p[0]; me.male = (cfg.gender ?? p[1]) === 'Laki-laki'; me.hair = cfg.kepala ?? p[2]; me.outfit = cfg.baju ?? p[3];
if (!headwear[me.hair]) me.hair = Object.keys(me.male ? maleHair : femaleHair)[0]; // kerudung butuh skill fashion
const topi = cfg.topi ?? p[4]; hatOn = !['Tanpa','Pita'].includes(topi);
M.cloth.color.set(cfg.warnaBaju ?? W3[p[7]]); M.acc.color.set(cfg.warnaAksen ?? A3[p[8]]); M.hair.color.set(cfg.warnaRambut ?? R3[p[9]]);
shape(); swap('kepala', head, headwear[me.hair]); swap('topi', head, hats[topi]);
swap('kumis', head, beards[cfg.kumis ?? p[5]]); swap('kacamata', head, glasses[cfg.kacamata ?? p[6]]); face('Senyum');
shadow.removeFromParent(); chibi.traverse(o => { if (o.isMesh) o.castShadow = true; });
return {group: chibi, head, pose(t, {bicara = false, kaget = false, senang = false, lambai = false, hadap = 0} = {}) {
  const buka = bicara && Math.sin(t * 16) > -.2;
  face(kaget || buka ? 'Kaget' : senang ? 'Senang' : 'Senyum');
  oh.scale.y = kaget ? 1.3 : .5 + Math.abs(Math.sin(t * 13)) * .8;
  chibi.rotation.y = hadap; head.rotation.z = Math.sin(t * (bicara ? 4 : 1.2)) * (bicara ? .06 : .03);
  torso.scale.set(W, A.ty * (1 + Math.sin(t * 2.4) * .018), W);
  arms[0].rotation.z = kaget ? -2.4 : -.5 - (bicara ? .35 + Math.sin(t * 5) * .25 : 0);
  arms[1].rotation.z = kaget ? 2.4 : lambai ? 2.4 + Math.sin(t * 14) * .3 : .5;
  for (const e of eyes) e.open.scale.y = t % 3.6 < .12 ? .12 : 1;
}};
}
'''
# aksesori opsional: hanya ikut kalau skill-nya terpasang bersebelahan; disisipkan di dalam buatKarakter
aks = Path(__file__).resolve().parents[2] / 'threejs-character-aksesoris/assets/aksesoris.js'
if aks.exists():
    js = js.replace('// TOPI', (aks.parent / 'topi.js').read_text(encoding='utf-8'), 1)
    js = js.replace('// KACAMATA', (aks.parent / 'kacamata.js').read_text(encoding='utf-8'), 1)
    js = js.replace('face(\'Senyum\');\n', 'face(\'Senyum\');\nif (cfg.warnaBingkai) M.bingkai.color.set(cfg.warnaBingkai);\n', 1)
    tanda = 'shadow.removeFromParent();'
    js = js.replace(tanda, aks.read_text(encoding='utf-8').replace('// TAS', (aks.parent / 'tas.js').read_text(encoding='utf-8'), 1) + 'if (cfg.aksesoris) buatAksesoris().pasang(cfg.aksesoris);\n' + tanda, 1)
# fashion juga opsional, dan harus dipasang sebelum aksesori
fsn = Path(__file__).resolve().parents[2] / 'threejs-character-fashion/assets/fashion.js'
if fsn.exists():
    tanda = 'if (cfg.aksesoris)' if aks.exists() else 'shadow.removeFromParent();'
    pasang = '''if (cfg.fashion) { const f = buatFashion(); let g = cfg.fashion;
  if (typeof g === 'string') { const { warna, ...isi } = PAKET[g]; g = isi;
    [M.cloth, f.material.bawah, f.material.luar, f.material.sepatu].forEach((m, i) => m.color.set(warna[i])); }
  f.pasang(g); }
'''
    js = js.replace('// HIJAB', (fsn.parent / 'hijab.js').read_text(encoding='utf-8'), 1)
    js = js.replace('// PAKAIAN', (fsn.parent / 'dasar.js').read_text(encoding='utf-8'), 1)
    js = js.replace(tanda, fsn.read_text(encoding='utf-8') + pasang + tanda, 1)
# aksi opsional: dipasang paling akhir, sesudah baju dan aksesori jadi
act = Path(__file__).resolve().parents[2] / 'threejs-character-action/assets/action.js'
if act.exists():
    tanda = 'shadow.removeFromParent();'
    js = js.replace(tanda, act.read_text(encoding='utf-8') + 'const gerak = buatAksi(); gerak.segarkan();\n' + tanda, 1)
    js = js.replace('return {group: chibi, head,', 'return {group: chibi, head, aksi: gerak.setel,', 1)
Path(sys.argv[1]).write_text(js, encoding='utf-8')
