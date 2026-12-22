/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 74 : « La cabane du chat » (micro solide_reconnaitre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-reconnaitre-solides-short.json.
   La tente du chat : une pointe, un fond carré, des côtés plats → B une pyramide (A cône : fond rond ; C pavé droit : pas de pointe). Commentaire : la boîte de pâtée, ronde (cylindre, jamais écrit).
   Solides en PERSPECTIVE CAVALIÈRE, arêtes cachées en pointillés quand le solide se dessine. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd74).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd74(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd74(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* ===== SOLIDES en PERSPECTIVE CAVALIÈRE (fuyantes à 45° vers le haut à droite, réduites de moitié) ; mêmes conventions que le paysage 74 ===== */
function paveSd74(L,H,P){ const l=L/2,h=H/2,p=P/2;
  return {V:[[-l,-h,-p],[l,-h,-p],[l,-h,p],[-l,-h,p],[-l,h,-p],[l,h,-p],[l,h,p],[-l,h,p]],
    F:[[0,1,5,4],[2,3,7,6],[3,0,4,7],[1,2,6,5],[4,5,6,7],[0,1,2,3]],
    E:[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]}; }
/* PYRAMIDE à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces 0 le fond, 1-4 les triangles (devant, droite, derrière, gauche) */
function pyraSd74(b,H){ const l=b/2,h=H/2;
  return {V:[[-l,-h,-l],[l,-h,-l],[l,-h,l],[-l,-h,l],[0,h,0]], F:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]], E:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]]}; }
const FUSd74=.3536;
function pjSd74(v,ry=0){ const co=Math.cos(ry), si=Math.sin(ry), X=v[0]*co+v[2]*si, Z=-v[0]*si+v[2]*co; return [X+Z*FUSd74, v[1]+Z*FUSd74, Z]; }
function poseYSd74(S,k,yb,ry=0){ return yb+Math.min(...S.V.map(v=>pjSd74(v,ry)[1]))*k; }
function solideSd74(c,x,y,S,k,{ry=0,coul='#4dabf7',bord='#1d2b3a',lw=6,z=1,alpha=1,lueurF={},lueurA={},lueurS={},sommets=false,cachees=true,verre=0,plein=true}={}){
  if(z<=0) return null; k*=Math.min(1.12,z);
  const P=S.V.map(v=>{ const q=pjSd74(v,ry); return [x+q[0]*k,y-q[1]*k]; });
  const m=S.V.reduce((a,v)=>a.map((s,i)=>s+v[i]/S.V.length),[0,0,0]);
  const info=S.F.map(f=>{ const [a,b,d]=f.slice(0,3).map(i=>S.V[i]), u=b.map((s,i)=>s-a[i]), w=d.map((s,i)=>s-a[i]);
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]; const g=f.reduce((s,i)=>s.map((t,j)=>t+S.V[i][j]/f.length),[0,0,0]);
    if(n.reduce((s,t,i)=>s+t*(g[i]-m[i]),0)<0) n=n.map(t=>-t); const L=Math.hypot(...n); n=n.map(t=>t/L);
    const co=Math.cos(ry), si=Math.sin(ry), nx=n[0]*co+n[2]*si, nz=-n[0]*si+n[2]*co, ny=n[1], gp=pjSd74(g,ry);
    return {vis:-FUSd74*nx-FUSd74*ny+nz<-.02, nx, ny, g:[x+gp[0]*k,y-gp[1]*k]}; });
  const ch=f=>{ c.beginPath(); f.forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); };
  c.save(); c.globalAlpha=alpha; c.lineJoin='round'; c.lineCap='round';
  if(plein){ if(verre>0) S.F.forEach((f,i)=>{ if(info[i].vis) return; ch(f); c.fillStyle=coul; c.globalAlpha=alpha*.2*verre; c.fill(); c.globalAlpha=alpha; });
    S.F.forEach((f,i)=>{ const o=info[i]; if(!o.vis) return; ch(f); c.globalAlpha=alpha*(1-.62*verre); c.fillStyle=coul; c.fill();
      if(o.ny>.3){ c.fillStyle=`rgba(255,255,255,${.32*o.ny})`; c.fill(); } else if(o.nx>.3){ c.fillStyle=`rgba(0,0,0,${.24*o.nx})`; c.fill(); } c.globalAlpha=alpha; }); }
  S.F.forEach((f,i)=>{ const lu=Math.min(1,lueurF[i]||0); if(lu<=0) return; ch(f); c.fillStyle=info[i].vis?`rgba(255,236,120,${.55*lu})`:`rgba(255,212,59,${.45*lu})`; c.fill(); });
  const vue=S.E.map(([a,b])=>S.F.some((f,i)=>{ if(!info[i].vis) return false; const ia=f.indexOf(a), ib=f.indexOf(b); return ia>=0&&ib>=0&&(Math.abs(ia-ib)===1||Math.abs(ia-ib)===f.length-1); }));
  S.E.forEach(([a,b],i)=>{ const lu=Math.min(1,lueurA[i]||0); if(!vue[i]&&!cachees&&lu<=0) return; c.beginPath(); c.moveTo(P[a][0],P[a][1]); c.lineTo(P[b][0],P[b][1]);
    c.setLineDash(vue[i]?[]:[16,12]); c.strokeStyle=bord; c.lineWidth=vue[i]?lw:lw*.7; c.stroke();
    if(lu>0){ c.globalAlpha=alpha*lu; c.strokeStyle='#212529'; c.lineWidth=lw+8; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=lw+3; c.stroke(); c.globalAlpha=alpha; }
    c.setLineDash([]); });
  P.forEach((p,i)=>{ const lu=Math.min(1,lueurS[i]||0); if(!sommets&&lu<=0) return; const r=lu>0?12+6*lu:9; c.fillStyle=lu>0?'#e03131':bord; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); c.stroke(); });
  c.restore(); return {P,info,pr:v=>{ const q=pjSd74(v,ry); return [x+q[0]*k,y-q[1]*k]; }}; }
