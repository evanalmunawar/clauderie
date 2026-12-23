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
'''
for tanda in ('// UI', 'let jump=0'):
    if tanda not in html: sys.exit(f'penanda "{tanda}" tidak ada di chibi-wardrobe.html')
html = html.replace('// UI', js + '\n// UI', 1).replace('let jump=0', ui + 'let jump=0', 1)
Path(sys.argv[1]).write_text(html, encoding='utf-8')
