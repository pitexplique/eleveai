/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 77 : « La taupe » (micro droite_reconnaitre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-droite-segment-short.json.
   Le tunnel bien droit de la taupe, du trou A au trou B, bouché aux deux bouts : A segment / B droite / C demi-droite → A (B : ne s'arrête jamais ; C : un seul bout).
   Commentaire : un rayon part du soleil et file sans fin : segment, demi-droite ou droite (non dit). Ceinture blanche. Dessins propres à l'épisode (suffixe Sd77).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd77(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd77(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* La TAUPE vue de côté, tournée vers la droite : (x, y) le centre du corps, s (longueur ≈ 190 × s) ; pelage noir velouté, museau rose, GRANDES mains roses griffues, petites LUNETTES rondes dorées ; p = le pas */
function taupeSd77(c,x,y,s,p=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#f783ac'; c.lineWidth=6; c.beginPath(); c.moveTo(-74,-6); c.lineTo(-92,-14); c.stroke(); /* la petite queue */
  c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,78,42,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(-8,-18,50,12,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(64,-4,34,28,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=2.5; c.beginPath(); c.moveTo(88,-12); c.quadraticCurveTo(118,-8,120,2); c.quadraticCurveTo(110,10,88,8); c.closePath(); c.fill(); c.stroke(); /* le museau */
  for(const k of [-1,1]){ const d=6*Math.sin(p*10+(k>0?0:Math.PI)); c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(52+d+(k>0?14:-30),36,20,11,k>0?.3:-.2,0,7); c.fill(); c.stroke();
    c.strokeStyle='#f8f9fa'; c.lineWidth=2.5; for(let j=-1;j<=1;j++){ c.beginPath(); c.moveTo(52+d+(k>0?30:-14),36+j*6); c.lineTo(52+d+(k>0?40:-4),38+j*7); c.stroke(); } c.strokeStyle='#c2255c'; } /* les grandes mains */
  c.strokeStyle='#fcc419'; c.lineWidth=3; c.fillStyle='rgba(208,235,255,.7)'; c.beginPath(); c.arc(74,-14,10,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(64,-16); c.lineTo(46,-20); c.stroke(); /* les lunettes */
  c.fillStyle='#212529'; c.beginPath(); c.arc(76,-14,3,0,7); c.fill(); c.restore(); }
/* La TÊTE DE LA TAUPE qui sort d'une taupinière, de face : (x, y) le centre de la tête, s ; lunettes rondes dorées, museau rose, deux mains roses posées sur la terre */
function taupeTeteSd77(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(0,10,56,60,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(-14,-20,22,12,-.4,0,7); c.fill();
  c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.ellipse(0,28,16,12,0,0,7); c.fill(); c.stroke(); c.fillStyle='#c2255c'; c.beginPath(); c.arc(-5,28,2.5,0,7); c.arc(5,28,2.5,0,7); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(const sg of [-1,1]) for(const j of [-6,0,6]){ c.beginPath(); c.moveTo(sg*16,30+j*.5); c.lineTo(sg*44,26+j*1.4); c.stroke(); } /* les moustaches */
  c.strokeStyle='#fcc419'; c.lineWidth=4; c.fillStyle='rgba(208,235,255,.75)'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*20,-2,15,0,7); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(-5,-2); c.lineTo(5,-2); c.stroke();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*20,0,4,0,7); c.fill(); }
  for(const sg of [-1,1]){ c.fillStyle='#faa2c1'; c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.ellipse(sg*62,70,30,18,sg*.3,0,7); c.fill(); c.stroke();
    c.strokeStyle='#f8f9fa'; c.lineWidth=3; for(const j of [-12,0,12]){ c.beginPath(); c.moveTo(sg*62+j,84); c.lineTo(sg*62+j*1.2,96); c.stroke(); } }
  c.restore(); }
/* Une TAUPINIÈRE (petit tas de terre) : (x, yBas) le milieu du bas, w */
function taupiniereSd77(c,x,yBas,w){ c.save(); c.fillStyle='#6b4423'; c.strokeStyle='#4a2f17'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.quadraticCurveTo(x-w*.3,yBas-w*.42,x,yBas-w*.44); c.quadraticCurveTo(x+w*.3,yBas-w*.42,x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; for(const [a,b] of [[-.2,.25],[.1,.3],[.25,.15],[-.05,.1]]){ c.beginPath(); c.arc(x+a*w,yBas-b*w,w*.04,0,7); c.fill(); } c.restore(); }
/* Ti Margo À PLAT VENTRE dans l'herbe, la tête relevée vers la droite : (x, y) les pieds, s */
function margoCoucheSd77(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(-10,2,120,10,0,0,7); c.fill(); /* l'ombre sur l'herbe */
  c.strokeStyle=V; c.lineWidth=16; c.beginPath(); c.moveTo(-58,-16); c.quadraticCurveTo(-120,-20,-150,-46); c.quadraticCurveTo(-172,-70,-148,-80); c.quadraticCurveTo(-128,-84,-134,-64); c.stroke(); /* la queue enroulée, relevée */
  for(const [dy,coul] of [[-4,VF],[-12,V]]){ c.strokeStyle=coul; c.lineWidth=15; c.beginPath(); c.moveTo(-44,dy-10); c.lineTo(-92,dy); c.stroke(); c.fillStyle=coul; c.beginPath(); c.ellipse(-104,dy,14,7,0,0,7); c.fill(); } /* les pattes arrière, allongées */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-26,66,26,0,0,7); c.fill(); c.stroke(); /* le corps, à plat sur le ventre */
  c.fillStyle='#2b6cb0'; c.beginPath(); c.roundRect(-34,-54,48,24,9); c.fill(); /* le sac à dos, sur le dos */
  c.strokeStyle=VF; c.lineWidth=14; c.beginPath(); c.moveTo(40,-24); c.lineTo(62,-4); c.lineTo(92,-4); c.stroke(); /* les coudes posés, les mains sous le menton */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(86,-50,44,34,0,0,7); c.fill(); c.stroke(); /* la tête relevée, vers la droite */
  c.fillStyle=JA; c.beginPath(); c.ellipse(96,-26,24,9,0,0,7); c.fill(); /* le menton jaune */
  for(const [ex,ey] of [[72,-82],[106,-80]]){ c.fillStyle=V; c.strokeStyle=VF; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+4,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+6,ey-3,2.5,0,7); c.fill(); }
  c.strokeStyle='#1b4d1b'; c.lineWidth=4; c.beginPath(); c.arc(104,-48,14,.2,1.5); c.stroke(); /* le sourire */
  c.restore(); }
/* LE JARDIN : ciel, haie, pelouse ; taupinières */
function jardinSd77(c){ const g=c.createLinearGradient(0,0,0,300); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-50,-50,1160,360);
  c.fillStyle='#2b8a3e'; for(let x=-40;x<1100;x+=70){ c.beginPath(); c.arc(x,250,52,0,7); c.fill(); } c.fillStyle='#69db7c'; c.fillRect(-50,270,1160,510);
  c.strokeStyle='#40c057'; c.lineWidth=3; for(let i=0;i<60;i++){ const x=(i*173)%1100, y=300+(i*61)%400; c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y-14); c.moveTo(x,y); c.lineTo(x+5,y-12); c.stroke(); }
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(900,90,48,0,7); c.fill();
  for(const [x,y,w] of [[90,420,120],[330,340,90],[880,380,110],[980,640,130]]) taupiniereSd77(c,x,y,w); }
