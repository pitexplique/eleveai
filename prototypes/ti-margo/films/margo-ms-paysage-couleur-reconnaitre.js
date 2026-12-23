/* MOYENNE SECTION 42 « Le marché aux fleurs » (ms_couleur_reconnaitre), plein écran, 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §42.
   Je cherche le bon objet ET la bonne couleur. Ti Margo seul devant un étal de fleurs, son petit bouquet à la main (posé ensuite dans un bocal).
   01 : quatre panneaux, chaque couleur s'allume à son mot (rose · flamant, orange · carotte, jaune · soleil, bleu · ciel).
   02 : fleur rose, carotte, fleur orange → la fleur orange rejoint le bouquet.
   Question : ballon rose à gauche, fleur jaune au milieu, fleur ROSE à droite → la fleur rose. 12 s de silence. Fin « C'est fini. À bientôt ! ». */
FILMS['couleur-reconnaitre']=function(){
  /* les couleurs franches : [remplissage, trait] */
  const COUL={rose:['#f06595','#a61e4d'],orange:['#fd7e14','#a63c06'],jaune:['#fcc419','#a87900'],bleu:['#339af0','#1864ab'],blanc:['#ffffff','#868e96'],rouge:['#e03131','#9b1c1c'],violet:['#845ef7','#5f3dc4']};
  const TOP=700, XC=[1050,1400,1750], JAR=[720,690], CX=[970,1240,1510,1780], CY=385, CW=240, CH=430;
  const SEAUX=[[1020,'rose'],[1250,'orange'],[1480,'jaune'],[1710,'violet']];   /* loin du bocal : le bouquet fini ne touche pas le premier seau */
  const K=kitMS({'00-accroche':11.241,'01-noms':11.387,'02-chercher':16.188,'03-question':13.758,'03b-reponse':15.428,'04-fin':3.484},
    {marche:c=>decor(c,true),etal:c=>decor(c,false)},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,noms,cher]=K.t;
  const m1=K.m('01-noms'), tc=[m1('rose',1),m1('orange'),m1('jaune'),m1('bleu')], tn=[m1('flamant'),m1('carotte'),m1('soleil'),m1('ciel')];
  const m2=K.m('02-chercher'), tIci=m2('ici'), tLa1=m2('la',1), tLa2=m2('la',2), tOrange3=m2('orange',3), tPrends=m2('prends');
  const mq=K.m('03-question'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), tIciR=mr('ici'), tLaR1=mr('la',1), tLaR2=mr('la',2), tRoseR=mr('rose',2), tBouquet=mr('bouquet'), tPret=mr('pret');
  const tBye=K.m('04-fin')('bientot');
  const tPose=K.fin('00-accroche')+.3;   /* le bouquet quitte la main pour le bocal, entre l'accroche et les noms */

  /* ---------- le marché : le ciel, les maisons au loin, l'auvent rayé, le comptoir ---------- */
  function decor(c,seaux){
    const g=c.createLinearGradient(0,0,0,940); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,940);
    nuageMS(c,330,140,.8);
    /* deux maisons pâles derrière Ti Margo */
    c.save(); c.lineJoin='round'; for(const [x,w,h,k] of [[-30,300,330,'#f8e1c4'],[250,300,280,'#fbe9d0']]){ c.fillStyle=k; c.strokeStyle='#c9a77c'; c.lineWidth=5; c.beginPath(); c.rect(x,940-h,w,h); c.fill(); c.stroke();
      c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(x-20,940-h); c.lineTo(x+w/2,940-h-110); c.lineTo(x+w+20,940-h); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#d0ebff'; c.strokeStyle='#c9a77c'; for(const d of [.28,.72]){ c.beginPath(); c.rect(x+w*d-32,940-h+60,64,74); c.fill(); c.stroke(); } } c.restore();
    /* les pavés */
    const p=c.createLinearGradient(0,940,0,1080); p.addColorStop(0,'#e9dcc5'); p.addColorStop(1,'#d8c6a6'); c.fillStyle=p; c.fillRect(0,940,1920,140);
    c.strokeStyle='rgba(120,95,60,.22)'; c.lineWidth=3; for(const y of [985,1035]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    /* les poteaux du stand */
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; for(const x of [575,1895]){ c.beginPath(); c.rect(x-12,120,24,TOP-120); c.fill(); c.stroke(); }
    /* l'auvent rayé vert et blanc, bord en festons */
    for(let x=560,k=0;x<1920;x+=90,k++){ c.fillStyle=k%2?'#fff':'#2f9e44'; c.fillRect(x,0,90,122); c.beginPath(); c.arc(x+45,122,45,0,Math.PI); c.fill(); }
    c.strokeStyle='#1e6b30'; c.lineWidth=4; c.beginPath(); c.moveTo(560,122); c.lineTo(1920,122); c.stroke();
    /* le comptoir : la planche du dessus, le devant en planches */
    c.fillStyle='#c98e55'; c.fillRect(600,TOP+16,1320,940-TOP-16); c.strokeStyle='rgba(92,58,30,.35)'; c.lineWidth=4; for(let x=600;x<1920;x+=110){ c.beginPath(); c.moveTo(x,TOP+16); c.lineTo(x,940); c.stroke(); }
    c.fillStyle='#a86b38'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(588,TOP-12,1340,30,8); c.fill(); c.stroke();
    if(seaux) for(const [x,co] of SEAUX){ for(const a of [-.22,.22,0]) fleur(c,x,TOP-20,.6,co,{a,tige:a?320:350}); seau(c,x,TOP,.8); } }

  /* ---------- les dessins ---------- */
  /* une grande fleur : (x, yBas) = le bas de la tige ; a = l'inclinaison ; huit pétales de la couleur, cœur brun (seuls les pétales portent la couleur) */
  function fleur(c,x,yBas,s,coul,{a=0,tige=340,l=0}={}){ const [co,tr]=COUL[coul], h=tige;
    c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(l>0) lueurMS(c,0,-h,190,190,l);
    c.strokeStyle='#1e6b30'; c.lineWidth=18; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke(); c.strokeStyle='#40c057'; c.lineWidth=11; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke();
    c.fillStyle='#40c057'; c.strokeStyle='#1e6b30'; c.lineWidth=4; for(const [f,d] of [[.42,1],[.55,-1]]){ c.beginPath(); c.ellipse(d*34,-h*f,36,14,d*-.6,0,7); c.fill(); c.stroke(); }
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; for(let k=0;k<8;k++){ const b=k*Math.PI/4; c.beginPath(); c.arc(Math.cos(b)*64,-h+Math.sin(b)*64,50,0,7); c.fill(); c.stroke(); }
    c.fillStyle=co; c.beginPath(); c.arc(0,-h,70,0,7); c.fill();
    c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.arc(0,-h,40,0,7); c.fill(); c.stroke();
    c.fillStyle='#c08552'; for(const [u,v] of [[-14,-12],[12,-16],[0,6],[-16,14],[16,12]]){ c.beginPath(); c.arc(u,-h+v,5,0,7); c.fill(); } c.restore(); }
  /* un seau en zinc : (x, yBas) = le fond */
  function seau(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-86,-150); c.lineTo(-64,0); c.lineTo(64,0); c.lineTo(86,-150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(-60,-138); c.lineTo(-46,-14); c.lineTo(-30,-14); c.lineTo(-42,-138); c.closePath(); c.fill();
    c.strokeStyle='#868e96'; c.lineWidth=5; for(const y of [-104,-46]){ c.beginPath(); const w=64+22*(-y/150); c.moveTo(-w,y); c.lineTo(w,y); c.stroke(); }
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-150,86,16,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* une carotte : (x, y) = le haut (là où partent les fanes) ; a = l'inclinaison ; la pointe en bas */
  function carotte(c,x,y,s,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle='#40c057'; c.strokeStyle='#1e6b30'; c.lineWidth=5; for(const [b,lg] of [[-.45,120],[0,145],[.45,118]]){ c.save(); c.rotate(b); c.beginPath(); c.ellipse(0,-lg/2,20,lg/2,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#fd7e14'; c.strokeStyle='#a63c06'; c.lineWidth=7; c.beginPath(); c.moveTo(-60,4); c.quadraticCurveTo(-58,-14,0,-14); c.quadraticCurveTo(58,-14,60,4); c.quadraticCurveTo(46,170,0,330); c.quadraticCurveTo(-46,170,-60,4); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c2410c'; c.lineWidth=5; for(const [yy,w,d] of [[60,26,-1],[120,22,1],[185,18,-1],[245,12,1]]){ c.beginPath(); c.moveTo(d*w*1.6,yy); c.lineTo(d*w*.4,yy+6); c.stroke(); } c.restore(); }
  /* la cagette de la carotte : (x, yBas) */
  function cagette(c,x,yBas){ c.save(); c.lineJoin='round'; c.fillStyle='#e0b47c'; c.strokeStyle='#8b5e34'; c.lineWidth=5;
    for(const y of [-92,-50]){ c.beginPath(); c.roundRect(x-120,yBas+y,240,34,5); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(x-130,yBas-98,22,98,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x+108,yBas-98,22,98,4); c.fill(); c.stroke(); c.restore(); }
  /* un ballon : (x, cy) = le centre, attaché par sa ficelle à un petit poids sur le comptoir */
  function ballon(c,x,cy,coul){ const [co,tr]=COUL[coul]; c.save(); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x,cy+140); c.bezierCurveTo(x-30,cy+220,x+30,cy+290,x,TOP-28); c.stroke();
    c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.beginPath(); c.roundRect(x-28,TOP-30,56,30,8); c.fill(); c.stroke();
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.ellipse(x,cy,105,128,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x-14,cy+142); c.lineTo(x,cy+124); c.lineTo(x+14,cy+142); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x-40,cy-52,20,34,-.4,0,7); c.fill(); c.restore(); }
  /* un flamant rose : (x, y) = le milieu du corps */
  function flamant(c,x,y,s){ const [co,tr]=COUL.rose; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#d6336c'; c.lineWidth=8; c.beginPath(); c.moveTo(-6,30); c.lineTo(-6,172); c.stroke(); c.beginPath(); c.moveTo(14,30); c.lineTo(34,96); c.lineTo(2,88); c.stroke();
    const cou=()=>{ c.beginPath(); c.moveTo(58,-12); c.bezierCurveTo(118,-62,18,-92,52,-150); };
    c.strokeStyle=tr; c.lineWidth=27; cou(); c.stroke(); c.strokeStyle=co; c.lineWidth=18; cou(); c.stroke();
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,86,48,-.15,0,7); c.fill(); c.stroke();
    c.fillStyle='#e64980'; c.beginPath(); c.ellipse(-14,-6,54,26,-.25,0,7); c.fill(); c.stroke();
    c.fillStyle=co; c.beginPath(); c.arc(56,-160,23,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(74,-168); c.lineTo(104,-156); c.lineTo(98,-132); c.quadraticCurveTo(86,-146,72,-150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(104,-156); c.lineTo(98,-132); c.lineTo(94,-146); c.closePath(); c.fill(); c.beginPath(); c.arc(58,-166,4.5,0,7); c.fill(); c.restore(); }
  function soleil(c,x,y,s=1){ const [co,tr]=COUL.jaune; c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.strokeStyle=co; c.lineWidth=14;
    for(let k=0;k<12;k++){ const b=k*Math.PI/6; c.beginPath(); c.moveTo(Math.cos(b)*76,Math.sin(b)*76); c.lineTo(Math.cos(b)*102,Math.sin(b)*102); c.stroke(); }
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.arc(0,0,64,0,7); c.fill(); c.stroke();
    c.fillStyle='#5c3a1e'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*22,-10,6,0,7); c.fill(); } c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.arc(0,4,24,.3,Math.PI-.3); c.stroke(); c.restore(); }
  function ciel(c,x,y){ c.save(); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.roundRect(x-96,y-78,192,156,20); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-96,y-78,192,156,20); c.clip(); nuageMS(c,x+4,y+4,.44); c.restore(); }
  /* une pastille de couleur (la couleur seule) */
  function pastille(c,x,y,rr,coul,l){ const [co,tr]=COUL[coul]; if(l>0) lueurMS(c,x,y,rr*1.9,rr*1.9,l); const k=1+.12*Math.min(1,l);
    c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.arc(0,0,rr,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-rr*.35,-rr*.38,rr*.22,rr*.14,-.6,0,7); c.fill(); c.restore(); }

  /* le bouquet : les tiges partent de (x, y) ; ordre de peinture = du fond vers le devant ; un ruban blanc noue les tiges */
  const PLACE={blanc:.2,bleu:-.2,orange:.62,rose:-.62}, ORDRE=['blanc','bleu','orange','rose'];
  function bouquet(c,x,y,liste,{l={},s=.55}={}){ const L=ORDRE.filter(co=>liste.includes(co));
    /* les lueurs d'abord : aucune ne voile une fleur voisine */
    for(const co of L) if(l[co]>0){ const a=PLACE[co]; lueurMS(c,x+Math.sin(a)*400*s,y-Math.cos(a)*400*s,105*s*1.6,105*s*1.6,l[co]); }
    for(const co of L) fleur(c,x,y,s,co,{a:PLACE[co],tige:400});
    c.save(); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-15,y-52,30,16,5); c.fill(); c.stroke();
    for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*20,y-46,16,9,d*.4,0,7); c.fill(); c.stroke(); } c.restore(); }
  /* le bocal en verre, devant les tiges */
  function bocal(c){ const [x,y]=JAR; c.save(); c.lineJoin='round'; c.fillStyle='rgba(208,235,255,.5)'; c.strokeStyle='#74a9cf'; c.lineWidth=5;
    c.beginPath(); c.roundRect(x-68,y-116,136,126,[10,10,20,20]); c.fill(); c.stroke(); c.fillStyle='rgba(165,216,255,.45)'; c.fillRect(x-64,y-66,128,72);
    c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x-50,y-104,13,96); c.beginPath(); c.ellipse(x,y-116,70,11,0,0,7); c.stroke(); c.restore(); }

  /* un objet du comptoir, à la place x ; z = son apparition ; l = halo doré ; pa = lueur pâle (la question) */
  function objet(c,type,x,{l=0,pa=0,z=1,vide=false,T=0}={}){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); const k=.75+.25*douxE(Math.min(1,z)); c.translate(x,TOP); c.scale(k,k); c.translate(-x,-TOP);
    const g=Math.max(l,pa*.5);
    if(type==='carotte'){ if(g>0) lueurMS(c,x,430,150,240,g); carotte(c,x,330,.95); cagette(c,x,TOP); }
    else if(type==='ballon'){ const cy=360+Math.sin(T*1.4)*5; if(g>0) lueurMS(c,x,cy,170,200,g); ballon(c,x,cy,'rose'); }
    else { if(g>0) lueurMS(c,x,360,180,200,g); if(!vide) fleur(c,x,TOP-20,1,type); seau(c,x,TOP); }
    c.restore(); }
  /* un panneau des noms : la pastille en haut, le dessin en bas */
  function panneau(c,k,T){ const z=douxE(entreE(T,tc[k]-.35,tc[k]+.05))*(1-douxE(entreE(T,cher-.7,cher-.15))); if(z<=0) return; const x=CX[k];
    c.save(); c.globalAlpha=z; c.translate(x,CY); const s=.8+.2*z; c.scale(s,s); c.translate(-x,-CY);
    carteMS(c,x,CY,CW,CH,{lueur:luMS(T,tc[k]-.25,tn[k]+1.1)*.85});
    pastille(c,x,252,54,['rose','orange','jaune','bleu'][k],luMS(T,tc[k]-.25,tn[k]+.9));
    const ld=luMS(T,tn[k]-.25,tn[k]+1.1); if(ld>0) lueurMS(c,x,462,112,120,ld);
    if(k===0) flamant(c,x-8,466,.6); else if(k===1) carotte(c,x-52,382,.42,-.7); else if(k===2) soleil(c,x,462,.95); else ciel(c,x,462);
    c.restore(); }

  /* le bouquet du bocal : ce qu'il contient à l'instant T */
  const dansBocal=T=>['blanc','bleu',...(T>=tPrends+.9?['orange']:[]),...(T>=tBouquet+.9?['rose']:[])];
  /* une fleur qui vole du seau au bocal (u : 0 → 1) */
  function vole(T,coul,x0,t0){ const u=entreE(T,t0-.2,t0+.9); if(u<=0||u>=1) return false; const e=douxE(Math.min(1,u*1.6)), [ax,ay]=volMA([x0,TOP-20],JAR,u,300);
    fleur(fond,ax,ay,1+(.55-1)*e,coul,{a:PLACE[coul]*douxE(u),tige:340+60*e,l:.8}); return true; }

  function dessiner(T){
    if(T>=j){ K.debut('marche'); bouquet(fond,...JAR,dansBocal(T)); bocal(fond); K.nuit(T); return; }
    if(T<noms){ K.debut('marche');
      const u=entreE(T,tPose,tPose+.9);
      if(u<=0){ const [hx,hy]=mainPxMS(); bouquet(dev,hx+2,hy+42,['blanc','bleu'],{s:.5}); }
      else if(u<1){ const [ax,ay]=volMA([452,802],JAR,u,140); bouquet(dev,ax,ay,['blanc','bleu'],{s:.5+.05*douxE(u)}); }
      else bouquet(fond,...JAR,['blanc','bleu']);
      bocal(fond);
      if(T<acc+6) ceintureMS(fond,1790,245,.85);
      K.nuit(T); return; }
    K.debut('etal');
    /* le bouquet du bocal ; la fleur qui vient d'arriver brille encore un peu */
    const lb={orange:luMS(T,tPrends+.9,tPrends+2.4)*.7,rose:0};
    if(T>=tPret-.3){ lb.blanc=lb.bleu=lb.orange=lb.rose=luMS(T,tPret-.3,tPret+1.8)*.8; }
    bouquet(fond,...JAR,dansBocal(T),{l:lb}); bocal(fond);
    if(T<cher){ for(let k=0;k<4;k++) panneau(fond,k,T); K.nuit(T); return; }
    if(T<q){ /* je veux une fleur orange : fleur rose, carotte, fleur orange */
      const ap=i=>douxE(entreE(T,cher-.2+i*.15,cher+.3+i*.15));
      vole(T,'orange',XC[2],tPrends);   /* la fleur qui vole passe DERRIÈRE les objets du comptoir */
      objet(fond,'rose',XC[0],{z:ap(0),l:luMS(T,tIci-.3,tLa1-.5)});
      objet(fond,'carotte',XC[1],{z:ap(1),l:luMS(T,tLa1-.3,tLa2-.5)});
      const part=T>=tPrends-.2; objet(fond,'orange',XC[2],{z:ap(2),l:part?0:luMS(T,tLa2-.3),vide:part});
      K.nuit(T); return; }
    const R=T>=r, ap=i=>douxE(entreE(T,q+.1+i*.18,q+.6+i*.18)), pa=R?(1-douxE(entreE(T,r,r+.5)))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    if(R) vole(T,'rose',XC[2],tBouquet);
    objet(fond,'ballon',XC[0],{z:ap(0),pa,l:R?luMS(T,tIciR-.3,tLaR1-.5):0,T});
    objet(fond,'jaune',XC[1],{z:ap(1),pa,l:R?luMS(T,tLaR1-.3,tLaR2-.5):0});
    const part=R&&T>=tBouquet-.2; objet(fond,'rose',XC[2],{z:ap(2),pa,l:R&&!part?luMS(T,tRoseR-.35):0,vide:part});
    K.nuit(T); }

  miniMS(K.fin('01-noms')+.5,'Je dis le nom <span style="color:#d6336c">des couleurs</span> !',{x:640,w:1240,y:8,fs:84,bas:18,px:700,pw:1180});
  const f=K.film({ cuts:[noms,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<noms) T<tPose?g.vers(450,760,'poing'):g.donne();
      else if(T<cher) T<tc[0]-.3?g.ouvre():T<tn[3]+.8?g.montre():g.fier();
      else if(T<q) T<tIci-.3?g.reflechit():T<tOrange3+.4?g.montre():g.fier();
      else if(T<r) T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tRoseR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
