// Topi. Disisipkan di penanda TOPI (butuh lathe, mesh, torus, ball, M, hats).
Object.assign(hats,{
  'Tanpa':null,
  'Bucket':g=>{lathe([[1.5,.55],[1.16,.72],[1.02,1.18],[.7,1.3],[0,1.33]],M.acc,g);},
  'Kupluk':g=>{mesh(new THREE.SphereGeometry(1.15,40,20,0,Math.PI*2,0,1.05),M.cloth,g);
    torus(1.15*Math.sin(1.05),.08,M.white,g,0,1.15*Math.cos(1.05),0).rotation.x=Math.PI/2;
    ball(.2,M.white,g,0,1.25,0);},
  'Topi pet':g=>{mesh(new THREE.SphereGeometry(1.16,40,20,0,Math.PI*2,0,1),M.cloth,g);
    const b=mesh(new THREE.CylinderGeometry(.72,.72,.07,32,1,false,-Math.PI/2,Math.PI),M.cloth,g,0,.66,.78);b.rotation.x=.12;},
  'Peci':g=>mesh(new THREE.CylinderGeometry(.74,.8,.48,40),M.dark,g,0,.9,-.05).rotation.x=-.12,
  'Pita':g=>{const b=new THREE.Group();b.position.set(.62,.95,.45);b.rotation.z=-.45;g.add(b);
    for(const s of[-1,1])ball(.22,M.cloth,b,s*.22,0,0,[1.2,.85,.5]);ball(.11,M.white,b,0,0,.05);}
});
