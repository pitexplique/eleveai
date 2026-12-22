/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 80 : « Le corbeau malin » (micro droite_tracer), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-tracer-droites-short.json.
   Sur un plan quadrillé (1 carreau = 40 px = 1 cm) : (d) horizontale, deux perpendiculaires verticales (produit scalaire (1,0)·(0,1) = 0, petits carrés justes) ; une marque à 4 carreaux (4 cm) sur la première ;
   la seconde : à quelle distance ? A 8 cm / B 4 cm / C 6 cm → B (même écart : la règle relie les deux marques à 4 carreaux ; A double, C ajoute 2 : la ligne s'écarte).
   Commentaire : combien de marques, au minimum, pour tracer une droite à la règle (non dit). Ceinture blanche. Dessins propres à l'épisode (suffixe Sd80).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd80(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauSd80(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* LE CORBEAU vu de côté, tourné vers la droite : (x, yBas) le bas des pattes, s (hauteur ≈ 200 × s) ; noir à reflets bleus, gros bec gris, œil vif ; crayon = un crayon jaune dans le bec ; h = petit hochement */
function corbeauSd80(c,x,yBas,s,{crayon=true,h=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#495057'; c.lineWidth=5; for(const k of [-12,10]){ c.beginPath(); c.moveTo(k,-40); c.lineTo(k,0); c.moveTo(k,0); c.lineTo(k+16,2); c.moveTo(k,0); c.lineTo(k-10,2); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(-40,-70); c.lineTo(-104,-36); c.lineTo(-98,-24); c.lineTo(-34,-50); c.closePath(); c.fill(); /* la queue */
  c.beginPath(); c.ellipse(-4,-80,52,42,-.25,0,7); c.fill(); /* le corps */
  c.fillStyle='#1c2a4a'; c.beginPath(); c.ellipse(-14,-82,34,22,-.35,0,7); c.fill(); c.strokeStyle='#4263eb'; c.lineWidth=3; c.globalAlpha=.6; for(const k of [0,9,18]){ c.beginPath(); c.moveTo(-40+k,-70+k*.3); c.quadraticCurveTo(-14+k,-96,14,-92+k*.5); c.stroke(); } c.globalAlpha=1; /* l'aile, reflets bleus */
  c.save(); c.translate(36,-128); c.rotate(h); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,32,0,7); c.fill();
  if(crayon){ c.save(); c.translate(54,2); c.rotate(-.44); c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=2; c.fillRect(-26,-6,48,12); c.strokeRect(-26,-6,48,12); c.fillStyle='#f3d9b1'; c.beginPath(); c.moveTo(22,-6); c.lineTo(38,0); c.lineTo(22,6); c.closePath(); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(32,-2.5); c.lineTo(38,0); c.lineTo(32,2.5); c.closePath(); c.fill(); c.fillStyle='#adb5bd'; c.fillRect(-31,-6,5,12); c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.beginPath(); c.roundRect(-43,-6,13,12,4); c.fill(); c.stroke(); c.restore(); } /* le crayon EN TRAVERS du bec (~25°), gomme rose au bout */
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(22,-12); c.lineTo(72,2); c.lineTo(24,12); c.closePath(); c.fill(); c.stroke(); c.lineWidth=2; c.beginPath(); c.moveTo(24,1); c.lineTo(62,3); c.stroke(); /* le bec, gris-noir, bien visible */
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(8,-8,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(10,-8,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(11.5,-10,1.8,0,7); c.fill();
  c.restore(); c.restore(); }
/* LA RÈGLE jaune tenue ou posée : centre (x, y), longueur L, angle a */
function regleSd80(c,x,y,L,a=0,{z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.translate(x,y); c.rotate(a); c.fillStyle='rgba(255,224,102,.92)'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(-L/2,-22,L,44); c.fill(); c.stroke();
  c.lineWidth=2; for(let k=-L/2+10,i=0;k<L/2;k+=10,i++){ c.beginPath(); c.moveTo(k,22); c.lineTo(k,22-(i%4===3?16:8)); c.stroke(); } c.restore(); }
/* LE PLAN QUADRILLÉ : x0, y0, w, h, pas = 1 carreau */
function planSd80(c,x0,y0,w,h,pas=40){ c.save(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.fillRect(x0,y0,w,h); c.strokeRect(x0,y0,w,h);
  c.strokeStyle='rgba(116,192,252,.55)'; c.lineWidth=1.5; for(let x=x0+pas;x<x0+w;x+=pas){ c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+h); c.stroke(); } for(let y=y0+pas;y<y0+h;y+=pas){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke(); } c.restore(); }
/* UN TRAIT de P à Q, tracé au fil de u */
function traitSd80(c,P,Q,{u=1,coul='#212529',lw=6}={}){ if(u<=0) return; u=Math.min(1,u); c.save(); c.lineCap='round'; c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u); c.stroke(); c.restore(); }
/* UNE MARQUE au crayon (petit trait rouge en travers) en (x, y) */
function marqueSd80(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-22*k,y); c.lineTo(x+22*k,y); c.stroke(); c.restore(); }
/* LE JARDIN et la TABLE : ciel, haie, pelouse, table de bois (dessus y 470), une feuille blanche */
function jardinSd80(c){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,380); c.fillStyle='#2f9e44'; for(let x=-40;x<1100;x+=80){ c.beginPath(); c.arc(x,320,60,0,7); c.fill(); }
  c.fillStyle='#69db7c'; c.fillRect(-50,330,1160,450);
  c.fillStyle='#b5651d'; c.strokeStyle='#7c4a1e'; c.lineWidth=4; c.beginPath(); c.rect(80,470,700,40); c.fill(); c.stroke(); c.fillStyle='#7c4a1e'; c.fillRect(110,510,26,200); c.fillRect(724,510,26,200);
  c.save(); c.translate(430,462); c.rotate(-.03); c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.fillRect(-250,-22,500,30); c.strokeRect(-250,-22,500,30); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-220,-6); c.lineTo(200,-6); c.stroke(); c.restore(); }
