/* ============================================================
   Série Cercle 6e (série « 6e fin », lot 1, 30/11/2026) : les 6 shorts en dessin animé (ceinture blanche).
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-cercle-<épisode>.js :
   ⛔ un dessin propre à un film va dans le fichier du film, pas ici.
   Code couleur des paysages (manim/scripts/6e/cercle_6e_commun.py) : le cercle (le bord) orange,
   le disque bleu ciel, le rayon vert, le diamètre violet, le centre jaune.
   ============================================================ */
const CE_BORD='#ff922b', CE_DISQUE='rgba(116,192,252,.45)', CE_RAYON='#8ce99a', CE_DIAM='#d0bfff', CE_CENTRE='#ffd43b';

/* 26/11, Frédéric : la fin des shorts comme celle des paysages, « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 »,
   rien d'autre (écran de films/cp-duree-defi.js). short.js montre f4 et f5 à 3,33 s, mais la voix dit « ou sur YouTube »
   à 2,65 s et le second « éleveai » à 3,81 s : nos deux lignes à nous (f4c, f5c), posées au mot dit (majFinCercle). */
function finShortCercle(){ const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
/* t4 = l'instant de « ou », t5 = celui du second « éleveai » */
function majFinCercle(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }

/* Un cercle à la craie, tracé de u = 0 à 1 (départ à droite, sens trigonométrique à l'écran = anti-horaire) */
function arcCraie(c,x,y,r,u=1,coul=CE_BORD,lw=10,depart=0){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,-depart,-depart-u*Math.PI*2,true); c.stroke(); }
/* Un disque plein (la surface) */
function disqueCraie(c,x,y,r,coul=CE_DISQUE){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); }
/* Le centre : un point jaune et sa lettre */
function centreCraie(c,x,y,nom='O',coul=CE_CENTRE){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); if(nom) ecrire(c,nom,x-30,y+34,44,coul); }
/* Un segment à la craie tracé de u = 0 à 1 */
function segCraie(c,x1,y1,x2,y2,u=1,coul=CE_RAYON,lw=8){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); }
/* Un compas (pointe en x, y ; mine à l'angle a, à la distance e ; tête au-dessus) */
function compasCraie(c,x,y,e,a=0,h=null){ h=h||Math.max(150,e*.9); const mx=x+e*Math.cos(a), my=y-e*Math.sin(a);
  const tx=(x+mx)/2-Math.sin(a)*0, ty=Math.min(y,my)-h;
  c.strokeStyle='#495057'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(tx,ty); c.lineTo(x,y); c.moveTo(tx,ty); c.lineTo(mx,my-16); c.stroke();
  c.strokeStyle='#ffd43b'; c.lineWidth=15; c.beginPath(); c.moveTo(mx,my-16); c.lineTo(mx,my); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(tx,ty,13,0,7); c.fill(); c.fillRect(tx-7,ty-48,14,40); }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; centré sur sa forme finale */
function ceProg(c,etapes,T,x,y,taille,coul){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
