/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 75 : « Les terrariums du fabricant de terrariums » (micro solide_sommet_arete_face), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-sommets-aretes-faces-paysage.json.
   Elias, fabricant de terrariums (gants, lunettes de protection), un gecko orange. Pavé droit en verre : 6 faces (par paires), 12 arêtes (4 en haut, 4 en bas, 4 debout), 8 sommets (4 en haut, 4 en bas).
   Q1 : cube, une bande de colle par arête → B 12 (A 6 : les faces ; C 8 : les sommets). Q2 : pyramide à fond carré, plaques avec le fond → C 5 = 4 + 1 (A 4 : le fond oublié ; B 8 : les arêtes).
   Solides en PERSPECTIVE CAVALIÈRE (fuyantes à 45°, coefficient 0,5), arêtes cachées en pointillés : les cachés se comptent aussi.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd75P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd75P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd75P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* ===== SOLIDES en PERSPECTIVE CAVALIÈRE : fuyantes à 45° vers le haut à droite, réduites de moitié =====
   Un polyèdre = {V, F, E} : V = les sommets (x à droite, y en haut, z vers le FOND), F = les faces, E = les arêtes, dans l'ordre où on les compte. */
/* PAVÉ DROIT : sommets 0-3 en bas (devant gauche, devant droite, fond droite, fond gauche), 4-7 en haut ;
   faces 0 devant, 1 derrière, 2 gauche, 3 droite, 4 dessus, 5 dessous ; arêtes 0-3 en bas, 4-7 en haut, 8-11 debout */
function paveSd75P(L,H,P){ const l=L/2,h=H/2,p=P/2;
  return {V:[[-l,-h,-p],[l,-h,-p],[l,-h,p],[-l,-h,p],[-l,h,-p],[l,h,-p],[l,h,p],[-l,h,p]],
    F:[[0,1,5,4],[2,3,7,6],[3,0,4,7],[1,2,6,5],[4,5,6,7],[0,1,2,3]],
    E:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]}; }
/* PYRAMIDE à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces 0 le fond carré, 1-4 les triangles (devant, droite, derrière, gauche) ; arêtes 0-3 au sol, 4-7 qui montent */
function pyraSd75P(b,H){ const l=b/2,h=H/2;
  return {V:[[-l,-h,-l],[l,-h,-l],[l,-h,l],[-l,-h,l],[0,h,0]], F:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]], E:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]]}; }
const FUSd75P=.3536;
function pjSd75P(v,ry=0){ const co=Math.cos(ry), si=Math.sin(ry), X=v[0]*co+v[2]*si, Z=-v[0]*si+v[2]*co; return [X+Z*FUSd75P, v[1]+Z*FUSd75P, Z]; }
/* le y du centre pour que le point le plus BAS du solide soit à l'écran en yb (il repose sur une planche) */
function poseYSd75P(S,k,yb,ry=0){ return yb+Math.min(...S.V.map(v=>pjSd75P(v,ry)[1]))*k; }
/* Dessine le polyèdre S, centre (x, y), k px par unité ; lueurF / lueurA / lueurS[i] (0 → 1) ; les faces cachées éclairées se voient PAR TRANSPARENCE ;
   verre (0 → 1) : les faces deviennent du verre ; renvoie {P, pr} (pr(v) = le point de l'écran d'un point v du solide) */
