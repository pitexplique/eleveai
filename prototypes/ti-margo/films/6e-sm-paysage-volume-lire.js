/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 15 : « Lire un volume » (volume_lire), ceinture verte, 25/12/2026.
   Voix : manim/voix/6e-volume-lire.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Noé, soigneur dans un aquarium : il remplit les bassins, dose les médicaments des poissons, nourrit une pieuvre curieuse.
   Le petit 3 de cm³ = 3 dimensions (longueur, largeur, hauteur) ; 1 cm³ = un petit cube de 1 cm, comme un dé ;
   1 dm³ = un cube de 10 cm = 1 L ; 1 cm³ = 1 mL ; la seringue de 5 mL = 5 cm³.
   Q1 → A (250 cm³ : un volume ; cm² une surface ; cm une longueur) ; piège : m² = le sol du bassin, m³ = l'eau dedans ;
   Q2 → C (54 dm³ = 54 L : on garde le même nombre) ;
   défi : le bassin des tortues, 500 dm³ = 500 L ; 40 seaux de 10 L = 400 L ; pas plein, il manque 100 L = 10 seaux.
   ⛔ Longueurs JUSTES (alVerifier) : 26 px/cm (le cube de 10 cm), 60 px/cm (le cube de 1 cm, la seringue, les 5 cubes),
   2,4 px/cm (le bassin des tortues : 200 × 50 × 50 cm = 500 L, l'eau de 400 L = 40 cm, le seau de 10 L, Noé 1,80 m).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smC15.
   ⛔ Tout dessin composé paraît en fondu sur une TOILE À PART (smC15Fondu) : jamais de fantôme pièce par pièce.
   ============================================================ */
/* Un fondu propre : le dessin f(o) est fait sur une toile à part (même transformation), puis posé avec l'opacité al */
const smC15Toiles=[]; let smC15Prof=0;
function smC15Fondu(c,al,f){ if(al<=0) return; if(al>=1){ f(c); return; }
  const W=c.canvas.width, H=c.canvas.height; let t=smC15Toiles[smC15Prof]; if(!t) t=smC15Toiles[smC15Prof]=document.createElement('canvas');
  if(t.width!==W||t.height!==H){ t.width=W; t.height=H; }
  const o=t.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.globalAlpha=1; o.clearRect(0,0,W,H); o.setTransform(c.getTransform());
  smC15Prof++; try{ f(o); } finally { smC15Prof--; }
  c.save(); c.setTransform(1,0,0,1,0,0); c.globalAlpha*=al; c.drawImage(t,0,0); c.restore(); }

/* Noé, soigneur d'aquarium : polo bleu canard, pantalon marine, bottes jaunes, casquette ; outil 'epuisette' ou 'seau' (main droite) */
function smC15Noe(c,x,yBas,s,T,bras='bas',outil='epuisette'){ alPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#2b1d0e',coiffure:'court',haut:'#0b7285',bas:'#1c3d5a',chaussures:'#fab005',bras,T,
  tete:c=>{ c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-300,38,Math.PI,0); c.closePath(); c.fill();
    c.fillStyle='#0b4f8a'; c.beginPath(); c.ellipse(0,-299,50,9,0,0,Math.PI); c.fill();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-318,10,6,0,0,7); c.fill(); c.beginPath(); c.moveTo(8,-318); c.lineTo(16,-324); c.lineTo(16,-312); c.closePath(); c.fill(); },
  outil:(c,x,y)=>{ c.lineCap='round';
    if(outil==='seau'){ /* un seau de 10 L : haut 28 cm, bas 22 cm, 24 cm de haut (à 2,4 px/cm, divisé par l'échelle 1,2 de Noé) */
      const k=2.4/1.2, ht=24*k, lh=28*k/2, lb=22*k/2, y0=y+18;
      c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-lh+2,y0+2); c.quadraticCurveTo(x,y-14,x+lh-2,y0+2); c.stroke();
      c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(x-lh,y0); c.lineTo(x+lh,y0); c.lineTo(x+lb,y0+ht); c.lineTo(x-lb,y0+ht); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(x,y0+3,lh-3,5,0,0,7); c.fill(); return; }
    c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-6,y-30); c.lineTo(x+22,y+70); c.stroke();
    c.fillStyle='rgba(255,255,255,.28)'; c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.5;
    c.beginPath(); c.moveTo(x+4,y+92); c.quadraticCurveTo(x+22,y+140,x+40,y+96); c.closePath(); c.fill();
    for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x+4+k*9,y+92); c.lineTo(x+14+k*4,y+124); c.stroke(); }
    c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.ellipse(x+22,y+92,20,9,0,0,7); c.stroke(); }}); }

/* Un pavé (ou un cube) en perspective cavalière : (x, y) = le coin haut gauche de la face avant, w × h ; (ox, oy) = le décalage
   vers l'arrière (oy < 0). Verre : faces pâles, arêtes cachées en pointillé. eau (0 → 1) = la hauteur d'eau ; sol (0 → 1) = le sol
   surligné ; sable = un fond de sable ; dedans(c) = ce qui est posé dedans (dessiné sous l'eau) */
