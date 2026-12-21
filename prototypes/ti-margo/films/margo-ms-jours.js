/* MOYENNE SECTION, SHORT 40 « Hier, aujourd'hui, demain » (ms_temps_jours), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §8.
   Trois grandes images côte à côte, dans l'ordre : hier (les bottes sous la pluie), aujourd'hui (le grand soleil, la pince verte), demain (le gâteau d'anniversaire).
   Question : quelle image montre hier ? → la pluie, à gauche. 12 s de silence. Aucun mot écrit. */
FILMS['jours']=function(outils){
  const CX=[190,540,890], CY=740,  /* relecture 4 : 690 → 740 (la pince loin du titre de la miniature) */ CW=320, CH=500;
  const DUR={'00-accroche':11.139,'01-question':10.277,'01b-reponse':10.261,'02-jeu':13.25};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tHier=a0('hier'), tBottes=a0('bottes'), tAuj=a0('aujourdhui'), tBeau=a0('beau'), tDem=a0('demain'), tAnniv=a0('anniversaire');
  const mq=m('01-question'), tPince=mq('pince'), tAujQ=mq('aujourdhui'), tHierQ=mq('hier');
  const mr=m('01b-reponse'), tHierR=mr('hier',1), tAvant=mr('davant'), tPluie=mr('pluie'), tHier2=mr('hier',2);
  const mj=m('02-jeu'), tGrand=mj('grand'), tHierJ=mj('hier'), tDemJ=mj('demain'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#dcebf7'; c.fillRect(0,0,1080,1300); c.fillStyle='rgba(255,255,255,.35)'; for(let x=0;x<1080;x+=140) c.fillRect(x,0,70,1300);
    const g=c.createLinearGradient(0,1300,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1300,1080,620); c.fillStyle='#fff'; c.fillRect(0,1280,1080,22);
    c.strokeStyle='rgba(138,90,43,.26)'; c.lineWidth=4; for(const y of [1360,1440,1540,1660,1800]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }
  /* les trois images : 0 = la pluie et les bottes, 1 = le grand soleil, 2 = le gâteau d'anniversaire */
  function image(c,k,x,y,{l=0,pale=0,T=0}={}){ const f=cc=>cc.roundRect(x-CW/2,y-CH/2,CW,CH,30); if(l>0) lueurMS(c,x,y,CW*.78,CH*.66,l); if(pale>0) lueurMS(c,x,y,CW*.72,CH*.66,pale*.65); haloMS(c,f,l); haloMS(c,f,pale,{pale:true});
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#8a6a42'; c.lineWidth=8; c.beginPath(); f(c); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-CW/2+12,y-CH/2+12,CW-24,CH-24,22); c.clip(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round';
    if(k===0){ c.fillStyle='#adb5bd'; c.fillRect(-200,-300,400,420); c.fillStyle='#8ce99a'; c.fillRect(-200,110,400,200);
      nuageMS(c,0,-170,.95,'#868e96'); c.strokeStyle='#4dabf7'; c.lineWidth=7; for(let i=0;i<14;i++){ const px=-130+(i*61)%260, py=-90+((i*53)+T*160)%200; c.beginPath(); c.moveTo(px,py); c.lineTo(px-8,py+26); c.stroke(); }
      c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(0,170,130,30,0,0,7); c.fill();
      for(const d of [-1,1]){ c.save(); c.translate(d*48,160); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=6; c.beginPath(); c.moveTo(-26,-130); c.lineTo(26,-130); c.lineTo(26,-20); c.quadraticCurveTo(64,-18,64,8); c.lineTo(-30,8); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-26,-118,52,12); c.restore(); } }
    if(k===1){ c.fillStyle='#74c0fc'; c.fillRect(-200,-300,400,420); c.fillStyle='#8ce99a'; c.fillRect(-200,110,400,200);
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-40,92,0,7); c.fill(); c.strokeStyle='#fab005'; c.lineWidth=12; for(let i=0;i<12;i++){ const a=i*Math.PI/6+T*.3; c.beginPath(); c.moveTo(Math.cos(a)*112,-40+Math.sin(a)*112); c.lineTo(Math.cos(a)*146,-40+Math.sin(a)*146); c.stroke(); }
      c.strokeStyle='#e67700'; c.lineWidth=7; for(const d of [-1,1]){ c.beginPath(); c.arc(d*32,-56,12,Math.PI*1.1,Math.PI*1.9); c.stroke(); } c.beginPath(); c.arc(0,-26,34,.3,Math.PI-.3); c.stroke();
      c.fillStyle='#fff'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(-120+i*48,150+(i%2)*40,9,0,7); c.fill(); } }
    if(k===2){ c.fillStyle='#ffdeeb'; c.fillRect(-200,-300,400,600); c.fillStyle='#f783ac'; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-200+i*56,-240); c.lineTo(-172+i*56,-196); c.lineTo(-144+i*56,-240); c.fill(); }
      c.strokeStyle='#c2255c'; c.lineWidth=4; c.beginPath(); c.moveTo(-200,-240); c.lineTo(200,-240); c.stroke();
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.ellipse(0,150,140,26,0,0,7); c.fill(); c.stroke();
      c.fillStyle='#f8c4d8'; c.strokeStyle='#c2255c'; c.beginPath(); c.roundRect(-110,10,220,140,16); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-110,40); for(let i=0;i<=8;i++) c.quadraticCurveTo(-110+i*27.5-14,62,-110+i*27.5,40); c.lineTo(110,10); c.lineTo(-110,10); c.closePath(); c.fill();
      for(const d of [-66,-22,22,66]){ c.fillStyle=['#4dabf7','#ffd43b','#69db7c','#b197fc'][(d+66)/44]; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(d-9,-60,18,70,5); c.fill(); c.stroke();
        c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(d,-76+Math.sin(T*9+d)*2,10,17,0,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(d,-72,5,9,0,0,7); c.fill(); } }
    c.restore(); }
  /* la pince à linge verte : (x, y) = son bas */
  function pince(c,x,y,{l=0}={}){ if(l>0) lueurMS(c,x,y-60,90,110,l); c.save(); c.translate(x,y); c.lineJoin='round'; c.fillStyle='#40c057'; c.strokeStyle='#1b5e2a'; c.lineWidth=5;
    for(const d of [-1,1]){ c.beginPath(); c.roundRect(d*2-(d<0?24:0),-150,24,170,10); c.fill(); c.stroke(); } c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.arc(0,-70,16,0,7); c.fill(); c.stroke(); c.restore(); }
  function fleche(c,[x0,y0],[x1,y1],u,h=90){ if(u<=0) return; c.save(); c.strokeStyle='#f08c00'; c.fillStyle='#f08c00'; c.lineWidth=14; c.lineCap='round'; const n=30, P=[];
    for(let i=0;i<=n*Math.min(1,u);i++){ const v=i/n; P.push([x0+(x1-x0)*v,y0+(y1-y0)*v-Math.sin(Math.PI*v)*h]); }
    c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); if(P.length>2){ const [a,b]=P[P.length-1], [pa,pb]=P[P.length-3]; c.translate(a,b); c.rotate(Math.atan2(b-pb,a-pa)); c.beginPath(); c.moveTo(20,0); c.lineTo(-18,-20); c.lineTo(-18,20); c.closePath(); c.fill(); } c.restore(); }
  function bulle(c,x,y,z,dx,dessin){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=6; c.lineJoin='round';
    /* relecture 6 : la bulle et sa pointe = un seul contour (plus d'encoche à la base de la pointe) */
    c.save(); c.scale(dx,1); c.beginPath(); c.ellipse(0,0,150,120,0,Math.acos(20/150),Math.acos(74/150)+2*Math.PI); c.lineTo(60,190); c.closePath(); c.fill(); c.stroke(); c.restore(); dessin(c); c.restore(); }
  function pinceau(c){ c.fillStyle='#ff8787'; c.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5, rr=i%2?34:46; c.lineTo(-30+Math.cos(a)*rr,26+Math.sin(a)*rr); } c.closePath(); c.fill();
    c.save(); c.rotate(-.7); c.fillStyle='#e9b872'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-10,-90,20,110,8); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-13,20,26,22,4); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.moveTo(-13,42); c.quadraticCurveTo(-14,72,0,86); c.quadraticCurveTo(14,72,13,42); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function parc(c){ /* un toboggan */ c.strokeStyle='#868e96'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-60,70); c.lineTo(-60,-60); c.moveTo(-20,70); c.lineTo(-20,-60); for(const y of [-30,0,30]){ c.moveTo(-60,y); c.lineTo(-20,y); } c.stroke();
    c.strokeStyle='#e03131'; c.lineWidth=18; c.beginPath(); c.moveTo(-20,-60); c.quadraticCurveTo(30,-30,80,70); c.stroke(); }

  const PX=CX[1]-110, PY=CY-CH/2+26;
  function dessiner(T){ K.debut();
    if(T>=jeu){ const zf=zoom(T,jeu+.2,.3);
      /* relecture 4 : un salon au sol plus haut (y 1040) : le fauteuil et l'enfant posés dessus, au-dessus de Ti Margo ; les bulles dans la zone sûre */
      { const g=fond.createLinearGradient(0,1040,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); fond.fillStyle=g; fond.fillRect(0,1040,1080,880); fond.fillStyle='#fff'; fond.fillRect(0,1022,1080,22);
        fond.strokeStyle='rgba(138,90,43,.26)'; fond.lineWidth=4; for(const y of [1090,1160,1260,1390,1560,1760]){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); } }
      /* le fauteuil du grand */ fond.save(); fond.strokeStyle='#4d6f52'; fond.lineWidth=8; fond.fillStyle='#8fb58f'; fond.beginPath(); fond.roundRect(650,640,390,420,56); fond.fill(); fond.stroke(); fond.fillStyle='#a3c5a1'; fond.beginPath(); fond.roundRect(676,880,338,110,30); fond.fill(); fond.stroke(); fond.restore();
      personneMS(fond,845,905,.8,{coul:'#3f9d7a',peau:'#c98f62',chev:'#2a1c14',coupe:'chignon',assis:true});
      enfantMS(fond,235,1060,1.3*Math.min(1,zf),{coul:'#e03131',dir:1});
      bulle(fond,215,365,zoom(T,tHierJ-.2,.35),1,c=>pinceau(c));
      bulle(fond,640,370,zoom(T,tDemJ-.2,.35),1,c=>parc(c));
      K.nuit(T); return; }
    const Q=T>=q, R=T>=r;
    for(let k=0;k<3;k++){ const t0=[tHier,tAuj,tDem][k], z=Q?1:zoom(T,t0-.3,.35); if(z<=0) continue; let l=0, pale=0;
      if(!Q){ const tk=[tBottes,tBeau,tAnniv][k]; l=luMS(T,t0-.2,tk+1.4)*.8; }
      else if(!R) pale=luMS(T,tHierQ-.3)*.9;
      else { if(k===1) l=luMS(T,tHierR-.3,tAvant+.6)*.6; if(k===0) l=luMS(T,tAvant+.2); }
      fond.save(); fond.translate(CX[k],CY); fond.scale(z,z); fond.translate(-CX[k],-CY); image(fond,k,CX[k],CY,{l,pale,T}); fond.restore(); }
    if(T>=tAuj){ const u=Q?1:entreE(T,tAuj+.2,tAuj+1); const y=PY;  /* relecture 4 : la pince apparaît sur place (plus de chute seule depuis le haut) */ dev.save(); dev.globalAlpha=Math.min(1,u*3); pince(dev,PX,y,{l:Q&&!R?Math.max(luMS(T,tPince-.2,tPince+1.2),luMS(T,tAujQ-.2,tAujQ+1))*.85:(!Q?luMS(T,tAuj+.8,tBeau+1)*.6:0)}); dev.restore(); }
    if(R) fleche(dev,[CX[1]-30,CY+CH/2+34],[CX[0]+30,CY+CH/2+34],entreE(T,tAvant-.6,tAvant+.3),-70);
    if(T<acc+3) ceintureMS(fond,540,300,.9);
    K.nuit(T); }

  miniMSv(tHierQ+.8,'<span style="color:#1c7ed6">Hier</span>, c\'est le jour d\'avant',{y:218,fs:60,x:90,w:900});
  const f=K.film({ titre:'Hier, aujourd\'hui, demain', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tBeau?g.montre():T<tDem-.3?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tPluie-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.montre(); } });
  f.question.rebours=12; return f;
};
