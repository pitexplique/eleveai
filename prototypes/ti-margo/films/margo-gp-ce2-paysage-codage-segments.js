/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 64 : « Les gouttières de la zingueuse » (micro ce2_segments_codage), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-codage-segments-paysage.json.
   Alice, zingueuse (harnais, gants) plie des plaques de zinc ; son plan porte des petits traits.
   Même trait = même longueur ; rectangle : 1 trait / 2 traits, égaux 2 par 2, 1 trait ≠ 2 traits ; reporter 6 cm sans la règle.
   Q1 : rectangle, haut 2 traits « 8 cm », gauche 1 trait « 5 cm », bas 2 traits « ? » : A 5 cm, B 13 cm, C 8 cm → C.
   Q2 : parallélogramme, 2 côtés à 1 trait, 2 à 2 traits ; égaux ? A non, deux par deux ; B oui, tous ; C non, aucun → A.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp64P.
   ============================================================ */

function ecrireGp64P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Les petits traits du codage, au milieu de A → B, perpendiculaires ; n = 1 ou 2 */
function traitsGp64PE(c,A,B,n=1,{coul='#e03131',L=34,ecart=18,lw=8,lueur=0}={}){ const dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d, M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  if(lueur>0) halo_FA(c,M[0],M[1],L*1.3+n*8,lueur);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, cx=M[0]+ux*o, cy=M[1]+uy*o; c.beginPath(); c.moveTo(cx-uy*L/2,cy+ux*L/2); c.lineTo(cx+uy*L/2,cy-ux*L/2); c.stroke(); } }
/* Une plaque de zinc (polygone gris mat) avec ses codages : traits = [n côté 0, n côté 1, …] (0 = rien) ; lueurs = {i: couleur} */
function plaqueGp64PE(c,P,traits,{lueurs={},u=1,z=1}={}){ if(z<=0) return; const [gx,gy]=centreFA(P), k=Math.min(1.06,z);
  c.save(); c.translate(gx,gy); c.scale(k,k); c.translate(-gx,-gy);
  for(const [i,col] of Object.entries(lueurs)){ const a=P[+i], b=P[(+i+1)%P.length]; c.strokeStyle=col; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  figureFA(c,P,{coul:'#ced4da',trait:'#495057',lw:9,u});
  if(u>=1) traits.forEach((n,i)=>{ if(n>0) traitsGp64PE(c,P[i],P[(i+1)%P.length],n,{coul:n===1?'#e03131':'#9c36b5'}); });
  c.restore(); }
/* Le toit au soleil : ciel, soleil, pente de tuiles, la gouttière au bord */
function toitGp64PE(c){ const g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-120,0,1300,720);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1020,90,60,0,7); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-120,330); c.lineTo(1180,240); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill();
  c.strokeStyle='#a61e1e'; c.lineWidth=4; for(let k=0;k<8;k++){ const y=330+k*60; c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y-90); c.stroke(); }
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-120,322); c.lineTo(1180,232); c.lineTo(1180,252); c.lineTo(-120,342); c.closePath(); c.fill(); }
/* Un rouleau de gouttière */
function rouleauGp64PE(c,x,y){ c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-90,y-40,180,40,20); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=4; c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(x-90,y-20,12,20,0,0,7); c.fill(); }
/* Le plan sous sa pince */
function planGp64PE(c,x,y,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.fillRect(x-14,y-14,248,188); }
  c.fillStyle='#fffdf5'; c.fillRect(x,y,220,160); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x,y,220,160);
  const R=rectPtsFA(x+40,y+40,140,80); c.strokeStyle='#1864ab'; c.lineWidth=4; c.strokeRect(x+40,y+40,140,80);
  [[R[0],R[1],2],[R[1],R[2],1],[R[2],R[3],2],[R[3],R[0],1]].forEach(([a,b,n])=>traitsGp64PE(c,a,b,n,{L:18,ecart:10,lw:4,coul:n===1?'#e03131':'#9c36b5'}));
  c.fillStyle='#495057'; c.fillRect(x+90,y-20,40,30); }