function smC15Pave(c,x,y,w,h,ox,oy,{bord='#f8f9fa',lw=4,face='rgba(165,216,255,.12)',eau=0,coulEau='rgba(51,154,240,.5)',sol=0,coulSol='#ffd43b',sable=false,dedans=null,cache=true}={}){
  const F=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]], B=F.map(([a,b])=>[a+ox,b+oy]);
  const poly=(pts,fill)=>{ c.fillStyle=fill; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); };
  c.save(); c.lineJoin='round';
  poly(B,face);
  poly([F[3],F[2],B[2],B[3]],sable?'#e9c46a':face);
  if(sol>0){ c.save(); c.globalAlpha*=Math.min(1,sol); poly([F[3],F[2],B[2],B[3]],coulSol); c.restore(); }
  if(dedans) dedans(c);
  if(eau>0){ const he=h*Math.min(1,eau), up=p=>[p[0],p[1]-he];
    poly([up(F[3]),up(F[2]),F[2],F[3]],coulEau); poly([F[2],B[2],up(B[2]),up(F[2])],coulEau);
    poly([up(F[3]),up(F[2]),up(B[2]),up(B[3])],'rgba(165,216,255,.55)'); }
  poly([F[1],B[1],B[2],F[2]],face);
  c.strokeStyle=bord; c.lineWidth=lw;
  const seg=(a,b,d=false)=>{ c.setLineDash(d?[10,8]:[]); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); };
  seg(B[0],B[3],cache); seg(B[3],B[2],cache); seg(B[3],F[3],cache);
  seg(B[0],B[1]); seg(B[1],B[2]); seg(F[0],B[0]); seg(F[1],B[1]); seg(F[2],B[2]);
  c.setLineDash([]); c.beginPath(); c.rect(x,y,w,h); c.stroke(); c.restore(); }
