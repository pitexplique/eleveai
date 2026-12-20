/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 27 : « Le bain » (micro ps_temps_avant_apres), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§27, numéro 27). Avant, c'était comme ça ; après, c'est changé.
   Mot nouveau : avant. Aucun nombre dit ni montré.
   La salle de bain : Ti Margo arrive plein de boue (taches peintes sur la toile de devant), saute dans la mousse
   (le devant de la baignoire est sur la toile de devant), ressort dans une grande serviette.
   Question : deux images d'une table → à GAUCHE, l'assiette pleine sur la nappe verte (avant, la bonne) ;
   à droite, l'assiette vide sur la nappe orange (après). 12 s de silence.
   Écart : à la fin de 02, les deux petites images montrent la flaque de boue et la serviette pliée, pas Ti Margo lui-même.
   ============================================================ */
FILMS['avant-apres']=function(outils){
  const DUR={'00-accroche':7.464,'01-avant':3.316,'02-apres':13.805,'03-question':9.787,'03b-reponse':12.456,'04-jeu':15.097};
  const XM=470, XB=1230;   /* corr-3 : XM 470, la queue loin du rebord de la baignoire */                               /* Ti Margo devant la baignoire ; dans la baignoire */
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,ava,apr,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tBoue0=m0('boue'), tOh=m0('oh'), tVite=m0('vite'), tBain0=m0('bain');
  const m1=m('01-avant'), tAvant1=m1('avant'), tBoue1=m1('boue');
  const m2=m('02-apres'), tPlouf=m2('plouf'), tLave=m2('lave'), tFr1=m2('frotte',1), tFr2=m2('frotte',2), tApres2=m2('apres',1), tPropre2=m2('propre',1),
    tAvant2=m2('avant'), tBoue2=m2('boue'), tApres2b=m2('apres',2), tPropre2b=m2('propre',2);
  const mq=m('03-question'), tRepas=mq('repas'), tImages=mq('images'), tMontre=mq('montre');
  const mr=m('03b-reponse'), tAvantR=mr('avant'), tPleine=mr('pleine'), tVerte=mr('verte'), tApresR=mr('apres'), tVide=mr('vide'), tMiam=mr('miam');
  const mj=m('04-jeu'), tLit1=mj('lit',1), tFais=mj('fais'), tAvantJ=mj('avant'), tApresJ=mj('apres'), tBye=mj('bientot');

  function decor(c){ /* la salle de bain claire : le carrelage au mur, le sol */
    c.fillStyle='#e3f6fb'; c.fillRect(0,0,1920,780); c.strokeStyle='#c3e6ef'; c.lineWidth=4;
    for(let x=0;x<1920;x+=110){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,780); c.stroke(); } for(let y=0;y<780;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#a5d8ff'; c.fillRect(0,500,1920,26);
    const g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#f1f3f5'); g.addColorStop(1,'#dee2e6'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(134,142,150,.35)'; c.lineWidth=3; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,780); c.lineTo(x+(x-960)*.3,1080); c.stroke(); } c.beginPath(); c.moveTo(0,900); c.lineTo(1920,900); c.stroke();
    /* le miroir et le lavabo, tout à droite ; le tapis */
    c.fillStyle='#d0ebff'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(1650,170,220,260,30); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(1630,470,260,60,20); c.fill(); c.stroke(); c.fillRect(1730,530,60,250); c.strokeRect(1730,530,60,250); }
  /* la baignoire : le fond et la mousse (derrière Ti Margo), puis le devant (toile de devant) */
  function bainFond(c,T){ c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(XB,640,370,40,0,0,7); c.fill();
    c.fillStyle='#fff'; for(const [a,b,r_] of [[-300,610,46],[-220,590,56],[-120,600,50],[100,595,54],[200,585,60],[300,605,48]]){ c.beginPath(); c.arc(XB+a,b+4*Math.sin(T*2+a),r_,0,7); c.fill(); } }
  function bainDevant(c,T,splash){ c.save(); c.lineJoin='round';
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.moveTo(XB-380,640); c.lineTo(XB+380,640); c.quadraticCurveTo(XB+380,990,XB+250,990); c.lineTo(XB-250,990); c.quadraticCurveTo(XB-380,990,XB-380,640); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(XB-390,628,780,30,15); c.fill(); c.stroke();
    c.fillStyle='#868e96'; for(const dx of [-280,280]){ c.beginPath(); c.ellipse(XB+dx,1000,30,18,0,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.96)'; c.strokeStyle='rgba(165,216,255,.9)'; c.lineWidth=4;
    for(const [a,b,r_] of [[-330,615,44],[-250,600,52],[-160,612,46],[-70,606,40],[60,610,42],[150,600,50],[250,612,46],[330,604,40]]){ c.beginPath(); c.arc(XB+a,b+3*Math.sin(T*2.4+a),r_,0,7); c.fill(); c.stroke(); }
    if(splash>0){ const v=splash; c.fillStyle=`rgba(116,192,252,${.9*(1-v)})`; for(let k=0;k<9;k++){ const a=-Math.PI*(.1+.8*k/8); c.beginPath(); c.arc(XB+Math.cos(a)*260*v*1.4,600+Math.sin(a)*240*v-90*v*v,18,0,7); c.fill(); } }
    c.restore(); }
  /* les taches de boue sur Ti Margo (toile de devant), autour de son milieu x ; z = opacité */
  function boue(c,x,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle='#7a4a1e';
    for(const [a,b,rx,ry] of [[-20,640,34,24],[30,700,28,20],[-40,760,22,16],[-60,880,26,18],[45,870,30,20],[20,420,22,15],[-35,470,16,12],[60,560,18,14]]){ c.beginPath(); c.ellipse(x+a,b,rx,ry,.3,0,7); c.fill(); }
    c.fillStyle='#5c3a1e'; for(const [a,b] of [[-10,650],[38,706],[-52,886],[50,876]]){ c.beginPath(); c.arc(x+a,b,8,0,7); c.fill(); } c.restore(); }
  /* les traces de pas boueuses sur le sol, derrière lui */
  function pasBoue(c,n,z){ if(z<=0) return; c.save(); c.globalAlpha=z*.8; c.fillStyle='#7a4a1e'; for(let k=0;k<n;k++){ const x=60+k*85, y=k%2?990:1025; c.beginPath(); c.ellipse(x,y,22,13,0,0,7); c.fill(); for(const d of [-14,0,14]){ c.beginPath(); c.arc(x+22,y+d*.8,6,0,7); c.fill(); } } c.restore(); }
  /* la grande serviette (toile de devant) */
  function serviette(c,x,z,T){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle='#ffa8a8'; c.strokeStyle='#e03131'; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); c.moveTo(x-150,575); c.quadraticCurveTo(x,545,x+150,575); c.lineTo(x+170,870); c.quadraticCurveTo(x,890,x-170,870); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=10; for(const y of [820,845]){ c.beginPath(); c.moveTo(x-166,y); c.quadraticCurveTo(x,y+20,x+166,y); c.stroke(); }
    c.fillStyle='#fff9db'; for(let k=0;k<6;k++){ const a=k*1.05+T*1.6, rr=230+20*Math.sin(T*3+k), px=x+Math.cos(a)*rr, py=600+Math.sin(a)*rr*.8, s=10+6*Math.sin(T*5+k);
      c.beginPath(); for(let j=0;j<8;j++){ const b=j*Math.PI/4, q_=j%2?s*.35:s; c.lineTo(px+Math.cos(b)*q_,py+Math.sin(b)*q_); } c.closePath(); c.fill(); } c.restore(); }
  /* les deux petites images de la fin de 02 : la flaque de boue (avant), la serviette pliée (après) */
  function petites(c,z,lA,lP){ if(z<=0) return; c.save(); c.globalAlpha=z;
    for(const [x,i,l] of [[1080,0,lA],[1420,1,lP]]){   /* corr-3 : loin du miroir (1650) */ if(l>0) haloPS(c,cc=>cc.roundRect(x-150,120,300,260,26),l,{ep:22});
      c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.roundRect(x-150,120,300,260,26); c.fill(); c.stroke();
      if(!i){ c.fillStyle='#7a4a1e'; c.beginPath(); c.ellipse(x,290,110,44,0,0,7); c.fill(); for(const [a,b,r_] of [[-90,220,16],[70,210,20],[10,180,12],[-30,240,10]]){ c.beginPath(); c.arc(x+a,b,r_,0,7); c.fill(); } }
      else { c.fillStyle='#ffa8a8'; c.strokeStyle='#e03131'; c.lineWidth=6; for(const dy of [0,-44]){ c.beginPath(); c.roundRect(x-100,300+dy,200,50,12); c.fill(); c.stroke(); }
        c.fillStyle='#fff9db'; for(const [a,b] of [[-110,180],[100,170],[0,160]]){ c.beginPath(); for(let j=0;j<8;j++){ const bb=j*Math.PI/4, q_=j%2?6:16; c.lineTo(x+a+Math.cos(bb)*q_,b+Math.sin(bb)*q_); } c.closePath(); c.fill(); }
        c.strokeStyle='#ffd43b'; c.lineWidth=5; for(const [a,b] of [[-110,180],[100,170],[0,160]]){ c.beginPath(); c.arc(x+a,b,20,0,7); c.stroke(); } } }
    c.restore(); }
  /* une image du repas : 0 l'assiette pleine sur la nappe verte, 1 l'assiette vide sur la nappe orange */
  function repas(c,i,z,l,pale){ if(z<=0) return; const x=[1000,1580][i], y0=190, w=520, h=560; c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,h,34),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,h,34); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,h-8,30); c.clip();
    c.fillStyle=i?'#ff922b':'#51cf66'; c.fillRect(x-w/2,y0,w,h); c.fillStyle=i?'rgba(255,255,255,.25)':'rgba(255,255,255,.22)'; for(let k=-w;k<w;k+=70){ c.fillRect(x+k,y0,30,h); }
    const cy=y0+h/2+10; ombrePS(c,x,cy+20,220,40,.3); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.ellipse(x,cy,210,150,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#e9ecef'; c.lineWidth=5; c.beginPath(); c.ellipse(x,cy,150,105,0,0,7); c.stroke();
    if(!i){ c.fillStyle='#ffe8a1'; c.strokeStyle='#e8a400'; c.lineWidth=5; c.beginPath(); c.ellipse(x-40,cy-10,100,70,0,0,7); c.fill(); c.stroke();
      c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(x-60,cy-30,36,18,-.3,0,7); c.fill();
      c.fillStyle='#fd7e14'; c.strokeStyle='#d9480f'; c.lineWidth=4; for(const [a,b] of [[70,-30],[100,10],[60,40],[110,-60]]){ c.beginPath(); c.arc(x+a,cy+b,22,0,7); c.fill(); c.stroke(); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(x+a,cy+b,9,0,7); c.fill(); c.fillStyle='#fd7e14'; } }
    else { c.fillStyle='rgba(232,164,0,.25)'; c.beginPath(); c.ellipse(x-30,cy+10,40,18,.2,0,7); c.fill(); }
    /* la cuillère */
    c.save(); c.translate(i?x+40:x+140,i?cy:cy+110); c.rotate(i?-.5:-1.3); if(!i) c.scale(.75,.75);  /* pleine : en bas à droite, le manche loin du bord de l'image */ c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-70,30,42,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-30,18,150,8); c.fill(); c.stroke(); c.restore();
    c.restore(); c.restore(); }
  /* le jeu : le lit défait, puis fait */
  function lit(c,T){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1920,800); c.fillStyle='rgba(255,212,120,.22)'; for(let x=0;x<1920;x+=96) c.fillRect(x,0,44,800);
    const g=c.createLinearGradient(0,800,0,1080); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); c.fillStyle=g; c.fillRect(0,800,1920,280); c.fillStyle='#fff'; c.fillRect(0,792,1920,14);
    const z=entreE(T,jeu+.3,jeu+.9), u=douxE(entreE(T,tFais-.2,tFais+1.2)); if(z<=0) return; c.save(); c.globalAlpha=z;
    lueurPS(c,1280,700,520,240,Math.max(luPS(T,tAvantJ-.2,tAvantJ+.8),luPS(T,tApresJ-.2,tApresJ+1)));
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(820,430,60,450,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(1700,620,50,260,12); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(870,700,840,90,18); c.fill(); c.stroke();
    /* l'oreiller : par terre (avant), en place (après) */
    const ox=960+(1-u)*-0, oy=650+(1-u)*270; c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.save(); c.translate(1000,oy);  /* 1000 : par terre, loin du pied du lit */ c.rotate((1-u)*.5); c.beginPath(); c.ellipse(0,0,100,46,0,0,7); c.fill(); c.stroke(); c.restore();
    /* la couverture : en boule (avant), bien tirée (après) */
    c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=7;
    if(u<1){ c.save(); c.globalAlpha=z*(1-u); c.beginPath(); c.moveTo(1150,700); c.quadraticCurveTo(1180,560,1320,600); c.quadraticCurveTo(1420,520,1500,640); c.quadraticCurveTo(1640,650,1620,780); c.quadraticCurveTo(1500,860,1400,780); c.quadraticCurveTo(1300,880,1200,790); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#d0ebff'; c.lineWidth=6; c.beginPath(); c.moveTo(1240,660); c.quadraticCurveTo(1330,620,1400,680); c.moveTo(1440,620); c.quadraticCurveTo(1520,640,1560,720); c.stroke(); c.restore(); }
    if(u>0){ c.save(); c.globalAlpha=z*u; c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(1080,660,630,160,20); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.fillRect(1080,680,630,26); c.restore(); }
    c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ lit(fond,T); K.nuit(T); return; }
    if(T<q){ bainFond(fond,T);
      pasBoue(fond,Math.min(5,Math.floor((T-acc)/.3)),T<apr?1:1-entreE(T,tApres2-.5,tApres2+.5));
      const enB=T>=tPlouf-.05&&T<tApres2-1.1, spl=entreE(T,tPlouf-.05,tPlouf+.7);
      bainDevant(dev,T,spl>0&&spl<1?spl:0);
      boue(dev,window.MINI?XM:ouEst(T)[0],T<tPlouf-.9?1:1-entreE(T,tPlouf-.9,tPlouf-.5));
      if(T>=tApres2-.6&&T<q) serviette(dev,XM,entreE(T,tApres2-.6,tApres2),T);
      if(T>=tAvant2-.6) petites(fond,entreE(T,tAvant2-.6,tAvant2),luPS(T,tAvant2-.2,tBoue2+1.2),luPS(T,tApres2b-.2,tPropre2b+1.4));
      if(T<acc+3.5) ceinturePS(fond,720,1012,.6); }   /* ml4 : loin du pied de la baignoire */
    else { const enR=T>=r, z=enR?1:entreE(T,q+.2,q+.9);
      /* corr-3 : l'écran repeint en entier, opaque (mur crème, sol) : plus de lavabo ni de miroir en transparence */
      fond.fillStyle='#fff9db'; fond.fillRect(0,0,1920,780); { const g=fond.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#f1f3f5'); g.addColorStop(1,'#dee2e6'); fond.fillStyle=g; fond.fillRect(0,780,1920,300); }
      const lI=enR?[luPS(T,tAvantR-.3),luPS(T,tApresR-.2,tVide+1.4)*.9]:[luPS(T,tImages-.2,tImages+1.2)*.5,luPS(T,tImages-.2,tImages+1.2)*.5];
      repas(fond,0,z,lI[0],false); repas(fond,1,z,lI[1],enR); }
    K.nuit(T); }

  /* où est Ti Margo : il arrive, saute dans le bain, ressort */
  function ouEst(T){ if(T>=q) return [300,0,false];
    if(T<acc+1.4) return [290+(XM-290)*douxE(entreE(T,acc,acc+1.4)),0,T>=acc&&T<acc+1.4]   /* ml4 : part de 290, entier dans l'image */;
    if(T<tPlouf-.9) return [XM,0,false];
    if(T<tPlouf-.05){ const u=entreE(T,tPlouf-.9,tPlouf-.05); return [XM+(XB-XM)*douxE(u),H_PS(260)*Math.sin(Math.PI*u),false]; }
    if(T<tApres2-1.1) return [XB,0,false];
    if(T<tApres2-.6){ const u=entreE(T,tApres2-1.1,tApres2-.6); return [XB+(XM-XB)*douxE(u),H_PS(200)*Math.sin(Math.PI*u),false]; }
    return [XM,0,false]; }

  miniPS(tPropre2+.5,'<span style="color:#7a4a1e">Avant</span>…<br><span style="color:#1971c2">après</span> !',{y:40,fs:76,x:860,w:520});
  const f=K.film({ titre:'Le bain', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); const [x,y,va]=window.MINI?[XM,0,false]:ouEst(T);
      scene.x=X_PS(x); scene.y=y; scene.taille=1; scene.ry=va?1.25:.2;
      if(va){ marcher(T,P); return; }
      if(T<acc+2.6) g.salut(T-acc-1.2,1.4);
      else if(T<ava) T>=tOh-.3&&T<tVite-.3?g.ouvre():(T>=tVite-.3?g.montre():g.regarde());
      else if(T<apr) g.regarde();
      else if(T<q){ if(T>=tFr1-.3&&T<tFr2+.8) g.donne(); else if(T>=tApres2-.6&&T<tAvant2-.3) g.fier(); else if(T>=tAvant2-.3) g.montre(); else g.ouvre(); }
      else if(T<r) T<K.fin('03-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tApresR-.6&&T<tVide?g.donne():(T>=tMiam-.3?g.fier():g.montre());
      else if(T<tBye-.2) T>=tLit1-.5&&T<tApresJ+.8?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
