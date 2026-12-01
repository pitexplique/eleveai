/* Dessins communs aux films Ti Margo « margo-fra-ce1 » (fractions du CE1, lot 2 de la fin du CE1, 01/12/2026). Relu en dernier, après margo-dessins-ce1-calcul.js.
   ⛔ Une seule session écrit ici : la mère de la série. Un dessin qui manque à un film : fonction LOCALE dans le film.
   Règles (SCRIPTS-ti-margo-ce1-fractions.md) : une fraction s'écrit EMPILÉE (jamais « 3/4 ») ; les parts sont nettement ÉGALES, traits de coupe bien visibles,
   parts prises coloriées. z = zoom d'apparition (0 → rien) ; lueur 0 → 1. */

/* Une fraction EMPILÉE : (x, y) = le centre de la barre ; taille = hauteur d'un chiffre. num ou den à null → case vide (on écrit l'autre plus tard).
   coulNum / coulDen : couleurs du haut et du bas (pour « le numérateur », « le dénominateur ») ; renvoie la demi-largeur. */
function fractionE(c,num,den,x,y,taille=90,{coul=CRAIE.blanc,coulNum=null,coulDen=null,z=1,lueur=0,barre=null}={}){ if(z<=0) return 0;
  const k=Math.min(1.15,z), t=taille*k, larg=Math.max(String(num??'').length,String(den??'').length,1)*t*.62+t*.3;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-larg/2-t*.2,y-t*1.25,larg+t*.4,t*2.5,t*.3); c.fill(); }
  if(num!=null) ecrire(c,String(num),x,y-t*.6,t,coulNum||coul);
  if(den!=null) ecrire(c,String(den),x,y+t*.66,t,coulDen||coul);
  c.strokeStyle=barre||coul; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-larg/2,y); c.lineTo(x+larg/2,y); c.stroke();
  return larg/2; }

/* Un DISQUE partagé en n parts égales (pizza, gâteau, galette, tarte, crêpe) : (x, y) = le centre, r = le rayon.
   pris = nombre de parts coloriées (à partir du haut, dans le sens des aiguilles) ou fonction i → 0..1 (lueur de remplissage progressive) ;
   inegal = [angles en degrés] : découpe PAS ÉGALE (le piège), à la place des n parts ; ecarte(i) → décale la part i vers l'extérieur (on la sert). */
function disquePartsE(c,x,y,r,n,pris=0,{fond='#ffe8a3',bord='#c97a1d',coul='#ff8787',z=1,lueur=0,inegal=null,ecarte=()=>0,garniture=null}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), R=r*k, A=inegal?inegal.map(d=>d*Math.PI/180):Array.from({length:n},(_,i)=>2*Math.PI/n);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.arc(x,y,R*1.18,0,7); c.fill(); }
  let a0=-Math.PI/2;
  A.forEach((da,i)=>{ const p=typeof pris==='function'?pris(i):(i<pris?1:0), e=ecarte(i)*R*.18, am=a0+da/2, cx=x+Math.cos(am)*e, cy=y+Math.sin(am)*e;
    c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); c.fillStyle=fond; c.fill();
    if(p>0){ c.globalAlpha=Math.min(1,p); c.fillStyle=coul; c.fill(); c.globalAlpha=1; }
    if(garniture) garniture(c,cx,cy,R,a0,da,i);
    c.strokeStyle=bord; c.lineWidth=Math.max(4,R*.045); c.lineJoin='round'; c.stroke(); a0+=da; }); }

/* Un RECTANGLE partagé en n bandes égales (baguette, planche, mur, ruban, drapeau, bouteille) : (x, y) = le centre, w × h ;
   vertical = true → bandes empilées (de bas en haut, comme une bouteille qui se remplit) ; sinon côte à côte, de gauche à droite.
   pris : nombre de bandes coloriées, ou fonction i → 0..1 ; inegal = [proportions] → découpe PAS ÉGALE (le piège). */
function bandePartsE(c,x,y,w,h,n,pris=0,{fond='#fff4e6',bord='#7a4a1d',coul='#74c0fc',z=1,lueur=0,vertical=false,inegal=null,rayon=10}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), W=w*k, H=h*k, L=vertical?H:W, P=inegal?inegal.map(q=>q/inegal.reduce((s,v)=>s+v,0)*L):Array.from({length:n},()=>L/n);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-W/2-14,y-H/2-14,W+28,H+28,rayon+10); c.fill(); }
  c.fillStyle=fond; c.beginPath(); c.roundRect(x-W/2,y-H/2,W,H,rayon); c.fill();
  c.save(); c.beginPath(); c.roundRect(x-W/2,y-H/2,W,H,rayon); c.clip(); let s=0;
  P.forEach((l,i)=>{ const p=typeof pris==='function'?pris(i):(i<pris?1:0);
    if(p>0){ c.globalAlpha=Math.min(1,p); c.fillStyle=coul; if(vertical) c.fillRect(x-W/2,y+H/2-s-l,W,l); else c.fillRect(x-W/2+s,y-H/2,l,H); c.globalAlpha=1; }
    s+=l; }); c.restore();
  c.strokeStyle=bord; c.lineWidth=Math.max(4,Math.min(W,H)*.04); c.beginPath(); s=0;
  P.slice(0,-1).forEach(l=>{ s+=l; if(vertical){ c.moveTo(x-W/2,y+H/2-s); c.lineTo(x+W/2,y+H/2-s); } else { c.moveTo(x-W/2+s,y-H/2); c.lineTo(x-W/2+s,y+H/2); } }); c.stroke();
  c.beginPath(); c.roundRect(x-W/2,y-H/2,W,H,rayon); c.stroke(); }

/* Une GRILLE partagée en cols × rangs cases égales (tablette de chocolat, fenêtre, potager, jeu) : (x, y) = le centre, w × h ;
   pris : nombre de cases coloriées (ligne par ligne, depuis le haut à gauche), ou fonction i → 0..1. */
function grillePartsE(c,x,y,w,h,cols,rangs,pris=0,{fond='#8d5524',bord='#4a2a0f',coul='#ffd8a8',z=1,lueur=0,rayon=8,jeu=6}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), W=w*k, H=h*k, cw=W/cols, ch=H/rangs;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-W/2-14,y-H/2-14,W+28,H+28,rayon+10); c.fill(); }
  for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ const n=j*cols+i, p=typeof pris==='function'?pris(n):(n<pris?1:0), cx=x-W/2+i*cw, cy=y-H/2+j*ch;
    c.fillStyle=fond; c.beginPath(); c.roundRect(cx+jeu/2,cy+jeu/2,cw-jeu,ch-jeu,rayon); c.fill();
    if(p>0){ c.globalAlpha=Math.min(1,p); c.fillStyle=coul; c.fill(); c.globalAlpha=1; }
    c.strokeStyle=bord; c.lineWidth=4; c.stroke(); } }
