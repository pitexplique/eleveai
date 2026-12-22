/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 75 : « Le chaton et le carton » (micro solide_sommet_arete_face), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-sommets-aretes-faces-short.json.
   Une gommette sur chaque coin du carton (pavé droit) → A 8 = 4 en haut + 4 en bas (B 12 : les arêtes ; C 4 : les coins du bas oubliés). Commentaire : combien de faces à peindre (6, jamais écrit).
   Carton en PERSPECTIVE CAVALIÈRE, arêtes cachées en pointillés ; il tourne dans la réponse ; la gommette du coin caché se voit par transparence. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd75).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd75(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauSd75(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* ===== SOLIDES en PERSPECTIVE CAVALIÈRE : fuyantes à 45° vers le haut à droite, réduites de moitié =====
   Un polyèdre = {V, F, E} : V = les sommets (x à droite, y en haut, z vers le FOND), F = les faces, E = les arêtes, dans l'ordre où on les compte. */
/* PAVÉ DROIT : sommets 0-3 en bas (devant gauche, devant droite, fond droite, fond gauche), 4-7 en haut ;
   faces 0 devant, 1 derrière, 2 gauche, 3 droite, 4 dessus, 5 dessous ; arêtes 0-3 en bas, 4-7 en haut, 8-11 debout */
function paveSd75(L,H,P){ const l=L/2,h=H/2,p=P/2;
  return {V:[[-l,-h,-p],[l,-h,-p],[l,-h,p],[-l,-h,p],[-l,h,-p],[l,h,-p],[l,h,p],[-l,h,p]],
    F:[[0,1,5,4],[2,3,7,6],[3,0,4,7],[1,2,6,5],[4,5,6,7],[0,1,2,3]],
    E:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]}; }
/* PYRAMIDE à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces 0 le fond carré, 1-4 les triangles (devant, droite, derrière, gauche) ; arêtes 0-3 au sol, 4-7 qui montent */
function pyraSd75(b,H){ const l=b/2,h=H/2;
  return {V:[[-l,-h,-l],[l,-h,-l],[l,-h,l],[-l,-h,l],[0,h,0]], F:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]], E:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]]}; }
const FUSd75=.3536;
function pjSd75(v,ry=0){ const co=Math.cos(ry), si=Math.sin(ry), X=v[0]*co+v[2]*si, Z=-v[0]*si+v[2]*co; return [X+Z*FUSd75, v[1]+Z*FUSd75, Z]; }
/* le y du centre pour que le point le plus BAS du solide soit à l'écran en yb (il repose sur une planche) */
function poseYSd75(S,k,yb,ry=0){ return yb+Math.min(...S.V.map(v=>pjSd75(v,ry)[1]))*k; }
/* Dessine le polyèdre S, centre (x, y), k px par unité ; lueurF / lueurA / lueurS[i] (0 → 1) ; les faces cachées éclairées se voient PAR TRANSPARENCE ;
   verre (0 → 1) : les faces deviennent du verre ; renvoie {P, pr} (pr(v) = le point de l'écran d'un point v du solide) */
