/* ============================================================
   Série Ti Margo, CP durée — PAYSAGE 01 : « L'horloge du chef de gare » (micro cp_duree_lire_heure), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-duree-lire-heure-paysage.json (Julie −6). Remplace la paysage Manim de cp_duree_lire_heure.
   Mehdi, le chef de gare (casquette, sifflet sur la poitrine), et la grande horloge du quai (horlogeDO, heures pile seulement) :
   la petite aiguille, courte, donne l'heure ; la grande sur le 12 = heure pile. Questions : petite sur le 9, grande sur le 12 → A (9 heures) ;
   grande sur le 12, petite sur le 6 → C (6 heures). Deux pigeons sur le quai. Questions à x < 512. Ceinture blanche. Suffixe Cpd1.
   ============================================================ */

/* Mehdi, le chef de gare : casquette bleu marine à bande dorée, veste bleue, cravate rouge, sifflet argenté pendu sur la poitrine */
function mehdiCpd1(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#b07a4f', BLEU='#1f3a93';
  c.fillStyle='#172a6b'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hg=[-58,-142], hd=[58,-142];
  c.strokeStyle=BLEU; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=BLEU; c.strokeStyle='#0f1f5c'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-16,-252); c.lineTo(0,-214); c.lineTo(16,-252); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-6,-246); c.lineTo(6,-246); c.lineTo(9,-212); c.lineTo(0,-200); c.lineTo(-9,-212); c.closePath(); c.fill();
  c.fillStyle='#fcc419'; for(const dy of [-190,-160,-130]){ c.beginPath(); c.arc(-24,dy,4,0,7); c.fill(); }
  /* le sifflet sur la poitrine, au bout de son cordon (loin du visage) */
  c.strokeStyle='#fcc419'; c.lineWidth=3; c.beginPath(); c.moveTo(-20,-248); c.quadraticCurveTo(14,-210,22,-176); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.roundRect(24,-178,30,11,4); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-166,12,0,7); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(24,-166,4,0,7); c.fill(); c.fillRect(42,-176,5,4);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* la casquette */
  c.fillStyle=BLEU; c.beginPath(); c.roundRect(-38,-338,76,34,[14,14,2,2]); c.fill();
  c.fillStyle='#fcc419'; c.fillRect(-38,-316,76,8);
  c.fillStyle='#0f1f5c'; c.beginPath(); c.ellipse(16,-306,34,8,0,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Un pigeon qui marche sur le quai (local tourné vers la droite) : corps gris-bleu, cou à reflets verts et violets, pattes orange */
function pigeonCpd1(c,x,yBas,s=1,{dir=1,T=0,k=0}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); const b=Math.sin(T*5+k)*3;
  c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=2.5;
  c.strokeStyle='#e8590c'; c.lineWidth=4; for(const dx of [-8,8]){ c.beginPath(); c.moveTo(dx,-18); c.lineTo(dx,0); c.lineTo(dx+9,1); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=2.5;
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-34,-34); c.lineTo(-58,-30); c.lineTo(-52,-44); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5b4c4'; c.beginPath(); c.ellipse(-4,-34,34,19,-.1,0,7); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-12,-38,20,10,-.2,0,7); c.fill();
  const g=c.createLinearGradient(14,-62,30,-34); g.addColorStop(0,'#5c940d'); g.addColorStop(.6,'#9c36b5'); g.addColorStop(1,'#a5b4c4');
  c.fillStyle=g; c.beginPath(); c.ellipse(22,-46+b*.3,11,15,.3,0,7); c.fill();
  c.fillStyle='#a5b4c4'; c.beginPath(); c.arc(30,-62+b,11,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(34,-64+b,2.6,0,7); c.fill();
  c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(40,-63+b); c.lineTo(50,-60+b); c.lineTo(40,-58+b); c.closePath(); c.fill();
  c.restore(); }
/* Un train vu de côté, la cabine à droite : (x, yBas) = le bas de la caisse au milieu ; w ; coul */
function trainCpd1(c,x,yBas,w,coul,bord){ const h=w*.36, x0=x-w/2, y0=yBas-h;
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y0,w,h,[18,60,10,10]); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(x0,yBas-h*.32,w,h*.08);
  c.fillStyle='#d0ebff'; c.strokeStyle=bord; c.lineWidth=3;
  const nf=Math.max(2,Math.round(w/130)); for(let k=0;k<nf;k++){ c.beginPath(); c.roundRect(x0+w*.06+k*(w*.7/nf),y0+h*.16,w*.7/nf-14,h*.34,8); c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(x0+w*.82,y0+h*.16); c.lineTo(x0+w-12,y0+h*.16); c.lineTo(x0+w-6,y0+h*.5); c.lineTo(x0+w*.82,y0+h*.5); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; for(const k of [.14,.3,.7,.86]){ c.beginPath(); c.arc(x0+w*k,yBas+4,h*.14,0,7); c.fill(); }
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(x0+w-10,yBas-h*.18,7,0,7); c.fill(); }
/* La gare : le ciel (soir = orangé), l'auvent et ses poteaux, les rails, le quai avec sa ligne jaune */
function gareCpd1(c,{soir=false}={}){
  const g=c.createLinearGradient(0,0,0,500); if(soir){ g.addColorStop(0,'#ff922b'); g.addColorStop(1,'#ffd8a8'); } else { g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); }
  c.fillStyle=g; c.fillRect(-170,-40,1396,560);
  c.fillStyle='#8ce99a'; c.fillRect(-170,440,1396,60);
  c.fillStyle='#a1887f'; c.fillRect(-170,500,1396,62);
  c.fillStyle='#868e96'; c.fillRect(-170,516,1396,7); c.fillRect(-170,546,1396,7);
  c.fillStyle='#5c3d1e'; for(let x=-160;x<1230;x+=46) c.fillRect(x,512,14,46);
  c.fillStyle='#868e96'; c.fillRect(-170,516,1396,7); c.fillRect(-170,546,1396,7);
  c.fillStyle='#ced4da'; c.fillRect(-170,560,1396,200); c.fillStyle='#fcc419'; c.fillRect(-170,572,1396,9);
  c.fillStyle='#2b8a3e'; c.fillRect(-170,-40,1396,58); }
