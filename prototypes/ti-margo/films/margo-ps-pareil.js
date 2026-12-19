/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 11 : « Le chantier » (micro ps_comparer_pareil), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§10). Trois gros ou trois petits, c'est pareil : c'est trois.
   Question : où est-ce qu'il y a trois ? → les plots ORANGE, à droite (trois petits) ; les tonneaux bleus, à gauche, sont deux, très gros. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['pareil']=function(outils){
  const DUR={'00-accroche':12.763,'01-question':8.724,'01b-reponse':15.038,'02-jeu':13.776};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tChant=m0('chantier'), tCam=m0('camions'), tTr2=m0('trois',2), tBrou=m0('brouettes'), tGros=m0('Gros'), tPar=m0('pareil'), tTr3=m0('trois',3);
  const mq=m('01-question'), tTq=mq('trois'), tBleus=mq('bleus'), tOr=mq('orange');
  const mr=m('01b-reponse'), tU=[mr('un',1),mr('un',2),mr('un',3)], tTrois=mr('trois',1), tPetits=mr('petits'), tTon=mr('tonneaux'), tU2=[mr('un',4),mr('un',5)], tDeux=mr('deux');
  const mj=m('02-jeu'), tLiv=mj('livres'), tCuil=mj('cuillères'), tParJ=mj('pareil'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,330); g.addColorStop(0,'#9fd3f2'); g.addColorStop(1,'#e3f4fc'); c.fillStyle=g; c.fillRect(0,0,1080,330);
    nuagePS(c,240,140,.9,'#f6fbfe'); nuagePS(c,850,110,.7,'#eef7fc');
    /* une grue, pâle, au loin */
    c.strokeStyle='rgba(250,176,5,.45)'; c.lineWidth=10; c.beginPath(); c.moveTo(930,330); c.lineTo(930,80); c.lineTo(640,80); c.moveTo(930,80); c.lineTo(1000,80); c.stroke();
    /* la terre du chantier */
    g=c.createLinearGradient(0,320,0,1920); g.addColorStop(0,'#e3c79b'); g.addColorStop(1,'#c9a26b'); c.fillStyle=g; c.fillRect(0,320,1080,1600);
    c.fillStyle='rgba(120,85,45,.25)'; for(let k=0;k<140;k++){ const x=(k*397)%1080, y=340+(k*733)%1560; c.beginPath(); c.ellipse(x,y,6+(k%4)*2,4+(k%3),0,0,7); c.fill(); } }

  /* un gros camion-benne vu de côté : (x, yBas) ; ≈ 310 px de large */
  function camion(c,x,yBas,l){ lueurPS(c,x,yBas-100,200,140,l); ombrePS(c,x,yBas,160,18,.28); c.save(); c.translate(x,yBas); c.lineJoin='round'; c.strokeStyle='#5c3d06'; c.lineWidth=6;
    c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-155,-180); c.lineTo(40,-180); c.lineTo(30,-60); c.lineTo(-140,-60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(48,-160,105,100,[24,24,6,6]); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(78,-148,62,44,8); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.fillRect(-150,-62,305,22); c.fillStyle='#343a40'; for(const dx of [-100,100]){ c.beginPath(); c.arc(dx,-30,32,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(dx,-30,12,0,7); c.fill(); c.fillStyle='#343a40'; } c.restore(); }
  /* une petite brouette verte : (x, yBas) ; ≈ 200 px de large */
  function brouette(c,x,yBas,l){ lueurPS(c,x,yBas-75,160,110,l); ombrePS(c,x,yBas,125,14,.25); c.save(); c.translate(x,yBas); c.scale(1.25,1.25); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#2b5d1e'; c.lineWidth=5;
    c.strokeStyle='#7a4a1e'; c.lineWidth=9; c.beginPath(); c.moveTo(-20,-55); c.lineTo(-100,-80); c.moveTo(-10,-50); c.lineTo(-40,0); c.stroke();
    c.strokeStyle='#2b5d1e'; c.lineWidth=5; c.fillStyle='#51cf66'; c.beginPath(); c.moveTo(-70,-110); c.lineTo(85,-110); c.lineTo(50,-50); c.lineTo(-45,-50); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.arc(62,-22,22,0,7); c.fill(); c.restore(); }
  /* un très gros tonneau bleu debout : (x, yBas) ; 250 × 360 px */
  const TW=228, TH=360;
  function tonneau(c,x,yBas,l){ lueurPS(c,x,yBas-TH/2,TW*.8,TH*.65,l); ombrePS(c,x,yBas,TW*.65,22,.3); c.save(); c.lineJoin='round'; c.strokeStyle='#0b3d6e'; c.lineWidth=7;
    c.fillStyle='#228be6'; c.beginPath(); c.moveTo(x-TW/2,yBas-TH+24); c.quadraticCurveTo(x-TW/2-16,yBas-TH/2,x-TW/2,yBas-14); c.quadraticCurveTo(x,yBas+14,x+TW/2,yBas-14); c.quadraticCurveTo(x+TW/2+16,yBas-TH/2,x+TW/2,yBas-TH+24); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#1864ab'; c.lineWidth=12; for(const f of [.3,.68]){ const y=yBas-TH*f; c.beginPath(); c.moveTo(x-TW/2-6,y); c.quadraticCurveTo(x,y+20,x+TW/2+6,y); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(x-TW/2+26,yBas-TH+40,26,TH-80);
    c.fillStyle='#74c0fc'; c.strokeStyle='#0b3d6e'; c.lineWidth=7; c.beginPath(); c.ellipse(x,yBas-TH+24,TW/2,28,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* un petit plot orange : (x, yBas) ; 130 × 180 px */
  function plot(c,x,yBas,l){ lueurPS(c,x,yBas-90,110,120,l); ombrePS(c,x,yBas,80,12,.28); c.save(); c.lineJoin='round'; c.strokeStyle='#a33a06'; c.lineWidth=5;
    c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(x-65,yBas-24,130,24,6); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x-46,yBas-24); c.lineTo(x-14,yBas-180); c.lineTo(x+14,yBas-180); c.lineTo(x+46,yBas-24); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const [a,b] of [[.32,.46],[.62,.74]]){ const w1=46-32*a, w2=46-32*b; c.beginPath(); c.moveTo(x-w1,yBas-24-156*a); c.lineTo(x-w2,yBas-24-156*b); c.lineTo(x+w2,yBas-24-156*b); c.lineTo(x+w1,yBas-24-156*a); c.closePath(); c.fill(); } c.restore(); }
  /* la palissade du chantier, derrière Ti Margo */
  function palissade(c){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; for(let x=0;x<1080;x+=90){ c.beginPath(); c.roundRect(x+4,1000,82,330,[30,30,4,4]); c.fill(); c.stroke(); }
    c.fillStyle='#b07a43'; c.fillRect(0,1080,1080,26); c.fillRect(0,1240,1080,26); }
  /* une cuillère posée à plat */
  function cuillere(c,x,y,l){ lueurPS(c,x,y,190,90,l); c.save(); c.translate(x,y); c.rotate(-.18); c.scale(1.3,1.3); c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-120,-11,150,22,10); c.fill(); c.stroke(); c.beginPath(); c.ellipse(70,0,50,34,0,0,7); c.fill(); c.stroke(); c.restore(); }

  const XC=[190,540,890], XB=[270,540,810], XT=[150,412], XP=[665,815,965], YQ=975;
  const ZP=c=>c.roundRect(585,YQ-235,460,270,36), ZT=c=>c.roundRect(24,YQ-TH-50,516,TH+85,36);
  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,jeu,jeu+.6); fond.save(); fond.globalAlpha=z;
      fond.fillStyle='#c98b5a'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(60,660,960,30,8); fond.fill(); fond.stroke(); fond.beginPath(); fond.roundRect(40,930,1000,36,10); fond.fill(); fond.stroke();
      for(const x of [90,970]){ fond.beginPath(); fond.roundRect(x,966,24,100,6); fond.fill(); fond.stroke(); }
      const lP=luPS(T,tParJ-.2); XB.forEach((x,i)=>{ const u=entreE(T,tLiv-.9+i*.25,tLiv-.3+i*.25); if(u<=0) return; fond.save(); fond.globalAlpha=Math.min(1,u*1.6); fond.translate(0,-80*(1-douxE(u))); lueurPS(fond,x,540,140,150,lP); livreMA(fond,x,548,1.65,['#e03131','#4dabf7','#69db7c'][i]); fond.restore(); });
      XB.forEach((x,i)=>{ const u=entreE(T,tCuil-.7+i*.2,tCuil-.1+i*.2); if(u<=0) return; fond.save(); fond.globalAlpha=Math.min(1,u*1.6); cuillere(fond,x-20,905,lP); fond.restore(); });
      fond.restore(); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.save(); fond.globalAlpha=z;
      haloPS(fond,ZP,enR?luPS(T,tTrois-.1,tTon-.4):0,{ep:40}); haloPS(fond,ZT,enR?luPS(T,tTon-.1):0,{pale:true});
      XT.forEach((x,i)=>tonneau(fond,x,YQ,enR?luPS(T,tU2[i]-.1,tDeux+1.2):0));
      XP.forEach((x,i)=>plot(fond,x,YQ,enR?Math.max(luPS(T,tU[i]-.15,tTon-.4),luPS(T,tPetits-.1,tTon-.4)):0)); fond.restore(); }
    else { const z=entreE(T,acc+.2,acc+1); fond.save(); fond.globalAlpha=z; const lt=luPS(T,tGros-.1,tTr3+1.2);
      XC.forEach((x,i)=>camion(fond,x,560,Math.max(luPS(T,tCam-.9+i*.45,tTr2-.4),lt)));
      XB.forEach((x,i)=>brouette(fond,x,890,Math.max(luPS(T,tBrou-.9+i*.45,tGros-.4),lt)));
      palissade(fond); fond.restore(); if(T<acc+3.5) ceinturePS(fond,540,625,.8); }
    K.nuit(T); }

  miniPSv(q+6,'Gros ou petits :<br><span style="color:#d9480f">où</span> y en a-t-il trois ?',{y:260,fs:64});
  const f=K.film({ titre:'Le chantier', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tPar-.3?g.fier():(T>=tChant-.2?g.regarde():g.ouvre());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tTrois-.2&&T<tTon-.3?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.ecoute(); } });
  return f;
};
