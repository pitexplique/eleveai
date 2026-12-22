/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 97 : « Les dessins géants de l'artiste des plages » (micro figure_construire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-construire-figure-paysage.json.
   Maya, artiste des plages (chapeau de paille, râteau), trace des figures géantes dans le sable ; un bernard-l'ermite change de coquillage ; un petit avion passe.
   Croquis dans le carnet (4 m, angles droits codés) ; cercle : piquet au centre, corde de 6 m = le rayon, Maya (vue du ciel) tourne ; carré de 4 m : un côté, une équerre à chaque bout, les deux côtés, on ferme.
   Q1 : un cercle de 3 m de rayon → C (un piquet et une corde). Q2 : angle droit, 4 m et 5 m, on relie → B (un triangle rectangle).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi97P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi97P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisFi97P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const radFi97P=d=>d*Math.PI/180, lisseFi97P=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* Le SABLE mouillé de la plage, plein cadre, avec des rides */
function sableFi97P(c,y0=-60){ c.fillStyle='#e9c98a'; c.fillRect(-140,y0,1340,880); c.strokeStyle='rgba(176,136,80,.28)'; c.lineWidth=4; c.lineCap='round';
  for(let i=0;i<14;i++){ const y=y0+50+i*62; c.beginPath(); c.moveTo(-140,y); for(let x=-140;x<=1200;x+=80) c.quadraticCurveTo(x+40,y+(i%2?10:-10),x+80,y); c.stroke(); } }