/* Un cube PLEIN (opaque) : face avant (x, y, a), décalage (o, −o) ; couleurs face / dessus / côté */
function smC15Cube(c,x,y,a,o,{face='#74c0fc',dessus='#a5d8ff',cote='#4dabf7',bord='#1864ab',lw=3}={}){ c.save(); c.lineJoin='round'; c.strokeStyle=bord; c.lineWidth=lw;
  c.fillStyle=dessus; c.beginPath(); c.moveTo(x,y); c.lineTo(x+o,y-o); c.lineTo(x+a+o,y-o); c.lineTo(x+a,y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=cote; c.beginPath(); c.moveTo(x+a,y); c.lineTo(x+a+o,y-o); c.lineTo(x+a+o,y+a-o); c.lineTo(x+a,y+a); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=face; c.beginPath(); c.rect(x,y,a,a); c.fill(); c.stroke(); c.restore(); }
/* Un dé à jouer (cube blanc, points noirs : 1 devant, 2 dessus, 3 sur le côté), même taille qu'un cube de côté a */
function smC15De(c,x,y,a,o){ smC15Cube(c,x,y,a,o,{face:'#f8f9fa',dessus:'#e9ecef',cote:'#ced4da',bord:'#495057'});
  const r=a*.09; c.fillStyle='#212529';
  c.beginPath(); c.arc(x+a/2,y+a/2,r*1.3,0,7); c.fill();
  for(const u of [.3,.7]){ c.beginPath(); c.ellipse(x+o*u+a*u,y-o*u,r,r*.6,0,0,7); c.fill(); }
  for(const u of [.25,.5,.75]){ c.beginPath(); c.ellipse(x+a+o*u,y-o*u+a*u,r*.6,r,0,0,7); c.fill(); } }
/* Une flèche de cote (double) de (x1, y1) à (x2, y2), tracée de u = 0 à 1 */
function smC15Cote(c,x1,y1,x2,y2,coul,u=1,lw=5){ if(u<=0) return; u=Math.min(1,u); const xm=(x1+x2)/2, ym=(y1+y2)/2, ax=xm+(x1-xm)*u, ay=ym+(y1-ym)*u, bx=xm+(x2-xm)*u, by=ym+(y2-ym)*u;
  c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke();
  if(u>=1){ const a=Math.atan2(y2-y1,x2-x1); for(const [px,py,s] of [[x1,y1,-1],[x2,y2,1]]){ c.beginPath(); c.moveTo(px,py);
    c.lineTo(px-s*16*Math.cos(a)+9*Math.sin(a),py-s*16*Math.sin(a)-9*Math.cos(a)); c.lineTo(px-s*16*Math.cos(a)-9*Math.sin(a),py-s*16*Math.sin(a)+9*Math.cos(a)); c.closePath(); c.fill(); } }
  c.restore(); }
/* Un texte « base » suivi d'un petit exposant (cm³, m²) centré en (x, y) ; zE = la taille de l'exposant (0 → caché, pop > 1) */
function smC15Exp(c,base,ex,x,y,taille,coul,zE=1,coulE=null){ c.font=`800 ${taille}px "Segoe UI"`; const wb=c.measureText(base).width; c.font=`800 ${taille*.6}px "Segoe UI"`;
  const we=c.measureText(ex).width, x0=x-(wb+we*1.1)/2; ecrire(c,base,x0+wb/2,y,taille,coul);
  if(zE>0) ecrire(c,ex,x0+wb+we*.6,y-taille*.36,taille*.6*Math.min(1.4,zE),coulE||coul); }

/* ── Les animaux de l'aquarium ── */
/* Un poisson (tête du côté dir : −1 à gauche, 1 à droite), centre (x, y), taille s (1 → 90 px de long) */
function smC15Poisson(c,x,y,s,coul='#ff922b',dir=1,T=0){ c.save(); c.translate(x,y); c.scale(s*dir,s); c.lineJoin='round';
  const q=Math.sin(T*6)*.18; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-28,0); c.lineTo(-50,-18+q*20); c.lineTo(-50,18+q*20); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(4,0,38,20,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(0,6,22,7,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(26,-5,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(27,-5,3.2,0,7); c.fill(); c.restore(); }
/* Un hippocampe (museau du côté dir), centre (x, y), taille s (1 → ≈ 160 px de haut) ; il ondule doucement */
function smC15Hippo(c,x,y,s,T=0,coul='#fcc419',dir=-1){ c.save(); c.translate(x,y+4*Math.sin(T*1.4)); c.scale(-dir*s,s); c.lineJoin='round'; c.lineCap='round';
  const B='#a36c00';
  c.fillStyle='#ffe8a3'; c.strokeStyle=B; c.lineWidth=2.5; const n=.35+.25*Math.sin(T*5);
  c.beginPath(); c.moveTo(20,-30); c.quadraticCurveTo(46+8*n,-18,40,6); c.lineTo(22,-4); c.closePath(); c.fill(); c.stroke();
  const P=[[0,-50,14],[6,-35,16],[12,-18,18],[14,0,19],[10,18,17],[3,34,14],[-3,48,11],[-5,60,8],[-1,70,6],[6,74,5],[11,68,4],[8,62,3.5]];
  c.fillStyle=coul; for(const [px,py,r] of P){ c.beginPath(); c.arc(px,py,r,0,7); c.fill(); }
  c.strokeStyle=B; c.lineWidth=2; for(let k=1;k<9;k++){ const [px,py,r]=P[k]; c.beginPath(); c.moveTo(px-r*.9,py); c.lineTo(px+r*.9,py); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(16,-6,6,16,.1,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle=B; c.lineWidth=2.5; c.beginPath(); c.arc(-2,-64,16,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-40,-68,30,10,5); c.fill(); c.stroke();
  for(const [a,b] of [[-6,-80],[0,-84],[6,-80]]){ c.beginPath(); c.moveTo(a-3,b+6); c.lineTo(a,b); c.lineTo(a+3,b+6); c.closePath(); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(-6,-66,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-7,-66,2.8,0,7); c.fill();
  c.restore(); }
/* Une pieuvre rouge orangé, très curieuse : centre du corps (x, y), taille s (1 → ≈ 190 px de haut, tentacules compris) ;
   regard −1 = elle regarde à gauche (vers Noé) ; un bras se lève doucement de ce côté */
function smC15Pieuvre(c,x,y,s,T=0,regard=-1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const R='#f76707', B='#a33d00', V='#ffc078';
  const bras=(x0,y0,x1,y1,x2,y2,w0)=>{ const N=14, G=[], D=[];
    for(let i=0;i<=N;i++){ const t=i/N, px=(1-t)*(1-t)*x0+2*(1-t)*t*x1+t*t*x2, py=(1-t)*(1-t)*y0+2*(1-t)*t*y1+t*t*y2;
      const dx=2*(1-t)*(x1-x0)+2*t*(x2-x1), dy=2*(1-t)*(y1-y0)+2*t*(y2-y1), l=Math.hypot(dx,dy)||1, w=w0*(1-t*.75);
      G.push([px-dy/l*w,py+dx/l*w]); D.push([px+dy/l*w,py-dx/l*w]); }
    c.fillStyle=R; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); G.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); D.reverse().forEach(p=>c.lineTo(...p)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=V; for(let i=3;i<N;i+=2){ const [a,b]=G[i]; c.beginPath(); c.arc(a,b,2.6,0,7); c.fill(); } };
  for(let k=0;k<8;k++){ const bx=-30+k*60/7, by=24, lev=(regard<0?k===0:k===7);
    if(lev){ const v=Math.sin(T*2)*10; bras(bx,by,bx+regard*50,by-6,bx+regard*86,by-54+v,11); continue; }
    const a=Math.PI/2-(k-3.5)*.2, L=78, ww=8*Math.sin(T*1.6+k), sg=k<3.5?-1:1;
    bras(bx,by,bx+Math.cos(a)*L*.55-Math.sin(a)*ww,by+Math.sin(a)*L*.55+Math.cos(a)*ww,bx+Math.cos(a)*L+sg*22,by+Math.sin(a)*L*.82,13); }
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,-14,46,54,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(-14,-42,12,18,-.4,0,7); c.fill();
  c.fillStyle='#d9480f'; for(const [a,b,r] of [[16,-40,5],[24,-22,4],[-22,-24,4],[6,-56,3.5]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  for(const ex of [-18,18]){ c.fillStyle='#fff'; c.strokeStyle=B; c.lineWidth=2.5; c.beginPath(); c.ellipse(ex,10,13,15,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(ex+regard*5,11,6.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+regard*5-2,8,2.2,0,7); c.fill(); }
  c.restore(); }
/* Une tortue d'eau vue de côté (tête du côté dir), posée sur yBas ; taille s (1 → 110 px de long) */
function smC15Tortue(c,x,yBas,s,T=0,dir=-1){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const P='#8ce99a', PB='#2b8a3e';
  c.fillStyle=P; c.strokeStyle=PB; c.lineWidth=3;
  for(const px of [-24,26]){ c.beginPath(); c.ellipse(px,-6,11,7,0,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(-40,-14); c.lineTo(-52,-10); c.lineTo(-40,-8); c.closePath(); c.fill();
  const h=Math.sin(T*1.2)*2; c.beginPath(); c.ellipse(46,-20+h,15,11,-.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(52,-24+h,2.8,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=2.5; c.beginPath(); c.arc(55,-17+h,5,.1*Math.PI,.6*Math.PI); c.stroke();
  c.fillStyle='#ffe066'; c.strokeStyle='#a68b00'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-40,-16,80,9,4); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-14); c.quadraticCurveTo(-36,-50,0,-50); c.quadraticCurveTo(36,-50,40,-14); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(216,245,162,.8)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-14,-46); c.lineTo(-20,-16); c.moveTo(14,-46); c.lineTo(20,-16); c.moveTo(-30,-30); c.lineTo(30,-30); c.stroke();
  c.restore(); }
/* Une algue qui ondule, plantée en (x, yBas), hauteur h */
function smC15Algue(c,x,yBas,h,T=0,coul='#2f9e44'){ c.save(); c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round';
  for(const [dx,k] of [[-8,0],[6,1.3],[16,2.4]]){ const o=10*Math.sin(T*1.3+k); c.beginPath(); c.moveTo(x+dx,yBas); c.quadraticCurveTo(x+dx+o*2,yBas-h*.5,x+dx-o,yBas-h*(.8+.08*k)); c.stroke(); } c.restore(); }
/* Le grand aquarium vu de face : vitre (x, y, w, h), meuble en bois dessous jusqu'à yBas ; eau (0 → 1) ; T fait onduler les algues */
function smC15Aquarium(c,x,y,w,h,eau,T,{meuble=null}={}){ c.save();
  if(meuble){ const [mx0,mx1,yb]=meuble; rsBois(c,mx0,y+h,mx1-mx0,yb-y-h,{coul:'#a0522d',veines:false}); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(mx0+20,y+h+24,(mx1-mx0)/2-30,yb-y-h-48); c.fillRect(mx0+(mx1-mx0)/2+10,y+h+24,(mx1-mx0)/2-30,yb-y-h-48); }
  c.fillStyle='rgba(165,216,255,.14)'; c.fillRect(x,y,w,h);
  const he=h*Math.min(1,eau); if(eau>0){ c.fillStyle='rgba(51,154,240,.42)'; c.fillRect(x,y+h-he,w,he);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=24;i++){ const px=x+w*i/24, py=y+h-he+3*Math.sin(T*2+i); i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); }
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(x,y+h); c.lineTo(x,y+h-22); for(let i=0;i<=10;i++) c.lineTo(x+w*i/10,y+h-22-6*Math.sin(i*1.7)); c.lineTo(x+w,y+h); c.closePath(); c.fill();
  smC15Algue(c,x+40,y+h-14,Math.min(h*.5,170),T); smC15Algue(c,x+w-60,y+h-14,Math.min(h*.42,140),T+1,'#37b24d');
  c.restore(); }
function smC15Vitre(c,x,y,w,h){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=10; c.strokeRect(x,y,w,h); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x+24,y+30); c.lineTo(x+24,y+90); c.moveTo(x+40,y+30); c.lineTo(x+40,y+56); c.stroke(); c.restore(); }
/* Un flacon de médicament (bouchon compte-gouttes), le bas sur yBas */
function smC15Flacon(c,x,yBas){ c.save(); c.fillStyle='#e7f5ff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-22,yBas-66,44,66,8); c.fill(); c.stroke();
  c.fillStyle='#f783ac'; c.fillRect(x-19,yBas-40,38,37); c.fillStyle='#fff'; c.fillRect(x-4,yBas-56,8,22); c.fillRect(x-11,yBas-49,22,8);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-9,yBas-84,18,20,4); c.fill(); c.beginPath(); c.ellipse(x,yBas-90,10,8,0,0,7); c.fill(); c.restore(); }
/* Une étiquette en carton épinglée (centre x, y ; largeur w) avec son texte */
function smC15Etiq(c,s,x,y,w,taille=44){ c.save(); c.fillStyle='#fff9db'; c.strokeStyle='#a16207'; c.lineWidth=4; const h=taille*1.6;
  c.beginPath(); c.moveTo(x-w/2+22,y-h/2); c.lineTo(x+w/2,y-h/2); c.lineTo(x+w/2,y+h/2); c.lineTo(x-w/2+22,y+h/2); c.lineTo(x-w/2,y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fa5252'; c.strokeStyle='#862e2e'; c.lineWidth=2; c.beginPath(); c.arc(x-w/2+20,y,7,0,7); c.fill(); c.stroke();
  ecrire(c,s,x+12,y+2,taille,'#3b2412'); c.restore(); }
/* La seringue de Noé (sans aiguille), couchée : bout à gauche en (x, ym) ; k px/cm ; v mL d'eau tirée (piston à v) ; 5 mL au plus */
function smC15Seringue(c,x,ym,k,v){ const S=Math.PI*.65*.65, Lc=4.2*k, d=1.3*k, xp=x+v/S*k, Lr=Lc+3; c.save(); c.lineJoin='round';
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-.5*k,ym-.18*k,.5*k+2,.36*k,4); c.fill(); c.stroke();
  if(v>0){ c.fillStyle='rgba(247,131,172,.75)'; c.fillRect(x,ym-d/2,xp-x,d); }
  c.fillStyle='#adb5bd'; c.fillRect(xp+10,ym-.15*k,Lr,.3*k);
  c.fillStyle='#495057'; c.fillRect(xp,ym-d/2+3,10,d-6);
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x,ym-d/2,Lc,d,6); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x+Lc,ym-d/2-12,12,d+24,4); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(xp+10+Lr,ym-.6*k,14,1.2*k,4); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=2; for(let m=1;m<=5;m++){ const gx=x+m/S*k; c.beginPath(); c.moveTo(gx,ym+d/2); c.lineTo(gx,ym+d/2-14); c.stroke(); ecrire(c,String(m),gx,ym+d/2+20,24,AL_BLANC); }
  c.restore(); }
/* Un rocher arrondi posé sur yBas */
function smC15Rocher(c,x,yBas,w,h){ c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.quadraticCurveTo(x-w/2,yBas-h,x,yBas-h); c.quadraticCurveTo(x+w/2,yBas-h,x+w/2,yBas); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une rangée de hachures (le morceau qui manque) dans le parallélogramme du dessus d'une eau, ou sur un rectangle */
function smC15Hachures(c,x,y,w,h,coul=TOUR){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.strokeStyle=coul; c.lineWidth=4; for(let d=-h;d<w+h;d+=18){ c.beginPath(); c.moveTo(x+d,y+h); c.lineTo(x+d+h,y); c.stroke(); } c.restore();
  c.save(); c.strokeStyle=coul; c.lineWidth=4; c.setLineDash([10,7]); c.strokeRect(x,y,w,h); c.restore(); }

FILMS['volume-lire']=function(outils){
  const DUR={'00-garde':12.885,'01-situation':11.375,'02-cube':13.905,'03-litre':10.91,'04-millilitre':9.585,'05-question':18.1,'05b-reponse':13.115,
    '06-piege':15.26,'07-question':20.46,'07b-reponse':13.23,'08-defi':14.36,'08b-correction':15.39,'09-finale':15.68,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N='\u00a0', SF='rgba(0,0,0,0)';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const fondu=smC15Fondu;
  const kL=26, kM=60, kD=2.4, S5=Math.PI*.65*.65;
  const ok=[alVerifier(kL,[[260,10,'cube 10 cm']],'noé décimètre cube'),
    alVerifier(kM,[[60,1,'cube 1 cm'],[78,1.3,'seringue 1,3 cm'],[5/S5*kM,5/S5,'seringue 5 mL']],'noé seringue'),
    alVerifier(kD,[[480,200,'bassin 200 cm'],[120,50,'bassin 50 cm'],[96,40,'eau 400 L : 40 cm'],[57.6,24,'seau 24 cm'],[432,180,'Noé 1,80 m']],'noé bassin')];
  if(ok.includes(false)||Math.abs(200*50*50-500000)>0||Math.abs(200*50*40-400000)>0) throw new Error('volume-lire : mesure fausse');

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Lire un volume', ceinture:3,
    mini:'54\u00a0dm³\u00a0:<br>combien<br>de litres\u00a0?', tMini:S=>S.e2+3,
    questions:[
      { choix:['250'+N+'cm³','250'+N+'cm²','250'+N+'cm'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Sur les étiquettes de Noé,'),d('laquelle donne un volume ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Le petit 3 : un volume.',r(6),r(7),r(8),r(10),r(10),r(11))]; } },
      { choix:['540'+N+'L','5,4'+N+'L','54'+N+'L'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('07-question',i); return [ph('L’aquarium des hippocampes',q(1),q(2),q(3)),ph('a un volume de 54 dm³.',q(4),q(5),q(6),q(7),q(8),q(9)),ph('Combien de litres ?',q(11),q(12),q(13),q(13))]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('1 dm³ = 1 L ;',r(2),r(4),r(5),r(6),r(6),r(7)),ph('54 dm³ = 54 L.',r(9),r(10),r(12),r(13),r(13))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6 et 7) : les cartes de la garde et de « Ce que tu as appris » décalées, la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':'';
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(5),'un volume'],[kf(7),'un volume s’écrit'],[kf(10),'un volume s’écrit en unités cubes']],T,528,180,48,JA);
        if(T>=kf(11)) etiqCraie(c,'cm³',318,290,64*zz(T,kf(11)),AL_BLANC,SF);
        if(T>=kf(13)) etiqCraie(c,'dm³',528,290,64*zz(T,kf(13)),AL_BLANC,SF);
        if(T>=kf(15)) etiqCraie(c,'m³',738,290,64*zz(T,kf(15)),AL_BLANC,SF);
        rsLigne(c,T,[{s:'1 dm³',t:kf(17)},{s:'=',t:kf(20)},{s:'1 L',t:kf(21),coul:OK}],528,415,66);
        rsLigne(c,T,[{s:'1 cm³',t:kf(24)},{s:'=',t:kf(27)},{s:'1 mL',t:kf(27),coul:OK}],528,530,66);
        return; }
      /* le bassin des tortues (défi et correction) : 200 × 50 × 50 cm à 2,4 px/cm, la profondeur en cavalière (× 0,6, à 45°) */
      const bassin=(c,x,yBas,eau,manque,T)=>{ const w=200*kD, h=50*kD, o=50*kD*.6/Math.SQRT2, y=yBas-h;
        smC15Pave(c,x,y,w,h,o,-o,{eau,sable:true,face:'rgba(165,216,255,.12)',
          dedans:c=>{ smC15Rocher(c,x+w*.5+o*.5,yBas-o*.5,110,38); const b=eau>.5?3*Math.sin(T*1.5):0;
            smC15Tortue(c,x+w*.27+o*.4,yBas-o*.4-4+b,.62,T,1); smC15Tortue(c,x+w*.5+o*.5+4,yBas-o*.5-38,.55,T+1,-1); smC15Tortue(c,x+w*.78+o*.35,yBas-o*.35-4-b,.6,T+2,-1); }});
        if(manque>0){ c.save(); c.globalAlpha*=manque; smC15Hachures(c,x,y,w,h*.2); c.restore(); }
        return {w,h,o,y}; };
      if(T>=S.co){ /* correction : 500 dm³ = 500 L ; 40 × 10 = 400 L ; pas plein, il manque 100 L : encore 10 seaux */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), x0=70, yS=600, uE=ap(T,kc(12),kc(15)-kc(12));
        c.fillStyle='#8a5a2b'; c.fillRect(30,yS,620,12);
        bassin(c,x0,yS,.8*uE,ap(T,kc(23),.5),T);
        rsLigne(c,T,[{s:'500',t:kc(1)},{s:'dm³',t:kc(2)},{s:'=',t:kc(4)},{s:'500 L',t:kc(5),coul:JA}],830,175,50);
        rsLigne(c,T,[{s:'40',t:kc(12)},{s:'×',t:kc(13)},{s:'10',t:kc(14)},{s:'=',t:kc(15)},{s:'400 L',t:kc(15),coul:BL}],830,275,50);
        if(T>=kc(20)) etiqCraie(c,'pas plein !',830,375,50*zz(T,kc(20)),RO);
        alProg(c,[[kc(23),'il manque'],[kc(24),'il manque 100 L']],T,830,470,48,TOUR);
        alProg(c,[[kc(26),'encore'],[kc(27),'encore 10 seaux']],T,830,565,48,JA);
        return; }
      if(T>=S.de){ /* le défi : le bassin des tortues, 500 dm³ ; Noé y verse 40 seaux de 10 L ; le bassin est-il plein ? */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), yS=560;
        c.fillStyle='#8a5a2b'; c.fillRect(-90,yS,1110,12);
        smC15Noe(c,110,yS,1.2,T,'bas','seau');
        fondu(c,ap(T,kd(5),.5),o=>bassin(o,470,yS,0,0,T));
        alProg(c,[[kd(10),'volume'],[kd(12),'volume : 500'],[kd(13),'volume : 500 dm³']],T,720,178,46,JA);
        alProg(c,[[kd(18),'40 seaux'],[kd(21),'40 seaux de 10 L']],T,720,262,46,BL);
        if(T>=kd(26)) etiqCraie(c,'plein ?',720,342,46*zz(T,kd(26)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : l'aquarium des hippocampes, 54 dm³ ; réponse : 1 dm³ = 1 L, donc 54 dm³ = 54 L */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), x0=110, y0=150, w=360, h=230, enRep=T>=S.r2;
        fondu(c,ap(T,kq(1),.5),o=>{ smC15Aquarium(o,x0,y0,w,h,.86,T); });
        fondu(c,ap(T,kq(3),.5),o=>{ smC15Hippo(o,215,265,.62,T,'#fcc419',1); smC15Hippo(o,345,255,.55,T+1.7,'#ff922b',-1); });
        if(T>=kq(1)) smC15Vitre(c,x0,y0,w,h);
        if(!enRep){ smC15Noe(c,-6,700,.62,T,'bas');
          if(T>=kq(8)) etiqCraie(c,'54 dm³',290,440,52*zz(T,kq(8)),JA);
          if(T>=kq(13)) etiqCraie(c,'litres : ?',290,530,46*zz(T,kq(13)),AL_BLANC);
          return; }
        rsLigne(c,T,[{s:'1 dm³',t:kr(2)},{s:'=',t:kr(5)},{s:'1 L',t:kr(6),coul:JA}],290,435,46);
        rsLigne(c,T,[{s:'54',t:kr(9)},{s:'dm³',t:kr(10)},{s:'=',t:kr(12)},{s:'54 L',t:kr(13),coul:OK}],290,515,46);
        if(T>=kr(17)) etiqCraie(c,'pas de calcul :',290,595,38*zz(T,kr(17)),AL_BLANC);
        if(T>=kr(21)) etiqCraie(c,'le même nombre !',290,665,38*zz(T,kr(21)),JA);
        return; }
      if(T>=S.pi){ /* le piège : m² (le petit 2) = une surface, le sol du bassin ; m³ (le petit 3) = un volume, l'eau dedans */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), xg=150, xd=640, y=330, w=300, h=150, o=72;
        if(T>=kp(3)) smC15Exp(c,'m','2',326,190,96,AL_BLANC,T>=kp(17)?zz(T,kp(17)):1,T>=kp(17)?JA:AL_BLANC);
        if(T>=kp(6)) smC15Exp(c,'m','3',816,190,96,AL_BLANC,T>=kp(27)?zz(T,kp(27)):1,T>=kp(27)?BL:AL_BLANC);
        if(T>=kp(11)) ecrire(c,'≠',571,190,96*Math.min(1.12,zz(T,kp(11))),RO);
        fondu(c,ap(T,kp(15),.5),q=>smC15Pave(q,xg,y,w,h,o,-o*.75,{sol:ap(T,kp(22),.5)}));
        fondu(c,ap(T,kp(25),.5),q=>smC15Pave(q,xd,y,w,h,o,-o*.75,{eau:.85*ap(T,kp(31),.9),
          dedans:q2=>{ if(T>=kp(31)) smC15Poisson(q2,xd+w*.5+o*.4+30*Math.sin(T*.8),y+h*.62-o*.3,.55,'#ff922b',Math.cos(T*.8)>0?1:-1,T); }}));
        alProg(c,[[kp(20),'une surface'],[kp(22),'une surface : le sol']],T,326,575,40,JA);
        alProg(c,[[kp(30),'un volume'],[kp(31),'un volume : l’eau']],T,816,575,40,BL);
        return; }
      if(T>=S.q1){ /* question 1 : les étiquettes de Noé, 250 cm³ / cm² / cm ; réponse : volume, surface, longueur */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), enRep=T>=S.r1;
        if(!enRep){ smC15Noe(c,-6,700,.62,T,'bas');
          fondu(c,ap(T,kq(1),.5),o=>{ o.fillStyle='#c9a06b'; o.strokeStyle='#7c4a03'; o.lineWidth=8; o.beginPath(); o.roundRect(110,135,390,300,14); o.fill(); o.stroke();
            o.fillStyle='rgba(124,74,3,.25)'; for(let k=0;k<40;k++){ o.beginPath(); o.arc(130+((k*97)%350),155+((k*61)%260),3,0,7); o.fill(); } });
          [[kq(11),'250 cm³'],[kq(15),'250 cm²'],[kq(19),'250 cm']].forEach(([t,s],i)=>fondu(c,ap(T,t,.4),o=>smC15Etiq(o,s,305,200+i*90,300,42)));
          if(T>=kq(9)) etiqCraie(c,'un volume ?',300,505,44*zz(T,kq(9)),AL_BLANC);
          return; }
        const ligne=(i,tE,s,tM,mot,coul,icone)=>{ const y=180+i*190; if(T<tE) return;
          fondu(c,ap(T,tE,.4),o=>icone(o,95,y)); etiqCraie(c,s,325,y-34,44*zz(T,tE),AL_BLANC,SF);
          if(T>=tM) etiqCraie(c,mot,325,y+34,40*zz(T,tM),coul,SF); };
        ligne(0,kr(2),'250 cm³',kr(11),'un volume ✓',OK,(o,x,y)=>smC15Cube(o,x-38,y-24,62,24));
        ligne(1,kr(12),'250 cm²',kr(17),'une surface',AL_BLANC,(o,x,y)=>{ o.fillStyle='rgba(255,212,59,.55)'; o.strokeStyle=JA; o.lineWidth=4; o.beginPath(); o.moveTo(x-50,y+22); o.lineTo(x+24,y+22); o.lineTo(x+52,y-14); o.lineTo(x-22,y-14); o.closePath(); o.fill(); o.stroke(); });
        ligne(2,kr(19),'250 cm',kr(22),'une longueur',AL_BLANC,(o,x,y)=>{ o.strokeStyle=BL; o.lineWidth=7; o.lineCap='round'; o.beginPath(); o.moveTo(x-50,y); o.lineTo(x+50,y); o.stroke();
          o.lineWidth=4; for(const px of [x-50,x+50]){ o.beginPath(); o.moveTo(px,y-14); o.lineTo(px,y+14); o.stroke(); } });
        return; }
      if(T>=S.e3){ /* 1 cm³ contient 1 mL ; la seringue de Noé : 5 mL = 5 cm³ (60 px/cm) */
        const km=i=>K('04-millilitre',i), a=kM, o=a*.35;
        fondu(c,ap(T,km(3),.5),q=>smC15Pave(q,200,190,a,a,o,-o,{eau:ap(T,km(9),.6),lw:3}));
        if(T>=km(5)) etiqCraie(c,'1 cm',230,130,36*zz(T,km(5)),JA,SF);
        rsLigne(c,T,[{s:'1 cm³',t:km(5)},{s:'=',t:km(8)},{s:'1 mL',t:km(9),coul:OK}],690,215,64);
        if(T>=km(12)){ fondu(c,ap(T,km(12),.5),q=>smC15Seringue(q,120,385,kM,5*ap(T,km(15),km(17)-km(15))));
          etiqCraie(c,'la seringue de Noé',300,290,38*zz(T,km(12)),AL_BLANC,SF); }
        rsLigne(c,T,[{s:'5 mL',t:km(16)},{s:'=',t:km(18)},{s:'5 cm³',t:km(18),coul:OK}],875,392,56);
        for(let i=0;i<5;i++){ const t=km(18)+(km(20)-km(18))*i/5; fondu(c,ap(T,t,.35),q=>smC15Pave(q,180+i*88,565,a,a,o,-o,{eau:1,lw:3})); }
        return; }
      if(T>=S.e2){ /* 1 dm³ : un cube de 10 cm de côté (26 px/cm) ; il contient 1 L d'eau ; 1 dm³ = 1 L */
        const kl=i=>K('03-litre',i), a=10*kL, o=a*.35/1, x0=150, y0=250;
        fondu(c,ap(T,kl(1),.5),q=>smC15Pave(q,x0,y0,a,a,o,-o,{eau:ap(T,kl(12),kl(16)-kl(12)+.4)}));
        if(T>=kl(1)) etiqCraie(c,'1 dm³',x0+a/2+o/2,y0-o-48,56*zz(T,kl(1)),JA,SF);
        if(T>=kl(7)){ const z=zz(T,kl(7)); etiqCraie(c,'10 cm',x0+a/2,y0+a+40,40*z,JA,SF); etiqCraie(c,'10 cm',x0-80,y0+a/2,40*z,JA,SF); etiqCraie(c,'10 cm',x0+a+o/2+74,y0+a-o/2+10,40*z,JA,SF); }
        if(T>=kl(14)) etiqCraie(c,'1 L d’eau',840,290,56*zz(T,kl(14)),BL,SF);
        rsLigne(c,T,[{s:'1 dm³',t:kl(18)},{s:'=',t:kl(21)},{s:'1 L',t:kl(22),coul:OK}],840,410,76);
        return; }
      if(T>=S.e1){ /* le petit 3 de cm³ : 3 dimensions ; 1 cm³ = un petit cube de 1 cm de côté, comme un dé */
        const kc=i=>K('02-cube',i), px=360, py=230, pw=260, phh=150, po=78;
        if(T>=kc(1)) smC15Exp(c,'cm','3',250,120,100,AL_BLANC,T>=kc(2)?zz(T,kc(2)):0,JA);
        if(T>=kc(7)) etiqCraie(c,'3 dimensions',700,120,54*zz(T,kc(7)),JA,SF);
        fondu(c,ap(T,kc(9),.5),q=>smC15Pave(q,px,py,pw,phh,po,-po*.76,{face:'rgba(165,216,255,.16)'}));
        smC15Cote(c,px,py+phh+22,px+pw,py+phh+22,JA,ap(T,kc(10),.4));
        if(T>=kc(10)) etiqCraie(c,'longueur',px+pw/2,py+phh+62,38*zz(T,kc(10)),JA,SF);
        smC15Cote(c,px+pw+18,py+phh+8,px+pw+po+18,py+phh-po*.76+8,OK,ap(T,kc(12),.4));
        if(T>=kc(12)) etiqCraie(c,'largeur',px+pw+po+92,py+phh-po*.38+14,38*zz(T,kc(12)),OK,SF);
        smC15Cote(c,px-22,py,px-22,py+phh,BL,ap(T,kc(14),.4));
        if(T>=kc(14)) etiqCraie(c,'hauteur',px-108,py+phh/2,38*zz(T,kc(14)),BL,SF);
        if(T>=kc(15)) etiqCraie(c,'1 cm³',170,630,58*zz(T,kc(15)),OK,SF);
        const a=80, o=24, yc=590;
        fondu(c,ap(T,kc(19),.5),q=>smC15Cube(q,330,yc,a,o));
        if(T>=kc(23)) etiqCraie(c,'1 cm',370,yc-o-30,36*zz(T,kc(23)),JA,SF);
        fondu(c,ap(T,kc(29),.5),q=>smC15De(q,560,yc,a,o));
        if(T>=kc(28)) etiqCraie(c,'comme un dé',860,630,44*zz(T,kc(28)),AL_BLANC,SF);
        return; }
      if(T>=S.sit-.35){ /* Noé, soigneur dans un aquarium : il remplit les bassins, dose les médicaments, nourrit la pieuvre */
        const ks=i=>K('01-situation',i), x0=380, y0=170, w=520, h=370, yB=690;
        smC15Noe(c,130,yB,1.2,T,T>=ks(3)&&T<ks(20)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'soigneur d’aquarium',640,70,50*zz(T,ks(6)),JA);
        const eau=.88*ap(T,ks(11),ks(13)-ks(11)+.8);
        fondu(c,ap(T,ks(9),.5),o=>{ smC15Aquarium(o,x0,y0,w,h,eau,T,{meuble:[350,1030,yB]});
          if(T>=ks(18)) smC15Fondu(o,ap(T,ks(18),.5),q=>{ for(const [bx,by,am,f,co,s] of [[560,265,60,.6,'#ff922b',.8],[700,350,45,.5,'#fcc419',.7],[530,470,25,.7,'#74c0fc',.65]]){
              const ph0=T*f+bx; smC15Poisson(q,bx+am*Math.sin(ph0),by+6*Math.sin(T*1.3+bx),s,co,Math.cos(ph0)>0?1:-1,T); } });
          if(T>=ks(22)) smC15Fondu(o,ap(T,ks(22),.5),q=>smC15Pieuvre(q,715,450,.7,T,-1));
          smC15Vitre(o,x0,y0,w,h); });
        fondu(c,ap(T,ks(14),.4),o=>smC15Flacon(o,965,540));
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A et B) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
