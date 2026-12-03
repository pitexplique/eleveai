/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 04 : « Le salon du coiffeur » (micro ce1_duree_unites_h_min), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-heures-minutes-paysage.json.
   Sami, le coiffeur (tablier noir, ciseaux et peigne), compte en heures (h) et en minutes (min).
   Un tour de la grande aiguille = 1 h = 60 min (les traits des minutes s'éclairent un à un) ; le piège : pas 100 min ; une demi-heure = 30 min.
   Questions : demi-tour du 12 au 6 → A (30 min) ; un quart d'heure → C (15 min). Questions à x < 480. Ceinture blanche.
   ⚠ 04-question : « a duré » précède le « A » : mot('A', 2).
   ============================================================ */

/* Le salon : mur vert d'eau, carrelage en damier, le grand miroir, le fauteuil */
function salonDo4PE(c,{miroir=true}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#c3fae8'; for(let x=-170;x<1230;x+=100) c.fillRect(x,-40,50,680);
  for(let x=-170;x<1230;x+=60) for(let y=640;y<760;y+=60){ c.fillStyle=((x+y)/60)%2?'#343a40':'#f8f9fa'; c.fillRect(x,y,60,60); }
  if(!miroir) return;
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(420,60,360,400,30); c.fill(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(436,76,328,368,22); c.fill();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=10; c.beginPath(); c.moveTo(480,140); c.lineTo(560,100); c.moveTo(480,190); c.lineTo(620,110); c.stroke();
  c.fillStyle='#ced4da'; c.fillRect(400,460,400,22); }
/* Le fauteuil de coiffure (et une cliente avec sa cape si cliente) ; (x, yBas) = le pied */
function fauteuilDo4PE(c,x,yBas,s=1,cliente=false){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-60,-12,120,12); c.fillRect(-10,-90,20,80);
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-80,-140,160,56,18); c.fill(); c.beginPath(); c.roundRect(-70,-290,140,160,24); c.fill();
  if(cliente){ c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(-70,-120); c.lineTo(70,-120); c.lineTo(40,-260); c.lineTo(-40,-260); c.closePath(); c.fill();
    c.fillStyle='#e0a370'; c.beginPath(); c.arc(0,-300,40,0,7); c.fill(); c.fillStyle='#862e2e'; c.beginPath(); c.arc(0,-312,42,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(-36,-288,12,34,0,0,7); c.ellipse(36,-288,12,34,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-300,4,0,7); c.arc(13,-300,4,0,7); c.fill(); }
  c.restore(); }
/* Sami, le coiffeur : cheveux noirs en houppe, t-shirt blanc, tablier noir, ciseaux levés, peigne ; (x, yBas) = les pieds */
function samiDo4PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a0673b';
  c.fillStyle='#343a40'; c.fillRect(-28,-140,24,130); c.fillRect(4,-140,24,130);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[96,-230+5*Math.sin(T*3)];
  c.strokeStyle='#f8f9fa'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-46,-150); c.moveTo(38,-232); c.lineTo(80,-200); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-205,72,170,10); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-22,-150,44,30,5); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-296,36,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); c.beginPath(); c.ellipse(6,-330,28,16,-.3,0,7); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#3d1e0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le peigne dans la main gauche, les ciseaux dans la droite */
  c.fillStyle='#4dabf7'; c.fillRect(-80,-164,56,12); for(let k=0;k<7;k++) c.fillRect(-78+k*8,-152,4,14);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-46,-150,12,0,7); c.fill();
  c.save(); c.translate(hd[0],hd[1]); const o=.25+.15*Math.sin(T*6); c.strokeStyle='#868e96'; c.lineWidth=6;
  for(const sg of [-1,1]){ c.save(); c.rotate(sg*o); c.beginPath(); c.moveTo(0,0); c.lineTo(0,-60); c.stroke(); c.strokeStyle='#e03131'; c.beginPath(); c.arc(sg*-8,14,10,0,7); c.stroke(); c.strokeStyle='#868e96'; c.restore(); }
  c.restore(); c.fillStyle=PEAU; c.beginPath(); c.arc(hd[0],hd[1],11,0,7); c.fill();
  c.restore(); }
