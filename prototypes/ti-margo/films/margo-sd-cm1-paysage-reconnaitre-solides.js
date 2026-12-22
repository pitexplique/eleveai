/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 74 : « Les bougies de la fabricante de bougies » (micro solide_reconnaitre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-reconnaitre-solides-paysage.json.
   Violette, fabricante de bougies (tablier taché de cire), une abeille. Faces plates : cube, pavé droit, pyramide ; ça roule : boule, cylindre, cône ; pyramide et cône : je regarde le dessous.
   Q1 : bougie sous un tissu, 2 disques, elle roule → C un cylindre (A cône : 1 seul disque ; B boule : aucun disque). Q2 : 6 faces toutes carrées → A un cube (B pavé : 6 rectangles ; C pyramide : triangles et pointe).
   Solides en PERSPECTIVE CAVALIÈRE (fuyantes à 45°, coefficient 0,5), arêtes cachées en pointillés. Le tissu est le même pour les deux questions : il ne laisse rien deviner.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd74P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd74P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisSd74P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* ===== SOLIDES en PERSPECTIVE CAVALIÈRE : fuyantes à 45° vers le haut à droite, réduites de moitié =====
   Un polyèdre = {V, F, E} : V = les sommets (x à droite, y en haut, z vers le FOND), F = les faces, E = les arêtes, dans l'ordre où on les compte. */
/* PAVÉ DROIT : sommets 0-3 en bas (devant gauche, devant droite, fond droite, fond gauche), 4-7 en haut ;
   faces 0 devant, 1 derrière, 2 gauche, 3 droite, 4 dessus, 5 dessous ; arêtes 0-3 en bas, 4-7 en haut, 8-11 debout */
function paveSd74P(L,H,P){ const l=L/2,h=H/2,p=P/2;
  return {V:[[-l,-h,-p],[l,-h,-p],[l,-h,p],[-l,-h,p],[-l,h,-p],[l,h,-p],[l,h,p],[-l,h,p]],
    F:[[0,1,5,4],[2,3,7,6],[3,0,4,7],[1,2,6,5],[4,5,6,7],[0,1,2,3]],
    E:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]}; }
/* PYRAMIDE à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces 0 le fond carré, 1-4 les triangles (devant, droite, derrière, gauche) ; arêtes 0-3 au sol, 4-7 qui montent */
function pyraSd74P(b,H){ const l=b/2,h=H/2;
  return {V:[[-l,-h,-l],[l,-h,-l],[l,-h,l],[-l,-h,l],[0,h,0]], F:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]], E:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]]}; }
const FUSd74P=.3536;
function pjSd74P(v,ry=0){ const co=Math.cos(ry), si=Math.sin(ry), X=v[0]*co+v[2]*si, Z=-v[0]*si+v[2]*co; return [X+Z*FUSd74P, v[1]+Z*FUSd74P, Z]; }
/* le y du centre pour que le point le plus BAS du solide soit à l'écran en yb (il repose sur une planche) */
function poseYSd74P(S,k,yb,ry=0){ return yb+Math.min(...S.V.map(v=>pjSd74P(v,ry)[1]))*k; }
/* Dessine le polyèdre S, centre (x, y), k px par unité ; lueurF / lueurA / lueurS[i] (0 → 1) ; les faces cachées éclairées se voient PAR TRANSPARENCE ;
   verre (0 → 1) : les faces deviennent du verre ; renvoie {P, pr} (pr(v) = le point de l'écran d'un point v du solide) */
