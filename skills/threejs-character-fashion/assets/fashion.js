// Atasan, bawahan, outer, sepatu, bentuk kepala, dan paket. Disisipkan ke inti chibi-wardrobe.html.
// Nama fungsi memakai awalan f agar tidak bentrok dengan inti.
function buatFashion(){
  const std=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,side:2,...o});
  const F={bawah:std('#2f3a5a'),luar:std('#b5653b'),sepatu:std('#f2f2f2',{roughness:.45}),sol:std('#2b2428'),putih:std('#fbfaf6'),kerah:std('#80402a')};
  const badan=(g,profil,m)=>lathe(profil,m,g);
  // tinggi di ruang inner yang jatuh pada tinggi y dunia (dipakai rok dan outer panjang)
  const diY=y=>.55-(A.hip-y)/A.ty;
  const kancing=(g,z=.5)=>{for(const y of[.98,1.16,1.34]){const o=ball(.035,F.putih,g,0,y,z-(y-.98)*.22);o.userData.kancing=true;}};
  const krah=(g,m)=>{for(const s of[-1,1])cap(.045,.13,m,g,s*.13,1.49,.36).rotation.z=s;};
  const dasar=[[0,.78],[.5,.8],[.5,1.2],[.39,1.52],[0,1.6]];
  const atasan={
    'Polos':null,
    'Kaos':{lengan:'pendek',buat:g=>{badan(g,dasar,M.cloth);torus(.25,.03,M.cloth,g,0,1.565,0).rotation.x=Math.PI/2;}},
    'Kemeja':{lengan:'panjang',buat:g=>{badan(g,dasar,M.cloth);krah(g,F.putih);kancing(g);}},
    'Kemeja pendek':{lengan:'pendek',buat:g=>{badan(g,dasar,M.cloth);krah(g,M.cloth);kancing(g);}},
    'Sweater':{lengan:'panjang',buat:g=>{badan(g,[[0,.76],[.5,.78],[.53,1.15],[.4,1.52],[0,1.6]],M.cloth);
      torus(.505,.035,M.cloth,g,0,.8,0).rotation.x=Math.PI/2;torus(.27,.055,M.cloth,g,0,1.555,0).rotation.x=Math.PI/2;}},
    'Hoodie':{lengan:'panjang',buat:g=>{badan(g,[[0,.76],[.51,.78],[.53,1.15],[.4,1.52],[0,1.6]],M.cloth);
      ball(.3,M.cloth,g,0,1.34,-.38,[1.25,.9,.7]);for(const s of[-1,1])cap(.014,.24,F.putih,g,s*.09,1.3,.5).rotation.x=-.3;}},
    'Koko':{lengan:'panjang',buat:g=>{badan(g,[[0,.55],[.54,.58],[.49,1.1],[.39,1.52],[0,1.6]],M.cloth);
      cap(.018,.5,F.putih,g,0,1.2,.49).rotation.x=-.17;torus(.3,.045,M.cloth,g,0,1.56,0).rotation.x=Math.PI/2;}},
    'Blus':{lengan:'pendek',buat:g=>{badan(g,[[0,.76],[.55,.79],[.44,1.08],[.48,1.3],[.37,1.52],[0,1.6]],M.cloth);
      for(const s of[-1,1])ball(.11,F.putih,g,s*.12,1.49,.33,[1.2,.55,.6]);}},
    'Tunik':{lengan:'panjang',buat:g=>{badan(g,[[0,.34],[.66,.37],[.53,.85],[.47,1.15],[.38,1.52],[0,1.6]],M.cloth);
      torus(.36,.025,F.putih,g,0,1.525,0).rotation.x=Math.PI/2;}},
    // terusan: menggantikan bawahan
    'Gamis':{lengan:'panjang',terusan:true,buat:g=>outfits.Gamis(g)},
    'Dress':{lengan:'pendek',terusan:true,buat:g=>outfits.Dress(g)},
    'Overall':{lengan:'pendek',terusan:true,buat:g=>outfits.Overall(g)}
  };
  const pinggang=(g,m)=>badan(g,[[0,.5],[.4,.54],[.48,.75],[.47,.86],[0,.9]],m);
  const rok=(g,bawahY,lebar)=>badan(g,[[0,bawahY+.02],[lebar,bawahY],[.47,.86],[0,.9]],F.bawah);
  // kaki: bahan celana menutup sampai 'ujung' (tinggi dunia); null = kaki telanjang
  const bawahan={
    'Polos':null,
    'Celana panjang':{ujung:.2,r:.18,buat:g=>pinggang(g,F.bawah)},
    'Celana pendek':{ujung:'lutut',r:.2,buat:g=>pinggang(g,F.bawah)},
    'Kulot':{ujung:.24,r:.23,buat:g=>pinggang(g,F.bawah)},
    'Jogger':{ujung:.26,r:.2,manset:true,buat:g=>pinggang(g,F.bawah)},
    'Rok pendek':{ujung:null,buat:g=>rok(g,diY(A.hip*.55),.66)},
    'Rok panjang':{ujung:null,buat:g=>rok(g,diY(.22),.74)}
  };
  const outer={
    'Tanpa':null,
    'Jaket':{bawah:.8,celah:.3,lengan:true},
    'Blazer':{bawah:.66,celah:.34,lengan:true,kerah:true},
    'Cardigan':{bawah:.55,celah:.42,lengan:true},
    'Rompi':{bawah:.8,celah:.38,lengan:false}
  };
  function pakaiOuter(g,o,terusan){
    const k=terusan?1.14:1;
    const geo=new THREE.LatheGeometry([[.6,o.bawah],[.57,1.0],[.54,1.22],[.43,1.54],[.3,1.62]].map(([r,y])=>new THREE.Vector2(r*k,y)),48,o.celah,Math.PI*2-o.celah*2);
    mesh(geo,F.luar,g).userData.luar=true;
    // kerah lipat: irisan permukaan di tepi bukaan, warnanya sedikit lebih gelap dari outer
    if(o.kerah)for(const s of[-1,1]){
      const pts=[[.548,1.12],[.54,1.22],[.43,1.54],[.3,1.62]].map(([r,y])=>new THREE.Vector2(r*k+.012,y));
      const c=mesh(new THREE.LatheGeometry(pts,6,s>0?o.celah:-o.celah-.24,.24),F.kerah,g);c.userData.luar=true;
      c.onBeforeRender=()=>F.kerah.color.copy(F.luar.color).multiplyScalar(.7);}
  }
  const kakiX=s=>s*.24*W;
  const sol=(g,x,m=F.sol,t=.06)=>{const o=mesh(new THREE.CylinderGeometry(.2,.21,t,28),m,g,x,t/2-.01,.09);o.scale.z=1.4;};
  const upper=(g,x,m,s=[.98,.68,1.36])=>ball(.21,m,g,x,.14,.09,s);
  const sepatu={
    'Polos':null,
    'Sneakers':(g,x)=>{sol(g,x,F.putih,.09);upper(g,x,F.sepatu);for(const z of[.2,.27])cap(.012,.12,F.sol,g,x,.27-(z-.2)*.6,z).rotation.z=Math.PI/2;},
    'Pantofel':(g,x)=>{sol(g,x,F.sol,.05);upper(g,x,F.sepatu,[.95,.6,1.42]);},
    'Boots':(g,x)=>{sol(g,x,F.sol,.08);upper(g,x,F.sepatu);mesh(new THREE.CylinderGeometry(.2,.19,.3,28),F.sepatu,g,x,.32,0);},
    'Sandal':(g,x)=>{sol(g,x,F.sepatu,.07);upper(g,x,M.skin,[.85,.55,1.2]);
      for(const z of[.02,.22])torus(.17,.025,F.sol,g,x,.1,z,Math.PI).scale.y=z>.1?.9:1.2;},
    'Flat':(g,x)=>{sol(g,x,F.sol,.04);upper(g,x,F.sepatu,[.92,.55,1.3]);torus(.15,.022,F.sepatu,g,x,.13,.03,Math.PI);}
  };
  // bentuk kepala: skala seluruh grup, jadi rambut, kacamata, dan wajah ikut pas
  const kepala={'Bulat':[1,1,1],'Oval':[.93,1.07,.96],'Tembem':[1.1,.94,1.03],'Mungil':[.9,.9,.9],'Besar':[1.12,1.12,1.12]};

  function kaki(b,alas){
    swap('kaki',legs,g=>{tubuhKaki(g);for(const s of[-1,1]){const x=kakiX(s),l=lututY();
      if(b&&b.ujung!==null){const u=b.ujung==='lutut'?l+.13:b.ujung,atasKaki=A.hip+.08;
        const profil=u<l-.1?[[b.r,u],[Math.max(.17,b.r-.015),l-.09],[Math.max(.162,b.r-.03),l],[.195,atasKaki]]:[[b.r,u],[.195,atasKaki]];
        ruas(profil,F.bawah,g,x);
        if(b.manset)torus(.17,.035,F.bawah,g,x,u,0).rotation.x=Math.PI/2;}
      if(sepatu[alas])sepatu[alas](g,x);}});
  }
  function lengan(jenis,o){
    arms.forEach((a,i)=>swap('lengan'+i,a,g=>{ // lengan kulit sudah ada di tubuh induk, ini lapisan bajunya
      if(jenis==='pendek')cap(.165,.14,M.cloth,g,0,-.08,0);
      else if(jenis)cap(.15,.35,M.cloth,g,0,-.25,0);
      if(o?.lengan){ // berhenti di atas pergelangan supaya jam tetap terlihat
        ball(.175,F.luar,g,0,-.02,0);mesh(new THREE.CylinderGeometry(.175,.165,.33,28,1,true),F.luar,g,0,-.18,0);}
    }));
  }
  return{material:F,daftar:{atasan,bawahan,outer,sepatu,kepala},
    // panggil lagi setiap umur atau gender berubah (sesudah shape())
    pasang({atas='Kaos',bawah='Celana panjang',luar='Tanpa',alas='Sneakers',bentuk='Bulat'}={}){
      const a=atasan[atas],o=outer[luar];
      swap('baju',inner,g=>{a?.buat(g);if(!a?.terusan)bawahan[bawah]?.buat(g);if(o)pakaiOuter(g,o,a?.terusan);});
      lengan(a?.lengan,o);kaki(a?.terusan?null:bawahan[bawah],alas);
      const[x,y,z]=kepala[bentuk];head.scale.set(A.h*x,A.h*y,A.h*z);head.position.y=1.05*A.ty+.76*A.h+.07+(y-1)*A.h*.8;
    }};
}
// Paket siap pakai. warna: [atasan, bawahan, outer, sepatu]. Setelah dipilih, tiap bagian tetap bisa diganti.
const PAKET={
  'Polos':{g:'U',atas:'Polos',bawah:'Polos',luar:'Tanpa',alas:'Polos',warna:['#e86a92','#2f3a5a','#b5653b','#f2f2f2']},
  'Kasual':{g:'L',atas:'Kaos',bawah:'Celana pendek',luar:'Tanpa',alas:'Sneakers',warna:['#3f9d8f','#8a7456','#40455a','#f2f2f2']},
  'Jalan-jalan':{g:'L',atas:'Kaos',bawah:'Celana panjang',luar:'Jaket',alas:'Boots',warna:['#f2ece0','#3b5378','#6b7a4f','#7a4a2e']},
  'Kantor pria':{g:'L',atas:'Kemeja',bawah:'Celana panjang',luar:'Blazer',alas:'Pantofel',warna:['#dfe8f5','#2d3142','#2d3142','#2b1d18'],aks:{dasi:true,jam:true}},
  'Baju koko':{g:'L',atas:'Koko',bawah:'Celana panjang',luar:'Tanpa',alas:'Sandal',warna:['#f4f1e8','#40455a','#40455a','#6b4a32']},
  'Santai wanita':{g:'P',atas:'Blus',bawah:'Kulot',luar:'Cardigan',alas:'Flat',warna:['#f4c7d3','#f0e4da','#b9a7d6','#8a5a6a']},
  'Kantor wanita':{g:'P',atas:'Kemeja',bawah:'Rok panjang',luar:'Blazer',alas:'Flat',warna:['#f6f2ee','#3a3550','#6c63b5','#2b2630'],aks:{jam:true}},
  'Muslimah':{g:'P',atas:'Tunik',bawah:'Rok panjang',luar:'Tanpa',alas:'Flat',warna:['#a8c69f','#5b4b6e','#5b4b6e','#5a3d35']},
  'Pesta':{g:'P',atas:'Dress',bawah:'Rok pendek',luar:'Tanpa',alas:'Flat',warna:['#c9385f','#c9385f','#c9385f','#f6d27a'],aks:{jepit:true}},
  'Olahraga':{g:'U',atas:'Hoodie',bawah:'Jogger',luar:'Tanpa',alas:'Sneakers',warna:['#f2a541','#2b2630','#2b2630','#f2f2f2']},
  'Seragam SD (L)':{g:'L',atas:'Kemeja pendek',bawah:'Celana pendek',luar:'Tanpa',alas:'Sneakers',warna:['#fbfbfb','#b3242f','#b3242f','#22222a']},
  'Seragam SD (P)':{g:'P',atas:'Kemeja pendek',bawah:'Rok pendek',luar:'Tanpa',alas:'Flat',warna:['#fbfbfb','#b3242f','#b3242f','#22222a']}
};
