/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 11 : « Au zoo » (micro ps_comparer_pareil), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§10). Trois gros ou trois petits, c'est pareil : c'est trois. Mot nouveau : pareil.
   Question : où est-ce qu'il y a trois animaux ? → SUR L'HERBE, à gauche (trois petites tortues) ; dans l'eau, deux gros hippopotames.
   12 s de silence. Les fourmis se comptent de près : la feuille prend plus d'un tiers de l'écran.
   ============================================================ */
FILMS['pareil']=function(outils){
  const DUR={'00-accroche':6.09,'01-elephants':10.921,'02-fourmis':19.048,'03-question':12.697,'03b-reponse':17.656,'04-jeu':16.334};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,el,fo,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tReg0=m0('Regarde');
  const m1=m('01-elephants'), tE=[m1('éléphant',1),m1('éléphant',2),m1('éléphant',3)], tTroisE=m1('Trois',2);
  const m2=m('02-fourmis'), tFeuille=m2('feuille'), tF=[m2('fourmi'),m2('une',2),m2('une',3)], tTroisF=m2('trois',2), tLoin=m2('trois',3), tGros=m2('gros'), tPetites=m2('petites',2), tPareil=m2('pareil');
  const mq=m('03-question'), tTq=mq('tortues'), tHq=mq('hippopotames');
  const mr=m('03b-reponse'), tT=[mr('tortue'),mr('une',2),mr('une',3)], tTroisR=mr('Trois'), tDans=mr('Dans'), tH=[mr('hippopotame'),mr('un',2)];
  const mj=m('04-jeu'), tCous=mj('coussins'), tChau=mj('chaussettes'), tParJ=mj('pareil'), tBye=mj('bientôt');

  function ciel(c){ const g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,1080); }
  function arbre(c,x,y,s){ c.fillStyle='#8a5a2b'; c.fillRect(x-26*s,y-200*s,52*s,200*s);
    for(const [dx,dy,r,co] of [[-90,-260,120,'#69a84f'],[90,-270,120,'#5c9a44'],[0,-360,150,'#74b85a']]){ c.fillStyle=co; c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } }
  function decor(c){ ciel(c); nuagePS(c,420,110,1.1,'#f8fbff'); nuagePS(c,1480,90,1.2,'#eef6fc');
    arbre(c,140,640,1.2); arbre(c,1820,640,1.3); arbre(c,980,630,.8);
    const g=c.createLinearGradient(0,600,0,1080); g.addColorStop(0,'#a9d977'); g.addColorStop(1,'#74b84a'); c.fillStyle=g; c.fillRect(0,600,1920,480); }
  /* la barrière en bois du zoo, DEVANT les éléphants (dessinée après eux) */
  function barriere(c,y=820){ c.fillStyle='#c98b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.lineJoin='round';
    for(const yy of [y-110,y-40]){ c.beginPath(); c.roundRect(-10,yy,1940,30,8); c.fill(); c.stroke(); }
    for(let x=60;x<1920;x+=220){ c.beginPath(); c.roundRect(x,y-150,34,190,8); c.fill(); c.stroke(); } }

  /* un éléphant de profil, tourné vers la gauche : (x, yBas) les pieds ; l = lumière */
  function elephantPS(c,x,yBas,s,l){ c.save(); c.translate(x,yBas); c.scale(s,s); if(l>0) lueurPS(c,0,-190,300,230,l);
    ombrePS(c,0,0,220,26,.3); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#5c636a'; c.lineWidth=6;
    c.fillStyle='#9aa1a8'; for(const dx of [-110,-40,60,130]){ c.beginPath(); c.roundRect(dx-28,-150,56,150,18); c.fill(); c.stroke(); }
    c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(20,-200,180,125,0,0,7); c.fill(); c.stroke();
    c.lineWidth=10; c.beginPath(); c.moveTo(195,-220); c.quadraticCurveTo(230,-170,215,-120); c.stroke(); c.lineWidth=6;
    c.beginPath(); c.arc(-150,-255,100,0,7); c.fill(); c.stroke();
    c.lineWidth=44; c.strokeStyle='#adb5bd'; c.beginPath(); c.moveTo(-215,-230); c.quadraticCurveTo(-270,-140,-245,-60); c.quadraticCurveTo(-240,-30,-215,-40); c.stroke();
    c.lineWidth=6; c.strokeStyle='#5c636a'; c.beginPath(); c.moveTo(-235,-240); c.quadraticCurveTo(-292,-140,-266,-55); c.moveTo(-195,-205); c.quadraticCurveTo(-246,-140,-222,-66); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-200,-200); c.quadraticCurveTo(-250,-165,-262,-190); c.quadraticCurveTo(-235,-195,-210,-215); c.fill();
    c.fillStyle='#c2c8ce'; c.strokeStyle='#5c636a'; c.beginPath(); c.ellipse(-95,-250,72,96,.1,0,7); c.fill(); c.stroke();
    c.fillStyle='#f3c4cf'; c.beginPath(); c.ellipse(-92,-250,44,66,.1,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-185,-280,11,0,7); c.fill(); c.restore(); }

  /* une fourmi vue de près, tournée vers la droite : (x, y) le milieu ; s = taille (1 ≈ 210 px de long) */
  function fourmiPS(c,x,y,s,ang,l){ c.save(); c.translate(x,y); c.rotate(ang); c.scale(s,s); if(l>0) lueurPS(c,0,0,170,110,l);
    c.strokeStyle='#212529'; c.lineWidth=7; c.lineCap='round';
    for(const [ax,dir] of [[-15,-1],[5,-1],[25,-1],[-15,1],[5,1],[25,1]]){ c.beginPath(); c.moveTo(ax,0); c.lineTo(ax+(ax-5)*.9,dir*38); c.lineTo(ax+(ax-5)*1.4,dir*60); c.stroke(); }
    c.beginPath(); c.moveTo(70,-12); c.quadraticCurveTo(95,-55,115,-60); c.moveTo(70,12); c.quadraticCurveTo(95,55,115,60); c.stroke();
    c.fillStyle='#343a40'; for(const [cx,rx,ry] of [[-60,46,34],[5,30,22],[62,28,26]]){ c.beginPath(); c.ellipse(cx,0,rx,ry,0,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-68,-12,16,8,0,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(72,-8,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(74,-8,4,0,7); c.fill(); c.restore(); }
  /* la grande feuille posée sur la barrière */
  function feuillePS(c,x,y,rx,ry,l){ c.save(); c.translate(x,y); c.rotate(-.08); if(l>0) lueurPS(c,0,0,rx*1.1,ry*1.2,l);
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(4,rx*.014); c.beginPath(); c.moveTo(-rx,0); c.quadraticCurveTo(-rx*.2,-ry*1.5,rx,0); c.quadraticCurveTo(-rx*.2,ry*1.5,-rx,0); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-rx,0); c.lineTo(rx*.92,0); for(let k=1;k<5;k++){ const xx=-rx+k*rx*.38; c.moveTo(xx,0); c.lineTo(xx+rx*.2,-ry*.55); c.moveTo(xx,0); c.lineTo(xx+rx*.2,ry*.55); } c.stroke(); c.restore(); }

  /* le bassin : une petite tortue sur l'herbe, un gros hippopotame dans l'eau */
  function tortuePS(c,x,yBas,l){ c.save(); c.translate(x,yBas); c.scale(1.3,1.3); if(l>0) lueurPS(c,0,-50,150,100,l); ombrePS(c,0,0,100,16,.3); c.lineJoin='round';
    c.fillStyle='#8ce99a'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; for(const dx of [-55,45]){ c.beginPath(); c.roundRect(dx-15,-30,30,32,10); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(-100,-52,28,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-110,-58,5,0,7); c.fill();
    c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-28,88,72,0,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#8ce99a'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-50,34,26,0,0,7); c.moveTo(-34,-50); c.lineTo(-80,-36); c.moveTo(34,-50); c.lineTo(80,-36); c.moveTo(0,-76); c.lineTo(0,-98); c.stroke(); c.restore(); }
  const BASSIN=c=>c.ellipse(1500,830,400,230,0,0,7);
  function hippoPS(c,x,y,s,l){ c.save(); c.translate(x,y); c.scale(s,s); if(l>0) lueurPS(c,-40,-40,320,180,l); c.lineJoin='round';
    c.fillStyle='#9d8fb8'; c.strokeStyle='#5f4b8b'; c.lineWidth=7; c.beginPath(); c.ellipse(70,0,200,120,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-150,-20,120,95,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#b8acd0'; c.beginPath(); c.ellipse(-210,15,95,70,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#5f4b8b'; for(const dx of [-245,-195]){ c.beginPath(); c.ellipse(dx,-10,12,8,0,0,7); c.fill(); }
    c.fillStyle='#9d8fb8'; for(const dx of [-150,-95]){ c.beginPath(); c.ellipse(dx,-110,20,26,0,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#fff'; for(const dx of [-175,-120]){ c.beginPath(); c.arc(dx,-75,18,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#212529'; for(const dx of [-178,-123]){ c.beginPath(); c.arc(dx,-73,8,0,7); c.fill(); } c.restore(); }
  function bassin(c,lH){ ciel(c); nuagePS(c,520,110,1.1,'#f8fbff'); nuagePS(c,1500,90,1.2,'#eef6fc'); arbre(c,1700,600,1.1); arbre(c,980,590,.8);
    let g=c.createLinearGradient(0,560,0,1080); g.addColorStop(0,'#a9d977'); g.addColorStop(1,'#74b84a'); c.fillStyle=g; c.fillRect(0,560,1920,520);
    c.fillStyle='#4dabf7'; c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.beginPath(); BASSIN(c); c.fill(); c.stroke(); }
  function eau(c,x,w,y){ c.save(); c.beginPath(); BASSIN(c); c.clip(); c.fillStyle='rgba(77,171,247,.92)'; c.fillRect(x-w/2,y,w,400);
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=6; c.beginPath(); for(let k=0;k<4;k++){ const xx=x-w/2+30+k*w/4; c.moveTo(xx,y); c.quadraticCurveTo(xx+w/16,y-12,xx+w/8,y); } c.stroke(); c.restore(); }
  const TORT=[[620,720],[880,860],[620,1000]], HIP=[[1440,760,.8],[1650,950,.75]];
  const HERBE=c=>c.roundRect(440,575,590,465,60);

  /* le jeu : trois gros coussins, trois chaussettes */
  function coussinPS(c,x,y,l){ if(l>0) lueurPS(c,x,y,230,150,l); c.fillStyle='#ff8787'; c.strokeStyle='#c92a2a'; c.lineWidth=8; c.beginPath(); c.roundRect(x-180,y-115,360,230,70); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); }
  function chaussettePS(c,x,y,l){ if(l>0) lueurPS(c,x,y,170,190,l); c.save(); c.translate(x,y); c.scale(1.7,1.7); c.translate(-x,-y); c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); c.moveTo(x-30,y-90); c.lineTo(x+30,y-90); c.lineTo(x+30,y+30); c.quadraticCurveTo(x+30,y+80,x-20,y+80); c.lineTo(x-70,y+80); c.quadraticCurveTo(x-95,y+50,x-60,y+30); c.lineTo(x-30,y+20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x-30,y-90,60,24); c.restore(); }

  const XE=[790,1240,1690];
  function dessiner(T){ K.debut();
    if(T>=jeu){ const lp=luPS(T,tParJ-.2);
      [760,1180,1600].forEach((x,i)=>{ coussinPS(fond,x,420,Math.max(luPS(T,tCous-.3+i*.12,tChau-.5),lp)); chaussettePS(fond,x,850,Math.max(luPS(T,tChau-.3+i*.12,tParJ-.4),lp)); }); }
    else if(T>=q){ const enR=T>=r; bassin(fond);
      haloPS(fond,HERBE,enR?luPS(T,tTroisR-.2):0,{ep:34}); haloPS(fond,BASSIN,enR?luPS(T,tDans-.1):0,{pale:true});
      TORT.forEach(([x,y],i)=>tortuePS(fond,x,y,enR?Math.max(luPS(T,tT[i]-.2,tTroisR+2),luPS(T,tTroisR-.2,tDans-.4)):0));
      HIP.forEach(([x,y,s],i)=>{ hippoPS(fond,x,y,s,enR?luPS(T,tH[i]-.2):0); eau(fond,x-40,560*s,y+28); }); }
    else if(T>=tLoin-.7 && T>=fo){ /* on recule : les éléphants derrière, les fourmis devant */
      const lE=Math.max(luPS(T,tGros-.2,tPetites-.4),luPS(T,tPareil-.2)), lF=Math.max(luPS(T,tPetites-.2,tPareil-.4),luPS(T,tPareil-.2));
      XE.forEach(x=>elephantPS(fond,x,760,.76,lE)); barriere(fond,840); feuillePS(fond,1240,930,440,150,0);
      [[1020,940],[1240,895],[1460,940]].forEach(([x,y])=>fourmiPS(fond,x,y,.62,-.08,lF)); }
    else if(T>=fo){ /* tout près de la barrière : la grande feuille, trois fourmis montent */
      fond.fillStyle='#c98b5a'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=10; fond.beginPath(); fond.roundRect(-20,700,1960,300,30); fond.fill(); fond.stroke();
      fond.strokeStyle='rgba(138,90,43,.5)'; fond.lineWidth=5; fond.beginPath(); for(const y of [780,860,930]){ fond.moveTo(0,y); fond.lineTo(1920,y+10); } fond.stroke();
      const z=entreE(T,fo,fo+.8); fond.globalAlpha=z; feuillePS(fond,1270,540,580,270,luPS(T,tFeuille-.2,tF[0]-.6)); fond.globalAlpha=1;
      const PF=[[960,600],[1270,470],[1580,600]];
      PF.forEach(([x,y],i)=>{ const u=douxE(entreE(T,tF[i]-1.4,tF[i]-.1)); if(u<=0) return;
        fourmiPS(fond,x-260*(1-u),y+300*(1-u),1,-.55*(1-u)-.08,Math.max(luPS(T,tF[i]-.1,tF[i]+1.3),luPS(T,tTroisF-.2,tLoin-1))); }); }
    else if(T>=el){ const lT=luPS(T,tTroisE-.2);
      XE.forEach((x,i)=>{ const u=douxE(entreE(T,tE[i]-1.5,tE[i]-.1)); if(u>0) elephantPS(fond,x+(1-u)*(2200-x),760,.78,Math.max(luPS(T,tE[i]-.1,tE[i]+1.4),lT)); }); barriere(fond,840); }
    else barriere(fond,840);
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(tPareil+.4,'Gros ou petits :<br>c\'est <span style="color:#d9480f">pareil</span>, trois !',{y:22,fs:70,x:1040,w:840});
  const f=K.film({ titre:'Au zoo', cuts:[fo,q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(T>=q&&T<jeu?150:(T>=el&&T<q?240:300)); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<el) T>=tReg0?g.montre():g.ouvre();
      else if(T<fo) T>=tTroisE?g.fier():g.montre();
      else if(T<q) T>=tPareil?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tTroisR&&T<tDans?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
