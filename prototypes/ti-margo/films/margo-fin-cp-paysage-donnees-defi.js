/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 24 : « L'enquête des bâtons » (micro cp_donnees_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-donnees-defi-paysage.json.
   Un bâton par réponse ; au 5e, je barre les 4 autres : un paquet de cinq. « à pied » : un paquet + 2 bâtons = 7, puis la barre monte à 7
   (diagramme gradué de un en un, AUCUNE valeur sur les barres). Questions : deux paquets → A (10, pas 2) ;
   à pied 7, en bus 4, à vélo 3, en voiture 6 : combien de plus à pied qu'à vélo → C (4 : ce qui dépasse). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* ---- Le diagramme en barres du paquet « figures et données » (fin du CP, suffixe Fg : recopié d'un film à l'autre) ----
   Gradué de un en un, de 0 à max ; AUCUNE valeur écrite sur les barres. o = { x0, yb : l'origine (pied de l'axe) ; pas : px par enfant ;
   lb : largeur d'une barre ; ecart ; vals ; couls ; icones[i](c,x,y) sous chaque barre ; u[i] (0 → 1) : la barre monte ;
   lueurs[i] : la barre s'éclaire ; num[v] (0 → 1) : le nombre v de l'axe s'allume ; tn : la taille des nombres }. Renvoie {bx(i), yv(v)}. */
