/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 91 : « La maquette de la dessinatrice de voitures » (micro symetrie_propriete), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-proprietes-symetrie-paysage.json.
   Élise, dessinatrice de voitures, sculpte une demi-voiture en argile collée contre un grand miroir ; un lévrier dort sur son coussin.
   Leçons : la voiture vue de dessus (portes de 90 cm des deux côtés) ; le phare en triangle et son symétrique retourné, mêmes angles ; deux points à 3 cm et 7 cm du miroir.
   Q1 : l'antenne posée sur l'axe ; A à droite, B au même endroit, C deux fois plus haut → B. Q2 : bande de 30 cm ; A 30 cm, B 60 cm, C 15 cm → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As91P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs91P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs91P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const rampeAs91P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs91P=u=>u*u*(3-2*u);
/* LE RETOURNEMENT : la figure dessin(c) retournée autour de l'axe vertical x = ax ; p = 0 : à sa place, p = 1 : son symétrique (elle se retourne, elle ne glisse pas) */
function retourneAs91P(c,ax,dessin,p,alpha=1){ c.save(); c.globalAlpha=alpha; c.translate(ax,0); c.scale(Math.cos(Math.PI*Math.max(0,Math.min(1,p)))||1e-3,1); c.translate(-ax,0); dessin(c); c.restore(); }
const ARGAs91P={argile:['#c8723c','#d4874f','#7a3e17'],reflet:['#d9946a','#e2a77f','#8a4b22'],fantome:['#ffa94d','#ffc078','#e8590c']};

/* LA VOITURE DE FACE : (x, yBas) le milieu au sol, s ; largeur 344 s, toit y = −258 s ; phares en triangle ; la moitié droite = le reflet dans le miroir.
   reflet (0 → 1) : la moitié du miroir se déplie depuis l'axe ; antenne : posée sur le toit, PILE sur l'axe (bout y = −336 s) ; mode 'fantome' : la copie qui se retourne */
function voitureFaceAs91P(c,x,yBas,s,{reflet=1,antenne=false,mode=null,lueurAnt=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const demi=m=>{ const [corps,cab,tr]=ARGAs91P[m];
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-160,-80,48,80,12); c.fill();
    c.fillStyle=cab; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.moveTo(0,-158); c.lineTo(-128,-158); c.quadraticCurveTo(-112,-236,-90,-250); c.quadraticCurveTo(-40,-258,0,-258); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=m==='fantome'?'#ffd8a8':'#74c0fc'; c.beginPath(); c.moveTo(0,-168); c.lineTo(-110,-168); c.quadraticCurveTo(-98,-224,-82,-236); c.quadraticCurveTo(-40,-242,0,-242); c.closePath(); c.fill();
    c.fillStyle=corps; c.beginPath(); c.moveTo(0,-40); c.lineTo(-150,-40); c.quadraticCurveTo(-174,-46,-172,-76); c.lineTo(-170,-136); c.quadraticCurveTo(-166,-160,-140,-162); c.lineTo(0,-164); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=tr; c.beginPath(); c.roundRect(-164,-64,164,22,8); c.fill(); /* le pare-chocs */
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(-72,-128,72,46,6); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=4; for(const k of [-116,-104,-92]){ c.beginPath(); c.moveTo(-64,k); c.lineTo(0,k); c.stroke(); } /* la calandre */
    c.fillStyle='#fff3bf'; c.strokeStyle=tr; c.lineWidth=4; c.beginPath(); c.moveTo(-160,-146); c.lineTo(-98,-142); c.lineTo(-148,-104); c.closePath(); c.fill(); c.stroke(); /* le phare en triangle */
    c.fillStyle=corps; c.strokeStyle=tr; c.beginPath(); c.ellipse(-146,-184,22,13,-.2,0,7); c.fill(); c.stroke(); /* le rétroviseur */
    if(m==='reflet'){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; for(const [a,b] of [[-140,-96],[-120,-70]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+34,b-34); c.stroke(); } } };
  if(mode) demi(mode); else demi('argile');
  if(reflet>0){ c.save(); c.scale(-reflet,1); demi(mode||'reflet'); c.restore(); }
  if(antenne){ if(lueurAnt>0) halo_FA(c,0,-320,52,lueurAnt); c.strokeStyle='#343a40'; c.lineWidth=10; c.beginPath(); c.moveTo(0,-258); c.lineTo(0,-344); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(0,-358,16,0,7); c.fill(); c.stroke(); }
  c.restore(); }

