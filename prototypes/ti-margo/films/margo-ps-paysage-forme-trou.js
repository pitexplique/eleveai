/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 17 : « Le jeu du docteur » (micro ps_forme_trou), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§16). Chaque pièce a sa place ; je regarde la forme du trou. Mot nouveau : le trou.
   La salle d'attente ; un grand plateau à trous (rond, carré, trois côtés), de grosses pièces à bouton dans un bac en dessous.
   Question : quelle pièce entre dans le trou à trois côtés ? → la pièce ROUGE, à gauche (il faut la tourner un peu) ; la bleue est carrée.
   12 s de silence. « Triangle » n'est jamais dit.
   ============================================================ */
FILMS['forme-trou']=function(outils){
  const DUR={'00-accroche':8.733,'01-rond':6.427,'02-carre':14.925,'03-question':11.107,'03b-reponse':11.181,'04-jeu':12.383};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,ron,car,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tJeu0=m0('jeu');
  const m1=m('01-rond'), tRond1=m1('rond'), tRonde1=m1('ronde'), tEntre1=m1('entre');
  const m2=m('02-carre'), tCarre2=m2('carre'), tRonde2=m2('ronde'), tOh=m2('Oh'), tPas=m2('pas'), tEss2=m2("J'essaie",2), tCarree2=m2('carree'), tEntre2=m2('entre'), tPlace=m2('place');
  const mq=m('03-question'), tTrouQ=mq('trou'), tDedans=mq('dedans');
  const mr=m('03b-reponse'), tRougeR=mr('rouge'), tTourne=mr('tourne'), tEntreR=mr('entre'), tBleueR=mr('bleue');
  const mj=m('04-jeu'), tBoites=mj('boites'), tCouv=mj('couvercle'), tChaque=mj('boite'), tBye=mj('bientot');

  function decor(c){ /* le mur de la salle d'attente */
    let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#e3fafc'); g.addColorStop(1,'#c5f6fa'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    c.fillStyle='#99e9f2'; c.fillRect(0,520,1920,26);
    /* deux images au mur : un soleil, un bateau */
    c.fillStyle='#fff'; c.strokeStyle='#0c8599'; c.lineWidth=8; c.beginPath(); c.roundRect(120,120,250,200,12); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(245,220,50,0,7); c.fill();
    c.strokeStyle='#ffd43b'; c.lineWidth=8; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(245+Math.cos(a)*64,220+Math.sin(a)*64); c.lineTo(245+Math.cos(a)*84,220+Math.sin(a)*84); c.stroke(); }
    c.fillStyle='#fff'; c.strokeStyle='#0c8599'; c.lineWidth=8; c.beginPath(); c.roundRect(1720,140,170,150,12); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(1760,240); c.lineTo(1850,240); c.lineTo(1835,262); c.lineTo(1775,262); c.closePath(); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(1805,170); c.lineTo(1805,232); c.lineTo(1850,232); c.closePath(); c.fill();
    /* les chaises de la salle d'attente, derrière Ti Margo */
    for(const x of [80,500]){ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(x,560,150,130,14); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(x-6,680,162,34,10); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(x+10,714,12,70); c.fillRect(x+128,714,12,70); }
    /* une plante, à droite */
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(1770,700); c.lineTo(1870,700); c.lineTo(1855,790); c.lineTo(1785,790); c.closePath(); c.fill();
    c.fillStyle='#2f9e44'; for(const [dx,dy,a] of [[-30,-60,-.5],[0,-90,0],[30,-60,.5],[-50,-20,-1],[50,-20,1]]){ c.save(); c.translate(1820+dx,700+dy); c.rotate(a); c.beginPath(); c.ellipse(0,0,22,58,0,0,7); c.fill(); c.restore(); }
    /* le sol */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#dee2e6'); g.addColorStop(1,'#ced4da'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(73,80,87,.18)'; c.lineWidth=4; for(let x=0;x<1920;x+=110){ c.beginPath(); c.moveTo(x,780); c.lineTo(x+(x-960)*.3,1080); c.stroke(); }
    c.fillStyle='#adb5bd'; c.fillRect(0,772,1920,12); }

  /* les formes : rond (R), carré (côté), trois côtés (côté, pointe en haut, centré au centre de gravité) */
  function trace(c,f,x,y,a,t){ c.save(); c.translate(x,y); c.rotate(a);
    if(f==='rond') c.arc(0,0,t,0,7);
    else if(f==='carre') c.roundRect(-t/2,-t/2,t,t,10);
    else { const h=t*Math.sqrt(3)/2; c.moveTo(0,-2*h/3); c.lineTo(t/2,h/3); c.lineTo(-t/2,h/3); c.closePath(); }
    c.restore(); }
  const T_=c=>(f,x,y,a,t)=>{ c.beginPath(); trace(c,f,x,y,a,t); };
  /* le plateau (debout sur la table, face à nous) */
  const PL=[650,110,1690,570];
  const HR=[860,340], HC=[1170,340], HT=[1480,372];
  const RON=100, CAR=200, TRI=262, JEU=14;
  function plateau(c){ ombrePS(c,1170,592,560,22,.3); c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(PL[0],PL[1],PL[2]-PL[0],PL[3]-PL[1],26); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.25)'; c.lineWidth=5; for(const y of [170,260,450,520]){ c.beginPath(); c.moveTo(PL[0]+30,y); c.bezierCurveTo(900,y-14,1400,y+14,PL[2]-30,y); c.stroke(); } }
  function trou(c,f,[x,y],t,l=0){ const p=T_(c); if(l>0) haloPS(c,cc=>trace(cc,f,x,y,0,t+JEU+18),l*.95);
    p(f,x,y,0,t+JEU); c.fillStyle='#5c3a1e'; c.fill(); c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=26; p(f,x+6,y+8,0,t+JEU); c.stroke(); c.restore(); }
  /* une grosse pièce à bouton ; z = l'ombre (posée au-dessus) */
  function piece(c,f,[x,y],a,t,co,{l=0,pale=false,haut=false}={}){ const p=T_(c);
    if(l>0) haloPS(c,cc=>trace(cc,f,x,y,a,t+26),l*.95,{pale});
    if(haut){ c.save(); c.fillStyle='rgba(40,30,20,.35)'; p(f,x+14,y+18,a,t); c.fill(); c.restore(); }
    p(f,x,y,a,t); c.fillStyle=co[0]; c.fill(); c.strokeStyle=co[1]; c.lineWidth=7; c.lineJoin='round'; c.stroke();
    c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(x-t*.18,y-t*.22,t*.14,t*.06,-.5,0,7); c.fill();
    c.fillStyle=co[1]; c.beginPath(); c.arc(x,y+3,24,0,7); c.fill(); c.fillStyle=co[0]; c.beginPath(); c.arc(x-3,y-3,20,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(x-9,y-9,6,0,7); c.fill(); }
  /* la table et le bac des pièces */
  function table(c){ ombrePS(c,1170,948,560,24,.3); c.fillStyle='#ffa94d'; c.strokeStyle='#c2570c'; c.lineWidth=6; c.lineJoin='round';
    for(const x of [720,1620]){ c.beginPath(); c.roundRect(x-18,900,36,46,8); c.fill(); c.stroke(); }
    c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(640,610,1060,300,24); c.fill(); c.stroke(); }
  const VERT=['#69db7c','#2b8a3e'], ORANGE=['#ffa94d','#d9480f'], JAUNE=['#ffd43b','#e67700'], ROUGE=['#ff6b6b','#c92a2a'], BLEU=['#4dabf7','#1864ab'];
  const lerp3=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return a.map((x,i)=>x+(b[i]-x)*v); };
  function traj(T,kf,d=.8){ let p=kf[0][1]; for(let i=1;i<kf.length;i++){ const [t,b,dd=d]=kf[i]; if(T<t-dd) return p; if(T<t) return lerp3(p,b,(T-(t-dd))/dd); p=b; } return p; }
  const BR=[820,760], BO=[1080,760], BC=[1340,760];

  /* le jeu : trois boîtes ouvertes vues d'en haut, et leurs couvercles */
  const BX=[[820,300,'rond',120,['#e7f5ff','#1c7ed6'],['#4dabf7','#1864ab']],[1170,300,'carre',220,['#fff9db','#f08c00'],['#ffd43b','#e67700']],[1500,300,'rond',90,['#ebfbee','#2f9e44'],['#69db7c','#2b8a3e']]];
  const CV0=[[1500,730],[820,730],[1170,730]];
  /* le jeu : une grande table vue d'en haut */
  function grandeTable(c){ ombrePS(c,1170,950,580,24,.3); c.fillStyle='#e9c48f'; c.strokeStyle='#a0703f'; c.lineWidth=8; c.beginPath(); c.roundRect(620,120,1100,800,30); c.fill(); c.stroke();
    c.strokeStyle='rgba(160,112,63,.25)'; c.lineWidth=5; for(let y=200;y<900;y+=110){ c.beginPath(); c.moveTo(640,y); c.lineTo(1700,y); c.stroke(); } }
  function dessiner(T){ K.debut(); const p=T_(fond);
    if(T>=jeu){ const z=entreE(T,tBoites-.7,tBoites), u=entreE(T,tChaque-.4,tChaque+.8), lC=luPS(T,tCouv-.1,tChaque-.4), lB=luPS(T,tChaque+.7);
      grandeTable(fond); fond.save(); fond.globalAlpha=z;
      BX.forEach(([x,y,f,t,cb],i)=>{ if(lB>0) haloPS(fond,cc=>trace(cc,f,x,y,0,t+34),lB*.9); p(f,x,y,0,t+14); fond.fillStyle=cb[1]; fond.fill(); p(f,x,y,0,t); fond.fillStyle=cb[0]; fond.fill(); });
      BX.forEach(([x,y,f,t,cb,cc],i)=>{ const [cx,cy]=lerp3(CV0[i],[x,y],u); if(lC>0) haloPS(fond,c2=>trace(c2,f,cx,cy,0,t+30),lC*.9);
        p(f,cx,cy,0,t+12); fond.fillStyle=cc[0]; fond.fill(); fond.strokeStyle=cc[1]; fond.lineWidth=7; fond.stroke(); fond.fillStyle=cc[1]; fond.beginPath(); fond.roundRect(cx-30,cy-10,60,20,10); fond.fill(); });
      fond.restore(); }
    else if(T>=q){ const enR=T>=r; table(fond); plateau(fond);
      trou(fond,'rond',HR,RON); trou(fond,'carre',HC,CAR); piece(fond,'rond',HR,0,RON,VERT); piece(fond,'carre',HC,0,CAR,JAUNE);
      trou(fond,'tri',HT,TRI,Math.max(luPS(T,tTrouQ-.2,tDedans+1.2),enR?luPS(T,tEntreR,tEntreR+1.6):0));
      const rot=enR?douxE(entreE(T,tTourne-.1,tTourne+.9)):0, u=enR?entreE(T,tTourne+.7,tEntreR):0;
      const pR=lerp3([980,780],HT,u); piece(fond,'carre',[1400,770],.3,210,BLEU,{l:enR?luPS(T,tBleueR-.2):0,pale:true});
      piece(fond,'tri',pR,.5*(1-rot),TRI-6,ROUGE,{l:enR?luPS(T,tRougeR-.2):0,haut:u>0&&u<1}); }
    else { table(fond); haloPS(fond,c=>c.roundRect(PL[0]-14,PL[1]-14,PL[2]-PL[0]+28,PL[3]-PL[1]+28,34),T<ron?luPS(T,tJeu0-.2,tJeu0+1.6)*.9:0,{ep:34}); plateau(fond); const en2=T>=car;
      /* le rond vert : du bac au trou rond ; l'orange : essaie le trou carré, puis revient ; le jaune : au trou carré */
      const pV=traj(T,[[0,BR],[tEntre1-.2,HR,1.6]]);
      const pO=traj(T,[[0,BO],[tRonde2+.3,HC,1.1],[tEss2+.6,BO,1]]);
      const wob=T>tOh-.2&&T<tPas+.5?Math.sin((T-tOh)*9)*6:0;
      const pJ=traj(T,[[0,BC],[tEntre2-.2,HC,1.6]]);
      trou(fond,'rond',HR,RON,T<car?luPS(T,tRond1-.2,tEntre1-.8):0); trou(fond,'carre',HC,CAR,en2?luPS(T,tCarre2-.2,tRonde2-.6):0); trou(fond,'tri',HT,TRI);
      const dedansV=T>=tEntre1-.2, dedansJ=T>=tEntre2-.2;
      const lV=T<car?Math.max(luPS(T,tRonde1-.2,tEntre1-1.6),luPS(T,tEntre1-.1,tEntre1+1.2)):luPS(T,tPlace-.6), lJ=en2?Math.max(luPS(T,tCarree2-.2,tEntre2-1.6),luPS(T,tEntre2-.1,tEntre2+1.2),luPS(T,tPlace-.6)):0;
      piece(fond,'rond',pV,0,RON,VERT,{l:lV,haut:!dedansV&&pV[1]<700});
      piece(fond,'tri',[1570,770],.35,190,ROUGE);
      piece(fond,'carre',pJ,0,CAR,JAUNE,{l:lJ,haut:!dedansJ&&pJ[1]<700});
      piece(fond,'rond',[pO[0]+wob,pO[1]],0,134,ORANGE,{l:en2?luPS(T,tRonde2-.2,tRonde2+1):0,haut:pO[1]<700});
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1790,960,.75); }
    K.nuit(T); }

  miniPS(tPlace+.2,'Chaque pièce<br>a sa <span style="color:#d9480f">place</span> !',{y:16,fs:70,x:760,w:820});
  const f=K.film({ titre:'Le jeu du docteur', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<ron) T>=tJeu0-.4?g.montre():g.ouvre();
      else if(T<car) T>=tRonde1-.3&&T<tEntre1?g.donne():(T>=tEntre1?g.fier():g.regarde());
      else if(T<q) (T>=tRonde2-.8&&T<tRonde2+.4)||(T>=tCarree2-.3&&T<tEntre2)?g.donne():(T>=tEntre2?g.fier():g.regarde());
      else if(T<r) T<K.fin('03-question')?(T<tDedans?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tTourne-.3&&T<tEntreR?g.donne():(T>=tEntreR&&T<tBleueR-.4?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
