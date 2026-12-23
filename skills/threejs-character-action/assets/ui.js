const aksi=buatAksi();
const barisAksi=document.createElement('div');barisAksi.className='row';barisAksi.innerHTML='<b>Aksi</b>';panel.prepend(barisAksi);
const tombolAksi=aksi.daftar.map(n=>{const b=document.createElement('button');b.textContent=n;b.dataset.aksi=n;
  b.onclick=()=>{aksi.mulai(n);tombolAksi.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));};barisAksi.appendChild(b);return b;});
tombolAksi[0].setAttribute('aria-pressed','true');
// tekukan dilepas sebelum tombol lain mengubah model, lalu dipasang lagi sesudahnya
panel.addEventListener('click',e=>{if(!e.target.dataset.aksi)aksi.lepas();},true);
panel.addEventListener('click',e=>{if(!e.target.dataset.aksi)aksi.segarkan();});
aksi.segarkan();