/* LA VOITURE VUE DE DESSUS, nez en haut : (x, yH) le bout du nez sur l'axe, s ; longueur 480 s, largeur 300 s (328 s avec les roues).
   Porte : le côté de y = 200 s à y = 314 s (114 s = 90 cm), à 150 s de l'axe ; lueurG / lueurD éclairent la porte gauche / droite ; reflet = le côté du miroir (0 → 1) */
function voitureDessusAs91P(c,x,yH,s,{reflet=1,lueurG=0,lueurD=0}={}){ c.save(); c.translate(x,yH); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const demi=(m,l)=>{ const [corps,cab,tr]=ARGAs91P[m];
    c.fillStyle='#343a40'; for(const y of [70,352]){ c.beginPath(); c.roundRect(-166,y,34,80,9); c.fill(); }
    c.fillStyle=corps; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-92,0,-128,40); c.quadraticCurveTo(-150,66,-150,130); c.lineTo(-150,404); c.quadraticCurveTo(-150,472,-92,478); c.lineTo(0,480); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(0,166); c.lineTo(-108,172); c.lineTo(-124,240); c.lineTo(0,240); c.closePath(); c.fill(); /* le pare-brise */
    c.fillStyle=cab; c.fillRect(-124,240,124,118); c.strokeStyle=tr; c.lineWidth=4; c.strokeRect(-124,240,124,118); /* le toit */
    c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(0,358); c.lineTo(-124,358); c.lineTo(-108,410); c.lineTo(0,412); c.closePath(); c.fill(); /* la lunette arrière */
    c.fillStyle='#fff3bf'; c.strokeStyle=tr; c.lineWidth=4; c.beginPath(); c.moveTo(-124,48); c.lineTo(-86,20); c.lineTo(-106,70); c.closePath(); c.fill(); c.stroke(); /* le phare */
    c.fillStyle=corps; c.strokeStyle=tr; c.beginPath(); c.ellipse(-166,186,18,10,0,0,7); c.fill(); c.stroke(); /* le rétroviseur */
    c.strokeStyle=tr; c.lineWidth=4; for(const y of [200,314]){ c.beginPath(); c.moveTo(-150,y); c.lineTo(-126,y); c.stroke(); } c.fillStyle=tr; c.fillRect(-146,286,8,20); /* les joints de la porte, la poignée */
    if(l>0){ c.strokeStyle=`rgba(255,212,59,${.9*Math.min(1,l)})`; c.lineWidth=16; c.beginPath(); c.moveTo(-150,200); c.lineTo(-150,314); c.stroke(); } };
  demi('argile',lueurG);
  if(reflet>0){ c.save(); c.scale(-reflet,1); demi('reflet',lueurD); c.restore(); }
  c.restore(); }

/* LA VITRE DU MIROIR (le côté du reflet) : rectangle bleuté, reflets blancs en biais */
function vitreAs91P(c,x1,y1,x2,y2,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle='rgba(165,216,255,.16)'; c.fillRect(x1,y1,x2-x1,y2-y1);
  c.strokeStyle='rgba(165,216,255,.5)'; c.lineWidth=4; c.strokeRect(x1,y1,x2-x1,y2-y1);
  c.beginPath(); c.rect(x1,y1,x2-x1,y2-y1); c.clip(); c.strokeStyle='rgba(255,255,255,.16)'; c.lineWidth=22; for(const k of [.3,.62]){ const xx=x1+(x2-x1)*k; c.beginPath(); c.moveTo(xx-60,y2); c.lineTo(xx+140,y1); c.stroke(); } c.restore(); }