/* Le bac à shampoing et le garçon, tête en arrière, plein de mousse ; (x, yBas) = le pied du bac */
function bacDo4PE(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-20,-120,40,120); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-140,110,40,0,0,Math.PI); c.fill(); c.fillRect(-110,-170,220,30);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(60,-200,200,90,20); c.fill(); c.beginPath(); c.roundRect(200,-300,60,120,20); c.fill();
  c.fillStyle='#ffc9a3'; c.beginPath(); c.arc(30,-190,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(46,-196,4,0,7); c.fill(); c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(42,-176,8,.1*Math.PI,.9*Math.PI); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; for(let k=0;k<9;k++){ const a=Math.PI*.6+k*.2, rr=16+6*Math.sin(T*3+k); c.beginPath(); c.arc(30+Math.cos(a)*44,-190+Math.sin(a)*44*-1,rr,0,7); c.fill(); c.stroke(); }
  for(let k=0;k<5;k++){ const u=(T*.35+k*.2)%1; c.globalAlpha=1-u; c.beginPath(); c.arc(-20+k*22,-250-u*90,7+k%3*3,0,7); c.fillStyle='rgba(231,245,255,.9)'; c.fill(); c.stroke(); } c.globalAlpha=1;
  c.fillStyle='rgba(165,216,255,.9)'; for(let k=0;k<5;k++){ const u=(T*.8+k*.2)%1; c.beginPath(); c.arc(-10-k*14,-150+u*60,5,0,7); c.fill(); }
  c.restore(); }
