/* ============================================================
   Série Quadrilatères 6e (série « 6e fin », lot 4, 04/12/2026) : les 9 shorts en dessin animé (ceinture blanche).
   Figure : vocabulaire 01, nature 02, distinguer 03, defi 04 ; propriétés : lire 05, lien 06, conclusion 07,
   construire 08, familles 09.
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-quadri-<épisode>.js :
   ⛔ un dessin propre à un film va dans le fichier du film, pas ici.
   Code couleur des paysages (manim/scripts/6e/quadri_6e_commun.py) : la figure bleue, les côtés égaux codés en vert
   (un 2e codage en jaune), l'angle droit blanc, les parallèles orange, les diagonales violettes, le faux rouge.
   Outils de craie recopiés de films/6e-symetrie.js (la page ne charge qu'un fichier de série).
   ⛔⛔ Le dessin ne contredit jamais le codage : qdVerifier(pts, droits, cotes) écrit « CODAGE FAUX » dans la console.
   ============================================================ */
const QD_FIG='#74c0fc', QD_COTE='#8ce99a', QD_COTE2='#ffd43b', QD_PARA='#ffa94d', QD_DIAG='#b197fc', QD_DROIT='#f8f9fa', QD_FAUX='#ff8787';
const ME_SEG='#ffd43b', ME_MIL=QD_COTE, ME_DROIT=QD_DROIT, ME_FAUX=QD_FAUX, ME_ARC='#74c0fc';

/* 26/11, Frédéric : la fin des shorts comme celle des paysages, « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 »
   (recopie de finShortSym) : nos deux lignes (f4c, f5c), posées au mot dit par majFinQd(T, m5(6), m5(9)). */
function finShortQd(){ qdInsecables(); const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
function majFinQd(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }
/* Espace insécable après un nombre dans les légendes et la carte (« 50 centimètres » ne se coupe pas) */
function qdInsecables(){ const re=/^(\d+([,.]\d+)?°?|[÷×+−=]) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+' '; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }

const borne01=x=>Math.max(0,Math.min(1,x));
/* Un segment à la craie tracé de u = 0 à 1 */
function segCraie(c,x1,y1,x2,y2,u=1,coul=ME_SEG,lw=8){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); }
/* Un point de géométrie : une croix et sa lettre (dx, dy : place de la lettre) */
function croixCraie(c,x,y,nom='',coul=CRAIE.blanc,dx=0,dy=48,t=13){ c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round';
  c.beginPath(); c.moveTo(x-t,y-t); c.lineTo(x+t,y+t); c.moveTo(x-t,y+t); c.lineTo(x+t,y-t); c.stroke(); if(nom) ecrire(c,nom,x+dx,y+dy,48,coul); }
/* Le carré de l'angle droit au sommet (x, y), entre les directions (ux, uy) et (vx, vy) à l'écran */
function angleDroitCraie(c,x,y,ux,uy,vx,vy,s=30,coul=ME_DROIT){ const nu=Math.hypot(ux,uy), nv=Math.hypot(vx,vy); ux*=s/nu; uy*=s/nu; vx*=s/nv; vy*=s/nv;
  c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x+ux,y+uy); c.lineTo(x+ux+vx,y+uy+vy); c.lineTo(x+vx,y+vy); c.stroke(); }
/* Le codage d'un côté : n petits traits au milieu de (x1,y1)-(x2,y2) */
function codageCraie(c,x1,y1,x2,y2,n=1,coul=ME_MIL,lg=18){ const mx=(x1+x2)/2, my=(y1+y2)/2, L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L;
  c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*14; c.beginPath(); c.moveTo(mx+ux*o-uy*lg,my+uy*o+ux*lg); c.lineTo(mx+ux*o+uy*lg,my+uy*o-ux*lg); c.stroke(); } }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; centré sur sa forme finale */
function meProg(c,etapes,T,x,y,taille,coul){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
/* Une étiquette sur fond d'ardoise (lisible par-dessus un dessin) */
function etiqCraie(c,s,x,y,taille,coul,fond='#1f3b2c'){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24;
  c.fillStyle=fond; c.beginPath(); c.roundRect(x-w/2,y-taille*.62,w,taille*1.24,12); c.fill(); ecrire(c,s,x,y,taille,coul); }
/* Un polygone rempli (points [[x,y],…]) */
function polyCraie(c,pts,coul=QD_FIG,op=.3,lw=7){ c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath();
  c.globalAlpha=op; c.fillStyle=coul; c.fill(); c.globalAlpha=1; c.strokeStyle=coul; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); }

