/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 02 : « Le cuir du cordonnier » (micro ce1_longueur_mesurer_cm_m), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-mesurer-paysage.json.
   Malik, le cordonnier, mesure des bandes de cuir : le début sur le 0 (pas toujours au bord), je lis le nombre au bout (9 cm) ;
   une bande de 2 à 7 : je compte les centimètres entre les deux (5 cm).
   Questions : la bande du 0 au 6 → A (6 cm) ; la lanière du 3 au 8 → B (5 cm).
   ⭐ Questions : la règle part de x = 40 et s'arrête avant la carte (comme margo-fin-cp-paysage-longueur-defi) ; les réponses écrites à x < 480.
   ============================================================ */

const NBp2='\u00a0';
/* Malik, le cordonnier : chemise bleue, grand tablier de cuir, petit marteau ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function cordonnierLmp2E(c,x,yBas,s=1,{T=0,frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.fillRect(-28,-140,24,130); c.fillRect(4,-140,24,130);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#4dabf7'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-36,-235); c.lineTo(-56,-150); c.stroke();
  const a=1.1+frappe*.5*Math.sin(T*9); const hx=36+80*Math.sin(a), hy=-235+80*Math.cos(a);
  c.beginPath(); c.moveTo(36,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-146,11,0,7); c.arc(hx,hy,11,0,7); c.fill();
  /* le petit marteau */
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+10,hy-48); c.stroke(); c.fillStyle='#495057'; c.fillRect(hx-8,hy-62,38,18);
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-42,-255,84,125,16); c.fill();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-215,72,175,[6,6,16,16]); c.fill(); c.stroke();
  c.strokeStyle='#5c3a1e'; c.beginPath(); c.moveTo(-36,-215); c.lineTo(-20,-255); c.moveTo(36,-215); c.lineTo(20,-255); c.stroke();
  c.fillStyle='#a0522d'; c.fillRect(-20,-150,40,30);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-296,37,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-276,12,.2,Math.PI-.2); c.stroke();
  c.restore(); }
/* Une sandale / chaussure de profil : (x, yBas), w, coul */
function chaussureLmp2E(c,x,yBas,w,coul){ const h=w*.42; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,yBas-h*.2,w,h*.2,6); c.fill();
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-h*.2); c.lineTo(x-w/2,yBas-h); c.lineTo(x-w*.1,yBas-h);
  c.quadraticCurveTo(x+w*.05,yBas-h*.55,x+w/2,yBas-h*.45); c.lineTo(x+w/2,yBas-h*.2); c.closePath(); c.fill(); c.stroke(); }
/* L'échoppe : mur ocre, étagère de chaussures, établi de bois (dessus en yE) */
function echoppeLmp2E(c,yE=470){ c.fillStyle='#ffe8cc'; c.fillRect(-170,0,1396,720);
  c.fillStyle='#e8a849'; c.fillRect(-170,yE,1396,720-yE); c.fillStyle='#a0522d'; c.fillRect(-170,yE,1396,18); c.fillStyle='rgba(122,62,14,.25)'; for(let x=-150;x<1226;x+=160) c.fillRect(x,yE+18,6,720-yE); }
function etagereLmp2E(c,x0,x1,y){ c.fillStyle='#8a5a2b'; c.fillRect(x0,y,x1-x0,14);
  const C=['#a0522d','#e03131','#1971c2','#5c3a1e','#f08c00']; let k=0; for(let x=x0+60;x<x1-40;x+=110) chaussureLmp2E(c,x,y,96,C[k++%5]); }
/* Une bande de cuir posée de xa à xb, son bas en yBas : brune, avec ses points de couture */
function cuirLmp2E(c,xa,xb,yBas,h=56,{lueur=0,coul='#a0522d',bord='#5c3a1e'}={}){ const w=xb-xa, y=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(xa-12,y-12,w+24,h+24,16); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='#ffe8cc'; c.lineWidth=3; c.setLineDash([10,9]); c.beginPath(); c.moveTo(xa+10,y+h*.25); c.lineTo(xb-10,y+h*.25); c.moveTo(xa+10,y+h*.75); c.lineTo(xb-10,y+h*.75); c.stroke(); c.setLineDash([]); }
/* Le bout d'une bande : une flèche jaune vers le trait de la règle */
function boutLmp2E(c,x,yH,u=1){ if(u<=0) return; c.fillStyle=`rgba(224,49,49,${Math.min(1,u)})`; c.beginPath(); c.moveTo(x-20,yH-34); c.lineTo(x+20,yH-34); c.lineTo(x,yH-6); c.closePath(); c.fill(); }