function diagrammeFgE(c,o){ const {x0,yb,pas,lb,ecart,vals,couls,icones=[],u=[],lueurs=[],num={},max=8,tn=Math.min(46,pas*.66),z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v*pas;
  if(z<=0) return {bx,yv};
  c.save(); c.globalAlpha=Math.min(1,z);
  /* les barres */
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#ffd43b':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.22)'; c.fillRect(x+lb*.12,yb-h+6,lb*.16,Math.max(0,h-10)); });
  /* les axes, les petits traits et les nombres de 0 à max */
  c.strokeStyle=CRAIE.blanc; c.fillStyle=CRAIE.blanc; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yv(max)-34); c.stroke(); c.beginPath(); c.moveTo(x0,yv(max)-48); c.lineTo(x0-12,yv(max)-26); c.lineTo(x0+12,yv(max)-26); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let v=0;v<=max;v++){ const y=yv(v), lu=num[v]||0; c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x0-14,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.35+.4*lu})`; c.beginPath(); c.arc(x0-22-tn*.32,y,tn*.62,0,7); c.fill(); }
    ecrire(c,String(v),x0-22,y,tn*(1+.3*lu),lu>0?'#fff':CRAIE.blanc,'right'); }
  c.restore();
  icones.forEach((ic,i)=>{ if(ic) ic(c,bx(i),yb+Math.min(56,pas*.95)); });
  return {bx,yv}; }
/* Le pointillé de lecture : du haut de la barre (x1, y) tout droit jusqu'à l'axe (x0), tracé de u = 0 à 1 */
function lectureFgE(c,x1,x0,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x0-x1)*u,y); c.stroke(); c.setLineDash([]);
  if(u>=1){ c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+26,y-14); c.lineTo(x0+26,y+14); c.closePath(); c.fill(); } }
/* Les petits dessins sous les barres (s = l'échelle, 1 ≈ 70 px de large) */
const iconeFg={
  ballon:(c,x,y,s=1)=>footFgE(c,x,y,30*s),
  corde:(c,x,y,s=1)=>{ c.strokeStyle='#ff922b'; c.lineWidth=6*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-30*s,y-18*s); c.bezierCurveTo(x-34*s,y+40*s,x+34*s,y+40*s,x+30*s,y-18*s); c.stroke();
    c.fillStyle='#c92a2a'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(x+sg*30*s-6*s,y-36*s,12*s,24*s,5*s); c.fill(); } },
  billes:(c,x,y,s=1)=>{ [[-20,8,'#ff6b6b'],[18,10,'#4dabf7'],[0,-16,'#51cf66']].forEach(([dx,dy,col])=>billeE(c,x+dx*s,y+dy*s,15*s,col)); },
  marelle:(c,x,y,s=1)=>{ c.strokeStyle='#f8f9fa'; c.lineWidth=3.5*s; const q=17*s; [[-.5,1],[-1,0],[0,0],[-.5,-1]].forEach(([a,b])=>c.strokeRect(x+a*q,y+b*q-q/2+4*s,q,q)); },
  pot:coul=>(c,x,y,s=1)=>{ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3*s; c.beginPath(); c.roundRect(x-22*s,y-14*s,44*s,36*s,6*s); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(x,y-14*s,22*s,8*s,0,0,7); c.fill(); c.beginPath(); c.moveTo(x-12*s,y-14*s); c.quadraticCurveTo(x-14*s,y+6*s,x-6*s,y+8*s); c.quadraticCurveTo(x+2*s,y+6*s,x,y-14*s); c.fill(); }
};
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

FILMS['donnees-defi']=function(outils){
  const DUR={'00-accroche':6.715,'01-paquets':7.63,'02-compter':6.115,'03-barre':4.81,'04-question':12.37,'04b-reponse':8.88,'05-question':12.47,'05b-reponse':8.105,'06-appris':9.675,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-paquets':1,'02-compter':1,'03-barre':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pq,co,ba,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSalut=m0('Salut'), tDefi=m0('Défi'), tReponse0=m0('réponse'), tTrace0=m0('trace'), tBaton0=m0('bâton');
  const mp=(w,n=1)=>mot('01-paquets',w,n), tCinquieme=mp('cinquième'), tBarreP=mp('barre'), tPaquetP=mp('paquet'), tCinqP=mp('cinq'), tPlusP=mp('Plus');
  const mk=(w,n=1)=>mot('02-compter',w,n), tCinqK=mk('cinq'), tSixK=mk('six'), tSeptK=mk('sept'), tSept2K=mk('sept',2), tPiedK=mk('pied');
  const mb=(w,n=1)=>mot('03-barre',w,n), tDiagB=mb('diagramme'), tMonte=mb('monte'), tSeptB=mb('sept');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ=mq1('Deux'), tCombienQ=mq1('combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCinq1=mr1('cinq'), tDeux1=mr1('Deux'), tCinq1b=mr1('cinq',2), tCinq1c=mr1('cinq',3), tDix1=mr1('dix'), tPas1=mr1('Pas');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPlusQ=mq2('plus'), tVeloQ=mq2('vélo');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDepasse2=mr2('dépasse'), tQuatre2=mr2('quatre'), tCarreaux2=mr2('carreaux'), tSept2=mr2('Sept'), tMoins2=mr2('moins'), tTrois2=mr2('trois'), tQuatre2b=mr2('quatre',2), tEnf2=mr2('enfants');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPaquetA=mA('paquet'), tCompteA=mA('compte'), tDiffA=mA('différence');
  const finTitre=tDefi-.08;

  /* la position du bâton k (0 = le premier) dans une rangée de bâtons tracée depuis x */
  const xBaton=(x,k,e,gap)=>{ const g=Math.floor(k/5), i=k%5; return x+g*(3*e+gap)+(i<4?i*e:1.5*e); };
  const B={x:330,y:470,h:200,e:64,gap:110,lw:14};
  /* l'enquête au tableau noir : la ligne « à pied », ses bâtons (u = combien sont tracés) */
  function enquete(c,T,u,{lueurs=[]}={}){
    iconeDoFg.pied(c,120,360,1.6); ecrire(c,'à pied',120,470,52,CRAIE.blanc);
    return batonsFgE(c,B.x,B.y,7,{h:B.h,e:B.e,gap:B.gap,u,lw:B.lw,lueurs}); }

  const TRANSP={vals:[7,4,3,6],couls:['#4dabf7','#fcc419','#e03131','#adb5bd'],noms:['pied','bus','velo','voiture']};
  const PETIT={x0:74,yb:556,pas:55,lb:76,ecart:20,tn:42};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPaquetA){ batonsFgE(c,60,200,5,{h:90,e:28,gap:40,lw:8}); ecrire(c,'un paquet de bâtons = 5',230,160,50*Math.min(1.04,zoom(T,tPaquetA,.3)),CRAIE.blanc,'left'); }
      if(T>=tCompteA){ batonsFgE(c,40,400,7,{h:80,e:22,gap:30,lw:7}); ecrire(c,'je compte paquet, puis bâtons',230,355,50*Math.min(1.04,zoom(T,tCompteA,.3)),CRAIE.blanc,'left'); }
      if(T>=tDiffA){ c.fillStyle='#4dabf7'; c.fillRect(60,500,48,110); c.fillStyle='#e03131'; c.fillRect(124,560,48,50); c.fillStyle='rgba(255,212,59,.75)'; c.fillRect(60,500,48,60);
        ecrire(c,'la différence : ce qui dépasse',230,555,50*Math.min(1.04,zoom(T,tDiffA,.3)),CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ /* combien de plus à pied qu'à vélo ? */
      const R2=T>=r2, lueurs=[R2||T>=tPlusQ?.6:0,0,R2||T>=tVeloQ?.6:0,0];
      const P=diagrammeFgE(c,{...PETIT,vals:TRANSP.vals,couls:TRANSP.couls,icones:TRANSP.noms.map(n=>(c,x,y)=>iconeDoFg[n](c,x,y+14,1.2))   /* 01/12 : dessins sous les barres agrandis (.95 → 1.2) */,lueurs,num:{3:R2&&T>=tTrois2?1:0,7:R2&&T>=tSept2?1:0}});
      if(!R2&&T>=tVeloQ) ecrire(c,'?',430,140,90*zoom(T,tVeloQ,.5),CRAIE.jaune);
      if(R2&&T>=tDepasse2-.4){ /* la hauteur du vélo reportée sur la barre à pied, puis ce qui dépasse, compté */
        const y3=P.yv(3), x0=P.bx(0)-PETIT.lb/2, x2=P.bx(2)+PETIT.lb/2; c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.setLineDash([12,10]);
        c.beginPath(); c.moveTo(x2,y3); c.lineTo(x2+(x0-x2)*entreE(T,tDepasse2-.4,tDepasse2+.2),y3); c.stroke(); c.setLineDash([]);
        if(T>=tDepasse2){ c.fillStyle=`rgba(255,212,59,${.7*entreE(T,tDepasse2,tDepasse2+.3)})`; c.fillRect(x0,P.yv(7),PETIT.lb,y3-P.yv(7)); }
        for(let k=0;k<4;k++){ const t=tQuatre2+k*.18; if(T<t) continue; const y=P.yv(4+k);
          c.strokeStyle='#e8590c'; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+PETIT.lb,y); c.stroke();
          rondNombreE(c,String(k+1),P.bx(0)+PETIT.lb/2+30,(y+P.yv(3+k))/2,20,{z:zoom(T,t,.3)}); } }
      if(R2&&T>=tSept2) motFgE(c,'7 − 3 = 4',300,110,56,T,tSept2,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* deux paquets de bâtons */
      const R1=T>=r1, x0=60;
      const M=batonsFgE(c,x0,450,10,{h:240,e:54,gap:84,lw:14,lueurs:[R1&&T>=tCinq1&&T<tDeux1?.9:(R1&&T>=tCinq1b?.5:0),R1&&T>=tCinq1c?.9:0]});
      if(!R1&&T>=tCombienQ) ecrire(c,'?',240,130,100*zoom(T,tCombienQ,.5),CRAIE.jaune);
      if(R1&&T>=tCinq1) rondNombreE(c,'5',M[0][0],530,38,{z:zoom(T,tCinq1,.4)});
      if(R1&&T>=tDix1) rondNombreE(c,'10',M[1][0],530,42,{z:zoom(T,tDix1,.4)});
      if(R1&&T>=tCinq1c&&T<tDix1) ecrire(c,'5 + 5',240,630,58*Math.min(1.04,zoom(T,tCinq1c,.3)),CRAIE.jaune);
      if(R1&&T>=tPas1) motFgE(c,'pas 2',240,640,56,T,tPas1,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=ba){ /* la barre « à pied » monte jusqu'au 7 */
      batonsFgE(c,760,180,7,{h:90,e:28,gap:44,lw:8}); rondNombreE(c,'7',960,140,30);
      const P=diagrammeFgE(c,{x0:200,yb:600,pas:58,lb:180,ecart:90,vals:[7],couls:['#4dabf7'],icones:[(c,x,y)=>iconeDoFg.pied(c,x,y+6,1.1)],
        u:[T>=tMonte?entreE(T,tMonte,tSeptB):0],num:{7:T>=tSeptB?1:0},tn:50});
      if(T>=tSeptB) lectureFgE(c,P.bx(0)-90,200,P.yv(7),entreE(T,tSeptB,tSeptB+.4));
      if(T>=tDiagB) motFgE(c,'à pied',P.bx(0)+260,P.yv(4),52,T,tMonte-.3,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=co){ /* je compte : 5, puis 6, 7 */
      enquete(c,T,7,{lueurs:[T<tSixK&&T>=tCinqK?.8:0]});
      if(T>=tCinqK) rondNombreE(c,'5',xBaton(B.x,0,B.e,B.gap)+1.5*B.e,B.y+70,38,{z:zoom(T,tCinqK,.4)});
      if(T>=tSixK) rondNombreE(c,'6',xBaton(B.x,5,B.e,B.gap),B.y+70,38,{z:zoom(T,tSixK,.4)});
      if(T>=tSeptK) rondNombreE(c,'7',xBaton(B.x,6,B.e,B.gap),B.y+70,38,{z:zoom(T,tSeptK,.4)});
      if(T>=tSept2K) motFgE(c,'à pied : 7',528,640,58,T,tSept2K,CRAIE.jaune);
      tab.maj(); return; }
    if(T>=pq){ /* au 5e bâton, je barre les 4 autres ; puis 2 bâtons de plus */
      const u=T<tCinquieme?4:T<tPlusP?4+entreE(T,tCinquieme+.2,tBarreP+.5):5+entreE(T,tPlusP,tPlusP+.5)+entreE(T,tPlusP+.6,tPlusP+1.1);
      enquete(c,T,u,{lueurs:[T>=tPaquetP&&T<tPlusP?.9:0]});
      if(T>=tCinqP) motFgE(c,'un paquet de 5',528,90,56,T,tCinqP,CRAIE.jaune);
      tab.maj(); return; }
    /* l'accroche : le défi, un bâton par réponse */
    if(T>=tDefi) motFgE(c,'Défi !',528,90,72,T,tDefi,CRAIE.jaune);
    if(T>=tReponse0) enquete(c,T,T<tTrace0?0:Math.min(4,entreE(T,tBaton0-.2,tBaton0+.3)+(T>=tBaton0+.4?Math.min(3,(T-tBaton0-.4)/.35):0)));
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Deux paquets de bâtons, combien d\'enfants ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb("Combien d'enfants de plus à pied qu'à vélo ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['10',tqa('A'),tqa('dix')],['2',tqa('B'),tqa('deux',2)],['8',tqa('C'),tqa('huit')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('10, pas 2 !',[tDix1,tPas1,mr1('deux',2)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A',2),tqb('trois')],['6',tqb('B'),tqb('six')],['4',tqb('C'),tqb('quatre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('4 enfants de plus !',[tQuatre2b,tEnf2,mr2('de',2),mr2('plus')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter')-.4,'Des bâtons<br>au diagramme');
  return { clips,FIN,titre:"L'enquête des bâtons",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pq,co,ba,q1,r1,q2,r2,ap,f],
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
