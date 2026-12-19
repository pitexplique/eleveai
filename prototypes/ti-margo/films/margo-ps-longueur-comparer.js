/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 19 : « La pêche » (micro ps_longueur_comparer), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§18). Au même départ, celui qui dépasse est le plus long.
   Le bord de la rivière. Question : lequel est le plus long ? → le poisson GRIS, en haut ; l'orange, en bas, est court.
   Les poissons sont déjà au même départ (contre le tasseau de la planche). 12 s de silence.
   ============================================================ */
FILMS['longueur-comparer']=function(outils){
  const DUR={'00-accroche':11.217,'01-question':12.274,'01b-reponse':9.055,'02-jeu':14.15};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCannes=m0('cannes'), tDepart0=m0('depart'), tVerte=m0('verte'), tDep0=m0('depasse'), tLongue0=m0('longue');
  const mq=m('01-question'), tPoissons=mq('poissons'), tDepartQ=mq('depart'), tLongQ=mq('long'), tOrQ=mq("l'orange");
  const mr=m('01b-reponse'), tGris=mr('gris'), tDepR=mr('depasse'), tLongR=mr('long'), tRemets=mr('remets'), tEau=mr("l'eau");
  const mj=m('02-jeu'), tCh1=mj('chaussure'), tCh2=mj('chaussure',2), tMur=mj('mur'), tLongueJ=mj('longue'), tBye=mj('bientot');

  function decor(c){ /* la rivière, en haut */
    c.fillStyle='#b2f2bb'; c.fillRect(0,0,1080,60);
    let g=c.createLinearGradient(0,60,0,330); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#1c7ed6'); c.fillStyle=g; c.fillRect(0,60,1080,270);
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; for(let y=100;y<320;y+=50) for(let x=(y%100)?20:90;x<1080;x+=170){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+35,y-12,x+70,y); c.stroke(); }
    /* la rive : des galets, l'herbe */
    c.fillStyle='#ced4da'; for(let x=0;x<1100;x+=70){ c.beginPath(); c.ellipse(x,336,40,18,0,0,7); c.fill(); }
    g=c.createLinearGradient(0,340,0,1010); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,345,1080,665);
    c.strokeStyle='#2f9e44'; c.lineWidth=4; for(let k=0;k<70;k++){ const x=(k*157)%1080, y=380+(k*97)%600; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x,y); c.lineTo(x+7,y-16); c.stroke(); }
    /* le chemin de terre où se tient Ti Margo */
    g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#a0703f'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.fillStyle='#2f9e44'; c.fillRect(0,1002,1080,12); }

  /* la grosse pierre : le départ des cannes */
  function pierre(c,l=0){ if(l>0) haloPS(c,cc=>cc.roundRect(56,470,150,430,60),l*.95,{ep:34}); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.roundRect(70,480,128,410,56); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(110,560,18,50,0,0,7); c.fill(); }
  /* une canne à pêche couchée : poignée à x0, longueur L */
  function canne(c,x0,y,L,co,l=0){ lueurPS(c,x0+L/2,y,L*.6,80,l); c.save(); c.lineCap='round';
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x0,y-30,150,60,24); c.fill();
    c.fillStyle='#868e96'; c.beginPath(); c.arc(x0+190,y+30,30,0,7); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.arc(x0+190,y+30,12,0,7); c.fill();
    c.strokeStyle=co; c.lineWidth=36; c.beginPath(); c.moveTo(x0+150,y); c.lineTo(x0+L-12,y); c.stroke(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=6; c.beginPath(); c.moveTo(x0+150,y+8); c.lineTo(x0+L-12,y+8); c.stroke();
    c.restore(); }
  const bout=(c,xa,xb,y,h,l)=>haloPS(c,cc=>cc.roundRect(xa,y-h/2-12,xb-xa+16,h+24,30),l*.95,{ep:34});
  /* la planche et son tasseau (le départ des poissons) */
  const X0=140;
  function planche(c,l=0){ ombrePS(c,560,940,470,20,.3); c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(70,420,960,500,16); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=5; for(const y of [500,600,720,830]){ c.beginPath(); c.moveTo(90,y); c.bezierCurveTo(400,y-12,700,y+12,1010,y); c.stroke(); }
    if(l>0) haloPS(c,cc=>cc.roundRect(X0-46,430,56,480,12),l*.95,{ep:34});
    c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(X0-40,440,40,460,8); c.fill(); }
  /* un poisson couché, la tête à gauche contre le départ x0, longueur L */
  function poisson(c,x0,y,L,co,{l=0,z=1}={}){ if(z<=0) return; const h=L*.3; lueurPS(c,x0+L/2,y,L*.6,h*1.2,l); c.save(); c.globalAlpha=z; c.lineJoin='round';
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6;
    /* 19/12 : la nageoire du dos, pleine et nette (plus de tache floue), dessinée AVANT le corps, et qui reste sur la planche */
    c.beginPath(); c.moveTo(x0+L*.33,y-h/2+14); c.quadraticCurveTo(x0+L*.47,y-h*.75,x0+L*.62,y-h/2+16); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x0+L,y-h*.55); c.lineTo(x0+L*.8,y); c.lineTo(x0+L,y+h*.55); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x0+L*.42,y,L*.42,h/2,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(x0+L*.15,y-h*.12,h*.13,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x0+L*.14,y-h*.12,h*.07,0,7); c.fill();
    c.strokeStyle=co[1]; c.lineWidth=4; c.beginPath(); c.arc(x0+L*.28,y,h*.3,-1,1); c.stroke(); c.restore(); }
  const GRIS=['#adb5bd','#495057'], ORANGE=['#ffa94d','#d9480f'];
  const LG=700, LO=430, YG=560, YO=780;
  /* le jeu : le mur, deux chaussures */
  function mur(c){ c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(60,420,70,560,10); c.fill(); c.stroke(); }
  function chaussure(c,x0,y,L,co,z){ if(z<=0) return; const h=L*.42; c.save(); c.globalAlpha=z; c.lineJoin='round'; c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=7;
    c.beginPath(); c.moveTo(x0,y); c.lineTo(x0,y-h); c.quadraticCurveTo(x0+L*.15,y-h*1.08,x0+L*.38,y-h*.9); c.lineTo(x0+L*.62,y-h*.55); c.quadraticCurveTo(x0+L,y-h*.5,x0+L,y-h*.12); c.lineTo(x0+L,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x0+4,y-h*.14,L-8,h*.14); c.strokeStyle='#fff'; c.lineWidth=6; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x0+L*(.42+k*.07),y-h*.86+k*h*.12); c.lineTo(x0+L*(.5+k*.07),y-h*.7+k*h*.12); c.stroke(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ mur(fond); chaussure(fond,130,610,420,['#ff8787','#c92a2a'],entreE(T,tCh1-.6,tCh1)); chaussure(fond,130,960,700,['#748ffc','#364fc7'],entreE(T,tCh2-.6,tCh2));
      if(T>=tMur-.2) haloPS(fond,cc=>cc.roundRect(54,414,82,572,14),luPS(T,tMur-.2,tMur+1.4)*.95,{ep:30}); }
    else if(T>=q){ const enR=T>=r; planche(fond,luPS(T,tDepartQ-.5,tDepartQ+1.2));
      const u=enR?entreE(T,tRemets-.3,tEau+.2):0, z=1-entreE(T,tEau,tEau+.6);
      poisson(fond,X0,YG-u*400,LG,GRIS,{l:enR?luPS(T,tLongR-.3,tRemets-.3)*.8:0,z}); poisson(fond,X0,YO-u*560,LO,ORANGE,{z});
      if(enR&&u<.02) bout(fond,X0+LO,X0+LG,YG,LG*.3,luPS(T,tDepR-.2,tRemets-.3)); }
    else { pierre(fond,luPS(T,tDepart0-.5,tDepart0+1.2)); const z=entreE(T,tCannes-.7,tCannes);
      fond.save(); fond.globalAlpha=z; canne(fond,200,600,520,'#fab005'); canne(fond,200,780,820,'#2f9e44',luPS(T,tLongue0-.3)*.7); fond.restore();
      bout(fond,720,1012,780,56,luPS(T,tDep0-.2)); if(T<acc+3.5) ceinturePS(fond,540,560,.8); }
    K.nuit(T); }

  miniPSv(tLongQ,'Lequel est<br>le plus <span style="color:#d9480f">long</span> ?',{y:214,fs:58,x:220,w:640});
  const f=K.film({ titre:'La pêche', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tDep0-.3?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?(T<tOrQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tRemets-.6&&T<tEau+.3?g.donne():(T>=tDepR-.3?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
