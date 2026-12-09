/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 05 : « Les boîtes du cartonnier » (micro ce1_solide_construire), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-construire-paysage.json.
   Malik, cartonnier (tablier, cutter, tapis de coupe), assemble des boîtes. Cube : 6 carrés pareils ; pavé : 6 rectangles pareils 2 par 2 ; pyramide : 1 carré + 4 triangles.
   Q1 : 4 carrés découpés, combien encore ? → B (2 : 4 + 2 = 6). Q2 : combien de triangles pour la pyramide ? → C (4).
   Les solides sont dessinés dans ce film (suffixe S5) : perspective, arêtes cachées en pointillés. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* ---- Les SOLIDES de cet épisode (suffixe S5, propres à ce film) : vraie perspective, faces ombrées, arêtes CACHÉES EN POINTILLÉS ----
   Un polyèdre = V (sommets 3D, y vers le haut), F (faces : listes de sommets), E (arêtes : paires de sommets), dans l'ordre où on les compte.
   (x, y) = le centre à l'écran ; ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus).
   lueurFaces[k], lueurAretes[k], lueurSommets[k] (0 → 1) ; sommets:true dessine chaque sommet en point rond ; verre (0 → 1) laisse voir les faces cachées. */
function paveS5(L,H,P){ const l=L/2, h=H/2, p=P/2;
  const V=[[-l,-h,p],[l,-h,p],[l,-h,-p],[-l,-h,-p],[-l,h,p],[l,h,p],[l,h,-p],[-l,h,-p]];
  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous ; arêtes : 0-3 en bas, 4-7 en haut, 8-11 qui montent */
  const F=[[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7],[4,5,6,7],[0,1,2,3]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return {V,F,E}; }
/* pyramide à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces : 0 le carré du fond, 1-4 les triangles (devant, droite, derrière, gauche) ;
   arêtes : 0-3 au sol, 4-7 qui montent à la pointe */
function pyramideS5(b,H){ const l=b/2, h=H/2;
  const V=[[-l,-h,l],[l,-h,l],[l,-h,-l],[-l,-h,-l],[0,h,0]];
  const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
  const E=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
  return {V,F,E}; }
function projS5(p,ry,rx){ const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const x1=p[0]*cy+p[2]*sy, z1=-p[0]*sy+p[2]*cy; return [x1, p[1]*cx-z1*sx, p[1]*sx+z1*cx]; }
function polyedreS5(c,x,y,S,{ry=-.6,rx=.35,coul='#4dabf7',bord='#1d2b3a',z=1,alpha=1,lueurFaces={},lueurAretes={},lueurSommets={},sommets=false,cachees=true,verre=0,lw=6,deco=null}={}){
  if(z<=0) return null; const k=Math.min(1.15,z);
  const P=S.V.map(v=>{ const q=projS5(v,ry,rx); return [x+q[0]*k, y-q[1]*k, q[2]]; });
  const ctr=S.V.reduce((m,v)=>[m[0]+v[0]/S.V.length,m[1]+v[1]/S.V.length,m[2]+v[2]/S.V.length],[0,0,0]);
  const info=S.F.map(f=>{ const a=S.V[f[0]], b=S.V[f[1]], d=S.V[f[2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const g=f.reduce((m,i)=>[m[0]+S.V[i][0]/f.length,m[1]+S.V[i][1]/f.length,m[2]+S.V[i][2]/f.length],[0,0,0]);
    if(n[0]*(g[0]-ctr[0])+n[1]*(g[1]-ctr[1])+n[2]*(g[2]-ctr[2])<0) n=n.map(v=>-v);
    const L=Math.hypot(...n)||1; n=n.map(v=>v/L); const nr=projS5(n,ry,rx);
    const gp=projS5(g,ry,rx); return {vis:nr[2]>.015, nr, g:[x+gp[0]*k,y-gp[1]*k]}; });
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
function cylindreS5(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisques=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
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
function cylindreCoucheS5(c,x,y,r,L,{a=0,coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueurDisques=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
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
function coneS5(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisque=0,lueurPointe=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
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
function bouleS5(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1,alpha=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.restore(); }
/* Un ARTISAN en buste (derrière l'établi) : peau, cheveux, haut, tablier ; lunettes (de protection), casquette, chignon, barbe ; bras = il travaille */
function artisanS5(c,x,yBas,s=1,{T=0,peau='#a0673c',cheveux='#212529',haut='#1971c2',tablier=null,lunettes=false,casquette=null,chignon=false,barbe=false,gants=null,bras=0,sifflet=false,masque=null}={}){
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
function etiquette2S5(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une lettre de choix (A, B, C) sous un dessin : rond blanc, lettre orange ; ok = la bonne, en vert */
function lettreS5(c,L,x,y,z=1,ok=false){ if(z<=0) return; rondNombreE(c,L,x,y,40,{z,coul:ok?'#2b8a3e':'#e8590c',fond:'rgba(255,255,255,.95)'}); }
const unS5=(T,t,d=.25)=>Math.min(1,Math.max(0,(T-t)/d));

/* L'atelier du cartonnier : mur gris-bleu, piles de boîtes, établi avec tapis de coupe vert */
function atelierS5(c,{piles=1,etabli=true,tapis=false}={}){ c.fillStyle='#edf2ff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#dee2e6'; c.fillRect(-170,640,1396,200);
  if(piles){ const P=(x,y,L,H,Pp)=>polyedreS5(c,x,y,paveS5(L,H,Pp),{coul:'#d9a45b',bord:'#7a4a12',lw:4,ry:-.45,rx:.35,cachees:false});
    P(30,480,150,100,110); P(30,375,130,90,100); P(40,285,110,80,90); P(200,490,120,120,120); P(200,375,100,100,100); }
  if(etabli){ c.fillStyle='#b5835a'; c.fillRect(-170,560,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,590,1396,14); }
  if(tapis){ c.fillStyle='#2b8a3e'; c.fillRect(-40,100,580,470); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2;
    for(let x=-40;x<=540;x+=40){ c.beginPath(); c.moveTo(x,100); c.lineTo(x,570); c.stroke(); } for(let y=100;y<=570;y+=40){ c.beginPath(); c.moveTo(-40,y); c.lineTo(540,y); c.stroke(); } } }
/* Malik, le cartonnier : bonnet, tablier bleu ; un cutter dans la main */
function malikS5(c,x,y,s,T){ artisanS5(c,x,y,s,{T,peau:'#5c3d2e',cheveux:'#212529',haut:'#f08c00',tablier:'#1971c2',casquette:'#343a40',bras:1});
  c.save(); c.translate(x-70*s,y-60*s); c.rotate(-.6+Math.sin(T*3)*.15); c.fillStyle='#ffd43b'; c.fillRect(-8,-50,16,50); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-6,-50); c.lineTo(6,-50); c.lineTo(0,-72); c.closePath(); c.fill(); c.restore(); }
const CARTON='#e9b872', CARTON_B='#8a5a2b';
const plat=(c,pts,{coul=CARTON,z=1,lueur=0}={})=>{ figureFA(c,pts,{coul,trait:CARTON_B,lw:6,z}); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); } };
const carreS5=(x,y,s)=>rectPtsFA(x-s/2,y-s/2,s,s);
function flecheS5(c,x1,x2,y,u=1){ if(u<=0) return; const x=x1+(x2-x1)*Math.min(1,u); c.strokeStyle='#e67700'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x,y); c.stroke();
  c.fillStyle='#e67700'; c.beginPath(); c.moveTo(x+14,y); c.lineTo(x-14,y-18); c.lineTo(x-14,y+18); c.closePath(); c.fill(); }

FILMS['construire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.13,'01-cube':5.12,'02-pave':8.6,'03-pyramide':6.275,'04-question':16.84,'04b-reponse':9.28,
    '05-question':14.975,'05b-reponse':6.48,'06-appris':9.71,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-cube':1.2,'02-pave':1.4,'03-pyramide':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cu,pa,py,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMalik0=m0('Malik'), tBoites0=m0('boîtes'), tMorceaux0=m0('morceaux');
  const m1=(w,n=1)=>mot('01-cube',w,n), tSix1=m1('six'), tCarres1=m1('carrés'), tPareils1=m1('pareils');
  const m2=(w,n=1)=>mot('02-pave',w,n), tSix2=m2('six'), tRect2=m2('rectangles'), tDeux2=m2('deux'), tDessus2=m2('dessus'), tDevant2=m2('devant'), tCotes2=m2('côtés');
  const m3=(w,n=1)=>mot('03-pyramide',w,n), tCarre3=m3('carré'), tQuatre3=m3('quatre'), tRejoignent3=m3('rejoignent');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ1=mq1('quatre'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tSix1r=mr1('six'), tQa1=mr1('quatre'), tPlus1=mr1('plus'), tDeux1=mr1('deux'), tSixB1=mr1('six',2), tEncore1=mr1('Encore');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPyrQ2=mq2('pyramide'), tCombienQ2=mq2('combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTri2=mr2('triangle'), tQuatre2=mr2('quatre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCubeA=mA('cube'), tPaveA=mA('pavé'), tPyrA=mA('pyramide');
  const finTitre=tMalik0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  /* les six faces du pavé, deux par deux : dessus/dessous (bleu), devant/derrière (rose), les côtés (vert) */
  const PAIRES=[['#74c0fc',[4,5]],['#faa2c1',[0,1]],['#8ce99a',[2,3]]];
  /* la pyramide à plat : un carré, et un triangle sur chaque côté */
  const triPyr=(cx,cy,s,k)=>{ const h=s*.95, d=s/2; return [[[cx-d,cy-d],[cx+d,cy-d],[cx,cy-d-h]],[[cx+d,cy-d],[cx+d,cy+d],[cx+d+h,cy]],[[cx+d,cy+d],[cx-d,cy+d],[cx,cy+d+h]],[[cx-d,cy+d],[cx-d,cy-d],[cx-d-h,cy]]][k]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tCubeA,'cube'+NBSP+': 6 carrés',190,CRAIE.r2],[tPaveA,'pavé'+NBSP+': 6 rectangles',320,CRAIE.r0],[tPyrA,'pyramide'+NBSP+': 1 carré + 4 triangles',450,CRAIE.jaune]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill(); ecrire(c,s,60,y,50*zoom(T,t,.4),co,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le carré du fond ; réponse : un triangle sur chaque côté */
      atelierS5(c,{piles:0,etabli:false,tapis:true}); const enR=T>=r2;
      plat(c,carreS5(220,330,150),{z:zoom(T,q2,.4)});
      if(enR) for(let k=0;k<4;k++){ const t=tTri2+k*.35; if(T>=t) plat(c,triPyr(220,330,150,k),{coul:'#ffd43b',z:zoom(T,t,.4),lueur:T<t+.5?1:0}); }
      if(enR&&T>=tQuatre2) polyedreS5(c,440,600,pyramideS5(120,130),{ry:-.5,rx:.3,coul:'#ffd43b',lw:5,z:zoom(T,tQuatre2,.4)});
      if(!enR&&T>=tPyrQ2) etiquetteME(c,'le carré du fond',220,140,40,{z:zoom(T,tPyrQ2,.45),coul:BLEU});
      if(!enR&&T>=tCombienQ2) rondNombreE(c,'?',440,500,46,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
      if(enR&&T>=tQuatre2) etiquetteME(c,'4 triangles',190,635,44,{z:zoom(T,tQuatre2,.45),coul:VERT});   /* HD 09/12 : la petite pyramide (x = 440) ne touche plus l'étiquette */
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 4 carrés déjà découpés pour une boîte cube ; réponse : encore 2 */
      atelierS5(c,{piles:0,etabli:false,tapis:true}); const enR=T>=r1;
      const pos=[[90,190],[250,190],[90,350],[250,350],[410,190],[410,350]];
      pos.forEach(([x,y],k)=>{ if(k<4) plat(c,carreS5(x,y,140),{z:zoom(T,q1,.4),lueur:enR&&T>=tQa1&&T<tPlus1?1:0});
        else if(enR&&T>=tDeux1) plat(c,carreS5(x,y,140),{coul:'#ffd43b',z:zoom(T,tDeux1,.4),lueur:T>=tEncore1?.6+.4*Math.sin((T-tEncore1)*8):0}); });
      if(!enR&&T>=tQuatreQ1) etiquetteME(c,'4 carrés',170,520,46,{z:zoom(T,tQuatreQ1,.45),coul:BLEU});
      if(!enR&&T>=tCombienQ1) rondNombreE(c,'?',410,270,50,{z:zoom(T,tCombienQ1,.5),coul:ORANGE});
      if(enR&&T>=tSix1r) etiquetteME(c,'un cube'+NBSP+': 6 faces',250,605,42,{z:zoom(T,tSix1r,.45),coul:ROSE});
      if(enR&&T>=tQa1){ const s=['4',T>=tPlus1?' + ':'',T>=tDeux1?'2':'',T>=tSixB1?' = 6':''].join(''); etiquetteME(c,s,250,520,56,{coul:VERT}); }
      tab.maj(); return; }

    if(T>=cu){ /* les faces à plat, à gauche ; le solide monté, à droite */
      atelierS5(c,{piles:0,etabli:false}); const enPa=T>=pa, enPy=T>=py;
      if(!enPa){ /* le cube : six carrés pareils */
        for(let k=0;k<6;k++){ const t=tSix1+k*.12; if(T>=t) plat(c,carreS5(90+(k%3)*150,250+Math.floor(k/3)*150,130),{z:zoom(T,t,.4)}); }
        flecheS5(c,520,600,330,entreE(T,tPareils1-.3,tPareils1+.2));
        if(T>=tPareils1) polyedreS5(c,800,340,paveS5(230,230,230),{ry:-.5,rx:.4,coul:CARTON,bord:CARTON_B,z:zoom(T,tPareils1,.4)});
        if(T>=tCarres1) etiquetteME(c,'cube'+NBSP+': 6 carrés pareils',528,580,46,{z:zoom(T,tCarres1,.45),coul:ROSE});
      } else if(!enPy){ /* le pavé : six rectangles pareils deux par deux */
        const R=[[4,30,170,200,110],[5,250,170,200,110],[0,30,310,200,90],[1,250,310,200,90],[2,30,430,110,90],[3,250,430,110,90]];
        const lu=k=>{ const p=PAIRES.findIndex(([,ks])=>ks.includes(k)); const t=[tDessus2,tDevant2,tCotes2][p]; return T>=t&&T<t+1.2?1:0; };
        R.forEach(([k,x,y,w,h],i)=>{ const t=Math.min(tSix2,pa+.4)+i*.12; if(T>=t){ const col=T>=tDeux2?PAIRES.find(([,ks])=>ks.includes(k))[0]:CARTON; plat(c,rectPtsFA(x,y,w,h),{coul:col,z:zoom(T,t,.4),lueur:lu(k)}); } });
        flecheS5(c,520,600,330,entreE(T,tDeux2,tDeux2+.5));
        if(T>=tDeux2){ const lf={}; [tDessus2,tDevant2,tCotes2].forEach((t,p)=>{ if(T>=t&&T<t+1.2) PAIRES[p][1].forEach(k=>lf[k]=1); });
          polyedreS5(c,810,340,paveS5(280,150,150),{ry:-.5,rx:.4,coul:CARTON,bord:CARTON_B,verre:.5,lueurFaces:lf,z:zoom(T,tDeux2,.4)}); }
        if(T>=tDeux2) etiquetteME(c,'pavé'+NBSP+': 6 rectangles, pareils 2 par 2',528,620,40,{z:zoom(T,tDeux2,.45),coul:BLEU});
      } else { /* la pyramide : un carré et quatre triangles */
        if(T>=Math.min(tCarre3,py+.4)) plat(c,carreS5(260,330,130),{z:zoom(T,Math.min(tCarre3,py+.4),.4)});
        for(let k=0;k<4;k++){ const t=tQuatre3+k*.2; if(T>=t) plat(c,triPyr(260,330,130,k),{coul:'#ffd43b',z:zoom(T,t,.4)}); }
        flecheS5(c,560,640,330,entreE(T,tRejoignent3-.3,tRejoignent3+.2));
        if(T>=tRejoignent3) polyedreS5(c,840,350,pyramideS5(220,240),{ry:-.5,rx:.3,coul:'#ffd43b',z:zoom(T,tRejoignent3,.4)});
        if(T>=tQuatre3) etiquetteME(c,'pyramide'+NBSP+': 1 carré + 4 triangles',528,620,42,{z:zoom(T,tQuatre3,.45),coul:ROSE});
      }
      tab.maj(); return; }

    /* l'accroche : l'atelier, les piles de boîtes, Malik découpe au cutter */
    atelierS5(c,{piles:T>=tBoites0-.2?1:0});
    c.fillStyle='#2b8a3e'; c.fillRect(470,500,300,62);
    if(T>=tMorceaux0){ plat(c,carreS5(540,470,80),{z:zoom(T,tMorceaux0,.4)}); plat(c,rectPtsFA(600,440,120,60),{z:zoom(T,tMorceaux0+.2,.4)}); }
    if(T>=tMalik0-.3) malikS5(c,920,560,1.25,T);
    if(T>=tMalik0) etiquetteME(c,'Malik',930,120,44,{z:zoom(T,tMalik0,.45),coul:BLEU});
    if(T>=tMorceaux0) etiquetteME(c,'des morceaux',600,330,42,{z:zoom(T,tMorceaux0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Malik a déjà découpé'),qa('quatre carrés pour'),qa('une boîte cube.'),qa('Combien de carrés'),qa('doit-il encore'),qa(`découper${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Pour sa boîte'),qb('pyramide, combien'),qb('de triangles Malik'),qb(`doit-il découper${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4',tqa('A'),tqa('quatre',2)],['2',tqa('B'),tqa('deux')],['6',tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Un cube a six faces.'),ra(`Il en a quatre${NBSP}:`),ra('quatre plus deux, six.'),ra(`Encore deux carrés${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois')],['5',tqb('B'),tqb('cinq')],['4',tqb('C'),tqb('quatre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Un triangle sur'),rb(`chaque côté du carré${NBSP}:`),rb('quatre triangles.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tRejoignent3+.8,'Construire<br>un solide');
  return { clips,FIN,titre:'Les boîtes du cartonnier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cu,pa,py,q1,r1,q2,r2,ap,f],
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
