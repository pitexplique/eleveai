/* MOYENNE SECTION, SHORT 29 « Les nids » (ms_pb_groupement), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §4.
   Deux nids, deux oisillons dans chacun : deux, et encore deux, quatre. Question : trois nids, deux oisillons dans chacun ;
   cartes à points verte (3) à gauche, orange (5) au milieu, VIOLETTE (6) à droite → la violette. 12 s de silence. */
FILMS['pb-groupement']=function(outils){
  const NY=650, CX=[200,540,880], CY=960, CS=210;
  const DUR={'00-accroche':14.376,'01-question':12.101,'01b-reponse':17.771,'02-jeu':15.298};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tArbre=a0('larbre'), tNids0=a0('nids'), tOis0=a0('oisillons',1), tDeux0=a0('deux',3), tEnc0=a0('deux',4), tQuatre0=a0('quatre');
  const mq=m('01-question'), tNidsQ=mq('nids'), tOisQ=mq('oisillons'), tCombien=mq('combien'), tCarte=mq('carte'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tN1=mr('un',1), tO1=mr('deux'), tN2=mr('encore',1), tQuatreR=mr('quatre'), tN3=mr('encore',2), tSixR=mr('six',1), tSix2=mr('six',2), tViolette=mr('violette'), tPiou=mr('piou',1);
  const mj=m('02-jeu'), tBols=mj('bols'), tCuil=mj('cuilleres',1), tCombienJ=mj('combien'), tBye=mj('bientot');

  function decor(c){ const g=c.createLinearGradient(0,0,0,1200); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    nuageMS(c,860,300,.6); nuageMS(c,180,420,.45);
    const h=c.createLinearGradient(0,1180,0,1920); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.beginPath(); c.ellipse(540,1400,900,240,0,Math.PI,0); c.fill(); c.fillRect(0,1400,1080,520);
    /* des fleurs de printemps dans l'herbe, sur les côtés */
    for(const [x,y,k] of [[90,1500,'#ff8787'],[170,1620,'#fff'],[960,1520,'#ffd43b'],[880,1640,'#ff8787'],[60,1700,'#ffd43b'],[1020,1690,'#fff']]){ c.fillStyle=k; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+Math.cos(a*1.257)*12,y+Math.sin(a*1.257)*12,10,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); } }
  /* le grand arbre : le tronc, les branches qui portent les nids (xs), le feuillage de printemps au-dessus */
  function arbre(c,xs){ c.save(); c.fillStyle='#69db7c'; for(const [x,y,rr] of [[540,330,250],[260,400,180],[820,400,180],[380,240,170],[700,240,170],[120,520,120],[960,520,120]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    c.fillStyle='#ffc9e3'; for(const [x,y] of [[300,300],[480,190],[640,320],[800,260],[900,460],[170,470],[420,420],[700,420],[560,130],[240,560],[860,570]]){ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); }
    c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.moveTo(470,1700); c.quadraticCurveTo(500,1100,480,700); c.lineTo(600,700); c.quadraticCurveTo(585,1100,620,1700); c.closePath(); c.fill(); c.stroke();
    c.lineCap='round'; for(const x of xs){ if(Math.abs(x-540)<60) continue; const d=x<540?-1:1; c.strokeStyle='#5c3a1e'; c.lineWidth=38; c.beginPath(); c.moveTo(540,NY+150); c.quadraticCurveTo(540+d*120,NY+60,x,NY+38); c.stroke(); c.strokeStyle='#8d5524'; c.lineWidth=28; c.stroke(); }
    c.restore(); }
  /* un oisillon assis, le bec grand ouvert : (x, y) = le bas du corps ; h = il sautille */
  function oisillon(c,x,y,s,l=0,h=0){ y-=h; if(l>0) lueurMS(c,x,y-55*s,70*s,80*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#7a5a1e'; c.lineWidth=4;
    c.strokeStyle='#1864ab'; c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(0,-40,40,44,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(0,-22,24,22,0,0,7); c.fill();
    c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(-30,-34,14,24,.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(30,-34,14,24,-.5,0,7); c.fill(); c.stroke();
    c.strokeStyle='#1864ab'; c.lineWidth=4; for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(d,-82); c.lineTo(d*1.6,-98); c.stroke(); }
    c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*17,-66,6,0,7); c.fill(); } c.fillStyle='#fff'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*17+2,-68,2,0,7); c.fill(); }
    /* le bec grand ouvert vers le ciel : un V orange, le dedans rouge */
    c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=3; c.beginPath(); c.moveTo(-24,-62); c.lineTo(0,-28); c.lineTo(24,-62); c.lineTo(14,-58); c.lineTo(0,-40); c.lineTo(-14,-58); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-14,-58); c.lineTo(0,-40); c.lineTo(14,-58); c.closePath(); c.fill(); c.restore(); }
  /* un nid de brindilles : (x, y) = le haut du bord ; w = sa largeur ; les deux oisillons sont dedans (lo = leurs lumières) */
  function nid(c,x,y,w,{l=0,lo=[0,0],h=[0,0]}={}){ const s=w/300; if(l>0) lueurMS(c,x,y-30*s,w*.75,w*.55,l*.8);
    c.save(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x,y,w/2-6,26*s,0,0,7); c.fill(); c.restore();
    [-1,1].forEach((d,k)=>oisillon(c,x+d*85*s,y+18*s,1.15*s,lo[k],h[k]));
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#a9733d'; c.strokeStyle='#6b4420'; c.lineWidth=5;
    c.beginPath(); c.moveTo(-150,0); c.quadraticCurveTo(-140,96,0,100); c.quadraticCurveTo(140,96,150,0); c.quadraticCurveTo(0,30,-150,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#6b4420'; c.lineWidth=4; for(const [a,b,e,f] of [[-130,20,40,60],[-90,70,110,30],[-40,10,130,70],[-150,10,-40,90],[20,90,150,10],[-110,40,90,80]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+e)/2,(b+f)/2-14,e,f); c.stroke(); }
    c.strokeStyle='#d4a373'; c.lineWidth=3; for(const [a,b,e,f] of [[-120,40,20,70],[-60,80,120,50],[-150,6,150,6]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+e)/2,(b+f)/2+12,e,f); c.stroke(); } c.restore(); }
  /* un bol vu de face, deux cuillères dedans */
  function bol(c,x,y,coul,u,l){ if(l>0) lueurMS(c,x,y-40,160,130,l); c.save(); c.lineJoin='round'; c.lineCap='round';
    if(u>0){ c.globalAlpha=Math.min(1,u); for(const d of [-1,1]){ c.save(); c.translate(x+d*30,y-20); c.rotate(d*.32); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-8,-150,16,130,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-160,22,30,0,0,7); c.fill(); c.stroke(); c.restore(); } c.globalAlpha=1; }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=6; c.beginPath(); c.moveTo(x-130,y-40); c.quadraticCurveTo(x-120,y+80,x,y+84); c.quadraticCurveTo(x+120,y+80,x+130,y-40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x,y-40,130,18,0,0,7); c.fill(); c.stroke(); c.restore(); }
  const allume=(T,ti)=>T<ti-.1?0:Math.max(.4,lueurMA(T,ti-.1,ti+.8));
  const saut=(T,t,k)=>T>=t&&T<t+2.2?Math.abs(Math.sin((T-t)*7+k))*16:0;

  function dessiner(T){ K.debut();
    if(T>=jeu){ fond.save(); fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=7;
      /* la grande table du jardin : ses deux pieds descendent jusque dans l'herbe (relecture 4 : plus d'étagère en l'air) */
      for(const x of [60,990]){ fond.beginPath(); fond.roundRect(x,880,30,560,8); fond.fill(); fond.stroke(); fond.beginPath(); fond.roundRect(x-22,1428,74,22,8); fond.fill(); fond.stroke(); }
      fond.beginPath(); fond.roundRect(20,858,1040,40,10); fond.fill(); fond.stroke(); fond.restore();
      const lq=luMS(T,tCombienJ-.3,tBye)*.6;
      [['#4dabf7',185],['#ff8787',540],['#ffd43b',895]].forEach(([co,x],k)=>{ const z=entreE(T,tBols-.5+k*.2,tBols+k*.2); if(z<=0) return; fond.save(); fond.globalAlpha=z;
        fond.translate(x,760); fond.scale(1.2,1.2); bol(fond,0,0,co,entreE(T,tCuil-.4+k*.25,tCuil+.1+k*.25),Math.max(lq,luMS(T,tCuil-.3+k*.25,tCuil+1.2)*.7)); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ const z=entreE(T,tArbre-.4,tArbre+.2), XN=[290,790];
      arbre(fond,XN);
      if(z>0){ fond.save(); fond.globalAlpha=z; XN.forEach((x,k)=>{ const lt=[tDeux0,tEnc0][k], lo=[0,1].map(i=>Math.max(luMS(T,tOis0-.3,tOis0+1.2)*.6,T>=lt-.1?allume(T,lt+i*.35):0,luMS(T,tQuatre0-.3)*.8));
        nid(fond,x,NY,440,{l:luMS(T,tNids0-.3+k*.25,tNids0+1.3),lo}); }); fond.restore(); }
      if(T<acc+4) ceintureMS(fond,540,240,.7);
      K.nuit(T); return; }
    const R=T>=r, XN=[185,540,895];
    arbre(fond,XN);
    XN.forEach((x,k)=>{ let l=0, lo=[0,0];
      if(!R){ l=luMS(T,tNidsQ-.3+k*.25,tNidsQ+1.4); const v=luMS(T,tOisQ-.3,tCombien+.4)*.7; lo=[v,v]; }
      else { const tn=[tN1,tN2,tN3][k], to=[tO1,tN2+.55,tN3+.55][k]; l=luMS(T,tn-.3,tn+2.2); lo=[0,1].map(i=>Math.max(allume(T,to+i*.38),luMS(T,tSix2-.3)*.85)); }
      nid(fond,x,NY,330,{l,lo,h:R?[saut(T,tPiou,k),saut(T,tPiou,k+1.5)]:[0,0]}); });
    [['vert',3],['orange',5],['violet',6]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===2?luMS(T,tViolette-.3):0;
      if(pa>0) lueurMS(fond,CX[i],CY,CS*.85,CS*.85,pa*.75); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMSv(tQuatre0+.6,'Deux, et encore deux :<br><span style="color:#e8590c">je compte tout</span> !',{y:215,fs:66,x:90,w:900});
  const f=K.film({ titre:'Les nids', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tArbre-.3?g.reflechit():(T<tDeux0-.3?g.montre():(T<tQuatre0-.3?g.regarde():g.fier()));
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tViolette-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
