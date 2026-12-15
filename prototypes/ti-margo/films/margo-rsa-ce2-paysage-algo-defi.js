/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 86 : « La piscine de la pisciniste » (micro ce2_algo_defi), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-algo-defi-paysage.json.
   Léonie, pisciniste (casquette, gants), à côté d'une petite pelleteuse ; un robot traceur peint le bord de la piscine sur l'herbe quadrillée.
   Défi : 1. dans l'ordre ; 2. répéter : je multiplie ; 3. je teste.
   Q1 : répéter 4 fois : avancer de 3 cases, tourner à droite : combien de cases ? → C 12 (4 × 3 ; ✗ 7 = 4 + 3 ; ✗ 3 un seul côté).
   Q2 : combien de lignes écrites ? → A 3 (✗ 8 gestes du robot ; ✗ 4 tours).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Pi86P.
   ============================================================ */

function etiquetteLignesPi86P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
function jardinPi86PE(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#a5d8ff'); g.addColorStop(.2,'#d0ebff'); g.addColorStop(.21,'#69db7c'); g.addColorStop(1,'#40c057');
  c.fillStyle=g; c.fillRect(-100,0,1260,720); c.fillStyle='#f8f9fa'; c.fillRect(-100,120,1260,30); for(let x=-80;x<1160;x+=60) c.fillRect(x,92,10,58); }
/* L'herbe quadrillée : G = {x, y, s, cols, rows} */
function herbePi86P(c,G){ const {x,y,s,cols,rows}=G; c.fillStyle='#51cf66'; c.fillRect(x,y,cols*s,rows*s);
  c.strokeStyle='rgba(43,138,62,.55)'; c.lineWidth=3; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); } }
/* Le robot traceur : petit chariot jaune avec un pot de peinture blanche ; a = angle de la direction */
function robotPi86P(c,x,y,a,k=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(-22,-20,48,44,10); c.fill();
  c.fillStyle='#fab005'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-24,-22,48,44,10); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.fillRect(-18,-28,14,8); c.fillRect(-18,20,14,8); c.fillRect(6,-28,14,8); c.fillRect(6,20,14,8);
  c.fillStyle='#fff'; c.beginPath(); c.arc(-6,0,9,0,7); c.fill(); c.strokeStyle='#495057'; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(30,0); c.lineTo(18,-9); c.lineTo(18,9); c.closePath(); c.fill(); c.restore(); }
/* LÉONIE, la pisciniste, de face : (x, y) = pieds ; k = taille */
function leoniePi86P(c,x,y,k){ c.save(); c.translate(x,y); c.scale(k,k); const PEAU='#f1c27d';
  c.strokeStyle='#495057'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-12,-60); c.lineTo(-14,-4); c.moveTo(12,-60); c.lineTo(14,-4); c.stroke();
  c.fillStyle='#1098ad'; c.beginPath(); c.roundRect(-30,-140,60,84,14); c.fill();
  c.strokeStyle='#1098ad'; c.lineWidth=12; c.beginPath(); c.moveTo(-28,-130); c.lineTo(-46,-84); c.moveTo(28,-130); c.lineTo(52,-150); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-46,-80,9,0,7); c.arc(54,-154,9,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-158,24,Math.PI*.9,Math.PI*2.1); c.fill(); c.fillRect(-24,-160,10,34); c.fillRect(14,-160,10,34);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-160,20,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-7,-160,3,0,7); c.arc(7,-160,3,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-172,22,Math.PI,0); c.fill(); c.fillRect(-4,-176,36,8);
  c.restore(); }
/* La petite pelleteuse */
function pelleteusePi86P(c,x,y,k){ c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-70,-30,140,30,15); c.fill(); c.fillStyle='#fab005'; c.fillRect(-60,-90,90,60); c.fillStyle='#a5d8ff'; c.fillRect(-48,-80,36,32);
  c.strokeStyle='#fab005'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(30,-70); c.lineTo(90,-120); c.lineTo(120,-50); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(108,-56); c.lineTo(140,-40); c.lineTo(118,-24); c.closePath(); c.fill(); c.restore(); }