function solideSd75P(c,x,y,S,k,{ry=0,coul='#4dabf7',bord='#1d2b3a',lw=6,z=1,alpha=1,lueurF={},lueurA={},lueurS={},sommets=false,cachees=true,verre=0,dedans=null,coulS='#e03131',coulF={}}={}){
  if(z<=0) return null; k*=Math.min(1.12,z);
  const P=S.V.map(v=>{ const q=pjSd75P(v,ry); return [x+q[0]*k,y-q[1]*k]; });
  const m=S.V.reduce((a,v)=>a.map((s,i)=>s+v[i]/S.V.length),[0,0,0]);
  const info=S.F.map(f=>{ const [a,b,d]=f.slice(0,3).map(i=>S.V[i]), u=b.map((s,i)=>s-a[i]), w=d.map((s,i)=>s-a[i]);
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]; const g=f.reduce((s,i)=>s.map((t,j)=>t+S.V[i][j]/f.length),[0,0,0]);
    if(n.reduce((s,t,i)=>s+t*(g[i]-m[i]),0)<0) n=n.map(t=>-t); const L=Math.hypot(...n); n=n.map(t=>t/L);
    const co=Math.cos(ry), si=Math.sin(ry), nx=n[0]*co+n[2]*si, nz=-n[0]*si+n[2]*co, ny=n[1], gp=pjSd75P(g,ry);
    return {vis:-FUSd75P*nx-FUSd75P*ny+nz<-.02, nx, ny, g:[x+gp[0]*k,y-gp[1]*k]}; });
  const ch=f=>{ c.beginPath(); f.forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); };
  c.save(); c.globalAlpha=alpha; c.lineJoin='round'; c.lineCap='round';
  if(verre>0) S.F.forEach((f,i)=>{ if(info[i].vis) return; ch(f); c.fillStyle=coul; c.globalAlpha=alpha*.2*verre; c.fill(); c.globalAlpha=alpha; });
  if(dedans) dedans(c,P);
  S.F.forEach((f,i)=>{ const o=info[i]; if(!o.vis) return; ch(f); c.globalAlpha=alpha*(1-.62*verre); c.fillStyle=coul; c.fill();
    if(o.ny>.3){ c.fillStyle=`rgba(255,255,255,${.32*o.ny})`; c.fill(); } else if(o.nx>.3){ c.fillStyle=`rgba(0,0,0,${.24*o.nx})`; c.fill(); } c.globalAlpha=alpha; });
  S.F.forEach((f,i)=>{ const lu=Math.min(1,lueurF[i]||0); if(lu<=0) return; ch(f); c.fillStyle=coulF[i]?`rgba(${coulF[i]},${(info[i].vis?.62:.55)*lu})`:info[i].vis?`rgba(255,236,120,${.62*lu})`:`rgba(255,212,59,${.45*lu})`; c.fill(); });
  const vue=S.E.map(([a,b])=>S.F.some((f,i)=>{ if(!info[i].vis) return false; const ia=f.indexOf(a), ib=f.indexOf(b); return ia>=0&&ib>=0&&(Math.abs(ia-ib)===1||Math.abs(ia-ib)===f.length-1); }));
  S.E.forEach(([a,b],i)=>{ const lu=Math.min(1,lueurA[i]||0); if(!vue[i]&&!cachees&&lu<=0) return; c.beginPath(); c.moveTo(P[a][0],P[a][1]); c.lineTo(P[b][0],P[b][1]);
    c.setLineDash(vue[i]?[]:[14,11]); c.strokeStyle=bord; c.lineWidth=vue[i]?lw:lw*.7; c.stroke();
    if(lu>0){ c.globalAlpha=alpha*lu; c.strokeStyle='#212529'; c.lineWidth=lw+8; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=lw+3; c.stroke(); c.globalAlpha=alpha; }
    c.setLineDash([]); });
  P.forEach((p,i)=>{ const lu=Math.min(1,lueurS[i]||0); if(!sommets&&lu<=0) return; const r=lu>0?12+6*lu:9; c.fillStyle=lu>0?coulS:bord; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); c.stroke(); });
  c.restore(); return {P,info,pr:v=>{ const q=pjSd75P(v,ry); return [x+q[0]*k,y-q[1]*k]; }}; }
/* Une PLANCHE en bois vue en cavalière, tenue au mur par deux équerres : le bord de devant de x0 à x1 en y */
function plancheSd75P(c,x0,x1,y,d=64,eq=66){ const e=d*.71; c.save(); c.lineJoin='round';
  c.fillStyle='#6b4423'; for(const xx of [x0+70,x1-90]){ c.beginPath(); c.moveTo(xx,y+20); c.lineTo(xx+20,y+20); c.lineTo(xx+20,y+20+eq); c.closePath(); c.fill(); c.fillRect(xx,y+20,20,8); }
  c.fillStyle='#c08552'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x0+e,y-e); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#9c6436'; c.beginPath(); c.rect(x0,y,x1-x0,20); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x1+e,y-e+20); c.lineTo(x1,y+20); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une TABLE de travail : le dessus de x0 à x1 (bord de devant en y), deux pieds jusqu'au sol yS */