/* UN PAN D'ARGILE de près : à gauche de l'axe l'argile, à droite le même pan dans le miroir */
function panneauAs91P(c,ax,w,y1,y2){ c.fillStyle=ARGAs91P.argile[0]; c.strokeStyle=ARGAs91P.argile[2]; c.lineWidth=5; c.beginPath(); c.roundRect(ax-w,y1,w,y2-y1,[24,0,0,24]); c.fill(); c.stroke();
  c.fillStyle=ARGAs91P.reflet[0]; c.strokeStyle=ARGAs91P.reflet[2]; c.beginPath(); c.roundRect(ax,y1,w,y2-y1,[0,24,24,0]); c.fill(); c.stroke();
  c.fillStyle='rgba(122,62,23,.25)'; for(const [a,b] of [[-.7,.2],[-.35,.8],[-.82,.66],[-.2,.12]]){ c.beginPath(); c.arc(ax+a*w,y1+b*(y2-y1),7,0,7); c.fill(); c.beginPath(); c.arc(ax-a*w,y1+b*(y2-y1),7,0,7); c.fill(); } /* grain de l'argile, en miroir */
  vitreAs91P(c,ax,y1,ax+w,y2); }

/* L'ÉBAUCHOIR d'Élise (manche en bois, boucle de fil d'acier) : la boucle en (x, y), le manche vers « a » radians */
function ebauchoirAs91P(c,x,y,a=-2.4){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(-10,0,16,11,0,0,7); c.stroke();
  c.fillStyle='#a8743f'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(6,-8,130,16,8); c.fill(); c.stroke(); c.restore(); }

