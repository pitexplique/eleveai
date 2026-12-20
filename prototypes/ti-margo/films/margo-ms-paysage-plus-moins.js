/* MOYENNE SECTION 11 « Les moineaux du matin » (ms_comparer_plus_moins), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §1.
   Je le vois sans compter : là où il y en a plus d'un côté, il y en a moins de l'autre. Aucun nombre n'est dit.
   Fenêtre aux volets ouverts, deux fils : 6 moineaux en haut, 2 en bas ; quatre changent de fil (2 en haut, 6 en bas).
   Question dans la rue : toits rouge (6) à gauche, BLEU (2) au milieu, jaune (5) à droite → le bleu. 12 s de silence. */
FILMS['plus-moins']=function(){
  /* constantes lues par les décors : AVANT kitMS */
  const WX0=640, WX1=1800, WY0=60, WY1=760, SOLP=850, FIL=[300,600], XF=[745,935,1125,1315,1505,1695];
  const HX=[805,1245,1685],   /* relecture 4 : toits un peu moins larges, 40 px entre eux */
         TOIT=[['#e03131','#8f1d1d'],['#1c7ed6','#0b4a8b'],['#fab005','#a06a00']], NB=[6,2,5];
  const yFil=(k,x)=>FIL[k]+16*(1-((x-1220)/580)**2);
  const toitChemin=i=>cc=>{ const x=HX[i]; cc.moveTo(x-160,400); cc.lineTo(x+160,400); cc.lineTo(x+200,600); cc.lineTo(x-200,600); cc.closePath(); };
  const PLACES=[[-124,400],[0,400],[124,400],[-126,540],[0,540],[126,540]];   /* relecture 4 : moineaux plus écartés */
  const placesToit=(i,n)=>(n===2?[[-80,400],[80,400]]:PLACES.slice(0,n)).map(([d,y])=>[HX[i]+d,y]);
  const K=kitMS({'00-accroche':10.43,'01-plus':13.971,'02-moins':12.579,'03-question':13.87,'03b-reponse':12.268,'04-jeu':13.742},
    {fenetre:decorFenetre,rue:decorRue,jeu:decorJeu},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,plus,moins]=K.t;
  const m0=K.m('00-accroche'), tVolets=m0('volets'), tOh=m0('oh'), tCui=[m0('cui',1),m0('cui',2)];
  const m1=K.m('01-plus'), tRegarde=m1('regarde'), tHaut1=m1('haut',1), tBas1=m1('bas'), tPlus1=m1('plus');
  const m2=K.m('02-moins'), tMoins2=m2('moins',1), tOh2=m2('oh'), tChangent=m2('changent'), tPlusBas=m2('plus'), tMoinsHaut=m2('moins',2);
  const mq=K.m('03-question'), tToits=mq('toits'), tQuel=mq('quel'), tMontreQ=mq('montrele');
  const mr=K.m('03b-reponse'), tBleu=mr('bleu'), tRouge=mr('rouge'), tPlusR=mr('plus');
  const mj=K.m('04-jeu'), tGros=mj('gros'), tPetit=mj('petit'), tMoinsJ=mj('moins'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function mur(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,SOLP); c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,SOLP); plancherMS(c,SOLP); }
  function decorFenetre(c){ mur(c);
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(WX0-24,WY0-24,WX1-WX0+48,WY1-WY0+48,16); c.fill(); c.stroke();
    c.beginPath(); c.rect(WX0,WY0,WX1-WX0,WY1-WY0); c.clip();
    let g=c.createLinearGradient(0,WY0,0,WY1); g.addColorStop(0,'#a5d8ff'); g.addColorStop(.75,'#e7f5ff'); g.addColorStop(1,'#ffe3e3'); c.fillStyle=g; c.fillRect(WX0,WY0,WX1-WX0,WY1-WY0);
    lueurMS(c,1540,700,170,120,.55); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1540,712,64,Math.PI,0); c.fill();
    nuageMS(c,820,150,.55); nuageMS(c,1500,110,.45);
    c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(800,WY1+40,420,90,0,Math.PI,0); c.fill(); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(1450,WY1+50,480,80,0,Math.PI,0); c.fill();
    /* les deux fils électriques */
    c.strokeStyle='#343a40'; c.lineWidth=6; for(const k of [0,1]){ c.beginPath(); for(let x=WX0;x<=WX1;x+=20) x===WX0?c.moveTo(x,yFil(k,x)):c.lineTo(x,yFil(k,x)); c.stroke(); }
    c.restore();
    /* l'appui de la fenêtre */
    c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(WX0-50,WY1+20,WX1-WX0+100,34,10); c.fill(); c.stroke(); }
  /* un volet : charnière en xc, ouvert de u (0 = fermé sur la vitre, 1 = rabattu sur le mur) ; d = −1 à gauche, 1 à droite */
  function volet(c,xc,d,u){ const W=(WX1-WX0)/2, v=douxE(bornMA(u)), bout=xc-d*W*Math.cos(Math.PI*.53*v), x=Math.min(xc,bout), ww=Math.max(4,Math.abs(bout-xc)); c.save(); c.fillStyle=v<.5?'#2f9e44':'#37b24d'; c.strokeStyle='#1b5e20'; c.lineWidth=6; c.beginPath(); c.rect(x,WY0-10,ww,WY1-WY0+20); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5; for(let y=WY0+20;y<WY1;y+=46){ c.beginPath(); c.moveTo(x+6,y); c.lineTo(x+ww-6,y); c.stroke(); } c.restore(); }
  function ciel(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#fff0e0'); c.fillStyle=g; c.fillRect(0,0,1920,SOL_MS); nuageMS(c,360,150,.6); nuageMS(c,1500,120,.5); }
  function decorRue(c){ ciel(c);
    c.fillStyle='#ced4da'; c.fillRect(0,SOL_MS-30,1920,1080); c.fillStyle='#adb5bd'; c.fillRect(0,SOL_MS-30,1920,14);
    HX.forEach((x,i)=>{ c.save(); c.fillStyle=['#fff3bf','#ffe8cc','#e6fcf5'][i]; c.strokeStyle='#8a6a42'; c.lineWidth=7; c.beginPath(); c.rect(x-170,600,340,SOL_MS-30-600); c.fill(); c.stroke();
      c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=5; for(const d of [-100,100]){ c.beginPath(); c.roundRect(x+d-42,650,84,80,8); c.fill(); c.stroke(); }
      c.fillStyle='#a9744f'; c.strokeStyle='#5c3d1e'; c.beginPath(); c.roundRect(x-44,760,88,SOL_MS-30-760,[40,40,0,0]); c.fill(); c.stroke(); c.restore(); toit(c,i,0); }); }
  /* le toit i : un trapèze, haut y = 400 (380 de large), bas y = 600 (500 de large) */
  function toit(c,i,lueur,pale=0){ haloMS(c,toitChemin(i),lueur); haloMS(c,toitChemin(i),pale,{pale:true}); const [cl,cf]=TOIT[i];
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); toitChemin(i)(c); c.fill(); c.stroke(); c.clip();
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=5; for(let y=440;y<600;y+=40){ c.beginPath(); c.moveTo(HX[i]-260,y); c.lineTo(HX[i]+260,y); c.stroke(); } c.restore(); }
  /* les places des moineaux sur un toit : 3 sur le faîte, puis la rangée du dessous */
  function decorJeu(c){ mur(c); c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(1180,90,420,330,14); c.fill(); c.stroke(); c.fillStyle='#bfe6fb'; c.fillRect(1204,114,372,282); nuageMS(c,1390,220,.5); c.restore(); tapisMS(c,1200,960,640,90); }

  /* ---------- le moineau, rond et posé : (x, y) = ses pattes ---------- */
  function moineau(c,x,y,s=1,{dir=1,l=0,ailes=0,vole=false}={}){ if(l>0) lueurMS(c,x,y-75*s,125*s,105*s,l);
    c.save(); c.translate(x,y); c.scale(dir*s,s); c.lineJoin='round'; c.lineCap='round';
    const E=(a,b,rx,ry,f,t='#4a2f17',r=0)=>{ c.fillStyle=f; c.strokeStyle=t; c.lineWidth=5; c.beginPath(); c.ellipse(a,b,rx,ry,r,0,7); c.fill(); if(t) c.stroke(); };
    if(!vole){ c.strokeStyle='#d9480f'; c.lineWidth=6; for(const d of [-14,16]){ c.beginPath(); c.moveTo(d,-24); c.lineTo(d,0); c.moveTo(d-10,0); c.lineTo(d+10,0); c.stroke(); } }
    c.fillStyle='#7a5230'; c.strokeStyle='#4a2f17'; c.lineWidth=5; c.beginPath(); c.moveTo(-48,-62); c.lineTo(-100,-44); c.lineTo(-94,-26); c.lineTo(-40,-40); c.closePath(); c.fill(); c.stroke();
    E(0,-70,66,52,'#b08257'); E(12,-56,44,30,'#f3e6cc',null);
    c.save(); c.translate(-10,-84); c.rotate(-ailes*1.1); E(-8,0,42,24,'#7a5230','#4a2f17',-.15); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(const d of [-18,-2,14]){ c.beginPath(); c.moveTo(d,-12); c.lineTo(d-8,12); c.stroke(); } c.restore();
    E(46,-120,38,36,'#b08257'); c.fillStyle='#868e96'; c.beginPath(); c.ellipse(46,-132,34,22,0,Math.PI,0); c.fill();
    E(56,-108,18,13,'#fff',null); c.fillStyle='#212529'; c.beginPath(); c.arc(60,-126,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(62,-128,2.5,0,7); c.fill();
    c.fillStyle='#ffa94d'; c.strokeStyle='#c2410c'; c.lineWidth=4; c.beginPath(); c.moveTo(80,-128); c.lineTo(104,-118); c.lineTo(80,-108); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const hop=(T,t)=>T>t&&T<t+.5?-26*Math.sin(Math.PI*(T-t)/.5):0;

  /* ---------- les cubes du jeu ---------- */
  function tas(c,x,n,s,z,l){ if(z<=0) return; const rangs=n===10?[4,3,2,1]:[2]; if(l>0) lueurMS(c,x,915-rangs.length*s*.5,rangs[0]*s*.75,rangs.length*s*.7+40,l);
    const col=['#e03131','#1c7ed6','#fab005','#2f9e44']; let k=0; c.save(); c.globalAlpha=Math.min(1,z);
    rangs.forEach((nb,ri)=>{ for(let i=0;i<nb;i++){ cubeMA(c,x+(i-(nb-1)/2)*(s+6),920-s/2-ri*(s+2),s,col[(k++)%4]); } }); c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('jeu'); tas(fond,920,10,118,entreE(T,tGros-.3,tGros+.3),luMS(T,tGros,tPetit-.3)*.6); tas(fond,1580,2,118,entreE(T,tPetit-.3,tPetit+.3),luMS(T,tMoinsJ-.3,tBye)); K.nuit(T); return; }
    if(T<q){ K.debut('fenetre');
      /* qui est sur quel fil : en haut les places 0 → 5, en bas 2 et 3 ; à « changent », 0, 1, 4, 5 descendent */
      const descend=i=>[0,1,4,5].includes(i)?entreE(T,tChangent+[0,1,4,5].indexOf(i)*.3,tChangent+[0,1,4,5].indexOf(i)*.3+.9):0;
      const avant=T<moins;
      const lHaut=avant?Math.max(luMS(T,tHaut1-.3,tBas1-.5)*.7,luMS(T,tPlus1-.3,moins-.4)):luMS(T,tMoinsHaut-.3,1e9)*.7;
      const lBas=avant?luMS(T,tBas1-.3,tPlus1-.5)*.7:Math.max(luMS(T,tMoins2-.3,tChangent-.6),luMS(T,tPlusBas-.3,tMoinsHaut-.4));
      if(avant) haloMS(fond,cc=>cc.roundRect(WX0+20,FIL[0]-185,WX1-WX0-40,215,40),luMS(T,tPlus1-.3,moins-.4));
      else { haloMS(fond,cc=>cc.roundRect(WX0+20,FIL[1]-185,WX1-WX0-40,215,40),Math.max(luMS(T,tMoins2-.3,tChangent-.6),luMS(T,tPlusBas-.3,tMoinsHaut-.4)));
        haloMS(fond,cc=>cc.roundRect(WX0+20,FIL[0]-185,WX1-WX0-40,215,40),luMS(T,tMoinsHaut-.3,1e9)); }
      XF.forEach((x,i)=>{ const dir=i%2?-1:1, u=descend(i), h=hop(T,tCui[0]+i*.06)+hop(T,tCui[1]+i*.06);
        if(u<=0) moineau(fond,x,yFil(0,x)+h,.8,{dir,l:lHaut});
        else if(u<1){ const [px,py]=volMA([x,yFil(0,x)],[x,yFil(1,x)],u,70); moineau(fond,px,py,.8,{dir,ailes:Math.abs(Math.sin(T*18)),vole:true}); }
        else moineau(fond,x,yFil(1,x),.8,{dir,l:lBas});
        if(i===2||i===3) moineau(fond,x,yFil(1,x)+h,.8,{dir:-dir,l:lBas}); });
      /* les volets s'ouvrent à « volets » */
      const u=entreE(T,tVolets-.5,tVolets+.6); volet(fond,WX0,-1,u); volet(fond,WX1,1,u);
      if(T<acc+4) ceintureMS(fond,1180,1010,.7);
      K.nuit(T); return; }
    /* la rue : les trois toits ; les moineaux arrivent à « toits » */
    K.debut('rue'); const R=T>=r;
    HX.forEach((x,i)=>{ const lu=R?(i===1?luMS(T,tBleu-.3):luMS(T,tRouge-.3)*.6):0, pa=!R?luMS(T,tQuel-.3)*.8:0; toit(fond,i,lu,pa);
      placesToit(i,NB[i]).forEach(([px,py],k)=>{ const u=entreE(T,tToits-.6+(i*6+k)*.08,tToits+.3+(i*6+k)*.08); if(u<=0) return;
        const l=R?(i===1?luMS(T,tBleu-.2)*.8:luMS(T,tPlusR-.3)*.5):0;
        if(u<1){ const [a,b]=volMA([px+(i-1)*120,py-420],[px,py],u,40); moineau(fond,a,b,.5,{dir:k%2?-1:1,ailes:Math.abs(Math.sin(T*18)),vole:true}); }
        else moineau(fond,px,py,.5,{dir:k%2?-1:1,l}); }); });
    K.nuit(T); }

  miniMS(tPlus1+.8,'Plus ? <span style="color:#1c7ed6">Moins</span> ?',{x:24,w:528,y:24,fs:66,bas:20,px:560,pw:1320});   /* relecture 4 : la bulle à gauche, sur le mur, plus sur la fenêtre */
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<plus) T<tOh-.2?g.ouvre():g.regarde();
      else if(T<moins) T<tHaut1-.3?g.reflechit():(T<tPlus1+1.2?g.montre():g.fier());
      else if(T<q) T<tOh2-.2?g.montre():(T<tPlusBas-.3?g.ouvre():g.montre());
      else if(T<r) T<tQuel-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tBleu-.2?g.regarde():(T<tRouge-.3?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.montre(); } } });
  f.question.rebours=12; return f;
};
