/* Dessins communs aux films Ti Margo « margo-do-ce1 » (durées + ordinaux du CE1, lot 4 de la fin du CE1, 03/12/2026).
   Relu en dernier, après margo-dessins-ce1-mesures.js (etiquetteME, regleME, repereME restent disponibles).
   ⛔ Une seule session écrit ici : la mère de la série. Un dessin qui manque à un film : fonction LOCALE dans le film.
   Règles (SCRIPTS-ti-margo-ce1-durees-ordinaux.md) : heures pile, demies et quarts SEULEMENT ; « 3 h 30 », « 30 min », « 1 h 15 min » ;
   rangs « 1ᵉʳ », « 2ᵉ » avec l'exposant dessiné (rangDO) ; code couleur du coach : petite aiguille BLEUE, grande aiguille ROUGE.
   z = zoom d'apparition (0 → rien) ; lueur 0 → 1. Espaces insécables entre un nombre et son unité : à mettre dans le texte (« 3 h 30 »). */

const DO_H='#1c7ed6', DO_M='#e03131', DO_JAUNE='#ffd43b';

/* L'HORLOGE À AIGUILLES (fond clair) : centre (x, y), rayon r.
   L'heure : {h, m} (la petite aiguille AVANCE avec les minutes : à 3 h 45 elle est presque sur le 4),
   ou les aiguilles en « nombres du cadran » : {nh, nm} (12 = en haut, 4.5 = entre le 4 et le 5) — pour les aiguilles échangées, une pendule fausse…
   nombres : 'tous' (1 à 12), 'quarts' (12, 3, 6, 9) ou 'aucun' ; lueur = {h, m} : une aiguille qui brille ; vis = {h, m} : l'aiguille pousse depuis
   le centre (0 → 1 ; 0 = absente) ; nb = {n: 0→1} : le nombre n du cadran brille ; secteur = {de, a, u, coul} en MINUTES (0 → 60) :
   la part du cadran balayée par la grande aiguille se colore (u 0→1 la remplit dans le sens des aiguilles) — demi-tour, quart d'heure ;
   traits : les 60 petits traits des minutes (true), traitsLueur(i) → 0..1 fait briller le trait i ; coque / fond : couleurs du boîtier et du cadran. */
