  // ---- tas (bagian dari buatAksesoris: memakai A, grup, salin, ray, V, aktif) ----
  const kotak=(w,h,d,m,p,x=0,y=0,z=0,r=.08)=>{ // kotak bersudut tumpul
    const b=Math.min(.035,d/3),a=w/2-b,c=h/2-b,q=Math.min(r,a,c),s=new THREE.Shape();
    s.moveTo(-a+q,-c);s.lineTo(a-q,-c);s.quadraticCurveTo(a,-c,a,-c+q);s.lineTo(a,c-q);s.quadraticCurveTo(a,c,a-q,c);
    s.lineTo(-a+q,c);s.quadraticCurveTo(-a,c,-a,c-q);s.lineTo(-a,-c+q);s.quadraticCurveTo(-a,-c,-a+q,-c);
    const geo=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:8});
    geo.center();return mesh(geo,m,p,x,y,z);};
  const tali=(pts,m,p,r=.028)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,r,8),m,p);
  // permukaan badan + baju di ruang inner
  function permukaan(){
    const bukanIni=o=>{for(;o&&o!==inner;o=o.parent)if(arms.includes(o)||aktif.includes(o))return false;return true;};
    // salin() memberi posisi relatif ke induk akar, jadi mulai dari anak-anak inner
    const kulit=inner.children.flatMap(c=>salin(c,o=>bukanIni(o)&&(o.geometry.type==='LatheGeometry'||(o.geometry.parameters?.radius??0)>=.1)));
    const tembak=(o,d)=>{ray.set(o,d);return ray.intersectObjects(kulit,false)[0]?.point;};
    return{
      depan:(x,y)=>tembak(V(x,y,3),V(0,0,-1))?.z??.3,
      belakang:(x,y)=>tembak(V(x,y,-3),V(0,0,1))?.z??-.3,
      atas:(x,z)=>tembak(V(x,3,z),V(0,-1,0))?.y??1.55,
      // titik di sisi badan pada sudut phi (0 = depan), berjarak 'jauh' dari permukaan
      sisi:(phi,y,jauh=.03)=>{const d=V(Math.sin(phi),0,Math.cos(phi)),p=tembak(d.clone().multiplyScalar(3).setY(y),d.clone().negate());
        const r=(p?Math.hypot(p.x,p.z):.4)+jauh;return V(d.x*r,y,d.z*r);}
    };
  }
  function gendong(g,S,{w,h,d,y}){
    // punggung: ambil titik paling menonjol supaya tas tidak tembus baju
    let z=0;for(const x of[-w*.35,0,w*.35])for(const k of[-.4,0,.4])z=Math.min(z,S.belakang(x,y+k*h));
    z-=d/2;
    kotak(w,h,d,A.tas,g,0,y,z,.16);
    for(const s of[-1,1]){const x=s*.25,naik=y=>V(x,y,S.depan(x,y)+.035),turun=y=>V(x,y,S.belakang(x,y)-.035);
      tali([turun(y+h*.3),turun(1.3),turun(1.45),V(x,S.atas(x,-.2)+.035,-.2),V(x,S.atas(x,0)+.035,0),V(x,S.atas(x,.2)+.035,.2),naik(1.45),naik(1.38),naik(1.3),naik(1.21),naik(1.12),naik(1.03),naik(.95),
        S.sisi(s*1.25,y-h*.32),V(s*w*.4,y-h*.36,z+d*.3)],A.tasAksen,g,.032);}
    torus(.08,.018,A.tasAksen,g,0,y+h/2-.01,z,Math.PI);
    return z-d/2; // muka luar tas
  }
  function selempangan(g,S,{x0,phi,y}){
    const x1=Math.sin(phi)*.42,jalur=muka=>[0,.14,.28,.42,.57,.71,.85,1].map(t=>{const x=x0+(x1-x0)*t,yy=1.46+(y+.14-1.46)*t;
      return V(x,yy,muka==='depan'?S.depan(x,yy)+.032:S.belakang(x,yy)-.032);});
    const atas=V(x0,S.atas(x0,0)+.03,0),p=S.sisi(phi,y,.1);
    tali([p.clone().setY(y+.12),...jalur('depan').reverse(),atas,...jalur('belakang'),S.sisi(phi+Math.sign(phi)*.5,y+.12),p.clone().setY(y+.12)],A.tasAksen,g,.022);
    const b=new THREE.Group();b.position.copy(p);b.rotation.y=phi;g.add(b);return b;
  }
  // tas jinjing: ikut tangan kanan karakter, tetap tergantung lurus ke bawah
  function jinjing(isi,putar=-1.1){
    const tangan=arms[0].children.find(o=>o.geometry?.parameters?.radius===.155);
    const g=grup(chibi),dunia=new THREE.Vector3();
    isi(g);
    g.updateMatrixWorld=function(paksa){
      tangan.geometry.boundingSphere||tangan.geometry.computeBoundingSphere();
      // pusat tangan sesudah siku ditekuk
      dunia.copy(tangan.geometry.boundingSphere.center);tangan.localToWorld(dunia);chibi.worldToLocal(dunia);
      const k=Math.min(1.15,.75+A_umur()*.3);
      this.position.set(dunia.x,Math.max(dunia.y,.55*k),dunia.z);this.scale.setScalar(k);this.rotation.set(0,putar,0);
      THREE.Object3D.prototype.updateMatrixWorld.call(this,paksa);
    };
  }
  const A_umur=()=>A_hip()/1.3,A_hip=()=>hips.position.y;
  const gagang=(g,lebar,tinggi,dasar,z,m,r=.02)=>tali([V(-lebar,dasar,z),V(-lebar*.7,dasar+tinggi*.8,z),V(0,dasar+tinggi,z*.3),V(lebar*.7,dasar+tinggi*.8,z),V(lebar,dasar,z)],m,g,r);

  const TAS={
    'Ransel'(){const g=grup(inner),S=permukaan(),z=gendong(g,S,{w:.64,h:.68,d:.3,y:1.06});
      kotak(.46,.3,.1,A.tas,g,0,.92,z-.03,.1);
      tali([V(-.19,1.04,z-.09),V(0,1.06,z-.1),V(.19,1.04,z-.09)],A.tasAksen,g,.012);},
    'Sekolah'(){const g=grup(inner),S=permukaan(),z=gendong(g,S,{w:.72,h:.64,d:.34,y:1.05});
      kotak(.74,.3,.07,A.tasAksen,g,0,1.22,z-.01,.12);           // penutup
      for(const s of[-1,1]){kotak(.09,.2,.04,A.tas,g,s*.18,1.08,z-.05);kotak(.07,.055,.03,A.logam,g,s*.18,1.02,z-.075,.01);
        kotak(.13,.3,.22,A.tasAksen,g,s*.41,.88,z+.17,.05);}       // saku samping
      kotak(.5,.2,.09,A.tas,g,0,.86,z-.02,.06);},
    'Selempang'(){const g=grup(inner),b=selempangan(g,permukaan(),{x0:-.28,phi:.8,y:.82});
      kotak(.4,.3,.15,A.tas,b,0,0,0,.07);kotak(.41,.15,.03,A.tasAksen,b,0,.075,.085,.06);ball(.025,A.logam,b,0,.01,.105);},
    'Bahu'(){const g=grup(inner),b=selempangan(g,permukaan(),{x0:-.3,phi:-1.05,y:.98});
      const badanTas=ball(.23,A.tas,b,0,-.02,0,[1.15,.85,.55]);badanTas.name='badan';
      torus(.2,.014,A.tasAksen,b,0,.01,.12,Math.PI).rotation.z=Math.PI;ball(.028,A.logam,b,0,-.1,.14);},
    'Jinjing'(){jinjing(g=>{
      kotak(.48,.34,.18,A.tas,g,0,-.36,0,.12);kotak(.49,.06,.19,A.tasAksen,g,0,-.24,0,.02);
      for(const z of[-.07,.07])gagang(g,.13,.2,-.2,z,A.tasAksen);
      ball(.028,A.logam,g,0,-.26,.11);});},
    'Belanja'(){jinjing(g=>{ // kantong terbuka supaya isinya kelihatan
      const badanTas=(rAtas,rBawah,t,m,y)=>{const o=mesh(new THREE.CylinderGeometry(rAtas,rBawah,t,4,1,true,Math.PI/4),m,g,0,y,0);o.scale.z=.6;return o;};
      badanTas(.36,.29,.46,A.tas,-.46);badanTas(.335,.318,.1,A.tasAksen,-.46).scale.set(1.012,1,.61);
      kotak(.4,.03,.24,A.tas,g,0,-.685,0,.01);                      // alas
      for(const z of[-.15,.15])gagang(g,.12,.23,-.23,z,A.tasAksen,.012);
      cap(.05,.36,A.roti,g,.12,-.2,0).rotation.z=-.3;cap(.035,.3,A.daun,g,-.11,-.22,.02).rotation.z=.25;
      for(const[x,y]of[[-.16,-.08],[-.09,-.04],[-.04,-.13]])ball(.07,A.daun,g,x,y,0);
      ball(.085,A.apel,g,.02,-.24,.03);},-.45);}
  };
