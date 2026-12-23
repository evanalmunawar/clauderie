const aksi=buatAksi();
const barisAksi=document.createElement('div');barisAksi.className='row';barisAksi.innerHTML='<b>Aksi</b>';panel.prepend(barisAksi);
const tombolAksi=aksi.daftar.map(n=>{const b=document.createElement('button');b.textContent=n;b.dataset.aksi=n;
  b.onclick=()=>{aksi.mulai(n);tombolAksi.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));};barisAksi.appendChild(b);return b;});
tombolAksi[0].setAttribute('aria-pressed','true');
// klik apa pun bisa membangun ulang mesh (termasuk tombol aksi, lewat pendengar skill lain),
// jadi tekukan selalu dilepas sebelum klik diproses dan didaftarkan ulang sesudahnya
panel.addEventListener('click',()=>aksi.lepas(),true);
panel.addEventListener('click',()=>aksi.segarkan());
aksi.segarkan();
