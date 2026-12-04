/* Dessins communs du LOT 5 de la fin du CE1 (repérage + droites, séries margo-rd-ce1[-paysage]), 04/12/2026.
   ⛔ Écrit par la mère du lot 5 seulement. Une fille qui a besoin d'autre chose l'écrit DANS son film, avec un suffixe propre à l'épisode.
   Toutes les fonctions prennent le contexte c en premier ; z (0 → 1) = apparition en zoom, u (0 → 1) = tracé progressif, lueur (0 → 1) = halo jaune. */

/* Petit halo jaune rond */
function halo_RD(c,x,y,r,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
const LETTRES_RD=['A','B','C','D','E','F','G','H'];

/* LE QUADRILLAGE. G = {x, y, s, cols, rows} : (x, y) = le coin HAUT GAUCHE, s = le côté d'une case (≥ 70 px conseillé).
   Colonnes A, B, C… écrites SOUS le quadrillage (lettres:true) ; lignes 1, 2, 3… écrites à GAUCHE, 1 EN BAS (nombres:true).
   Options : fond, trait (couleur des traits), lw ; cases:{'C2':{coul,u}} (case coloriée, u = 0 → 1) ; colonne:{i, u} / ligne:{j, u} (bande éclairée,
   i = 0 pour A, j = 1 pour la ligne du bas) ; lueurLettre:{i:u}, lueurNombre:{j:u} ; noeuds:[[i,j,u]] (point rouge sur le nœud i, j : i de 0 à cols
   de gauche à droite, j de 0 à rows de BAS en haut) ; z ; taille (des lettres, défaut 0,5 s).
   Renvoie {caseXY(i,j) → [x,y] centre de la case colonne i (0 = A), ligne j (1 = en bas) ; noeudXY(i,j) → [x,y] ; nom(i,j) → 'C2'}. */
function quadrillageRD(c,G,{fond='#fffdf5',trait='#495057',lw=3,lettres=true,nombres=true,cases={},colonne=null,ligne=null,
  lueurLettre={},lueurNombre={},noeuds=[],z=1,taille=null}={}){
  const {x,y,s,cols,rows}=G, W=cols*s, H=rows*s;
  const caseXY=(i,j)=>[x+(i+.5)*s,y+(rows-j+.5)*s], noeudXY=(i,j)=>[x+i*s,y+(rows-j)*s], nom=(i,j)=>LETTRES_RD[i]+j;
  const R={caseXY,noeudXY,nom}; if(z<=0) return R;
  const k=Math.min(1.08,z), cx=x+W/2, cy=y+H/2, t=taille||Math.round(s*.5);
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+8,y+8,W,H);
  c.fillStyle=fond; c.fillRect(x,y,W,H);
  for(const [n,v] of Object.entries(cases)){ const i=LETTRES_RD.indexOf(n[0]), j=+n.slice(1), u=Math.min(1,v.u??1); if(i<0||u<=0) continue;
    const [a,b]=caseXY(i,j); c.fillStyle=v.coul||'#ffd43b'; c.globalAlpha=u; c.fillRect(a-s/2+2,b-s/2+2,s-4,s-4); c.globalAlpha=1; }
  if(colonne&&colonne.u>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,colonne.u)})`; c.fillRect(x+colonne.i*s,y,s,H); }
  if(ligne&&ligne.u>0){ c.fillStyle=`rgba(116,192,252,${.45*Math.min(1,ligne.u)})`; c.fillRect(x,y+(rows-ligne.j)*s,W,s); }
  c.strokeStyle=trait; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+H); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+W,y+j*s); c.stroke(); }
  c.textAlign='center'; c.textBaseline='middle';
  if(lettres) for(let i=0;i<cols;i++){ const l=Math.min(1,lueurLettre[i]||0), px=x+(i+.5)*s, py=y+H+t*.95; halo_RD(c,px,py,t*.85,l);
    c.font=`900 ${Math.round(t*(1+.25*l))}px "Segoe UI"`; c.fillStyle=l>.5?'#c92a2a':'#1864ab'; c.fillText(LETTRES_RD[i],px,py); }
  if(nombres) for(let j=1;j<=rows;j++){ const l=Math.min(1,lueurNombre[j]||0), px=x-t*.95, py=y+(rows-j+.5)*s; halo_RD(c,px,py,t*.85,l);
    c.font=`900 ${Math.round(t*(1+.25*l))}px "Segoe UI"`; c.fillStyle=l>.5?'#c92a2a':'#2b8a3e'; c.fillText(String(j),px,py); }
  for(const [i,j,u] of noeuds){ if(!(u>0)) continue; const [a,b]=noeudXY(i,j); halo_RD(c,a,b,s*.32,u); c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=4;
    c.beginPath(); c.arc(a,b,s*.13*Math.min(1.2,u),0,7); c.fill(); c.stroke(); }
  c.restore(); return R; }

/* UNE FLÈCHE droite, tracée de (x1, y1) vers (x2, y2) au fil de u ; la pointe paraît au bout */
function flecheRD(c,x1,y1,x2,y2,{u=1,coul='#e8590c',lw=10}={}){ if(u<=0) return; u=Math.min(1,u);
  const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X-Math.cos(a)*p*.6,Y-Math.sin(a)*p*.6); c.stroke();
  c.beginPath(); c.moveTo(X,Y); c.lineTo(X-p*Math.cos(a-.45),Y-p*Math.sin(a-.45)); c.lineTo(X-p*Math.cos(a+.45),Y-p*Math.sin(a+.45)); c.closePath(); c.fill(); }

/* UNE CARTE FLÈCHE (codage d'un déplacement) : (x, y) = le centre, s = le côté, dir = 'd' | 'g' | 'h' | 'b' ; nb (optionnel) = « 3 » écrit à côté */
function carteFlecheRD(c,x,y,s,dir,{z=1,lueur=0,coul='#1c7ed6',nb=null}={}){ if(z<=0) return; s*=Math.min(1.1,z); halo_RD(c,x,y,s*.85,lueur);
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(x-s/2+5,y-s/2+6,s,s,s*.16); c.fill();
  c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=Math.max(3,s*.06); c.beginPath(); c.roundRect(x-s/2,y-s/2,s,s,s*.16); c.fill(); c.stroke();
  const a={d:0,g:Math.PI,h:-Math.PI/2,b:Math.PI/2}[dir]??0, L=s*.32;
  flecheRD(c,x-Math.cos(a)*L,y-Math.sin(a)*L,x+Math.cos(a)*L,y+Math.sin(a)*L,{coul,lw:s*.1});
  if(nb!=null){ c.font=`900 ${Math.round(s*.5)}px "Segoe UI"`; c.fillStyle='#212529'; c.textAlign='left'; c.textBaseline='middle'; c.fillText(String(nb),x+s*.62,y+2); } }

/* UN POINT en croix (comme au CE1), avec son nom (A, B…) ; place du nom : cote = [dx, dy] en fractions de r (défaut au-dessus à droite) */
function pointRD(c,x,y,{nom=null,r=16,coul='#212529',lueur=0,z=1,cote=[1.3,-1.4],taille=44,coulNom='#c92a2a'}={}){ if(z<=0) return; r*=Math.min(1.2,z);
  halo_RD(c,x,y,r*2.4,lueur); c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.32); c.lineCap='round';
  c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.font=`900 ${taille}px "Segoe UI"`; c.fillStyle=coulNom; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,x+cote[0]*r+taille*.2,y+cote[1]*r); } }

/* UN SEGMENT de (x1, y1) à (x2, y2), tracé au fil de u ; bouts:true = petits traits nets aux extrémités ;
   droite:true = c'est une DROITE : le trait dépasse de « deb » px de chaque côté et finit par « … » (elle continue) ; lueur éclaire le trait. */
function segmentRD(c,x1,y1,x2,y2,{u=1,coul='#212529',lw=7,bouts=true,droite=false,deb=120,lueur=0}={}){ if(u<=0) return; u=Math.min(1,u);
  const L=Math.hypot(x2-x1,y2-y1)||1, ux=(x2-x1)/L, uy=(y2-y1)/L;
  let a=[x1,y1], b=[x2,y2]; if(droite){ a=[x1-ux*deb,y1-uy*deb]; b=[x2+ux*deb,y2+uy*deb]; }
  const B=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw+18; c.lineCap='round'; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(B[0],B[1]); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(B[0],B[1]); c.stroke();
  if(bouts&&!droite){ const t=lw*2.2; for(const [p,v] of [[[x1,y1],1],[[x2,y2],u>=1?1:0]]){ if(!v) continue;
    c.beginPath(); c.moveTo(p[0]-uy*t,p[1]+ux*t); c.lineTo(p[0]+uy*t,p[1]-ux*t); c.stroke(); } }
  if(droite&&u>=1){ c.fillStyle=coul; for(const [p,sg] of [[a,-1],[b,1]]) for(let k=1;k<=3;k++){ c.beginPath(); c.arc(p[0]+sg*ux*k*lw*2.4,p[1]+sg*uy*k*lw*2.4,lw*.55,0,7); c.fill(); } } }

/* UNE RÈGLE GRADUÉE posée à plat (horizontale) : x0 = la position du 0, yH = le haut de la règle (le bord qui trace), pas = 1 cm en px ;
   n = nombre de cm ; avant = la marge AVANT le 0 (le « bout » de la règle, px) ; lueurs:{9:u} fait briller une graduation ; bord (0 → 1) éclaire le bord qui trace.
   C'est regleME du lot 3 avec un bout réglable. Renvoie x(cm) → l'abscisse d'une graduation. */
function regleRD(c,x0,yH,pas,{n=10,avant=null,z=1,lueurs={},nombres=null,bord=0,cases=[],fond='#ffe8a3'}={}){
  const X=v=>x0+v*pas; if(z<=0) return X; const h=pas*1.45, m=avant??pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+m+pas*.6,h,12); c.fill();
  c.fillStyle=fond; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+m+pas*.6,h,12); c.fill(); c.stroke();
  for(const [a,b,u] of cases){ const w=(b-a)*pas*Math.max(0,Math.min(1,u??1)); if(w>0){ c.fillStyle='rgba(255,212,59,.55)'; c.fillRect(X(a),yH+3,w,h-6); } }
  if(bord>0){ c.strokeStyle=`rgba(255,212,59,${Math.min(1,bord)})`; c.lineWidth=9; c.beginPath(); c.moveTo(x0-m,yH); c.lineTo(X(n)+pas*.6,yH); c.stroke(); }
  c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let i=0;i<=n*2;i++){ const x=x0+i*pas/2, L=i%2===0?pas*.5:pas*.28; c.lineWidth=i%2===0?4:2.5; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
  for(let i=0;i<=n;i++){ const vis=nombres?nombres(i):1; if(vis<=0) continue; const x=X(i), y=yH+pas*.98, l=Math.min(1,lueurs[i]||0);
    halo_RD(c,x,y,pas*.42,l*.9); c.save(); c.translate(x,y); const s=Math.min(1.2,vis)*(1+.22*l); c.scale(s,s);
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.5)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
  c.restore(); return X; }

/* LES CUBES (assemblages) en petite perspective : un cube = [colonne, étage, couleur] (étage 0 = en bas), dessinés de bas en haut, de gauche à droite.
   (x0, yBas) = le coin bas gauche du premier cube ; s = le côté ; lueurs[k] éclaire le cube k (dans l'ordre du tableau) ; vis[k] (0 → 1) le fait apparaître
   (en tombant doucement) ; manque:[[col,étage]] dessine une place VIDE en pointillés (le trou d'une construction fausse). */
function cubesRD(c,x0,yBas,s,cubes,{lueurs=[],vis=[],manque=[],z=1}={}){ if(z<=0) return; const k=Math.min(1.06,z), d=s*.3;
  c.save(); c.translate(x0,yBas); c.scale(k,k);
  const sombre=(h,f)=>{ const n=parseInt(h.slice(1),16); return `rgb(${(n>>16)*f|0},${((n>>8)&255)*f|0},${(n&255)*f|0})`; };
  for(const [co,et] of manque){ c.setLineDash([10,8]); c.strokeStyle='rgba(73,80,87,.8)'; c.lineWidth=3; c.strokeRect(co*s,-(et+1)*s,s,s); c.setLineDash([]); }
  cubes.map((q,i)=>[q,i]).sort(([p],[q])=>p[1]-q[1]||p[0]-q[0]).forEach(([[co,et,coul],i])=>{ const v=vis[i]??1; if(v<=0) return;
    const x=co*s, y=-et*s-(1-Math.min(1,v))*s*1.2; c.globalAlpha=Math.min(1,v*1.5);
    if((lueurs[i]||0)>0) halo_RD(c,x+s/2,y-s/2,s*.95,lueurs[i]);
    c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.55)'; c.lineJoin='round';
    c.fillStyle=sombre(coul,.72); c.beginPath(); c.moveTo(x+s,y); c.lineTo(x+s+d,y-d); c.lineTo(x+s+d,y-s-d); c.lineTo(x+s,y-s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(x,y-s); c.lineTo(x+d,y-s-d); c.lineTo(x+s+d,y-s-d); c.lineTo(x+s,y-s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fill(); c.fillStyle=coul; c.fillRect(x,y-s,s,s); c.strokeRect(x,y-s,s,s); c.globalAlpha=1; });
  c.restore(); }
