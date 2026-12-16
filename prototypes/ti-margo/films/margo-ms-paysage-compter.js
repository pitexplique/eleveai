/* MOYENNE SECTION 01 « Les canards du bain » (ms_quantite_compter), plein écran : toucher chaque canard une fois et le ranger ; 6 canards, puis 5 bateaux.
   Choix : mains de 4, 3, 5 doigts → la main de droite. Un doigt se lève à chaque objet rangé. */
FILMS['compter']=function(){
  const K=kitMS({'00-accroche':8.485,'01-compter':23.26,'02-dernier':6.996,'03-question':9.54,'03b-reponse':19.562,'04-jeu':11.395},{bain:decorBain,tapis:decorTapis,chambre:c=>{ chambreMS(c,{sol:600,fenetre:[640,70,360,330],etagere:[1280,330]}); tapisMS(c,1180,880,700,190); }});
  const {fond,dev,q,r,j}=K, [acc,com,der]=K.t;
  const NB=['un','deux','trois','quatre','cinq','six'], m0=K.m('00-accroche'), tCan0=m0('canards'), m1=K.m('01-compter'), mr=K.m('03b-reponse');
  const dits=NB.map((w,k)=>k?m1(w):m1('un',2)), touche=dits.map((t,k)=>k?m1('encore',k):t-.4);
  const ditsB=NB.slice(0,5).map(w=>mr(w)), toucheB=ditsB.map((t,k)=>k?mr('encore',k):t-.3), tCinqB=mr('cinq',2), tMain=mr('main');
  const tSix=K.m('02-dernier')('six'), mq=K.m('03-question'), tMontre=mq('montre'), mj=K.m('04-jeu'), tJeu=mj('range'), tBye=mj('bientôt');

  function carrelage(c,h){ c.fillStyle='#e3f6fb'; c.fillRect(0,0,1920,h); c.strokeStyle='#c3e6ef'; c.lineWidth=4; for(let x=60;x<1920;x+=120){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,h); c.stroke(); } for(let y=h-120;y>0;y-=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } }
  function solBain(c,h){ c.fillStyle='#f3e3c8'; c.fillRect(0,h,1920,1080-h); c.fillStyle='#d8c19a'; c.fillRect(0,h,1920,12); c.strokeStyle='rgba(190,160,110,.35)'; c.lineWidth=4; for(const y of [h+70,h+170,h+300]) if(y<1080){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } }

  function decorBain(c){ carrelage(c,700); solBain(c,700); fenetreMS(c,640,50,330,270);
    /* la serviette sur sa barre */
    c.strokeStyle='#868e96'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(1060,110); c.lineTo(1320,110); c.stroke(); c.fillStyle='#f7a8a0'; c.strokeStyle='#b8635a'; c.lineWidth=5; c.beginPath(); c.roundRect(1092,100,196,300,12); c.fill(); c.stroke(); c.fillStyle='#fde3df'; for(const y of [318,352]) c.fillRect(1096,y,188,16);
    /* le grand miroir : les doigts s y lèvent */ c.fillStyle='#f6fcff'; c.strokeStyle='#4f9db8'; c.lineWidth=12; c.beginPath(); c.roundRect(1385,50,500,400,60); c.fill(); c.stroke(); }
  function decorTapis(c){ carrelage(c,500); solBain(c,500); tapisMS(c,1045,860,515,205,'#b9dcc2','#6f9c7b'); }

  const CAN=[[370,742,1.6],[536,836,1.2],[712,738,1.35],[880,838,1.45],[1052,742,1.6],[1216,836,1.2]];
  const PAN=[1630,1010,520], RIM=1010-520*.52, RG=[[1480,RIM+14],[1630,RIM+20],[1780,RIM+14],[1480,RIM-76],[1630,RIM-84],[1780,RIM-76]];
  const BAT=[[765,972],[905,690],[1045,972],[1185,690],[1325,972]], COUL=['#e03131','#2f9e44','#1c7ed6','#f08c00','#9c36b5'], PB=[1715,1030,340], RB=[[1620,860],[1715,864],[1810,860],[1667,796],[1763,796]];
  /* Ti Margo suit les canards derrière la baignoire, puis les bateaux derrière le tapis */
  const suit=(X,t,d)=>X.map(([x],k)=>[k?t[k-1]+.45:com+2.2,t[k]-.35,Math.max(215,x-d)]);
  const pasC=suit(CAN,touche,185), pasB=BAT.map(([x],k)=>[k?toucheB[k-1]+.45:r+.15,k?toucheB[k]-.35:toucheB[0]-.25,x-165]);

  function dessiner(T){
    if(T>=j){ K.debut('chambre'); const J=[[730,960],[845,735],[955,950],[1065,735],[1175,960]], F=[-130,-65,0,65,130], B=[1560,1000,440];
      const D=[(p,g)=>balleMA(fond,...p,72+20*g),(p,g)=>canardMA(fond,p[0],p[1]+6,1.35+.45*g),(p,g)=>cubeMA(fond,p[0],p[1],118+52*g,'#e8574b'),(p,g)=>bateauMA(fond,p[0],p[1]+20,1.35+.35*g,'#1c7ed6'),(p,g)=>cubeMA(fond,p[0],p[1],118+52*g,'#51b96a')];
      J.forEach(([x,y],k)=>{ if(T<tJeu+.2+k*.85) ombreMS(fond,x,y+88,110,16); }); ombreMS(fond,B[0],B[1],300,34); cartonMA(fond,...B,'fond'); D.forEach((d,k)=>d(volMA(J[k],[B[0]+F[k],B[1]-264-(k%2)*18],(T-tJeu-.2-k*.85)/.8,210),1-bornMA((T-tJeu-.2-k*.85)/.8))); cartonMA(fond,...B,'devant'); K.nuit(T); return; }
    if(T>=q){ K.debut('tapis'); const R=T>=r;
      [4,3,5].forEach((n,k)=>{ const bon=k===2, l=R?luMS(T,tCinqB):0, x=800+k*390; carteMS(fond,x,176,330,292,{lueur:bon?l:0}); mainDoigtsMA(fond,x+6,272,1.4,n); if(!bon&&l>0){ fond.fillStyle=`rgba(240,246,248,${.6*l})`; fond.beginPath(); fond.roundRect(x-169,26,338,300,38); fond.fill(); } });
      const n=R?ditsB.filter(t=>T>=t).length:0; if(n){ fond.fillStyle='#f6fcff'; fond.strokeStyle='#4f9db8'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(1590,400,250,312,50); fond.fill(); fond.stroke(); mainDoigtsMA(fond,1719,654,1.4,n,'#51cf66',{lueur:luMS(T,tMain-.3)}); }
      ombreMS(fond,PB[0],PB[1],210,26); panierMA(dev,...PB,'fond');
      const lB=k=>R?lueurMA(T,toucheB[k]-.1,toucheB[k]+.4)+lueurMA(T,tCinqB-1.2,tCinqB+1.6):0;
      const pb=BAT.map((b,k)=>{ const u=R?(T-toucheB[k]-.25)/.85:0; return [...volMA(b,RB[k],u,150),2.12-1.24*bornMA(u)]; });
      pb.forEach(([x,y,s],k)=>{ if(s>2.05) ombreMS(fond,x,y+71,124,18); haloMA(dev,x,y-12,76*s,70*s,lB(k)); });
      [1,3,0,2,4].forEach(k=>{ const [x,y,s]=pb[k]; bateauMA(dev,x,y,s*(R?bondMA(T,toucheB[k]-.15,.12,.4):1),COUL[k]); });
      panierMA(dev,...PB,'devant'); if(T>=toucheB[0]-.45&&T<toucheB[4]+.65) brasToucheMS(dev,T,toucheB,BAT.map(([x,y])=>[x-46,y-52]));
      K.nuit(T); return; }
    /* la baignoire, les six canards, le panier */
    K.debut('bain'); baignoireMA(dev,800,778,1180,262); ombreMS(fond,PAN[0],PAN[1],310,34); panierMA(dev,...PAN,'fond');
    const enC=T>=com, lSix=T>=der?lueurMA(T,tSix,tSix+2.8):0;
    const pl=CAN.map(([x,y,s],k)=>{ const u=enC?(T-touche[k]-.25)/.9:0, p=volMA([x,y],RG[k],u,190), v=bornMA(u); return [p[0],p[1],(s+(1.14-s)*v)*(enC?bondMA(T,touche[k]-.15,.12,.4):1),(enC?lueurMA(T,touche[k]-.1,touche[k]+.4):0)+lSix+(T<com?lueurMA(T,tCan0-.1,tCan0+1.2)*.8:0)]; });
    pl.forEach(([x,y,s,l])=>haloMA(dev,x,y-16*s,90*s,74*s,l));
    [4,2,0,5,3,1].forEach(k=>canardMA(dev,pl[k][0],pl[k][1],pl[k][2],{dir:k%2?-1:1}));
    panierMA(dev,...PAN,'devant');
    if(enC){ if(T>=com+2.1&&T<touche[5]+.65) brasToucheMS(dev,T,touche,CAN.map(([x,y])=>[x-36,y-30]));
      const n=dits.filter(t=>T>=t).length; if(n){ const u=n>5?1:0; mainDoigtsMA(fond,1645-u*112,388,1.6,Math.min(5,n),'#51cf66',{lueur:lSix}); if(u) mainDoigtsMA(fond,1752,388,1.6,1,'#51cf66',{droite:false,lueur:lSix}); } }
    if(T<acc+8.4) ceintureMS(fond,1635,235,1.15);
    K.nuit(T); }

  miniMS(K.t[2]+3.2,'Compter jusqu’à <span style="color:#d9480f">6</span>',{x:60,w:1290,y:30,fs:108,bas:20});
  return K.film({ cuts:[com+2.1,touche[5]+.65,q,toucheB[0]-.45,toucheB[4]+.65,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(270); scene.ry=.18;
      if(T<q){ scene.x=X_MS(etapesMS(T,270,pasC)); scene.y=H_MS(90); scene.cacherOmbre=true; }
      else if(T>=r&&T<j){ const u=douxE(entreE(T,r+.15,toucheB[0]-.25)); scene.x=X_MS(etapesMS(T,270,pasB)); scene.y=H_MS(85*u); scene.ySol=scene.y; scene.taille=.9-.1*u; if(marcheMS(T,pasB)&&T<toucheB[4]) { marcher(T,P); scene.ry=.18+.6*Math.sin(Math.PI*entreE(T,r+.15,toucheB[0]-.25)); } }
      dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<com) T<tCan0-.3?g.ouvre():g.regarde();
      else if(T<com+2.1) g.ouvre();
      else if(T<touche[5]+.65) g.range();
      else if(T<q) T<tSix-.2?g.ouvre():g.fier();
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<toucheB[0]-.45) {}
      else if(T<toucheB[4]+.65) g.range();
      else if(T<j) T<tCinqB?g.ouvre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
};
