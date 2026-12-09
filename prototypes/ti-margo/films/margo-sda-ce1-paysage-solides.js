/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 01 : « L'atelier du tourneur sur bois » (micro ce1_solide_reconnaitre), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-solides-paysage.json.
   Bastien, tourneur sur bois (lunettes de protection, tablier de cuir), range ses solides. Les six solides et leur nom ; faces plates / parties rondes ;
   la boule roule dans tous les sens, le cylindre tout droit (2 disques plats). Q1 : le rouleau à pâtisserie → C (un cylindre). Q2 : lequel n'a aucune face plate ? → B (la boule).
   Les solides sont dessinés dans ce film (suffixe S1) : perspective, arêtes cachées en pointillés. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* ---- Les SOLIDES de cet épisode (suffixe S1, propres à ce film) : vraie perspective, faces ombrées, arêtes CACHÉES EN POINTILLÉS ----
   Un polyèdre = V (sommets 3D, y vers le haut), F (faces : listes de sommets), E (arêtes : paires de sommets), dans l'ordre où on les compte.
   (x, y) = le centre à l'écran ; ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus).
   lueurFaces[k], lueurAretes[k], lueurSommets[k] (0 → 1) ; sommets:true dessine chaque sommet en point rond ; verre (0 → 1) laisse voir les faces cachées. */
function paveS1(L,H,P){ const l=L/2, h=H/2, p=P/2;
  const V=[[-l,-h,p],[l,-h,p],[l,-h,-p],[-l,-h,-p],[-l,h,p],[l,h,p],[l,h,-p],[-l,h,-p]];
  /* faces : 0 devant, 1 derrière, 2 droite, 3 gauche, 4 dessus, 5 dessous ; arêtes : 0-3 en bas, 4-7 en haut, 8-11 qui montent */
  const F=[[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7],[4,5,6,7],[0,1,2,3]];
  const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return {V,F,E}; }
/* pyramide à base carrée : sommets 0-3 au sol, 4 = la pointe ; faces : 0 le carré du fond, 1-4 les triangles (devant, droite, derrière, gauche) ;
   arêtes : 0-3 au sol, 4-7 qui montent à la pointe */
function pyramideS1(b,H){ const l=b/2, h=H/2;
  const V=[[-l,-h,l],[l,-h,l],[l,-h,-l],[-l,-h,-l],[0,h,0]];
  const F=[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]];
  const E=[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]];
  return {V,F,E}; }
