/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 03 : « Les briques de Rose » (micro ce1_solide_faces), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-faces-paysage.json.
   Rose, briquetière (bras couverts de terre), moule et cuit des briques. Une face = une partie plate ; on compte les 6 faces de la brique, même cachées ;
   pavé : 6 rectangles, cube : 6 carrés. Q1 : on voit 3 faces, combien en tout ? → B (6 : 3 + 3). Q2 : le pot cube, forme des faces → A (des carrés).
   Les solides sont dessinés dans ce film (suffixe S3) : perspective, arêtes cachées en pointillés. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* ---- Les SOLIDES de cet épisode (suffixe S3, propres à ce film) : vraie perspective, faces ombrées, arêtes CACHÉES EN POINTILLÉS ----
   Un polyèdre = V (sommets 3D, y vers le haut), F (faces : listes de sommets), E (arêtes : paires de sommets), dans l'ordre où on les compte.
   (x, y) = le centre à l'écran ; ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus).
   lueurFaces[k], lueurAretes[k], lueurSommets[k] (0 → 1) ; sommets:true dessine chaque sommet en point rond ; verre (0 → 1) laisse voir les faces cachées. */
function paveS3(L,H,P){ const l=L/2, h=H/2, p=P/2;
  const V=[[-l,-h,p],[l,-h,p],[l,-h,-p],[-l,-h,-p],[-l,h,p],[l,h,p],[l,h,-p],[-l,h,-p]];
  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous ; arêtes : 0-3 en bas, 4-7 en haut, 8-11 qui montent */
  const F=[[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7],[4,5,6,7],[0,1,2,3]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return {V,F,E}; }
/* pyramide à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces : 0 le carré du fond, 1-4 les triangles (devant, droite, derrière, gauche) ;
   arêtes : 0-3 au sol, 4-7 qui montent à la pointe */
function pyramideS3(b,H){ const l=b/2, h=H/2;
  const V=[[-l,-h,l],[l,-h,l],[l,-h,-l],[-l,-h,-l],[0,h,0]];
  const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
  const E=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
  return {V,F,E}; }
function projS3(p,ry,rx){ const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const x1=p[0]*cy+p[2]*sy, z1=-p[0]*sy+p[2]*cy; return [x1, p[1]*cx-z1*sx, p[1]*sx+z1*cx]; }
function polyedreS3(c,x,y,S,{ry=-.6,rx=.35,coul='#4dabf7',bord='#1d2b3a',z=1,alpha=1,lueurFaces={},lueurAretes={},lueurSommets={},sommets=false,cachees=true,verre=0,lw=6,deco=null}={}){
  if(z<=0) return null; const k=Math.min(1.15,z);
  const P=S.V.map(v=>{ const q=projS3(v,ry,rx); return [x+q[0]*k, y-q[1]*k, q[2]]; });
  const ctr=S.V.reduce((m,v)=>[m[0]+v[0]/S.V.length,m[1]+v[1]/S.V.length,m[2]+v[2]/S.V.length],[0,0,0]);
  const info=S.F.map(f=>{ const a=S.V[f[0]], b=S.V[f[1]], d=S.V[f[2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const g=f.reduce((m,i)=>[m[0]+S.V[i][0]/f.length,m[1]+S.V[i][1]/f.length,m[2]+S.V[i][2]/f.length],[0,0,0]);
    if(n[0]*(g[0]-ctr[0])+n[1]*(g[1]-ctr[1])+n[2]*(g[2]-ctr[2])<0) n=n.map(v=>-v);
    const L=Math.hypot(...n)||1; n=n.map(v=>v/L); const nr=projS3(n,ry,rx);
    const gp=projS3(g,ry,rx); return {vis:nr[2]>.015, nr, g:[x+gp[0]*k,y-gp[1]*k]}; });
  const chemin=f=>{ c.beginPath(); f.forEach((i,j)=>j?c.lineTo(P[i][0],P[i][1]):c.moveTo(P[i][0],P[i][1])); c.closePath(); };
  c.save(); c.globalAlpha=alpha; c.lineJoin='round'; c.lineCap='round';
  /* les faces cachées (vues à travers le « verre », ou éclairées) */
  S.F.forEach((f,i)=>{ if(info[i].vis) return; const lu=Math.min(1,lueurFaces[i]||0); if(!(verre>0)&&!(lu>0)) return;
    chemin(f); if(verre>0){ c.fillStyle=coul; c.globalAlpha=alpha*.25*verre; c.fill(); c.globalAlpha=alpha; }
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.fill(); } });
  /* les faces vues, ombrées */
  S.F.forEach((f,i)=>{ if(!info[i].vis) return; const nr=info[i].nr, lum=.78+.3*(-nr[0]*.45+nr[1]*.7+nr[2]*.35);
    chemin(f); c.globalAlpha=alpha*(1-.55*verre); c.fillStyle=coul; c.fill();
    c.fillStyle=lum<1?`rgba(0,0,0,${Math.min(.5,(1-lum)*.8)})`:`rgba(255,255,255,${Math.min(.35,(lum-1)*.7)})`; c.fill();
    if(deco){ c.save(); c.clip(); deco(c,i,f.map(j=>P[j])); c.restore(); }
    const lu=Math.min(1,lueurFaces[i]||0); if(lu>0){ c.fillStyle=`rgba(255,236,120,${.6*lu})`; c.fill(); }
    c.globalAlpha=alpha; });
  /* les arêtes : vues = traits pleins ; cachées = POINTILLÉS (par-dessus) */
  const vue=S.E.map(([a,b])=>S.F.some((f,i)=>info[i].vis&&f.includes(a)&&f.includes(b)&&(Math.abs(f.indexOf(a)-f.indexOf(b))===1||Math.abs(f.indexOf(a)-f.indexOf(b))===f.length-1)));
  S.E.forEach(([a,b],i)=>{ const lu=Math.min(1,lueurAretes[i]||0); if(!vue[i]&&!cachees&&!(lu>0)) return;
    c.beginPath(); c.moveTo(P[a][0],P[a][1]); c.lineTo(P[b][0],P[b][1]);
    if(lu>0){ c.setLineDash(vue[i]?[]:[16,12]); c.strokeStyle='#212529'; c.lineWidth=lw*k+9; c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=lw*k+4; c.stroke(); }
    else { c.setLineDash(vue[i]?[]:[13,11]); c.strokeStyle=bord; c.lineWidth=vue[i]?lw*k:lw*k*.65; c.globalAlpha=alpha*(vue[i]?1:.8); c.stroke(); c.globalAlpha=alpha; }
    c.setLineDash([]); });
  /* les sommets : un point rond */
  P.forEach((p,i)=>{ const lu=Math.min(1,lueurSommets[i]||0); if(!sommets&&!(lu>0)) return;
    const r=(lu>0?15+5*lu:10)*k; c.fillStyle=lu>0?'#e03131':'#212529'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); c.stroke(); });
  c.restore(); return {P,faces:info}; }
/* Un CYLINDRE debout : (x, yBas) ; r ; h ; le disque du bas : moitié de derrière en pointillés ; lueurDisques éclaire les deux disques plats */
function cylindreS3(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisques=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
  c.save(); c.globalAlpha=alpha; c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(x,yBas-h/2,r*1.35,h*.7+e,0,0,7); c.fill(); }
  c.beginPath(); c.moveTo(x-r,yH); c.lineTo(x-r,yBas); c.ellipse(x,yBas,r,e,0,Math.PI,0,true); c.lineTo(x+r,yH); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.28)'); g.addColorStop(.35,'rgba(255,255,255,.28)'); g.addColorStop(1,'rgba(0,0,0,.32)');
  c.fillStyle=coul; c.fill(); if(deco){ c.save(); c.clip(); deco(c,x,yBas,r,h); c.restore(); } c.fillStyle=g; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  /* le disque du bas : derrière, en pointillés */
  c.setLineDash([13,11]); c.lineWidth=4*k; c.beginPath(); c.ellipse(x,yBas,r,e,0,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]);
  const ld=Math.min(1,lueurDisques);
  if(ld>0){ c.fillStyle=`rgba(255,212,59,${.55*ld})`; c.beginPath(); c.ellipse(x,yBas,r,e,0,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); }
  c.fillStyle=coul; c.beginPath(); c.ellipse(x,yH,r,e,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.3)'; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  if(ld>0){ c.fillStyle=`rgba(255,212,59,${.65*ld})`; c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); }
  c.restore(); }