/* une ligne de mots qui paraissent au fil de la voix, SANS rebond (le rebond de ligneTA colle les mots longs pendant le zoom) */
function ligneSRSd80(c,T,cx,y,parts,taille){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3, L=parts.map(([s])=>c.measureText(s).width); let x=cx-(L.reduce((a,b)=>a+b,0)+esp*(parts.length-1))/2;
  parts.forEach(([s,t],i)=>{ if(T>=t) ecrire(c,s,x+L[i]/2,y,taille*Math.min(1,zoom(T,t,.35)),CRAIE.blanc); x+=L[i]+esp; }); c.restore(); }

FILMS['tracer-droites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.57, '01-question':19.925, '01b-reponse':15.705, '02-commentaire':8.51, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tracer-droites'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787', NOIR='#212529';
  const finTitre=m0('Mon')-.08, tCo=m0('corbeau'), tPa=m0('parallèles'), tMa=m0('marque');
  const qMa=mq('marque'), qQu=mq('quatre'), qCm=mq('centimètres'), qDr=mq('droite'), qAu=mq("l'autre"), qMa2=mq('marque',2), qPa=mq('parallèle');
  const rMe=mr('même'), rEc=mr('écart'), rCo=mr('côtés'), rQu=mr('quatre'), rCm=mr('centimètres'), LA=lettreT('01b-reponse','A'), rDo=mr('double'), LC=lettreT('01b-reponse','C'), rGr=mr('grandit'), rCm2=mr('centimètres',2), rSe=mr("s'écarte");
  const cCb=mc('combien'), cMq=mc('marques'), cDr=mc('droite'), cRe=mc('règle');
  /* LA QUESTION : plan x 240 → 1016, y 180 → 660, carreaux de 40 ; (d) : y = 580 ; perpendiculaires x = 360 et x = 840 (verticales ⟂ (d) horizontale : (0,1)·(1,0) = 0) ; la marque : 4 carreaux au-dessus, y = 420. */
  const QD=580, QX=[420,880], QM=QD-4*40;
  /* LA RÉPONSE : plan x 40 → 1016, y 160 → 480 ; (d) : y = 440 ; perpendiculaires x = 240 et x = 840 ; les deux marques à 4 carreaux : y = 280 ; la parallèle y = 280 (même écart, 160 px, partout). */
  const RD=440, RX=[240,840], RM=RD-4*40;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la table du jardin, le corbeau et son crayon */
      jardinSd80(c);
      corbeauSd80(c,330,456,1.05,{h:.08*Math.sin(T*3)});
      if(T>=tMa) marqueSd80(c,505,442,zoom(T,tMa,.3));
      margoSd80(c,905,700,1.1,{guidon:true}); regleSd80(c,962,600,116,-.5);
      if(T<tPa) et(c,T,tCo,'mon corbeau',330,170,70,ROSE); else if(T<tMa) et(c,T,tPa,'deux parallèles',528,90,70,BLEU); else et(c,T,tMa,`une marque${NBSP}!`,505,170,70,ORANGE,1); }
    else if(T>=com){ /* à toi : combien de marques, au minimum ? (réponse non dite) */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneSRSd80(c,T,528,220,[['combien',cCb],['de',cCb],['marques,',cMq]],80);
      ligneTA(c,T,528,320,[[`pour tracer une droite${NBSP}?`,cDr]],72,{maxW:900});
      regleSd80(c,560,470,560,0,{z:lu(T,cRe,.4)});
      margoSd80(c,120,700,.8,{});
      corbeauSd80(c,880,700,.95,{h:.08*Math.sin(T*3)}); }
    else if(T>=r){ /* le même écart : 4 cm aux deux marques, la règle les relie */
      ardoise(c); planSd80(c,40,160,976,320);
      traitSd80(c,[60,RD],[996,RD],{coul:NOIR}); ecrire(c,'(d)',970,RD+22,34,'#c92a2a');
      for(const x of RX){ traitSd80(c,[x,RD+30],[x,180],{coul:'#495057',lw:4}); codeFA(c,[x,RD],[x,RD-100],[x+100,RD],{t:26}); }
            coteFA(c,RX[0],RD,RX[0],RM,`4${NBSP}cm`,{dec:74,taille:40,coul:'#c92a2a'}); coteFA(c,RX[1],RD,RX[1],RM,`4${NBSP}cm`,{dec:-74,taille:40,coul:'#c92a2a',vis:lu(T,rCm,.35)});
      if(T>=rCm+.4&&T<LA) regleSd80(c,528,RM-22,900,0,{z:lu(T,rCm+.4,.4)});
      if(T>=rCm+.9) traitSd80(c,[60,RM],[996,RM],{u:lu(T,rCm+.9,.8),coul:'#1971c2',lw:6});
      marqueSd80(c,RX[0],RM); marqueSd80(c,RX[1],RM,zoom(T,rQu,.3));
      bandeauSd80(c,T,[['même écart',rMe],[':',rQu],[`4${NBSP}cm`,rQu,OK]],96);
      piegeTA(c,T,'A',130,565,['8 = 2 × 4 : il double'],LA,LA,rDo+.3,{taille:76,r:44,maxW:820});
      piegeTA(c,T,'C',130,668,['6 = 4 + 2 : il grandit'],LC,LC,rCm2+.3,{taille:76,r:44,maxW:820}); }
    else { /* la question : la marque à 4 cm, l'autre marque ? */
      ardoise(c); planSd80(c,300,180,716,480);
      traitSd80(c,[320,QD],[996,QD],{coul:NOIR}); ecrire(c,'(d)',970,QD+30,36,'#c92a2a');
      traitSd80(c,[QX[0],QD+40],[QX[0],200],{coul:'#495057',lw:4}); codeFA(c,[QX[0],QD],[QX[0],QD-100],[QX[0]+100,QD],{t:28});
      if(T>=qMa) marqueSd80(c,QX[0],QM,zoom(T,qMa,.3));
      if(T>=qQu) coteFA(c,QX[0],QD,QX[0],QM,`4${NBSP}cm`,{dec:-70,taille:44,coul:'#c92a2a',vis:zoom(T,qQu,.35)});
      if(T>=qAu){ traitSd80(c,[QX[1],QD+40],[QX[1],200],{u:lu(T,qAu,.5),coul:'#495057',lw:4}); codeFA(c,[QX[1],QD],[QX[1],QD-100],[QX[1]+100,QD],{t:28,u:lu(T,qAu+.5,.4)}); }
      if(T>=qMa2) ecrire(c,'?',QX[1]+70,300,120*Math.min(1.08,zoom(T,qMa2,.35)),'#e67700');
      corbeauSd80(c,138,430,1.2,{h:.08*Math.sin(T*3)});
      margoSd80(c,100,700,.72,{}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`À quelle distance${NBSP}?`,mq('quelle')-.1,mq('quelle'),mq('distance'))],pause:pauseQ,
    choix:[[`8${NBSP}cm`,'huit'],[`4${NBSP}cm`,'quatre',2],[`6${NBSP}cm`,'six']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`4${NBSP}cm`,rQu)],suite:[] };
  poserMiniature(outils,q+3,`Le corbeau<br>et la parallèle`);
  return { clips,FIN,titre:"Le corbeau malin",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