/* Un CYLINDRE debout : (x, yBas) = le centre du disque du bas ; r ; h ; la moitié cachée du disque du bas en pointillés */
function cylindreSd74(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,lueurD=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
  c.save(); c.lineJoin='round';
  c.beginPath(); c.moveTo(x-r,yH); c.lineTo(x-r,yBas); c.ellipse(x,yBas,r,e,0,Math.PI,0,true); c.lineTo(x+r,yH); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.25)'); g.addColorStop(.35,'rgba(255,255,255,.28)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  c.setLineDash([13,11]); c.lineWidth=4*k; c.beginPath(); c.ellipse(x,yBas,r,e,0,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]);
  c.fillStyle=coul; c.beginPath(); c.ellipse(x,yH,r,e,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.3)'; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  c.restore(); }
/* Un CÔNE, la pointe en haut : (x, y) = le centre du disque ; lueurD éclaire le disque */
function coneSd74(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',lueurD=0}={}){ const e=r*.32, yP=y-h; c.save(); c.lineJoin='round';
  c.beginPath(); c.moveTo(x-r,y); c.lineTo(x,yP); c.lineTo(x+r,y); c.ellipse(x,y,r,e,0,0,Math.PI); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.22)'); g.addColorStop(.35,'rgba(255,255,255,.25)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill(); c.strokeStyle=bord; c.lineWidth=6; c.stroke();
  c.setLineDash([13,11]); c.lineWidth=4; c.beginPath(); c.ellipse(x,y,r,e,0,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]);
  const ld=Math.min(1,lueurD); if(ld>0){ c.fillStyle=`rgba(255,212,59,${.6*ld})`; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7; c.stroke(); }
  c.restore(); }
