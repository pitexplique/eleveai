/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 22 : « Les formes et les couleurs » (micro cp_donnees_completer_tableau), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-double-entree-paysage.json.
   Des jetons ronds et carrés, rouges et bleus, rangés dans un tableau à double entrée (en haut les couleurs, à gauche les formes).
   Je suis la ligne d'une main, la colonne de l'autre. Questions : la case « ? » (ligne triangle, colonne vert) → C (un triangle vert) ;
   combien de disques bleus (3, 5 / 2, 4) → B (5). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* ---- Le tableau, le doigt, les bâtons et les petits dessins du paquet « figures et données » (fin du CP, suffixe Fg) ----
   tableauFgE(c, o) : un tableau sur papier. o = { x, y : le coin en haut à gauche ; lc : les largeurs des colonnes ; lh : les hauteurs des lignes ;
   cell(c, r, k, cx, cy, w, h) : dessine le contenu de la case (ligne r, colonne k) ; entete : 'ligne' | 'col' | 'deux' (la 1re ligne et/ou la 1re colonne en bleu) ;
   lueurL[r], lueurC[k], lueurK['r,k'] (0 → 1) : une ligne, une colonne, une case s'éclaire ; z }. Renvoie {cx(k), cy(r), X(k), Y(r)}. */
function tableauFgE(c,o){ const {x,y,lc,lh,cell=()=>{},entete='ligne',lueurL={},lueurC={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; if(entete==='ligne'||entete==='deux') c.fillRect(x,y,W,lh[0]); if(entete==='col'||entete==='deux') c.fillRect(x,y,lc[0],H);
  if(entete==='deux'){ c.fillStyle='#e9ecef'; c.fillRect(x,y,lc[0],lh[0]); }
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.75*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  if(entete==='deux'){ c.lineWidth=3; c.beginPath(); c.moveTo(x+8,y+8); c.lineTo(X(1)-8,Y(1)-8); c.stroke(); }
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+4,Y(r)+4,lc[k]-8,lh[r]-8); } }
  c.restore(); return R; }
/* Un texte d'encre dans une case (taille t) */
function encreFg(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une main qui montre du doigt : le bout de l'index en (x, y) ; a = la direction du doigt (0 = vers la droite, π/2 = vers le bas) */
function doigtFgE(c,x,y,a=0,s=1,{manche='#ff922b'}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(-60,10,58,30,0,0,7); c.fill();
  c.fillStyle=manche; c.strokeStyle='#a34a00'; c.lineWidth=3; c.beginPath(); c.roundRect(-150,-26,50,52,8); c.fill(); c.stroke();
  c.fillStyle='#f1c08a'; c.strokeStyle='#9c6630'; c.lineWidth=3.5;
  c.beginPath(); c.roundRect(-104,-28,62,56,22); c.fill(); c.stroke();          /* le poing */
  c.beginPath(); c.roundRect(-52,-26,52,20,10); c.fill(); c.stroke();           /* l'index tendu */
  c.beginPath(); c.roundRect(-72,4,26,22,9); c.fill(); c.stroke();              /* le pouce replié */
  c.strokeStyle='rgba(156,102,48,.6)'; c.lineWidth=2.5; for(const v of [-6,8]){ c.beginPath(); c.moveTo(-90,v); c.lineTo(-52,v); c.stroke(); }
  c.fillStyle='#ffe3e3'; c.beginPath(); c.ellipse(-8,-16,5,6,0,0,7); c.fill(); c.restore(); }
/* Des bâtons de comptage : n bâtons depuis (x, yBas) ; le 5e barre les 4 premiers (un paquet de cinq), puis on recommence.
   u = combien de bâtons sont tracés (peut être fractionnaire : le dernier se trace) ; lueurs[g] : le paquet g s'éclaire. Renvoie les milieux des paquets. */
function batonsFgE(c,x,yBas,n,{h=96,e=26,gap=46,u=n,coul='#f8f9fa',lw=8,lueurs=[]}={}){ const mil=[]; let xg=x;
  for(let g=0;g*5<n;g++){ const nb=Math.min(5,n-g*5), plein=nb===5, wg=plein?4*e:Math.max(1,nb)*e;
    const xm=xg+(plein?1.5*e:(nb-1)*e/2); mil.push([xm,yBas-h/2]);
    const l=lueurs[g]||0; if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(xg-24,yBas-h-18,(plein?3*e:(nb-1)*e)+48,h+36,14); c.fill(); }
    c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
    for(let k=0;k<nb;k++){ const v=Math.min(1,u-(g*5+k)); if(v<=0) break;
      if(k<4){ const xk=xg+k*e; c.beginPath(); c.moveTo(xk,yBas); c.lineTo(xk,yBas-h*v); c.stroke(); }
      else { const xa=xg-12, xb=xg+3*e+12; c.strokeStyle='#ffd43b'; c.beginPath(); c.moveTo(xa,yBas-h*.18); c.lineTo(xa+(xb-xa)*v,yBas-h*.18-(h*.64)*v); c.stroke(); c.strokeStyle=coul; } }
    xg+=3*e+gap; }
  return mil; }