function horlogeDO(c,x,y,r,{h=null,m=0,nh=null,nm=null,z=1,nombres='tous',lueur={},vis={},nb={},secteur=null,traits=true,traitsLueur=null,coque='#8d5524',fond='#fffdf5'}={}){
  if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(h!==null){ const tot=h*60+m; nh=(tot/60)%12; nm=(tot%60)/5; }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.arc(r*.06,r*.08,r*1.1,0,7); c.fill();
  c.fillStyle=coque; c.beginPath(); c.arc(0,0,r*1.1,0,7); c.fill();
  c.fillStyle=fond; c.strokeStyle='#495057'; c.lineWidth=Math.max(3,r*.025); c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  if(secteur&&(secteur.u??1)>0){ const a0=(secteur.de/60)*2*Math.PI-Math.PI/2, a1=a0+((secteur.a-secteur.de)/60)*2*Math.PI*Math.min(1,secteur.u??1);
    c.fillStyle=secteur.coul||'rgba(255,212,59,.6)'; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*.93,a0,a1); c.closePath(); c.fill(); }
  c.lineCap='round';
  for(let j=0;j<60;j++){ const a=j/60*2*Math.PI, gros=j%5===0; if(!gros&&!traits) continue;
    const l=gros?r*.12:r*.05, lu=traitsLueur?Math.min(1,traitsLueur(j)||0):0;
    c.strokeStyle=lu>0?`rgba(240,140,0,${.4+.6*lu})`:'#343a40'; c.lineWidth=(gros?r*.03:r*.012)*(1+lu);
    c.beginPath(); c.moveTo(Math.sin(a)*(r*.95-l),-Math.cos(a)*(r*.95-l)); c.lineTo(Math.sin(a)*r*.95,-Math.cos(a)*r*.95); c.stroke(); }
  if(nombres!=='aucun'){ const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11];
    c.font=`800 ${Math.round(r*(nombres==='quarts'?.26:.2))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
    for(const n of nums){ const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, l=Math.min(1,nb[n]||0);
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.85*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill(); }
      c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(String(n),px,py+r*.01); } }
  const aig=(nbre,l,lw,coul,lu,v)=>{ if(v<=0||nbre===null) return; const a=(nbre%12)/12*2*Math.PI, L=l*Math.min(1,v);
    if(lu>0){ c.save(); c.globalAlpha=.55*Math.min(1,lu); c.strokeStyle=DO_JAUNE; c.lineWidth=lw*2.6; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
    c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*lw*.8,Math.cos(a)*lw*.8); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); };
  aig(nh,r*.5,r*.1,DO_H,lueur.h||0,vis.h??1);
  aig(nm,r*.82,r*.05,DO_M,lueur.m||0,vis.m??1);
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill();
  /* 25/12 : TOUS les nombres repassent DEVANT les aiguilles, SANS liseré (un liseré masquait le bout de la grande aiguille,
     qui paraissait alors à peine plus longue que la petite) : la grande aiguille garde ses 0,82 r et ne coupe plus le « 12 » */
  if(nombres!=='aucun'){ const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11];
    c.font=`800 ${Math.round(r*(nombres==='quarts'?.26:.2))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
    for(const n of nums){ if(Math.min(1,nb[n]||0)>.05) continue; const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72;
      c.fillStyle='#212529'; c.fillText(String(n),px,py+r*.01); } }
  /* un nombre qui brille : son CHIFFRE seul passe DEVANT les aiguilles ; son rond jaune reste DERRIÈRE (dessiné plus haut),
     sinon il cachait le bout de la grande aiguille (vue jusqu'à 0,57 r seulement) : correctif du 25/12 soir */
  if(nombres!=='aucun') for(const n in nb){ const l=Math.min(1,nb[n]||0); if(l<=.05) continue; const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72;
    c.fillStyle='#c92a2a'; c.font=`800 ${Math.round(r*(nombres==='quarts'?.26:.2))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),px,py+r*.01); }
  c.restore(); }
/* La place du nombre n sur le cadran de horlogeDO(x, y, r) : pour l'entourer ou y poser une flèche */
const placeNombreDO=(x,y,r,n)=>{ const t=(n%12)/12*2*Math.PI; return [x+Math.sin(t)*r*.72,y-Math.cos(t)*r*.72]; };

/* LA FRISE DU TEMPS : un trait de x1 à x2 à la hauteur y, qui se trace (u 0 → 1).
   marques = [{x, txt, z, lueur}] : un petit trait vertical et son heure écrite DESSOUS (« 14 h 30 ») ;
   bonds = [{a, b, txt, u, coul}] : un arc de a à b au-dessus du trait, qui se trace (u), et sa durée écrite au-dessus (« 30 min »).
   taille = hauteur du texte ; coul = couleur du trait. */
function friseDO(c,x1,x2,y,{marques=[],bonds=[],u=1,taille=44,coul='#343a40'}={}){ if(u<=0) return;
  c.save(); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*Math.min(1,u),y); c.stroke();
  c.fillStyle=coul; c.beginPath(); const xf=x1+(x2-x1)*Math.min(1,u); c.moveTo(xf+18,y); c.lineTo(xf-4,y-13); c.lineTo(xf-4,y+13); c.closePath(); c.fill();
  c.textAlign='center'; c.textBaseline='top';
  for(const mq of marques){ const zz=mq.z??1; if(zz<=0) continue; const l=Math.min(1,mq.lueur||0);
    c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.moveTo(mq.x,y-20); c.lineTo(mq.x,y+20); c.stroke();
    c.save(); c.translate(mq.x,y+30); const s=Math.min(1.15,zz)*(1+.15*l); c.scale(s,s);
    c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(mq.txt).width;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*l})`; c.beginPath(); c.roundRect(-w/2-12,-6,w+24,taille*1.25,12); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(mq.txt,0,0); c.restore(); }
  for(const bd of bonds){ const v=Math.min(1,bd.u??1); if(v<=0) continue; const cx=(bd.a+bd.b)/2, rx=Math.abs(bd.b-bd.a)/2, ry=Math.min(110,rx*.55);
    c.strokeStyle=bd.coul||'#f08c00'; c.lineWidth=7; c.beginPath(); c.ellipse(cx,y-10,rx,ry,0,Math.PI,Math.PI+Math.PI*v); c.stroke();
    if(v>=1){ const ex=bd.b, ey=y-10; c.fillStyle=bd.coul||'#f08c00'; c.beginPath(); c.moveTo(ex,ey+4); c.lineTo(ex-14,ey-16); c.lineTo(ex+10,ey-18); c.closePath(); c.fill(); }
    if(bd.txt&&v>.5){ c.globalAlpha=Math.min(1,(v-.5)*2); c.font=`800 ${Math.round(taille*.95)}px "Segoe UI"`; c.textBaseline='bottom';
      c.fillStyle=bd.coul||'#e8590c'; c.fillText(bd.txt,cx,y-10-ry-8); c.globalAlpha=1; c.textBaseline='top'; } }
  c.restore(); }

