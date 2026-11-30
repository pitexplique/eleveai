/* ============================================================
   Série DISTANCES 6e (série « 6e fin », lot 1, 30/11/2026) : les shorts en dessin animé (ceinture blanche).
   Outils : films/6e-commun.js (voix mot à mot, ardoise, craies, gestes, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-distance-<épisode>.js (definition, milieu, inegalite, defi).
   ⛔ Un dessin propre à un film va dans le fichier du film ; ici, la géométrie à la craie commune aux 4.
   Code couleur des paysages (manim/scripts/6e/distance_6e_commun.py) : la DROITE (AB) bleu clair, sans fin ;
   le SEGMENT [AB] jaune ; la LONGUEUR AB (un nombre) verte ; les points = croix blanches.
   ============================================================ */
const DS_DROITE='#74c0fc', DS_SEG='#ffd43b', DS_LONG='#8ce99a', DS_BRUN='#5c3b1e', DS_PAPIER='#f3e2b8';

/* La fin des shorts depuis le 26/11 : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 », rien d'autre */
function finShortDS(){ const css=document.createElement('style'); css.textContent='#f3,#f6{display:none!important;} #fin #f5{font-size:64px;}';
  document.head.append(css); document.getElementById('f4').innerHTML='<span>ou sur YouTube</span>'; }

/* Un point de géométrie : la croix « × » et sa lettre (dessous par défaut) ; z grossit le tout (pop) */
function dsPoint(c,x,y,nom,coul=CRAIE.blanc,z=1,taille=78,dy=70){ if(z<=0) return; const k=Math.min(1.4,z);
  c.save(); c.translate(x,y); c.scale(k,k); c.strokeStyle=coul; c.lineWidth=10; c.lineCap='round'; c.beginPath();
  c.moveTo(-21,-21); c.lineTo(21,21); c.moveTo(-21,21); c.lineTo(21,-21); c.stroke();
  if(nom) ecrire(c,nom,0,dy,taille,coul); c.restore(); }
/* Un segment tracé de u = 0 à 1 (de x1,y1 vers x2,y2) ; bouts = les petits traits des extrémités */
function dsSeg(c,x1,y1,x2,y2,u=1,coul=DS_SEG,lw=12,bouts=false){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke();
  if(bouts&&u>=1){ const a=Math.atan2(y2-y1,x2-x1)+Math.PI/2, dx=24*Math.cos(a), dy=24*Math.sin(a); c.lineWidth=lw*.7; c.beginPath();
    for(const [x,y] of [[x1,y1],[x2,y2]]){ c.moveTo(x-dx,y-dy); c.lineTo(x+dx,y+dy); } c.stroke(); } }
/* Une droite horizontale à la hauteur y, de xa à xb (les bords de l'ardoise), tracée depuis le milieu (u), pointes aux deux bouts */
function dsDroite(c,y,xa,xb,u=1,coul=DS_DROITE,lw=8,pointes=true){ if(u<=0) return; u=Math.min(1,u); const m=(xa+xb)/2, h=(xb-xa)/2*u;
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(m-h,y); c.lineTo(m+h,y); c.stroke();
  if(pointes&&u>=1){ c.fillStyle=coul; for(const [x,s] of [[xa,-1],[xb,1]]){ c.beginPath(); c.moveTo(x+s*10,y); c.lineTo(x-s*22,y-16); c.lineTo(x-s*22,y+16); c.closePath(); c.fill(); } } }
/* Une accolade horizontale de x1 à x2 (bec vers le bas si bas, sinon vers le haut) à la hauteur y, son texte au bec */
function dsAcc(c,x1,x2,y,txt,coul=DS_LONG,bas=true,taille=50,u=1){ if(u<=0) return; const s=bas?1:-1, m=(x1+x2)/2, h=18*s;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  c.moveTo(x1,y); c.quadraticCurveTo(x1,y+h,x1+20,y+h); c.lineTo(m-20,y+h); c.quadraticCurveTo(m,y+h,m,y+2*h);
  c.quadraticCurveTo(m,y+h,m+20,y+h); c.lineTo(x2-20,y+h); c.quadraticCurveTo(x2,y+h,x2,y); c.stroke();
  if(txt) ecrire(c,txt,m,y+2*h+s*taille*.62,taille,coul); c.restore(); }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; centré sur sa forme finale */
function dsProg(c,etapes,T,x,y,taille,coul){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
/* Une phrase dont chaque mot a son instant (tm[k]) : [t0, t1, texte, tm] pour les groupes de légende */
const dsP=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };
/* Des traces de pas (petits ovales orange), n posées de (x1,y) à (x2,y) */
function dsPas(c,x1,x2,y,n,coul='#ff922b'){ for(let k=0;k<n;k++){ const x=x1+(x2-x1)*(k+.5)/Math.max(n,1), dy=(k%2?14:-14);
  c.fillStyle=coul; c.beginPath(); c.ellipse(x,y+dy,11,17,Math.PI/2,0,7); c.fill(); } }
/* Un coffre au trésor (z : pop), centré en x, posé sur y */
function dsCoffre(c,x,y,z=1,e=1){ if(z<=0) return; const k=Math.min(1.3,z)*e; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#a0522d'; c.strokeStyle='#3b2412'; c.lineWidth=5; c.beginPath(); c.roundRect(-60,-70,120,70,8); c.fill(); c.stroke();
  c.fillStyle='#8b4513'; c.beginPath(); c.ellipse(0,-70,60,30,0,Math.PI,0); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.fillRect(-10,-62,20,24); c.strokeRect(-10,-62,20,24);
  c.fillStyle='rgba(255,212,59,.9)'; for(const [a,b] of [[-40,-115],[0,-125],[40,-112]]){ c.beginPath(); c.arc(a,b,7,0,7); c.fill(); } c.restore(); }
/* Une carte au trésor : le parchemin (fond de l'ardoise), un palmier, une vague dans un coin */
function dsCarte(c,W,H,palmier=true){ c.fillStyle=DS_PAPIER; c.beginPath(); c.roundRect(22,22,W-44,H-44,26); c.fill();
  c.strokeStyle='#c9a66b'; c.lineWidth=10; c.stroke();
  c.strokeStyle='#2f9e44'; c.lineWidth=8; c.lineCap='round';
  const px=W-150, py=H-150; if(palmier){ c.strokeStyle='#8a5a2b'; c.beginPath(); c.moveTo(px,py+90); c.quadraticCurveTo(px+10,py+30,px,py-20); c.stroke();
  c.strokeStyle='#2f9e44'; for(const a of [-2.6,-2,-1.1,-.5]){ c.beginPath(); c.moveTo(px,py-20); c.quadraticCurveTo(px+60*Math.cos(a)*.6,py-20+60*Math.sin(a)*.6-20,px+70*Math.cos(a),py-20+70*Math.sin(a)+10); c.stroke(); } }
  c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); for(let k=0;k<3;k++){ const x=70+k*44; c.moveTo(x,H-80); c.quadraticCurveTo(x+11,H-96,x+22,H-80); c.quadraticCurveTo(x+33,H-64,x+44,H-80); } c.stroke(); }
