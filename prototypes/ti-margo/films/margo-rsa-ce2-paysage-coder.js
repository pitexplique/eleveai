/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 83 : « Le labyrinthe du tailleur de haies » (micro ce2_algo_deplacement), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-coder-paysage.json.
   Mathis, tailleur de haies (gants, lunettes, taille-haie), entretient un labyrinthe de verdure et code son chemin.
   Coder : à chaque étape une direction + un nombre de cases ; « 3 →, 2 ↑ » ; une flèche par case (5) ou regrouper (2 instructions).
   Q1 : le chemin 2 ↑, 4 →, 1 ↓ ; quel code ? A 4 →, 2 ↑, 1 ↓ ; B 2 ↑, 4 →, 1 ↓ ; C 2 ↑, 4 →, 1 ↑ → B (A : l'ordre changé, il se cogne ; C monte).
   Q2 : aller à 4 → et 2 ↑ ; combien d'instructions au minimum ? A 2, B 6, C 4 → A (6 = une flèche par case, 4 + 2).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Th83P.
   ============================================================ */

function etiquetteLignesTh83P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Le jardin : pelouse claire */
function jardinTh83PE(c){ c.fillStyle='#d3f9d8'; c.fillRect(-100,0,1260,720); c.fillStyle='#b2f2bb';
  for(let k=0;k<60;k++){ const x=(k*131)%1160-40, y=(k*97)%720; c.fillRect(x,y,6,14); } }
/* Le sol en cases : G = {x, y, s, cols, rows} ; centre de la case (i, j), j depuis le bas */
function solTh83P(c,G){ const {x,y,s,cols,rows}=G; c.fillStyle='#f4e3c1'; c.fillRect(x,y,cols*s,rows*s); c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=3;
  for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); } }
const caseTh83=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-1-j+.5)*G.s];
/* Les haies : segments sur les lignes du quadrillage, en coordonnées de croisements [x1, y1, x2, y2] (x vers la droite, y depuis le BAS) */
function haiesTh83P(c,G,murs,{bord=true}={}){ const P=(a,b)=>[G.x+a*G.s,G.y+(G.rows-b)*G.s];
  const tous=[...murs]; if(bord) tous.push([0,0,G.cols,0],[0,G.rows,G.cols,G.rows],[0,0,0,G.rows],[G.cols,0,G.cols,G.rows]);
  for(const [lw,coul] of [[G.s*.32,'#1b4d2b'],[G.s*.24,'#2f9e44']]){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
    for(const [a,b,d,e] of tous){ c.beginPath(); c.moveTo(...P(a,b)); c.lineTo(...P(d,e)); c.stroke(); } }
  c.fillStyle='#51cf66'; for(const [a,b,d,e] of tous){ const n=Math.max(1,Math.round(Math.hypot(d-a,e-b)*2)); for(let k=0;k<=n;k++){ const [x,y]=P(a+(d-a)*k/n,b+(e-b)*k/n); c.beginPath(); c.arc(x+3,y-3,G.s*.06,0,7); c.fill(); } } }
/* Une flèche de chemin de la case p à la case q (dans la grille) */
function cheminTh83P(c,G,p,q,{u=1,coul='#e8590c',lw=10}={}){ const [a,b]=caseTh83(G,...p), [m,n]=caseTh83(G,...q); flecheRD(c,a,b,a+(m-a)*Math.min(1,u),b+(n-b)*Math.min(1,u),{u:1,coul,lw}); }
/* MATHIS, le tailleur de haies : tenue verte, lunettes de protection, gros gants, taille-haie à longue lame */
function mathisTh83PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.fillRect(-44,-170,36,170); c.fillRect(8,-170,36,170); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-52,-16,52,18,6); c.roundRect(4,-16,52,18,6); c.fill();
  c.fillStyle='#37b24d'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill(); c.fillStyle='#fab005'; c.fillRect(-70,-260,140,12);
  const lv=Math.sin(T*6)*5; c.strokeStyle='#37b24d'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-110,-300); c.lineTo(-150,-300+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(20,-300); c.lineTo(-60,-290+lv); c.stroke();
  /* le taille-haie : moteur orange, longue lame à dents */
  c.save(); c.translate(-110,-296+lv); c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-40,-24,90,48,12); c.fill();
  c.fillStyle='#adb5bd'; c.fillRect(-230,-8,190,16); c.fillStyle='#495057'; for(let X=-226;X<-44;X+=14){ c.fillRect(X,-14,6,28); } c.restore();
  c.fillStyle='#8b5a2b'; c.beginPath(); c.arc(-150,-300+lv,20,0,7); c.arc(-60,-290+lv,20,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-486,52,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='rgba(116,192,252,.55)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-40,-484,80,30,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-469,5,0,7); c.arc(18,-469,5,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-446,13,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore();
  /* les feuilles qui volent */
  c.fillStyle='#40c057'; for(let k=0;k<6;k++){ const a=T*1.5+k*1.1, X=x-235*s+Math.cos(a*1.3)*40+k*8, Y=yBas-300*s-((T*60+k*37)%120); c.beginPath(); c.ellipse(X,Y,9,5,a,0,7); c.fill(); } }

