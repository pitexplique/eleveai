/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 18 : « Le quadrillage magique » (micro cp_figure_tracer), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-tracer-paysage.json.
   Un quadrillage à grands carreaux, AUCUN nombre ni coordonnée : un carré de 3 carreaux de côté à moitié tracé ; je compte, je trace à la règle.
   Questions : le côté en face du côté court d'un rectangle (4 × 2) → A (2 carreaux) ; la copie du triangle → B. Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* ---- Le quadrillage à GRANDS carreaux du paquet « figures et données » (fin du CP, suffixe Fg : recopié d'un film à l'autre) ----
   AUCUN nombre, AUCUNE coordonnée (BO du CP). (x0, y0) = le coin en haut à gauche ; nx × ny carreaux de pas px.
   Renvoie q(i, j) = le nœud (i, j) en pixels. */
function quadrilFgE(c,x0,y0,nx,ny,pas,{z=1,fond='#fdfdf6',ligne='#74c0fc',marge=16}={}){ const q=(i,j)=>[x0+i*pas,y0+j*pas]; if(z<=0) return q;
  c.save(); c.globalAlpha=Math.min(1,z); const W=nx*pas, H=ny*pas;
  c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x0-marge+8,y0-marge+8,W+2*marge,H+2*marge);
  c.fillStyle=fond; c.fillRect(x0-marge,y0-marge,W+2*marge,H+2*marge);
  c.strokeStyle=ligne; c.lineWidth=2.5; c.lineCap='butt';
  for(let i=0;i<=nx;i++){ c.beginPath(); c.moveTo(x0+i*pas,y0); c.lineTo(x0+i*pas,y0+H); c.stroke(); }
  for(let j=0;j<=ny;j++){ c.beginPath(); c.moveTo(x0,y0+j*pas); c.lineTo(x0+W,y0+j*pas); c.stroke(); }
  c.restore(); return q; }
