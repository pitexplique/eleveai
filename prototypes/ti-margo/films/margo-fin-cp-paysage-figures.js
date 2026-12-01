/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 13 : « Les formes du goûter » (micro cp_figure_reconnaitre), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-figures-paysage.json.
   Le goûter : un biscuit rond (disque), un biscuit carré (carré), une tablette (rectangle), une part de gâteau (triangle) ;
   le carré tourné reste un carré. Questions : où est le triangle → B ; le carré penché → C (un carré). Ceinture blanche.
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

FILMS['figures']=function(outils){
  const DUR={'00-accroche':5.59,'01-disque':5.13,'02-carre-rectangle':6.82,'03-triangle':6.9,'04-question':7.96,'04b-reponse':6.59,'05-question':14.125,'05b-reponse':7.77,'06-appris':8.875,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-disque':1,'02-carre-rectangle':1,'03-triangle':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,di,cr,tr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes(); { const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tFormes=m0('formes'), tConnais=m0('connais');
  const md=(w,n=1)=>mot('01-disque',w,n), tRond=md('rond'), tDisque=md('disque');
  const mc=(w,n=1)=>mot('02-carre-rectangle',w,n), tCarre=mc('carré'), tQuatre=mc('quatre'), tPareils=mc('pareils'), tRect=mc('rectangle'), tLongs=mc('longs'), tCourts=mc('courts');
  const mt=(w,n=1)=>mot('03-triangle',w,n), tTri=mt('triangle'), tTrois=mt('trois'), tCotesT=mt('côtés'), tRegarde=mt('regarde'), tTourne=mt('tourne'), tCarreT=mt('carré',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tTriQ=mq1('triangle'), tA1q=mq1('A'), tB1q=mq1('B'), tC1q=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tK1=[mr1('un'),mr1('deux'),mr1('trois',2)], tCest1=mr1("C'est"), tLe1=mr1('le'), tTri1=mr1('triangle');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPenchee=mq2('penchée'), tA2q=mq2('A'), tB2q=mq2('B'), tC2q=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTourne2=mr2('tourne'), tQuatre2=mr2('quatre'), tCest2=mr2("C'est"), tUn2=mr2('un'), tCarre2=mr2('carré'), tMeme=mr2('même');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDisqueA=mA('disque'), tReconnais=mA('reconnais'), tCarreA=mA('carré'), tRectA=mA('rectangle'), tTriA=mA('triangle'), tUneA=mA('Une');
  const finTitre=tMon-.08;

  /* les gourmandises du goûter */
  const pois=(c,P,n,col)=>{ const cx=P.reduce((s,v)=>s+v[0],0)/P.length, cy=P.reduce((s,v)=>s+v[1],0)/P.length; c.fillStyle=col; for(let k=0;k<n;k++){ const t=k*2.4, d=18+((k*37)%40); c.beginPath(); c.arc(cx+Math.cos(t)*d,cy+Math.sin(t)*d*.9,6,0,7); c.fill(); } };
  const biscuitRond=(c,x,y,s,o={})=>{ figureFgE(c,'disque',x,y,s,{coul:'#e9b872',bord:'#9c6b30',...o}); c.fillStyle='#6b3a10'; for(let k=0;k<7;k++){ const t=k*2.4, d=s*(.12+.25*((k*37)%10)/10); c.beginPath(); c.arc(x+Math.cos(t)*d,y+Math.sin(t)*d,s*.035,0,7); c.fill(); } };
  const biscuitCarre=(c,x,y,s,o={})=>{ const P=figureFgE(c,'carre',x,y,s,{coul:'#f3c27a',bord:'#9c6b30',...o}); if(!o.nu&&P.length) pois(c,P,6,'#b07a45'); return P; };
  const tablette=(c,x,y,s,o={})=>{ const P=figureFgE(c,'rectangle',x,y,s,{coul:'#7a4a2a',bord:'#3d2410',...o});
    if(!o.nu&&P.length){ c.strokeStyle='rgba(61,36,16,.8)'; c.lineWidth=4; for(let k=1;k<4;k++){ const u=k/4; c.beginPath(); c.moveTo(P[0][0]+(P[1][0]-P[0][0])*u,P[0][1]+(P[1][1]-P[0][1])*u); c.lineTo(P[3][0]+(P[2][0]-P[3][0])*u,P[3][1]+(P[2][1]-P[3][1])*u); c.stroke(); }
      c.beginPath(); c.moveTo((P[0][0]+P[3][0])/2,(P[0][1]+P[3][1])/2); c.lineTo((P[1][0]+P[2][0])/2,(P[1][1]+P[2][1])/2); c.stroke(); } return P; };
  const gateau=(c,x,y,s,o={})=>{ const P=figureFgE(c,'triangle',x,y,s,{coul:'#ffd8a8',bord:'#c2410c',...o});
    if(!o.nu&&P.length){ c.save(); c.beginPath(); P.forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); c.clip(); c.fillStyle='#f783ac'; c.fillRect(x-s,y+s*.05,2*s,s*.1); c.fillStyle='#fff'; c.fillRect(x-s,y-s*.15,2*s,s*.07); c.restore();
      c.fillStyle='#e03131'; c.beginPath(); c.arc(P[0][0],P[0][1]-10,13,0,7); c.fill(); } return P; };
  function table(c){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,470,1056,250);
    c.fillStyle='rgba(255,255,255,.5)'; for(let k=0;k<12;k++) c.fillRect(k*96,470,48,250); }
  function ligneApp(t,y,txt,ic){ return {t,y,txt,ic}; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tDisqueA){ const z=zoom(T,tDisqueA,.4); figureFgE(c,'disque',110,130,115,{coul:'#fcc419',bord:'#e67700',z}); ecrire(c,'le disque est tout rond',200,130,56*Math.min(1.05,zoom(T,tDisqueA,.3)),CRAIE.blanc,'left'); }
      if(T>=tCarreA) figureFgE(c,'carre',115,290,110,{coul:'#ff8787',bord:'#c92a2a',z:zoom(T,tCarreA,.4)});
      if(T>=tRectA) figureFgE(c,'rectangle',290,290,165,{coul:'#74c0fc',bord:'#1864ab',z:zoom(T,tRectA,.4)});
      if(T>=tTriA) figureFgE(c,'triangle',475,295,130,{coul:'#69db7c',bord:'#2b8a3e',z:zoom(T,tTriA,.4)});
      if(T>=tCarreA) ecrire(c,'le carré, le rectangle, le triangle',60,410,52*Math.min(1.05,zoom(T,tCarreA,.3)),CRAIE.blanc,'left');
      if(T>=tUneA){ const z=zoom(T,tUneA,.4); figureFgE(c,'carre',110,575,95,{a:Math.PI/4,coul:'#ff8787',bord:'#c92a2a',z}); ecrire(c,'une figure tournée garde son nom',200,575,50*Math.min(1.03,zoom(T,tUneA,.3)),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ /* le carré posé sur sa pointe */
      let a=Math.PI/4, cotes=[];
      if(T>=r2&&T>=tTourne2) a=Math.PI/4*(1-lisseFg((T-tTourne2)/1.2));
      if(T>=r2&&T>=tQuatre2){ const k=(T-tQuatre2)/.22; cotes=[0,1,2,3].map(i=>T<tCarre2+1.4?Math.max(0,Math.min(1,k-i)):0); }
      figureFgE(c,'carre',240,265,250,{a,coul:'#ff8787',bord:'#c92a2a',cotes,z:zoom(T,q2+.3,.4),lueur:T>=r2&&T>=tCarre2?.6:0});
      if(T<r2&&T>=tPenchee) ecrire(c,'?',450,90,110*Math.min(1.1,zoom(T,tPenchee,.5)),CRAIE.jaune);
      if(T>=r2&&T>=tCarre2) motFgE(c,T>=tMeme?'un carré, même penché':'un carré',240,490,48,T,tCarre2,CRAIE.ok);
      /* les choix en petit : A un triangle, B un rectangle, C un carré */
      [[tA2q,'A','triangle','#69db7c','#2b8a3e'],[tB2q,'B','rectangle','#74c0fc','#1864ab'],[tC2q,'C','carre','#ffc9c9','#c92a2a']].forEach(([t,L,ty,col,bd],k)=>{ if(T<t) return;
        const x=90+k*160, z=zoom(T,t,.5), ok=T>=r2&&T>=tC2&&k===2; figureFgE(c,ty,x,625,ty==='rectangle'?150:ty==='carre'?118:135,{coul:col,bord:bd,z,lueur:ok?.8:0}); lettreFgE(c,L,x-70,560,z*.9,ok); });
      tab.maj(); return; }
    if(T>=q1){ /* où est le triangle ? A un disque, B un triangle, C un rectangle */
      const bon=T>=r1&&T>=tB1;
      const F=[['disque','#fcc419','#e67700',200],['triangle','#69db7c','#2b8a3e',215],['rectangle','#74c0fc','#1864ab',215]];
      let PT=[];
      F.forEach(([ty,col,bd,s],k)=>{ const t=[tA1q,tB1q,tC1q][k]; if(T<t) return; const x=[130,370,250][k], y=[205,205,445][k], z=zoom(T,t,.5); c.save(); if(bon&&k!==1) c.globalAlpha=.3;
        const cotes=k===1&&T>=r1?tK1.map(tt=>T>=tt?entreE(T,tt,tt+.3):0):[];
        const P=figureFgE(c,ty,x,y,s,{coul:col,bord:bd,z,lueur:bon&&k===1?.7:0,cotes}); if(k===1) PT=P; lettreFgE(c,'ABC'[k],k===2?x-150:x-95,k===2?y:y-120,z,bon&&k===1); c.restore(); });
      if(T<r1&&T>=tTriQ) motFgE(c,'le triangle ?',250,650,60,T,tTriQ,CRAIE.jaune);
      if(T>=r1){ tK1.forEach((t,k)=>numCoteFg(c,PT,k,String(k+1),T,t,40,46)); if(T>=tTri1) motFgE(c,'le triangle',250,650,60,T,tTri1,CRAIE.ok); }
      tab.maj(); return; }
    if(T>=tr){ /* le triangle (la part de gâteau), puis le carré qui tourne */
      const cotes=T>=tTrois?[0,1,2].map(i=>Math.max(0,Math.min(1,(T-tTrois)/.25-i))):[];
      const P=gateau(c,270,330,280,{z:zoom(T,tr+.2,.4),cotes});
      if(T>=tCotesT) [0,1,2].forEach(k=>numCoteFg(c,P,k,String(k+1),T,tCotesT+k*.12,44,50));
      if(T>=tTri) motFgE(c,'triangle',270,620,60,T,tTri,CRAIE.ok);
      if(T>=tRegarde){ const a=T>=tTourne?Math.PI/4*lisseFg((T-tTourne)/1.1):0; figureFgE(c,'carre',770,320,220,{a,coul:'#ff8787',bord:'#c92a2a',z:zoom(T,tRegarde,.4)});
        if(T>=tCarreT) motFgE(c,'carré',770,620,60,T,tCarreT,CRAIE.ok); }
      tab.maj(); return; }
    if(T>=cr){ /* le carré (biscuit) et le rectangle (tablette) */
      const cc=T>=tQuatre&&T<tRect?[0,1,2,3].map(i=>Math.max(0,Math.min(1,(T-tQuatre)/.22-i))):[];
      biscuitCarre(c,250,320,240,{z:zoom(T,cr+.2,.4),cotes:cc});
      if(T>=tCarre) motFgE(c,'carré',250,620,60,T,tCarre,CRAIE.ok);
      if(T>=tRect-.4){ const cl=T>=tLongs?[1,0,1,0].map(v=>v?entreE(T,tLongs-.3,tLongs+.2):0):[], ck=T>=tCourts?[0,1,0,1].map(v=>v?entreE(T,tCourts-.3,tCourts+.2):0):[];
        tablette(c,740,320,380,{z:zoom(T,tRect-.4,.4),cotes:cl.map((v,i)=>Math.max(v,ck[i]||0))});
        if(T>=tRect) motFgE(c,'rectangle',740,620,60,T,tRect,CRAIE.ok); }
      tab.maj(); return; }
    if(T>=di){ /* le biscuit rond devient un disque */
      const u=entreE(T,tDisque-.5,tDisque+.3);
      if(u<1) biscuitRond(c,528,320,300,{z:1});
      if(u>0){ c.save(); c.globalAlpha=u; figureFgE(c,'disque',528,320,300,{coul:'#fcc419',bord:'#e67700',lueur:T>=tDisque&&T<tDisque+1?.6:0}); c.restore(); }
      if(T>=tDisque) motFgE(c,'disque',528,620,64,T,tDisque,CRAIE.ok);
      if(T<tDisque&&T>=tRond) lueurE(c,528,320,170,170,.6);
      tab.maj(); return; }
    table(c);
    const z=k=>{ const t=tFormes-.6+k*.2; return T<t?1:zoom(T,t,.5); };
    biscuitRond(c,160,400,160,{z:z(0),lueur:T>=tFormes&&T<tFormes+.6?.5:0}); biscuitCarre(c,400,400,150,{z:z(1)});
    tablette(c,650,400,210,{z:z(2)}); gateau(c,890,395,180,{z:z(3)});
    if(T>=tConnais) ecrire(c,'?',528,150,130*zoom(T,tConnais,.5),'#e8590c');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Où est le triangle ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Cette figure est penchée.'),qb("Qu'est-ce que c'est ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgFigFg('disque','#fcc419','#e67700'),tqa('A'),tqa('A')],[svgFigFg('triangle','#69db7c','#2b8a3e'),tqa('B'),tqa('B')],[svgFigFg('rectangle','#74c0fc','#1864ab'),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE("C'est le triangle !",[tCest1,tLe1,tTri1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['un triangle',tqb('A'),tqb('triangle')],['un rectangle',tqb('B'),tqb('rectangle')],['un carré',tqb('C'),tqb('carré')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE("C'est un carré !",[tCest2,tUn2,tCarre2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-disque')-.4,'Carré, disque<br>ou triangle ?');
  return { clips,FIN,titre:'Les formes du goûter',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,di,cr,tr,q1,r1,q2,r2,ap,f],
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
