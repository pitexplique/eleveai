/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 65 : « Le coq » (micro duree_lire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-lire-heure-short.json.
   Réveil : petite entre le 5 et le 6, grande sur le 7 → C 5 h 35 (A 6 h 35 : l'heure suivante ; B 7 h 25 : aiguilles échangées). Commentaire : petite juste après le 9, grande sur le 2 (9 h 10, non écrit).
   Horloges : horlogeDO {h, m} (la petite avance avec les minutes), petite BLEUE, grande ROUGE. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd65).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd65(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd65(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* L'HORLOGE dont les CHIFFRES restent lisibles : horlogeDO, puis chaque chiffre redessiné PAR-DESSUS les aiguilles, sur un petit disque du fond
   (un petit disque du fond sous le chiffre que montre la grande aiguille : elle passe SOUS ce chiffre), avec les nombres qui brillent (nb), puis le bouchon central. Mêmes réglages que horlogeDO. */
function horlogePd65(c,x,y,r,o={}){ horlogeDO(c,x,y,r,o); const z=o.z??1, nombres=o.nombres||'tous'; if(z<=0||nombres==='aucun') return; const k=Math.min(1.12,z), nb=o.nb||{}, fond=o.fond||'#fffdf5';
  c.save(); c.translate(x,y); c.scale(k,k); const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11], tf=Math.round(r*(nombres==='quarts'?.26:.2));
  const vm=(o.vis&&o.vis.m!=null)?o.vis.m:1, gm=vm<=0?null:(o.h!=null?(((o.h*60+(o.m||0))%60)/5):(o.nm??null));
  c.font=`800 ${tf}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(const n of nums){ const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, l=Math.min(1,nb[n]||0);
    if(gm!==null&&Math.abs(((gm-n)%12+18)%12-6)<.6){ c.fillStyle=fond; c.beginPath(); c.arc(px,py,r*(nombres==='quarts'?.17:.13),0,7); c.fill(); }
    if(l>.05){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(String(n),px,py+r*.01); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
/* Le RÉVEIL à cloches : horlogeDO (x, y, r) au boîtier rouge, deux cloches dorées et le marteau au-dessus (jusqu'à y − 1,4 r), deux pieds (jusqu'à y + 1,25 r) ; sonne = 0 → 1 (il tremble) */
function reveilPd65(c,x,y,r,o={},sonne=0,T=0){ const z=o.z??1; if(z<=0) return; c.save(); const tr=sonne*Math.sin(T*60)*.04; c.translate(x,y); c.rotate(tr); c.translate(-x,-y);
  c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k); c.lineCap='round';
  c.strokeStyle='#495057'; c.lineWidth=r*.11; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*r*.55,r*.85); c.lineTo(sg*r*.78,r*1.2); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=r*.06; c.beginPath(); c.moveTo(0,-r*1.08); c.lineTo(0,-r*1.3); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(0,-r*1.32,r*.07,0,7); c.fill();
  for(const sg of [-1,1]){ c.save(); c.translate(sg*r*.6,-r*.98); c.rotate(sg*.62); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=r*.035; c.beginPath(); c.arc(0,0,r*.36,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e67700'; c.beginPath(); c.arc(0,-r*.38,r*.05,0,7); c.fill(); c.restore(); }
  c.restore(); horlogePd65(c,x,y,r,{coque:'#e03131',...o}); c.restore(); }
/* Le COQ : (x, yBas) les pattes, s ; sens = 1 (tête à droite) ou -1 ; chante = 0 → 1 (le bec s'ouvre). Hauteur ≈ 210 × s. */
function coqPd65(c,x,yBas,s,sens=1,chante=0){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#f59f00'; c.lineWidth=7; for(const k of [-12,12]){ c.beginPath(); c.moveTo(k,-58); c.lineTo(k,-4); c.moveTo(k-12,0); c.lineTo(k+14,0); c.stroke(); }
  for(const [a,col] of [[-.9,'#1b4332'],[-.55,'#212529'],[-.2,'#2b8a3e']]){ c.save(); c.translate(-42,-110); c.rotate(a); c.fillStyle=col; c.beginPath(); c.ellipse(-10,-38,16,52,-.2,0,7); c.fill(); c.restore(); }
  c.fillStyle='#c2410c'; c.strokeStyle='#7c2d12'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-92,58,44,-.1,0,7); c.fill(); c.stroke();
  c.fillStyle='#9a3412'; c.beginPath(); c.ellipse(-8,-92,32,20,-.25,0,7); c.fill();
  c.fillStyle='#f08c00'; c.strokeStyle='#7c2d12'; c.beginPath(); c.moveTo(18,-120); c.quadraticCurveTo(30,-170,52,-168); c.quadraticCurveTo(66,-150,50,-104); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(48,-170,24,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; for(const [a,b,rr] of [[34,-194,10],[46,-200,11],[58,-196,10],[66,-186,8]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); }
  c.beginPath(); c.ellipse(64,-150,8,13,0,0,7); c.fill();
  const o=chante*.5; c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2; c.save(); c.translate(68,-172); c.rotate(-o); c.beginPath(); c.moveTo(0,-6); c.lineTo(26,0); c.lineTo(0,3); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.save(); c.translate(68,-168); c.rotate(o*.7); c.beginPath(); c.moveTo(0,-2); c.lineTo(20,4); c.lineTo(0,7); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle='#fff'; c.beginPath(); c.arc(54,-176,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(56,-176,3.5,0,7); c.fill(); c.restore(); }
/* La COUR DE FERME à l'aube : ciel rose, soleil qui se lève, grange, barrière, tas de foin (sommet en (620, 432)) */
function fermePd65(c,T){ const g=c.createLinearGradient(0,0,0,480); g.addColorStop(0,'#5f3dc4'); g.addColorStop(.45,'#f783ac'); g.addColorStop(1,'#ffd8a8'); c.fillStyle=g; c.fillRect(-50,-50,1160,560);
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(130,478,70,Math.PI,0); c.fill(); c.fillStyle='rgba(255,224,102,.3)'; c.beginPath(); c.arc(130,478,104,Math.PI,0); c.fill();
  c.fillStyle='#c92a2a'; c.strokeStyle='#7d1a1a'; c.lineWidth=5; c.beginPath(); c.rect(800,300,230,200); c.fill(); c.stroke(); c.beginPath(); c.moveTo(780,304); c.lineTo(915,200); c.lineTo(1050,304); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(870,380,90,120); c.strokeStyle='#c92a2a'; c.lineWidth=7; c.beginPath(); c.moveTo(870,380); c.lineTo(960,500); c.moveTo(960,380); c.lineTo(870,500); c.stroke();
  c.fillStyle='#74b816'; c.fillRect(-50,480,1160,300); c.fillStyle='#d9b98a'; c.beginPath(); c.ellipse(560,690,520,90,0,0,7); c.fill();
  c.fillStyle='#e9d8a6'; c.strokeStyle='#8a6d3b'; c.lineWidth=4; for(let x=10;x<780;x+=70){ c.beginPath(); c.rect(x,440,16,70); c.fill(); c.stroke(); } c.beginPath(); c.rect(0,456,780,12); c.rect(0,484,780,12); c.fill(); c.stroke();
  c.fillStyle='#f2c94c'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.moveTo(440,660); c.quadraticCurveTo(450,440,620,432); c.quadraticCurveTo(790,440,800,660); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#d4a017'; c.lineWidth=3; for(let k=0;k<26;k++){ const a=470+k*12, b=470+((k*37)%150); c.beginPath(); c.moveTo(a,b+60); c.lineTo(a+((k%3)-1)*14,b+20); c.stroke(); } }
/* Ti Margo en PYJAMA rayé, un OREILLER plaqué sur les oreilles : (x, yBas), s */
function margoDortPd65(c,x,yBas,s,oreiller=true){ margoPd65(c,x,yBas,s,{maillot:'#748ffc'}); c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; for(const y of [-122,-106,-90,-74]){ c.beginPath(); c.moveTo(-30,y); c.lineTo(30,y); c.stroke(); }
  if(oreiller){ c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#adb5bd'; c.lineWidth=40; c.beginPath(); c.moveTo(-30,-150); c.lineTo(-34,-214); c.quadraticCurveTo(22,-262,80,-214); c.lineTo(76,-150); c.stroke();
    c.strokeStyle='#f8f9fa'; c.lineWidth=34; c.stroke(); c.strokeStyle='#d0ebff'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,-226); c.quadraticCurveTo(22,-250,64,-226); c.stroke(); }
  c.restore(); }

FILMS['lire-heure']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.63, '01-question':19.965, '01b-reponse':15.64, '02-commentaire':8.775, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['lire-heure'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787';
  const finTitre=m0('Aïe')-.08, tCo=m0('coq'), tRe=m0('réveille'), tHe=m0('heure');
  const tRev=mq('réveil');
  const rPe=mr('petite'), r5=mr('cinq'), r5b=mr('cinq',2), rGr=mr('grande'), r7=mr('sept'), r35=mr('trente-cinq'), r5c=mr('cinq',3), rH=mr('heures',2), r35b=mr('trente-cinq',2), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rPr=mr('prend'), rSu=mr('suivante'), rEc=mr('échange'), rAi=mr('aiguilles');
  const cQu=mc('Quelle');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la cour de ferme à l'aube */
      fermePd65(c,T); const ch=.5+.5*Math.sin(T*7); coqPd65(c,612,436,1.15,-1,ch);
      c.save(); c.strokeStyle='#fff'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<3;k++){ const rr=36+k*26+((T*60)%26); c.globalAlpha=Math.max(0,1-(rr-36)/90); c.beginPath(); c.arc(500,238,rr,Math.PI*.8,Math.PI*1.2); c.stroke(); } c.restore();
      margoDortPd65(c,230,700,1.5);
      if(T<tHe) et(c,T,tCo,'le coq',640,120,70,ROSE); else et(c,T,tHe,`Quelle heure${NBSP}?`,640,120,70,BLEU,1);
      et(c,T,finTitre+.08,`Aïe${NBSP}!`,230,250,70,ORANGE); }
    else if(T>=com){ /* à toi : petite juste après le 9, grande sur le 2 (9 h 10, jamais écrit) */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      margoDortPd65(c,190,690,1,false);
      reveilPd65(c,610,425,200,{h:9,m:10}); /* 9 h 10 : la petite juste après le 9, la grande pile sur le 2 */
      if(T>=cQu) ecrire(c,'?',940,430,180*Math.min(1.08,zoom(T,cQu,.35)),'#ffd43b'); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['5',q,OK],['h',q,OK],['35',q,OK]],140);
      piegeTA(c,T,'A',130,350,[`6 heures${NBSP}:`,`pas encore${NBSP}!`],LA,rPr,rSu+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'B',130,565,['aiguilles','échangées'],LB,rEc,rAi+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* 5 h 35 */
      ardoise(c);
      reveilPd65(c,320,445,185,{h:5,m:35,lueur:{h:T<rGr?lu(T,rPe):0,m:lu(T,rGr)},nb:{5:T<rGr?lu(T,r5):0,7:lu(T,r7)}});
      if(T<r5c) ligneTA(c,T,790,420,[[`5${NBSP}h`,r5b,HB]],130); else ligneTA(c,T,790,420,[['5',r5c,OK],['h',r5c,OK],['35',r35b,OK]],130,{maxW:440});
      bandeauPd65(c,T,[['7',r7,MR],['×',r35-.15,J],['5',r35-.15],['=',r35-.05],['35',r35,MR]],96); }
    else { /* la question : le réveil */
      ardoise(c); margoDortPd65(c,190,690,1,false);
      reveilPd65(c,610,425,200,{h:5,m:35}); /* 5 h 35 : la petite un peu plus loin que le milieu entre le 5 et le 6, la grande pile sur le 7 */
      et(c,T,tRev,'mon réveil',610,72,60,ROSE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Quelle heure est-il${NBSP}?`,mq('Quelle'),mq('heure'),mq('est-il'))],pause:pauseQ,
    choix:[[`6${NBSP}h${NBSP}35`,'six',2],[`7${NBSP}h${NBSP}25`,'sept',2],[`5${NBSP}h${NBSP}35`,'cinq',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`5${NBSP}h${NBSP}35`,r5c)],suite:[] };
  poserMiniature(outils,q-.3,`Quelle<br>heure${NBSP}?`,ardoiseMini([['le coq','#ffd43b'],[`petite${NBSP}: entre 5 et 6`],[`grande${NBSP}: sur le 7`]],560,310));
  return { clips,FIN,titre:"Le coq",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