/* ALICE, la zingueuse : harnais orange, gants, casquette, queue de cheval */
function aliceGp64PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-46,-60,40,60,8); c.roundRect(6,-60,40,60,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-240,34,184,8); c.roundRect(6,-240,34,184,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-58,-430,116,200,26); c.fill();
  c.strokeStyle='#fd7e14'; c.lineWidth=12; c.beginPath(); c.moveTo(-40,-428); c.lineTo(30,-240); c.moveTo(40,-428); c.lineTo(-30,-240); c.moveTo(-56,-260); c.lineTo(56,-260); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,-340,10,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-405); c.lineTo(-84,-300); c.moveTo(50,-405); c.lineTo(84,-300); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-84,-294,18,0,7); c.arc(84,-294,18,0,7); c.fill();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-100,-300); c.lineTo(100,-300); c.lineTo(120,-250); c.lineTo(-120,-250); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(-40,-470,16,46,.3,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-504,42,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-510,40,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(0,-518,70,14,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-488,5,0,7); c.arc(14,-488,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['codage-segments']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.47,'01-trait':4.835,'02-deux-traits':11.015,'03-reporter':9.23,'04-question':15.69,'04b-reponse':16.525,
    '05-question':15.63,'05b-reponse':14.145,'06-appris':9.55,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-trait':1.2,'02-deux-traits':1.2,'03-reporter':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tr,dt,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;line-height:1.08;} body.q2Gp64P #carte .choix{font-size:46px!important;} #carte .q{font-size:44px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAlice0=m0('Alice'), tZing0=m0('zingueuse'), tPlie0=m0('plie'), tGout0=m0('gouttières'), tPlan0=m0('plan'), tTraits0=m0('traits');
  const m1=(w,k=1)=>mot('01-trait',w,k), tCotes1=m1('côtés'), tTrait1=m1('trait'), tLongueur1=m1('longueur');
  const m2=(w,k=1)=>mot('02-deux-traits',w,k), tTrait2=m2('trait'), tTraits2=m2('traits'), tEgaux2=m2('égaux'), tMais2=m2('Mais'), tLongueur2=m2('longueur');
  const m3=(w,k=1)=>mot('03-reporter',w,k), tSix3=m3('six'), tAutre3=m3("L'autre"), tTrait3=m3('trait'), tSix3b=m3('six',2), tSans3=m3('sans'), tRegle3=m3('règle');
  const mq1=(w,k=1)=>mot('04-question',w,k), tInterQ=mq1("d'interrogation");
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tInconnuR=mr1('inconnu'), tTraitsR=mr1('traits'), tHuitR=mr1('huit'), tHuitR2=mr1('huit',2), tCinqR=mr1('Cinq'), tSeulR=mr1('seul'), tTreizeR=mr1('treize'), tPlusR=mr1('plus'), tCinqR2=mr1('cinq',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tPlaqueQ=mq2('plaque'), tEgauxQ=mq2('égaux');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tTrait1R=mr2('trait'), tTraits2R=mr2('traits'), tMessageR=mr2('message'), tC2=mr2('C'), tEgauxR=mr2('égaux',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tCodageA=mA('codage'), tTraitA=mA('Un'), tMesurerA=mA('évite');
  const finTitre=tAlice0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a', BLEU_L='rgba(116,192,252,.85)', OR_L='rgba(255,169,77,.85)', JA_L='rgba(255,212,59,.85)';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const cm=n=>`${n}${NBSP}cm`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCodageA-.3) ecrireGp64P(c,'même codage = même longueur',528,250,68,J,1150);
      if(T>=tTraitA) ecrireGp64P(c,'1 trait ≠ 2 traits',528,400,76,B,1100);
      if(T>=tMesurerA) ecrireGp64P(c,'pas besoin de règle',528,550,74,OR,1100);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=re){ /* 03 : reporter 6 cm sans la règle */
      const P=[[200,640],[500,170],[800,640]];
      plaqueGp64PE(c,P,[1,1,0],{lueurs:T>=tTrait3&&T<tSix3b+.6?{0:JA_L,1:JA_L}:{}});
      if(T>=tSix3) coteFA(c,...P[0],...P[1],cm(6),{dec:60,taille:60,coul:'#1864ab'});
      if(T>=tSix3b) coteFA(c,...P[1],...P[2],cm(6),{dec:60,taille:60,coul:VERT,lueur:1});
      if(T>=tSans3){ regleRD(c,640,80,40,{n:9,z:zoom(T,tSans3,.5)}); if(T>=tRegle3) marqueFA(c,920,100,false,{s:60,u:entreE(T,tRegle3,tRegle3+.4)}); }
      tab.maj(); return; }
    if(T>=dt){ /* 02 : un rectangle, 1 trait et 2 traits */
      const P=rectPtsFA(220,200,600,340), l={};
      if(T>=tTrait2){ l[1]=BLEU_L; l[3]=BLEU_L; } if(T>=tTraits2){ l[0]=OR_L; l[2]=OR_L; }
      plaqueGp64PE(c,P,[2,1,2,1],{lueurs:l});
      if(T>=tEgaux2) etiquetteME(c,'égaux 2 par 2',520,110,62,{z:zoom(T,tEgaux2,.45),coul:VERT});
      if(T>=tMais2) etiquetteME(c,'1 trait ≠ 2 traits',520,640,62,{z:zoom(T,tMais2,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }
    if(T>=tr){ /* 01 : même trait = même longueur */
      const P=[[160,620],[880,620],[720,230],[320,230]];
      plaqueGp64PE(c,P,[0,1,0,1],{lueurs:T>=tTrait1?{1:JA_L,3:JA_L}:{},u:entreE(T,tr,tCotes1+.3)});
      if(T>=tLongueur1) etiquetteME(c,'même trait = même longueur',520,110,60,{z:zoom(T,tLongueur1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    /* l'accroche : sur le toit, Alice plie une plaque ; le rouleau, le plan sous sa pince */
    toitGp64PE(c); rouleauGp64PE(c,660,640); planGp64PE(c,840,420,{lueur:T>=tTraits0?1:0});
    aliceGp64PE(c,360,712,.95);
    if(T>=tAlice0) etiquetteME(c,'Alice',360,80,62,{z:zoom(T,tAlice0,.45),coul:BLEU});
    if(T>=tZing0) etiquetteME(c,'zingueuse',760,110,62,{z:zoom(T,tZing0,.45),coul:ORANGE});
    if(T>=tGout0) etiquetteME(c,'gouttières',680,530,50,{z:zoom(T,tGout0,.45),coul:'#495057'});
    if(T>=tTraits0) etiquetteME(c,'petits traits',950,340,48,{z:zoom(T,tTraits0,.45),coul:ROUGE});
    tab.maj();
  }
  /* Q1 : rectangle ; haut 2 traits 8 cm, gauche 1 trait 5 cm, bas 2 traits ? → 8 cm */
  const PQ=rectPtsFA(100,240,320,210);   /* 0 haut gauche, 1 haut droit, 2 bas droit, 3 bas gauche */
  function question1(c,T){ const enR=T>=r1, l={};
    if(enR&&T>=tTraitsR&&T<tCinqR){ l[0]=JA_L; l[2]=JA_L; } if(enR&&T>=tSeulR&&T<tTreizeR) l[3]=BLEU_L;
    plaqueGp64PE(c,PQ,[2,1,2,1],{lueurs:l});
    coteFA(c,...PQ[0],...PQ[1],cm(8),{dec:72,taille:48,coul:'#1864ab'});
    coteFA(c,...PQ[3],...PQ[0],cm(5),{dec:115,taille:48,coul:'#1864ab'});
    if(!enR||T<tHuitR2){ if(T>=tInterQ||enR) rondNombreE(c,'?',260,535,40,{z:enR?1:zoom(T,tInterQ,.5),coul:ORANGE}); }
    else coteFA(c,...PQ[2],...PQ[3],cm(8),{dec:72,taille:48,coul:VERT,lueur:1});
    if(!enR){ aliceGp64PE(c,470,690,.3); return; }
    if(T>=tCinqR) ecrireGp64P(c,`✗ 5${NBSP}cm${NBSP}: 1 seul trait`,200,632,44,RG,600);
    if(T>=tTreizeR) ecrireGp64P(c,`✗ 13 = 8 + 5`,200,686,44,RG,600);
  }
  /* Q2 : un parallélogramme, deux côtés à 1 trait, deux à 2 traits → égaux deux par deux */
  const P2=[[-40,540],[310,540],[440,270],[90,270]];
  function question2(c,T){ const enR=T>=r2, l={};
    if(enR&&T>=tTrait1R){ l[1]=BLEU_L; l[3]=BLEU_L; } if(enR&&T>=tTraits2R){ l[0]=OR_L; l[2]=OR_L; }
    plaqueGp64PE(c,P2,[2,1,2,1],{lueurs:l});
    if(!enR){ aliceGp64PE(c,470,690,.3); if(T>=tEgauxQ) rondNombreE(c,'?',200,405,44,{z:zoom(T,tEgauxQ,.5),coul:ORANGE}); return; }
    if(T>=tMessageR) ecrireGp64P(c,'1 trait ≠ 2 traits',200,150,58,RG,600);
    if(T>=tEgauxR) ecrireGp64P(c,'✗ C : codés pareil = égaux',200,650,44,RG,600);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien mesure le côté'),qa(`marqué d'un point d'interrogation${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Les quatre côtés'),qb('de cette plaque'),qb(`sont-ils égaux${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const rep1=[phraseE(`2 traits : 8${NBSP}cm`,[tTraitsR,tTraitsR,tTraitsR,tHuitR2])];
  const rep2=[phraseE('égaux 2 par 2',[tA2+.5,tA2+.5,tA2+.5,tA2+.5])];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[cm(5),tqa('A'),tqa('cinq')],[cm(13),tqa('B'),tqa('treize')],[cm(8),tqa('C'),tqa('huit')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['non, égaux<br>deux par deux',tqb('A'),tqb('deux',2)],['oui, tous<br>les quatre',tqb('B'),tqb('quatre',2)],["non, aucun<br>n'est égal",tqb('C'),tqb('égal')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tLongueur1+.8,`Même trait,<br>même longueur`);
  return { clips,FIN,titre:'Les gouttières de la zingueuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tr,dt,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const cl=document.body&&document.body.classList; if(cl&&cl.toggle) cl.toggle('q2Gp64P',T>=q2&&T<ap);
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