/* La TENTE du chat : une pyramide de tissu orange, l'entrée (triangle sombre) sur la face de devant, un pompon à la pointe ; (x, yb) = le bas de devant, k */
function tenteSd74(c,x,yb,k,S,chatDedans=0){ const y=poseYSd74(S,k,yb), s=solideSd74(c,x,y,S,k,{coul:'#ff922b',bord:'#a34700',lw:5,cachees:false});
  const [a,b,p]=[s.P[0],s.P[1],s.P[4]], L=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t], m=L(a,b,.5), g=L(a,b,.24), d=L(a,b,.76), h=L(m,p,.62);
  c.save(); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=7; for(const t of [.2,.8]){ const q=L(a,b,t); c.beginPath(); c.moveTo(q[0],q[1]); c.lineTo(p[0],p[1]); c.stroke(); }
  c.fillStyle='#5c2d00'; c.beginPath(); c.moveTo(g[0],g[1]); c.lineTo(h[0],h[1]); c.lineTo(d[0],d[1]); c.closePath(); c.fill();
  if(chatDedans>0){ const cx=m[0], cy=m[1]-(m[1]-h[1])*.38; c.fillStyle='#ced4da'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(cx+sg*20,cy,13,9,0,0,7); c.fill(); } c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(cx+sg*20,cy,4,8,0,0,7); c.fill(); } }
  c.fillStyle='#ffe066'; c.strokeStyle='#a34700'; c.lineWidth=3; c.beginPath(); c.arc(p[0],p[1]-14,16,0,7); c.fill(); c.stroke(); c.restore(); return s; }
