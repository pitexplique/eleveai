/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 20 : « Les animaux de la ferme » (micro cp_donnees_lire_tableau), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-tableau-short.json.
   À la ferme, un tableau : vaches 3, poules 8, moutons 5 (un dessin de chaque animal). Combien de poules ? Bonne réponse A (8) :
   le doigt suit la ligne des poules jusqu'au 8, huit poules picorent. Commentaire : combien de moutons ? Ceinture blanche.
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

FILMS['tableau']=function(outils){
  const DUR={'00-accroche':5.935,'01-question':11.19,'01b-reponse':4.835,'02-commentaire':6.955,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tA0=m0('À'), tFerme=m0('ferme'), tAnimaux=m0('animaux'), tTableau0=m0('tableau');
  const mq=(w,n=1)=>mot('01-question',w,n), tPoulesQ=mq('poules');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tSuis=mr('suis'), tLigne=mr('ligne'), tPoules=mr('poules'), tHuit=mr('huit'), tPoules2=mr('poules',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tMoutons=mc('moutons'), tDis=mc('Dis-le');
  const finTitre=tA0-.08;

  const LIG=[['vache','vaches',3],['poule','poules',8],['mouton','moutons',5]];
  const TB={x:138,y:66,lc:[520,260],lh:[172,172,172]};
  function ferme(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#74c0fc'); g.addColorStop(.55,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
    c.fillStyle='#8ce99a'; c.fillRect(0,470,1056,250); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(260,480,420,70,0,0,7); c.fill();
    /* la grange */
    c.fillStyle='#c92a2a'; c.strokeStyle='#7a1d1d'; c.lineWidth=5; c.beginPath(); c.moveTo(760,500); c.lineTo(760,300); c.lineTo(880,210); c.lineTo(1000,300); c.lineTo(1000,500); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(840,390,80,110); c.strokeStyle='#c92a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(840,390); c.lineTo(920,500); c.moveTo(920,390); c.lineTo(840,500); c.stroke();
    /* la barrière */
    c.fillStyle='#e9c46a'; c.strokeStyle='#8c6a1e'; c.lineWidth=3; for(let k=0;k<12;k++){ c.beginPath(); c.roundRect(20+k*62,520,20,100,4); c.fill(); c.stroke(); } c.fillRect(10,545,740,14); c.fillRect(10,585,740,14); }
  function dessiner(T){ const c=tab.c; tab.effacer(); ferme(c,T);
    if(T<tTableau0-.3){ /* les animaux dans le pré, avant le tableau */
      if(T>=tAnimaux-.4){ const z=zoom(T,tAnimaux-.4,.4); iconeDoFg.vache(c,180,620,2.1*z); iconeDoFg.poule(c,410,630,1.9*z); iconeDoFg.mouton(c,640,630,2*z); }
      tab.maj(); return; }
    const enRep=T>=r&&T<com, k1=1;
    const lueurL={}, lueurK={};
    if(T>=tPoulesQ&&T<r) lueurL[k1]=.35;
    if(enRep&&T>=tLigne) lueurL[k1]=.6;
    if(enRep&&T>=tHuit) lueurK[k1+',1']=1;
    if(T>=com&&T>=tMoutons) lueurL[2]=.35;
    const R=tableauFgE(c,{...TB,entete:'aucune',lueurL,lueurK,z:zoom(T,tTableau0-.3,.4),cell:(c,rr,k,cx,cy)=>{ const [ic,nom,n]=LIG[rr];
      if(k===0){ iconeDoFg[ic](c,TB.x+95,cy,1.5); encreFg(c,nom,TB.x+330,cy,64); }
      else if(!(T>=com&&T>=tMoutons&&rr===2)) encreFg(c,String(n),cx,cy,enRep&&T>=tHuit&&rr===k1?112:96,'#1864ab'); }});
    if(T>=q&&T<r&&T>=tPoulesQ){ const zq=Math.min(1.1,zoom(T,tPoulesQ,.5)); c.fillStyle='#fff'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.arc(R.X(2)+66,R.cy(k1),50*zq,0,7); c.fill(); c.stroke(); ecrire(c,'?',R.X(2)+66,R.cy(k1),90*zq,'#e8590c'); }
    if(T>=com&&T>=tMoutons) ecrire(c,'?',R.cx(1),R.cy(2),100*zoom(T,tMoutons,.5),'#e8590c');
    /* le doigt suit la ligne des poules */
    if(enRep&&T>=tSuis-.2){ const u=lisseFg(entreE(T,tSuis,tHuit-.1)), x=TB.x+40+(R.X(1)+40-(TB.x+40))*u; doigtFgE(c,x,R.cy(k1)+44,0,1.05); }
    /* huit poules picorent */
    if(enRep&&T>=tPoules2-.2) for(let k=0;k<8;k++){ const z=zoom(T,tPoules2-.2+k*.06,.3); pouleE(c,95+k*124,712,.33*z,{T:T+k*.4,dir:k%2?1:-1}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de poules ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('8 poules !',[tHuit,tPoules2]);

  const MINI_SVG=`<svg width="330" height="260" viewBox="0 0 330 260"><rect x="10" y="20" width="310" height="220" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="6"/>
    <line x1="10" y1="93" x2="320" y2="93" stroke="#343a40" stroke-width="4"/><line x1="10" y1="166" x2="320" y2="166" stroke="#343a40" stroke-width="4"/><line x1="220" y1="20" x2="220" y2="240" stroke="#343a40" stroke-width="4"/>
    <g font-family="Segoe UI" font-weight="800" font-size="34" fill="#212529"><text x="30" y="68">vaches</text><text x="30" y="141">poules</text><text x="30" y="214">moutons</text></g>
    <g font-family="Segoe UI" font-weight="800" font-size="44" fill="#1864ab" text-anchor="middle"><text x="270" y="72">3</text><text x="270" y="145" fill="#e8590c">?</text><text x="270" y="218">5</text></g></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de poules ?',MINI_SVG);
  return { clips,FIN,titre:'Les animaux de la ferme',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['8',tq('A'),tq('huit')],['3',tq('B'),tq('trois')],['5',tq('C'),tq('cinq')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tHuit?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
