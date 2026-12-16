/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 01 : « Les bottes de pluie » (micro ps_quantite_voir), 16/12/2026.
   Deux, c'est un et encore un, même si l'un est gros et l'autre petit. Un seul décor : la porte de la maison et le jardin.
   Question : où y a-t-il deux escargots ? → la feuille de DROITE (un gros et un petit). Pendant la question, la pluie s'est arrêtée.
   ============================================================ */
FILMS['voir']=function(outils){
  const DUR={'00-accroche':5.673,'01-bottes':6.054,'02-flaques':7.512,'03-question':9.999,'03b-reponse':11.763,'04-jeu':9.833};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor}), {FIN,fond,dev,m}=K, [acc,bot,fla,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tPleut=m0('pleut'), tMets=m0('mets');
  const m1=m('01-bottes'), tB1=m1('Une'), tB2=m1('encore'), tBD=m1('deux');
  const m2=m('02-flaques'), tF1=m2('flaque'), tF2=m2('petite'), tFD=m2('deux');
  const mq=m('03-question'), tReg=mq('Regarde'), tOu=mq('Où');
  const mr=m('03b-reponse'), tIci=mr('Ici'), tE1=mr('escargot'), tE2=mr('encore'), tED=mr('deux'), tLa=mr('là'), tSeul=mr('seul');
  const mj=m('04-jeu'), tJ1=mj('cherche'), tJ2=mj('chaussettes'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,760); g.addColorStop(0,'#b9d3e3'); g.addColorStop(1,'#e3f1f7'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    nuagePS(c,1000,150,1.5,'#eef5f9'); nuagePS(c,1560,110,1.9,'#dfeaf1'); nuagePS(c,1300,260,1,'#f5fafc');
    c.fillStyle='#8fc79a'; for(const [x,w,h] of [[900,460,170],[1330,520,220],[1780,480,180]]){ c.beginPath(); c.ellipse(x,760,w/2+60,h,0,Math.PI,0); c.fill(); }
    c.fillStyle='#6dbb6d'; for(let x=620;x<1980;x+=96){ c.beginPath(); c.arc(x,752,66,0,7); c.fill(); }
    g=c.createLinearGradient(0,740,0,1080); g.addColorStop(0,'#8ed081'); g.addColorStop(1,'#68b55e'); c.fillStyle=g; c.fillRect(0,762,1920,318);
    c.strokeStyle='rgba(47,125,50,.35)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<26;k++){ const x=660+(k*211)%1240, y=800+(k*67)%250; c.beginPath(); c.moveTo(x-9,y-16); c.lineTo(x,y); c.lineTo(x+10,y-18); c.stroke(); }
    /* la maison, la porte ouverte, la marche */
    c.fillStyle='#f6dfb8'; c.fillRect(0,0,600,900); c.fillStyle='#e9cb98'; c.fillRect(584,0,16,900); c.strokeStyle='rgba(176,137,80,.28)'; c.lineWidth=4; for(let y=90;y<900;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(584,y); c.stroke(); }
    c.fillStyle='#fff'; c.strokeStyle='#c9a66b'; c.lineWidth=6; c.beginPath(); c.roundRect(62,170,420,740,[26,26,0,0]); c.fill(); c.stroke();
    c.fillStyle='#ffd99b'; c.beginPath(); c.roundRect(92,200,360,710,[14,14,0,0]); c.fill(); c.fillStyle='#ffe9c4'; c.fillRect(92,200,360,400);
    c.fillStyle='#3f8fc5'; c.strokeStyle='#22628f'; c.beginPath(); c.moveTo(92,200); c.lineTo(20,160); c.lineTo(20,950); c.lineTo(92,908); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d8c7aa'; c.strokeStyle='#b09a74'; c.beginPath(); c.roundRect(-20,900,640,92,14); c.fill(); c.stroke(); }

  /* une botte rouge : (x, yBas) = le milieu de la semelle ; 200 px de haut à s = 1 */
  function bottePS(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.moveTo(-52,-12); c.lineTo(-50,-196); c.lineTo(30,-196); c.lineTo(32,-92); c.bezierCurveTo(80,-92,102,-56,98,-12); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(-56,-206,92,30,10); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.roundRect(-36,-160,14,84,7); c.fill(); c.beginPath(); c.ellipse(62,-62,18,9,.5,0,7); c.fill();
    c.fillStyle='#5c1a1a'; c.beginPath(); c.roundRect(-58,-18,164,20,8); c.fill(); c.restore(); }
  /* une flaque : (x, y) = le centre */
  function flaquePS(c,x,y,w,T,tSaut,l=0){ const h=w*.17; haloPS(c,c=>c.ellipse(x,y,w/2,h,0,0,7),l,{ep:46}); c.fillStyle='#7cc4ea'; c.strokeStyle='#3d8fbf'; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,w/2,h,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-w*.2,y-h*.35,w*.13,h*.16,-.1,0,7); c.fill();
    const u=(T-tSaut)/1.4; if(u>0&&u<1) for(const k of [0,.28]){ const v=u-k; if(v<=0) continue; c.strokeStyle=`rgba(255,255,255,${.85*(1-v)})`; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,w*.5*Math.min(.94,.25+v),h*Math.min(.94,.25+v),0,0,7); c.stroke(); } }
  /* l'éclaboussure, douce */
  function eclatPS(c,x,y,w,T,t0){ const u=(T-t0)/.8; if(u<=0||u>=1) return; c.save(); c.globalAlpha=1-u*u; c.fillStyle='#a5dbf5'; c.strokeStyle='#3d8fbf'; c.lineWidth=3;
    for(let k=0;k<9;k++){ const a=(k-4)/4, px=x+a*w*(.46+.3*u), py=y-Math.sin(Math.PI*Math.min(1,u*1.05))*(150-70*Math.abs(a))*(w/420), rr=11-4*Math.abs(a); c.beginPath(); c.ellipse(px,py,rr,rr*1.35,a*.5,0,7); c.fill(); c.stroke(); } c.restore(); }
  const feuilleTrace=(cx,cy)=>c=>{ c.moveTo(cx-284,cy+6); c.bezierCurveTo(cx-226,cy-246,cx+150,cy-276,cx+284,cy-20); c.bezierCurveTo(cx+200,cy+250,cx-190,cy+245,cx-284,cy+6); c.closePath(); };
  function grandeFeuillePS(c,cx,cy){ ombrePS(c,cx,cy+165,330,46,.28); c.fillStyle='#5fbf5a'; c.strokeStyle='#2b7a35'; c.lineWidth=7; c.beginPath(); feuilleTrace(cx,cy)(c); c.fill(); c.stroke();
    c.strokeStyle='rgba(43,122,53,.45)'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(cx-276,cy+6); c.quadraticCurveTo(cx,cy-30,cx+276,cy-20); for(const k of [-160,-50,60,165]){ c.moveTo(cx+k,cy-12); c.lineTo(cx+k+58,cy-118+Math.abs(k)*.2); c.moveTo(cx+k,cy-12); c.lineTo(cx+k+52,cy+112-Math.abs(k)*.2); } c.stroke(); }
  /* un escargot sur sa feuille ; l = la lueur */
  const escPS=(c,x,y,s)=>escargotCraie(c,x,y,s,'#b15fc9',0), lueurEsc=(c,x,y,s,l)=>lueurPS(c,x+4*s,y-52*s,150*s,122*s,l);
  function chaussettePS(c,x,y,s){ const bord=()=>{ c.beginPath(); c.moveTo(-44,-190); c.lineTo(38,-190); c.lineTo(40,-80); c.bezierCurveTo(60,-64,120,-58,124,-22); c.bezierCurveTo(126,8,96,14,62,12); c.lineTo(4,10); c.bezierCurveTo(-40,6,-52,-26,-46,-74); c.closePath(); };
    c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.lineJoin='round';
    bord(); c.fill(); c.save(); c.clip();
    c.fillStyle='#fff'; for(const y0 of [-150,-104]) c.fillRect(-60,y0,120,20); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(118,-18,42,0,7); c.fill(); c.beginPath(); c.arc(-40,4,40,0,7); c.fill(); c.restore(); bord(); c.stroke();
    c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(-52,-216,98,38,12); c.fill(); c.stroke(); c.restore(); }

  /* les bottes aux pieds de Ti Margo, en 3D : elles remplacent les orteils */
  const rouge=toon(0xe03131), rose=toon(0xff8787), sombre=toon(0x5c1a1a), TR=contour(.014,0x8f1d1d), PIEDS=[];
  for(const p of [piedG,piedD]){ const nu=[...p.children], g=new THREE.Group(); p.add(g);
    piece(g,ell(.24,.17,.38),rouge,[0,.17,.14],TR); piece(g,ell(.25,.05,.39),sombre,[0,.04,.14],null); piece(g,new THREE.CylinderGeometry(.25,.2,.5,24),rouge,[0,.42,.03],TR); piece(g,new THREE.CylinderGeometry(.28,.28,.12,24),rose,[0,.68,.04],TR); PIEDS.push([nu,g]); }
  const bottes=on=>{ for(const [nu,g] of PIEDS){ g.visible=on; for(const n of nu) n.visible=!on; } };

  const G=[952,770], D=[1588,770], FG=[900,965,430], FP=[1560,965,250];
  const sauts=[[tF1-.75,tF1+.15,270,FG[0]],[tF2-.55,tF2+.45,FG[0],FP[0]]];
  function dessiner(T){ K.debut(); const pluie=T<fla+DUR['02-flaques']+1.6?1-entreE(T,fla+DUR['02-flaques']+.4,fla+DUR['02-flaques']+1.6):0;
    if(T>=jeu){ const L=[[1040,tJ1],[1500,tJ2]].map(([x,t])=>[x,luPS(T,t-.1,1e9,.6)]); for(const [x,z] of L) lueurPS(fond,x+44,650,290,330,z); for(const [x,z] of L) if(z>0) chaussettePS(fond,x,820+60*(1-z),1.75*z); }
    else if(T>=q){ const enR=T>=r;
      haloPS(fond,feuilleTrace(...D),enR?luPS(T,tIci):0); haloPS(fond,feuilleTrace(...G),enR?luPS(T,tLa):0,{pale:true});
      grandeFeuillePS(fond,...G); grandeFeuillePS(fond,...D);
      const l1=enR?Math.max(luPS(T,tE1,tE2-.1),luPS(T,tED,tLa)):0, l2=enR?Math.max(luPS(T,tE2,tED-.5),luPS(T,tED,tLa)):0;
      const e1=[D[0]-92,D[1]+20,1.5], e2=[D[0]+112,D[1]+116,.84]; lueurEsc(fond,...e1,l1); lueurEsc(fond,...e2,l2); escPS(fond,G[0]-10,G[1]+68,1.55); escPS(fond,...e1); escPS(fond,...e2); }
    else if(T>=fla){ const l=luPS(T,tFD); flaquePS(fond,...FG,T,sauts[0][1],l); flaquePS(fond,...FP,T,sauts[1][1],l); eclatPS(dev,FG[0],FG[1]-10,FG[2],T,sauts[0][1]); eclatPS(dev,FP[0],FP[1]-10,FP[2]*1.2,T,sauts[1][1]); }
    else { /* la paire attend sur le paillasson ; chaque botte vient devant, l'une après l'autre */
      fond.fillStyle='#a9744f'; fond.strokeStyle='#7c4f30'; fond.lineWidth=5; fond.beginPath(); fond.roundRect(636,908,250,40,14); fond.fill(); fond.stroke();
      for(const x of [1096,1516]) lueurPS(fond,x,740,270,290,luPS(T,tBD));
      [[800,tB2,1500],[690,tB1,1080]].forEach(([x,t,x1])=>{ const u=entreE(T,t-.25,t+.75), [px,py]=sautE([x,925],[x1,930],u,150), s=.62+1.28*douxE(u); ombrePS(fond,px,930,95*s,16*s,.3); bottePS(fond,px+10,py,s); }); }
    if(pluie>0){ dev.save(); dev.globalAlpha=pluie; dev.beginPath(); dev.rect(604,0,1316,1080); dev.clip(); dev.strokeStyle='rgba(84,140,182,.62)'; dev.lineWidth=5; dev.lineCap='round'; for(let k=0;k<64;k++){ const x=(k*211+40)%1960, y=(T*300+k*173)%1140-40; dev.beginPath(); dev.moveTo(x,y); dev.lineTo(x-8,y+34); dev.stroke(); } dev.restore(); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(r+9,'Un, et encore un,<br>ça fait <span style="color:#d9480f">deux</span> !');
  return K.film({ titre:'Les bottes de pluie', cuts:[fla,q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); bottes(T>=fla); scene.x=X_PS(270); scene.ry=.16;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<tMets) g.montre();
      else if(T<bot) g.fier();
      else if(T<fla) T>=tBD?g.ouvre():g.regarde();
      else if(T<q){ let x=270,y=0,air=0; for(const [a,b,x0,x1] of sauts) if(T>=a){ const u=entreE(T,a,b); x=x0+(x1-x0)*douxE(u); air=Math.sin(Math.PI*u); y=air*.62; }
        scene.x=X_PS(x); scene.y=y; scene.ySol=0; scene.ry=.12; g.ouvre(); if(air>.05){ P.mg.y+=air*.6; P.md.y+=air*.6; P.pg.y=air*.12; P.pd.y=air*.12; } if(T>=tFD) g.fier(); }
      else if(T<r) T<tReg-.2?g.ouvre():T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tIci?g.ouvre():g.montre();
      else if(T<tBye-.2) g.ouvre(); else { g.salut(T-tBye+.2,3.6); }
      if(window.MINI) g.fier(); } });
};