function solideSd75(c,x,y,S,k,{ry=0,coul='#4dabf7',bord='#1d2b3a',lw=6,z=1,alpha=1,lueurF={},lueurA={},lueurS={},sommets=false,cachees=true,verre=0,dedans=null,coulS='#e03131'}={}){
  if(z<=0) return null; k*=Math.min(1.12,z);
  const P=S.V.map(v=>{ const q=pjSd75(v,ry); return [x+q[0]*k,y-q[1]*k]; });
  const m=S.V.reduce((a,v)=>a.map((s,i)=>s+v[i]/S.V.length),[0,0,0]);
  const info=S.F.map(f=>{ const [a,b,d]=f.slice(0,3).map(i=>S.V[i]), u=b.map((s,i)=>s-a[i]), w=d.map((s,i)=>s-a[i]);
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]; const g=f.reduce((s,i)=>s.map((t,j)=>t+S.V[i][j]/f.length),[0,0,0]);
    if(n.reduce((s,t,i)=>s+t*(g[i]-m[i]),0)<0) n=n.map(t=>-t); const L=Math.hypot(...n); n=n.map(t=>t/L);
    const co=Math.cos(ry), si=Math.sin(ry), nx=n[0]*co+n[2]*si, nz=-n[0]*si+n[2]*co, ny=n[1], gp=pjSd75(g,ry);
    return {vis:-FUSd75*nx-FUSd75*ny+nz<-.02, nx, ny, g:[x+gp[0]*k,y-gp[1]*k]}; });
  const ch=f=>{ c.beginPath(); f.forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); };
  c.save(); c.globalAlpha=alpha; c.lineJoin='round'; c.lineCap='round';
  if(verre>0) S.F.forEach((f,i)=>{ if(info[i].vis) return; ch(f); c.fillStyle=coul; c.globalAlpha=alpha*.2*verre; c.fill(); c.globalAlpha=alpha; });
  if(dedans) dedans(c,P);
  S.F.forEach((f,i)=>{ const o=info[i]; if(!o.vis) return; ch(f); c.globalAlpha=alpha*(1-.62*verre); c.fillStyle=coul; c.fill();
    if(o.ny>.3){ c.fillStyle=`rgba(255,255,255,${.32*o.ny})`; c.fill(); } else if(o.nx>.3){ c.fillStyle=`rgba(0,0,0,${.24*o.nx})`; c.fill(); } c.globalAlpha=alpha; });
  S.F.forEach((f,i)=>{ const lu=Math.min(1,lueurF[i]||0); if(lu<=0) return; ch(f); c.fillStyle=info[i].vis?`rgba(255,236,120,${.62*lu})`:`rgba(255,212,59,${.45*lu})`; c.fill(); });
  const vue=S.E.map(([a,b])=>S.F.some((f,i)=>{ if(!info[i].vis) return false; const ia=f.indexOf(a), ib=f.indexOf(b); return ia>=0&&ib>=0&&(Math.abs(ia-ib)===1||Math.abs(ia-ib)===f.length-1); }));
  S.E.forEach(([a,b],i)=>{ const lu=Math.min(1,lueurA[i]||0); if(!vue[i]&&!cachees&&lu<=0) return; c.beginPath(); c.moveTo(P[a][0],P[a][1]); c.lineTo(P[b][0],P[b][1]);
    c.setLineDash(vue[i]?[]:[14,11]); c.strokeStyle=bord; c.lineWidth=vue[i]?lw:lw*.7; c.stroke();
    if(lu>0){ c.globalAlpha=alpha*lu; c.strokeStyle='#212529'; c.lineWidth=lw+8; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=lw+3; c.stroke(); c.globalAlpha=alpha; }
    c.setLineDash([]); });
  P.forEach((p,i)=>{ const lu=Math.min(1,lueurS[i]||0); if(!sommets&&lu<=0) return; const r=lu>0?12+6*lu:9; c.fillStyle=lu>0?coulS:bord; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); c.stroke(); });
  c.restore(); return {P,info,pr:v=>{ const q=pjSd75(v,ry); return [x+q[0]*k,y-q[1]*k]; }}; }
const GOMSd75=['#ff6b6b','#ffd43b','#69db7c','#4dabf7','#f783ac','#9775fa','#ffa94d','#3bc9db'];
/* Une GOMMETTE ronde collée sur un coin : (x, y), r ; cachee = derrière le carton (pâle, bord en pointillés) */
function gommetteSd75(c,x,y,r,coul,{z=1,cachee=false}={}){ if(z<=0) return; r*=Math.min(1.15,z); c.save(); c.globalAlpha=cachee?.6:1; c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=4; if(cachee) c.setLineDash([7,6]); c.stroke(); c.setLineDash([]); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.28,0,7); c.fill(); c.restore(); }
/* Le CARTON (pavé droit) : (x, yb) le bas de devant, k ; ry = il tourne ; ouvert = le dessus ouvert, deux rabats levés ; renvoie aussi vu[i] = le sommet i se voit */
function cartonSd75(c,x,yb,S,k,{ry=0,ouvert=false,cachees=true}={}){ const y=poseYSd75(S,k,yb,ry), s=solideSd75(c,x,y,S,k,{ry,coul:'#d8a46b',bord:'#7a4a1e',lw:5,cachees}); const P=s.P;
  if(ouvert){ c.save(); c.fillStyle='#6b4423'; c.beginPath(); [4,5,6,7].forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); c.fill(); c.strokeStyle='#7a4a1e'; c.lineWidth=5; c.stroke();
    const h=k*.9; c.fillStyle='#c98f55'; for(const [a,b,dx] of [[7,4,-.45],[5,6,.45]]){ c.beginPath(); c.moveTo(P[a][0],P[a][1]); c.lineTo(P[b][0],P[b][1]); c.lineTo(P[b][0]+dx*h,P[b][1]-h); c.lineTo(P[a][0]+dx*h,P[a][1]-h); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
  else { const a=s.pr([0,.8,-.9]), b=s.pr([0,.8,.9]); c.save(); c.strokeStyle='rgba(222,226,230,.9)'; c.lineWidth=k*.22; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); const d=s.pr([0,.8,-.9]), e=s.pr([0,.45,-.9]); c.beginPath(); c.moveTo(d[0],d[1]); c.lineTo(e[0],e[1]); c.stroke(); c.restore(); }
  const vu=P.map((_,i)=>S.F.some((f,j)=>s.info[j].vis&&f.includes(i))); return {...s,vu}; }
