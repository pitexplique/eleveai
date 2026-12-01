/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 16 : « Les fraises partagées » (micro ce1_calcul_moitie_nombre_pair), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-moitie-pair-paysage.json.
   68 fraises en deux parts égales : 68 = 60 + 8 ; 3 barres puis 4 cubes dans chaque bol ; 30 + 4 = 34.
   Questions : moitié de 46 → B (23) ; moitié de 480 (4 plaques et 8 barres) → A (240). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['moitie-pair']=function(outils){
  const DUR={'00-accroche':8.65,'01-decomposer':6.045,'02-moities':5.97,'03-resultat':5.845,'04-question':12.95,'04b-reponse':9.81,
    '05-question':14.05,'05b-reponse':10.015,'06-appris':7.22,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-decomposer':1,'02-moities':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,mo,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* 29/11 : dans la carte de réponse, chaque égalité (« moitié de 400 = 200 ») tient sur UNE ligne */
  { const css=document.createElement('style'); css.textContent='#cq[style*="64px"]{font-size:50px!important;} #cq[style*="64px"] .ligne{white-space:nowrap;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAvec=m0('Avec'), tCousine=m0('cousine'), t68=m0('soixante-huit'), tPartageons=m0('partageons'), tDeux0=m0('deux'), tEgales=m0('égales');
  const md=(w,n=1)=>mot('01-decomposer',w,n), t68d=md('Soixante-huit'), tCest=md("c'est"), t60d=md('soixante'), tPlusD=md('plus'), tHuitD=md('huit'), tCoupe=md('coupe'), tDeuxD=md('deux');
  const mm=(w,n=1)=>mot('02-moities',w,n), tMoit1=mm('moitié'), tDe1=mm('de'), t60m=mm('soixante'), t30m=mm('trente'), tMoit2=mm('moitié',2), tDe2=mm('de',2), tHuitM=mm('huit'), tQuatreM=mm('quatre');
  const ms=(w,n=1)=>mot('03-resultat',w,n), t30s=ms('Trente'), tPlusS=ms('plus'), tQuatreS=ms('quatre'), t34s=ms('trente-quatre'), tChacune=ms('Chacune'), t34s2=ms('trente-quatre',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQMoit1=mq1('moitié'), tQDe1=mq1('de'), tQ46=mq1('quarante-six');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tRM1=mr1('moitié'), tRD1=mr1('de'), t40=mr1('quarante'), t20=mr1('vingt'), tRM2=mr1('moitié',2), tRD2=mr1('de',2), t6=mr1('six'), t3=mr1('trois'),
    t20b=mr1('vingt',2), tPlus1=mr1('plus'), t3b=mr1('trois',2), t23=mr1('vingt-trois');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQMoit2=mq2('moitié'), tQDe2=mq2('de'), tQ480=mq2('quatre'), tQ480b=mq2('quatre-vingts');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSM1=mr2('moitié'), tSD1=mr2('de'), t400=mr2('quatre'), t200=mr2('deux'), tSM2=mr2('moitié',2), tSD2=mr2('de',2), t80=mr2('quatre-vingts'), t40b=mr2('quarante'), t240=mr2('deux',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tCoupeAp=mA('coupe'), tPrends=mA('prends'), tAjoute=mA("j'ajoute");
  const finTitre=tAvec-.08;

  function formE(c,T,x0,y,toks,ts,taille=90,cols=null,k=1.14){ const w=toks.map(s=>(s.length>1?taille*(.42+.5*s.length):taille*.98)*k), L=w.reduce((a,b)=>a+b,0);
    let x=x0-L/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]; if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,taille*(der?1.08*zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  /* 29/11 : une égalité compacte sur UNE ligne (largeur réelle des mots mesurée), la plus grande taille qui tient dans maxW */
  function formC(c,T,x0,y,toks,ts,tMax=66,cols=null,maxW=450){ const lar=t=>{ c.font=`800 ${t}px "Segoe UI"`; return toks.map(s=>c.measureText(s).width); };
    let t=tMax, w=lar(t), gap=()=>t*.3, L=()=>w.reduce((a,b)=>a+b,0)+gap()*(toks.length-1);
    if(L()>maxW){ t=t*maxW/L(); w=lar(t); }
    let x=x0-L()/2; toks.forEach((s,j)=>{ const cx=x+w[j]/2; x+=w[j]+gap(); if(T<ts[j]) return; const der=j===toks.length-1;
      ecrire(c,s,cx,y,t*(der?zoom(T,ts[j],.4):1),cols?cols[j]:(der?CRAIE.ok:CRAIE.blanc)); }); }
  const B=[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune];
  /* un grand bol bas (pour poser les barres) : (x, yBas), w la largeur */
  function grandBolE(c,x,yBas,w){ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath();
    c.moveTo(x-w/2,yBas-90); c.lineTo(x+w/2,yBas-90); c.quadraticCurveTo(x+w/2-10,yBas,x+w*.3,yBas); c.lineTo(x-w*.3,yBas); c.quadraticCurveTo(x-w/2+10,yBas,x-w/2,yBas-90); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(x-w*.25,yBas-55,w*.06,22,0,0,7); c.fill(); }

  /* ---- le champ de fraises : le panier de 68, deux bols ---- */
  function champ(c,T){
    c.fillStyle='#8a5a2b'; c.fillRect(0,560,1056,160);
    for(let r=0;r<2;r++) for(let k=0;k<12;k++){ const x=40+k*90+r*45, y=595+r*60; c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x,y,30,12,0,0,7); c.fill(); fraiseCraie(c,x+10,y+8,10); }
    enfantE(c,880,560,1.3,{k:4,T});
    if(T>=t68){ panierE(c,470,560,330); for(let k=0;k<22;k++) fraiseCraie(c,345+(k%8)*36+(Math.floor(k/8)%2)*16,405-Math.floor(k/8)*30,22,zoom(T,t68-.3+k*.03,.4));
      rondNombreE(c,'68',470,200,56,{z:zoom(T,t68,.5)}); }
    if(T>=tPartageons) for(const [x,k] of [[150,0],[690,1]]){ bolCraie(c,x,470,170,zoom(T,tPartageons+k*.2,.4)); }
    if(T>=tDeux0) ecrire(c,'2 parts égales',470,110,64*zoom(T,tDeux0,.4),CRAIE.jaune);
  }

  /* ---- 68 = 6 barres et 8 cubes, puis 3 barres + 4 cubes dans chaque bol ---- */
  const S=30, Y=600;
  const xb0=i=>300+i*S*1.35, xc0=j=>300+6*S*1.35+S*.6+(j%4)*S*1.25, yc0=j=>Y-Math.floor(j/4)*S*1.25;
  const xb1=i=>(i<3?140:660)+(i%3)*S*1.35, xc1=j=>(j<4?140:660)+3*S*1.35+S*.6+(j%2)*S*1.25, yc1=j=>Y-Math.floor((j%4)/2)*S*1.25;
  function partage(c,T){
    const enPart=T>=mo, ub=enPart?douxE(entreE(T,tMoit1,t30m)):0, uc=enPart?douxE(entreE(T,tMoit2,tQuatreM)):0;
    if(enPart) for(const x of [265,785]) grandBolE(c,x,Y+70,400);
    for(let i=0;i<6;i++) barreDixE(c,xb0(i)+(xb1(i)-xb0(i))*ub,Y,S,zoom(T,de+i*.06,.4),(T>=t60d&&T<tHuitD)||(T>=tMoit1&&T<t30m+.5)?.6:0);
    for(let j=0;j<8;j++) cubeUniteE(c,xc0(j)+(xc1(j)-xc0(j))*uc,yc0(j)+(yc1(j)-yc0(j))*uc,S,zoom(T,de+.4+j*.05,.4),(T>=tHuitD&&T<tCoupe)||(T>=tMoit2&&T<tQuatreM+.5)?.6:0);
    if(T>=tDeuxD&&!enPart){ c.strokeStyle=CRAIE.jaune; c.setLineDash([14,10]); c.lineWidth=5;
      for(const x of [xb0(2)+S*.67,xc0(1)+S*.62]){ c.beginPath(); c.moveTo(x,Y-10*S-20); c.lineTo(x,Y+20); c.stroke(); } c.setLineDash([]); }
    if(T<mo) formE(c,T,528,100,['68','=','60','+','8'],[t68d,tCest,t60d,tPlusD,tHuitD],104,[CRAIE.blanc,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]);
    else if(T<rs){
      formE(c,T,528,80,['moitié','de','60','=','30'],[tMoit1,tDe1,t60m,t30m,t30m],76,B);
      if(T>=tMoit2) formE(c,T,528,190,['moitié','de','8','=','4'],[tMoit2,tDe2,tHuitM,tQuatreM,tQuatreM],76,B);
    } else {
      formE(c,T,528,80,['30','+','4','=','34'],[t30s,tPlusS,tQuatreS,t34s,t34s],84);
      if(T>=tChacune){ bandeauE(c,528,190,700,100,entreE(T,tChacune-.2,tChacune+.1)); formE(c,T,528,190,['moitié','de','68','=','34'],[tChacune,tChacune,tChacune,t34s2,t34s2],76); }
    }
  }

  /* ---- les questions, à gauche : le nombre en matériel ; la réponse : deux tas égaux ---- */
  function q1Dessin(c,T){ const rep=T>=r1, SS=32, YY=470;
    if(!rep) formE(c,T,240,70,['moitié','de','46','=','?'],[q1,q1,q1,q1,q1],58,B);
    const ub=rep?douxE(entreE(T,t40-.3,t20)):0, uc=rep?douxE(entreE(T,t6,t3)):0;
    const xb0=i=>40+i*SS*1.35, xc0=j=>40+4*SS*1.35+SS*.6+(j%3)*SS*1.25, yc0=j=>YY-Math.floor(j/3)*SS*1.25;
    const xb1=i=>(i<2?30:270)+(i%2)*SS*1.35, xc1=j=>(j<3?30:270)+2*SS*1.35+SS*.6+(j%3)*SS*1.25;
    for(let i=0;i<4;i++) barreDixE(c,xb0(i)+(xb1(i)-xb0(i))*ub,YY,SS,rep?1:zoom(T,q1+.2+i*.06,.4));
    for(let j=0;j<6;j++) cubeUniteE(c,xc0(j)+(xc1(j)-xc0(j))*uc,yc0(j)+(YY-yc0(j))*uc,SS,rep?1:zoom(T,q1+.5+j*.05,.4));
    if(rep&&ub>.5){ c.strokeStyle=CRAIE.blanc; c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.moveTo(250,130); c.lineTo(250,490); c.stroke(); c.setLineDash([]); }
    if(rep){ bandeauE(c,245,530,480,72,entreE(T,tRM1-.2,tRM1+.1)); formC(c,T,245,532,['moitié','de','40','=','20'],[tRM1,tRD1,t40,t20,t20],66,B);
      if(T>=tRM2){ bandeauE(c,245,605,480,72,1); formC(c,T,245,607,['moitié','de','6','=','3'],[tRM2,tRD2,t6,t3,t3],66,B); }
      if(T>=t20b){ bandeauE(c,245,680,480,72,1); formC(c,T,245,682,['20','+','3','=','23'],[t20b,tPlus1,t3b,t23,t23],66); } }
  }
  function q2Dessin(c,T){ const rep=T>=r2, SP=10, SB=18;
    if(!rep) formE(c,T,240,70,['moitié','de','480','=','?'],[q2,q2,q2,q2,q2],56,B);
    const up=rep?douxE(entreE(T,t400,t200)):0, ub=rep?douxE(entreE(T,t80,t40b)):0;
    const xp0=i=>20+SP*5+i*SP*11.6, xp1=i=>(i<2?15:258)+SP*5+(i%2)*SP*11.2;
    const xb0=i=>40+i*SB*1.6, xb1=i=>(i<4?25:268)+(i%4)*SB*1.6+SB/2;
    for(let i=0;i<4;i++) plaqueCentE(c,xp0(i)+(xp1(i)-xp0(i))*up,275,SP,rep?1:zoom(T,q2+.2+i*.08,.4),rep&&T>=tSM1&&T<t200+.5?.6:0);
    for(let i=0;i<8;i++) barreDixE(c,xb0(i)+(xb1(i)-xb0(i))*ub,478,SB,rep?1:zoom(T,q2+.6+i*.05,.4),rep&&T>=tSM2&&T<t40b+.5?.6:0);
    if(rep&&up>.5){ c.strokeStyle=CRAIE.blanc; c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.moveTo(250,140); c.lineTo(250,485); c.stroke(); c.setLineDash([]); }
    if(rep){ bandeauE(c,245,530,480,72,entreE(T,tSM1-.2,tSM1+.1)); formC(c,T,245,532,['moitié','de','400','=','200'],[tSM1,tSD1,t400,t200,t200],66,B);
      if(T>=tSM2){ bandeauE(c,245,605,480,72,1); formC(c,T,245,607,['moitié','de','80','=','40'],[tSM2,tSD2,t80,t40b,t40b],66,B); }
      if(T>=t240){ bandeauE(c,245,680,480,72,1); ecrire(c,'240',245,682,70*zoom(T,t240,.4),CRAIE.ok); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tCoupeAp){ ecrire(c,'1. je coupe le nombre :',90,170,62*zoom(T,tCoupeAp,.4),CRAIE.blanc,'left'); ecrire(c,'68 = 60 + 8',170,255,62*zoom(T,tCoupeAp,.4),CRAIE.jaune,'left'); }
      if(T>=tPrends) ecrire(c,'2. la moitié de chaque morceau',60,390,56*zoom(T,tPrends,.4),CRAIE.blanc,'left');
      if(T>=tAjoute){ ecrire(c,"3. j'ajoute :",90,525,62*zoom(T,tAjoute,.4),CRAIE.blanc,'left'); ecrire(c,'30 + 4 = 34',170,610,62*zoom(T,tAjoute,.4),CRAIE.jaune,'left'); }
      tab.maj(); return; }
    if(T>=q2){ q2Dessin(c,T); tab.maj(); return; }
    if(T>=q1){ q1Dessin(c,T); tab.maj(); return; }
    if(T>=de) partage(c,T);
    else champ(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('La moitié de 46 ?',[tQMoit1-.2,tQMoit1,tQDe1,tQ46,tQ46])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['26',tqa('A'),tqa('vingt-six')],['23',tqa('B'),tqa('vingt-trois')],['92',tqa('C'),tqa('quatre-vingt-douze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('moitié de 40 = 20',[tRM1,tRD1,t40,t20,t20]),phraseE('moitié de 6 = 3',[tRM2,tRD2,t6,t3,t3]),phraseE('20 + 3 = 23',[t20b,tPlus1,t3b,t23,t23])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('La moitié de 480 ?',[tQMoit2-.2,tQMoit2,tQDe2,tQ480b,tQ480b])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['240',tqb('A'),tqb('quarante')],['280',tqb('B'),tqb('quatre-vingts',2)],['204',tqb('C'),tqb('quatre',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('moitié de 400 = 200',[tSM1,tSD1,t400,t200,t200]),phraseE('moitié de 80 = 40',[tSM2,tSD2,t80,t40b,t40b]),phraseE('240',[t240])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-moities')-.3,'moitié de 68<br>= 30 + 4');
  return { clips,FIN,titre:'Les fraises partagées',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,mo,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t34s&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
