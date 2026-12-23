/* MOYENNE SECTION, SHORT 43 « Au bord de la mare » (ms_couleur_trier), 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §43.
   Au bord d'une mare, sur une grande souche : une grenouille (elle saute du nénuphar à son mot), une feuille, une pomme, toutes VERTES.
   Question : qu'est-ce qui va avec elles ? Pomme rouge à gauche, ballon rouge au milieu, BALLON VERT à droite → le ballon vert ;
   il monte sur la souche et la grenouille saute dessus. Piège : la pomme (même objet, autre couleur). 12 s de silence. Ti Margo seul, une libellule.
   Fin « C'est fini. À bientôt ! ». */
FILMS['couleur-trier']=function(outils){
  const COUL={vert:['#40c057','#1e6b30'],rouge:['#e03131','#9b1c1c']};
  const SOU=[540,560], PL=[232,450,645], SLOT=870, CX=[190,540,890], CY=1020, NEN=[150,470], RC=115, SB=85/115;
  const DUR={'00-accroche':13.688,'01-question':9.659,'01b-reponse':12.213,'02-fin':3.484};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tMare=m0('mare'), tGren=m0('grenouille'), tFeu=m0('feuille'), tPom=m0('pomme'), tEns=m0('ensemble'), tPourq=m0('pourquoi'), tVertes=m0('vertes');
  const mq=m('01-question'), tQuoi=mq('questce'), tPareil=mq('pareil'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tIci=mr('ici'), tVertR=mr('vert'), tBallon=mr('ballon'), tVert2=mr('vert',2), tVa=mr('va'), tElles=mr('elles'), tPomR=mr('pomme'), tRougeR=mr('rouge'), tVerte=mr('verte');
  const tBye=m('02-fin')('bientot');

  /* ---------- la mare : le ciel, les arbres au loin, l'eau, les roseaux, la berge ---------- */
  function decor(c){ const g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,400);
    nuageMS(c,200,250,.5); nuageMS(c,900,190,.42);
    c.fillStyle='#b9dfb0'; for(const [x,rr] of [[80,110],[260,90],[820,100],[1010,120]]){ c.beginPath(); c.arc(x,400,rr,Math.PI,0); c.fill(); }
    /* l'eau */
    const e=c.createLinearGradient(0,380,0,700); e.addColorStop(0,'#74c0fc'); e.addColorStop(1,'#4dabf7'); c.fillStyle=e; c.beginPath(); c.moveTo(0,385); c.lineTo(1080,385); c.lineTo(1080,700); c.lineTo(0,700); c.fill();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.lineCap='round'; for(const [x,y,w] of [[70,640,70],[1000,645,70]]){ c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x,y-10,x+w/2,y); c.stroke(); }
    /* les nénuphars, pâles */
    c.fillStyle='#8cc9a0'; c.strokeStyle='#5c9c70'; c.lineWidth=4; for(const [x,y,rx] of [[NEN[0],NEN[1],95]]){ c.beginPath(); c.ellipse(x,y,rx,rx*.32,0,.25,Math.PI*2-.05); c.lineTo(x,y); c.closePath(); c.fill(); c.stroke(); }
    /* la berge */
    const b=c.createLinearGradient(0,680,0,1920); b.addColorStop(0,'#e9dfb8'); b.addColorStop(1,'#d8c48e'); c.fillStyle=b; c.beginPath(); c.moveTo(0,700); c.quadraticCurveTo(540,670,1080,700); c.lineTo(1080,1920); c.lineTo(0,1920); c.fill();
    c.fillStyle='rgba(150,120,60,.22)'; for(const [x,y,rr] of [[90,1180,16],[990,1150,12],[150,1500,20],[940,1560,18],[70,1760,14],[1010,1800,16]]){ c.beginPath(); c.ellipse(x,y,rr*1.4,rr,0,0,7); c.fill(); }
    /* les roseaux, sur les bords */
    for(const [x,h] of [[20,250],[55,300],[1040,280],[1068,230]]){ c.strokeStyle='#8a9a5b'; c.lineWidth=8; c.beginPath(); c.moveTo(x,720); c.lineTo(x+6,720-h); c.stroke();
      c.fillStyle='#7c4f24'; c.beginPath(); c.roundRect(x-7,720-h-10,26,70,13); c.fill(); } }

  /* ---------- les dessins ---------- */
  /* la grande souche : son dessus est en (SOU) */
  function souche(c,l=0){ const [x,y]=SOU; if(l>0) lueurMS(c,x,y-60,460,170,l); c.save(); c.lineJoin='round';
    c.fillStyle='#8d5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.moveTo(x-385,y); c.lineTo(x-397,y+128); c.quadraticCurveTo(x-440,y+150,x-450,y+168); c.lineTo(x+450,y+168); c.quadraticCurveTo(x+440,y+150,x+397,y+128); c.lineTo(x+385,y); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(60,35,15,.45)'; c.lineWidth=5; for(const d of [-300,-180,-60,60,180,300]){ c.beginPath(); c.moveTo(x+d,y+30); c.quadraticCurveTo(x+d+12,y+90,x+d*1.04,y+160); c.stroke(); }
    c.fillStyle='#e0b47c'; c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.ellipse(x,y,385,46,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(139,94,52,.6)'; c.lineWidth=4; for(const k of [.75,.5,.25]){ c.beginPath(); c.ellipse(x,y,385*k,46*k,0,0,7); c.stroke(); } c.restore(); }
  /* la grenouille assise : (x, yBas), ≈ 170 × 140 px à s = 1 */
  function grenouille(c,x,y,s,l=0,saut=0){ const [co,tr]=COUL.vert; if(l>0) lueurMS(c,x,y-70*s,140*s,120*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* les pattes arrière (tendues pendant le saut) */
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*62,-26-saut*6,34,24+saut*10,d*.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(d*82,-4+saut*16,30,10,0,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0,-58,74,58,0,0,7); c.fill(); c.stroke();                                   /* le corps */
    c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(0,-40,44,34,0,0,7); c.fill();                        /* le ventre */
    c.fillStyle=co; c.strokeStyle=tr; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*28,-6,16,9,0,0,7); c.fill(); c.stroke(); }   /* les pattes avant */
    for(const d of [-1,1]){ c.fillStyle=co; c.beginPath(); c.arc(d*36,-112,28,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(d*36,-114,18,0,7); c.fill(); c.stroke();
      c.fillStyle='#212529'; c.beginPath(); c.arc(d*36+2,-112,9,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*36+5,-116,3,0,7); c.fill(); c.strokeStyle=tr; c.lineWidth=5; }
    c.strokeStyle='#1e6b30'; c.lineWidth=5; c.beginPath(); c.arc(0,-78,30,.35,Math.PI-.35); c.stroke();
    c.fillStyle='rgba(235,110,90,.35)'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*48,-70,9,0,7); c.fill(); } c.restore(); }
  /* une grande feuille dressée, la queue posée sur la souche : (x, yBas) */
  function feuille(c,x,y,s,l=0){ const [co,tr]=COUL.vert; if(l>0) lueurMS(c,x,y-90*s,110*s,140*s,l); c.save(); c.translate(x,y); c.rotate(.14); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle=tr; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-30); c.stroke();
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.moveTo(0,-26); c.bezierCurveTo(78,-56,72,-150,0,-190); c.bezierCurveTo(-72,-150,-78,-56,0,-26); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-30); c.lineTo(0,-180); c.stroke(); for(const v of [-70,-110,-150]){ for(const d of [-1,1]){ c.beginPath(); c.moveTo(0,v+10); c.quadraticCurveTo(d*22,v,d*40,v-18); c.stroke(); } } c.restore(); }
  /* une pomme (la même pour la verte et la rouge) : (x, yBas) ; rr = le rayon */
  function pomme(c,x,y,rr,coul,l=0){ const [co,tr]=COUL[coul], cy=y-rr*.95; if(l>0) lueurMS(c,x,cy,rr*1.8,rr*1.8,l); c.save(); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=Math.max(4,rr*.07); c.beginPath(); c.moveTo(x,cy-rr*.7); c.bezierCurveTo(x+rr*.5,cy-rr*1.15,x+rr*1.15,cy-rr*.8,x+rr*1.02,cy+rr*.05);
    c.bezierCurveTo(x+rr*.95,cy+rr*.8,x+rr*.45,cy+rr*1.05,x,cy+rr*.88); c.bezierCurveTo(x-rr*.45,cy+rr*1.05,x-rr*.95,cy+rr*.8,x-rr*1.02,cy+rr*.05);
    c.bezierCurveTo(x-rr*1.15,cy-rr*.8,x-rr*.5,cy-rr*1.15,x,cy-rr*.7); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#7c4f24'; c.lineWidth=Math.max(5,rr*.09); c.beginPath(); c.moveTo(x,cy-rr*.66); c.quadraticCurveTo(x+rr*.05,cy-rr*1.0,x+rr*.18,cy-rr*1.18); c.stroke();
    c.fillStyle='#2f9e44'; c.strokeStyle='#1e6b30'; c.lineWidth=3; c.beginPath(); c.ellipse(x+rr*.42,cy-rr*1.05,rr*.3,rr*.13,-.5,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-rr*.5,cy-rr*.3,rr*.14,rr*.26,.4,0,7); c.fill(); c.restore(); }
  /* un ballon (le même pour le vert et le rouge) : (x, yBas) ; rr = le rayon */
  function ballon(c,x,y,rr,coul,l=0){ const [co,tr]=COUL[coul], cy=y-rr; if(l>0) lueurMS(c,x,cy,rr*1.85,rr*1.85,l); c.save();
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=Math.max(4,rr*.07); c.beginPath(); c.arc(x,cy,rr,0,7); c.fill(); c.stroke();
    c.lineWidth=Math.max(3,rr*.05); c.beginPath(); c.arc(x-rr*1.55,cy,rr*1.3,-.62,.62); c.stroke(); c.beginPath(); c.arc(x+rr*1.55,cy,rr*1.3,Math.PI-.62,Math.PI+.62); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-rr*.38,cy-rr*.42,rr*.22,rr*.14,-.6,0,7); c.fill(); c.restore(); }
  /* la libellule bleue, au-dessus de l'eau */
  function libellule(c,x,y,T){ c.save(); c.translate(x,y); c.rotate(Math.sin(T*1.1)*.08); c.lineCap='round';
    const b=Math.sin(T*40)*.25; c.fillStyle='rgba(208,235,255,.75)'; c.strokeStyle='#74a9cf'; c.lineWidth=2;
    for(const [d,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.save(); c.rotate(v*(.35+b)); c.beginPath(); c.ellipse(d*12,v*-30,10,34,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.strokeStyle='#1864ab'; c.lineWidth=10; c.beginPath(); c.moveTo(-50,0); c.lineTo(22,0); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(30,0,12,0,7); c.fill(); c.restore(); }

  /* ---------- où est chacun ---------- */
  const YS=SOU[1]+10;   /* le bas des objets posés sur la souche */
  function posGren(T){ const u1=entreE(T,tGren-.45,tGren+.15); if(T<r){ if(u1<=0) return [NEN[0],NEN[1]+8,.9,0]; const [x,y]=volMA([NEN[0],NEN[1]+8],[PL[0],YS],u1,170); return [x,y,.9+.2*douxE(u1),u1<1?1:0]; }
    const u2=entreE(T,tElles+.3,tElles+1.1), top=YS-2*SB*RC+4; if(u2<=0) return [PL[0],YS,1.1,0]; const v=douxE(Math.max(0,Math.min(1,u2))), vx=douxE(Math.max(0,Math.min(1,(v-.15)/.7))), x=PL[0]+(SLOT-PL[0])*vx, y=YS+(top-YS)*v-Math.sin(Math.PI*v)*260; return [x,y,1.1,u2<1?1:0]; }   /* saut haut : elle passe au-dessus de la feuille et de la pomme sans les toucher */
  function posBallon(T){ const u=T>=r?entreE(T,tVa-.4,tElles+.2):0; if(u<=0) return [CX[2],CY,1]; const [x,y]=volMA([CX[2],CY],[SLOT,YS],u,170); return [x,y,1+(SB-1)*douxE(u)]; }

  function dessiner(T){ K.debut(); const R=T>=r, Q=T>=q;
    /* la libellule s'envole vers la droite quand le ballon arrive : la place est pour la grenouille */
    if(!window.MINI){ const v=R?douxE(entreE(T,tVa-.6,tElles+.6)):0; libellule(fond,860+Math.sin(T*.7)*70+420*v,300+Math.sin(T*1.3)*18-160*v,T); }
    /* les lueurs du groupe vert : chacun à son mot, tous à « vertes » et à « tout est vert » */
    const tous=Math.max(luMS(T,tVertes-.35,K.fin('00-accroche')+.8),R?luMS(T,tIci-.3,tBallon-.5):0)*.8;
    const lG=Math.max(tous,luMS(T,tGren+.1,tFeu-.3)*.8), lF=Math.max(tous,luMS(T,tFeu-.3,tPom-.3)*.8), lP=Math.max(tous,luMS(T,tPom-.3,tEns+.2)*.8);
    souche(fond,0);
    /* les lueurs de la souche d'abord, derrière les objets : aucune ne teinte un voisin */
    const [gx,gy,gs,saut]=posGren(T), [bx,by,bs]=posBallon(T), lB=R?luMS(T,tBallon-.35,tVerte+1)*.95:0, monte=R&&T>=tVa-.4;
    lueurMS(fond,gx,gy-70*gs,140*gs,120*gs,lG); lueurMS(fond,PL[1],YS-108,132,168,lF); lueurMS(fond,PL[2],YS-86,162,162,lP);
    if(monte) lueurMS(fond,bx,by-RC*bs,RC*bs*1.85,RC*bs*1.85,lB);
    feuille(fond,PL[1],YS,1.2,0);
    pomme(fond,PL[2],YS,90,'vert',0);
    /* les trois choix, bien séparés, sur la berge */
    const ap=i=>Q?douxE(entreE(T,tQuoi-.3+i*.2,tQuoi+.2+i*.2)):0, pa=R?(1-douxE(entreE(T,r,r+.5)))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    const pose=(i,fn)=>{ const z=ap(i); if(z<=0) return; fond.save(); fond.globalAlpha=Math.min(1,z); const ox=CX[i], k=.7+.3*z; fond.translate(ox,CY); fond.scale(k,k); fond.translate(-ox,-CY); fn(); fond.restore(); };
    pose(0,()=>pomme(fond,CX[0],CY,110,'rouge',Math.max(pa*.5,R?luMS(T,tPomR-.3,tVerte+.3)*.75:0)));
    pose(1,()=>ballon(fond,CX[1],CY,RC,'rouge',pa*.5));
    if(Q) pose(2,()=>ballon(fond,bx,by,RC*bs,'vert',monte?0:Math.max(R?0:pa*.5,lB)));
    /* la grenouille, sur son nénuphar puis sur la souche, puis sur le ballon */
    grenouille(fond,gx,gy,gs,0,saut);
    if(T<acc+3.2) ceintureMS(fond,330,270,.7);
    K.nuit(T); }

  miniMSv(q+9.5,'Qu\'est-ce qui <span style="color:#7048e8">va avec</span> ?',{y:215,fs:56,x:130,w:820});
  const f=K.film({ titre:'Au bord de la mare', cuts:[q],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX : aucune main près du visage (ni « je réfléchis » au menton, ni main à l'oreille pendant le silence) */
      g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; };
      g.ecoute=g.montre; camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tGren-.3?g.ouvre():T<tPourq-.3?g.montre():T<tVertes-.3?g.reflechit():g.fier();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<fin) T<tBallon-.3?g.regarde():T<tPomR-.3?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.reflechit(); } });
  f.question.rebours=12; return f;
};
