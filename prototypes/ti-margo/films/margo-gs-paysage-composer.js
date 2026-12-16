/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 14 : « Les bouquets de la fleuriste » (notion « Composer les nombres »,
   micro gs_compo_composer), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-composer-paysage.json.
   Jade est fleuriste : trois roses et deux tulipes, cinq fleurs ; deux et trois, cinq aussi.
   Q1 : quatre marguerites et deux coquelicots ? A 4, B 6, C 5 → B. Q2 : le bouquet de cinq fleurs ? A rouge (3 et 3), B bleu (2 et 2), C vert (4 et 1) → C.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 470).
   ============================================================ */
FILMS['composer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.315,'01-ensemble':24.425,'02-ordre':9.68,'03-question':19.09,'03b-reponse':28.175,'04-question':18.67,'04b-reponse':20.905,'05-appris':10.995,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-ensemble':1.2,'02-ordre':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tJade=m0('Jade'), tBouq=m0('bouquets'), tFl0=m0('fleurs'), tEns0=m0('ensemble'), tComb0=m0('combien');
  const m1=m('01-ensemble'), tRoses=m1('trois'), tTul=m1('deux'), tMet=m1('met'), D1=[m1('Une'),m1('deux',2),m1('trois',2),m1('quatre'),m1('cinq')], E1=[D1[0]-.3,...[1,2,3,4].map(k=>m1('encore',k))], F1=[m1('trois',3),m1('deux',3),m1('cinq',2)];
  const m2=m('02-ordre'), tSi=m2('si'), tT2=m2('deux'), tR2=m2('trois'), tMemes=m2('mêmes'), F2=[m2('deux',2),m2('trois',2),m2('cinq')];
  const mq1=m('03-question'), tMarg=mq1('quatre'), tCoq=mq1('deux'), tGrand=mq1('grand'), tCombQ1=mq1('Combien');
  const mr1=m('03b-reponse'), D3=[mr1('Une'),mr1('deux'),mr1('trois'),mr1('quatre'),mr1('cinq'),mr1('six')], E3=[D3[0]-.3,...[1,2,3,4,5].map(k=>mr1('encore',k))], F3=[mr1('quatre',2),mr1('deux',2),mr1('six',2)], tSeules=mr1('quatre',3), tCinqR=mr1('cinq',2), tOubli=mr1('oublié');
  const mq2=m('04-question'), tMons=mq2('monsieur'), tCinqQ=mq2('cinq'), tQuel=mq2('Quel');
  const mr2=m('04b-reponse'), tV4=mr2('quatre'), tV1=mr2('un'), tV5=mr2('cinq'), tRo=mr2('rouge'), tR3=mr2('trois'), tR3b=mr2('trois',2), tR6=mr2('six'), tBl=mr2('bleu'), tB2=mr2('deux'), tB2b=mr2('deux',2), tB4=mr2('quatre',2), tSouv=mr2('Tu'), tS3=mr2('trois',3), tS2=mr2('deux',3), tS5=mr2('cinq',2), tPlus=mr2('peut');
  const mA=m('05-appris'), tA1=mA('mets'), tA2=mA('compte'), tA3=mA('Trois'), tA3b=mA('deux'), tA5=mA('cinq'), tA4=mA('Deux',2), tA4b=mA('trois',2), tA6=mA('cinq',2);
  const finTitre=m0('chez')-.1;

  /* ---------- dessins locaux (suffixe CO) ---------- */
  const ROSE='rose', TUL='tulipe', MARG='marguerite', COQ='coquelicot', OEIL='oeillet', IRIS='iris';
  function teteCO(c,x,y,r,type,l=0){ haloCT(c,x,y,r*1.55,r*1.55,l); c.save(); c.translate(x,y); c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.4)';
    if(type===ROSE){ c.fillStyle='#e64980'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.strokeStyle='#a61e4d'; c.lineWidth=r*.11; for(const [k,a] of [[.72,.4],[.46,2.4],[.2,4.4]]){ c.beginPath(); c.arc(0,0,r*k,a,a+4.2); c.stroke(); } }
    else if(type===TUL){ c.fillStyle='#ffa94d'; c.beginPath(); c.moveTo(-r*.9,-r*.95); c.lineTo(-r*.4,-r*.35); c.lineTo(0,-r*1.1); c.lineTo(r*.4,-r*.35); c.lineTo(r*.9,-r*.95); c.quadraticCurveTo(r*1.05,r*.95,0,r*.95); c.quadraticCurveTo(-r*1.05,r*.95,-r*.9,-r*.95); c.closePath(); c.fill(); c.stroke(); }
    else if(type===MARG){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; for(let p=0;p<9;p++){ c.save(); c.rotate(p*Math.PI*2/9); c.beginPath(); c.ellipse(0,-r*.66,r*.24,r*.38,0,0,7); c.fill(); c.stroke(); c.restore(); } c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,0,r*.36,0,7); c.fill(); c.stroke(); }
    else if(type===COQ){ c.fillStyle='#e03131'; for(let p=0;p<4;p++){ const a=p*Math.PI/2+.78; c.beginPath(); c.arc(Math.cos(a)*r*.46,Math.sin(a)*r*.46,r*.55,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,0,r*.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,r*.28,0,7); c.fill(); }
    else if(type===OEIL){ c.fillStyle='#ff8fab'; c.beginPath(); for(let p=0;p<=20;p++){ const a=p*Math.PI/10, q=p%2?r:r*.8; c.lineTo(Math.cos(a)*q,Math.sin(a)*q); } c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc2d1'; c.beginPath(); for(let p=0;p<=16;p++){ const a=p*Math.PI/8, q=p%2?r*.55:r*.38; c.lineTo(Math.cos(a)*q,Math.sin(a)*q); } c.closePath(); c.fill(); }
    else { c.fillStyle='#7048e8'; for(const a of [0,2.094,4.189]){ c.save(); c.rotate(a); c.beginPath(); c.ellipse(0,-r*.55,r*.36,r*.52,0,0,7); c.fill(); c.stroke(); c.restore(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,r*.2,0,7); c.fill(); }
    c.restore(); }
  function tigeCO(c,x,y,hx,hy,w=7){ c.strokeStyle='#2f9e44'; c.lineWidth=w; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+(hx-x)*.25,y+(hy-y)*.55,hx,hy); c.stroke(); c.lineCap='butt'; }
  /* un groupe de fleurs : [{t,x,y,hx,hy,l}], les tiges d'abord, puis les têtes */
  function fleursCO(c,L,r,w){ for(const o of L) tigeCO(c,o.x,o.y,o.hx,o.hy,w); for(const o of L) teteCO(c,o.hx,o.hy,r,o.t,o.l||0); }
  const fl=(t,x,y,[dx,dy],l=0)=>({t,x,y,hx:x+dx,hy:y+dy,l});
  const entreCO=(a,b,u,h=0)=>({t:a.t,l:b.l||0,x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,hx:a.hx+(b.hx-a.hx)*u,hy:a.hy+(b.hy-a.hy)*u-h*Math.sin(Math.PI*u)});
  function comptoirCO(c,x,w,yC){ c.fillStyle='#c08552'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x,yC,w,30,6); c.fill(); c.stroke(); c.fillStyle='#a9713a'; c.fillRect(x,yC+30,w,500); }
  function boutiqueCO(c,{yC=600,deco=true}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#d3f9e8'; for(let x=-160;x<1200;x+=120) c.fillRect(x,0,60,yC);
    if(deco){ for(let k=-2;k<13;k++){ c.fillStyle=k%2?'#fff':'#51cf66'; c.fillRect(k*96-40,-40,96,50); c.beginPath(); c.arc(k*96+8,10,48,0,Math.PI); c.fill(); } }
    comptoirCO(c,-200,1456,yC); }
  function jadeCO(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#fff3bf',tablier:false,cheveux:'#2b1a10',peau:'#8d5524',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2f9e44'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-256,72,150,10); c.fill(); c.stroke(); c.fillStyle='#fff'; for(let p=0;p<5;p++){ const a=p*1.2566; c.beginPath(); c.arc(Math.cos(a)*9,-200+Math.sin(a)*9,7,0,7); c.fill(); } c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-200,6,0,7); c.fill(); c.restore(); }
  /* le poing qui tient les tiges (manche de Jade) */
  function poingCO(c,x,y,s=1,dir=1){ c.save(); c.translate(x,y); c.scale(dir*s,s); c.strokeStyle='#4a2a10'; c.lineWidth=3; c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(24,-20,70,48,10); c.fill(); c.stroke(); c.fillStyle='#8d5524'; c.beginPath(); c.roundRect(-14,-24,50,54,16); c.fill(); c.stroke(); for(const d of [0,13,26,39]){ c.beginPath(); c.roundRect(-26,-25+d,34,13,6); c.fill(); c.stroke(); } c.restore(); }
  function rubanCO(c,x,y,s=1,coul='#1c7ed6'){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#2f9e44'; c.lineWidth=7; for(const d of [-22,-8,8,22]){ c.beginPath(); c.moveTo(d*.4,0); c.lineTo(d,50); c.stroke(); } c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(g*40,-34,g*52,-4); c.quadraticCurveTo(g*38,18,0,0); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-14,-11,28,22,8); c.fill(); c.stroke(); c.restore(); }
  function vaseCO(c,x,yBas,w,h,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.42,yBas-h); c.quadraticCurveTo(x-w*.22,yBas-h*.78,x-w*.5,yBas-h*.42); c.quadraticCurveTo(x-w*.52,yBas,x-w*.3,yBas); c.lineTo(x+w*.3,yBas); c.quadraticCurveTo(x+w*.52,yBas,x+w*.5,yBas-h*.42); c.quadraticCurveTo(x+w*.22,yBas-h*.78,x+w*.42,yBas-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-w*.28,yBas-h*.36,w*.07,h*.16,.1,0,7); c.fill(); }
  function seauCO(c,x,yBas,w,coul,type){ const L=[[-.42,-1.15],[-.14,-1.5],[.16,-1.2],[.42,-1.45]].map(([a,b])=>fl(type,x,yBas-w*.4,[a*w,b*w*.72])); fleursCO(c,L,w*.17,5); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.5,yBas-w*.72); c.lineTo(x+w*.5,yBas-w*.72); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill(); c.stroke(); }
  /* le chapeau rond et la moustache du monsieur */
  function monsieurCO(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-38,-372); c.quadraticCurveTo(-38,-420,0,-420); c.quadraticCurveTo(38,-420,38,-372); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-370,60,9,0,0,7); c.fill(); c.stroke(); c.fillStyle='#868e96'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*9,-321,11,5,g*.3,0,7); c.fill(); } c.restore(); }
  const doigtCO=(c,x,y,s=.8)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  /* le papier d'un bouquet (cornet) : (x, y) = le nœud */
  function papierCO(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-68,-78); c.quadraticCurveTo(-34,-52,0,-74); c.quadraticCurveTo(34,-52,68,-78); c.lineTo(16,58); c.lineTo(-16,58); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-48); c.lineTo(-6,46); c.moveTo(34,-48); c.lineTo(6,46); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,10,60,16,7); c.fill(); c.stroke(); c.restore(); }

  /* les places : trois roses, deux tulipes, et le bouquet de cinq */
  const G3=[[-78,-170],[0,-230],[78,-170]], G2=[[-46,-190],[46,-190]], B5=[[-132,-150],[-94,-238],[-32,-176],[46,-232],[108,-156]];
  const KX=400, KY=590, XA=190, XB=610;
  const bulleCO=(c,x,y,n,T,t,r=76,l=1)=>bulleNbGS(c,x,y,n,{r,z:zoom(T,t,.4),lueur:l});
  function decorCO(c){ boutiqueCO(c,{yC:640}); jadeCO(c,900,756,.95,.5); comptoirCO(c,-200,1456,640); }

  const P2=[['#e03131',[[OEIL,-34,-104],[OEIL,-34,-162],[OEIL,-34,-220],[IRIS,34,-104],[IRIS,34,-162],[IRIS,34,-220]]],
    ['#1c7ed6',[[OEIL,-34,-112],[OEIL,-34,-172],[IRIS,34,-112],[IRIS,34,-172]]],
    ['#2f9e44',[[OEIL,-34,-104],[OEIL,34,-104],[OEIL,-34,-162],[OEIL,34,-162],[IRIS,0,-220]]]];
  function bouquetPapierCO(c,x,y,k,lo=0,li=0){ const [coul,L]=P2[k]; fleursCO(c,L.map(([t,dx,dy])=>fl(t,x,y,[dx,dy],t===OEIL?lo:li)),27,5); papierCO(c,x,y,1,coul); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ boutiqueCO(c,{yC:640});
      /* 1. deux mains réunissent les fleurs */
      if(T>=tA1-.4){ const u=douxE(entreE(T,tA1,tA1+1)), xa=100+45*u, xb=250-45*u; fleursCO(c,[...G3.map(g=>fl(ROSE,xa,560,g.map(v=>v*.62))),...G2.map(g=>fl(TUL,xb,560,[g[0]*.62+30*u,g[1]*.62]))],26,5); poingCO(c,xa,566,.62,-1); poingCO(c,xb,566,.62); }
      /* 2. on compte tout : trois roses et deux tulipes */
      if(T>=tA2-.3){ const k=T<tA3?Math.floor((T-tA2)/.21):9; fleursCO(c,B5.map((b,i)=>fl(i<3?ROSE:TUL,528,570,b.map(v=>v*.8),T>=tA5?.5:T>=tA3b?(i>2?.8:0):T>=tA3?(i<3?.8:0):i===k?.9:0)),30,6); rubanCO(c,528,570,.8); if(k>=0&&k<5){ const b=B5[k]; doigtCO(c,528+b[0]*.8,570+b[1]*.8,.7); } if(T>=tA5) bulleCO(c,528,240,5,T,tA5,66); }
      /* 3. deux tulipes et trois roses : cinq aussi */
      if(T>=tA4-.2){ fleursCO(c,B5.map((b,i)=>fl(i<2?TUL:ROSE,876,570,b.map(v=>v*.8),T>=tA6?.5:T>=tA4b?(i>1?.8:0):(i<2?.8:0))),30,6); rubanCO(c,876,570,.8,'#e8590c'); if(T>=tA6) bulleCO(c,876,240,5,T,tA6,66); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, Y=636, X=[84,236,388]; boutiqueCO(c,{yC:300,deco:false});
      if(!enR||T<tSouv){ if(T>=tMons-.3){ c.save(); c.beginPath(); c.rect(-200,-200,1456,498); c.clip(); personneGS(c,110,410,.84,{haut:'#1971c2',tablier:false,cheveux:'#868e96',peau:'#f1c27d'}); monsieurCO(c,110,410,.84); c.restore(); if(T>=tCinqQ-.4) mainLeveeE(c,245,262,1.15,5,'#1971c2'); if(T>=tCinqQ) bulleCO(c,390,150,5,T,tCinqQ,62,0); } }
      else { /* le bouquet du début : trois roses et deux tulipes */ fleursCO(c,B5.map((b,i)=>fl(i<3?ROSE:TUL,180,262,b.map(v=>v*.82),T>=tPlus?.6:T>=tS5?.5:T>=tS2?(i>2?.9:0):T>=tS3?(i<3?.9:0):0)),30,6); rubanCO(c,180,256,.7); if(T>=tS5) bulleCO(c,390,150,5,T,tS5,62); }
      X.forEach((x,k)=>{ if(T<tQuel-.2+k*.15) return; let lo=0,li=0;
        if(enR){ if(k===2){ if(T>=tPlus) lo=li=.6; else if(T>=tV4&&T<tRo-.2){ lo=T>=tV5?.6:T<tV1?.9:.2; li=T>=tV5?.6:T>=tV1?.9:0; } }
          else if(k===0&&T>=tR3&&T<tBl-.2){ lo=.7; li=T>=tR3b?.7:0; } else if(k===1&&T>=tB2&&T<tSouv){ lo=.7; li=T>=tB2b?.7:0; } }
        bouquetPapierCO(c,x,Y,k,lo,li); });
      if(enR){ if(T>=tV4) bulleCO(c,388,340,T>=tV5?5:4,T,T>=tV5?tV5:tV4,40,T>=tV5?.9:0); if(T>=tR6) bulleNbGS(c,84,340,6,{r:40,z:zoom(T,tR6,.4),coul:'#868e96'}); if(T>=tB4) bulleNbGS(c,236,340,4,{r:40,z:zoom(T,tB4,.4),coul:'#868e96'}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1; boutiqueCO(c,{yC:660,deco:false}); c.fillStyle='#c08552'; c.strokeStyle='#7c4a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(-20,322,500,20,5); c.fill(); c.stroke();
      const VM=[[-74,-92],[-38,-158],[34,-158],[70,-92]], VC=[[-36,-128],[38,-128]], GV=[[-146,-104],[-122,-190],[-56,-142],[-32,-222],[46,-192],[116,-134]];
      const n=enR?nbDitGS(T,D3):0, L=[]; for(let i=0;i<6;i++){ const A=i<4?fl(MARG,102,270,VM[i]):fl(COQ,374,270,VC[i-4]), B=fl(A.t,238,612,GV[i]); const u=enR?douxE(entreE(T,r1+.5+i*.2,r1+1.5+i*.2)):0;
        let l=0; if(enR){ if(T>=tCinqR) l=i<5?.55:0; else if(T>=tSeules) l=i<4?.8:0; else if(T>=F3[2]) l=.6; else if(T>=F3[1]) l=i>3?.9:0; else if(T>=F3[0]) l=i<4?.9:0; else l=i===n-1?.95:i<n?.25:0; } else if(T>=tCombQ1) l=0; else if(T>=tCoq) l=i>3&&T<tCoq+1.4?.8:0; else if(T>=tMarg) l=i<4?.8:0;
        if(!enR&&T<(i<4?tMarg:tCoq)-.35) continue; const o=entreCO(A,B,u,60); o.l=l; L.push(o); }
      fleursCO(c,L,30,6); vaseCO(c,102,322,84,96,'#74c0fc'); vaseCO(c,374,322,84,96,'#ffd43b'); if(enR||T>=tGrand-.4) vaseCO(c,238,706,160,176,'#b197fc');
      if(!enR&&T>=tCombQ1) demandeCT(c,238,180,62,zoom(T,tCombQ1,.4));
      if(n){ const k=E3.filter(t=>T>=t).length-1; if(T<D3[5]+.6) doigtCO(c,238+GV[k][0],612+GV[k][1],.75); bulleNbGS(c,238,176,n,{r:74,z:zoom(T,T>=F3[2]?F3[2]:D3[n-1],.4),lueur:n===6&&T<tSeules?1:0}); }
      if(enR&&T>=tOubli){ c.strokeStyle='#c2255c'; c.lineWidth=7; c.setLineDash([12,10]); c.beginPath(); c.arc(238+GV[5][0],612+GV[5][1],46,0,7); c.stroke(); c.setLineDash([]); }
      tab.maj(); return; }
    if(T>=s2){ decorCO(c);
      const un=douxE(entreE(T,s2+.05,tSi+.6)), ut=douxE(entreE(T,tT2-.2,tT2+.7)), ur=douxE(entreE(T,tR2-.1,tR2+.9)), L=[];
      for(let i=0;i<5;i++){ const rose=i<3, t=rose?ROSE:TUL, a=fl(t,KX,KY,B5[i]), b=rose?fl(t,XB,KY,G3[i]):fl(t,XA,KY,G2[i-3]), d=fl(t,KX,KY,rose?B5[i+2]:B5[i-3]);
        const o=un<1?entreCO(a,b,un):entreCO(b,d,rose?ur:ut); o.l=T>=F2[2]?.6:T>=F2[1]?(rose?.9:0):T>=F2[0]?(rose?0:.9):T>=tMemes-.3&&T<tMemes+1.2?.5:0; L.push(o); }
      fleursCO(c,L,38,7); if(un>=.5){ if(ut<1) poingCO(c,XA+(KX-XA)*ut,KY+8,1,-1); else if(ur<1) poingCO(c,KX,KY+8,1,-1); if(ur<1) poingCO(c,XB+(KX-XB)*ur,KY+8); } if(ur>=1||un<.5) rubanCO(c,KX,KY,1,ur>=1?'#e8590c':'#1c7ed6');
      bulleNbGS(c,KX,140,5,{r:78,z:T>=F2[2]?zoom(T,F2[2],.4):1,lueur:T>=tMemes&&T<tMemes+1.5||T>=F2[2]?1:0}); tab.maj(); return; }
    if(T>=s1){ decorCO(c);
      const u=douxE(entreE(T,tMet-.1,tMet+1.1)), n=nbDitGS(T,D1), L=[]; for(let i=0;i<5;i++){ const rose=i<3, t=rose?ROSE:TUL, t0=rose?tRoses:tTul; if(T<t0-.35) continue;
        const o=entreCO(rose?fl(t,XA,KY,G3[i]):fl(t,XB,KY,G2[i-3]),fl(t,KX,KY,B5[i]),u); o.l=T>=F1[2]?.6:T>=F1[1]?(rose?0:.9):T>=F1[0]?(rose?.9:0):n?(i===n-1?.95:i<n?.25:0):T>=t0&&T<t0+1.3?.7:0; L.push(o); }
      fleursCO(c,L,38,7); if(u<1){ if(T>=tRoses-.35) poingCO(c,XA+(KX-XA)*u,KY+8,1,-1); if(T>=tTul-.35) poingCO(c,XB+(KX-XB)*u,KY+8); } else rubanCO(c,KX,KY);
      const k=E1.filter(t=>T>=t).length-1; if(k>=0&&T<D1[4]+.6) doigtCO(c,KX+B5[k][0],KY+B5[k][1],.8);
      if(n) bulleNbGS(c,KX,140,n,{r:78,z:zoom(T,T>=F1[2]?F1[2]:D1[n-1],.4),lueur:T>=D1[4]?1:0}); tab.maj(); return; }
    /* l'accroche : la boutique, les seaux, Jade */
    boutiqueCO(c,{yC:560}); if(T>=tJade-.3) jadeCO(c,528,660,1.1,T>=tBouq?.6:.2); comptoirCO(c,-200,1456,560);
    seauCO(c,130,560,150,'#74c0fc',MARG); seauCO(c,316,560,150,'#ffd43b',COQ); seauCO(c,946,560,150,'#b197fc',IRIS);
    if(T>=tBouq-.2){ const z=Math.min(1,zoom(T,tBouq-.2,.2)); fleursCO(c,B5.map((b,i)=>fl(i<3?ROSE:TUL,740,520,b.map(v=>v*.72*z),T>=tEns0?.5:T>=tFl0?.25:0)),28*z,5); rubanCO(c,740,520,.8*z); }
    if(T>=tComb0) demandeCT(c,740,230,70,zoom(T,tComb0,.4));
    tab.maj(); }

  const minBouq=(coul,L)=>`<svg width="97" height="120" viewBox="0 0 74 92" style="vertical-align:middle">${L.map(([x,y,k])=>`<path d="M${x} ${y} L37 70" stroke="#2f9e44" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8" fill="${k?'#7048e8':'#ff8fab'}" stroke="#495057" stroke-width="2"/>`).join('')}<path d="M10 56 Q24 64 37 57 Q50 64 64 56 L43 90 H31 Z" fill="${coul}" stroke="#343a40" stroke-width="3"/></svg>`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:1,phrase:phraseCT(`💐 …${NBSP}?`,[tCombQ1,tCombQ1+.6]),pause:phraseCT('✋',[mq1('Montre-le')]),
      choix:[[mainsSvgGS(4),mq1('quatre',2)],[mainsSvgGS(6),mq1('six')],[mainsSvgGS(5),mq1('cinq')]],reponse:phraseCT(`💐${NBSP}${NBSP}6`,[D3[5]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT(`💐${NBSP}5${NBSP}?`,[tQuel]),pause:phraseCT('👆',[mq2('Compte')]),
      choix:[[minBouq('#e03131',[[25,12,0],[25,30,0],[25,48,0],[49,12,1],[49,30,1],[49,48,1]]),mq2('rouge')],[minBouq('#1c7ed6',[[25,24,0],[25,44,0],[49,24,1],[49,44,1]]),mq2('bleu')],[minBouq('#2f9e44',[[37,11,1],[25,29,0],[49,29,0],[25,47,0],[49,47,0]]),mq2('vert')]],reponse:phraseCT(`💐${NBSP}${NBSP}5`,[tV5])})];
  miniPaysageE(outils,tTul+1,`Trois et deux,<br>ça fait…${NBSP}?<div style="font-size:150px;margin-top:10px">💐</div>`);
  return { clips,FIN,titre:'Les bouquets de la fleuriste',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer:jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f}) };
};
