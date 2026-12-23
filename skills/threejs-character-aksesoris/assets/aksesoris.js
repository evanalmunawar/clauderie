// Aksesori yang menempel ke permukaan. Disisipkan ke inti chibi-wardrobe.html (butuh THREE, slot, M, inner, arms, head).
function buatAksesoris({dasi:wDasi='#2f4a7a',jam:wJam='#3a2a24',jepit:wJepit='#ffd166',tas:wTas='#3f7fb5'}={}){
  const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.55,side:2,...o});
  const A={dasi:std(wDasi),jam:std(wJam),jepit:std(wJepit,{roughness:.3,metalness:.35}),
    tas:std(wTas,{roughness:.8}),tasAksen:std('#24456b'),roti:std('#d89a52'),daun:std('#5fa052'),apel:std('#d9443f'),
    logam:std('#d8dbe0',{roughness:.3,metalness:.6}),muka:std('#fbfaf6'),jarum:std('#222')};
  const aktif=[],ray=new THREE.Raycaster();
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const grup=induk=>{const g=new THREE.Group();induk.add(g);aktif.push(g);return g;};
  // salinan mesh di ruang lokal induknya, supaya raycast tidak terpengaruh animasi
  function salin(akar,saring){
    const hasil=[];if(!akar)return hasil;
    akar.updateMatrixWorld(true);const balik=akar.parent.matrixWorld.clone().invert();
    akar.traverse(o=>{if(!o.isMesh||!saring(o))return;const c=new THREE.Mesh(o.geometry,o.material);
      c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(balik,o.matrixWorld);c.matrixWorld.copy(c.matrix);c.userData.asal=o;hasil.push(c);});
    return hasil;
  }

  function dasi(){
    // Jas sudah punya dasi mini bawaan: sembunyikan supaya tidak dobel
    slot.baju.traverse(o=>{if(o.isMesh&&o.material===M.acc&&o.geometry.type==='CapsuleGeometry'&&me.outfit==='Jas')o.visible=false;});
    slot.baju.traverse(o=>{if(o.isMesh&&(o.userData.kancing||(me.outfit==='Kemeja'&&o.geometry.parameters?.radius===.035)))o.visible=false;});
    const kain=salin(slot.baju,o=>!o.userData.luar&&(o.geometry.type==='LatheGeometry'||(o.geometry.parameters?.radius??0)>=.1));
    const depan=(x,y)=>{ray.set(V(x,y,3),V(0,0,-1));return ray.intersectObjects(kain,false)[0]?.point.z??0;};
    if(!kain.length)return; // dasi butuh baju
    const atas=1.49,bawah=.92,n=30,k=8,pos=[],idx=[];
    const lebar=t=>t<.86?.045+.05*(t/.86):.095*(1-t)/.14+.002; // melebar lalu runcing
    for(let i=0;i<=n;i++){const t=i/n,y=atas+(bawah-atas)*t,w=lebar(t);
      for(let j=0;j<=k;j++){const x=(j/k*2-1)*w;
        // ambil titik terdepan di sekitar baris ini supaya segitiga tidak tenggelam di lipatan
        const z=Math.max(depan(x,y),depan(x,y+.012),depan(x,y-.012));
        pos.push(x,y,z+.018+.008*(1-Math.abs(j/k*2-1)));}}
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;idx.push(a,b,a+1,a+1,b,b+1);}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
    const g=grup(inner);mesh(geo,A.dasi,g);
    const simpul=mesh(new THREE.CylinderGeometry(.07,.043,.085,4),A.dasi,g,0,atas,depan(0,atas)+.025);
    simpul.rotation.y=Math.PI/4;simpul.scale.z=.55;
  }

  function jam(){
    const g=grup(arms[1]); // tangan kiri karakter; ikut saat melambai
    const y=-.40; // tepat di atas bola tangan; lingkar tali diukur dari lengan atau lengan baju
    arms[1].updateMatrixWorld(true);
    ray.set(V(1,y,0),V(-1,0,0));ray.ray.applyMatrix4(arms[1].matrixWorld);
    const kena=ray.intersectObjects(arms[1].children.filter(o=>o!==g),true)[0],
      r=(kena?Math.abs(arms[1].worldToLocal(kena.point.clone()).x):.12)+.008;
    mesh(new THREE.CylinderGeometry(r,r,.075,40,1,true),A.jam,g,0,y,0);
    for(const d of[-.0375,.0375])mesh(new THREE.TorusGeometry(r,.007,8,40),A.jam,g,0,y+d,0).rotation.x=Math.PI/2;
    const dial=new THREE.Group();g.add(dial);
    const arah=V(.75,0,.66).normalize();dial.position.copy(arah).multiplyScalar(r+.012).setY(y);
    dial.quaternion.setFromUnitVectors(V(0,0,1),arah);
    mesh(new THREE.CylinderGeometry(.068,.068,.03,32),A.logam,dial).rotation.x=Math.PI/2;
    mesh(new THREE.CircleGeometry(.053,32),A.muka,dial,0,0,.016);
    mesh(new THREE.BoxGeometry(.007,.038,.003),A.jarum,dial,0,.016,.018);
    mesh(new THREE.BoxGeometry(.028,.008,.003),A.jarum,dial,.012,0,.018);
  }

  function jepit(){
    // tertutup hijab: secara nyata jepit ada di baliknya, jadi tidak digambar
    if(hijab[me.hair])return;
    const permukaan=[...salin(slot.kepala,()=>true),...salin(slot.topi,()=>true)];
    const topi=new Set(salin(slot.topi,()=>true).map(o=>o.userData.asal));
    const titik=[];
    for(let i=0;i<=8;i++){const t=i/8;
      const d=sph([-1.02+t*.3,.6+t*.07,1]).normalize();
      ray.set(d.clone().multiplyScalar(3),d.clone().negate());
      const h=ray.intersectObjects(permukaan,false)[0];
      if(h&&topi.has(h.object.userData.asal))return; // tertutup topi
      titik.push({d,r:Math.max(1,h?h.point.length():1)});}
    // jepit itu benda kaku: satu radius (helai tertinggi) supaya tidak tertekuk atau masuk celah
    const atasHelai=Math.max(...titik.map(q=>q.r))+.015;
    const jalur=titik.map(q=>q.d.clone().multiplyScalar(atasHelai));
    slot.kepala?.traverse(o=>{if(o.userData.jepitBawaan)o.visible=false;}); // jangan dobel
    const g=grup(head),kurva=new THREE.CatmullRomCurve3(jalur);
    mesh(new THREE.TubeGeometry(kurva,32,.034,10),A.jepit,g);
    for(const p of[jalur[0],jalur[8]])ball(.034,A.jepit,g,p.x,p.y,p.z);
  }

// TAS
  const daftar={dasi,jam,jepit,tas:n=>TAS[n]?.()};
  const warnaTas=c=>{A.tas.color.set(c);A.tasAksen.color.set(c).multiplyScalar(.55);};
  warnaTas(wTas);
  function lepas(){
    for(const g of aktif.splice(0)){g.traverse(o=>o.geometry?.dispose());g.removeFromParent();}
    for(const s of[slot.baju,slot.kepala])s?.traverse(o=>{if(o.isMesh)o.visible=true;});
  }
  return{material:A,lepas,warnaTas,daftarTas:Object.keys(TAS),
    // panggil lagi setiap baju, kepala, topi, atau umur berubah
    pasang(pilih){lepas();if(pilih.warnaTas)warnaTas(pilih.warnaTas);for(const k in daftar)if(pilih[k])daftar[k](pilih[k]);},
    dispose(){lepas();Object.values(A).forEach(m=>m.dispose());}};
}