/* La GRANDE règle des questions (zone visible x -100 → 535) : grands nombres (0,72 du cm), marge courte avant le 0 (0,45 du cm) */
function regleLmp2E(c,x0,yH,p,{n=7,lueurs={},cases=[]}={}){ const h=p*1.6, m=p*.35;
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*p+2*m,h,12); c.fill();
  c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*p+2*m,h,12); c.fill(); c.stroke();
  for(const [a,b,u] of cases){ const w=(b-a)*p*Math.max(0,Math.min(1,u??1)); if(w>0){ c.fillStyle='rgba(255,212,59,.6)'; c.fillRect(x0+a*p,yH+3,w,h-6); } }
  c.strokeStyle='#343a40'; for(let i=0;i<=n*2;i++){ const x=x0+i*p/2; c.lineWidth=i%2?2.5:4; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+(i%2?p*.26:p*.44)); c.stroke(); }
  for(let i=0;i<=n;i++){ const x=x0+i*p, y=yH+p*1.08, l=Math.min(1,lueurs[i]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,p*.46,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(p*.85*(1+.12*l))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),x,y+2); } }
/* Une flèche pointillée d'une étiquette vers ce qu'elle désigne */
function flecheLmp2E(c,x0,y0,x1,y1,coul){ c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.setLineDash([10,7]); c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.arc(x1,y1,8,0,7); c.fill(); c.restore(); }

