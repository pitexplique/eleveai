/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 04 : « La lanterne de la ferronnière » (micro ce1_solide_sommets_aretes), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-sommets-aretes-paysage.json.
   Jeanne, ferronnière (gants épais, masque relevé), soude une lanterne en forme de cube. Arête = un bord droit (une barre), sommet = un coin (une soudure) ;
   on compte 4 en haut, 4 en bas, 4 qui montent : 12 arêtes ; 8 sommets. Q1 : combien de barres ? → C (12). Q2 : combien de soudures ? → A (8).
   Les solides sont dessinés dans ce film (suffixe S4) : perspective, arêtes cachées en pointillés. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* ---- Les SOLIDES de cet épisode (suffixe S4, propres à ce film) : vraie perspective, faces ombrées, arêtes CACHÉES EN POINTILLÉS ----
   Un polyèdre = V (sommets 3D, y vers le haut), F (faces : listes de sommets), E (arêtes : paires de sommets), dans l'ordre où on les compte.
   (x, y) = le centre à l'écran ; ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus).
   lueurFaces[k], lueurAretes[k], lueurSommets[k] (0 → 1) ; sommets:true dessine chaque sommet en point rond ; verre (0 → 1) laisse voir les faces cachées. */
function paveS4(L,H,P){ const l=L/2, h=H/2, p=P/2;
  const V=[[-l,-h,p],[l,-h,p],[l,-h,-p],[-l,-h,-p],[-l,h,p],[l,h,p],[l,h,-p],[-l,h,-p]];
  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous ; arêtes : 0-3 en bas, 4-7 en haut, 8-11 qui montent */
  const F=[[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7],[4,5,6,7],[0,1,2,3]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return {V,F,E}; }
/* pyramide à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces : 0 le carré du fond, 1-4 les triangles (devant, droite, derrière, gauche) ;
   arêtes : 0-3 au sol, 4-7 qui montent à la pointe */
function pyramideS4(b,H){ const l=b/2, h=H/2;
  const V=[[-l,-h,l],[l,-h,l],[l,-h,-l],[-l,-h,-l],[0,h,0]];
  const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
  const E=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
  return {V,F,E}; }
function projS4(p,ry,rx){ const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const x1=p[0]*cy+p[2]*sy, z1=-p[0]*sy+p[2]*cy; return [x1, p[1]*cx-z1*sx, p[1]*sx+z1*cx]; }
function polyedreS4(c,x,y,S,{ry=-.6,rx=.35,coul='#4dabf7',bord='#1d2b3a',z=1,alpha=1,lueurFaces={},lueurAretes={},lueurSommets={},sommets=false,cachees=true,verre=0,lw=6,deco=null}={}){
  if(z<=0) return null; const k=Math.min(1.15,z);
  const P=S.V.map(v=>{ const q=projS4(v,ry,rx); return [x+q[0]*k, y-q[1]*k, q[2]]; });
  const ctr=S.V.reduce((m,v)=>[m[0]+v[0]/S.V.length,m[1]+v[1]/S.V.length,m[2]+v[2]/S.V.length],[0,0,0]);
  const info=S.F.map(f=>{ const a=S.V[f[0]], b=S.V[f[1]], d=S.V[f[2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const g=f.reduce((m,i)=>[m[0]+S.V[i][0]/f.length,m[1]+S.V[i][1]/f.length,m[2]+S.V[i][2]/f.length],[0,0,0]);
    if(n[0]*(g[0]-ctr[0])+n[1]*(g[1]-ctr[1])+n[2]*(g[2]-ctr[2])<0) n=n.map(v=>-v);
    const L=Math.hypot(...n)||1; n=n.map(v=>v/L); const nr=projS4(n,ry,rx);
    const gp=projS4(g,ry,rx); return {vis:nr[2]>.015, nr, g:[x+gp[0]*k,y-gp[1]*k]}; });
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
function cylindreS4(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisques=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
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
function cylindreCoucheS4(c,x,y,r,L,{a=0,coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueurDisques=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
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
function coneS4(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisque=0,lueurPointe=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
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
function bouleS4(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1,alpha=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.restore(); }
/* Un ARTISAN en buste (derrière l'établi) : peau, cheveux, haut, tablier ; lunettes (de protection), casquette, chignon, barbe ; bras = il travaille */
function artisanS4(c,x,yBas,s=1,{T=0,peau='#a0673c',cheveux='#212529',haut='#1971c2',tablier=null,lunettes=false,casquette=null,chignon=false,barbe=false,gants=null,bras=0,sifflet=false,masque=null}={}){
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
function etiquette2S4(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une lettre de choix (A, B, C) sous un dessin : rond blanc, lettre orange ; ok = la bonne, en vert */
function lettreS4(c,L,x,y,z=1,ok=false){ if(z<=0) return; rondNombreE(c,L,x,y,40,{z,coul:ok?'#2b8a3e':'#e8590c',fond:'rgba(255,255,255,.95)'}); }
const unS4=(T,t,d=.25)=>Math.min(1,Math.max(0,(T-t)/d));

/* La forge : mur de pierre sombre, foyer rougeoyant, enclume, établi */
function forgeS4(c,{T=0,foyer=1,etabli=true}={}){ c.fillStyle='#e9ecef'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ced4da'; for(let y=-40;y<640;y+=60) for(let x=-170+(y/60%2)*60;x<1230;x+=120){ c.beginPath(); c.roundRect(x+4,y+4,112,52,8); c.fill(); }
  c.fillStyle='#adb5bd'; c.fillRect(-170,640,1396,200);
  if(foyer){ c.fillStyle='#495057'; c.fillRect(-60,330,280,230); c.fillStyle='#212529'; c.fillRect(-30,380,220,140);
    for(let k=0;k<6;k++){ const h=50+28*Math.sin(T*6+k*1.3); c.fillStyle=k%2?'#ffa94d':'#fa5252'; c.beginPath(); c.moveTo(-20+k*36,520); c.quadraticCurveTo(-4+k*36,520-h,12+k*36,520); c.closePath(); c.fill(); } }
  if(etabli){ c.fillStyle='#868e96'; c.fillRect(-170,560,1396,30); c.fillStyle='#495057'; c.fillRect(-170,590,1396,14); } }
/* Jeanne, la ferronnière : gants épais, masque de soudure relevé */
const jeanneS4=(c,x,y,s,T)=>artisanS4(c,x,y,s,{T,peau:'#6f4e37',cheveux:'#212529',haut:'#1864ab',tablier:'#5c3d1e',gants:'#f08c00',masque:'#495057',bras:1});
/* LA LANTERNE en forme de cube : des barres de fer (les arêtes), des vitres (les faces), une bougie au milieu */
const CUBE_S4=paveS4(300,300,300);
function lanterneS4(c,x,y,o={}){ const k=o.k||1, z=o.z??1; if(z<=0) return null;
  if(o.bougie!==false){ const g=c.createRadialGradient(x,y,10,x,y,130*k); g.addColorStop(0,'rgba(255,224,102,.75)'); g.addColorStop(1,'rgba(255,224,102,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,130*k,0,7); c.fill();
    c.fillStyle='#fff3bf'; c.fillRect(x-14*k,y,28*k,60*k); c.fillStyle='#fd7e14'; c.beginPath(); c.ellipse(x,y-12*k,9*k,18*k,0,0,7); c.fill(); }
  return polyedreS4(c,x,y,o.S||CUBE_S4,{ry:-.5,rx:.38,coul:'#e7f5ff',bord:'#343a40',verre:o.vitres===false?1:.75,lw:11,...o}); }
/* Des étincelles de soudure autour d'un point */
function etincellesS4(c,x,y,T,u=1){ if(u<=0) return; c.strokeStyle='#ffd43b'; c.lineWidth=4; for(let k=0;k<8;k++){ const a=k*.8+T*9, l=(18+14*Math.sin(T*23+k))*u; c.beginPath(); c.moveTo(x+Math.cos(a)*16,y+Math.sin(a)*16); c.lineTo(x+Math.cos(a)*(16+l),y+Math.sin(a)*(16+l)); c.stroke(); } }

FILMS['sommets-aretes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.375,'01-arete':5.04,'02-sommet':5.05,'03-compter':11.47,'04-question':13.99,'04b-reponse':10.3,
    '05-question':14.485,'05b-reponse':5.495,'06-appris':10.035,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-arete':1.2,'02-sommet':1.4,'03-compter':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ar,so,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJeanne0=m0('Jeanne'), tSoude0=m0('soude'), tLanterne0=m0('lanterne'), tCube0=m0('cube');
  const m1=(w,n=1)=>mot('01-arete',w,n), tArete1=m1('arête'), tFaces1=m1('faces');
  const m2=(w,n=1)=>mot('02-sommet',w,n), tSommet2=m2('sommet'), tRejoignent2=m2('rejoignent');
  const m3=(w,n=1)=>mot('03-compter',w,n), tQ1=m3('quatre',1), tQ2=m3('quatre',2), tQ3=m3('quatre',3), tDouze3=m3('Douze'), tCoins3=m3('coins'), tQ4=m3('quatre',4), tQ5=m3('quatre',5), tHuit3=m3('Huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBarresQ1=mq1('barres'), tCubeQ1=mq1('cube');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tBarre1=mr1('barre'), tDouze1=mr1('douze'), tHuit1=mr1('Huit'), tSix1=mr1('Six');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSoudureQ2=mq2('soudure'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQa2=mr2('Quatre'), tQb2=mr2('quatre',2), tHuit2=mr2('huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAreteA=mA('arête'), tSommetA=mA('sommet'), tCubeA=mA('cube'), tDiffA=mA('différents');
  const finTitre=tJeanne0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const groupeA=(T,t,ks,dt=.2)=>{ const o={}; ks.forEach((k,i)=>{ const ti=t+i*dt; if(T>=ti) o[k]=unS4(T,ti,.18); }); return o; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tAreteA,['arête'+NBSP+': un bord droit'],170,CRAIE.jaune],[tSommetA,['sommet'+NBSP+': un coin'],270,CRAIE.r2],
        [tCubeA,['cube'+NBSP+': 6 faces, 8 sommets,','12 arêtes'],370,CRAIE.blanc],[tDiffA,['3 nombres différents'+NBSP+'!'],540,CRAIE.ok]];
      L.forEach(([t,ls,y,co])=>{ if(T<t) return; const z=zoom(T,t,.4); c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill(); ls.forEach((s,k)=>ecrire(c,s,k?110:60,y+k*64,50*z,co,'left')); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : une soudure à chaque sommet ; réponse : 4 en haut, 4 en bas */
      forgeS4(c,{foyer:0}); const enR=T>=r2;
      const ls=enR?{...groupeA(T,tQa2,[4,5,6,7],.18),...groupeA(T,tQb2,[0,1,2,3],.18)}:{};
      const o=lanterneS4(c,250,330,{k:.9,S:paveS4(270,270,270),sommets:!enR&&T>=tSoudureQ2,lueurSommets:ls});
      if(o&&enR) Object.entries(ls).forEach(([k,u])=>etincellesS4(c,o.P[k][0],o.P[k][1],T,u*(T<tHuit2+1?1:0)));
      if(!enR&&T>=tSoudureQ2) etiquette2S4(c,'une soudure','à chaque sommet',250,110,36,{z:zoom(T,tSoudureQ2,.45),coul:BLEU});
      if(!enR&&T>=tCombienQ2) rondNombreE(c,'?',250,600,46,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
      if(enR&&T>=tQa2) etiquetteME(c,'4 en haut',130,90,42,{z:zoom(T,tQa2,.45),coul:BLEU});
      if(enR&&T>=tQb2) etiquetteME(c,'4 en bas',380,90,42,{z:zoom(T,tQb2,.45),coul:BLEU});
      if(enR&&T>=tHuit2) etiquetteME(c,'8 soudures',250,600,50,{z:zoom(T,tHuit2,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=q1){ /* HD 09/12 : cube 240 descendu, étiquettes « 8 : les sommets » / « 6 : les faces » au-dessus (elles mordaient sur le cube) */
      /* question 1 : la lanterne à faire, en pointillés ; réponse : une barre par arête */
      forgeS4(c,{foyer:0}); const enR=T>=r1;
      const la={}; if(enR&&T>=tBarre1&&T<tHuit1) for(let k=0;k<12;k++){ const t=tBarre1+k*.11; if(T>=t) la[k]=unS4(T,t,.15); }
      const tous=(n,v)=>Object.fromEntries([...Array(n).keys()].map(k=>[k,v]));
      lanterneS4(c,250,350,{S:paveS4(240,240,240),bougie:false,alpha:enR?1:.6,lueurAretes:la,lueurSommets:enR&&T>=tHuit1&&T<tSix1?tous(8,1):{},lueurFaces:enR&&T>=tSix1?tous(6,.6):{}});
      if(!enR){ c.save(); c.translate(250,600); c.rotate(-.08); c.fillStyle='#495057'; for(let k=0;k<6;k++) c.fillRect(-190,-14+k*9-30,380,7); c.restore();
        if(T>=tBarresQ1) etiquetteME(c,'des barres de fer',250,90,40,{z:zoom(T,tBarresQ1,.45),coul:BLEU}); }
      if(!enR&&T>=tCubeQ1) rondNombreE(c,'?',470,300,38,{z:zoom(T,tCubeQ1,.5),coul:ORANGE});
      if(enR&&T>=tDouze1) etiquetteME(c,'12 arêtes',250,600,50,{z:zoom(T,tDouze1,.45),coul:VERT});
      if(enR&&T>=tHuit1){ etiquetteME(c,'8'+NBSP+': les sommets',185,80,34,{z:zoom(T,tHuit1,.45),coul:ROSE}); marqueFA(c,365,80,false,{s:44,u:entreE(T,tHuit1+.3,tHuit1+.7)}); }
      if(enR&&T>=tSix1){ etiquetteME(c,'6'+NBSP+': les faces',185,140,34,{z:zoom(T,tSix1,.45),coul:ROSE}); marqueFA(c,365,140,false,{s:44,u:entreE(T,tSix1+.3,tSix1+.7)}); }
      tab.maj(); return; }

    if(T>=ar){ /* une arête (01), un sommet (02), on compte (03) */
      forgeS4(c,{foyer:0,etabli:false}); const cpt=T>=co, som=T>=so;
      let la={}, ls={}, lf={};
      if(!som){ if(T>=tArete1) la[8]=unS4(T,tArete1,.3); if(T>=tFaces1){ lf[0]=unS4(T,tFaces1,.3)*.7; lf[3]=unS4(T,tFaces1,.3)*.7; } }
      else if(!cpt){ if(T>=tSommet2) ls[4]=unS4(T,tSommet2,.3); if(T>=tRejoignent2){ la[4]=1; la[7]=1; la[8]=1; } }
      else { const aretes=T<tCoins3; if(aretes){ la={...groupeA(T,tQ1,[4,5,6,7]),...groupeA(T,tQ2,[0,1,2,3]),...groupeA(T,tQ3,[8,9,10,11])}; }
        else ls={...groupeA(T,tQ4,[4,5,6,7]),...groupeA(T,tQ5,[0,1,2,3])}; }
      lanterneS4(c,720,370,{lueurAretes:la,lueurSommets:ls,lueurFaces:lf,sommets:som});
      if(!som&&T>=tArete1) etiquette2S4(c,'une arête'+NBSP+': un bord droit,','là où deux faces se touchent',228,250,32,{z:zoom(T,tArete1,.45),coul:BLEU});
      if(som&&!cpt&&T>=tSommet2) etiquette2S4(c,'un sommet'+NBSP+': un coin,','où les arêtes se rejoignent',228,250,32,{z:zoom(T,tSommet2,.45),coul:ROSE});
      if(cpt){ const E=[[tQ1,'4 en haut',BLEU,0],[tQ2,'4 en bas',BLEU,1],[tQ3,'4 qui montent',BLEU,2],[tDouze3,'12 arêtes',VERT,3]], S=[[tQ4,'4 en haut',ROSE,0],[tQ5,'4 en bas',ROSE,1],[tHuit3,'8 sommets',VERT,2]];
        (T<tCoins3?E:S).forEach(([t,s,col,i])=>{ if(T>=t) etiquetteME(c,s,200,170+i*100,42,{z:zoom(T,t,.45),coul:col}); });
        if(T>=tCoins3) etiquetteME(c,'12 arêtes',200,560,36,{coul:'#868e96'}); }
      tab.maj(); return; }

    /* l'accroche : la forge, Jeanne soude ; la lanterne prend forme */
    forgeS4(c,{T});
    const o=lanterneS4(c,600,360,{k:.8,S:paveS4(250,250,250),bougie:false,z:zoom(T,tLanterne0-.2,.4)});
    if(o&&T>=tSoude0) etincellesS4(c,o.P[5][0],o.P[5][1],T,1);
    if(T>=tJeanne0-.3) jeanneS4(c,930,560,1.25,T);
    if(T>=tJeanne0) etiquetteME(c,'Jeanne',930,120,44,{z:zoom(T,tJeanne0,.45),coul:BLEU});
    if(T>=tCube0) etiquetteME(c,'en forme de cube',600,90,42,{z:zoom(T,tCube0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de barres'),qa('faut-il à Jeanne pour'),qa('une lanterne en forme'),qa(`de cube${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Jeanne fait'),qb('une soudure'),qb('à chaque sommet.'),qb(`Combien de soudures${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['6',tqa('B'),tqa('six')],['12',tqa('C'),tqa('douze')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra(`Une barre par arête${NBSP}:`),ra('douze.'),ra("Huit, c'est le nombre"),ra('de sommets.'),ra("Six, c'est le nombre"),ra('de faces.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',tqb('A'),tqb('huit')],['12',tqb('B'),tqb('douze')],['4',tqb('C'),tqb('quatre')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Quatre sommets'),rb('en haut, quatre'),rb(`en bas${NBSP}:`),rb('huit soudures.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tHuit3+.6,'Sommets<br>et arêtes');
  return { clips,FIN,titre:'La lanterne de la ferronnière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ar,so,co,q1,r1,q2,r2,ap,f],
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
