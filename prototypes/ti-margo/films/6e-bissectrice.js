/* ============================================================
   Série Bissectrice 6e (série « 6e fin », lot 2, 01/12/2026) : les 4 shorts en dessin animé (ceinture blanche).
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-bissectrice-<épisode>.js (definition, construire, probleme, defi).
   ⛔ un dessin propre à un film va dans le fichier du film, pas ici.
   Code couleur des paysages (manim/scripts/6e/bissectrice_6e_commun.py) : côtés bleus, sommet rouge, bissectrice
   verte ; deux angles ÉGAUX en cyan, deux angles DIFFÉRENTS orange et rose.
   La série jumelle 6e-angle-relations (films/6e-angle-relations.js) a sa COPIE de ces outils (page.html ne charge
   qu'une série) : une correction ici se reporte là-bas.
   ============================================================ */
const BI_COTE='#74c0fc', BI_SOMMET='#ff6b6b', BI_BISSEC='#8ce99a', BI_EGAL='#66d9e8', BI_A1='#ffa94d', BI_A2='#f783ac';

/* 26/11, Frédéric : la fin des shorts comme celle des paysages (recopie de finShortCercle, films/6e-cercle.js) */
/* (relecture HD 02/12) Dans la légende et la carte de question, un nombre ne se sépare jamais de ce qui le suit
   (« 50 degrés », « 90 ÷ 2 = 45 ») : l'espace après un nombre ou un signe devient insécable. Local à cette série. */
function biInsecables(){ const re=/^(\d+([,.]\d+)?°?|[÷×+−=]) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+'\u00a0'; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }
function finShortBi(){ biInsecables(); const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
/* t4 = l'instant de « ou », t5 = celui du second « éleveai » */
function majFinBi(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }

/* Un point à distance r de (x, y), direction d (degrés, sens maths : 0 = droite, 90 = haut) */
const biPt=(x,y,d,r)=>[x+r*Math.cos(d*Math.PI/180), y-r*Math.sin(d*Math.PI/180)];
/* Une demi-droite (un côté) tracée de u = 0 à 1 */
function biDemi(c,x,y,d,L,u=1,coul=BI_COTE,lw=10){ if(u<=0) return; u=Math.min(1,u); const [bx,by]=biPt(x,y,d,L*u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(bx,by); c.stroke(); }
/* La surface d'un angle, de d1 à d2 (degrés), rayon r */
function biSecteur(c,x,y,d1,d2,r,coul,op=.38){ const a1=Math.min(d1,d2), a2=Math.max(d1,d2);
  c.save(); c.globalAlpha=op; c.fillStyle=coul; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,-a1*Math.PI/180,-a2*Math.PI/180,true); c.closePath(); c.fill(); c.restore();
  c.strokeStyle=coul; c.lineWidth=7; c.beginPath(); c.arc(x,y,r,-a1*Math.PI/180,-a2*Math.PI/180,true); c.stroke(); }
/* Le codage « / » au milieu de l'arc (n traits) : deux angles de même codage sont égaux */
function biCodage(c,x,y,d1,d2,r,n=1,coul='#fff'){ const m=(d1+d2)/2; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round';
  for(let k=0;k<n;k++){ const dm=m+(k-(n-1)/2)*6, [px,py]=biPt(x,y,dm,r), [ax,ay]=biPt(px,py,dm,-14), [bx,by]=biPt(px,py,dm,14);
    c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke(); } }
/* L'étiquette d'une mesure sur le milieu de l'angle, à r du sommet, sur un fond sombre */
function biEtiq(c,txt,x,y,d1,d2,r,taille=54,coul='#fff'){ const [px,py]=biPt(x,y,(d1+d2)/2,r);
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  c.fillStyle='rgba(11,17,32,.82)'; c.beginPath(); c.roundRect(px-w/2-10,py-taille*.58,w+20,taille*1.15,10); c.fill();
  ecrire(c,txt,px-w/2,py,taille,coul,'left'); }
/* Le sommet : un point rouge (et sa lettre) */
function biSommet(c,x,y,nom='',dx=-34,dy=40){ c.fillStyle=BI_SOMMET; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); if(nom) ecrire(c,nom,x+dx,y+dy,48,BI_SOMMET); }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; centré sur sa forme finale */
function biProg(c,etapes,T,x,y,taille,coul){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
/* Un rapporteur posé sur le sommet (x, y), le 0 sur la direction d0 ; graduations tous les 10° */
function biRapporteur(c,x,y,d0,r=230,op=1){ c.save(); c.globalAlpha=op;
  c.fillStyle='rgba(208,235,255,.22)'; c.strokeStyle='#d0ebff'; c.lineWidth=4; c.beginPath();
  c.arc(x,y,r,-d0*Math.PI/180,-(d0+180)*Math.PI/180,true); c.closePath(); c.fill(); c.stroke();
  for(let a=0;a<=180;a+=10){ const [ax,ay]=biPt(x,y,d0+a,r), [bx,by]=biPt(x,y,d0+a,r-(a%30?18:32)); c.lineWidth=a%30?2:4;
    c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke(); }
  c.restore(); }
/* Une part de tarte (un secteur) : la pâte, la crème, des fraises — angle de d1 à d2, rayon r */
function biTarte(c,x,y,d1,d2,r){ const a1=-d1*Math.PI/180, a2=-d2*Math.PI/180;
  c.fillStyle='#d9480f'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a1,a2,true); c.closePath(); c.fill();
  c.fillStyle='#ffe8cc'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.88,a1,a2,true); c.closePath(); c.fill();
  const n=Math.max(1,Math.round((d2-d1)/18)); for(let k=0;k<n;k++){ const d=d1+(k+.5)*(d2-d1)/n, [fx,fy]=biPt(x,y,d,r*.74);  /* (relecture HD 02/12 : .62 → .74, hors des étiquettes) */
    c.fillStyle='#e03131'; c.beginPath(); c.arc(fx,fy,r*.075,0,7); c.fill(); } }
