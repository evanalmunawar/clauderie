// Baju bawaan (dulu di skill induk). Disisipkan di penanda PAKAIAN pada chibi-wardrobe.html.
Object.assign(outfits,{
  Dress:g=>lathe([[0,.55],[.82,.6],[.7,.8],[.42,1.25],[.34,1.55],[0,1.6]],M.cloth,g),
  Gamis:g=>{const y=.55-(A.hip-.2)/A.ty;lathe([[0,y],[.8,y+.02],[.66,.6],[.45,1.25],[.36,1.55],[0,1.6]],M.cloth,g);},
  Kaos:g=>{lathe([[0,.82],[.5,.85],[.52,1.2],[.38,1.52],[0,1.6]],M.cloth,g);
    lathe([[0,.5],[.42,.55],[.5,.9],[0,.95]],M.pants,g);},
  Kemeja:g=>{lathe([[0,.75],[.5,.78],[.47,1.2],[.39,1.52],[0,1.6]],M.cloth,g);
    lathe([[0,.5],[.42,.55],[.5,.82],[0,.85]],M.pants,g);
    for(const y of[.95,1.15,1.35])ball(.035,M.white,g,0,y,.5-(y-.95)*.2);
    for(const s of[-1,1])cap(.05,.14,M.white,g,s*.13,1.48,.35).rotation.z=s*1;},
  Koko:g=>{lathe([[0,.35],[.58,.38],[.48,1],[.38,1.52],[0,1.6]],M.cloth,g);
    cap(.03,.6,M.acc,g,0,1.15,.48).rotation.x=-.18;torus(.33,.04,M.acc,g,0,1.53,0).rotation.x=Math.PI/2;},
  Jas:g=>{lathe([[0,.65],[.54,.68],[.5,1.2],[.42,1.52],[0,1.6]],M.cloth,g);
    lathe([[0,.5],[.42,.55],[.48,.75],[0,.78]],M.pants,g);
    ball(.16,M.white,g,0,1.35,.39,[.8,1.5,.5]);cap(.045,.25,M.acc,g,0,1.28,.49).rotation.x=-.2;},
  Overall:g=>{lathe([[0,.9],[.48,.95],[.45,1.3],[.36,1.52],[0,1.6]],M.white,g);
    lathe([[0,.5],[.42,.55],[.54,.95],[.51,1.12],[0,1.13]],M.acc,g);
    for(const s of[-1,1])cap(.055,.35,M.acc,g,s*.22,1.28,.42).rotation.x=-.3;}
});