function solideSd74P(c,x,y,S,k,{ry=0,coul='#4dabf7',bord='#1d2b3a',lw=6,z=1,alpha=1,lueurF={},lueurA={},lueurS={},sommets=false,cachees=true,verre=0}={}){
  if(z<=0) return null; k*=Math.min(1.12,z);
  const P=S.V.map(v=>{ const q=pjSd74P(v,ry); return [x+q[0]*k,y-q[1]*k]; });
  const m=S.V.reduce((a,v)=>a.map((s,i)=>s+v[i]/S.V.length),[0,0,0]);
  const info=S.F.map(f=>{ const [a,b,d]=f.slice(0,3).map(i=>S.V[i]), u=b.map((s,i)=>s-a[i]), w=d.map((s,i)=>s-a[i]);
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]; const g=f.reduce((s,i)=>s.map((t,j)=>t+S.V[i][j]/f.length),[0,0,0]);
    if(n.reduce((s,t,i)=>s+t*(g[i]-m[i]),0)<0) n=n.map(t=>-t); const L=Math.hypot(...n); n=n.map(t=>t/L);
    const co=Math.cos(ry), si=Math.sin(ry), nx=n[0]*co+n[2]*si, nz=-n[0]*si+n[2]*co, ny=n[1], gp=pjSd74P(g,ry);
    return {vis:-FUSd74P*nx-FUSd74P*ny+nz<-.02, nx, ny, g:[x+gp[0]*k,y-gp[1]*k]}; });
  const ch=f=>{ c.beginPath(); f.forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); };
  c.save(); c.globalAlpha=alpha; c.lineJoin='round'; c.lineCap='round';
  if(verre>0) S.F.forEach((f,i)=>{ if(info[i].vis) return; ch(f); c.fillStyle=coul; c.globalAlpha=alpha*.2*verre; c.fill(); c.globalAlpha=alpha; });
  S.F.forEach((f,i)=>{ const o=info[i]; if(!o.vis) return; ch(f); c.globalAlpha=alpha*(1-.62*verre); c.fillStyle=coul; c.fill();
    if(o.ny>.3){ c.fillStyle=`rgba(255,255,255,${.32*o.ny})`; c.fill(); } else if(o.nx>.3){ c.fillStyle=`rgba(0,0,0,${.24*o.nx})`; c.fill(); } c.globalAlpha=alpha; });
  S.F.forEach((f,i)=>{ const lu=Math.min(1,lueurF[i]||0); if(lu<=0) return; ch(f); c.fillStyle=info[i].vis?`rgba(255,236,120,${.62*lu})`:`rgba(255,212,59,${.45*lu})`; c.fill(); });
  const vue=S.E.map(([a,b])=>S.F.some((f,i)=>{ if(!info[i].vis) return false; const ia=f.indexOf(a), ib=f.indexOf(b); return ia>=0&&ib>=0&&(Math.abs(ia-ib)===1||Math.abs(ia-ib)===f.length-1); }));
  S.E.forEach(([a,b],i)=>{ const lu=Math.min(1,lueurA[i]||0); if(!vue[i]&&!cachees&&lu<=0) return; c.beginPath(); c.moveTo(P[a][0],P[a][1]); c.lineTo(P[b][0],P[b][1]);
    c.setLineDash(vue[i]?[]:[14,11]); c.strokeStyle=bord; c.lineWidth=vue[i]?lw:lw*.7; c.stroke();
    if(lu>0){ c.globalAlpha=alpha*lu; c.strokeStyle='#212529'; c.lineWidth=lw+8; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=lw+3; c.stroke(); c.globalAlpha=alpha; }
    c.setLineDash([]); });
  P.forEach((p,i)=>{ const lu=Math.min(1,lueurS[i]||0); if(!sommets&&lu<=0) return; const r=lu>0?12+6*lu:9; c.fillStyle=lu>0?'#e03131':bord; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); c.stroke(); });
  c.restore(); return {P,info,pr:v=>{ const q=pjSd74P(v,ry); return [x+q[0]*k,y-q[1]*k]; }}; }
/* Un CYLINDRE debout : (x, yBas) = le centre du disque du bas ; r ; h ; la moitié cachée du disque du bas en pointillés ; lueurD éclaire les deux disques */
function cylindreSd74P(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,lueurD=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
  c.save(); c.lineJoin='round';
  c.beginPath(); c.moveTo(x-r,yH); c.lineTo(x-r,yBas); c.ellipse(x,yBas,r,e,0,Math.PI,0,true); c.lineTo(x+r,yH); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.25)'); g.addColorStop(.35,'rgba(255,255,255,.28)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  c.setLineDash([13,11]); c.lineWidth=4*k; c.beginPath(); c.ellipse(x,yBas,r,e,0,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]);
  const ld=Math.min(1,lueurD);
  if(ld>0){ c.fillStyle=`rgba(255,212,59,${.55*ld})`; c.beginPath(); c.ellipse(x,yBas,r,e,0,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); }
  c.fillStyle=coul; c.beginPath(); c.ellipse(x,yH,r,e,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.3)'; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  if(ld>0){ c.fillStyle=`rgba(255,212,59,${.65*ld})`; c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); }
  c.restore(); }
