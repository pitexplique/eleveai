/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 23 : « Le petit train » (micro ps_motif_cache), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§22, numéro 23 à la suite du lot 2). Je dis les couleurs tout haut,
   et je devine celle qui est cachée. Mot nouveau : caché. Aucun nombre dit ni montré.
   Le train de la fête foraine sur son estrade, la locomotive à gauche (devant). 01 : le tunnel est au bout, à droite, le train entier devant nous ;
   02 : le train recule, le troisième wagon entre dans le tunnel ; il avance, le wagon rouge ressort.
   Question (un autre train, le tunnel au milieu, sur le quatrième wagon) → le wagon BLANC, à droite ; le vert, à gauche. 12 s de silence.
   ============================================================ */
FILMS['motif-cache']=function(outils){
  const DUR={'00-accroche':6.931,'01-couleurs':11.758,'02-tunnel':14.601,'03-question':14.59,'03b-reponse':14.857,'04-jeu':17.031};
  const RY=700, SP=160, WW=136, X0=873, XL=720;       /* les rails ; l'écart des wagons ; le 1er wagon ; la locomotive (au repos) */
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,cou,tun,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFete=m0('foraine'), tTrain0=m0('train');
  const m1=m('01-couleurs'), tC1=[m1('rouge',1),m1('jaune',1),m1('rouge',2),m1('jaune',2),m1('rouge',3),m1('jaune',3)], tPareil=m1('pareil');
  const m2=m('02-tunnel'), tCache=m2('cache'), tTun=m2('tunnel'), tR2=m2('rouge',1), tJ2=m2('jaune',1), tApres=m2('apres'), tRouge2=m2('rouge',2), tAv2=m2('avance'), tVoila2=m2('voila'), tRouge3=m2('rouge',3);
  const mq=m('03-question'), tAutre=mq('autre'), tQ=[mq('vert',1),mq('blanc',1),mq('vert',2)], tQuel=mq('quel');
  const mr=m('03b-reponse'), tPr=[mr('vert',1),mr('blanc',1),mr('vert',2),mr('blanc',2),mr('vert',3),mr('blanc',3)], tBlanc=mr('blanc',4), tAvR=mr('avance'), tVoilaR=mr('voila');
  const mj=m('04-jeu'), tJ=[mj('cuillere',1),mj('livre',1),mj('cuillere',2),mj('livre',2)], tTorchon=mj('torchon'), tDevine=mj('devine'), tBye=mj('bientot');

  const CO={rouge:['#ff6b6b','#c92a2a'],jaune:['#ffe066','#e8a400'],vert:['#69db7c','#2b8a3e'],blanc:['#ffffff','#868e96']};

  function decor(c){ /* le ciel, la grande roue au loin, les fanions */
    let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    nuagePS(c,300,120,.9); nuagePS(c,1150,90,.7);
    c.strokeStyle='rgba(134,142,150,.55)'; c.lineWidth=8; c.beginPath(); c.arc(1600,300,230,0,7); c.stroke(); c.lineWidth=5;
    for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(1600,300); c.lineTo(1600+230*Math.cos(a),300+230*Math.sin(a)); c.stroke();
      c.fillStyle=['#ffa8a8','#ffec99','#a5d8ff','#b2f2bb'][k%4]; c.beginPath(); c.roundRect(1600+230*Math.cos(a)-22,300+230*Math.sin(a)-4,44,34,8); c.fill(); }
    c.beginPath(); c.moveTo(1520,560); c.lineTo(1600,300); c.lineTo(1680,560); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,40); c.quadraticCurveTo(700,150,1300,30); c.stroke();
    for(let k=0;k<14;k++){ const x=40+k*90, y=40+110*Math.sin(Math.PI*k/14)*.9; c.fillStyle=['#e03131','#fab005','#1c7ed6','#2f9e44'][k%4]; c.beginPath(); c.moveTo(x-22,y); c.lineTo(x+22,y); c.lineTo(x,y+44); c.closePath(); c.fill(); }
    /* le sol de la fête */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#e9d8a6'); g.addColorStop(1,'#d4b483'); c.fillStyle=g; c.fillRect(0,760,1920,320);
    /* l'estrade du petit train et ses rails */
    c.fillStyle='#c98a4b'; c.strokeStyle='#7c4f30'; c.lineWidth=6; c.beginPath(); c.rect(590,RY+12,1340,70); c.fill(); c.stroke();
    c.strokeStyle='rgba(124,79,48,.5)'; c.lineWidth=4; for(let x=640;x<1920;x+=110){ c.beginPath(); c.moveTo(x,RY+12); c.lineTo(x,RY+82); c.stroke(); }
    c.fillStyle='#868e96'; c.fillRect(590,RY+4,1340,10); c.fillStyle='#5c3a1e'; for(let x=600;x<1920;x+=48) c.fillRect(x,RY+12,26,8); }

  /* un wagon d'enfant : milieu x, couleur, lumière */
  function wagon(c,x,co,l=0,attelage=true){ lueurPS(c,x,RY-70,WW*.75,110,l); const [cl,cf]=CO[co]; c.save(); c.lineJoin='round';
    c.fillStyle='#495057'; for(const dx of [-38,38]){ c.beginPath(); c.arc(x+dx,RY-12,22,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const dx of [-38,38]){ c.beginPath(); c.arc(x+dx,RY-12,8,0,7); c.fill(); }
    c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.roundRect(x-WW/2,RY-150,WW,124,16); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.roundRect(x-WW/2+16,RY-136,WW-32,40,10); c.fill();
    if(attelage){ c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(x+WW/2,RY-50); c.lineTo(x+WW/2+24,RY-50); c.stroke(); } c.restore(); }
  /* la locomotive bleue, cheminée et cloche */
  function loco(c,x){ c.save(); c.lineJoin='round';
    c.fillStyle='#495057'; for(const dx of [-50,40]){ c.beginPath(); c.arc(x+dx,RY-16,28,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const dx of [-50,40]){ c.beginPath(); c.arc(x+dx,RY-16,10,0,7); c.fill(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(x-80,RY-140,160,104,14); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x+6,RY-250,74,116,12); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(x+20,RY-232,46,44,8); c.fill();
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.beginPath(); c.roundRect(x+0,RY-266,86,22,8); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x-62,RY-140); c.lineTo(x-68,RY-208); c.lineTo(x-30,RY-208); c.lineTo(x-36,RY-140); c.closePath(); c.fill();
    c.fillStyle='#fab005'; c.beginPath(); c.arc(x-60,RY-80,16,0,7); c.fill(); c.restore(); }
  /* un train : décalage dx, couleurs des 6 wagons, lumières */
  function train(c,dx,cols,ls=[]){ loco(c,XL+dx); cols.forEach((co,i)=>wagon(c,X0+i*SP+dx,co,ls[i]||0,i<cols.length-1)); }
  /* le tunnel : une colline de pierres, opaque, centrée en x */
  function tunnel(c,x,l=0){ const w=184; if(l>0) haloPS(c,cc=>{ cc.moveTo(x-w/2,RY+4); cc.lineTo(x-w/2,RY-200); cc.quadraticCurveTo(x,RY-330,x+w/2,RY-200); cc.lineTo(x+w/2,RY+4); },l,{ep:22});
    c.save(); c.fillStyle='#8ce99a'; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,RY+4); c.lineTo(x-w/2,RY-200); c.quadraticCurveTo(x,RY-330,x+w/2,RY-200); c.lineTo(x+w/2,RY+4); c.closePath(); c.fill(); c.stroke();
    c.clip(); c.fillStyle='rgba(43,138,62,.35)'; for(const [a,b,r] of [[-40,-60,22],[30,-120,26],[-20,-190,20],[50,-40,18],[0,-260,18]]){ c.beginPath(); c.arc(x+a,RY+b,r,0,7); c.fill(); }
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(x+sx*w/2-(sx>0?22:0),RY-170,22,174,4); c.fill(); c.stroke(); } c.restore(); }
  /* le jeu */
  function cuillere(c,x,y,z,l){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,110,180,l); c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=7;
    c.beginPath(); c.ellipse(x,y-90,62,84,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-16,y-10,32,190,14); c.fill(); c.stroke(); c.fillStyle='rgba(138,90,43,.3)'; c.beginPath(); c.ellipse(x,y-90,38,58,0,0,7); c.fill(); c.restore(); }
  function livre(c,x,y,z,l){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,130,150,l); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(x-90,y-120,180,240,10); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x+74,y-110,14,220); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x,y-10,44,0,7); c.fill(); c.restore(); }
  function torchon(c,x,y,u){ if(u<=0) return; const v=douxE(u); c.save(); c.translate(x,y-280*(1-v)); c.globalAlpha=Math.min(1,u*2); c.fillStyle='#fff'; c.strokeStyle='#c92a2a'; c.lineWidth=7;
    c.beginPath(); c.moveTo(-130,-170); c.quadraticCurveTo(0,-215,130,-170); c.lineTo(150,200); c.quadraticCurveTo(0,180,-150,200); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip();
    c.fillStyle='rgba(224,49,49,.55)'; for(let k=-150;k<160;k+=60){ c.fillRect(k,-220,26,440); c.fillRect(-160,k,320,26); } c.restore(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const xs=[860,1120,1380,1640], Y=[574,634,574,634];  /* tout posé sur la planche (haut y 760) */
      fond.fillStyle='#ffd8a8'; fond.strokeStyle='#c2570c'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(720,760,1080,34,12); fond.fill(); fond.stroke();
      xs.forEach((x,i)=>{ const z=entreE(T,tJ[i]-.6,tJ[i]), l=luPS(T,tJ[i]-.1,tJ[i]+1); (i%2?livre:cuillere)(fond,x,Y[i],z,l); });
      torchon(fond,xs[2],570,entreE(T,tTorchon-.8,tTorchon)); }
    else if(T>=q){ const enR=T>=r, cols=['vert','blanc','vert','blanc','vert','blanc'], B=SP, XT=X0+3*SP+B;  /* B : le train de la question part un wagon plus à droite, la loco s'arrête loin de la queue */
      const ls=cols.map((co,i)=>enR?Math.max(luPS(T,tPr[i]-.15,tPr[i]+.5)*.95,i===3?luPS(T,tVoilaR-.3):0):(i<3?luPS(T,tQ[i]-.2,tQ[i]+.6):0));
      const dx=B-(enR?SP*douxE(entreE(T,tAvR,tAvR+1.3)):0);
      train(fond,dx,cols,ls);
      const lT=enR?luPS(T,tPr[3]-.15,tPr[3]+.5)*(dx>B-SP*.3?1:0):luPS(T,tQuel-.2,K.fin('03-question'))*.8;
      tunnel(fond,XT,lT);
      /* les deux wagons à choisir, sur leur bout de rail : vert à gauche, blanc à droite */
      for(const [x,co,l] of [[1060,'vert',0],[1480,'blanc',enR?luPS(T,tBlanc-.3):0]]){ fond.save(); fond.translate(x,1020); fond.scale(1.5,1.5); fond.translate(-x,-RY); fond.fillStyle='#868e96'; fond.fillRect(x-110,RY+4,220,10); wagon(fond,x,co,l); fond.restore(); } }
    else { const cols=['rouge','jaune','rouge','jaune','rouge','jaune'], XT=1840, rec=X0*0+XT-(X0+2*SP);
      let dx;
      if(T<cou) dx=1300*(1-douxE(entreE(T,tTrain0-.4,cou+2.4)));
      else if(T<tun) dx=1300*(1-douxE(entreE(T,tTrain0-.4,cou+2.4)));
      else dx=rec*douxE(entreE(T,tun+.2,tTun-.1))-SP*douxE(entreE(T,tAv2-.1,tAv2+1.3));
      const ls=cols.map((co,i)=>T<tun?luPS(T,tC1[i]-.2,tC1[i]+.6)*.95+(i===0?0:0):(i===0?luPS(T,tR2-.2,tR2+.6):i===1?luPS(T,tJ2-.2,tJ2+.6):i===2?luPS(T,tVoila2-.3):0));
      if(T>=cou&&T<tun){ const lp=luPS(T,tPareil-.3); ls.forEach((v,i)=>ls[i]=Math.max(v,lp*.8)); }
      train(fond,dx,cols,ls);
      tunnel(fond,XT,T>=tun?Math.max(luPS(T,tCache-.3,tTun+.8),luPS(T,tApres-.3,tRouge2+.8)):0);
      if(T<cou) ceinturePS(fond,1220,900,.7); }
    K.nuit(T); }

  miniPS(tApres+.3,'Un wagon est <span style="color:#2b8a3e">caché</span> !<br>Lequel ?',{y:250,fs:70,x:700,w:820});  /* plus haut : loin du train */
  const f=K.film({ titre:'Le petit train', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<cou) T>=tTrain0-.4?g.montre():g.ouvre();
      else if(T<tun) T>=tPareil-.3?g.fier():g.regarde();
      else if(T<q) (T>=tR2-.3&&T<tRouge2+.6)?g.montre():(T>=tVoila2-.2?g.fier():g.regarde());
      else if(T<r) T<K.fin('03-question')?(T<tQuel?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tBlanc-.3&&T<tAvR?g.fier():(T>=tVoilaR-.3?g.fier():g.montre());
      else if(T<tBye-.2) (T>=tTorchon-.4&&T<tDevine+.6)?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
