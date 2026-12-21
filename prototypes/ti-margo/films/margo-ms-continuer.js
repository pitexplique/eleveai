/* MOYENNE SECTION, SHORT 03 « Les lampions de la fête » (ms_motif_continuer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §1.
   (Le paysage est le pilote « Le collier d'Engel », films/margo-ms-paysage-continuer.js.) Une place de village, le soir.
   Le fil : orange, orange, violet, orange, orange, violet ; chaque lampion s'allume quand sa couleur est dite.
   Question : le fil continue, orange, orange, une place vide (juste sous le violet) ; trois cartes : orange à gauche, vert au milieu,
   VIOLET à droite → le violet, qui monte sur le fil. Jeu : cuillère, cuillère, fourchette… 12 s de silence. Ti Margo seul. */
FILMS['continuer']=function(outils){
  /* relecture 4 : lampions un peu plus grands (LS) ; la carte violette garde son lampion quand elle s'allume ; une nappe à carreaux au jeu */
  const XL=k=>105+k*174, Y1=340, Y2=580, CX=[190,540,890], CY=950, LS=1.12;
  const LA={orange:['#ff922b','#d9480f','#ffd8a8'],violet:['#9775fa','#5f3dc4','#e5dbff'],vert:['#69db7c','#2b8a3e','#d3f9d8']};
  const MO=['orange','orange','violet'], CH=['orange','vert','violet'];
  const DUR={'00-accroche':15.6,'01-question':10.779,'01b-reponse':14.088,'02-jeu':15.504};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tFete=a0('fete'), tLamp=a0('lampions'), ta=[a0('orange',1),a0('orange',2),a0('violet',1),a0('orange',3),a0('orange',4),a0('violet',2)];
  const mq=m('01-question'), tCont=mq('continue'), tq=[mq('orange',1),mq('orange',2)], tQuel=mq('quel'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tr=[...Array(9).keys()].map(k=>mr(MO[k%3],k%3===2?Math.floor(k/3)+1:2*Math.floor(k/3)+k%3+1)), tLampV=mr('violet',4);
  const mj=m('02-jeu'), tj=[mj('cuillere',1),mj('cuillere',2),mj('fourchette')], tEncore=mj('encore'), tApres=mj('apres'), tBye=mj('bientot');

  /* le fil tendu, qui pend un peu */
  const pend=(x,y,f=40)=>y+f*4*(x/1080)*(1-x/1080);
  function decor(c){ /* la place du village, le soir : le ciel, les étoiles, les maisons aux fenêtres allumées, les deux poteaux, les pavés */
    const g=c.createLinearGradient(0,0,0,1250); g.addColorStop(0,'#1b2559'); g.addColorStop(1,'#4c5fa8'); c.fillStyle=g; c.fillRect(0,0,1080,1250);
    c.fillStyle='rgba(255,255,255,.85)'; for(let k=0;k<30;k++){ c.beginPath(); c.arc((k*331+40)%1080,40+(k*97)%300,2.5+k%2,0,7); c.fill(); }
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(900,150,48,0,7); c.fill(); c.fillStyle='#1b2559'; c.beginPath(); c.arc(924,134,44,0,7); c.fill();
    for(const [x,w,h,co] of [[-20,260,330,'#2b3a67'],[230,220,400,'#34457a'],[440,240,300,'#2b3a67'],[670,200,380,'#34457a'],[860,240,320,'#2b3a67']]){ const yb=1250; c.fillStyle=co; c.fillRect(x,yb-h,w,h);
      c.beginPath(); c.moveTo(x-14,yb-h); c.lineTo(x+w/2,yb-h-80); c.lineTo(x+w+14,yb-h); c.closePath(); c.fill();
      c.fillStyle='#ffd43b'; for(let i=0;i<2;i++) for(let j=0;j<2;j++) c.fillRect(x+30+i*(w-100),yb-h+50+j*110,40,56); }
    c.fillStyle='#8a7560'; c.fillRect(0,1250,1080,670); c.strokeStyle='rgba(60,45,30,.4)'; c.lineWidth=4;
    for(let y=1290,k=0;y<1920;y+=70,k++){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); for(let x=(k%2)*60;x<1080;x+=120){ c.beginPath(); c.moveTo(x,y-70); c.lineTo(x,y); c.stroke(); } }
    c.fillStyle='#495057'; for(const x of [22,1058]){ c.fillRect(x-10,Y1-30,20,1300); } }
  function fil(c,y){ c.save(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); for(let i=0;i<=40;i++){ const x=1080*i/40; i?c.lineTo(x,pend(x,y)):c.moveTo(x,y); } c.stroke(); c.restore(); }
  /* un lampion pendu au fil en (x, yFil) ; allume (0 → 1) ; l = halo doré ; pa = lueur pâle ; s = la taille */
  function lampion(c,x,yF,nom,{allume=0,l=0,pa=0,s=1,z=1,corde=true}={}){ if(z<=0) return; const [co,tr,cl]=LA[nom], rx=56*s, ry=64*s, cy=yF+24*s+ry;
    if(pa>0) lueurMS(c,x,cy,rx*2.1,ry*2,pa*.7); if(allume>0) lueurMS(c,x,cy,rx*1.8,ry*1.6,allume*.55); if(l>0){ lueurMS(c,x,cy,rx*2.3,ry*2.1,l*.9); haloMS(c,cc=>cc.ellipse(x,cy,rx*1.2,ry*1.18,0,0,7),l,{ep:16}); }
    c.save(); c.translate(x,cy); c.scale(z,z); c.lineJoin='round';
    if(corde){ c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-ry-24*s); c.lineTo(0,-ry); c.stroke(); }
    const g=c.createRadialGradient(0,0,4,0,0,ry); g.addColorStop(0,allume>0?cl:co); g.addColorStop(.55,co); g.addColorStop(1,co); c.fillStyle=g; c.strokeStyle=tr; c.lineWidth=5;
    c.beginPath(); c.ellipse(0,0,rx,ry,0,0,7); c.fill(); c.stroke();
    c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.25)'; for(const k of [.35,.7]){ c.beginPath(); c.ellipse(0,0,rx*k,ry,0,0,7); c.stroke(); } c.beginPath(); c.moveTo(0,-ry); c.lineTo(0,ry); c.stroke();
    if(allume<1){ c.fillStyle=`rgba(20,25,50,${.38*(1-allume)})`; c.beginPath(); c.ellipse(0,0,rx,ry,0,0,7); c.fill(); }
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-rx*.45,-ry-8*s,rx*.9,16*s,4); c.fill(); c.beginPath(); c.roundRect(-rx*.45,ry-8*s,rx*.9,16*s,4); c.fill();
    c.strokeStyle=tr; c.lineWidth=4; for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(d*s,ry+8*s); c.lineTo(d*s*1.4,ry+30*s); c.stroke(); } c.restore(); }
  /* la place vide qui brille, sur le fil 2 */
  function placeVide(c,x,yF,l){ const cy=pend(x,yF)+(24+64)*LS; c.save(); if(l>0) lueurMS(c,x,cy,150,150,l*.8); c.fillStyle='rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(x,cy,62*LS,70*LS,0,0,7); c.fill();
    c.setLineDash([14,11]); c.strokeStyle='#fff'; c.lineWidth=6; c.stroke(); c.setLineDash([]); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(x,pend(x,yF)); c.lineTo(x,cy-70*LS); c.stroke(); c.restore(); }
  function cuillere(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y,70*s,130*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-9,-10,18,140,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-50,30,46,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-9,-62,8,16,0,0,7); c.fill(); c.restore(); }
  function fourchette(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y,70*s,130*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-8,0,16,110,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-22,-30,44,34,8); c.fill(); c.stroke(); for(const d of [-16,-5.5,5.5,16]){ c.beginPath(); c.roundRect(d-3.5,-86,7,60,3); c.fill(); c.stroke(); } c.restore(); }
  const dit=(T,t)=>lueurMA(T,t,t+.45,.15), yL=(k,Y)=>pend(XL(k),Y);

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* le jeu : sur la nappe de la fête, cuillère, cuillère, fourchette, et encore… et après ? */
      const X=k=>112+k*142, Y=690, TX=18, TW=1044;
      /* relecture 6 : une vraie table (deux pieds posés sur les pavés, la nappe qui retombe devant), plus large : la 7e place y tient avec sa lueur */
      ombreMS(fond,540,1342,540,30,.4);
      for(const x of [62,980]){ fond.save(); fond.fillStyle='#a9713d'; fond.strokeStyle='#5c3a1e'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(x,990,38,352,6); fond.fill(); fond.stroke(); fond.restore(); }
      { const pan=(y,h,rr)=>{ fond.save(); fond.fillStyle='#fff'; fond.strokeStyle='#c92a2a'; fond.lineWidth=7; fond.lineJoin='round'; fond.beginPath(); fond.roundRect(TX,y,TW,h,rr); fond.fill(); fond.save(); fond.clip(); fond.fillStyle='rgba(255,135,135,.28)'; for(let x=TX;x<TX+TW;x+=104) fond.fillRect(x,y,52,h); for(let b=380;b<1050;b+=104) fond.fillRect(TX,b,TW,52); fond.restore(); fond.stroke(); fond.restore(); };
        pan(960,74,[0,0,16,16]); fond.fillStyle='rgba(120,20,20,.13)'; fond.fillRect(TX+4,964,TW-8,66); pan(380,584,[30,30,6,6]); }
      /* relecture 4 : dès l'apparition de la nappe, un pot de couverts posé sur les pavés ; chaque couvert en sort et vole à sa place quand on le dit */
      const PX=k=>800+k*24, PY=1125, pose=k=>k%3===2?[Y-50,1.65,.8]:[Y-30,1.6,.78];
      fond.save(); fond.setLineDash([16,14]); fond.strokeStyle='rgba(134,142,150,.75)'; fond.lineWidth=6; for(let k=0;k<6;k++){ fond.beginPath(); fond.roundRect(X(k)-52,Y-205,104,410,22); fond.stroke(); } fond.restore();   /* les six places à remplir, en pointillés, dès le début du jeu */
      for(let k=0;k<6;k++){ const t=k<3?tj[k]:tEncore-.1+(k-3)*.3, u=(T-t+.1)/.6; if(u>0) continue; const [,,s0]=pose(k); k%3===2?fourchette(fond,PX(k),PY,s0):cuillere(fond,PX(k),PY+12,s0); }
      fond.save(); fond.fillStyle='#1c7ed6'; fond.strokeStyle='#0b4f8a'; fond.lineWidth=7; fond.beginPath(); fond.moveTo(762,1120); fond.lineTo(954,1120); fond.lineTo(936,1300); fond.lineTo(780,1300); fond.closePath(); fond.fill(); fond.stroke(); fond.fillStyle='rgba(255,255,255,.35)'; fond.fillRect(784,1148,148,16); fond.restore();
      for(let k=0;k<6;k++){ const t=k<3?tj[k]:tEncore-.1+(k-3)*.3, u=(T-t+.1)/.6; if(u<=0) continue; const [ty,s1,s0]=pose(k), v=douxE(bornMA(u)), [x,y]=volMA([PX(k),PY],[X(k),ty],u,160), c=u<1?dev:fond;
        k%3===2?fourchette(c,x,y,s0+(s1-s0)*v):cuillere(c,x,y,s0+(s1-s0)*v); }
      if(T>=tApres-.2){ fond.save(); lueurMS(fond,X(6),Y,92,240,luMS(T,tApres-.2)*.85); fond.setLineDash([18,14]); fond.strokeStyle='#17452a'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(X(6)-60,Y-210,120,420,22); fond.stroke(); fond.restore(); }
      K.nuit(T); return; }
    fil(fond,Y1);
    if(T<q){ for(let k=0;k<6;k++){ const z=zoom(T,tLamp-.4+k*.2,.3), al=luMS(T,ta[k]-.15,1e9,.3); lampion(fond,XL(k),yL(k,Y1),MO[k%3],{z,allume:al,l:dit(T,ta[k]),s:LS}); }
      if(T<tFete+2) ceintureMS(fond,540,900,.75);
      K.nuit(T); return; }
    const R=T>=r, uV=R?entreE(T,tr[8]-.55,tr[8]+.15):0;
    for(let k=0;k<6;k++) lampion(fond,XL(k),yL(k,Y1),MO[k%3],{allume:1,l:R?dit(T,tr[k]):0,s:LS});
    { const z=entreE(T,tCont-.6,tCont); if(z>0){ fond.save(); fond.globalAlpha=z; fil(fond,Y2); fond.restore(); } }
    for(let k=0;k<2;k++){ const z=zoom(T,tCont-.2+k*.2,.3), al=Math.max(luMS(T,tq[k]-.15,1e9,.3),R?1:0); lampion(fond,XL(k),yL(k,Y2),'orange',{z,allume:al,l:!R?dit(T,tq[k]):dit(T,tr[6+k]),s:LS}); }
    if(uV<1&&T>=tCont) placeVide(fond,XL(2),Y2,!R?luMS(T,tQuel-.3):luMS(T,tr[7]+.2,tr[8]));
    if(uV>=1) lampion(fond,XL(2),yL(2,Y2),'violet',{allume:1,l:Math.max(dit(T,tr[8]),luMS(T,tLampV-.3)),s:LS});
    if(T>=tQuel-.4) CH.forEach((n,i)=>{ const z=zoom(T,tQuel-.3+i*.15,.35), pa=!R?luMS(T,tMontre-.3):0, l=R&&i===2?luMS(T,tLampV-.3):0;
      dev.save(); dev.translate(CX[i],CY); dev.scale(z,z); dev.translate(-CX[i],-CY); if(pa>0) lueurMS(dev,CX[i],CY,180,160,pa*.75);
      carteMS(dev,CX[i],CY,250,200,{lueur:l}); lampion(dev,CX[i],CY-100,n,{allume:1,s:.85,corde:false}); dev.restore(); });
    if(uV>0&&uV<1){ const p=volMA([CX[2],CY-100],[XL(2),yL(2,Y2)],douxE(uV),140); lampion(dev,p[0],p[1],'violet',{allume:1,s:.85+(LS-.85)*douxE(uV),l:.6,corde:false}); }
    K.nuit(T); }

  miniMSv(tMontre+.9,'Quel lampion <span style="color:#d9480f">vient après</span> ?',{y:215,fs:58,x:90,w:900});
  const f=K.film({ titre:'Les lampions de la fête', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<ta[0]-.3?g.ouvre():g.montre();
      else if(T<r) T<tCont-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tr[0]-.3?g.ecoute():T<tLampV-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit(); P.jaw=.35; } } });
  f.question.rebours=12; return f;
};
