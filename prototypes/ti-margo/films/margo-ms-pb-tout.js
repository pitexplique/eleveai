/* MOYENNE SECTION, SHORT 26 « Les camions de pompiers » (ms_pb_tout), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §1.
   La caserne : deux camions garés, un rentre, puis un autre → deux, trois, quatre. Question : trois garés, trois autres rentrent ;
   cartes à points verte (5) à gauche, orange (4) au milieu, VIOLETTE (6) à droite → la violette. 12 s de silence. */
FILMS['pb-tout']=function(outils){
  const YA=440, YB=720, XA=[280,800], QA=420, QB=650, XQ=[200,540,880], WQ=290, CX=[200,540,880], CY=900, CS=190;
  const DUR={'00-accroche':20.137,'01-question':11.95,'01b-reponse':18.179,'02-jeu':14.289};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCaserne=m0('caserne'), tDeux=m0('deux',1), tGares=m0('gares'), tRentre=m0('rentre'), tE1=m0('encore',1), tDeux2=m0('deux',2),
    tE2=m0('encore',2), tTrois=m0('trois'), tE3=m0('encore',3), tQuatre=m0('quatre',1), tTout=m0('tout');
  const mq=m('01-question'), tTroisQ=mq('trois',1), tTrois2Q=mq('trois',2), tRentrent=mq('rentrent'), tCombien=mq('combien'), tCarte=mq('carte');
  const mr=m('01b-reponse'), tTroisR=mr('trois'), E=[mr('encore',1),mr('encore',2),mr('encore',3)], tSix=mr('six',1), tToutR=mr('tout'), tViolette=mr('violette');
  const mj=m('02-jeu'), tPose=mj('pose'), tAjoute=mj('ajoute'), tCombienJ=mj('combien'), tBye=mj('bientot');

  function decor(c){ /* la caserne : le ciel, la façade rouge, la grande porte ouverte, la cour devant */
    const g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,400);
    c.fillStyle='#c92a2a'; c.fillRect(0,160,1080,800); c.fillStyle='rgba(0,0,0,.12)'; for(let y=200;y<980;y+=40) for(let x=(y/40)%2*40;x<1080;x+=80) c.fillRect(x,y,76,4);
    c.fillStyle='#862e2e'; c.fillRect(0,150,1080,30);
    /* l'intérieur : sol gris, places marquées */
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(30,250,1020,670,[30,30,0,0]); c.fill(); c.fillStyle='#868e96'; c.fillRect(30,840,1020,80);
    c.fillStyle='#5c636a'; c.fillRect(30,250,1020,50);
    c.strokeStyle='#adb5bd'; c.lineWidth=14; c.beginPath(); c.roundRect(30,250,1020,670,[30,30,0,0]); c.stroke();
    /* la cour */
    const s=c.createLinearGradient(0,920,0,1920); s.addColorStop(0,'#adb5bd'); s.addColorStop(1,'#868e96'); c.fillStyle=s; c.fillRect(0,920,1080,1000);
    c.fillStyle='#fff'; for(let x=40;x<1080;x+=180) c.fillRect(x,1300,100,16); }
  /* un camion de pompiers de profil, cabine à gauche : (x, y) = le milieu, w = sa longueur ; l = la lueur ; roule = il roule */
  function camion(c,x,y,w,{l=0,roule=0}={}){ const s=w/300; if(l>0) lueurMS(c,x,y,w*.72,w*.5,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#5c0f0f'; c.lineWidth=5;
    ombreMS(c,0,82,150,14,.35);
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-110,-70,250,130,14); c.fill(); c.stroke();          /* la caisse */
    c.beginPath(); c.moveTo(-150,60); c.lineTo(-150,-30); c.quadraticCurveTo(-148,-82,-100,-82); c.lineTo(-60,-82); c.lineTo(-60,60); c.closePath(); c.fill(); c.stroke();   /* la cabine */
    c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(-138,-18); c.quadraticCurveTo(-136,-68,-100,-70); c.lineTo(-74,-70); c.lineTo(-74,-18); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-100,14,226,12); c.fillStyle='#ced4da'; for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(-40+k*44,-50,34,44,6); c.fill(); c.stroke(); }
    /* l'échelle sur le toit, le gyrophare */
    c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(-90,-86); c.lineTo(150,-86); c.moveTo(-90,-102); c.lineTo(150,-102); c.stroke(); c.lineWidth=5; for(let k=-80;k<=150;k+=28){ c.beginPath(); c.moveTo(k,-86); c.lineTo(k,-102); c.stroke(); }
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d73'; c.lineWidth=4; c.beginPath(); c.roundRect(-112,-100,26,18,6); c.fill(); c.stroke();
    for(const a of [-100,90]){ c.fillStyle='#212529'; c.beginPath(); c.arc(a,62,30,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(a,62,12,0,7); c.fill();
      if(roule){ c.strokeStyle='#495057'; c.lineWidth=4; const b=roule*6; c.beginPath(); c.moveTo(a+Math.cos(b)*12,62+Math.sin(b)*12); c.lineTo(a+Math.cos(b)*26,62+Math.sin(b)*26); c.stroke(); } }
    c.restore(); }
  /* un camion qui rentre : de la droite (hors de l'écran) à sa place, entre a et b */
  /* un camion qui rentre : il arrive par la route (dans la cour, devant la façade), puis monte à sa place par la grande porte ouverte, entre a et b */
  const ROUTE=985;
  function rentre(c,x,y,w,T,a,b,l){ if(T<a) return; const m=a+(b-a)*.62, u=douxE(entreE(T,a,m)), v=douxE(entreE(T,m,b)), px=1300+(x-1300)*u, py=ROUTE+(y-ROUTE)*v; camion(c,px,py,w,{l,roule:v<1?T*3:0}); }
  function fondPorte(c){ /* le jeu : une porte d'entrée, un paillasson */ c.fillStyle='#fff3bf'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(250,176,5,.12)'; for(let x=30;x<1080;x+=120) c.fillRect(x,0,60,1300);
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d73'; c.lineWidth=8; c.beginPath(); c.roundRect(310,300,460,700,[20,20,0,0]); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(700,660,18,0,7); c.fill();
    const g=c.createLinearGradient(0,1000,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1000,1080,920); c.fillStyle='#fff'; c.fillRect(0,984,1080,20); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ fondPorte(fond); const l=luMS(T,tCombienJ-.3,tBye)*.6;
      const P=[[150,1010],[390,1010],[690,1010],[930,1010]];
      P.forEach(([x,y],k)=>{ const a=k<2?tPose-.4+k*.3:tAjoute-.3+(k-2)*.3; const u=entreE(T,a,a+.6); if(u<=0) return;
        const [px,py]=k<2?[x,y]:volMA([1150,700],[x,y],u,120); if(l>0) lueurMS(fond,px,py-10,150,100,l); fond.save(); if(k<2) fond.globalAlpha=u; chaussureMA(fond,px,py,1.5,k%2?'#f06595':'#4dabf7'); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ /* deux garés, puis un, puis un autre */
      const lg=Math.max(luMS(T,tDeux-.3,tRentre-.3)*.7,luMS(T,tDeux2-.3,tE2-.3)*.9,luMS(T,tTout-.4)*.7);
      for(const x of XA) camion(fond,x,YA,380,{l:lg});
      rentre(fond,XA[0],YB,380,T,tRentre-.7,tRentre+.9,Math.max(luMS(T,tE2-.3,tE3-.3)*.9,luMS(T,tTout-.4)*.7));
      rentre(fond,XA[1],YB,380,T,tE1-.5,tE1+1.1,Math.max(luMS(T,tE3-.3,tTout-.4)*.9,luMS(T,tTout-.4)*.7));
      if(T<tCaserne+1.5) ceintureMS(fond,540,960,.7);
      K.nuit(T); return; }
    const R=T>=r;
    /* trois garés ; trois autres rentrent, l'un après l'autre */
    const lg=!R?luMS(T,tTroisQ-.3,tTrois2Q-.3)*.8:Math.max(luMS(T,tTroisR-.3,E[0]-.3)*.9,luMS(T,tToutR-.4)*.7);
    for(const x of XQ) camion(fond,x,QA,WQ,{l:lg});   /* relecture 4 : un peu plus petits, ≥ 18 px du cadre du garage */
    XQ.forEach((x,k)=>{ const a=tRentrent-.9+k*.7, l=!R?luMS(T,tTrois2Q-.3,tCombien)*.7:Math.max(luMS(T,E[k]-.3,(E[k+1]||tToutR)-.4)*.9,luMS(T,tToutR-.4)*.7);
      rentre(fond,x,QB,WQ,T,a,a+1.3,l); });
    for(const k of [0,1,2]) if(R&&T>=E[k]-.2&&T<E[k]+1) mainMA(dev,XQ[k]+40,QB-20,1,1);
    [['vert',5],['orange',4],['violet',6]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===2?luMS(T,tViolette-.3):0;
      const zc=R?1:entreE(T,tRentrent+1.85,tRentrent+2.35); if(zc<=0) return; fond.save(); fond.globalAlpha=zc;   /* les cartes arrivent quand les camions sont rentrés */
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); fond.restore(); });
    K.nuit(T); }

  miniMSv(tTout+.6,'Combien <span style="color:#e8590c">en tout</span> ?',{y:935,fs:84,x:90,w:900});
  const f=K.film({ titre:'Les camions de pompiers', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tRentre-.3?g.montre():(T<tDeux2-.3?g.regarde():g.fier());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tViolette-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
