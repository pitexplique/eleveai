/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 21 : « Les jeux de la récré » (micro cp_donnees_barres), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-barres-paysage.json.
   L'enquête : ballon 7, corde 5, billes 3, marelle 6. Diagramme gradué de un en un (0 à 8), AUCUNE valeur sur les barres.
   Questions : les billes → A (3) ; la barre la plus haute → B (le ballon). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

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

FILMS['barres']=function(outils){
  const DUR={'00-accroche':6.09,'01-diagramme':7.915,'02-lire':7.735,'03-compter':5.56,'04-question':11.755,'04b-reponse':5.215,'05-question':12.335,'05b-reponse':5.305,'06-appris':8.825,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-diagramme':1,'02-lire':1,'03-compter':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dg,li,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tA0=m0('À'), tRecre=m0('récré'), tQuoi=m0('quoi'), tEnquete=m0('enquête');
  const md=(w,n=1)=>mot('01-diagramme',w,n), tDiag=md('diagramme'), tBarre1=md('barre'), tJeu=md('jeu'), tHaute=md('haute'), tEnfD=md("d'enfants");
  const ml=(w,n=1)=>mot('02-lire',w,n), tHautL=ml('haut'), tToutL=ml('tout'), tNombres=ml('nombres'), tCorde=ml('corde'), tCinq=ml('cinq');
  const mk=(w,n=1)=>mot('03-compter',w,n), tTraits=mk('traits'), tK=['un','deux','trois','quatre','cinq'].map(w=>mk(w));
  const mq1=(w,n=1)=>mot('04-question',w,n), tBillesQ=mq1('billes');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tHaut1=mr1('haut'), tTout1=mr1('tout'), tTrois1=mr1('trois'), tEnf1=mr1('enfants');
  const mq2=(w,n=1)=>mot('05-question',w,n), tHauteQ=mq2('haute'), tAq=mq2('A',2), tBq=mq2('B'), tCq=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tBallon2=mr2('ballon'), tHaut2=mr2('haut'), tSept2=mr2('sept'), tEnf2=mr2('enfants');
  const mA=(w,n=1)=>mot('06-appris',w,n), tUneA=mA('Une'), tLisA=mA('lis'), tPlusA=mA('Plus');
  const finTitre=tA0-.08;

  const VALS=[7,5,3,6], COULS=['#4dabf7','#ff922b','#cc5de8','#51cf66'], NOMS=['ballon','corde','billes','marelle'];
  const ico=s=>NOMS.map(n=>(c,x,y)=>iconeFg[n](c,x,y,s));
  const GRAND={x0:200,yb:590,pas:58,lb:130,ecart:50,vals:VALS,couls:COULS,icones:ico(1.55),tn:50};
  const PETIT={x0:74,yb:566,pas:58,lb:76,ecart:20,vals:VALS,couls:COULS,icones:ico(1.05),tn:40};

  function recre(c,T){ c.fillStyle='#8ecae6'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,430,1056,290);
    c.fillStyle='rgba(73,80,87,.25)'; for(let k=0;k<6;k++) c.fillRect(k*190-20,430,8,290);
    /* la marelle au sol */
    c.strokeStyle='#fff'; c.lineWidth=5; const q=56; [[0,0],[-1,1],[0,1],[0,2],[-1,3],[0,3]].forEach(([a,b])=>c.strokeRect(860+a*q,660-b*q*.55,q,q*.55));
    const s=1.45;
    enfantE(c,150,640,s,{k:0,bras:.4,T}); footFgE(c,230,610-Math.abs(Math.sin(T*3))*60,34,{a:T*3});
    enfantE(c,420,640-Math.abs(Math.sin(T*4))*40,s,{k:1,bras:.6,T});
    c.strokeStyle='#ff922b'; c.lineWidth=6; c.beginPath(); const ph=Math.sin(T*4); c.moveTo(370,520); c.bezierCurveTo(330,640+ph*60,510,640+ph*60,470,520); c.stroke();
    enfantE(c,640,640,s,{k:2,bras:.2,T}); [[600,670,'#ff6b6b'],[700,660,'#4dabf7'],[740,680,'#51cf66'],[575,690,'#fcc419']].forEach(([x,y,col])=>billeE(c,x,y,16,col));
    enfantE(c,890,600-Math.abs(Math.sin(T*3.2))*30,s,{k:3,bras:.5,T}); }
  function carnet(c,x,y,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.15,z),Math.min(1.15,z)); c.rotate(-.08);
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-90,-110,180,220,12); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.fillRect(-40,-126,80,30); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-66,-60+k*38); c.lineTo(66,-60+k*38); c.stroke(); }
    c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois petits diagrammes */
      const mini=(x,y,vals,lu,lect)=>{ c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-90); c.lineTo(x,y); c.lineTo(x+150,y); c.stroke();
        vals.forEach((v,i)=>{ c.fillStyle=i===lu?'#ffd43b':COULS[i]; c.fillRect(x+12+i*46,y-v*13,34,v*13); });
        if(lect!=null) lectureFgE(c,x+12+lect*46,x,y-vals[lect]*13,1); };
      if(T>=tUneA){ mini(60,200,[5,3,6],null,null); ecrire(c,'une barre par réponse',260,160,56*zoom(T,tUneA,.3),CRAIE.blanc,'left'); }
      if(T>=tLisA){ mini(60,400,[5,3,6],1,1); ecrire(c,'le nombre en face du haut',260,355,56*zoom(T,tLisA,.3),CRAIE.blanc,'left'); }
      if(T>=tPlusA){ mini(60,600,[2,6,4],1,null); ecrire(c,'plus haute, plus d\'enfants',260,555,56*zoom(T,tPlusA,.3),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q1){ /* les questions : le diagramme à gauche */
      const R1=T>=r1&&T<q2, R2=T>=r2;
      const lueurs=[R2&&T>=tBallon2?.8:0,0,R1&&T>=tHaut1?.8:(T>=tBillesQ&&T<r1?.5:0),0];
      const P=diagrammeFgE(c,{...PETIT,lueurs,num:{3:R1&&T>=tTrois1?1:0,7:R2&&T>=tSept2?1:0}});
      if(T<r1&&T>=tBillesQ) ecrire(c,'?',P.bx(2),360,90*zoom(T,tBillesQ,.5),CRAIE.jaune);
      if(R1&&T>=tTout1) lectureFgE(c,P.bx(2)-PETIT.lb/2,PETIT.x0,P.yv(3),entreE(T,tTout1,tTout1+.6));
      if(T>=q2&&T<r2&&T>=tHauteQ) ecrire(c,'?',420,120,100*zoom(T,tHauteQ,.5),CRAIE.jaune);
      if(T>=q2){ [[1,tAq,'A'],[0,tBq,'B'],[2,tCq,'C']].forEach(([i,t,L])=>{ if(T>=t) lettreFgE(c,L,P.bx(i),684,zoom(T,t,.5)*.88,R2&&T>=tB2&&L==='B'); }); }
      if(R2&&T>=tHaut2) lectureFgE(c,P.bx(0)-PETIT.lb/2,PETIT.x0,P.yv(7),entreE(T,tHaut2,tHaut2+.5));
      tab.maj(); return; }
    if(T>=dg){ /* le grand diagramme */
      const u=VALS.map((v,i)=>T>=li?1:entreE(T,tDiag+i*.3,tDiag+i*.3+.8));
      const icoLu=i=>T>=tBarre1&&T<tJeu+1.2&&Math.floor((T-tBarre1)/.3)===i;
      let lueurs=[0,0,0,0], num={};
      if(T<li&&T>=tHaute&&T<tEnfD+1) lueurs[0]=.8;
      if(T>=li&&T<co){ if(T>=tHautL) lueurs[1]=.8; if(T>=tNombres&&T<tCorde) for(let v=0;v<=8;v++) num[v]=.4; if(T>=tCinq) num[5]=1; }
      if(T>=co){ lueurs[1]=.5; tK.forEach((t,k)=>{ if(T>=t) num[k+1]=T<t+.5?1:.5; }); }
      const P=diagrammeFgE(c,{...GRAND,u,lueurs,num,icones:GRAND.icones.map((ic,i)=>(c,x,y)=>{ if(icoLu(i)) lueurE(c,x,y,56,46,.9); ic(c,x,y); })});
      if(T>=tDiag&&T<li) motFgE(c,'diagramme en barres',640,70,52,T,tDiag,CRAIE.jaune);
      if(T>=li&&T>=tToutL) lectureFgE(c,P.bx(1)-GRAND.lb/2,GRAND.x0,P.yv(5),entreE(T,tToutL,tToutL+.8));
      if(T>=co){ /* les petits traits comptés le long de la barre de la corde */
        tK.forEach((t,k)=>{ if(T<t) return; const y=P.yv(k+1), x=P.bx(1)-GRAND.lb/2; c.strokeStyle=CRAIE.jaune; c.lineWidth=8; c.lineCap='round';
          c.beginPath(); c.moveTo(x-18,y); c.lineTo(x+22,y); c.stroke(); }); }
      tab.maj(); return; }
    recre(c,T);
    if(T>=tEnquete) carnet(c,528,200,zoom(T,tEnquete,.5));
    else if(T>=tQuoi) ecrire(c,'?',528,180,130*zoom(T,tQuoi,.5),CRAIE.jaune);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa("Combien d'enfants jouent aux billes ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quel jeu a la barre la plus haute ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['4',tqa('B'),tqa('quatre')],['6',tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('3 enfants !',[tTrois1,tEnf1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la corde',tqb('A',2),tqb('corde')],['le ballon',tqb('B'),tqb('ballon')],['les billes',tqb('C'),tqb('billes')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('7 enfants !',[tSept2,tEnf2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-diagramme')-.4,'Lire un<br>diagramme');
  return { clips,FIN,titre:'Les jeux de la récré',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dg,li,co,q1,r1,q2,r2,ap,f],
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
