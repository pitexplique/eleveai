/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 82 : « La souris et la part de fromage » (micro angle_reconnaitre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-reconnaitre-angle-short.json.
   Une souris grise (grandes oreilles rondes, longue queue) devant une part de fromage pointue à trous ; Ti Margo tient un couteau en bois.
   Q : la part vue du dessus, deux bords droits et une croûte arrondie : où est le sommet ? A la pointe, B la croûte, C le milieu → A. Commentaire : un bras plié, où est le sommet ?
   Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As82).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs82(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAs82(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const radAs82=d=>d*Math.PI/180;
/* La SOURIS grise de profil : (x, yBas), s, sens = 1 (museau à droite) ou -1 ; grandes oreilles rondes, longue queue rose (largeur ≈ 400 × s, hauteur ≈ 190 × s) */
function sourisAs82(c,T,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(s*sens,s); c.lineCap='round'; c.lineJoin='round'; const G='#adb5bd', GF='#495057', R='#f3a5b5';
  const ond=Math.sin(T*2.4)*10; c.strokeStyle='#d6869a'; c.lineWidth=8; c.beginPath(); c.moveTo(-78,-46); c.bezierCurveTo(-140,-10+ond,-175,-20,-200,-62-ond); c.stroke();
  for(const [a,b] of [[-44,-4],[44,-4]]){ c.fillStyle=R; c.beginPath(); c.ellipse(a,b,18,7,0,0,7); c.fill(); }
  c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-58,86,56,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(10,-30,56,20,0,0,7); c.fill();
  for(const [a,b,r] of [[52,-150,40],[100,-146,35]]){ c.fillStyle=G; c.strokeStyle=GF; c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); c.fillStyle=R; c.beginPath(); c.arc(a+3,b+2,r*.62,0,7); c.fill(); }
  c.fillStyle=G; c.strokeStyle=GF; c.beginPath(); c.arc(82,-92,46,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(130,-80,36,22,-.12,0,7); c.fill(); c.stroke(); c.fillStyle=G; c.beginPath(); c.arc(84,-90,40,0,7); c.fill();
  c.fillStyle=R; c.beginPath(); c.arc(164,-84,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(106,-104,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(109,-107,2.6,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=2; for(const [dx,dy] of [[40,-14],[44,0],[38,12]]){ c.beginPath(); c.moveTo(150,-78); c.lineTo(150+dx,-78+dy); c.stroke(); } c.restore(); }
/* Une PART DE FROMAGE de côté (accroche) : la pointe en (x, yb), longueur w ; trous */
function fromage3DAs82(c,x,yb,w){ const h=w*.55, o=w*.3; c.save(); c.lineJoin='round'; c.strokeStyle='#c77d00'; c.lineWidth=4;
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(x+w,yb); c.lineTo(x+w,yb-h); c.lineTo(x+w+o,yb-h-o*.5); c.lineTo(x+w+o,yb-o*.5); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(x,yb); c.lineTo(x+w,yb-h); c.lineTo(x+w+o,yb-h-o*.5); c.lineTo(x+o,yb-o*.5); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x,yb); c.lineTo(x+w,yb); c.lineTo(x+w,yb-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f59f00'; for(const [a,b,r] of [[.55,.12,.07],[.8,.3,.06],[.88,.1,.05],[.68,.32,.035],[.4,.05,.035]]){ c.beginPath(); c.ellipse(x+w*a,yb-w*b,w*r,w*r*.8,0,0,7); c.fill(); }
  c.restore(); }
/* La PART vue du DESSUS : la pointe en S, rayon R, demi-ouverture d (degrés), vers la droite ; bords = l'éclat des deux bords droits (0 → 1) ; croute = éclat de la croûte */
function partAs82(c,S,R,d,{bords=0,croute=0}={}){ const [x,y]=S, a=radAs82(d); c.save(); c.lineJoin='round';
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,-a,a); c.closePath(); c.fill();
  c.strokeStyle='#f59f00'; c.lineWidth=R*.06; c.beginPath(); c.arc(x,y,R-R*.03,-a,a); c.stroke();
  c.fillStyle='#f59f00'; for(const [f,g,r] of [[.42,-.08,.05],[.62,.12,.06],[.78,-.16,.045],[.85,.05,.035],[.3,.04,.03],[.68,-.04,.03]]){ c.beginPath(); c.ellipse(x+R*f,y+R*g,R*r,R*r*.8,0,0,7); c.fill(); }
  c.strokeStyle='#c77d00'; c.lineWidth=5; c.beginPath(); c.moveTo(x+R*Math.cos(a),y-R*Math.sin(a)); c.lineTo(x,y); c.lineTo(x+R*Math.cos(a),y+R*Math.sin(a)); c.stroke();
  if(croute>0){ c.strokeStyle=`rgba(255,135,135,${Math.min(1,croute)})`; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.arc(x,y,R+4,-a,a); c.stroke(); }
  if(bords>0){ const u=Math.min(1,bords); c.lineCap='round'; for(const sg of [-1,1]){ const ex=x+R*u*Math.cos(a), ey=y+sg*R*u*Math.sin(a); c.strokeStyle='rgba(255,146,43,.35)'; c.lineWidth=28; c.beginPath(); c.moveTo(x,y); c.lineTo(ex,ey); c.stroke(); c.strokeStyle='#ff922b'; c.lineWidth=12; c.beginPath(); c.moveTo(x,y); c.lineTo(ex,ey); c.stroke(); } }
  c.restore(); }
/* La CUISINE : mur, table en bois */
function cuisineAs82(c){ c.fillStyle='#fde8c8'; c.fillRect(-50,-50,1160,830); c.fillStyle='#e9c46a'; for(let i=0;i<8;i++) c.fillRect(-50+i*150,-50,70,580); c.fillStyle='#fde8c8'; c.fillRect(-50,250,1160,10);
  c.fillStyle='#a0612b'; c.fillRect(200,540,900,26); c.fillStyle='#8a5a2b'; c.fillRect(200,566,900,40); c.fillStyle='#6b4423'; c.fillRect(230,606,30,130); c.fillRect(990,606,30,130); }
/* Le COUTEAU en bois dans la main de Ti Margo : (x, y) la main */
function couteauAs82(c,x,y){ c.save(); c.translate(x,y); c.rotate(-.35); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-9,-8,18,46,6); c.fill(); c.stroke();
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(-10,-8); c.lineTo(-10,-110); c.quadraticCurveTo(14,-96,12,-8); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un BRAS PLIÉ (commentaire) : épaule E, coude K, poing M */
function brasAs82(c,E,K,M){ c.save(); c.lineCap='round'; c.lineJoin='round'; const PE='#e0ac69', PB='#8d5524';
  /* le corps en t-shirt bleu et la tête */
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(E[0]-210,E[1]-40,230,240,46); c.fill(); c.stroke();
  c.fillStyle=PE; c.strokeStyle=PB; c.beginPath(); c.arc(E[0]-95,E[1]-140,82,0,7); c.fill(); c.stroke(); c.fillStyle='#3b2314'; c.beginPath(); c.arc(E[0]-95,E[1]-160,84,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; for(const dx of [-122,-68]){ c.beginPath(); c.arc(E[0]+dx,E[1]-138,8,0,7); c.fill(); } c.strokeStyle=PB; c.lineWidth=5; c.beginPath(); c.arc(E[0]-95,E[1]-112,22,.2,Math.PI-.2); c.stroke();
  /* le bras : avant-bras et bras en peau, manche courte */
  for(const [w,coul] of [[72,PB],[60,PE]]){ c.strokeStyle=coul; c.lineWidth=w; c.beginPath(); c.moveTo(...E); c.lineTo(...K); c.lineTo(...M); c.stroke(); }
  const mx=E[0]+(K[0]-E[0])*.38, my=E[1]+(K[1]-E[1])*.38; c.strokeStyle='#1864ab'; c.lineWidth=96; c.beginPath(); c.moveTo(E[0]-10,E[1]-10); c.lineTo(mx,my); c.stroke(); c.strokeStyle='#4dabf7'; c.lineWidth=84; c.stroke();
  /* le poing */
  c.fillStyle=PE; c.strokeStyle=PB; c.lineWidth=6; c.beginPath(); c.roundRect(M[0]-44,M[1]-70,88,80,26); c.fill(); c.stroke(); c.lineWidth=4; for(const k of [-22,0,22]){ c.beginPath(); c.moveTo(M[0]+k,M[1]-70); c.lineTo(M[0]+k,M[1]-44); c.stroke(); }
  c.restore(); }

FILMS['reconnaitre-angle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.77, '01-question':16.575, '01b-reponse':10.685, '02-commentaire':6.8, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['reconnaitre-angle'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:50px!important;line-height:1.08;min-height:100px;}'; document.head.append(s2); }
  const finTitre=m0('Ma')-.08, tSo=m0('souris'), tFr=m0('fromage'), tFo=m0('forme'), tAn=m0('angle');
  const tBo=mq('bords'), tSom=mq('sommet');
  const rBo=mr('bords'), rPo=mr('pointe'), rSo=mr('sommet'), tCr=mr('croûte'), tAu=mr('aucun'), tVa=mr('va'), tAut=mr("l'autre"), tPa=mr('part'), tMi=mr('milieu');
  const cPl=mc('plie'), cSo=mc('sommet');
  const S1=[170,420], R1=560, S2=[150,315], R2=380;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la cuisine */
      cuisineAs82(c); fromage3DAs82(c,660,540,260); sourisAs82(c,T,510,540,.9);
      margoAs82(c,160,705,1.35); couteauAs82(c,255,516);
      if(T>=tAn){ const u=Math.min(1,(T-tAn)/.5); c.save(); c.fillStyle='rgba(224,49,49,.28)'; c.strokeStyle='#e03131'; c.lineWidth=11; c.beginPath(); c.moveTo(660,540); c.arc(660,540,180,0,-Math.atan2(.55,1)*u,true); c.closePath(); c.fill(); c.beginPath(); c.arc(660,540,180,0,-Math.atan2(.55,1)*u,true); c.stroke(); c.restore(); }
      if(T<tFr) et(c,T,tSo,'ma souris',528,72,70,ROSE); else if(T<tAn) et(c,T,tFr,'une part de fromage',528,72,66,ORANGE); else et(c,T,tAn,`je vois un angle${NBSP}!`,528,72,66,VERT,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); if(T>=cPl) et(c,T,cPl,'plie ton bras',640,190,62,BLEU);
      brasAs82(c,[300,360],[560,560],[800,350]); et(c,T,cSo,`où est le sommet${NBSP}?`,528,650,62,ROSE); }
    else if(T>=tCr-.12){ /* les deux pièges */
      ardoise(c); partAs82(c,S2,R2,24,{bords:1,croute:T>=tCr?Math.min(1,(T-tCr)/.4):0}); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(...S2,14,0,7); c.fill();
      if(T>=tAu){ const m=[S2[0]+R2*.5,S2[1]]; c.fillStyle='#ff8787'; c.beginPath(); c.arc(...m,13*Math.min(1.1,zoom(T,tAu,.3)),0,7); c.fill(); if(T>=tMi) ecrire(c,'milieu',m[0]-10,m[1]+160,54,'#ff8787'); }
      ecrire(c,'sommet',S2[0]-20,S2[1]+90,54,'#8ce99a');
      bandeauAs82(c,T,[['le sommet',tCr-.12],[`:${NBSP}la pointe`,tCr-.12,OK]],88); sourisAs82(c,T,830,470,.7,-1);
      piegeTA(c,T,'B',70,570,['elle va d’un bord à l’autre'],tCr,tVa,tAut+.3,{taille:64,r:40,maxW:880}); piegeTA(c,T,'C',70,670,['aucun bord n’en part'],tAu,tAu+.1,tPa+.3,{taille:64,r:40,maxW:880}); }
    else if(T>=q){ /* la part vue du dessus */
      ardoise(c); const rep=T>=r; partAs82(c,S1,R1,24,{bords:rep?(T-rBo)/.6:0}); sourisAs82(c,T,875,600,.7,-1);
      if(rep&&T>=rPo){ c.save(); c.fillStyle=`rgba(255,212,59,${.5+.3*Math.sin(T*9)})`; c.beginPath(); c.arc(...S1,46,0,7); c.fill(); c.restore(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(...S1,15,0,7); c.fill(); }
      if(rep) et(c,T,rSo,'le sommet',240,645,58,VERT,1); else et(c,T,tBo,'2 bords',900,330,58,BLEU);
      if(rep) bandeauAs82(c,T,[['le sommet',rSo],[`:${NBSP}la pointe`,rSo,OK]],88); else bandeauAs82(c,T,[['le sommet',tSom],[`:${NBSP}?`,tSom,J]],88); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Où est',mq('Où'),mq('est',2)),ph(`son sommet${NBSP}?`,mq('son'),tSom)],pause:pauseQ,
    choix:[['La pointe de la part','pointe'],['La croûte arrondie','croûte'],['Le milieu de la part','milieu']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('la pointe',mr('la'),rPo)],suite:[] };
  poserMiniature(outils,q+5.2,'Où est<br>le sommet ?',ardoiseMini([['La part de fromage','#ffd43b'],[`où est le sommet${NBSP}?`]],560,310));
  return { clips,FIN,titre:"La souris et la part de fromage",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
