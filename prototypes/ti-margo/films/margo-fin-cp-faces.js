/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 16 : « La boîte à chaussures » (micro cp_solide_faces), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-faces-short.json.
   Je peins ma boîte à chaussures, une couleur par face. Combien de couleurs ? Bonne réponse C (6) :
   dessus, dessous, devant, derrière, les deux bouts. Commentaire : les faces d'un cube, carrés ou triangles ? Ceinture blanche.
   ============================================================ */

/* ---- Les figures planes du paquet « figures et données » (fin du CP, suffixe Fg : recopiées d'un film à l'autre) ----
   sommetsFg(type, x, y, s, a) : les sommets d'un carré (côté s), d'un rectangle (s × 0,6 s), d'un triangle (base s), tournés de a autour du centre (x, y). */
function sommetsFg(type,x,y,s,a=0){ let P;
  if(type==='carre') P=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>[u*s,v*s]);
  else if(type==='rectangle') P=[[-.5,-.3],[.5,-.3],[.5,.3],[-.5,.3]].map(([u,v])=>[u*s,v*s]);
  else if(type==='triangle') P=[[0,-.52],[.54,.42],[-.54,.42]].map(([u,v])=>[u*s,v*s]);
  else P=[];
  const ca=Math.cos(a), sa=Math.sin(a); return P.map(([u,v])=>[x+u*ca-v*sa,y+u*sa+v*ca]); }
/* Une figure pleine : type 'disque' | 'carre' | 'rectangle' | 'triangle' ; (x, y) = le centre ; s = la taille ; a = l'angle ;
   cotes[k] (0 → 1) : le côté k s'éclaire ; sommets[k] (0 → 1) : un point rouge s'allume au sommet k ; lueur : toute la figure ; renvoie les sommets */