/* LE CALENDRIER (une page) : coin haut-gauche (x, y), largeur w ; titre (« mai ») sur la reliure ;
   noms = les jours en tête de colonne (défaut lun … dim) ; debut = colonne du 1er du mois (0 = lundi) ; n = nombre de jours ;
   lueurs = {jour: 0→1} : une case qui s'éclaire en jaune ; entoure = {jour: 0→1} : un cercle rouge qui se trace ; dessins = {jour: (c, cx, cy, s)} ;
   z = zoom ; renvoie la fonction case(jour) → [cx, cy, taille] pour poser une flèche ou un dessin. */
function calendrierDO(c,x,y,w,{titre='',noms=['lun','mar','mer','jeu','ven','sam','dim'],debut=0,n=31,lueurs={},entoure={},dessins={},z=1}={}){
  const cw=w/7, rangs=Math.ceil((debut+n)/7), hT=cw*.95, hN=cw*.55, H=hT+hN+rangs*cw*.82;
  const caseDe=j=>{ const p=debut+j-1; return [x+(p%7)*cw+cw/2, y+hT+hN+Math.floor(p/7)*cw*.82+cw*.41, cw]; };
  if(z<=0) return caseDe; const k=Math.min(1.1,z), cx0=x+w/2, cy0=y+H/2; c.save(); c.translate(cx0,cy0); c.scale(k,k); c.translate(-cx0,-cy0);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x+8,y+10,w,H,14); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,H,14); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x,y,w,hT,[14,14,0,0]); c.fill();
  c.fillStyle='#fff'; c.font=`800 ${Math.round(hT*.55)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(titre,x+w/2,y+hT*.55);
  for(let i=0;i<4;i++){ const ax=x+w*(.2+.2*i); c.fillStyle='#495057'; c.beginPath(); c.roundRect(ax-6,y-16,12,30,6); c.fill(); }
  c.font=`700 ${Math.round(hN*.5)}px "Segoe UI"`; c.fillStyle='#495057';
  noms.forEach((nm,i)=>c.fillText(nm,x+i*cw+cw/2,y+hT+hN*.5));
  for(let j=1;j<=n;j++){ const [px,py]=caseDe(j), l=Math.min(1,lueurs[j]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.8*l})`; c.beginPath(); c.roundRect(px-cw*.44,py-cw*.38,cw*.88,cw*.76,10); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(cw*.36)}px "Segoe UI"`; c.fillText(String(j),px,py+2);
    if(dessins[j]) dessins[j](c,px,py,cw);
    const e=Math.min(1,entoure[j]||0); if(e>0){ c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.ellipse(px,py,cw*.42,cw*.36,0,-Math.PI/2,-Math.PI/2+2*Math.PI*e); c.stroke(); } }
  c.restore(); return caseDe; }

/* LA SEMAINE : sept cases côte à côte, de x à x + w, hauteur h, centrées sur y ; noms complets écrits dans les cases.
   vis(i) → 0..1 : la case i paraît (zoom) ; lueurs = {i: 0→1} ; entoure = {i: 0→1} ; dessins = {i: (c, cx, cy, cw)} ;
   sous = {i: texte} écrit sous la case (« 1 », « demain ») ; renvoie la fonction place(i) → [cx, cy, cw]. */
function semaineDO(c,x,y,w,h,{noms=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'],vis=null,lueurs={},entoure={},dessins={},sous={},taille=null}={}){
  const cw=w/noms.length, place=i=>[x+i*cw+cw/2,y,cw], t=taille||Math.min(h*.28,cw*.2);
  noms.forEach((nm,i)=>{ const v=vis?vis(i):1; if(v<=0) return; const [px]=place(i), l=Math.min(1,lueurs[i]||0), we=i>=5;
    c.save(); c.translate(px,y); const s=Math.min(1.1,v); c.scale(s,s);
    c.fillStyle=l>0?`rgba(255,212,59,${.35+.6*l})`:(we?'#e7f5ff':'#fff'); c.strokeStyle='#868e96'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-cw*.46,-h/2,cw*.92,h,14); c.fill(); c.stroke();
    c.font=`800 ${Math.round(t)}px "Segoe UI"`; const tf=Math.min(t,t*cw*.82/Math.max(1,c.measureText(nm).width));
    c.fillStyle='#212529'; c.font=`800 ${Math.round(tf)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nm,0,-h*.3);
    if(dessins[i]) dessins[i](c,0,h*.12,cw);
    if(sous[i]){ c.fillStyle='#c92a2a'; c.font=`800 ${Math.round(t*1.25)}px "Segoe UI"`; c.fillText(sous[i],0,h/2+t*1.6); }
    const e=Math.min(1,entoure[i]||0); if(e>0){ c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.ellipse(0,0,cw*.5,h*.56,0,-Math.PI/2,-Math.PI/2+2*Math.PI*e); c.stroke(); }
    c.restore(); });
  return place; }

