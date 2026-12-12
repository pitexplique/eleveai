/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 37 : « La course en famille » (micro ce2_fraction_comparer), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-comparer-fractions-short.json.
   Ma sœur et mon frère font la même course : ma sœur s'arrête aux 2/5, mon frère aux 2/3. Qui a couru le plus loin ? A ma sœur, B pareil, C mon frère → C.
   Réponse : deux parts chacun, mais les tiers sont plus grands que les cinquièmes : 2/5 < 2/3. Commentaire : « 3/4 ou 3/8 ? ».
   Ma sœur et mon frère sont des margouillats, comme moi (nœud rose, sac violet ; sac vert). Dessins propres à l'épisode (suffixe Fc37). Fractions EMPILÉES. Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc37E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc37E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* Un couloir de course de x0 à x1 (centre y) partagé en n parts égales (n = 0 : pas encore partagé) ; lueur(i) → 0..1 (part i coloriée) */
function couloirFc37E(c,x0,x1,y,n,{lueur=null,coulLueur='255,212,59'}={}){ const h=56;
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,10); c.fill();
  if(n>0&&lueur) for(let i=0;i<n;i++){ const l=lueur(i); if(l>0){ c.fillStyle=`rgba(${coulLueur},${.85*l})`; c.fillRect(x0+(x1-x0)*i/n+4,y-h/2+4,(x1-x0)/n-8,h-8); } }
  c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x0,y+h/2); c.stroke();
  if(n>0){ c.lineWidth=6; for(let i=1;i<n;i++){ const x=x0+(x1-x0)*i/n; c.beginPath(); c.moveTo(x,y-h/2-10); c.lineTo(x,y+h/2+10); c.stroke(); } } }
/* La ligne d'arrivée en damier, de y0 à y1 */
function arriveeFc37E(c,x,y0,y1){ const k=14; for(let y=y0,j=0;y<y1;y+=k,j++) for(let i=0;i<2;i++){ c.fillStyle=(i+j)%2?'#212529':'#f8f9fa'; c.fillRect(x+i*k,y,k,Math.min(k,y1-y)); } }
/* Le parc : ciel, arbres ronds au fond, pelouse */
function parcFc37E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#8ce99a'; c.fillRect(-200,150,1456,1000);
  for(const [x,r] of [[120,60],[380,48],[640,62],[880,50]]){ c.fillStyle='#8d5524'; c.fillRect(x-8,150,16,40); c.fillStyle='#40c057'; c.beginPath(); c.arc(x,140,r*.8,0,7); c.fill(); } }
function margoCourtFc37E(c,x,yBas,s,T,court=1,{sac='#1c5fb8',sacBord='#0b3d7a',bandeau=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.lineCap='round'; c.lineJoin='round';
  /* la queue, enroulée derrière */
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  /* les jambes */
  for(const [sg,coul] of [[-1,VF],[1,V]]){ const b=sg*a; c.strokeStyle=coul; c.lineWidth=17;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(b)*34,-32); c.lineTo(Math.sin(b)*34+10,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(Math.sin(b)*34+18,-4,16,7,0,0,7); c.fill(); }
  /* le bras de derrière */
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(8,-118); c.lineTo(8-28*Math.cos(a),-92); c.stroke();
  /* le sac à dos bleu */
  c.fillStyle=sac; c.strokeStyle=sacBord; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-140,30,64,10); c.fill(); c.stroke();
  /* le corps et le ventre jaune */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  c.strokeStyle=sacBord; c.lineWidth=7; c.beginPath(); c.moveTo(-18,-138); c.lineTo(8,-82); c.stroke();
  c.fillStyle=VF; for(const [px,py] of [[-14,-108],[-4,-70],[-20,-80]]){ c.beginPath(); c.arc(px,py,4,0,7); c.fill(); }
  /* le bras de devant */
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-118); c.lineTo(10+30*Math.cos(a),-94); c.stroke();
  /* la tête, les gros yeux, le sourire */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  if(bandeau){ c.fillStyle=bandeau; c.strokeStyle='#862e9c'; c.lineWidth=3; c.beginPath(); c.moveTo(-36,-176); c.lineTo(-64,-198); c.lineTo(-62,-158); c.closePath(); c.moveTo(-36,-176); c.lineTo(-10,-198); c.lineTo(-12,-156); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(-36,-177,8,0,7); c.fill(); c.stroke(); }
  c.restore(); }
