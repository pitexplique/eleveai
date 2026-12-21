/* MOYENNE SECTION 18 « Le marchand de glaces » (ms_rang_premier_dernier), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §1.
   Le premier est tout devant, le dernier tout au bout ; derrière le dernier, il n'y a personne.
   Cinq copains en file devant le camion de glaces (tournés vers la gauche) ; le rouge est servi et s'en va, la file avance.
   Question : la file du bus, tournée vers la DROITE ; bonnet violet (au bout) à gauche, bleu au milieu, orange (près de la porte) à droite
   → le violet. 12 s de silence. */
FILMS['premier-dernier']=function(){
  const FX=[1090,1250,1410,1570,1730], FY=930, FS=1, COUL=['#e03131','#fab005','#1c7ed6','#f76707','#2f9e44'];   /* la file des glaces */
  const BX=[750,895,1040,1185,1330], BY=930, BS=.9, BON=['#7950f2','#e03131','#1c7ed6','#fab005','#f76707'], MAN=['#d8c3a5','#adb5bd','#c9a77c','#a9b4c2','#d6b48a'];
  const CH=[0,2,4], PORTE=1500;                                                       /* les trois choix ; l'entrée du bus */
  const K=kitMS({'00-accroche':11.412,'01-premier':11.39,'02-dernier':11.231,'03-avance':15.86,'04-question':12.927,'04b-reponse':16.133,'05-jeu':15.035},
    {place:decorPlace,bus:decorBus,chambre:decorChambre},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,prem,dern,av]=K.t;
  const m0=K.m('00-accroche'), tMarchand=m0('marchand'), tFile0=m0('file'), tChacun=m0('chacun');
  const m1=K.m('01-premier'), tDevant=m1('devant'), tRouge1=m1('rouge'), tServi=m1('servi');
  const m2=K.m('02-dernier'), tBout2=m2('bout'), tVert2=m2('vert'), tDerriere2=m2('derriere'), tPers2=m2('personne');
  const m3=K.m('03-avance'), tGlace3=m3('glace'), tVa=m3('va'), tAvance=m3('avance'), tJaune3=m3('jaune'), tDernier3=m3('dernier'), tVert3=m3('vert');
  const mq=K.m('04-question'), tBus=mq('bus',1), tPorte=mq('porte'), tDernierQ=mq('dernier'), tMontre=mq('montrele');
  const mr=K.m('04b-reponse'), tPorteR=mr('porte'), tOrange=mr('orange'), tDernierR=mr('dernier'), tViolet=mr('violet'), tPersR=mr('personne');
  const mj=K.m('05-jeu'), tDoudous=mj('doudous'), tPorteJ=mj('porte'), tPremJ=mj('premier'), tDernJ=mj('dernier'), tBye=mj('bientot');
  const tMonte=K.fin('04b-reponse')-.4;                                                /* les enfants montent dans le bus */

  /* ---------- décors ---------- */
  function ciel(c,h,a='#74c0fc',b='#d0ebff'){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); c.fillStyle=g; c.fillRect(0,0,1920,h); }
  function sol(c,y,a,b){ const g=c.createLinearGradient(0,y,0,1080); g.addColorStop(0,a); g.addColorStop(1,b); c.fillStyle=g; c.fillRect(0,y,1920,1080-y); }
  function arbre(c,x,y,s){ c.fillStyle='#8d5524'; c.fillRect(x-14*s,y-150*s,28*s,150*s); c.fillStyle='#40c057'; for(const [a,b,rr] of [[0,-190,78],[-56,-150,58],[56,-150,58]]){ c.beginPath(); c.arc(x+a*s,y+b*s,rr*s,0,7); c.fill(); } }
  function camion(c){ c.save(); c.translate(600,470); c.scale(.88,.88); c.translate(-420,-470); c.lineJoin='round';
    /* la caisse rose et blanche, la vitre de service, le store rayé, le cornet géant sur le toit */
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(420,470,470,390,30); c.fill(); c.stroke();
    c.fillStyle='#faa2c1'; c.beginPath(); c.roundRect(424,760,462,96,[0,0,26,26]); c.fill();
    c.fillStyle='#c5f6fa'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(480,540,350,190,14); c.fill(); c.stroke();
    for(let k=0;k<7;k++){ c.fillStyle=k%2?'#fff':'#f06595'; c.beginPath(); c.moveTo(468+k*54,520); c.lineTo(522+k*54,520); c.lineTo(522+k*54,560); c.quadraticCurveTo(495+k*54,580,468+k*54,560); c.closePath(); c.fill(); }
    c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(464,520); c.lineTo(846,520); c.stroke();
    c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(470,722,370,22,6); c.fill(); c.stroke();
    glaceMS(c,655,380,2.1);
    for(const x of [520,790]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x,872,52,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x,872,22,0,7); c.fill(); } c.restore(); }
  function marchand(c){ c.save(); c.translate(600,470); c.scale(.88,.88); c.translate(-420,-470); c.beginPath(); c.rect(483,575,344,152); c.clip(); personneMS(c,650,880,.62,{coul:'#fff',coupe:'court',chev:'#343a40',peau:'#c68642'});
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(615,602,70,40,10); c.fill(); c.stroke(); c.restore(); }
  function decorPlace(c){ ciel(c,560); nuageMS(c,1250,120,.7); nuageMS(c,1620,245,.5);   /* (relecture 4) le petit nuage sous la phrase de la miniature */ c.fillStyle='#ffe066'; c.beginPath(); c.arc(980,110,56,0,7); c.fill();
    arbre(c,1100,560,1); arbre(c,1500,560,.9); arbre(c,1766,560,1.05);   /* relecture 6 : loin du bord droit */
    sol(c,560,'#f3d9b1','#e2bd8a'); c.strokeStyle='rgba(160,110,60,.25)'; c.lineWidth=4; for(let y=620;y<1080;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    camion(c); marchand(c); }
  function bus(c){ c.save(); c.lineJoin='round'; c.fillStyle='#fcc419'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(1420,360,600,520,[40,0,0,40]); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.strokeStyle='#495057'; c.lineWidth=6; for(const x of [1660,1820]){ c.beginPath(); c.roundRect(x,420,130,150,12); c.fill(); c.stroke(); }
    /* la porte ouverte, sombre, et sa marche */
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(PORTE-40,410,170,440,10); c.fill(); c.fillStyle='#868e96'; c.fillRect(PORTE-46,850,182,24);
    c.fillStyle='rgba(208,235,255,.7)'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(PORTE+136,420,30,420,8); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.fillRect(1424,760,596,24);
    for(const x of [1580,1860]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x,890,56,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x,890,24,0,7); c.fill(); } c.restore(); }
  function decorBus(c){ ciel(c,560,'#a5d8ff','#e7f5ff'); nuageMS(c,800,130,.7); arbre(c,1040,560,.9);
    for(const [x,w,h,k] of [[200,300,360,'#ced4da'],[560,260,300,'#dee2e6'],[1240,280,330,'#ced4da']]){ c.fillStyle=k; c.fillRect(x-w/2,560-h,w,h); c.fillStyle='#fff'; for(let a=0;a<3;a++) for(let b=0;b<3;b++) c.fillRect(x-w/2+30+a*(w-60)/3,560-h+40+b*90,(w-60)/3-24,56); }
    sol(c,560,'#ced4da','#adb5bd'); c.fillStyle='#868e96'; c.fillRect(0,960,1920,120); c.fillStyle='#fff'; c.fillRect(0,950,1920,14);
    /* le poteau de l'arrêt : un rond avec un petit bus */
    /* (20/12, relecture 4) poteau à droite de la queue de Ti Margo (x 600), son pied un peu en arrière de la file */
    c.fillStyle='#868e96'; c.fillRect(592,320,16,580); c.fillStyle='#1c7ed6'; c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.arc(600,300,62,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(568,278,64,40,8); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(576,284,20,14); c.fillRect(604,284,20,14);
    bus(c); }
  function decorChambre(c){ chambreMS(c,{sol:600,fenetre:[260,110,360,280]});
    /* la porte de la chambre, à droite, avec sa poignée */
    c.save(); c.fillStyle='#c08552'; c.strokeStyle='#7c4f24'; c.lineWidth=8; c.beginPath(); c.roundRect(1560,170,280,450,[16,16,0,0]); c.fill(); c.stroke();
    c.strokeStyle='rgba(124,79,36,.5)'; c.lineWidth=5; for(const [y,h] of [[210,170],[410,170]]){ c.beginPath(); c.roundRect(1600,y,200,h,10); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(1610,420,16,0,7); c.fill(); c.stroke(); c.restore(); }

  /* ---------- le film ---------- */
  function dessiner(T){
    if(T>=j){ K.debut('chambre');
      const D=[['lapin',880],['chat',1090],['elephant',1300],['ours',1510],['lapin',1720]];   /* en file vers la porte (20/12, relecture 4 : espacés, sans tapis) */
      D.forEach(([ty,x],k)=>{ const u=entreE(T,tDoudous-.5+k*.2,tDoudous+.2+k*.2); if(u<=0) return;
        const l=k===4?luMS(T,tPremJ-.3,tDernJ-.4)*.9:k===0?luMS(T,tDernJ-.3,tBye)*.9:0; const [a,b]=volMA([x,680],[x,840],u,0);
        fond.save(); fond.globalAlpha=Math.min(1,u*1.5); doudouMA(fond,a,b,1.05,ty,{lueur:l}); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ K.debut('place');
      /* la file : après « avance », tout le monde fait un pas vers le camion */
      const pasF=douxE(entreE(T,tAvance-.2,tAvance+1.3)), marche=T>tAvance-.2&&T<tAvance+1.3;
      for(let i=4;i>=0;i--){ let x=FX[i]-(i>0?(FX[i]-FX[i-1])*pasF:0), y=FY, s=FS, al=1, d=-1, p=0;
        if(i===0){ const u=douxE(entreE(T,tVa-.4,tVa+1.6)); if(u>=1) continue; x=FX[0]-170*u; y=FY+260*u; s=FS*(1+.2*u); al=1-entreE(T,tVa+.4,tVa+1.6); d=-1; p=u>0&&u<1?1:0; }
        if(i>0&&marche) p=1;
        let l=0;
        if(T<prem) l=luMS(T,tFile0-.3,tChacun+.6)*.45;
        else if(T<dern){ if(i===0) l=luMS(T,tDevant-.3)*.9; }
        else if(T<av){ if(i===4) l=luMS(T,tBout2-.3)*.9; }
        else { if(i===0) l=luMS(T,av-.1,tVa-.4)*.6; if(i===1) l=luMS(T,tJaune3-.3,tDernier3-.3)*.95; if(i===4) l=luMS(T,tVert3-.3)*.95; }
        const gl=i===0&&T>=tServi+.6;
        fond.save(); fond.globalAlpha=Math.max(0,al); enfantMS(fond,x,y,s,{coul:COUL[i],dir:d,l,pas:p,T,k:i,glace:gl?1:0}); fond.restore(); }
      /* le cornet qui passe de la vitre à la main du copain en rouge */
      if(T>=tServi-.3&&T<tServi+.6){ const u=douxE(entreE(T,tServi-.3,tServi+.6)), [a,b]=volMA([807,672],[FX[0]-56,FY-208],u,60); glaceMS(fond,a,b,1); }
      /* la place vide derrière le dernier */
      if(T>=dern&&T<av){ const l=luMS(T,tPers2-.4); if(l>0){ fond.save(); fond.globalAlpha=.8*l; fond.setLineDash([22,16]); fond.strokeStyle='#fff'; fond.lineWidth=8; fond.beginPath(); fond.ellipse(1838,FY-6,56,22,0,0,7); fond.stroke(); fond.restore(); } }
      if(T<acc+4) ceintureMS(fond,1340,1010,.7);
      K.nuit(T); return; }
    /* la file du bus */
    K.debut('bus'); const R=T>=r;
    for(let i=0;i<5;i++){ let x=BX[i], al=1, p=0;
      const t0=tMonte+(4-i)*.38, u=entreE(T,t0,t0+.9); if(u>0){ x=BX[i]+(PORTE+40-BX[i])*douxE(u); al=1-entreE(T,t0+.5,t0+.9); p=1; }
      if(al<=0) continue;
      let l=0; const ch=CH.includes(i);
      if(!R) l=ch?luMS(T,tDernierQ-.4)*.55:0;
      else { if(i===4) l=luMS(T,tPorteR-.3,tDernierR-.3)*.9; if(i===0) l=luMS(T,tViolet-.3)*1; }
      fond.save(); fond.globalAlpha=al; enfantMS(fond,x,BY,BS,{coul:MAN[i],bonnet:BON[i],dir:1,l,pas:p,T,k:i+1}); fond.restore(); }
    if(R&&T>=tPersR-.4&&T<tMonte){ const l=luMS(T,tPersR-.4); fond.save(); fond.globalAlpha=.8*l; fond.setLineDash([22,16]); fond.strokeStyle='#fff'; fond.lineWidth=8; fond.beginPath(); fond.ellipse(BX[0]-125,BY-4,50,20,0,0,7); fond.stroke(); fond.restore(); }
    K.nuit(T); }

  miniMS(tVert2+.6,'Le premier, <span style="color:#e8590c">le dernier</span>',{x:560,w:1320,y:24,fs:96,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<prem) T<tMarchand-.3?g.ouvre():(T<tFile0-.3?g.montre():g.regarde());
      else if(T<dern) T<tDevant-.3?g.reflechit():(T<tServi?g.montre():g.fier());
      else if(T<av) T<tBout2-.3?g.reflechit():(T<tPers2?g.regarde():g.montre());
      else if(T<q) T<tAvance-.3?g.regarde():(T<tJaune3-.3?g.montre():(T<tVert3-.3?g.fier():g.montre()));
      else if(T<r) T<tPorte-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tViolet-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