/* UN RANG ÉCRIT AVEC SON EXPOSANT : « 1ᵉʳ », « 1ʳᵉ » (fem), « 5ᵉ » — le nombre, puis « er » / « re » / « e » en petit et en haut.
   Centré en (x, y), hauteur du nombre taille ; suite = texte ajouté après, à taille normale (« étage », « : premier ») ;
   carton = true : posé sur un carton arrondi (comme etiquetteME) ; renvoie la demi-largeur. */
function rangDO(c,n,x,y,taille=70,{fem=false,suite='',coul='#212529',z=1,lueur=0,carton=false,fond='#fff9db',bord='#868e96'}={}){ if(z<=0) return 0;
  const k=Math.min(1.15,z), t=taille*k, ex=n===1?(fem?'re':'er'):'e', nb=String(n);
  c.save(); c.textBaseline='alphabetic';
  c.font=`800 ${Math.round(t)}px "Segoe UI"`; const w1=c.measureText(nb).width;
  c.font=`800 ${Math.round(t*.55)}px "Segoe UI"`; const w2=c.measureText(ex).width+t*.04;
  c.font=`800 ${Math.round(t)}px "Segoe UI"`; const w3=suite?c.measureText(' '+suite).width:0;
  const W=w1+w2+w3, x0=x-W/2, base=y+t*.36;
  if(carton||lueur>0){ const pw=W+t*.8, ph=t*1.45;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-pw/2-14,y-ph/2-14,pw+28,ph+28,t*.4); c.fill(); }
    if(carton){ c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-pw/2,y-ph/2,pw,ph,t*.28); c.fill(); c.stroke(); } }
  c.fillStyle=coul; c.textAlign='left';
  c.font=`800 ${Math.round(t)}px "Segoe UI"`; c.fillText(nb,x0,base);
  c.font=`800 ${Math.round(t*.55)}px "Segoe UI"`; c.fillText(ex,x0+w1+t*.03,base-t*.42);
  if(suite){ c.font=`800 ${Math.round(t)}px "Segoe UI"`; c.fillText(' '+suite,x0+w1+w2,base); }
  c.restore(); return (carton?W+t*.8:W)/2; }
