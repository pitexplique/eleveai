/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 19 : « La file du marchand de glaces » (notion « Le rang », micro gs_rang_premier_dernier),
   16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-premier-dernier-paysage.json.
   Bruno est marchand de glaces ; la file commence au chariot (toujours à gauche). File 1 : rouge, jaune, bleue, rose, verte.
   Q1 : le dernier ? (bleue, orange, violette, jaune) A jaune, B bleue, C violette → A. Q2 : l'avant-dernier ? (verte, rose, orange, rouge, bleue, jaune) A jaune, B rose, C bleue → C.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire. Pendant une question : dessins à GAUCHE (x < 500).
   ============================================================ */
FILMS['premier-dernier']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':16.035,'01-premier':11.88,'02-deuxieme':10.465,'03-change':12.74,'04-question':17.455,'04b-reponse':14.17,'05-question':17.285,'05b-reponse':14.14,'06-appris':11.17,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-premier':1.2,'02-deuxieme':1.2,'03-change':1.4,'04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tBruno=m0('Bruno'), tFab=m0('fabrique'), tMonde=m0('monde'), tP0=m0('premier'), tD0=m0('dernier');
  const m1=m('01-premier'), tCom=m1('commence'), tDev1=m1('devant'), tRouge=m1('rouge'), tBout=m1('bout'), tVerte=m1('verte');
  const m2=m('02-deuxieme'), tApres=m2('après'), tJ2=m2('jaune'), tDeux2=m2('deuxième'), tAvant=m2('avant'), tAD2=m2("l'avant-dernier"), tRose=m2('rose');
  const m3=m('03-change'), tGlace=m3('glace'), tVa=m3('va'), tAv=m3('avance'), tQui=m3('qui'), tJ3=m3('jaune'), tDev=m3('devenu');
  const mq1=m('04-question'), tArr=mq1('arrivent'), tDer1=mq1('dernier');
  const mr1=m('04b-reponse'), tPars1=mr1('pars'), tVais=mr1('vais'), tBout1=mr1('bout'), tJr1=mr1('jaune'), tDr1=mr1('dernière'), tBl1=mr1('bleue'), tVi1=mr1('violette');
  const mq2=m('05-question'), tFile2=mq2('file'), tAD=mq2("l'avant-dernier");
  const mr2=m('05b-reponse'), tDr2=mr2('dernière'), tAv2=mr2('avant'), tBl2=mr2('bleue'), tRo2=mr2('rose'), tPres=mr2('près');
  const mA=m('06-appris'), tA1=mA('premier'), tA2=mA('dernier'), tA3=mA('avant'), tA3b=mA("l'avant-dernier");
  const finTitre=m0('devant')-.1;

  /* ---------- dessins locaux (suffixe PD) ---------- */
  const CASQ={rouge:'#e03131',jaune:'#ffd43b',bleue:'#1c7ed6',rose:'#ff8fc7',verte:'#2f9e44',orange:'#fd7e14',violette:'#9c36b5'};
  /* un enfant tourné vers le chariot (à gauche) : vêtements neutres, la casquette est la seule couleur */
  function enfantPD(c,x,yBas,s,coul,{k=0,T=0,lueur=0,marche=0,glace=0}={}){ haloCT(c,x,yBas-112*s,68*s,132*s,lueur); c.save(); c.translate(x,yBas-(marche?Math.abs(Math.sin(T*9+k))*7*s:0)); c.scale(s,s);
    const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e','#f1c27d','#a86b35'][k%7], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#212529','#c98a2b','#343a40'][k%7], fille=k%2===1, pas=marche?Math.sin(T*9+k)*10:0;
    c.fillStyle='#495057'; c.fillRect(-20+pas,-70,17,62); c.fillRect(3-pas,-70,17,62); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-30+pas,-13,29,13,5); c.roundRect(-7-pas,-13,29,13,5); c.fill();
    if(fille){ c.fillStyle=CHEV; c.beginPath(); c.ellipse(26,-158,13,26,-.25,0,7); c.fill(); }
    c.fillStyle='#f1f3f5'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.roundRect(-31,-150,62,86,14); c.fill(); c.stroke();
    c.strokeStyle=PEAU; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(4,-134); if(glace) c.lineTo(-40,-112); else c.lineTo(-6,-84); c.stroke(); c.lineCap='butt'; if(glace) glaceE(c,-48,-98,.36,{z:glace});
    c.fillStyle=PEAU; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(0,-182,32,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-32,-177,6,0,7); c.fill();
    c.fillStyle=CHEV; c.beginPath(); c.arc(2,-184,32,-.5,1.15); c.lineTo(10,-184); c.closePath(); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-181,4.2,0,7); c.fill(); c.strokeStyle='#c92a2a'; c.beginPath(); c.arc(-16,-170,8,.5,2.2); c.stroke();
    c.fillStyle=CASQ[coul]; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-36,-192); c.quadraticCurveTo(-34,-232,0,-232); c.quadraticCurveTo(37,-232,37,-190); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-68,-200,52,12,6); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-233,5,0,7); c.fill(); c.stroke(); c.restore(); }
  const casqSvgPD=k=>`<svg width="150" height="84" viewBox="0 0 150 84" style="vertical-align:middle"><path d="M42 62 Q44 8 92 8 Q142 8 142 62 Z" fill="${CASQ[k]}" stroke="#343a40" stroke-width="5"/><path d="M92 10 V60" stroke="rgba(0,0,0,.25)" stroke-width="4"/><rect x="6" y="56" width="76" height="16" rx="8" fill="${CASQ[k]}" stroke="#343a40" stroke-width="5"/></svg>`;
  function parcPD(c,{sol=560}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1040,80,50,0,7); c.fill();
    c.fillStyle='#fff'; for(const [x,y,r] of [[420,90,30],[460,78,38],[502,92,28],[800,130,24],[834,120,32],[868,132,22]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    for(const [x,h] of [[250,190],[700,170],[1130,200]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-12,sol-h+40,24,h-40); c.fillStyle='#b2f2bb'; for(const [dx,dy,r] of [[-40,10,48],[40,10,48],[0,-32,58]]){ c.beginPath(); c.arc(x+dx,sol-h+dy,r,0,7); c.fill(); } }
    c.fillStyle='#b2f2bb'; c.fillRect(-200,sol-34,1456,60); c.fillStyle='#ffe8cc'; c.fillRect(-200,sol+10,1456,600); c.fillStyle='#e9c9a0'; c.fillRect(-200,sol+10,1456,8); }
  /* Bruno : calot blanc, tablier rayé */
  function brunoPD(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#fff',tablier:false,cheveux:'#343a40',peau:'#c68642',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    for(let k=0;k<6;k++){ c.fillStyle=k%2?'#fff':'#ff8787'; c.fillRect(-36+k*12,-250,12,150); } c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-36,-250,72,150);
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.beginPath(); c.moveTo(-40,-368); c.lineTo(-30,-412); c.lineTo(30,-412); c.lineTo(40,-368); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const chariotPD=(c,x,yBas,w,l=0)=>{ haloCT(c,x,yBas-w*.6,w*.72,w*.82,l); chariotGlacesE(c,x,yBas,w); };
  /* une file : coul = les casquettes en partant du chariot ; lum(i) = la lueur */
  const filePD=(c,T,coul,X,yBas,s,lum=()=>0,o={})=>coul.forEach((k,i)=>enfantPD(c,X(i),yBas,s,k,{k:i+(o.dec||0),T,lueur:lum(i),marche:o.marche||0}));

  const F1=['rouge','jaune','bleue','rose','verte'], Q1=['bleue','orange','violette','jaune'], Q2=['verte','rose','orange','rouge','bleue','jaune'];
  const X1=i=>310+i*160, SOL=650;
  const doigtPD=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ parcPD(c,{sol:520}); /* trois tableaux bien séparés, chacun avec son chariot */
      const cadre=(k,t,coul,l)=>{ if(T<t) return; const x=-88+k*414; c.fillStyle='rgba(255,255,255,.82)'; c.strokeStyle='#17452a'; c.lineWidth=6; c.beginPath(); c.roundRect(x,150,396,500,26); c.fill(); c.stroke(); chariotPD(c,x+66,612,112); coul.forEach((q,i)=>enfantPD(c,x+170+i*(coul.length>1?86:0),612,1,q,{k:i,T,lueur:l(i)})); };
      cadre(0,tA1-.5,['rouge','jaune','verte'],i=>i===0?1:0);
      cadre(1,tA2-.5,['rouge','jaune','verte'],i=>i===2?1:0);
      cadre(2,tA3-.5,['rouge','rose','verte'],i=>i===2&&T<tA3b?.45:i===1&&T>=tA3b?1:0);
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, u=enR?1:douxE(entreE(T,q2+.4,tFile2+1.2)), X=i=>48+i*89+(1-u)*720; parcPD(c); chariotPD(c,-48,SOL,112);
      filePD(c,T,Q2,X,SOL,1.02,i=>!enR?0:i===5?(T>=tDr2?(T>=tBl2?.35:1):0):i===4?(T>=tBl2?(T>=tRo2-.4?.6:1):0):i===1?(T>=tRo2?1:0):0,{marche:u<1?1:0,dec:2});
      if(enR){ if(T>=tDr2&&T<tAv2) doigtPD(c,X(5),SOL-250,.85); if(T>=tAv2&&T<tRo2-.4){ const v=douxE(entreE(T,tAv2,tAv2+.7)); doigtPD(c,X(5)+(X(4)-X(5))*v,SOL-250,.85); } if(T>=tRo2-.2) doigtPD(c,X(1),SOL-250,.85); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, u=enR?1:douxE(entreE(T,q1+.6,tArr+1)), X=i=>118+i*112+(1-u)*700; parcPD(c); chariotPD(c,-20,SOL,140,enR&&T<tVais?(T>=tPars1?.8:0):0);
      filePD(c,T,Q1,X,SOL,1.08,i=>!enR?0:i===3?(T>=tBout1?(T>=tBl1-.4?.4:1):0):i===0?(T>=tBl1?(T>=tVi1-.4?.3:1):0):i===2?(T>=tVi1?1:0):0,{marche:u<1?1:0});
      if(enR){ const v=douxE(entreE(T,tVais,tBout1+.2)); if(T>=tPars1&&T<tBl1-.4) doigtPD(c,-20+(X(3)+20)*v,SOL-262,.9); else if(T>=tBl1-.2&&T<tVi1-.4) doigtPD(c,X(0),SOL-262,.9); else if(T>=tVi1-.2) doigtPD(c,X(2),SOL-262,.9); }
      tab.maj(); return; }
    parcPD(c); brunoPD(c,-30,SOL-6,1,T>=tFab&&T<tMonde?.8:.3); /* il reste derrière son chariot */
    chariotPD(c,T<s1?130:90,SOL,230,T>=s1&&T<s2&&T>=tCom&&T<tDev1?.9:0);
    if(T<s1){ /* tout le monde fait la queue */ F1.forEach((k,i)=>{ const t=tBruno+.3+i*.25; if(T>=t-.6){ const u=douxE(entreE(T,t-.6,t+.9)); enfantPD(c,X1(i)+40+(1-u)*600,SOL,1.35,k,{k:i,T,marche:u<1?1:0,lueur:i===0&&T>=tP0?(T<tD0?1:.3):i===4&&T>=tD0?1:0}); } }); if(T>=tFab&&T<tMonde+.6) glaceE(c,60,SOL-120,.7,{z:zoom(T,tFab,.4)}); tab.maj(); return; }
    if(T<s3){ const lum=i=>T<s2?(i===0&&T>=tDev1?(T<tBout-.4?1:.35):i===4&&T>=tBout?1:0)
        :(i===0&&T>=tApres&&T<tDeux2?.4:i===1&&T>=tDeux2?(T<tAvant-.4?1:.3):i===4&&T>=tAvant&&T<tAD2+1.2?.4:i===3&&T>=tAD2?1:0);
      filePD(c,T,F1,X1,SOL,1.35,lum);
      if(T<s2){ if(T>=tDev1&&T<tBout-.5) doigtPD(c,X1(0),SOL-322); if(T>=tBout) doigtPD(c,X1(4),SOL-322); } else { if(T>=tDeux2&&T<tAvant-.4) doigtPD(c,X1(1),SOL-322); if(T>=tAD2) doigtPD(c,X1(3),SOL-322); }
      tab.maj(); return; }
    /* la rouge s'en va avec sa glace ; la file avance d'un pas ; la jaune est devant le chariot */
    { const g=douxE(entreE(T,tVa-.2,tVa+2)), a=douxE(entreE(T,tAv-.5,tAv+.9));
      F1.slice(1).forEach((k,i)=>enfantPD(c,X1(i+1-a),SOL,1.35,k,{k:i+1,T,marche:a>0&&a<1?1:0,lueur:i===0&&T>=tJ3?1:0}));
      if(g<1) enfantPD(c,X1(0)-560*g,SOL+46*Math.min(1,g*4),1.35,'rouge',{k:0,T,marche:g>0?1:0,glace:T>=tGlace-.3?zoom(T,tGlace-.3,.4):0});
      if(T>=tJ3) doigtPD(c,X1(0),SOL-322); else if(T>=tQui) demandeCT(c,X1(0),SOL-390,56,zoom(T,tQui,.4)); }
    tab.maj(); }

  const E=`…${NBSP}?`;
  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:0,phrase:phraseCT(`🍦 👦👧 ${E}`,[tArr,tArr,tDer1]),pause:phraseCT('👉',[mq1('Montre-le')]),
      choix:[[casqSvgPD('jaune'),mq1('jaune')],[casqSvgPD('bleue'),mq1('bleue')],[casqSvgPD('violette'),mq1('violette')]],reponse:phraseCT('🟡 ✅',[tJr1,tDr1])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:2,phrase:phraseCT(`🍦 👦👧 ${E}`,[tFile2,tFile2,tAD]),pause:phraseCT('👉',[mq2('Cherche')]),
      choix:[[casqSvgPD('jaune'),mq2('jaune')],[casqSvgPD('rose'),mq2('rose')],[casqSvgPD('bleue'),mq2('bleue')]],reponse:phraseCT('🔵 ✅',[tBl2,mr2("l'avant-dernière")])})];
  miniPaysageE(outils,s2-.8,`Qui est${NBSP}le dernier${NBSP}?<div style="font-size:150px;margin-top:10px">🍦</div>`);
  return { clips,FIN,titre:'La file du marchand de glaces',ceinture:0,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer:jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f}) };
};
