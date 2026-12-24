/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 08 : « Le périmètre du carré » (aire_perimetre_carre), ceinture verte, 24/12/2026.
   Voix : manim/voix/6e-perimetre-carre.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Antoine, menuisier : cadres, bacs à sable, cabanes à hérissons, tous carrés. P = 4 × c ; la cabane de 35 cm : 4 × 35 = 140 cm = 1,4 m ;
   dans l'autre sens, la baguette de 1 m coupée en 4 : 100 ÷ 4 = 25 cm.
   Q1 → C (4 × 1,25 = 5 m) ; piège : 4 × 80 = 320 cm = 3,2 m, pas 320 m ; Q2 → B (90 ÷ 4 = 22,5 cm) ;
   défi : rectangle 7 dm × 3 dm → 2 × 10 = 20 dm → carré de 20 ÷ 4 = 5 dm.
   ⛔ Longueurs JUSTES (alVerifier) : 8 px/cm (cabane), 6 px/cm (baguette de 1 m), 200 px/m (bac), 3 px/cm (piège), 4 px/cm (Q2), 70 et 36 px/dm (défi).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Un hérisson de profil, pieds sur yBas, museau du côté dir (1 = droite) */
function smBHerisson(c,x,yBas,s=1,dir=1,T=0){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineJoin='round';
  c.fillStyle='#5c3d1e'; c.strokeStyle='#2b1a0a'; c.lineWidth=3;
  c.beginPath(); for(let k=0;k<=12;k++){ const a=Math.PI+k*Math.PI/12, r=k%2?44:56; c.lineTo(-6+Math.cos(a)*r*1.15,-14+Math.sin(a)*r*.85); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d9a066'; c.strokeStyle='#7c4a03'; c.beginPath(); c.moveTo(30,-30); c.quadraticCurveTo(66,-22,72,-12); c.quadraticCurveTo(52,-2,24,-4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(72,-12,5,0,7); c.fill(); c.beginPath(); c.arc(46,-21,3.5,0,7); c.fill();
  c.fillStyle='#7c4a03'; for(const px of [-30,-6,18]){ c.beginPath(); c.roundRect(px,-6,12,8,3); c.fill(); }
  c.restore(); }
/* Antoine, menuisier : chemise verte, tablier de cuir, marteau à la main */
function smBAntoine(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'court',haut:'#2f9e44',bas:'#495057',tablier:'#a0522d',chaussures:'#3b2a10',bras,T,
  tete:c=>{ c.fillStyle='#495057'; c.beginPath(); c.arc(0,-318,30,Math.PI,0); c.fill(); c.fillRect(-4,-322,46,8); },
  outil:(c,x,y)=>{ c.fillStyle='#d9a066'; c.strokeStyle='#7c4a03'; c.lineWidth=3; c.beginPath(); c.roundRect(x-5,y-4,10,58,4); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.beginPath(); c.roundRect(x-22,y+48,44,16,4); c.fill(); c.stroke(); }}); }
/* Une ligne brisée (le tour) tracée de u = 0 à 1 ; ferme = revient au départ */
function smBPoly(c,pts,u=1,coul=TOUR,lw=12,ferme=true,tirets=null){ if(u<=0) return; u=Math.min(1,u); const P=ferme?[...pts,pts[0]]:pts;
  let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash(tirets); c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<P.length&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.restore(); }