/* ÉLISE, dessinatrice de voitures : pull bleu, tablier gris taché d'argile, cheveux longs, crayon derrière l'oreille, l'ébauchoir dans la main droite */
function eliseAs91P(c,x,yBas,s,{brasD=[[104,-312],[172,-346]]}={}){ persoAs91P(c,x,yBas,s,{haut:'#4263eb',bas:'#343a40',tablier:'#ced4da',peau:'#f1c27d',cheveux:'#8a4b22',coupe:'long',brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#c8723c'; for(const [a,b,r] of [[-18,-300,10],[22,-250,12],[-10,-200,9],[20,-160,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } /* l'argile sur le tablier */
  c.save(); c.translate(36,-488); c.rotate(-.5); c.fillStyle='#fab005'; c.fillRect(-4,-30,8,52); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-4,22); c.lineTo(4,22); c.lineTo(0,32); c.closePath(); c.fill(); c.restore(); /* le crayon */
  const [mx,my]=brasD[1]; ebauchoirAs91P(c,mx+70,my+6,Math.PI); c.restore(); }

/* LE LÉVRIER endormi, couché, vu de profil, tête à gauche posée sur les pattes : (x, yBas) le bas du coussin, s ; poitrail profond, taille fine,
   pattes longues et fines, museau long et pointu, petite oreille repliée, longue queue fine ; robe grise, plastron blanc */
function levrierAs91P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#c92a2a'; c.strokeStyle='#862e2e'; c.lineWidth=5; c.beginPath(); c.roundRect(-250,-44,430,48,22); c.fill(); c.stroke(); /* le coussin */
  const R='#adb5bd', O='#495057', y0=-40, k=1+Math.sin(T*1.6)*.02;
  const patte=(x1,y1,x2,y2)=>{ c.strokeStyle=O; c.lineWidth=17; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.strokeStyle=R; c.lineWidth=11; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.fillStyle=R; c.strokeStyle=O; c.lineWidth=3; c.beginPath(); c.ellipse(x2,y2,13,7,0,0,7); c.fill(); c.stroke(); };
  c.strokeStyle=O; c.lineWidth=12; c.beginPath(); c.moveTo(150,y0-50); c.quadraticCurveTo(205,y0-40,196,y0-8); c.quadraticCurveTo(150,y0+2,90,y0-4); c.stroke(); c.strokeStyle=R; c.lineWidth=7; c.stroke(); /* la longue queue fine, enroulée */
  patte(150,y0-16,205,y0-6); /* la patte arrière, longue */
  c.fillStyle=R; c.strokeStyle=O; c.lineWidth=5; c.save(); c.translate(40,y0-50); c.scale(1,k); c.translate(-40,50-y0);
  c.beginPath(); c.moveTo(-60,y0-104); c.quadraticCurveTo(40,y0-112,100,y0-96); c.lineTo(100,y0-20); c.quadraticCurveTo(50,y0-62,0,y0-40); c.quadraticCurveTo(-40,y0-4,-80,y0-8); c.closePath(); c.fill(); c.stroke(); /* le dos, la taille très fine, remontée */
  c.beginPath(); c.ellipse(-56,y0-56,64,52,0,0,7); c.fill(); c.stroke(); /* le poitrail profond */
  c.beginPath(); c.ellipse(118,y0-54,56,48,0,0,7); c.fill(); c.stroke(); c.restore(); /* la cuisse */
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-92,y0-36,26,26,0,0,7); c.fill(); /* le plastron blanc */
  patte(-96,y0-12,-236,y0-8); patte(-70,y0-8,-214,y0-2); /* les longues pattes avant, fines */
  c.fillStyle=R; c.strokeStyle=O; c.lineWidth=5; c.beginPath(); c.moveTo(-96,y0-96); c.quadraticCurveTo(-150,y0-100,-170,y0-56); c.lineTo(-146,y0-44); c.quadraticCurveTo(-120,y0-60,-84,y0-56); c.closePath(); c.fill(); c.stroke(); /* le long cou */
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-118,y0-98); c.lineTo(-100,y0-100); c.lineTo(-128,y0-44); c.lineTo(-146,y0-48); c.closePath(); c.fill(); /* le large collier */
  c.fillStyle=R; c.strokeStyle=O; c.beginPath(); c.moveTo(-150,y0-76); c.quadraticCurveTo(-190,y0-80,-262,y0-40); c.quadraticCurveTo(-268,y0-28,-256,y0-26); c.quadraticCurveTo(-200,y0-28,-150,y0-36); c.quadraticCurveTo(-134,y0-56,-150,y0-76); c.closePath(); c.fill(); c.stroke(); /* la tête longue et fine, posée */
  c.fillStyle='#212529'; c.beginPath(); c.arc(-260,y0-35,8,0,7); c.fill(); /* la truffe */
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-150,y0-76); c.quadraticCurveTo(-128,y0-92,-110,y0-74); c.quadraticCurveTo(-130,y0-72,-146,y0-62); c.closePath(); c.fill(); /* l'oreille repliée en arrière */
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(-190,y0-60,9,.15*Math.PI,.85*Math.PI); c.stroke(); /* l'œil fermé */
  c.restore(); }

/* LE STUDIO : mur clair, croquis de voitures punaisés, sol */
function studioAs91P(c){ c.fillStyle='#e9eef2'; c.fillRect(-140,-60,1340,860); c.fillStyle='#dde4ea'; for(let x=-140;x<1200;x+=150) c.fillRect(x,-60,5,660);
  c.fillStyle='#c9b79c'; c.fillRect(-140,600,1340,200); c.fillStyle='#a89274'; c.fillRect(-140,596,1340,8);
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.save(); c.translate(985,112); c.rotate(.03); c.fillRect(-120,-72,240,144); c.strokeRect(-120,-72,240,144);
  c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath(); c.moveTo(-96,30); c.quadraticCurveTo(-90,-4,-50,-10); c.lineTo(-20,-40); c.quadraticCurveTo(30,-46,60,-12); c.quadraticCurveTo(96,-6,98,30); c.closePath(); c.stroke();
  for(const a of [-56,56]){ c.beginPath(); c.arc(a,32,17,0,7); c.stroke(); } c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-62,6,0,7); c.fill(); c.restore(); }
