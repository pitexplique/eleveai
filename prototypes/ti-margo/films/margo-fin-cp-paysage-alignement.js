/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 17 : « Les cailloux alignés » (micro cp_figure_alignement), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-alignement-paysage.json.
   Trois cailloux qui ont l'air en ligne ; la règle contre deux : le troisième est à côté ; je le pousse : alignés.
   Questions : le groupe aligné → C ; trois points presque alignés → B (je vérifie avec la règle). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* ---- La règle posée, les points, les fourmis, les cailloux (fin du CP, suffixe Fg : recopiés d'un film à l'autre) ----
   Une règle transparente dont le BORD passe par (x1, y1) → (x2, y2) ; le corps est du côté cote (1 = au-dessus du bord, −1 = en dessous) ;
   w = la largeur ; dep = de combien elle dépasse aux deux bouts ; u (0 → 1) : elle se pose (glisse et devient opaque). Pas de nombres. */
function regleFgE(c,x1,y1,x2,y2,{w=70,cote=1,dep=60,u=1,lueurBord=0}={}){ if(u<=0) return; const v=lisseFg(Math.min(1,u));
  const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, nx=uy*cote, ny=-ux*cote, off=(1-v)*-60;
  c.save(); c.globalAlpha=v; c.translate(x1-ux*dep+nx*-off,y1-uy*dep+ny*-off); c.transform(ux,uy,nx,ny,0,0);
  const LL=L+2*dep; c.fillStyle='rgba(255,236,153,.72)'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.rect(0,0,LL,w); c.fill(); c.stroke();
  c.strokeStyle='rgba(166,92,0,.85)'; c.lineWidth=2.5; for(let k=0;k*16<LL-4;k++){ const h=k%5===0?w*.38:w*.2; c.beginPath(); c.moveTo(4+k*16,0); c.lineTo(4+k*16,h); c.stroke(); }
  if(lueurBord>0){ c.strokeStyle=`rgba(255,212,59,${lueurBord})`; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(LL,0); c.stroke(); }
  c.restore(); }
/* Un trait droit tracé de A vers B (u : 0 → 1) */
function traitFgE(c,x1,y1,x2,y2,u=1,coul='#212529',lw=6){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); }
/* Un point (gros, net) */
function pointFgE(c,x,y,r=16,{coul='#e03131',z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.2,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*2.2,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }
/* Une fourmi vue de dessus : (x, y) ; s ; a = la direction */
function fourmiFgE(c,x,y,s=1,a=0,T=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=3; for(const sg of [-1,1]) for(const k of [-1,0,1]){ const b=Math.sin(T*10+k)*2; c.beginPath(); c.moveTo(k*9,0); c.lineTo(k*12+b,sg*22); c.lineTo(k*16+b,sg*28); c.stroke(); }
  c.beginPath(); c.moveTo(24,-4); c.quadraticCurveTo(34,-16,40,-14); c.moveTo(24,4); c.quadraticCurveTo(34,16,40,14); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-20,0,15,11,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,0,9,7,0,0,7); c.fill(); c.beginPath(); c.arc(18,0,8,0,7); c.fill();
  c.restore(); }
/* Un caillou blanc (x, y) = le centre ; r */
function caillouFgE(c,x,y,r=30,{lueur=0,rouge=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.8,0,7); c.fill(); }
  if(rouge>0){ c.strokeStyle=`rgba(224,49,49,${rouge})`; c.lineWidth=7; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.stroke(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x+4,y+r*.75,r*1.05,r*.35,0,0,7); c.fill();
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.1); g.addColorStop(0,'#fff'); g.addColorStop(1,'#adb5bd');
  c.fillStyle=g; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,r*1.15,r*.9,.2,0,7); c.fill(); c.stroke(); }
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