FILMS['coder']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.8,'01-coder':6.075,'02-code':8.475,'03-regrouper':8.125,'04-question':20.33,'04b-reponse':14.355,
    '05-question':17.74,'05b-reponse':14.38,'06-appris':9.43,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-coder':1.2,'02-code':1.2,'03-regrouper':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,cd,rg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMathis0=m0('Mathis'), tTailleur0=m0('tailleur'), tLaby0=m0('labyrinthe'), tCode0=m0('code');
  const m1=(w,k=1)=>mot('01-coder',w,k), tEtape1=m1('étape'), tDir1=m1('direction'), tNombre1=m1('nombre'), tCases1=m1('cases');
  const m2=(w,k=1)=>mot('02-code',w,k), tTrois2=m2('trois'), tDroite2=m2('droite'), tDeux2=m2('deux'), tHaut2=m2('haut'), tCode2=m2('code'), tTroisB2=m2('trois',2), tDeuxB2=m2('deux',2);
  const m3=(w,k=1)=>mot('03-regrouper',w,k), tFleche3=m3('flèche'), tCinq3=m3('cinq'), tRegr3=m3('regrouper'), tInstr3=m3('instructions');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCodeQ1=mq1('code');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tDeux1=mr1('deux'), tHaut1=mr1('haut'), tQuatre1=mr1('quatre'), tDroite1=mr1('droite'), tUn1=mr1('un'), tBas1=mr1('bas'),
    tChange1=mr1('changé'), tCogne1=mr1('cognerait'), tMonte1=mr1('monte');
  const mq2=(w,k=1)=>mot('05-question',w,k), tQuatreQ2=mq2('quatre'), tDeuxQ2=mq2('deux'), tMinQ2=mq2('minimum');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tQuatre2=mr2('Quatre'), tDroite2R=mr2('droite'), tInstr2=mr2('instruction'), tDeux2R=mr2('Deux'), tHaut2R=mr2('haut'), tAutre2=mr2('autre'),
    tDeuxI2=mr2('Deux',2), tInstrs2=mr2('instructions'), tSix2=mr2('Six'), tFleche2=mr2('flèche'), tQuatreP2=mr2('quatre',2), tPlus2=mr2('plus'), tDeuxP2=mr2('deux',3);
  const mA=(w,k=1)=>mot('06-appris',w,k), tDirA=mA('direction'), tOrdreA=mA("l'ordre"), tRegrA=mA('regrouper');
  const finTitre=tMathis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const depart=(c,G,p)=>{ const [x,y]=caseTh83(G,...p); c.strokeStyle='#2f9e44'; c.lineWidth=5; c.setLineDash([10,7]); c.strokeRect(x-G.s*.4,y-G.s*.4,G.s*.8,G.s*.8); c.setLineDash([]); };
  const arrivee=(c,G,p,l=0)=>{ const [x,y]=caseTh83(G,...p); haloRSA(c,x,y,G.s*.5,l); c.fillStyle='#fab005'; c.beginPath();
    for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, R=k%2?G.s*.14:G.s*.32; c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R); } c.closePath(); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=3; c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tDirA) ecrire(c,'une direction + un nombre de cases',528,230,50,OR);
      if(T>=tOrdreA) ecrire(c,"dans l'ordre du chemin",528,390,62,BL);
      if(T>=tRegrA) ecrire(c,'je peux regrouper les cases',528,550,60,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=cd){ /* 02 et 03 : le chemin 3 → puis 2 ↑, son code, une flèche par case ou regrouper */
      jardinTh83PE(c); const G={x:60,y:200,s:90,cols:5,rows:4}; solTh83P(c,G); haiesTh83P(c,G,[]); depart(c,G,[0,0]);
      const u1=T<rg?douxE(entreE(T,tTrois2,tDroite2+.3)):1, u2=T<rg?douxE(entreE(T,tDeux2,tHaut2+.3)):1;
      if(u1>0) cheminTh83P(c,G,[0,0],[3,0],{u:u1,coul:'#e8590c'}); if(u2>0) cheminTh83P(c,G,[3,0],[3,2],{u:u2,coul:BLEU});
      if(u1>=1&&T<rg) etiquetteME(c,'3 cases →',G.x+1.5*G.s+G.s*.5,G.y+G.rows*G.s+50,44,{coul:'#e8590c'});
      if(u2>=1&&T<rg) etiquetteME(c,'2 ↑',G.x+3.5*G.s+86,G.y+1.5*G.s,44,{coul:BLEU});
      const [px,py]=caseTh83(G,3*u1,2*u2); pionRSA(c,px,py,{r:24,dir:u2>0?'h':'d',coul:'#f59f00'});
      if(T<rg){ if(T>=tCode2) etiquetteME(c,T>=tDeuxB2?'3 →, 2 ↑':(T>=tTroisB2?'3 →':'le code'),800,330,70,{fond:'#fff',z:zoom(T,tCode2,.45),lueur:T>=tDeuxB2?1:0}); }
      else {
        if(T>=tFleche3) etiquetteME(c,'→ → → ↑ ↑',800,230,62,{fond:'#fff',z:zoom(T,tFleche3,.45)});
        if(T>=tCinq3) etiquetteME(c,'5 flèches',800,330,48,{z:zoom(T,tCinq3,.45),coul:ORANGE});
        if(T>=tRegr3) etiquetteME(c,'3 →, 2 ↑',800,470,70,{fond:'#fff',z:zoom(T,tRegr3,.45),lueur:T>=tInstr3?1:0});
        if(T>=tInstr3) etiquetteME(c,'2 instructions',800,580,48,{z:zoom(T,tInstr3,.45),coul:VERT}); }
      tab.maj(); return; }
    if(T>=co){ /* 01 : à chaque étape, une direction + un nombre de cases */
      jardinTh83PE(c);
      if(T>=tEtape1) etiquetteME(c,`à chaque étape${NBSP}:`,528,150,62,{z:zoom(T,tEtape1,.45),coul:BLEU});
      if(T>=tDir1) etiquetteME(c,T>=tNombre1?'une direction + un nombre de cases':'une direction',528,300,54,{z:zoom(T,tDir1,.45),coul:ROUGE,lueur:T>=tNombre1?1:0});
      if(T>=tCases1){ const z=zoom(T,tCases1,.45); etiquetteME(c,'3 → = 3 cases vers la droite',528,500,56,{fond:'#fff',z,coul:'#e8590c'}); }
      tab.maj(); return; }
    /* l'accroche : le labyrinthe de haies vu d'en haut ; Mathis et son taille-haie */
    jardinTh83PE(c); const G={x:40,y:170,s:72,cols:7,rows:5}; solTh83P(c,G);
    haiesTh83P(c,G,[[1,0,1,3],[2,2,2,5],[3,1,3,4],[4,0,4,2],[5,3,5,5],[3,1,6,1],[5,3,7,3],[1,3,2,3]]);
    mathisTh83PE(c,870,640,.88,{T});
    if(T>=tMathis0) etiquetteME(c,'Mathis',870,80,58,{z:zoom(T,tMathis0,.45),coul:BLEU});
    if(T>=tTailleur0) etiquetteME(c,'tailleur de haies',292,90,54,{z:zoom(T,tTailleur0,.45),coul:ORANGE});
    if(T>=tCode0) etiquetteME(c,'il code son chemin',292,620,54,{z:zoom(T,tCode0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : le chemin de Mathis dans le labyrinthe : 2 ↑, 4 →, 1 ↓ */
  const G1={x:22,y:140,s:78,cols:6,rows:4}, MURS1=[[1,0,1,2],[1,2,4,2],[0,3,3,3],[5,0,5,3],[4,0,4,1]];
  function question1(c,T){ const enR=T>=r1, G=G1;
    jardinTh83PE(c); solTh83P(c,G); haiesTh83P(c,G,MURS1); depart(c,G,[0,0]); arrivee(c,G,[4,1],enR&&T>=tBas1?1:0);
    const l=enR?[T>=tDeux1&&T<tQuatre1?1:0,T>=tQuatre1&&T<tUn1?1:0,T>=tUn1&&T<tChange1?1:0]:[0,0,0];
    cheminTh83P(c,G,[0,0],[0,2],{coul:l[0]?'#f08c00':'#e8590c',lw:l[0]?14:10}); cheminTh83P(c,G,[0,2],[4,2],{coul:l[1]?'#f08c00':'#e8590c',lw:l[1]?14:10}); cheminTh83P(c,G,[4,2],[4,1],{coul:l[2]?'#f08c00':'#e8590c',lw:l[2]?14:10});
    if(!enR){ const [x,y]=caseTh83(G,0,0); pionRSA(c,x,y,{r:22,dir:'h',coul:'#2f9e44'});
      if(T>=tCodeQ1) etiquetteME(c,`quel code${NBSP}?`,256,78,54,{z:zoom(T,tCodeQ1,.45),coul:ROSE,lueur:1}); return; }
    /* A : 4 → d'abord ; il se cogne à la haie */
    if(T>=tChange1){ const u=douxE(entreE(T,tChange1,tCogne1)), [a,b]=caseTh83(G,0,0); flecheRD(c,a,b,a+G.s*.42*u,b,{u:1,coul:ROUGE,lw:9});
      if(T>=tCogne1){ c.strokeStyle=ROUGE; c.lineWidth=7; const X=G.x+G.s, Y=b; for(let k=0;k<8;k++){ const t=k*Math.PI/4; c.beginPath(); c.moveTo(X+Math.cos(t)*10,Y+Math.sin(t)*10); c.lineTo(X+Math.cos(t)*24,Y+Math.sin(t)*24); c.stroke(); } } }
    const [x,y]=caseTh83(G,0,0); pionRSA(c,x,y,{r:22,dir:T>=tChange1?'d':'h',coul:'#2f9e44'});
    const s=T>=tUn1?'2 ↑, 4 →, 1 ↓':(T>=tQuatre1?'2 ↑, 4 →':(T>=tDeux1?'2 ↑':''));
    if(s) etiquetteME(c,s,256,520,56,{fond:'#fff',coul:VERT,lueur:T>=tBas1&&T<tChange1?1:0});
    if(T>=tChange1) etiquetteME(c,`✗ A${NBSP}: l'ordre changé`,256,605,40,{z:zoom(T,tChange1,.45),coul:ROUGE});
    if(T>=tMonte1) etiquetteME(c,`✗ C${NBSP}: monte au lieu de descendre`,256,675,32,{z:zoom(T,tMonte1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : une allée sans haie ; aller à 4 → et 2 ↑ */
  function question2(c,T){ const enR=T>=r2, G={x:22,y:130,s:78,cols:6,rows:4}, S=[0,0], B=[4,2];
    jardinTh83PE(c); solTh83P(c,G); haiesTh83P(c,G,[]); depart(c,G,S); arrivee(c,G,B,enR&&T>=tDeuxI2?1:0);
    const u1=enR?douxE(entreE(T,tQuatre2,tDroite2R+.3)):0, u2=enR?douxE(entreE(T,tDeux2R,tHaut2R+.3)):0;
    if(u1>0) cheminTh83P(c,G,S,[4,0],{u:u1,coul:'#e8590c'}); if(u2>0) cheminTh83P(c,G,[4,0],B,{u:u2,coul:BLEU});
    const [px,py]=caseTh83(G,4*u1,2*u2); pionRSA(c,px,py,{r:22,dir:u2>0?'h':'d',coul:'#2f9e44'});
    if(!enR){
      if(T>=tQuatreQ2) etiquetteME(c,T>=tDeuxQ2?'4 → et 2 ↑':'4 →',256,70,58,{fond:'#fff',z:zoom(T,T>=tDeuxQ2?tDeuxQ2:tQuatreQ2,.45)});
      if(T>=tMinQ2) etiquetteME(c,`combien d'instructions${NBSP}?`,256,500,40,{z:zoom(T,tMinQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tDeuxI2) etiquetteME(c,'2 instructions',256,70,58,{z:zoom(T,tDeuxI2,.45),coul:VERT,lueur:1});
    else etiquetteME(c,'4 → et 2 ↑',256,70,58,{fond:'#fff'});
    if(T<tSix2){
      if(T>=tInstr2) etiquetteME(c,`4 →${NBSP}: une instruction`,256,500,38,{z:zoom(T,tInstr2,.45),coul:'#e8590c'});
      if(T>=tAutre2) etiquetteME(c,`2 ↑${NBSP}: une autre`,256,575,38,{z:zoom(T,tAutre2,.45),coul:BLEU}); }
    else etiquetteLignesTh83P(c,[`✗ 6${NBSP}: → → → → ↑ ↑`,T>=tFleche2?'une flèche par case':'',T>=tDeuxP2?'4 + 2 = 6':(T>=tPlus2?'4 +':(T>=tQuatreP2?'4':''))],256,580,36,{z:zoom(T,tSix2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Quel code décrit'),qa(`le chemin de Mathis${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb("Combien d'instructions"),qb('lui faut-il,'),qb(`au minimum${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4 →, 2 ↑, 1 ↓',tqa('A'),tqa('bas')],['2 ↑, 4 →, 1 ↓',tqa('B'),tqa('bas',2)],['2 ↑, 4 →, 1 ↑',tqa('C'),tqa('haut',4)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('2 ↑, 4 →, 1 ↓',[tDeux1,tHaut1,tQuatre1,tDroite1,tUn1,tBas1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A',3),tqb('deux',2)],['6',tqb('B'),tqb('six')],['4',tqb('C'),tqb('quatre',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('2 instructions',[tDeuxI2,tInstrs2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,cd+7.6,'Coder<br>un chemin');
  return { clips,FIN,titre:'Le labyrinthe du tailleur de haies',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,cd,rg,q1,r1,q2,r2,ap,f],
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