/* LE MIROIR de l'atelier, posé sur le socle, son bord gauche contre la demi-voiture */
function miroirAs91P(c,ax,a){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle='#d0ebff'; c.fillRect(ax,170,210,390); c.strokeStyle='#ffffff'; c.globalAlpha=.6*Math.min(1,a); c.lineWidth=26; for(const k of [60,150]){ c.beginPath(); c.moveTo(ax+k-40,555); c.lineTo(ax+k+80,175); c.stroke(); }
  c.globalAlpha=Math.min(1,a); c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.moveTo(ax,170); c.lineTo(ax+210,170); c.lineTo(ax+210,560); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=8; c.beginPath(); c.moveTo(ax,166); c.lineTo(ax,560); c.stroke(); c.restore(); }

/* UN ANGLE CODÉ : au sommet V, entre les directions de P et de Q ; n arcs de rayon r, r + 9… */
function arcAs91P(c,V,P,Q,r,coul,n=1){ const a1=Math.atan2(P[1]-V[1],P[0]-V[0]), a2=Math.atan2(Q[1]-V[1],Q[0]-V[0]); let d=a2-a1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  c.fillStyle=coul+'55'; c.beginPath(); c.moveTo(V[0],V[1]); c.arc(V[0],V[1],r,a1,a1+d,d<0); c.closePath(); c.fill();
  c.strokeStyle=coul; c.lineWidth=6; for(let i=0;i<n;i++){ c.beginPath(); c.arc(V[0],V[1],r+i*10,a1,a1+d,d<0); c.stroke(); } }
/* LE PHARE EN TRIANGLE (à gauche de l'axe x = 520) ; arcs (0 → 1) = ses trois angles codés */
const PHAs91P=[[236,330],[452,212],[402,446]];
function phareAs91P(c,arcs=0){ const [P,Q,R]=PHAs91P; c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=9; c.lineJoin='round'; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.lineTo(...R); c.closePath(); c.fill(); c.stroke();
  if(arcs>0){ c.save(); c.globalAlpha=Math.min(1,arcs); arcAs91P(c,P,Q,R,62,'#e8590c',1); arcAs91P(c,Q,R,P,50,'#1c7ed6',2); arcAs91P(c,R,P,Q,46,'#2b8a3e',3); c.restore(); } }

/* LA BANDE décorative (question 2), tracée par l'ébauchoir : de x1 à x1 + L, au fil de u */
function bandeAs91P(c,x1,y,L,u=1){ if(u<=0) return; c.fillStyle='#1864ab'; c.strokeStyle='#0b3d6e'; c.lineWidth=3; c.beginPath(); c.rect(x1,y,L*Math.min(1,u),30); c.fill(); c.stroke(); }