FILMS['alignement']=function(outils){
  const DUR={'00-accroche':6.265,'01-regle':6.755,'02-verdict':5.585,'03-alignes':5.845,'04-question':9.495,'04b-reponse':6.17,'05-question':15.78,'05b-reponse':9.645,'06-appris':8.615,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-regle':1,'02-verdict':1,'03-alignes':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,ve,al,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes(); { const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:48px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMes=m0('Mes'), tLigne=m0('ligne'), tAir=m0("l'air");
  const mg=(w,n=1)=>mot('01-regle',w,n), tYeux=mg('yeux'), tRegle=mg('règle'), tPose=mg('pose');
  const mv=(w,n=1)=>mot('02-verdict',w,n), tTroisieme=mv('troisième'), tPasAl=mv('alignés');
  const ml=(w,n=1)=>mot('03-alignes',w,n), tPousse=ml('pousse'), tAlignes=ml('alignés');
  const mq1=(w,n=1)=>mot('04-question',w,n), tAlQ=mq1('alignés'), tA1q=mq1('A'), tB1q=mq1('B'), tC1q=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tRegle1=mr1('règle'), tAl1=mr1('alignés');
  const mq2=(w,n=1)=>mot('05-question',w,n), tFaire=mq2('faire');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tVerifie=mr2('vérifie'), tVois=mr2('vois'), tDepasse=mr2('dépasse'), tAl2=mr2('alignés'), tIls2=mr2('ils'), tNe2=mr2('ne'), tSont2=mr2('sont'), tPas2=mr2('pas');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAlA=mA('Alignés'), tYeuxA=mA('Mes'), tVerA=mA('vérifie');
  const finTitre=tMes-.08;

  /* les cailloux : les deux premiers et le troisième, un peu trop bas */
  const C1=[200,450], C2=[500,420], R=34, pente=(C2[1]-C1[1])/(C2[0]-C1[0]), yLigne=x=>C1[1]+(x-C1[0])*pente, X3=830, Y3=428, ECART=Y3-(C1[1]+(X3-C1[0])*pente);
  function chemin(c){ c.fillStyle='#8ce99a'; c.fillRect(0,0,1056,720); c.fillStyle='#f3d9a4'; c.beginPath(); c.moveTo(0,300); c.quadraticCurveTo(528,240,1056,280); c.lineTo(1056,600); c.quadraticCurveTo(528,560,0,620); c.closePath(); c.fill();
    c.fillStyle='rgba(166,120,60,.35)'; for(let k=0;k<40;k++){ const x=(k*137)%1056, y=330+(k*71)%240; c.beginPath(); c.arc(x,y,3,0,7); c.fill(); } }
  function oeil(c,x,y,s){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(x-s,y); c.quadraticCurveTo(x,y-s*.8,x+s,y); c.quadraticCurveTo(x,y+s*.8,x-s,y); c.fill(); c.stroke();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(x,y,s*.35,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,s*.16,0,7); c.fill(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tAlA){ traitFgE(c,40,160,170,120,1,'#74c0fc',5); [[50,157],[105,140],[160,123]].forEach(([x,y])=>pointFgE(c,x,y,12)); ecrire(c,'alignés : sur une même ligne droite',200,140,46*zoom(T,tAlA,.3),CRAIE.blanc,'left'); }
      if(T>=tYeuxA){ oeil(c,105,330,55); ecrire(c,'mes yeux peuvent se tromper',200,330,50*zoom(T,tYeuxA,.3),CRAIE.blanc,'left'); }
      if(T>=tVerA){ regleFgE(c,40,520,170,520,{cote:-1,w:50,dep:10}); [[60,505],[105,505],[150,505]].forEach(([x,y])=>pointFgE(c,x,y,12)); ecrire(c,'je vérifie avec la règle',200,530,50*zoom(T,tVerA,.3),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ /* trois points presque alignés : le point du milieu est un tout petit peu trop haut */
      const P=[[80,380],[240,356],[400,380]], rr=28;
      if(T>=r2&&T>=tVerifie) regleFgE(c,P[0][0],P[0][1]+rr,P[2][0],P[2][1]+rr,{cote:-1,w:70,dep:40,u:entreE(T,tVerifie,tVerifie+.7)});
      P.forEach(([x,y],k)=>pointFgE(c,x,y,rr,{z:zoom(T,q2+.3+k*.15,.5),lueur:k===1&&T>=r2&&T>=tDepasse?.6:0}));
      if(T>=r2&&T>=tVois){ c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.arc(240,368,70,0,7); c.stroke(); }
      if(T>=r2&&T>=tDepasse){ c.fillStyle='#e03131'; c.beginPath(); c.moveTo(240,306); c.lineTo(222,276); c.lineTo(258,276); c.closePath(); c.fill(); }
      if(T<r2&&T>=tFaire) ecrire(c,'?',240,180,120*zoom(T,tFaire,.5),CRAIE.jaune);
      if(T>=r2&&T>=tPas2) motFgE(c,'pas alignés',240,560,56,T,tPas2,CRAIE.faux);
      tab.maj(); return; }
    if(T>=q1){ /* trois groupes de trois points */
      const G=[[[110,165],[250,110],[400,165]],[[110,345],[250,345],[400,290]],[[110,560],[250,530],[400,500]]];
      const tG=[tA1q,tB1q,tC1q], bon=T>=r1&&T>=tC1;
      if(T>=r1&&T>=tRegle1){ const [p,,q]=G[2]; regleFgE(c,p[0],p[1]+26,q[0],q[1]+26,{cote:-1,w:62,dep:40,u:entreE(T,tRegle1-.3,tRegle1+.4),lueurBord:T>=tAl1?.8:0}); }
      G.forEach((g,k)=>{ if(T<tG[k]) return; const z=zoom(T,tG[k],.5); c.save(); if(bon&&k<2) c.globalAlpha=.3;
        g.forEach(([x,y])=>pointFgE(c,x,y,26,{z,coul:['#e03131','#1c7ed6','#2f9e44'][k]})); lettreFgE(c,'ABC'[k],40,g[0][1]-60,z*.95,bon&&k===2); c.restore(); });
      if(T<r1&&T>=tAlQ) ecrire(c,'?',440,80,90*zoom(T,tAlQ,.5),CRAIE.jaune);
      if(T>=r1&&T>=tAl1) motFgE(c,'alignés',300,660,52,T,tAl1,CRAIE.ok);
      tab.maj(); return; }
    /* le chemin de sable et les trois cailloux */
    chemin(c);
    const regleU=T>=re?entreE(T,tRegle-.2,tPose+.5):0;
    const ok=T>=al&&T>=tAlignes;
    if(regleU>0) regleFgE(c,C1[0],yLigne(C1[0])-R*.9,X3,yLigne(X3)-R*.9,{cote:1,w:80,dep:90,u:regleU,lueurBord:ok?.9:0});
    caillouFgE(c,C1[0],C1[1],R,{lueur:ok?.6:0}); caillouFgE(c,C2[0],C2[1],R,{lueur:ok?.6:0});
    caillouFgE(c,X3,T>=al&&T>=tPousse?Y3-ECART*lisseFg((T-tPousse)/.9):Y3,R,{lueur:ok?.6:0,rouge:T>=ve&&T<al?1:0});
    if(T>=ve&&T<al&&T>=tTroisieme){ /* l'écart entre la règle et le caillou */
      const yb=yLigne(X3)-R*.9, yc=Y3-R*.9; c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.moveTo(X3+70,yb); c.lineTo(X3+70,yc); c.stroke();
      for(const [y,s] of [[yb,1],[yc,-1]]){ c.fillStyle='#e03131'; c.beginPath(); c.moveTo(X3+70,y); c.lineTo(X3+60,y+s*14); c.lineTo(X3+80,y+s*14); c.closePath(); c.fill(); } }
    if(T>=ve&&T<al&&T>=tPasAl) motFgE(c,'pas alignés',528,640,60,T,tPasAl,CRAIE.faux);
    if(ok) motFgE(c,'alignés',528,640,60,T,tAlignes,CRAIE.ok);
    if(T<re&&T>=tAir) ecrire(c,'?',528,130,130*zoom(T,tAir,.5),'#e8590c');
    if(T>=re&&T<ve&&T>=tYeux&&T<tRegle) oeil(c,528,140,70);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Dans quel groupe les trois points sont-ils alignés ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb("Ces trois points ont l'air alignés."),qb('Que faire ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const pts=(cols,ys)=>`<svg width="102" height="60" viewBox="0 0 102 60" style="vertical-align:middle">${ys.map((y,k)=>`<circle cx="${16+k*35}" cy="${y}" r="9" fill="${cols}"/>`).join('')}</svg>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[pts('#e03131',[38,18,38]),tqa('A'),tqa('A')],[pts('#1c7ed6',[40,40,18]),tqa('B'),tqa('B')],[pts('#2f9e44',[45,30,15]),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('Ils sont alignés !',[mr1('Ils'),mr1('sont'),tAl1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['je dis oui',tqb('A'),tqb('oui')],['je vérifie avec la règle',tqb('B'),tqb('règle')],['je ne peux pas savoir',tqb('C'),tqb('savoir')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('Ils ne sont pas alignés !',[tIls2,tNe2,tSont2,tPas2,tAl2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-regle')-.4,'Alignés<br>ou pas ?');
  return { clips,FIN,titre:'Les cailloux alignés',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,ve,al,q1,r1,q2,r2,ap,f],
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