FILMS['algo-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.29,'01-defi':8.735,'02-carre':9.96,'03-tester':7.625,'04-question':18.85,'04b-reponse':11.685,
    '05-question':19.875,'05b-reponse':17.785,'06-appris':10.23,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.2,'02-carre':1.2,'03-tester':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,ca,te,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:44px!important;min-height:86px;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLeonie0=m0('Léonie'), tPisc0=m0('pisciniste'), tTracer0=m0('tracer'), tRobot0=m0('robot');
  const m1=(w,k=1)=>mot('01-defi',w,k), tDefi1=m1('défi'), tOrdre1=m1("l'ordre"), tMult1=m1('multiplie'), tTeste1=m1('teste');
  const m2=(w,k=1)=>mot('02-carre',w,k), tCarree2=m2('carrée'), tRepete2=m2('répète'), tAvancer2=m2('avancer'), tTourner2=m2('tourner'), tRevient2=m2('revient'), tDepart2=m2('départ');
  const m3=(w,k=1)=>mot('03-tester',w,k), tTeste3=m3('teste'), tCase3=m3('case'), tReferme3=m3('referme');
  const mq1=(w,k=1)=>mot('04-question',w,k), tBassinQ1=mq1('bassin'), tRepQ1=mq1('répéter'), tCombienQ1=mq1('combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tCotes1=mr1('côtés'), tQuatre1=mr1('quatre',2), tFois1=mr1('fois'), tTrois1=mr1('trois',2), tDouze1=mr1('douze'),
    tSept1=mr1('sept'), tQuatre1b=mr1('quatre',3), tPlus1=mr1('plus'), tTrois1b=mr1('trois',3), tSeul1=mr1('seul'), tCote1=mr1('côté');
  const mq2=(w,k=1)=>mot('05-question',w,k), tEcritQ2=mq2('écrit'), tRepQ2=mq2('répéter'), tAvQ2=mq2('avancer'), tTourQ2=mq2('tourner'), tLignesQ2=mq2('lignes');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tRep2=mr2('répéter'), tAv2=mr2('avancer'), tTour2=mr2('tourner'), tHuit2=mr2('huit'), tGestes2=mr2('gestes'),
    tQ2a=mr2('quatre'), tQ2b=mr2('quatre',2), tQ2c=mr2('quatre',3), tTours2=mr2('tours'), tCompte2=mr2('compte');
  const mA=(w,k=1)=>mot('06-appris',w,k), tOrdreA=mA("l'ordre"), tMultA=mA('multiplie'), tLignesA=mA('lignes');
  const finTitre=tLeonie0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le tour d'un carré de côté n, en partant du coin bas gauche (i0, j0) et en montant ; d = cases parcourues */
  const carre=(G,i0,j0,n,d)=>{ const C=[[i0,j0],[i0,j0+n],[i0+n,j0+n],[i0+n,j0],[i0,j0]]; d=Math.max(0,Math.min(4*n,d)); let k=Math.min(3,Math.floor(d/n)), u=(d-k*n)/n; if(d>=4*n){ k=3; u=1; }
    const [a,b]=C[k], [m,nn]=C[k+1]; return {i:a+(m-a)*u,j:b+(nn-b)*u,k,C}; };
  const ptG=(G,i,j)=>[G.x+i*G.s,G.y+(G.rows-j)*G.s];
  const ANG=[-Math.PI/2,0,Math.PI/2,Math.PI];
  const tracer=(c,G,i0,j0,n,d,coul='#fff')=>{ const P=carre(G,i0,j0,n,d); if(d<=0) return P; c.save(); c.strokeStyle=coul; c.lineWidth=Math.max(7,G.s*.16); c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...ptG(G,i0,j0));
    for(let k=0;k<P.k;k++) c.lineTo(...ptG(G,...P.C[k+1])); c.lineTo(...ptG(G,P.i,P.j)); c.stroke(); c.restore(); return P; };
  const robotSur=(c,G,P,k=1)=>{ const [x,y]=ptG(G,P.i,P.j); robotPi86P(c,x,y,ANG[P.k],k); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tOrdreA) ecrire(c,"dans l'ordre",528,200,62,OR);
      if(T>=tMultA) ecrire(c,`répéter${NBSP}: je multiplie`,528,340,60,BL);
      if(T>=tLignesA) ecrire(c,'lignes écrites ≠ gestes du robot',528,480,52,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    jardinPi86PE(c);
    if(T>=ca){ /* 02 le carré, 03 tester */
      const G={x:250,y:170,s:62,cols:7,rows:7};
      herbePi86P(c,G);
      const d=T<te?20*entreE(T,tAvancer2,tRevient2+.4):20, P=tracer(c,G,1,1,5,d); robotSur(c,G,P,1.3);
      if(T<te){
        if(T>=tRepete2) etiquetteME(c,`répéter 4 fois${NBSP}:`,528,60,46,{z:zoom(T,tRepete2,.45),coul:ORANGE});
        if(T>=tAvancer2) etiquetteME(c,'avancer de 5 cases, tourner à droite',528,124,36,{z:zoom(T,tAvancer2,.45),coul:BLEU});
        if(T>=tDepart2) etiquetteME(c,'retour au départ',528,652,44,{z:zoom(T,tDepart2,.45),coul:VERT,lueur:1}); }
      else { leoniePi86P(c,140,640,1.5);
        const dd=20*entreE(T,tCase3,tReferme3); const Q=carre(G,1,1,5,dd), [x,y]=ptG(G,Q.i,Q.j);
        c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.stroke();
        if(T>=tTeste3) etiquetteME(c,'je teste',528,70,54,{z:zoom(T,tTeste3,.45),coul:ORANGE});
        if(T>=tReferme3) etiquetteME(c,`le bord se referme${NBSP}? ✓`,528,652,44,{z:zoom(T,tReferme3,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }
    if(T>=de){ /* 01 le défi */
      etiquetteME(c,`Défi${NBSP}!`,528,110,72,{coul:ROSE,lueur:1});
      if(T>=tOrdre1) etiquetteME(c,"1. dans l'ordre",528,270,58,{z:zoom(T,tOrdre1,.45),coul:BLEU});
      if(T>=tMult1) etiquetteME(c,`2. répéter${NBSP}: je multiplie`,528,420,58,{z:zoom(T,tMult1,.45),coul:ORANGE});
      if(T>=tTeste1) etiquetteME(c,'3. je teste',528,570,58,{z:zoom(T,tTeste1,.45),coul:VERT});
      tab.maj(); return; }
    /* l'accroche : le jardin en chantier, Léonie, la pelleteuse, le robot qui trace */
    const G={x:440,y:250,s:60,cols:9,rows:6}; herbePi86P(c,G);
    c.save(); c.translate(170,700); c.scale(-1,1); pelleteusePi86P(c,0,0,.8); c.restore(); leoniePi86P(c,330,640,1.55);
    const d=T>=tTracer0?16*entreE(T,tTracer0,tTracer0+3.5):0, P=tracer(c,G,2,1,4,d); robotSur(c,G,P,1.15);
    if(T>=tLeonie0) etiquetteME(c,'Léonie',330,280,52,{z:zoom(T,tLeonie0,.45),coul:BLEU});
    if(T>=tPisc0) etiquetteME(c,'pisciniste',330,170,58,{z:zoom(T,tPisc0,.45),coul:ORANGE});
    if(T>=tRobot0) etiquetteME(c,'un robot traceur',710,690,44,{z:zoom(T,tRobot0,.45),coul:VERT});
    tab.maj();
  }
  /* Q1 (x < 512) : le petit bassin, côté 3 ; en réponse le robot trace 3, 6, 9, 12 */
  function question1(c,T){ const enR=T>=r1, G={x:40,y:238,s:60,cols:5,rows:5};
    jardinPi86PE(c); herbePi86P(c,G); leoniePi86P(c,430,538,.95);
    blocRepeterRSA(c,16,14,480,4,[{txt:'avancer de 3 cases',dir:'h',taille:26},{txt:'tourner à droite',taille:26}],{hTete:46,hb:40,taille:28,z:T>=tRepQ1||enR?1:0});
    const d=enR?12*entreE(T,tCotes1,tCotes1+2.2):0, P=tracer(c,G,1,1,3,d); robotSur(c,G,P,1);
    if(enR){ [3,6,9,12].forEach((n,k)=>{ if(d<n-.01) return; const [x,y]=ptG(G,...P.C[k+1]), dx=[-38,0,38,82][k], dy=[0,-34,0,-46][k]; const ox=k===0?-8:(k===2?8:0);
        ecrire(c,String(n),x+dx+ox+(k===1?-26:0)+(k===3?-26:0),y+dy,38,'#fff'); }); }
    if(!enR){ if(T>=tCombienQ1) etiquetteME(c,`combien de cases${NBSP}?`,256,640,44,{z:zoom(T,tCombienQ1,.45),coul:ROSE,lueur:1}); return; }
    if(T<tSept1){ if(T>=tQuatre1){ const s=T>=tDouze1?'4 × 3 = 12':(T>=tTrois1?'4 × 3':(T>=tFois1?'4 ×':'4')); etiquetteME(c,s,256,645,56,{fond:'#fff',coul:VERT,lueur:T>=tDouze1?1:0}); } }
    else { const s=T>=tTrois1b?'✗ 7 = 4 + 3':(T>=tPlus1?'✗ 7 = 4 +':(T>=tQuatre1b?'✗ 7 = 4':'✗ 7')); etiquetteME(c,s,256,588,42,{z:zoom(T,tSept1,.45),coul:ROUGE});
      if(T>=tSeul1) etiquetteME(c,`✗ 3${NBSP}: un seul côté`,256,662,36,{z:zoom(T,tSeul1,.45),coul:ROUGE}); }
  }
  /* Q2 (x < 512) : les 3 lignes écrites ; 8 gestes ; 4 tours */
  function question2(c,T){ const enR=T>=r2;
    jardinPi86PE(c); c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(20,200,480,262,16); c.fill(); c.stroke();
    leoniePi86P(c,458,185,.85);
    const l1=enR&&T>=tRep2?1:0, l2=enR&&T>=tAv2?1:0, l3=enR&&T>=tTour2?1:0, cmp=enR&&T<tHuit2;
    blocRepeterRSA(c,90,212,390,4,[{txt:'avancer de 5 cases',dir:'h',taille:26,enCours:cmp&&l2&&!l3?1:0},{txt:'tourner à droite',taille:26,enCours:cmp&&l3?1:0}],{hTete:56,hb:52,taille:28,enCours:cmp&&l1&&!l2?1:0});
    [[l1,240],[l2,320],[l3,384]].forEach(([l,y],k)=>{ if(!l) return; c.fillStyle=VERT; c.beginPath(); c.arc(52,y,26,0,7); c.fill(); texteRSA(c,String(k+1),52,y+2,34,'#fff'); });
    if(!enR){ if(T>=tLignesQ2) etiquetteME(c,`combien de lignes${NBSP}?`,256,600,44,{z:zoom(T,tLignesQ2,.45),coul:ROSE,lueur:1}); return; }
    if(T<tHuit2){ if(T>=tA2+.6) etiquetteME(c,'3 lignes',220,90,54,{fond:'#fff',coul:VERT,lueur:1}); }
    if(T>=tHuit2&&T<tCompte2){
      etiquetteLignesPi86P(c,[`✗ 8${NBSP}: les gestes du robot`,(T>=tQ2a?'4 × avancer':'')+(T>=tQ2b?', 4 × tourner':'')].filter(Boolean),256,580,32,{z:zoom(T,tHuit2,.45),coul:ROUGE});
      if(T>=tQ2c) etiquetteLignesPi86P(c,[`✗ 4${NBSP}: le nombre`,'de tours'],200,92,32,{z:zoom(T,tQ2c,.45),coul:ROUGE}); }
    if(T>=tCompte2) etiquetteLignesPi86P(c,['je compte les lignes écrites,','pas les gestes'],256,590,32,{z:zoom(T,tCompte2,.45),coul:VERT,lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien de cases'),qa(`le robot parcourt-il en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb('Combien de lignes'),qb(`a-t-elle écrites${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A',2),tqa('sept')],['3',tqa('B'),tqa('trois',2)],['12',tqa('C'),tqa('douze')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('4 × 3 = 12',[tQuatre1,tFois1,tTrois1,tDouze1,tDouze1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A',3),tqb('trois')],['8',tqb('B'),tqb('huit')],['4',tqb('C'),tqb('quatre',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('3 lignes',[mr2('Trois'),mr2('lignes')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,ca+5,'Défi<br>de programme');
  return { clips,FIN,titre:'La piscine de la pisciniste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,ca,te,q1,r1,q2,r2,ap,f],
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
