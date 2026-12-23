// Kerudung. Disisipkan di penanda HIJAB (butuh lathe, shell, torus, tube, cap, mesh, M, hijab).
{
// bahan kerudung: jubah bahu yang menyambung dari bawah dagu
const cape=(g,len,w)=>lathe([[w,-len],[w*.96,-len+.18],[(w+.9)/2,-(len+.85)/2],[.93,-.82],[.86,-.62]],M.acc,g).scale.z=.84;
function hood(g){const a=.9,t=.1,r=1.09;shell(r,a,t,M.acc,g);
  torus(r*Math.sin(a),.045,M.acc,g,0,-r*Math.cos(a)*Math.sin(t),r*Math.cos(a)*Math.cos(t)).rotation.x=t;}
const chin=(g,r=.13)=>tube([[-.86,-.48,.6],[-.5,-.94,.64],[0,-1.09,.66],[.5,-.94,.64],[.86,-.48,.6]],r,M.acc,g);
Object.assign(hijab,{
  'Hijab biasa':g=>{hood(g);chin(g);cape(g,1.5,1.2);},
  'Hijab simple':g=>{hood(g);chin(g,.09);cape(g,1.25,1.02);},
  'Hijab layer':g=>{hood(g);chin(g);cape(g,1.45,1.12);cape(g,1.15,1.2);chin(g,.08).position.y=-.22;},
  'Pashmina':g=>{hood(g);chin(g,.17);cape(g,1.2,1.05);tube([[-.5,-.85,.82],[-.62,-1.35,.95],[-.55,-1.9,.95]],.18,M.acc,g);},
  'Segi empat':g=>{hood(g);chin(g,.1);cape(g,1.2,1.08);const t=mesh(new THREE.ConeGeometry(.85,1,4),M.acc,g,0,-1.35,.7);t.rotation.x=Math.PI;t.scale.z=.3;},
  'Hijab sporty':g=>{hood(g);cape(g,1.05,.98);for(const s of[-1,1])cap(.025,.3,M.white,g,s*.62,-.92,.7).rotation.z=s*.7;},
  'Khimar':g=>{hood(g);chin(g,.1);cape(g,2.15,1.5);}
});
}
