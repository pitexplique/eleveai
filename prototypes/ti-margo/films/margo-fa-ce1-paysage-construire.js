/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 08 : « La mosaïque de Samuel » (micro ce1_figure_construire), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-construire-paysage.json.
   Samuel, le mosaïste (tablier, genouillères, spatule), colle de petits carreaux sur un mur ; son modèle est sur papier quadrillé (chevalet).
   Reproduire : je compte les carreaux de chaque côté ; je pars d'un NŒUD ; je trace chaque côté à la règle en comptant ; le côté d'en face a la même longueur.
   Q1 : carré de 4 carreaux de côté, le côté du haut ? A 3, B 8, C 4 → C. Q2 : rectangle 5 × 2, le côté de gauche ? A 5, B 2, C 3 → B.
   Dessins communs : quadrillageRD (lot 5, sans lettres ni nombres), figureFA, coteFA, segmentRD. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Le motif de la mosaïque (et du modèle) : un soleil ; Y jaune, O orange, . bleu ciel */
const SOLEIL_FA8P=['Y...Y...Y','.Y..Y..Y.','..OOOOO..','..OOOOO..','YYOOOOOYY','..OOOOO..','..OOOOO..','.Y..Y..Y.','Y...Y...Y'];
const COUL_FA8P={Y:'#ffd43b',O:'#ff922b','.':'#4dabf7'};
const coulTuileFa8P=k=>COUL_FA8P[SOLEIL_FA8P[Math.floor(k/9)][k%9]];
/* L'atelier : le mur clair, le sol en carrelage */
function atelierFa8PE(c){ c.fillStyle='#f3e5d0'; c.fillRect(-170,-40,1396,540);
  c.fillStyle='rgba(176,137,104,.18)'; for(let y=-40;y<500;y+=60) for(let x=-170+((y/60)%2)*60;x<1226;x+=120) c.fillRect(x,y,116,56);
  c.fillStyle='#ced4da'; c.fillRect(-170,500,1396,300); c.strokeStyle='rgba(134,142,150,.5)'; c.lineWidth=3;
  for(let x=-170;x<1226;x+=90){ c.beginPath(); c.moveTo(x,500); c.lineTo(x,800); c.stroke(); } for(let y=545;y<800;y+=45){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); } }
/* La mosaïque sur le mur : n tuiles déjà collées (ligne par ligne, du haut), t = côté d'une tuile */
function mosaiqueFa8PE(c,x,y,t,n,{lueur=0}={}){ const W=9*t;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-26,y-26,W+52,W+52,24); c.fill(); }
  c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(x+8,y+9,W,W); c.fillStyle='#dee2e6'; c.fillRect(x,y,W,W);
  for(let k=0;k<Math.min(81,n);k++){ const i=k%9, j=Math.floor(k/9); c.fillStyle=coulTuileFa8P(k); c.fillRect(x+i*t+2,y+j*t+2,t-4,t-4);
    c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(x+i*t+4,y+j*t+4,t*.4,t*.2); } }
/* Le chevalet avec le modèle sur papier quadrillé : (x, y) = coin haut gauche du papier, w × h ; yBas = le sol */
function chevaletFa8PE(c,x,y,w,h,yBas,{lueur=0}={}){ c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.lineCap='round';
  c.beginPath(); c.moveTo(x+w*.2,y-10); c.lineTo(x+w*.05,yBas); c.moveTo(x+w*.8,y-10); c.lineTo(x+w*.95,yBas); c.moveTo(x+w/2,y+h); c.lineTo(x+w/2+30,yBas-10); c.stroke();
  c.fillStyle='#a5703f'; c.fillRect(x-14,y+h,w+28,16);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-22,y-22,w+44,h+44,20); c.fill(); }
  c.fillStyle='#fff'; c.fillRect(x,y,w,h); c.strokeStyle='#adb5bd'; c.lineWidth=2; c.strokeRect(x,y,w,h);
  const t=Math.min(w,h)*.8/9, ox=x+(w-9*t)/2, oy=y+(h-9*t)/2;
  for(let k=0;k<81;k++){ const i=k%9, j=Math.floor(k/9); c.fillStyle=coulTuileFa8P(k); c.fillRect(ox+i*t,oy+j*t,t,t); }
  c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=1.5; for(let i=0;i<=9;i++){ c.beginPath(); c.moveTo(ox+i*t,oy); c.lineTo(ox+i*t,oy+9*t); c.moveTo(ox,oy+i*t); c.lineTo(ox+9*t,oy+i*t); c.stroke(); } }