/* Un trait épais sur les lignes du quadrillage, de a = [x, y] vers b (u : 0 → 1) */
function segQFgE(c,a,b,u=1,{coul='#212529',lw=9,lueur=0}={}){ if(u<=0) return; u=Math.min(1,u); const x=a[0]+(b[0]-a[0])*u, y=a[1]+(b[1]-a[1])*u;
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*lueur})`; c.lineWidth=lw+18; c.lineCap='round'; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(x,y); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(x,y); c.stroke(); }
/* Un carreau éclairé (le carreau dont le coin en haut à gauche est le nœud (i, j)) */
function carreauFgE(c,q,i,j,pas,l=1,coul='255,212,59'){ if(l<=0) return; const [x,y]=q(i,j); c.fillStyle=`rgba(${coul},${.55*Math.min(1,l)})`; c.fillRect(x+3,y+3,pas-6,pas-6); }
/* Un sommet sur un nœud du quadrillage */
function noeudFgE(c,p,{r=11,coul='#e03131',z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.25,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(p[0],p[1],r*2.4,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=3.5; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); c.stroke(); }
/* Un crayon dont la pointe est en (x, y), penché */
function crayonFgE(c,x,y,s=1,a=-.6){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(0,0); c.lineTo(26,-11); c.lineTo(26,11); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(0,0); c.lineTo(9,-4); c.lineTo(9,4); c.closePath(); c.fill();
  c.fillStyle='#fab005'; c.strokeStyle='#a86b00'; c.lineWidth=2.5; c.beginPath(); c.rect(26,-11,130,22); c.fill(); c.stroke();
  c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(156,-11,22,22,[0,6,6,0]); c.fill(); c.restore(); }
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

FILMS['tracer']=function(outils){
  const DUR={'00-accroche':7.125,'01-compter':5.555,'02-tracer':8.2,'03-fini':6.175,'04-question':15.705,'04b-reponse':6.06,'05-question':8.745,'05b-reponse':5.38,'06-appris':7.215,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compter':1,'02-tracer':1,'03-fini':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,tr,fi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes(); { const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;} #carte .q{font-size:46px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur=m0('Sur'), tQuad0=m0('quadrillage'), tCarre0=m0('carré'), tManque=m0('manque');
  const mk=(w,n=1)=>mot('01-compter',w,n), tCarreauxK=mk('carreaux'), tK=['un','deux','trois'].map(w=>mk(w)), tTroisK=mk('Trois',2);
  const mt=(w,n=1)=>mot('02-tracer',w,n), tQuatreT=mt('quatre'), tTrace=mt('trace'), tTroisT=mt('trois'), tRegleT=mt('règle');
  const mf=(w,n=1)=>mot('03-fini',w,n), tFini=mf('fini'), tLignes=mf('lignes'), tCompteF=mf('compte');
  const mq1=(w,n=1)=>mot('04-question',w,n), tManqueQ=mq1('manque'), tCourtQ=mq1('court');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCourt1=mr1('court'), tPareil1=mr1('pareil'), tDeux1=mr1('deux'), tCarreaux1=mr1('carreaux');
  const mq2=(w,n=1)=>mot('05-question',w,n), tModeleQ=mq2('modèle'), tAq=mq2('A'), tBq=mq2('B'), tCq=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSommets2=mr2('sommets'), tMemes2=mr2('mêmes'), tModele2=mr2('modèle');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSuisA=mA('suis'), tCompteA=mA('compte'), tTraceA=mA('trace');
  const finTitre=tSur-.08;

  /* le grand quadrillage : 11 × 7 carreaux de 80 px ; le carré va du nœud (4, 2) au nœud (7, 5) */
  const G={x0:88,y0:100,nx:11,ny:7,pas:80};
  function grandCarre(c,T){ const q=quadrilFgE(c,G.x0,G.y0,G.nx,G.ny,G.pas,{z:zoom(T,acc,.4)}), P=G.pas;
    const HG=q(4,2), HD=q(7,2), BD=q(7,5), BG=q(4,5);
    if(T>=fi&&T>=tFini){ c.fillStyle=`rgba(255,212,59,${.5*entreE(T,tFini,tFini+.4)})`; c.fillRect(HG[0],HG[1],3*P,3*P); }
    /* 01 : les trois carreaux le long du côté du haut, comptés */
    if(T>=co&&T<tr) tK.forEach((t,k)=>{ if(T>=t){ carreauFgE(c,q,4+k,2,P,1); rondNombreE(c,String(k+1),q(4.5+k,1.5)[0],q(4.5+k,1.5)[1],30,{z:zoom(T,t,.4)}); } });
    /* 03 : je compte les carreaux, sur chaque côté */
    if(T>=fi&&T>=tCompteF){ [[4,2],[5,2],[6,2],[6,3],[6,4],[5,4],[4,4],[4,3]].forEach(([i,j],k)=>carreauFgE(c,q,i,j,P,entreE(T,tCompteF+k*.08,tCompteF+k*.08+.2),'116,192,252')); }
    /* les côtés : deux déjà tracés, les deux autres à la règle */
    const lu=T>=fi&&T>=tLignes&&T<tCompteF?1:0;
    segQFgE(c,HG,HD,1,{lw:11,lueur:lu||(T>=co&&T<tr&&T>=tCarreauxK?.8:0)}); segQFgE(c,HG,BG,1,{lw:11,lueur:lu});
    const uD=T>=fi?1:T>=tr?entreE(T,tTrace,tTrace+1):0, uB=T>=fi?1:T>=tr?entreE(T,tTrace+1.15,tTrace+2.15):0;
    if(T>=tr&&T<fi&&T>=tTrace-.5&&T<tTrace+2.6){ const enD=T<tTrace+1.08; if(enD) regleFgE(c,...HD,...BD,{w:62,cote:1,dep:44,u:entreE(T,tTrace-.5,tTrace)}); else regleFgE(c,...BD,...BG,{w:62,cote:-1,dep:44,u:1}); }
    segQFgE(c,HD,BD,uD,{lw:11,lueur:lu}); segQFgE(c,BD,BG,uB,{lw:11,lueur:lu});
    if(T>=tr&&T<fi&&T>=tTrace&&T<tTrace+2.2){ const enD=T<tTrace+1.08, a=enD?HD:BD, b=enD?BD:BG, u=enD?uD:uB; crayonFgE(c,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,1.2,-.9); }
    if(T>=tr&&T<fi&&T>=tTroisT){ const z=zoom(T,tTroisT,.4); rondNombreE(c,'3',q(7.55,3.5)[0],q(7.55,3.5)[1],34,{z}); rondNombreE(c,'3',q(5.5,5.55)[0],q(5.5,5.55)[1],34,{z}); }
    /* les « ? » des côtés qui manquent */
    if(T>=tManque&&T<tTrace){ const z=zoom(T,tManque,.5); ecrire(c,'?',q(7.5,3.5)[0],q(7.5,3.5)[1],90*z,'#e8590c'); ecrire(c,'?',q(5.5,5.5)[0],q(5.5,5.5)[1],90*z,'#e8590c'); }
    if(T>=co&&T<tr&&T>=tTroisK) motFgE(c,'3 carreaux',528,46,48,T,tTroisK,CRAIE.jaune);
    if(T>=tr&&T<tTrace&&T>=tQuatreT) motFgE(c,'4 côtés pareils',528,46,48,T,tQuatreT,CRAIE.jaune);
    return q; }

  /* le rectangle des questions : un quadrillage 6 × 4 (70 px) ; le rectangle va de (1, 1) à (5, 3) */
  const R={x0:22,y0:100,nx:6,ny:5,pas:78};
  /* le modèle et les trois copies du triangle (sommets sur des nœuds) */
  const MOD=[[1,0],[0,3],[4,3]], COP=[[[2,0],[0,3],[4,3]],[[1,0],[0,3],[4,3]],[[1,0],[0,3],[3,3]]];
  function triQ(c,x0,y0,pas,S,{lueurS=0,coul='#69db7c',bord='#2b8a3e'}={}){ const q=quadrilFgE(c,x0,y0,4,3,pas,{marge:10}); const P=S.map(([i,j])=>q(i,j));
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); P.forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.stroke();
    if(lueurS>0) P.forEach(p=>noeudFgE(c,p,{r:pas*.22,lueur:lueurS})); return P; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const q=quadrilFgE(c,60,120,3,1,40,{marge:8}); if(T>=tSuisA){ segQFgE(c,q(0,0),q(3,0),entreE(T,tSuisA,tSuisA+.5),{lw:7}); ecrire(c,'je suis les lignes',230,140,56*Math.min(1.04,zoom(T,tSuisA,.3)),CRAIE.blanc,'left'); }
      if(T>=tCompteA){ const q2=quadrilFgE(c,60,300,3,1,40,{marge:8}); [0,1,2].forEach(k=>carreauFgE(c,q2,k,0,40,entreE(T,tCompteA+k*.25,tCompteA+k*.25+.2))); ecrire(c,'je compte les carreaux',230,320,56*Math.min(1.04,zoom(T,tCompteA,.3)),CRAIE.blanc,'left'); }
      if(T>=tTraceA){ regleFgE(c,60,500,180,500,{w:44,cote:-1,dep:10,u:1}); segQFgE(c,[60,500],[180,500],entreE(T,tTraceA,tTraceA+.5),{lw:7}); ecrire(c,'je trace avec la règle',230,510,56*Math.min(1.04,zoom(T,tTraceA,.3)),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ /* le modèle en haut, les trois copies en dessous */
      const R2=T>=r2, luM=R2&&T>=tSommets2?.5+.5*Math.sin((T-tSommets2)*7):0;
      /* le modèle en haut à gauche, les copies A (en haut à droite), B et C (en bas), même taille */
      const PQ=56, POS=[[272,96],[30,368],[272,368]];
      triQ(c,30,96,PQ,MOD,{lueurS:luM});
      if(T>=tModeleQ||R2) motFgE(c,'modèle',142,46,42,T,Math.min(tModeleQ,r2),CRAIE.jaune);
      COP.forEach((S,k)=>{ const [x0,y0]=POS[k], ok=R2&&T>=tB2&&k===1; if(ok){ c.fillStyle='rgba(81,207,102,.35)'; c.beginPath(); c.roundRect(x0-20,y0-20,4*PQ+40,3*PQ+40,14); c.fill(); }
        triQ(c,x0,y0,PQ,S,{lueurS:k===1&&R2&&T>=tMemes2?luM||.8:0}); });
      [['A',tAq],['B',tBq],['C',tCq]].forEach(([L,t],k)=>{ const [x0,y0]=POS[k]; if(T>=t) lettreFgE(c,L,x0+2*PQ,y0+3*PQ+50,zoom(T,t,.5),R2&&T>=tB2&&L==='B'); });
      tab.maj(); return; }
    if(T>=q1){ /* le rectangle à finir */
      const R1=T>=r1, q=quadrilFgE(c,R.x0,R.y0,R.nx,R.ny,R.pas), P=R.pas;
      const HG=q(1,1), HD=q(5,1), BD=q(5,3), BG=q(1,3);
      segQFgE(c,HG,HD,1,{lw:10}); segQFgE(c,HG,BG,1,{lw:10,lueur:(!R1&&T>=tCourtQ&&T<tCourtQ+1.4)||(R1&&T>=tCourt1&&T<tPareil1)?1:0});
      /* le côté qui manque, en pointillé, avec son « ? » */
      if(!R1||T<tPareil1){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([12,12]); c.beginPath(); c.moveTo(...HD); c.lineTo(...BD); c.stroke(); c.setLineDash([]);
        if(T>=tManqueQ) ecrire(c,'?',HD[0]+56,(HD[1]+BD[1])/2,80*zoom(T,tManqueQ,.5),'#e8590c'); }
      if(R1&&T>=tPareil1-.2) segQFgE(c,HD,BD,entreE(T,tPareil1-.2,tPareil1+.5),{lw:10,coul:'#2b8a3e',lueur:1});
      if(R1&&T>=tDeux1){ [0,1].forEach(k=>{ const z=zoom(T,tDeux1+k*.15,.4); carreauFgE(c,q,0,1+k,P,1); carreauFgE(c,q,5,1+k,P,1);
        rondNombreE(c,String(k+1),q(.5,1.5+k)[0],q(.5,1.5+k)[1],26,{z}); rondNombreE(c,String(k+1),q(5.5,1.5+k)[0],q(5.5,1.5+k)[1],26,{z}); }); }
      if(R1&&T>=tCarreaux1) motFgE(c,'2 carreaux',256,560,54,T,tCarreaux1,CRAIE.jaune);
      tab.maj(); return; }
    grandCarre(c,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Le côté qui manque est en face du côté court.'),qa('Combien de carreaux ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quelle copie est pareille au modèle ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const svgTri=S=>`<svg width="96" height="74" viewBox="-6 -6 92 72" style="vertical-align:middle"><g stroke="#a5d8ff" stroke-width="1.5">${[0,1,2,3,4].map(i=>`<line x1="${i*20}" y1="0" x2="${i*20}" y2="60"/>`).join('')}${[0,1,2,3].map(j=>`<line x1="0" y1="${j*20}" x2="80" y2="${j*20}"/>`).join('')}</g><polygon points="${S.map(([i,j])=>i*20+','+j*20).join(' ')}" fill="#69db7c" stroke="#2b8a3e" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['2 carreaux',tqa('A'),tqa('deux')],['4 carreaux',tqa('B'),tqa('quatre')],['3 carreaux',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('2 carreaux !',[tDeux1,tCarreaux1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[svgTri(COP[0]),tqb('A'),tqb('A')],[svgTri(COP[1]),tqb('B'),tqb('B')],[svgTri(COP[2]),tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('les mêmes carreaux !',[tMemes2-.15,tMemes2,mr2('carreaux')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-tracer')-.4,'Tracer sur un<br>quadrillage');
  return { clips,FIN,titre:'Le quadrillage magique',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,tr,fi,q1,r1,q2,r2,ap,f],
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
