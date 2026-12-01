/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 19 : « Les défis des formes » (micro cp_figure_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-geometrie-defi-paysage.json.
   Une table : des figures en papier et des solides en bois. Défis : le rectangle (4 côtés, 2 longs, 2 courts), le cylindre qui roule tout droit,
   le cube et ses 6 faces carrées. Questions : 3 côtés et 3 sommets → C (le triangle) ; je roule partout, aucune face plate → A (la boule).
   « figure » : côtés et sommets ; « solide » : faces. Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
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

FILMS['geometrie-defi']=function(outils){
  const DUR={'00-accroche':6.59,'01-defi1':7.48,'02-defi2':6.13,'03-defi3':3.545,'04-question':14.245,'04b-reponse':6.325,'05-question':14.965,'05b-reponse':4.43,'06-appris':9.71,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi1':1.1,'02-defi2':1,'03-defi3':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,d1,d2,d3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes(); { const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;} #carte .q{font-size:48px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDefis=m0('Défis'), tFigures0=m0('Figures'), tSolides0=m0('solides'), tMelange=m0('mélange');
  const m1=(w,n=1)=>mot('01-defi1',w,n), tPense=m1('pense'), tQuatre1=m1('Quatre'), tLongs=m1('longs'), tDeux1b=m1('deux',2), tCourts=m1('courts'), tRect1=m1('rectangle');
  const m2=(w,n=1)=>mot('02-defi2',w,n), tRoule2=m2('roule'), tDroit2=m2('droit'), tDisque2=m2('disque'), tBout2=m2('bout'), tCyl2=m2('cylindre');
  const m3=(w,n=1)=>mot('03-defi3',w,n), tCube3=m3('cube'), tSix3=m3('Six'), tCarrees3=m3('carrées');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTroisQ=mq1('trois'), tSommetsQ=mq1('sommets'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTrois1=mr1('Trois'), tCotes1=mr1('côtés'), tTrois1b=mr1('trois',2), tSommets1=mr1('sommets'), tTri1=mr1('triangle');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRouleQ=mq2('roule'), tPlateQ=mq2('plate'), tAq2=mq2('A'), tBq2=mq2('B'), tCq2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRoule2r=mr2('roule'), tBoule2=mr2('boule');
  const mA=(w,n=1)=>mot('06-appris',w,n), tFigA=mA('figure'), tSolA=mA('solide'), tCompteA=mA('compte');
  const finTitre=tDefis-.08;

  const BOIS='#d9a066', BOIS_B='#7a4a12';
  function table(c){ c.fillStyle='#e9d5b7'; c.fillRect(0,0,1056,720); c.fillStyle='#b5651d'; c.fillRect(0,470,1056,250); c.fillStyle='rgba(0,0,0,.12)'; for(let k=0;k<6;k++) c.fillRect(0,500+k*40,1056,4); }
  function accroche(c,T){ table(c);
    const zf=k=>zoom(T,tFigures0+k*.15,.4), zs=k=>zoom(T,tSolides0+k*.15,.4);
    if(T>=tFigures0){ figureFgE(c,'disque',130,560,140,{coul:'#ffe066',bord:'#e67700',z:zf(0)}); figureFgE(c,'carre',300,575,130,{coul:'#ff8787',bord:'#c92a2a',a:.15,z:zf(1)});
      figureFgE(c,'triangle',460,575,150,{coul:'#69db7c',bord:'#2b8a3e',z:zf(2)}); figureFgE(c,'rectangle',250,670,170,{coul:'#74c0fc',bord:'#1864ab',z:zf(3)}); }
    if(T>=tSolides0){ paveFgE(c,640,420,120,120,120,{coul:BOIS,bord:BOIS_B,z:zs(0)}); bouleFgE(c,800,440,62,{z:zs(1),cols:['#c0843f','#d9a066','#c0843f','#d9a066','#c0843f','#d9a066']});
      cylindreFgE(c,930,500,56,150,{coul:BOIS,etiq:'#c0843f',z:zs(2)}); coneFgE(c,700,620,60,150,{coul:BOIS,bord:BOIS_B,z:zs(3)}); paveFgE(c,880,640,180,70,90,{coul:'#c0843f',bord:BOIS_B,z:zs(3)}); }
    if(T>=tDefis) motFgE(c,'Défi !',528,90,72,T,tDefis,CRAIE.jaune); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tFigA){ const P=figureFgE(c,'triangle',110,170,130,{coul:'#69db7c',bord:'#2b8a3e',z:zoom(T,tFigA,.3),sommets:[1,1,1].map((v,k)=>entreE(T,tFigA+1.6+k*.15,tFigA+1.8+k*.15))});
        ecrire(c,'figure : côtés et sommets',220,170,48*zoom(T,tFigA,.3),CRAIE.blanc,'left'); }
      if(T>=tSolA){ paveFgE(c,110,370,110,110,110,{coul:BOIS,bord:BOIS_B,z:zoom(T,tSolA,.3),lueurs:[0,0,entreE(T,tSolA+1,tSolA+1.3),0,0,0]}); ecrire(c,'solide : des faces',220,370,48*zoom(T,tSolA,.3),CRAIE.blanc,'left'); }
      if(T>=tCompteA){ ['1','2','3'].forEach((n,k)=>rondNombreE(c,n,62+k*52,570,24,{z:zoom(T,tCompteA+k*.2,.3)})); ecrire(c,'je compte pour être sûr',220,570,48*zoom(T,tCompteA,.3),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ /* je roule partout : trois solides, A B C */
      const R2=T>=r2, ok=R2&&T>=tA2;
      let bx=120, by=290; if(R2&&T>=tRoule2r){ const u=(T-tRoule2r)*2.6; bx=120+Math.sin(u)*60; by=290+Math.sin(u*2)*22; }
      bouleFgE(c,bx,by,90,{a:R2?(T-r2)*3:0,lueur:ok?.8:0,cols:['#c0843f','#d9a066','#c0843f','#d9a066','#c0843f','#d9a066']});
      paveFgE(c,352,290,180,95,105,{coul:BOIS,bord:BOIS_B}); paveFgE(c,270,590,130,130,130,{coul:'#c0843f',bord:BOIS_B});   /* 01/12 : cube plus bas, chaque lettre sous (ou à côté de) SON solide */
      [['A',tAq2,120,430],['B',tBq2,390,430],['C',tCq2,100,590]].forEach(([L,t,x,y])=>{ if(T>=t) lettreFgE(c,L,x,y,zoom(T,t,.5)*.9,ok&&L==='A'); });
      if(T>=tRouleQ&&T<r2) motFgE(c,'je roule partout',240,80,44,T,tRouleQ,CRAIE.jaune);
      if(T>=tPlateQ&&T<r2) motFgE(c,'aucune face plate',240,148,44,T,tPlateQ,CRAIE.jaune);
      if(R2&&T>=tBoule2) motFgE(c,'la boule',240,110,52,T,tBoule2,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* trois côtés, trois sommets : trois figures, A B C */
      const R1=T>=r1, ok=R1&&T>=tC1;
      if(T>=tTroisQ&&!R1) motFgE(c,'3 côtés',240,90,48,T,tTroisQ,CRAIE.jaune);
      if(T>=tSommetsQ-.3&&!R1) motFgE(c,'3 sommets',240,170,48,T,mq1('trois',2),CRAIE.jaune);
      figureFgE(c,'carre',88,340,140,{coul:'#ff8787',bord:'#c92a2a'}); figureFgE(c,'disque',245,340,150,{coul:'#ffe066',bord:'#e67700'});
      const cot=[0,1,2].map(k=>R1&&T>=tTrois1?entreE(T,tTrois1+k*.2,tTrois1+k*.2+.2):0), som=[0,1,2].map(k=>R1&&T>=tTrois1b?entreE(T,tTrois1b+k*.15,tTrois1b+k*.15+.15):0);
      const P=figureFgE(c,'triangle',400,350,165,{coul:'#69db7c',bord:'#2b8a3e',lueur:ok&&T>=tTri1?.8:0,cotes:cot,sommets:som});
      if(R1){ [0,1,2].forEach(k=>numCoteFg(c,P,k,String(k+1),T,tTrois1+k*.2,30,40)); }
      [['A',tAq1,88],['B',tBq1,245],['C',tCq1,400]].forEach(([L,t,x])=>{ if(T>=t) lettreFgE(c,L,x,490,zoom(T,t,.5)*.9,ok&&L==='C'); });
      if(R1&&T>=tCotes1) motFgE(c,'3 côtés',240,575,46,T,tCotes1,CRAIE.jaune);
      if(R1&&T>=tSommets1) motFgE(c,'3 sommets',240,650,46,T,tSommets1,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=d3){ /* le cube, puis ses six faces carrées dépliées à plat */
      paveFgE(c,250,380,190,190,190,{coul:BOIS,bord:BOIS_B,lueurs:T>=tSix3?[1,0,1,0,1,0]:[]});
      const X0=560, Y0=180, s=110, CR=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];
      CR.forEach(([i,j],k)=>{ const z=zoom(T,tCube3+.3+k*.18,.3); if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle=BOIS; c.strokeStyle=BOIS_B; c.lineWidth=5;
        c.fillRect(X0+i*s,Y0+j*s,s,s); c.strokeRect(X0+i*s,Y0+j*s,s,s); if(T>=tSix3){ c.fillStyle='rgba(255,236,120,.45)'; c.fillRect(X0+i*s,Y0+j*s,s,s); } c.restore(); });
      if(T>=tSix3) motFgE(c,'6 faces carrées',528,90,54,T,tSix3,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=d2){ /* le cylindre roule tout droit, un disque à chaque bout */
      table(c); const u=T>=tRoule2?Math.min(1,(T-tRoule2)/2.2):0, x=160+u*520;
      cylindreCoucheFgE(c,x,440,78,230,{a:u*14,coul:BOIS,etiq:'#c0843f',lueur:T>=tCyl2?.7:0});
      if(T>=tDroit2&&T<tDisque2){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(160,560); c.lineTo(900,560); c.stroke(); c.setLineDash([]); }
      if(T>=tDisque2){ const L=230, dx=L*.55, dy=-L*.42; for(const [px,py] of [[x,440],[x+dx,440+dy]]){ c.strokeStyle='#ffd43b'; c.lineWidth=9; c.beginPath(); c.arc(px,py,82,0,7); c.stroke(); } }
      if(T>=tCyl2) motFgE(c,'cylindre',528,90,60,T,tCyl2,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=d1){ /* qui suis-je ? 4 côtés, 2 longs, 2 courts : le rectangle */
      const cot=[0,1,2,3].map(k=>T>=tQuatre1?entreE(T,tQuatre1+k*.18,tQuatre1+k*.18+.18)*(T<tLongs?1:0):0);
      if(T>=tLongs&&T<tCourts){ cot[0]=1; cot[2]=1; } if(T>=tCourts&&T<tRect1){ cot[1]=1; cot[3]=1; }
      const P=figureFgE(c,'rectangle',528,400,470,{coul:'#74c0fc',bord:'#1864ab',cotes:cot,lueur:T>=tRect1?.8:0,lw:9});
      [0,1,2,3].forEach(k=>{ if(T<tLongs) numCoteFg(c,P,k,String(k+1),T,tQuatre1+k*.18,48,48); });
      if(T<tQuatre1) motFgE(c,'Qui suis-je ?',528,90,60,T,tPense,CRAIE.jaune);
      else if(T<tRect1){ motFgE(c,'4 côtés',220,90,48,T,tQuatre1,CRAIE.jaune); if(T>=tLongs) motFgE(c,'2 longs',528,90,48,T,tLongs-.25,CRAIE.jaune); if(T>=tCourts) motFgE(c,'2 courts',830,90,48,T,tCourts-.25,CRAIE.jaune); }
      else motFgE(c,'rectangle',528,90,62,T,tRect1,CRAIE.jaune);
      tab.maj(); return; }
    accroche(c,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa("J'ai trois côtés et trois sommets."),qa('Qui suis-je ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb("Je roule partout, et je n'ai aucune face plate."),qb('Qui suis-je ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un carré',tqa('A'),tqa('carré')],['un disque',tqa('B'),tqa('disque')],['un triangle',tqa('C'),tqa('triangle')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('le triangle !',[tTri1-.15,tTri1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['une boule',tqb('A'),tqb('boule')],['un pavé',tqb('B'),tqb('pavé')],['un cube',tqb('C'),tqb('cube')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('la boule !',[tBoule2-.15,tBoule2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-defi1')-.4,'Défi des<br>formes');
  return { clips,FIN,titre:'Les défis des formes',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,d1,d2,d3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