/* Étiquette sur DEUX lignes (même allure qu'etiquetteME) : « petits carreaux » au-dessus des bocaux, sans toucher le chevalet ni la table */
function etiquette2Fa8PE(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, lh=t*1.12, h=2*lh+t*.4;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-lh/2+t*.04); c.fillText(l2,x,y+lh/2+t*.04); c.restore(); }
/* La petite table et les bocaux de carreaux de couleur */
function bocauxFa8PE(c,x,yBas,{lueur=0}={}){ const yT=yBas-110;
  c.fillStyle='#a5703f'; c.fillRect(x-10,yT,190,16); c.fillStyle='#8a5a2b'; c.fillRect(x,yT+16,14,94); c.fillRect(x+156,yT+16,14,94);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-20,yT-130,210,140,24); c.fill(); }
  ['#ffd43b','#ff922b','#4dabf7'].forEach((cl,k)=>{ const bx=x+k*60, by=yT-100;
    c.fillStyle='rgba(208,235,255,.55)'; c.beginPath(); c.roundRect(bx,by,54,100,10); c.fill();
    c.fillStyle=cl; for(let r=0;r<5;r++) for(let q=0;q<3;q++) c.fillRect(bx+5+q*16+(r%2)*4,by+30+r*13,12,10);
    c.strokeStyle='rgba(73,80,87,.6)'; c.lineWidth=3; c.beginPath(); c.roundRect(bx,by,54,100,10); c.stroke();
    c.fillStyle='#868e96'; c.fillRect(bx-3,by-12,60,16); }); }
/* SAMUEL, le mosaïste, debout, tourné vers le mur (à gauche) : tablier gris, tee-shirt vert, genouillères, barbe courte ;
   la main gauche presse une tuile (couleur tuile) sur le mur, la droite tient la spatule */
function samuelFa8PE(c,x,yBas,s=1,{T=0,tuile='#ffd43b'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-50,-220,44,212,14); c.roundRect(6,-220,44,212,14); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-64,-24,60,26,10); c.roundRect(2,-24,60,26,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-54,-120,52,46,12); c.roundRect(2,-120,52,46,12); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-72,-430,144,226,36); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-58,-380,116,250,12); c.fill(); c.fillStyle='#495057'; c.fillRect(-36,-250,72,40);
  c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.moveTo(-50,-378); c.lineTo(-30,-424); c.moveTo(50,-378); c.lineTo(30,-424); c.stroke();
  /* bras gauche tendu vers le mur, la tuile dans la main */
  const p=Math.sin(T*3)*4;
  c.strokeStyle='#2f9e44'; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-400); c.lineTo(-112,-352); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=24; c.beginPath(); c.moveTo(-112,-352); c.lineTo(-160+p,-338); c.stroke();
  c.fillStyle=tuile; c.fillRect(-196+p,-354,30,30); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=2; c.strokeRect(-196+p,-354,30,30);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-166+p,-338,17,0,7); c.fill();
  /* bras droit : la spatule */
  c.strokeStyle='#2f9e44'; c.lineWidth=30; c.beginPath(); c.moveTo(56,-400); c.lineTo(84,-320); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=24; c.beginPath(); c.moveTo(84,-320); c.lineTo(70,-250); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(60,-262,14,40); c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(52,-222); c.lineTo(84,-222); c.lineTo(76,-186); c.lineTo(60,-186); c.closePath(); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(68,-250,16,0,7); c.fill();
  /* la tête, tournée un peu vers le mur */
  c.fillStyle=PEAU; c.fillRect(-16,-460,32,36); c.beginPath(); c.arc(-4,-498,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-4,-512,52,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(-4,-488,48,.12*Math.PI,.88*Math.PI); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(-6,-484,24,11,0,0,7); c.fill();
  c.strokeStyle='#5c2e0e'; c.lineWidth=4; c.beginPath(); c.arc(-8,-486,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-26,-506,6,0,7); c.arc(12,-506,6,0,7); c.fill();
  c.restore(); }