/* Le GROS CHAT GRIS assis, de face : (x, yBas), s (hauteur ≈ 300 × s) ; queue enroulée, oreilles roses, yeux verts, moustaches */
function chatSd74(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const G='#868e96', GF='#495057';
  const q=Math.sin(T*1.6)*10; c.strokeStyle=G; c.lineWidth=26; c.beginPath(); c.moveTo(50,-30); c.quadraticCurveTo(130,-10,120+q,-90); c.stroke(); c.strokeStyle=GF; c.lineWidth=26; c.setLineDash([14,16]); c.stroke(); c.setLineDash([]);
  c.fillStyle=G; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-100,78,100,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#e9ecef'; c.beginPath(); c.ellipse(0,-92,40,70,0,0,7); c.fill();
  c.strokeStyle=GF; c.lineWidth=8; for(const k of [-1,1]){ c.beginPath(); c.moveTo(k*72,-150); c.quadraticCurveTo(k*50,-140,k*46,-124); c.stroke(); c.beginPath(); c.moveTo(k*76,-110); c.quadraticCurveTo(k*54,-100,k*50,-86); c.stroke(); }
  c.fillStyle=G; c.strokeStyle='#343a40'; c.lineWidth=4; for(const k of [-1,1]){ c.beginPath(); c.roundRect(k*32-17,-70,34,70,16); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(k*32,-8,20,11,0,0,7); c.fill(); c.stroke(); c.fillStyle=G; }
  for(const k of [-1,1]){ c.fillStyle=G; c.beginPath(); c.moveTo(k*22,-262); c.lineTo(k*58,-318); c.lineTo(k*66,-238); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#faa2c1'; c.beginPath(); c.moveTo(k*32,-262); c.lineTo(k*55,-300); c.lineTo(k*58,-250); c.closePath(); c.fill(); }
  c.fillStyle=G; c.beginPath(); c.ellipse(0,-220,72,62,0,0,7); c.fill(); c.stroke();
  c.strokeStyle=GF; c.lineWidth=7; for(const k of [-14,0,14]){ c.beginPath(); c.moveTo(k,-278); c.lineTo(k*.8,-256); c.stroke(); }
  c.fillStyle='#e9ecef'; c.beginPath(); c.ellipse(0,-196,34,24,0,0,7); c.fill();
  for(const k of [-1,1]){ c.fillStyle='#69db7c'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(k*28,-230,15,12,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(k*28,-230,4,10,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(k*28+4,-234,3,0,7); c.fill(); }
  c.fillStyle='#f06595'; c.beginPath(); c.moveTo(-9,-206); c.lineTo(9,-206); c.lineTo(0,-196); c.closePath(); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-196); c.quadraticCurveTo(-8,-184,-16,-188); c.moveTo(0,-196); c.quadraticCurveTo(8,-184,16,-188); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=2.5; for(const k of [-1,1]) for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(k*30,-196+d*.4); c.lineTo(k*96,-206+d*2); c.stroke(); }
  c.restore(); }
/* Ti Margo À QUATRE PATTES, penchée vers la droite (les pieds restent au sol) */
function margoPencheeSd74(c,x,yBas,s,a=.42){ c.save(); c.translate(x,yBas); c.rotate(a); margoSd74(c,0,0,s); c.restore(); }
/* Le SALON : mur, fenêtre, parquet (dès y = 520), tapis */
function salonSd74(c){ c.fillStyle='#fff4e6'; c.fillRect(-50,-50,1160,620); c.fillStyle='rgba(255,192,120,.35)'; for(let i=0;i<9;i++) for(let j=0;j<5;j++){ c.beginPath(); c.arc(30+i*125+(j%2)*60,40+j*110,10,0,7); c.fill(); }
  c.fillStyle='#d0ebff'; c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.rect(780,60,220,200); c.fill(); c.stroke(); c.beginPath(); c.moveTo(890,60); c.lineTo(890,260); c.moveTo(780,160); c.lineTo(1000,160); c.lineWidth=6; c.stroke();
  c.fillStyle='#e64980'; c.beginPath(); c.moveTo(760,50); c.quadraticCurveTo(800,160,770,280); c.lineTo(745,280); c.lineTo(745,50); c.closePath(); c.fill(); c.beginPath(); c.moveTo(1020,50); c.quadraticCurveTo(980,160,1010,280); c.lineTo(1035,280); c.lineTo(1035,50); c.closePath(); c.fill();
  c.fillStyle='#c08552'; c.fillRect(-50,520,1160,260); c.strokeStyle='rgba(0,0,0,.14)'; c.lineWidth=3; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-50,540+i*28); c.lineTo(1110,540+i*28); c.stroke(); }
  c.fillStyle='#4c6ef5'; c.beginPath(); c.ellipse(560,640,440,70,0,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.ellipse(560,640,400,56,0,0,7); c.stroke();
}
/* La BOÎTE DE PÂTÉE ronde : (x, yBas) le centre du fond ; r ; h ; étiquette bleue avec un poisson, couvercle à anneau */
function pateeSd74(c,x,yBas,r,h,z=1){ if(z<=0) return; const k=Math.min(1.08,z); r*=k; h*=k; const e=r*.32, yH=yBas-h; cylindreSd74(c,x,yBas,r,h,{coul:'#ced4da'});
  const y1=yH+h*.22, y2=yBas-h*.18; c.save(); c.beginPath(); c.moveTo(x-r,y1); c.ellipse(x,y1,r,e,0,Math.PI,0,true); c.lineTo(x+r,y2); c.ellipse(x,y2,r,e,0,0,Math.PI); c.closePath(); c.fillStyle='#1c7ed6'; c.fill(); c.strokeStyle='#1d2b3a'; c.lineWidth=4; c.stroke();
  const fy=(y1+y2)/2+e*.6; c.fillStyle='#ffa94d'; c.beginPath(); c.ellipse(x-8,fy,r*.32,r*.17,0,0,7); c.fill(); c.beginPath(); c.moveTo(x+r*.2,fy); c.lineTo(x+r*.4,fy-r*.15); c.lineTo(x+r*.4,fy+r*.15); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.24,fy-4,5,0,7); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yH,r*.82,e*.82,0,0,7); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.ellipse(x+r*.4,yH,r*.2,e*.35,0,0,7); c.stroke(); c.restore(); }

