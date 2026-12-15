/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 77 : « Les bouchots du mytiliculteur » (micro ce2_reperage_defi), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-reperage-defi-paysage.json.
   Erwan, mytiliculteur (cirés jaunes, bottes), sur son bateau plat ; les bouchots (pieux couverts de moules), vus d'en haut, forment un quadrillage.
   Défi : 1. le bon départ ; 2. → puis ↑ ; 3. l'écart. ↑ 1 puis ↓ 1 : ça s'annule. De (1 ; 1) à (5 ; 3) : 5 − 1 = 4 →, 3 − 1 = 2 ↑.
   Q1 : de (1 ; 2), 3 →, 2 ↑, puis 2 ↓ : A (4 ; 4), B (4 ; 2), C (3 ; 2) → B. Q2 : même déplacement 3 → puis 1 ↑, départs (1 ; 1) et (2 ; 3) : même bouchot ? → A (non).
   Questions et réponses à x < 512 (quadrillage 82 → 508). Ceinture blanche. Suffixe Rd77P.
   ============================================================ */

function etiquetteLignesRd77P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* L'estran vu d'en haut : sable mouillé, flaques */
function estranRd77PE(c){ c.fillStyle='#e9dcc0'; c.fillRect(-100,-100,1260,920); c.fillStyle='rgba(116,192,252,.35)';
  for(const [x,y,a,b] of [[620,120,90,30],[900,420,120,40],[700,600,80,26],[980,180,60,22]]){ c.beginPath(); c.ellipse(x,y,a,b,0,0,7); c.fill(); } }
/* Un bouchot vu d'en haut, sur un croisement : le pieu rond et sa couronne de moules */
function bouchotHautRd77P(c,x,y,{lueur=0}={}){ if(lueur>0) haloRSA(c,x,y,26,lueur); c.fillStyle='#343a5c'; c.beginPath(); c.arc(x,y,13,0,7); c.fill(); c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }
/* Le bateau plat vu d'en haut, centré sur (x, y) ; coul = couleur de la coque */
function bateauHautRd77P(c,x,y,{coul='#e03131',lueur=0,alpha=1}={}){ if(lueur>0) haloRSA(c,x,y,46,lueur); c.save(); c.globalAlpha=alpha;
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(x-30+4,y-17+5,60,34,8); c.fill();
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(x-30,y-17); c.lineTo(x+18,y-17); c.lineTo(x+34,y); c.lineTo(x+18,y+17); c.lineTo(x-30,y+17); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(x-22,y-10,26,20); c.restore(); }
/* ERWAN, le mytiliculteur : cirés jaunes, bottes vertes, bonnet ; (x, yBas), s */
function erwanRd77PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d', CIRE='#fcc419';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-48,-120,40,120,8); c.roundRect(8,-120,40,120,8); c.fill();
  c.fillStyle=CIRE; c.strokeStyle='#e67700'; c.lineWidth=3; c.fillRect(-46,-230,38,112); c.fillRect(8,-230,38,112);
  c.beginPath(); c.roundRect(-68,-425,136,215,26); c.fill(); c.stroke(); c.fillStyle='#e67700'; c.fillRect(-4,-410,8,190);
  const lv=Math.sin(T*2)*8; c.strokeStyle=CIRE; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-58,-400); c.lineTo(-100,-300); c.lineTo(-80,-230+lv); c.stroke(); c.beginPath(); c.moveTo(58,-400); c.lineTo(110,-320-lv); c.lineTo(150,-380-lv); c.stroke();
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(-80,-228+lv,18,0,7); c.arc(152,-384-lv,18,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-13,-455,26,34); c.beginPath(); c.arc(0,-492,46,0,7); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.arc(0,-502,48,Math.PI,0); c.fill(); c.fillRect(-50,-512,100,16); c.beginPath(); c.arc(0,-552,10,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-488,5.5,0,7); c.arc(16,-488,5.5,0,7); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.arc(0,-472,13,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function erwanBusteRd77P(c,x,y,s){ c.save(); c.beginPath(); c.rect(x-90*s,y-78*s,180*s,160*s); c.clip(); erwanRd77PE(c,x,y+500*s,s); c.restore(); }
/* L'accroche : marée basse, rangées de bouchots vus de côté (pieux de bois couverts de moules), Erwan sur son bateau plat */
function mareeRd77PE(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-100,-100,1260,400); c.fillStyle='#74c0fc'; c.fillRect(-100,240,1260,90); c.fillStyle='#e9dcc0'; c.fillRect(-100,330,1260,500);
  for(let r=0;r<2;r++) for(let k=0;k<6;k++){ const x=40+k*92+r*40, yb=r?560:470, h=r?250:200;
    c.fillStyle='#8a5a2b'; c.fillRect(x-9,yb-h,18,h); c.fillStyle='#343a5c'; for(let y=yb-h*.75;y<yb-10;y+=16){ c.beginPath(); c.ellipse(x,y,16,9,0,0,7); c.fill(); } }
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(640,600); c.lineTo(1010,600); c.lineTo(980,650); c.lineTo(660,650); c.closePath(); c.fill(); c.fillStyle='#868e96'; c.fillRect(640,590,370,14);
  erwanRd77PE(c,820,596,.74,{T}); }

