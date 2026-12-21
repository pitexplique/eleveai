/* MOYENNE SECTION, SHORT 19 « Le doudou dans le train » (ms_rang_compter), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §2.
   Mon wagon, c'est le troisième en partant de la locomotive. Question : la locomotive est À DROITE ; wagons rose (à gauche), bleu, jaune
   (contre la locomotive) ; le doudou est dans le troisième en partant de la locomotive → le ROSE. 12 s de silence. */
FILMS['rang-compter']=function(outils){
  const RAIL=930;
  const DUR={'00-accroche':16.39,'01-question':13.182,'01b-reponse':14.896,'02-jeu':13.824};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tTrain=a0('train'), tTrois0=a0('troisieme',1), tLoco0=a0('locomotive'), c0=[a0('premier'),a0('deuxieme'),a0('troisieme',2)], tMonte=a0('monte');
  const mq=m('01-question'), tAutre=mq('autre'), tLocoQ=mq('locomotive'), tOu=mq('ou'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tLocoR=mr('locomotive'), cr=[mr('premier'),mr('deuxieme'),mr('troisieme')], tRose=mr('rose'), tCoucou=mr('coucou');
  const mj=m('02-jeu'), tChaises=mj('chaises'), tDoudouJ=mj('doudou'), tTroisJ=mj('troisieme'), tBye=mj('bientot');

  function decor(c){ const g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,700); nuageMS(c,760,470,.6);
    /* le toit de la gare, ses piliers, l'horloge */
    c.fillStyle='#495057'; c.beginPath(); c.moveTo(0,120); c.lineTo(1080,120); c.lineTo(1080,180); c.lineTo(0,180); c.fill(); c.fillStyle='#868e96'; for(const x of [120,960]) c.fillRect(x-12,180,24,810);   /* relecture 4 : le toit monte au-dessus du titre de la miniature */
    c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=8; c.fillStyle='#868e96'; c.fillRect(534,180,12,230); c.fillStyle='#fff'; c.beginPath(); c.arc(540,470,62,0,7); c.fill(); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo(540,470); c.lineTo(540,430); c.moveTo(540,470); c.lineTo(570,482); c.stroke();   /* relecture 4 : l'horloge descend sous le titre de la miniature, pendue au toit */
    /* les rails, le ballast, le quai */
    c.fillStyle='#ced4da'; c.fillRect(0,700,1080,262); c.fillStyle='#8d6e63'; for(let x=10;x<1080;x+=60) c.fillRect(x,RAIL-6,34,22); c.fillStyle='#495057'; c.fillRect(0,RAIL-12,1080,10);
    c.fillStyle='#adb5bd'; c.fillRect(0,960,1080,960); c.fillStyle='#fab005'; c.fillRect(0,968,1080,16); c.fillStyle='#ced4da'; c.fillRect(0,984,1080,940); }
  /* la locomotive : x = le bord arrière ; dir = 1 elle va vers la droite */
  function loco(c,x,dir){ c.save(); c.translate(x,RAIL); c.scale(dir,1); c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=6;
    c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(0,-290,110,250,12); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(20,-260,70,70,8); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(100,-190,150,150,[0,40,10,0]); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(186,-260,36,74,6); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.arc(246,-110,16,0,7); c.fill(); c.stroke();
    for(const [a,rr] of [[54,34],[150,30],[214,30]]){ c.fillStyle='#212529'; c.beginPath(); c.arc(a,-28,rr,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(a,-28,rr*.4,0,7); c.fill(); }
    c.restore(); }
  /* un wagon : (x, w) = le bord gauche et la largeur ; doudou = le lapin à la fenêtre (0 → 1) */
  /* relecture 4 : les lueurs de tous les wagons d'abord (lueursW), puis les wagons : une lueur ne voile plus le wagon voisin */
  function lueursW(c,L){ for(const [x,w,o] of L){ const {l=0,pale=0}=o; if(pale>0) lueurMS(c,x+w/2,RAIL-140,w*.62,140,pale); if(l>0){ lueurMS(c,x+w/2,RAIL-140,w*.7,150,l); haloMS(c,cc=>cc.roundRect(x-4,RAIL-264,w+8,232,18),l*.8,{ep:20}); } } }
  const fenW=(x,w)=>w>200?[x+w/2-66,RAIL-232,132,134,10]:[x+w/2-58,RAIL-226,116,90,10];
  function wagon(c,x,w,coul,{doudou=0}={}){
    c.save(); c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=6; c.fillStyle=coul; c.beginPath(); c.roundRect(x,RAIL-250,w,200,16); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-8,RAIL-264,w+16,22,8); c.fill();
    /* relecture 6 : fenêtre plus haute dans les grands wagons, on y voit le lapin entier, avec ses oreilles */
    const F=fenW(x,w); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(...F); c.fill(); c.stroke();
    if(doudou>0){ c.save(); c.beginPath(); c.roundRect(...F); c.clip(); doudouMA(c,x+w/2,F[1]+F[3]-2+F[3]*(1-doudou),.48,'lapin'); c.restore(); c.strokeStyle='#343a40'; c.beginPath(); c.roundRect(...F); c.stroke(); }
    for(const a of [x+46,x+w-46]){ c.fillStyle='#212529'; c.beginPath(); c.arc(a,RAIL-34,26,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(a,RAIL-34,10,0,7); c.fill(); }
    c.fillStyle='#343a40'; c.fillRect(x+w,RAIL-90,18,14); c.restore(); }
  const nb=(T,L)=>L.filter(t=>T>=t-.15).length, lum=(T,L,i)=>{ const n=nb(T,L); return i<n?(i===n-1&&T<L[i]+1.1?1:.4):0; };
  function chaise(c,x,l){ if(l>0) lueurMS(c,x,1500-600,120,150,l); c.save(); c.translate(0,-600); c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.roundRect(x-80,1300,22,250,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-80,1440,170,26,6); c.fill(); c.stroke(); for(const a of [x-76,x+66]){ c.beginPath(); c.roundRect(a,1460,18,130,6); c.fill(); c.stroke(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* relecture 6 : le jeu se fait à la maison, les chaises sur le plancher (plus sur les rails) */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,820); fond.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1080;x+=150) fond.fillRect(x,0,64,820);
      { const g=fond.createLinearGradient(0,820,0,1920); g.addColorStop(0,'#e6c194'); g.addColorStop(1,'#d3a068'); fond.fillStyle=g; fond.fillRect(0,820,1080,1100); fond.fillStyle='#fff'; fond.fillRect(0,798,1080,24);
        fond.strokeStyle='rgba(138,90,43,.26)'; fond.lineWidth=4; for(let y=880,d=60;y<1920;y+=d,d+=8){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); } }
      [820,560,300].forEach((x,k)=>{ const z=entreE(T,tChaises-.6+k*.15,tChaises+k*.15); if(z<=0) return; fond.save(); fond.globalAlpha=z; chaise(fond,x,k===2?luMS(T,tTroisJ-.3,tBye)*.9:0); fond.restore(); });
      const u=entreE(T,tDoudouJ-.5,tDoudouJ+.6); if(u>0){ const [a,b]=volMA([300,560],[300,840],u,0); fond.save(); fond.globalAlpha=Math.min(1,u*4); doudouMA(fond,a,b,1,'lapin',{lueur:luMS(T,tTroisJ-.3,tBye)*.8}); fond.restore(); if(u<1) mainMA(dev,a+34,b-196,1,Math.min(1,u*4)); }   /* tenu par la main jusqu'à la chaise */
      K.nuit(T); return; }
    if(T<q){ /* la locomotive à gauche, quatre wagons ; Ti Margo prend le troisième */
      const W=[['#e03131',0],['#2f9e44',1],['#f76707',2],['#1c7ed6',3]];
      const LW=W.map(([co,i])=>{ let l=lum(T,c0,i); if(i===2) l=Math.max(l,luMS(T,tTrois0-.3,tLoco0)*.6,luMS(T,tMonte-.3)*1); return [314+i*184,156,{l}]; });
      lueursW(fond,LW); loco(fond,290,-1); W.forEach(([co,i])=>wagon(fond,314+i*184,156,co));
      /* relecture 6 : « Je monte » : Ti Margo saute dans le troisième wagon ; tout le décor repasse devant lui, sauf la fenêtre où l'on voit sa tête */
      { const a=window.MINI?0:entreE(T,tMonte+.65,tMonte+.82); if(a>0){ const F=fenW(314+2*184,156); dev.save(); dev.globalAlpha=a; dev.drawImage(fond.canvas,0,0); dev.globalCompositeOperation='destination-out'; dev.beginPath(); dev.roundRect(...F); dev.fill(); dev.globalCompositeOperation='source-over'; dev.strokeStyle='#343a40'; dev.lineWidth=6; dev.stroke(); dev.restore(); } }
      if(T<tTrain+2.5) ceintureMS(fond,300,540,.7);
      K.nuit(T); return; }
    /* la question : la locomotive À DROITE */
    const R=T>=r; lueurMS(fond,883,RAIL-150,150,150,(!R?luMS(T,tLocoQ-.3,tOu-.4):luMS(T,tLocoR-.3,cr[0]-.2))*.55); const W=['#f06595','#1c7ed6','#fab005'];
    lueursW(fond,W.map((co,i)=>{ const k=2-i; let l=R?lum(T,cr,k):0, pale=!R?luMS(T,tOu-.4)*.5:0; if(R&&i===0) l=Math.max(l,luMS(T,tRose-.3)*1); return [40+i*240,212,{l,pale}]; }));
    loco(fond,752,1); W.forEach((co,i)=>wagon(fond,40+i*240,212,co,{doudou:R&&i===0?douxE(entreE(T,tRose,tCoucou+.2)):0}));
    K.nuit(T); }

  miniMSv(tMonte+.5,'Le <span style="color:#e8590c">troisième</span> wagon',{y:215,fs:80,x:90,w:900});
  const f=K.film({ titre:'Le doudou dans le train', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85;
      if(!window.MINI&&T<q&&T>tMonte-.15){ const u=entreE(T,tMonte-.15,tMonte+.75), v=douxE(u), [x,y]=volMA([540,SOL_V],[759,961],u,120); placerV(x,0); scene.y=H_V(SOL_V-y); scene.taille=.85-.49*v; }
      dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tTrois0-.3?g.ouvre():(T<c0[0]-.3?g.montre():(T<tMonte-.3?g.regarde():g.fier()));
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tRose-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(!window.MINI&&T<q&&T>tMonte+.8){ g.range(); P.tetX=P.tetY=P.regX=P.regY=0; }   /* relecture 7 : dans le wagon, les bras contre le corps (un bout de main dépassait dans la fenêtre) */
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