/* ── le quadrilatère (coordonnées de l'ardoise, y vers le bas) ── */
/* Sommets d'un rectangle w × h de centre (cx, cy), tourné de deg (sens trigonométrique à l'écran) : A en bas à gauche, puis sens inverse des aiguilles */
function qdRect(cx,cy,w,h,deg=0){ const a=deg*Math.PI/180, co=Math.cos(a), si=Math.sin(a);
  return [[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2,-h/2]].map(([x,y])=>[cx+x*co+y*si, cy-x*si+y*co]); }
const qdCarre=(cx,cy,s,deg=0)=>qdRect(cx,cy,s,s,deg);
/* Un losange de centre (cx, cy), demi-diagonales dx (horizontale) et dy (verticale) : A en bas, B à droite, C en haut, D à gauche */
function qdLosange(cx,cy,dx,dy,deg=0){ const a=deg*Math.PI/180, co=Math.cos(a), si=Math.sin(a);
  return [[0,dy],[dx,0],[0,-dy],[-dx,0]].map(([x,y])=>[cx+x*co+y*si, cy-x*si+y*co]); }
/* La figure tracée côté après côté de u = 0 à 1 (le contour seul) */
function qdTrace(c,pts,u=1,coul=QD_FIG,lw=7){ if(u<=0) return; const n=pts.length, k=Math.min(n,u*n);
  for(let i=0;i<Math.ceil(k);i++){ const [x1,y1]=pts[i], [x2,y2]=pts[(i+1)%n]; segCraie(c,x1,y1,x2,y2,Math.min(1,k-i),coul,lw); } }
/* La direction qui sort de la figure au sommet i (bissectrice extérieure, unitaire) */
function qdDehors(pts,i){ const n=pts.length, [x,y]=pts[i], [x0,y0]=pts[(i+n-1)%n], [x1,y1]=pts[(i+1)%n];
  let ux=x-x0, uy=y-y0, vx=x-x1, vy=y-y1; const nu=Math.hypot(ux,uy), nv=Math.hypot(vx,vy);
  let dx=ux/nu+vx/nv, dy=uy/nu+vy/nv, nd=Math.hypot(dx,dy);
  if(nd<1e-3){ const cx=pts.reduce((s,p)=>s+p[0],0)/n, cy=pts.reduce((s,p)=>s+p[1],0)/n; dx=x-cx; dy=y-cy; nd=Math.hypot(dx,dy); }
  return [dx/nd,dy/nd]; }
/* Les lettres AUTOUR de la figure, chacune dehors sur la bissectrice extérieure (jamais sur un trait ni un codage) */
function qdNoms(c,pts,noms='ABCD',taille=50,coul=CRAIE.blanc,ecart=40){ [...noms].forEach((s,i)=>{ if(s===' ') return;
  const [dx,dy]=qdDehors(pts,i); ecrire(c,s,pts[i][0]+dx*ecart,pts[i][1]+dy*ecart,taille,coul); }); }
/* Les petits carrés d'angle droit aux sommets demandés */
function qdCoins(c,pts,coins=[0,1,2,3],s=30,coul=QD_DROIT){ const n=pts.length;
  for(const i of coins){ const [x,y]=pts[i], [x0,y0]=pts[(i+n-1)%n], [x1,y1]=pts[(i+1)%n]; angleDroitCraie(c,x,y,x0-x,y0-y,x1-x,y1-y,s,coul); } }
/* Le codage des côtés : ns[i] traits sur le côté i (de pts[i] à pts[i+1]) ; 2 traits en jaune, sinon vert */
function qdCotes(c,pts,ns,coul=null){ const n=pts.length; ns.forEach((k,i)=>{ if(!k) return; const [x1,y1]=pts[i], [x2,y2]=pts[(i+1)%n];
  codageCraie(c,x1,y1,x2,y2,k,coul||(k===2?QD_COTE2:QD_COTE)); }); }
/* Le signe « parallèle » : n chevrons au milieu de [ab], dans le sens a → b */
function qdChevrons(c,x1,y1,x2,y2,n=1,coul=QD_PARA,t=16){ const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, mx=(x1+x2)/2, my=(y1+y2)/2;
  c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*16, qx=mx+ux*o, qy=my+uy*o; c.beginPath();
    c.moveTo(qx-ux*t-uy*t*.8,qy-uy*t+ux*t*.8); c.lineTo(qx,qy); c.lineTo(qx-ux*t+uy*t*.8,qy-uy*t-ux*t*.8); c.stroke(); } }
