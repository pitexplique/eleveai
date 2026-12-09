/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 02 : « Les bougies de Lina » (micro ce1_solide_nommer), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-nommer-paysage.json.
   Lina coule la cire dans des moules. Cube (carrés pareils, comme un dé) et pavé (rectangles, comme une boîte à chaussures) ; pyramide (une pointe, des triangles)
   et cône (une pointe, un fond rond) ; l'astuce : je regarde les côtés. Q1 : une pointe et 4 faces en triangle → A (une pyramide). Q2 : la devinette → C (un cube).
   Les solides sont dessinés dans ce film (suffixe S2) : perspective, arêtes cachées en pointillés. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* ---- Les SOLIDES de cet épisode (suffixe S2, propres à ce film) : vraie perspective, faces ombrées, arêtes CACHÉES EN POINTILLÉS ----
   Un polyèdre = V (sommets 3D, y vers le haut), F (faces : listes de sommets), E (arêtes : paires de sommets), dans l'ordre où on les compte.
   (x, y) = le centre à l'écran ; ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus).
   lueurFaces[k], lueurAretes[k], lueurSommets[k] (0 → 1) ; sommets:true dessine chaque sommet en point rond ; verre (0 → 1) laisse voir les faces cachées. */
function paveS2(L,H,P){ const l=L/2, h=H/2, p=P/2;
  const V=[[-l,-h,p],[l,-h,p],[l,-h,-p],[-l,-h,-p],[-l,h,p],[l,h,p],[l,h,-p],[-l,h,-p]];
  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous ; arêtes : 0-3 en bas, 4-7 en haut, 8-11 qui montent */
  const F=[[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7],[4,5,6,7],[0,1,2,3]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return {V,F,E}; }
/* pyramide à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces : 0 le carré du fond, 1-4 les triangles (devant, droite, derrière, gauche) ;
   arêtes : 0-3 au sol, 4-7 qui montent à la pointe */
function pyramideS2(b,H){ const l=b/2, h=H/2;
  const V=[[-l,-h,l],[l,-h,l],[l,-h,-l],[-l,-h,-l],[0,h,0]];
  const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
  const E=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
  return {V,F,E}; }
function projS2(p,ry,rx){ const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const x1=p[0]*cy+p[2]*sy, z1=-p[0]*sy+p[2]*cy; return [x1, p[1]*cx-z1*sx, p[1]*sx+z1*cx]; }
function polyedreS2(c,x,y,S,{ry=-.6,rx=.35,coul='#4dabf7',bord='#1d2b3a',z=1,alpha=1,lueurFaces={},lueurAretes={},lueurSommets={},sommets=false,cachees=true,verre=0,lw=6,deco=null}={}){
  if(z<=0) return null; const k=Math.min(1.15,z);
  const P=S.V.map(v=>{ const q=projS2(v,ry,rx); return [x+q[0]*k, y-q[1]*k, q[2]]; });
  const ctr=S.V.reduce((m,v)=>[m[0]+v[0]/S.V.length,m[1]+v[1]/S.V.length,m[2]+v[2]/S.V.length],[0,0,0]);
  const info=S.F.map(f=>{ const a=S.V[f[0]], b=S.V[f[1]], d=S.V[f[2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const g=f.reduce((m,i)=>[m[0]+S.V[i][0]/f.length,m[1]+S.V[i][1]/f.length,m[2]+S.V[i][2]/f.length],[0,0,0]);
    if(n[0]*(g[0]-ctr[0])+n[1]*(g[1]-ctr[1])+n[2]*(g[2]-ctr[2])<0) n=n.map(v=>-v);
    const L=Math.hypot(...n)||1; n=n.map(v=>v/L); const nr=projS2(n,ry,rx);
    const gp=projS2(g,ry,rx); return {vis:nr[2]>.015, nr, g:[x+gp[0]*k,y-gp[1]*k]}; });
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
function cylindreS2(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisques=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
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
function cylindreCoucheS2(c,x,y,r,L,{a=0,coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueurDisques=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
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
function coneS2(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisque=0,lueurPointe=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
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
function bouleS2(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1,alpha=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.restore(); }
/* Un ARTISAN en buste (derrière l'établi) : peau, cheveux, haut, tablier ; lunettes (de protection), casquette, chignon, barbe ; bras = il travaille */
function artisanS2(c,x,yBas,s=1,{T=0,peau='#a0673c',cheveux='#212529',haut='#1971c2',tablier=null,lunettes=false,casquette=null,chignon=false,barbe=false,gants=null,bras=0,sifflet=false,masque=null}={}){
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
function etiquette2S2(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une lettre de choix (A, B, C) sous un dessin : rond blanc, lettre orange ; ok = la bonne, en vert */
function lettreS2(c,L,x,y,z=1,ok=false){ if(z<=0) return; rondNombreE(c,L,x,y,40,{z,coul:ok?'#2b8a3e':'#e8590c',fond:'rgba(255,255,255,.95)'}); }
const unS2=(T,t,d=.25)=>Math.min(1,Math.max(0,(T-t)/d));

/* L'atelier de bougies : mur lilas, planche où sèchent les bougies, établi */
function atelierS2(c,{planche=1,etabli=true}={}){ c.fillStyle='#f3f0ff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='rgba(177,151,252,.25)'; for(let x=-160;x<1220;x+=120) c.fillRect(x,-40,50,680);
  c.fillStyle='#e9ecef'; c.fillRect(-170,640,1396,200);
  if(planche){ c.fillStyle='#8a5a2b'; c.fillRect(-60,250,520,16);
    const P=polyedreS2, y=250;
    P(c,0,y-38,paveS2(52,52,52),{coul:'#f783ac',lw:4}); P(c,95,y-32,paveS2(70,46,40),{coul:'#74c0fc',lw:4});
    P(c,190,y-36,pyramideS2(56,70),{coul:'#ffd43b',lw:4}); coneS2(c,290,y-14,30,80,{coul:'#b197fc',lw:4}); cylindreS2(c,380,y-10,28,70,{coul:'#8ce99a'});
    c.strokeStyle='#212529'; c.lineWidth=3; for(const [x,yy] of [[0,y-72],[95,y-62],[190,y-74],[290,y-96],[380,y-84]]){ c.beginPath(); c.moveTo(x,yy+6); c.lineTo(x,yy-12); c.stroke(); } }
  if(etabli){ c.fillStyle='#b5835a'; c.fillRect(-170,560,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,590,1396,14); } }
/* Une mèche de bougie (en (x, y), le haut de la bougie) */
function mecheS2(c,x,y,s=1){ c.strokeStyle='#212529'; c.lineWidth=5*s; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+6*s,y-14*s,x+2*s,y-26*s); c.stroke(); }
/* Les points d'un dé sur une face (pts = les 4 coins à l'écran) */
function pointsDeS2(c,i,pts){ if(pts.length!==4) return; const n=[1,6,3,4,2,5][i], O=pts[0], U=pts[1], V=pts[3];
  const D={1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],5:[[.26,.26],[.74,.26],[.5,.5],[.26,.74],[.74,.74]],6:[[.28,.22],[.72,.22],[.28,.5],[.72,.5],[.28,.78],[.72,.78]]}[n];
  c.save(); c.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],O[0],O[1]); c.fillStyle='#c92a2a'; D.forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,.095,0,7); c.fill(); }); c.restore(); }
/* Le pot de cire chaude qui verse dans un moule */
function potCireS2(c,x,y,T){ c.fillStyle='#adb5bd'; c.fillRect(x-70,y+150,140,90); c.strokeStyle='#495057'; c.lineWidth=5; c.strokeRect(x-70,y+150,140,90);
  c.fillStyle='#f783ac'; c.fillRect(x-62,y+170,124,62);
  c.save(); c.translate(x-40,y); c.rotate(.75); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-60,-60,120,110,14); c.fill(); c.fillRect(-150,-20,95,18); c.restore();
  c.strokeStyle='#f783ac'; c.lineWidth=12; c.beginPath(); c.moveTo(x+8,y+26); c.quadraticCurveTo(x+16,y+90+Math.sin(T*8)*4,x+6,y+168); c.stroke(); }
/* Lina, la fabricante de bougies : chignon, tablier taché de cire */
function linaS2(c,x,y,s,T){ artisanS2(c,x,y,s,{T,peau:'#8d5524',cheveux:'#212529',haut:'#7048e8',tablier:'#f8f9fa',chignon:true,bras:1});
  c.save(); c.translate(x,y); c.scale(s,s); [['#f783ac',-20,-150],['#74c0fc',22,-110],['#ffd43b',-12,-70],['#8ce99a',28,-170]].forEach(([col,a,b])=>{ c.fillStyle=col; c.beginPath(); c.ellipse(a,b,11,8,.4,0,7); c.fill(); }); c.restore(); }
/* Une boîte à chaussures (un pavé, couvercle marqué) */
const boiteChaussuresS2=(c,x,y,o={})=>polyedreS2(c,x,y,paveS2(200,90,120),{coul:'#ff922b',ry:-.45,rx:.38,
  deco:(c,i,pts)=>{ if(i!==0) return; c.fillStyle='rgba(0,0,0,.18)'; const [a,b,d,e]=pts; c.beginPath(); c.moveTo(e[0],e[1]); c.lineTo(d[0],d[1]); c.lineTo(d[0]+(b[0]-d[0])*.25,d[1]+(b[1]-d[1])*.25); c.lineTo(e[0]+(a[0]-e[0])*.25,e[1]+(a[1]-e[1])*.25); c.closePath(); c.fill(); },...o});

FILMS['nommer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.335,'01-cube-pave':10.805,'02-pyramide-cone':8.12,'03-astuce':8.91,'04-question':16.55,'04b-reponse':5.885,
    '05-question':15.93,'05b-reponse':6.525,'06-appris':12.7,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-cube-pave':1.2,'02-pyramide-cone':1.4,'03-astuce':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,pc,as,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLina0=m0('Lina'), tBougies0=m0('bougies'), tCire0=m0('cire'), tFormes0=m0('formes');
  const m1=(w,n=1)=>mot('01-cube-pave',w,n), tCube1=m1('cube'), tCarres1=m1('carrés'), tDe1=m1('dé'), tPave1=m1('pavé'), tRect1=m1('rectangles'), tBoite1=m1('boîte');
  const m2=(w,n=1)=>mot('02-pyramide-cone',w,n), tPyr2=m2('pyramide'), tPointe2=m2('pointe'), tTri2=m2('triangle'), tCone2=m2('cône'), tPointeB2=m2('pointe',2), tRond2=m2('rond');
  const m3=(w,n=1)=>mot('03-astuce',w,n), tCotes3=m3('côtés'), tTri3=m3('triangles'), tPyr3=m3('pyramide'), tRond3=m3('rond'), tCone3=m3('cône');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDemouleQ1=mq1('démoule'), tPointeQ1=mq1('pointe'), tQuatreQ1=mq1('quatre'), tQuelQ1=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tPointe1=mr1('pointe'), tFaces1=mr1('faces'), tPyr1=mr1('pyramide');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDevQ2=mq2('Devinette'), tToutesQ2=mq2('toutes'), tQuiQ2=mq2('Qui');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCarrees2=mr2('carrées'), tDe2=mr2('dé'), tCube2=mr2('cube');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCubeA=mA('cube'), tPaveA=mA('pavé'), tPyrA=mA('pyramide'), tConeA=mA('cône');
  const finTitre=tLina0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const COUL={cube:'#f783ac',pave:'#74c0fc',pyr:'#ffd43b',cone:'#b197fc'};
  const CUBE=paveS2(190,190,190), PAVE=paveS2(270,150,150), PYR=pyramideS2(220,250);
  const lu4=(T,t,dt=.25)=>{ const o={}; [1,2,3,4].forEach((k,i)=>{ const ti=t+i*dt; if(T>=ti) o[k]=unS2(T,ti,.2); }); return o; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tCubeA,['cube'+NBSP+': des carrés pareils'],160,CRAIE.r2],[tPaveA,['pavé'+NBSP+': des rectangles'],250,CRAIE.r0],
        [tPyrA,['pyramide'+NBSP+':','une pointe, des triangles'],340,CRAIE.jaune],[tConeA,['cône'+NBSP+':','une pointe, un fond rond'],490,CRAIE.r3]];
      L.forEach(([t,ls,y,co])=>{ if(T<t) return; const z=zoom(T,t,.4); c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill();
        ls.forEach((s,k)=>ecrire(c,s,k?110:60,y+k*64,52*z,co,'left')); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la devinette de Lina, sur son ardoise ; réponse : la bougie cube tourne */
      atelierS2(c,{planche:0}); const enR=T>=r2;
      if(!enR){ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(20,150,490,300,20); c.fill(); c.fillStyle='#2b4a36'; c.fillRect(40,170,450,260);
        if(T>=tToutesQ2){ const z=zoom(T,tToutesQ2,.4); ecrire(c,'Toutes mes faces sont',265,250,40*z,CRAIE.blanc); ecrire(c,'des carrés pareils.',265,320,40*z,CRAIE.jaune); }
        if(T>=tDevQ2) etiquetteME(c,'la devinette de Lina',265,100,38,{z:zoom(T,tDevQ2,.45),coul:BLEU});
        if(T>=tQuiQ2) rondNombreE(c,'?',265,520,50,{z:zoom(T,tQuiQ2,.5),coul:ORANGE});
      } else {
        const ry=-.45-1.2*douxE(entreE(T,r2+.2,tDe2)), lf={}; if(T>=tCarrees2) [0,1,2,3,4,5].forEach(k=>lf[k]=.8);
        const o=polyedreS2(c,190,340,CUBE,{ry,rx:.4,coul:COUL.cube,lueurFaces:lf});
        if(o) mecheS2(c,o.faces[4].g[0],o.faces[4].g[1]);
        if(T>=tDe2) polyedreS2(c,420,420,paveS2(90,90,90),{ry:-.5,rx:.4,coul:'#fffdf7',bord:'#495057',deco:pointsDeS2,z:zoom(T,tDe2,.4)});
        if(T>=tCarrees2) etiquette2S2(c,'des faces carrées,','toutes pareilles',250,620,34,{z:zoom(T,tCarrees2,.45),coul:ROSE});
        if(T>=tCube2) etiquetteME(c,'un cube',420,210,50,{z:zoom(T,tCube2,.45),coul:VERT});
      }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Lina démoule une bougie : une pointe, 4 faces en triangle */
      atelierS2(c,{planche:0}); const enR=T>=r1;
      const lf=enR&&T>=tFaces1?lu4(T,tFaces1,.3):{};
      const o=polyedreS2(c,250,330,PYR,{ry:-.5,rx:.25,coul:COUL.pyr,lueurFaces:lf,verre:enR?.6:0,lueurSommets:enR&&T>=tPointe1?{4:unS2(T,tPointe1,.3)}:{},z:zoom(T,tDemouleQ1-.2,.4)});
      if(o&&!(enR&&T>=tPointe1)) mecheS2(c,o.P[4][0],o.P[4][1]);
      if(!enR&&T>=tPointeQ1) etiquetteME(c,'une pointe',250,90,42,{z:zoom(T,tPointeQ1,.45),coul:ROSE});
      if(!enR&&T>=tQuatreQ1) etiquetteME(c,'4 faces en triangle',250,600,42,{z:zoom(T,tQuatreQ1,.45),coul:BLEU});
      if(!enR&&T>=tQuelQ1) rondNombreE(c,'?',470,200,38,{z:zoom(T,tQuelQ1,.5),coul:ORANGE});
      if(enR&&T>=tPyr1) etiquetteME(c,'une pyramide',250,600,48,{z:zoom(T,tPyr1,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=pc){ /* la pyramide et le cône (02) ; l'astuce : je regarde les côtés (03) */
      atelierS2(c,{planche:0,etabli:false}); const astuce=T>=as;
      const lfP=(!astuce&&T>=tTri2)||(astuce&&T>=tTri3)?lu4(T,astuce?tTri3:tTri2,.2):{};
      const o=polyedreS2(c,260,330,PYR,{ry:-.5,rx:.25,coul:COUL.pyr,lueurFaces:lfP,lueurSommets:!astuce&&T>=tPointe2?{4:unS2(T,tPointe2,.3)}:{}});
      if(o&&(astuce||T<tPointe2)) mecheS2(c,o.P[4][0],o.P[4][1]);
      coneS2(c,770,470,130,280,{coul:COUL.cone,lueurPointe:!astuce&&T>=tPointeB2?unS2(T,tPointeB2,.3):0,lueurDisque:!astuce&&T>=tRond2?unS2(T,tRond2,.3):0,lueur:astuce&&T>=tRond3?1:0});
      if(astuce||T<tPointeB2) mecheS2(c,770,190);
      if(!astuce){
        if(T>=tTri2) etiquette2S2(c,'pyramide'+NBSP+':','une pointe, des triangles',260,610,36,{z:zoom(T,tTri2,.45),coul:BLEU});
        if(T>=tRond2) etiquette2S2(c,'cône'+NBSP+':','une pointe, un fond rond',770,610,36,{z:zoom(T,tRond2,.45),coul:VERT});
      } else {
        if(T>=tCotes3) etiquetteME(c,'je regarde les côtés',528,90,44,{z:zoom(T,tCotes3,.45),coul:ORANGE});
        if(T>=tTri3) etiquetteME(c,'des triangles'+NBSP+': pyramide',260,610,40,{z:zoom(T,tTri3,.45),coul:BLEU});
        if(T>=tRond3) etiquetteME(c,'tout rond'+NBSP+': cône',770,610,40,{z:zoom(T,tRond3,.45),coul:VERT});
      }
      tab.maj(); return; }

    if(T>=cp){ /* la bougie cube et le dé ; la bougie pavé et la boîte à chaussures */
      atelierS2(c,{planche:0,etabli:false});
      const lfC={}; if(T>=tCarres1) [0,2,4].forEach(k=>lfC[k]=unS2(T,tCarres1,.3)*.8);
      const oc=polyedreS2(c,160,350,paveS2(170,170,170),{ry:-.45,rx:.38,coul:COUL.cube,lueurFaces:lfC,z:zoom(T,tCube1-.2,.4)});
      if(oc) mecheS2(c,oc.faces[4].g[0],oc.faces[4].g[1]);
      if(T>=tDe1) polyedreS2(c,365,410,paveS2(90,90,90),{ry:-.5,rx:.4,coul:'#fffdf7',bord:'#495057',deco:pointsDeS2,z:zoom(T,tDe1,.4)});
      const lfP={}; if(T>=tRect1) [0,2,4].forEach(k=>lfP[k]=unS2(T,tRect1,.3)*.8);
      const op=polyedreS2(c,650,360,paveS2(230,130,130),{ry:-.45,rx:.38,coul:COUL.pave,lueurFaces:lfP,z:zoom(T,tPave1-.2,.4)});
      if(op) mecheS2(c,op.faces[4].g[0],op.faces[4].g[1]);
      if(T>=tBoite1) boiteChaussuresS2(c,920,430,{z:zoom(T,tBoite1,.4)});
      if(T>=tCarres1) etiquette2S2(c,'cube'+NBSP+': des faces carrées,','toutes pareilles',250,120,34,{z:zoom(T,tCarres1,.45),coul:ROSE});
      if(T>=tRect1) etiquette2S2(c,'pavé'+NBSP+':','des faces rectangles',760,120,34,{z:zoom(T,tRect1,.45),coul:BLEU});
      if(T>=tDe1) etiquetteME(c,'un dé',365,560,40,{z:zoom(T,tDe1,.45)});
      if(T>=tBoite1) etiquette2S2(c,'une boîte','à chaussures',920,580,32,{z:zoom(T,tBoite1,.45)});
      tab.maj(); return; }

    /* l'accroche : l'atelier, Lina coule la cire, les bougies sèchent sur la planche */
    atelierS2(c,{planche:T>=tBougies0-.2?1:0});
    if(T>=tCire0-.3) potCireS2(c,640,300,T);
    if(T>=tLina0-.3) linaS2(c,920,560,1.25,T);
    if(T>=tLina0) etiquetteME(c,'Lina',930,140,44,{z:zoom(T,tLina0,.45),coul:BLEU});
    if(T>=tFormes0) etiquetteME(c,'toutes les formes',200,330,40,{z:zoom(T,tFormes0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Lina démoule'),qa('une bougie avec'),qa('une pointe et quatre'),qa('faces en triangle.'),qa(`Quel est son nom${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb(`Devinette de Lina${NBSP}:`),qb('toutes mes faces sont'),qb('des carrés pareils.'),qb(`Qui suis-je${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['une pyramide',tqa('A'),tqa('pyramide')],['un cône',tqa('B'),tqa('cône')],['un cube',tqa('C'),tqa('cube')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Une pointe et des'),ra(`faces en triangle${NBSP}:`),ra("c'est une pyramide.")],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['une pyramide',tqb('A'),tqb('pyramide')],['une boule',tqb('B'),tqb('boule')],['un cube',tqb('C'),tqb('cube')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Des faces carrées,'),rb('toutes pareilles,'),rb(`comme un dé${NBSP}:`),rb("c'est un cube.")],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tBoite1+.8,'Nommer<br>les solides');
  return { clips,FIN,titre:'Les bougies de Lina',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,pc,as,q1,r1,q2,r2,ap,f],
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