/* La face de DEVANT du carton, redessinée par-dessus (elle cache le cou du chaton) */
function devantSd75(c,P){ c.save(); c.fillStyle='#d8a46b'; c.strokeStyle='#7a4a1e'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); [0,1,5,4].forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le CHATON RAYÉ roux, de profil, qui saute : (x, y) le milieu du corps, s (longueur ≈ 230 × s), a = la pente ; vole = 1 : pattes tendues */
function chatonSauteSd75(c,x,y,s,a=0,vole=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const O='#ffa94d', OF='#d9480f';
  c.strokeStyle=O; c.lineWidth=16; c.beginPath(); c.moveTo(-60,-6); c.quadraticCurveTo(-110,-30,-118,-80); c.stroke(); c.strokeStyle=OF; c.lineWidth=16; c.setLineDash([10,14]); c.stroke(); c.setLineDash([]);
  for(const [lx,sg] of [[44,1],[30,1],[-44,-1],[-56,-1]]){ c.strokeStyle=O; c.lineWidth=15; c.beginPath(); c.moveTo(lx,12); c.lineTo(lx+sg*(vole?36:4),vole?34:46); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(lx+sg*(vole?36:4),vole?34:46,9,0,7); c.fill(); }
  c.fillStyle=O; c.strokeStyle='#7c2d12'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,68,30,0,0,7); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle=OF; for(const k of [-40,-18,4,26]){ c.beginPath(); c.moveTo(k,-32); c.lineTo(k+12,-32); c.lineTo(k+4,4); c.closePath(); c.fill(); } c.restore();
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(18,16,32,11,0,0,7); c.fill();
  chatonTeteSd75(c,78,-22,1); c.restore(); }
/* La TÊTE du chaton roux, de face : (x, y), s ; oreilles, rayures, grands yeux, moustaches */
function chatonTeteSd75(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); const O='#ffa94d', OF='#d9480f'; c.strokeStyle='#7c2d12'; c.lineWidth=3; c.lineJoin='round';
  for(const k of [-1,1]){ c.fillStyle=O; c.beginPath(); c.moveTo(k*12,-30); c.lineTo(k*34,-58); c.lineTo(k*40,-12); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#faa2c1'; c.beginPath(); c.moveTo(k*18,-28); c.lineTo(k*32,-48); c.lineTo(k*34,-20); c.closePath(); c.fill(); }
  c.fillStyle=O; c.beginPath(); c.ellipse(0,0,42,36,0,0,7); c.fill(); c.stroke(); c.fillStyle=OF; for(const k of [-12,0,12]){ c.beginPath(); c.moveTo(k-4,-35); c.lineTo(k+4,-35); c.lineTo(k,-20); c.closePath(); c.fill(); }
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,14,20,14,0,0,7); c.fill();
  for(const k of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(k*16,-4,10,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(k*16,-3,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(k*16,-3,2.5,6,0,0,7); c.fill(); }
  c.fillStyle='#f06595'; c.beginPath(); c.moveTo(-6,8); c.lineTo(6,8); c.lineTo(0,15); c.closePath(); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=1.8; for(const k of [-1,1]) for(const d of [-5,3]){ c.beginPath(); c.moveTo(k*18,14+d*.3); c.lineTo(k*52,10+d*1.6); c.stroke(); }
  c.restore(); }
/* La CUISINE : carrelage, placards, plan de travail, sol (dès y = 560) */
function cuisineSd75(c){ c.fillStyle='#e6fcf5'; c.fillRect(-50,-50,1160,660); c.strokeStyle='rgba(12,166,120,.18)'; c.lineWidth=3; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(i*80,180); c.lineTo(i*80,400); c.stroke(); } for(let j=0;j<4;j++){ c.beginPath(); c.moveTo(0,180+j*70); c.lineTo(1060,180+j*70); c.stroke(); }
  c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=4; for(let i=0;i<4;i++){ c.beginPath(); c.rect(40+i*250,20,220,150); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(140+i*250,140,20,8); c.fillStyle='#ffd8a8'; }
  c.fillStyle='#495057'; c.fillRect(-50,400,1160,24); c.fillStyle='#ffd8a8'; c.fillRect(-50,424,1160,136); c.strokeStyle='#d9480f'; for(let i=0;i<5;i++){ c.strokeRect(-30+i*230,436,210,112); }
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(820,330,90,70,10); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(150,350,70,50,8); c.fill();
  c.fillStyle='#dee2e6'; c.fillRect(-50,560,1160,220); c.strokeStyle='rgba(0,0,0,.1)'; c.lineWidth=3; for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(i*140,560); c.lineTo(i*140-80,760); c.stroke(); } c.beginPath(); c.moveTo(-50,640); c.lineTo(1110,640); c.stroke(); }
