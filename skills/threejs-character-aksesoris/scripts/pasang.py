#!/usr/bin/env python3
"""Buat salinan lemari chibi yang sudah punya pilihan aksesori. Pakai: pasang.py keluaran.html"""
import sys
from pathlib import Path
skills = Path(__file__).resolve().parents[2]
html = (skills / 'threejs-character/assets/chibi-wardrobe.html').read_text(encoding='utf-8')
js = (skills / 'threejs-character-aksesoris/assets/aksesoris.js').read_text(encoding='utf-8')
ui = '''
const aks=buatAksesoris(),pakai={};
const barisAks=document.createElement('div');barisAks.className='row';barisAks.innerHTML='<b>Aksesori</b>';panel.appendChild(barisAks);
for(const [k,n] of [['dasi','Dasi'],['jam','Jam tangan'],['jepit','Jepit rambut']]){
  const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed','false');
  b.onclick=()=>{pakai[k]=!pakai[k];b.setAttribute('aria-pressed',String(pakai[k]));};barisAks.appendChild(b);}
// tombol lain mengubah model; klik naik ke panel sesudahnya, lalu aksesori dipasang ulang
panel.addEventListener('click',()=>aks.pasang(pakai));
row('Tas',['Tanpa',...aks.daftarTas],n=>{pakai.tas=n==='Tanpa'?null:n;},0);
row('Warna tas',['#3f7fb5','#2b2630','#b3242f','#7a4a2e','#d9668a','#6b7a4f','#f0e4da'],c=>aks.warnaTas(c),0,true);
row('Warna bingkai',['#2b2630','#7a4a2e','#b3242f','#3b5378','#d9668a'],c=>M.bingkai.color.set(c),0,true);
'''
km = (skills / 'threejs-character-aksesoris/assets/kacamata.js').read_text(encoding='utf-8')
tas = (skills / 'threejs-character-aksesoris/assets/tas.js').read_text(encoding='utf-8')
assert '// TAS' in js
js = js.replace('// TAS', tas, 1)
topi = (skills / 'threejs-character-aksesoris/assets/topi.js').read_text(encoding='utf-8')
for tanda in ('// TOPI', '// KACAMATA', '// UI', '// GERAK'):
    if tanda not in html: sys.exit(f'penanda "{tanda}" tidak ada di chibi-wardrobe.html')
html = html.replace('// TOPI', topi, 1).replace('// KACAMATA', km, 1).replace('// UI', js + '\n// UI', 1).replace('// GERAK', ui + '// GERAK', 1)
Path(sys.argv[1]).write_text(html, encoding='utf-8')