FILMS['reconnaitre-solides']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.295, '01-question':16.855, '01b-reponse':13.505, '02-commentaire':7.14, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['reconnaitre-solides'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const PYR=pyraSd74(2,2.2), PAVE=paveSd74(2.6,1.4,1.4);
  const finTitre=m0('Mon')-.08, tCh=m0('chat'), tCa=m0('cabane'), tPo=m0('pointue'), tCr=m0('carré');
  const qPo=mq('pointe'), qCa=mq('carré'), qPl=mq('plats');
  const rCa=mr('carré'), rTr=mr('triangles'), rPo=mr('pointe'), rCo=mr('cône'), rRo=mr('rond'), LA=lettreT('01b-reponse','B'), rPa=mr('pavé'), rPo3=mr('pointe',3), rFo2=mr('fond',2);
  const cBo=mc('boîte'), cQu=mc('quel');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le salon, la cabane du chat */
      salonSd74(c); tenteSd74(c,560,610,150,PYR,1); chatSd74(c,860,690,1.05,T); margoPencheeSd74(c,300,690,1.15);
      et(c,T,tCa,'sa cabane',250,64,62,ROSE); et(c,T,tPo,'toute pointue',250,166,60,ORANGE); et(c,T,tCr,'un fond carré',250,268,60,BLEU); }
    else if(T>=com){ /* à toi : la boîte de pâtée */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cBo){ c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(540,692,190,30,0,0,7); c.fill(); } pateeSd74(c,540,690,160,190,zoom(T,cBo,.35)); /* posée sur le sol, comme le chat */ chatSd74(c,890,690,.9,T); margoSd74(c,140,690,1.05);
      if(T>=cQu) et(c,T,cQu,`Quel solide${NBSP}?`,540,330,62,ROSE); }
    else if(T>=rCo-.2){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['une pyramide',r,OK]],110);
      piegeTA(c,T,'A',130,330,['fond rond'],rCo-.2,rRo-.3,rRo+.4,{taille:80,r:44,maxW:560}); if(T>=rCo-.2) coneSd74(c,860,400,78,190,{coul:'#8ce99a',lueurD:lu(T,rRo)});
      piegeTA(c,T,'C',130,560,['pas de pointe'],rPa-.2,rPo3-.4,rPo3+.4,{taille:80,r:44,maxW:560}); if(T>=rPa-.2) solideSd74(c,880,poseYSd74(PAVE,62,650),PAVE,62,{coul:'#74c0fc'}); }
    else if(T>=r){ /* le solide se dessine sur la tente */
      ardoise(c); const yb=640, y=poseYSd74(PYR,170,yb); tenteSd74(c,380,yb,170,PYR);
      solideSd74(c,380,y,PYR,170,{coul:'#ffd43b',bord:'#a34700',lw:7,alpha:lu(T,r+.3,1),lueurF:{0:lu(T,rCa),1:lu(T,rTr),2:lu(T,rTr+.12),3:lu(T,rTr+.24),4:lu(T,rTr+.36)},lueurS:{4:lu(T,rPo)}});
      et(c,T,rCa,'fond carré',845,560,62,BLEU); et(c,T,rTr,'4 triangles',845,380,62,ORANGE); et(c,T,rPo,'une pointe',845,200,62,ROSE); }
    else { /* la question : la petite tente */
      ardoise(c); tenteSd74(c,410,640,170,PYR); margoSd74(c,108,690,.8);
      et(c,T,qPo,'une pointe',835,110,58,ORANGE); et(c,T,qCa,'un fond carré',835,250,56,BLEU); et(c,T,qPl,'des côtés plats',835,390,52,ROSE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Quel solide reconnais‑tu${NBSP}?`,mq('Quel'),mq('solide'),mq('reconnais-tu'))],pause:pauseQ,
    choix:[['Un cône','cône'],['Une pyramide','pyramide'],['Un pavé droit','pavé']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('une pyramide',mr('une',2),mr('pyramide'))],suite:[] };
  poserMiniature(outils,q+3,`Quel<br>solide${NBSP}?`,ardoiseMini([['une pointe','#ffd43b'],['un fond carré']],560,310));
  return { clips,FIN,titre:"La cabane du chat",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