/* LA COUPE DU SOL : ciel, herbe, terre ; yS = la surface */
function coupeSd77(c,yS){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,yS+50); c.fillStyle='#69db7c'; c.fillRect(-50,yS-14,1160,24);
  c.fillStyle='#8a5a2b'; c.fillRect(-50,yS+10,1160,800); c.fillStyle='#7a4e24'; for(let i=0;i<40;i++){ const x=(i*157)%1100, y=yS+40+(i*83)%(700-yS); c.beginPath(); c.ellipse(x,y,14,8,0,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; for(let i=0;i<10;i++){ if(i===4) continue; const x=(i*211+40)%1080, y=yS+60+(i*137)%(660-yS); c.beginPath(); c.ellipse(x,y,9,6,0,0,7); c.fill(); } }
/* LE TUNNEL bien droit : de P à Q (horizontal), hauteur h, BOUCHÉ à chaque bout (bouts arrondis) ; lueur éclaire le tunnel */
function tunnelSd77(c,P,Q,h,lueur=0){ c.save(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(P[0]-h/2-14,P[1]-h/2-14,Q[0]-P[0]+h+28,h+28,h/2+14); c.fill(); }
  c.fillStyle='#3b2314'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(P[0]-h/2,P[1]-h/2,Q[0]-P[0]+h,h,h/2); c.fill(); c.stroke(); c.restore(); }
/* UN TROU de la taupe : le puits qui monte du bout du tunnel (yT = haut du tunnel) jusqu'à la surface yS, coiffé d'un petit monticule de terre */
function puitsSd77(c,x,yT,yS,w,wM){ c.save(); c.fillStyle='#3b2314'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yS,w,yT-yS+6); c.fill();
  c.beginPath(); c.moveTo(x-w/2,yS); c.lineTo(x-w/2,yT+2); c.moveTo(x+w/2,yS); c.lineTo(x+w/2,yT+2); c.stroke(); c.restore(); taupiniereSd77(c,x,yS+4,wM);
  c.save(); c.fillStyle='#2a170c'; c.beginPath(); c.ellipse(x,yS-wM*.36,wM*.16,wM*.07,0,0,7); c.fill(); c.restore(); }