/* Ti Margo vue dans un MIROIR (tournée vers la gauche) : (x, yBas), s ; bras = la main gauche va vers (mx, my) */
function margoGSd75(c,x,yBas,s,{main=null}={}){ c.save(); c.translate(x,0); c.scale(-1,1); margoSd75(c,0,yBas,s); c.restore();
  if(main){ c.save(); c.strokeStyle='#7cc242'; c.lineWidth=13*s; c.lineCap='round'; const ex=x-10*s, ey=yBas-122*s; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo((ex+main[0])/2,Math.min(ey,main[1])-10,main[0],main[1]); c.stroke(); c.restore(); } }
/* Un POT DE PEINTURE et son pinceau : (x, yBas) */
function peintureSd75(c,x,yBas){ c.save(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-48,yBas-80,96,80,8); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(x,yBas-80,48,12,0,0,7); c.fill(); c.stroke();
  c.save(); c.translate(x+20,yBas-82); c.rotate(.5); c.fillStyle='#8a5a2b'; c.fillRect(-6,-110,12,90); c.fillStyle='#ced4da'; c.fillRect(-9,-24,18,16); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-10,-10,20,26,6); c.fill(); c.restore(); c.restore(); }

FILMS['sommets-aretes-faces']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.57, '01-question':13.115, '01b-reponse':10.69, '02-commentaire':6.595, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['sommets-aretes-faces'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d);
  const CART=paveSd75(2.6,1.6,1.8);
  const finTitre=m0('Mon')-.08, tCh=m0('chaton'), tCa=m0('carton'), tGo=m0('gommette'), tCoin=m0('coin');
  const qCb=mq('Combien'), qCo=mq('coins');
  const rH=mr('haut'), rQ1=mr('Quatre'), rQ2=mr('quatre'), rB=mr('bas'), r8=mr('huit'), r8b=mr('huit',2), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), rAr=mr('arêtes'), rOu=mr('oublie'), rBa=mr('bas',2);
  const cFa=mc('faces'), cCb=mc('combien');
  /* les gommettes : 4 en haut (sommets 4-7) à rQ1, 4 en bas (0-3) à rQ2 ; la n° 5 est collée dès le début */
  const gommettes=(c,T,s,r,tH,tB)=>{ const ord=[5,6,7,4,1,2,3,0]; ord.forEach((v,i)=>{ const t=v===5?-1:(i<4?tH+i*.12:tB+(i-4)*.12); if(T<t) return; gommetteSd75(c,s.P[v][0],s.P[v][1],r,GOMSd75[v],{z:t<0?1:zoom(T,t,.3),cachee:!s.vu[v]}); }); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la cuisine, le chaton saute dans le carton */
      cuisineSd75(c); const t0=1.0, t1=2.5, u=Math.min(1,Math.max(0,(T-t0)/(t1-t0)));
      const s=cartonSd75(c,500,640,CART,100,{ouvert:true}); const P=s.P, cx=(P[4][0]+P[6][0])/2, cy=(P[4][1]+P[6][1])/2;
      if(T<t1){ const x=150+(cx-150)*u, y=520+(cy-60-520)*u-260*u*(1-u)*4*.5; chatonSauteSd75(c,x,y,1.2,u<.5?-.45+u*.6:-.15+(u-.5)*1.2,u>0&&u<1?1:0); }
      else { const hx=cx-10, hy=P[4][1]-120, ry=(P[4][1]+P[5][1])/2; /* le chaton ENTIER dépasse : queue rayée, buste rayé, tête, pattes sur le bord */
        c.save(); c.lineCap='round'; c.strokeStyle='#ffa94d'; c.lineWidth=20; c.beginPath(); c.moveTo(cx+30,cy-10); c.quadraticCurveTo(cx+120,cy-60,cx+95,cy-150); c.stroke(); c.strokeStyle='#d9480f'; c.setLineDash([12,14]); c.stroke(); c.setLineDash([]);
        c.fillStyle='#ffa94d'; c.strokeStyle='#7c2d12'; c.lineWidth=3; c.beginPath(); c.ellipse(hx,hy+78,56,64,0,0,7); c.fill(); c.stroke(); c.clip(); c.fillStyle='#d9480f'; for(const k of [-42,-22,22,42]){ c.beginPath(); c.moveTo(hx+k-6,hy+30); c.lineTo(hx+k+6,hy+30); c.lineTo(hx+k*.8,hy+110); c.closePath(); c.fill(); }
        c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(hx,hy+80,26,40,0,0,7); c.fill(); c.restore();
        chatonTeteSd75(c,hx,hy,1.5); devantSd75(c,P);
        for(const k of [-30,30]){ c.save(); c.fillStyle='#ffa94d'; c.strokeStyle='#7c2d12'; c.lineWidth=3; c.beginPath(); c.ellipse(hx+k,ry+2,20,13,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#7c2d12'; c.lineWidth=2; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(hx+k+d,ry+8); c.lineTo(hx+k+d,ry+14); c.stroke(); } c.restore(); } }
      if(T>=tGo) gommetteSd75(c,P[5][0],P[5][1],18,GOMSd75[5],{z:zoom(T,tGo,.3)}); margoGSd75(c,760,690,1.25,{main:T>=tGo-.6?[P[5][0]+8,P[5][1]+6]:null});
      if(T<tGo) et(c,T,tCh,'mon chaton',260,70,62,ORANGE); else et(c,T,tGo,'une gommette sur chaque coin',528,70,56,ROSE,1);
      et(c,T,tCa,'le carton',190,510,58,BLEU); }
    else if(T>=com){ /* à toi : combien de faces à peindre ? */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      const s=cartonSd75(c,600,680,CART,130); gommettes(c,T,s,20,-1,-1);
      margoSd75(c,130,690,1); peintureSd75(c,250,690);
      et(c,T,cFa,'toutes les faces',600,182,60,BLEU); if(T>=cCb) et(c,T,cCb,`j'en peins combien${NBSP}?`,600,282,58,ROSE); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['8 gommettes',q,OK]],120);
      piegeTA(c,T,'B',130,350,['les arêtes'],LB,LB+.3,rAr+.4,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',130,560,['les coins du bas','oubliés'],LC,rOu,rBa+.4,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* le carton tourne : 4 en haut, 4 en bas */
      ardoise(c); const ry=.55*lu(T,r+.2,1.6); const s=cartonSd75(c,520,680,CART,180,{ry}); gommettes(c,T,s,28,rQ1,rQ2);
      bandeauSd75(c,T,[['4',rQ1],['+',rQ2-.1,J],['4',rQ2],['=',r8-.05],['8',r8,OK],['sommets',r8+.35,OK]],96); }
    else { /* la question : le carton, une gommette sur un coin */
      ardoise(c); const s=cartonSd75(c,540,665,CART,172); gommettes(c,T,s,26,1e9,1e9); margoSd75(c,110,690,.9);
      et(c,T,qCb,`combien de gommettes${NBSP}?`,528,72,58,ROSE); et(c,T,qCo,'pour tous les coins',528,170,58,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Combien de gommettes${NBSP}?`,qCb,mq('de'),mq('gommettes'))],pause:pauseQ,
    choix:[['8','huit'],['12','douze'],['4','quatre']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`8${NBSP}gommettes`,r8b)],suite:[] };
  poserMiniature(outils,q+3,`Combien de<br>gommettes${NBSP}?`,ardoiseMini([['un carton','#ffd43b'],['1 gommette par coin']],600,310));
  return { clips,FIN,titre:"Le chaton et le carton",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
