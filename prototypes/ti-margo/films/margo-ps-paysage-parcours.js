/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 25 : « Le chemin de l'école » (micro ps_espace_parcours), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§25, numéro 25). Sur un chemin, les lieux viennent toujours dans le même ordre.
   Mot nouveau : d'abord. Aucun nombre dit ni montré (on ne dit pas « trois »).
   Le village, un seul chemin de gauche à droite : le grand arbre, la fontaine, l'école à la porte bleue. Ti Margo marche (plus petit, taille 0,72).
   Question : Ti Margo revenu au début ; un nuage doux cache la suite, deux images posées dessus
   → la FONTAINE, à gauche (la bonne) ; l'école, à droite (elle vient à la fin). 12 s de silence.
   ============================================================ */
FILMS['parcours']=function(outils){
  const DUR={'00-accroche':6.774,'01-marcher':10.498,'02-ordre':8.24,'03-question':13.894,'03b-reponse':10.083,'04-jeu':15.445};
  const YC=880, XA=760, XF=1210, XE=1665;            /* le bord haut du chemin ; l'arbre, la fontaine, l'école */
  const P0=250, P1=560, P2=870, P3=1520, TL=.72;   /* P3 : devant la porte, loin du bassin (~30 px) */      /* les arrêts de Ti Margo ; sa taille sur le chemin */
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,mar,ord,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tChemin0=m0('chemin');
  const m1=m('01-marcher'), tArbre1=m1('arbre'), tApres1=m1('apres'), tFont1=m1('fontaine'), tEt1=m1('et'), tEcole1=m1('lecole');
  const m2=m('02-ordre'), tArbre2=m2('arbre'), tFont2=m2('fontaine'), tEcole2=m2('lecole'), tTouj=m2('toujours');
  const mq=m('03-question'), tArbreQ=mq('arbre'), tApresQ=mq('apres'), tFontQ=mq('fontaine'), tEcoleQ=mq('lecole'), tMontre=mq('montre');
  const mr=m('03b-reponse'), tApresR=mr('apres'), tFontR=mr('fontaine'), tEtR=mr('et'), tEcoleR=mr('lecole'), tVoila=mr('voila');
  const mj=m('04-jeu'), tLit=mj('lit'), tAbord=mj('dabord'), tApresJ=mj('apres'), tBye=mj('bientot');

  function decor(c){ /* le village vu d'un peu haut : le ciel, les collines, les petites maisons au loin, l'herbe, le chemin */
    let g=c.createLinearGradient(0,0,0,600); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,640);
    nuagePS(c,320,110,.8); nuagePS(c,1180,80,.6);
    c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(0,600); c.quadraticCurveTo(480,430,960,560); c.quadraticCurveTo(1440,450,1920,580); c.lineTo(1920,700); c.lineTo(0,700); c.closePath(); c.fill();
    for(const [x,y,co] of [[120,620,'#ffc9c9'],[330,600,'#ffec99'],[1000,610,'#d0ebff'],[1300,590,'#ffd8a8']]){ c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.fillRect(x-40,y-50,80,60); c.strokeRect(x-40,y-50,80,60);
      c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x-52,y-50); c.lineTo(x,y-88); c.lineTo(x+52,y-50); c.closePath(); c.fill(); }
    g=c.createLinearGradient(0,640,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,640,1920,440);
    /* le chemin clair, de gauche à droite */
    c.fillStyle='#f3d9b1'; c.strokeStyle='#d9b88a'; c.lineWidth=6; c.beginPath(); c.moveTo(0,YC+10); c.quadraticCurveTo(960,YC-14,1920,YC+4); c.lineTo(1920,1010); c.quadraticCurveTo(960,1030,0,1000); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(190,150,100,.35)'; for(const [x,y] of [[200,960],[520,930],[880,975],[1180,935],[1500,965],[1780,930]]){ c.beginPath(); c.ellipse(x,y,22,9,0,0,7); c.fill(); } }

  /* le grand arbre ; la fontaine ; l'école (porte : 0 fermée → 1 ouverte) ; l = lumière */
  function arbre(c,x,l=0,s=1,y=YC){ c.save(); c.translate(x,y); c.scale(s,s); lueurPS(c,0,-430,300,360,l);
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.moveTo(-40,0); c.lineTo(-30,-330); c.lineTo(30,-330); c.lineTo(40,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=7; for(const [a,b,r] of [[-120,-420,140],[120,-420,140],[0,-560,170],[-60,-360,120],[70,-350,120]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#40c057'; for(const [a,b,r] of [[-120,-420,128],[120,-420,128],[0,-560,158],[-60,-360,108],[70,-350,108]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.arc(-50,-600,70,0,7); c.fill(); c.restore(); }
  function fontaine(c,x,l=0,s=1,y=YC,T=0){ c.save(); c.translate(x,y); c.scale(s,s); lueurPS(c,0,-170,260,230,l); c.lineJoin='round';
    c.strokeStyle='#74c0fc'; c.lineWidth=10; c.lineCap='round'; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(0,-300); c.quadraticCurveTo(sx*90,-380,sx*140,-140); c.stroke(); }
    c.fillStyle='#a5d8ff'; for(let k=0;k<5;k++){ const u=((T*1.4+k/5)%1); c.beginPath(); c.arc(-140+280*(k%2),-140+40*u,7,0,7); c.fill(); }
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(-26,-300,52,200,10); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,-300,70,22,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-180,-120); c.lineTo(180,-120); c.lineTo(160,0); c.lineTo(-160,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(0,-120,172,26,0,0,7); c.fill(); c.strokeStyle='#868e96'; c.stroke(); c.lineCap='butt'; c.restore(); }
  function ecole(c,x,l=0,porte=0,s=1,y=YC){ c.save(); c.translate(x,y); c.scale(s,s); lueurPS(c,0,-320,300,340,l); c.lineJoin='round';
    c.fillStyle='#fff3bf'; c.strokeStyle='#e8a400'; c.lineWidth=7; c.beginPath(); c.rect(-200,-470,400,470); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.beginPath(); c.moveTo(-235,-470); c.lineTo(0,-640); c.lineTo(235,-470); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(0,-540,38,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-540); c.lineTo(0,-565); c.moveTo(0,-540); c.lineTo(18,-540); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#1864ab'; for(const [a,b] of [[-150,-400],[70,-400],[-150,-250],[70,-250]]){ c.beginPath(); c.rect(a,b,80,80); c.fill(); c.stroke(); c.beginPath(); c.moveTo(a+40,b); c.lineTo(a+40,b+80); c.moveTo(a,b+40); c.lineTo(a+80,b+40); c.stroke(); }
    c.fillStyle='#343a40'; c.fillRect(-60,-200,120,200);                            /* l'intérieur, sombre */
    const w=120*(1-.8*douxE(porte)); c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(-60,-200,w,200,[12,12,0,0]); c.fill(); c.stroke();
    if(porte<.5){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-60+w-22,-100,10,0,7); c.fill(); }
    c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(150,-470); c.lineTo(150,-700); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(150,-700); c.lineTo(230,-675); c.lineTo(150,-650); c.closePath(); c.fill(); c.restore(); }
  /* le nuage doux qui cache la suite du chemin (z : 0 → 1) */
  function nuage(c,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.shadowColor='rgba(80,100,140,.25)'; c.shadowBlur=40; c.fillStyle='#f8f9fa';
    /* un corps plein (rien ne transparaît : ni l'école ni la fontaine), des bosses ; bord gauche ≥ 1020, loin du feuillage de l'arbre */
    c.beginPath(); c.roundRect(1080,150,800,750,140); c.fill();  /* droite à 1880 : tout le nuage dans le cadre */
    for(const [a,b,r] of [[1120,280,95],[1125,500,85],[1110,770,95],[1120,870,80],[1320,160,110],[1620,150,120],[1760,170,100],[1350,890,70],[1650,890,70]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
    c.shadowBlur=0; c.restore(); }
  /* une image posée sur le nuage : 0 la fontaine, 1 l'école */
  function image(c,i,z,l,pale,T){ if(z<=0) return; const x=[1265,1665][i], y0=210, w=360, h=420;  /* 1085 → 1845, sur le nuage */ c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,h,30),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,h,30); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,h-8,26); c.clip(); c.fillStyle='#e7f5ff'; c.fillRect(x-w/2,y0,w,h); c.fillStyle='#8ce99a'; c.fillRect(x-w/2,y0+h-90,w,90);
    if(i===0) fontaine(c,x,0,.85,y0+h-50,T); else ecole(c,x,0,0,.5,y0+h-40); c.restore(); c.restore(); }
  /* le jeu : le couloir, la porte, le tapis, le lit */
  function couloir(c,T){ c.fillStyle='#fff9db'; c.fillRect(0,0,1920,800); c.fillStyle='rgba(250,176,5,.12)'; for(let x=0;x<1920;x+=110) c.fillRect(x,0,50,800);
    const g=c.createLinearGradient(0,800,0,1080); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); c.fillStyle=g; c.fillRect(0,800,1920,280); c.fillStyle='#fff'; c.fillRect(0,790,1920,14);
    const z=k=>entreE(T,jeu+.3+k*.3,jeu+.9+k*.3);
    c.save(); c.globalAlpha=z(0); lueurPS(c,810,520,200,320,luPS(T,tAbord-.2,tAbord+1.4)); c.fillStyle='#a0641e'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(680,250,260,550,[16,16,0,0]); c.fill(); c.stroke();  /* 680 : loin de la queue de Ti Margo */
      c.strokeStyle='rgba(92,58,30,.5)'; c.lineWidth=6; c.strokeRect(720,300,180,200); c.strokeRect(720,540,180,200); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(900,540,16,0,7); c.fill(); c.restore();
    c.save(); c.globalAlpha=z(1); lueurPS(c,1170,900,280,90,luPS(T,tApresJ-.2,tApresJ+1.4)); c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=7; c.beginPath(); c.moveTo(960,950); c.lineTo(1380,950); c.lineTo(1330,850); c.lineTo(1010,850); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#fcc2d7'; c.lineWidth=8; c.beginPath(); c.moveTo(1000,900); c.lineTo(1340,900); c.stroke(); c.restore();
    c.save(); c.globalAlpha=z(2); lueurPS(c,1650,640,290,220,luPS(T,tLit-.2,tLit+1.4)); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(1430,430,60,400,10); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(1830,600,50,230,10); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(1480,620,360,90,16); c.fill(); c.stroke();
      c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(1580,600,242,140,18); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.beginPath(); c.ellipse(1548,588,48,32,0,0,7);  /* oreiller posé sur le matelas */ c.fill(); c.stroke(); c.restore(); }

  /* où est Ti Margo ? [instant de départ, d'arrivée, x de départ, x d'arrivée] */
  const TRAJ=[[mar+.2,tArbre1,P0,P1],[tApres1-.1,tFont1,P1,P2],[tEt1-.2,tEcole1,P2,P3],[tApresR-.7,tFontR,P0,P2],[tEtR-.4,tEcoleR,P2,P3]];
  function ouEst(T){ if(T<mar) return [P0,false]; if(T>=ord&&T<q) return [P3,false]; if(T>=q&&T<r) return [P0,false]; if(T>=jeu) return [300,false];
    let x=P0, va=false; for(const [t0,t1,x0,x1] of TRAJ){ if((T>=r)!==(t0>=r)) continue; if(T>=t1) x=x1; else if(T>=t0){ x=x0+(x1-x0)*douxE(entreE(T,t0,t1)); va=true; break; } else break; } return [x,va]; }

  function dessiner(T){ K.debut();
    if(T>=jeu){ couloir(fond,T); K.nuit(T); return; }
    const enQ=T>=q&&T<r, enR=T>=r;
    const lA=T<q?Math.max(luPS(T,tArbre1-.3,tArbre1+1.8),luPS(T,tArbre2-.2,tArbre2+1.4),luPS(T,tTouj-.3)*.7):(enQ?luPS(T,tArbreQ-.3,tArbreQ+1.6):0);
    const lF=T<q?Math.max(luPS(T,tFont1-.3,tFont1+1.8),luPS(T,tFont2-.2,tFont2+1.4),luPS(T,tTouj-.3)*.7):(enR?luPS(T,tFontR-.3,tEtR):0);
    const lE=T<q?Math.max(luPS(T,tEcole1-.3,tEcole1+1.8),luPS(T,tEcole2-.2,tEcole2+1.4),luPS(T,tTouj-.3)*.7):(enR?luPS(T,tEcoleR-.3):0);
    const porte=T<q?(T>=mar?entreE(T,tEcole1-.2,tEcole1+.8):0):(enR?entreE(T,tEcoleR-.1,tEcoleR+.9):0);
    arbre(fond,XA,lA); fontaine(fond,XF,lF,1,YC,T); ecole(fond,XE,lE,porte);
    if(T>=q){ const zn=enR?1-entreE(T,tApresR-.5,tApresR+.6):1;
      nuage(fond,zn);
      const zi=enR?zn:entreE(T,q+.3,q+1);
      const li=enR?[luPS(T,r+.1,tApresR+.2),0]:[luPS(T,tFontQ-.2,tFontQ+.9)*.55,luPS(T,tEcoleQ-.2,tEcoleQ+.9)*.55];
      [0,1].forEach(i=>image(fond,i,zi,li[i],false,T)); }
    else if(T<acc+3.5) ceinturePS(fond,1250,1010,.6);
    K.nuit(T); }

  miniPS(tTouj+.4,'<span style="color:#1971c2">D\'abord</span>… après…<br>à la fin !',{y:24,fs:70,x:30,w:560});
  const f=K.film({ titre:'Le chemin de l\'école', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); const [x,va]=window.MINI?[P3,false]:ouEst(T);
      scene.x=X_PS(x); scene.taille=T>=jeu?1:TL; scene.ry=va?1.25:.2;
      if(va){ marcher(T,P); return; }
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<mar) T>=tChemin0-.5?g.montre():g.ouvre();
      else if(T<ord) T>=tEcole1-.2?g.fier():g.regarde();
      else if(T<q) T>=tTouj-.3?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tEcoleR-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