FILMS['proprietes-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.58, '01-longueurs':12.17, '02-formes':9.96, '03-ailleurs':10.33, '04-question':16.675, '04b-reponse':15.805, '05-question':19.08, '05b-reponse':12.705, '06-appris':8.91, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['proprietes-symetrie'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Élise')-.08, tDes=m0('dessine'), tMo=m0('moitié'), tCol=m0('colle'), tMi0=m0('miroir'), tRe=m0('miroir',2);
  const tGa=m1('gauche'), t90=m1('quatre-vingt-dix'), tMi1=m1('miroir'), tAu=m1("l'autre"), t90b=m1('quatre-vingt-dix',2), tSy1=m1('symétrie');
  const tPh=m2('phare'), tSy2=m2('symétrique'), tMe2=m2('mêmes'), tAn=m2('angles'), tFo=m2('forme'), tRet=m2('retournée');
  const tPt=m3('point'), tDi=m3('distance'), tTr=m3('trois'), tTr2=m3('trois',2), tSe=m3('sept'), tSe2=m3('sept',2);
  const tAnt=mq1("L'antenne"), tSur=mq1('sur'), tOu=mq1('Où');
  const rAnt=mr1("L'antenne"), rZe=mr1('zéro'), rSy=mr1('symétrique'), rMe=mr1('même'), LA1=lettreT('04b-reponse','A'), rEl=mr1("s'éloignerait"), rAx=mr1("l'axe",2), rAg=mr1('agrandit'), rJa=mr1('jamais');
  const tTra=mq2('trace'), tTre=mq2('trente'), tCb=mq2('Combien');
  const sLa=mr2('La'), sGa=mr2('garde'), sTr=mr2('trente'), LB2=lettreT('05b-reponse','B'), sEn=mr2('ensemble'), LC2=lettreT('05b-reponse','C'), sCo=mr2('coupe'), sRe=mr2('rétrécit');
  const tA1=mA('La'), tA2=mA('Elle'), tA3=mA('Et'), rep1=rAnt-.12, rep2=sLa-.12;
  const AX=520, XQ=200, YQ=490, SQ=1.1; /* l'axe des leçons ; la voiture de face des questions */
  const AQ=230, YB=300; /* la question 2 : l'axe, la hauteur de la bande */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'symétrie axiale',520,62,62,ORANGE); apprisAs91P(c,T,1,-30,190,['les mêmes longueurs'],tA1,{taille:66,coul:'#74c0fc'});
      apprisAs91P(c,T,2,-30,320,['les mêmes formes,','les mêmes angles'],tA2,{taille:66});
      apprisAs91P(c,T,3,-30,530,['un point sur l’axe','ne bouge pas'],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* la bande symétrique : 30 cm aussi */
      panneauAs91P(c,AQ,220,150,470); axeRSA(c,AQ,120,AQ,500,{coul:'#74c0fc',lw:7}); bandeAs91P(c,30,YB,180);
      segmentRD(c,30,272,210,272,{coul:CRAIE.blanc,lw:5}); coteFA(c,30,272,210,272,`30${NBSP}cm`,{dec:40,taille:40});
      const p=douxAs91P(rampeAs91P(T,sGa,1)); if(p>0) retourneAs91P(c,AQ,g=>bandeAs91P(g,30,YB,180),p,p<1?.8:1);
      if(T>=sTr){ segmentRD(c,250,272,430,272,{coul:CRAIE.blanc,lw:5,u:rampeAs91P(T,sTr,.4)}); coteFA(c,250,272,430,272,`30${NBSP}cm`,{dec:40,taille:40,vis:zoom(T,sTr,.35)}); marqueFA(c,340,390,true,{s:56,u:rampeAs91P(T,sTr+.4,.4)}); }
      ligneTA(c,T,220,62,[[`30${NBSP}cm`,sTr,CRAIE.blanc],['=',sTr+.2,CRAIE.jaune],[`30${NBSP}cm`,sTr+.4,CRAIE.ok]],62,{maxW:460});
      piegeTA(c,T,'B',-54,535,['les deux bandes','ensemble'],LB2,LB2+.25,sEn,{taille:48}); piegeTA(c,T,'C',-54,658,['la moitié'],LC2,LC2+.25,sRe,{taille:48}); }
    else if(T>=q2){ /* Élise trace une bande de 30 cm ; à droite : ? */
      panneauAs91P(c,AQ,220,150,470); axeRSA(c,AQ,120,AQ,500,{coul:'#74c0fc',lw:7});
      const u=rampeAs91P(T,tTra,tTre-tTra); bandeAs91P(c,30,YB,180,u); if(T>=tTra&&T<tTre+1.2) ebauchoirAs91P(c,30+180*u+8,YB+14,-2.3);
      if(T>=tTre){ segmentRD(c,30,272,210,272,{coul:CRAIE.blanc,lw:5,u:rampeAs91P(T,tTre,.4)}); coteFA(c,30,272,210,272,`30${NBSP}cm`,{dec:40,taille:40,vis:zoom(T,tTre,.35)}); }
      if(T>=tCb){ c.save(); const k=Math.min(1.06,zoom(T,tCb,.35)); ecrire(c,'?',340,YB+10,96*k,CRAIE.jaune); c.restore(); }
      et(c,T,q2+.2,'la bande d’Élise',205,62,46,BLEU); }
    else if(T>=rep1){ /* l'antenne est sur l'axe : elle ne bouge pas */
      const kq=douxAs91P(rampeAs91P(T,rep1,.7)), sq=1.4-.42*kq, yq=640-150*kq; /* la grande voiture de la question rétrécit pour laisser la place aux pièges */
      voitureFaceAs91P(c,XQ,yq,sq,{antenne:true,lueurAnt:T>=rAnt&&T<rMe+1?1:0}); axeRSA(c,XQ,104,XQ,yq,{coul:'#2b8a3e',lw:7});
      const p=douxAs91P(rampeAs91P(T,rSy,1.1)); if(p>0&&p<1) retourneAs91P(c,XQ,g=>voitureFaceAs91P(g,XQ,yq,sq,{antenne:true,mode:'fantome',reflet:1}),p,.25);
      et(c,T,rZe,`0${NBSP}cm de l’axe`,205,62,50,OK); if(T>=rMe) marqueFA(c,330,150,true,{s:60,u:rampeAs91P(T,rMe,.4)});
      piegeTA(c,T,'A',-54,552,[`elle est à 0${NBSP}cm`,'de l’axe'],LA1,rEl,rAx,{taille:48}); piegeTA(c,T,'C',-54,672,['les longueurs','ne changent pas'],rAg-.35,rAg,rJa,{taille:48}); }
    else if(T>=q1){ /* la voiture de face, l'antenne sur le toit */
      voitureFaceAs91P(c,XQ,640,1.4,{antenne:true,lueurAnt:T>=tAnt&&T<tAnt+1.4?1:0}); if(T>=tSur) axeRSA(c,XQ,104,XQ,640,{u:rampeAs91P(T,tSur,.5),coul:'#2b8a3e',lw:7});
      et(c,T,tOu,`son symétrique${NBSP}: ?`,205,62,46,ORANGE); }
    else if(T>=l3){ /* deux points, chacun à sa distance du miroir */
      panneauAs91P(c,AX,350,140,600); axeRSA(c,AX,110,AX,630,{coul:'#74c0fc',lw:8,lueur:T>=m3('miroir')&&T<tTr?1:0});
      const rang=(y,d,tG,tD,coul,txt)=>{ const xg=AX-d, xd=AX+d;
        if(T>=tPt){ segmentRD(c,xg,y,AX,y,{coul:CRAIE.blanc,lw:4,bouts:false,u:rampeAs91P(T,tDi,.6)}); pointRD(c,xg,y,{coul,r:16,z:zoom(T,tPt,.3)}); }
        if(T>=tG) coteFA(c,xg,y,AX-14,y,txt,{dec:44,taille:38,vis:zoom(T,tG,.35)});
        if(T>=tD){ segmentRD(c,AX,y,xd,y,{coul:CRAIE.blanc,lw:4,bouts:false,u:rampeAs91P(T,tD,.5)}); pointRD(c,xd,y,{coul,r:16,z:zoom(T,tD,.3)}); coteFA(c,AX+14,y,xd,y,txt,{dec:44,taille:38,vis:zoom(T,tD,.35)}); } };
      rang(270,126,tTr,tTr2,'#1864ab',`3${NBSP}cm`); rang(490,294,tSe,tSe2,'#c2255c',`7${NBSP}cm`);
      et(c,T,tDi,'même distance du miroir',520,62,52,BLEU); }
    else if(T>=l2){ /* le phare et son symétrique, retourné */
      panneauAs91P(c,AX,340,150,520); axeRSA(c,AX,120,AX,550,{coul:'#74c0fc',lw:8});
      const ar=rampeAs91P(T,tAn,.5); if(T>=tPh){ c.save(); const k=Math.min(1.06,zoom(T,tPh,.4)); c.translate(360,330); c.scale(k,k); c.translate(-360,-330); phareAs91P(c,ar); c.restore(); }
      const p=douxAs91P(rampeAs91P(T,tSy2,1.2)); if(p>0) retourneAs91P(c,AX,g=>phareAs91P(g,ar),p,p<1?.85:1);
      if(T<tMe2) et(c,T,tPh,'un phare en triangle',520,62,54,BLEU); else et(c,T,tMe2,'les mêmes angles',520,62,58,VERT);
      if(T>=tFo) et(c,T,tFo,'la même forme',520,670,52,BLEU); }
    else if(T>=l1){ /* la voiture vue de dessus : deux portes de 90 cm */
      vitreAs91P(c,AX,110,AX+200,630); voitureDessusAs91P(c,AX,120,1,{lueurG:T>=tGa&&T<tMi1?1:0,lueurD:T>=tAu&&T<tSy1?1:0}); axeRSA(c,AX,96,AX,640,{coul:'#74c0fc',lw:8});
      if(T>=t90){ segmentRD(c,AX-170,320,AX-170,434,{coul:CRAIE.jaune,lw:5,u:rampeAs91P(T,t90,.4)}); coteFA(c,AX-170,320,AX-170,434,`90${NBSP}cm`,{dec:-118,taille:42,vis:zoom(T,t90,.35)}); }
      if(T>=t90b){ segmentRD(c,AX+170,320,AX+170,434,{coul:CRAIE.jaune,lw:5,u:rampeAs91P(T,t90b,.4)}); coteFA(c,AX+170,320,AX+170,434,`90${NBSP}cm`,{dec:118,taille:42,vis:zoom(T,t90b,.35)}); }
      et(c,T,tGa,'en argile',250,62,50,ORANGE); if(T>=tMi1) et(c,T,tMi1,'dans le miroir',800,62,50,BLEU);
      if(T>=tSy1) et(c,T,tSy1,'les longueurs ne changent pas',520,670,50,VERT); }
    else { /* l'accroche : le studio */
      studioAs91P(c); const g=Math.sin(T*2.6)*7; c.fillStyle='#495057'; c.fillRect(392,560,410,40); c.fillStyle='#343a40'; c.fillRect(392,560,410,8); /* le socle */
      const ax=590, pm=douxAs91P(rampeAs91P(T,tCol,.9)); miroirAs91P(c,ax,pm); voitureFaceAs91P(c,ax,560,1,{reflet:douxAs91P(rampeAs91P(T,tRe,1))});
      eliseAs91P(c,190,780,1,{brasD:[[104,-312],[160+g*.5,-342+g*.3]]}); levrierAs91P(c,975,652,.68,T);
      c.fillStyle='#868e96'; c.font='800 34px "Segoe UI"'; c.textAlign='center'; for(const [i,[a,b]] of [[832,548],[858,512],[888,476]].entries()){ c.globalAlpha=.4+.3*Math.sin(T*2-i); c.fillText('z',a,b); } c.globalAlpha=1;
      et(c,T,finTitre+.08,'Élise',60,62,58,BLEU);
      if(T<tMo) et(c,T,tDes,'dessinatrice de voitures',230,160,44,VERT); else if(T<tRe) et(c,T,tMo,'la moitié en argile',230,160,44,ORANGE); else et(c,T,tRe,'le miroir fait le reste',230,160,44,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Où est son symétrique${NBSP}?`,tOu,mq1('est',2),mq1('son'),mq1('symétrique'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Il passe à droite','passe'],['Il est au même endroit','même'],['Il est deux fois plus haut','deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('Il est au même endroit',mr1('Il'),mr1('est',2),mr1('au'),rMe,mr1('endroit'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien mesure la bande',tCb,mq2('mesure'),mq2('la'),mq2('bande',2)),ph(`symétrique${NBSP}?`,mq2('symétrique'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`30${NBSP}cm`,'trente',2],[`60${NBSP}cm`,'soixante'],[`15${NBSP}cm`,'quinze']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`30${NBSP}cm`,sTr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+8,'La symétrie<br>garde les longueurs');
  return { clips,FIN,titre:"La dessinatrice de voitures",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