/* Un CYLINDRE couché qui roule de gauche à droite : (x, y) = le centre du disque de devant ; r ; L = la longueur (vers le fond, en diagonale) ; a = l'angle */
function cylindreCoucheS3(c,x,y,r,L,{a=0,coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueurDisques=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
  const dx=L*.55, dy=-L*.42, n=Math.hypot(dx,dy), px=-dy/n*r, py=dx/n*r, ld=Math.min(1,lueurDisques);
  c.save(); c.globalAlpha=alpha; c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(x+dx/2,y+dy/2,r+L*.55,r*1.4,Math.atan2(dy,dx),0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill();
  c.beginPath(); c.moveTo(x+px,y+py); c.lineTo(x+dx+px,y+dy+py); c.arc(x+dx,y+dy,r,Math.atan2(py,px),Math.atan2(-py,-px),true); c.lineTo(x-px,y-py); c.closePath(); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fill(); c.stroke();
  /* le disque du fond : la moitié cachée en pointillés */
  c.setLineDash([13,11]); c.lineWidth=4*k; c.beginPath(); c.arc(x+dx,y+dy,r,Math.atan2(-py,-px),Math.atan2(py,px),true); c.stroke(); c.setLineDash([]);
  if(ld>0){ c.fillStyle=`rgba(255,212,59,${.5*ld})`; c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.setLineDash([13,11]); c.stroke(); c.setLineDash([]); }
  /* le disque de devant, avec un repère qui tourne */
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.22)'; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=4*k; c.beginPath(); c.arc(x,y,r*.62,0,7); c.stroke();
  c.fillStyle=bord; c.beginPath(); c.arc(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.11,0,7); c.fill();
  if(ld>0){ c.fillStyle=`rgba(255,212,59,${.6*ld})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); }
  c.restore(); }
/* Un CÔNE : (x, y) = le centre du disque ; r ; h > 0 : la pointe en haut, h < 0 : la pointe en bas ; disque : moitié cachée en pointillés */
function coneS3(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisque=0,lueurPointe=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
  c.save(); c.globalAlpha=alpha; c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(x,y-h/2,r*1.35,Math.abs(h)*.72,0,0,7); c.fill(); }
  const contour=()=>{ c.beginPath(); c.moveTo(x-r,y); c.lineTo(x,yP); c.lineTo(x+r,y); h>0?c.ellipse(x,y,r,e,0,0,Math.PI):c.ellipse(x,y,r,e,0,0,Math.PI,true); c.closePath(); };
  contour(); const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.25)'); g.addColorStop(.35,'rgba(255,255,255,.25)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); if(deco){ c.save(); c.clip(); deco(c,x,y,r,h); c.restore(); contour(); } c.fillStyle=g; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
  const ld=Math.min(1,lueurDisque);
  if(h>0){ c.setLineDash([13,11]); c.lineWidth=4*k; c.beginPath(); c.ellipse(x,y,r,e,0,Math.PI,2*Math.PI); c.stroke(); c.setLineDash([]);
    if(ld>0){ c.fillStyle=`rgba(255,212,59,${.55*ld})`; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); } }
  else { c.fillStyle=coul; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.3)'; c.fill(); c.strokeStyle=bord; c.lineWidth=6*k; c.stroke();
    if(ld>0){ c.fillStyle=`rgba(255,212,59,${.6*ld})`; c.fill(); c.strokeStyle='#e67700'; c.lineWidth=7*k; c.stroke(); } }
  if(lueurPointe>0){ const gg=c.createRadialGradient(x,yP,0,x,yP,48*k); gg.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,lueurPointe)})`); gg.addColorStop(1,'rgba(255,236,120,0)'); c.fillStyle=gg; c.beginPath(); c.arc(x,yP,48*k,0,7); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(x,yP,13*k,0,7); c.fill(); }
  c.restore(); }
