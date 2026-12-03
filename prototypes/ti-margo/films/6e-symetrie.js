/* ============================================================
   Série Symétrie axiale 6e (série « 6e fin », lot 3, 03/12/2026) : les 6 shorts en dessin animé (ceinture blanche).
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-symetrie-<épisode>.js :
   ⛔ un dessin propre à un film va dans le fichier du film, pas ici.
   Code couleur des paysages (manim/scripts/6e/symetrie_6e_commun.py) : la figure de départ bleue, son image orange,
   l'axe rose, la perpendiculaire en pointillé blanc, les distances égales vertes, le faux rouge.
   Outils de craie recopiés de films/6e-mediatrice.js (la page ne charge qu'un fichier de série).
   ============================================================ */
const SY_FIG='#74c0fc', SY_IMG='#ffa94d', SY_AXE='#f783ac', SY_EGAL='#8ce99a', SY_FAUX='#ff8787';
const ME_SEG='#ffd43b', ME_MED=SY_AXE, ME_MIL=SY_EGAL, ME_DROIT='#f8f9fa', ME_FAUX=SY_FAUX, ME_ARC='#74c0fc';

/* 26/11, Frédéric : la fin des shorts comme celle des paysages, « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 »
   (recopie de finShortMed, 6e-mediatrice.js) : nos deux lignes (f4c, f5c), posées au mot dit par majFinSym(T, m5(6), m5(9)). */
function finShortSym(){ syInsecables(); const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
function majFinSym(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }
/* Espace insécable après un nombre dans les légendes et la carte (« 4 centimètres » ne se coupe pas : relecture lot 2 ;
   recopie de biInsecables, 6e-bissectrice.js), appelé par finShortSym */
function syInsecables(){ const re=/^(\d+([,.]\d+)?°?|[÷×+−=]) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+' '; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }

const borne01=x=>Math.max(0,Math.min(1,x));
/* Un segment à la craie tracé de u = 0 à 1 */
function segCraie(c,x1,y1,x2,y2,u=1,coul=ME_SEG,lw=8){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); }
/* Un arc de cercle à la craie (angles à l'écran, en radians, sens anti-horaire), tracé de u = 0 à 1 */
function arcCraie(c,x,y,r,a0,a1,u=1,coul=ME_ARC,lw=7){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,-a0,-(a0+(a1-a0)*u),a1>a0); c.stroke(); }
/* Un point de géométrie : une croix et sa lettre (dx, dy : place de la lettre) */
function croixCraie(c,x,y,nom='',coul=CRAIE.blanc,dx=0,dy=48,t=13){ c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round';
  c.beginPath(); c.moveTo(x-t,y-t); c.lineTo(x+t,y+t); c.moveTo(x-t,y+t); c.lineTo(x+t,y-t); c.stroke(); if(nom) ecrire(c,nom,x+dx,y+dy,48,coul); }
/* Le carré de l'angle droit au sommet (x, y), entre les directions (ux, uy) et (vx, vy) à l'écran */
function angleDroitCraie(c,x,y,ux,uy,vx,vy,s=30,coul=ME_DROIT){ const nu=Math.hypot(ux,uy), nv=Math.hypot(vx,vy); ux*=s/nu; uy*=s/nu; vx*=s/nv; vy*=s/nv;
  c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x+ux,y+uy); c.lineTo(x+ux+vx,y+uy+vy); c.lineTo(x+vx,y+vy); c.stroke(); }
/* Le codage d'une moitié : n petits traits au milieu de (x1,y1)-(x2,y2) */
function codageCraie(c,x1,y1,x2,y2,n=1,coul=ME_MIL){ const mx=(x1+x2)/2, my=(y1+y2)/2, L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L;
  c.strokeStyle=coul; c.lineWidth=5; for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*12; c.beginPath(); c.moveTo(mx+ux*o-uy*16,my+uy*o+ux*16); c.lineTo(mx+ux*o+uy*16,my+uy*o-ux*16); c.stroke(); } }
/* Un compas (pointe en x, y ; mine à l'angle a (radians, écran anti-horaire), à la distance e ; tête au-dessus) */
function compasCraie(c,x,y,e,a=0,h=null){ h=h||Math.max(150,e*.9); const mx=x+e*Math.cos(a), my=y-e*Math.sin(a);
  const tx=(x+mx)/2, ty=Math.min(y,my)-h;
  c.strokeStyle='#495057'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(tx,ty); c.lineTo(x,y); c.moveTo(tx,ty); c.lineTo(mx,my-16); c.stroke();
  c.strokeStyle='#ffd43b'; c.lineWidth=15; c.beginPath(); c.moveTo(mx,my-16); c.lineTo(mx,my); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(tx,ty,13,0,7); c.fill(); c.fillRect(tx-7,ty-48,14,40); }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; centré sur sa forme finale */
function meProg(c,etapes,T,x,y,taille,coul){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
/* Une étiquette sur fond d'ardoise (lisible par-dessus un dessin) */
function etiqCraie(c,s,x,y,taille,coul,fond='#1f3b2c'){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24;
  c.fillStyle=fond; c.beginPath(); c.roundRect(x-w/2,y-taille*.62,w,taille*1.24,12); c.fill(); ecrire(c,s,x,y,taille,coul); }

/* L'axe de symétrie : une droite rose verticale (x), tracée de haut en bas de u = 0 à 1 ; en pointillé si pli */
function axeCraie(c,x,y0,y1,u=1,pli=false,coul=SY_AXE,lw=7){ if(u<=0) return; c.save(); if(pli) c.setLineDash([22,14]);
  segCraie(c,x,y0,x,y0+(y1-y0)*Math.min(1,u),1,coul,lw); c.restore(); }
/* Un polygone rempli (points [[x,y],…]) */
function polyCraie(c,pts,coul,op=.45,lw=6){ c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath();
  c.globalAlpha=op; c.fillStyle=coul; c.fill(); c.globalAlpha=1; c.strokeStyle=coul; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); }
/* L'image d'un point par l'axe vertical x = xa */
const symX=(p,xa)=>[2*xa-p[0],p[1]];
/* Le pliage vu de face : la figure (points) écrasée vers l'axe xa d'un facteur k (1 → −1) */
const plieX=(pts,xa,k)=>pts.map(([x,y])=>[xa+(x-xa)*k,y]);
