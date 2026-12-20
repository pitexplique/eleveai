/* MOYENNE SECTION 34 « La fusée de papier » (ms_forme_assembler), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §9.
   Je regarde le modèle pièce par pièce, et je pose chaque pièce à la même place. Une table de bricolage : à gauche le modèle sur sa carte
   (un grand triangle, deux carrés, deux petits triangles), à droite une feuille vide et cinq pièces de papier en vrac.
   Ti Margo construit de bas en haut ; il tourne le dernier petit triangle avant de le poser. « Trois, deux, un… Décollage ! » (trois doigts).
   Question : une autre fusée, il manque le petit triangle en bas à droite → le petit triangle vert, à gauche. 12 s de silence. */
FILMS['forme-assembler']=function(){
  const TAB=180, CARTE=[760,470,280,540], FEU=[1180,465,470,560], BM=[760,690,110], BF=[1180,720,180];
  const K=kitMS({'00-accroche':10.003,'01-regarder':14.223,'02-construire':18.733,'03-pareil':8.821,'04-question':12.076,'04b-reponse':14.904,'05-jeu':14.296},
    {atelier:decorAtelier,maison:decorMaison},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,reg,con,par]=K.t;
  const m0=K.m('00-accroche'), tFusee0=m0('fusee'), tModele0=m0('modele'), tPieces0=m0('pieces');
  const m1=K.m('01-regarder'), tModele1=m1('modele'), tGrand1=m1('grand'), tCarre1=m1('carre'), tCarre1b=m1('carre',2), tPetit1=m1('petit'), tCote1=m1('cote');
  const m2=K.m('02-construire'), tConstruis=m2('construis'), tCarre2=m2('carre'), tCarre2b=m2('carre',2), tDessus=m2('audessus'), tGrand2=m2('grand'), tHaut2=m2('haut'),
    tPetit2=m2('petit'), tCote2=m2('cote'), tPetit2b=m2('petit',2), tLautre=m2('lautre'), tTourne2=m2('tourne'), tPose2=m2('pose');
  const m3=K.m('03-pareil'), tCompare=m3('compare'), tPareil=m3('pareil'), tTrois=m3('trois'), tDeux=m3('deux'), tUn=m3('un'), tDecol=m3('decollage');
  const mq=K.m('04-question'), tFuseeQ=mq('fusee'), tModeleQ=mq('modele'), tPieceQ=mq('piece'), tLaquelle=mq('laquelle');
  const mr=K.m('04b-reponse'), tIci=mr('ici'), tPetitR=mr('petit'), tVerte=mr('verte'), tTourneR=mr('tourne'), tPoseR=mr('pose'), tFinie=mr('finie');
  const mj=K.m('05-jeu'), tCarresJ=mj('carres'), tTriJ=mj('triangles'), tInvente=mj('invente'), tFuseeJ=mj('fusee'), tMaison=mj('maison'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorAtelier(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1920,TAB); c.fillStyle='rgba(116,192,252,.18)'; for(let x=30;x<1920;x+=150) c.fillRect(x,0,75,TAB);
    /* des rouleaux de papier, un pot de crayons */
    [['#ff8787',80],['#ffd43b',150],['#69db7c',220],['#74c0fc',290]].forEach(([k,x])=>{ c.fillStyle=k; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(x,40,52,TAB-40,10); c.fill(); c.stroke(); });
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(400,90,90,90,12); c.fill(); for(const [k,d] of [['#e03131',-24],['#1c7ed6',0],['#2f9e44',24]]){ c.fillStyle=k; c.fillRect(445+d-6,30,12,64); }   /* relecture 4 : rouleaux et pot à gauche, hors du titre de la miniature */
    const g=c.createLinearGradient(0,TAB,0,1080); g.addColorStop(0,'#f1d4a8'); g.addColorStop(1,'#e0b47c'); c.fillStyle=g; c.fillRect(0,TAB,1920,900); c.fillStyle='#c4864a'; c.fillRect(0,TAB,1920,14);
    c.strokeStyle='rgba(138,90,43,.15)'; c.lineWidth=4; for(let y=TAB+70;y<1080;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } }
  function decorMaison(c){ chambreMS(c,{sol:700}); }

  /* ---------- les pièces de papier : vertices autour du centre, tournées de a ---------- */
  const FORMES={grand:S=>[[0,-S*.577],[S/2,S*.289],[-S/2,S*.289]],car:S=>[[-S/2,-S/2],[S/2,-S/2],[S/2,S/2],[-S/2,S/2]],petit:S=>{ const a=S*.55; return [[a/3,-2*a/3],[a/3,a/3],[-2*a/3,a/3]]; }};
  function poly(c,P,rr=6){ const n=P.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; c.moveTo(...mid(P[n-1],P[0])); for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n]; c.arcTo(a[0],a[1],b[0],b[1],rr); } c.closePath(); }
  const pts=(f,S,x,y,a)=>FORMES[f](S).map(([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]);
  function papier(c,f,S,x,y,a,coul,{l=0,ombre=0,vide=0,halo=0}={}){ const P=pts(f,S,x,y,a), ch=cc=>poly(cc,P);
    if(halo){ haloMS(c,ch,l,{ep:Math.max(14,S*.14)}); return; }   /* 1er passage : le halo seul, sous toutes les pièces */
    if(vide>0){ c.save(); lueurMS(c,x,y,S*.7,S*.7,vide*.8); c.setLineDash([14,10]); c.strokeStyle='#e8590c'; c.lineWidth=6; c.globalAlpha*=Math.max(.6,Math.min(1,vide)); c.beginPath(); ch(c); c.stroke(); c.restore(); return; }
    if(ombre>0){ c.save(); c.translate(12*ombre,16*ombre); c.fillStyle='rgba(60,40,20,.25)'; c.beginPath(); ch(c); c.fill(); c.restore(); }
    if(l>0) haloMS(c,ch,l,{ep:Math.max(14,S*.14)});
    const [cl,cf]=DE_MS[coul]; c.save(); c.lineJoin='round'; c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=Math.max(4,S*.04); c.beginPath(); ch(c); c.fill(); c.stroke(); c.restore(); }
  /* les places des cinq pièces dans une fusée de base B = [x du milieu, y du bas, S] */
  function places(B){ const [x,b,S]=B, a=S*.55; return { car1:[x,b-S/2,0], car2:[x,b-1.5*S,0], grand:[x,b-2*S-S*.289,0], petit1:[x-S/2-a/3,b-a/3,0], petit2:[x+S/2+a/3,b-a/3,Math.PI/2] }; }
  const PM=places(BM), PF=places(BF), ORD=['car1','car2','grand','petit1','petit2'], FOR={car1:'car',car2:'car',grand:'grand',petit1:'petit',petit2:'petit'};
  const DESS=['petit1','petit2','car1','car2','grand'];   /* l'ordre du dessin : les halos des petits triangles passent sous les carrés */
  const COUL={car1:'bleu',car2:'bleu',grand:'rouge',petit1:'jaune',petit2:'jaune'};
  /* la carte du modèle, la feuille */
  function carte(c,[x,y,w,h],{l=0,fond2='#fff',bord='#adb5bd'}={}){ const f=cc=>cc.roundRect(x-w/2,y-h/2,w,h,18); haloMS(c,f,l,{ep:20}); c.save(); c.fillStyle='rgba(60,40,20,.15)'; c.beginPath(); c.roundRect(x-w/2+10,y-h/2+12,w,h,18); c.fill();
    c.fillStyle=fond2; c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); f(c); c.fill(); c.stroke(); c.restore(); }
  function modele(c,L={},couls=COUL){ for(const k of ORD){ const [x,y,a]=PM[k]; papier(c,FOR[k],BM[2],x,y,a,couls[k],{l:L[k]||0}); } }

  /* les pièces en vrac : [x, y, a] ; la pièce petit2 est posée comme petit1 (il faudra la tourner) */
  const VRAC={grand:[1570,335,.2],car1:[1790,345,.12],car2:[1575,615,-.1],petit1:[1790,600,.1],petit2:[1690,880,0]};
  /* [début du vol, fin du vol] ; petit2 : il plane, tourne, puis se pose */
  const VOL={car1:[tCarre2-.5,tCarre2+.5],car2:[tCarre2b-.4,tDessus+.3],grand:[tGrand2-.3,tHaut2+.2],petit1:[tPetit2-.3,tCote2+.3],petit2:[tPetit2b-.3,tLautre+.2]};
  function etatP(k,T){ const [x0,y0,a0]=VRAC[k], [x1,y1,a1]=PF[k], [t0,t1]=VOL[k], u=douxE(entreE(T,t0,t1));
    if(k!=='petit2'){ return {x:x0+(x1-x0)*u,y:y0+(y1-y0)*u-Math.sin(Math.PI*u)*150,a:a0+(a1-a0)*u,o:Math.sin(Math.PI*u),pose:u>=1}; }
    const hx=x1+40, hy=y1-60, x=x0+(hx-x0)*u, y=y0+(hy-y0)*u-Math.sin(Math.PI*u)*150, a=Math.PI/2*douxE(entreE(T,tTourne2-.2,tTourne2+.7)), d=douxE(entreE(T,tPose2-.3,tPose2+.3));
    return {x:x+(x1-x)*d,y:y+(y1-y)*d,a,o:u>0?1-d:0,pose:d>=1}; }

  function dessiner(T){
    if(T>=j){ K.debut('maison'); const zc=entreE(T,tCarresJ-.5,tCarresJ+.1), zt=entreE(T,tTriJ-.5,tTriJ+.1), li=luMS(T,tInvente-.3,tBye-.2)*.7;
      /* deux carrés et trois triangles de carton */
      if(zc>0){ fond.save(); fond.globalAlpha=zc; for(const x of [790,1030]){ if(li>0) lueurMS(fond,x,860,160,160,li); papierCarton(fond,'car',210,x,860,0); } fond.restore(); }
      if(zt>0){ fond.save(); fond.globalAlpha=zt; for(const x of [1290,1530,1770]){ if(li>0) lueurMS(fond,x,860,160,160,li); papierCarton(fond,'grand',210,x,880,0); } fond.restore(); }
      K.nuit(T); return; }
    K.debut('atelier');
    if(T<q){
      /* le modèle : chaque pièce s'éclaire quand on la dit, puis quand on pose la même */
      const L={};
      if(T>=reg&&T<con){ L.grand=luMS(T,tGrand1-.3,tCarre1-.4); L.car2=luMS(T,tCarre1-.3,tCarre1b-.4); L.car1=luMS(T,tCarre1b-.3,tPetit1-.4); L.petit1=L.petit2=luMS(T,tPetit1-.3,K.fin('01-regarder')); }
      if(T>=con&&T<par) for(const k of ORD){ const [t0,t1]=VOL[k]; L[k]=luMS(T,t0,(k==='petit2'?tPose2:t1)+1.2)*.9; }
      const lcarte=T<reg?luMS(T,tModele0-.3,tPieces0-.4)*.8:T>=par?luMS(T,tCompare-.2,tTrois-.3)*.9:0;
      carte(fond,CARTE,{l:lcarte}); modele(fond,L);
      const decol=T>=par?douxE(entreE(T,tDecol-.3,tDecol+1.2)):0, lf=T>=par?luMS(T,tPareil-.3,tTrois-.3)*.9:0;
      carte(fond,FEU,{l:lf*.8});
      /* les pièces : posées sur la feuille, ou encore en vrac / en vol */
      const E={}; for(const k of ORD) E[k]=T<con?{x:VRAC[k][0],y:VRAC[k][1],a:VRAC[k][2],o:0,pose:false}:etatP(k,T);
      const lv=T<reg?luMS(T,tPieces0-.3,tPieces0+1.6)*.7:0;
      if(decol>0){ /* les flammes sous la fusée qui décolle */ const fy=BF[1]-90*decol; fond.save(); fond.globalAlpha=Math.min(1,decol*3);
        for(const [k,w,h] of [['#ff922b',120,130],['#ffd43b',70,90]]){ fond.fillStyle=k; fond.beginPath(); fond.moveTo(BF[0]-w/2,fy); fond.quadraticCurveTo(BF[0],fy+h*(1.2+.15*Math.sin(T*30)),BF[0]+w/2,fy); fond.closePath(); fond.fill(); } fond.restore(); }
      for(const h of [1,0]) for(const k of DESS){ const e=E[k], dy=e.pose?-90*decol:0, l=e.pose?lf:Math.max(lv,e.o*.5); if(h&&!(l>0)) continue; papier(fond,FOR[k],BF[2],e.x,e.y+dy,e.a,COUL[k],{l:h?l:0,ombre:h?0:e.o,halo:h}); }
      /* trois, deux, un : la main sous le modèle */
      if(T>=par){ const n=T<tDeux-.15?3:T<tUn-.15?2:1, z=luMS(T,tTrois-.4,tDecol-.1); if(z>0){ dev.save(); dev.globalAlpha=Math.min(1,z); mainMS(dev,760,1000,1.3,n,'#4dabf7',{index:true,lueur:.6})   /* relecture 4 : la main entière, poignet compris */; dev.restore(); } }
      if(T<acc+3.5) ceintureMS(fond,1180,330,.7);
      K.nuit(T); return; }
    /* la question : le modèle complet, une fusée sans son petit triangle de droite, trois pièces */
    const R=T>=r, Q={car1:'violet',car2:'violet',grand:'orange',petit1:'vert',petit2:'vert'};
    const LM={}; if(R) LM.petit2=luMS(T,tIci-.4,tVerte-.2); else LM.petit2=0;
    carte(fond,CARTE,{l:!R?luMS(T,tModeleQ-.3,tModeleQ+1.4)*.8:0}); modele(fond,LM,Q);   /* relecture 4 : le modèle a les couleurs de la fusée à finir */
    carte(fond,FEU,{l:!R?luMS(T,tFuseeQ-.3,tFuseeQ+1.4)*.8:0});
    const lfin=R?luMS(T,tFinie-.3):0;
    if(lfin>0) papier(fond,'petit',BF[2],...PF.petit2,'vert',{l:lfin,halo:1});
    for(const h of [1,0]) for(const k of DESS){ if(k==='petit2'||(h&&!(lfin>0))) continue; const [x,y,a]=PF[k]; papier(fond,FOR[k],BF[2],x,y,a,Q[k],{l:h?lfin:0,halo:h}); }
    /* la place vide (elle brille), puis la pièce verte qui vient */
    const [sx,sy,sa]=PF.petit2, ve=entreE(T,tPieceQ-.4,tPieceQ+.2); if(!R||T<tPoseR) papier(fond,'petit',BF[2],sx,sy,sa,'vert',{vide:ve*(.6+.4*luMS(T,tPieceQ-.3,tLaquelle+.4))});
    const CH=[[1060,905],[1390,915],[1720,900]], zc=entreE(T,tPieceQ-.3,tPieceQ+.3), pale=!R?luMS(T,tLaquelle-.4)*.55:0;
    if(zc>0){ fond.save(); fond.globalAlpha=zc;
      if(pale>0) for(const [x,y] of CH) lueurMS(fond,x,y,150,150,pale);
      papier(fond,'grand',BF[2],...CH[1],0,'rouge'); papier(fond,'car',BF[2],...CH[2],0,'bleu');
      let [x,y]=CH[0], a=0, o=0; if(R){ const u=douxE(entreE(T,tVerte+.2,tTourneR-.3)), hx=sx+40, hy=sy-60; x+=(hx-x)*u; y+=(hy-y)*u-Math.sin(Math.PI*u)*140; o=u;
        a=Math.PI/2*douxE(entreE(T,tTourneR-.2,tTourneR+.7)); const d=douxE(entreE(T,tPoseR-.3,tPoseR+.3)); x+=(sx-x)*d; y+=(sy-y)*d; o*=1-d; }
      papier(fond,'petit',BF[2],x,y,a,'vert',{l:R?luMS(T,tVerte-.3,tTourneR)*.95:0,ombre:o}); fond.restore(); }
    K.nuit(T); }
  /* une pièce de carton (le jeu) */
  function papierCarton(c,f,S,x,y,a){ const P=pts(f,S,x,y,a); c.save(); c.lineJoin='round'; c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); poly(c,P); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=3; c.beginPath(); poly(c,P.map(([u,v])=>[x+(u-x)*.8,y+(v-y)*.8])); c.stroke(); c.restore(); }

  miniMS(tPareil+.4,'Je regarde le <span style="color:#e8590c">modèle</span>',{x:560,w:1320,y:24,fs:84,bas:44,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<reg) T<tModele0-.3?g.ouvre():g.montre();
      else if(T<con) T<tGrand1-.3?g.reflechit():g.montre();
      else if(T<par) g.montre();
      else if(T<q) T<tTrois-.3?g.fier():T<tDecol-.2?g.montre():g.fier();
      else if(T<r) T<tLaquelle-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tVerte-.3?g.regarde():T<tFinie-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