/* Un CÔNE, la pointe en haut : (x, y) = le centre du disque ; r ; h ; la moitié cachée du disque en pointillés ; lueurD le disque, lueurP la pointe */
function coneSd74P(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,lueurD=0,lueurP=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); r*=k; h*=k; const e=r*.32, yP=y-h;
  c.save(); c.lineJoin='round';
  c.beginPath(); c.moveTo(x-r,y); c.lineTo(x,yP); c.lineTo(x+r,y); c.ellipse(x,y,r,e,0,0,Math.PI); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.22)'); g.addColorStop(.35,'rgba(255,255,255,.25)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  c.setLineDash([13,11]); c.lineWidth=4*k; c.beginPath(); c.ellipse(x,y,r,e,0,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]);
  const ld=Math.min(1,lueurD); if(ld>0){ c.fillStyle=`rgba(255,212,59,${.55*ld})`; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); }
  if(lueurP>0){ const l=Math.min(1,lueurP); c.fillStyle=`rgba(255,236,120,${.7*l})`; c.beginPath(); c.arc(x,yP,30*k,0,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(x,yP,12*k,0,7); c.fill(); }
  c.restore(); }
/* Une BOULE : (x, y) le centre ; r ; a = l'angle (elle roule) */
function bouleSd74P(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); r*=k;
  c.save(); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
/* La MÈCHE d'une bougie, plantée en (x, y) */
function mecheSd74P(c,x,y,s=1){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5*s; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+2*s,y-14*s,x+7*s,y-24*s); c.stroke(); c.restore(); }
/* Une PLANCHE en bois vue en cavalière, tenue au mur par deux équerres : le bord de devant de x0 à x1 en y */
function plancheSd74P(c,x0,x1,y,d=64){ const e=d*.71; c.save(); c.lineJoin='round';
  c.fillStyle='#6b4423'; for(const xx of [x0+70,x1-90]){ c.beginPath(); c.moveTo(xx,y+20); c.lineTo(xx+20,y+20); c.lineTo(xx+20,y+86); c.closePath(); c.fill(); c.fillRect(xx,y+20,20,8); }
  c.fillStyle='#c08552'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x0+e,y-e); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#9c6436'; c.beginPath(); c.rect(x0,y,x1-x0,20); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x1+e,y-e+20); c.lineTo(x1,y+20); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une TABLE de travail : le dessus de x0 à x1 (bord de devant en y), deux pieds jusqu'au sol yS */
function tableSd74P(c,x0,x1,y,yS){ const e=36; c.save(); c.fillStyle='#7a4a24'; c.strokeStyle='#4a2c12'; c.lineWidth=3; for(const xx of [x0+16,x1-40]){ c.beginPath(); c.rect(xx,y+20,24,yS-y-20); c.fill(); c.stroke(); }
  c.fillStyle='#b07a45'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x0+e,y-e); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8f5a2e'; c.beginPath(); c.rect(x0,y,x1-x0,22); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x1+e,y-e+22); c.lineTo(x1,y+22); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le TISSU qui cache une bougie : (x, yBas) le bas, w, h ; u = 0 → 1 : il tombe (s'affaisse en tas), puis disparaît (a = opacité) ; « ? » dessus */
function tissuSd74P(c,x,yBas,w,h,coul,{u=0,a=1,point=0}={}){ if(a<=0) return; const H=h*(1-u)+42*u, W=w*(1+.18*u); c.save(); c.globalAlpha=a; c.lineJoin='round';
  c.beginPath(); c.moveTo(x-W/2,yBas); c.bezierCurveTo(x-W*.5,yBas-H*.55,x-W*.42,yBas-H,x,yBas-H); c.bezierCurveTo(x+W*.42,yBas-H,x+W*.5,yBas-H*.55,x+W/2,yBas);
  for(let i=6;i>=0;i--){ c.quadraticCurveTo(x-W/2+W*(i+.5)/7,yBas+12,x-W/2+W*i/7,yBas); } c.closePath();
  c.fillStyle=coul; c.fill(); c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=8; c.lineCap='round'; for(const k of [-.28,0,.28]){ c.beginPath(); c.moveTo(x+k*W*.6,yBas-H*.72); c.quadraticCurveTo(x+k*W*.9,yBas-H*.35,x+k*W*1.1,yBas-6); c.stroke(); }
  if(point>0&&u<.2){ ecrire(c,'?',x,yBas-H*.52,110*Math.min(1.08,point),'#fff'); }
  c.restore(); }