function tableSd75P(c,x0,x1,y,yS){ const e=36; c.save(); c.fillStyle='#7a4a24'; c.strokeStyle='#4a2c12'; c.lineWidth=3; for(const xx of [x0+16,x1-40]){ c.beginPath(); c.rect(xx,y+20,24,yS-y-20); c.fill(); c.stroke(); }
  c.fillStyle='#b07a45'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x0+e,y-e); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8f5a2e'; c.beginPath(); c.rect(x0,y,x1-x0,22); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+e,y-e); c.lineTo(x1+e,y-e+22); c.lineTo(x1,y+22); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* ELIAS, le fabricant de terrariums : chemise bleu canard, GANTS bleus, LUNETTES de protection ; brasD / brasG = [coude, main] */
function eliasSd75P(c,x,yBas,s,{brasD=null,brasG=null}={}){ const D=brasD||[[92,-290],[62,-240]], G=brasG||[[-92,-290],[-58,-236]];
  persoSd75P(c,x,yBas,s,{haut:'#0b7285',bas:'#343a40',peau:'#8d5524',cheveux:'#212529',coupe:'court',bottes:'#5c3a1e',brasD:D,brasG:G});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3; for(const [co,ma] of [D,G]){ c.beginPath(); c.arc(ma[0],ma[1],21,0,7); c.fill(); c.stroke(); const ux=ma[0]-co[0], uy=ma[1]-co[1], L=Math.hypot(ux,uy); c.lineWidth=16; c.strokeStyle='#4dabf7'; c.beginPath(); c.moveTo(ma[0]-ux/L*30,ma[1]-uy/L*30); c.lineTo(ma[0],ma[1]); c.stroke(); c.lineWidth=3; c.strokeStyle='#1864ab'; }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(-42,-468); c.lineTo(42,-468); c.stroke(); c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-480,68,28,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-480); c.lineTo(0,-452); c.stroke(); c.restore(); }