/* Une diagonale en pointillé, tracée de u = 0 à 1 */
function qdDiag(c,a,b,u=1,coul=QD_DIAG,lw=6){ c.save(); c.setLineDash([18,12]); segCraie(c,a[0],a[1],b[0],b[1],u,coul,lw); c.restore(); }
/* Une longueur posée À CÔTÉ du côté [ab], du côté opposé au centre de la figure (jamais dessus) */
function qdLongueur(c,pts,i,s,taille=44,coul=CRAIE.blanc,ecart=38){ const n=pts.length, [x1,y1]=pts[i], [x2,y2]=pts[(i+1)%n];
  const cx=pts.reduce((t,p)=>t+p[0],0)/n, cy=pts.reduce((t,p)=>t+p[1],0)/n, mx=(x1+x2)/2, my=(y1+y2)/2, L=Math.hypot(x2-x1,y2-y1);
  let nx=-(y2-y1)/L, ny=(x2-x1)/L; if((mx-cx)*nx+(my-cy)*ny<0){ nx=-nx; ny=-ny; }
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width, d=(w*Math.abs(nx)+taille*Math.abs(ny))/2+ecart*.5;
  etiqCraie(c,s,mx+nx*d,my+ny*d,taille,coul); }
/* Une équerre (triangle rectangle gris) : sommet de l'angle droit en (x, y), côtés le long de (ux, uy) et (vx, vy) */
function qdEquerre(c,x,y,ux,uy,vx,vy,s=150){ const nu=Math.hypot(ux,uy), nv=Math.hypot(vx,vy); ux/=nu; uy/=nu; vx/=nv; vy/=nv;
  c.globalAlpha=.85; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+ux*s,y+uy*s); c.lineTo(x+vx*s*.7,y+vy*s*.7); c.closePath(); c.fill(); c.stroke();
  c.globalAlpha=1; c.fillStyle='#1f3b2c'; c.beginPath(); c.moveTo(x+ux*s*.28+vx*s*.12,y+uy*s*.28+vy*s*.12); c.lineTo(x+ux*s*.62+vx*s*.12,y+uy*s*.62+vy*s*.12); c.lineTo(x+ux*s*.28+vx*s*.36,y+uy*s*.28+vy*s*.36); c.closePath(); c.fill(); }
/* Une règle graduée posée le long de [ab], décalée de dec vers la gauche du sens a → b */
function qdRegle(c,x1,y1,x2,y2,dec=30,ep=40){ const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, nx=uy, ny=-ux;
  const ax=x1-ux*20+nx*dec, ay=y1-uy*20+ny*dec; c.fillStyle='#fff3bf'; c.strokeStyle='#a16207'; c.lineWidth=3; c.beginPath();
  c.moveTo(ax,ay); c.lineTo(ax+ux*(L+40),ay+uy*(L+40)); c.lineTo(ax+ux*(L+40)+nx*ep,ay+uy*(L+40)+ny*ep); c.lineTo(ax+nx*ep,ay+ny*ep); c.closePath(); c.fill(); c.stroke();
  c.lineWidth=2; for(let d=20;d<L+40;d+=20){ const g=(d-20)%100===0?ep*.55:ep*.3; c.beginPath(); c.moveTo(ax+ux*d,ay+uy*d); c.lineTo(ax+ux*d+nx*g,ay+uy*d+ny*g); c.stroke(); } }
/* ⛔⛔ Contrôle : chaque coin codé droit l'est (1°), deux côtés au même nombre de traits ont la même longueur (2 %) */
function qdVerifier(pts,droits=[],cotes=[],nom=''){ const n=pts.length; let ok=true;
  for(const i of droits){ const [x,y]=pts[i], [x0,y0]=pts[(i+n-1)%n], [x1,y1]=pts[(i+1)%n];
    const a=Math.acos(((x0-x)*(x1-x)+(y0-y)*(y1-y))/Math.hypot(x0-x,y0-y)/Math.hypot(x1-x,y1-y))*180/Math.PI;
    if(Math.abs(a-90)>1){ console.error('CODAGE FAUX',nom,'coin',i,a.toFixed(1)); ok=false; } }
  const L=pts.map((p,i)=>Math.hypot(pts[(i+1)%n][0]-p[0],pts[(i+1)%n][1]-p[1]));
  for(const k of new Set(cotes.filter(Boolean))){ const ls=L.filter((_,i)=>cotes[i]===k); if(Math.max(...ls)>Math.min(...ls)*1.02){ console.error('CODAGE FAUX',nom,'côtés',k,ls); ok=false; } }
  return ok; }
/* La figure complète : contour plein, codages vérifiés, lettres autour */
function qdFigure(c,pts,{noms='ABCD',droits=[],cotes=[0,0,0,0],coul=QD_FIG,op=.3,taille=50,nom=''}={}){
  qdVerifier(pts,droits,cotes,nom||noms); polyCraie(c,pts,coul,op); qdCoins(c,pts,droits); qdCotes(c,pts,cotes); if(noms) qdNoms(c,pts,noms,taille); }
