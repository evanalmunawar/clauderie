// Aksi karakter. Disisipkan ke inti chibi-wardrobe.html (butuh THREE, chibi, hips, legs, inner, arms, head, A, smile, mouth, face, eyes).
// Lutut dan siku dibuat dengan menekuk vertex, jadi berlaku untuk baju, celana, rok, dan sepatu apa pun.
function buatAksi(){
  const badan=new THREE.Group();badan.rotation.order='YXZ';chibi.add(badan);badan.add(hips,legs);
  const std=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7});
  const kayu=std('#a9774c'),air=std('#6cc4ff');
  // properti: bangku, tangga, air mata
  const bangku=new THREE.Group(),tangga=new THREE.Group();chibi.add(bangku,tangga);
  const kotak=(w,h,d,p,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),kayu,p,x,y,z);
  const dudukan=kotak(1,.09,.65,bangku,0,0,-.05);
  const kakiBangku=[-.42,.42].flatMap(x=>[-.27,.17].map(z=>kotak(.08,1,.08,bangku,x,0,z)));
  for(const x of[-.75,.75])kotak(.09,7,.09,tangga,x,2.6,.72);
  const anakTangga=[...Array(11)].map((_,i)=>kotak(1.5,.07,.07,tangga,0,i*.5,.72));
  const tetes=[-1,1,-1,1].map(s=>{const o=ball(.055,air,head,0,0,0,[1,1.5,.7]);o.userData.s=s;return o;});

  // ---- tekuk vertex ----
  let daftar=[],kunci='';
  const halus=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  function padatkan(g){ // tambah irisan supaya bisa ditekuk mulus
    const p=g.parameters;
    if(g.type==='CylinderGeometry')return new THREE.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,p.radialSegments,14,p.openEnded,p.thetaStart,p.thetaLength);
    if(g.type==='CapsuleGeometry')return new THREE.CapsuleGeometry(p.radius,p.height,p.capSegments,p.radialSegments,14);
    if(g.type==='LatheGeometry'){const t=[];p.points.forEach((q,i)=>{if(!i)return t.push(q);for(let k=1;k<=6;k++)t.push(p.points[i-1].clone().lerp(q,k/6));});
      return new THREE.LatheGeometry(t,p.segments,p.phiStart,p.phiLength);}
    return g.clone();
  }
  function lepas(){
    for(const d of daftar.slice().reverse()){d.o.geometry.dispose();d.o.geometry=d.asli;}
    daftar=[];kunci='';
  }
  // panggil setelah baju, sepatu, umur, atau aksesori berubah (dan lepas() sebelumnya)
  function segarkan(){
    lepas();
    const diLengan=o=>{for(;o;o=o.parent)if(arms.includes(o))return true;return false;};
    // lengan ada di dalam inner: tiap mesh hanya boleh diambil sekali
    const ambil=(akar,ruang,jenis,i)=>akar.traverse(o=>{if(!o.isMesh||(jenis!=='lengan'&&diLengan(o)))return;
      const m=new THREE.Matrix4();for(let q=o;q!==ruang;q=q.parent){q.updateMatrix();m.premultiply(q.matrix);}
      const asli=o.geometry;o.geometry=padatkan(asli);
      daftar.push({o,asli,m,balik:m.clone().invert(),diam:o.geometry.attributes.position.array.slice(),jenis,i});});
    ambil(legs,badan,'kaki');ambil(inner,badan,'baju');
    arms.forEach((a,i)=>ambil(a,a,'lengan',i));
  }
  function tekuk(p){
    const k=[p.pahaKi,p.pahaKa,p.lututKi,p.lututKa,p.sikuKi,p.sikuKa].map(v=>v.toFixed(3)).join()+A.hip;
    if(k===kunci)return;kunci=k;
    const v=new THREE.Vector3(),pinggul=A.hip,lutut=(A.hip+.13)/2;
    const putarX=(py,a)=>{const y=v.y-py,c=Math.cos(a),s=Math.sin(a),z=v.z;v.y=py+y*c-z*s;v.z=y*s+z*c;};
    for(const d of daftar){
      const pos=d.o.geometry.attributes.position;
      for(let n=0;n<pos.count;n++){
        v.fromArray(d.diam,n*3).applyMatrix4(d.m);
        if(d.jenis==='lengan'){const w=halus(-.22,-.38,v.y);if(w)putarX(-.3,-(d.i?p.sikuKa:p.sikuKi)*w);}
        else{
          const rok=d.jenis==='baju',kanan=rok?halus(-.3,.3,v.x):halus(-.05,.05,v.x);
          let paha=p.pahaKi+(p.pahaKa-p.pahaKi)*kanan,lk=p.lututKi+(p.lututKa-p.lututKi)*kanan;
          if(rok){const rp=(p.pahaKi+p.pahaKa)/2,rl=(p.lututKi+p.lututKa)/2;paha=rp+(paha-rp)*.35;lk=rl+(lk-rl)*.35;} // kain tidak ikut penuh per kaki
          const wp=halus(pinggul+.08,pinggul-.12,v.y),wl=halus(lutut+.1,lutut-.1,v.y);
          if(rok&&wp)v.z*=1-.35*wp*Math.min(1,Math.abs(paha)); // rok merapat saat paha terangkat
          if(wl)putarX(lutut,lk*wl);
          if(wp)putarX(pinggul,-paha*wp);
        }
        v.applyMatrix4(d.balik);pos.setXYZ(n,v.x,v.y,v.z);
      }
      pos.needsUpdate=true;d.o.geometry.computeVertexNormals();d.o.geometry.computeBoundingSphere();
    }
  }

  // ---- pose ----
  // paha/lengan positif = ke depan; lutut/siku positif = menekuk; buka = lengan menjauh dari badan
  const DIAM={y:0,miring:0,goyang:0,putar:0,geser:0,pahaKi:0,pahaKa:0,lututKi:0,lututKa:0,lenganKi:0,lenganKa:0,
    bukaKi:.5,bukaKa:.5,sikuKi:0,sikuKa:0,kepalaX:0,kepalaZ:0};
  const P=o=>({...DIAM,wajah:'Senyum',...o});
  const sin=Math.sin,maks=Math.max;
  const dudukY=()=>(A.hip+.13)/2-A.hip;
  const duduk=()=>P({y:dudukY(),pahaKi:1.55,pahaKa:1.55,lututKi:1.55,lututKa:1.55,lenganKi:.55,lenganKa:.55,bukaKi:.25,bukaKa:.25,sikuKi:.5,sikuKa:.5,putar:-.55,bangku:1});
  function baring(){
    const L=A.hip+1.05*A.ty+.76*A.h,sudut=Math.acos(Math.min(.9,maks(0,A.h*.98-.25)/L));
    return P({y:.25,miring:-sudut,putar:1.1,geser:L*.5+A.h*.2,bukaKi:.8,bukaKa:.8,wajah:'Tidur'});
  }
  // duduk di lantai, tahap antara saat bangun dari berbaring
  const dudukLantai=()=>P({y:.22-A.hip,pahaKi:1.45,pahaKa:1.45,lututKi:.15,lututKa:.15,miring:-.12,putar:.9,lenganKi:-.55,lenganKa:-.55,sikuKi:.2,sikuKa:.2});
  const jongkok=()=>P({y:-(A.hip-.13)*.42,miring:.25,pahaKi:1.1,pahaKa:1.1,lututKi:1.9,lututKa:1.9,lenganKi:.8,lenganKa:.8,sikuKi:.4,sikuKa:.4});
  function urut(t,kunciPose){ // [[detik, pose], ...] diinterpolasi halus
    let i=1;while(i<kunciPose.length-1&&t>kunciPose[i][0])i++;
    const[t0,a]=kunciPose[i-1],[t1,b]=kunciPose[i],w=halus(t0,t1,t),o={...(w<.5?a:b)};
    for(const k in DIAM)o[k]=a[k]+(b[k]-a[k])*w;return o;
  }
  const langkah=(t,f,ayun,tekukL,siku,condong,naik)=>{const s=sin(t*f),c=Math.cos(t*f);
    return P({pahaKi:s*ayun,pahaKa:-s*ayun,lututKi:.12+maks(0,c)*tekukL,lututKa:.12+maks(0,-c)*tekukL,
      lenganKi:-s*ayun*1.1,lenganKa:s*ayun*1.1,sikuKi:siku,sikuKa:siku,bukaKi:.3,bukaKa:.3,miring:condong,y:Math.abs(c)*naik,goyang:s*.03,putar:-.7});};
  const AKSI={
    'Diam':()=>P({}),
    'Lambai':t=>P({bukaKa:2.35+sin(t*12)*.25,sikuKa:.35,kepalaZ:-.08,wajah:'Senang'}),
    'Lompat':t=>{const c=t%1.3,udara=c>.3&&c<.95?sin((c-.3)/.65*Math.PI):0;
      if(!udara)return urut(c<.3?c:c-.95,[[0,P({})],[.17,jongkok()],[.3,P({})]]);
      return P({y:udara*1.1,bukaKi:.5+udara*1.6,bukaKa:.5+udara*1.6,lututKi:udara*.8,lututKa:udara*.8,pahaKi:udara*.35,pahaKa:udara*.35,wajah:'Senang'});},
    'Jalan':t=>langkah(t,6,.45,.95,.25,.03,.05),
    'Lari':t=>langkah(t,11,.95,1.5,1.5,.25,.16),
    'Nangis':t=>P({lenganKi:1.9,lenganKa:1.9,sikuKi:1.35,sikuKa:1.35,bukaKi:.05,bukaKa:.05,kepalaX:.22+sin(t*14)*.025,
      kepalaZ:sin(t*2)*.08,y:Math.abs(sin(t*7))*.02,wajah:'Nangis'}),
    'Ketawa':t=>P({lenganKi:.75,lenganKa:.75,sikuKi:1.4,sikuKa:1.4,bukaKi:.2,bukaKa:.2,kepalaX:-.22+sin(t*13)*.05,
      miring:-.07+sin(t*13)*.035,y:Math.abs(sin(t*13))*.06,wajah:'Ketawa'}),
    'Manjat':t=>{const s=sin(t*5);return P({y:.55+Math.abs(Math.cos(t*5))*.07,putar:2.35,lenganKi:2.6+s*.35,lenganKa:2.6-s*.35,
      bukaKi:.55,bukaKa:.55,sikuKi:.35+maks(0,-s)*.6,sikuKa:.35+maks(0,s)*.6,pahaKi:.55+s*.5,pahaKa:.55-s*.5,
      lututKi:.9+s*.6,lututKa:.9-s*.6,tangga:1,gulung:(t*.8)%.5});},
    'Jatuh':t=>{const b=baring(),kaget={wajah:'Kaget',bukaKi:2,bukaKa:2};
      return urut(t,[[0,P({})],[.3,P({...kaget,miring:.15,lenganKi:.6,lenganKa:-.6,pahaKa:.5})],
        [.75,P({...b,...kaget,pahaKi:.7,pahaKa:.4,lututKi:.6})],[.95,P({...b,y:b.y+.18,wajah:'Kaget'})],[1.15,b]]);},
    'Duduk':t=>urut(t,[[0,P({})],[.35,P({...jongkok(),putar:-.55,bangku:1})],[.85,duduk()]]),
    'Berbaring':t=>urut(t,[[0,P({})],[.4,P({...jongkok(),putar:.6})],[1,dudukLantai()],[1.8,baring()]]),
    'Bangun duduk':t=>urut(t,[[0,duduk()],[.5,duduk()],[.95,P({...jongkok(),miring:.45,putar:-.55,bangku:1})],[1.6,P({bangku:1})],[2,P({})]]),
    'Bangun tidur':t=>urut(t,[[0,baring()],[.7,P({...baring(),wajah:'Kaget'})],[1.6,dudukLantai()],
      [2.3,P({...jongkok(),putar:.5})],[2.9,P({bukaKi:2.2,bukaKa:2.2,wajah:'Senang',kepalaX:-.15})],[3.6,P({})]])
  };

  function pakai(p,t){
    badan.position.set(sin(p.putar)*p.geser,p.y,Math.cos(p.putar)*p.geser);
    badan.rotation.set(p.miring,p.putar,p.goyang);
    [[arms[0],-1,p.lenganKi,p.bukaKi],[arms[1],1,p.lenganKa,p.bukaKa]].forEach(([a,s,x,z])=>a.rotation.set(-x,0,s*z));
    head.rotation.set(p.kepalaX,0,p.kepalaZ);
    face(p.wajah==='Kaget'?'Kaget':p.wajah==='Senang'||p.wajah==='Ketawa'?'Senang':'Senyum');
    const nangis=p.wajah==='Nangis',tidur=p.wajah==='Tidur';
    smile.rotation.z=nangis?0:Math.PI;smile.position.y=nangis?-.05:.05; // mulut melengkung turun
    mouth.scale.setScalar(p.wajah==='Ketawa'?1.35+sin(t*13)*.2:1);
    for(const e of eyes)e.open.scale.y=nangis||tidur?.12:t%3.6<.12?.12:1;
    tetes.forEach((o,i)=>{const s=o.userData.s,f=(t*1.3+i*.27)%1;o.visible=nangis;
      o.position.copy(onHead(s*(.34+f*.12),-.2-f*.55,1.04));o.scale.setScalar(1-f*.5);o.scale.y*=1.5;});
    bangku.visible=!!p.bangku;
    if(p.bangku){const atas=(A.hip+.13)/2-.19;dudukan.position.y=atas-.045;
      for(const o of kakiBangku){o.scale.y=maks(.02,atas-.09);o.position.y=(atas-.09)/2;}
      bangku.rotation.y=p.putar;}
    tangga.visible=!!p.tangga;
    if(p.tangga){tangga.rotation.y=p.putar;anakTangga.forEach((o,i)=>o.position.y=i*.5-(p.gulung??0));}
    tekuk(p);
  }

  let nama='Diam',jam=0,kini=P({});
  // zoom kamera yang disarankan supaya pose lebar tidak terpotong
  const ZOOM={'Lompat':.82,'Manjat':.82,'Jatuh':.7,'Berbaring':.7,'Bangun tidur':.7};
  return{daftar:Object.keys(AKSI),lepas,segarkan,get zoom(){return ZOOM[nama]??1;},
    mulai(n){nama=n;jam=0;},
    // untuk halaman langsung: pindah aksi dibaurkan halus
    update(dt){jam+=dt;const t=AKSI[nama](jam),w=1-Math.exp(-14*dt);
      for(const k in DIAM)t[k]=kini[k]+(t[k]-kini[k])*w;kini=t;pakai(kini,jam);},
    // untuk video: hasilnya hanya bergantung pada (nama, detik), aman di-seek
    setel(n,t){pakai(AKSI[n](t),t);}
  };
}