/* VIOLETTE, la fabricante de bougies : haut violet, tablier blanc TACHÉ DE CIRE de toutes les couleurs, cheveux longs */
function violetteSd74P(c,x,yBas,s,{brasD=null,brasG=null}={}){ persoSd74P(c,x,yBas,s,{haut:'#7048e8',bas:'#495057',tablier:'#f1f3f5',peau:'#f1c27d',cheveux:'#8a4b1c',coupe:'long',bottes:'#5c3a1e',brasD,brasG});
  c.save(); c.translate(x,yBas); c.scale(s,s); for(const [a,b,r,col] of [[-20,-300,10,'#f783ac'],[20,-262,12,'#74c0fc'],[-14,-205,9,'#ffd43b'],[22,-170,11,'#8ce99a'],[-24,-140,8,'#ffa94d'],[6,-232,7,'#e599f7'],[-4,-330,7,'#ffa94d']]){ c.fillStyle=col; c.beginPath(); c.ellipse(a,b,r,r*.78,.3,0,7); c.fill(); } c.restore(); }
/* Une ABEILLE posée : (x, y) le centre du corps, s (longueur ≈ 130 × s) ; les pattes touchent y + 32 × s ; T fait vibrer les ailes */
function abeilleSd74P(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#212529'; c.lineWidth=4; for(const k of [-16,0,16]){ c.beginPath(); c.moveTo(k,16); c.lineTo(k-5,32); c.stroke(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(0,0,44,28,0,0,7); c.fill(); c.save(); c.clip(); c.fillStyle='#212529'; for(const k of [-20,0,20]) c.fillRect(k-6,-30,12,60); c.restore();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,44,28,0,0,7); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(-42,-6); c.lineTo(-60,0); c.lineTo(-42,6); c.closePath(); c.fill();
  c.beginPath(); c.arc(50,-4,21,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(58,-10,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(60,-10,3.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(54,-22); c.quadraticCurveTo(60,-44,74,-46); c.moveTo(44,-23); c.quadraticCurveTo(42,-46,54,-54); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(74,-46,4,0,7); c.arc(54,-54,4,0,7); c.fill();
  const f=Math.sin(T*28)*.12; c.fillStyle='rgba(231,245,255,.85)'; c.strokeStyle='#4dabf7'; c.lineWidth=2.5;
  for(const [a,r] of [[-.35,1],[-.85,.8]]){ c.save(); c.translate(4,-22); c.rotate(a+f); c.beginPath(); c.ellipse(0,-26*r,15*r,30*r,0,0,7); c.fill(); c.stroke(); c.restore(); }
  c.restore(); }
/* Un POT DE MIEL : (x, yBas) */
function mielSd74P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f59f00'; c.strokeStyle='#a35d00'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-78,68,78,14); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.roundRect(-24,-66,12,48,6); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-40,-96,80,22,8); c.fill(); c.fillStyle='#fff'; for(const k of [-28,-8,12]){ c.fillRect(k,-94,10,8); c.fillRect(k+10,-86,10,8); } c.restore(); }
/* Un RAYON DE MIEL (alvéoles) accroché au mur : (x, y) le coin haut gauche */
function alveolesSd74P(c,x,y){ c.save(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-12,y-12,214,176,10); c.fill(); const r=21;
  for(let l=0;l<4;l++) for(let k=0;k<5;k++){ const cx=x+18+k*r*1.75+(l%2)*r*.87, cy=y+20+l*r*1.5; if(cx>x+190) continue; c.beginPath(); for(let i=0;i<6;i++){ const a=Math.PI/6+i*Math.PI/3; c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); } c.closePath(); c.fillStyle=(k+l)%3?'#fab005':'#ffd43b'; c.fill(); c.strokeStyle='#e67700'; c.lineWidth=3; c.stroke(); }
  c.restore(); }
/* La CIRE qui fond : réchaud + casserole, vapeur ; (x, yBas) */
function cireSd74P(c,x,yBas,T){ c.save(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-80,yBas-34,160,34,6); c.fill(); c.fillStyle='#fa5252'; c.fillRect(x-50,yBas-40,100,6);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-66,yBas-130,132,92,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+66,yBas-112); c.lineTo(x+122,yBas-120); c.lineWidth=10; c.stroke();
  c.fillStyle='#ffe066'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-130,66,14,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.lineCap='round'; for(const k of [-28,4,34]){ const o=(T*30+k*3)%60; c.globalAlpha=1-o/60; c.beginPath(); c.moveTo(x+k,yBas-150-o); c.quadraticCurveTo(x+k+14,yBas-170-o,x+k,yBas-190-o); c.stroke(); } c.restore(); }
/* Un MOULE ouvert, en silicone : (x, yBas) */
function mouleSd74P(c,x,yBas,w,h,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-w/2,yBas); c.ellipse(x,yBas,w/2,w*.15,0,Math.PI,0,true); c.lineTo(x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x,yBas-h,w/2,w*.15,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un FLACON de couleur : (x, yBas) */
function flaconSd74P(c,x,yBas,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-18,yBas-56,36,56,8); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.fillRect(x-8,yBas-72,16,16); c.restore(); }
/* L'ATELIER qui sent le miel : mur, rayon de miel, pots de miel, étagère de bougies, établi (dessus à y = 500), sol */
function atelierSd74P(c,T){ c.fillStyle='#f6e2c0'; c.fillRect(-140,-60,1340,860); c.fillStyle='#b98250'; c.fillRect(-140,640,1340,200); c.strokeStyle='rgba(0,0,0,.15)'; c.lineWidth=3; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(-140,660+i*24); c.lineTo(1200,660+i*24); c.stroke(); }
  alveolesSd74P(c,-60,70); plancheSd74P(c,-110,180,330,40); mielSd74P(c,-30,322); mielSd74P(c,80,322,.9);
  plancheSd74P(c,560,1080,250,40); const ks=20;
  solideSd74P(c,610,poseYSd74P(paveSd74P(2,2,2),ks,244),paveSd74P(2,2,2),ks,{coul:'#ffd43b',lw:3}); cylindreSd74P(c,700,236,22,58,{coul:'#74c0fc'}); solideSd74P(c,790,poseYSd74P(pyraSd74P(2,2.8),ks,244),pyraSd74P(2,2.8),ks,{coul:'#b197fc',lw:3});
  bouleSd74P(c,880,214,28,{coul:'#ffa94d'}); coneSd74P(c,970,238,26,66,{coul:'#8ce99a'}); solideSd74P(c,1050,poseYSd74P(paveSd74P(2.4,1.4,1.4),ks,244),paveSd74P(2.4,1.4,1.4),ks,{coul:'#f783ac',lw:3});
  tableSd74P(c,470,1080,500,700); cireSd74P(c,580,486,T); flaconSd74P(c,700,486,'#e64980'); flaconSd74P(c,746,486,'#1c7ed6'); mouleSd74P(c,830,486,64,52,'#ff922b'); mouleSd74P(c,910,486,64,52,'#20c997'); }

