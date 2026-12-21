/* MOYENNE SECTION 12 « Devant l'école » (ms_comparer_compter), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §3.
   Quand je ne le vois pas d'un coup d'œil, je compte des deux côtés. En haut 4 grosses voitures, en bas 6 vélos fins :
   les deux rangées ont la même longueur. Un trait relie chaque voiture à un vélo ; deux vélos restent seuls.
   Question au garage de l'école : 3 grosses poussettes rouges (le piège : elles prennent le plus de place), 4 trottinettes bleues,
   5 petits TRICYCLES jaunes à droite → les tricycles. 12 s de silence. */
FILMS['comparer-compter']=function(){
  const CX=[720,1060,1400,1740], CY=600, BX=[684,907,1130,1353,1576,1799], BY=930, VCOUL=['#e03131','#1c7ed6','#2f9e44','#f08c00'];
  /* relecture 4 : les vélos et le garage s'écartent du bord droit et de la queue de Ti Margo */
  const BAIE=[[610,690,1200,955],[1085,300,1560,585],[1235,610,1815,955]], PX=[705,895,1085], TX=[1150,1265,1380,1495], RX=[[1330,940],[1525,940],[1720,940],[1427,790],[1622,790]];
  const K=kitMS({'00-accroche':11.988,'01-doute':12.184,'02-compter':36.03,'03-comparer':8.382,'04-question':13.878,'04b-reponse':17.864,'05-jeu':14.922},
    {ecole:decorEcole,garage:decorGarage,cuisine:decorCuisine},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,doute,compter,comparer]=K.t;
  const m0=K.m('00-accroche'), tVoit0=m0('voitures',1), tVelo0=m0('velos',1), tPlusV=m0('plus',1), tPlusB=m0('plus',2);
  const m1=K.m('01-doute'), tGrosses=m1('grosses'), tPlace=m1('place'), tFins=m1('fins'), tVois=m1('vois'), tAlors=m1('alors');
  const m2=K.m('02-compter'), tCV=m2('voitures',1), tC4=m2('quatre',2), tCB=m2('velos',1), tB6=m2('six',2);
  const comptesV=[m2('une',1),m2('encore',1),m2('encore',2),m2('encore',3)], comptesB=[m2('un',1),m2('encore',4),m2('encore',5),m2('encore',6),m2('encore',7),m2('encore',8)];
  const m3=K.m('03-comparer'), tPlus3=m3('plus',1), tPlus3b=m3('plus',2);
  const mq=K.m('04-question'), tGarage=mq('garage'), tPous=mq('poussettes'), tTrot=mq('trottinettes'), tTric=mq('tricycles'), tPlusQ=mq('plus');
  const mr=K.m('04b-reponse'), tIci=[mr('ici',1),mr('ici',2),mr('ici',3)], tPlusR=mr('plus',1), tPlusR3=mr('plus',3);
  const mj=K.m('05-jeu'), tCuil=mj('cuilleres'), tFour=mj('fourchettes'), tCompte=mj('compteles'), tPlusJ=mj('plus'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function ciel(c,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,h); }
  function decorEcole(c){ ciel(c,430);
    /* l'école, basse, au fond : murs, fenêtres, la cloche sur le toit */
    c.save(); c.fillStyle='#ffe8cc'; c.strokeStyle='#a9744f'; c.lineWidth=7; c.beginPath(); c.rect(980,270,900,150); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(950,272); c.lineTo(1430,252); c.lineTo(1910,272); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=5; for(let x=1065;x<1800;x+=130){ c.beginPath(); c.roundRect(x,300,80,70,6); c.fill(); c.stroke(); }
    c.restore();
    for(const x of [520,760]){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,330,28,100);   /* relecture 4 : plus d'arbre derrière la tête de Ti Margo */ c.fillStyle='#51cf66'; c.beginPath(); c.arc(x,305,70,0,7); c.fill(); }
    /* la rue, puis le trottoir */
    c.fillStyle='#868e96'; c.fillRect(0,420,1920,230); c.fillStyle='#fff'; for(let x=40;x<1920;x+=220) c.fillRect(x,628,120,10);
    c.fillStyle='#dee2e6'; c.fillRect(0,650,1920,430); c.fillStyle='#adb5bd'; c.fillRect(0,650,1920,14); c.strokeStyle='rgba(73,80,87,.2)'; c.lineWidth=3; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,664); c.lineTo(x-60,1080); c.stroke(); }
    /* la grille de l'école, derrière les vélos */
    c.strokeStyle='rgba(43,138,62,.45)'; c.lineWidth=9; c.beginPath(); c.moveTo(610,700);   /* relecture 4 : la grille, plus pâle, ne barre plus les vélos */ c.lineTo(1920,700); c.moveTo(610,880); c.lineTo(1920,880); c.stroke(); c.lineWidth=7; for(let x=620;x<1920;x+=44){ c.beginPath(); c.moveTo(x,690); c.lineTo(x,900); c.stroke(); } }
  function decorGarage(c){ ciel(c,1080); c.fillStyle='#c5f6fa'; c.fillRect(0,0,1920,1080); ciel(c,300);
    c.fillStyle='#e9ecef'; c.fillRect(0,300,1920,780); c.fillStyle='#ced4da'; c.fillRect(0,690,1920,390);
    c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.roundRect(575,230,1320,60,10); c.fill(); c.stroke();
    for(const x of [590,1880]){   /* relecture 6 : la poutre et son poteau s'arrêtent avant le bord droit */ c.beginPath(); c.roundRect(x-10,290,20,650,6); c.fill(); }
    BAIE.forEach(([a,b,cx,d],i)=>{ c.fillStyle=['rgba(255,135,135,.2)','rgba(116,192,252,.22)','rgba(255,212,59,.24)'][i]; c.beginPath(); c.roundRect(a,b,cx-a,d-b,20); c.fill(); });
    /* l'étagère murale des trottinettes */
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=6; c.beginPath(); c.roundRect(1090,560,460,22,6); c.fill(); c.stroke(); for(const x of [1120,1500]){ c.beginPath(); c.moveTo(x,582); c.lineTo(x+16,597); c.lineTo(x+32,582); c.fill(); c.stroke(); } }
  function decorCuisine(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,840); plancherMS(c,840);
    c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=8; c.beginPath(); c.roundRect(640,340,1180,640,30); c.fill(); c.stroke();
    c.strokeStyle='rgba(217,72,15,.25)'; c.lineWidth=5; for(let x=700;x<1800;x+=70){ c.beginPath(); c.moveTo(x,350); c.lineTo(x,970); c.stroke(); } }

  /* ---------- les objets ---------- */
  function roue(c,x,y,r,coul='#343a40'){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,y,r*.45,0,7); c.fill(); }
  /* une grosse voiture vue de côté : (x, y) = le milieu, le bas des roues ; 300 de large */
  function voiture(c,x,y,coul,l=0){ if(l>0) lueurMS(c,x,y-80,190,120,l); c.save(); c.translate(x,y); c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=6; c.fillStyle=coul;
    c.beginPath(); c.moveTo(-80,-100); c.lineTo(-50,-160); c.lineTo(60,-160); c.lineTo(100,-100); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(-62,-104); c.lineTo(-42,-146); c.lineTo(0,-146); c.lineTo(0,-104); c.closePath(); c.fill(); c.beginPath(); c.moveTo(12,-104); c.lineTo(12,-146); c.lineTo(54,-146); c.lineTo(80,-104); c.closePath(); c.fill();
    c.fillStyle=coul; c.beginPath(); c.roundRect(-150,-104,300,72,24); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(138,-80,10,14,0,0,7); c.fill(); roue(c,-88,-26,30); roue(c,88,-26,30); c.restore(); }
  /* un vélo fin : (x, y) = le milieu, le bas des roues */
  function velo(c,x,y,coul,l=0){ if(l>0) lueurMS(c,x,y-60,125,90,l); c.save(); c.translate(x,y); c.lineCap='round'; c.lineJoin='round';
    c.strokeStyle='#343a40'; c.lineWidth=7; for(const d of [-56,56]){ c.beginPath(); c.arc(d,-42,40,0,7); c.stroke(); }
    c.strokeStyle=coul; c.lineWidth=9; c.beginPath(); c.moveTo(-56,-42); c.lineTo(-12,-42); c.lineTo(-26,-98); c.lineTo(36,-98); c.lineTo(56,-42); c.moveTo(-12,-42); c.lineTo(36,-98); c.moveTo(36,-98); c.lineTo(44,-122); c.stroke();
    c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(30,-124); c.lineTo(60,-124); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-44,-112,36,12,6); c.fill(); c.restore(); }
  /* une grosse poussette rouge : (x, y) = le bas des roues ; 150 de large */
  function poussette(c,x,y,l=0,s=1){ if(l>0) lueurMS(c,x,y-90*s,110*s,120*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#8f1d1d'; c.lineWidth=6;
    c.fillStyle='#ff6b6b'; c.beginPath(); c.moveTo(-60,-150); c.arc(-10,-90,60,Math.PI*1.1,Math.PI*1.85); c.lineTo(-10,-90); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-70,-100,130,56,[6,6,30,30]); c.fill(); c.stroke();
    c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.moveTo(56,-96); c.lineTo(80,-176); c.lineTo(66,-180); c.stroke(); c.beginPath(); c.moveTo(-40,-44); c.lineTo(-44,-22); c.moveTo(34,-44); c.lineTo(40,-22); c.stroke();
    roue(c,-44,-22,22); roue(c,42,-22,22); c.restore(); }
  /* une trottinette bleue, haute et fine : 80 de large */
  function trottinette(c,x,y,l=0,s=1){ if(l>0) lueurMS(c,x,y-90*s,70*s,120*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#1864ab'; c.lineWidth=10;
    c.beginPath(); c.moveTo(-32,-22); c.lineTo(26,-22); c.lineTo(28,-180); c.stroke(); c.lineWidth=8; c.beginPath(); c.moveTo(6,-180); c.lineTo(48,-180); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-40,-34,66,14,6); c.fill(); roue(c,-30,-12,13); roue(c,28,-12,13); c.restore(); }
  /* un petit tricycle jaune : 120 de large */
  function tricycle(c,x,y,l=0,s=1){ if(l>0) lueurMS(c,x,y-55*s,90*s,80*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#e67700'; c.lineWidth=8;
    c.beginPath(); c.moveTo(-40,-22); c.lineTo(30,-36); c.lineTo(30,-92); c.moveTo(-8,-30); c.lineTo(-10,-66); c.stroke(); c.lineWidth=7; c.beginPath(); c.moveTo(14,-94); c.lineTo(46,-94); c.stroke();
    c.fillStyle='#fab005'; c.strokeStyle='#a06a00'; c.lineWidth=4; c.beginPath(); c.roundRect(-30,-74,40,14,6); c.fill(); c.stroke(); roue(c,30,-30,30,'#495057'); roue(c,-44,-16,16,'#495057'); c.restore(); }
  function cuillere(c,x,y,four=false){ c.save(); c.translate(x,y); c.scale(1.1,1.1); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-8,-40,16,170,7); c.fill(); c.stroke();
    if(!four){ c.beginPath(); c.ellipse(0,-72,26,40,0,0,7); c.fill(); c.stroke(); } else { c.beginPath(); c.roundRect(-26,-70,52,34,8); c.fill(); c.stroke(); for(const d of [-20,-7,7,20]){ c.beginPath(); c.roundRect(d-4,-122,8,56,4); c.fill(); c.stroke(); } } c.restore(); }
  /* la bulle « je compte » : (x, y) = son milieu */
  function bulle(c,x,y,w,z,dessin){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,w,108,0,0,7); c.fill(); c.stroke(); dessin(); c.restore(); }
  const pointe=(T,L)=>{ for(let k=L.length-1;k>=0;k--) if(T>=L[k]-.35) return k; return -1; };

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); lueurMS(fond,1130,520,430,190,luMS(T,tPlusJ-.3,tBye)*.6);  /* relecture 6 : derrière les cinq cuillères */ for(let k=0;k<5;k++){ const z=entreE(T,tCuil-.4+k*.12,tCuil+k*.12); if(z>0){ fond.save(); fond.globalAlpha=z; cuillere(fond,830+k*150,520); fond.restore(); } }
      for(let k=0;k<4;k++){ const z=entreE(T,tFour-.4+k*.12,tFour+k*.12); if(z>0){ fond.save(); fond.globalAlpha=z; cuillere(fond,905+k*150,820,true); fond.restore(); } }
      K.nuit(T); return; }
    if(T<q){ K.debut('ecole');
      const lV=T<doute?luMS(T,tVoit0-.3,tVelo0-.3)*.6+luMS(T,tPlusV-.3,tPlusV+.8)*.4:(T<compter?luMS(T,tGrosses-.3,tFins-.4)*.7:0);
      const lB=T<doute?luMS(T,tVelo0-.3,tPlusV-.3)*.6+luMS(T,tPlusB-.3,tPlusB+.8)*.4:(T<compter?luMS(T,tFins-.3,tVois)*.7:0);
      /* 01 : les deux rangées sont aussi longues (deux flèches dorées de même longueur) */
      const lg=T>=doute&&T<compter?luMS(T,tPlace-.2,tAlors):0;
      if(lg>0) for(const y of [CY-195,BY-160]) haloMS(fond,cc=>{ cc.moveTo(CX[0]-150,y); cc.lineTo(CX[3]+150,y); },lg,{ep:16});
      const kV=T>=compter&&T<comparer?pointe(T,comptesV):-1, kB=T>=compter&&T<comparer?pointe(T,comptesB):-1, apresV=T>=tCB-.6;
      CX.forEach((x,k)=>voiture(fond,x,CY,VCOUL[k],Math.max(lV,T>=compter&&T<comparer&&!apresV&&k<=kV?(k===kV?1:.45):0,T>=comparer?luMS(T,comparer+.2+k*.45,comparer+1.6+k*.45)*.6:0)));
      const libres=T>=comparer?luMS(T,tPlus3-.3)*.9:0;
      BX.forEach((x,k)=>velo(fond,x,BY,['#e64980','#7048e8','#1098ad','#f08c00','#37b24d','#1c7ed6'][k],Math.max(lB,T>=compter&&T<comparer&&apresV&&k<=kB?(k===kB?1:.45):0,k>=4?libres:luMS(T,tPlus3b-.3)*.5)));
      /* 03 : un trait relie chaque voiture à un vélo */
      if(T>=comparer) CX.forEach((x,k)=>{ const u=entreE(T,comparer+.2+k*.45,comparer+.7+k*.45); if(u<=0) return; dev.save(); dev.strokeStyle='#f59f00'; dev.lineWidth=9; dev.setLineDash([20,12]); dev.lineCap='round';
        dev.beginPath(); dev.moveTo(x,CY+6); dev.lineTo(x+(BX[k]-x)*u,CY+6+(BY-138-CY-6)*u); dev.stroke(); dev.restore(); });
      /* 02 : la main touche ; les bulles gardent le compte */
      if(kV>=0&&!apresV) mainMA(dev,CX[kV]-10,CY-60,1,1); if(kB>=0&&apresV) mainMA(dev,BX[kB]-10,BY-70,.9,1);
      const zV=T>=compter&&T<q?entreE(T,tC4-.3,tC4+.2):0, zB=T>=compter&&T<q?entreE(T,tB6-.3,tB6+.2):0;
      bulle(dev,900,125,150,zV,()=>{ mainMS(dev,900,196,.95,4,'#51cf66',{lueur:luMS(T,tC4-.3,tC4+1.2)}); });
      bulle(dev,1460,125,210,zB,()=>{ mainMS(dev,1400,196,.95,5,'#51cf66',{lueur:luMS(T,tB6-.3,tB6+1.2)}); mainMS(dev,1540,196,.95,1,'#51cf66',{index:true,lueur:luMS(T,tB6-.3,tB6+1.2)}); });
      if(T<acc+4) ceintureMS(fond,230,60,.7);
      K.nuit(T); return; }
    /* le garage de l'école */
    K.debut('garage'); const R=T>=r;
    BAIE.forEach(([a,b,cx,d],i)=>{ const pa=!R?Math.max(luMS(T,[tPous,tTrot,tTric][i]-.3,[tPous,tTrot,tTric][i]+.9),luMS(T,tPlusQ-.3)*.8):0, lu=R&&i===2?luMS(T,tPlusR-.3):0;
      haloMS(fond,cc=>cc.roundRect(a,b,cx-a,d-b,20),lu); haloMS(fond,cc=>cc.roundRect(a,b,cx-a,d-b,20),pa,{pale:true}); });
    const un=(i,k)=>R?Math.max(lueurMA(T,tIci[i]+.3+k*.35,tIci[i]+2.4),i===2?luMS(T,tPlusR3-.3)*.6:0):0;
    PX.forEach((x,k)=>poussette(fond,x,940,un(0,k),1.2)); TX.forEach((x,k)=>trottinette(fond,x,560,un(1,k),1.15));
    [3,4,0,1,2].forEach(k=>tricycle(fond,RX[k][0],RX[k][1],un(2,k),1.4));
    K.nuit(T); }

  miniMS(tPlus3+.6,'Je <span style="color:#e8590c">compte</span><br>des deux côtés !',{x:40,w:560,y:20,fs:62,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<doute) T<tVoit0-.3?g.ouvre():(T<tPlusV-.3?g.montre():g.reflechit());
      else if(T<compter) T<tVois-.3?g.montre():(T<tAlors-.3?g.reflechit():g.fier());
      else if(T<comparer) g.regarde();
      else if(T<q) T<tPlus3-.3?g.montre():g.fier();
      else if(T<r) T<tPous-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tPlusR-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
