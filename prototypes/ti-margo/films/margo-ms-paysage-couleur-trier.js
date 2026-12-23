/* MOYENNE SECTION 43 « Les trois paniers » (ms_couleur_trier), plein écran, 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §43.
   Pour trier par couleur, je regarde la couleur, pas l'objet. Ti Margo seul dans sa chambre en désordre : cinq jouets par terre
   (de gauche à droite : bateau bleu, chapeau rouge, canard jaune, balle rouge, camion rouge ; aucun saut ne passe sur un jouet resté par terre), trois grands paniers posés devant : à gauche le BLEU, au milieu le JAUNE, à droite le ROUGE.
   01 : le camion, le bateau, le canard sautent chacun dans le panier de leur couleur. 02 : la balle et le chapeau rejoignent le camion : tous rouges.
   Question : Ti Margo tient une balle bleue ; piège : la balle rouge du panier rouge → le panier bleu, à gauche. 12 s de silence. Fin « C'est fini. À bientôt ! ». */
FILMS['couleur-trier']=function(){
  /* les couleurs franches : [remplissage, trait, intérieur du panier, bord du panier] */
  const COUL={rouge:['#e03131','#9b1c1c','#6e1212','#f25555'],bleu:['#1c7ed6','#0b4a8a','#08335f','#4dabf7'],jaune:['#fcc419','#a87900','#8a6400','#ffe066']};
  const RIM=770, PX={bleu:830,jaune:1268,rouge:1704}, SK=.78, FOND_P=RIM+6, MAIN=[480,612], BQ=[MAIN[0]+8,MAIN[1]-64], RB=84;
  const K=kitMS({'00-accroche':11.843,'01-ranger':10.996,'02-regle':13.333,'03-question':12.42,'03b-reponse':12.607,'04-fin':3.484},
    {chambre:decor},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,ran,reg]=K.t;
  const m0=K.m('00-accroche'), tDes=m0('desordre'), tRange0=m0('range'), tCoul0=m0('couleur'), tPan0=m0('paniers'), tR0=m0('rouge'), tB0=m0('bleu'), tJ0=m0('jaune');
  const m1=K.m('01-ranger'), tCam1=m1('camion'), tRouge1=m1('rouge'), tPan1=m1('panier'), tRouge1b=m1('rouge',2), tBat1=m1('bateau'), tBleu1=m1('bleu'), tPan1b=m1('panier',2), tBleu1b=m1('bleu',2),
    tCan1=m1('canard'), tJaune1=m1('jaune'), tPan1c=m1('panier',3), tJaune1b=m1('jaune',2);
  const m2=K.m('02-regle'), tRouge2=m2('rouge'), tCam2=m2('camion'), tBal2=m2('balle'), tChap2=m2('chapeau'), tMemes=m2('memes'), tTous=m2('tous'), tRouges2=m2('rouges'), tCoul2=m2('couleur');
  const mq=K.m('03-question'), tVoici=mq('voici'), tBleueQ=mq('bleue'), tPiege=mq('piege'), tMontre=mq('montre');
  const mr=K.m('03b-reponse'), tBalR=mr('balle'), tRougeR=mr('rouge'), tMais=mr('mais'), tBleueR=mr('bleue'), tCoulR=mr('couleur'), tVa=mr('va'), tPanR=mr('panier'), tBleuR=mr('bleu');
  const tBye=K.m('04-fin')('bientot');

  /* ---------- la chambre : mur rayé, fenêtre, plancher, un grand tapis beige ---------- */
  function decor(c){ chambreMS(c,{sol:380,fenetre:[1460,45,320,195]}); tapisMS(c,1270,525,690,115,'#f3e6d4','#c9a27a'); }

  /* ---------- les jouets : (x, yBas) = le bas, posé ; s = la taille ; l = halo doré ---------- */
  function camion(c,x,y,s,l=0){ const [co,tr]=COUL.rouge; if(l>0) lueurMS(c,x,y-80*s,175*s,125*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.roundRect(-118,-150,142,100,10); c.fill(); c.stroke();   /* la benne */
    c.beginPath(); c.roundRect(30,-128,86,78,[24,10,6,6]); c.fill(); c.stroke();                                               /* la cabine */
    c.fillStyle='#d0ebff'; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.roundRect(50,-114,50,36,8); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.roundRect(-124,-62,246,28,8); c.fill(); c.stroke();  /* le châssis */
    for(const dx of [-72,72]){ c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.beginPath(); c.arc(dx,-29,29,0,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(dx,-29,11,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-104,-138,18,64); c.restore(); }
  function bateau(c,x,y,s,l=0){ const [co,tr]=COUL.bleu; if(l>0) lueurMS(c,x,y-110*s,170*s,160*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#7c4f24'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-56); c.lineTo(0,-222); c.stroke();                       /* le mât */
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(9,-214); c.lineTo(9,-74); c.lineTo(100,-74); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-9,-196); c.lineTo(-9,-74); c.lineTo(-74,-74); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.moveTo(-122,-62); c.lineTo(122,-62); c.quadraticCurveTo(104,-2,72,0); c.lineTo(-78,0); c.quadraticCurveTo(-110,-8,-122,-62); c.closePath(); c.fill(); c.stroke();  /* la coque */
    c.fillStyle='#fff'; c.strokeStyle=tr; c.lineWidth=4; for(const dx of [-50,0,50]){ c.beginPath(); c.arc(dx,-32,10,0,7); c.fill(); c.stroke(); } c.restore(); }
  function canard(c,x,y,s,l=0){ if(l>0) lueurMS(c,x,y-75*s,150*s,120*s,l); canardMA(c,x,y-30*1.6*s,1.6*s); }
  function balle(c,x,y,rr,coul,l=0){ const [co,tr]=COUL[coul], cy=y-rr; if(l>0) lueurMS(c,x,cy,rr*1.9,rr*1.9,l); c.save(); c.lineJoin='round';
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=Math.max(4,rr*.08); c.beginPath(); c.arc(x,cy,rr,0,7); c.fill(); c.stroke();
    c.strokeStyle=tr; c.lineWidth=Math.max(3,rr*.06); c.beginPath(); c.arc(x-rr*1.55,cy,rr*1.3,-.62,.62); c.stroke(); c.beginPath(); c.arc(x+rr*1.55,cy,rr*1.3,Math.PI-.62,Math.PI+.62); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-rr*.38,cy-rr*.42,rr*.22,rr*.14,-.6,0,7); c.fill(); c.restore(); }
  function chapeau(c,x,y,s,l=0){ const [co,tr]=COUL.rouge; if(l>0) lueurMS(c,x,y-70*s,165*s,110*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.ellipse(0,-22,112,24,0,0,7); c.fill(); c.stroke();          /* le bord */
    c.beginPath(); c.moveTo(-64,-30); c.lineTo(-56,-124); c.quadraticCurveTo(0,-150,56,-124); c.lineTo(64,-30); c.quadraticCurveTo(0,-14,-64,-30); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a51d1d'; c.beginPath(); c.moveTo(-62,-56); c.quadraticCurveTo(0,-42,62,-56); c.lineTo(63,-38); c.quadraticCurveTo(0,-24,-63,-38); c.closePath(); c.fill();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-30,-100,10,22,.1,0,7); c.fill(); c.restore(); }
  const DESS={camion:(c,x,y,s,l)=>camion(c,x,y,s,l),bateau:(c,x,y,s,l)=>bateau(c,x,y,s,l),canard:(c,x,y,s,l)=>canard(c,x,y,s,l),
    balle:(c,x,y,s,l)=>balle(c,x,y,75*s,'rouge',l),chapeau:(c,x,y,s,l)=>chapeau(c,x,y,s,l)};

  /* ---------- les paniers : le fond (derrière les jouets), le devant ---------- */
  const devantP=x=>cc=>{ cc.moveTo(x-195,RIM); cc.lineTo(x+195,RIM); cc.lineTo(x+167,RIM+158); cc.quadraticCurveTo(x,RIM+176,x-167,RIM+158); cc.closePath(); };
  function panierFond(c,coul,pale=0){ const x=PX[coul]; if(pale>0) lueurMS(c,x,RIM-30,290,220,pale); c.fillStyle=COUL[coul][2]; c.beginPath(); c.ellipse(x,RIM,190,30,0,0,7); c.fill(); }
  function panierDevant(c,coul,l=0){ const x=PX[coul], [co,tr,,bo]=COUL[coul]; if(l>0){ c.save(); c.beginPath(); c.rect(x-300,RIM-16,600,400); c.clip(); haloMS(c,devantP(x),l,{ep:28}); c.restore(); }   /* le halo reste sous le bord : il ne teinte pas les jouets du panier */
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=7; c.beginPath(); devantP(x)(c); c.fill(); c.stroke();
    c.save(); c.beginPath(); devantP(x)(c); c.clip(); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=5; for(let y=RIM+40;y<RIM+180;y+=36){ c.beginPath(); c.moveTo(x-230,y); c.lineTo(x+230,y); c.stroke(); }
    for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(x+k*32,RIM); c.lineTo(x+k*27,RIM+180); c.stroke(); } c.restore();
    c.fillStyle=bo; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.roundRect(x-203,RIM-14,406,30,15); c.fill(); c.stroke(); }

  /* ---------- où est chaque jouet : par terre (désordre), en vol, dans son panier ---------- */
  const J=[{n:'camion',p:'rouge',sol:[1760,585],dx:-102,h:140,t:[tRouge1b-1.05,tRouge1b+.05]},
    {n:'balle',p:'rouge',sol:[1450,550],dx:2,dy:-42,h:170,t:[tBal2-.35,tBal2+.6]},
    {n:'bateau',p:'bleu',sol:[720,597],dx:-78,t:[tBleu1b-1.05,tBleu1b+.05]},
    {n:'chapeau',p:'rouge',sol:[980,550],dx:108,h:250,t:[tChap2-.3,tChap2+.65]},
    {n:'canard',p:'jaune',sol:[1220,590],dx:0,t:[tJaune1b-1.05,tJaune1b+.05]}];
  function etat(o,T){ const u=entreE(T,...o.t), [x0,y0]=o.sol, x1=PX[o.p]+o.dx;
    if(u<=0){ const w=luMS(T,tDes-.25,tDes+.9)*Math.sin((T-tDes)*11+o.sol[0])*.07; return {x:x0,y:y0,s:1,a:w,ou:'sol'}; }
    const y1=FOND_P+(o.dy||0);
    if(u>=1) return {x:x1,y:y1,s:SK,a:0,ou:'panier'};
    const [x,y]=volMA([x0,y0],[x1,y1],u,o.h||330);   /* sous la fenêtre : les jouets de droite sautent bas */ return {x,y,s:1+(SK-1)*douxE(u),a:0,ou:u>.8?'panier':'vol'}; }
  /* la lueur de chaque jouet, quand la voix le nomme */
  function lum(o,T){ let l=0;
    if(o.n==='camion') l=Math.max(luMS(T,tCam1-.3,tRouge1b+.6)*.85,luMS(T,tCam2-.3,tMemes-.4)*.85);
    if(o.n==='bateau') l=luMS(T,tBat1-.3,tBleu1b+.6)*.85;
    if(o.n==='canard') l=luMS(T,tCan1-.3,tJaune1b+.6)*.85;
    if(o.n==='balle') l=Math.max(luMS(T,tBal2-.35,tMemes-.4)*.85,luMS(T,tBalR-.3,tMais-.2)*.95);
    if(o.n==='chapeau') l=luMS(T,tChap2-.3,tMemes-.4)*.85;
    if(o.p==='rouge') l=Math.max(l,luMS(T,tTous-.3,tCoul2-.6)*.9);
    return l; }
  /* la balle bleue de la question : dans la main, puis dans le panier bleu */
  function balleQ(T){ if(T<q) return null; const z=douxE(entreE(T,tVoici-.4,tVoici+.1)); if(z<=0) return null;
    const u=T>=r?entreE(T,tVa-.25,tBleuR+.05):0, x1=PX.bleu+105;
    const l=T<r?luMS(T,tVoici-.2,tPiege-.3)*.75:Math.max(luMS(T,tMais-.2,tCoulR+.3)*.95,u>=1?luMS(T,tBleuR,tBleuR+1.6)*.7:0);
    if(u<=0) return {x:BQ[0],y:BQ[1]+RB,rr:RB*(.6+.4*z),z,l,ou:'main'};
    if(u>=1) return {x:x1,y:FOND_P,rr:75*SK,z:1,l,ou:'panier'};
    const [x,y]=volMA([BQ[0],BQ[1]+RB],[x1,FOND_P],u,240); return {x,y,rr:RB+(75*SK-RB)*douxE(u),z:1,l,ou:u>.8?'panier':'vol'}; }

  function dessiner(T){ K.debut('chambre');
    const R=T>=r, E=J.map(o=>etat(o,T)), B=balleQ(T);
    const jouet=(o,e)=>{ fond.save(); fond.translate(e.x,e.y); fond.rotate(e.a); fond.translate(-e.x,-e.y); DESS[o.n](fond,e.x,e.y,e.s,0); fond.restore(); };
    /* les lueurs d'abord, derrière tous les jouets du même plan : aucune ne teinte un jouet voisin */
    const HL={camion:[80,175,125],bateau:[110,170,160],canard:[75,150,120],balle:[75,142,142],chapeau:[70,165,110]};
    const lueurs=ou=>J.forEach((o,k)=>{ const e=E[k], l=lum(o,T); if(e.ou!==ou||l<=0) return; const [dy,rx,ry]=HL[o.n]; lueurMS(fond,e.x,e.y-dy*e.s,rx*e.s,ry*e.s,l); });
    /* les jouets par terre */
    lueurs('sol'); J.forEach((o,k)=>{ if(E[k].ou==='sol') jouet(o,E[k]); });
    /* les lueurs des paniers : quand la voix les nomme ; pâles et toutes pareilles pendant la question */
    const pale=T>=q&&!R?luMS(T,tMontre-.3)*.55:R?(1-douxE(entreE(T,r,r+.6)))*.55:0;
    const lp={rouge:0,bleu:0,jaune:0};
    if(T<ran){ lp.rouge=luMS(T,tR0-.3,K.fin('00-accroche')+.6)*.8; lp.bleu=luMS(T,tB0-.3,K.fin('00-accroche')+.6)*.8; lp.jaune=luMS(T,tJ0-.3,K.fin('00-accroche')+.6)*.8; }
    else if(T<reg){ lp.rouge=luMS(T,tPan1-.3,tRouge1b+1.2)*.8; lp.bleu=luMS(T,tPan1b-.3,tBleu1b+1.2)*.8; lp.jaune=luMS(T,tPan1c-.3,tJaune1b+1.2)*.8; }
    else if(T<q){ lp.rouge=Math.max(luMS(T,tRouge2-.3,tCam2-.3)*.8,luMS(T,tTous-.3,tCoul2-.6)*.8); }
    for(const p of ['bleu','jaune','rouge']) panierFond(fond,p,pale);
    /* les jouets rangés (et ceux qui finissent leur saut), entre le fond et le devant du panier */
    /* la balle rouge au fond, un peu plus haut : le camion et le chapeau devant elle */
    lueurs('panier'); if(B&&B.ou==='panier'&&B.l>0) lueurMS(fond,B.x,B.y-B.rr,B.rr*1.9,B.rr*1.9,B.l);
    for(const k of [1,0,2,3,4]) if(E[k].ou==='panier') jouet(J[k],E[k]);
    if(B&&B.ou==='panier') balle(fond,B.x,B.y,B.rr,'bleu',0);
    const halo=R?luMS(T,tBleuR-.35)*.95:0;
    for(const p of ['bleu','jaune','rouge']) panierDevant(fond,p,p==='bleu'?Math.max(halo,lp.bleu):lp[p]);
    /* les jouets en vol, devant tout */
    lueurs('vol'); J.forEach((o,k)=>{ if(E[k].ou==='vol') jouet(o,E[k]); });
    if(B&&B.ou!=='panier'){ fond.save(); fond.globalAlpha=B.z; balle(fond,B.x,B.y,B.rr,'bleu',B.l); fond.restore(); }
    if(T<acc+6) ceintureMS(fond,1060,200,.85);
    K.nuit(T); }

  miniMS(r-1.5,'Je range par <span style="color:#7048e8">couleur</span> !',{x:600,w:1300,y:14,fs:96,bas:822,px:600,pw:1300});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* « je réfléchis » LOCAL : la main reste loin du visage, sous la mâchoire et vers l'extérieur */
      g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; }; camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.18; dessiner(T);
      const B=balleQ(T), tient=B&&B.ou==='main';
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<ran) T<tDes-.6?g.ouvre():T<tRange0-.3?g.oups():T<tPan0-.3?g.reflechit():g.montre();
      else if(T<reg) g.montre();
      else if(T<q) T<tTous-.3?g.montre():T<tCoul2-.3?g.fier():g.montre();
      else if(tient) g.vers(...MAIN,'ouverte');
      else if(T<r) g.ouvre();
      else if(T<j) T<tBleuR-.2?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) tient?g.vers(...MAIN,'ouverte'):g.fier(); } });
  f.question.rebours=12; return f;
};
