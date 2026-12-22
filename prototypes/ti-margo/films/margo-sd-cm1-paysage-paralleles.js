/* ============================================================
   Série Ti Margo, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 78 : « Les sillons de la conductrice de tracteur » (micro droite_parallele), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-paralleles-paysage.json.
   Mathilde, conductrice de tracteur (tracteur vert, charrue, casquette rouge), des mouettes qui suivent le tracteur.
   Leçons : deux sillons sur un quadrillage, 2 carreaux d'écart au début, au milieu, au bout ; prolongés très loin : parallèles ; le champ tourne : toujours 2 carreaux.
   Q1 : 3 carreaux au début, 1 au bout → B (l'écart change) ; prolongées, elles se coupent 3 carreaux plus loin (A : (1, 1) → (7, 1) ; B : (1, 4) → (7, 2), pente 1/3 : y = 1 en x = 10).
   Q2 : échelle, ciseaux ouverts, coin de cahier → A (les montants : même écart en bas et en haut). Géométrie : les deux sillons d'un même dessin ont le MÊME vecteur directeur
   (calculés dans un repère local, puis tournés ensemble) ; les écarts sont des carreaux du quadrillage dessiné, comptés le long d'une ligne du quadrillage perpendiculaire aux sillons.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd78P).
   ============================================================ */

/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisSd78P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Le TRACTEUR de Mathilde, vu de côté, tourné vers la droite : (x, yBas) = le sol sous le centre de la grande roue ; s ; T = l'instant (roues, fumée) ;
   charrue : les trois socs derrière ; Mathilde au volant dans la cabine (casquette rouge, queue-de-cheval). Encombrement (s = 1) : x de −330 à 290, hauteur 345. */
