/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 06 : « Les blocs du moniteur de gym » (micro ce1_solide_defi), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-solide-defi-paysage.json.
   Hugo, moniteur de gym (sifflet), installe des blocs en mousse. Je vérifie chaque indice (roule ? pointe ? faces plates ?) ; cône et pyramide ont une pointe,
   seul le cône roule ; le cube : 6 faces, 8 sommets, 12 arêtes. Q1 : je roule et j'ai une pointe → A (le cône). Q2 : deux cubes séparés → B (12 faces).
   Les solides sont dessinés dans ce film (suffixe S6) : perspective, arêtes cachées en pointillés. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* ---- Les SOLIDES de cet épisode (suffixe S6, propres à ce film) : vraie perspective, faces ombrées, arêtes CACHÉES EN POINTILLÉS ----
   Un polyèdre = V (sommets 3D, y vers le haut), F (faces : listes de sommets), E (arêtes : paires de sommets), dans l'ordre où on les compte.
   (x, y) = le centre à l'écran ; ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus).
   lueurFaces[k], lueurAretes[k], lueurSommets[k] (0 → 1) ; sommets:true dessine chaque sommet en point rond ; verre (0 → 1) laisse voir les faces cachées. */
function paveS6(L,H,P){ const l=L/2, h=H/2, p=P/2;
  const V=[[-l,-h,p],[l,-h,p],[l,-h,-p],[-l,-h,-p],[-l,h,p],[l,h,p],[l,h,-p],[-l,h,-p]];
  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous ; arêtes : 0-3 en bas, 4-7 en haut, 8-11 qui montent */
  const F=[[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7],[4,5,6,7],[0,1,2,3]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return {V,F,E}; }
/* pyramide à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces : 0 le carré du fond, 1-4 les triangles (devant, droite, derrière, gauche) ;
   arêtes : 0-3 au sol, 4-7 qui montent à la pointe */
function pyramideS6(b,H){ const l=b/2, h=H/2;
  const V=[[-l,-h,l],[l,-h,l],[l,-h,-l],[-l,-h,-l],[0,h,0]];
  const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
  const E=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
  return {V,F,E}; }
function projS6(p,ry,rx){ const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const x1=p[0]*cy+p[2]*sy, z1=-p[0]*sy+p[2]*cy; return [x1, p[1]*cx-z1*sx, p[1]*sx+z1*cx]; }
function polyedreS6(c,x,y,S,{ry=-.6,rx=.35,coul='#4dabf7',bord='#1d2b3a',z=1,alpha=1,lueurFaces={},lueurAretes={},lueurSommets={},sommets=false,cachees=true,verre=0,lw=6,deco=null}={}){
  if(z<=0) return null; const k=Math.min(1.15,z);
  const P=S.V.map(v=>{ const q=projS6(v,ry,rx); return [x+q[0]*k, y-q[1]*k, q[2]]; });
  const ctr=S.V.reduce((m,v)=>[m[0]+v[0]/S.V.length,m[1]+v[1]/S.V.length,m[2]+v[2]/S.V.length],[0,0,0]);
  const info=S.F.map(f=>{ const a=S.V[f[0]], b=S.V[f[1]], d=S.V[f[2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const g=f.reduce((m,i)=>[m[0]+S.V[i][0]/f.length,m[1]+S.V[i][1]/f.length,m[2]+S.V[i][2]/f.length],[0,0,0]);
    if(n[0]*(g[0]-ctr[0])+n[1]*(g[1]-ctr[1])+n[2]*(g[2]-ctr[2])<0) n=n.map(v=>-v);
    const L=Math.hypot(...n)||1; n=n.map(v=>v/L); const nr=projS6(n,ry,rx);
    const gp=projS6(g,ry,rx); return {vis:nr[2]>.015, nr, g:[x+gp[0]*k,y-gp[1]*k]}; });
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
function cylindreS6(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisques=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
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
function cylindreCoucheS6(c,x,y,r,L,{a=0,coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueurDisques=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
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
function coneS6(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisque=0,lueurPointe=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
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
function bouleS6(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1,alpha=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.restore(); }
/* Un ARTISAN en buste (derrière l'établi) : peau, cheveux, haut, tablier ; lunettes (de protection), casquette, chignon, barbe ; bras = il travaille */
function artisanS6(c,x,yBas,s=1,{T=0,peau='#a0673c',cheveux='#212529',haut='#1971c2',tablier=null,lunettes=false,casquette=null,chignon=false,barbe=false,gants=null,bras=0,sifflet=false,masque=null}={}){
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
function etiquette2S6(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une lettre de choix (A, B, C) sous un dessin : rond blanc, lettre orange ; ok = la bonne, en vert */
function lettreS6(c,L,x,y,z=1,ok=false){ if(z<=0) return; rondNombreE(c,L,x,y,40,{z,coul:ok?'#2b8a3e':'#e8590c',fond:'rgba(255,255,255,.95)'}); }
const unS6=(T,t,d=.25)=>Math.min(1,Math.max(0,(T-t)/d));

/* La salle de gym : mur clair, espaliers, parquet, tapis bleus */
function salleS6(c,{espaliers=1,tapis=true}={}){ c.fillStyle='#f8f9fa'; c.fillRect(-170,-40,1396,800);
  if(espaliers){ c.strokeStyle='#c08550'; for(let x=-140;x<1220;x+=330){ c.lineWidth=10; c.beginPath(); c.moveTo(x,0); c.lineTo(x,560); c.moveTo(x+120,0); c.lineTo(x+120,560); c.stroke();
    c.lineWidth=6; for(let y=30;y<560;y+=44){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+120,y); c.stroke(); } } }
  c.fillStyle='#e8c99b'; c.fillRect(-170,560,1396,280);
  if(tapis){ c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-120,580,1300,70,14); c.fill(); } }
/* Hugo, le moniteur de gym : survêtement rouge, sifflet au cou */
const hugoS6=(c,x,y,s,T)=>artisanS6(c,x,y,s,{T,peau:'#f1c27d',cheveux:'#868e96',haut:'#e03131',sifflet:true,bras:.6});
const MOUSSE_S6={cube:'#ff6b6b',pave:'#4dabf7',cyl:'#ffd43b',pyr:'#69db7c',cone:'#b197fc'};
/* Une petite marque ✓ ou ✗ précédée d'un mot (roule, pointe) */
function critereS6(c,mot,ok,x,y,z,u){ if(z<=0) return; etiquetteME(c,mot,x-30,y,26,{z}); marqueFA(c,x+42,y,ok,{s:30,u,lw:7}); }   /* HD 09/12 : plus étroit (la marque mordait sur « pointe » à côté) */

FILMS['solide-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.38,'01-indices':8.69,'02-pointe':6.875,'03-nombres':5.225,'04-question':15.75,'04b-reponse':11.01,
    '05-question':14.8,'05b-reponse':7.11,'06-appris':10.38,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-indices':1.2,'02-pointe':1.4,'03-nombres':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ind,po,no,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tHugo0=m0('Hugo'), tBlocs0=m0('blocs'), tFormes0=m0('formes'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-indices',w,n), tIndice1=m1('indice'), tRoule1=m1('roule'), tPointe1=m1('pointe'), tPlates1=m1('plates');
  const m2=(w,n=1)=>mot('02-pointe',w,n), tPointe2=m2('pointe'), tRouler2=m2('rouler'), tNon2=m2('non');
  const m3=(w,n=1)=>mot('03-nombres',w,n), tSix3=m3('six'), tHuit3=m3('huit'), tDouze3=m3('douze');
  const mq1=(w,n=1)=>mot('04-question',w,n), tRouleQ1=mq1('roule'), tPointeQ1=mq1('pointe'), tAQ1=mq1('A'), tBQ1=mq1('B'), tCQ1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tRouleA1=mr1('roule'), tPointeA1=mr1('pointe'), tPointeB1=mr1('pointe',2), tRouleB1=mr1('roule',2), tDeux1=mr1('deux');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCubesQ2=mq2('cubes'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSixA2=mr2('Six'), tSixB2=mr2('Six',2), tPlus2=mr2('plus'), tSixC2=mr2('six',3), tDouze2=mr2('douze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tIndiceA=mA('indice'), tConeA=mA('cône'), tCubeA=mA('cube');
  const finTitre=tHugo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const tous=(n,v)=>Object.fromEntries([...Array(n).keys()].map(k=>[k,v]));
  const groupeA=(T,t,ks,dt=.08)=>{ const o={}; ks.forEach((k,i)=>{ const ti=t+i*dt; if(T>=ti) o[k]=unS6(T,ti,.15); }); return o; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tIndiceA,['je vérifie chaque indice'],180,CRAIE.blanc],[tConeA,['cône'+NBSP+': il roule et a une pointe'],290,CRAIE.r3],
        [tCubeA,['cube'+NBSP+': 6 faces, 8 sommets,','12 arêtes'],400,CRAIE.r2]];
      L.forEach(([t,ls,y,co])=>{ if(T<t) return; const z=zoom(T,t,.4); c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill(); ls.forEach((s,k)=>ecrire(c,s,k?110:60,y+k*64,50*z,co,'left')); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : deux blocs cubes séparés ; réponse : 6 + 6 = 12 */
      salleS6(c,{espaliers:0}); const enR=T>=r2;
      const lu=enR&&T>=tSixA2?tous(6,.6):{};
      polyedreS6(c,130,330,paveS6(170,170,170),{ry:-.5,rx:.4,coul:MOUSSE_S6.cube,lueurFaces:lu,verre:enR&&T>=tSixA2?.6:0,z:zoom(T,tCubesQ2-.2,.4)});
      polyedreS6(c,380,330,paveS6(170,170,170),{ry:-.5,rx:.4,coul:MOUSSE_S6.cube,lueurFaces:lu,verre:enR&&T>=tSixA2?.6:0,z:zoom(T,tCubesQ2,.4)});
      if(!enR&&T>=tCombienQ2) rondNombreE(c,'?',255,120,46,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
      if(enR&&T>=tSixA2){ etiquetteME(c,'6 faces',130,530,42,{z:zoom(T,tSixA2,.45),coul:BLEU}); etiquetteME(c,'6 faces',380,530,42,{z:zoom(T,tSixA2,.45),coul:BLEU}); }
      if(enR&&T>=tSixB2){ const s=['6',T>=tPlus2?' + ':'',T>=tSixC2?'6':'',T>=tDouze2?' = 12':''].join(''); etiquetteME(c,s,255,120,56,{coul:VERT}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : « je roule, et j'ai une pointe » ; A le cône, B le cylindre, C la pyramide */
      salleS6(c,{espaliers:0}); const enR=T>=r1;
      if(!enR){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(20,60,480,150,24); c.fill(); c.stroke(); }
      if(!enR&&T>=tRouleQ1) ecrire(c,"Je roule, et j'ai",260,105,40*zoom(T,tRouleQ1,.4),'#212529');
      if(!enR&&T>=tPointeQ1) ecrire(c,'une pointe.',260,165,40*zoom(T,tPointeQ1,.4),'#212529');
      const fin1=enR&&T>=tDeux1;
      coneS6(c,90,520,68,190,{coul:MOUSSE_S6.cone,lueur:fin1?1:0});
      cylindreS6(c,255,520,66,180,{coul:MOUSSE_S6.cyl,alpha:fin1?.4:1});
      polyedreS6(c,420,430,pyramideS6(130,190),{ry:-.5,rx:.3,coul:MOUSSE_S6.pyr,alpha:fin1?.4:1});
      [['A',90,tAQ1],['B',255,tBQ1],['C',420,tCQ1]].forEach(([l,x,t])=>{ if(T>=t) lettreS6(c,l,x,630,zoom(T,t,.5),enR&&l==='A'&&T>=tA1); });
      if(enR){ /* le cylindre : roule ✓, pointe ✗ ; la pyramide : pointe ✓, roule ✗ ; le cône : les deux */
        if(T>=tRouleA1) critereS6(c,'roule',true,255,150,zoom(T,tRouleA1,.45),entreE(T,tRouleA1+.2,tRouleA1+.6));
        if(T>=tPointeA1) critereS6(c,'pointe',false,255,225,zoom(T,tPointeA1,.45),entreE(T,tPointeA1+.2,tPointeA1+.6));
        if(T>=tPointeB1) critereS6(c,'pointe',true,420,225,zoom(T,tPointeB1,.45),entreE(T,tPointeB1+.2,tPointeB1+.6));
        if(T>=tRouleB1) critereS6(c,'roule',false,420,150,zoom(T,tRouleB1,.45),entreE(T,tRouleB1+.2,tRouleB1+.6));
        if(T>=tDeux1){ critereS6(c,'roule',true,100,150,zoom(T,tDeux1,.45),entreE(T,tDeux1+.2,tDeux1+.6)); critereS6(c,'pointe',true,100,225,zoom(T,tDeux1,.45),entreE(T,tDeux1+.2,tDeux1+.6)); } }
      tab.maj(); return; }

    if(T>=ind){ /* les indices (01) ; la pointe (02) ; les nombres du cube (03) */
      salleS6(c,{espaliers:0,tapis:false});
      if(T<po){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(170,110,720,440,24); c.fill(); c.stroke();
        if(T>=tIndice1) ecrire(c,'chaque indice',530,170,46*zoom(T,tIndice1,.4),ORANGE);
        const R=[[tRoule1,'roule'+NBSP+'?',270],[tPointe1,'une pointe'+NBSP+'?',380],[tPlates1,'des faces plates'+NBSP+'?',490]];
        R.forEach(([t,s,y],k)=>{ if(T<t) return; const z=zoom(T,t,.4); ecrire(c,s,330,y,54*z,'#212529','left');
          if(k===0) cylindreCoucheS6(c,240+Math.sin(T*3)*10,y+10,36,70,{a:T*3,coul:MOUSSE_S6.cyl,z});
          if(k===1) coneS6(c,250,y+40,36,90,{coul:MOUSSE_S6.cone,lueurPointe:1,z});
          if(k===2) polyedreS6(c,250,y,paveS6(64,64,64),{ry:-.5,rx:.4,coul:MOUSSE_S6.cube,lw:4,lueurFaces:{0:1},z}); });
      } else if(T<no){ /* le cône roule, la pyramide non */
        const rl=T>=tRouler2?Math.sin((T-tRouler2)*2.4)*.35:0;
        c.save(); c.translate(300,500); c.rotate(rl); coneS6(c,0,0,120,300,{coul:MOUSSE_S6.cone,lueurPointe:T>=tPointe2&&T<tRouler2?1:0}); c.restore();
        polyedreS6(c,760,370,pyramideS6(250,300),{ry:-.5,rx:.3,coul:MOUSSE_S6.pyr,lueurSommets:T>=tPointe2&&T<tRouler2?{4:1}:{}});
        if(T>=tPointe2) etiquetteME(c,'une pointe',528,100,46,{z:zoom(T,tPointe2,.45),coul:ROSE});
        if(T>=tRouler2){ etiquette2S6(c,'cône'+NBSP+': une pointe,','il roule',300,600,42,{z:zoom(T,tRouler2,.45),coul:VERT}); marqueFA(c,470,470,true,{s:46,u:entreE(T,tRouler2+.2,tRouler2+.6)}); }
        if(T>=tNon2){ etiquette2S6(c,'pyramide'+NBSP+': une pointe,','ne roule pas',760,600,42,{z:zoom(T,tNon2,.45),coul:BLEU}); marqueFA(c,1000,470,false,{s:46,u:entreE(T,tNon2+.2,tNon2+.6)}); }
      } else { /* le cube en mousse : 6 faces, 8 sommets, 12 arêtes */
        const lf=T>=tSix3&&T<tHuit3?tous(6,.7):{}, ls=T>=tHuit3&&T<tDouze3?groupeA(T,tHuit3,[0,1,2,3,4,5,6,7]):{}, la=T>=tDouze3?groupeA(T,tDouze3,[...Array(12).keys()],.05):{};
        polyedreS6(c,700,350,paveS6(280,280,280),{ry:-.5,rx:.4,coul:MOUSSE_S6.cube,verre:T>=tSix3?.55:0,lueurFaces:lf,lueurSommets:ls,lueurAretes:la});
        [[tSix3,'6 faces',BLEU],[tHuit3,'8 sommets',ROSE],[tDouze3,'12 arêtes',VERT]].forEach(([t,s,col],i)=>{ if(T>=t) etiquetteME(c,s,200,200+i*130,52,{z:zoom(T,t,.45),coul:col}); });
      }
      tab.maj(); return; }

    /* l'accroche : la salle, Hugo installe les blocs en parcours */
    salleS6(c);
    if(T>=tBlocs0-.2){ const z=zoom(T,tBlocs0-.2,.4);
      polyedreS6(c,60,520,paveS6(150,150,150),{ry:-.45,rx:.35,coul:MOUSSE_S6.cube,z});
      polyedreS6(c,250,540,paveS6(200,90,140),{ry:-.45,rx:.35,coul:MOUSSE_S6.pave,z});
      cylindreS6(c,430,600,70,170,{coul:MOUSSE_S6.cyl,z});
      polyedreS6(c,600,520,pyramideS6(150,170),{ry:-.45,rx:.3,coul:MOUSSE_S6.pyr,z}); }
    if(T>=tHugo0-.3) hugoS6(c,910,560,1.25,T);
    if(T>=tHugo0) etiquetteME(c,'Hugo',920,120,44,{z:zoom(T,tHugo0,.45),coul:BLEU});
    if(T>=tFormes0) etiquetteME(c,'des blocs en mousse',330,200,44,{z:zoom(T,tFormes0,.45),coul:ROSE});
    if(T>=tDefis0) etiquetteME(c,`des défis${NBSP}!`,620,100,48,{z:zoom(T,tDefis0,.45),coul:ORANGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Devinette d'Hugo${NBSP}:`),qa("je roule, et j'ai"),qa('une pointe.'),qa(`Qui suis-je${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Hugo pose deux blocs'),qb('cubes, séparés.'),qb('Combien de faces'),qb(`en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le cône',tqa('A'),tqa('cône')],['le cylindre',tqa('B'),tqa('cylindre')],['la pyramide',tqa('C'),tqa('pyramide')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Le cylindre roule,'),ra("mais il n'a pas"),ra('de pointe.'),ra('La pyramide a'),ra('une pointe,'),ra('mais elle ne'),ra('roule pas.'),ra('Le cône fait'),ra(`les deux${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6',tqb('A'),tqb('six')],['12',tqb('B'),tqb('douze')],['10',tqb('C'),tqb('dix')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Six faces pour'),rb('chaque cube.'),rb(`Six plus six${NBSP}:`),rb('douze faces.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDouze3+.8,'Défi<br>les solides');
  return { clips,FIN,titre:'Les blocs du moniteur de gym',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ind,po,no,q1,r1,q2,r2,ap,f],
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