/* Un SILLON tracé au râteau dans le sable (un chemin déjà commencé par la fonction f) */
function sillonFi97P(c,f,lw=12){ c.save(); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#a87a3e'; c.lineWidth=lw; c.beginPath(); f(); c.stroke(); c.strokeStyle='rgba(255,244,214,.75)'; c.lineWidth=3; c.translate(-3,-4); c.beginPath(); f(); c.stroke(); c.restore(); }
/* La MER au fond (vue de côté) : de y0 à y1, vaguelettes */
function merFi97P(c,T,y0,y1){ c.fillStyle='#4dabf7'; c.fillRect(-140,y0,1340,y1-y0); c.fillStyle='#e7f5ff'; c.beginPath(); c.moveTo(-140,y1); for(let x=-140;x<=1200;x+=60) c.quadraticCurveTo(x+30,y1+14+6*Math.sin(T*2+x),x+60,y1); c.lineTo(1200,y1-8); c.lineTo(-140,y1-8); c.closePath(); c.fill();
  c.strokeStyle='#d0ebff'; c.lineWidth=4; for(let l=0;l<2;l++) for(let i=0;i<8;i++){ const x=-140+((i*180+l*90+T*30)%1340), yy=y0+22+l*34; c.beginPath(); c.moveTo(x-20,yy); c.quadraticCurveTo(x,yy-9,x+20,yy); c.stroke(); } }
/* Le petit AVION de tourisme, de profil, vers la gauche */
function avionFi97P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-90,0); c.quadraticCurveTo(-80,-20,-40,-20); c.lineTo(70,-14); c.lineTo(100,-44); c.lineTo(112,-44); c.lineTo(104,-6); c.lineTo(90,6); c.lineTo(-60,12); c.quadraticCurveTo(-88,10,-90,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-20,-4); c.lineTo(50,-4); c.lineTo(46,4); c.lineTo(-20,6); c.closePath(); c.fill(); c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(-56,-14); c.lineTo(-36,-18); c.lineTo(-30,-4); c.lineTo(-58,-4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-20,44,7,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-94,-18); c.lineTo(-94,18); c.stroke(); c.restore(); }
/* MAYA, artiste des plages, de côté : t-shirt orange, short bleu, pieds nus, chapeau de paille ; rateau = 'sable' (le râteau posé au sol, à droite) ou 'droit' (tenu debout) */
function mayaFi97P(c,T,x,yBas,s,{rateau='sable',salut=false}={}){ const v=Math.sin(T*7)*14;
  const brasD=salut?[[100,-360],[128+v,-452]]:rateau==='droit'?[[96,-300],[118,-250]]:[[100,-300],[136,-226]];
  persoFi97P(c,x,yBas,s,{haut:'#f76707',bas:'#1c7ed6',peau:'#e0ac69',cheveux:'#3b2314',coupe:'long',bottes:'#e0ac69',brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  /* le chapeau de paille, ruban rouge */
  c.fillStyle='#f2d38c'; c.strokeStyle='#a87a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-494,86,16,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-44,-496); c.quadraticCurveTo(-40,-548,0,-550); c.quadraticCurveTo(40,-548,44,-496); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-43,-512,86,12);
  if(!salut){ /* le râteau : manche de bois, tête à dents */
    const H=brasD[1], B=rateau==='droit'?[H[0]+4,-8]:[H[0]+190,-14];
    c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.moveTo(...(rateau==='droit'?[H[0]+4,-560]:H)); c.lineTo(...B); c.stroke();
    const d=rateau==='droit'?[1,0]:[0,1]; c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath();
    if(rateau==='droit'){ c.moveTo(B[0]-46,-560); c.lineTo(B[0]+46,-560); c.stroke(); c.lineWidth=6; for(let k=-40;k<=40;k+=16){ c.beginPath(); c.moveTo(B[0]+k,-560); c.lineTo(B[0]+k,-530); c.stroke(); } }
    else { c.moveTo(B[0]-6,B[1]-40); c.lineTo(B[0]+6,B[1]+8); c.stroke(); c.lineWidth=6; for(let k=-36;k<=8;k+=11){ c.beginPath(); c.moveTo(B[0],B[1]+k); c.lineTo(B[0]+24,B[1]+k+6); c.stroke(); } } }
  c.restore(); }
/* MAYA VUE DU CIEL (sur le dessin à l'échelle) : ses mains en (x, y) tiennent la corde ; dir = direction (radians, écran) vers l'extérieur ; s */
function mayaCielFi97P(c,x,y,dir,s=1){ const ux=Math.cos(dir), uy=Math.sin(dir), cx=x+ux*34*s, cy=y+uy*34*s; c.save(); c.lineCap='round';
  for(const sg of [-1,1]){ const ex=cx-uy*sg*26*s, ey=cy+ux*sg*26*s; c.strokeStyle='#e0ac69'; c.lineWidth=11*s; c.beginPath(); c.moveTo(ex,ey); c.lineTo(x-uy*sg*6*s,y+ux*sg*6*s); c.stroke(); }
  c.translate(cx,cy); c.rotate(dir); c.fillStyle='#f76707'; c.strokeStyle='#a33a00'; c.lineWidth=3; c.beginPath(); c.ellipse(4*s,0,17*s,30*s,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f2d38c'; c.strokeStyle='#a87a3e'; c.beginPath(); c.arc(8*s,0,24*s,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(8*s,0,14*s,0,7); c.fill(); c.fillStyle='#f2d38c'; c.beginPath(); c.arc(8*s,0,11*s,0,7); c.fill(); c.restore();
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(x,y,7*s,0,7); c.fill(); }
/* Le PIQUET planté (vu d'en haut : la tête ronde du piquet et son ombre) */
function piquetFi97P(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(10,8,22,14,0,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.arc(0,0,20,0,7); c.fill(); c.stroke(); c.strokeStyle='#c08a4e'; c.lineWidth=3; c.beginPath(); c.arc(0,0,11,0,7); c.stroke(); c.restore(); }
/* La CORDE tendue de A à B (torsadée) ; lueur = halo orange */
function cordeFi97P(c,A,B,lueur=0){ c.save(); c.lineCap='round'; if(lueur>0){ c.strokeStyle=`rgba(255,146,43,${.45*Math.min(1,lueur)})`; c.lineWidth=30; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
  c.strokeStyle='#c99a52'; c.lineWidth=9; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.strokeStyle='#7a5320'; c.lineWidth=3; c.setLineDash([7,9]); c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.restore(); }
/* Le PIQUET vu de côté (pour la question) : (x, yBas) la pointe, h */
function piquetCoteFi97P(c,x,yBas,h){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.moveTo(x-16,yBas-h); c.lineTo(x+16,yBas-h); c.lineTo(x+16,yBas-30); c.lineTo(x,yBas); c.lineTo(x-16,yBas-30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#a0612b'; c.beginPath(); c.ellipse(x,yBas-h,16,6,0,0,7); c.fill(); c.stroke(); }
/* La longue PLANCHE droite : de x0 à x1, dessus en y */
function plancheFi97P(c,x0,x1,y,z=1){ if(z<=0) return; const k=Math.min(1.06,z), m=(x0+x1)/2; c.save(); c.translate(m,y+16); c.scale(k,k); c.translate(-m,-y-16);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,34,5); c.fill(); c.stroke(); c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=2.5;
  for(const [a,b] of [[8,.3],[18,.6],[26,.45]]){ c.beginPath(); c.moveTo(x0+10,y+a); c.quadraticCurveTo(x0+(x1-x0)*b,y+a-4,x1-10,y+a); c.stroke(); } c.restore(); }
/* Le CARNET de croquis ouvert : (x, y) le coin haut gauche, w × h, spirale en haut */
function carnetFi97P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,14); c.fill(); c.fillStyle='#fffdf5'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=2; for(let yy=y+70;yy<y+h-10;yy+=38){ c.beginPath(); c.moveTo(x+16,yy); c.lineTo(x+w-16,yy); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=5; for(let xx=x+30;xx<x+w-20;xx+=36){ c.beginPath(); c.ellipse(xx,y,7,16,0,0,7); c.stroke(); } }
/* Un trait À MAIN LEVÉE (un peu tremblé) de A à B, crayon gris */
function mainLeveeFi97P(c,A,B,u=1,coul='#343a40'){ if(!(u>0)) return; u=Math.min(1,u); const n=12; c.save(); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...A);
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), nx=-dy/L, ny=dx/L; for(let i=1;i<=n*u;i++){ const f=i/n, w=Math.sin(i*2.3)*3; c.lineTo(A[0]+dx*f+nx*w,A[1]+dy*f+ny*w); } c.stroke(); c.restore(); }
/* Le BERNARD-L'ERMITE de profil : (x, yBas), s ; coq = 0 (dans le vieux coquillage, à gauche) → 1 (dans le nouveau, à droite) ; le vieux reste vide */
function coquillageFi97P(c,x,yBas,s,coul,ray){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle=coul; c.strokeStyle=ray; c.lineWidth=3; c.beginPath(); c.moveTo(-44,0); c.quadraticCurveTo(-50,-60,-4,-66); c.quadraticCurveTo(40,-62,40,-24); c.quadraticCurveTo(38,0,10,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(-6,-34,22,0,6); c.stroke(); c.beginPath(); c.arc(-4,-34,11,0,6); c.stroke(); c.restore(); }
function bernardFi97P(c,T,x,yBas,s,coq){ const g=lisseFi97P(coq), xc=x+g*120*s, enMarche=coq>0&&coq<1;
  coquillageFi97P(c,x,yBas,s*.9,'#ced4da','#868e96'); coquillageFi97P(c,x+120*s,yBas,s*1.15,'#ffc9c9','#e8590c');
  c.save(); c.translate(xc,yBas); c.scale(s,s); c.lineCap='round'; const R='#e03131', RF='#a61e1e';
  if(enMarche){ c.fillStyle='#ffa8a8'; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.moveTo(10,-30); c.quadraticCurveTo(-40,-40,-30,-12); c.quadraticCurveTo(-18,4,10,-10); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle=RF; c.lineWidth=6; for(const k of [0,12,24]){ c.beginPath(); c.moveTo(22+k*.3,-18); c.lineTo(34+k,-2); c.stroke(); }
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.ellipse(30,-26,22,15,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(62,-30,18,12,-.3,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(72,-36); c.lineTo(86,-44); c.lineTo(80,-30); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=RF; c.lineWidth=4; for(const k of [0,10]){ c.beginPath(); c.moveTo(38+k,-38); c.lineTo(40+k*1.4,-60); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(40+k*1.4,-62,5,0,7); c.fill(); }
  c.restore(); }
/* Le CARRÉ de l'ardoise (côté 360, coins A en bas à gauche, B, C, D) */
const QAFi97P=[340,610], QBFi97P=[700,610], QCFi97P=[700,250], QDFi97P=[340,250];
const segUFi97P=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];

FILMS['construire-figure']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.515, '01-croquis':8.92, '02-cercle':10.04, '03-carre':10.065, '04-question':17.86, '04b-reponse':13.025, '05-question':24.11, '05b-reponse':14.97, '06-appris':12.045, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['construire-figure'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:54px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Maya')-.08, tDe=m0('dessine'), tSes=m0('Ses'), tAv=m0('avion'), tMer=m0('mer'), tMa=m0('marée'), tAl=m0('Alors');
  const uCr=m1('croquis'), uLo=m1('longueurs'), uAn=m1('angles'), uDr=m1('droits'), uCo=m1('construire');
  const vPi=m2('piquet'), vCe=m2('centre'), vCo=m2('corde'), vSi=m2('six'), vTo=m2('tourne'), vCo2=m2('corde',2), vRa=m2('rayon');
  const wCa=m3('carré'), wQu=m3('quatre'), wCo=m3('côté'), wAn=m3('angle'), wDr=m3('droit'), wBo=m3('bout'), wMe=m3('mesure'), wQu2=m3('quatre',2), wFe=m3('ferme');
  const aCe=mq1('cercle'), aTr=mq1('trois'), aEq=mq1('équerre'), aPl=mq1('planche'), aCo=mq1('corde');
  const bPi=mr1('piquet'), bCe=mr1('centre'), bCo=mr1('corde'), bTr=mr1('trois'), bTo=mr1('tourner'), bEq=mr1("L'équerre"), bAn=mr1('angles'), bDr=mr1('droits'), bPl=mr1('planche'), bLi=mr1('lignes'), bDt=mr1('droites');
  const cTr=mq2('Trace'), cQu=mq2('quatre'), cCi=mq2('cinq'), cRe=mq2('Relie'), cQe=mq2('Quelle');
  const dTr=mr2('Trois'), dCo=mr2('côtés'), dAn=mr2('angle'), dTi=mr2('triangle'), dEq=mr2('équilatéral'), dQu=mr2('quatre'), dCi=mr2('cinq'), dDi=mr2('différents'), dRe=mr2('rectangle',2), dTr2=mr2('trois',2);
  const tA1=mA('Je'), tA2=mA('Je',2), tA3=mA('Et'), rep1=mr1('Réponse')-.12, rep2=mr2('Réponse')-.12;
  /* la corde qui tourne : angle (radians écran, 0 = vers la droite, négatif = vers le haut), de 0 à −2π en d secondes */
  const tour=(T,t0,d)=>T<t0?0:-2*Math.PI*lisseFi97P((T-t0)/d);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'construire une figure',520,60,58,ORANGE);
      apprisFi97P(c,T,1,-30,180,['un croquis avec les mesures'],tA1,{taille:60,coul:'#74c0fc'});
      apprisFi97P(c,T,2,-30,340,['le bon outil :','l’équerre, le compas'],tA2,{taille:60});
      apprisFi97P(c,T,3,-30,540,['une étape à la fois,','puis je vérifie'],tA3,{taille:60,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* le triangle se trace : angle droit, 4 m, 5 m, on relie */
      const S=[60,480], H=[340,480], V=[60,130], u1=(T-rep2-.1)/.6;
      if(u1>0){ const u=Math.min(1,u1); c.save(); c.strokeStyle=CRAIE.blanc; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(...segUFi97P(S,V,u)); c.lineTo(...S); c.lineTo(...segUFi97P(S,H,u)); c.stroke(); c.restore(); }
      if(T>=rep2+.6) codeFA(c,S,H,V,{t:36,u:(T-rep2-.6)/.4,lueur:T>=dAn?Math.min(1,(T-dAn)/.4):0});
      if(T>=rep2+.9){ c.fillStyle='#ffd43b'; for(const P of [H,V]){ c.beginPath(); c.arc(...P,11,0,7); c.fill(); } }
      coteFA(c,...H,...S,`4${NBSP}m`,{dec:44,taille:44,vis:zoom(T,rep2+.9,.35)}); coteFA(c,...S,...V,`5${NBSP}m`,{dec:58,taille:44,vis:zoom(T,rep2+.9,.35)});
      if(T>=dTr){ const u=Math.min(1,(T-dTr)/.6); c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(...V); c.lineTo(...segUFi97P(V,H,u)); c.stroke(); c.restore(); }
      if(T>=dCo){ const P=[[200,436],[104,300],[230,280]]; P.forEach((p,i)=>{ const t=dCo+i*.22; if(T>=t){ const z=Math.min(1.1,zoom(T,t,.3)); c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(p[0],p[1],26*z,0,7); c.fill(); ecrire(c,String(i+1),p[0],p[1]+2,36*z,'#c92a2a'); } }); }
      et(c,T,dTi,'triangle rectangle',250,62,48,VERT,1);
      piegeTA(c,T,'A',-54,600,[`4 et 5${NBSP}: différents`],dEq,dCi,dDi+.3,{taille:48});
      piegeTA(c,T,'C',-54,688,[`3 côtés, pas 4`],dRe,dTr2,dTr2+.4,{taille:48}); }
    else if(T>=q2){ /* le programme de construction, sans dessin */
      const L=[[cTr,'Trace un angle droit.',100,'#f8f9fa'],[cQu,`Un point à 4${NBSP}m`,190,'#ffd43b'],[cQu,'sur un côté,',248,'#ffd43b'],[cCi,`un autre à 5${NBSP}m`,328,'#74c0fc'],[cCi,'sur l’autre côté.',386,'#74c0fc'],[cRe,'Relie ces deux points.',466,'#f8f9fa']];
      for(const [t,s,y,coul] of L) if(T>=t) ecrire(c,s,-70,y,46*Math.min(1,zoom(T,t,.35)),coul,'left');
      et(c,T,cQe,`la figure${NBSP}: ?`,140,590,54,ORANGE); mayaFi97P(c,T,428,715,.38,{rateau:'droit'}); }
    else if(T>=rep1){ /* le piquet, la corde de 3 m, elle tourne */
      c.save(); c.beginPath(); c.roundRect(-85,110,520,440,30); c.clip(); sableFi97P(c); c.restore(); const O=[190,320], R=180, a=tour(T,bTo,2.2), P=[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)];
      if(T>=bTo) sillonFi97P(c,()=>c.arc(...O,R,0,a,true));
      if(T>=bCo){ cordeFi97P(c,O,P,T>=bTr?Math.min(1,(T-bTr)/.4):0); mayaCielFi97P(c,...P,a,1.3); }
      piquetFi97P(c,...O,zoom(T,bPi,.35));
      if(T>=bCo) coteFA(c,...O,...P,`3${NBSP}m`,{dec:44,taille:44,vis:zoom(T,bTr,.35)});
      piegeTA(c,T,'A',-54,598,[`équerre${NBSP}: angles droits`],bEq,bAn,bDr+.3,{taille:50,maxW:520});
      piegeTA(c,T,'B',-54,686,[`planche${NBSP}: lignes droites`],bPl,bLi,bDt+.3,{taille:50,maxW:520}); }
    else if(T>=q1){ /* trois outils géants sur le sable */
      sableFi97P(c); et(c,T,aTr,`cercle de 3${NBSP}m de rayon`,215,58,46,ORANGE);
      equerreFA(c,-40,290,{a:0,sens:1,L1:260,L2:165,z:zoom(T,aEq,.4)});
      plancheFi97P(c,-60,330,372,zoom(T,aPl,.4));
      if(T>=aCo){ const z=Math.min(1.06,zoom(T,aCo,.4)); c.save(); c.translate(130,560); c.scale(z,z); c.translate(-130,-560); piquetCoteFi97P(c,-20,610,120); cordeFi97P(c,[-14,512],[150,575]); c.strokeStyle='#c99a52'; c.lineWidth=9; c.beginPath(); c.ellipse(208,580,62,26,0,0,7); c.stroke(); c.restore(); }
      mayaFi97P(c,T,410,715,.46,{rateau:'droit'}); }
    else if(T>=l3){ /* le carré de 4 m : un côté, une équerre à chaque bout, les deux côtés, on ferme */
      sableFi97P(c); et(c,T,wQu,`un carré de 4${NBSP}m`,520,58,56,ORANGE);
      const u1=(T-wCo)/.9, u2=(T-wMe)/1.5, u3=(T-wFe)/.8, hD=segUFi97P(QAFi97P,QDFi97P,Math.min(1,Math.max(0,u2))), hC=segUFi97P(QBFi97P,QCFi97P,Math.min(1,Math.max(0,u2)));
      if(u1>0) sillonFi97P(c,()=>{ c.moveTo(...QAFi97P); c.lineTo(...segUFi97P(QAFi97P,QBFi97P,Math.min(1,u1))); });
      if(u2>0) sillonFi97P(c,()=>{ c.moveTo(...QAFi97P); c.lineTo(...hD); c.moveTo(...QBFi97P); c.lineTo(...hC); });
      if(u3>0) sillonFi97P(c,()=>{ c.moveTo(...QDFi97P); c.lineTo(...segUFi97P(QDFi97P,QCFi97P,Math.min(1,u3))); });
      if(T>=wAn&&T<wFe+1.2){ const al=T<wFe+.6?1:1-(T-wFe-.6)/.6; equerreFA(c,...QAFi97P,{a:0,sens:1,L1:190,L2:140,z:zoom(T,wAn,.4),alpha:al}); equerreFA(c,...QBFi97P,{a:180,sens:-1,L1:190,L2:140,z:zoom(T,wAn,.4),alpha:al}); }
      if(T>=wDr){ codeFA(c,QAFi97P,QBFi97P,QDFi97P,{t:40,u:(T-wDr)/.4}); codeFA(c,QBFi97P,QAFi97P,QCFi97P,{t:40,u:(T-wDr)/.4}); }
      if(T>=wFe+.8){ codeFA(c,QDFi97P,QAFi97P,QCFi97P,{t:40,u:(T-wFe-.8)/.4}); codeFA(c,QCFi97P,QBFi97P,QDFi97P,{t:40,u:(T-wFe-.8)/.4}); }
      coteFA(c,...QBFi97P,...QAFi97P,`4${NBSP}m`,{dec:62,taille:46,vis:zoom(T,wCo+.9,.35)});
      coteFA(c,...QAFi97P,...QDFi97P,`4${NBSP}m`,{dec:76,taille:46,vis:zoom(T,Math.max(wQu2,wMe+1.55),.35)}); coteFA(c,...QCFi97P,...QBFi97P,`4${NBSP}m`,{dec:76,taille:46,vis:zoom(T,Math.max(wQu2,wMe+1.55),.35)});
      /* Maya, vue du ciel, au bout du sillon qu'elle trace */
      let M=[QAFi97P[0],QAFi97P[1]+4], dir=Math.PI/2; if(u1>0&&u1<1.4){ M=segUFi97P(QAFi97P,QBFi97P,Math.min(1,u1)); M=[M[0],M[1]+4]; } else if(u1>=1.4&&u2<=0) M=[QBFi97P[0]+10,QBFi97P[1]+30];
      if(u2>0&&u3<=0){ M=[hC[0]+6,hC[1]]; dir=0; } if(u3>0){ M=segUFi97P(QDFi97P,QCFi97P,Math.min(1,u3)); M=[M[0],M[1]-4]; dir=-Math.PI/2; }
      if(T>=wCo) mayaCielFi97P(c,...M,dir,1.3); }
    else if(T>=l2){ /* le piquet au centre, la corde de 6 m : elle tourne */
      sableFi97P(c); const O=[520,392], R=250, a=tour(T,vTo,2.6), P=[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)];
      if(T>=vTo) sillonFi97P(c,()=>c.arc(...O,R,0,a,true));
      if(T>=vCo){ cordeFi97P(c,O,P,T>=vCo2?Math.min(1,(T-vCo2)/.4):0); mayaCielFi97P(c,...P,a,1.45); }
      piquetFi97P(c,...O,zoom(T,vPi,.35));
      if(T>=vCo) coteFA(c,...O,...P,`6${NBSP}m`,{dec:46,taille:46,vis:zoom(T,vSi,.35)});
      if(T<vRa){ et(c,T,vCe,'un piquet au centre',230,58,50,BLEU); et(c,T,vSi,`une corde de 6${NBSP}m`,860,58,50,ORANGE); }
      else et(c,T,vRa,'la corde = le rayon',520,58,58,VERT,1); }
    else if(T>=l1){ /* le croquis dans le carnet */
      carnetFi97P(c,40,120,560,540); const A=[170,540], B=[470,540], C=[470,240], D=[170,240], u=(T-l1-.2)/1.4;
      mainLeveeFi97P(c,A,B,u*4); mainLeveeFi97P(c,B,C,u*4-1); mainLeveeFi97P(c,C,D,u*4-2); mainLeveeFi97P(c,D,A,u*4-3);
      if(T>=uLo){ const z=Math.min(1,zoom(T,uLo,.35)); ecrire(c,`4${NBSP}m`,320,596,42*z,'#1864ab'); ecrire(c,`4${NBSP}m`,105,390,42*z,'#1864ab'); }
      if(T>=uDr){ codeFA(c,A,B,D,{t:34,u:(T-uDr)/.4}); codeFA(c,B,A,C,{t:34,u:(T-uDr-.15)/.4}); codeFA(c,C,B,D,{t:34,u:(T-uDr-.3)/.4}); codeFA(c,D,A,C,{t:34,u:(T-uDr-.45)/.4}); }
      mayaFi97P(c,T,880,705,.85,{rateau:'droit'});
      et(c,T,uCr,'un croquis',880,60,56,VERT); if(T>=uAn) et(c,T,uLo,'les longueurs, les angles droits',330,60,44,ORANGE); }
    else { /* l'accroche : la plage à marée basse */
      const yMer=T<tMer?300:300+50*lisseFi97P((T-tMer)/2.5);
      c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,260); merFi97P(c,T,200,yMer); sableFi97P(c,yMer);
      if(T>=tAv-1.2&&T<tAv+5){ const u=(T-tAv+1.2)/6.2; avionFi97P(c,1200-1400*u,150,.85); }
      const uC=Math.min(1,Math.max(0,(T-tDe)/3)); if(uC>0) sillonFi97P(c,()=>c.ellipse(880,500,210,90,0,-Math.PI/2,-Math.PI/2+2*Math.PI*uC),10);
      if(T>=tDe+1.5){ const v=Math.min(1,(T-tDe-1.5)/2); sillonFi97P(c,()=>{ c.moveTo(740,520); c.lineTo(740+280*v,520); },8); }
      bernardFi97P(c,T,470,630,1.35,(T-tSes)/1.6);
      mayaFi97P(c,T,170,700,.8,{salut:T<finTitre+1.6});
      et(c,T,finTitre+.08,'Maya',150,55,56,BLEU);
      if(T<tAv) et(c,T,tDe,'artiste des plages',640,55,52,VERT); else et(c,T,tAv,`vu d’un avion${NBSP}!`,640,55,52,VERT);
      if(T<tAl) et(c,T,tMa,`la marée efface tout`,780,675,50,ORANGE); else et(c,T,tAl,`pas de temps à perdre${NBSP}!`,780,675,50,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('De quoi',mq1('De'),mq1('quoi')),ph(`a-t-elle besoin${NBSP}?`,mq1('a-t-elle'),mq1('besoin'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Une grande équerre','grande'],['Une longue planche droite','longue'],['Un piquet et une corde','piquet']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('un piquet et une corde',mr1('Le'),mr1('piquet'),mr1('au'),mr1('la'),mr1('corde'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Quelle figure',mq2('Quelle'),mq2('figure')),ph(`obtiens-tu${NBSP}?`,mq2('obtiens-tu'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Un triangle équilatéral','triangle'],['Un triangle rectangle','triangle',2],['Un rectangle','rectangle',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('un triangle rectangle',mr2('un'),mr2('triangle'),mr2('rectangle'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,vRa+.6,'Construire<br>une figure');
  return { clips,FIN,titre:"Les dessins de l'artiste des plages",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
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
