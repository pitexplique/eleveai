/* MOYENNE SECTION 22 « Les cannes à pêche » (ms_longueur_comparer), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §5.
   Pour comparer deux longueurs, je mets les deux bouts au même départ : la canne verte, décalée, semble plus longue ;
   contre la caisse, c'est la rouge qui dépasse. Question : trois épuisettes debout, le manche au sol ;
   bleue (moyenne) à gauche, jaune (courte) au milieu, ORANGE (longue) à droite → l'orange. 12 s de silence. */
FILMS['longueur-comparer']=function(){
  const LR=900, LV=740, YR=850, YV=965, CAISSE=690;                /* longueurs des cannes ; leurs hauteurs sur le ponton ; le bord de la caisse */
  const EX=[840,1190,1540], EH=[520,350,690], EC=['#1c7ed6','#fab005','#f76707'], ESOL=960;
  const K=kitMS({'00-accroche':9.943,'01-decalees':11.008,'02-depart':15.323,'03-question':13.432,'03b-reponse':12.758,'04-jeu':16.4},
    {ponton:decorPonton,cabane:decorCabane,cuisine:decorCuisine},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,dec,dep]=K.t;
  const m0=K.m('00-accroche'), tLac=m0('lac'), tCannes0=m0('cannes'), tLaquelle0=m0('laquelle');
  const m1=K.m('01-decalees'), tDepasse1=m1('depasse'), tLongue1=m1('longue'), tLautre=m1('lautre'), tEndroit=m1('endroit');
  const m2=K.m('02-depart'), tPose=m2('pose'), tDepart2=m2('depart'), tDepasse2=m2('depasse'), tRouge2=m2('rouge',2), tVerte2=m2('verte'), tCourte2=m2('courte');
  const mq=K.m('03-question'), tEpuis=mq('epuisettes'), tTerre=mq('terre'), tLaquelleQ=mq('laquelle');
  const mr=K.m('03b-reponse'), tSol=mr('sol'), tOrange=mr('orange'), tLongueR=mr('longue'), tJaune=mr('jaune');
  const mj=K.m('04-jeu'), tCuill=mj('cuilleres'), tDepartJ=mj('depart'), tLongueJ=mj('longue'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function lac(c,h){ const g=c.createLinearGradient(0,0,0,h*.55); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#fff4e6'); c.fillStyle=g; c.fillRect(0,0,1920,h*.55);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(1500,h*.5,70,Math.PI,0); c.fill();
    c.fillStyle='#8ca5b8'; for(const [x,w,hh] of [[300,700,200],[1000,800,250],[1750,700,190]]){ c.beginPath(); c.moveTo(x-w/2,h*.55); c.lineTo(x,h*.55-hh); c.lineTo(x+w/2,h*.55); c.fill(); }
    const w=c.createLinearGradient(0,h*.55,0,h); w.addColorStop(0,'#74c0fc'); w.addColorStop(1,'#339af0'); c.fillStyle=w; c.fillRect(0,h*.55,1920,h*.45);
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; for(const [x,y] of [[200,h*.65],[700,h*.8],[1250,h*.68],[1700,h*.85]]){ c.beginPath(); c.moveTo(x-60,y); c.lineTo(x+60,y); c.stroke(); } }
  function planches(c,y0){ c.fillStyle='#c08552'; c.fillRect(0,y0,1920,1080-y0); c.strokeStyle='rgba(107,66,38,.55)'; c.lineWidth=5; for(let y=y0+50;y<1080;y+=62){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#8a5a2b'; c.fillRect(0,y0-14,1920,18); }
  function decorPonton(c){ lac(c,780); planches(c,780);
    /* la caisse en bois, contre laquelle on pose les bouts */
    c.save(); c.fillStyle='#a9744a'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(CAISSE-110,790,110,230,8); c.fill(); c.stroke();
    c.strokeStyle='rgba(107,66,38,.6)'; c.lineWidth=5; for(const y of [860,940]){ c.beginPath(); c.moveTo(CAISSE-104,y); c.lineTo(CAISSE-6,y); c.stroke(); } c.restore(); }
  function decorCabane(c){ lac(c,700); planches(c,960);
    c.save(); c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.fillRect(640,150,1220,820); c.strokeRect(640,150,1220,820);
    c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; for(let x=700;x<1860;x+=70){ c.beginPath(); c.moveTo(x,160); c.lineTo(x,960); c.stroke(); }
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(600,160); c.lineTo(1250,40); c.lineTo(1900,160); c.closePath(); c.fill(); c.restore(); }
  function decorCuisine(c){ chambreMS(c,{sol:640}); c.fillStyle='#fff'; c.fillRect(0,600,1920,40); }

  /* ---------- une canne à pêche couchée : x0 = le bout du manche, L = la longueur ---------- */
  function canne(c,x0,y,L,coul,{lm=0,lb=0,l=0}={}){ if(l>0){ lueurMS(c,x0+L/2,y,L*.58,46,l*.7); haloMS(c,cc=>cc.roundRect(x0-6,y-20,L+12,40,20),l*.9,{ep:16}); }
    if(lm>0) lueurMS(c,x0+10,y,60,60,lm); if(lb>0) lueurMS(c,x0+L,y,60,60,lb);
    c.save(); c.lineCap='round'; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x0,y-14,150,28,12); c.fill(); c.fillStyle='#e9b872'; c.beginPath(); c.roundRect(x0+12,y-11,110,22,9); c.fill();
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(x0+150,y-10); c.lineTo(x0+L,y-3); c.lineTo(x0+L,y+3); c.lineTo(x0+150,y+10); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+175,y+22,18,0,7); c.fill(); c.stroke(); for(const k of [.35,.6,.85]){ c.beginPath(); c.arc(x0+L*k,y-9,6,0,7); c.stroke(); } c.restore(); }
  /* une épuisette debout, le manche au sol en x */
  function epuisette(c,i,{l=0,pale=0}={}){ const x=EX[i], h=EH[i], k=EC[i], top=ESOL-h;
    if(pale>0) lueurMS(c,x,top+h/2,110,h*.6,pale); if(l>0){ lueurMS(c,x,top+h/2,120,h*.62,l*.8); haloMS(c,cc=>cc.roundRect(x-80,top-80,160,h+86,40),l*.9,{ep:18}); }
    c.save(); c.lineCap='round'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=22; c.beginPath(); c.moveTo(x,ESOL); c.lineTo(x,top+60); c.stroke(); c.strokeStyle=k; c.lineWidth=15; c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.ellipse(x,top,70,58,0,0,7); c.stroke(); c.save(); c.beginPath(); c.ellipse(x,top,66,54,0,0,7); c.clip(); c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=3;
    for(let d=-70;d<=70;d+=18){ c.beginPath(); c.moveTo(x+d,top-60); c.lineTo(x+d,top+60); c.stroke(); c.beginPath(); c.moveTo(x-70,top+d*.8); c.lineTo(x+70,top+d*.8); c.stroke(); } c.restore(); c.restore(); }
  function cuillere(c,x,h,l){ const yb=700; if(l>0){ lueurMS(c,x,yb-h/2,110,h*.6,l*.8); haloMS(c,cc=>cc.roundRect(x-62,yb-h,124,h,30),l*.9,{ep:16}); } c.save(); c.fillStyle='#b5793f'; c.strokeStyle='#6b4226'; c.lineWidth=6; c.beginPath(); c.roundRect(x-17,yb-h+120,34,h-120,14); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x,yb-h+80,58,84,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(x-14,yb-h+64,22,40,0,0,7); c.fill(); c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); const z=entreE(T,tCuill-.5,tCuill+.2), al=douxE(entreE(T,tDepartJ-.3,tDepartJ+.7));
      if(z>0){ dev.save(); dev.globalAlpha=z; cuillere(dev,1000,440,luMS(T,tLongueJ-.3,tBye)*.9); cuillere(dev,1280,340,0); dev.restore();
        if(al>0){ fond.save(); fond.globalAlpha=al*.9; fond.strokeStyle='#ffd43b'; fond.lineWidth=10; fond.setLineDash([20,14]); fond.beginPath(); fond.moveTo(880,702); fond.lineTo(1400,702); fond.stroke(); fond.restore(); } }
      K.nuit(T); return; }
    if(T<q){ K.debut('ponton');
      /* les cannes : décalées (la verte plus à droite), puis poussées contre la caisse */
      const u=douxE(entreE(T,tPose-.1,tDepart2+.2)), xr=720+(CAISSE-720)*u, xv=960+(CAISSE-960)*u;
      let lr=0, lv=0, lmr=0, lmv=0, lbr=0, lbv=0;
      if(T<dec) { lr=lv=luMS(T,tCannes0-.3,tLaquelle0+1)*.5; }
      else if(T<dep){ lbv=luMS(T,tDepasse1-.3,tLongue1+1)*1; lmr=lmv=luMS(T,tLautre-.3)*1; }
      else { lmr=lmv=luMS(T,tDepart2-.4,tDepasse2-.6)*.9; lbr=luMS(T,tDepasse2-.3,tVerte2-.3)*1; lr=luMS(T,tRouge2-.3,tVerte2-.3)*.9; lv=luMS(T,tVerte2-.3)*.9; }
      canne(fond,xr,YR,LR,'#e03131',{l:lr,lm:lmr,lb:lbr}); canne(fond,xv,YV,LV,'#2f9e44',{l:lv,lm:lmv,lb:lbv});
      if(T>=dep){ const v=luMS(T,tDepasse2-.3,tVerte2-.3); if(v>0){ fond.save(); fond.globalAlpha=v; fond.setLineDash([16,12]); fond.strokeStyle='#fff'; fond.lineWidth=7; fond.beginPath(); fond.moveTo(CAISSE+LV,YV+30); fond.lineTo(CAISSE+LV,YR-40); fond.stroke(); fond.restore(); } }
      if(T<acc+4) ceintureMS(fond,1300,700,.7);
      K.nuit(T); return; }
    K.debut('cabane'); const R=T>=r;
    if(R){ const v=luMS(T,tSol-.3,tOrange-.4); if(v>0){ fond.save(); fond.globalAlpha=v; fond.strokeStyle='#ffd43b'; fond.lineWidth=14; fond.shadowColor='#ffc400'; fond.shadowBlur=30; fond.beginPath(); fond.moveTo(720,ESOL+4); fond.lineTo(1660,ESOL+4); fond.stroke(); fond.restore(); } }
    for(let i=0;i<3;i++){ let l=0, pale=!R?luMS(T,tLaquelleQ-.4)*.55:0; if(R&&i===2) l=luMS(T,tOrange-.3)*1; if(R&&i===1) l=luMS(T,tJaune-.3)*.9; epuisette(fond,i,{l,pale}); }
    if(!R){ const v=luMS(T,tTerre-.3,tLaquelleQ-.3); if(v>0){ fond.save(); fond.globalAlpha=v*.8; fond.strokeStyle='#ffd43b'; fond.lineWidth=12; fond.beginPath(); fond.moveTo(720,ESOL+4); fond.lineTo(1660,ESOL+4); fond.stroke(); fond.restore(); } }
    K.nuit(T); }

  miniMS(tRouge2+.5,'<span style="color:#e8590c">Au même départ</span>, je vois !',{x:560,w:1320,y:24,fs:90,bas:830,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<dec) T<tCannes0-.3?g.ouvre():(T<tLaquelle0-.3?g.montre():g.reflechit());
      else if(T<dep) T<tLautre-.3?g.montre():g.reflechit();
      else if(T<q) T<tDepasse2-.3?g.montre():(T<tRouge2-.3?g.regarde():g.fier());
      else if(T<r) T<tLaquelleQ-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tOrange-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
