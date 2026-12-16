/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 19 : « La file du marchand de glaces » (notion « Le rang », micro gs_rang_premier_dernier),
   16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-premier-dernier-paysage.json.
   Bruno est marchand de glaces ; la file commence au chariot (toujours à gauche). File 1 : rouge, jaune, bleue, rose, verte.
   Q1 : le dernier ? (bleue, orange, violette, jaune) A jaune, B bleue, C violette → A. Q2 : l'avant-dernier ? (verte, rose, orange, rouge, bleue, jaune) A jaune, B rose, C bleue → C.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire. Pendant une question : caméra proche, une seule file droite à gauche de la carte (x < 730).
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
  function enfantPD(c,x,yBas,s,coul,{k=0,T=0,lueur=0,marche=0,glace=0,vis=1}={}){ haloCT(c,x-8*s,yBas-116*s,58*s,134*s,lueur); c.save(); c.translate(x,yBas-(marche?Math.abs(Math.sin(T*9+k))*7*s:0)); c.scale(s,s);
    const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e','#f1c27d','#a86b35'][k%7], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#212529','#c98a2b','#343a40'][k%7], fille=k%2===1, pas=marche?Math.sin(T*9+k)*10:0;
    c.fillStyle='#495057'; c.fillRect(-20+pas,-70,17,62); c.fillRect(3-pas,-70,17,62); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-30+pas,-13,29,13,5); c.roundRect(-7-pas,-13,29,13,5); c.fill();
    if(fille){ c.fillStyle=CHEV; c.beginPath(); c.ellipse(26,-158,13,26,-.25,0,7); c.fill(); }
    c.fillStyle='#f1f3f5'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.roundRect(-31,-150,62,86,14); c.fill(); c.stroke();
    c.strokeStyle=PEAU; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(4,-134); if(glace) c.lineTo(-40,-112); else c.lineTo(-6,-84); c.stroke(); c.lineCap='butt'; if(glace) glaceE(c,-48,-98,.36,{z:glace});
    c.fillStyle=PEAU; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(0,-182,32,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-32,-177,6,0,7); c.fill();
    c.fillStyle=CHEV; c.beginPath(); c.arc(2,-184,32,-.5,1.15); c.lineTo(10,-184); c.closePath(); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-181,4.2,0,7); c.fill(); c.strokeStyle='#c92a2a'; c.beginPath(); c.arc(-16,-170,8,.5,2.2); c.stroke();
    c.fillStyle=CASQ[coul]; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-36,-192); c.quadraticCurveTo(-34,-232,0,-232); c.quadraticCurveTo(37,-232,37,-190); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16-52*vis,-200,52*vis,12,6); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-233,5,0,7); c.fill(); c.stroke(); c.restore(); }
  const casqSvgPD=k=>`<svg width="150" height="84" viewBox="0 0 150 84" style="vertical-align:middle"><path d="M42 62 Q44 8 92 8 Q142 8 142 62 Z" fill="${CASQ[k]}" stroke="#343a40" stroke-width="5"/><path d="M92 10 V60" stroke="rgba(0,0,0,.25)" stroke-width="4"/><rect x="6" y="56" width="76" height="16" rx="8" fill="${CASQ[k]}" stroke="#343a40" stroke-width="5"/></svg>`;
  function parcPD(c,{sol=560,libre=false}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); if(!libre){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1040,80,50,0,7); c.fill(); }
    c.fillStyle='#fff'; for(const [x,y,r] of [[420,90,30],[460,78,38],[502,92,28],[800,130,24],[834,120,32],[868,132,22]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    /* rien derrière la file : ni tronc, ni feuillage ; seulement des collines pâles (libre : pas de soleil non plus) */
    for(const [x,r,k] of [[90,330,'#c3ecd0'],[620,390,'#cdf2d8'],[1120,330,'#c3ecd0']]){ c.fillStyle=k; c.beginPath(); c.ellipse(x,sol,r,r*.5,0,0,7); c.fill(); }
    c.fillStyle='#b2f2bb'; c.fillRect(-200,sol-34,1456,60); c.fillStyle='#ffe8cc'; c.fillRect(-200,sol+10,1456,600); c.fillStyle='#e9c9a0'; c.fillRect(-200,sol+10,1456,8); }
  /* Bruno : calot blanc, tablier rayé */
  function brunoPD(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#fff',tablier:false,cheveux:'#343a40',peau:'#c68642',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    for(let k=0;k<6;k++){ c.fillStyle=k%2?'#fff':'#ff8787'; c.fillRect(-36+k*12,-250,12,150); } c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-36,-250,72,150);
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.beginPath(); c.moveTo(-40,-368); c.lineTo(-30,-412); c.lineTo(30,-412); c.lineTo(40,-368); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const chariotPD=(c,x,yBas,w,l=0)=>{ haloCT(c,x,yBas-w*.6,w*.72,w*.82,l); chariotGlacesE(c,x,yBas,w); };
  /* une file : coul = les casquettes en partant du chariot ; lum(i) = la lueur */
  const filePD=(c,T,coul,X,yBas,s,lum=()=>0,o={})=>{ const l=[...coul.keys()], a=i=>o.arrive?o.arrive(i):1; l.forEach(i=>haloCT(c,X(i)-8*s,yBas-116*s,58*s,134*s,lum(i))); /* les lueurs d'abord : jamais sur le voisin */
    l.forEach(i=>{ const v=a(i); if(v<=0) return; c.save(); c.globalAlpha=Math.min(1,v*2); enfantPD(c,X(i)+(1-v)*14,yBas,s,coul[i],{k:i+(o.dec||0),T,marche:v<1?1:o.marche||0,vis:o.vis||1}); c.restore(); }); };

  const F1=['rouge','jaune','bleue','rose','verte'], Q1=['bleue','orange','violette','jaune'], Q2=['verte','rose','orange','rouge','bleue','jaune'];
  const X1=i=>322+i*191, S1=1.75, SOL=694;
  /* Pendant une question et sa réponse, la caméra s'approche : le tableau remplit l'écran, Ti Margo est hors champ. Visible à gauche de la carte : x de -95 à 730, y de 5 à 715.
     Une seule file droite : le chariot à gauche, puis les enfants ; on voit d'un coup d'œil le début, le sens et la fin. */
  const YQ=694, XA=i=>179+i*157, SA=1.7, XC=i=>123+i*109, SC=1.28;
  const doigtPD=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ parcPD(c,{sol:600}); /* une seule grande file : le premier, le dernier, l'avant-dernier */
      const B=['rouge','jaune','rose','verte'], XB=i=>372+i*228; brunoPD(c,-40,SOL-8,1.2,.3); chariotPD(c,70,SOL,190);
      filePD(c,T,B,XB,SOL,2.05,i=>i===0?(T>=tA1-.2&&T<tA2-.3?1:0):i===3?(T>=tA2-.2?(T<tA3-.2?1:T<tA3b?.4:0):0):i===2&&T>=tA3b?1:0);
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, t0=q2+.3, arrive=i=>enR?1:douxE(entreE(T,t0+i*.3,t0+i*.3+.6)), X=XC, yd=YQ-250*SC; parcPD(c,{sol:600,libre:true}); chariotPD(c,-21,YQ,112);
      filePD(c,T,Q2,X,YQ,SC,i=>!enR?0:i===5?(T>=tDr2?(T>=tBl2?.35:1):0):i===4?(T>=tBl2?(T>=tRo2-.4?.6:1):0):i===1?(T>=tRo2?1:0):0,{arrive,vis:.4,dec:2});
      if(enR){ const v=T<tAv2?0:douxE(entreE(T,tAv2,tAv2+.7)); if(T>=tDr2&&T<tRo2-.4) doigtPD(c,X(5)+(X(4)-X(5))*v,yd,1.2); if(T>=tRo2-.2) doigtPD(c,X(1),yd,1.2); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, t0=Math.max(q1+.3,tArr-1.7), arrive=i=>enR?1:douxE(entreE(T,t0+i*.4,t0+i*.4+.7)), X=XA, yd=YQ-250*SA; parcPD(c,{sol:600,libre:true}); chariotPD(c,-8,YQ,136,enR&&T<tVais?(T>=tPars1?.8:0):0);
      filePD(c,T,Q1,X,YQ,SA,i=>!enR?0:i===3?(T>=tBout1?(T>=tBl1-.4?.4:1):0):i===0?(T>=tBl1?(T>=tVi1-.4?.3:1):0):i===2?(T>=tVi1?1:0):0,{arrive,vis:.6});
      if(enR){ const v=douxE(entreE(T,tVais,tBout1+.2)); if(T>=tPars1&&T<tBl1-.4) doigtPD(c,-8+(X(3)+8)*v,yd,1.2); else if(T>=tBl1-.2&&T<tVi1-.4) doigtPD(c,X(0),yd,1.2); else if(T>=tVi1-.2) doigtPD(c,X(2),yd,1.2); }
      tab.maj(); return; }
    parcPD(c,{sol:600}); brunoPD(c,-40,SOL-8,1.2,T>=tFab&&T<tMonde?.8:.3); /* il reste derrière son chariot */
    chariotPD(c,70,SOL,190,T>=s1&&T<s2&&T>=tCom&&T<tDev1?.9:0);
    if(T<s1){ /* tout le monde fait la queue */ F1.forEach((k,i)=>{ const t=tBruno+.3+i*.25; if(T>=t-.6){ const u=douxE(entreE(T,t-.6,t+.9)); enfantPD(c,X1(i)+(1-u)*600,SOL,S1,k,{k:i,T,marche:u<1?1:0,lueur:i===0&&T>=tP0?(T<tD0?1:.3):i===4&&T>=tD0?1:0}); } }); if(T>=tFab&&T<tMonde+.6) glaceE(c,62,SOL-120,.8,{z:zoom(T,tFab,.4)}); tab.maj(); return; }
    if(T<s3){ const lum=i=>T<s2?(i===0&&T>=tDev1?(T<tBout-.4?1:.35):i===4&&T>=tBout?1:0)
        :(i===0&&T>=tApres&&T<tDeux2?.4:i===1&&T>=tDeux2?(T<tAvant-.4?1:.3):i===4&&T>=tAvant&&T<tAD2+1.2?.4:i===3&&T>=tAD2?1:0);
      filePD(c,T,F1,X1,SOL,S1,lum);
      if(T<s2){ if(T>=tDev1&&T<tBout-.5) doigtPD(c,X1(0),SOL-420); if(T>=tBout) doigtPD(c,X1(4),SOL-420); } else { if(T>=tDeux2&&T<tAvant-.4) doigtPD(c,X1(1),SOL-420); if(T>=tAD2) doigtPD(c,X1(3),SOL-420); }
      tab.maj(); return; }
    /* la rouge s'en va avec sa glace ; la file avance d'un pas ; la jaune est devant le chariot */
    { const g=douxE(entreE(T,tVa-.2,tVa+2)), a=douxE(entreE(T,tAv-.5,tAv+.9));
      F1.slice(1).forEach((k,i)=>enfantPD(c,X1(i+1-a),SOL,S1,k,{k:i+1,T,marche:a>0&&a<1?1:0,lueur:i===0&&T>=tJ3?1:0}));
      if(g<1) enfantPD(c,X1(0)-560*g,SOL+18*Math.min(1,g*4),S1,'rouge',{k:0,T,marche:g>0?1:0,glace:T>=tGlace-.3?zoom(T,tGlace-.3,.4):0});
      if(T>=tJ3) doigtPD(c,X1(0),SOL-420); else if(T>=tQui) demandeCT(c,X1(0),SOL-500,72,zoom(T,tQui,.4)); }
    tab.maj(); }

  const E=`…${NBSP}?`;
  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:0,phrase:phraseCT(`🍦 👦👧 ${E}`,[tArr,tArr,tDer1]),pause:phraseCT('👉',[mq1('Montre-le')]),
      choix:[[casqSvgPD('jaune'),mq1('jaune')],[casqSvgPD('bleue'),mq1('bleue')],[casqSvgPD('violette'),mq1('violette')]],reponse:phraseCT('🟡 ✅',[tJr1,tDr1])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:2,phrase:phraseCT(`🍦 👦👧 ${E}`,[tFile2,tFile2,tAD]),pause:phraseCT('👉',[mq2('Cherche')]),
      choix:[[casqSvgPD('jaune'),mq2('jaune')],[casqSvgPD('rose'),mq2('rose')],[casqSvgPD('bleue'),mq2('bleue')]],reponse:phraseCT('🔵 ✅',[tBl2,mr2("l'avant-dernière")])})];
  miniPaysageGS(outils,s2-.8,`Qui est${NBSP}le dernier${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="480" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#d0ebff"/><path d="M0 400 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#ffe8cc"/><g stroke="#343a40" stroke-width="7"><path d="M112 130 V300" stroke="#868e96" stroke-width="12"/><path d="M10 170 Q112 20 214 170 Z" fill="#fff"/><path d="M78 170 Q80 80 112 78 Q144 80 146 170 Z" fill="#4dabf7"/><rect x="24" y="290" width="176" height="120" rx="18" fill="#fff"/><rect x="24" y="330" width="176" height="26" fill="#ff922b" stroke="none"/><circle cx="66" cy="424" r="26" fill="#495057"/><circle cx="158" cy="424" r="26" fill="#495057"/></g><g transform="translate(368 34) scale(.86)" stroke="#343a40" stroke-width="7"><rect x="-44" y="370" width="36" height="96" fill="#495057"/><rect x="8" y="370" width="36" height="96" fill="#495057"/><rect x="-66" y="446" width="60" height="28" rx="10" fill="#212529"/><rect x="-8" y="446" width="60" height="28" rx="10" fill="#212529"/><rect x="-62" y="256" width="124" height="136" rx="30" fill="#f1f3f5"/><path d="M8 292 L-10 356" stroke="#8d5524" stroke-width="24" stroke-linecap="round"/><circle cx="0" cy="190" r="78" fill="#8d5524"/><path d="M30 130 A78 78 0 0 1 40 256 L26 190 Z" fill="#212529" stroke="none"/><circle cx="-76" cy="212" r="13" fill="#8d5524"/><circle cx="-42" cy="202" r="10" fill="#212529" stroke="none"/><path d="M-56 234 q16 14 34 2" fill="none" stroke="#c92a2a"/><path d="M-84 166 Q-80 66 2 66 Q86 66 86 168 Z" fill="#e03131"/><rect x="-128" y="152" width="136" height="28" rx="14" fill="#e03131"/><circle cx="2" cy="62" r="12" fill="#e03131"/></g><g transform="translate(622 34) scale(.86)" stroke="#343a40" stroke-width="7"><rect x="-44" y="370" width="36" height="96" fill="#495057"/><rect x="8" y="370" width="36" height="96" fill="#495057"/><rect x="-66" y="446" width="60" height="28" rx="10" fill="#212529"/><rect x="-8" y="446" width="60" height="28" rx="10" fill="#212529"/><rect x="-62" y="256" width="124" height="136" rx="30" fill="#f1f3f5"/><path d="M8 292 L-10 356" stroke="#f1c27d" stroke-width="24" stroke-linecap="round"/><circle cx="0" cy="190" r="78" fill="#f1c27d"/><path d="M30 130 A78 78 0 0 1 40 256 L26 190 Z" fill="#7a4a2a" stroke="none"/><circle cx="-76" cy="212" r="13" fill="#f1c27d"/><circle cx="-42" cy="202" r="10" fill="#212529" stroke="none"/><path d="M-56 234 q16 14 34 2" fill="none" stroke="#c92a2a"/><path d="M-84 166 Q-80 66 2 66 Q86 66 86 168 Z" fill="#ffd43b"/><rect x="-128" y="152" width="136" height="28" rx="14" fill="#ffd43b"/><circle cx="2" cy="62" r="12" fill="#ffd43b"/></g><g transform="translate(876 34) scale(.86)" stroke="#343a40" stroke-width="7"><rect x="-44" y="370" width="36" height="96" fill="#495057"/><rect x="8" y="370" width="36" height="96" fill="#495057"/><rect x="-66" y="446" width="60" height="28" rx="10" fill="#212529"/><rect x="-8" y="446" width="60" height="28" rx="10" fill="#212529"/><rect x="-62" y="256" width="124" height="136" rx="30" fill="#f1f3f5"/><path d="M8 292 L-10 356" stroke="#c68642" stroke-width="24" stroke-linecap="round"/><circle cx="0" cy="190" r="78" fill="#c68642"/><path d="M30 130 A78 78 0 0 1 40 256 L26 190 Z" fill="#343a40" stroke="none"/><circle cx="-76" cy="212" r="13" fill="#c68642"/><circle cx="-42" cy="202" r="10" fill="#212529" stroke="none"/><path d="M-56 234 q16 14 34 2" fill="none" stroke="#c92a2a"/><path d="M-84 166 Q-80 66 2 66 Q86 66 86 168 Z" fill="#1c7ed6"/><rect x="-128" y="152" width="136" height="28" rx="14" fill="#1c7ed6"/><circle cx="2" cy="62" r="12" fill="#1c7ed6"/></g></svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'La file du marchand de glaces',ceinture:0,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
