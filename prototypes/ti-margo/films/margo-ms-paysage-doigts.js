/* MOYENNE SECTION 08 « Les croissants du dimanche » (ms_quantite_doigts), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §5.
   Six, c'est toute une main et encore un doigt de l'autre main. La boulangerie (la boulangère = le métier du film) ; gros plan sur les mains.
   Question : trois copains à bonnet, sans prénom : VERT (une main et un doigt) à gauche, rouge (une main) au milieu, bleu (quatre doigts) à droite
   → le bonnet vert. 12 s de silence. */
FILMS['doigts']=function(){
  const K=kitMS({'00-accroche':13.961,'01-cinq':19.227,'02-six':18.993,'03-merci':7.815,'04-question':11.131,'04b-reponse':18.552,'05-jeu':13.891},
    {boulangerie:decorBoul,gros:decorGros,salon:c=>chambreMS(c,{sol:600,fenetre:[1420,70,360,330]})},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,cinq,six,merci]=K.t;
  const m0=K.m('00-accroche'), tBoul=m0('boulangerie'), tBon=m0('bon'), tBruit=m0('bruit'), tDoigts0=m0('doigts');
  const m1=K.m('01-cinq'), tVoudrais=m1('voudrais'), d1=[m1('un',1),m1('deux'),m1('trois'),m1('quatre'),m1('cinq',2)], tMain1=m1('main');
  const m2=K.m('02-six'), tOublie=m2("j'oublie"), tPleine=m2('pleine'), tAutre=m2('un',2), tSix2=m2('six',1), tMainS=m2('main',3), tDoigtS=m2('doigt',2);
  const m3=K.m('03-merci'), tCompris=m3('compris'), tMain3=m3('main'), tDoigt3=m3('doigt'), tMerci=m3('merci');
  const mq=K.m('04-question'), tCopains=mq('copains'), tChacun=mq('chacun'), tMontreQ=mq('montre-le');
  const mr=K.m('04b-reponse'), tVert=mr('vert'), tMainR=mr('main'), tCinqR=mr('cinq',1), tDoigtR=mr('doigt'), tSixR=mr('six'), tRouge=mr('rouge'), tCinq2=mr('cinq',2), tBleu=mr('bleu'), tQuatre=mr('quatre');
  const mj=K.m('05-jeu'), tSixJ=mj('six'), tQuatreJ=mj('quatre'), tBye=mj('bientot');

  function decorBoul(c){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1920,600); c.fillStyle='rgba(217,72,15,.08)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,60,600); plancherMS(c,600,'#e9c79a','#c99a63');
    /* les étagères de pain, au fond, à gauche de la boulangère (rien derrière elle) */
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=5; for(const y of [180,330]){ c.beginPath(); c.roundRect(600,y,700,22,6); c.fill(); c.stroke(); }
    for(let k=0;k<5;k++){ const x=660+k*140; c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.beginPath(); c.ellipse(x,150,62,28,-.15,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x+20,300,40,30,0,0,7); c.fill(); c.stroke(); } }
  function decorGros(c){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(217,72,15,.08)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,60,1080);
    carteMS(c,1230,520,900,700); }
  /* le comptoir vitré ; dedans, des croissants */
  function croissant(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y,70*s,50*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e8a33d'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.lineJoin='round';
    for(const [dx,dy,rx,ry,a] of [[-44,10,20,16,-.7],[44,10,20,16,.7],[-24,-4,24,22,-.35],[24,-4,24,22,.35],[0,-10,28,26,0]]){ c.beginPath(); c.ellipse(dx,dy,rx,ry,a,0,7); c.fill(); c.stroke(); } c.restore(); }
  function comptoir(c,avecPain=true){ c.save(); c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(780,700,1140,240,10); c.fill(); c.stroke();
    c.fillStyle='rgba(208,235,255,.55)'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(800,560,1100,150,8); c.fill(); c.stroke(); c.restore();
    if(avecPain) for(let k=0;k<7;k++) croissant(c,880+k*150,650,1.05); c.save(); c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(770,545,1160,24,6); c.fill(); c.stroke(); c.restore(); }
  /* la boulangère, derrière le comptoir : toque blanche, tablier */
  function boulangere(c,x,T){ personneMS(c,x,540,.95,{coul:'#fff',coupe:'chignon',chev:'#7a4a1e',peau:'#d9a07a'}); c.save(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(x-70,540-460,140,60,14); c.fill(); c.stroke(); for(const d of [-40,0,40]){ c.beginPath(); c.arc(x+d,540-470,34,Math.PI,0); c.fill(); c.stroke(); } c.restore(); }
  /* les notes de bruit, en haut */
  function bruit(c,T,a){ if(a<=0) return; c.save(); c.globalAlpha=a; c.fillStyle='#495057'; c.strokeStyle='#495057'; c.lineWidth=6; for(let k=0;k<5;k++){ const x=620+k*260+30*Math.sin(T*2+k), y=90+30*Math.sin(T*3+k*2); c.beginPath(); c.ellipse(x,y,16,12,-.4,0,7); c.fill(); c.beginPath(); c.moveTo(x+14,y); c.lineTo(x+14,y-56); c.lineTo(x+40,y-44); c.stroke(); } c.restore(); }
  /* un copain à bonnet, en gros plan : buste, bonnet, mains levées ; mains = [[n, côté]] */
  const BON={vert:['#40c057','#2b8a3e'],rouge:['#fa5252','#c92a2a'],bleu:['#4dabf7','#1864ab']};
  function copain(c,x,coul,mains,{L=()=>0,lueur=0,peau='#e8b48c'}={}){ const yB=1090, s=1, [cl,cf]=BON[coul], hy=yB-318*s;
    if(lueur>0) haloMS(c,cc=>cc.ellipse(x,hy+60,215,300,0,0,7),lueur);
    personneMS(c,x,yB,s,{coul:cl,peau,chev:'#3b2a1a'});
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=6; c.beginPath(); c.arc(x,hy-36,102,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-110,hy-48,220,38,14); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,hy-142,24,0,7); c.fill(); c.stroke(); c.restore();
    mains.forEach(([n,cote],k)=>mainMS(c,x+cote*165,hy-130,1.2,n,cl,{droite:cote>0,lueur:L(k),index:true})); }

  /* le gros plan : deux mains au centre du panneau */
  const H1=[1060,800], H2=[1400,800];

  function dessiner(T){
    if(T>=j){ K.debut('salon'); const n=T<tQuatreJ-.2?6:4, v=entreE(T,tSixJ-.5,tSixJ); if(v>0){ fond.save(); fond.globalAlpha=v; mainDoigtsMA(fond,1060,880,2.4,Math.min(5,n),'#f783ac',{droite:false,lueur:luMS(T,tSixJ-.2,tQuatreJ-.4)}); if(n>5) mainMS(fond,1440,880,2.4,1,'#f783ac',{lueur:luMS(T,tSixJ-.2,tQuatreJ-.4),index:true}); fond.restore(); } K.nuit(T); return; }
    if(T>=q){ K.debut('boulangerie'); const R=T>=r;
      const lv=R?luMS(T,tVert-.3):0;
      copain(fond,850,'vert',[[5,-1],[1,1]],{lueur:lv,L:k=>R?(k===0?luMS(T,tMainR-.25):luMS(T,tDoigtR-.25))+luMS(T,tSixR-.2,tSixR+1)*.5:0});
      copain(fond,1250,'rouge',[[5,1]],{L:()=>R?luMS(T,tCinq2-.3,tCinq2+1.4)*.7:0,peau:'#c68e64'});
      copain(fond,1645,'bleu',[[4,1]],{L:()=>R?luMS(T,tQuatre-.3,tQuatre+1.4)*.7:0,peau:'#f1c9a5'});
      if(!R&&T>=tCopains-.3) [850,1250,1645].forEach((x,i)=>lueurMS(fond,x,600,150,90,luMS(T,tCopains-.3+i*.3,tCopains+.6+i*.3)*.4));
      K.nuit(T); return; }
    if(T>=cinq&&T<merci){ K.debut('gros'); /* la main de Ti Margo, en grand ; puis un doigt de l'autre main */
      const n=T<six?d1.filter(t=>T>=t).length:5, enSix=T>=six, l1=T<six?luMS(T,tMain1-.3,tMain1+1.4):Math.max(luMS(T,tSix2-.3,tSix2+1.2),luMS(T,tMainS-.3,tDoigtS-.2)), l2=enSix?Math.max(luMS(T,tAutre-.3,tAutre+1),luMS(T,tSix2-.3,tSix2+1.2),luMS(T,tDoigtS-.3)):0;
      const x1=enSix?H1[0]:1230; if(n>0) mainDoigtsMA(fond,x1,H1[1],2.5,n,'#69db7c',{droite:false,lueur:l1}); else mainDoigtsMA(fond,x1,H1[1],2.5,0,'#69db7c',{droite:false});
      if(enSix){ const v=entreE(T,tAutre-.6,tAutre-.1); if(v>0){ fond.save(); fond.globalAlpha=v; mainMS(fond,H2[0],H2[1],2.5,v>.95?1:0,'#69db7c',{lueur:l2,index:true}); fond.restore(); } }
      if(T<six&&T>=tVoudrais-.3){ for(let k=0;k<5;k++) croissant(fond,1230+(k-2)*150,300,.9*entreE(T,tVoudrais-.3+k*.1,tVoudrais+k*.1)); }
      K.nuit(T); return; }
    K.debut('boulangerie'); boulangere(fond,1600,T); comptoir(fond);
    if(T<cinq) bruit(fond,T,luMS(T,tBruit-.6,tDoigts0+.6));
    if(T>=merci){ /* la boulangère : une rangée de cinq, et un à côté ; ses mains montrent cinq et un */
      for(let k=0;k<6;k++){ const u=entreE(T,merci+.2+k*.3,merci+.5+k*.3); if(u<=0) continue; const x=k<5?815+k*112:1425; fond.save(); fond.globalAlpha=u; croissant(dev,x,505-20*(1-u),.8,luMS(T,k<5?tMain3-.3:tDoigt3-.3,tMerci)); fond.restore(); }
      const v=entreE(T,tMain3-.6,tMain3-.1); if(v>0){ dev.save(); dev.globalAlpha=v; mainDoigtsMA(dev,1395,380,1.05,5,'#fff',{droite:false,lueur:luMS(T,tMain3-.25,tMerci)}); mainMS(dev,1805,380,1.05,1,'#fff',{lueur:luMS(T,tDoigt3-.25,tMerci),index:true}); dev.restore(); } }
    if(T<acc+4) ceintureMS(fond,330,205,1.15);   /* relecture 4 : sur le mur libre, au-dessus de Ti Margo (plus sur le visage de la boulangère) */
    K.nuit(T); }

  miniMS(tDoigtS+.4,'Six : <span style="color:#2b8a3e">une main</span><br>et un doigt !',{x:40,w:720,y:24,fs:84,bas:20,px:700,pw:1160});
  const f=K.film({ cuts:[cinq,merci,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(270); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<cinq) T<tBon-.3?g.ouvre():(T<tBruit-.3?g.fier():(T<tDoigts0-.3?g.oups():g.montre()));
      else if(T<six) T<d1[4]+.5?g.montre():g.fier();
      else if(T<merci) T<tPleine+.3?g.oups():(T<tSix2-.3?g.montre():g.fier());
      else if(T<q) T<tMerci-.2?g.ouvre():g.salut(T-tMerci+.2,2);
      else if(T<r) T<tMontreQ-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tVert-.2?g.ouvre():(T<tSixR+.5?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
  f.question.rebours=12; return f;
};