function figureFgE(c,type,x,y,s,{a=0,coul='#4dabf7',bord='#1864ab',z=1,lueur=0,cotes=[],sommets=[],lw=7}={}){ if(z<=0) return []; s*=Math.min(1.15,z);
  if(type==='disque'){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,s*.5+22,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle=lueur>0?'#ffd43b':bord; c.lineWidth=lw; c.beginPath(); c.arc(x,y,s*.5,0,7); c.fill(); c.stroke(); return []; }
  const P=sommetsFg(type,x,y,s,a);
  const chemin=()=>{ c.beginPath(); P.forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); };
  if(lueur>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.5*lueur})`; c.lineWidth=lw+30; c.lineJoin='round'; chemin(); c.stroke(); c.restore(); }
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=lw; c.lineJoin='round'; chemin(); c.fill(); c.stroke();
  P.forEach((p,k)=>{ const lu=cotes[k]||0; if(lu<=0) return; const q=P[(k+1)%P.length]; c.strokeStyle='#ffd43b'; c.lineWidth=lw+8*Math.min(1,lu); c.lineCap='round';
    c.beginPath(); c.moveTo(p[0],p[1]); c.lineTo(p[0]+(q[0]-p[0])*Math.min(1,lu),p[1]+(q[1]-p[1])*Math.min(1,lu)); c.stroke(); });
  P.forEach(([u,v],k)=>{ const lu=sommets[k]||0; if(lu<=0) return; const r=16*Math.min(1.25,lu);
    c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(u,v,r,0,7); c.fill(); c.stroke(); });
  return P; }
/* Le numéro d'un côté (k) posé à l'extérieur, au milieu du côté ; n = le texte */
function numCoteFg(c,P,k,n,T,t,d=46,taille=50){ if(T<t) return; const p=P[k], q=P[(k+1)%P.length], mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2;
  const cx=P.reduce((s,v)=>s+v[0],0)/P.length, cy=P.reduce((s,v)=>s+v[1],0)/P.length, dx=mx-cx, dy=my-cy, l=Math.hypot(dx,dy)||1;
  rondNombreE(c,n,mx+dx/l*d,my+dy/l*d,taille*.56,{z:zoom(T,t,.5)}); }
/* Le numéro d'un sommet (k), posé à l'extérieur */
function numSommetFg(c,P,k,n,T,t,d=50,taille=50){ if(T<t) return; const [u,v]=P[k], cx=P.reduce((s,w)=>s+w[0],0)/P.length, cy=P.reduce((s,w)=>s+w[1],0)/P.length, dx=u-cx, dy=v-cy, l=Math.hypot(dx,dy)||1;
  rondNombreE(c,n,u+dx/l*d,v+dy/l*d,taille*.56,{z:zoom(T,t,.5)}); }
/* La même figure, en petit dessin SVG pour la carte des choix (quand le choix est un dessin) */
function svgFigFg(type,coul='#4dabf7',bord='#1864ab',a=0){ const pts={carre:'25,8 77,8 77,60 25,60',rectangle:'6,16 96,16 96,56 6,56',triangle:'51,4 92,64 10,64'}[type];
  const forme=type==='disque'?`<circle cx="51" cy="36" r="30"/>`:`<polygon points="${pts}" transform="rotate(${a} 51 36)"/>`;
  return `<svg width="102" height="72" viewBox="0 0 102 72" style="vertical-align:middle"><g fill="${coul}" stroke="${bord}" stroke-width="5" stroke-linejoin="round">${forme}</g></svg>`; }
/* Une coccinelle vue de dessus : (x, y) ; s ; a = la direction (0 = vers la droite) ; T pour les pattes */
function coccinelleFgE(c,x,y,s=1,a=0,T=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=4; for(const sg of [-1,1]) for(const k of [-1,0,1]){ const b=Math.sin(T*14+k*2+sg)*4; c.beginPath(); c.moveTo(k*14,sg*14); c.lineTo(k*14+b,sg*32); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(30,0,14,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(36,-6,4,0,7); c.arc(36,6,4,0,7); c.fill();
  c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,30,26,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(30,0); c.lineTo(-30,0); c.stroke();
  c.fillStyle='#212529'; for(const [u,v] of [[10,-12],[-12,-12],[10,12],[-12,12],[-2,-6],[-2,6]]){ c.beginPath(); c.arc(u,v,4.5,0,7); c.fill(); } c.restore(); }
/* Un point du tour d'un polygone : u de 0 à n (n = le nombre de côtés), renvoie [x, y, angle] */
function surTourFg(P,u){ const n=P.length, k=Math.min(n-1,Math.floor(u)), v=u-k, p=P[k], q=P[(k+1)%n]; return [p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v,Math.atan2(q[1]-p[1],q[0]-p[0])]; }
/* ---- Le diagramme en barres du paquet « figures et données » (fin du CP, suffixe Fg : recopié d'un film à l'autre) ----
   Gradué de un en un, de 0 à max ; AUCUNE valeur écrite sur les barres. o = { x0, yb : l'origine (pied de l'axe) ; pas : px par enfant ;
   lb : largeur d'une barre ; ecart ; vals ; couls ; icones[i](c,x,y) sous chaque barre ; u[i] (0 → 1) : la barre monte ;
   lueurs[i] : la barre s'éclaire ; num[v] (0 → 1) : le nombre v de l'axe s'allume ; tn : la taille des nombres }. Renvoie {bx(i), yv(v)}. */
function diagrammeFgE(c,o){ const {x0,yb,pas,lb,ecart,vals,couls,icones=[],u=[],lueurs=[],num={},max=8,tn=Math.min(46,pas*.66),z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v*pas;
  if(z<=0) return {bx,yv};
  c.save(); c.globalAlpha=Math.min(1,z);
  /* les barres */
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#ffd43b':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.22)'; c.fillRect(x+lb*.12,yb-h+6,lb*.16,Math.max(0,h-10)); });
  /* les axes, les petits traits et les nombres de 0 à max */
  c.strokeStyle=CRAIE.blanc; c.fillStyle=CRAIE.blanc; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yv(max)-34); c.stroke(); c.beginPath(); c.moveTo(x0,yv(max)-48); c.lineTo(x0-12,yv(max)-26); c.lineTo(x0+12,yv(max)-26); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let v=0;v<=max;v++){ const y=yv(v), lu=num[v]||0; c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x0-14,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.35+.4*lu})`; c.beginPath(); c.arc(x0-22-tn*.32,y,tn*.62,0,7); c.fill(); }
    ecrire(c,String(v),x0-22,y,tn*(1+.3*lu),lu>0?'#fff':CRAIE.blanc,'right'); }
  c.restore();
  icones.forEach((ic,i)=>{ if(ic) ic(c,bx(i),yb+Math.min(56,pas*.95)); });
  return {bx,yv}; }