function tracteurSd78P(c,x,yBas,s,{T=0,charrue=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(charrue){ c.strokeStyle='#495057'; c.lineWidth=11; c.beginPath(); c.moveTo(-60,-84); c.lineTo(-170,-64); c.lineTo(-300,-64); c.stroke();
    for(const k of [-180,-240,-300]){ c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(k,-64); c.lineTo(k+4,-18); c.stroke();
      c.fillStyle='#ced4da'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(k-16,-22); c.quadraticCurveTo(k+10,-34,k+28,-4); c.lineTo(k-10,4); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#4a2c14'; for(const [p,q,r] of [[-150,-6,9],[-212,-5,11],[-272,-4,10],[-326,-3,8]]){ c.beginPath(); c.arc(p,q,r,0,7); c.fill(); } }
  /* fumée */
  for(let i=0;i<3;i++){ const u=((T*.7+i/3)%1); c.fillStyle=`rgba(173,181,189,${.55*(1-u)})`; c.beginPath(); c.arc(208-u*40,-316-u*90,12+u*22,0,7); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(200,-312,16,100); c.fillStyle='#343a40'; c.fillRect(196,-318,24,10);
  /* la cabine : vitre, Mathilde, montants, toit */
  c.fillStyle='rgba(208,235,255,.9)'; c.fillRect(-62,-326,150,150);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-8,-236,64,70,14); c.fill();
  c.strokeStyle='#f1c27d'; c.lineWidth=13; c.beginPath(); c.moveTo(40,-218); c.lineTo(78,-206); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.moveTo(84,-232); c.lineTo(84,-182); c.moveTo(84,-200); c.lineTo(100,-176); c.stroke();
  c.fillStyle='#f1c27d'; c.fillRect(14,-250,18,18); c.beginPath(); c.arc(24,-268,27,0,7); c.fill();
  c.fillStyle='#8a4b1f'; c.beginPath(); c.ellipse(-8,-256,10,22,.5,0,7); c.fill(); c.beginPath(); c.arc(22,-276,26,Math.PI*1.05,Math.PI*1.75); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(24,-280,27,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.ellipse(52,-282,20,6,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(38,-268,3.5,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3; c.beginPath(); c.arc(38,-254,7,.1*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#2b8a3e'; c.fillRect(-76,-328,16,158); c.fillRect(86,-328,16,158); c.beginPath(); c.roundRect(-86,-346,196,22,8); c.fill();
  /* le corps, le capot, la calandre, le phare */
  c.fillStyle='#37b24d'; c.strokeStyle='#1e6b2e'; c.lineWidth=4; c.beginPath(); c.roundRect(-84,-182,200,70,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(96,-222,196,104,16); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.fillRect(280,-210,16,82); c.strokeStyle='#868e96'; c.lineWidth=2; for(let y=-200;y<-132;y+=12){ c.beginPath(); c.moveTo(282,y); c.lineTo(294,y); c.stroke(); }
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(270,-202,11,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle';
  /* le garde-boue de la grande roue */
  c.strokeStyle='#2f9e44'; c.lineWidth=24; c.lineCap='butt'; c.beginPath(); c.arc(0,-104,118,Math.PI*1.08,Math.PI*1.92); c.stroke(); c.lineCap='round';
  /* les roues (elles tournent) */
  const roue=(cx,cy,r)=>{ c.fillStyle='#212529'; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=r*.12;
    for(let k=0;k<12;k++){ const a=k/12*2*Math.PI+T*120/r; c.beginPath(); c.moveTo(cx+Math.cos(a)*r*.86,cy+Math.sin(a)*r*.86); c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); c.stroke(); }
    c.fillStyle='#fcc419'; c.beginPath(); c.arc(cx,cy,r*.55,0,7); c.fill(); c.fillStyle='#e8a10a'; for(let k=0;k<5;k++){ const a=k/5*2*Math.PI+T*120/r; c.beginPath(); c.arc(cx+Math.cos(a)*r*.34,cy+Math.sin(a)*r*.34,r*.06,0,7); c.fill(); }
    c.fillStyle='#868e96'; c.beginPath(); c.arc(cx,cy,r*.17,0,7); c.fill(); };
  roue(0,-104,104); roue(228,-60,60);
  c.restore(); }
/* Une MOUETTE : (x, y) le centre du corps, s ; vol = 1 (ailes ouvertes, a = le battement) ou 0 (posée, elle picore si a bouge) ; sens 1 = tournée vers la droite.
   Blanche, dos et ailes gris clair, bouts des ailes NOIRS, bec jaune avec un point rouge, pattes roses. Envergure en vol ≈ 150 × s. */
function mouetteSd78P(c,x,y,s,{vol=1,a=0,sens=1}={}){ c.save(); c.translate(x,y); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round';
  const aile=(h,dev)=>{ c.fillStyle=dev?'#ced4da':'#adb5bd'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(-14,-8); c.quadraticCurveTo(-10,-40*h,-36,-70*h-4); c.lineTo(-58,-64*h-2); c.quadraticCurveTo(-30,-20*h,-30,-2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(-36,-70*h-4); c.lineTo(-58,-64*h-2); c.lineTo(-44,-52*h-2); c.closePath(); c.fill(); };
  if(vol){ const h=.35+.65*Math.abs(Math.sin(a)); c.save(); c.translate(6,0); aile(-h*.6,false); c.restore(); }
  else { c.strokeStyle='#f783ac'; c.lineWidth=4; c.beginPath(); c.moveTo(-6,12); c.lineTo(-8,28); c.moveTo(6,12); c.lineTo(8,28); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-36,-6); c.lineTo(-56,-12); c.lineTo(-52,4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,36,16,0,0,7); c.fill(); c.stroke();
  const pic=vol?0:Math.max(0,Math.sin(a))*14, hx=30, hy=-12+pic;
  c.beginPath(); c.arc(hx,hy,14,0,7); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(hx+11,hy-3); c.lineTo(hx+32,hy+2); c.lineTo(hx+11,hy+5); c.closePath(); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(hx+22,hy+2.5,2.2,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(hx+4,hy-4,3,0,7); c.fill();
  if(vol){ const h=.35+.65*Math.abs(Math.sin(a)); aile(h,true); }
  else { c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.beginPath(); c.ellipse(-6,-4,26,9,-.08,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-30,-6); c.lineTo(-48,-8); c.lineTo(-32,2); c.closePath(); c.fill(); }
  c.restore(); }
/* LE CHAMP au quadrillage : rectangle de −hx à hx et de −hy à hy (repère courant), carreau cc ; terre brune, lignes claires */
function champSd78P(c,hx,hy,cc){ c.fillStyle='#7a4a24'; c.fillRect(-hx,-hy,2*hx,2*hy); c.strokeStyle='rgba(255,236,200,.42)'; c.lineWidth=2.5; c.beginPath();
  for(let x=-hx;x<=hx+.1;x+=cc){ c.moveTo(x,-hy); c.lineTo(x,hy); } for(let y=-hy;y<=hy+.1;y+=cc){ c.moveTo(-hx,y); c.lineTo(hx,y); } c.stroke();
  c.strokeStyle='#4a2c14'; c.lineWidth=5; c.strokeRect(-hx,-hy,2*hx,2*hy); }
/* UN SILLON (une droite du dessin) de (x1, y1) à (x2, y2) : creux brun foncé bordé de deux bourrelets clairs ; u = il se trace */
function sillonSd78P(c,x1,y1,x2,y2,{lw=14,u=1}={}){ if(u<=0) return; u=Math.min(1,u); const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u; c.lineCap='round';
  c.strokeStyle='#e3b77a'; c.lineWidth=lw+12; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  c.strokeStyle='#2b1608'; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); }
/* L'ÉCART mesuré sur le quadrillage : à l'abscisse x (une ligne du quadrillage), de y1 à y2 ; les carreaux de droite se colorent ;
   flèche double et un petit trait à chaque nœud (carreau cc) ; u = apparition */
function ecartSd78P(c,x,y1,y2,cc,{u=1,coul='#ffd43b'}={}){ if(u<=0) return; u=Math.min(1,u); const a=Math.min(y1,y2), b=Math.max(y1,y2);
  c.fillStyle=`rgba(255,212,59,${.42*u})`; c.fillRect(x,a,cc,b-a); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; const m=(a+b)/2, h=(b-a)/2*u;
  c.beginPath(); c.moveTo(x,m-h); c.lineTo(x,m+h); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(x-11,a+14); c.lineTo(x,a+2); c.lineTo(x+11,a+14); c.moveTo(x-11,b-14); c.lineTo(x,b-2); c.lineTo(x+11,b-14); c.stroke();
    c.lineWidth=4; for(let y=a+cc;y<b-1;y+=cc){ c.beginPath(); c.moveTo(x-10,y); c.lineTo(x+10,y); c.stroke(); } } }
/* L'ÉCHELLE : montants verticaux en x ± w/2 (MÊME direction : parallèles), de yH à yB, barreaux tous les 56 px */
function echelleSd78P(c,x,yH,yB,w,{lueur=0}={}){ c.lineCap='round'; if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.5*lueur})`; c.lineWidth=34; c.beginPath(); for(const sg of [-1,1]){ c.moveTo(x+sg*w/2,yH); c.lineTo(x+sg*w/2,yB); } c.stroke(); }
  c.strokeStyle='#8a4b1f'; c.lineWidth=11; c.beginPath(); for(let y=yH+34;y<yB-10;y+=56){ c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); } c.stroke();
  c.strokeStyle='#c47a2c'; c.lineWidth=16; c.beginPath(); for(const sg of [-1,1]){ c.moveTo(x+sg*w/2,yH); c.lineTo(x+sg*w/2,yB); } c.stroke(); }
/* LES CISEAUX OUVERTS : pivot (x, y) ; deux lames qui se CROISENT au pivot, anneaux rouges en bas */
function ciseauxSd78P(c,x,y,{lueur=0}={}){ c.lineCap='round'; c.lineJoin='round';
  for(const sg of [-1,1]){ const bx=x+sg*78, by=y-150, hx=x-sg*50, hy=y+92;
    c.strokeStyle='#495057'; c.lineWidth=18; c.beginPath(); c.moveTo(hx,hy); c.lineTo(bx,by); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=11; c.beginPath(); c.moveTo(x,y); c.lineTo(bx,by); c.stroke();
    c.strokeStyle='#e03131'; c.lineWidth=11; c.beginPath(); c.arc(x-sg*62,y+122,30,0,7); c.stroke(); }
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
/* LE COIN D'UNE PAGE DE CAHIER : le coin en (x, y) (en bas à gauche), une page déchirée vers la droite (w) et vers le haut (h) ; les deux BORDS du coin en bleu foncé */
function coinCahierSd78P(c,x,y,w,h,{lueur=0}={}){ c.save(); c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y); c.lineTo(x+w*.92,y-h*.3); c.lineTo(x+w*.7,y-h*.42); c.lineTo(x+w*.55,y-h*.7); c.lineTo(x+w*.3,y-h*.82); c.lineTo(x+w*.12,y-h); c.lineTo(x,y-h); c.closePath();
  c.fillStyle='#fffdf5'; c.fill(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let yy=y-22;yy>y-h;yy-=22){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
  c.strokeStyle='#ff8787'; c.lineWidth=3; c.beginPath(); c.moveTo(x+40,y); c.lineTo(x+40,y-h); c.stroke(); c.restore();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); }
  c.strokeStyle='#1864ab'; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x+w,y); c.lineTo(x,y); c.lineTo(x,y-h); c.stroke(); }
/* Une LETTRE de choix dans un rond orange */
function lettreSd78P(c,T,t,l,x,y){ if(T<t) return; const R=30*Math.min(1.08,zoom(T,t,.4)); c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); ecrire(c,l,x,y+1,R*1.15,'#fff'); }
/* L'ACCROCHE : le ciel, la haie, le champ ; derrière la charrue (x < xP) la terre est labourée en sillons ; devant, le chaume */
function campagneSd78P(c,T,xP){ const g=c.createLinearGradient(0,-60,0,250); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-140,-60,1340,320);
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(1040,70,46,0,7); c.fill();
  c.fillStyle='#fff'; for(const [x,y] of [[760,60],[120,40]]){ c.beginPath(); c.arc(x,y,24,0,7); c.arc(x+30,y-10,30,0,7); c.arc(x+62,y,24,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; for(let x=-140;x<1220;x+=70){ c.beginPath(); c.arc(x,236,44,Math.PI,0); c.fill(); }
  c.fillStyle='#d9b36c'; c.fillRect(-140,236,1340,600); c.strokeStyle='#b08a3e'; c.lineWidth=3; for(let i=0;i<70;i++){ const x=(i*157)%1300-120, y=250+(i*61)%470; c.beginPath(); c.moveTo(x,y); c.lineTo(x+4,y-14); c.moveTo(x+10,y); c.lineTo(x+12,y-12); c.stroke(); }
  c.fillStyle='#7a4a24'; c.fillRect(-140,236,xP+140,600);
  /* les sillons labourés : parallèles (horizontaux), plus serrés au loin */
  for(const y of [256,282,312,348,390,440,498,566,644,730]){ c.strokeStyle='#a0663a'; c.lineWidth=y/40+3; c.beginPath(); c.moveTo(-140,y-y/60); c.lineTo(xP,y-y/60); c.stroke();
    c.strokeStyle='#3b2314'; c.lineWidth=y/60+2; c.beginPath(); c.moveTo(-140,y+y/80); c.lineTo(xP,y+y/80); c.stroke(); } }

FILMS['paralleles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.705, '01-ecart':11.645, '02-jamais':7.515, '03-penchees':9.63, '04-question':18.43, '04b-reponse':14.66, '05-question':15.33, '05b-reponse':12.905, '06-appris':9.815, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['paralleles'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:48px!important;line-height:1.08;min-height:0!important;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), eas=u=>u*u*(3-2*u), JA='#ffd43b';
  const finTitre=m0('Mathilde')-.08, tCo=m0('conductrice'), tDe=m0('Derrière'), tMo=m0('mouettes'), tSi=m0('sillons'), tPa=m0('parfaits');
  /* 01 : deux sillons, 2 carreaux au début, au milieu, au bout */
  const aSi=m1('sillons'), aDe=m1('début'), a2=m1('deux',2), aMi=m1('milieu'), a2b=m1('deux',3), aBo=m1('bout'), a2c=m1('deux',4), aNe=m1('ne');
  /* 02 : prolongées très loin */
  const bPr=m2('prolonge'), bJa=m2('jamais'), bPa=m2('parallèles');
  /* 03 : le champ tourne */
  const cTr=m3('travers'), cRe=m3("l'écart"), c2=m3('deux'), cPa=m3('parallèles'), cPe=m3('penchées');
  /* Q1 : 3 carreaux au début, 1 au bout */
  const d3=mq1('trois'), dDe=mq1('début'), dUn=mq1('un'), dBo=mq1('bout'), dPa=mq1('parallèles');
  /* R1 */
  const eCh=mr1('change'), ePr=mr1('prolonge'), eCo=mr1('coupent'), eA=lettreT('04b-reponse','A'), eRe=mr1('regarde'), ePl=mr1('prolonger'), eC=mr1('C'), eTr=mr1('trompe'), ePa=mr1('parallèles');
  /* Q2 */
  const fA=lettreT('05-question','A'), fB=lettreT('05-question','B'), fC=lettreT('05-question','C');
  /* R2 */
  const gMe=mr2('même'), gBa=mr2('bas'), gHa=mr2('haut'), gPa=mr2('parallèles'), gLa=mr2('lames'), gCr=mr2('croisent'), gBo=mr2('bords'), gCo=mr2('coupent'), gCi=mr2('coin');
  const tA1=mA('parallèles'), tA2=mA("l'écart"), tA3=mA('peuvent');
  /* Leçons 01-03 : repère local du champ (carreau 60), centre (520, 360) ; les deux sillons en y = −60 et y = +60 (2 carreaux), même direction (1, 0) */
  const CC=60, P=(lx,ly,k,th=0,cx=520,cy=360)=>[cx+k*(lx*Math.cos(th)-ly*Math.sin(th)),cy+k*(lx*Math.sin(th)+ly*Math.cos(th))];
  /* Q1/R1 : quadrillage de carreau 50, colonne i → x = −80 + 50 i, ligne j → y = 210 + 50 j ; A : (1,1)→(7,1) ; B : (1,4)→(7,2) ; prolongées, elles se coupent en (10,1) */
  const QX=i=>-80+50*i, QY=j=>210+50*j;
  const quad=c=>{ c.fillStyle='#7a4a24'; c.fillRect(QX(0),QY(0),550,250); c.strokeStyle='rgba(255,236,200,.42)'; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<=11;i++){ c.moveTo(QX(i),QY(0)); c.lineTo(QX(i),QY(5)); } for(let j=0;j<=5;j++){ c.moveTo(QX(0),QY(j)); c.lineTo(QX(11),QY(j)); } c.stroke(); c.strokeStyle='#4a2c14'; c.lineWidth=5; c.strokeRect(QX(0),QY(0),550,250); };
  /* Q2/R2 : les trois dessins */
  const troisDessins=(c,T,{lA=0,lB=0,lC=0}={})=>{ if(T>=fA) echelleSd78P(c,0,150,450,120,{lueur:lA}); if(T>=fB) ciseauxSd78P(c,205,300,{lueur:lB}); if(T>=fC) coinCahierSd78P(c,330,440,170,280,{lueur:lC});
    lettreSd78P(c,T,fA,'A',0,500); lettreSd78P(c,T,fB,'B',205,500); lettreSd78P(c,T,fC,'C',405,500); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'droites parallèles',470,52,58,ORANGE);
      apprisSd78P(c,T,1,-30,140,[`parallèles${NBSP}: elles`,'ne se coupent jamais'],tA1,{taille:56,coul:'#ffa94d'});
      apprisSd78P(c,T,2,-30,340,['le même écart','partout'],tA2,{taille:56,coul:JA});
      apprisSd78P(c,T,3,-30,540,['même quand elles','sont penchées'],tA3,{taille:56,coul:'#74c0fc'});
      if(T>=tA1){ const th=-eas(lu(T,tA3,1.2))*Math.PI/7.2, k=1; /* deux droites : direction (cos th, sin th), décalées de ±60 le long de la normale */
        c.save(); c.translate(950,400); c.rotate(th); if(T>=tA2) for(const lx of [-120,0,120]){ c.save(); c.translate(lx,0); ecartSd78P(c,0,-60,60,60,{u:lu(T,tA2+(lx+120)/600,.4),coul:JA}); c.restore(); }
        c.restore(); for(const ly of [-60,60]){ const [x1,y1]=P(-175,ly,k,th,950,400), [x2,y2]=P(175,ly,k,th,950,400); sillonSd78P(c,x1,y1,x2,y2,{lw:12,u:lu(T,tA1,.6)}); } } }
    else if(T>=r2){ /* l'échelle : même écart en bas et en haut */
      troisDessins(c,T,{lA:lu(T,gPa),lB:lu(T,gCr),lC:lu(T,gCi)});
      for(const [t,y] of [[gMe,412],[gHa,186]]) if(T>=t){ const u=lu(T,t,.4); c.fillStyle=`rgba(255,212,59,${.42*u})`; c.fillRect(-52,y-14,104,28); c.strokeStyle=JA; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-50*u,y); c.lineTo(50*u,y); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(-38,y-11); c.lineTo(-50,y); c.lineTo(-38,y+11); c.moveTo(38,y-11); c.lineTo(50,y); c.lineTo(38,y+11); c.stroke(); } }
      if(T>=gPa) marqueFA(c,72,500,true,{s:42,u:lu(T,gPa,.4)});
      if(T>=gCr) marqueFA(c,277,500,false,{s:42,u:lu(T,gCr,.4)});
      if(T>=gCo) marqueFA(c,477,500,false,{s:42,u:lu(T,gCo,.4)});
      piegeTA(c,T,'B',-54,572,['elles se croisent'],gLa,gCr,gCr+.6,{taille:50});
      piegeTA(c,T,'C',-54,668,['elles se coupent','au coin'],gBo,gCo,gCi+.4,{taille:46}); }
    else if(T>=q2){ /* où sont les parallèles ? */
      tracteurSd78P(c,48,138,.36,{T,charrue:false});
      troisDessins(c,T); }
    else if(T>=r1){ /* prolongées, elles se coupent plus loin */
      quad(c);
      const v=eas(lu(T,ePr,1.1)); c.save(); c.strokeStyle='#ffe066'; c.lineWidth=7; c.setLineDash([16,12]); c.lineCap='round'; c.beginPath();
      c.moveTo(QX(7),QY(1)); c.lineTo(QX(7)+(QX(10)-QX(7))*v,QY(1)); c.moveTo(QX(7),QY(2)); c.lineTo(QX(7)+(QX(10)-QX(7))*v,QY(2)+(QY(1)-QY(2))*v); c.stroke(); c.restore();
      sillonSd78P(c,QX(1),QY(1),QX(7),QY(1),{lw:12}); sillonSd78P(c,QX(1),QY(4),QX(7),QY(2),{lw:12});
      ecartSd78P(c,QX(1),QY(1),QY(4),50); ecartSd78P(c,QX(7),QY(1),QY(2),50);
      if(T>=eCo){ const z=Math.min(1.1,zoom(T,eCo,.4)); c.fillStyle='rgba(255,135,135,.45)'; c.beginPath(); c.arc(QX(10),QY(1),30*z,0,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(QX(10),QY(1),13*z,0,7); c.fill(); }
      et(c,T,eCh,'l’écart change',210,62,54,ROSE);
      et(c,T,eCo,'elles se coupent',240,150,50,ORANGE);
      piegeTA(c,T,'A',-54,545,['plus loin, si !'],eA,eRe,ePl+.3,{taille:50});
      piegeTA(c,T,'C',-54,655,['penchées, ce','n’est pas grave'],eC,eTr,ePa+.3,{taille:48}); }
    else if(T>=q1){ /* 3 carreaux au début, 1 au bout */
      tracteurSd78P(c,-10,170,.4,{T,charrue:false});
      quad(c); sillonSd78P(c,QX(1),QY(1),QX(7),QY(1),{lw:12}); sillonSd78P(c,QX(1),QY(4),QX(7),QY(2),{lw:12});
      ecartSd78P(c,QX(1),QY(1),QY(4),50,{u:lu(T,d3,.5)}); ecartSd78P(c,QX(7),QY(1),QY(2),50,{u:lu(T,dUn,.5)});
      et(c,T,d3,'3 carreaux',70,520,50,ORANGE); et(c,T,dUn,'1 carreau',300,600,50,ORANGE);
      et(c,T,dPa,`Parallèles${NBSP}?`,320,100,48,BLEU); }
    else if(T>=l3){ /* le champ tourne : toujours 2 carreaux */
      const th=-eas(lu(T,cTr,1.3))*Math.PI*22/180, k=.75;
      c.save(); c.translate(520,380); c.rotate(th); c.scale(k,k); c.translate(0,0); champSd78P(c,480,180,CC);
      for(const lx of [-300,240]) ecartSd78P(c,lx,-60,60,CC,{u:lu(T,c2,.5)}); c.restore();
      for(const ly of [-60,60]){ const [x1,y1]=P(-1500,ly,k,th,520,380), [x2,y2]=P(1500,ly,k,th,520,380); sillonSd78P(c,x1,y1,x2,y2,{lw:12}); }
      et(c,T,c2,'toujours 2 carreaux',300,70,52,ORANGE); et(c,T,cPa,'parallèles',220,170,54,VERT); et(c,T,cPe,`même penchées${NBSP}!`,800,675,54,BLEU); }
    else if(T>=l2){ /* prolongées très loin : jamais elles ne se coupent */
      const k=.9-.45*eas(lu(T,bPr,1)), v=eas(lu(T,bPr+.5,1.5));
      c.save(); c.translate(520,360); c.scale(k,k); champSd78P(c,600,240,CC); for(const lx of [-480,0,420]) ecartSd78P(c,lx,-60,60,CC); c.restore();
      for(const ly of [-60,60]){ const y=360+ly*k, xa=520-600*k+(-40-(520-600*k))*v, xb=520+600*k+(1080-(520+600*k))*v; sillonSd78P(c,xa,y,xb,y,{lw:12});
        if(v>=1){ c.fillStyle='#e3b77a'; for(const kk of [1,2,3]){ c.beginPath(); c.arc(-40-kk*17,y,5,0,7); c.arc(1080+kk*17,y,5,0,7); c.fill(); } } }
      et(c,T,bJa,'elles ne se coupent jamais',520,520,54,ROSE); et(c,T,bPa,'droites parallèles',520,200,62,VERT); }
    else if(T>=l1){ /* deux sillons : 2 carreaux au début, au milieu, au bout */
      c.save(); c.translate(520,360); c.scale(.9,.9); champSd78P(c,600,240,CC);
      ecartSd78P(c,-480,-60,60,CC,{u:lu(T,aDe,.5)}); ecartSd78P(c,0,-60,60,CC,{u:lu(T,aMi,.5)}); ecartSd78P(c,420,-60,60,CC,{u:lu(T,aBo,.5)}); c.restore();
      for(const ly of [-60,60]){ const [x1,y1]=P(-600,ly,.9), [x2,y2]=P(600,ly,.9); sillonSd78P(c,x1,y1,x2,y2,{lw:12,u:lu(T,aSi-.3,.8)}); }
      et(c,T,a2,'2 carreaux',115,630,50,ORANGE); et(c,T,a2b,'2 carreaux',547,630,50,ORANGE); et(c,T,a2c,'2 carreaux',925,630,50,ORANGE);
      et(c,T,aNe,'l’écart ne change jamais',520,75,56,ROSE); }
    else { /* l'accroche : Mathilde laboure, les mouettes suivent */
      const xT=330+22*T, xP=xT-150; campagneSd78P(c,T,xP);
      for(const [dx,y,s,ph] of [[-420,600,1.3,0],[-590,548,1.2,1.7]]) mouetteSd78P(c,xT+dx,y,s,{vol:0,a:T*2.4+ph,sens:1});
      tracteurSd78P(c,xT,606,1,{T});
      if(T>=tDe-.4) for(const [dx,y,s,ph] of [[-330,330,1.15,0],[-500,240,1.25,1.1],[-160,320,1.05,2.3]]){ const v=eas(lu(T,tDe-.4,1.6)); mouetteSd78P(c,xT+dx-260*(1-v),y+14*Math.sin(T*2+ph)-40*(1-v),s,{vol:1,a:T*5+ph,sens:1}); }
      et(c,T,finTitre+.08,'Mathilde',640,62,58,BLEU); et(c,T,tCo,'conductrice de tracteur',640,150,52,VERT);
      et(c,T,tMo,'les mouettes',130,450,52,ROSE); et(c,T,tPa,'des sillons parfaits',300,684,52,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Ces deux droites sont-elles parallèles${NBSP}?`,mq1('Ces'),mq1('deux'),mq1('droites'),mq1('sont-elles'),mq1('parallèles'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Oui, elles ne se touchent pas','oui'],['Non, l’écart change','non'],['Non, elles sont penchées','non',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`L’écart change${NBSP}!`,mr1("L'écart"),mr1('change'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Où vois-tu deux droites parallèles${NBSP}?`,mq2('Où'),mq2('vois-tu'),mq2('deux'),mq2('droites'),mq2('parallèles'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Les deux montants d’une échelle','montants'],['Les lames de ciseaux ouverts','lames'],['Les deux bords d’un coin de cahier','bords']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('Les montants d’une échelle',mr2('Les'),mr2('montants'),mr2("d'une"),mr2('échelle'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+9,'Droites<br>parallèles');
  return { clips,FIN,titre:"Les sillons de la conductrice de tracteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
