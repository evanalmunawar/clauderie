// baris pilihan fashion; dimuat sebelum pemasang aksesori supaya aksesori menempel ke baju baru
const fashion=buatFashion(),gaya={atas:'Kaos',bawah:'Celana pendek',luar:'Tanpa',alas:'Sneakers',bentuk:'Bulat'};
const tombolF={};
const sembunyi=k=>{const d=panel.querySelector(`[data-k="${k}"]`);if(d)d.style.display='none';};
sembunyi('Baju');sembunyi('NPC'); // digantikan Atasan dan Paket
function tandai(){
  for(const k in tombolF)for(const b of tombolF[k])b.setAttribute('aria-pressed',String(b.textContent===gaya[k]));
}
function barisF(label,nama,klik,kunci){
  const d=document.createElement('div');d.className='row';d.innerHTML=`<b>${label}</b>`;panel.appendChild(d);
  const bs=nama.map(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>klik(n);d.appendChild(b);return b;});
  if(kunci)tombolF[kunci]=bs;return d;
}
function paket(n){
  const{g,warna,aks:pk,...isi}=PAKET[n];
  if(g!=='U'&&(g==='L')!==me.male)pick('Gender',g==='L'?'Laki-laki':'Perempuan');
  Object.assign(gaya,isi);
  [M.cloth,fashion.material.bawah,fashion.material.luar,fashion.material.sepatu].forEach((m,i)=>m.color.set(warna[i]));
  if(typeof pakai!=='undefined')Object.assign(pakai,{dasi:false,jam:false,jepit:false},pk);
}
barisF('Paket',Object.keys(PAKET),paket);
for(const[label,k,kamus]of[['Atasan','atas','atasan'],['Bawahan','bawah','bawahan'],['Outer','luar','outer'],['Sepatu','alas','sepatu'],['Bentuk kepala','bentuk','kepala']])
  barisF(label,Object.keys(fashion.daftar[kamus]),n=>gaya[k]=n,k);
for(const[label,m,warna]of[['Warna bawahan','bawah',['#2f3a5a','#8a7456','#2b2630','#f0e4da','#b3242f']],
  ['Warna outer','luar',['#b5653b','#2d3142','#6b7a4f','#b9a7d6','#c9385f']],
  ['Warna sepatu','sepatu',['#f2f2f2','#2b1d18','#7a4a2e','#c9385f','#3b5378']],
  ['Warna kulit',null,['#ffd7bd','#f0c09a','#d89c74','#ad7450','#7a4b33']]]){
  const d=barisF(label,warna,c=>(m?fashion.material[m]:M.skin).color.set(c));
  for(const b of d.querySelectorAll('button')){b.className='sw';b.style.background=b.textContent;b.setAttribute('aria-label',label+' '+b.textContent);b.textContent='';}
}
// berjalan sesudah tombol mana pun, karena shape() bawaan membangun ulang baju
panel.addEventListener('click',e=>{
  if(e.target.dataset.aksi)return; // tombol aksi tidak mengubah baju
  if(e.target.textContent.includes('Acak'))paket(any(Object.keys(PAKET).filter(n=>n!=='Polos'&&(PAKET[n].g==='U'||(PAKET[n].g==='L')===me.male))));
  if(typeof aks!=='undefined')aks.lepas();
  fashion.pasang(gaya);tandai();
});
fashion.pasang(gaya);tandai();