/* Le pointillé de lecture : du haut de la barre (x1, y) tout droit jusqu'à l'axe (x0), tracé de u = 0 à 1 */
function lectureFgE(c,x1,x0,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x0-x1)*u,y); c.stroke(); c.setLineDash([]);
  if(u>=1){ c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+26,y-14); c.lineTo(x0+26,y+14); c.closePath(); c.fill(); } }
/* Les petits dessins sous les barres (s = l'échelle, 1 ≈ 70 px de large) */
const iconeFg={
  ballon:(c,x,y,s=1)=>footFgE(c,x,y,30*s),
  corde:(c,x,y,s=1)=>{ c.strokeStyle='#ff922b'; c.lineWidth=6*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-30*s,y-18*s); c.bezierCurveTo(x-34*s,y+40*s,x+34*s,y+40*s,x+30*s,y-18*s); c.stroke();
    c.fillStyle='#c92a2a'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(x+sg*30*s-6*s,y-36*s,12*s,24*s,5*s); c.fill(); } },
  billes:(c,x,y,s=1)=>{ [[-20,8,'#ff6b6b'],[18,10,'#4dabf7'],[0,-16,'#51cf66']].forEach(([dx,dy,col])=>billeE(c,x+dx*s,y+dy*s,15*s,col)); },
  marelle:(c,x,y,s=1)=>{ c.strokeStyle='#f8f9fa'; c.lineWidth=3.5*s; const q=17*s; [[-.5,1],[-1,0],[0,0],[-.5,-1]].forEach(([a,b])=>c.strokeRect(x+a*q,y+b*q-q/2+4*s,q,q)); },
  pot:coul=>(c,x,y,s=1)=>{ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3*s; c.beginPath(); c.roundRect(x-22*s,y-14*s,44*s,36*s,6*s); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(x,y-14*s,22*s,8*s,0,0,7); c.fill(); c.beginPath(); c.moveTo(x-12*s,y-14*s); c.quadraticCurveTo(x-14*s,y+6*s,x-6*s,y+8*s); c.quadraticCurveTo(x+2*s,y+6*s,x,y-14*s); c.fill(); }
};
/* ---- Les solides du paquet « figures et données » (fin du CP, suffixe Fg : recopiés d'un film à l'autre) ---- */
/* Un pavé (ou un cube si L = H = P) en vraie perspective : (x, y) = le centre ; L, H, P = largeur, hauteur, profondeur (px) ;
   ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus) ; coul = la couleur ; faces : 0 devant, 1 derrière,
   2 droite, 3 gauche, 4 dessus, 5 dessous ; lueurs[k] (0 → 1) éclaire une face ; deco(c,k) dessine dans le carré unité de la face k. */
