/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 79 : « La trottinette » (micro droite_perpendiculaire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-perpendiculaires-short.json.
   Ti Margo répare sa trottinette au parc (clé à la main) ; le guidon est de travers ; un écureuil tient une vis.
   Q : l'outil pour vérifier l'angle droit → B l'équerre (A la règle : des longueurs ; C le compas : des cercles). Commentaire : chercher deux droites perpendiculaires chez soi (non dit).
   Le guidon (horizontal) et la barre (verticale) : directions (1, 0) et (0, 1), produit scalaire nul ; l'équerre posée coin au croisement, un côté sur chacun. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd79).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd79(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd79(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const easeSd79=u=>u*u*(3-2*u);
/* La TROTTINETTE vue de côté : (x, yBas) le sol sous la roue arrière ; la barre verticale en x + 380 ; le guidon (largeur 240) tourné de « tordu » degrés */
function trottSd79(c,x,yBas,{tordu=0,lueur=0}={}){ const xb=x+380, yh=yBas-330; c.save(); c.lineCap='round'; c.lineJoin='round';
  for(const xr of [x+10,xb]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(xr,yBas-42,42,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(xr,yBas-42,16,0,7); c.fill(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x-10,yBas-78,xb-x-10,22,10); c.fill();
  c.strokeStyle='#1c7ed6'; c.lineWidth=16; c.beginPath(); c.moveTo(xb-20,yBas-66); c.lineTo(xb,yBas-42); c.stroke();
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.7*Math.min(1,lueur)})`; c.lineWidth=34; c.beginPath(); c.moveTo(xb,yBas-42); c.lineTo(xb,yh); c.stroke(); }
  c.strokeStyle='#868e96'; c.lineWidth=16; c.beginPath(); c.moveTo(xb,yBas-42); c.lineTo(xb,yh-14); c.stroke();
  c.translate(xb,yh); c.rotate(-tordu*Math.PI/180); c.strokeStyle='#495057'; c.lineWidth=14; c.beginPath(); c.moveTo(-120,0); c.lineTo(120,0); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=22; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*84,0); c.lineTo(sg*122,0); c.stroke(); }
  c.restore(); }
/* L'ÉCUREUIL ROUX assis : (x, yBas), s, sens (1 regarde à droite) ; grosse queue en panache, pinceaux aux oreilles ; vis = il tient une vis */
function ecureuilSd79(c,x,yBas,s,{sens=1,vis=true}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const R='#d9480f', F='#a33a06';
  c.fillStyle=R; c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.moveTo(-20,-10); c.bezierCurveTo(-110,-20,-120,-150,-60,-170); c.bezierCurveTo(-20,-185,-10,-140,-40,-120); c.bezierCurveTo(-70,-100,-50,-40,-10,-30); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(4,-50,34,48,.1,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(14,-46,18,34,.1,0,7); c.fill();
  c.fillStyle=R; c.beginPath(); c.ellipse(-6,-6,26,10,0,0,7); c.fill(); c.beginPath(); c.ellipse(34,-6,14,8,0,0,7); c.fill();
  c.beginPath(); c.arc(18,-108,26,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[4,-130],[24,-134]]){ c.fillStyle=R; c.beginPath(); c.moveTo(ex-9,ey+6); c.lineTo(ex,ey-20); c.lineTo(ex+9,ey+6); c.closePath(); c.fill(); c.stroke(); c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.moveTo(ex,ey-20); c.lineTo(ex-3,ey-30); c.stroke(); c.lineWidth=3; }
  c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(34,-100,12,9,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(28,-114,4.5,0,7); c.fill(); c.beginPath(); c.arc(45,-102,3.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(29.5,-115.5,1.5,0,7); c.fill();
  if(vis){ c.save(); c.translate(36,-62); c.rotate(-.5); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(-4,-26,8,36,2); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-11,-32,22,8,3); c.fill(); c.stroke();
    c.strokeStyle='#495057'; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-4,-20+k*6); c.lineTo(4,-17+k*6); c.stroke(); } c.restore(); }
  c.fillStyle=R; c.strokeStyle=F; for(const k of [-8,8]){ c.beginPath(); c.ellipse(30+k*.3,-62+k,9,6,.3,0,7); c.fill(); c.stroke(); }
  c.restore(); }
/* Une CLÉ PLATE tenue (le manche de (x, y) vers le haut à droite) */
function cleSd79(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.9); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-10,80,20,8); c.fill(); c.stroke();
  c.beginPath(); c.arc(86,0,20,0,7); c.fill(); c.stroke(); c.fillStyle='#8ce99a'; c.fillRect(88,-9,22,18); c.restore(); }
/* UNE MAISON (simple) pour « chez toi » : (x, yBas), w */
function maisonSd79(c,x,yBas,w){ const h=w*.7; polySd79(c,[[x-w/2,yBas],[x+w/2,yBas],[x+w/2,yBas-h],[x-w/2,yBas-h]],{f:'#ffe8cc',st:'#5c3a1e',lw:5}); polySd79(c,[[x-w/2-20,yBas-h],[x+w/2+20,yBas-h],[x,yBas-h-w*.45]],{f:'#e03131',st:'#5c1010',lw:5});
  c.fillStyle='#6b3f1d'; c.fillRect(x-w*.1,yBas-h*.5,w*.2,h*.5); }
function polySd79(c,P,{f=null,st='#343a40',lw=4}={}){ c.save(); c.beginPath(); P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath(); if(f){ c.fillStyle=f; c.fill(); } if(st){ c.strokeStyle=st; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } c.restore(); }
/* LE PARC : ciel, herbe, un arbre */
function parcSd79(c){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8ce99a'; c.fillRect(-50,560,1160,220);
  c.fillStyle='#8a5a2b'; c.fillRect(930,250,40,330); c.fillStyle='#40c057'; for(const [x,y,r] of [[950,200,110],[880,260,70],[1020,260,70]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }
/* LE GUIDON ET LA BARRE, en grand, sur l'ardoise : croisement en (600, 250) ; guidon de 380 à 820, barre de 222 à 540 */
function teSd79(c,lueur=0){ c.save(); c.lineCap='round'; if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=40; c.beginPath(); c.moveTo(600,222); c.lineTo(600,540); c.moveTo(380,250); c.lineTo(820,250); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=20; c.beginPath(); c.moveTo(600,222); c.lineTo(600,540); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=18; c.beginPath(); c.moveTo(380,250); c.lineTo(820,250); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=28; for(const [a,b] of [[380,440],[760,820]]){ c.beginPath(); c.moveTo(a,250); c.lineTo(b,250); c.stroke(); } c.restore(); }

FILMS['perpendiculaires']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.06, '01-question':13.43, '01b-reponse':12.155, '02-commentaire':7.84, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['perpendiculaires'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), JA='#ffd43b';
  const finTitre=m0('Le')-.08, tGu=m0('guidon'), tTo=m0('tordu'), tPe=m0('perpendiculaire'), tBa=m0('barre');
  const qOu=mq('outil'), qDr=mq('droit'), qRe=mq('règle'), qEq=mq("l'équerre"), qCo=mq('compas');
  const rEq=mr("L'équerre"), rDr=mr('droit'), rRe=mr('rentre'), rCo=mr('coin'), rGa=mr('gagné'), rLa=mr('La'), rRg=mr('règle'), rMe=mr('mesure'), rLo=mr('longueurs'), rCp=mr('compas'), rTr=mr('trace'), rCe=mr('cercles');
  const cPe=mc('perpendiculaires'), cCh=mc('chez'), cTr=mc('trouvé');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : au parc, le guidon de travers */
      parcSd79(c);
      trottSd79(c,420,640,{tordu:20,lueur:T>=tBa?lu(T,tBa):0});
      ecureuilSd79(c,610,562,.95,{sens:-1});
      margoSd79(c,200,690,1.3,{coiffe:'casque'}); cleSd79(c,200+70*1.3,690-140*1.3,1.1);
      et(c,T,tGu,'le guidon',810,80,66,BLEU);
      et(c,T,tTo,`tout tordu${NBSP}!`,800,180,62,ROSE);
      et(c,T,tPe,'perpendiculaire',300,80,62,VERT,1);
      et(c,T,tBa,'à la barre',300,180,60,VERT,1); }
    else if(T>=com){ /* à toi : deux droites perpendiculaires chez toi (non dit) */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      et(c,T,cPe,'deux droites perpendiculaires',528,170,54,VERT);
      maisonSd79(c,780,640,280); et(c,T,cCh,'chez toi',780,268,56,BLEU);
      margoSd79(c,170,690,1.1,{coiffe:'casque'});
      if(T>=cTr) ecrire(c,'?',470,500,200*Math.min(1.08,zoom(T,cTr,.35)),'#ffd43b'); }
    else if(T>=rLa-.12){ /* les deux pièges : la règle, le compas */
      ardoise(c); ligneTA(c,T,528,110,[['l’équerre',r,OK],['=',r,OK],['angle droit',r,OK]],84,{maxW:960});
      piegeTA(c,T,'A',110,320,['la règle :','des longueurs'],rRg-.15,rMe,rLo+.3,{taille:72,r:44,maxW:560});
      if(T>=rMe) regleRD(c,800,300,26,{n:7,z:zoom(T,rMe,.4),fond:'#ffe8a3'});
      piegeTA(c,T,'C',110,560,['le compas :','des cercles'],rCp-.15,rTr,rCe+.3,{taille:72,r:44,maxW:560});
      if(T>=rTr){ const u=easeSd79(lu(T,rTr,1.2)); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.arc(880,620,70,0,-2*Math.PI*u,true); c.stroke(); compasFA(c,880,620,70,{a:360*u,h:110}); } }
    else if(T>=r){ /* l'équerre rentre dans le coin : angle droit */
      ardoise(c); teSd79(c);
      if(T>=rEq){ const u=1-easeSd79(lu(T,rEq+.3,Math.max(.5,rRe-rEq-.1))), o=T>=rGa+.8?easeSd79(lu(T,rGa+.8,.8)):0;
        c.save(); c.globalAlpha=1-.55*o; equerreFA(c,600+110*u,250+110*u,{a:0,sens:-1,L1:200,L2:250,lueurCoin:lu(T,rCo),z:zoom(T,rEq,.4)}); c.restore(); } /* coin en (600, 250) : côtés vers (1, 0) et (0, 1), produit scalaire nul */
      codeFA(c,[600,250],[700,250],[600,350],{t:44,u:lu(T,rGa,.5),lueur:lu(T,rGa)});
      if(T>=rGa) marqueFA(c,880,430,true,{s:80,u:lu(T,rGa,.5)});
      ecureuilSd79(c,180,690,1.1,{sens:1,vis:true});
      bandeauSd79(c,T,[['l’équerre',rEq,JA],['=',rDr-.05],['angle droit',rDr]],84); }
    else { /* la question : le guidon et la barre ; les trois outils */
      ardoise(c); teSd79(c,T>=qDr&&T<qRe?lu(T,qDr):0);
      margoSd79(c,120,690,.85,{coiffe:'casque'});
      if(T>=qRe) regleRD(c,262,612,24,{n:7,z:zoom(T,qRe,.4),fond:'#ffe8a3'});
      if(T>=qEq) equerreFA(c,520,700,{a:0,sens:1,L1:200,L2:130,z:zoom(T,qEq,.4)});
      if(T>=qCo) compasFA(c,850,700,100,{a:0,h:110,z:zoom(T,qCo,.4)});
      bandeauSd79(c,T,[['Quel',qOu],['outil',qOu],['?',qOu]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Quel outil me permet',mq('Quel'),mq('outil'),mq('me'),mq('permet')),ph(`de vérifier l’angle droit${NBSP}?`,mq('de'),mq('vérifier'),mq("l'angle"),mq('droit'))],pause:pauseQ,
    choix:[['La règle','règle'],['L’équerre',"l'équerre"],['Le compas','compas']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('L’équerre',rEq)],suite:[] };
  poserMiniature(outils,q+3,`Quel outil${NBSP}?`);
  return { clips,FIN,titre:"La trottinette",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