FILMS['comparer-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':4.51,'01-question':17.105,'01b-reponse':8.855,'02-commentaire':6.71,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMa0=m0('Ma'), tSoeur0=m0('sœur'), tFrere0=m0('frère'), tMeme0=m0('même'), tCourse0=m0('course');
  const mq=(w,k=1)=>mot('01-question',w,k), tSoeurQ=mq('sœur'), tDeuxQ=mq('deux'), tCinqQ=mq('cinquièmes'), tFrereQ=mq('frère'), tDeuxQ2=mq('deux',2), tTiersQ=mq('tiers'),
    tQuiQ=mq('Qui'), tLoinQ=mq('loin');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tDeuxR=mr('Deux'), tPartsR=mr('parts'), tChacunR=mr('chacun'), tTiersR=mr('tiers'), tPlusR=mr('plus'), tGrandsR=mr('grands'),
    tCinqR=mr('cinquièmes'), tMonR=mr('Mon'), tFrereR=mr('frère'), tLoinR=mr('loin');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tQuiC=mc('qui'), tGrandC=mc('grand'), tTroisC=mc('trois'), tQuartsC=mc('quarts'), tOuC=mc('ou'), tTroisC2=mc('trois',2), tHuitC=mc('huitièmes'), tReponds=mc('Réponds');
  const finTitre=tMa0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, NOIR='#212529';
  const X0=230, X1=980, Y1=290, Y2=500;
  const ROSE={sac:'#be4bdb',sacBord:'#862e9c',bandeau:'#f783ac'}, VERT={sac:'#2f9e44',sacBord:'#1b5e20'};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 3/4 ou 3/8 ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,80,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc37E(c,T,528,230,[['Qui',tQuiC,BL],['est',tQuiC,BL],['le plus grand',tGrandC,JA],['?',tGrandC,BL]],66,900);
      if(T>=tQuartsC) fractionE(c,3,4,320,480,110,{coulNum:'#ffa94d',coulDen:'#74c0fc',z:zoom(T,tQuartsC,.4)});
      if(T>=tOuC) ecrire(c,'ou',528,480,80,BL);
      if(T>=tHuitC) fractionE(c,3,8,736,480,110,{coulNum:'#ffa94d',coulDen:'#74c0fc',z:zoom(T,tHuitC,.4)});
      tab.maj(); return; }

    parcFc37E(c);
    const enQ=T>=q, enR=T>=r;
    const n1=enQ&&T>=tCinqQ?5:0, n2=enQ&&T>=tTiersQ?3:0;
    /* les 2 parts jaunes restent jusqu'à la fin ; la comparaison « une part » (bleu 1/5, vert 1/3) se pose PAR-DESSUS la 1re part seulement */
    const luJ=enR?(i=>T>=tDeuxR&&i<2?1:0):null;
    couloirFc37E(c,X0,X1,Y1,n1,{lueur:luJ}); couloirFc37E(c,X0,X1,Y2,n2,{lueur:luJ});
    const unePart=(y,n,coul)=>{ c.fillStyle=coul; c.fillRect(X0+4,y-24,(X1-X0)/n-8,48); c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(X0+(X1-X0)/n,y-28); c.lineTo(X0+(X1-X0)/n,y+28); c.stroke(); };
    if(enR&&T>=tCinqR) unePart(Y1,5,'#339af0');
    if(enR&&T>=tTiersR) unePart(Y2,3,'#37b24d');
    arriveeFc37E(c,X1-28,Y1-28,Y1+28); arriveeFc37E(c,X1-28,Y2-28,Y2+28);
    /* les tiers sont plus grands : un trait pointillé au bout du premier tiers, à travers les deux couloirs */
    /* 12/12 relève : le pointillé marque le bout des 2 parts de chaque couloir (2/5 en haut, 2/3 en bas), là où sont ma sœur et mon frère */
    /* les coureurs : au départ, puis ma sœur aux 2/5, mon frère aux 2/3 */
    const u1=enQ?douxE(entreE(T,tDeuxQ,tCinqQ+.9)):0, u2=enQ?douxE(entreE(T,tDeuxQ2,tTiersQ+.9)):0;
    const xs=X0-20+(X0+(X1-X0)*2/5-X0+20)*u1, xf=X0-20+(X0+(X1-X0)*2/3-X0+20)*u2;
    if(T>=tSoeur0) margoCourtFc37E(c,xs,Y1+10,.75,T,u1>0&&u1<1?1:0,ROSE);
    if(T>=tFrere0) margoCourtFc37E(c,xf,Y2+10,.75,T,u2>0&&u2<1?1:0,VERT);
    if(enR&&T>=tGrandsR){ c.strokeStyle='#212529'; c.lineWidth=7; c.setLineDash([16,10]); c.beginPath();
      for(const [y,k] of [[Y1,2/5],[Y2,2/3]]){ const xt=X0+(X1-X0)*k; c.moveTo(xt,y-80); c.lineTo(xt,y+48); } c.stroke(); c.setLineDash([]); }
    /* les noms, au-dessus des couloirs, à droite */
    if(T>=tSoeur0) etiquetteME(c,'ma sœur',890,Y1+72,40,{z:enQ?1:zoom(T,tSoeur0,.45),coul:'#862e9c'});
    if(T>=tFrere0) etiquetteME(c,'mon frère',890,Y2+72,40,{z:enQ?1:zoom(T,tFrere0,.45),coul:'#1b5e20'});
    /* les fractions, à gauche des couloirs */
    if(T>=tCinqQ) fractionE(c,2,5,105,Y1,62,{coul:NOIR,coulNum:'#e8590c',z:zoom(T,tCinqQ,.4)});
    if(T>=tTiersQ) fractionE(c,2,3,105,Y2,62,{coul:NOIR,coulNum:'#e8590c',z:zoom(T,tTiersQ,.4),lueur:enR&&T>=tMonR?1:0});
    /* le haut */
    if(!enQ){ if(T>=tMeme0){ bandeauFc37E(c,528,75,620,100); ligneFc37E(c,T,528,77,[['la même',tMeme0,BL],['course',tCourse0,BL]],62,580); } }
    else if(!enR){ if(T>=tQuiQ){ bandeauFc37E(c,528,75,860,100); ligneFc37E(c,T,528,77,[['Qui',tQuiQ,BL],['a couru',tQuiQ+.3,BL],['le plus loin',tLoinQ,JA],['?',tLoinQ,BL]],56,800); } }
    else if(T>=tDeuxR){ bandeauFc37E(c,528,75,620,100); ligneFc37E(c,T,528,77,[['2',tDeuxR,'#ffa94d'],['parts',tPartsR,BL],['chacun',tChacunR,BL]],62,580); }
    /* le bas : 2/5 < 2/3 */
    if(enR&&T>=tMonR){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(318,566,420,140,30); c.fill();
      fractionE(c,2,5,430,632,50,{coulNum:'#ffa94d',z:zoom(T,tMonR,.4)}); ecrire(c,'<',528,632,76,JA); fractionE(c,2,3,626,632,50,{coulNum:'#ffa94d',z:zoom(T,tMonR,.4)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Ma sœur a couru'),qd('deux cinquièmes,')]; qd.jusque('mon'); phraseQ.push(qd('mon frère deux tiers.'),qd('Qui a couru'),qd(`le plus loin${NBSP}?`));
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE(`Mon frère${NBSP}: plus loin`,[tMonR,tFrereR,mr('plus',2),tLoinR])];

  poserMiniature(outils,tQuiQ+.5,'Qui a couru<br>le plus loin&nbsp;?',ardoiseMini([['même course','#ffd43b'],['2 cinquièmes'],['ou 2 tiers ?']]));
  return { clips,FIN,titre:'La course en famille',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['ma sœur',tq('A'),tq('sœur',2)],['pareil',tq('B'),tq('pareil')],['mon frère',tq('C'),tq('frère',2)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tMonR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
