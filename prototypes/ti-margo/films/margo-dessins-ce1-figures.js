/* Dessins communs du LOT 6 de la fin du CE1 (figures planes + angles, séries margo-fa-ce1[-paysage]), 06/12/2026.
   Relu en dernier, après margo-dessins-ce1-espace.js (quadrillageRD, segmentRD, pointRD, regleRD restent disponibles ; etiquetteME aussi).
   ⛔ Écrit par la mère du lot 6 seulement. Une fille qui a besoin d'autre chose l'écrit DANS son film, avec un suffixe propre à l'épisode.
   Toutes les fonctions prennent le contexte c en premier ; z (0 → 1) = apparition en zoom, u (0 → 1) = tracé progressif, lueur (0 → 1) = halo jaune.
   Angles en DEGRÉS, sens des maths : 0 = vers la droite, 90 = vers le HAUT, 180 = vers la gauche, −90 = vers le bas.
   Vocabulaire du CE1 (choix du 06/12) : ni « rayon » ni « diamètre », pas de crochets [AB] ; le code de l'angle droit = petit carré ROUGE. */

const FA_JAUNE='#ffd43b', FA_ROUGE='#c92a2a', FA_CODE='#e03131';
const radFA=d=>d*Math.PI/180;
/* Petit halo jaune rond */
function halo_FA(c,x,y,r,l){ if(!(l>0)) return; c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
function centreFA(pts){ let x=0,y=0; for(const [a,b] of pts){ x+=a; y+=b; } return [x/pts.length,y/pts.length]; }

/* UNE FIGURE À CÔTÉS DROITS (triangle, carré, rectangle, tour de maison…) : pts = [[x,y],…] dans l'ordre du tour.
   Le côté i va de pts[i] à pts[i+1] (le dernier revient au premier).
   coul = remplissage (null = vide), trait / lw = le bord ; u = tracé du tour (0 → 1, le remplissage paraît avec u) ; z = zoom autour du centre.
   lueurCotes:{i:u} éclaire le côté i (trait jaune épais) ; lueurSommets:{i:u} éclaire le sommet i ;
   numCotes:{i:u} écrit un numéro (1, 2, 3…, ou texte de etiqCotes[i]) DEHORS au milieu du côté i ; numSommets:{i:u} pareil au sommet i (ou etiqSommets[i]) ;
   sommets:true = un point rond à chaque sommet (un sommet est un POINT) ; taille = taille des numéros ; ecart = leur distance au bord.
   pointille:{i:u} dessine le côté i en pointillés (côté qui manque, à tracer). Renvoie {milieu(i), sommet(i), dehors(i)} pour placer d'autres choses. */
function figureFA(c,pts,{coul='#74c0fc',trait='#1864ab',lw=8,u=1,z=1,lueurCotes={},lueurSommets={},numCotes={},numSommets={},etiqCotes=null,etiqSommets=null,
  sommets=false,taille=42,ecart=40,ombre=true,pointille={},alpha=1}={}){
  const n=pts.length, [gx,gy]=centreFA(pts);
  const milieu=i=>{ const a=pts[i], b=pts[(i+1)%n]; return [(a[0]+b[0])/2,(a[1]+b[1])/2]; };
  const dehors=(p,d)=>{ const dx=p[0]-gx, dy=p[1]-gy, L=Math.hypot(dx,dy)||1; return [p[0]+dx/L*d,p[1]+dy/L*d]; };
  const R={milieu,sommet:i=>pts[i],dehors:(i,d=ecart)=>dehors(milieu(i),d)};
  if(z<=0||u<=0) return R;
  const k=Math.min(1.08,z); u=Math.min(1,u);
  c.save(); c.translate(gx,gy); c.scale(k,k); c.translate(-gx,-gy); c.globalAlpha=alpha;
  const chemin=()=>{ c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<n;i++) c.lineTo(pts[i][0],pts[i][1]); c.closePath(); };
  if(coul){ if(ombre){ c.save(); c.translate(8,9); chemin(); c.fillStyle='rgba(0,0,0,.18)'; c.globalAlpha=alpha*u; c.fill(); c.restore(); }
    chemin(); c.fillStyle=coul; c.globalAlpha=alpha*u; c.fill(); c.globalAlpha=alpha; }
  for(const [i,v] of Object.entries(lueurCotes)){ if(!(v>0)) continue; const a=pts[+i], b=pts[(+i+1)%n];
    c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,v)})`; c.lineWidth=lw+20; c.lineCap='round'; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); }
  // le tour, tracé au fil de u
  const L=[]; let tot=0; for(let i=0;i<n;i++){ const a=pts[i], b=pts[(i+1)%n]; L.push(Math.hypot(b[0]-a[0],b[1]-a[1])); tot+=L[i]; }
  let reste=tot*u; c.strokeStyle=trait; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round';
  for(let i=0;i<n&&reste>0;i++){ const a=pts[i], b=pts[(i+1)%n], f=Math.min(1,reste/L[i]); reste-=L[i];
    if((pointille[i]||0)>0){ c.setLineDash([lw*1.6,lw*1.4]); c.globalAlpha=alpha*Math.min(1,pointille[i]); }
    c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f); c.stroke(); c.setLineDash([]); c.globalAlpha=alpha; }
  for(let i=0;i<n;i++){ const l=Math.min(1,lueurSommets[i]||0), p=pts[i];
    if(l>0) halo_FA(c,p[0],p[1],lw*3.2,l);
    if(sommets||l>0){ c.fillStyle=l>.5?FA_ROUGE:'#212529'; c.beginPath(); c.arc(p[0],p[1],lw*.95*(1+.35*l),0,7); c.fill(); } }
  c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  const ecrireNum=(p,txt,v)=>{ const s=Math.min(1.15,v); c.save(); c.translate(p[0],p[1]); c.scale(s,s);
    c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(0,0,taille*.72,0,7); c.fill(); c.fillStyle=FA_ROUGE; c.fillText(txt,0,taille*.04); c.restore(); };
  for(const [i,v] of Object.entries(numCotes)) if(v>0) ecrireNum(dehors(milieu(+i),ecart),etiqCotes?etiqCotes[+i]:String(+i+1),v);
  for(const [i,v] of Object.entries(numSommets)) if(v>0) ecrireNum(dehors(pts[+i],ecart),etiqSommets?etiqSommets[+i]:String(+i+1),v);
  c.restore(); return R; }

/* Raccourcis : sommets d'un RECTANGLE (x, y = coin haut gauche ; w, h) tourné de « a » degrés autour de son centre, et d'un TRIANGLE RECTANGLE
   (angle droit en (x, y), un côté de longueur l1 vers « a » degrés, l'autre de longueur l2 à 90° de plus). Pour figureFA. */
function rectPtsFA(x,y,w,h,a=0){ const cx=x+w/2, cy=y+h/2, t=-radFA(a), co=Math.cos(t), si=Math.sin(t);
  return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([px,py])=>[cx+(px-cx)*co-(py-cy)*si, cy+(px-cx)*si+(py-cy)*co]); }
function triRectPtsFA(x,y,l1,l2,a=0){ const t1=radFA(a), t2=radFA(a+90); return [[x,y],[x+l1*Math.cos(t1),y-l1*Math.sin(t1)],[x+l2*Math.cos(t2),y-l2*Math.sin(t2)]]; }

/* UN CERCLE de centre (x, y), tracé au fil de u depuis « depart » degrés (sens inverse des aiguilles) ; coul = remplissage (null = vide) ;
   centre:true = le point du centre (nomCentre = « O »…) ; lueur = halo du trait ; lueurCentre éclaire le centre. */
function cercleFA(c,x,y,r,{coul=null,trait='#1864ab',lw=8,u=1,z=1,depart=90,centre=false,nomCentre=null,lueur=0,lueurCentre=0,taille=44}={}){
  if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(coul&&u>0){ c.fillStyle='rgba(0,0,0,.16)'; c.globalAlpha=Math.min(1,u); c.beginPath(); c.arc(8,9,r,0,7); c.fill(); c.fillStyle=coul; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.globalAlpha=1; }
  const a0=-radFA(depart), a1=a0-2*Math.PI*Math.min(1,Math.max(0,u));
  if(lueur>0&&u>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=lw+20; c.beginPath(); c.arc(0,0,r,a0,a1,true); c.stroke(); }
  if(u>0){ c.strokeStyle=trait; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.arc(0,0,r,a0,a1,true); c.stroke(); }
  if(centre||lueurCentre>0){ halo_FA(c,0,0,lw*3.4,lueurCentre); c.fillStyle=lueurCentre>.5?FA_ROUGE:'#212529'; c.beginPath(); c.arc(0,0,lw*1.05,0,7); c.fill();
    if(nomCentre){ c.font=`900 ${taille}px "Segoe UI"`; c.fillStyle=FA_ROUGE; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nomCentre,-taille*.75,taille*.7); } }
  c.restore(); }

/* LE CODE DE L'ANGLE DROIT : le petit carré dans le coin S, entre les côtés qui vont vers P et vers Q ; t = son côté (px) ;
   u (0 → 1) = il se dessine (trait puis remplissage pâle) ; lueur = halo. */
function codeFA(c,S,P,Q,{t=36,u=1,coul=FA_CODE,lw=5,lueur=0}={}){ if(!(u>0)) return; u=Math.min(1,u);
  const e=(A)=>{ const dx=A[0]-S[0], dy=A[1]-S[1], L=Math.hypot(dx,dy)||1; return [dx/L,dy/L]; }, [ax,ay]=e(P), [bx,by]=e(Q);
  const p1=[S[0]+ax*t,S[1]+ay*t], p2=[S[0]+(ax+bx)*t,S[1]+(ay+by)*t], p3=[S[0]+bx*t,S[1]+by*t];
  halo_FA(c,(S[0]+p2[0])/2,(S[1]+p2[1])/2,t*1.1,lueur);
  c.fillStyle=`rgba(255,201,201,${.75*u})`; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.closePath(); c.fill();
  // le trait se dessine de p1 à p2 puis à p3
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...p1);
  if(u<=.5){ const f=u*2; c.lineTo(p1[0]+(p2[0]-p1[0])*f,p1[1]+(p2[1]-p1[1])*f); }
  else { const f=(u-.5)*2; c.lineTo(...p2); c.lineTo(p2[0]+(p3[0]-p2[0])*f,p2[1]+(p3[1]-p2[1])*f); }
  c.stroke(); }

/* UN ANGLE : deux côtés qui partent du sommet S, vers a1 et a2 degrés, longs de L ; arc (0 → 1) = l'ouverture marquée par un arc coloré
   (rayon r, remplissage pâle) ; u = les côtés poussent depuis le sommet ; lueur = halo de l'ouverture ; sommet:true = point au sommet. */
function angleFA(c,S,a1,a2,{L=260,coul='#212529',lw=10,u=1,arc=0,r=80,coulArc='#f08c00',lueur=0,sommet=true}={}){ if(!(u>0)) return; u=Math.min(1,u);
  const [x,y]=S, t1=-radFA(a1), t2=-radFA(a2);
  let d=t2-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*1.9,t1,t1+d,d<0); c.closePath(); c.fill(); }
  if(arc>0){ const f=Math.min(1,arc); c.fillStyle='rgba(255,192,120,.45)'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,t1,t1+d*f,d<0); c.closePath(); c.fill();
    c.strokeStyle=coulArc; c.lineWidth=6; c.beginPath(); c.arc(x,y,r,t1,t1+d*f,d<0); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(const t of [t1,t2]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(t)*L*u,y+Math.sin(t)*L*u); c.stroke(); }
  if(sommet){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,lw*.9,0,7); c.fill(); } }

/* L'ÉQUERRE (plastique transparent, bords bleus) : le COIN DROIT en (x, y) ; le grand côté (L1) part vers « a » degrés, le petit côté (L2) vers a + 90 × sens
   (sens = 1 : 90° de plus, sens = −1 : 90° de moins). Ex. coin en bas à gauche, côtés vers la droite et vers le haut : a = 0, sens = 1.
   lueurCoin éclaire le coin droit ; graduations le long du grand côté ; z = apparition. */
function equerreFA(c,x,y,{a=0,sens=1,L1=320,L2=210,z=1,lueurCoin=0,coul='rgba(165,216,255,.55)',bord='#1971c2',alpha=1}={}){ if(z<=0) return;
  const k=Math.min(1.08,z), t1=-radFA(a), t2=-radFA(a+90*sens), u1=[Math.cos(t1),Math.sin(t1)], u2=[Math.cos(t2),Math.sin(t2)];
  const P=(s1,s2)=>[x+(u1[0]*s1+u2[0]*s2)*k,y+(u1[1]*s1+u2[1]*s2)*k];
  c.save(); c.globalAlpha=alpha;
  const ext=[P(0,0),P(L1,0),P(0,L2)], m=Math.min(L1,L2)*.2, int=[P(m,m),P(L1-m*2.9,m),P(m,L2-m*2.9)];
  c.beginPath(); c.moveTo(...ext[0]); c.lineTo(...ext[1]); c.lineTo(...ext[2]); c.closePath();
  c.moveTo(...int[0]); c.lineTo(...int[2]); c.lineTo(...int[1]); c.closePath();
  c.fillStyle=coul; c.fill('evenodd'); c.strokeStyle=bord; c.lineWidth=5; c.lineJoin='round'; c.stroke();
  c.strokeStyle='rgba(25,113,194,.8)'; c.lineWidth=2.5;
  for(let s=20;s<L1-30;s+=20){ const l=(s%100===0)?18:10, A=P(s,0), B=P(s,l); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
  if(lueurCoin>0){ halo_FA(c,...P(18,18),46,lueurCoin); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round';
    c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }

/* LE COMPAS : la POINTE en (px, py) (le centre), la MINE à l'écartement e, vers « a » degrés ; h = hauteur de la tête au-dessus (défaut selon e) ;
   lueurPointe / lueurMine éclairent un bout ; etiquettes:true écrit « la pointe » et « la mine » (taille) ; z = apparition. */
function compasFA(c,px,py,e,{a=0,h=null,z=1,lueurPointe=0,lueurMine=0,etiquettes=false,taille=36}={}){ if(z<=0) return;
  const t=-radFA(a), mx=px+Math.cos(t)*e, my=py+Math.sin(t)*e; h=h||Math.max(170,e*.85);
  const tx=(px+mx)/2, ty=Math.min(py,my)-h;   // la tête, au-dessus du milieu
  c.save(); const k=Math.min(1.06,z); c.translate(tx,ty); c.scale(k,k); c.translate(-tx,-ty);
  c.lineCap='round';
  // branche de la pointe (métal)
  c.strokeStyle='#495057'; c.lineWidth=14; c.beginPath(); c.moveTo(tx,ty); c.lineTo(px+(tx-px)*.12,py+(ty-py)*.12); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(px+(tx-px)*.12,py+(ty-py)*.12); c.lineTo(px,py); c.stroke();
  // branche de la mine (crayon jaune + mine)
  c.strokeStyle='#495057'; c.lineWidth=14; c.beginPath(); c.moveTo(tx,ty); c.lineTo(mx+(tx-mx)*.32,my+(ty-my)*.32); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=16; c.beginPath(); c.moveTo(mx+(tx-mx)*.32,my+(ty-my)*.32); c.lineTo(mx+(tx-mx)*.1,my+(ty-my)*.1); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(mx+(tx-mx)*.1,my+(ty-my)*.1); c.lineTo(mx,my); c.stroke();
  // la tête
  c.fillStyle='#343a40'; c.beginPath(); c.arc(tx,ty,15,0,7); c.fill(); c.fillStyle='#868e96'; c.fillRect(tx-6,ty-44,12,32);
  halo_FA(c,px,py,26,lueurPointe); halo_FA(c,mx,my,26,lueurMine);
  if(etiquettes){ c.font=`800 ${taille}px "Segoe UI"`; c.textBaseline='top'; c.fillStyle=FA_ROUGE;
    const g=px<mx; c.textAlign=g?'right':'left'; c.fillText('la pointe',px+(g?-14:14),py+10); c.textAlign=g?'left':'right'; c.fillText('la mine',mx+(g?14:-14),my+10); }
  c.restore(); return {mx,my,tx,ty}; }

/* UNE MESURE ÉCRITE le long d'un côté (« 3 m », « 4 carreaux »…) : au milieu de (x1, y1)–(x2, y2), décalée de « dec » px vers la GAUCHE du sens 1 → 2
   (pour un côté tracé de gauche à droite : au-dessus ; dec négatif : en dessous). vis (0 → 1) = apparition ; lueur = halo ; ⚠ espace insécable dans « 3 m ». */
function coteFA(c,x1,y1,x2,y2,txt,{dec=46,taille=42,coul='#212529',fond='rgba(255,255,255,.9)',vis=1,lueur=0}={}){ if(!(vis>0)) return;
  const L=Math.hypot(x2-x1,y2-y1)||1, nx=(y2-y1)/L, ny=-(x2-x1)/L, x=(x1+x2)/2+nx*dec, y=(y1+y2)/2+ny*dec, s=Math.min(1.12,vis)*(1+.15*Math.min(1,lueur));
  c.save(); c.translate(x,y); c.scale(s,s); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  const w=c.measureText(txt).width+taille*.6; halo_FA(c,0,0,w*.62,lueur);
  c.fillStyle=fond; c.beginPath(); c.roundRect(-w/2,-taille*.62,w,taille*1.24,taille*.3); c.fill();
  c.fillStyle=lueur>.5?FA_ROUGE:coul; c.fillText(txt,0,taille*.04); c.restore(); }

/* UNE MARQUE dessinée (pas d'émoji) : ok = true → ✓ vert, false → ✗ rouge ; s = taille ; u = tracé. */
function marqueFA(c,x,y,ok,{s=60,u=1,lw=12}={}){ if(!(u>0)) return; u=Math.min(1,u); c.lineCap='round'; c.lineJoin='round'; c.lineWidth=lw;
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.arc(x,y,s*.75,0,7); c.fill();
  if(ok){ c.strokeStyle='#2f9e44'; const A=[x-s*.38,y+s*.02], B=[x-s*.1,y+s*.3], C=[x+s*.42,y-s*.32]; c.beginPath(); c.moveTo(...A);
    if(u<.4){ const f=u/.4; c.lineTo(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f); } else { const f=(u-.4)/.6; c.lineTo(...B); c.lineTo(B[0]+(C[0]-B[0])*f,B[1]+(C[1]-B[1])*f); } c.stroke(); }
  else { c.strokeStyle='#e03131'; const d=s*.32; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x-d+2*d*Math.min(1,u*2),y-d+2*d*Math.min(1,u*2)); c.stroke();
    if(u>.5){ const f=(u-.5)*2; c.beginPath(); c.moveTo(x+d,y-d); c.lineTo(x+d-2*d*f,y-d+2*d*f); c.stroke(); } } }
