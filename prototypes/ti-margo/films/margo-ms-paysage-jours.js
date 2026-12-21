/* MOYENNE SECTION 40 « Le train de la semaine » (ms_temps_jours), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §8.
   Le train de papier de la classe : une locomotive et sept wagons sur deux rangées, un dessin par wagon, AUCUN mot écrit
   (cartable, pinceau, bouée, livre, ballon, panier, maison au cœur). La pince verte = aujourd'hui ; hier = le wagon d'avant, demain = le wagon d'après.
   Question : la pince sur le panier (samedi) ; quel wagon montre demain ? ballon, panier, maison → la maison, à droite. 12 s de silence. */
FILMS['jours']=function(){
  const WX=[960,1230,1500,1770,960,1230,1500], WY=[300,300,300,300,690,690,690], WW=250, WH=190, LX=715;
  const COUL=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#b197fc','#f783ac'], BORD=['#c92a2a','#d9480f','#e67700','#2b8a3e','#1864ab','#5f3dc4','#c2255c'];
  const K=kitMS({'00-accroche':9.498,'01-jours':17.556,'02-aujourdhui':9.101,'03-hier-demain':13.572,'04-question':12.866,'04b-reponse':16.758,'05-jeu':13.835},
    {classe,salon:c=>{ chambreMS(c,{sol:640,fenetre:[80,40,300,250]}); canape(c); }}  /* relecture 4 : la fenêtre à gauche, au-dessus de Ti Margo, loin des bulles */,{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,jou,auj,hd]=K.t;
  const m0=K.m('00-accroche'), tTrain=m0('train'), tWag0=m0('wagons'), tChaque=m0('chaque');
  const m1=K.m('01-jours'), tJ=['lundi','mardi','mercredi','jeudi','vendredi','samedi'].map(w=>m1(w)).concat([m1('dimanche',1)]), tDim2=m1('dimanche',2), tRec=m1('recommence');
  const m2=K.m('02-aujourdhui'), tMer=m2('mercredi'), tMets=m2('mets'), tPince=m2('pince'), tPisc=m2('piscine');
  const m3=K.m('03-hier-demain'), tH1=m3('hier',1), tAv=m3('davant'), tPeint=m3('peinture'), tD1=m3('demain',1), tAp=m3('dapres'), tBib=m3('bibliotheque'), tH2=m3('hier',2), tA2=m3('aujourdhui'), tD2=m3('demain',2);
  const mq=K.m('04-question'), tPq=mq('pince'), tSam=mq('samedi'), tMar=mq('marche'), tQuel=mq('quel'), tDemQ=mq('demain');
  const mr=K.m('04b-reponse'), tAujR=mr('aujourdhui'), tIci=mr('ici'), tDemR=mr('demain',1), tApR=mr('dapres'), tMai1=mr('maison',1), tMai2=mr('maison',2), tBal=mr('ballon'), tHierR=mr('hier');
  const mj=K.m('05-jeu'), tRac=mj('raconte'), tHierJ=mj('hier'), tDemJ=mj('demain'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function classe(c){ c.fillStyle='#dcebf7'; c.fillRect(0,0,1920,900); c.fillStyle='rgba(255,255,255,.35)'; for(let x=0;x<1920;x+=140) c.fillRect(x,0,70,900);
    /* les deux bandes de papier kraft (les rails) */
    c.fillStyle='#c8a27a'; c.strokeStyle='#8a6a42'; c.lineWidth=4; for(const y of [WY[0]+128,WY[4]+128]){ c.beginPath(); c.roundRect(590,y,1320,22,8); c.fill(); c.stroke(); }
    plancherMS(c,900); }
  function canape(c){ c.save(); c.lineJoin='round'; c.strokeStyle='#4d6f52'; c.lineWidth=8; c.fillStyle='#8fb58f'; c.beginPath(); c.roundRect(1250,470,620,400,60); c.fill(); c.stroke();
    c.fillStyle='#a3c5a1'; c.beginPath(); c.roundRect(1300,730,520,130,30); c.fill(); c.stroke(); for(const x of [1210,1790]){ c.fillStyle='#8fb58f'; c.beginPath(); c.roundRect(x,620,110,280,46); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- les dessins des wagons, centrés en (0, 0), ≈ 130 px ---------- */
  const DES=[
    c=>{ /* cartable */ c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a8a'; c.lineWidth=5; c.beginPath(); c.roundRect(-58,-40,116,96,16); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-58,-40,116,50,[16,16,8,8]); c.fill(); c.stroke();
      c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-12,0,24,18,4); c.fill(); c.stroke(); c.strokeStyle='#0b4a8a'; c.lineWidth=8; c.beginPath(); c.arc(0,-40,26,Math.PI,0); c.stroke(); },
    c=>{ /* pinceau et tache de peinture */ c.fillStyle='#ff8787'; c.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5, rr=i%2?34:46; c.lineTo(-30+Math.cos(a)*rr,26+Math.sin(a)*rr); } c.closePath(); c.fill();
      c.save(); c.rotate(-.7); c.fillStyle='#e9b872'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-10,-90,20,110,8); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-13,20,26,22,4); c.fill(); c.stroke();
      c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.moveTo(-13,42); c.quadraticCurveTo(-14,72,0,86); c.quadraticCurveTo(14,72,13,42); c.closePath(); c.fill(); c.stroke(); c.restore(); },
    c=>{ /* bouée */ c.lineWidth=5; for(let i=0;i<8;i++){ c.fillStyle=i%2?'#fff':'#e03131'; c.beginPath(); c.arc(0,0,62,i*Math.PI/4,(i+1)*Math.PI/4); c.arc(0,0,28,(i+1)*Math.PI/4,i*Math.PI/4,true); c.closePath(); c.fill(); }
      c.strokeStyle='#8f1d1d'; c.beginPath(); c.arc(0,0,62,0,7); c.stroke(); c.beginPath(); c.arc(0,0,28,0,7); c.stroke(); },
    c=>{ /* livre ouvert */ c.lineJoin='round'; c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e2a'; c.lineWidth=5; c.beginPath(); c.roundRect(-74,-46,148,96,8); c.fill(); c.stroke();
      c.fillStyle='#fff'; for(const d of [-1,1]){ c.beginPath(); c.moveTo(0,-34); c.quadraticCurveTo(d*30,-50,d*66,-40); c.lineTo(d*66,40); c.quadraticCurveTo(d*30,30,0,44); c.closePath(); c.fill(); c.stroke(); }
      c.strokeStyle='#adb5bd'; c.lineWidth=4; for(const d of [-1,1]) for(const y of [-16,2,20]){ c.beginPath(); c.moveTo(d*14,y); c.lineTo(d*54,y-4); c.stroke(); } },
    c=>{ /* ballon de plage : des quartiers de couleur qui partent du haut */ c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(0,0,58,0,7); c.fill(); c.save(); c.beginPath(); c.arc(0,0,58,0,7); c.clip();
      ['#e03131','#ffd43b','#1c7ed6','#40c057'].forEach((k,i)=>{ const a=Math.PI/2+(i-1.5)*.62; c.fillStyle=k; c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.cos(a-.17)*200,-62+Math.sin(a-.17)*200); c.lineTo(Math.cos(a+.17)*200,-62+Math.sin(a+.17)*200); c.closePath(); c.fill(); });
      c.restore(); c.beginPath(); c.arc(0,0,58,0,7); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,-48,12,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-28,-14,10,6,-.6,0,7); c.fill(); },
    c=>{ /* panier du marché */ c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.arc(0,-6,48,Math.PI,0); c.stroke();
      c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.arc(-26,-12,24,0,7); c.fill(); c.stroke(); c.fillStyle='#fd7e14'; c.strokeStyle='#a5420a'; c.beginPath(); c.moveTo(4,-40); c.lineTo(30,-40); c.lineTo(18,10); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#40c057'; c.beginPath(); c.ellipse(17,-48,12,7,0,0,7); c.fill(); c.fillStyle='#e9b872'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(-66,-6); c.lineTo(66,-6); c.lineTo(50,54); c.lineTo(-50,54); c.closePath(); c.fill(); c.stroke();
      c.lineWidth=3; for(const y of [12,30]){ c.beginPath(); c.moveTo(-60,y); c.lineTo(60,y); c.stroke(); } },
    c=>{ /* maison au cœur */ c.lineJoin='round'; c.fillStyle='#fff3bf'; c.strokeStyle='#8a6a42'; c.lineWidth=5; c.beginPath(); c.roundRect(-52,-8,104,66,4); c.fill(); c.stroke();
      c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-70,-4); c.lineTo(0,-62); c.lineTo(70,-4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(14,16,26,42,4); c.fill(); c.stroke();
      c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.beginPath(); c.moveTo(-22,44); c.bezierCurveTo(-56,18,-40,-6,-22,10); c.bezierCurveTo(-4,-6,12,18,-22,44); c.fill(); c.stroke(); } ];
  /* un wagon de papier : (x, y) = son centre ; l = la lueur dorée ; pale = halo pâle ; a = son opacité */
  function wagon(c,k,x,y,{l=0,pale=0,a=1,z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=a; const f=cc=>cc.roundRect(x-WW/2-8,y-WH/2-8,WW+16,WH+16+40,24);
    if(l>0) lueurMS(c,x,y+10,WW*.8,WH*.85,l); if(pale>0) lueurMS(c,x,y+10,WW*.78,WH*.84,pale);  /* relecture 4 : lueur dorée (le halo blanc ne se voyait pas sur le mur clair) */ c.translate(x,y); c.scale(z,z); c.lineJoin='round';
    c.fillStyle=COUL[k]; c.strokeStyle=BORD[k]; c.lineWidth=7; c.beginPath(); c.roundRect(-WW/2,-WH/2,WW,WH,18); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(-WW/2+26,-WH/2+22,WW-52,WH-44,14); c.fill(); c.lineWidth=4; c.stroke();
    for(const d of [-1,1]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(d*72,WH/2+14,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(d*72,WH/2+14,11,0,7); c.fill(); }
    c.strokeStyle='#495057'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-WW/2-12,WH/2-30); c.lineTo(-WW/2,WH/2-30); c.stroke();
    c.save(); c.scale(1.02,1.02); DES[k](c); c.restore(); c.restore(); }
  function loco(c,x,y,a=1){ c.save(); c.globalAlpha=a; c.translate(x,y); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=7;
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-100,-20,200,115,14); c.fill(); c.stroke(); c.beginPath(); c.roundRect(10,-110,90,100,10); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(28,-92,54,44,8); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-74,-84,36,66,6); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-100,40,18,0,7); c.fill(); c.stroke();
    for(const d of [-55,55]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(d,WH/2+14,32,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(d,WH/2+14,12,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.9)'; for(const [dx,dy,rr] of [[-56,-110,20],[-40,-140,26],[-14,-170,30]]){ c.beginPath(); c.arc(dx,dy,rr,0,7); c.fill(); } c.restore(); }
  /* la pince à linge verte : (x, y) = le bas de la pince (posée sur le haut d'un wagon) */
  function pince(c,x,y,{l=0,s=1}={}){ if(l>0) lueurMS(c,x,y-60*s,90*s,110*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#40c057'; c.strokeStyle='#1b5e2a'; c.lineWidth=5;
    for(const d of [-1,1]){ c.beginPath(); c.roundRect(d*2-(d<0?24:0),-150,24,170,10); c.fill(); c.stroke(); }
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.arc(0,-70,16,0,7); c.fill(); c.stroke(); c.restore(); }
  /* une flèche dorée en arc, de a à b (au-dessus) */
  function fleche(c,[x0,y0],[x1,y1],u,{h=80}={}){ if(u<=0) return; c.save(); c.strokeStyle='#f08c00'; c.fillStyle='#f08c00'; c.lineWidth=12; c.lineCap='round'; const n=30, P=[];
    for(let i=0;i<=n*Math.min(1,u);i++){ const v=i/n; P.push([x0+(x1-x0)*v,y0+(y1-y0)*v-Math.sin(Math.PI*v)*h]); }
    c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); if(P.length>2){ const [a,b]=P[P.length-1], [pa,pb]=P[P.length-3], ang=Math.atan2(b-pb,a-pa); c.translate(a,b); c.rotate(ang); c.beginPath(); c.moveTo(18,0); c.lineTo(-16,-18); c.lineTo(-16,18); c.closePath(); c.fill(); } c.restore(); }
  /* une bulle de parole avec un dessin dedans */
  function bulle(c,x,y,z,dx,dessin){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,140,110,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(dx*30,96); c.lineTo(dx*80,170); c.lineTo(dx*70,90); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(dx*30-8+(dx<0?-30:0),80,48,14); dessin(c); c.restore(); }

  const posP=k=>[WX[k]+70,WY[k]-WH/2-4];
  const allume=(T,t,d=1.1)=>luMS(T,t-.15,t+d);

  function dessiner(T){
    if(T>=j){ K.debut('salon'); personneMS(fond,1560,720,1.0,{coul:'#3f9d7a',peau:'#c98f62',chev:'#2a1c14',coupe:'chignon',assis:true});
      const ze=zoom(T,j+.2,.3); enfantMS(fond,1000,930,1.5*Math.min(1,ze),{coul:'#e03131',dir:1});
      bulle(fond,830,200,zoom(T,tHierJ-.2,.35),1,c=>{ c.scale(.95,.95); DES[4](c); });
      bulle(fond,1330,170,zoom(T,tDemJ-.2,.35),1,c=>{ c.scale(.95,.95); DES[3](c); });
      K.nuit(T); return; }
    K.debut('classe'); const Q=T>=q, R=T>=r;
    /* la lumière de chaque wagon */
    const L=[0,0,0,0,0,0,0], P=[0,0,0,0,0,0,0]; let A=[1,1,1,1,1,1,1];
    if(T<jou){ for(let k=0;k<7;k++) L[k]=allume(T,tWag0+.25+k*.2,.5)*.7; }
    else if(T<auj){ tJ.forEach((t,k)=>L[k]=allume(T,t,1.2)); L[0]=Math.max(L[0],allume(T,tRec,1.4)); L[6]=Math.max(L[6],allume(T,tDim2,.6)); }
    else if(T<hd){ L[2]=luMS(T,tMer-.2,hd+.3)*.8; }
    else if(T<q){ L[2]=.55; L[1]=Math.max(luMS(T,tH1-.2,tD1-.4),allume(T,tH2,.8)); L[3]=Math.max(luMS(T,tD1-.2,tH2-.4),allume(T,tD2,1.2)); L[2]=Math.max(L[2],allume(T,tA2,.8)); }
    else { A=[.4,.4,.4,.4,1,1,1];
      if(!R){ L[5]=Math.max(luMS(T,tSam-.2,tMar+1.2)*.8,0); for(const k of [4,5,6]) P[k]=luMS(T,tDemQ-.3)*.9; }
      else { L[5]=Math.max(luMS(T,tAujR-.2,tDemR)*.8,.0); L[6]=luMS(T,tMai1-.5)*1; L[4]=luMS(T,tBal-.2)*.55; } }
    if(window.MINI) L.fill(0);   /* relecture 6 : la miniature n'allume aucun wagon (la maison = la bonne réponse) */
    loco(fond,LX,WY[0]+10,A[0]);
    for(let k=0;k<7;k++){ const z=T<acc+.2?1:1; wagon(fond,k,WX[k],WY[k],{l:L[k],pale:P[k],a:A[k],z:k<4?1:1}); }
    /* la pince : dans la main, sur mercredi, puis vole sur samedi */
    if(T>=auj){ let x,y; const [ax,ay]=posP(2), [bx,by]=posP(5);
      if(T<q){ const u=entreE(T,tMets-.2,tPince+.4); if(u<=0){ const [hx,hy]=mainPxMS(); x=hx; y=hy+40; } else { const [hx,hy]=u<1?mainPxMS():[ax,ay]; [x,y]=volMA([hx,hy+40],[ax,ay],u,160); } }
      else { /* relecture 4 : plus de pince qui vole seule ; elle s'efface sur la bouée et réapparaît sur le panier (un peu plus petite, sous le rail du haut) */
        const uo=entreE(T,q+.2,q+.7), ui=entreE(T,q+.7,q+1.2); if(uo<1){ x=ax; y=ay; dev.save(); dev.globalAlpha=1-uo; } else { x=bx; y=by; dev.save(); dev.globalAlpha=ui; } }
      const lp=T<q?Math.max(luMS(T,tPince-.1,tPince+1.2)*.8,allume(T,tA2,.8)):(R?luMS(T,tIci-.4,tIci+1.2)*.85:luMS(T,tPq-.2,tPq+1.4)*.85);
      pince(dev,x,y,{l:lp,s:T<q?(T<tPince+.4?.8+.2*entreE(T,tMets,tPince+.4):1):(x===bx?.8:1)}); if(T>=q) dev.restore(); }
    /* les flèches : hier = d'avant, demain = d'après */
    if(T>=hd&&T<q){ fleche(dev,[WX[2]-30,WY[2]+158],[WX[1]+30,WY[1]+158],entreE(T,tAv-.5,tAv+.4)*(1-entreE(T,tD1-.6,tD1-.2)),{h:-46});
      fleche(dev,[WX[2]+30,WY[2]+158],[WX[3]-30,WY[3]+158],entreE(T,tAp-.5,tAp+.4)*(1-entreE(T,tH2-.6,tH2-.2)),{h:-46}); }
    if(R) fleche(dev,[WX[5]+30,WY[5]+152],[WX[6]-30,WY[6]+152],entreE(T,tApR-.5,tApR+.4),{h:-30});
    if(T<acc+6.2) ceintureMS(fond,1240,84,.9);
    K.nuit(T); }

  miniMS(tJ[6]+.4,'<span style="color:#2b8a3e">Hier</span>, aujourd\'hui, <span style="color:#d9480f">demain</span>',{x:780,w:1110,y:20,fs:78,bas:20,px:600,pw:1280});  /* relecture 4 : titre en haut, au-dessus des wagons, rails libres */
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2;
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<jou) T<tTrain-.3?g.ouvre():g.montre();
      else if(T<auj) T<tJ[0]-.4?g.ouvre():g.montre();
      else if(T<hd) T<tMets-.3?g.regarde():T<tPince+.4?g.donne():g.fier();
      else if(T<q) g.montre();
      else if(T<r) T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tMai1-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      dessiner(T); if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
