/* ============================================================
   Série Symétrie axiale 6e — les PAYSAGES « TRACER le symétrique » en dessin animé (1920 × 1080), 10/12/2026.
   Voix validées par Frédéric (« Go, lance-les ») : manim/voix/6e-symetrie-<ep>.json, WAV public/sons/6e-symetrie-<ep>/ (14 clés).
   Épisodes : 07 quadrillage (Soline, carreleuse, ceinture verte), 08 equerre-compas (Elio, menuisier, ceinture bleue).
   Relit (XHR + <script> en ligne, comme 6e-quadri-paysage.js) :
     · films/6e-quadri-paysage.js : le socle filmQuadriP (14 clés, 8 s de compte à rebours, figure à GAUCHE pendant une question),
       qdPerso, les bandeaux piège / défi, qdEquerre, qdRegle (il relit lui-même ce2-suite-paysage.js et 6e-quadri.js) ;
     · films/6e-symetrie.js : le code couleur SY_* et les outils de craie (arcCraie, compasCraie, axeCraie, symX, plieX…).
   ⚠ 6e-quadri.js et 6e-symetrie.js déclarent tous deux « const borne01 » et « const ME_SEG… » : on retire ces deux lignes
   du texte de 6e-symetrie.js avant de l'injecter (mêmes valeurs ; ME_MED, propre à la symétrie, est gardé).
   Aucun des fichiers relus n'est modifié. Un dessin propre à un film va dans le fichier du film.
   ============================================================ */
(function(){
  const lire=f=>{ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send(); return x.responseText; };
  const injecter=t=>{ const s=document.createElement('script'); s.textContent=t; document.head.append(s); };
  injecter(lire('films/6e-quadri-paysage.js'));
  let sy=lire('films/6e-symetrie.js');
  sy=sy.replace(/^const ME_SEG=.*$/m,'const ME_MED=SY_AXE;').replace(/^const borne01=.*$/m,'');
  injecter(sy);
})();

/* Un fragment dit où un point « prime » est écrit A′ (« A prime » dit) : d = dit(clip) ; syPh(d,'On pose A′.') */
function syPh(d,txt){ const ws=txt.split(' '), re=/^([A-Z])[′'’]([,.:;?!]*)$/, n=[];
  const sp=ws.map(w=>{ const m=w.match(re); if(m){ n.push(2); return m[1]+' prime'+m[2]; } n.push(1); return w; }).join(' ');
  const r=d(sp), tm=[]; let i=0; for(const k of n){ tm.push(r[3][i]); i+=k; } return [r[0],r[1],txt,tm]; }

/* Le quadrillage du cahier (ou du sol de la salle de bain) : lignes tous les U px, de (x0, y0) à (x1, y1) */
function syGrille(c,x0,y0,x1,y1,U=50,coul='#a5d8ff',op=.28,lw=2){ c.save(); c.globalAlpha=op; c.strokeStyle=coul; c.lineWidth=lw; c.beginPath();
  for(let x=x0;x<=x1+.5;x+=U){ c.moveTo(x,y0); c.lineTo(x,y1); } for(let y=y0;y<=y1+.5;y+=U){ c.moveTo(x0,y); c.lineTo(x1,y); } c.stroke(); c.restore(); }

/* Compter n pas de longueur U à partir de p, dans la direction (dx, dy) (unitaire à l'écran) : à chaque pas, un trait vert
   épais et son numéro (1, 2, 3…) posé du côté (nx, ny) ; le k-ième pas apparaît à t0 + k·pas. Rend le point d'arrivée. */
function syCompte(c,T,t0,p,[dx,dy],n,U,{pas=.3,coul=SY_EGAL,nums=true,dec=34,cote=null,taille=40,lw=9}={}){
  const [nx,ny]=cote||[dy,-dx]; let q=p;
  for(let k=0;k<n;k++){ const t=t0+k*pas; if(T<t) break; const u=borne01((T-t)/(pas*.9||.01));
    const a=[p[0]+dx*U*k,p[1]+dy*U*k], b=[a[0]+dx*U,a[1]+dy*U]; segCraie(c,...a,...b,u,coul,lw); q=b;
    if(nums&&u>=1) ecrire(c,String(k+1),(a[0]+b[0])/2+nx*dec,(a[1]+b[1])/2+ny*dec,taille,coul); }
  return q; }

/* Un point plein (la poignée, un sommet) : disque + lettre (dx, dy : place de la lettre) */
function syPoint(c,x,y,nom,coul,dx=0,dy=-46,r=11,taille=50){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  if(nom) ecrire(c,nom,x+dx,y+dy,taille,coul); }

/* Une flèche à la craie de a vers b (pointe en b) */
function syFleche(c,x1,y1,x2,y2,coul=CRAIE.blanc,lw=7,u=1){ if(u<=0) return; const x=x1+(x2-x1)*Math.min(1,u), y=y1+(y2-y1)*Math.min(1,u);
  segCraie(c,x1,y1,x,y,1,coul,lw); const a=Math.atan2(y-y1,x-x1), L=22;
  c.fillStyle=coul; c.beginPath(); c.moveTo(x+Math.cos(a)*6,y+Math.sin(a)*6); c.lineTo(x-Math.cos(a-.5)*L,y-Math.sin(a-.5)*L); c.lineTo(x-Math.cos(a+.5)*L,y-Math.sin(a+.5)*L); c.closePath(); c.fill(); }

/* Une croix rouge « faux » sur (x, y), tracée en 0,4 s à partir de tB */
function syFaux(c,T,tB,x,y,t=30){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=SY_FAUX; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x-t,y-t); c.lineTo(x-t+2*t*Math.min(1,u*2),y-t+2*t*Math.min(1,u*2));
  if(u>.5){ const v=(u-.5)*2; c.moveTo(x+t,y-t); c.lineTo(x+t-2*t*v,y-t+2*t*v); } c.stroke(); }

/* Barré LISIBLE (un trait fin au milieu du texte), comme chez PROPRIÉTÉS / FIGURE (lot 4) */
function syTexteBarre(c,T,tB,s,x,y,taille=56,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=SY_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }

/* Carte de question un peu plus petite (elle débordait en bas, relecture lot 4) */
function syCss(){ if(document.getElementById('sy-css')) return; const s=document.createElement('style'); s.id='sy-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }
