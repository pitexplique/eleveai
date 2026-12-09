/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 01 : « La boîte de balles de tennis » (micro ce1_solide_reconnaitre), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-solides-short.json.
   Quelle forme a la boîte des balles ? A un cylindre, B un pavé, C une pyramide → A. Réponse : les deux disques s'éclairent, la boîte roule tout droit, les balles (des boules) sortent.
   Les solides sont dessinés dans ce film (suffixe S1) : perspective, arêtes cachées en pointillés. Ceinture blanche.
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

/* Le court de tennis : ciel, gradins, court bleu à lignes blanches, filet */
function courtS1(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#868e96'; c.fillRect(0,150,1056,110); c.fillStyle='#adb5bd'; for(let y=165;y<260;y+=30) c.fillRect(0,y,1056,10);
  c.fillStyle='#2f9e44'; c.fillRect(0,260,1056,460); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(150,300); c.lineTo(906,300); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.moveTo(150,300); c.lineTo(906,300); c.lineTo(1056,720); c.moveTo(150,300); c.lineTo(0,720); c.moveTo(528,300); c.lineTo(528,720); c.stroke();
  c.fillStyle='#212529'; c.fillRect(60,380,936,8); c.strokeStyle='rgba(33,37,41,.55)'; c.lineWidth=2; for(let x=60;x<996;x+=18){ c.beginPath(); c.moveTo(x,388); c.lineTo(x,450); c.stroke(); }
  for(let y=400;y<450;y+=14){ c.beginPath(); c.moveTo(60,y); c.lineTo(996,y); c.stroke(); } c.fillStyle='#fff'; c.fillRect(60,374,936,10); }
/* Une balle de tennis (une boule) qui roule : jaune fluo, couture blanche */
function balleS1(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#d8f5a2'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  const g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r); g.addColorStop(0,'#f4fce3'); g.addColorStop(1,'#a9e34b'); c.fillStyle=g; c.fill();
  c.strokeStyle='#fff'; c.lineWidth=r*.12; c.beginPath(); c.arc(-r*1.05,0,r*.75,-.9,.9); c.stroke(); c.beginPath(); c.arc(r*1.05,0,r*.75,Math.PI-.9,Math.PI+.9); c.stroke();
  c.strokeStyle='#5c940d'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); c.restore(); }
/* L'étiquette de la boîte de balles (bande verte et trois balles dessinées) */
function decoBoiteS1(c,x,yBas,r,h){ c.fillStyle='#2b8a3e'; c.fillRect(x-r,yBas-h*.62,2*r,h*.3); c.fillStyle='#d8f5a2'; for(const k of [-1,0,1]){ c.beginPath(); c.arc(x+k*r*.55,yBas-h*.47,h*.08,0,7); c.fill(); } }
/* Une raquette posée */
function raquetteS1(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#343a40'; c.fillRect(-10,40,20,120);
  c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.ellipse(0,-40,62,82,0,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2;
  for(let k=-50;k<=50;k+=14){ c.beginPath(); c.moveTo(k,-110); c.lineTo(k,30); c.stroke(); c.beginPath(); c.moveTo(-58,k-40); c.lineTo(58,k-40); c.stroke(); } c.restore(); }
/* La cuisine en ombres (le commentaire) */
function cuisineOmbreS1(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
  const om='#343a40'; c.fillStyle=om; c.fillRect(0,470,1056,250); c.fillRect(60,80,360,170); c.fillRect(780,70,220,400);
  c.fillStyle='#495057'; c.fillRect(70,500,280,200); c.fillRect(380,500,280,200); c.fillRect(690,500,300,200);
  c.fillStyle='#868e96'; c.fillRect(470,90,250,210); c.strokeStyle=om; c.lineWidth=10; c.strokeRect(470,90,250,210); c.beginPath(); c.moveTo(595,90); c.lineTo(595,300); c.stroke(); }

FILMS['solides']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.6,'01-question':12.85,'01b-reponse':9.01,'02-commentaire':8.485,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTennis0=m0('tennis'), tBoite0=m0('boîte'), tNeuve0=m0('neuve');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelleQ=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDeuxR=mr('Deux'), tPlatsR=mr('plats'), tRouleR=mr('roule'), tCylR=mr('cylindre'), tBallesR=mr('balles'), tBoulesR=mr('boules');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCylC=mc('cylindre'), tCuisineC=mc('cuisine'), tDis=mc('Dis-le');
  const finTitre=tTennis0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const COUL='#fab005';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ cuisineOmbreS1(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,250,600,60,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tCylC) etiquetteME(c,'en forme de cylindre',620,380,56,{z:zoom(T,tCylC,.45),coul:BLEU});
      if(T>=tCuisineC) rondNombreE(c,'?',620,200,70,{z:zoom(T,tCuisineC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ courtS1(c); const enR=T>=r;
      /* la réponse : les disques s'éclairent, puis la boîte se couche et roule tout droit */
      if(enR&&T>=tRouleR-.3){
        const u=douxE(entreE(T,tRouleR,tRouleR+1.6)), x=300+380*u;
        const ld=T<tCylR+.6?1:0;
        cylindreCoucheS1(c,x,520,105,300,{a:u*380/105,coul:COUL,lueurDisques:ld});
        if(T>=tBallesR){ [[0,-1],[1,1],[2,0]].forEach(([i,dir])=>{ const v=entreE(T,tBallesR+i*.25,tBallesR+i*.25+1.4), d=douxE(v)*(150+i*60)*dir;
          balleS1(c,x+40+d,560+(i===2?40:0)-Math.abs(Math.sin(v*Math.PI))*60*(1-v),48,d/48); }); }
      } else {
        cylindreS1(c,528,620,150,430,{coul:COUL,deco:decoBoiteS1,lueurDisques:enR&&T>=tDeuxR?unS1(T,tDeuxR,.3):0,z:zoom(T,q,.3)});
      }
      if(!enR&&T>=tQuelleQ) rondNombreE(c,'?',850,140,60,{z:zoom(T,tQuelleQ,.5),coul:ORANGE});
      if(enR&&T>=tPlatsR) etiquetteME(c,'2 disques plats',528,80,58,{z:zoom(T,tPlatsR,.45),coul:BLEU});
      if(enR&&T>=tCylR) etiquetteME(c,'un cylindre',300,240,60,{z:zoom(T,tCylR,.45),coul:ROSE});
      if(enR&&T>=tBoulesR) etiquetteME(c,'des boules',800,240,60,{z:zoom(T,tBoulesR,.45),coul:'#2b8a3e'});
      tab.maj(); return; }

    /* l'accroche : le court, la raquette, la boîte de balles qui s'ouvre */
    courtS1(c); raquetteS1(c,250,470,-.35,1.3);
    const zb=zoom(T,tBoite0-.25,.4); cylindreS1(c,680,640,110,330,{coul:COUL,deco:decoBoiteS1,z:zb});
    if(T>=tNeuve0-.2){ const u=douxE(entreE(T,tNeuve0-.2,tNeuve0+.5)); c.save(); c.translate(680+110*u,640-330-30-60*u); c.rotate(.6*u);
      c.fillStyle='#e9ecef'; c.strokeStyle='#1d2b3a'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,118,36,0,0,7); c.fill(); c.stroke(); c.restore();
      balleS1(c,680,640-330-20*u,52,0); }
    if(T>=tNeuve0) etiquetteME(c,`toute neuve${NBSP}!`,330,120,58,{z:zoom(T,tNeuve0,.45),coul:ROSE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quelle forme a'),qd(`la boîte des balles${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd('Deux disques plats'),rd('aux bouts, et elle'),rd(`roule tout droit${NBSP}:`),rd('un cylindre.'),rd(`Et les balles${NBSP}?`),rd(`Des boules${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#1c7ed6"/>`+
    `<path d="M95 60 L95 250 A70 22 0 0 0 235 250 L235 60 Z" fill="#fab005" stroke="#1d2b3a" stroke-width="7"/>`+
    `<rect x="95" y="130" width="140" height="56" fill="#2b8a3e"/><ellipse cx="165" cy="60" rx="70" ry="22" fill="#ffd43b" stroke="#1d2b3a" stroke-width="7"/>`+
    `<text x="290" y="120" font-family="Segoe UI" font-weight="900" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Quelle forme<br>a la boîte&nbsp;?',miniC);
  return { clips,FIN,titre:'La boîte de balles de tennis',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un cylindre',tq('A'),tq('cylindre')],['un pavé',tq('B'),tq('pavé')],['une pyramide',tq('C'),tq('pyramide')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tCylR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
