// Model kacamata. Disisipkan di penanda KACAMATA pada chibi-wardrobe.html (butuh THREE, M, mesh, ball, glasses).
{
  const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.3,side:2,...o});
  M.bingkai=std('#2b2630');
  M.logamKm=std('#c9a45c',{metalness:.65,roughness:.25});
  M.lensa=std('#cfe8ff',{transparent:true,opacity:.16,roughness:.05,depthWrite:false});
  M.lensaGelap=std('#1d2430',{transparent:true,opacity:.88,roughness:.08});
  M.kilap=std('#ffffff',{transparent:true,opacity:.55,depthWrite:false});
  M.bantalan=std('#e9e4dc',{transparent:true,opacity:.45});

  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const lengkung=x=>1.13-.12*x*x; // bingkai melengkung mengikuti wajah
  const pipa=(pts,r,m,g,tutup=false)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,tutup),Math.max(16,pts.length*2),r,8,tutup),m,g);
  // garis luar satu lensa: superelips (n=2 bundar, n besar kotak) yang bisa dibentuk lagi
  function garis(s,{a,b,n=2,ubah,y=-.08}){
    return [...Array(48)].map((_,i)=>{const t=i/48*Math.PI*2,c=Math.cos(t),d=Math.sin(t);
      let x=a*Math.sign(c)*Math.abs(c)**(2/n),h=b*Math.sign(d)*Math.abs(d)**(2/n);
      if(ubah)h=ubah(h,x*s/a,b); // parameter kedua: -1 sisi hidung, +1 sisi telinga
      const px=s*.34+x;return V(px,y+h,lengkung(px));});
  }
  function lensa(g,pts,m){
    const geo=new THREE.ShapeGeometry(new THREE.Shape(pts.map(p=>new THREE.Vector2(p.x,p.y))));
    const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++)pos.setZ(i,lengkung(pos.getX(i))-.004);
    geo.computeVertexNormals();mesh(geo,m,g);
  }
  function model({bentuk,tebal=.026,bingkai='bingkai',isi='lensa',alis=false,tanpaRim=false,dobel=false,jembatan=.04}){
    return g=>{
      const F=M[bingkai],tipis=Math.min(tebal,.018),y=bentuk.y??-.08;
      for(const s of[-1,1]){
        const p=garis(s,bentuk);lensa(g,p,M[isi]);
        if(tanpaRim)pipa(p,.006,M.kilap,g,true);else pipa(p,alis?.012:tebal,alis?M.logamKm:F,g,true);
        if(alis)pipa(p.slice(1,24),tebal*1.7,F,g); // separuh atas tebal
        // kilap pantulan
        const kx=s*.34-bentuk.a*.42,ky=y+bentuk.b*.28;
        pipa([V(kx,ky,lengkung(kx)+.012),V(kx+bentuk.a*.3,ky+bentuk.b*.34,lengkung(kx+bentuk.a*.3)+.012)],.008,M.kilap,g);
        // engsel di sisi luar, lalu gagang yang lewat di atas telinga dan menekuk ke belakang
        const ex=s*(.34+bentuk.a*.97),ey=y+bentuk.b*.3,ez=lengkung(ex);
        mesh(new THREE.BoxGeometry(.07,.055,.07),F,g,ex+s*.025,ey,ez-.02);
        pipa([V(ex+s*.04,ey,ez-.04),V(s*.83,.01,.78),V(s*1.04,.02,.42),V(s*1.13,.02,0)],tipis,F,g);
        pipa([V(s*1.13,.02,0),V(s*1.12,-.04,-.14),V(s*1.07,-.22,-.22)],tipis*1.25,M.bingkai,g); // ujung telinga
        ball(.022,M.bantalan,g,s*.1,y-.07,lengkung(.1)-.06,[.6,1.4,.7]); // bantalan hidung
      }
      const xd=.34-bentuk.a*.93,zj=lengkung(0)+.012;
      pipa([V(-xd,y+.03,lengkung(xd)),V(0,y+.03+jembatan,zj),V(xd,y+.03,lengkung(xd))],tipis,F,g);
      if(dobel){const dx=.34-bentuk.a*.62,dy=y+bentuk.b*.68; // ujungnya menyatu dengan tepi atas lensa
        pipa([V(-dx,dy,lengkung(dx)),V(0,dy+.01,zj),V(dx,dy,lengkung(dx))],tipis*.8,F,g);}
    };
  }
  const kucing=(h,x,b)=>h>0&&x>0?h+b*.55*x**3:h;
  const tetes=(h,x,b)=>h<0?h*(1+.3*(1-Math.abs(x-.15))):h*.85;
  const trapesium=(h,x,b)=>h<0&&x>0?h*(1-.18*x):h;
  Object.assign(glasses,{
    'Oval':model({bentuk:{a:.25,b:.17}}),
    'Bulat':model({bentuk:{a:.23,b:.23},tebal:.022}),
    'Kotak':model({bentuk:{a:.25,b:.19,n:6}}),
    'Wayfarer':model({bentuk:{a:.26,b:.19,n:4,ubah:trapesium},tebal:.042}),
    'Cat eye':model({bentuk:{a:.25,b:.17,n:2.6,ubah:kucing},tebal:.032}),
    'Aviator':model({bentuk:{a:.26,b:.2,n:2.4,ubah:tetes},tebal:.013,bingkai:'logamKm',dobel:true}),
    'Browline':model({bentuk:{a:.25,b:.18,n:3.5},tebal:.026,alis:true}),
    'Tanpa bingkai':model({bentuk:{a:.24,b:.16,n:4},tebal:.013,bingkai:'logamKm',tanpaRim:true}),
    'Baca':model({bentuk:{a:.21,b:.11,n:3,y:-.24,ubah:h=>h>0?h*.3:h},tebal:.018,jembatan:.07}),
    'Hitam':model({bentuk:{a:.27,b:.2,n:3.5,ubah:trapesium},tebal:.036,isi:'lensaGelap'})
  });
}