/* Le GECKO ORANGE, vu de dessus (il grimpe sur le verre) : (x, y) le milieu du corps, s (longueur ≈ 170 × s), a = la direction de la tête (0 : vers la droite) ; T fait bouger les pattes */
function geckoSd75P(c,x,y,s,a=0,T=0,marche=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const O='#ff922b', OF='#d9480f', p=marche?Math.sin(T*14)*.35:0;
  c.strokeStyle=O; c.lineWidth=16; c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(-70,4,-86,26); c.stroke(); c.lineWidth=9; c.beginPath(); c.moveTo(-86,26); c.quadraticCurveTo(-96,44,-80,50); c.stroke();
  for(const [lx,sg,ph] of [[16,-1,p],[16,1,-p],[-20,-1,-p],[-20,1,p]]){ c.save(); c.translate(lx,sg*9); c.rotate(sg*(lx>0?.9:2.2)+ph); c.strokeStyle=O; c.lineWidth=8; c.beginPath(); c.moveTo(0,0); c.lineTo(24,0); c.lineTo(34,sg*-10); c.stroke();
    c.fillStyle=O; for(const d of [-.6,0,.6]){ c.beginPath(); c.arc(34+Math.cos(d-sg*.5)*10,sg*-10+Math.sin(d-sg*.5)*10,4.5,0,7); c.fill(); } c.restore(); }
  c.fillStyle=O; c.strokeStyle=OF; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,0,34,14,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(44,0,18,13,0,0,7); c.fill(); c.stroke();
  c.fillStyle=OF; for(const [a2,b] of [[-14,-5],[2,4],[16,-4],[-24,4],[-48,6]]){ c.beginPath(); c.arc(a2,b,3.5,0,7); c.fill(); }
  for(const sg of [-1,1]){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(48,sg*11,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(48,sg*11,2,5,0,0,7); c.fill(); }
  c.restore(); }
/* L'intérieur d'un TERRARIUM : sable sur le fond, une plante, une branche ; P = les sommets du pavé (0-3 le fond) */
function decorSd75P(c,P){ c.save(); c.fillStyle='#e9c46a'; c.beginPath(); [0,1,2,3].forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); c.fill();
  const h=(P[0][1]-P[4][1])*.14; c.beginPath(); c.moveTo(P[0][0],P[0][1]); c.lineTo(P[1][0],P[1][1]); c.lineTo(P[1][0],P[1][1]-h); c.lineTo(P[0][0],P[0][1]-h); c.closePath(); c.fillStyle='#d4a373'; c.fill();
  const bx=P[3][0]+(P[2][0]-P[3][0])*.25, by=P[3][1]; c.fillStyle='#2b8a3e'; for(const [dx,dy,r] of [[0,-40,.2],[-22,-30,-.5],[22,-32,.6],[0,-70,0]]){ c.beginPath(); c.ellipse(bx+dx,by+dy,12,34,r,0,7); c.fill(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(P[1][0]-30,P[1][1]-h*.6); c.lineTo(P[1][0]+(P[6][0]-P[1][0])*.55-20,P[1][1]+(P[6][1]-P[1][1])*.55); c.stroke(); c.restore(); }
/* Un TERRARIUM en verre (pavé droit), avec son décor ; (x, yb) = le bas de devant ; o = les réglages de solideSd75P */
function terrariumSd75P(c,x,yb,S,k,o={}){ return solideSd75P(c,x,poseYSd75P(S,k,yb),S,k,{coul:'#a5d8ff',bord:'#1864ab',verre:.9,lw:5,dedans:decorSd75P,...o}); }
/* Un PISTOLET À COLLE (silicone) : (x, y) la poignée, a = l'angle du bec */
function pistoletSd75P(c,x,y,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(-10,-14,110,28,8); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(100,-8); c.lineTo(140,-2); c.lineTo(140,2); c.lineTo(100,8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-6,6,20,40,6); c.fill(); c.stroke(); c.restore(); }
/* L'ATELIER LUMINEUX : grandes fenêtres, soleil, plaques de verre rangées, établi (dessus à y = 520), sol */
function atelierTSd75P(c){ c.fillStyle='#e3fafc'; c.fillRect(-140,-60,1340,860); for(const x0 of [380,780]){ c.fillStyle='#fff9db'; c.fillRect(x0,40,300,300); c.strokeStyle='#adb5bd'; c.lineWidth=10; c.strokeRect(x0,40,300,300); c.lineWidth=6; c.beginPath(); c.moveTo(x0+150,40); c.lineTo(x0+150,340); c.moveTo(x0,190); c.lineTo(x0+300,190); c.stroke(); }
  c.fillStyle='rgba(255,236,153,.35)'; c.beginPath(); c.moveTo(380,340); c.lineTo(680,340); c.lineTo(760,620); c.lineTo(300,620); c.closePath(); c.fill(); c.beginPath(); c.moveTo(780,340); c.lineTo(1080,340); c.lineTo(1160,620); c.lineTo(700,620); c.closePath(); c.fill();
  c.fillStyle='#ced4da'; c.fillRect(-140,640,1340,200); c.strokeStyle='rgba(0,0,0,.08)'; c.lineWidth=3; for(let i=-1;i<10;i++){ c.beginPath(); c.moveTo(i*140,640); c.lineTo(i*140-60,760); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-120,600,240,40); for(let i=0;i<5;i++){ c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.rect(-100+i*16,420+i*4,18,180-i*4); c.fill(); c.stroke(); } }

FILMS['sommets-aretes-faces']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.885, '01-faces':12.14, '02-aretes':9.63, '03-sommets':10.105, '04-question':17.14, '04b-reponse':11.7, '05-question':16.64, '05b-reponse':13.51, '06-appris':11.84, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['sommets-aretes-faces'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const st=document.createElement('style'); st.textContent='#titre{font-size:56px!important;}'; document.head.append(st); } /* le titre est long : il tient sur une ligne */
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), LUM='#d0ebff';
  const PAV=paveSd75P(2.6,1.8,1.6), CUBE=paveSd75P(2,2,2), PYR=pyraSd75P(2,2.2), PAVm=paveSd75P(2.4,1.4,1.4);
  const along=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
  const finTitre=m0('Elias')-.08, tFa=m0('fabrique'), tVe=m0('verre'), tGe=m0('geckos'), tCo=m0('compter'), tVo=m0('voit');
  const aPl=m1('plates'), aFa=m1('faces'), aDv=m1('Devant'), aDr=m1('derrière'), aGa=m1('gauche'), aDt=m1('droite'), aDs=m1('dessus'), aDo=m1('dessous'), a6=m1('six'), aPq=m1('plaques');
  const bBo=m2('bord'), bAr=m2('arête'), bH=m2('Quatre'), bB=m2('quatre',2), bD=m2('quatre',3), bHa=m2('haut'), bBa=m2('bas'), bDe=m2('debout'), b12=m2('douze'), bCo=m2('coller');
  const cCo=m3('coins'), cSo=m3('sommets'), cH=m3('Quatre'), cB=m3('quatre',2), cHa=m3('haut'), cBa=m3('bas'), c8=m3('huit'), cPr=m3('protection'), cCh=m3('chacun');
  const dCu=mq1('cube'), dCo=mq1('colle'), dAr=mq1('arête'), dCb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), eH=mr1('Quatre'), eB=mr1('quatre',2), eD=mr1('quatre',3), e12=mr1('douze'), eFa=mr1('faces'), eSo=mr1('sommets');
  const fPy=mq2('pyramide'), fCa=mq2('carré'), fPq=mq2('plaques'), fFo=mq2('fond',2);
  const R2=w=>lettreT('05b-reponse',w), gTr=mr2('triangles'), gPl=mr2('plus'), gCa=mr2('carré'), g5=mr2('cinq'), gOu=mr2('oublie'), gEc=mr2("s'échapper"), gAr=mr2('arêtes');
  const hFa=mA('faces'), hAr=mA('arêtes'), hSo=mA('sommets'), hCa=mA('cachés');
  /* les questions : Elias à gauche, la table, le terrarium */
  const sceneQ=(c,dessin)=>{ tableSd75P(c,160,470,650,700); eliasSd75P(c,62,700,.8,{brasD:[[112,-322],[176,-392]]}); dessin(c); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisSd75P(c,T,1,-30,150,[`les faces${NBSP}:`,'les parties plates'],hFa,{taille:54,coul:'#74c0fc'});
      apprisSd75P(c,T,2,-30,340,[`les arêtes${NBSP}:`,'les bords'],hAr,{taille:54,coul:'#ffd43b'});
      apprisSd75P(c,T,3,-30,530,[`les sommets${NBSP}:`,'les coins'],hSo,{taille:54,coul:'#ff8787'});
      if(T>=hCa) ecrire(c,'et je compte ceux qui sont cachés !',36,680,50*Math.min(1.08,zoom(T,hCa,.35)),'#8ce99a','left');
      const ic=(y,t,o)=>{ if(T>=t) solideSd75P(c,930,y,PAVm,62,{coul:'#a5d8ff',bord:LUM,verre:.9,lw:4,z:zoom(T,t,.3),...o}); };
      ic(190,hFa,{lueurF:{0:1,3:1,4:1}}); ic(380,hAr,{lueurA:Object.fromEntries([...Array(12).keys()].map(i=>[i,1]))}); ic(570,hSo,{lueurS:Object.fromEntries([...Array(8).keys()].map(i=>[i,1])),coulS:'#ff8787'}); }
    else if(T>=r2){ /* 4 triangles + 1 carré = 5 faces */
      plancheSd75P(c,-90,370,335,64,40); solideSd75P(c,135,poseYSd75P(PYR,119,325),PYR,119,{coul:'#a5d8ff',bord:LUM,verre:.9,lw:5,coulF:{0:'64,192,87'},lueurF:{1:lu(T,gTr),2:lu(T,gTr+.15),3:lu(T,gTr+.3),4:lu(T,gTr+.45),0:lu(T,gCa)}}); /* le carré du fond s'allume en VERT */
      ligneTA(c,T,205,455,[['4',gTr],['+',gPl,J],['1',gCa,'#69db7c'],['=',g5-.05],['5 faces',g5,OK]],96,{maxW:560});
      piegeTA(c,T,'A',-54,560,['le fond oublié'],R2('A'),gOu,gEc+.4,{taille:54}); piegeTA(c,T,'B',-54,655,['les 8 arêtes'],R2('B'),R2('B')+.3,gAr+.4,{taille:54}); }
    else if(T>=q2){ /* le terrarium en pyramide, avec un fond carré */
      sceneQ(c,c=>solideSd75P(c,330,poseYSd75P(PYR,115,640),PYR,115,{coul:'#a5d8ff',bord:'#d0ebff',verre:.9,lw:5}));
      et(c,T,fPy,'une pyramide',230,64,54,BLEU); et(c,T,fCa,'un fond carré',230,150,54,ORANGE); et(c,T,fPq,`combien de plaques${NBSP}?`,230,236,48,ROSE); }
    else if(T>=r1){ /* 4 + 4 + 4 = 12 arêtes */
      plancheSd75P(c,-80,330,340,64,40); const A=Object.fromEntries([0,1,2,3].map(i=>[i+4,lu(T,eH+i*.1,.2)]).concat([0,1,2,3].map(i=>[i,lu(T,eB+i*.1,.2)]),[0,1,2,3].map(i=>[i+8,lu(T,eD+i*.1,.2)])));
      solideSd75P(c,120,poseYSd75P(CUBE,80,330),CUBE,80,{coul:'#a5d8ff',bord:LUM,verre:.9,lw:5,lueurA:A});
      ligneTA(c,T,205,455,[['4',eH],['+',eB-.1,J],['4',eB],['+',eD-.1,J],['4',eD],['=',e12-.05],['12 arêtes',e12,OK]],96,{maxW:560});
      piegeTA(c,T,'A',-54,560,['les faces'],R1('A'),R1('A')+.3,eFa+.4,{taille:54}); piegeTA(c,T,'C',-54,655,['les sommets'],R1('C'),R1('C')+.3,eSo+.4,{taille:54}); }
    else if(T>=q1){ /* le terrarium en forme de cube : une bande de colle sur chaque arête */
      sceneQ(c,c=>{ const s=solideSd75P(c,330,poseYSd75P(CUBE,110,640),CUBE,110,{coul:'#a5d8ff',bord:'#d0ebff',verre:.9,lw:5}); if(T>=dCo){ const [a,b]=[s.P[4],s.P[5]]; c.save(); c.globalAlpha=lu(T,dCo,.4); c.strokeStyle='#fff3bf'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(a[0]+6,a[1]); c.lineTo(b[0]-6,b[1]); c.stroke(); c.restore(); } });
      et(c,T,dCu,'en forme de cube',230,64,52,BLEU); et(c,T,dAr,'colle sur chaque arête',230,150,46,ORANGE); et(c,T,dCb,`combien de bandes${NBSP}?`,230,236,48,ROSE); }
    else if(T>=l3){ /* les sommets : 4 en haut, 4 en bas */
      const S=Object.fromEntries([4,5,6,7].map((v,i)=>[v,lu(T,cH+i*.1,.2)]).concat([0,1,2,3].map((v,i)=>[v,lu(T,cB+i*.1,.2)])));
      const s=terrariumSd75P(c,330,640,PAV,150,{bord:LUM,lueurS:S,coulS:'#ff8787'});
      if(T>=cPr) s.P.forEach((p,i)=>{ const t=cPr+i*.12; if(T<t) return; const z=Math.min(1.1,zoom(T,t,.25)); c.save(); c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=3; c.beginPath(); c.roundRect(p[0]-14*z,p[1]-14*z,28*z,28*z,7); c.fill(); c.stroke(); c.restore(); });
      et(c,T,cSo,'les sommets = les coins',880,70,52,ORANGE); et(c,T,cHa,'4 en haut',880,200,56,BLEU); et(c,T,cBa,'4 en bas',880,310,56,BLEU); et(c,T,c8,'8 sommets',880,450,66,VERT,1); if(T>=cPr) et(c,T,cPr,'une protection',880,590,52,ROSE); }
    else if(T>=l2){ /* les arêtes : le gecko marche le long des bords */
      const A=Object.fromEntries([0,1,2,3].map(i=>[i+4,lu(T,bH+i*.1,.2)]).concat([0,1,2,3].map(i=>[i,lu(T,bB+i*.1,.2)]),[0,1,2,3].map(i=>[i+8,lu(T,bD+i*.1,.2)])));
      if(T>=bAr&&T<bH) A[4]=lu(T,bAr,.3);
      const s=terrariumSd75P(c,330,640,PAV,150,{bord:LUM,lueurA:A});
      const u1=Math.min(1,Math.max(0,(T-l2-.3)/(bAr-l2-.3))), u2=Math.min(1,Math.max(0,(T-bAr)/1.3)), P=s.P;
      const [gx,gy,ga]=u2<=0?[...along(P[4],P[5],u1),0]:[...along(P[5],P[6],u2),-Math.PI/4]; geckoSd75P(c,gx,gy-12,.7,ga,T,(u1>0&&u1<1)||(u2>0&&u2<1)?1:0);
      et(c,T,bAr,'une arête = un bord',880,70,52,ORANGE); et(c,T,bHa,'4 en haut',880,200,56,BLEU); et(c,T,bBa,'4 en bas',880,310,56,BLEU); et(c,T,bDe,'4 debout',880,420,56,BLEU); et(c,T,b12,'12 arêtes',880,560,66,VERT,1); }
    else if(T>=l1){ /* les faces : 6 plaques de verre */
      const F={0:lu(T,aDv),1:lu(T,aDr),2:lu(T,aGa),3:lu(T,aDt),4:lu(T,aDs),5:lu(T,aDo)}, s=terrariumSd75P(c,330,640,PAV,150,{bord:LUM,lueurF:F});
      const C=[[0,0,-.8],[0,0,.8],[-1.3,0,0],[1.3,0,0],[0,.9,0],[0,-.9,0]], tt=[aDv,aDr,aGa,aDt,aDs,aDo];
      C.forEach((v,i)=>{ if(T<tt[i]) return; const p=s.pr(v); c.save(); c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.arc(p[0],p[1],28,0,7); c.fill(); c.restore(); ecrire(c,String(i+1),p[0],p[1]+2,44*Math.min(1.1,zoom(T,tt[i],.35)),'#ffd43b'); });
      et(c,T,aFa,'les faces = les parties plates',560,62,50,ORANGE);
      et(c,T,aDv,'devant',730,190,48,BLEU); et(c,T,aDr,'derrière',1000,190,48,BLEU); et(c,T,aGa,'à gauche',730,290,48,BLEU); et(c,T,aDt,'à droite',1000,290,48,BLEU); et(c,T,aDs,'dessus',730,390,48,BLEU); et(c,T,aDo,'dessous',1000,390,48,BLEU);
      et(c,T,a6,'6 faces',870,520,66,VERT,1); et(c,T,aPq,'6 plaques',870,630,54,ROSE); }
    else { /* l'accroche : l'atelier lumineux */
      atelierTSd75P(c); tableSd75P(c,330,1100,520,700);
      const t1=solideSd75P(c,560,poseYSd75P(PAV,70,506),{V:PAV.V,F:[PAV.F[5],PAV.F[1],PAV.F[3]],E:PAV.E.filter((e,i)=>[0,1,2,3,5,6,9,10,11].includes(i))},70,{coul:'#a5d8ff',bord:'#1864ab',verre:.9,lw:4});
      eliasSd75P(c,230,700,1,{brasD:[[110,-300],[176,-336]]}); pistoletSd75P(c,410,358,.35);
      const s=terrariumSd75P(c,900,506,PAV,105,{}); const P=s.P, cl=(Math.sin(T*.9)+1)/2, g=along(along(P[0],P[4],.55+.25*cl),along(P[1],P[5],.55+.25*cl),.45); geckoSd75P(c,g[0],g[1],.85,-Math.PI/2+.25,T,1);
      if(T<tVo) et(c,T,finTitre+.08,'Elias',230,70,58,BLEU); if(T<tCo) et(c,T,tFa,'fabricant de terrariums',760,70,50,VERT);
      et(c,T,tGe,'un gecko',975,170,50,ORANGE); if(T>=tCo) et(c,T,tCo,'tout compter',760,70,56,ROSE,1); if(T>=tVo) et(c,T,tVo,`même les cachés${NBSP}!`,230,70,52,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Combien de bandes${NBSP}?`,dCb,mq1('de',3),mq1('bandes'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['6','six'],['12','douze'],['8','huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`12${NBSP}bandes`,e12)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Combien de plaques${NBSP}?`,mq2('Combien'),mq2('de',1),mq2('plaques'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['4','quatre'],['8','huit'],['5','cinq']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`5${NBSP}plaques`,g5)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+6,'Sommets, arêtes,<br>faces');
  return { clips,FIN,titre:"Les terrariums du fabricant de terrariums",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