/* LE SOLEIL et son RAYON qui file vers la droite, jusqu'au bord */
function soleilSd77(c,T,x,y,r){ c.save(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#fcc419'; c.lineWidth=8; c.lineCap='round';
  for(let k=0;k<12;k++){ const a=k*Math.PI/6+T*.3; c.beginPath(); c.moveTo(x+Math.cos(a)*(r+12),y+Math.sin(a)*(r+12)); c.lineTo(x+Math.cos(a)*(r+34),y+Math.sin(a)*(r+34)); c.stroke(); } c.restore(); }
/* une ligne de mots qui paraissent au fil de la voix, SANS rebond (le rebond de ligneTA colle les mots longs pendant le zoom) */
function ligneSRSd77(c,T,cx,y,parts,taille){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3, L=parts.map(([s])=>c.measureText(s).width); let x=cx-(L.reduce((a,b)=>a+b,0)+esp*(parts.length-1))/2;
  parts.forEach(([s,t],i)=>{ if(T>=t) ecrire(c,s,x+L[i]/2,y,taille*Math.min(1,zoom(T,t,.35)),CRAIE.blanc); x+=L[i]+esp; }); c.restore(); }

FILMS['droite-segment']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.885, '01-question':17.825, '01b-reponse':12.675, '02-commentaire':10.665, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['droite-segment'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), cl=(T,t,d=1.6)=>T<t||T>t+d?0:.55+.45*Math.sin((T-t)*9), HB='#74c0fc', MR='#ff8787';
  const finTitre=m0('Voici')-.08, tTa=m0('taupe'), tTu=m0('tunnels'), tDr=m0('droit');
  const qTu=mq('tunnel'), qA=mq('A'), qB=mq('B'), qAr=mq("s'arrête");
  const rDe=mr('début'), rFi=mr('fin'), rBo=mr('bouts'), rSeg=mr('segment'), rDr=mr('droite'), rJa=mr('jamais'), rDd=mr('demi-droite'), rCo=mr('côté');
  const cRa=mc('rayon'), cSo=mc('soleil'), cFi=mc('file'), cSeg=mc('Segment'), cDd=mc('demi-droite'), cDr=mc('droite');
  const TA=[240,490], TB=[820,490]; /* le tunnel de la question : du trou A au trou B, bien droit */
  const UA=[210,300], UB=[850,300]; /* le même, dans la réponse */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la pelouse et ses taupinières */
      jardinSd77(c);
      taupiniereSd77(c,700,560,240); taupeTeteSd77(c,700,470-Math.min(1,lu(T,.6,1))*30,1.1);
      margoCoucheSd77(c,250,640,1.35);
      if(T<tTu) et(c,T,tTa,'la taupe',700,250,70,ROSE); else if(T<tDr) et(c,T,tTu,'la reine des tunnels',528,180,70,ORANGE); else et(c,T,tDr,`tout droit${NBSP}!`,528,180,70,VERT,1); }
    else if(T>=com){ /* à toi : un rayon part du soleil, sans fin (réponse non dite) */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      soleilSd77(c,T,170,270,72);
      if(T>=cRa){ const P=[262,258], Q=[1100,150], u=lu(T,cRa,1.6); c.save(); c.strokeStyle='rgba(255,224,102,.35)'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u); c.stroke(); c.strokeStyle='#ffe066'; c.lineWidth=9; c.stroke(); c.restore(); }
      ligneSRSd77(c,T,600,470,[['segment,',cSeg],['demi-droite',cDd]],76);
      ligneTA(c,T,600,570,[[`ou droite${NBSP}?`,cDr]],76,{maxW:820});
      margoSd77(c,110,700,.82,{coiffe:'chapeau'}); }
    else if(T>=r){ /* un début, une fin : deux bouts, un segment */
      coupeSd77(c,170); c.fillStyle='#1f3b2c'; c.fillRect(-50,385,1160,400); c.fillStyle='#5c3a1e'; c.fillRect(-50,379,1160,8); /* sous la coupe : l'ardoise, pour lire les pièges */
      puitsSd77(c,UA[0]+34,UA[1]-60,172,46,64); puitsSd77(c,UB[0]-34,UB[1]-60,172,46,64); tunnelSd77(c,[UA[0]+60,UA[1]],[UB[0]-60,UB[1]],120,0); taupeSd77(c,520,UB[1]+8,1,T);
      pointRD(c,UA[0],UA[1],{nom:'A',coul:'#ffd43b',coulNom:'#ffd43b',cote:[-3.2,0],taille:56,lueur:cl(T,rDe,2.2)}); pointRD(c,UB[0],UB[1],{nom:'B',coul:'#ffd43b',coulNom:'#ffd43b',cote:[3.2,0],taille:56,lueur:cl(T,rFi,2.2)});
      et(c,T,rBo,'deux bouts',528,447,62,VERT);
      bandeauSd77(c,T,[['un segment',rSeg],[' ',rSeg],['[AB]',rSeg,'#ffd43b']],96);
      piegeTA(c,T,'B',130,555,['ne s’arrête jamais'],rDr,rDr,rJa+.3,{taille:80,r:44,maxW:800});
      piegeTA(c,T,'C',130,662,['un seul bout'],rDd,rDd,rCo+.3,{taille:84,r:44,maxW:800}); }
    else { /* la question : la coupe du sol, le tunnel du trou A au trou B */
      coupeSd77(c,250);
      puitsSd77(c,TA[0]+40,TA[1]-70,252,54,110); puitsSd77(c,TB[0]-40,TB[1]-70,252,54,110); tunnelSd77(c,[TA[0]+70,TA[1]],[TB[0]-70,TB[1]],140,0); taupeSd77(c,510,TA[1]+10,1.2,T);
      if(T>=qA) pointRD(c,TA[0],TA[1],{nom:'A',coul:'#ffd43b',coulNom:'#ffd43b',cote:[-3.2,0],taille:60,z:zoom(T,qA,.3)});
      if(T>=qB) pointRD(c,TB[0],TB[1],{nom:'B',coul:'#ffd43b',coulNom:'#ffd43b',cote:[3.2,0],taille:60,z:zoom(T,qB,.3)});
      margoSd77(c,110,248,.88,{});
      et(c,T,qTu,'son tunnel',528,640,64,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`À quoi ressemble-t-il${NBSP}?`,mq('quoi')-.2,mq('quoi'),mq('ressemble-t-il'))],pause:pauseQ,
    choix:[['Un segment','segment'],['Une droite','droite'],['Une demi-droite','demi-droite']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('Un segment',rSeg)],suite:[] };
  poserMiniature(outils,q+3,`La taupe<br>et son tunnel`);
  return { clips,FIN,titre:"La taupe",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