/* Une baguette de bois (morceau) de longueur L et d'épaisseur h, centrée en (x, y), tournée de a */
function smBBaguette(c,x,y,L,h,a=0,coul='#d9a066'){ c.save(); c.translate(x,y); c.rotate(a); rsBois(c,-L/2,-h/2,L,h,{coul,veines:false}); c.restore(); }
/* Une baguette coupée en 4 qui devient un carré : de (x1, y) à x1 + 4c en ligne, vers le carré centré (cx, cy) de côté c ; u = 0 → 1 */
function smBBaguetteCarre(c,x1,y,cote,h,cx,cy,u=0,coupe=0){ const a=cote/2;
  if(coupe<=0&&u<=0){ smBBaguette(c,x1+2*cote,y,4*cote,h,0); return; } /* 24/12 : d'un seul tenant tant qu'on ne la coupe pas (sinon c'est un indice) */
  const cible=[[cx,cy-a,0],[cx+a,cy,Math.PI/2],[cx,cy+a,Math.PI],[cx-a,cy,-Math.PI/2]];
  for(let i=0;i<4;i++){ const x0=x1+cote*(i+.5), [tx,ty,ta]=cible[i], v=u*u*(3-2*u);
    smBBaguette(c,x0+(tx-x0)*v,y+(ty-y)*v,cote-(coupe>0||u>0?4:0),h,ta*v); }
  if(coupe>0&&u<=0){ c.save(); c.globalAlpha=Math.min(1,coupe); c.strokeStyle='#ff6b6b'; c.lineWidth=5; c.setLineDash([10,8]);
    for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(x1+cote*i,y-h); c.lineTo(x1+cote*i,y+h); c.stroke(); } c.setLineDash([]); c.restore(); } }
/* Un cadre carré en bois (vu de face) : coin (x, y), côté a, épaisseur e ; une petite image dedans */
function smBCadre(c,x,y,a,e=18){ rsBois(c,x,y,a,a,{coul:'#b07a45',veines:false}); c.fillStyle='#a5d8ff'; c.fillRect(x+e,y+e,a-2*e,a-2*e);
  c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(x+e,y+a-e); c.lineTo(x+a*.4,y+a*.5); c.lineTo(x+a*.6,y+a*.7); c.lineTo(x+a*.75,y+a*.55); c.lineTo(x+a-e,y+a-e); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+a*.72,y+a*.3,a*.08,0,7); c.fill(); }
/* Un bac à sable carré vu de dessus : coin (x, y), côté a ; bordure en bois, sable, seau et pelle */
function smBBac(c,x,y,a,{bord=true}={}){ const e=Math.max(10,a*.06); c.fillStyle='#f4d58d'; c.fillRect(x,y,a,a);
  c.fillStyle='rgba(161,122,44,.35)'; for(let k=0;k<30;k++){ c.beginPath(); c.arc(x+e+((k*97)%(a-2*e)),y+e+((k*61)%(a-2*e)),3,0,7); c.fill(); }
  if(bord){ c.strokeStyle='#8a5a2b'; c.lineWidth=e; c.strokeRect(x+e/2,y+e/2,a-e,a-e); }
  rsSeau(c,x+a*.32,y+a*.62,a/400); c.strokeStyle='#e03131'; c.lineWidth=Math.max(3,a*.02); c.lineCap='round'; c.beginPath(); c.moveTo(x+a*.55,y+a*.7); c.lineTo(x+a*.75,y+a*.45); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.ellipse(x+a*.78,y+a*.41,a*.05,a*.035,-.9,0,7); c.fill(); }
/* Une cabane à hérissons vue de face : coin (x, y), côté a (planches, une entrée ronde en bas) */
function smBCabane(c,x,y,a){ rsBois(c,x,y,a,a,{coul:'#c08552'}); c.strokeStyle='rgba(124,74,3,.6)'; c.lineWidth=3;
  for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x+a*k/5,y+6); c.lineTo(x+a*k/5,y+a-6); c.stroke(); }
  c.fillStyle='#2b1a0a'; c.beginPath(); c.arc(x+a*.5,y+a,a*.2,Math.PI,0); c.closePath(); c.fill(); }