function projS1(p,ry,rx){ const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const x1=p[0]*cy+p[2]*sy, z1=-p[0]*sy+p[2]*cy; return [x1, p[1]*cx-z1*sx, p[1]*sx+z1*cx]; }
function polyedreS1(c,x,y,S,{ry=-.6,rx=.35,coul='#4dabf7',bord='#1d2b3a',z=1,alpha=1,lueurFaces={},lueurAretes={},lueurSommets={},sommets=false,cachees=true,verre=0,lw=6,deco=null}={}){
  if(z<=0) return null; const k=Math.min(1.15,z);
  const P=S.V.map(v=>{ const q=projS1(v,ry,rx); return [x+q[0]*k, y-q[1]*k, q[2]]; });
  const ctr=S.V.reduce((m,v)=>[m[0]+v[0]/S.V.length,m[1]+v[1]/S.V.length,m[2]+v[2]/S.V.length],[0,0,0]);
  const info=S.F.map(f=>{ const a=S.V[f[0]], b=S.V[f[1]], d=S.V[f[2]];
    const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const g=f.reduce((m,i)=>[m[0]+S.V[i][0]/f.length,m[1]+S.V[i][1]/f.length,m[2]+S.V[i][2]/f.length],[0,0,0]);
    if(n[0]*(g[0]-ctr[0])+n[1]*(g[1]-ctr[1])+n[2]*(g[2]-ctr[2])<0) n=n.map(v=>-v);
    const L=Math.hypot(...n)||1; n=n.map(v=>v/L); const nr=projS1(n,ry,rx);
    const gp=projS1(g,ry,rx); return {vis:nr[2]>.015, nr, g:[x+gp[0]*k,y-gp[1]*k]}; });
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
function cylindreS1(c,x,yBas,r,h,{coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisques=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yH=yBas-h;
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
function cylindreCoucheS1(c,x,y,r,L,{a=0,coul='#ffa94d',bord='#1d2b3a',z=1,alpha=1,lueurDisques=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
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
function coneS1(c,x,y,r,h,{coul='#b197fc',bord='#1d2b3a',z=1,alpha=1,lueur=0,lueurDisque=0,lueurPointe=0,deco=null}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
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
function bouleS1(c,x,y,r,{a=0,coul='#69db7c',bord='#1d2b3a',z=1,alpha=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=5*k; for(const d of [-.5,0,.5]){ c.beginPath(); c.ellipse(x,y,Math.abs(Math.cos(a+d*2))*r,r,0,0,7); c.stroke(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.strokeStyle=bord; c.lineWidth=6*k; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.restore(); }
/* Un ARTISAN en buste (derrière l'établi) : peau, cheveux, haut, tablier ; lunettes (de protection), casquette, chignon, barbe ; bras = il travaille */
function artisanS1(c,x,yBas,s=1,{T=0,peau='#a0673c',cheveux='#212529',haut='#1971c2',tablier=null,lunettes=false,casquette=null,chignon=false,barbe=false,gants=null,bras=0,sifflet=false,masque=null}={}){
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
function etiquette2S1(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une lettre de choix (A, B, C) sous un dessin : rond blanc, lettre orange ; ok = la bonne, en vert */
function lettreS1(c,L,x,y,z=1,ok=false){ if(z<=0) return; rondNombreE(c,L,x,y,40,{z,coul:ok?'#2b8a3e':'#e8590c',fond:'rgba(255,255,255,.95)'}); }
const unS1=(T,t,d=.25)=>Math.min(1,Math.max(0,(T-t)/d));

/* L'atelier du tourneur : mur en planches, sol couvert de copeaux, étagère d'objets en bois, établi */
function atelierS1(c,{etagere=1,lueurEtagere=0,etabli=true}={}){ c.fillStyle='#f3d9b1'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(138,90,43,.25)'; c.lineWidth=3; for(let x=-160;x<1220;x+=90){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,640); c.stroke(); }
  c.fillStyle='#d8b98a'; c.fillRect(-170,640,1396,200);
  c.fillStyle='#fff3bf'; for(let k=0;k<26;k++){ const x=-150+((k*173)%1350), y=660+((k*61)%90); c.beginPath(); c.ellipse(x,y,16,6,(k%5)*.6,0,7); c.fill(); }
  if(etagere){ if(lueurEtagere>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurEtagere)})`; c.fillRect(-60,60,420,250); }
    c.fillStyle='#8a5a2b'; c.fillRect(-50,170,400,16); c.fillRect(-50,290,400,16);
    cylBoisS1(c,10,170,26,60,{coul:'#e9b872'}); bouleS1(c,90,140,30,{coul:'#d9a45b'}); coneS1(c,170,170,28,70,{coul:'#c98b4a'});
    polyedreS1(c,260,140,paveS1(60,50,40),{coul:'#e9b872',lw:4});
    polyedreS1(c,20,255,paveS1(52,52,52),{coul:'#d9a45b',lw:4}); polyedreS1(c,120,255,pyramideS1(56,64),{coul:'#e9b872',lw:4});
    cylBoisS1(c,220,290,24,70,{coul:'#c98b4a'}); bouleS1(c,300,262,28,{coul:'#e9b872'}); }
  if(etabli){ c.fillStyle='#b5835a'; c.fillRect(-170,560,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,590,1396,14); } }
const cylBoisS1=(c,x,y,r,h,o)=>cylindreS1(c,x,y,r,h,{lw:4,...o});
/* Le tour à bois : bâti gris, moteur, et la pièce de bois qui tourne (traits de vitesse) */
function tourS1(c,x,y,T){ c.fillStyle='#495057'; c.fillRect(x-200,y,400,30); c.fillRect(x-180,y+30,30,110); c.fillRect(x+150,y+30,30,110);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(x-240,y-110,90,120,12); c.fill(); c.fillStyle='#868e96'; c.fillRect(x+150,y-70,70,80);
  c.fillStyle='#e9b872'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x-150,y-80,300,64,30); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.6)'; c.lineWidth=4; for(let k=0;k<6;k++){ const u=((T*3+k/6)%1); c.beginPath(); c.moveTo(x-140+u*280,y-76); c.lineTo(x-150+u*280,y-20); c.stroke(); }
  c.fillStyle='#fff3bf'; for(let k=0;k<5;k++){ const u=(T*1.7+k*.21)%1; c.beginPath(); c.ellipse(x+20+k*14,y-10+u*120,10,5,u*6,0,7); c.fill(); } }
/* Bastien, le tourneur sur bois : lunettes de protection, tablier de cuir, barbe */
const bastienS1=(c,x,y,s,T,bras=0)=>artisanS1(c,x,y,s,{T,peau:'#e8b48a',cheveux:'#5c3d1e',haut:'#2b8a3e',tablier:'#8b5e34',lunettes:true,barbe:true,bras});

FILMS['solides']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.8,'01-six':9.09,'02-plat-rond':9.455,'03-boule-cylindre':7.475,'04-question':15.05,'04b-reponse':7.34,
    '05-question':12.72,'05b-reponse':8.75,'06-appris':11.15,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-six':1.2,'02-plat-rond':1.4,'03-boule-cylindre':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,six,pr,bc,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBastien0=m0('Bastien'), tFaconne0=m0('façonne'), tSolides0=m0('solides'), tEtagere0=m0("l'étagère");
  const m1=(w,n=1)=>mot('01-six',w,n), tSix1=m1('six'), tCube1=m1('cube'), tPave1=m1('pavé'), tPyr1=m1('pyramide'), tBoule1=m1('boule'), tCyl1=m1('cylindre'), tCone1=m1('cône');
  const m2=(w,n=1)=>mot('02-plat-rond',w,n), tPlates2=m2('plates'), tBoule2=m2('boule'), tRondes2=m2('rondes'), tRouler2=m2('rouler');
  const m3=(w,n=1)=>mot('03-boule-cylindre',w,n), tBoule3=m3('boule'), tSens3=m3('sens'), tCyl3=m3('cylindre'), tDroit3=m3('droit'), tDeux3=m3('deux'), tPlats3=m3('plats'), tBout3=m3('bout');
  const mq1=(w,n=1)=>mot('04-question',w,n), tRouleauQ1=mq1('rouleau'), tPatQ1=mq1('pâtisserie'), tQuelQ1=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tDeux1=mr1('deux'), tPlats1=mr1('plats'), tRoule1=mr1('roule'), tCyl1r=mr1('cylindre');
  const mq2=(w,n=1)=>mot('05-question',w,n), tLequelQ2=mq2('Lequel'), tAQ2=mq2('A'), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tPartout2=mr2('partout'), tAucune2=mr2('aucune'), tCyl2=mr2('cylindre'), tDisque2=mr2('disque');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPlatesA=mA('plates'), tRondesA=mA('rondes'), tAucuneA=mA('aucune');
  const finTitre=tBastien0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const COUL={cube:'#ff6b6b',pave:'#4dabf7',pyr:'#ffd43b',boule:'#69db7c',cyl:'#ffa94d',cone:'#b197fc'};
  const RY=-.45, RX=.38;
  /* les six solides en rang (01 et 02) */
  const SIX=[['cube',70],['pavé',252],['pyramide',437],['boule',627],['cylindre',805],['cône',978]];
  const six1=(c,i,x,{z=1,dx=0,a=0,lu=0}={})=>{ const y=330;
    if(i===0) polyedreS1(c,x,y,paveS1(118,118,118),{ry:RY,rx:RX,coul:COUL.cube,z});
    if(i===1) polyedreS1(c,x,y,paveS1(150,96,96),{ry:RY,rx:RX,coul:COUL.pave,z});
    if(i===2) polyedreS1(c,x,y-10,pyramideS1(124,150),{ry:RY,rx:.3,coul:COUL.pyr,z});
    if(i===3) bouleS1(c,x+dx,y,80,{coul:COUL.boule,z,a});
    if(i===4) cylindreS1(c,x+dx,y+85,70,170,{coul:COUL.cyl,z,lueur:lu});
    if(i===5) coneS1(c,x+dx,y+85,76,175,{coul:COUL.cone,z,lueur:lu}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tPlatesA,'que des faces plates'+NBSP+':','cube, pavé, pyramide',170,CRAIE.blanc],[tRondesA,'des parties rondes'+NBSP+':','boule, cylindre, cône',340,CRAIE.r1],
        [tAucuneA,'aucune face plate'+NBSP+':','la boule',510,CRAIE.jaune]];
      L.forEach(([t,s1,s2,y,co])=>{ if(T<t) return; const z=zoom(T,t,.4); c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill();
        ecrire(c,s1,60,y,54*z,co,'left'); ecrire(c,s2,110,y+66,54*z,co,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois solides sur l'établi */
      atelierS1(c,{etagere:0}); const enR=T>=r2, dim=enR&&T>=tB2?.35:1;
      const ld=enR&&T>=tDisque2?unS1(T,tDisque2,.3):0;
      cylindreS1(c,85,520,70,200,{coul:COUL.cyl,alpha:enR&&T>=tB2&&T<tCyl2?.35:1,lueurDisques:ld});
      const rb=enR&&T>=tPartout2?Math.sin((T-tPartout2)*2.2)*30:0;
      bouleS1(c,268+rb,430,90,{coul:COUL.boule,a:rb/85,lueur:enR&&T>=tPartout2&&T<tCyl2?1:0});
      coneS1(c,440,520,72,210,{coul:COUL.cone,alpha:enR&&T>=tB2&&T<tCyl2?.35:1,lueurDisque:ld});
      [['A',85,tAQ2],['B',268,tBQ2],['C',440,tCQ2]].forEach(([l,x,t])=>{ if(T>=t) lettreS1(c,l,x,630,zoom(T,t,.5),enR&&l==='B'&&T>=tB2); });
      if(!enR&&T>=tLequelQ2) rondNombreE(c,'?',470,90,38,{z:zoom(T,tLequelQ2,.5),coul:ORANGE});
      if(enR&&T>=tAucune2&&T<tCyl2) etiquetteME(c,'aucune face plate',265,130,46,{z:zoom(T,tAucune2,.45),coul:ROSE});
      if(enR&&T>=tDisque2) etiquetteME(c,'des disques plats',260,130,46,{z:zoom(T,tDisque2,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le rouleau à pâtisserie que Bastien vient de tourner */
      atelierS1(c,{etagere:0}); const enR=T>=r1;
      const u=enR?douxE(entreE(T,tRoule1,tRoule1+1.4)):0, x=110+200*u;
      cylindreCoucheS1(c,x,470,62,420,{a:u*200/62,coul:'#e9b872',lueurDisques:enR&&T>=tDeux1?unS1(T,tDeux1,.3):0,z:zoom(T,tRouleauQ1-.2,.4)});
      if(enR&&T>=tRoule1){ c.strokeStyle=ORANGE; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(60,545); c.lineTo(470,545); c.stroke(); c.setLineDash([]);
        c.fillStyle=ORANGE; c.beginPath(); c.moveTo(490,545); c.lineTo(462,530); c.lineTo(462,560); c.closePath(); c.fill(); }
      if(T>=tPatQ1&&!enR) etiquette2S1(c,'un rouleau','à pâtisserie',220,150,40,{z:zoom(T,tPatQ1,.45),coul:BLEU});
      if(!enR&&T>=tQuelQ1) rondNombreE(c,'?',470,90,38,{z:zoom(T,tQuelQ1,.5),coul:ORANGE});
      if(enR&&T>=tPlats1) etiquetteME(c,'2 disques plats',250,90,46,{z:zoom(T,tPlats1,.45),coul:BLEU});
      if(enR&&T>=tCyl1r) etiquetteME(c,'un cylindre',260,630,48,{z:zoom(T,tCyl1r,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=bc){ /* la boule roule dans tous les sens ; le cylindre roule tout droit */
      atelierS1(c,{etagere:0,etabli:false});
      const ub=entreE(T,tBoule3,tCyl3+.2), bx=250+150*Math.sin(ub*6.3), by=380+110*Math.sin(ub*9.4);
      if(T>=tSens3){ c.strokeStyle='rgba(230,119,0,.55)'; c.lineWidth=6; c.setLineDash([14,12]); c.beginPath();
        for(let k=0;k<=60;k++){ const v=k/60; const px=250+150*Math.sin(v*6.3), py=380+110*Math.sin(v*9.4); k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.setLineDash([]); }
      bouleS1(c,bx,by,72,{coul:COUL.boule,a:ub*12});
      const uc=douxE(entreE(T,tCyl3,tDroit3+1.4)), cx=560+230*uc;
      if(T>=tDroit3){ c.strokeStyle=ORANGE; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(560,505); c.lineTo(980,505); c.stroke(); c.setLineDash([]);
        c.fillStyle=ORANGE; c.beginPath(); c.moveTo(1004,505); c.lineTo(976,490); c.lineTo(976,520); c.closePath(); c.fill(); }
      cylindreCoucheS1(c,cx,420,82,190,{a:uc*230/82,coul:COUL.cyl,lueurDisques:T>=tDeux3?unS1(T,tDeux3,.3):0});
      if(T>=tSens3) etiquetteME(c,'dans tous les sens',250,120,46,{z:zoom(T,tSens3,.45),coul:VERT});
      if(T>=tDroit3) etiquetteME(c,'tout droit',780,120,46,{z:zoom(T,tDroit3,.45),coul:ORANGE});
      if(T>=tPlats3) etiquetteME(c,'2 disques plats',780,610,46,{z:zoom(T,tPlats3,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=six){ /* les six solides, leur nom ; puis les deux groupes */
      atelierS1(c,{etagere:0,etabli:false}); const grp=T>=pr;
      const ts=[tCube1,tPave1,tPyr1,tBoule1,tCyl1,tCone1];
      if(grp){ c.strokeStyle='#868e96'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(532,150); c.lineTo(532,560); c.stroke(); c.setLineDash([]); }
      const roule=grp&&T>=tRouler2?Math.sin((T-tRouler2)*3)*18:0;
      SIX.forEach(([nom,x],i)=>{ const z=grp?1:zoom(T,ts[i]-.2,.4); six1(c,i,x,{z,dx:i>=3?roule:0,a:roule/80,lu:0});
        if(T>=ts[i]) ecrire(c,nom,x,520,46*(grp?1:zoom(T,ts[i],.4)),'#212529'); });
      if(!grp&&T>=tSix1&&T<tCube1-.2) rondNombreE(c,'6',528,320,60,{z:zoom(T,tSix1,.5),coul:ROSE});
      if(grp&&T>=tPlates2) etiquetteME(c,'que des faces plates',255,150,44,{z:zoom(T,tPlates2,.45),coul:BLEU});
      if(grp&&T>=tRondes2) etiquetteME(c,'des parties rondes',800,150,44,{z:zoom(T,tRondes2,.45),coul:VERT});
      if(grp&&T>=tRouler2) etiquetteME(c,'ils roulent',800,610,44,{z:zoom(T,tRouler2,.45),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : l'atelier, le tour à bois, Bastien, l'étagère des solides */
    atelierS1(c,{lueurEtagere:T>=tEtagere0?1:0});
    tourS1(c,640,440,T>=tFaconne0?T:0);
    if(T>=tBastien0-.3) bastienS1(c,920,560,1.25,T,1);
    if(T>=tBastien0) etiquetteME(c,'Bastien',930,140,44,{z:zoom(T,tBastien0,.45),coul:BLEU});
    if(T>=tSolides0) etiquetteME(c,'des solides',150,370,42,{z:zoom(T,tSolides0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Bastien a tourné'),qa('un rouleau à pâtisserie.'),qa(`Quel solide est-ce${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb("Lequel n'a aucune"),qb(`face plate${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['une boule',tqa('A'),tqa('boule')],['un cône',tqa('B'),tqa('cône')],['un cylindre',tqa('C'),tqa('cylindre')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Il a deux disques plats,'),ra('un à chaque bout,'),ra(`et il roule tout droit${NBSP}:`),ra("c'est un cylindre.")],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le cylindre',tqb('A'),tqb('cylindre')],['la boule',tqb('B'),tqb('boule')],['le cône',tqb('C'),tqb('cône')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('La boule est ronde'),rb(`partout${NBSP}: elle n'a`),rb('aucune face plate.'),rb('Le cylindre et le cône'),rb('ont un disque plat.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCone1+.6,'Reconnaître<br>les solides');
  return { clips,FIN,titre:"L'atelier du tourneur sur bois",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,six,pr,bc,q1,r1,q2,r2,ap,f],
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