/* Les petits dessins des données (centrés en (x, y) ; s = l'échelle, 1 ≈ 80 px) */
function feuilleFg(c,x,y,a,l,coul='#2f9e44'){ c.fillStyle=coul; c.beginPath(); c.ellipse(x,y,l,l*.42,a,0,7); c.fill(); }
const iconeDoFg={
  pomme:(c,x,y,s=1)=>pommeE(c,x,y+4*s,34*s),
  fraise:(c,x,y,s=1)=>fraiseCraie(c,x,y,34*s),
  banane:(c,x,y,s=1)=>{ c.fillStyle='#ffd43b'; c.strokeStyle='#b08900'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-40*s,y-14*s);
    c.quadraticCurveTo(x,y+48*s,x+42*s,y-18*s); c.quadraticCurveTo(x,y+18*s,x-40*s,y-14*s); c.fill(); c.stroke();
    c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(x+42*s,y-18*s,4*s,0,7); c.arc(x-40*s,y-14*s,4*s,0,7); c.fill(); },
  kiwi:(c,x,y,s=1)=>{ c.fillStyle='#8c6239'; c.beginPath(); c.arc(x,y,34*s,0,7); c.fill(); c.fillStyle='#82c91e'; c.beginPath(); c.arc(x,y,29*s,0,7); c.fill();
    c.fillStyle='#f4fce3'; c.beginPath(); c.arc(x,y,9*s,0,7); c.fill(); c.fillStyle='#212529'; for(let k=0;k<10;k++){ const a=k*.628; c.beginPath(); c.ellipse(x+Math.cos(a)*17*s,y+Math.sin(a)*17*s,2.2*s,4*s,a,0,7); c.fill(); } },
  vache:(c,x,y,s=1)=>{ c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=3*s; c.beginPath(); c.ellipse(x,y,34*s,30*s,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x-14*s,y-14*s,10*s,8*s,.4,0,7); c.fill(); c.beginPath(); c.ellipse(x+18*s,y-4*s,7*s,9*s,0,0,7); c.fill();
    c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(x,y+16*s,22*s,13*s,0,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.arc(x-8*s,y+16*s,3*s,0,7); c.arc(x+8*s,y+16*s,3*s,0,7); c.fill();
    c.fillStyle='#e9ecef'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(x+sg*22*s,y-24*s); c.lineTo(x+sg*36*s,y-40*s); c.lineTo(x+sg*30*s,y-20*s); c.fill(); c.stroke(); }
    c.fillStyle='#212529'; c.beginPath(); c.arc(x-12*s,y-4*s,4*s,0,7); c.arc(x+12*s,y-4*s,4*s,0,7); c.fill(); },
  poule:(c,x,y,s=1)=>pouleE(c,x,y+38*s,.36*s),
  mouton:(c,x,y,s=1)=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2.5*s; for(const [u,v] of [[-18,-14],[0,-20],[18,-14],[-22,4],[22,4],[-10,14],[10,14],[0,0]]){ c.beginPath(); c.arc(x+u*s,y+v*s,15*s,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#495057'; c.beginPath(); c.ellipse(x+30*s,y-6*s,13*s,16*s,.3,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x+34*s,y-10*s,3.5*s,0,7); c.fill();
    c.fillStyle='#495057'; for(const u of [-16,12]) c.fillRect(x+u*s,y+22*s,6*s,16*s); },
  chien:(c,x,y,s=1)=>{ c.fillStyle='#c08552'; c.strokeStyle='#6b3e1a'; c.lineWidth=3*s; c.beginPath(); c.arc(x,y,30*s,0,7); c.fill(); c.stroke();
    c.fillStyle='#6b3e1a'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(x+sg*30*s,y-4*s,10*s,22*s,sg*.3,0,7); c.fill(); }
    c.fillStyle='#f3d9b1'; c.beginPath(); c.ellipse(x,y+12*s,16*s,12*s,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x,y+6*s,5*s,0,7); c.arc(x-11*s,y-8*s,4*s,0,7); c.arc(x+11*s,y-8*s,4*s,0,7); c.fill(); },
  chat:(c,x,y,s=1)=>{ c.fillStyle='#f08c00'; c.strokeStyle='#a65b00'; c.lineWidth=3*s; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(x+sg*12*s,y-22*s); c.lineTo(x+sg*28*s,y-42*s); c.lineTo(x+sg*30*s,y-12*s); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(x,y,30*s,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(x-11*s,y-5*s,4*s,6*s,0,0,7); c.ellipse(x+11*s,y-5*s,4*s,6*s,0,0,7); c.fill();
    c.fillStyle='#e64980'; c.beginPath(); c.arc(x,y+6*s,4*s,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=2*s; for(const sg of [-1,1]) for(const v of [-3,5]){ c.beginPath(); c.moveTo(x+sg*12*s,y+8*s); c.lineTo(x+sg*36*s,y+8*s+v*s); c.stroke(); } },
  lapin:(c,x,y,s=1)=>{ c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=3*s; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(x+sg*11*s,y-36*s,8*s,24*s,sg*.12,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#ffc9c9'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(x+sg*11*s,y-36*s,4*s,16*s,sg*.12,0,7); c.fill(); }
    c.fillStyle='#f1f3f5'; c.beginPath(); c.arc(x,y+2*s,26*s,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x-9*s,y-4*s,3.5*s,0,7); c.arc(x+9*s,y-4*s,3.5*s,0,7); c.fill();
    c.fillStyle='#e64980'; c.beginPath(); c.arc(x,y+6*s,4*s,0,7); c.fill(); },
  poisson:(c,x,y,s=1)=>poissonE(c,x,y,80*s,'#ff922b'),
  gateau:(c,x,y,s=1)=>{ c.fillStyle='#8c5a2b'; c.strokeStyle='#4a2c0e'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-38*s,y+24*s); c.lineTo(x+38*s,y+24*s); c.lineTo(x+38*s,y-6*s); c.lineTo(x-38*s,y-22*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff0f6'; c.beginPath(); c.moveTo(x-38*s,y-22*s); c.lineTo(x+38*s,y-6*s); c.lineTo(x+38*s,y+2*s); c.lineTo(x-38*s,y-12*s); c.closePath(); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(x+4*s,y-24*s,9*s,0,7); c.fill(); },
  fruit:(c,x,y,s=1)=>{ pommeE(c,x-14*s,y+8*s,26*s); iconeDoFg.banane(c,x+14*s,y-8*s,.7*s); },
  yaourt:(c,x,y,s=1)=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-26*s,y-26*s); c.lineTo(x+26*s,y-26*s); c.lineTo(x+20*s,y+30*s); c.lineTo(x-20*s,y+30*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#4dabf7'; c.fillRect(x-24*s,y-4*s,48*s,14*s); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,y-26*s,28*s,7*s,0,0,7); c.fill(); c.stroke(); },
  compote:(c,x,y,s=1)=>{ c.fillStyle='#fff3bf'; c.strokeStyle='#495057'; c.lineWidth=3*s; c.beginPath(); c.roundRect(x-26*s,y-22*s,52*s,50*s,8*s); c.fill(); c.stroke();
    c.fillStyle='#ffa94d'; c.fillRect(x-26*s,y,52*s,26*s); pommeE(c,x,y-36*s,14*s); },
  velo:(c,x,y,s=1)=>{ c.strokeStyle='#212529'; c.lineWidth=5*s; for(const sg of [-1,1]){ c.beginPath(); c.arc(x+sg*24*s,y+12*s,17*s,0,7); c.stroke(); }
    c.strokeStyle='#e03131'; c.lineWidth=5*s; c.lineJoin='round'; c.beginPath(); c.moveTo(x-24*s,y+12*s); c.lineTo(x-4*s,y-14*s); c.lineTo(x+18*s,y-14*s); c.lineTo(x+24*s,y+12*s); c.moveTo(x-4*s,y-14*s); c.lineTo(x+4*s,y+12*s); c.lineTo(x-24*s,y+12*s); c.stroke();
    c.strokeStyle='#212529'; c.beginPath(); c.moveTo(x-12*s,y-20*s); c.lineTo(x+2*s,y-20*s); c.moveTo(x+18*s,y-14*s); c.lineTo(x+14*s,y-26*s); c.lineTo(x+24*s,y-28*s); c.stroke(); },
  foot:(c,x,y,s=1)=>footFgE(c,x,y,30*s),
  danse:(c,x,y,s=1)=>{ c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(x,y-8*s); c.lineTo(x-30*s,y+26*s); c.lineTo(x+30*s,y+26*s); c.closePath(); c.fill();
    c.strokeStyle='#f1c08a'; c.lineWidth=6*s; c.lineCap='round'; c.beginPath(); c.moveTo(x,y-14*s); c.lineTo(x-26*s,y-34*s); c.moveTo(x,y-14*s); c.lineTo(x+26*s,y-34*s); c.moveTo(x-8*s,y+26*s); c.lineTo(x-12*s,y+42*s); c.moveTo(x+8*s,y+26*s); c.lineTo(x+16*s,y+40*s); c.stroke();
    c.fillStyle='#f1c08a'; c.beginPath(); c.arc(x,y-24*s,11*s,0,7); c.fill(); c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(x,y-29*s,10*s,Math.PI,0); c.fill(); },
  judo:(c,x,y,s=1)=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-30*s,y-22*s); c.lineTo(x+30*s,y-22*s); c.lineTo(x+26*s,y+30*s); c.lineTo(x-26*s,y+30*s); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#adb5bd'; c.beginPath(); c.moveTo(x-12*s,y-22*s); c.lineTo(x+6*s,y+8*s); c.moveTo(x+12*s,y-22*s); c.lineTo(x-6*s,y+8*s); c.stroke();
    c.fillStyle='#212529'; c.fillRect(x-28*s,y+6*s,56*s,9*s); c.fillRect(x-6*s,y+12*s,6*s,20*s); c.fillRect(x+2*s,y+12*s,6*s,18*s); },
  glace:coul=>(c,x,y,s=1)=>glaceE(c,x,y+44*s,.46*s,{coul}),
  tambour:(c,x,y,s=1)=>{ c.fillStyle='#e03131'; c.strokeStyle='#7a1d1d'; c.lineWidth=3*s; c.beginPath(); c.rect(x-32*s,y-14*s,64*s,36*s); c.fill(); c.stroke();
    c.fillStyle='#fff8e1'; c.beginPath(); c.ellipse(x,y-14*s,32*s,11*s,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,y+22*s,32*s,11*s,0,0,Math.PI); c.stroke();
    c.strokeStyle='#fcc419'; c.lineWidth=2.5*s; c.beginPath(); for(let k=0;k<5;k++){ c.moveTo(x-32*s+k*16*s,y-12*s); c.lineTo(x-24*s+k*16*s,y+22*s); } c.stroke();
    c.strokeStyle='#8c5a2b'; c.lineWidth=5*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-10*s,y-22*s); c.lineTo(x-34*s,y-46*s); c.moveTo(x+12*s,y-22*s); c.lineTo(x+34*s,y-46*s); c.stroke(); },
  flute:(c,x,y,s=1)=>{ c.save(); c.translate(x,y); c.rotate(-.5); c.fillStyle='#e9c46a'; c.strokeStyle='#8c6a1e'; c.lineWidth=3*s; c.beginPath(); c.roundRect(-48*s,-8*s,96*s,16*s,7*s); c.fill(); c.stroke();
    c.fillStyle='#5c3d0a'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(-22*s+k*14*s,0,3.5*s,0,7); c.fill(); } c.fillRect(-46*s,-6*s,8*s,12*s); c.restore(); },
  guitare:(c,x,y,s=1)=>{ c.save(); c.translate(x,y); c.rotate(.45); c.fillStyle='#d9480f'; c.strokeStyle='#5c1f04'; c.lineWidth=3*s; c.beginPath(); c.arc(0,16*s,22*s,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-8*s,16*s,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(0,10*s,7*s,0,7); c.fill(); c.fillStyle='#8c5a2b'; c.fillRect(-4*s,-52*s,8*s,48*s); c.fillRect(-7*s,-62*s,14*s,12*s); c.restore(); },
  piano:(c,x,y,s=1)=>{ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-40*s,y-30*s,80*s,58*s,6*s); c.fill(); c.fillStyle='#fff'; c.fillRect(x-34*s,y-2*s,68*s,26*s);
    c.strokeStyle='#495057'; c.lineWidth=2*s; for(let k=1;k<7;k++){ c.beginPath(); c.moveTo(x-34*s+k*68/7*s,y-2*s); c.lineTo(x-34*s+k*68/7*s,y+24*s); c.stroke(); }
    c.fillStyle='#212529'; for(const k of [1,2,4,5,6]) c.fillRect(x-34*s+k*68/7*s-3.5*s,y-2*s,7*s,15*s); },
  pied:(c,x,y,s=1)=>{ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3*s; for(const [u,v] of [[-16,10],[16,-6]]){ c.beginPath(); c.ellipse(x+u*s,y+v*s,14*s,26*s,-.15,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x+u*s-12*s,y+v*s+12*s,24*s,6*s); c.fillStyle='#4dabf7'; } },
  bus:(c,x,y,s=1)=>{ c.fillStyle='#fcc419'; c.strokeStyle='#8c6a00'; c.lineWidth=3*s; c.beginPath(); c.roundRect(x-42*s,y-24*s,84*s,42*s,8*s); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; for(let k=0;k<4;k++) c.fillRect(x-36*s+k*19*s,y-18*s,14*s,14*s); c.fillStyle='#212529'; for(const u of [-24,24]){ c.beginPath(); c.arc(x+u*s,y+18*s,9*s,0,7); c.fill(); } },
  voiture:(c,x,y,s=1)=>{ c.fillStyle='#e03131'; c.strokeStyle='#7a1d1d'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-42*s,y+14*s); c.lineTo(x-42*s,y-2*s); c.lineTo(x-22*s,y-6*s); c.lineTo(x-10*s,y-24*s); c.lineTo(x+16*s,y-24*s); c.lineTo(x+30*s,y-6*s); c.lineTo(x+42*s,y-2*s); c.lineTo(x+42*s,y+14*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(x-6*s,y-19*s); c.lineTo(x+13*s,y-19*s); c.lineTo(x+22*s,y-7*s); c.lineTo(x-14*s,y-7*s); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const u of [-24,24]){ c.beginPath(); c.arc(x+u*s,y+14*s,10*s,0,7); c.fill(); } },
  /* une chaussette : coul = la couleur, motif 'raye' | 'pois' */
  chaussette:(coul,motif)=>(c,x,y,s=1)=>{ c.save(); c.translate(x,y); c.scale(s,s);
    const forme=()=>{ c.beginPath(); c.moveTo(-14,-40); c.lineTo(14,-40); c.lineTo(14,10); c.quadraticCurveTo(16,30,40,30); c.quadraticCurveTo(50,32,48,42); c.lineTo(-6,42); c.quadraticCurveTo(-16,40,-14,24); c.closePath(); };
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=3; forme(); c.fill(); c.save(); forme(); c.clip();
    c.fillStyle='#fff'; if(motif==='raye') for(let k=0;k<5;k++) c.fillRect(-30,-30+k*16,90,7); else if(motif==='pois') for(const [u,v] of [[-4,-28],[6,-12],[-6,4],[6,18],[22,32],[36,36],[0,34]]){ c.beginPath(); c.arc(u,v,4.5,0,7); c.fill(); }
    c.restore(); forme(); c.stroke(); c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(-14,-40,28,8); c.restore(); }
};
/* ---- Les figures planes du paquet « figures et données » (fin du CP, suffixe Fg : recopiées d'un film à l'autre) ----
   sommetsFg(type, x, y, s, a) : les sommets d'un carré (côté s), d'un rectangle (s × 0,6 s), d'un triangle (base s), tournés de a autour du centre (x, y). */