/* Une croix rouge qui se trace (u 0 → 1) */
function croixDo4PE(c,x,y,w,h,u){ if(u<=0) return; c.strokeStyle='#e03131'; c.lineWidth=10; c.lineCap='round';
  const a=Math.min(1,u*2), b=Math.max(0,u*2-1); c.beginPath(); c.moveTo(x-w,y-h); c.lineTo(x-w+2*w*a,y-h+2*h*a); c.stroke();
  if(b>0){ c.beginPath(); c.moveTo(x+w,y-h); c.lineTo(x+w-2*w*b,y-h+2*h*b); c.stroke(); } c.lineCap='butt'; }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo4PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['heures-minutes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.93,'01-symboles':5.9,'02-soixante':7.425,'03-piege':12.14,'04-question':18.875,'04b-reponse':9.595,
    '05-question':15.685,'05b-reponse':12.205,'06-appris':8.765,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-symboles':1.2,'02-soixante':1.4,'03-piege':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,sy,so,pg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSami0=m0('Sami'), tCoupe0=m0('coupe'), tTemps0=m0('temps'), tHeures0=m0('heures'), tMinutes0=m0('minutes');
  const m1=(w,n=1)=>mot('01-symboles',w,n), tHeure1=m1('L\'heure'), tH1=m1('h'), tMinute1=m1('minute'), tM1=m1('m'), tI1=m1('i'), tN1=m1('n');
  const m2=(w,n=1)=>mot('02-soixante',w,n), tGr2=m2('grande'), tComplet2=m2('complet'), tHeure2=m2('heure'), tSoix2=m2('soixante');
  const m3=(w,n=1)=>mot('03-piege',w,n), tPas3=m3('pas'), tCent3=m3('cent'), tSoix3=m3('soixante'), tDemi3=m3('demi-heure'), tTrente3=m3('trente');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCoupeQ1=mq1('coupe'), tGrQ1=mq1('grande'), tDemiQ1=mq1('demi-tour'), tSixQ1=mq1('six'), tCombQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tDemiT1r=mr1('demi-tour'), tDemiH1r=mr1('demi-heure'), tTrente1r=mr1('trente'), tCinq1r=mr1('Cinquante'), tPiege1r=mr1('piège');
  const mq2=(w,n=1)=>mot('05-question',w,n), tShampQ2=mq2('shampoing'), tQuartQ2=mq2('quart'), tCombQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tPart2r=mr2('partage'), tQuatre2r=mr2('quatre'), tQ1=mr2('quinze'), tQ2=mr2('quinze',2), tQ3=mr2('quinze',3), tQ4=mr2('quinze',4), tEg2r=mr2('égale'), tSoix2r=mr2('soixante'), tQuart2r=mr2('quart'), tQ5=mr2('quinze',5);
  const mA=(w,n=1)=>mot('06-appris',w,n), tHeureA=mA('heure'), tSoixA=mA('soixante'), tDemiA=mA('demi-heure'), tTrenteA=mA('trente'), tQuartA=mA('quart'), tQuinzeA=mA('quinze');
  const finTitre=tSami0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#e03131', FONCE='#212529';
  const MN=n=>`${n}${NBSP}min`, H1=`1${NBSP}h`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      ligneDo4PE(c,[[`${H1} = `,tHeureA,CRAIE.jaune],[MN(60),tSoixA,CRAIE.jaune]],528,200,88,T);
      ligneDo4PE(c,[['une demi-heure = ',tDemiA,'#74c0fc'],[MN(30),tTrenteA,'#74c0fc']],528,350,70,T);
      ligneDo4PE(c,[['un quart d\'heure = ',tQuartA,'#ffa8a8'],[MN(15),tQuinzeA,'#ffa8a8']],528,490,70,T);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le shampoing dure un quart d'heure */
      salonDo4PE(c,{miroir:false}); const enR=T>=r2;
      if(!enR){
        if(T>=tShampQ2-.3) bacDo4PE(c,40,650,1.6,T);
        if(T>=tQuartQ2) etiquetteME(c,'un quart d\'heure',175,55,58,{z:zoom(T,tQuartQ2,.45),coul:ROSE});
        if(T>=tCombQ2) rondNombreE(c,'?',250,185,44,{z:zoom(T,tCombQ2,.5),coul:ORANGE}); }
      else {
        const parts=[[0,15,'rgba(255,212,59,.75)'],[15,30,'rgba(116,192,252,.45)'],[30,45,'rgba(140,233,154,.45)'],[45,60,'rgba(255,168,168,.45)']];
        horlogeDO(c,195,210,165,{nh:12,nm:12,vis:{h:0},nombres:'quarts',traits:false});
        const ts=[tQ1,tQ2,tQ3,tQ4];
        parts.forEach(([de,a,coul],k)=>{ if(T<tPart2r) return; const lu=k===0&&T>=tQuart2r;
          c.save(); c.translate(195,210); c.fillStyle=lu?'rgba(255,212,59,.95)':coul; c.beginPath(); c.moveTo(0,0); c.arc(0,0,153,(de/60)*2*Math.PI-Math.PI/2,(a/60)*2*Math.PI-Math.PI/2); c.closePath(); c.fill();
          c.strokeStyle='#495057'; c.lineWidth=4; c.stroke(); c.restore();
          if(T>=ts[k]){ const am=((de+a)/120)*2*Math.PI-Math.PI/2; ecrire(c,'15',195+Math.cos(am)*88,210+Math.sin(am)*88,50*zoom(T,ts[k],.4),FONCE); } });
        horlogeDO(c,195,210,165,{nh:12,nm:3,vis:{h:0},nombres:'quarts',traits:false,fond:'rgba(0,0,0,0)',coque:'rgba(0,0,0,0)',z:T>=tQuart2r?1:0});
        ligneDo4PE(c,[['15',tQ1,ROSE],[' + 15',tQ2,ROSE],[' + 15',tQ3,ROSE],[' + 15',tQ4,ROSE],[' = ',tEg2r],['60',tSoix2r,BLEU]],195,438,46,T,FONCE);
        if(T>=tQuart2r) ecrire(c,"un quart d'heure =",195,520,54*zoom(T,tQuart2r,.4),ROSE);
        if(T>=tQ5) etiquetteME(c,MN(15),195,612,64,{z:zoom(T,tQ5,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la grande aiguille fait un demi-tour, du 12 au 6 */
      salonDo4PE(c,{miroir:false}); const enR=T>=r1;
      const u=enR?1:douxE(entreE(T,tDemiQ1,tSixQ1+.3));
      horlogeDO(c,175,290,200,{h:10,m:30*u,secteur:{de:0,a:30,u,coul:enR&&T>=tDemiT1r?'rgba(255,212,59,.85)':'rgba(255,212,59,.45)'},lueur:{m:!enR&&T>=tGrQ1?1:0},nb:{12:!enR&&T>=tDemiQ1&&T<tSixQ1?1:0,6:!enR&&T>=tSixQ1?1:0}});
      if(!enR&&T>=tCombQ1) rondNombreE(c,'?',420,170,46,{z:zoom(T,tCombQ1,.5),coul:ORANGE});
      if(enR&&T>=tDemiH1r) etiquetteME(c,'une demi-heure',175,548,52,{z:zoom(T,tDemiH1r,.45),coul:BLEU});
      if(enR&&T>=tTrente1r) etiquetteME(c,MN(30),175,628,64,{z:zoom(T,tTrente1r,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tCinq1r){ etiquetteME(c,MN(50),395,64,50,{z:zoom(T,tCinq1r,.45),coul:'#868e96'}); croixDo4PE(c,395,64,92,36,entreE(T,tPiege1r,tPiege1r+.5)); }
      tab.maj(); return; }

    if(T>=tPas3-.3){ /* le piège : pas 100 min ; 1 h = 60 min ; une demi-heure = 30 min */
      salonDo4PE(c,{miroir:false});
      if(T>=tPas3){ etiquetteME(c,`${H1} = ${MN(100)}`,528,110,80,{z:zoom(T,tPas3,.45),coul:'#868e96'}); croixDo4PE(c,528,110,280,48,entreE(T,tCent3,tCent3+.6)); }
      if(T>=tSoix3) etiquetteME(c,`${H1} = ${MN(60)}`,528,300,96,{z:zoom(T,tSoix3,.45),coul:ROSE,lueur:1});
      if(T>=tDemi3) ligneDo4PE(c,[['une demi-heure = ',tDemi3,BLEU],[MN(30),tTrente3,BLEU]],528,500,72,T,BLEU);
      tab.maj(); return; }

    if(T>=so){ /* un tour complet de la grande aiguille = 1 h = 60 min */
      salonDo4PE(c,{miroir:false});
      const u=douxE(entreE(T,tGr2,tComplet2+.6));
      horlogeDO(c,380,345,275,{h:2,m:60*u,lueur:{m:T>=tGr2&&T<tHeure2?1:0},traitsLueur:j=>j<60*u?1:0});
      if(T>=tHeure2) etiquetteME(c,`1 tour = ${H1}`,930,200,64,{z:zoom(T,tHeure2,.45),coul:BLEU});
      if(T>=tSoix2) etiquetteME(c,`${H1} = ${MN(60)}`,930,420,76,{z:zoom(T,tSoix2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=sy){ /* les symboles : h et min */
      salonDo4PE(c,{miroir:false});
      if(T>=tHeure1) ligneDo4PE(c,[['heure : ',tHeure1,FONCE],['h',tH1,ROSE]],528,200,110,T,FONCE);
      if(T>=tMinute1) ligneDo4PE(c,[['minute : ',tMinute1,FONCE],['m',tM1,BLEU],['i',tI1,BLEU],['n',tN1,BLEU]],528,440,110,T,FONCE);
      tab.maj(); return; }

    /* le salon de Sami : le miroir, le fauteuil et sa cliente, l'horloge au mur */
    salonDo4PE(c);
    horlogeDO(c,1040,140,90,{h:10,m:0,nombres:'quarts',traits:false,coque:'#212529'});
    if(T>=tCoupe0-.3) fauteuilDo4PE(c,600,700,1.05,true);
    if(T>=tHeures0) etiquetteME(c,'heures',960,330,54,{z:zoom(T,tHeures0,.45),coul:ROSE});
    if(T>=tMinutes0) etiquetteME(c,'minutes',960,440,54,{z:zoom(T,tMinutes0,.45),coul:BLEU});
    samiDo4PE(c,170,700,1.8,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Pendant la coupe,'),qa('la grande aiguille'),qa('fait un demi-tour,'),qa('du douze au six.'),qa('Combien de temps'),qa('a duré la coupe ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Le shampoing dure'),qb('un quart d\'heure.'),qb('Combien de minutes ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[MN(30),tqa('A',2),tqa('minutes')],[MN(50),tqa('B'),tqa('minutes',2)],[`30${NBSP}h`,tqa('C'),tqa('heures')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Un demi-tour,'),ra('c\'est une demi-heure :'),ra('trente minutes.'),ra('Cinquante,'),ra('c\'était le piège'),ra('des cent minutes !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[MN(25),tqb('A'),tqb('minutes',2)],[MN(4),tqb('B'),tqb('minutes',3)],[MN(15),tqb('C'),tqb('minutes',4)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Je partage l\'heure'),rb('en quatre :'),rb('quinze plus quinze'),rb('plus quinze'),rb('plus quinze'),rb('égale soixante.'),rb('Un quart d\'heure,'),rb('c\'est quinze minutes.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-soixante')-.3,'1&nbsp;h<br>= 60&nbsp;min<br>ou 100&nbsp;?');
  return { clips,FIN,titre:'Le salon du coiffeur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,sy,so,pg,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