function paveFgE(c,x,y,L,H,P,{ry=-.62,rx=.38,coul='#fcc419',bord='#5c3d0a',lueurs=[],deco=null,z=1,lw=5}={}){ if(z<=0) return; const k=Math.min(1.15,z); L*=k; H*=k; P*=k;
  const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const pr=([a,b,d])=>{ const x1=a*cy+d*sy, z1=-a*sy+d*cy; return [x+x1, y-(b*cx-z1*sx), b*sx+z1*cx]; };
  const l=L/2, h=H/2, p=P/2;
  /* chaque face : un coin, deux arêtes (u vers la droite, v vers le bas de la face vue de face), la normale */
  const F=[[[-l,h,p],[L,0,0],[0,-H,0],[0,0,1]],[[l,h,-p],[-L,0,0],[0,-H,0],[0,0,-1]],[[l,h,p],[0,0,-P],[0,-H,0],[1,0,0]],
    [[-l,h,-p],[0,0,P],[0,-H,0],[-1,0,0]],[[-l,h,-p],[L,0,0],[0,0,P],[0,1,0]],[[-l,-h,p],[L,0,0],[0,0,-P],[0,-1,0]]];
  const base=c.fillStyle;
  F.forEach(([o,u,v,n],kf)=>{ const nz=pr(n)[2]-pr([0,0,0])[2]; if(nz<=.02) return;
    const O=pr(o), U=pr([o[0]+u[0],o[1]+u[1],o[2]+u[2]]), V=pr([o[0]+v[0],o[1]+v[1],o[2]+v[2]]), W=[U[0]+V[0]-O[0],U[1]+V[1]-O[1]];
    const nl=[pr(n)[0]-x,pr(n)[1]-y]; const lum=.72+.28*(-nl[0]*.45-nl[1]*.75+nz*.5);
    c.save(); c.beginPath(); c.moveTo(O[0],O[1]); c.lineTo(U[0],U[1]); c.lineTo(W[0],W[1]); c.lineTo(V[0],V[1]); c.closePath();
    c.fillStyle=coul; c.fill(); c.fillStyle=lum<1?`rgba(0,0,0,${(1-lum)*.75})`:`rgba(255,255,255,${(lum-1)*.6})`; c.fill();
    const lu=lueurs[kf]||0; if(lu>0){ c.fillStyle=`rgba(255,236,120,${.55*lu})`; c.fill(); }
    if(deco){ c.save(); c.clip(); c.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],O[0],O[1]); deco(c,kf); c.restore(); }
    c.strokeStyle=lu>0?'#ffd43b':bord; c.lineWidth=lu>0?lw+3:lw; c.lineJoin='round'; c.stroke(); c.restore(); });
  c.fillStyle=base; }
/* Les points d'un dé dans le carré unité (face k : 1 devant, 6 derrière, 3 droite, 4 gauche, 2 dessus, 5 dessous) */
const DE_FG=[1,6,3,4,2,5];
function pointsDeFg(c,kf,coul='#c92a2a'){ const n=DE_FG[kf], P={1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],
  5:[[.26,.26],[.74,.26],[.5,.5],[.26,.74],[.74,.74]],6:[[.28,.22],[.72,.22],[.28,.5],[.72,.5],[.28,.78],[.72,.78]]}[n];
  c.fillStyle=coul; P.forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,.095,0,7); c.fill(); }); }
