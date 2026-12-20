/* MOYENNE SECTION, SHORT 36 « Les ballons de la kermesse » (ms_motif_cache), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §3.
   La cour de l'école décorée ; des ballons attachés à la barrière : bleu, jaune, bleu, (le jaune s'envole), bleu, jaune.
   Question : la ficelle vide ; trois cartes : un ballon JAUNE à gauche, rouge au milieu, bleu à droite → le jaune, rattaché.
   Jeu : cuillère, fourchette… un grand en enlève une. 12 s de silence. Ti Margo seul. */
FILMS['cache']=function(outils){
  const XB=k=>115+k*170, YB=450, RX=64, RY=78, YF=690, CX=[190,540,890], CY=930;
  const BAL={bleu:['#339af0','#1864ab'],jaune:['#ffd43b','#c99700'],rouge:['#ff6b6b','#c92a2a']};
  const RANG=['bleu','jaune','bleu','jaune','bleu','jaune'], CH=['jaune','rouge','bleu'];
  const DUR={'00-accroche':11.328,'01-question':13.007,'01b-reponse':13.08,'02-jeu':18.676};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tKermesse=a0('kermesse'), ta=[a0('bleu',1),a0('jaune',1),a0('bleu',2)], tOh=a0('oh'), tEnvole=a0('envole');
  const mq=m('01-question'), tDebut=mq('debut'), tq=[mq('bleu',1),mq('jaune',1),mq('bleu',2)], tQuel=mq('quel'), tRemets=mq('remets'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tr=[mr('bleu',1),mr('jaune',1),mr('bleu',2),mr('jaune',2),mr('bleu',3),mr('jaune',3)], tJauneR=mr('jaune',4), tRattache=mr('rattache');
  const mj=m('02-jeu'), tj=[mj('cuillere',1),mj('fourchette',1),mj('cuillere',2),mj('fourchette',2)], tEnleve=mj('enleve'), tLaquelle=mj('laquelle'), tBye=mj('bientot');

  function decor(c){ /* la cour de l'école : le ciel, les fanions, la barrière, le sol de la cour et sa marelle */
    const g=c.createLinearGradient(0,0,0,760); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,760); nuageMS(c,240,60,.45); nuageMS(c,880,50,.4);
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(0,110); c.quadraticCurveTo(540,180,1080,110); c.stroke();
    const FAN=['#e03131','#fab005','#2f9e44','#1c7ed6','#7048e8','#f06595'];
    for(let k=0;k<13;k++){ const x=20+k*82, y=110+70*4*(x/1080)*(1-x/1080)*.95; c.fillStyle=FAN[k%6]; c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y+2); c.lineTo(x+30,y+52); c.closePath(); c.fill(); }
    c.fillStyle='#e9d8b4'; c.fillRect(0,740,1080,1180); c.fillStyle='#2f9e44'; c.fillRect(0,700,1080,50);
    /* la barrière : deux traverses, des piquets blancs */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; for(let x=10;x<1080;x+=56){ c.beginPath(); c.moveTo(x,800); c.lineTo(x,YF-10); c.lineTo(x+18,YF-32); c.lineTo(x+36,YF-10); c.lineTo(x+36,800); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; for(const y of [YF,760]){ c.beginPath(); c.roundRect(0,y,1080,22,6); c.fill(); c.stroke(); } c.restore();
    /* la marelle, à gauche (sans chiffres) */
    c.save(); c.strokeStyle='#fff'; c.lineWidth=8; for(const [x,y] of [[70,1090],[70,1200],[20,1310],[120,1310],[70,1420]]){ c.strokeRect(x,y,100,110); } c.restore(); }
  /* un ballon : (x, y) = le centre ; ficelle jusqu'à (fx, fy) ; l = halo doré ; pa = lueur pâle */
  function ballon(c,x,y,nom,{fx=x,fy=null,l=0,pa=0,s=1}={}){ const [co,tr]=BAL[nom], rx=RX*s, ry=RY*s; if(pa>0) lueurMS(c,x,y,rx*1.8,ry*1.7,pa*.6); if(l>0){ lueurMS(c,x,y,rx*2,ry*1.8,l*.85); haloMS(c,cc=>cc.ellipse(x,y,rx*1.18,ry*1.15,0,0,7),l,{ep:16}); }
    c.save(); if(fy!=null){ c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+ry+8); c.bezierCurveTo(x-18,y+ry+60,fx+18,fy-50,fx,fy); c.stroke(); }
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x-10*s,y+ry+10*s); c.lineTo(x+10*s,y+ry+10*s); c.lineTo(x,y+ry-2*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-rx*.38,y-ry*.4,rx*.18,ry*.24,-.4,0,7); c.fill(); c.restore(); }
  /* la ficelle vide, nouée à la barrière ; la place qui brille */
  function ficelleVide(c,x,l=0){ if(l>0){ lueurMS(c,x,YB,RX*2,RY*1.8,l*.85); c.save(); c.globalAlpha=Math.min(1,l); c.setLineDash([16,12]); c.strokeStyle='#17452a'; c.lineWidth=6; c.beginPath(); c.ellipse(x,YB,RX+8,RY+8,0,0,7); c.stroke(); c.restore(); }
    c.save(); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,YF); c.bezierCurveTo(x+16,YF-40,x-22,YF-80,x+10,YF-118); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(x,YF+2,6,0,7); c.fill(); c.restore(); }
  function cuillere(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-9,-10,18,140,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-50,30,46,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-9,-62,8,16,0,0,7); c.fill(); c.restore(); }
  function fourchette(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-8,0,16,110,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-22,-30,44,34,8); c.fill(); c.stroke(); for(const d of [-16,-5.5,5.5,16]){ c.beginPath(); c.roundRect(d-3.5,-86,7,60,3); c.fill(); c.stroke(); } c.restore(); }
  const dit=(T,t)=>lueurMA(T,t,t+.45,.15);

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* le jeu : sur la nappe du stand, cuillère, fourchette, cuillère, fourchette ; un grand en enlève une */
      const X=k=>210+k*220, Y=620; fond.save(); fond.fillStyle='#fff'; fond.strokeStyle='#e03131'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(70,380,940,500,30); fond.fill(); fond.stroke();
      fond.fillStyle='rgba(224,49,49,.12)'; for(let x=70;x<1010;x+=94) fond.fillRect(x,380,47,500); fond.restore();
      tj.forEach((t,k)=>{ const z=zoom(T,t-.1,.35), parti=k===1?douxE(entreE(T,tEnleve-.2,tEnleve+.5)):0; if(z<=0||parti>=1) return; fond.save(); fond.globalAlpha=1-parti; fond.translate(X(k),Y); fond.scale(z,z); fond.translate(-X(k),-Y);
        k%2?fourchette(fond,X(k),Y-60,1.75):cuillere(fond,X(k),Y-20,1.6); fond.restore(); });
      if(T>=tEnleve+.3){ fond.save(); lueurMS(fond,X(1),Y,130,220,luMS(T,tLaquelle-.3)*.85); fond.setLineDash([20,15]); fond.strokeStyle='#17452a'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(X(1)-80,Y-230,160,440,24); fond.stroke(); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ RANG.forEach((n,k)=>{ const z=zoom(T,tKermesse-.4+k*.12,.3); if(z<=0) return;
        if(k===3){ const u=douxE(entreE(T,tOh-.5,tEnvole+.9)); if(u<=0){ ballon(fond,XB(k),YB,n,{fy:YF}); return; } ficelleVide(fond,XB(k));
          if(u<1){ const p=volMA([XB(k),YB],[1010,150],u,-60); ballon(fond,p[0],p[1],n,{s:1-.55*u,fx:p[0]-10,fy:p[1]+RY*(1-.55*u)+90}); } return; }
        ballon(fond,XB(k),YB+Math.sin(T*1.8+k)*4,n,{fy:YF,l:k<3?dit(T,ta[k]):0}); });
      if(T<tKermesse+2.5) ceintureMS(fond,540,890,.75);
      K.nuit(T); return; }
    const R=T>=r, uR=R?entreE(T,tRattache-.5,tRattache+.4):0;
    RANG.forEach((n,k)=>{ let l=0;
      if(k===3){ if(uR>=1){ ballon(fond,XB(k),YB,n,{fy:YF,l:Math.max(luMS(T,tRattache+.3)*.9)}); return; }
        l=!R?luMS(T,tRemets-.3):Math.max(dit(T,tr[3])*.9,luMS(T,tr[3]+.3,tRattache-.4)*.6); ficelleVide(fond,XB(k),l); return; }
      if(!R){ if(k<3) l=dit(T,tq[k]); } else { l=dit(T,tr[k]); if(uR>=1) l=Math.max(l,luMS(T,tRattache+.6)*.7); }
      ballon(fond,XB(k),YB+Math.sin(T*1.8+k)*4,n,{fy:YF,l}); });
    if(T>=tQuel-.4) CH.forEach((n,i)=>{ const z=zoom(T,tQuel-.3+i*.15,.35), pa=!R?luMS(T,tMontre-.3):0, l=R&&i===0?luMS(T,tJauneR-.3,tRattache+.6):0;
      dev.save(); dev.translate(CX[i],CY); dev.scale(z,z); dev.translate(-CX[i],-CY); if(pa>0) lueurMS(dev,CX[i],CY,190,170,pa*.7);
      carteMS(dev,CX[i],CY,250,240,{lueur:l}); if(!(i===0&&uR>0)) ballon(dev,CX[i],CY-26,n,{s:.78,fy:CY+100}); dev.restore(); });
    if(uR>0&&uR<1){ const p=volMA([CX[0],CY-26],[XB(3),YB],douxE(uR),120); ballon(dev,p[0],p[1],'jaune',{s:.78+.22*douxE(uR),l:.6}); }
    K.nuit(T); }

  miniMSv(tMontre+.9,'Quel ballon <span style="color:#d9480f">manque</span> ?',{y:215,fs:64,x:90,w:900});
  const f=K.film({ titre:'Les ballons de la kermesse', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<ta[0]-.3?g.ouvre():T<tOh-.3?g.montre():g.oups();
      else if(T<r) T<tDebut-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tr[0]-.3?g.ecoute():T<tJauneR-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit(); P.jaw=.35; } } });
  f.question.rebours=12; return f;
};
