/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 21 : « Les portes du peintre » (notion « Le rang », micro gs_rang_sens),
   16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-sens-paysage.json.
   Antoine est peintre ; l'arbre est à gauche, la fontaine à droite. Rue 1, en partant de l'arbre : jaune, rouge, bleue, verte, violette, orange.
   Q1 : la troisième en partant de la fontaine ? A violette, B bleue, C verte → C.
   Q2 : rue 2, en partant de l'arbre : blanche, rose, bleue, grise, jaune ; la place de la rose en partant de la fontaine ? A 4, B 2, C 5 → A.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 520).
   ============================================================ */
FILMS['sens']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':17.89,'01-arbre':9.915,'02-fontaine':18.45,'03-pas-bouge':9.24,'04-question':21.39,'04b-reponse':18.52,'05-question':18.475,'05b-reponse':20.205,'06-appris':12.4,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-arbre':1.2,'02-fontaine':1.2,'03-pas-bouge':1.4,'04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tAnt=m0('Antoine'), tPeint=m0('peint'), tArb0=m0('arbre'), tFon0=m0('fontaine');
  const m1=m('01-arbre'), tArb1=m1("l'arbre"), P1=[m1('Première'),m1('Deuxième')], tFin1=m1('rouge',2);
  const m2=m('02-fontaine'), tFon2=m2('fontaine'), P2=['Première','Deuxième','Troisième','Quatrième','Cinquième'].map(w=>m2(w)), tTiens=m2('Tiens');
  const m3=m('03-pas-bouge'), tR3=m3('porte'), tMoi=m3('moi'), tEndroit=m3('endroit'), tPlace3=m3('place');
  const mq1=m('04-question'), tFonQ=mq1('fontaine'), tTroisQ=mq1('troisième'), tRepQ=mq1('repeint-il'), tFonQ2=mq1('fontaine',2);
  const mr1=m('04b-reponse'), tFonR1=mr1('fontaine'), P3=['Première','Deuxième','Troisième'].map(w=>mr1(w)), tBl=mr1('bleue'), tArbR1=mr1("l'arbre"), tPasBon=mr1("n'est");
  const mq2=m('05-question'), tRoQ=mq2('rose'), tDeuxQ=mq2('deuxième'), tArbQ2=mq2("l'arbre"), tFonQ3=mq2('fontaine');
  const mr2=m('05b-reponse'), tFonR2=mr2('fontaine'), P4=['Première','Deuxième','Troisième','Quatrième'].map(w=>mr2(w)), tRoR=mr2('rose'), tDx=mr2('Deuxième',2), tArbR2=mr2("l'arbre"), tCinq=mr2('cinquième'), tBla=mr2('blanche');
  const mA=m('06-appris'), tA1=mA('regarde'), tA2=mA("l'autre"), tA3=mA('porte');
  const finTitre=m0('rue')-.1;

  /* ---------- dessins locaux (suffixe SE) ---------- */
  const PEINT={jaune:'#ffd43b',rouge:'#e03131',bleue:'#1c7ed6',verte:'#2f9e44',violette:'#9c36b5',orange:'#fd7e14',blanche:'#ffffff',rose:'#ff8fc7',grise:'#868e96'};
  function rueSE(c,{sol=600,seul=false}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#fff'; for(const [x,y,r] of [[250,50,24],[284,38,32],[320,52,22],[820,46,24],[852,36,30],[886,50,20]]){ if(seul&&x>700) continue; /* pas de nuage qui dépasse derrière la carte */ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#e9ecef'; c.fillRect(-200,sol,1456,40); c.fillStyle='#adb5bd'; c.fillRect(-200,sol+40,1456,600); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-200,sol+40); c.lineTo(1256,sol+40); c.stroke(); }
  function arbreSE(c,x,yBas,h,l=0){ haloCT(c,x,yBas-h*.55,h*.42,h*.6,l); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.moveTo(x-h*.07,yBas); c.lineTo(x-h*.045,yBas-h*.5); c.lineTo(x+h*.045,yBas-h*.5); c.lineTo(x+h*.07,yBas); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; const R=[[-.17,-.52,.16],[.17,-.52,.16],[-.11,-.74,.17],[.11,-.74,.17],[0,-.6,.2]]; for(const [a,b,r] of R){ c.beginPath(); c.arc(x+a*h,yBas+b*h,r*h,0,7); c.stroke(); c.fill(); } }
  function fontaineSE(c,x,yBas,h,T,l=0){ haloCT(c,x,yBas-h*.45,h*.5,h*.62,l); c.strokeStyle='#495057'; c.lineWidth=4; c.fillStyle='#ced4da';
    c.beginPath(); c.roundRect(x-h*.07,yBas-h*.62,h*.14,h*.5,4); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-h*.24,yBas-h*.66); c.lineTo(x+h*.24,yBas-h*.66); c.lineTo(x+h*.13,yBas-h*.52); c.lineTo(x-h*.13,yBas-h*.52); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#339af0'; c.lineWidth=h*.03; c.lineCap='round'; for(const g of [-1,1]){ for(const [a,b] of [[.16,.98],[.3,.9]]){ c.beginPath(); c.moveTo(x,yBas-h*.68); c.quadraticCurveTo(x+g*a*h*.5,yBas-h*b-4*Math.sin(T*6+a*9),x+g*a*h,yBas-h*.28); c.stroke(); } } c.lineCap='butt';
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-h*.42,yBas-h*.3); c.lineTo(x+h*.42,yBas-h*.3); c.lineTo(x+h*.34,yBas); c.lineTo(x-h*.34,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(x,yBas-h*.3,h*.4,h*.05,0,0,7); c.fill(); c.stroke(); }
  /* une porte dans son mur ; (x, yBas) = le milieu du bas */
  function porteSE(c,x,yBas,w,h,coul,{lueur=0,z=1}={}){ if(lueur>0){ c.fillStyle=`rgba(255,200,0,${.95*Math.min(1,lueur)})`; const e=Math.max(9,w*.14); c.beginPath(); c.roundRect(x-w/2-e,yBas-h-e,w+2*e,h+e+6,12); c.fill(); if(lueur>.6){ c.strokeStyle='#e8590c'; c.lineWidth=5; c.stroke(); } }
    c.save(); c.translate(x,yBas); c.scale(z,z); c.fillStyle=PEINT[coul]; c.strokeStyle='#343a40'; c.lineWidth=Math.max(4,w*.05); c.beginPath(); c.roundRect(-w/2,-h,w,h,[w*.12,w*.12,0,0]); c.fill(); c.stroke(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=Math.max(2,w*.035); c.strokeRect(-w*.3,-h*.88,w*.6,h*.34); c.strokeRect(-w*.3,-h*.44,w*.6,h*.32); c.fillStyle='#fff3bf'; c.strokeStyle='#343a40'; c.beginPath(); c.arc(w*.35,-h*.48,w*.07,0,7); c.fill(); c.stroke(); c.restore(); }
  /* la façade commune : un mur clair, un toit, une petite fenêtre au-dessus de chaque porte */
  function facadeSE(c,x0,x1,yBas,hM,X,n,w){ c.fillStyle='#ffe8cc'; c.strokeStyle='#c98a2b'; c.lineWidth=4; c.fillRect(x0,yBas-hM,x1-x0,hM); c.strokeRect(x0,yBas-hM,x1-x0,hM); c.fillStyle='#c2703d'; c.beginPath(); c.moveTo(x0-12,yBas-hM); c.lineTo(x0+22,yBas-hM-54); c.lineTo(x1-22,yBas-hM-54); c.lineTo(x1+12,yBas-hM); c.closePath(); c.fill(); c.stroke();
    for(let i=0;i<n;i++){ c.fillStyle='#e7f5ff'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(X(i)-w*.3,yBas-hM+16,w*.6,w*.42,4); c.fill(); c.stroke(); } }
  function antoineSE(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#fff',tablier:false,cheveux:'#a0522d',peau:'#f1c27d',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(-34,-240,68,140,8); c.fill(); c.stroke(); for(const [a,b,k] of [[-14,-200,'#e03131'],[12,-170,'#1c7ed6'],[-8,-140,'#2f9e44'],[20,-218,'#ffd43b']]){ c.fillStyle=k; c.beginPath(); c.arc(a,b,8,0,7); c.fill(); }
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(-46,-362); c.quadraticCurveTo(-40,-414,6,-410); c.quadraticCurveTo(46,-404,46,-362); c.closePath(); c.fill(); c.stroke(); c.save(); c.translate(62+30*bras,-190-70*bras); c.rotate(.35); c.fillStyle='#c98a4b'; c.fillRect(-5,-46,10,50); c.fillStyle='#495057'; c.fillRect(-14,-58,28,14); c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-14,-84,28,28,[10,10,0,0]); c.fill(); c.stroke(); c.restore(); c.restore(); }
  const potSE=(c,x,yBas,k)=>{ c.save(); c.translate(x,yBas); c.scale(1.7,1.7); c.translate(-x,-yBas); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.rect(x-20,yBas-36,40,36); c.fill(); c.stroke(); c.fillStyle=PEINT[k]; c.beginPath(); c.ellipse(x,yBas-36,20,7,0,0,7); c.fill(); c.stroke(); c.restore(); };
  function echelleSE(c,x,yBas,h){ c.strokeStyle='#a9713a'; c.lineWidth=9; c.beginPath(); c.moveTo(x-30,yBas); c.lineTo(x-12,yBas-h); c.moveTo(x+30,yBas); c.lineTo(x+48,yBas-h); c.stroke(); c.lineWidth=7; for(let k=1;k<7;k++){ const u=k/7; c.beginPath(); c.moveTo(x-30+18*u,yBas-h*u); c.lineTo(x+30+18*u,yBas-h*u); c.stroke(); } }
  /* les petits pas sur le trottoir, d'une porte à l'autre ; u = le nombre de pas déjà faits */
  function pasSE(c,pts,y,u,coul){ for(let k=0;k<pts.length-1;k++){ if(u<=k) break; const v=Math.min(1,u-k); flecheCT(c,pts[k],pts[k+1],y,v,{coul,h:30}); } }
  const doigtSE=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const suitSE=(T,P,X,x0)=>{ const n=nbDitGS(T,P); const a=n?X(n-1):x0; if(n>=P.length) return a; return a+(X(n)-a)*douxE(entreE(T,P[n]-.45,P[n])); };

  const R1=['jaune','rouge','bleue','verte','violette','orange'], R2=['blanche','rose','bleue','grise','jaune'];
  const SOL=612, XG=i=>166+i*148, WG=124, HG=346, XAG=-5, XFG=1060, HP=250, XAP=-32, YAP=300, XFQ=682, YPA=SOL+64, YPB=SOL+98; /* grandes portes ; dans une question (caméra proche, x de -95 à 725) : HP, l'arbre XAP, YAP et la fontaine XFQ */
  function grandeRue(c,T,lum,{la=0,lf=0,zz=()=>1}={}){ rueSE(c,{sol:SOL}); facadeSE(c,97,975,SOL,HG+28,XG,0,WG); R1.forEach((k,i)=>porteSE(c,XG(i),SOL,WG,HG,k,{lueur:lum(i),z:zz(i)})); arbreSE(c,XAG,SOL+14,298,la); fontaineSE(c,XFG,SOL+14,192,T,lf); }
  /* la rue pendant une question : tout tient à gauche de la carte */
  function petiteRue(c,T,L,X,w,lum,{la=0,lf=0,zz=()=>1}={}){ rueSE(c,{sol:SOL,seul:true}); facadeSE(c,X(0)-w*.62,X(L.length-1)+w*.62,SOL,HP+26,X,0,w); L.forEach((k,i)=>porteSE(c,X(i),SOL,w,HP,k,{lueur:lum(i),z:zz(i)})); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.rect(XAP-8,YAP-60,16,SOL-YAP+60); c.fill(); c.stroke(); arbreSE(c,XAP,YAP-40,186,la); fontaineSE(c,XFQ,SOL+14,98,T,lf); }
  const X6=i=>48+i*104, X5=i=>60+i*124;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ const a=T<tA2-.3, b=T>=tA2-.3&&T<tA3-.2; /* d'où je pars ? l'arbre, puis la fontaine ; la même porte rouge */
      grandeRue(c,T,i=>i===1&&!(T<tA1+.3)?(T>=tA3-.2?1:.8):0,{la:T>=tA1-.2&&a?.9:0,lf:b?.9:0,zz:i=>i===1&&T>=tA3?1.1:1});
      if(T>=tA1-.2) pasSE(c,[XAG,XG(0),XG(1)],YPA,entreE(T,tA1+.2,tA1+1.4)*2,'#2b8a3e');
      if(T>=tA2-.3) pasSE(c,[XFG,XG(5),XG(4),XG(3),XG(2),XG(1)].map((x,k,t)=>k===t.length-1?x+14:x),YPB,entreE(T,tA2,tA2+2.2)*5,'#1c7ed6');
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, n=enR?nbDitGS(T,P4):0, X=k=>X5(4-k); /* rue 2 */
      petiteRue(c,T,R2,X5,110,i=>!enR?(i===1&&T>=tRoQ?.8:0):T>=tCinq?(i===0&&T>=tBla-.2?1:i===1?.45:0):T>=tDx?(i===1?1:0):4-i===n-1?1:4-i<n?.25:0,
        {la:!enR?(T>=tArbQ2&&T<tFonQ3-1?.9:0):T>=tArbR2-.3&&T<tCinq?.9:0,lf:!enR?(T>=tFonQ3-.2&&T<tFonQ3+2?.9:0):T>=tFonR2-.2&&T<P4[0]-.2?.9:0,zz:i=>enR&&i===1&&T>=tRoR&&T<tDx?1.12:1});
      if(!enR){ if(T>=tDeuxQ) pasSE(c,[XAP,X5(0),X5(1)],SOL+62,entreE(T,tDeuxQ,tArbQ2+.5)*2,'#2b8a3e'); if(T>=tDeuxQ) bulleNbGS(c,X5(1),205,2,{r:60,z:zoom(T,tDeuxQ,.4),coul:'#2b8a3e'}); if(T>=tFonQ3) demandeCT(c,X5(3),205,60,zoom(T,tFonQ3,.4)); }
      else { if(T>=tFonR2-.2&&T<tDx-.3) doigtSE(c,T<P4[0]-.5?XFQ-4:suitSE(T,P4,X,XFQ-4),T<P4[0]-.5?SOL-100:SOL-HP-12,.9);
        if(n&&T<tDx-.2) bulleNbGS(c,n===4?X5(1):X(n-1),112,n,{r:n===4?58:54,z:zoom(T,P4[n-1],.35),lueur:n===4?1:0});
        else if(T>=tDx-.2&&T<tCinq-.2){ bulleNbGS(c,X5(1),205,2,{r:60,z:zoom(T,tDx-.2,.35),coul:'#2b8a3e'}); pasSE(c,[XAP,X5(0),X5(1)],SOL+62,entreE(T,tArbR2-.8,tArbR2+.5)*2,'#2b8a3e'); }
        else if(T>=tCinq){ bulleNbGS(c,X5(1),205,4,{r:62,lueur:.7}); bulleNbGS(c,X5(0),SOL-150,5,{r:44,z:zoom(T,tCinq,.35),coul:'#868e96'}); } }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, n=enR?nbDitGS(T,P3):0, X=k=>X6(5-k), bl=enR&&T>=tBl-.2;
      petiteRue(c,T,R1,X6,90,i=>!enR?0:bl?(i===2?1:i===3?.45:(i<2&&T>=tArbR1-.2?.25:0)):5-i===n-1?1:5-i<n?.25:0,{la:bl&&T>=tArbR1-.3&&T<tPasBon+1?.9:0,lf:!enR?((T>=tFonQ-.2&&T<tTroisQ)||(T>=tFonQ2-.2)?.9:0):T>=tFonR1-.2&&T<P3[0]-.2?.9:T>=tPasBon+1?.8:0,zz:i=>enR&&i===3&&T>=P3[2]+1&&!bl?1.12:1});
      if(!enR){ if(T>=tRepQ) demandeCT(c,300,185,78,zoom(T,tRepQ,.4)); }
      else { if(T>=tFonR1-.2&&!bl) doigtSE(c,T<P3[0]-.5?XFQ-4:suitSE(T,P3,X,XFQ-4),T<P3[0]-.5?SOL-100:SOL-HP-12,.9); if(T>=tArbR1-.6){ pasSE(c,[XAP,X6(0),X6(1),X6(2)],SOL+62,entreE(T,tArbR1-.6,tArbR1+.8)*3,'#868e96'); croixE(c,XAP,170,110,entreE(T,tPasBon,tPasBon+.6)); } }
      tab.maj(); return; }
    if(T>=s3){ /* la même porte : deux pas depuis l'arbre, cinq depuis la fontaine */ grandeRue(c,T,i=>i===1?1:0,{la:T>=tMoi&&T<tEndroit-.6?.8:0,lf:T>=tEndroit-.6&&T<tPlace3?.8:0,zz:i=>i===1&&T<tMoi?1+.1*Math.abs(Math.sin((T-s3)*3)):1});
      if(T>=tMoi-.2) pasSE(c,[XAG,XG(0),XG(1)],YPA,entreE(T,tMoi-.2,tMoi+1)*2,'#2b8a3e'); if(T>=tEndroit-.8) pasSE(c,[XFG,XG(5),XG(4),XG(3),XG(2),XG(1)].map((x,k,t)=>k===t.length-1?x+14:x),YPB,entreE(T,tEndroit-.8,tEndroit+1.4)*5,'#1c7ed6');
      if(T>=tPlace3){ bulleNbGS(c,XG(1)-62,96,2,{r:54,z:zoom(T,tPlace3,.4),coul:'#2b8a3e'}); bulleNbGS(c,XG(1)+62,96,5,{r:54,z:zoom(T,tPlace3+.5,.4)}); } tab.maj(); return; }
    if(T>=s2){ const n=nbDitGS(T,P2), X=k=>XG(5-k); grandeRue(c,T,i=>5-i===n-1?1:5-i<n?.28:0,{lf:T>=tFon2-.3&&!n?1:0});
      if(T>=tFon2-.3) doigtSE(c,n||T>=P2[0]-.5?suitSE(T,P2,X,XFG):XFG,n||T>=P2[0]-.5?SOL-HG-10:SOL-190,.8); if(n) bulleNbGS(c,X(n-1),60,n,{r:54,z:zoom(T,P2[n-1],.35),lueur:n===5&&T>=tTiens?1:0}); tab.maj(); return; }
    if(T>=s1){ const n=nbDitGS(T,P1); grandeRue(c,T,i=>i===n-1?1:i<n?.28:0,{la:T>=tArb1-.3&&!n?1:0}); if(T>=tArb1-.3) doigtSE(c,n||T>=P1[0]-.5?suitSE(T,P1,XG,XAG):XAG,n||T>=P1[0]-.5?SOL-HG-10:SOL-296,.8); if(n) bulleNbGS(c,XG(n-1),60,n,{r:54,z:zoom(T,P1[n-1],.35),coul:'#2b8a3e',lueur:T>=tFin1?1:0}); tab.maj(); return; }
    /* l'accroche : la rue, Antoine, son échelle et ses pots */
    grandeRue(c,T,i=>T>=tPeint&&Math.floor((T-tPeint)/.32)===i?.9:0,{la:T>=tArb0&&T<tFon0-1?1:0,lf:T>=tFon0?1:0}); if(T>=tAnt-.4){ echelleSE(c,730,706,430); antoineSE(c,520,712,1.3,T>=tPeint?.8:.3); potSE(c,650,708,'orange'); potSE(c,400,708,'rouge'); potSE(c,300,708,'bleue'); }
    tab.maj(); }

  const porteSvg=k=>`<svg width="66" height="92" viewBox="0 0 66 92" style="vertical-align:middle"><path d="M5 89 V14 Q5 4 15 4 H51 Q61 4 61 14 V89 Z" fill="${PEINT[k]}" stroke="#343a40" stroke-width="5"/><rect x="16" y="14" width="34" height="28" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3"/><rect x="16" y="54" width="34" height="26" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3"/><circle cx="53" cy="48" r="4.5" fill="#fff3bf" stroke="#343a40" stroke-width="2"/></svg>`;
  const plaqueSvg=n=>nbSvgCT('<rect x="5" y="6" width="106" height="80" rx="14" fill="#fff9db" stroke="#343a40" stroke-width="5"/><circle cx="16" cy="17" r="4" fill="#868e96"/><circle cx="100" cy="17" r="4" fill="#868e96"/>',n,58,66,116,92,'#17452a');
  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT(`⛲ 3 …${NBSP}?`,[tFonQ,tTroisQ,tRepQ]),pause:phraseCT('👉',[mq1('doigt')]),
      choix:[[porteSvg('violette'),mq1('violette')],[porteSvg('bleue'),mq1('bleue')],[porteSvg('verte'),mq1('verte')]],reponse:phraseCT('⛲ 3 → 🟢',[tFonR1,P3[2],mr1('verte'),mr1('verte')])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:0,phrase:phraseCT(`🌳 2 ⛲ …${NBSP}?`,[tDeuxQ,tDeuxQ,tFonQ3,tFonQ3+.4]),pause:phraseCT('👉',[mq2('doigt')]),
      choix:[[plaqueSvg(4),mq2('quatrième')],[plaqueSvg(2),mq2('deuxième',2)],[plaqueSvg(5),mq2('cinquième')]],reponse:phraseCT('⛲ → 4',[tFonR2,P4[3],P4[3]])})];
  miniPaysageGS(outils,s1-.4,`D’où${NBSP}je${NBSP}pars${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="480" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#d0ebff"/><path d="M0 430 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#ced4da"/><rect x="262" y="104" width="704" height="326" fill="#ffe8cc" stroke="#c98a2b" stroke-width="6"/><path d="M240 106 L300 30 H926 L986 106 Z" fill="#c2703d" stroke="#8a5a2b" stroke-width="6"/><path d="M112 250 H148 L158 432 H102 Z" fill="#8a5a2b" stroke="#5c3d0a" stroke-width="6"/><g fill="#37b24d" stroke="#2b8a3e" stroke-width="6"><circle cx="80" cy="190" r="66"/><circle cx="180" cy="190" r="62"/><circle cx="130" cy="116" r="80"/></g><circle cx="130" cy="176" r="56" fill="#37b24d"/><rect x="284" y="130" width="150" height="300" rx="12" fill="#ffd43b" stroke="#343a40" stroke-width="8"/><rect x="310" y="160" width="98" height="96" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><rect x="310" y="284" width="98" height="116" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><circle cx="414" cy="272" r="11" fill="#fff3bf" stroke="#343a40" stroke-width="4"/><rect x="458" y="130" width="150" height="300" rx="12" fill="#e03131" stroke="#343a40" stroke-width="8"/><rect x="484" y="160" width="98" height="96" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><rect x="484" y="284" width="98" height="116" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><circle cx="588" cy="272" r="11" fill="#fff3bf" stroke="#343a40" stroke-width="4"/><rect x="632" y="130" width="150" height="300" rx="12" fill="#1c7ed6" stroke="#343a40" stroke-width="8"/><rect x="658" y="160" width="98" height="96" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><rect x="658" y="284" width="98" height="116" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><circle cx="762" cy="272" r="11" fill="#fff3bf" stroke="#343a40" stroke-width="4"/><rect x="806" y="130" width="150" height="300" rx="12" fill="#2f9e44" stroke="#343a40" stroke-width="8"/><rect x="832" y="160" width="98" height="96" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><rect x="832" y="284" width="98" height="116" rx="8" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6"/><circle cx="936" cy="272" r="11" fill="#fff3bf" stroke="#343a40" stroke-width="4"/></svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  /* question et réponse : la caméra s'approche, le tableau remplit l'écran, Ti Margo est hors champ */
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les portes du peintre',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