/* Un dé : un cube blanc à points rouges */
function deFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s,s,s,{coul:'#fffdf7',bord:'#495057',deco:(c,k)=>pointsDeFg(c,k),...o}); }
/* Une boule (ballon de plage) qui roule : (x, y) = le centre ; r ; a = l'angle de rotation */
function bouleFgE(c,x,y,r,{a=0,z=1,lueur=0,cols=['#e03131','#fff','#1c7ed6','#fff','#fcc419','#fff']}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip();
  cols.forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r+2,a+i*Math.PI/3,a+(i+1)*Math.PI/3); c.closePath(); c.fill(); });
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r*.13,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); }
/* Un ballon de foot qui roule (a = l'angle) */
function footFgE(c,x,y,r,{a=0,z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.translate(x,y); c.rotate(a); ballonFootE(c,0,0,r); c.restore();
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip(); const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.4)'); g.addColorStop(.55,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore(); }
/* Une orange (une boule) */
function orangeFgE(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#ffc078'); g.addColorStop(.6,'#fd7e14'); g.addColorStop(1,'#d9480f');
  c.fillStyle=g; c.strokeStyle='#a33c06'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(160,60,6,.35)'; for(let k=0;k<14;k++){ const t=k*2.4, d=r*(.25+.6*((k*37)%10)/10); c.beginPath(); c.arc(x+Math.cos(t)*d,y+Math.sin(t)*d,2.6,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+r*.18,y-r*.98,r*.22,r*.1,-.5,0,7); c.fill();
  c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(x,y-r*.92,r*.07,0,7); c.fill(); }
/* Un cône : (x, y) = le centre du disque de base ; r ; h > 0 : la pointe en haut, h < 0 : en bas (le cornet) ; gaufre : le motif du cornet */
function coneFgE(c,x,y,r,h,{coul='#e9a23b',bord='#7a4a12',gaufre=false,z=1,lueur=0,lueurPointe=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x,y-h/2,r*1.35,Math.abs(h)*.75,0,0,7); c.fill(); }
  const contour=()=>{ c.beginPath(); c.moveTo(x-r,y); c.lineTo(x,yP); c.lineTo(x+r,y); h>0?c.ellipse(x,y,r,e,0,0,Math.PI):c.ellipse(x,y,r,e,0,0,Math.PI,true); c.closePath(); };
  c.save(); contour();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.25)'); g.addColorStop(.35,'rgba(255,255,255,.18)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill();
  if(gaufre){ c.save(); c.clip(); c.strokeStyle='rgba(122,74,18,.6)'; c.lineWidth=3; for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(x+i*r*.3-r,y-h*1.2); c.lineTo(x+i*r*.3+r,y+h*.2); c.stroke(); c.beginPath(); c.moveTo(x+i*r*.3+r,y-h*1.2); c.lineTo(x+i*r*.3-r,y+h*.2); c.stroke(); } c.restore(); }
  contour(); c.strokeStyle=bord; c.lineWidth=5; c.lineJoin='round'; c.stroke(); c.restore();
  if(h<0){ c.fillStyle='#f3c27a'; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(122,74,18,.25)'; c.beginPath(); c.ellipse(x,y+e*.15,r*.8,e*.7,0,0,7); c.fill(); }
  else { c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,r,e,0,0,Math.PI); c.stroke(); }
  if(lueurPointe>0){ const g=c.createRadialGradient(x,yP,0,x,yP,46); g.addColorStop(0,`rgba(255,236,120,${.95*lueurPointe})`); g.addColorStop(1,'rgba(255,236,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,yP,46,0,7); c.fill(); } }
/* Un cylindre debout (la boîte de conserve) : (x, yBas) ; r ; h */
function cylindreFgE(c,x,yBas,r,h,{coul='#adb5bd',etiq='#e03131',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.3, yH=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x,yBas-h/2,r*1.4,h*.75,0,0,7); c.fill(); }
  c.beginPath(); c.moveTo(x-r,yH); c.lineTo(x-r,yBas); c.ellipse(x,yBas,r,e,0,Math.PI,0,true); c.lineTo(x+r,yH); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.3)'); g.addColorStop(.35,'rgba(255,255,255,.3)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=coul; c.fill(); c.save(); c.clip(); c.fillStyle=etiq; c.fillRect(x-r,yH+h*.22,2*r,h*.56); c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,yH+h*.5,r*.42,h*.14,0,0,7); c.fill(); c.restore();
  c.fillStyle=g; c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,yH,r,e,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(x,yH,r*.82,e*.8,0,0,7); c.stroke(); }
/* Un cylindre couché qui roule vers la droite : (x, y) = le centre du disque de devant ; r ; L = la longueur (vers le fond) ; a = l'angle */
function cylindreCoucheFgE(c,x,y,r,L,{a=0,coul='#adb5bd',etiq='#e03131',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
  const dx=L*.55, dy=-L*.42, n=Math.hypot(dx,dy), px=-dy/n*r, py=dx/n*r;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x+dx/2,y+dy/2,r+L*.5,r*1.3,Math.atan2(dy,dx),0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+px,y+py); c.lineTo(x+dx+px,y+dy+py); c.lineTo(x+dx-px,y+dy-py); c.lineTo(x-px,y-py); c.closePath(); c.fillStyle=etiq; c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r*.8,0,7); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.1,0,7); c.fill(); }
/* Une brique de lait (un pavé debout) */
function briqueLaitFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s*.62,s,s*.62,{coul:'#f8f9fa',bord:'#495057',
  deco:(c,k)=>{ if(k===4){ c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(.7,.5,.16,.16,0,0,7); c.fill(); return; } if(k===5) return;
    c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(0,.58); for(let i=0;i<=8;i++) c.quadraticCurveTo(i/8-.0625,.5+(i%2?.08:-.04),i/8,.58); c.lineTo(1,1); c.lineTo(0,1); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const [a,b,r] of [[.3,.22,.09],[.68,.34,.07]]){ c.beginPath(); c.ellipse(a,b,r,r*.8,.4,0,7); c.fill(); } },...o}); }