FILMS['reperage-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.57,'01-defi':8.395,'02-annule':7.24,'03-ecart':11.205,'04-question':21.57,'04b-reponse':16.5,
    '05-question':24.585,'05b-reponse':19.61,'06-appris':11.38,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.2,'02-annule':1.2,'03-ecart':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,an,ec,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:50px;} #carte .choix{font-size:44px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tErwan0=m0('Erwan'), tMyti0=m0('mytiliculteur'), tMoules0=m0('moules'), tBouchots0=m0('bouchots'), tVu0=m0('Vu'), tQuad0=m0('quadrillage');
  const m1=(w,k=1)=>mot('01-defi',w,k), tPars1=m1('pars'), tOrdre1=m1("l'ordre"), tEcart1=m1("l'écart");
  const m2=(w,k=1)=>mot('02-annule',w,k), tMonte2=m2('monte'), tCase2=m2('case'), tRedesc2=m2('redescend'), tCaseB2=m2('case',2), tLigne2=m2('ligne'), tAnnule2=m2("s'annule");
  const m3=(w,k=1)=>mot('03-ecart',w,k), tUn3=m3('un',2), tTrois3=m3('trois'), tCinq3=m3('cinq',2), tMoins3=m3('moins'), tUnM3=m3('un',3), tQuatre3=m3('quatre'), tDroite3=m3('droite'),
    tTroisB3=m3('trois',2), tMoinsB3=m3('moins',2), tUnB3=m3('un',4), tDeux3=m3('deux'), tHaut3=m3('haut'), tDepl3=m3('déplacement'), tEcart3=m3("l'écart");
  const mq1=(w,k=1)=>mot('04-question',w,k), tDeuxQ1=mq1('deux'), tTroisQ1=mq1('trois'), tDeuxHQ1=mq1('deux',2), tBasQ1=mq1('bas'), tOuQ1=mq1('Où');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tUn1=mr1('Un'), tPlus1=mr1('plus'), tTrois1=mr1('trois'), tQuatre1=mr1('quatre'), tDeuxH1=mr1('deux'), tHaut1=mr1('haut'),
    tDeuxB1=mr1('deux',2), tBas1=mr1('bas'), tAnnule1=mr1("s'annule"), tLigne1=mr1('ligne'), tQuatreF1=mr1('quatre',2), tDeuxF1=mr1('deux',4), tA1=mr1('A'), tC1=mr1('C');
  const mq2=(w,k=1)=>mot('05-question',w,k), tTroisQ2=mq2('trois'), tHautQ2=mq2('haut'), tUnUnQ2=mq2('un',3), tTroisDQ2=mq2('trois',2), tBouchotQ2=mq2('bouchot');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tP1=mr2('premier'), tUnP=mr2('un'), tPlusP=mr2('plus'), tTroisP=mr2('trois'), tQuatreP=mr2('quatre'), tUnP2=mr2('un',2), tPlusP2=mr2('plus',2), tUnP3=mr2('un',3), tDeuxP=mr2('deux'),
    tArrP=mr2('deux',2), tSecond=mr2('second'), tDeuxS=mr2('deux',3), tPlusS=mr2('plus',3), tTroisS=mr2('trois',2), tCinqS=mr2('cinq'), tTroisS2=mr2('trois',3), tPlusS2=mr2('plus',4), tUnS=mr2('un',4), tQuatreS=mr2('quatre',3), tArrS=mr2('quatre',4), tMemeF=mr2('Même'), tArriveeF=mr2('arrivée');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPointA=mA('point'), tDescA=mA('descendre'), tAnnuleA=mA("s'annule"), tEcartA=mA("l'écart");
  const finTitre=tErwan0-.08;
  const ORANGE='#e8590c', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', GRIS='#868e96';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const G={x:105,y:140,s:76,cols:5,rows:4}, TN=48, QF='#f3ead6';
  const xyG=(i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
  const quad=(c,o={})=>{ const R=quadrillageRSA(c,G,{taille:TN,fond:QF,trait:'#b5a27a',texteDepart:null,...o}); return R; };
  const bouchots=(c,R,lu={})=>{ for(let i=0;i<=G.cols;i++) for(let j=0;j<=G.rows;j++){ if(!i&&!j) continue; const [x,y]=R.xy(i,j); bouchotHautRd77P(c,x,y,{lueur:lu[i+','+j]||0}); } };
  const calc=(T,ts,txt)=>{ let s=''; for(let k=0;k<ts.length;k++) if(T>=ts[k]) s=txt[k]; return s; };
  const pas3=(T,a,b,u0,u1)=>douxE(entreE(T,u0,u1));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPointA) ecrire(c,'je pars du bon point',528,190,60,J);
      if(T>=tDescA) ecrire(c,`↑ puis ↓ du même nombre${NBSP}:`,528,310,58,OR);
      if(T>=tAnnuleA) ecrire(c,`ça s'annule`,528,400,58,OR);
      if(T>=tEcartA) ecrire(c,`le déplacement = l'écart`,528,540,62,BL);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=de&&T<an){ /* 01 : défi ! trois idées */
      estranRd77PE(c); ecrire(c,`Défi${NBSP}!`,528,100,84*zoom(T,de,.4),ROSE);
      if(T>=tPars1) etiquetteME(c,'1. le bon départ',528,250,62,{z:zoom(T,tPars1,.45),coul:BLEU});
      if(T>=tOrdre1) etiquetteME(c,`2. → puis ↑`,528,390,62,{z:zoom(T,tOrdre1,.45),coul:ORANGE});
      if(T>=tEcart1) etiquetteME(c,`3. l'écart`,528,530,62,{z:zoom(T,tEcart1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    if(T>=an){ estranRd77PE(c); const XR=780;
      if(T<ec){ /* 02 : monte d'une case, redescend d'une case : ça s'annule */
        const R=quad(c,{lueurY:T>=tLigne2?{1:1}:{}}); bouchots(c,R);
        const [x,y]=R.xy(2,1), um=entreE(T,tMonte2,tCase2+.3), ud=entreE(T,tRedesc2,tCaseB2+.3);
        if(um>0) flecheRD(c,x+40,y,x+40,y-G.s,{u:um,coul:BLEU,lw:8}); if(ud>0) flecheRD(c,x-40,y-G.s,x-40,y,{u:ud,coul:ORANGE,lw:8});
        bateauHautRd77P(c,x,y-G.s*(douxE(um)-douxE(ud)),{lueur:T>=tLigne2?1:0});
        if(T>=tMonte2) etiquetteME(c,`↑${NBSP}1`,XR-80,190,66,{z:zoom(T,tMonte2,.45),coul:BLEU});
        if(T>=tRedesc2) etiquetteME(c,`puis${NBSP}↓${NBSP}1`,XR+70,320,60,{z:zoom(T,tRedesc2,.45),coul:ORANGE});
        if(T>=tLigne2) etiquetteME(c,'même ligne',XR,450,56,{z:zoom(T,tLigne2,.45),coul:VERT});
        if(T>=tAnnule2) etiquetteME(c,`ça s'annule`,XR,575,62,{z:zoom(T,tAnnule2,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      /* 03 : de (1 ; 1) à (5 ; 3) : l'écart */
      const ux=entreE(T,tQuatre3,tDroite3+.3), uy=T>=tDeux3?entreE(T,tDeux3,tHaut3+.3):0;
      const R=quad(c,{lueurX:T>=tCinq3?{1:1,5:1}:{},lueurY:T>=tTroisB3?{1:1,3:1}:{}}); bouchots(c,R,{'5,3':T>=tTrois3?1:0});
      cheminRSA(c,R,4,2,{u:ux+uy,etiquettes:false,lw:9,depuis:[1,1]});
      const [x,y]=R.xy(1,1); bateauHautRd77P(c,x,y);
      if(T>=tUn3) coupleRSA(c,1,1,XR-120,110,{taille:52,z:zoom(T,tUn3,.45)});
      if(T>=tTrois3){ ecrire(c,'→',XR,112,56,'#495057'); coupleRSA(c,5,3,XR+120,110,{taille:52,z:zoom(T,tTrois3,.45),lueur:1}); }
      if(T>=tCinq3) ecrire(c,calc(T,[tCinq3,tMoins3,tUnM3,tQuatre3],['5','5 −','5 − 1',`5 − 1 = 4${NBSP}→`]),XR,260,72,ORANGE);
      if(T>=tTroisB3) ecrire(c,calc(T,[tTroisB3,tMoinsB3,tUnB3,tDeux3],['3','3 −','3 − 1',`3 − 1 = 2${NBSP}↑`]),XR,390,72,BLEU);
      if(T>=tDepl3) etiquetteLignesRd77P(c,T>=tEcart3?['le déplacement',`= l'écart`]:['le déplacement'],XR,560,54,{z:zoom(T,tDepl3,.45),coul:VERT,lueur:T>=tEcart3?1:0});
      tab.maj(); return; }

    /* l'accroche : marée basse, les bouchots, Erwan ; « vu d'en haut » : le quadrillage */
    if(T<tVu0){ mareeRd77PE(c,T);
      if(T>=tErwan0) etiquetteME(c,'Erwan',820,90,58,{z:zoom(T,tErwan0,.45),coul:BLEU});
      if(T>=tMyti0) etiquetteME(c,'mytiliculteur',820,200,50,{z:zoom(T,tMyti0,.45),coul:ORANGE});
      if(T>=tMoules0) etiquetteME(c,'des moules',280,620,54,{z:zoom(T,tMoules0,.45),coul:'#343a5c'});
      if(T>=tBouchots0) etiquetteME(c,'les bouchots',300,70,58,{z:zoom(T,tBouchots0,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    estranRd77PE(c); const R=quadrillageRSA(c,G,{taille:TN,fond:QF,trait:'#b5a27a',nombres:false,depart:0,z:zoom(T,tVu0,.6)});
    if(T>=tVu0+.6) bouchots(c,R);
    etiquetteME(c,`vu d'en haut`,780,220,56,{z:zoom(T,tVu0,.45),coul:BLEU});
    if(T>=tQuad0) etiquetteME(c,'un quadrillage',780,380,56,{z:zoom(T,tQuad0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : de (1 ; 2), 3 →, 2 ↑, puis 2 ↓ ; le chemin n'est PAS dessiné avant la réponse */
  function question1(c,T){ const enR=T>=r1; estranRd77PE(c);
    const ux=enR?entreE(T,tUn1,tQuatre1+.3):0, uh=enR?entreE(T,tDeuxH1,tHaut1+.3):0, ub=enR?entreE(T,tDeuxB1,tBas1+.3):0;
    const R=quad(c,{lueurX:enR&&T>=tQuatre1?{4:1}:{},lueurY:enR&&T>=tLigne1?{2:1}:{}}); bouchots(c,R);
    if(enR){ const [a,b]=R.xy(1,2), [m,n]=R.xy(4,2), [p,qq]=R.xy(4,4);
      if(ux>0) flecheRD(c,a,b,m,n,{u:ux,coul:ORANGE,lw:9}); if(uh>0) flecheRD(c,m-30,n,p-30,qq,{u:uh,coul:BLEU,lw:8}); if(ub>0) flecheRD(c,p+30,qq,m+30,n,{u:ub,coul:'#7048e8',lw:8});
      if(T>=tA1&&T<tC1){ const [x,y]=R.xy(4,4); bateauHautRd77P(c,x,y,{alpha:.35}); choixSurDessinRSA(c,'A',x,y,{cote:[0,-46],coul:GRIS}); }
      if(T>=tC1){ const [x,y]=R.xy(3,2); bateauHautRd77P(c,x,y,{alpha:.35}); choixSurDessinRSA(c,'C',x,y,{cote:[0,-46],coul:GRIS}); } }
    const [x0,y0]=xyG(1,2), x=x0+3*G.s*douxE(ux), y=y0-2*G.s*(douxE(uh)-douxE(ub)); bateauHautRd77P(c,x,y,{lueur:enR?(T>=tDeuxF1?1:0):1});
    if(!enR){
      if(T>=tTroisQ1) etiquetteME(c,calc(T,[tTroisQ1,tDeuxHQ1,tBasQ1],[`3${NBSP}→`,`3${NBSP}→, 2${NBSP}↑`,`3${NBSP}→, 2${NBSP}↑, puis 2${NBSP}↓`]),256,62,44,{z:zoom(T,tTroisQ1,.45),coul:ORANGE});
      erwanBusteRd77P(c,74,626,.6);
      if(T>=tDeuxQ1&&T<tOuQ1) coupleRSA(c,1,2,320,645,{taille:50,z:zoom(T,tDeuxQ1,.45)});
      if(T>=tOuQ1) etiquetteME(c,`où arrive-t-il${NBSP}?`,315,645,44,{z:zoom(T,tOuQ1,.45),coul:ROSE,lueur:1});
      return; }
    if(T<tQuatreF1){ if(T>=tUn1) ecrire(c,calc(T,[tUn1,tPlus1,tTrois1,tQuatre1],['1','1 +','1 + 3','1 + 3 = 4']),256,62,72,ORANGE); }
    else coupleRSA(c,4,2,256,62,{taille:58,z:zoom(T,tDeuxF1,.45),lueur:T>=tDeuxF1?1:0});
    if(T<tAnnule1) return;
    if(T<tA1) etiquetteLignesRd77P(c,[`↑${NBSP}2 puis ↓${NBSP}2${NBSP}:`,`ça s'annule`],256,632,46,{z:zoom(T,tAnnule1,.45),coul:VERT,lueur:1});
    else if(T<tC1) etiquetteLignesRd77P(c,[`✗ A${NBSP}: oublié`,'la descente'],256,632,46,{z:zoom(T,tA1,.45),coul:ROUGE});
    else etiquetteLignesRd77P(c,[`✗ C${NBSP}: oublié de`,'partir de 1'],256,632,46,{z:zoom(T,tC1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : deux bateaux, même déplacement 3 → puis 1 ↑ ; l'un de (1 ; 1), l'autre de (2 ; 3) */
  function question2(c,T){ const enR=T>=r2; estranRd77PE(c);
    const R=quad(c); bouchots(c,R,enR?{'4,2':T>=tArrP?1:0,'5,4':T>=tArrS?1:0}:{});
    const u1=enR?entreE(T,tTroisP,tQuatreP+.3)+(T>=tUnP3?entreE(T,tUnP3,tDeuxP+.3):0):0, u2=enR?entreE(T,tTroisS,tCinqS+.3)+(T>=tUnS?entreE(T,tUnS,tQuatreS+.3):0):0;
    if(u1>0) cheminRSA(c,R,3,1,{u:u1,etiquettes:false,lw:8,depuis:[1,1]}); if(u2>0) cheminRSA(c,R,3,1,{u:u2,etiquettes:false,lw:8,depuis:[2,3]});
    const pos=(i,j,u)=>{ const [a,b]=xyG(i,j); return [a+3*G.s*douxE(Math.min(1,u)),b-G.s*douxE(Math.max(0,u-1))]; };
    const [x1,y1]=pos(1,1,u1), [x2,y2]=pos(2,3,u2); bateauHautRd77P(c,x1,y1,{coul:'#e03131'}); bateauHautRd77P(c,x2,y2,{coul:'#1971c2'});
    if(!enR){
      if(T>=tTroisQ2) etiquetteME(c,T>=tHautQ2?`3${NBSP}→ puis 1${NBSP}↑`:`3${NBSP}→`,256,62,50,{z:zoom(T,tTroisQ2,.45),coul:ORANGE});
      if(T>=tUnUnQ2) coupleRSA(c,1,1,140,640,{taille:46,coul:'#c92a2a',z:zoom(T,tUnUnQ2,.45)});
      if(T>=tTroisDQ2) coupleRSA(c,2,3,372,640,{taille:46,coul:'#1864ab',z:zoom(T,tTroisDQ2,.45)});
      return; }
    const haut=T<tSecond?calc(T,[tUnP,tPlusP,tTroisP,tQuatreP,tUnP2,tPlusP2,tUnP3,tDeuxP],['1','1 +','1 + 3','1 + 3 = 4','1','1 +','1 + 1','1 + 1 = 2'])
      :calc(T,[tDeuxS,tPlusS,tTroisS,tCinqS,tTroisS2,tPlusS2,tUnS,tQuatreS],['2','2 +','2 + 3','2 + 3 = 5','3','3 +','3 + 1','3 + 1 = 4']);
    if(haut) ecrire(c,haut,256,62,72,T<tSecond?'#c92a2a':'#1864ab');
    if(T<tMemeF){ if(T>=tArrP) coupleRSA(c,4,2,140,640,{taille:46,coul:'#c92a2a',z:zoom(T,tArrP,.45),lueur:1});
      if(T>=tArrS) coupleRSA(c,5,4,372,640,{taille:46,coul:'#1864ab',z:zoom(T,tArrS,.45),lueur:1}); }
    else etiquetteLignesRd77P(c,['même déplacement,',`autre départ${NBSP}:`,'autre arrivée'],256,620,40,{z:zoom(T,tMemeF,.45),coul:VERT,lueur:T>=tArriveeF?1:0});
  }

  const qa=dit('04-question'), qb=dit('05-question'), cpl=(i,j)=>`(${i}${NBSP};${NBSP}${j})`;
  qa(`Question${NBSP}!`); const phrase1=[phraseE("Le bateau d'Erwan",[mq1('Le'),mq1('bateau'),mq1("d'Erwan")]),phraseE(`part de ${cpl(1,2)}.`,[mq1('part'),mq1('de'),tDeuxQ1])];
  qa.jusque('Où'); phrase1.push(qa(`Où arrive-t-il${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Arrivent-ils'); const phrase2=[qb('Arrivent-ils'),qb(`au même bouchot${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[cpl(4,4),tqa('A'),tqa('quatre',2)],[cpl(4,2),tqa('B'),tqa('deux',4)],[cpl(3,2),tqa('C'),tqa('deux',5)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(cpl(4,2),[tDeuxF1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['non, ils ne<br>partent pas du<br>même point',tqb('A'),tqb('point')],["oui, c'est<br>le même<br>déplacement",tqb('B'),tqb('déplacement',2)],["oui, s'ils<br>vont aussi vite",tqb('C'),tqb('vite')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('pas la même arrivée',[mr2('pas',2),mr2('la'),mr2('même',3),tArriveeF])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,ec+8,'Défi de<br>repérage');
  return { clips,FIN,titre:'Les bouchots du mytiliculteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,an,ec,q1,r1,q2,r2,ap,f],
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