function sommetsFg(type,x,y,s,a=0){ let P;
  if(type==='carre') P=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>[u*s,v*s]);
  else if(type==='rectangle') P=[[-.5,-.3],[.5,-.3],[.5,.3],[-.5,.3]].map(([u,v])=>[u*s,v*s]);
  else if(type==='triangle') P=[[0,-.52],[.54,.42],[-.54,.42]].map(([u,v])=>[u*s,v*s]);
  else P=[];
  const ca=Math.cos(a), sa=Math.sin(a); return P.map(([u,v])=>[x+u*ca-v*sa,y+u*sa+v*ca]); }
/* Une figure pleine : type 'disque' | 'carre' | 'rectangle' | 'triangle' ; (x, y) = le centre ; s = la taille ; a = l'angle ;
   cotes[k] (0 → 1) : le côté k s'éclaire ; sommets[k] (0 → 1) : un point rouge s'allume au sommet k ; lueur : toute la figure ; renvoie les sommets */
function figureFgE(c,type,x,y,s,{a=0,coul='#4dabf7',bord='#1864ab',z=1,lueur=0,cotes=[],sommets=[],lw=7}={}){ if(z<=0) return []; s*=Math.min(1.15,z);
  if(type==='disque'){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,s*.5+22,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle=lueur>0?'#ffd43b':bord; c.lineWidth=lw; c.beginPath(); c.arc(x,y,s*.5,0,7); c.fill(); c.stroke(); return []; }
  const P=sommetsFg(type,x,y,s,a);
  const chemin=()=>{ c.beginPath(); P.forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); };
  if(lueur>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.5*lueur})`; c.lineWidth=lw+30; c.lineJoin='round'; chemin(); c.stroke(); c.restore(); }
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=lw; c.lineJoin='round'; chemin(); c.fill(); c.stroke();
  P.forEach((p,k)=>{ const lu=cotes[k]||0; if(lu<=0) return; const q=P[(k+1)%P.length]; c.strokeStyle='#ffd43b'; c.lineWidth=lw+8*Math.min(1,lu); c.lineCap='round';
    c.beginPath(); c.moveTo(p[0],p[1]); c.lineTo(p[0]+(q[0]-p[0])*Math.min(1,lu),p[1]+(q[1]-p[1])*Math.min(1,lu)); c.stroke(); });
  P.forEach(([u,v],k)=>{ const lu=sommets[k]||0; if(lu<=0) return; const r=16*Math.min(1.25,lu);
    c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(u,v,r,0,7); c.fill(); c.stroke(); });
  return P; }
/* Le numéro d'un côté (k) posé à l'extérieur, au milieu du côté ; n = le texte */
function numCoteFg(c,P,k,n,T,t,d=46,taille=50){ if(T<t) return; const p=P[k], q=P[(k+1)%P.length], mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2;
  const cx=P.reduce((s,v)=>s+v[0],0)/P.length, cy=P.reduce((s,v)=>s+v[1],0)/P.length, dx=mx-cx, dy=my-cy, l=Math.hypot(dx,dy)||1;
  rondNombreE(c,n,mx+dx/l*d,my+dy/l*d,taille*.56,{z:zoom(T,t,.5)}); }
/* Le numéro d'un sommet (k), posé à l'extérieur */
function numSommetFg(c,P,k,n,T,t,d=50,taille=50){ if(T<t) return; const [u,v]=P[k], cx=P.reduce((s,w)=>s+w[0],0)/P.length, cy=P.reduce((s,w)=>s+w[1],0)/P.length, dx=u-cx, dy=v-cy, l=Math.hypot(dx,dy)||1;
  rondNombreE(c,n,u+dx/l*d,v+dy/l*d,taille*.56,{z:zoom(T,t,.5)}); }
/* La même figure, en petit dessin SVG pour la carte des choix (quand le choix est un dessin) */
function svgFigFg(type,coul='#4dabf7',bord='#1864ab',a=0){ const pts={carre:'25,8 77,8 77,60 25,60',rectangle:'6,16 96,16 96,56 6,56',triangle:'51,4 92,64 10,64'}[type];
  const forme=type==='disque'?`<circle cx="51" cy="36" r="30"/>`:`<polygon points="${pts}" transform="rotate(${a} 51 36)"/>`;
  return `<svg width="102" height="72" viewBox="0 0 102 72" style="vertical-align:middle"><g fill="${coul}" stroke="${bord}" stroke-width="5" stroke-linejoin="round">${forme}</g></svg>`; }
/* Une coccinelle vue de dessus : (x, y) ; s ; a = la direction (0 = vers la droite) ; T pour les pattes */
function coccinelleFgE(c,x,y,s=1,a=0,T=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=4; for(const sg of [-1,1]) for(const k of [-1,0,1]){ const b=Math.sin(T*14+k*2+sg)*4; c.beginPath(); c.moveTo(k*14,sg*14); c.lineTo(k*14+b,sg*32); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(30,0,14,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(36,-6,4,0,7); c.arc(36,6,4,0,7); c.fill();
  c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,30,26,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(30,0); c.lineTo(-30,0); c.stroke();
  c.fillStyle='#212529'; for(const [u,v] of [[10,-12],[-12,-12],[10,12],[-12,12],[-2,-6],[-2,6]]){ c.beginPath(); c.arc(u,v,4.5,0,7); c.fill(); } c.restore(); }
/* Un point du tour d'un polygone : u de 0 à n (n = le nombre de côtés), renvoie [x, y, angle] */
function surTourFg(P,u){ const n=P.length, k=Math.min(n-1,Math.floor(u)), v=u-k, p=P[k], q=P[(k+1)%n]; return [p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v,Math.atan2(q[1]-p[1],q[0]-p[0])]; }
/* ---- Les solides du paquet « figures et données » (fin du CP, suffixe Fg : recopiés d'un film à l'autre) ---- */
/* Un pavé (ou un cube si L = H = P) en vraie perspective : (x, y) = le centre ; L, H, P = largeur, hauteur, profondeur (px) ;
   ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus) ; coul = la couleur ; faces : 0 devant, 1 derrière,
   2 droite, 3 gauche, 4 dessus, 5 dessous ; lueurs[k] (0 → 1) éclaire une face ; deco(c,k) dessine dans le carré unité de la face k. */
function paveFgE(c,x,y,L,H,P,{ry=-.62,rx=.38,coul='#fcc419',bord='#5c3d0a',lueurs=[],deco=null,z=1,lw=5}={}){ if(z<=0) return; const k=Math.min(1.15,z); L*=k; H*=k; P*=k;
  const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const pr=([a,b,d])=>{ const x1=a*cy+d*sy, z1=-a*sy+d*cy; return [x+x1, y-(b*cx-z1*sx), b*sx+z1*cx]; };
  const l=L/2, h=H/2, p=P/2;
  /* chaque face : un coin, deux arêtes (u vers la droite, v vers le bas de la face vue de face), la normale */
  const F=[[[-l,h,p],[L,0,0],[0,-H,0],[0,0,1]],[[l,h,-p],[-L,0,0],[0,-H,0],[0,0,-1]],[[l,h,p],[0,0,-P],[0,-H,0],[1,0,0]],
    [[-l,h,-p],[0,0,P],[0,-H,0],[-1,0,0]],[[-l,h,-p],[L,0,0],[0,0,P],[0,1,0]],[[-l,-h,p],[L,0,0],[0,0,-P],[0,-1,0]]];
  const base=c.fillStyle;
  F.forEach(([o,u,v,n],kf)=>{ const nz=pr(n)[2]-pr([0,0,0])[2]; if(nz<=.02) return;
    const O=pr(o), U=pr([o[0]+u[0],o[1]+u[1],o[2]+u[2]]), V=pr([o[0]+v[0],o[1]+v[1],o[2]+v[2]]), W=[U[0]+V[0]-O[0],U[1]+V[1]-O[1]];
    const nl=[pr(n)[0]-x,pr(n)[1]-y]; const lum=.72+.28*(-nl[0]*.45-nl[1]*.75+nz*.5);
    c.save(); c.beginPath(); c.moveTo(O[0],O[1]); c.lineTo(U[0],U[1]); c.lineTo(W[0],W[1]); c.lineTo(V[0],V[1]); c.closePath();
    c.fillStyle=coul; c.fill(); c.fillStyle=lum<1?`rgba(0,0,0,${(1-lum)*.75})`:`rgba(255,255,255,${(lum-1)*.6})`; c.fill();
    const lu=lueurs[kf]||0; if(lu>0){ c.fillStyle=`rgba(255,236,120,${.55*lu})`; c.fill(); }
    if(deco){ c.save(); c.clip(); c.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],O[0],O[1]); deco(c,kf); c.restore(); }
    c.strokeStyle=lu>0?'#ffd43b':bord; c.lineWidth=lu>0?lw+3:lw; c.lineJoin='round'; c.stroke(); c.restore(); });
  c.fillStyle=base; }
/* Les points d'un dé dans le carré unité (face k : 1 devant, 6 derrière, 3 droite, 4 gauche, 2 dessus, 5 dessous) */
const DE_FG=[1,6,3,4,2,5];
function pointsDeFg(c,kf,coul='#c92a2a'){ const n=DE_FG[kf], P={1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],
  5:[[.26,.26],[.74,.26],[.5,.5],[.26,.74],[.74,.74]],6:[[.28,.22],[.72,.22],[.28,.5],[.72,.5],[.28,.78],[.72,.78]]}[n];
  c.fillStyle=coul; P.forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,.095,0,7); c.fill(); }); }
/* Un dé : un cube blanc à points rouges */
function deFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s,s,s,{coul:'#fffdf7',bord:'#495057',deco:(c,k)=>pointsDeFg(c,k),...o}); }
/* Une boule (ballon de plage) qui roule : (x, y) = le centre ; r ; a = l'angle de rotation */
function bouleFgE(c,x,y,r,{a=0,z=1,lueur=0,cols=['#e03131','#fff','#1c7ed6','#fff','#fcc419','#fff']}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip();
  cols.forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r+2,a+i*Math.PI/3,a+(i+1)*Math.PI/3); c.closePath(); c.fill(); });
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r*.13,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); }
/* Un ballon de foot qui roule (a = l'angle) */
function footFgE(c,x,y,r,{a=0,z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.translate(x,y); c.rotate(a); ballonFootE(c,0,0,r); c.restore();
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip(); const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.4)'); g.addColorStop(.55,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore(); }
/* Une orange (une boule) */
function orangeFgE(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#ffc078'); g.addColorStop(.6,'#fd7e14'); g.addColorStop(1,'#d9480f');
  c.fillStyle=g; c.strokeStyle='#a33c06'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(160,60,6,.35)'; for(let k=0;k<14;k++){ const t=k*2.4, d=r*(.25+.6*((k*37)%10)/10); c.beginPath(); c.arc(x+Math.cos(t)*d,y+Math.sin(t)*d,2.6,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+r*.18,y-r*.98,r*.22,r*.1,-.5,0,7); c.fill();
  c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(x,y-r*.92,r*.07,0,7); c.fill(); }
/* Un cône : (x, y) = le centre du disque de base ; r ; h > 0 : la pointe en haut, h < 0 : en bas (le cornet) ; gaufre : le motif du cornet */
function coneFgE(c,x,y,r,h,{coul='#e9a23b',bord='#7a4a12',gaufre=false,z=1,lueur=0,lueurPointe=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x,y-h/2,r*1.35,Math.abs(h)*.75,0,0,7); c.fill(); }
  const contour=()=>{ c.beginPath(); c.moveTo(x-r,y); c.lineTo(x,yP); c.lineTo(x+r,y); h>0?c.ellipse(x,y,r,e,0,0,Math.PI):c.ellipse(x,y,r,e,0,0,Math.PI,true); c.closePath(); };
  c.save(); contour();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.25)'); g.addColorStop(.35,'rgba(255,255,255,.18)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill();
  if(gaufre){ c.save(); c.clip(); c.strokeStyle='rgba(122,74,18,.6)'; c.lineWidth=3; for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(x+i*r*.3-r,y-h*1.2); c.lineTo(x+i*r*.3+r,y+h*.2); c.stroke(); c.beginPath(); c.moveTo(x+i*r*.3+r,y-h*1.2); c.lineTo(x+i*r*.3-r,y+h*.2); c.stroke(); } c.restore(); }
  contour(); c.strokeStyle=bord; c.lineWidth=5; c.lineJoin='round'; c.stroke(); c.restore();
  if(h<0){ c.fillStyle='#f3c27a'; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(122,74,18,.25)'; c.beginPath(); c.ellipse(x,y+e*.15,r*.8,e*.7,0,0,7); c.fill(); }
  else { c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,r,e,0,0,Math.PI); c.stroke(); }
  if(lueurPointe>0){ const g=c.createRadialGradient(x,yP,0,x,yP,46); g.addColorStop(0,`rgba(255,236,120,${.95*lueurPointe})`); g.addColorStop(1,'rgba(255,236,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,yP,46,0,7); c.fill(); } }
/* Un cylindre debout (la boîte de conserve) : (x, yBas) ; r ; h */
function cylindreFgE(c,x,yBas,r,h,{coul='#adb5bd',etiq='#e03131',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.3, yH=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x,yBas-h/2,r*1.4,h*.75,0,0,7); c.fill(); }
  c.beginPath(); c.moveTo(x-r,yH); c.lineTo(x-r,yBas); c.ellipse(x,yBas,r,e,0,Math.PI,0,true); c.lineTo(x+r,yH); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.3)'); g.addColorStop(.35,'rgba(255,255,255,.3)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=coul; c.fill(); c.save(); c.clip(); c.fillStyle=etiq; c.fillRect(x-r,yH+h*.22,2*r,h*.56); c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,yH+h*.5,r*.42,h*.14,0,0,7); c.fill(); c.restore();
  c.fillStyle=g; c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,yH,r,e,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(x,yH,r*.82,e*.8,0,0,7); c.stroke(); }
/* Un cylindre couché qui roule vers la droite : (x, y) = le centre du disque de devant ; r ; L = la longueur (vers le fond) ; a = l'angle */
function cylindreCoucheFgE(c,x,y,r,L,{a=0,coul='#adb5bd',etiq='#e03131',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
  const dx=L*.55, dy=-L*.42, n=Math.hypot(dx,dy), px=-dy/n*r, py=dx/n*r;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x+dx/2,y+dy/2,r+L*.5,r*1.3,Math.atan2(dy,dx),0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+px,y+py); c.lineTo(x+dx+px,y+dy+py); c.lineTo(x+dx-px,y+dy-py); c.lineTo(x-px,y-py); c.closePath(); c.fillStyle=etiq; c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r*.8,0,7); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.1,0,7); c.fill(); }
/* Une brique de lait (un pavé debout) */
function briqueLaitFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s*.62,s,s*.62,{coul:'#f8f9fa',bord:'#495057',
  deco:(c,k)=>{ if(k===4){ c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(.7,.5,.16,.16,0,0,7); c.fill(); return; } if(k===5) return;
    c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(0,.58); for(let i=0;i<=8;i++) c.quadraticCurveTo(i/8-.0625,.5+(i%2?.08:-.04),i/8,.58); c.lineTo(1,1); c.lineTo(0,1); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const [a,b,r] of [[.3,.22,.09],[.68,.34,.07]]){ c.beginPath(); c.ellipse(a,b,r,r*.8,.4,0,7); c.fill(); } },...o}); }
/* Une boîte de mouchoirs (un pavé long) avec son mouchoir qui dépasse */
function mouchoirsFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s*2.1,s*.8,s,{coul:'#74c0fc',bord:'#1864ab',
  deco:(c,k)=>{ if(k===4){ c.fillStyle='#1864ab'; c.beginPath(); c.ellipse(.5,.5,.3,.14,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(.5,.5,.2,.09,0,0,7); c.fill(); }
    else if(k<4){ c.fillStyle='rgba(255,255,255,.55)'; for(const [a,b] of [[.2,.3],[.5,.65],[.8,.35]]){ c.beginPath(); c.arc(a,b,.08,0,7); c.fill(); } } },...o}); }
/* Le coffre à jouets en bois, ouvert : (x, yBas) ; w */
function coffreJouetsFgE(c,x,yBas,w,{devant=true}={}){ const h=w*.45, x0=x-w/2;
  if(!devant){ c.fillStyle='#6b4a2b'; c.beginPath(); c.moveTo(x0+w*.06,yBas-h); c.lineTo(x0+w*.94,yBas-h); c.lineTo(x0+w*.98,yBas-h-w*.08); c.lineTo(x0+w*.02,yBas-h-w*.08); c.closePath(); c.fill(); return; }
  c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,yBas-h,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='rgba(107,58,16,.5)'; c.lineWidth=4; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x0+8,yBas-h+h*k/3); c.lineTo(x0+w-8,yBas-h+h*k/3); c.stroke(); }
  [['#ff6b6b',.2],['#ffd43b',.5],['#51cf66',.8]].forEach(([col,u])=>{ c.fillStyle=col; c.beginPath(); c.arc(x0+w*u,yBas-h/2,h*.18,0,7); c.fill(); }); }
/* Un mot écrit sur un bandeau, qui paraît en grandissant */
function motFgE(c,txt,x,y,taille,T,t0,coul=CRAIE.jaune){ if(T<t0) return; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.9;
  bandeauE(c,x,y,w,taille*1.45,entreE(T,t0-.15,t0+.15)); ecrire(c,txt,x,y,taille*zoom(T,t0,.4),coul); }
/* Une lettre de choix posée sur un dessin (rond blanc, lettre verte) */
function lettreFgE(c,L,x,y,z=1,ok=0){ if(z<=0) return; const r=34*Math.min(1.15,z); c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
const lisseFg=u=>u<=0?0:u>=1?1:u*u*(3-2*u);

FILMS['double-entree']=function(outils){
  const DUR={'00-accroche':7.25,'01-tableau':7.31,'02-croiser':8.945,'03-plein':5.83,'04-question':14.785,'04b-reponse':7.43,'05-question':11.23,'05b-reponse':6.805,'06-appris':9.51,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1,'02-croiser':1,'03-plein':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tb,cr,pl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes(); { const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;} #carte .q{font-size:46px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tBoite=m0('boîte'), tRonds=m0('ronds'), tCarres0=m0('carrés'), tRouges0=m0('rouges'), tBleus0=m0('bleus'), tRange0=m0('range');
  const mt=(w,n=1)=>mot('01-tableau',w,n), tTableauT=mt('tableau'), tHaut=mt('haut'), tGauche=mt('gauche');
  const mx=(w,n=1)=>mot('02-croiser',w,n), tLigneX=mx('ligne'), tMain=mx('main'), tColX=mx('colonne'), tAutre=mx("l'autre"), tCroisent=mx('croisent'), tCaseX=mx('case');
  const mp=(w,n=1)=>mot('03-plein',w,n), tFais=mp('fais'), tCaseP=mp('case'), tToutes=mp('Toutes');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCaseQ=mq1('case');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tLigne1=mr1('ligne'), tCol1=mr1('colonne'), tVert1=mr1('vert'), tUn1=mr1('Un'), tVert1b=mr1('vert',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tDisquesQ=mq2('disques'), tBleusQ=mq2('bleus');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tLigne2=mr2('ligne'), tCol2=mr2('colonne'), tCinq2=mr2('Cinq'), tBleus2=mr2('bleus');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDeuxA=mA('deux'), tSuisA=mA('suis'), tLisA=mA('lis');
  const finTitre=tDans-.08;

  const ROUGE=['#ff6b6b','#c92a2a'], BLEU=['#4dabf7','#1864ab'], JAUNE=['#ffd43b','#e67700'], VERT=['#69db7c','#2b8a3e'];
  const jeton=(c,type,coul,x,y,s,{z=1,lueur=0}={})=>figureFgE(c,type,x,y,s,{coul:coul[0],bord:coul[1],z,lueur,lw:Math.max(4,s*.06)});
  /* un en-tête de colonne : une pastille de couleur et son nom ; un en-tête de ligne : la forme en gris et son nom */
  const enteteCoul=(c,cx,cy,coul,nom,t=46)=>{ c.fillStyle=coul[0]; c.strokeStyle=coul[1]; c.lineWidth=4; c.beginPath(); c.roundRect(cx-t*1.05,cy-t*.85,t*.8,t*.8,8); c.fill(); c.stroke(); encreFg(c,nom,cx+t*.35,cy+t*.3,t*.86); };
  const enteteForme=(c,cx,cy,type,nom,t=46)=>{ figureFgE(c,type,cx,cy-t*.45,t*1.1,{coul:'#dee2e6',bord:'#495057',lw:4}); encreFg(c,nom,cx,cy+t*.62,t*.86); };

  function boiteJetons(c,T){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,600,1056,120);
    c.fillStyle='#8c5a2b'; c.strokeStyle='#4a2c0e'; c.lineWidth=6; c.beginPath(); c.roundRect(178,200,700,420,24); c.fill(); c.stroke(); c.fillStyle='#c08552'; c.beginPath(); c.roundRect(208,228,640,364,16); c.fill();
    const J=[['disque',ROUGE,290,300],['carre',BLEU,420,330],['disque',BLEU,560,290],['carre',ROUGE,700,320],['carre',ROUGE,320,480],['disque',BLEU,460,500],['carre',BLEU,610,470],['disque',ROUGE,760,500],['disque',ROUGE,540,400],['carre',BLEU,380,410]];
    J.forEach(([ty,co,x,y],k)=>{ let lu=0; if(T>=tRonds&&T<tCarres0&&ty==='disque') lu=.8; if(T>=tCarres0&&T<tRouges0&&ty==='carre') lu=.8;
      if(T>=tRouges0&&T<tBleus0&&co===ROUGE) lu=.8; if(T>=tBleus0&&T<tRange0&&co===BLEU) lu=.8; jeton(c,ty,co,x,y,104,{lueur:lu,z:zoom(T,tBoite-.2+k*.06,.3)}); }); }

  /* les cases du grand tableau des jetons (rangée r = 1 disque, 2 carré ; colonne k = 1 rouge, 2 bleu) */
  const GR={x:178,y:52,lc:[260,310,310],lh:[130,200,200]};
  function grandTableau(c,T,{lueurL={},lueurC={},lueurK={},plein={}}={}){
    return tableauFgE(c,{...GR,entete:'deux',lueurL,lueurC,lueurK,z:zoom(T,tTableauT-.2,.4),cell:(c,r,k,cx,cy)=>{
      if(r===0&&k===0) return;
      if(r===0){ enteteCoul(c,cx,cy,k===1?ROUGE:BLEU,k===1?'rouge':'bleu',58); return; }
      if(k===0){ enteteForme(c,cx,cy,r===1?'disque':'carre',r===1?'disque':'carré',54); return; }
      const u=plein[r+','+k]||0; if(u>0) jeton(c,r===1?'disque':'carre',k===1?ROUGE:BLEU,cx,cy,130,{z:u}); }}); }

  /* le petit tableau des questions (à gauche) */
  const PT={x:12,y:104,lc:[205,150,150],lh:[110,192,192]};   /* 01/12 : 1re colonne élargie, « triangle » ne touche plus les traits */
  function petitTableau(c,T,{cols,lig,cell,lueurL={},lueurC={},lueurK={}}){
    return tableauFgE(c,{...PT,entete:'deux',lueurL,lueurC,lueurK,cell:(c,r,k,cx,cy)=>{
      if(r===0&&k===0) return;
      if(r===0){ const co=cols[k-1][0]; c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=4; c.beginPath(); c.roundRect(cx-18,cy-46,36,36,7); c.fill(); c.stroke(); encreFg(c,cols[k-1][1],cx,cy+20,42); return; }
      if(k===0){ enteteForme(c,cx,cy,lig[r-1][0],lig[r-1][1],48); return; }
      cell(c,r,k,cx,cy); }}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const mini=(x,y,lL,lC,lK)=>tableauFgE(c,{x,y,lc:[56,56,56],lh:[40,40,40],entete:'deux',lueurL:lL,lueurC:lC,lueurK:lK});
      if(T>=tDeuxA){ mini(40,90,{0:.8},{0:.8},{}); ecrire(c,'deux entrées : en haut et à gauche',240,150,44*Math.min(1.04,zoom(T,tDeuxA,.3)),CRAIE.blanc,'left'); }
      if(T>=tSuisA){ mini(40,290,{2:.8},{2:.8},{}); ecrire(c,'je suis la ligne et la colonne',240,350,44*Math.min(1.04,zoom(T,tSuisA,.3)),CRAIE.blanc,'left'); }
      if(T>=tLisA){ mini(40,490,{},{},{'2,2':1}); ecrire(c,'je lis la case du croisement',240,550,44*Math.min(1.04,zoom(T,tLisA,.3)),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ /* combien de disques bleus ? */
      const R2=T>=r2, lueurL={}, lueurC={}, lueurK={}; const N=[[3,5],[2,4]];
      if(!R2&&T>=tDisquesQ) lueurL[1]=.3; if(!R2&&T>=tBleusQ) lueurC[2]=.3;
      if(R2&&T>=tLigne2) lueurL[1]=.6; if(R2&&T>=tCol2) lueurC[2]=.6; if(R2&&T>=tCinq2) lueurK['1,2']=1;
      const R=petitTableau(c,T,{cols:[[ROUGE,'rouge'],[BLEU,'bleu']],lig:[['disque','disque'],['carre','carré']],lueurL,lueurC,lueurK,
        cell:(c,r,k,cx,cy)=>encreFg(c,String(N[r-1][k-1]),cx,cy,R2&&T>=tCinq2&&r===1&&k===2?116:98)});
      if(!R2&&T>=tBleusQ) ecrire(c,'?',240,R.Y(3)+62,80*Math.min(1.04,zoom(T,tBleusQ,.5)),'#e8590c');
      if(R2&&T>=tLigne2-.2) doigtFgE(c,PT.x+18+(R.X(2)+26-(PT.x+18))*lisseFg(entreE(T,tLigne2,tLigne2+.9)),R.cy(1)+50,0,.75);
      if(R2&&T>=tCol2-.2) doigtFgE(c,R.cx(2)+44,PT.y+10+(R.Y(1)+24-(PT.y+10))*lisseFg(entreE(T,tCol2,tCol2+.8)),Math.PI/2,.75,{manche:'#4dabf7'});
      if(R2&&T>=tCinq2) motFgE(c,'5 disques bleus',250,664,46,T,tCinq2,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* la case du point d'interrogation */
      const R1=T>=r1, lueurL={}, lueurC={}, lueurK={};
      if(!R1&&T>=tCaseQ) lueurK['1,2']=.5+.5*Math.sin((T-tCaseQ)*6);
      if(R1&&T>=tLigne1) lueurL[1]=.6; if(R1&&T>=tCol1) lueurC[2]=.6;
      const R=petitTableau(c,T,{cols:[[JAUNE,'jaune'],[VERT,'vert']],lig:[['triangle','triangle'],['disque','disque']],lueurL,lueurC,lueurK,
        cell:(c,r,k,cx,cy)=>{ const ty=r===1?'triangle':'disque', co=k===1?JAUNE:VERT;
          if(r===1&&k===2){ if(R1&&T>=tUn1-.3) jeton(c,ty,co,cx,cy+8,124,{z:zoom(T,tUn1-.3,.4),lueur:T<tVert1b+1?.8:0}); else encreFg(c,'?',cx,cy,116,'#e8590c'); return; }
          jeton(c,ty,co,cx,cy+8,120); }});
      if(R1&&T>=tLigne1-.2) doigtFgE(c,PT.x+18+(R.X(2)+20-(PT.x+18))*lisseFg(entreE(T,tLigne1,tLigne1+.9)),R.cy(1)+56,0,.75);
      if(R1&&T>=tCol1-.2) doigtFgE(c,R.cx(2)+50,PT.y+10+(R.Y(1)+20-(PT.y+10))*lisseFg(entreE(T,tCol1,tCol1+.8)),Math.PI/2,.75,{manche:'#4dabf7'});
      tab.maj(); return; }
    if(T>=tb){ /* le grand tableau : les entrées, le croisement, puis toutes les cases */
      const lueurL={}, lueurC={}, lueurK={}, plein={};
      if(T<cr){ if(T>=tHaut&&T<tGauche) lueurL[0]=.55; if(T>=tGauche) lueurC[0]=.55; }
      if(T>=cr&&T<pl){ if(T>=tLigneX) lueurL[2]=.5; if(T>=tColX) lueurC[2]=.5; if(T>=tCroisent) lueurK['2,2']=1; if(T>=tCaseX-.3) plein['2,2']=zoom(T,tCaseX-.3,.4); }
      if(T>=pl){ plein['2,2']=1; [['1,1',0],['1,2',1],['2,1',2]].forEach(([k,i])=>{ if(T>=tFais+i*.5) plein[k]=zoom(T,tFais+i*.5,.4); }); if(T>=tToutes) for(const k of ['1,1','1,2','2,1','2,2']) lueurK[k]=.35; }
      const R=grandTableau(c,T,{lueurL,lueurC,lueurK,plein});
      if(T>=tb&&T<cr&&T<tHaut) motFgE(c,'tableau à double entrée',528,650,46,T,tTableauT,CRAIE.jaune);
      if(T>=cr&&T<pl&&T>=tLigneX-.2) doigtFgE(c,GR.x+20+(R.X(2)+30-(GR.x+20))*lisseFg(entreE(T,tLigneX,tMain+.3)),R.cy(2)+70,0,1);
      if(T>=cr&&T<pl&&T>=tColX-.2) doigtFgE(c,R.cx(2)+90,GR.y+14+(R.Y(2)+24-(GR.y+14))*lisseFg(entreE(T,tColX,tAutre+.3)),Math.PI/2,1,{manche:'#4dabf7'});
      tab.maj(); return; }
    boiteJetons(c,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa("Que dessiner dans la case du point d'interrogation ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Combien de disques bleus ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un triangle jaune',tqa('A'),tqa('jaune')],['un disque vert',tqa('B'),tqa('vert')],['un triangle vert',tqa('C'),tqa('vert',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('un triangle vert !',[tUn1,mr1('triangle',2),tVert1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['5',tqb('B'),tqb('cinq')],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('5 disques bleus !',[tCinq2,mr2('disques'),tBleus2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-plein')-.4,'Le tableau à<br>double entrée');
  return { clips,FIN,titre:'Les formes et les couleurs',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tb,cr,pl,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