/* Le fond calme des explications : l'établi en bois, une grande feuille quadrillée posée dessus */
function fondFa8PE(c){ c.fillStyle='#c8894e'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(90,50,20,.22)'; c.lineWidth=3; for(let y=-20;y<760;y+=56){ c.beginPath(); c.moveTo(-170,y); c.quadraticCurveTo(528,y+12,1226,y); c.stroke(); } }
function feuilleFa8PE(c,G,m=26){ const W=G.cols*G.s, H=G.rows*G.s; c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(G.x-m+10,G.y-m+12,W+2*m,H+2*m);
  c.fillStyle='#fff'; c.fillRect(G.x-m,G.y-m,W+2*m,H+2*m); }
/* La règle posée le long d'un trait (A → B), du côté « cote » (1 = à gauche du sens A → B, −1 = à droite) */
function regleFa8PE(c,A,B,{cote=1,larg=52,alpha=1,e=40}={}){ if(alpha<=0) return; const L=Math.hypot(B[0]-A[0],B[1]-A[1])||1, ux=(B[0]-A[0])/L, uy=(B[1]-A[1])/L, nx=uy*cote, ny=-ux*cote;
  const P=(s,d)=>[A[0]+ux*s+nx*d,A[1]+uy*s+ny*d];
  c.save(); c.globalAlpha=alpha; c.fillStyle='rgba(255,232,163,.92)'; c.strokeStyle='#b08900'; c.lineWidth=4;
  c.beginPath(); c.moveTo(...P(-e,4)); c.lineTo(...P(L+e,4)); c.lineTo(...P(L+e,4+larg)); c.lineTo(...P(-e,4+larg)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=2.5; for(let s=-e+10;s<L+e;s+=18){ c.beginPath(); c.moveTo(...P(s,4)); c.lineTo(...P(s,4+(Math.round((s+e)/18)%2?10:18))); c.stroke(); }
  c.restore(); }
/* Le crayon (pointe en (x, y)) */
function crayonFa8PE(c,x,y,{a=-.8,z=1,s=1}={}){ if(z<=0) return; const k=s*Math.min(1.1,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(0,0); c.lineTo(34,-12); c.lineTo(34,12); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(0,0); c.lineTo(12,-4); c.lineTo(12,4); c.closePath(); c.fill();
  c.fillStyle='#fab005'; c.fillRect(34,-12,190,24); c.fillStyle='#e8590c'; c.fillRect(34,-4,190,8);
  c.fillStyle='#ffa8a8'; c.beginPath(); c.roundRect(224,-12,30,24,6); c.fill(); c.restore(); }
/* Un petit numéro de comptage, rond blanc, dans un carreau */
function numFa8PE(c,x,y,txt,v,{taille=34,coul='#c92a2a'}={}){ if(!(v>0)) return; const s=Math.min(1.15,v); c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.arc(0,0,taille*.72,0,7); c.fill(); c.strokeStyle=coul; c.lineWidth=3; c.stroke();
  c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=coul; c.fillText(txt,0,taille*.05); c.restore(); }
/* Le carreau éclairé (comptage) : la case colonne i, ligne j (j = 1 en bas) */
function carreauFa8PE(c,G,i,j,v,coul='255,212,59'){ if(!(v>0)) return; const x=G.x+i*G.s, y=G.y+(G.rows-j)*G.s;
  c.fillStyle=`rgba(${coul},${.75*Math.min(1,v)})`; c.fillRect(x+3,y+3,G.s-6,G.s-6); }

FILMS['construire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.895,'01-compter':8.69,'02-tracer':6.29,'03-en-face':5.595,'04-question':16.0,'04b-reponse':6.545,
    '05-question':17.495,'05b-reponse':6.335,'06-appris':9.765,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compter':1.2,'02-tracer':1.2,'03-en-face':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,tr,ef,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme au lot 5 et aux épisodes 01, 03, 05, 06) : zone visible ≈ x −10..1040, y 20..640 */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repFa8P #carte .q{margin-bottom:36px;font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSamuel0=m0('Samuel'), tMosa0=m0('mosaïste'), tCarreaux0=m0('carreaux'), tGrands0=m0('grands'), tIl0=m0('Il'),
    tModeles0=m0('modèles'), tQuadr0=m0('quadrillage');
  const m1=(w,n=1)=>mot('01-compter',w,n), tCompte1=m1('compte'), tCote1=m1('côté'), tCe1=m1('Ce'), tSix1=m1('six'), tLong1=m1('long'), tTrois1=m1('trois'), tHaut1=m1('haut');
  const m2=(w,n=1)=>mot('02-tracer',w,n), tNoeud2=m2('nœud'), tPuis2=m2('Puis'), tTrace2=m2('trace'), tRegle2=m2('règle'), tCarreaux2=m2('carreaux');
  const m3=(w,n=1)=>mot('03-en-face',w,n), tManque3=m3('manque'), tRegarde3=m3('regarde'), tFace3=m3('face'), tMeme3=m3('même'), tLongueur3=m3('longueur');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTraceQ1=mq1('trace'), tQuatreQ1=mq1('quatre'), tCoteQ1=mq1('côté'), tCombienQ1=mq1('Combien'), tHautQ1=mq1('haut');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTous1=mr1('tous'), tMeme1=mr1('même'), tLongueur1=mr1('longueur'), tQuatre1=mr1('quatre');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRectQ2=mq2('rectangle'), tCinqQ2=mq2('cinq'), tDeuxQ2=mq2('deux'), tManqueQ2=mq2('manque'), tGaucheQ2=mq2('gauche'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tGauche2=mr2('gauche'), tFace2=mr2('face'), tDroite2=mr2('droite'), tDeux2=mr2('deux');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCompteA=mA('compte'), tChaqueA=mA('chaque'), tParsA=mA('pars'), tNoeudA=mA('nœud'), tCoteA=mA('côté',2), tMemeA=mA('même');
  const finTitre=tSamuel0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a', VERT='#2b8a3e';
  /* les explications (01 à 03) : la grande feuille quadrillée ; le rectangle de 6 sur 3 part du nœud (2, 1) */
  const G1={x:55,y:160,s:75,cols:11,rows:6};   /* 3 colonnes à gauche du rectangle (place pour « de haut ») */
  const N=(G,i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s], CC=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-j+.5)*G.s];
  const R1=[N(G1,3,4),N(G1,9,4),N(G1,9,1),N(G1,3,1)];   /* haut gauche, haut droit, bas droit, bas gauche */
  const PAL=['#ffa8a8','#ffd43b','#74c0fc','#8ce99a'];
  /* les carreaux coloriés du rectangle (dessinés ici : LETTRES_RD n'a que 8 lettres, la colonne 8 n'aurait pas de nom) */
  const casesR1=c=>{ for(let i=3;i<9;i++) for(let j=2;j<=4;j++){ const [a,b]=CC(G1,i,j); c.fillStyle=PAL[(i-1+j)%4]; c.fillRect(a-G1.s/2+3,b-G1.s/2+3,G1.s-6,G1.s-6); } };
  /* les questions (x < 512) */
  const GQ1={x:40,y:120,s:66,cols:7,rows:7}, SQ=[N(GQ1,1,6),N(GQ1,5,6),N(GQ1,5,2),N(GQ1,1,2)];
  const GQ2={x:40,y:120,s:66,cols:7,rows:7}, RQ=[N(GQ2,1,4),N(GQ2,6,4),N(GQ2,6,2),N(GQ2,1,2)];
  const quad=(c,G,o={})=>quadrillageRD(c,G,{fond:'#fff',trait:'#74c0fc',lw:3,lettres:false,nombres:false,...o});
  /* tracer un chemin de nœuds au fil de u (le crayon au bout) ; renvoie la pointe */
  function chemin(c,pts,u,{coul='#212529',lw=9,crayon=true}={}){ if(u<=0) return null; u=Math.min(1,u);
    const L=[]; let tot=0; for(let k=0;k<pts.length-1;k++){ L.push(Math.hypot(pts[k+1][0]-pts[k][0],pts[k+1][1]-pts[k][1])); tot+=L[k]; }
    let reste=tot*u, P=pts[0]; c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...pts[0]);
    for(let k=0;k<L.length&&reste>0;k++){ const fr=Math.min(1,reste/L[k]); reste-=L[k]; P=[pts[k][0]+(pts[k+1][0]-pts[k][0])*fr,pts[k][1]+(pts[k+1][1]-pts[k][1])*fr]; c.lineTo(...P); }
    c.stroke(); if(crayon&&u<1) crayonFa8PE(c,P[0],P[1],{a:-.9,s:.8}); return P; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const icone=(t,y,k)=>{ if(T<t) return; const z=zoom(T,t,.4); c.save(); c.translate(80,y); c.scale(z,z);
        c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2; for(let i=-1;i<=2;i++){ c.beginPath(); c.moveTo(-50+i*30,-40); c.lineTo(-50+i*30,50); c.stroke(); c.beginPath(); c.moveTo(-80,-10+i*30); c.lineTo(40,-10+i*30); c.stroke(); }
        if(k===0){ c.fillStyle='rgba(255,212,59,.75)'; c.fillRect(-48,-8,26,26); c.fillRect(-18,-8,26,26); c.fillRect(12,-8,26,26); }
        if(k===1){ c.fillStyle='#ff6b6b'; c.beginPath(); c.arc(-50,50,10,0,7); c.fill(); }
        if(k===2){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.moveTo(-50,-40); c.lineTo(40,-40); c.moveTo(-50,50); c.lineTo(40,50); c.stroke(); }
        c.restore(); };
      icone(tCompteA,250,0); icone(tParsA,410,1); icone(tCoteA,550,2);
      if(T>=tCompteA) ecrire(c,'je compte les carreaux',190,230,50*zoom(T,tCompteA,.4),CRAIE.blanc,'left');
      if(T>=tChaqueA) ecrire(c,'de chaque côté',190,295,50*zoom(T,tChaqueA,.4),CRAIE.blanc,'left');
      if(T>=tParsA) ecrire(c,`je pars d'un nœud`,190,410,50*zoom(T,tParsA,.4),CRAIE.blanc,'left');
      if(T>=tNoeudA) ecrire(c,'●',640,410,40*zoom(T,tNoeudA,.4),'#ff6b6b','left');
      if(T>=tCoteA) ecrire(c,`le côté d'en face${NBSP}:`,190,530,50*zoom(T,tCoteA,.4),CRAIE.blanc,'left');
      if(T>=tMemeA) ecrire(c,'même longueur',190,595,50*zoom(T,tMemeA,.4),CRAIE.jaune,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : rectangle 5 × 2, le côté de gauche manque ; réponse : il se trace en face du côté de droite */
      fondFa8PE(c); feuilleFa8PE(c,GQ2,22); quad(c,GQ2); const enR=T>=r2;
      const z=enR?1:zoom(T,tRectQ2-.2,.45);
      if(z>0){ c.save(); const [gx,gy]=[(RQ[0][0]+RQ[1][0])/2,(RQ[0][1]+RQ[2][1])/2]; c.translate(gx,gy); c.scale(Math.min(1.08,z),Math.min(1.08,z)); c.translate(-gx,-gy);
        const lc={}; if(enR&&T>=tDroite2-.3) lc[1]=1;
        const bl=!enR&&T>=tGaucheQ2||enR&&T<tDroite2?.55+.45*Math.sin(T*7):0;
        figureFA(c,RQ,{coul:null,trait:'#d9480f',lw:9,ombre:false,lueurCotes:lc,pointille:{3:Math.max(.35,bl)}});
        c.restore(); }
      if(T>=tCinqQ2||enR) coteFA(c,...RQ[3],...RQ[2],'5',{dec:-44,taille:44,vis:enR?1:zoom(T,tCinqQ2,.45),coul:ROSE});
      if(T>=tDeuxQ2||enR) coteFA(c,...RQ[2],...RQ[1],'2',{dec:62,taille:44,vis:enR?1:zoom(T,tDeuxQ2,.45),coul:BLEU,lueur:enR&&T>=tDroite2?1:0});
      if(!enR){ if(T>=tCombienQ2) rondNombreE(c,'?',RQ[0][0]+64,(RQ[0][1]+RQ[3][1])/2,40,{z:zoom(T,tCombienQ2,.5),coul:ORANGE}); tab.maj(); return; }
      /* le côté de gauche se trace : 1, 2 */
      const t0=tDroite2+.35, d=(tDeux2-t0)/2;
      chemin(c,[RQ[0],RQ[3]],entreE(T,t0,tDeux2),{coul:'#d9480f',lw:9});
      for(let k=0;k<2;k++){ const tk=t0+(k+1)*d-.05; if(T>=tk){ const [x,y]=CC(GQ2,0,4-k); numFa8PE(c,x,y,String(k+1),zoom(T,tk,.35),{taille:32}); } }
      if(T>=tDeux2) coteFA(c,...RQ[0],...RQ[3],'2',{dec:62,taille:44,vis:zoom(T,tDeux2,.45),coul:BLEU,lueur:1});
      if(T>=tFace2) etiquetteME(c,'en face',(RQ[0][0]+RQ[1][0])/2,RQ[0][1]-84,46,{z:zoom(T,tFace2,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le carré commencé (gauche, bas, droite), le côté du haut manque ; réponse : il se trace, 1, 2, 3, 4 */
      fondFa8PE(c); feuilleFa8PE(c,GQ1,22); quad(c,GQ1,{noeuds:[[1,6,1]]}); const enR=T>=r1;
      const u=enR?1:entreE(T,tTraceQ1,tCoteQ1+.4);
      const lc=enR&&T>=tTous1&&T<tLongueur1+.4?.9:0;
      if(lc>0) figureFA(c,SQ,{coul:null,trait:'rgba(0,0,0,0)',lw:9,ombre:false,lueurCotes:{1:lc,2:lc,3:lc}});
      chemin(c,[SQ[0],SQ[3],SQ[2],SQ[1]],u,{coul:'#1864ab',lw:9});
      if(T>=tQuatreQ1||enR) coteFA(c,...SQ[3],...SQ[2],'4',{dec:-44,taille:44,vis:enR?1:zoom(T,tQuatreQ1,.45),coul:ROSE});
      if(!enR){ const bl=T>=tHautQ1?.55+.45*Math.sin(T*7):0; if(bl>0){ c.save(); c.setLineDash([14,12]); c.strokeStyle=`rgba(224,49,49,${bl})`; c.lineWidth=9; c.beginPath(); c.moveTo(...SQ[0]); c.lineTo(...SQ[1]); c.stroke(); c.restore(); }
        if(T>=tCombienQ1) rondNombreE(c,'?',(SQ[0][0]+SQ[1][0])/2,SQ[0][1]-62,40,{z:zoom(T,tCombienQ1,.5),coul:ORANGE});
        tab.maj(); return; }
      const t0=tLongueur1-.1, d=(tQuatre1-t0)/4;
      chemin(c,[SQ[0],SQ[1]],entreE(T,t0,tQuatre1),{coul:'#1864ab',lw:9});
      for(let k=0;k<4;k++){ const tk=t0+(k+1)*d-.05; if(T>=tk){ const [x,y]=CC(GQ1,1+k,6); numFa8PE(c,x,y,String(k+1),zoom(T,tk,.35)); } }
      if(T>=tQuatre1) coteFA(c,...SQ[0],...SQ[1],'4',{dec:44,taille:44,vis:zoom(T,tQuatre1,.45),coul:ROSE,lueur:1});
      if(T>=tMeme1) etiquetteME(c,'même longueur',238,548,40,{z:zoom(T,tMeme1,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=ef){ /* s'il manque un côté : le côté d'en face a la même longueur */
      fondFa8PE(c); feuilleFa8PE(c,G1); quad(c,G1); casesR1(c);
      const bl=T<tLongueur3?.55+.45*Math.sin(T*7):0, lc={}; if(T>=tFace3) lc[2]=1;
      figureFA(c,R1,{coul:null,trait:'#212529',lw:9,ombre:false,lueurCotes:lc,pointille:{0:Math.max(.3,bl)}});
      if(T>=tLongueur3-.2){ chemin(c,[R1[0],R1[1]],entreE(T,tLongueur3-.2,tLongueur3+.6),{lw:9}); }
      if(T>=tManque3&&T<tRegarde3) etiquetteME(c,'il manque un côté',505,90,48,{z:zoom(T,tManque3,.45),coul:ROUGE});
      if(T>=tRegarde3&&T<tMeme3) etiquetteME(c,"le côté d'en face",505,90,48,{z:zoom(T,tRegarde3,.45),coul:ROSE});
      if(T>=tMeme3) etiquetteME(c,'même longueur',505,90,52,{z:zoom(T,tMeme3,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=tr){ /* je pars d'un nœud, puis je trace à la règle en comptant les carreaux */
      fondFa8PE(c); feuilleFa8PE(c,G1);
      const lN=T>=tNoeud2-.1?zoom(T,tNoeud2-.1,.45):0; quad(c,G1,{noeuds:[[3,1,lN]]});
      if(T>=tNoeud2) etiquetteME(c,'départ',N(G1,3,1)[0]-105,N(G1,3,1)[1]+50,40,{z:zoom(T,tNoeud2,.45),coul:ROUGE});
      if(T>=tNoeud2&&T<tPuis2) etiquetteME(c,'un nœud',505,95,52,{z:zoom(T,tNoeud2,.45),coul:ROUGE});
      const t0=tTrace2, d=(tCarreaux2+.6-t0)/9, u=entreE(T,t0,t0+9*d);
      /* la règle le long du côté en cours */
      if(T>=t0-.4){ const seg=u<6/9?0:1, A=seg?R1[2]:R1[3], B=seg?R1[1]:R1[2]; regleFa8PE(c,A,B,{cote:1,e:seg?6:40,alpha:T<t0?entreE(T,t0-.4,t0):(u>=1?1-entreE(T,t0+9*d,t0+9*d+.5):1)}); }
      chemin(c,[R1[3],R1[2],R1[1]],u,{lw:9});
      for(let k=0;k<9;k++){ const tk=t0+(k+1)*d-.08; if(T>=tk){ const [x,y]=k<6?CC(G1,3+k,1):CC(G1,9,2+(k-6)); numFa8PE(c,x,y,String(k<6?k+1:k-5),zoom(T,tk,.35),{coul:k<6?ROSE:BLEU}); } }
      if(T>=tRegle2) etiquetteME(c,'à la règle',505,95,52,{z:zoom(T,tRegle2,.45),coul:'#8a5a2b'});
      tab.maj(); return; }

    if(T>=cp){ /* je compte les carreaux de chaque côté : 6 de long, 3 de haut */
      fondFa8PE(c); feuilleFa8PE(c,G1);
      quad(c,G1); casesR1(c); figureFA(c,R1,{coul:null,trait:'#212529',lw:9,ombre:false});
      const d6=(tSix1-tCe1)/6; for(let k=0;k<6;k++){ const tk=tCe1+k*d6; if(T>=tk) carreauFa8PE(c,G1,3+k,4,entreE(T,tk,tk+.15)); }
      const d3=(tTrois1-tLong1)/3; for(let k=1;k<3;k++){ const tk=tLong1+k*d3; if(T>=tk) carreauFa8PE(c,G1,3,4-k,entreE(T,tk,tk+.15),'116,192,252'); }
      if(T>=tTrois1-.05) carreauFa8PE(c,G1,3,4,1,'116,192,252');
      if(T>=tSix1) coteFA(c,...R1[0],...R1[1],'6',{dec:44,taille:50,vis:zoom(T,tSix1,.45),coul:ROSE,lueur:T<tLong1+.3?1:0});
      if(T>=tTrois1) coteFA(c,...R1[3],...R1[0],'3',{dec:48,taille:50,vis:zoom(T,tTrois1,.45),coul:BLEU,lueur:T<tHaut1+.4?1:0});
      if(T>=tCompte1) etiquetteME(c,'je compte les carreaux',505,90,46,{z:zoom(T,tCompte1,.45),coul:'#495057'});
      if(T>=tLong1) etiquetteME(c,'de long',650,266,42,{z:zoom(T,tLong1,.45),coul:ROSE});
      if(T>=tHaut1) etiquetteME(c,'de haut',160,500,40,{z:zoom(T,tHaut1,.45),coul:BLEU});
      tab.maj(); return; }

    /* l'accroche : l'atelier ; la mosaïque sur le mur, Samuel colle une tuile ; le chevalet du modèle ; les bocaux de carreaux */
    atelierFa8PE(c);
    const n=Math.min(80,55+Math.floor(Math.max(0,T-finTitre)*1.7));
    mosaiqueFa8PE(c,40,70,36,n,{lueur:T>=tGrands0&&T<tIl0?1:0});
    chevaletFa8PE(c,690,205,180,180,630,{lueur:T>=tModeles0?1:0});
    bocauxFa8PE(c,870,630,{lueur:T>=tCarreaux0&&T<tGrands0?1:0});
    samuelFa8PE(c,540,630,1,{T,tuile:coulTuileFa8P(n)});
    if(T>=tSamuel0&&T<tModeles0) etiquetteME(c,'Samuel',690,128,48,{z:zoom(T,tSamuel0,.45),coul:BLEU});
    if(T>=tMosa0) etiquetteME(c,'mosaïste',202,450,48,{z:zoom(T,tMosa0,.45),coul:'#8a5a2b'});
    if(T>=tCarreaux0) etiquette2Fa8PE(c,'petits','carreaux',962,338,28,{z:zoom(T,tCarreaux0,.45),coul:ORANGE});
    if(T>=tQuadr0) etiquetteME(c,'un quadrillage',780,150,40,{z:zoom(T,tQuadr0,.45),coul:BLEU});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Samuel trace un carré'),qa('de quatre carreaux'),qa('de côté.'),qa('Combien de carreaux'),qa(`pour le côté du haut${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Ce rectangle a'),qb('cinq carreaux de long,'),qb('et deux carreaux'),qb('de haut.'),qb('Il manque'),qb('le côté de gauche.'),qb(`Combien de carreaux${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['8',tqa('B'),tqa('huit')],['4',tqa('C'),tqa('quatre',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Dans un carré,'),ra('tous les côtés'),ra(`ont la même longueur${NBSP}:`),ra('quatre carreaux.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5',tqb('A',2),tqb('cinq',2)],['2',tqb('B'),tqb('deux',2)],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Le côté de gauche'),rb('est en face'),rb(`du côté de droite${NBSP}:`),rb('deux carreaux.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  const sv=`<svg width="440" height="264" viewBox="0 0 250 150" style="vertical-align:middle"><rect width="250" height="150" fill="#fff"/><g stroke="#74c0fc" stroke-width="2">`+
    [0,1,2,3,4,5,6,7,8].map(i=>`<line x1="${10+i*29}" y1="10" x2="${10+i*29}" y2="140"/>`).join('')+[0,1,2,3,4].map(j=>`<line x1="10" y1="${10+j*32.5}" x2="242" y2="${10+j*32.5}"/>`).join('')+
    `</g><rect x="39" y="42.5" width="174" height="65" fill="#ffd8a8" stroke="#212529" stroke-width="6"/><circle cx="39" cy="107.5" r="8" fill="#e03131"/></svg>`;
  miniPaysageE(outils,fin('01-compter')-.3,`Reproduire<br>${sv}`);
  return { clips,FIN,titre:'La mosaïque de Samuel',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,tr,ef,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repFa8P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