FILMS['mesurer']=function(outils){
  const DUR={'00-accroche':8.37,'01-zero':8.75,'02-lire':5.455,'03-pas-zero':12.79,'04-question':13.845,'04b-reponse':6.08,
    '05-question':17.305,'05b-reponse':10.55,'06-appris':8.535,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-zero':1.2,'02-lire':1.2,'03-pas-zero':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ze,li,pz,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMalik0=m0('Malik'), tSandales0=m0('sandales'), tBandes0=m0('bandes');
  const m1=(w,n=1)=>mot('01-zero',w,n), tDebut1=m1('début'), tZero1=m1('zéro'), tAttention1=m1('Attention'), tBord1=m1('bord');
  const m2=(w,n=1)=>mot('02-lire',w,n), tBout2=m2('bout'), tNeuf2=m2('neuf'), tCm2=m2('centimètres');
  const m3=(w,n=1)=>mot('03-pas-zero',w,n), tZero3=m3('zéro'), tDeux3=m3('deux'), tSept3=m3('sept'), tCompte3=m3('compte'),
    tC3=[m3('un'),m3('deux',3),m3('trois'),m3('quatre'),m3('cinq')], tCinq3=m3('cinq',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tBandeQ1=mq1('bande');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tZero1r=mr1('zéro'), tSix1=mr1('six'), tSix1b=mr1('six',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ2=mq2('trois'), tHuitQ2=mq2('huit');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tZero2=mr2('zéro'), tCompte2=mr2('compte'), tTrois2=mr2('trois'), tHuit2=mr2('huit'), tCinq2=mr2('cinq'), tHuit2b=mr2('huit',2), tPiege2=mr2('piège');
  const mA=(w,n=1)=>mot('06-appris',w,n), tZeroA=mA('zéro'), tBoutA=mA('bout'), tSinonA=mA('Sinon'), tBoutsA=mA('bouts');
  const finTitre=Math.max(tMalik0-.08,3); /* le titre et la ceinture restent au moins 3 s */
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const lu=(T,t,t1=1e9)=>T>=t&&T<t1?Math.min(1,(T-t)/.3):0;
  const X0=170, P=100, YH=330;                 /* la grande règle des explications : 9 cm */
  const QX0=-68, QP=78, QYH=320, QP2=69;      /* la GRANDE règle des questions, dans la zone visible (x -100 → 535) */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
      const p=100, x0=100, yh=190;
      if(T>=ap+.2) regleME(c,x0,yh,p,{n:8,z:zz(T,ap+.2),lueurs:{0:lu(T,tZeroA)}});
      if(T>=tZeroA){ cuirLmp2E(c,x0,x0+6*p,yh-6,60); boutLmp2E(c,x0+6*p,yh,entreE(T,tBoutA,tBoutA+.3)); }
      if(T>=tZeroA) etiquetteME(c,'début sur le 0',528,470,70,{z:zz(T,tZeroA),fond:'#fff4e6'});
      if(T>=tSinonA) etiquetteME(c,'sinon, je compte les cm',528,610,70,{z:zz(T,tSinonA),fond:'#fff4e6',coul:'#1864ab'});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la lanière du 3 au 8 */
      echoppeLmp2E(c,600);
      const enR=T>=r2, cases=enR&&T>=tCompte2?[[3,8,entreE(T,tCompte2+.2,tCinq2)]]:[];
      const X2=-70;
      regleLmp2E(c,X2,QYH,QP2,{n:8,cases,lueurs:{3:lu(T,enR?tTrois2:tTroisQ2),8:lu(T,enR?tHuit2:tHuitQ2)}});
      cuirLmp2E(c,X2+3*QP2,X2+8*QP2,QYH-6,84,{coul:'#e8590c',bord:'#a0390a',lueur:enR&&T>=tCinq2?1:0});
      repereME(c,X2+3*QP2,QYH-140,QYH,1,'#e8590c'); repereME(c,X2+8*QP2,QYH-140,QYH,1,'#e8590c');
      if(enR&&T>=tZero2&&T<tCompte2) etiquetteME(c,'pas sur le 0',200,100,56,{z:zz(T,tZero2),coul:'#c92a2a'});
      if(enR&&T>=tCinq2){ bandeauE(c,200,530,320,110,1); ecrire(c,`5${NBp2}cm`,200,534,80*zz(T,tCinq2),CRAIE.ok); }
      if(enR&&T>=tHuit2b) etiquetteME(c,'8 : le piège',200,100,56,{z:zz(T,tHuit2b),coul:'#c92a2a'});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la bande du 0 au 6 */
      echoppeLmp2E(c,600);
      const enR=T>=r1;
      regleLmp2E(c,QX0,QYH,QP,{n:7,lueurs:enR?{0:lu(T,tZero1r),6:lu(T,tSix1)}:{}});
      cuirLmp2E(c,QX0,QX0+6*QP,QYH-6,84,{lueur:enR&&T>=tSix1b?1:0});
      repereME(c,QX0,QYH-140,QYH,1,'#e8590c'); repereME(c,QX0+6*QP,QYH-140,QYH,1,'#e8590c');
      if(enR) boutLmp2E(c,QX0+6*QP,QYH-90,entreE(T,tSix1,tSix1+.3));
      if(enR&&T>=tSix1b){ bandeauE(c,200,530,320,110,1); ecrire(c,`6${NBp2}cm`,200,534,80*zz(T,tSix1b),CRAIE.ok); }
      if(!enR&&T>=tBandeQ1) rondNombreE(c,'?',470,90,52,{z:zz(T,tBandeQ1),coul:'#e8590c'});
      tab.maj(); return; }

    if(T>=pz){ /* une bande qui ne part pas du 0 : de 2 à 7, je compte 5 centimètres */
      echoppeLmp2E(c,640);
      const cases=T>=tCompte3?tC3.map((t,i)=>[2+i,3+i,entreE(T,t,t+.3)]):[];
      regleME(c,X0,YH,P,{n:9,cases,lueurs:{2:lu(T,tDeux3,tCompte3),7:lu(T,tSept3,tCompte3)}});
      if(T>=tDeux3) cuirLmp2E(c,X0+2*P,X0+7*P,YH-6,64,{coul:'#e8590c',bord:'#a0390a',lueur:T>=tCinq3?1:0});
      if(T>=tDeux3){ repereME(c,X0+2*P,YH-130,YH,entreE(T,tDeux3,tDeux3+.4)); repereME(c,X0+7*P,YH-130,YH,entreE(T,tSept3,tSept3+.4)); }
      if(T>=tZero3&&T<tDeux3) etiquetteME(c,'pas du 0 ?',620,180,60,{z:zz(T,tZero3),coul:'#c92a2a'});
      tC3.forEach((t,i)=>{ if(T>=t) rondNombreE(c,String(i+1),X0+(2.5+i)*P,YH+215,40,{z:zz(T,t)}); });
      if(T>=tCinq3){ bandeauE(c,620,100,320,120,1); ecrire(c,`5${NBp2}cm`,620,104,88*zz(T,tCinq3),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=li){ /* je lis le nombre au bout : 9 cm */
      echoppeLmp2E(c,640);
      regleME(c,X0,YH,P,{n:9,lueurs:{0:1,9:lu(T,tNeuf2)}});
      const u=douxE(entreE(T,li+.1,li+.9));
      cuirLmp2E(c,X0,X0+9*P*u,YH-6,64,{lueur:T>=tCm2?1:0});
      if(u>=1) boutLmp2E(c,X0+9*P,YH-70,entreE(T,tBout2,tBout2+.3));
      if(T>=tCm2){ bandeauE(c,620,100,320,120,1); ecrire(c,`9${NBp2}cm`,620,104,88*zz(T,tCm2),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=ze){ /* la règle en très grand : le 0, pas au bord */
      echoppeLmp2E(c,640);
      regleME(c,X0,YH,P,{n:9,z:zz(T,ze+.1),lueurs:{0:lu(T,tZero1)},bord:T>=tBord1?entreE(T,tBord1,tBord1+.4):0});
      if(T>=tDebut1){ cuirLmp2E(c,X0-260*(1-douxE(entreE(T,tDebut1,tZero1))),X0+300-260*(1-douxE(entreE(T,tDebut1,tZero1))),YH-6,64); }
      if(T>=tZero1){ repereME(c,X0,YH-150,YH,entreE(T,tZero1,tZero1+.4),'#e8590c'); }
      if(T>=tAttention1) etiquetteME(c,'Attention\u00a0!',600,150,60,{z:zz(T,tAttention1),coul:'#c92a2a'});
      if(T>=tBord1){ const yE=YH+P*1.45+92, z=zz(T,tBord1);   /* sous la règle, dans le tableau, une flèche vers ce qu'ils désignent */
        if(z>=1){ flecheLmp2E(c,X0-130,yE-34,X0-P*.6,YH+P*1.45+4,'#c92a2a'); flecheLmp2E(c,X0+75,yE-34,X0,YH+P*1.45+4,'#1864ab'); }
        etiquetteME(c,'le bord',X0-130,yE,46,{z,coul:'#c92a2a'}); etiquetteME(c,'le 0',X0+75,yE,46,{z,coul:'#1864ab'}); }
      tab.maj(); return; }

    /* l'échoppe : Malik, les chaussures, les bandes de cuir et la règle sur l'établi */
    echoppeLmp2E(c,470); etagereLmp2E(c,-120,620,200);
    cordonnierLmp2E(c,880,705,1.4,{T,frappe:T<tSandales0?1:0});
    if(T>=tSandales0) chaussureLmp2E(c,560,470,170,'#a0522d');
    if(T>=tBandes0){ cuirLmp2E(c,40,420,560,44,{z:1}); cuirLmp2E(c,60,360,620,44,{coul:'#e8590c',bord:'#a0390a'});
      regleME(c,80,640,32,{n:10,z:zz(T,tBandes0)}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Combien mesure'),qa(`cette bande${NBp2}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBp2}!`)];
  qb('Question !'); const phrase2=[qb('Cette lanière part'),qb('du trois et finit'),qb('sur le huit.'),qb('Combien'),qb(`mesure-t-elle${NBp2}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBp2}!`)];
  ra(`Réponse A${NBp2}!`); const rep1=[ra('Elle part du zéro'),ra(`et finit sur six${NBp2}:`),ra('six centimètres.')];
  rb(`Réponse B${NBp2}!`); const rep2=[rb('Elle ne part pas'),rb('du zéro.'),rb('Je compte'),rb('les centimètres'),rb(`de trois à huit${NBp2}: cinq.`),rb("Huit, c'était"),rb(`le piège${NBp2}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`6${NBp2}cm`,tqa('A'),tqa('centimètres')],[`7${NBp2}cm`,tqa('B'),tqa('centimètres',2)],[`5${NBp2}cm`,tqa('C'),tqa('centimètres',3)]],
      tete:[[r1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`8${NBp2}cm`,tqb('A'),tqb('centimètres')],[`5${NBp2}cm`,tqb('B'),tqb('centimètres',2)],[`11${NBp2}cm`,tqb('C'),tqb('centimètres',3)]],
      tete:[[r2,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-pas-zero')-.4,'Mesurer<br>avec une règle');
  return { clips,FIN,titre:'Le cuir du cordonnier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ze,li,pz,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 3e relecture : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCinq3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
