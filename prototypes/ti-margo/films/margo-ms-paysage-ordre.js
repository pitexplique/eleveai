/* MOYENNE SECTION 39 « Le gâteau au yaourt » (ms_temps_ordre), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §7.
   Au début, ensuite, à la fin : Ti Margo (en tablier) verse tout dans le saladier et mélange ; ensuite deux mains d'un grand (entrées par le bord,
   jamais un personnage entier) mettent le moule au four ; à la fin, le gâteau doré. Question : trois images mélangées (fleur, graine, pousse) ;
   laquelle vient au début ? → la graine, au milieu. 12 s de silence. */
FILMS['ordre']=function(){
  const TX0=610, TX1=1470, TY=690, SX=730, OX0=1515, OX1=1895, OY0=380, VX=1705, VY=700, CX=[800,1220,1640], CY=560, CW=380, CH=460;
  const K=kitMS({'00-accroche':7.075,'01-debut':6.737,'02-ensuite':8.322,'03-fin':10.287,'04-question':13.918,'04b-reponse':15.251,'05-jeu':14.695},
    {cuisine:c=>cuisine(c,true),cuisine2:c=>cuisine(c,true),jardin,chambre:c=>{ chambreMS(c,{sol:640,fenetre:[1500,60,340,300]}); tapisMS(c,1150,930,640,110,'#e7f0d8','#8fae6b'); }},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,deb,ens,fin]=K.t;
  const m1=K.m('01-debut'), tVerse=m1('verse'), tSal=m1('saladier'), tMel1=m1('melange',1), tMel2=m1('melange',2);
  const m2=K.m('02-ensuite'), tEns=m2('ensuite'), tGrand=m2('grand'), tFour=m2('four'), tAtt=m2('attendre'), tHmm=m2('hmm'), tBon=m2('bon');
  const m3=K.m('03-fin'), tFin1=m3('fin',1), tCuit=m3('cuit'), tMange=m3('mange'), tD3=m3('debut'), tE3=m3('ensuite'), tF3=m3('fin',2), tOrdre=m3('lordre');
  const mq=K.m('04-question'), tVoici=mq('voici'), tImages=mq('images'), tVient=mq('vient');
  const mr=K.m('04b-reponse'), tDebR=mr('debut'), tGr1=mr('graine',1), tEnsR=mr('ensuite'), tPou=mr('pousse'), tFinR=mr('fin'), tFle=mr('fleur'), tCest=mr('cest'), tGr2=mr('graine',2);
  const mj=K.m('05-jeu'), tRac=mj('raconte'), tDJ=mj('debut'), tEJ=mj('ensuite'), tFJ=mj('fin'), tBye=mj('bientot');

  /* ---------- le tablier de Ti Margo (3D, sur le ventre) ---------- */
  const tablier=new THREE.Group(); tronc.add(tablier);
  piece(tablier,ell(.31,.5,.25),toon(0xf06595),[0,.44,.12]); piece(tablier,ell(.15,.1,.06),toon(0xffffff),[0,.32,.36],CONTOUR_FIN);

  /* ---------- décors ---------- */
  function cuisine(c,fen){ c.fillStyle='#fff4e0'; c.fillRect(0,0,1920,900); c.fillStyle='#e3f1f8'; c.fillRect(0,430,1920,260); c.strokeStyle='#bcd9e8'; c.lineWidth=3;
    for(let x=0;x<1920;x+=64){ c.beginPath(); c.moveTo(x,430); c.lineTo(x,690); c.stroke(); } for(let y=430;y<=690;y+=64){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    if(fen) fenetreMS(c,640,50,380,300); plancherMS(c,900);
    /* la table */
    c.save(); c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=6; for(const x of [TX0+40,TX1-80]){ c.beginPath(); c.roundRect(x,TY+30,40,900-TY-22,6); c.fill(); c.stroke(); }
    c.fillStyle='#d39a5c'; c.beginPath(); c.roundRect(TX0,TY,TX1-TX0,34,8); c.fill(); c.stroke(); c.restore(); }
  function jardin(c){ const g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,700); nuageMS(c,330,150,.9); nuageMS(c,1500,110,.7);
    c.fillStyle='#8ce99a'; c.fillRect(0,640,1920,440); c.fillStyle='#69db7c'; c.fillRect(0,860,1920,220);
    c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.fillRect(0,560,1920,18); c.fillRect(0,610,1920,18); for(let x=20;x<1920;x+=90){ c.beginPath(); c.roundRect(x,520,34,140,[16,16,0,0]); c.fill(); c.stroke(); } }
  /* le four : la porte (vitre) fermée, ou ouverte (o = 0 → 1) ; lum = la lumière ; g = le gâteau qui gonfle (0 → 1) ; moule dedans ? */
  function four(c,{o=0,lum=0,g=0,dedans=false}={}){ c.save(); c.lineJoin='round'; c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(OX0,OY0,OX1-OX0,900-OY0,16); c.fill(); c.stroke();
    c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(OX0+20,OY0+20,OX1-OX0-40,90,12); c.fill(); c.stroke();
    for(const k of [0,1,2]){ c.fillStyle='#495057'; c.beginPath(); c.arc(VX-50+k*50,OY0+65,21,0,7); c.fill(); c.fillStyle='#adb5bd'; c.fillRect(VX-53+k*50,OY0+47,6,19); }  /* relecture 6 : les boutons bien au milieu, entre les gants du grand */
    /* la cavité */
    const ix=OX0+40, iy=OY0+140, iw=OX1-OX0-80, ih=330;
    c.fillStyle=lum>0?`rgb(${90+130*lum},${60+60*lum},${30})`:'#5c4a3a'; c.beginPath(); c.roundRect(ix,iy,iw,ih,14); c.fill();
    c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(ix+10,iy+220); c.lineTo(ix+iw-10,iy+220); c.stroke();
    if(dedans) moule(c,VX,iy+214,.9,{pate:1,g});
    if(lum>0){ c.fillStyle=`rgba(255,200,90,${.35*lum})`; c.beginPath(); c.roundRect(ix,iy,iw,ih,14); c.fill(); }
    if(o<1){ /* la porte : fermée (o = 0) elle couvre la cavité ; elle s'abaisse en s'ouvrant */
      const hh=(ih+40)*(1-o), y0=iy-20+(ih+40)-hh; c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(ix-20,y0,iw+40,Math.max(hh,10),12); c.fill(); c.stroke();
      if(hh>120){ c.save(); c.globalAlpha=.85; c.fillStyle='rgba(40,30,20,.55)'; c.beginPath(); c.roundRect(ix+20,y0+60,iw-40,hh-100,12); c.fill(); c.restore();
        c.save(); c.beginPath(); c.roundRect(ix+20,y0+60,iw-40,hh-100,12); c.clip(); if(dedans) moule(c,VX,iy+214,.9,{pate:1,g}); if(lum>0){ c.fillStyle=`rgba(255,170,60,${.45*lum})`; c.fillRect(ix,iy,iw,ih); } c.restore();
        c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(ix+20,y0+60,iw-40,hh-100,12); c.stroke(); }
      c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(ix+30,y0+18,iw-60,20,10); c.fill(); c.stroke(); }
    else { c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(ix-20,iy+ih+20); c.lineTo(ix+iw+20,iy+ih+20); c.lineTo(ix+iw+42,iy+ih+70); c.lineTo(ix-42,iy+ih+70); c.closePath(); c.fill(); c.stroke(); }
    c.restore(); }
  /* le saladier : (x, yBas) posé ; pate = 0 → 1 ; a = l'angle (il penche pour verser) */
  function saladier(c,x,yBas,s,{pate=0,a=0,tourne=0,l=0}={}){ if(l>0) lueurMS(c,x,yBas-80*s,250*s,170*s,l); c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#1c7ed6'; c.lineWidth=7;
    c.fillStyle='#e7f5ff'; c.beginPath(); c.ellipse(0,-150,175,40,0,0,7); c.fill(); c.stroke();
    if(pate>0){ c.save(); c.globalAlpha=Math.min(1,pate); c.fillStyle='#ffd8a8'; c.beginPath(); c.ellipse(0,-146,150,30,0,0,7); c.fill(); c.strokeStyle='#e8a15c'; c.lineWidth=4;
      for(const k of [0,1]){ c.beginPath(); c.ellipse(0,-146,60+k*45,10+k*7,0,tourne+k,tourne+k+2.6); c.stroke(); } c.restore(); }
    c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(-175,-150); c.quadraticCurveTo(0,-100,175,-150); c.bezierCurveTo(170,-40,100,0,60,0); c.lineTo(-60,0); c.bezierCurveTo(-100,0,-170,-40,-175,-150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const [px,py] of [[-110,-90],[-40,-60],[40,-60],[110,-90],[0,-30],[-75,-30],[75,-30]]){ c.beginPath(); c.arc(px,py,9,0,7); c.fill(); } c.restore(); }
  /* le moule rond : (x, yBas) ; pate ; g = le gâteau gonflé (0 → 1) ; dore */
  function moule(c,x,yBas,s,{pate=0,g=0,dore=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=6;
    if(g>0){ c.fillStyle=dore?'#e8a33d':'#f6c56b'; c.beginPath(); c.ellipse(0,-70,130,26+70*g,0,Math.PI,0); c.fill(); c.strokeStyle='#b86e1a'; c.stroke(); c.strokeStyle='#495057'; }
    c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-140,-70); c.lineTo(140,-70); c.lineTo(126,0); c.lineTo(-126,0); c.closePath(); c.fill(); c.stroke();
    if(pate>0&&g<=0){ c.fillStyle='#ffd8a8'; c.beginPath(); c.ellipse(0,-70,128,18*Math.min(1,pate),0,0,7); c.fill(); }
    c.restore(); }
  /* le gâteau doré sur son plat ; part = une part en moins */
  function gateau(c,x,yBas,s,{l=0,part=false}={}){ if(l>0) lueurMS(c,x,yBas-90*s,260*s,170*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,210,34,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#e8a33d'; c.strokeStyle='#a5651d'; c.beginPath(); c.moveTo(-160,-6); c.lineTo(-160,-110); c.quadraticCurveTo(0,-190,160,-110); c.lineTo(160,-6); c.quadraticCurveTo(0,26,-160,-6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-60,-130,50,14,-.2,0,7); c.fill();
    if(part){ c.fillStyle='#ffe8a8'; c.strokeStyle='#a5651d'; c.beginPath(); c.moveTo(60,-10); c.lineTo(60,-130); c.lineTo(160,-110); c.lineTo(160,-6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(160,-110); c.lineTo(60,-130); c.lineTo(160,-6); c.closePath(); c.fill(); }
    c.restore(); }
  /* une part dans une assiette */
  function part(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,120,28,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-2,80,17,0,0,7); c.stroke();
    c.fillStyle='#e8a33d'; c.strokeStyle='#a5651d'; c.beginPath(); c.moveTo(-70,-6); c.lineTo(-60,-86); c.lineTo(70,-60); c.lineTo(62,-6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe8a8'; c.beginPath(); c.moveTo(-66,-12); c.lineTo(-58,-78); c.lineTo(58,-12); c.closePath(); c.fill(); c.restore(); }
  function yaourt(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-50,-120); c.lineTo(50,-120); c.lineTo(38,0); c.lineTo(-38,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(-46,-80); c.lineTo(46,-80); c.lineTo(42,-40); c.lineTo(-42,-40); c.closePath(); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-120,54,12,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function oeuf(c,x,yBas,s){ c.save(); c.fillStyle='#fff3e0'; c.strokeStyle='#b08968'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yBas-44*s,34*s,44*s,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function farine(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#f1e3c6'; c.strokeStyle='#8a6a42'; c.lineWidth=5; c.beginPath(); c.moveTo(-55,0); c.lineTo(-55,-150); c.lineTo(-40,-175); c.lineTo(40,-175); c.lineTo(55,-150); c.lineTo(55,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c08a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-30); c.lineTo(0,-120); c.stroke(); c.fillStyle='#e0a83a'; for(let k=0;k<4;k++) for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*12,-110+k*20,9,15,d*.5,0,7); c.fill(); } c.restore(); }
  function cuillere(c,x0,y0,x1,y1){ c.save(); c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=20; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle='#d39a5c'; c.lineWidth=13; c.stroke(); c.fillStyle='#d39a5c'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.ellipse(x1,y1,26,16,Math.atan2(y1-y0,x1-x0),0,7); c.fill(); c.stroke(); c.restore(); }
  /* les deux mains d'un grand (manches bleues, maniques rouges) qui entrent par le haut et tiennent quelque chose en (x, y) */
  /* relecture 6 : les deux bras descendent du haut de l'image, presque droits, de chaque côté des boutons du four ; mains à 150 px du milieu */
  const SPG=150;
  function mainsGrand(c,x,y){ c.save(); c.lineCap='round'; c.lineJoin='round';
    for(const [hx,hy,bx] of [[x-SPG,y,x-SPG+40],[x+SPG,y,x+SPG-40]]){ const by=Math.min(-60,hy-200); for(const [k,w] of [['#1d3f72',80],['#3b6fb6',68]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(hx,(by+hy)/2,hx,hy-30); c.stroke(); } }
    for(const d of [-1,1]){ const hx=x+d*SPG; c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=6; c.beginPath(); c.ellipse(hx,y-20,52,66,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx-d*40,y-58,20,32,-d*.6,0,7); c.fill(); c.stroke();
      c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=3; for(const e of [-20,0,20]){ c.beginPath(); c.moveTo(hx-30,y-20+e); c.lineTo(hx+30,y-20+e); c.stroke(); } }
    c.restore(); }
  /* les images de l'histoire de la fleur : 0 = la graine, 1 = la pousse, 2 = la fleur */
  function vignetteFleur(c,k,x,y,{l=0,pale=0,s=1}={}){ const w=CW*s, h=CH*s; carteMS(c,x,y,w,h,{lueur:l,pale}); c.save(); c.beginPath(); c.roundRect(x-w/2+14,y-h/2+14,w-28,h-28,26); c.clip();
    c.fillStyle='#e7f5ff'; c.fillRect(x-w/2,y-h/2,w,h); const sol=y+h*.22; c.fillStyle='#8d5b34'; c.beginPath(); c.ellipse(x,sol+h*.2,w*.62,h*.24,0,Math.PI,0); c.fill(); c.fillRect(x-w/2,sol+h*.2,w,h);
    c.translate(x,sol); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(k===0){ c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(0,8,44,14,0,0,7); c.fill();
      c.fillStyle='#c98a4b'; c.strokeStyle='#6b3d16'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-46,13,19,.3,0,7); c.fill(); c.stroke();
      /* la graine qui tombe dans le trou, la main qui l'a lâchée, du haut */
      c.setLineDash([10,12]); c.strokeStyle='rgba(92,58,30,.6)'; c.lineWidth=5; c.beginPath(); c.moveTo(-8,-118); c.lineTo(-2,-20); c.stroke(); c.setLineDash([]);
      c.fillStyle='#c98a4b'; c.strokeStyle='#6b3d16'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-6,17,24,.3,0,7); c.fill(); c.stroke();
      c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(30,-330,104,110,16); c.fill(); c.stroke();
      c.fillStyle='#f1c27d'; c.strokeStyle='#8a4f22'; c.lineWidth=5; c.beginPath(); c.ellipse(60,-190,62,56,-.3,0,7); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(-14,-210,62,30,15); c.fill(); c.stroke(); c.beginPath(); c.roundRect(0,-180,30,64,15); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-26,-196,26,64,13); c.fill(); c.stroke(); }
    if(k===1){ c.strokeStyle='#2b8a3e'; c.lineWidth=12; c.beginPath(); c.moveTo(0,10); c.quadraticCurveTo(-6,-40,0,-80); c.stroke(); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=5;
      for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*40,-92,44,22,d*-.5,0,7); c.fill(); c.stroke(); } }
    if(k===2){ c.strokeStyle='#2b8a3e'; c.lineWidth=13; c.beginPath(); c.moveTo(0,10); c.quadraticCurveTo(-10,-110,0,-210); c.stroke(); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=5;
      for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*46,-70-d*16,50,22,d*-.5,0,7); c.fill(); c.stroke(); }
      c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.beginPath(); c.ellipse(Math.cos(a)*52,-230+Math.sin(a)*52,40,26,a,0,7); c.fill(); c.stroke(); }
      c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.beginPath(); c.arc(0,-230,34,0,7); c.fill(); c.stroke(); }
    c.restore(); }
  /* le récapitulatif de la fin : trois petites images (saladier, four, gâteau) */
  function vignette(c,k,x,y,l){ carteMS(c,x,y,300,240,{lueur:l}); c.save(); c.beginPath(); c.roundRect(x-136,y-106,272,212,24); c.clip(); c.fillStyle='#fff4e0'; c.fillRect(x-150,y-120,300,240);
    if(k===0){ saladier(c,x,y+80,.62,{pate:1}); cuillere(c,x+70,y-90,x+10,y-30); }
    if(k===1){ c.save(); c.translate(x,y); c.scale(.42,.42); c.translate(-(OX0+OX1)/2,-640); four(c,{lum:1,g:1,dedans:true}); c.restore(); }
    if(k===2) gateau(c,x,y+70,.62); c.restore(); }
  function chaussettes(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; for(const d of [-80,80]){ c.save(); c.translate(d,0); c.fillStyle='#ff8787'; c.strokeStyle='#a61e1e'; c.lineWidth=5;
    c.beginPath(); c.moveTo(-26,-140); c.lineTo(26,-140); c.lineTo(26,-30); c.quadraticCurveTo(70,-30,74,0); c.quadraticCurveTo(70,24,20,24); c.lineTo(-14,24); c.quadraticCurveTo(-30,24,-26,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=7; for(const e of [-120,-96]){ c.beginPath(); c.moveTo(-22,e); c.lineTo(22,e); c.stroke(); } c.restore(); } c.restore(); }

  /* les ingrédients qui volent dans le saladier, au « verse … tout … dans le saladier » */
  const ING=[[1035,'y'],[1130,'o'],[1220,'o'],[1310,'o'],[1405,'f']], tING=ING.map((_,k)=>tVerse-.1+k*.38);
  function ingredient(c,k,x,y,s){ const t=ING[k][1]; if(t==='y') yaourt(c,x,y,s); else if(t==='o') oeuf(c,x,y,s); else farine(c,x,y,s); }

  function dessiner(T){
    if(T>=j){ K.debut('chambre'); const it=[[tDJ,765],[tEJ,1145],[tFJ,1480]];
      it.forEach(([t,x],k)=>{ const z=zoom(T,t-.15,.35); if(z<=0) return; const l=luMS(T,t-.1,t+1.6)*.85; lueurMS(fond,x,[840,890,800][k],170,170,l);  /* relecture 6 : la lumière derrière l'objet nommé */ ombreMS(fond,x,950,140,18);
        if(k===0) chaussettes(fond,x,920,1.2*z); if(k===1){ chaussureMA(fond,x-90,905,1.15*z,'#4dabf7'); chaussureMA(fond,x+90,905,1.15*z,'#4dabf7'); } if(k===2){ /* relecture 9 : le ciré pend à un portemanteau, il ne tient plus debout tout seul */ fond.save(); fond.globalAlpha=Math.min(1,z); fond.lineCap='round'; for(const [co,w] of [['#5c3a1e',26],['#8a5a2b',15]]){ fond.strokeStyle=co; fond.lineWidth=w; fond.beginPath(); fond.moveTo(x,930); fond.lineTo(x,585); fond.moveTo(x-85,955); fond.lineTo(x,915); fond.lineTo(x+85,955); fond.stroke(); } fond.fillStyle='#8a5a2b'; fond.strokeStyle='#5c3a1e'; fond.lineWidth=6; fond.beginPath(); fond.arc(x,578,20,0,7); fond.fill(); fond.stroke(); fond.restore(); manteauMA(fond,x,640,1.45*z,'#ffc933'); } });
      if(T>=tRac-.3){ const z=zoom(T,tRac-.3,.4); enfantMS(fond,1765,990,1.6*Math.min(1,z),{coul:'#e03131',dir:-1}); }
      K.nuit(T); return; }
    if(T>=q){ K.debut('jardin'); const R=T>=r;
      /* places : avant la réponse, mélangées (fleur, graine, pousse) ; puis rangées (graine, pousse, fleur) */
      const place0={2:0,0:1,1:2}, place1={0:0,1:1,2:2}, u=R?entreE(T,r+.4,r+2.2):0;
      for(const k of [2,1,0]){ const a=CX[place0[k]], b=CX[place1[k]], [x,y]=volMA([a,CY],[b,CY],u,k===0?150:k===2?-60:40);
        const pale=!R?luMS(T,tVient-.3)*.9:0; let l=0;
        if(R){ const tk=[tGr1,tPou,tFle][k]; l=Math.max(luMS(T,tk-.5,tk+1.6)*.85,k===0?luMS(T,tCest-.2):0); }
        if(pale>0) lueurMS(fond,x,y,CW*.68,CH*.6,pale*.45); vignetteFleur(fond,k,x,y,{l,pale,s:T<tVoici-.2?0:Math.min(1,zoom(T,tVoici-.2+k*.2,.3))}); }
      K.nuit(T); return; }
    if(T>=fin){ K.debut('cuisine2'); four(fond);  /* relecture 4 : la fenêtre et le four restent (même cuisine) */
      const zg=zoom(T,tFin1-.1,.35); if(zg>0) gateau(fond,850,TY,1.05*zg,{part:T>=tMange-.3,l:luMS(T,tCuit-.2,tMange)*.8});
      if(T>=tMange-.3) [1170,1345].forEach((x,k)=>{ const z=zoom(T,tMange-.2+k*.3,.3); if(z>0) part(fond,x,TY-6,.68*Math.min(1,z)); });
      [tD3,tE3,tF3].forEach((t,k)=>{ const z=Math.min(1,zoom(T,t-.25,.35)); if(z<=0) return; fond.save(); const x=1195+k*275,  /* relecture 7 : sans rebond, elles ne mordent plus sur la voisine */ y=210; fond.translate(x,y); fond.scale(z*.86,z*.86); fond.translate(-x,-y);
        vignette(fond,k,x,y,Math.max(luMS(T,t-.1,t+1.1),luMS(T,tOrdre-.2)*.7)); fond.restore(); });
      K.nuit(T); return; }
    K.debut('cuisine');
    if(T<ens){ /* l'accroche et « au début » : les ingrédients, le saladier */
      const tourne=T>=tMel1-.3?(T-tMel1)*5:0;
      const pate=T<deb?0:entreE(T,tING[0]+.3,tING[4]+.9);
      ING.forEach(([x,t],k)=>{ const u=T<deb?0:(T-tING[k])/.7; if(u>=1) return; const s=t==='y'?1.1:1; if(u<=0){ ingredient(fond,k,x,TY,s); return; }
        const [px,py]=volMA([x,TY],[SX,TY-140],u,140); fond.save(); fond.globalAlpha=1-Math.max(0,(u-.75)/.25); ingredient(fond,k,px,py,s*(1-.4*u)); fond.restore(); });
      saladier(fond,SX,TY,1,{pate,tourne,l:T>=deb?luMS(T,tSal-.3,tSal+1.2)*.7:0});
      if(T>=tMel1-.5){ const a=tourne, tx=SX+Math.cos(a)*80, ty=TY-148+Math.sin(a)*16; cuillere(dev,tx-200,ty-95,tx,ty); brasMS(dev,tx-180,ty-86); }  /* relecture 4 : la cuillère penchée vers Ti Margo, le bras plus court */
      four(fond); if(T<acc+6.4) ceintureMS(fond,1240,140,1.1);
      K.nuit(T); return; }
    /* « ensuite » : on verse dans le moule, les mains du grand le mettent au four, il gonfle, ça sent bon */
    const MX=1120, uV=entreE(T,tEns-.1,tEns+.9), retour=entreE(T,tEns+.9,tEns+1.3);
    const ouv=douxE(entreE(T,tGrand-.2,tGrand+.4))*(1-douxE(entreE(T,tFour+.9,tFour+1.4)));
    const uIn=entreE(T,tGrand+.6,tFour+.8), dedans=uIn>=1, lum=luMS(T,tAtt-.4), gon=entreE(T,tAtt-.2,tAtt+1.8);
    four(fond,{o:ouv,lum,g:gon,dedans});
    { const k=uV*(1-retour), sx=SX+(MX-300-SX)*k, sy=TY-140*k; saladier(fond,sx,sy,1,{pate:1-.8*uV,a:.75*k}); if(k>.6&&T<tEns+1.1){ fond.save(); fond.strokeStyle='#ffd8a8'; fond.lineWidth=22; fond.lineCap='round'; const an=.75*k, bx=sx+168*Math.cos(an)+150*Math.sin(an), by=sy+168*Math.sin(an)-150*Math.cos(an); /* relecture 9 : la pâte coule du bord du saladier */ fond.beginPath(); fond.moveTo(bx,by); fond.quadraticCurveTo(MX,by,MX,TY-60); fond.stroke(); fond.restore(); }
      if(T<tEns+1.3) { const an=.75*k; brasMS(dev,sx-150*Math.cos(an)+130*Math.sin(an),sy-150*Math.sin(an)-130*Math.cos(an)); } /* relecture 9 : la main reste sur le bord du saladier qui se penche */ }
    if(!dedans){ /* le moule sur la table, puis dans les mains du grand vers le four */
      /* relecture 7 : le moule monte, passe AU-DESSUS du four, puis descend tout droit : les manches ne cachent plus les boutons */
      const YH=350, p=[MX+(VX-MX)*douxE(entreE(uIn,.1,.62)),etapesMS(uIn,TY,[[0,.3,YH],[.6,1,OY0+140+214]])]; moule(fond,p[0],p[1],1-.1*uIn,{pate:entreE(T,tEns+.2,tEns+1)});
      const uM=entreE(T,tGrand-.2,tGrand+.6); if(T>=tGrand-.2){ const v=1-douxE(uM), hx=p[0]+v*300, hy=p[1]-60-v*760; mainsGrand(dev,hx,hy); }  /* relecture 4 : les mains descendent d'en haut, pas à travers le four */ }
    else { const uS=entreE(T,tFour+.8,tFour+1.6); if(uS<1) mainsGrand(dev,VX,OY0+140+154-douxE(uS)*820); }
    if(T>=tHmm-.4){ dev.save(); dev.lineCap='round'; for(const d of [-90,0,90]){ const ph=(T-tHmm)*2+d*.01; dev.globalAlpha=.75*luMS(T,tHmm-.4,fin-1.4); dev.strokeStyle='#adb5bd'; dev.lineWidth=12; dev.beginPath();
      for(let i=0;i<=20;i++){ const yy=OY0-20-i*12, xx=VX+d+Math.sin(i*.6+ph*3)*22; i?dev.lineTo(xx,yy):dev.moveTo(xx,yy); } dev.stroke(); } dev.restore(); }
    K.nuit(T); }

  miniMS(tF3+.6,'<span style="white-space:nowrap">Au début, ensuite, <span style="color:#d9480f">à la fin</span></span>',{x:560,w:920,y:368,fs:64,bas:20,px:560,pw:1320});  /* relecture 4 : une ligne, entre la fenêtre et le gâteau */
  const f=K.film({ cuts:[ens,fin,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; tablier.visible=T<q;
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<deb) g.ouvre();
      else if(T<ens){ if(T<tMel1-.5) T<tVerse-.3?g.ouvre():g.montre(); else g.range(); }
      else if(T<fin){ if(T<tEns+1.3) g.range(); else if(T<tHmm-.3) g.regarde(); else g.fier(); }
      else if(T<q) T<tCuit-.3?g.ouvre():T<tD3-.3?g.fier():g.montre();
      else if(T<r) T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tCest-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      dessiner(T); if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