FILMS['reconnaitre-solides']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.87, '01-plats':12.94, '02-roulent':11.425, '03-pointe':10.83, '04-question':17.585, '04b-reponse':11.99, '05-question':19.11, '05b-reponse':13.835, '06-appris':12.59, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['reconnaitre-solides'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:38px!important;line-height:1.08;}'; document.head.append(s2); } /* « Un pavé droit, comme une brique » sur 2 lignes, « Une pyramide » sur 1 */
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d);
  const CUBE=paveSd74P(2,2,2), PAVE=paveSd74P(2.6,1.4,1.4), PYR=pyraSd74P(2,2.8), PYR3=pyraSd74P(2.2,3);
  const finTitre=m0('Violette')-.08, tFa=m0('fabrique'), tCi=m0('cire'), tCo=m0('couleur'), tMo=m0('moules'), tSo=m0('solides');
  const aPl=m1('plates'), aCu=m1('cube'), aTo=m1('toutes'), aCa=m1('carrés'), aPa=m1('pavé'), aBo=m1('boîte'), aPy=m1('pyramide'), aPo=m1('pointe');
  const bRo=m2('rouler'), bBo=m2('boule'), bRd=m2('ronde'), bCy=m2('cylindre'), bDi=m2('disque'), bCo=m2('cône'), bDi2=m2('disque',2), bPo=m2('pointe');
  const cPo=m3('pointe'), cDe=m3('dessous'), cDr=m3('droits'), cRo=m3('rond');
  const dMy=mq1('mystère'), d2=mq1('deux'), dRo=mq1('rouler');
  const eDe=mr1('Deux'), eDi=mr1('disques'), eRo=mr1('roule'), eCo=mr1('cône'), eSe=mr1('seul'), ePo=mr1('pointe'), eBo=mr1('boule'), eAu=mr1('aucune'), ePl=mr1('plate');
  const fMy=mq2('mystère'), f6=mq2('six'), fCa=mq2('carrés');
  const g6=mr2('Six'), gFa=mr2('faces'), gCa=mr2('carrées'), gBr=mr2('brique'), gRe=mr2('rectangles'), gPy=mr2('pyramide'), gTr=mr2('triangles'), gPo=mr2('pointe');
  const hPl=mA('plates'), hCu=mA('cube'), hPa=mA('pavé'), hPy=mA('pyramide'), hRo=mA('roulent'), hBo=mA('boule'), hCy=mA('cylindre'), hCo=mA('cône'), hCh=mA('choisir'), hDe=mA('dessous');
  const exp1=eDe-.15, exp2=g6-.15;
  /* la scène des questions : Violette, la table, la bougie (dessin) sous le tissu (coul) ; chute = l'instant où le tissu tombe (null : il reste) */
  const sceneQ=(c,T,bougie,coul,tPt,chute)=>{ tableSd74P(c,170,470,520,700); violetteSd74P(c,60,700,.8,{brasD:[[112,-322],[176,-392]]});
    const u=chute===null?0:lu(T,chute,1); if(u>.45) bougie(c); /* la bougie reste invisible tant que le tissu ne tombe pas : aucun indice */
    const a=chute===null?1:1-lu(T,chute+1.05,.4); tissuSd74P(c,330,516,300,282,coul,{u,a,point:T>=tPt?zoom(T,tPt,.4):0}); };
  const bougieCyl=c=>{ cylindreSd74P(c,330,486,95,220,{coul:'#e8590c'}); mecheSd74P(c,330,266); };
  const bougieCube=c=>{ const y=poseYSd74P(CUBE,85,508); const s=solideSd74P(c,322,y,CUBE,85,{coul:'#ffd43b'}); const m=s.pr([0,1,0]); mecheSd74P(c,m[0],m[1]); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisSd74P(c,T,1,-30,170,[`des faces plates${NBSP}:`,'cube, pavé droit, pyramide'],hPl,{taille:54,coul:'#74c0fc'});
      apprisSd74P(c,T,2,-30,380,[`ça roule${NBSP}:`,'boule, cylindre, cône'],hRo,{taille:54,coul:'#ffd43b'});
      apprisSd74P(c,T,3,-30,590,['je regarde le dessous'],hDe,{taille:54,coul:'#8ce99a'});
      if(T>=hCu) solideSd74P(c,905,215,CUBE,24,{coul:'#ffd43b',lw:4,z:zoom(T,hCu,.3)}); if(T>=hPa) solideSd74P(c,998,222,PAVE,24,{coul:'#f783ac',lw:4,z:zoom(T,hPa,.3)}); if(T>=hPy) solideSd74P(c,1080,212,PYR,22,{coul:'#b197fc',lw:4,z:zoom(T,hPy,.3)});
      if(T>=hBo) bouleSd74P(c,905,420,34,{coul:'#ffa94d',z:zoom(T,hBo,.3)}); if(T>=hCy) cylindreSd74P(c,998,450,28,64,{coul:'#74c0fc',z:zoom(T,hCy,.3)}); if(T>=hCo) coneSd74P(c,1082,452,32,76,{coul:'#8ce99a',z:zoom(T,hCo,.3)});
      if(T>=hDe){ solideSd74P(c,940,595,PYR,26,{coul:'#b197fc',lw:4,lueurF:{0:lu(T,hDe+.3)}}); coneSd74P(c,1070,622,34,80,{coul:'#8ce99a',lueurD:lu(T,hDe+.3)}); } }
    else if(T>=exp2){ /* le cube jaune : 6 faces, toutes carrées */
      plancheSd74P(c,-80,330,390); const s=solideSd74P(c,120,poseYSd74P(CUBE,85,380),CUBE,85,{coul:'#ffd43b',lueurF:Object.fromEntries([0,3,4,1,2,5].map((f,i)=>[f,T<gBr?lu(T,gFa+i*.12,.2):0]))}); const m=s.pr([0,1,0]); mecheSd74P(c,m[0],m[1]);
      et(c,T,g6,'6 faces',378,200,52,BLEU); et(c,T,gCa,'6 carrés',378,320,52,VERT);
      piegeTA(c,T,'B',-54,530,['6 rectangles'],gBr-.2,gBr+.3,gRe+.5,{taille:56}); piegeTA(c,T,'C',-54,640,['des triangles,','et une pointe'],gPy-.2,gTr,gPo+.4,{taille:50}); }
    else if(T>=r2){ /* le tissu tombe : un cube jaune */
      sceneQ(c,T,bougieCube,'#3b5bdb',1e9,r2+.15); et(c,T,r2-5,'6 faces',300,62,54,BLEU); et(c,T,r2-5,'toutes carrées',300,158,54,ROSE); }
    else if(T>=q2){ /* autre mystère : 6 faces, toutes carrées */
      sceneQ(c,T,bougieCube,'#3b5bdb',fMy,null); et(c,T,f6,'6 faces',300,62,54,BLEU); et(c,T,fCa,'toutes carrées',300,158,54,ROSE); }
    else if(T>=exp1){ /* la bougie cylindrique : 2 disques, elle roule */
      plancheSd74P(c,-80,330,390); cylindreSd74P(c,110,353,85,210,{coul:'#e8590c',lueurD:T<eCo?lu(T,eDi):0}); mecheSd74P(c,110,143);
      et(c,T,eDe,'2 disques',378,200,52,BLEU); et(c,T,eRo,'ça roule',378,320,52,ROSE);
      piegeTA(c,T,'A',-54,530,['1 seul disque'],eCo-.2,eSe,ePo+.4,{taille:56}); piegeTA(c,T,'B',-54,640,['aucun disque'],eBo-.15,eAu,ePl+.4,{taille:56}); }
    else if(T>=r1){ /* le tissu tombe : une grosse bougie cylindrique */
      sceneQ(c,T,bougieCyl,'#c2255c',1e9,r1+.15); et(c,T,r1-5,'2 disques',300,62,54,BLEU); et(c,T,r1-5,'elle roule',300,158,54,ROSE); }
    else if(T>=q1){ /* une bougie mystère sous le tissu : 2 disques, elle roule */
      sceneQ(c,T,bougieCyl,'#c2255c',dMy,null); et(c,T,d2,'2 disques',300,62,54,BLEU); et(c,T,dRo,'elle roule',300,158,54,ROSE); }
    else if(T>=l3){ /* la pyramide et le cône : je regarde le dessous */
      plancheSd74P(c,-60,1060,500,70); const lp=lu(T,cPo), ld=lu(T,cDe,.5);
      const p=solideSd74P(c,220,poseYSd74P(PYR3,95,488),PYR3,95,{coul:'#b197fc',lueurS:{4:lp},lueurF:{0:ld}}); const m=p.pr([0,1.5,0]); mecheSd74P(c,m[0],m[1]);
      coneSd74P(c,740,466,120,300,{coul:'#8ce99a',lueurP:lp,lueurD:ld}); mecheSd74P(c,740,150);
      et(c,T,cPo,'deux solides à pointe',520,62,56,ORANGE);
      et(c,T,cDr,'base carrée,',230,578,48,BLEU); et(c,T,cDr+.5,'faces plates',230,666,48,BLEU);
      et(c,T,cRo,'base ronde,',740,578,48,VERT); et(c,T,cRo+.5,'il roule',740,666,48,VERT); }
    else if(T>=l2){ /* ça peut rouler : la boule, le cylindre, le cône */
      plancheSd74P(c,-70,1080,560); const dx=T>=bRo&&T<bRo+2.4?42*Math.sin((T-bRo)/2.4*2*Math.PI):0;
      bouleSd74P(c,130+dx,430,104,{a:dx/104*2,coul:'#ffa94d'}); mecheSd74P(c,130+dx,326);
      cylindreSd74P(c,520,506,88,220,{coul:'#74c0fc',lueurD:T<bCo?lu(T,bDi):0}); mecheSd74P(c,520,286);
      coneSd74P(c,900,506,104,262,{coul:'#8ce99a',lueurD:lu(T,bDi2),lueurP:lu(T,bPo)}); mecheSd74P(c,900,244);
      et(c,T,bRo,'ça peut rouler',520,70,60,ORANGE);
      et(c,T,bBo,'la boule',130,650,56,BLEU); et(c,T,bCy,'le cylindre',520,650,56,BLEU); et(c,T,bCo,'le cône',900,650,56,BLEU); }
    else if(T>=l1){ /* que des faces plates : le cube, le pavé droit, la pyramide */
      plancheSd74P(c,-70,1080,560);
      const cu=solideSd74P(c,110,poseYSd74P(CUBE,95,548),CUBE,95,{coul:'#ffd43b',lueurF:T<aPa?Object.fromEntries([0,1,2,3,4,5].map(f=>[f,lu(T,aTo,.6)])):{}}); let m=cu.pr([0,1,0]); mecheSd74P(c,m[0],m[1]);
      const pa=solideSd74P(c,500,poseYSd74P(PAVE,95,548),PAVE,95,{coul:'#f783ac'}); m=pa.pr([0,.7,0]); mecheSd74P(c,m[0],m[1]);
      const py=solideSd74P(c,890,poseYSd74P(PYR,95,548),PYR,95,{coul:'#b197fc',lueurS:{4:lu(T,aPo)}}); m=py.pr([0,1.4,0]); mecheSd74P(c,m[0],m[1]);
      et(c,T,aPl,'que des faces plates',520,70,60,ORANGE);
      et(c,T,aCu,'le cube',110,650,56,BLEU); et(c,T,aPa,'le pavé droit',490,650,56,BLEU); et(c,T,aPy,'la pyramide',905,650,56,BLEU); }
    else { /* l'accroche : l'atelier qui sent le miel */
      atelierSd74P(c,T);
      const yP=poseYSd74P(PYR,30,300); violetteSd74P(c,300,700,1,{brasD:[[100,-300],[130,-398]]}); const p=solideSd74P(c,430,yP,PYR,30,{coul:'#b197fc',lw:4}); const m=p.pr([0,1.4,0]); mecheSd74P(c,m[0],m[1],.8);
      const yC=poseYSd74P(CUBE,40,488), cu=solideSd74P(c,1010,yC,CUBE,40,{coul:'#ffd43b',lw:4}); const mc=cu.pr([-.5,1,0]); mecheSd74P(c,mc[0]+36,mc[1]-2,.8);
      const atterri=Math.min(1,T/2.2), bx=1010+(1-atterri)*160, by=mc[1]-32*1.05-(1-atterri)*150+(atterri<1?6*Math.sin(T*9):0); abeilleSd74P(c,bx-20,by,1.05,T);
      et(c,T,finTitre+.08,'Violette',300,66,58,BLEU); if(T<tSo) et(c,T,tFa,'fabricante de bougies',780,66,52,VERT);
      et(c,T,tCi,'la cire',590,578,50,ORANGE); et(c,T,tCo,'la couleur',735,662,48,ROSE); et(c,T,tMo,'les moules',895,578,48,ORANGE);
      if(T>=tSo) et(c,T,tSo,`des solides${NBSP}!`,780,66,58,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`Quel est ce solide${NBSP}?`,mq1('Quel'),mq1('est'),mq1('ce'),mq1('solide'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un cône','cône'],['Une boule','boule'],['Un cylindre','cylindre']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('un cylindre',mr1('un'),mr1('cylindre'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Quel est ce solide${NBSP}?`,mq2('Quel'),mq2('est'),mq2('ce'),mq2('solide'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Un cube','cube'],['Un pavé droit,<br>comme une brique','pavé'],['Une pyramide','pyramide']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('un cube',mr2('un'),mr2('cube'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+5,'Reconnaître<br>les solides');
  return { clips,FIN,titre:"Les bougies de la fabricante de bougies",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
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