/* La tige qui pend de l'auvent et tient l'horloge (x, y, r) */
const tigeCpd1=(c,x,y,r)=>{ c.fillStyle='#495057'; c.fillRect(x-7,0,14,y-r*1.1+4); };

FILMS['lire-heure']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.17,'01-aiguilles':8.785,'02-lire':9.325,'03-pile':7.325,'04-question':19.055,'04b-reponse':8.81,
    '05-question':19.29,'05b-reponse':10.885,'06-appris':6.175,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aiguilles':1.2,'02-lire':1.2,'03-pile':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ai,li,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:44px!important;line-height:1.06;} html.cpd1R #carte .q{font-size:41px!important;line-height:1.03;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMehdi0=m0('Mehdi'), tHorloge0=m0('horloge'), tTrains0=m0('trains');
  const m1=(w,n=1)=>mot('01-aiguilles',w,n), tDeux1=m1('2'), tPetite1=m1('petite'), tCourte1=m1('courte'), tHeure1=m1('l\'heure'), tGrande1=m1('grande'), tLongue1=m1('longue');
  const m2=(w,n=1)=>mot('02-lire',w,n), tTrain2=m2('train'), tPart2=m2('part'), tPetite2=m2('petite'), tTrois2=m2('3'), tGrande2=m2('grande'), tDouze2=m2('12'), tTroisH2=m2('3',2), tPile2=m2('pile');
  const m3=(w,n=1)=>mot('03-pile',w,n), tGrande3=m3('grande'), tDouze3=m3('12'), tPile3=m3('pile'), tPetite3=m3('petite');
  const mq1=(w,n=1)=>mot('04-question',w,n), tArriveQ1=mq1('arrive'), tEstilQ1=mq1('est-il');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tNeuf1=mr1('9'), tNeufH1=mr1('9',2), tGrande1r=mr1('grande');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPartQ2=mq2('part'), tEstilQ2=mq2('est-il');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tPetite2r=mr2('petite'), tSix2=mr2('6'), tSixH2=mr2('6',2), tGrande2r=mr2('grande'), tPile2r=mr2('pile');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPetiteA=mA('petite'), tHeureA=mA('l\'heure'), tGrandeA=mA('grande'), tDouzeA=mA('12'), tPileA=mA('pile');
  const finTitre=tMehdi0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529', ROUGE='#e03131';
  const lu=(T,t,d=.5)=>T>=t?Math.min(1,(T-t)/d):0;
  /* 25/12 (5e fille) : le rond jaune du « 12 » s’éteint 1,8 s après le mot : il cachait le bout de la grande aiguille, qui paraissait à peine plus longue que la petite */
  const bref=(T,t)=>Math.max(0,lu(T,t)-lu(T,t+1.8));
  /* l'horloge des questions : (300, 175), r 125 */
  const QX=300, QY=175, QR=125;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : l'horloge sur 3 heures, petite = l'heure, grande sur le 12 = pile */
      horlogeDO(c,300,420,210,{h:3,lueur:{h:lu(T,tPetiteA),m:lu(T,tGrandeA)},nb:{12:bref(T,tDouzeA)}});
      if(T>=tPetiteA) ecrire(c,'la petite :',830,300,56*zoom(T,tPetiteA,.4),'#74c0fc');
      if(T>=tHeureA) ecrire(c,'l\'heure',830,375,64*zoom(T,tHeureA,.4),CRAIE.jaune);
      if(T>=tGrandeA) ecrire(c,'la grande sur le 12 :',830,500,44*zoom(T,tGrandeA,.4),'#ff8787');
      if(T>=tPileA) ecrire(c,'heure pile',830,575,64*zoom(T,tPileA,.4),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le dernier train part (vers la gauche) ; grande sur le 12, petite sur le 6 */
      gareCpd1(c,{soir:true}); const enR=T>=r2;
      if(!enR){ const u=douxE(entreE(T,tPartQ2,tPartQ2+2.2)); if(u<1) trainCpd1(c,360+560*u,555,300,'#7048e8','#3b1f9e'); } /* part vers la droite, derrière la carte */
      tigeCpd1(c,QX,QY,QR);
      horlogeDO(c,QX,QY,QR,{h:6,lueur:enR?{h:lu(T,tPetite2r),m:lu(T,tGrande2r)}:{},nb:enR?{6:lu(T,tSix2)}:{}});
      mehdiCpd1(c,50,690,1.02);
      if(!enR){ if(T>=tEstilQ2) rondNombreE(c,'?',80,175,50,{z:zoom(T,tEstilQ2,.5),coul:ORANGE}); }
      else { if(T>=tSixH2) etiquetteME(c,'6'+NBSP+'heures',QX,372,54,{z:zoom(T,tSixH2,.45),coul:BLEU});
        if(T>=tPile2r) etiquetteME(c,'heure pile',QX,492,48,{z:zoom(T,tPile2r,.45),coul:ROUGE}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le train rouge arrive ; petite sur le 9, grande sur le 12 */
      gareCpd1(c); const enR=T>=r1;
      const u=douxE(entreE(T,tArriveQ1-.3,tArriveQ1+1.9)); if(T>=tArriveQ1-.3){ const xt=920-560*u; c.save(); c.translate(2*xt,0); c.scale(-1,1); trainCpd1(c,xt,555,300,ROUGE,'#8f1d1d'); c.restore(); } /* arrive de la droite, cabine devant */
      tigeCpd1(c,QX,QY,QR);
      horlogeDO(c,QX,QY,QR,{h:9,lueur:enR?{h:lu(T,tA1)}:{},nb:enR?{9:lu(T,tNeuf1)}:{}});
      mehdiCpd1(c,50,690,1.02);
      if(!enR){ if(T>=tEstilQ1) rondNombreE(c,'?',80,175,50,{z:zoom(T,tEstilQ1,.5),coul:ORANGE}); }
      else if(T>=tNeufH1) etiquetteME(c,'9'+NBSP+'heures',QX,365,50,{z:zoom(T,tNeufH1,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=pi){ /* l'heure pile : la grande sur le 12 ; je lis la petite */
      gareCpd1(c); tigeCpd1(c,380,370,230);
      horlogeDO(c,380,370,230,{h:3,lueur:{m:lu(T,tGrande3),h:lu(T,tPetite3)},nb:{12:bref(T,tDouze3)}});
      if(T>=tPile3) etiquetteME(c,'heure pile',870,300,72,{z:zoom(T,tPile3,.45),coul:ROUGE,lueur:1});
      if(T>=tPetite3) etiquetteME(c,'je lis la petite',870,450,56,{z:zoom(T,tPetite3,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=li){ /* le train bleu part ; la petite sur le 3, la grande sur le 12 : 3 heures pile */
      gareCpd1(c);
      const u=douxE(entreE(T,tPart2,tPart2+2.4)); if(u<1) trainCpd1(c,640+900*u,555,760,BLEU,'#0b4c8c');
      tigeCpd1(c,780,138,108);
      horlogeDO(c,780,138,108,{h:3,lueur:{h:lu(T,tPetite2),m:lu(T,tGrande2)},nb:{3:lu(T,tTrois2),12:bref(T,tDouze2)}});
      mehdiCpd1(c,120,690,1.6);
      if(T>=tTroisH2) etiquetteME(c,'3'+NBSP+'heures',440,130,72,{z:zoom(T,tTroisH2,.45),coul:BLEU});
      if(T>=tPile2) etiquetteME(c,'pile',440,255,60,{z:zoom(T,tPile2,.45),coul:ROUGE});
      tab.maj(); return; }

    if(T>=ai){ /* l'horloge en gros : 2 aiguilles ; la petite, courte, donne l'heure ; la grande est longue */
      gareCpd1(c); tigeCpd1(c,360,380,240);
      horlogeDO(c,360,380,240,{h:3,lueur:{h:lu(T,tPetite1)*(T<tGrande1?1:.35),m:lu(T,tGrande1)}});
      if(T>=tDeux1) etiquetteME(c,'2 aiguilles',860,110,66,{z:zoom(T,tDeux1,.45),coul:FONCE});
      if(T>=tCourte1) etiquetteME(c,'la petite : courte',885,250,48,{z:zoom(T,tCourte1,.45),coul:BLEU});
      if(T>=tHeure1) etiquetteME(c,'elle donne l\'heure',885,350,48,{z:zoom(T,tHeure1,.45),coul:BLEU});
      if(T>=tLongue1) etiquetteME(c,'la grande : longue',885,490,48,{z:zoom(T,tLongue1,.45),coul:ROUGE});
      tab.maj(); return; }

    /* le quai : la grande horloge sous l'auvent, Mehdi, deux pigeons, un train à quai */
    gareCpd1(c);
    trainCpd1(c,720,555,720,'#2f9e44','#1b5e20');
    if(T>=tHorloge0-.2){ tigeCpd1(c,700,138,98); horlogeDO(c,700,138,98,{h:3,z:zoom(T,tHorloge0,.45)}); }
    pigeonCpd1(c,820,688,1.05,{T,k:0,dir:1}); pigeonCpd1(c,965,690,1,{T,k:1.7,dir:-1}); /* 26/12 (7e fille, LIR11) : plus bas sur le quai, têtes loin des roues */
    mehdiCpd1(c,150,690,1.8);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Le train rouge arrive.'),qa('La petite aiguille'),qa('est sur le 9.'),qa('La grande est sur le 12.'),qa('Quelle heure est-il\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Le dernier train part.'),qb('La grande aiguille'),qb('est sur le 12.'),qb('La petite est sur le 6.'),qb('Quelle heure est-il\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse C\u00a0!');
  const H=n=>n+NBSP+'heures';
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[H(9),tqa('A'),tqa('9',2)],[H(12),tqa('B'),tqa('12',2)],[H(10),tqa('C'),tqa('10')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A\u00a0!']],
      reponse:[ra('La petite aiguille'),ra('est sur le 9\u00a0:'),ra('il est 9 heures.'),ra('12 heures,'),ra('c\'est lire'),ra('la grande aiguille\u00a0!')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(12),tqb('A'),tqb('12',2)],[H(7),tqb('B'),tqb('7')],[H(6),tqb('C'),tqb('6',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C\u00a0!']],
      reponse:[rb('Je lis la petite aiguille\u00a0:'),rb('elle est sur le 6.'),rb('Il est 6 heures.'),rb('La grande sur le 12 dit'),rb('seulement\u00a0:'),rb('heure pile.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-lire')-.3,'Quelle heure<br>est-il&nbsp;?');
  return { clips,FIN,titre:'L\'horloge du chef de gare',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ai,li,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.25; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpd1R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