FILMS['perimetre-carre']=function(outils){
  const DUR={'00-garde':9.185,'01-situation':9.475,'02-formule':11.7,'03-decimal':13.53,'04-retour':10.87,'05-question':20.7,'05b-reponse':11.8,
    '06-piege':15.63,'07-question':21.9,'07b-reponse':19.17,'08-defi':15.165,'08b-correction':16.09,'09-finale':14.415,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const kCab=8, kBag=6, kBac=200, kPi=3, kQ2=4, kD=70, kC=36;
  alVerifier(kCab,[[280,35,'cabane 35 cm']],'antoine cabane'); alVerifier(kBag,[[600,100,'baguette 1 m'],[150,25,'côté 25 cm']],'antoine retour');
  alVerifier(kBac,[[250,1.25,'bac 1,25 m']],'antoine Q1'); alVerifier(kPi,[[240,80,'carré 80 cm']],'antoine piège');
  alVerifier(kQ2,[[360,90,'baguette 90 cm'],[90,22.5,'côté 22,5 cm']],'antoine Q2');
  alVerifier(kD,[[490,7,'cabane 7 dm'],[210,3,'cabane 3 dm']],'antoine défi'); alVerifier(kC,[[252,7,'corr 7 dm'],[108,3,'corr 3 dm'],[180,5,'corr carré 5 dm']],'antoine correction');

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Le périmètre du carré', ceinture:3,
    mini:'Un carré de 35\u00a0cm\u00a0:<br>quel tour\u00a0?', tMini:S=>S.e2+3,
    questions:[
      { choix:['2,5'+N+'m','5,25'+N+'m','5'+N+'m'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Un bac à sable carré'),d('a un côté de 1,25 m.'),d('Quelle longueur de bordure'),d('faut-il pour en faire le tour ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('4 × 1,25 = 5 m.',r(2),r(3),r(4),r(5),r(5),r(6))]; } },
      { choix:['45'+N+'cm','22,5'+N+'cm','30'+N+'cm'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Antoine a une baguette'),d('de 90 centimètres,'),d('juste assez pour faire le tour'),d('d’un cadre carré.'),d('Combien mesure un côté ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('Le tour, c’est 4 côtés :',r(2),r(3),r(4),r(5),r(6),r(6)),ph('90 ÷ 4 = 22,5 cm.',r(7),r(8),r(10),r(11),r(11),r(12))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6) : les cartes de la garde et de « Ce que tu as appris » décalées à droite (comme longueur-unites), la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':''; /* 24/12 (mère 7) : carte de la garde à 13 px de la fenêtre */
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(9),'P'],[kf(10),'P ='],[kf(13),'P = 4 × c']],T,528,200,72,TOUR);
        alProg(c,[[kf(15),'✓ le côté'],[kf(19),'✓ le côté : P ÷'],[kf(23),'✓ le côté : P ÷ 4']],T,528,320,56,JA);
        alProg(c,[[kf(26),'✓ la même unité'],[kf(34),'✓ la même unité, du début à la fin']],T,528,430,52,OK);
        if(T>=kf(9)){ c.save(); c.globalAlpha=ap(T,kf(9),.5); smBCadre(c,458,520,140,14); c.restore();
          for(const [x,y] of [[528,500],[618,590],[528,680],[438,590]]) etiqCraie(c,'c',x,y,36,TOUR); }
        return; }
      if(T>=S.co){ /* correction : 7 + 3 = 10 ; 2 × 10 = 20 dm ; 20 ÷ 4 = 5 dm ; 4 × 5 = 20 */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        smBPoly(c,[[150,170],[150+7*kC,170],[150+7*kC,170+3*kC],[150,170+3*kC]],1,TOUR,9);
        c.save(); c.globalAlpha=.85; rsBois(c,154,174,7*kC-8,3*kC-8,{coul:'#c08552',veines:false}); c.restore();
        etiqCraie(c,'7 dm',150+3.5*kC,170+3*kC+44,38,JA,'rgba(0,0,0,0)'); etiqCraie(c,'3 dm',82,170+1.5*kC,38,JA,'rgba(0,0,0,0)');
        if(T>=kc(13)){ const u=ap(T,kc(13),.5); c.save(); c.globalAlpha=u; rsBois(c,644,144,5*kC-8,5*kC-8,{coul:'#c08552',veines:false}); c.restore(); smBPoly(c,[[640,140],[640+5*kC,140],[640+5*kC,140+5*kC],[640,140+5*kC]],u,TOUR,9); }
        if(T>=kc(19)) etiqCraie(c,'5 dm',640+2.5*kC,140+5*kC+44,40*zz(T,kc(19)),OK,'rgba(0,0,0,0)');
        rsLigne(c,T,[{s:'7',t:kc(3)},{s:'+',t:kc(4)},{s:'3',t:kc(5)},{s:'=',t:kc(6)},{s:'10',t:kc(6)}],270,430,58);
        rsLigne(c,T,[{s:'2',t:kc(8)},{s:'×',t:kc(9)},{s:'10',t:kc(10)},{s:'=',t:kc(11)},{s:'20 dm',t:kc(11),coul:JA}],760,430,58);
        rsLigne(c,T,[{s:'20',t:kc(15)},{s:'÷',t:kc(16)},{s:'4',t:kc(18)},{s:'=',t:kc(19)},{s:'5 dm',t:kc(19),coul:OK}],528,540,66);
        rsLigne(c,T,[{s:'4',t:kc(21)},{s:'×',t:kc(23)},{s:'5',t:kc(24)},{s:'=',t:kc(25)},{s:'20',t:kc(25)},{s:': même tour !',t:kc(26),coul:OK}],528,650,60);
        return; }
      if(T>=S.de){ /* le défi : la cabane rectangulaire 7 dm × 3 dm ; une cabane carrée de même tour ? */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), x0=230, y0=200, x1=x0+7*kD, y1=y0+3*kD;
        c.fillStyle='#5c940d'; c.fillRect(-40,y1,1180,22); smBAntoine(c,80,y1+6,.95,T,T>=kd(12)&&T<kd(21)?'montre':'bas');
        if(T>=kd(4)){ c.save(); c.globalAlpha=ap(T,kd(4),.5); rsBois(c,x0,y0,x1-x0,y1-y0,{coul:'#c08552'}); c.fillStyle='#2b1a0a'; c.beginPath(); c.arc((x0+x1)/2,y1,40,Math.PI,0); c.closePath(); c.fill(); c.restore(); }
        if(T>=kd(4)) smBHerisson(c,x1+210,y1+4,.9,-1,T);
        if(T>=kd(8)) etiqCraie(c,'7 dm',(x0+x1)/2,y0-46,46*zz(T,kd(8)),JA,'rgba(0,0,0,0)');
        if(T>=kd(11)) etiqCraie(c,'3 dm',x1+84,(y0+y1)/2,46*zz(T,kd(11)),JA,'rgba(0,0,0,0)');
        if(T>=kd(15)){ const tx=T>=kd(24)?'cabane carrée : côté ? dm':T>=kd(19)?'une cabane carrée, même périmètre':'une cabane carrée'; c.save(); c.globalAlpha=ap(T,kd(15),.3); ecrire(c,tx,528,500,48,AL_BLANC); c.restore(); } /* 24/12 : centré à chaque étape */
        return; }
      if(T>=S.q2){ /* question 2 : la baguette de 90 cm ; réponse : coupée en 4, elle fait le cadre */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), x1=70, y=230, cote=22.5*kQ2, cx=250, cy=430;
        const enRep=T>=S.r2, u=enRep?borne01((T-kr(7))/Math.max(.4,kr(11)-kr(7))):0, coupe=enRep?ap(T,kr(5),.4):0;
        if(T>=kq(4)) smBBaguetteCarre(c,x1,y,cote,22,cx,cy,u,coupe);
        if(T>=kq(6)&&u<.05) etiqCraie(c,'90 cm',x1+2*cote,y-56,46*zz(T,kq(6)),JA,'rgba(0,0,0,0)');
        if(!enRep){ smBAntoine(c,0,700,.72,T,'bas');
          if(T>=kq(16)){ c.save(); c.globalAlpha=ap(T,kq(16),.4); c.strokeStyle='rgba(248,249,250,.7)'; c.lineWidth=4; c.setLineDash([10,9]); c.strokeRect(cx-cote/2,cy-cote/2,cote,cote); c.restore(); etiqCraie(c,'un cadre carré',cx,cy+95,40*zz(T,kq(16)),AL_BLANC); }
          if(T>=kq(20)) etiqCraie(c,'un côté : ? cm',cx,cy+165,44*zz(T,kq(20)),AL_BLANC);
          return; }
        if(T>=kr(11)) etiqCraie(c,'22,5 cm',cx,cy-cote/2-42,40*zz(T,kr(11)),OK,'rgba(0,0,0,0)');
        rsLigne(c,T,[{s:'90',t:kr(7)},{s:'÷',t:kr(8)},{s:'4',t:kr(10)},{s:'=',t:kr(11)},{s:'22,5 cm',t:kr(11),coul:OK}],250,532,46);
        rsLigne(c,T,[{s:'4',t:kr(13)},{s:'×',t:kr(15)},{s:'22,5',t:kr(16)},{s:'=',t:kr(17)},{s:'90',t:kr(17)},{s:'✓',t:kr(17),coul:OK}],250,600,42);
        rsLigne(c,T,[{s:'A :',t:kr(18),coul:RO},{s:'÷ 2 ✗',t:kr(21),coul:RO},{s:N},{s:'C :',t:kr(23),coul:RO},{s:'÷ 3 ✗',t:kr(25),coul:RO}],250,666,34);
        return; }
      if(T>=S.pi){ /* le piège : les unités ; 4 × 80 = 320 cm = 3,2 m, pas 320 m */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), x0=100, y0=200, a=80*kPi;
        if(T>=kp(5)) { c.save(); c.globalAlpha=ap(T,kp(5),.4); smBCadre(c,x0,y0,a,20); c.restore(); }
        if(T>=kp(8)) etiqCraie(c,'80 cm',x0+a/2,y0-36,46*zz(T,kp(8)),JA,'rgba(0,0,0,0)');
        if(T>=kp(3)) etiqCraie(c,'les unités !',x0+a/2,y0+a+70,50*zz(T,kp(3)),RO);
        rsLigne(c,T,[{s:'4',t:kp(12)},{s:'×',t:kp(13)},{s:'80',t:kp(14)},{s:'=',t:kp(15)},{s:'320 cm',t:kp(15),coul:JA}],730,260,64);
        rsLigne(c,T,[{s:'320 cm',t:kp(17)},{s:'=',t:kp(19)},{s:'3,2 m',t:kp(20),coul:OK},{s:'✓',t:kp(21),coul:OK}],730,390,64);
        if(T>=kp(24)){ const w=rsLigne(c,T,[{s:'pas'+N,t:kp(23)},{s:'320 m',t:kp(24),coul:RO}],730,520,64); ecrire(c,'✗',730+w/2+50,520,70,RO); }
        return; }
      if(T>=S.q1){ /* question 1 : le bac à sable carré de 1,25 m ; réponse : 4 × 1,25 = 5 m */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), x0=170, y0=150, a=1.25*kBac;
        smBBac(c,x0,y0,a);
        if(T>=kq(10)) etiqCraie(c,'1,25 m',x0+a/2,y0-36,44*zz(T,kq(10)),JA,'rgba(0,0,0,0)');
        if(T<S.r1){ smBAntoine(c,10,700,.72,T,'bas');
          if(T>=kq(15)) etiqCraie(c,'la bordure : ? m',300,y0+a+70,44*zz(T,kq(15)),AL_BLANC);
          return; }
        smBPoly(c,[[x0+6,y0+6],[x0+a-6,y0+6],[x0+a-6,y0+a-6],[x0+6,y0+a-6]],ap(T,kr(2),1.2),TOUR,12);
        rsLigne(c,T,[{s:'4',t:kr(2)},{s:'×',t:kr(3)},{s:'1,25',t:kr(4)},{s:'=',t:kr(5)},{s:'5 m',t:kr(5),coul:OK}],290,500,56);
        rsLigne(c,T,[{s:'A :',t:kr(7),coul:RO},{s:'2 côtés',t:kr(11),coul:RO},{s:'✗',t:kr(12),coul:RO}],290,590,48);
        rsLigne(c,T,[{s:'B'+N+':'+N,t:kr(13),coul:RO},{s:'1,25 + 4',t:kr(15),coul:RO},{s:'✗',t:kr(21),coul:RO}],290,670,48);
        return; }
      if(T>=S.e3){ /* dans l'autre sens : la baguette de 1 m coupée en 4 → le carré de 25 cm */
        const kz=i=>K('04-retour',i), cote=25*kBag, x1=528-2*cote, y=230, cx=528, cy=430;
        const u=T>=kz(17)?borne01((T-kz(17))/Math.max(.5,kz(21)-kz(17))):0, coupe=T>=kz(13)?ap(T,kz(13),.4):0;
        if(T>=kz(6)) etiqCraie(c,'le tour : 1 m',528,90,52*zz(T,kz(6)),TOUR);
        smBBaguetteCarre(c,x1,y,cote,26,cx,cy,u,coupe);
        if(T>=kz(8)&&u<.05) etiqCraie(c,'1 m = 100 cm',528,y+75,44*zz(T,kz(8)),JA);
        if(T>=kz(13)&&T<kz(17)) etiqCraie(c,'4 fois plus petit',528,y+160,46*zz(T,kz(13)),RO);
        if(T>=kz(22)) etiqCraie(c,'25 cm',cx+cote/2+90,cy,44*zz(T,kz(22)),OK,'rgba(0,0,0,0)');
        rsLigne(c,T,[{s:'100 cm',t:kz(17)},{s:'÷',t:kz(19)},{s:'4',t:kz(21)},{s:'=',t:kz(22)},{s:'25 cm',t:kz(22),coul:OK}],528,630,64);
        return; }
      if(T>=S.e2){ /* la cabane à hérissons : 4 × 35 = 140 cm = 1,4 m */
        const kd=i=>K('03-decimal',i), a=35*kCab, x0=120, y0=170;
        c.fillStyle='#5c940d'; c.fillRect(40,y0+a,560,22);
        smBCabane(c,x0,y0,a); smBHerisson(c,x0+a+125,y0+a+6,1.0,-1,T);
        if(T>=kd(8)) etiqCraie(c,'35 cm',x0+a/2,y0-66,48*zz(T,kd(8)),JA,'rgba(0,0,0,0)');
        const ub=T>=kd(13)?borne01((T-kd(13))/Math.max(.5,kd(16)-kd(13))):0;
        smBPoly(c,[[x0-8,y0-8],[x0+a+8,y0-8],[x0+a+8,y0+a+8],[x0-8,y0+a+8]],ub,'#e8590c',12);
        if(T>=kd(13)) etiqCraie(c,'la baguette',x0+a/2,y0+a+80,42*zz(T,kd(13)),'#ffa94d');
        rsLigne(c,T,[{s:'4',t:kd(16)},{s:'×',t:kd(17)},{s:'35',t:kd(18)},{s:'=',t:kd(19)},{s:'140 cm',t:kd(19),coul:JA}],860,280,60);
        rsLigne(c,T,[{s:'140 cm',t:kd(21)},{s:'=',t:kd(21)},{s:'1,4 m',t:kd(22),coul:OK}],860,420,60);
        return; }
      if(T>=S.e1){ /* la formule : c + c + c + c = 4 × c ; P = 4 × c */
        const kf=i=>K('02-formule',i), x0=393, y0=175, a=270, x1=x0+a, y1=y0+a;
        if(T>=kf(3)) etiqCraie(c,T>=kf(5)?'un carré : 4 côtés égaux':'un carré : 4 côtés',528,52,46*zz(T,kf(3)),AL_BLANC);
        smBCadre(c,x0,y0,a,22);
        if(T>=kf(5)){ c.save(); c.strokeStyle=JA; c.lineWidth=5; for(const [x,y,v] of [[(x0+x1)/2,y0,1],[x1,(y0+y1)/2,0],[(x0+x1)/2,y1,1],[x0,(y0+y1)/2,0]]){ c.beginPath(); if(v){ c.moveTo(x,y-16); c.lineTo(x,y+16); } else { c.moveTo(x-16,y); c.lineTo(x+16,y); } c.stroke(); } c.restore(); }
        const cotes=[[kf(14),kf(16),[[x0,y0],[x1,y0]]],[kf(16),kf(18),[[x1,y0],[x1,y1]]],[kf(18),kf(20),[[x1,y1],[x0,y1]]],[kf(20),kf(21),[[x0,y1],[x0,y0]]]];
        for(const [ta,tb,p] of cotes) if(T>=ta&&T<tb) smBPoly(c,p,1,TOUR,16,false);
        if(T>=kf(10)) etiqCraie(c,'c',(x0+x1)/2,y0-38,48*zz(T,kf(10)),TOUR);
        if(T>=kf(16)) etiqCraie(c,'c',x1+40,(y0+y1)/2,48*zz(T,kf(16)),TOUR);
        if(T>=kf(18)) etiqCraie(c,'c',(x0+x1)/2,y1+34,48*zz(T,kf(18)),TOUR);
        if(T>=kf(20)) etiqCraie(c,'c',x0-40,(y0+y1)/2,48*zz(T,kf(20)),TOUR);
        rsLigne(c,T,[{s:'c',t:kf(14)},{s:'+',t:kf(15)},{s:'c',t:kf(16)},{s:'+',t:kf(17)},{s:'c',t:kf(18)},{s:'+',t:kf(19)},{s:'c',t:kf(20)},{s:'=',t:kf(21)},{s:'4 × c',t:kf(22),coul:JA}],528,550,62);
        if(T>=kf(24)){ const z=zz(T,kf(24)); c.font=`800 ${66*z}px "Segoe UI"`; const w=c.measureText('P = 4 × c').width+50; c.strokeStyle=OK; c.lineWidth=5; c.strokeRect(528-w/2,645-44*z,w,88*z);
          rsLigne(c,T,[{s:'P',t:kf(24),coul:OK},{s:'=',t:kf(25),coul:OK},{s:'4 × c',t:kf(26),coul:OK}],528,645,64); } /* 24/12 (mère 7) : cadre à ≥ 10 px du bas du tableau */
        return; }
      if(T>=S.sit-.35){ /* Antoine, menuisier : cadres, bacs à sable, cabanes à hérissons, tous carrés */
        const ks=i=>K('01-situation',i);
        smBAntoine(c,110,690,1.25,T,T>=ks(3)&&T<ks(10)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'menuisier',560,60,54*zz(T,ks(6)),JA);
        if(T>=ks(10)){ c.save(); c.globalAlpha=ap(T,ks(10),.4); smBCadre(c,300,190,190,20); c.restore(); etiqCraie(c,'cadre',395,430,40*zz(T,ks(10)),AL_BLANC); }
        if(T>=ks(12)){ c.save(); c.globalAlpha=ap(T,ks(12),.4); smBBac(c,560,190,190); c.restore(); etiqCraie(c,'bac à sable',655,430,40*zz(T,ks(12)),AL_BLANC); }
        if(T>=ks(17)){ c.save(); c.globalAlpha=ap(T,ks(17),.4); smBCabane(c,820,190,190); c.restore(); etiqCraie(c,'cabane',915,430,40*zz(T,ks(17)),AL_BLANC); }
        if(T>=ks(19)){ c.fillStyle='#5c940d'; c.fillRect(640,660,460,18); smBHerisson(c,800,660,1.1,1,T); smBHerisson(c,990,660,1.1,-1,T+1); }
        if(T>=ks(21)) etiqCraie(c,'tous carrés !',655,505,54*zz(T,ks(21)),OK);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