/* Une BOULE : (x, y) ; r ; a = l'angle (elle roule) ; un équateur dont la moitié cachée est en pointillés */
function bouleS3(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1,alpha=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.restore(); }
/* Un ARTISAN en buste (derrière l'établi) : peau, cheveux, haut, tablier ; lunettes (de protection), casquette, chignon, barbe ; bras = il travaille */
function artisanS3(c,x,yBas,s=1,{T=0,peau='#a0673c',cheveux='#212529',haut='#1971c2',tablier=null,lunettes=false,casquette=null,chignon=false,barbe=false,gants=null,bras=0,sifflet=false,masque=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle=haut; c.beginPath(); c.roundRect(-72,-240,144,240,30); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-52,-200,104,200,14); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=4; c.stroke();
    c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-40,-200); c.lineTo(-30,-250); c.moveTo(40,-200); c.lineTo(30,-250); c.stroke(); }
  if(sifflet){ c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-246); c.quadraticCurveTo(0,-170,26,-246); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-12,-186,26,16,5); c.fill(); }
  const lv=Math.sin(T*3)*8*bras; c.strokeStyle=haut; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-62,-210); c.lineTo(-102,-120+lv); c.lineTo(-70,-60); c.stroke(); c.beginPath(); c.moveTo(62,-210); c.lineTo(102,-120-lv); c.lineTo(70,-60); c.stroke();
  c.fillStyle=gants||peau; c.beginPath(); c.arc(-70,-60,20,0,7); c.arc(70,-60,20,0,7); c.fill();
  c.fillStyle=peau; c.fillRect(-14,-270,28,30); c.beginPath(); c.arc(0,-310,52,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-330,54,Math.PI*1.05,Math.PI*1.95); c.fill();
  if(chignon){ c.beginPath(); c.arc(0,-378,26,0,7); c.fill(); }
  if(barbe){ c.beginPath(); c.arc(0,-300,50,.1*Math.PI,.9*Math.PI); c.lineTo(-30,-290); c.quadraticCurveTo(0,-270,30,-290); c.fill(); }
  if(casquette){ c.fillStyle=casquette; c.beginPath(); c.arc(0,-334,55,Math.PI,2*Math.PI); c.fill(); c.fillRect(-10,-340,82,14); }
  if(masque){ c.fillStyle=masque; c.beginPath(); c.roundRect(-58,-400,116,40,10); c.fill(); c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.stroke(); c.fillStyle='#343a40'; c.fillRect(-40,-392,80,18); }
  if(lunettes){ c.fillStyle='rgba(165,216,255,.6)'; c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.roundRect(-46,-330,92,36,14); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-20,-312,6,0,7); c.arc(20,-312,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-284,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un mot écrit, en étiquette sur DEUX lignes (fond crème) */
function etiquette2S3(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une lettre de choix (A, B, C) sous un dessin : rond blanc, lettre orange ; ok = la bonne, en vert */
function lettreS3(c,L,x,y,z=1,ok=false){ if(z<=0) return; rondNombreE(c,L,x,y,40,{z,coul:ok?'#2b8a3e':'#e8590c',fond:'rgba(255,255,255,.95)'}); }
const unS3=(T,t,d=.25)=>Math.min(1,Math.max(0,(T-t)/d));

/* La briqueterie : mur ocre, four voûté et son feu, rangées de briques qui sèchent */
function briqueterieS3(c,{four=1,rangees=1,T=0,etabli=true}={}){ c.fillStyle='#ffe8cc'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#d9b38c'; c.fillRect(-170,640,1396,200);
  if(four){ c.fillStyle='#a6461b'; c.beginPath(); c.moveTo(-80,560); c.lineTo(-80,250); c.arc(90,250,170,Math.PI,0); c.lineTo(260,560); c.closePath(); c.fill();
    c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=3; for(let y=270;y<560;y+=40){ c.beginPath(); c.moveTo(-80,y); c.lineTo(260,y); c.stroke(); }
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(10,560); c.lineTo(10,400); c.arc(90,400,80,Math.PI,0); c.lineTo(170,560); c.closePath(); c.fill();
    for(let k=0;k<5;k++){ const h=60+30*Math.sin(T*7+k*1.7); c.fillStyle=k%2?'#ffa94d':'#fa5252'; c.beginPath(); c.moveTo(30+k*28,560); c.quadraticCurveTo(44+k*28,560-h*1.3,58+k*28,560); c.closePath(); c.fill(); } }
  if(rangees){ for(let row=0;row<2;row++) for(let k=0;k<5;k++){ c.fillStyle=row?'#c2603a':'#d9744a'; c.strokeStyle='#7c2d12'; c.lineWidth=3;
    const x=330+k*95+(row?45:0), y=200-row*40; c.beginPath(); c.rect(x,y,80,34); c.fill(); c.stroke(); }
    c.fillStyle='#8a5a2b'; c.fillRect(310,234,540,12); }
  if(etabli){ c.fillStyle='#b5835a'; c.fillRect(-170,560,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,590,1396,14); } }
/* Rose, la briquetière : bras couverts de terre, foulard */
function roseS3(c,x,y,s,T){ artisanS3(c,x,y,s,{T,peau:'#f1c27d',cheveux:'#e67700',haut:'#e8590c',tablier:'#a0673c',gants:'#a0522d',bras:1,casquette:'#c2255c'}); }
/* Le moule en bois (vu de dessus, un peu de biais) rempli de terre */
function mouleS3(c,x,y){ c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(x-140,y); c.lineTo(x+120,y); c.lineTo(x+150,y-50); c.lineTo(x-110,y-50); c.closePath(); c.fill();
  c.fillStyle='#c2603a'; c.beginPath(); c.moveTo(x-120,y-8); c.lineTo(x+105,y-8); c.lineTo(x+128,y-42); c.lineTo(x-98,y-42); c.closePath(); c.fill(); }
const BRIQUE_S3=paveS3(330,110,160), COUL_BRIQUE='#e8590c', BORD_BRIQUE='#5c1d06';
const COUL_TERRE='#d9744a';

FILMS['faces']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.96,'01-face':3.81,'02-compter':10.32,'03-forme':8.235,'04-question':15.81,'04b-reponse':8.555,
    '05-question':16,'05b-reponse':5.525,'06-appris':11.335,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-face':1.2,'02-compter':1.4,'03-forme':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,fa,co,fo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRose0=m0('Rose'), tMoule0=m0('moule'), tFour0=m0('four');
  const m1=(w,n=1)=>mot('01-face',w,n), tFace1=m1('face'), tPlate1=m1('plate');
  const m2=(w,n=1)=>mot('02-compter',w,n), tCachees2=m2('cachées'), tDevant2=m2('devant'), tDerriere2=m2('derrière'), tDessus2=m2('dessus'), tDessous2=m2('dessous'),
    tGauche2=m2('gauche'), tDroite2=m2('droite'), tSix2=m2('Six');
  const m3=(w,n=1)=>mot('03-forme',w,n), tPave3=m3('pavé'), tRect3=m3('rectangles'), tCube3=m3('cube'), tCarres3=m3('carrés');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTroisQ1=mq1('trois'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tVoit1=mr1('voit'), tCachees1=mr1('cachées'), tTroisA1=mr1('trois',3), tPlus1=mr1('plus'), tTroisB1=mr1('trois',4), tSix1=mr1('six');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPotQ2=mq2('pot'), tCubeQ2=mq2('cube'), tQuelleQ2=mq2('quelle');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSix2r=mr2('six'), tCarres2=mr2('carrés'), tPareils2=mr2('pareils');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPlateA=mA('plate'), tCacheesA=mA('cachées'), tCubeA=mA('cube'), tPaveA=mA('pavé');
  const finTitre=tRose0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tPlateA,'une face'+NBSP+': une partie plate',180,CRAIE.blanc],[tCacheesA,'je compte aussi les faces cachées',290,CRAIE.jaune],
        [tCubeA,'cube'+NBSP+': 6 faces carrées',400,CRAIE.r2],[tPaveA,'pavé'+NBSP+': 6 faces rectangles',510,CRAIE.r0]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill(); ecrire(c,s,60,y,52*zoom(T,t,.4),co,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le pot en forme de cube ; réponse : chaque face est un carré */
      briqueterieS3(c,{four:0,rangees:0}); const enR=T>=r2;
      const lf={}; if(enR&&T>=tSix2r) [0,1,2,3,4,5].forEach(k=>lf[k]=unS3(T,tSix2r,.3)*.7);
      const o=polyedreS3(c,enR?160:250,360,paveS3(200,200,200),{ry:-.5-(enR?.5*douxE(entreE(T,r2+.2,tPareils2)):0),rx:.4,coul:COUL_TERRE,bord:BORD_BRIQUE,lueurFaces:lf,verre:enR&&T>=tSix2r?.5:0,z:zoom(T,tPotQ2-.2,.4)});
      if(o&&!enR){ const g=o.faces[4].g; c.strokeStyle='#2b8a3e'; c.lineWidth=8; c.beginPath(); c.moveTo(g[0],g[1]); c.lineTo(g[0],g[1]-90); c.stroke();
        c.fillStyle='#f06595'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(g[0]+Math.cos(k*1.26)*22,g[1]-100+Math.sin(k*1.26)*22,16,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(g[0],g[1]-100,13,0,7); c.fill(); }
      if(enR&&T>=tCarres2){ const z=zoom(T,tCarres2,.4); figureFA(c,rectPtsFA(330,280,150,150),{coul:COUL_TERRE,trait:BORD_BRIQUE,lw:7,z}); }
      if(!enR&&T>=tCubeQ2) etiquetteME(c,'un pot en forme de cube',250,600,38,{z:zoom(T,tCubeQ2,.45),coul:BLEU});
      if(!enR&&T>=tQuelleQ2) rondNombreE(c,'?',470,110,38,{z:zoom(T,tQuelleQ2,.5),coul:ORANGE});
      if(enR&&T>=tSix2r) etiquetteME(c,'6 faces',160,110,46,{z:zoom(T,tSix2r,.45),coul:ROSE});
      if(enR&&T>=tCarres2) etiquetteME(c,'un carré',405,500,42,{z:zoom(T,tCarres2,.45),coul:BLEU});
      if(enR&&T>=tPareils2) etiquetteME(c,'tous pareils',250,620,46,{z:zoom(T,tPareils2,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le dessin d'une brique, on voit 3 faces ; réponse : 3 vues + 3 cachées */
      briqueterieS3(c,{four:0,rangees:0}); const enR=T>=r1;
      const lf={}; if(enR&&T>=tVoit1) [0,2,4].forEach((k,i)=>lf[k]=unS3(T,tVoit1+i*.2,.2)*.75);
      if(enR&&T>=tCachees1) [1,3,5].forEach((k,i)=>lf[k]=unS3(T,tCachees1+i*.2,.2));
      polyedreS3(c,250,330,BRIQUE_S3,{ry:-.5,rx:.42,coul:COUL_BRIQUE,bord:BORD_BRIQUE,lueurFaces:lf,verre:enR&&T>=tCachees1?.6:0,z:zoom(T,q1,.4)});
      if(!enR&&T>=tTroisQ1) etiquetteME(c,'on voit 3 faces',250,110,42,{z:zoom(T,tTroisQ1,.45),coul:BLEU});
      if(!enR&&T>=tCombienQ1) rondNombreE(c,'?',250,560,48,{z:zoom(T,tCombienQ1,.5),coul:ORANGE});
      if(enR&&T>=tVoit1) etiquetteME(c,'3 vues',130,110,42,{z:zoom(T,tVoit1,.45),coul:BLEU});
      if(enR&&T>=tCachees1) etiquetteME(c,'3 cachées',370,110,42,{z:zoom(T,tCachees1,.45),coul:ROSE});
      if(enR&&T>=tTroisA1){ const s=['3',T>=tPlus1?' + ':'',T>=tTroisB1?'3':'',T>=tSix1?' = 6':''].join(''); etiquetteME(c,s,250,570,56,{z:1,coul:VERT}); }
      tab.maj(); return; }

    if(T>=fo){ /* la brique est un pavé (rectangles) ; un cube de terre (carrés) */
      briqueterieS3(c,{four:0,rangees:0,etabli:false});
      const lb={}, lc={}; if(T>=tRect3) [0,2,4].forEach(k=>lb[k]=unS3(T,tRect3,.3)*.7); if(T>=tCarres3) [0,2,4].forEach(k=>lc[k]=unS3(T,tCarres3,.3)*.7);
      polyedreS3(c,280,360,BRIQUE_S3,{ry:-.5,rx:.42,coul:COUL_BRIQUE,bord:BORD_BRIQUE,lueurFaces:lb});
      polyedreS3(c,800,360,paveS3(180,180,180),{ry:-.5,rx:.42,coul:COUL_TERRE,bord:BORD_BRIQUE,lueurFaces:lc,z:zoom(T,tCube3-.2,.4)});
      if(T>=tPave3) etiquetteME(c,'la brique'+NBSP+': un pavé',280,130,44,{z:zoom(T,tPave3,.45),coul:BLEU});
      if(T>=tRect3) etiquetteME(c,'6 faces rectangles',280,580,44,{z:zoom(T,tRect3,.45),coul:BLEU});
      if(T>=tCube3) etiquetteME(c,'un cube',800,130,44,{z:zoom(T,tCube3,.45),coul:ROSE});
      if(T>=tCarres3) etiquetteME(c,'6 faces carrées',800,580,44,{z:zoom(T,tCarres3,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=fa){ /* une face (01) ; on compte les faces, même les cachées (02) */
      briqueterieS3(c,{four:0,rangees:0,etabli:false}); const cpt=T>=co;
      const NOMS=[[tDevant2,0,'devant'],[tDerriere2,1,'derrière'],[tDessus2,4,'dessus'],[tDessous2,5,'dessous'],[tGauche2,3,'à gauche'],[tDroite2,2,'à droite']];
      const lf={}; if(!cpt&&T>=tPlate1) lf[4]=unS3(T,tPlate1,.3);
      if(cpt) NOMS.forEach(([t,k])=>{ if(T>=t) lf[k]=T<t+.8?unS3(T,t,.2):.45; });
      polyedreS3(c,660,370,BRIQUE_S3,{ry:-.5,rx:.42,coul:COUL_BRIQUE,bord:BORD_BRIQUE,lueurFaces:lf,verre:cpt&&T>=tCachees2?unS3(T,tCachees2,.4)*.6:0});
      if(!cpt&&T>=tFace1) etiquette2S3(c,'une face'+NBSP+': une partie','plate du solide',660,130,42,{z:zoom(T,tFace1,.45),coul:BLEU});
      if(cpt&&T>=tCachees2) etiquetteME(c,'même les faces cachées',660,110,44,{z:zoom(T,tCachees2,.45),coul:ROSE});
      if(cpt) NOMS.forEach(([t,,s],i)=>{ if(T>=t) etiquetteME(c,s,120,150+i*72,40,{z:zoom(T,t,.45),coul:BLEU}); });
      if(cpt&&T>=tSix2) etiquetteME(c,'6 faces',660,600,58,{z:zoom(T,tSix2,.45),coul:VERT});
      tab.maj(); return; }

    /* l'accroche : la briqueterie, Rose tasse la terre dans le moule ; le four */
    briqueterieS3(c,{T:T>=tFour0-.3?T:0});
    mouleS3(c,640,545);
    if(T>=tRose0-.3) roseS3(c,930,560,1.25,T);
    if(T>=tRose0) etiquetteME(c,'Rose',930,120,44,{z:zoom(T,tRose0,.45),coul:BLEU});
    if(T>=tFour0) etiquetteME(c,'le four',90,40,40,{z:zoom(T,tFour0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Sur le dessin, on voit'),qa('trois faces'),qa('de la brique.'),qa('Combien de faces a'),qa(`la brique en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Rose moule un pot'),qb('en forme de cube.'),qb('De quelle forme'),qb(`sont ses faces${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois',2)],['6',tqa('B'),tqa('six')],['4',tqa('C'),tqa('quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('On en voit trois,'),ra('mais trois autres'),ra('sont cachées'),ra('derrière.'),ra(`Trois plus trois${NBSP}:`),ra('six faces.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['des carrés',tqb('A'),tqb('carrés')],['des triangles',tqb('B'),tqb('triangles')],['des disques',tqb('C'),tqb('disques')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Les six faces'),rb("d'un cube sont"),rb('des carrés,'),rb('tous pareils.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSix2+.6,'Les faces<br>du cube et du pavé');
  return { clips,FIN,titre:'Les briques de Rose',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,fa,co,fo,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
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