/* Une boîte de mouchoirs (un pavé long) avec son mouchoir qui dépasse */
function mouchoirsFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s*2.1,s*.8,s,{coul:'#74c0fc',bord:'#1864ab',
  deco:(c,k)=>{ if(k===4){ c.fillStyle='#1864ab'; c.beginPath(); c.ellipse(.5,.5,.3,.14,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(.5,.5,.2,.09,0,0,7); c.fill(); }
    else if(k<4){ c.fillStyle='rgba(255,255,255,.55)'; for(const [a,b] of [[.2,.3],[.5,.65],[.8,.35]]){ c.beginPath(); c.arc(a,b,.08,0,7); c.fill(); } } },...o}); }
/* Le coffre à jouets en bois, ouvert : (x, yBas) ; w */
function coffreJouetsFgE(c,x,yBas,w,{devant=true}={}){ const h=w*.45, x0=x-w/2;
  if(!devant){ c.fillStyle='#6b4a2b'; c.beginPath(); c.moveTo(x0+w*.06,yBas-h); c.lineTo(x0+w*.94,yBas-h); c.lineTo(x0+w*.98,yBas-h-w*.08); c.lineTo(x0+w*.02,yBas-h-w*.08); c.closePath(); c.fill(); return; }
  c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,yBas-h,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='rgba(107,58,16,.5)'; c.lineWidth=4; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x0+8,yBas-h+h*k/3); c.lineTo(x0+w-8,yBas-h+h*k/3); c.stroke(); }
  [['#ff6b6b',.2],['#ffd43b',.5],['#51cf66',.8]].forEach(([col,u])=>{ c.fillStyle=col; c.beginPath(); c.arc(x0+w*u,yBas-h/2,h*.18,0,7); c.fill(); }); }
/* Un mot écrit sur un bandeau, qui paraît en grandissant */
function motFgE(c,txt,x,y,taille,T,t0,coul=CRAIE.jaune){ if(T<t0) return; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.9;
  bandeauE(c,x,y,w,taille*1.45,entreE(T,t0-.15,t0+.15)); ecrire(c,txt,x,y,taille*zoom(T,t0,.4),coul); }
/* Une lettre de choix posée sur un dessin (rond blanc, lettre verte) */
function lettreFgE(c,L,x,y,z=1,ok=0){ if(z<=0) return; const r=34*Math.min(1.15,z); c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
const lisseFg=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
/* un « ? » ou un « ! » reste collé au mot d'avant (espace insécable) */
function colleFg(p){ const w=p[2].split(' '), ws=[], ts=[]; w.forEach((x,i)=>{ if(/^[?!:;]$/.test(x)&&ws.length) ws[ws.length-1]+=' '+x; else { ws.push(x); ts.push(p[3][i]); } }); p[2]=ws.join(' '); p[3]=ts; return p; }


FILMS['faces']=function(outils){
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:50px!important;}'; document.head.append(css); }
  const DUR={'00-accroche':6.285,'01-question':13.225,'01b-reponse':9.03,'02-commentaire':8.815,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tPeins=m0('peins'), tCouleur=m0('couleur'), tFace0=m0('face');
  const mq=(w,n=1)=>mot('01-question',w,n), tFaceQ=mq('face');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tDessus=mr('Dessus'), tDessous=mr('dessous'), tDevant=mr('devant'), tDerriere=mr('derrière'), tDeux=mr('deux'), tBouts=mr('bouts'),
    tSix=mr('Six'), tFaces=mr('faces'), tSix2=mr('six',2), tCouls=mr('couleurs');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCube=mc('cube'), tCarres=mc('carrés'), tOu=mc('ou'), tTri=mc('triangles'), tDis=mc('Dis-le');
  const finTitre=tJe-.08;

  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous */
  const COUL=['#e03131','#9775fa','#1c7ed6','#ff922b','#fcc419','#2f9e44'], CARTON='#d8a86b';
  /* l'instant où chaque face est peinte, et où elle s'allume pendant la réponse */
  const tPeint=[tCouleur,tDerriere,tFace0+.5,tDeux,tFace0,tDessous], tLu=[tDevant,tDerriere,tBouts+.35,tDeux,tDessus,tDessous];
  /* les positions de la boîte pendant la réponse : [instant, ry, rx] */
  const CLES=[[r,-.62,.38],[tDessus,-.62,.75],[tDessous,-.62,-.55],[tDevant,-.3,.2],[tDerriere,Math.PI-.3,.3],[tBouts,Math.PI-.3,.3],[tBouts+.35,2*Math.PI-.9,.3],[tSix,2*Math.PI-.62,.38]];
  /* une interpolation douce : on va vers la pose du mot, en 0,45 s */
  function poseDouce(T){ if(T<r) return [-.62+.08*Math.sin(T*.8),.38];
    let prev=CLES[0]; for(const k of CLES){ if(T<k[0]){ const u=lisseFg((T-prev[0])/.45), avant=CLES[Math.max(0,CLES.indexOf(prev)-1)]; return [avant[1]+(prev[1]-avant[1])*u,avant[2]+(prev[2]-avant[2])*u]; } prev=k; }
    const avant=CLES[CLES.length-2], u=lisseFg((T-prev[0])/.45); return [avant[1]+(prev[1]-avant[1])*u,avant[2]+(prev[2]-avant[2])*u]; }

  function dessiner(T){ const c=tab.c; tab.effacer(); c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* un cube en bois */
      paveFgE(c,420,330,250,250,250,{coul:'#d9a066',bord:'#7a4a12',ry:-.62+.12*Math.sin(T*.8),z:zoom(T,com+.3,.4),lueurs:T>=tCube&&T<tCube+1.2?[.6,0,.6,0,.6]:[],
        deco:(c)=>{ c.strokeStyle='rgba(122,74,18,.35)'; c.lineWidth=.02; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(0,k/6); c.quadraticCurveTo(.5,k/6+.05,1,k/6); c.stroke(); } }});
      if(T>=tCarres) figureFgE(c,'carre',800,200,130,{coul:'#ff8787',bord:'#c92a2a',z:zoom(T,tCarres,.5)});
      if(T>=tOu) ecrire(c,'ou',800,345,60,CRAIE.blanc);
      if(T>=tTri) figureFgE(c,'triangle',800,490,150,{coul:'#69db7c',bord:'#2b8a3e',z:zoom(T,tTri,.5)});
      if(T>=tTri) ecrire(c,'?',420,85,110*zoom(T,tTri+.3,.5),CRAIE.jaune);
      tab.maj(); return; }
    const [ry,rx]=poseDouce(T), enRep=T>=r;
    const lu=enRep?tLu.map((t,k)=>T>=t&&T<t+(k===3?.35:.7)?.8:0):[];
    paveFgE(c,528,300,430,190,250,{ry,rx,coul:CARTON,bord:'#7a4a12',lueurs:lu,
      deco:(c,k)=>{ const u=entreE(T,tPeint[k],tPeint[k]+.6); if(u<=0) return; c.fillStyle=COUL[k]; c.fillRect(0,0,u,1); }});
    if(T>=q&&!enRep&&T>=tFaceQ) ecrire(c,'?',900,150,120*zoom(T,tFaceQ,.5),CRAIE.jaune);
    if(enRep){ /* un pot de peinture par face nommée */
      const ordre=[4,5,0,1,3,2];
      ordre.forEach((k,i)=>{ const t=tLu[k]; if(T<t) return; iconeFg.pot(COUL[k])(c,170+i*143,640,1.7*Math.min(1.15,zoom(T,t,.5))); });
      if(T>=tSix) motFgE(c,T>=tSix2?'6 faces, 6 couleurs':'6 faces',528,62,56,T,tSix,CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de couleurs'),qd('me faut-il,'),qd('une par face ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 faces, 6 couleurs !',[tSix,tFaces,tSix2,tCouls]);

  const MINI_SVG=`<svg width="320" height="260" viewBox="0 0 320 260"><g stroke="#7a4a12" stroke-width="7" stroke-linejoin="round">
    <polygon points="20,90 90,30 300,30 230,90" fill="#fcc419"/><polygon points="230,90 300,30 300,160 230,220" fill="#1c7ed6"/><rect x="20" y="90" width="210" height="130" fill="#e03131"/></g></svg>`;
  poserMiniature(outils,q-.3,'Une couleur<br>par face ?',MINI_SVG);
  return { clips,FIN,titre:'La boîte à chaussures',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['5',tq('B'),tq('cinq')],['6',tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tSix?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
