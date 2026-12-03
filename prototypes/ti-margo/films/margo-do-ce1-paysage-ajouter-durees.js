/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 06 : « La forêt du bûcheron » (micro ce1_duree_ajouter), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-ajouter-durees-paysage.json.
   Bruno, le bûcheron (casque orange, chemise à carreaux, scie, montre au poignet) : 30 min + 15 min = 45 min ;
   30 min + 30 min = 60 min = 1 h ; 1 h + 15 min = 1 h 15 min. Questions : un quart d'heure + une demi-heure → B (45 min) ;
   il reste 1 h − 45 min → A (60 − 45 = 15 min, pas 100). Questions et réponses à x < 480. Ceinture blanche.
   ⚠ 05-question : « Il a déjà » → le « a » compte pour « A » : A,2.
   ============================================================ */

/* La forêt : ciel, sapins, sol d'aiguilles ; une pile de troncs si troncs */
function foretDo6PE(c,{troncs=true}={}){
  const g=c.createLinearGradient(0,-40,0,560); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e6fcf5'); c.fillStyle=g; c.fillRect(-170,-40,1396,800);
  for(const [x,h,col] of [[-120,360,'#2b8a3e'],[40,300,'#37b24d'],[520,340,'#2b8a3e'],[700,280,'#37b24d'],[880,380,'#2b8a3e'],[1080,320,'#37b24d']]){
    c.fillStyle='#7f4f24'; c.fillRect(x-14,560-60,28,60); c.fillStyle=col;
    for(let k=0;k<3;k++){ const w=110-k*26, y0=560-60-k*h*.28; c.beginPath(); c.moveTo(x-w,y0); c.lineTo(x,y0-h*.45); c.lineTo(x+w,y0); c.closePath(); c.fill(); } }
  c.fillStyle='#d9b382'; c.fillRect(-170,560,1396,200); c.fillStyle='#c08552'; c.fillRect(-170,560,1396,10);
  if(troncs) bucheDo6PE(c,980,600,.8); }
/* Une pile de bûches vue de bout (cercles clairs à cernes) ; (x, yBas) = le bas de la pile ; n = nombre de rangées */
function bucheDo6PE(c,x,yBas,s=1,n=3){ c.save(); c.translate(x,yBas); c.scale(s,s);
  for(let rg=0;rg<n;rg++){ const nb=n-rg+1; for(let k=0;k<nb;k++){ const cx=(k-(nb-1)/2)*96, cy=-50-rg*84;
    c.fillStyle='#8d5524'; c.beginPath(); c.arc(cx,cy,48,0,7); c.fill(); c.fillStyle='#f4d6a8'; c.beginPath(); c.arc(cx,cy,40,0,7); c.fill();
    c.strokeStyle='#c08552'; c.lineWidth=3; for(const rr of [12,24,34]){ c.beginPath(); c.arc(cx,cy,rr,0,7); c.stroke(); } } }
  c.restore(); }
/* Le chevalet de sciage avec un tronc posé dessus */
function chevaletDo6PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#7f4f24'; c.lineWidth=14; c.lineCap='round'; for(const dx of [-120,120]){ c.beginPath(); c.moveTo(dx-50,0); c.lineTo(dx+50,-130); c.moveTo(dx+50,0); c.lineTo(dx-50,-130); c.stroke(); }
  c.fillStyle='#a0703f'; c.beginPath(); c.roundRect(-230,-150,460,62,30); c.fill(); c.fillStyle='#f4d6a8'; c.beginPath(); c.ellipse(230,-119,18,31,0,0,7); c.fill();
  c.strokeStyle='#8d5524'; c.lineWidth=3; for(let k=-200;k<200;k+=60){ c.beginPath(); c.moveTo(k,-140); c.lineTo(k+40,-140); c.stroke(); } c.restore(); }
/* La gamelle de Bruno : une boîte bleue ouverte et un sandwich */
function gamelleDo6PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-90,-30,180,80,14); c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-90,-80,180,40,12); c.fill();
  c.fillStyle='#f4d6a8'; c.beginPath(); c.moveTo(-60,-20); c.lineTo(60,-20); c.lineTo(0,-90); c.closePath(); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-50,-30,100,8); c.fillStyle='#e8590c'; c.fillRect(-46,-38,92,8); c.restore(); }
/* Bruno, le bûcheron : casque orange, barbe, chemise à carreaux rouges et noirs, montre au poignet, une scie à la main ; (x, yBas) = les pieds */
function brunoDo6PE(c,x,yBas,s=1,{T=0,scie=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-26,34,26,6); c.roundRect(4,-26,38,26,6); c.fill();
  c.fillStyle='#795548'; c.fillRect(-32,-150,28,126); c.fillRect(4,-150,28,126);
  const hd=[96,-165+6*Math.sin(T*2.4)];
  c.strokeStyle='#c92a2a'; c.lineWidth=19; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-40,-238); c.lineTo(-66,-180); c.lineTo(-48,-140); c.stroke();
  c.beginPath(); c.moveTo(40,-238); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-46,-258,92,116,16); c.fill();
  c.fillStyle='rgba(33,37,41,.55)'; for(let k=-40;k<46;k+=26) c.fillRect(k,-258,10,116); for(let k=-250;k<-142;k+=26) c.fillRect(-46,k,92,8);
  c.fillStyle='#795548'; c.fillRect(-36,-150,72,14);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-292,34,0,7); c.fill();
  c.fillStyle='#7f4f24'; c.beginPath(); c.arc(0,-280,30,.05*Math.PI,.95*Math.PI); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-296,4,5,0,0,7); c.fill(); }
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(0,-310,38,Math.PI,2*Math.PI); c.fill(); c.fillRect(-48,-314,96,10);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-48,-140,12,0,7); c.fill();
  c.fillStyle='#343a40'; c.fillRect(-60,-158,24,12); c.fillStyle='#fff'; c.beginPath(); c.arc(-48,-152,7,0,7); c.fill();
  if(scie){ c.save(); c.translate(hd[0],hd[1]); c.rotate(-.25);
    c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-14,-24,40,48,10); c.fill();
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(24,-18); c.lineTo(200,-6); c.lineTo(200,14); c.lineTo(24,22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#868e96'; for(let k=30;k<196;k+=12){ c.beginPath(); c.moveTo(k,20); c.lineTo(k+6,28); c.lineTo(k+12,20); c.fill(); } c.restore(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo6PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }
const panneauDo6PE=(c,x,y,w,h)=>{ c.fillStyle='rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(x,y,w,h,26); c.fill(); };

FILMS['ajouter-durees']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.04,'01-minutes':9.26,'02-une-heure':7.885,'03-heure-et-minutes':5.24,'04-question':18.045,'04b-reponse':11.03,
    '05-question':20.02,'05b-reponse':9.115,'06-appris':7.2,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-minutes':1.4,'02-une-heure':1.4,'03-heure-et-minutes':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mi,uh,hm,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;line-height:1.05;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBruno0=m0('Bruno'), tBois0=m0('bois'), tComb0=m0('combien');
  const m1=(w,n=1)=>mot('01-minutes',w,n), tScie1=m1('scie'), tTrente1=m1('trente'), tEmpile1=m1('empile'), tQuinze1=m1('quinze'), tTrenteB1=m1('Trente',2), tPlus1=m1('plus'), tQuinzeB1=m1('quinze',2), tQc1=m1('quarante-cinq');
  const m2=(w,n=1)=>mot('02-une-heure',w,n), tTrente2=m2('Trente'), tPlus2=m2('plus'), tTrenteB2=m2('trente',2), tSoix2=m2('soixante'), tSoixB2=m2('soixante',2), tHeure2=m2('heure');
  const m3=(w,n=1)=>mot('03-heure-et-minutes',w,n), tUne3=m3('Une'), tQuinze3=m3('quinze'), tTout3=m3('tout'), tUneB3=m3('une',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tAffQ1=mq1('affûte'), tQuartQ1=mq1('quart'), tMangeQ1=mq1('mange'), tDemiQ1=mq1('demi-heure'), tCombQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tQuart1r=mr1('quart'), tQuinze1r=mr1('quinze'), tDemi1r=mr1('demi-heure'), tTrente1r=mr1('trente'),
    tQuinzeB1r=mr1('Quinze',2), tPlus1r=mr1('plus'), tTrenteB1r=mr1('trente',2), tQc1r=mr1('quarante-cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTravQ2=mq2('travailler'), tUneQ2=mq2('une'), tDejaQ2=mq2('déjà'), tQcQ2=mq2('quarante-cinq'), tCombQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSoix2r=mr2('soixante'), tCent2r=mr2('cent'), tSoixB2r=mr2('Soixante',2), tMoins2r=mr2('moins'), tQc2r=mr2('quarante-cinq'), tQuinze2r=mr2('quinze'), tMin2r=mr2('minutes',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tEcrisA=mA('J\'écris'), tCalcA=mA('calcule'), tSoixA=mA('soixante'), tHeureA=mA('heure');
  const finTitre=tBruno0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529', ROUGE='#e03131';
  const MIN=n=>`${n}${NBSP}min`, H=n=>`${n}${NBSP}h`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      ligneDo6PE(c,[['j\'écris tout en min',tEcrisA,CRAIE.jaune]],528,200,76,T);
      ligneDo6PE(c,[['puis je calcule',tCalcA,CRAIE.blanc]],528,330,70,T);
      ligneDo6PE(c,[[MIN(60),tSoixA,'#74c0fc'],[' = ',tHeureA],[H(1),tHeureA,'#ffa8a8']],528,490,100,T);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 1 h de travail, 45 min déjà faites ; réponse 60 − 45 = 15 */
      foretDo6PE(c,{troncs:false});
      if(T<r2){
        if(T>=tUneQ2) etiquetteME(c,`travail${NBSP}: ${H(1)}`,200,60,58,{z:zoom(T,tUneQ2,.45),coul:BLEU});
        if(T>=tQcQ2) etiquetteME(c,`déjà fait${NBSP}: ${MIN(45)}`,200,170,52,{z:zoom(T,tQcQ2,.45),coul:ROSE});
        if(T>=tTravQ2-.3){ const u=entreE(T,tQcQ2,tQcQ2+1);
          horlogeDO(c,190,450,150,{nh:12,nm:9*douxE(u),vis:{h:0},nombres:'quarts',secteur:{de:0,a:45,u:douxE(u),coul:'rgba(255,168,168,.75)'}});
          if(T>=tCombQ2){ const [px,py]=placeNombreDO(190,450,105,10.5); rondNombreE(c,'?',px,py,40,{z:zoom(T,tCombQ2,.5),coul:ORANGE}); } } }
      else {
        panneauDo6PE(c,-100,10,580,630);
        if(T>=tSoix2r) etiquetteME(c,`${H(1)} = ${MIN(60)}`,190,70,60,{z:zoom(T,tSoix2r,.45),coul:BLEU});
        if(T>=tCent2r) etiquetteME(c,'pas 100 !',190,180,52,{z:zoom(T,tCent2r,.45),coul:ROUGE});
        ligneDo6PE(c,[['60',tSoixB2r,BLEU],[' − ',tMoins2r],['45',tQc2r,ROSE],[' = ',tQuinze2r],['15',tQuinze2r,ROSE]],190,310,84,T,FONCE);
        if(T>=tMin2r) etiquetteME(c,MIN(15),300,500,72,{z:zoom(T,tMin2r,.45),coul:ROSE,lueur:1});
        horlogeDO(c,50,500,100,{nh:12,nm:12,vis:{h:0},nombres:'quarts',traits:false,secteur:{de:45,a:60,u:entreE(T,tQuinze2r,tQuinze2r+.7),coul:'rgba(255,212,59,.85)'}}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : affûter un quart d'heure, puis manger une demi-heure */
      foretDo6PE(c,{troncs:false});
      if(T<r1){
        if(T>=tAffQ1-.3) brunoDo6PE(c,-40,712,1.8,{T});
        if(T>=tQuartQ1) etiquetteME(c,`un quart d'heure`,275,55,50,{z:zoom(T,tQuartQ1,.45),coul:BLEU});
        if(T>=tDemiQ1){ etiquetteME(c,`+ une demi-heure`,275,160,50,{z:zoom(T,tDemiQ1,.45),coul:ROSE}); }
        if(T>=tMangeQ1-.2) gamelleDo6PE(c,350,560,1.5);
        if(T>=tCombQ1) rondNombreE(c,'?',420,330,50,{z:zoom(T,tCombQ1,.5),coul:ORANGE}); }
      else {
        panneauDo6PE(c,-100,0,580,640);
        if(T>=tQuart1r) ecrire(c,'un quart d\'heure',190,50,52*zoom(T,tQuart1r,.4),BLEU);
        if(T>=tQuinze1r) ecrire(c,`= ${MIN(15)}`,190,125,60*zoom(T,tQuinze1r,.4),FONCE);
        if(T>=tDemi1r) ecrire(c,'une demi-heure',190,225,52*zoom(T,tDemi1r,.4),ROSE);
        if(T>=tTrente1r) ecrire(c,`= ${MIN(30)}`,190,300,60*zoom(T,tTrente1r,.4),FONCE);
        ligneDo6PE(c,[[MIN(15),tQuinzeB1r,BLEU],[' + ',tPlus1r],[MIN(30),tTrenteB1r,ROSE]],190,430,60,T,FONCE);
        if(T>=tQc1r) etiquetteME(c,`= ${MIN(45)}`,190,550,72,{z:zoom(T,tQc1r,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=hm){ /* 1 h + 15 min = 1 h 15 min */
      foretDo6PE(c);
      panneauDo6PE(c,-100,90,1240,220);
      ligneDo6PE(c,[[H(1),tUne3,BLEU],[' + ',tQuinze3],[MIN(15),tQuinze3,ROSE],[' = ',tTout3],[`${H(1)} ${MIN(15)}`,tUneB3,ROSE]],520,200,84,T,FONCE);
      if(T>=tUne3) horlogeDO(c,200,465,145,{nh:12,nm:12,vis:{h:0},nombres:'quarts',traits:false,z:zoom(T,tUne3,.45),secteur:{de:0,a:60,coul:'rgba(116,192,252,.8)'}});
      if(T>=tQuinze3) horlogeDO(c,580,465,145,{nh:12,nm:3,vis:{h:0},nombres:'quarts',traits:false,z:zoom(T,tQuinze3,.45),secteur:{de:0,a:15,coul:'rgba(255,168,168,.85)'}});
      tab.maj(); return; }

    if(T>=uh){ /* 30 min + 30 min = 60 min = 1 h : la grande aiguille fait le tour */
      foretDo6PE(c,{troncs:false});
      const fl=.5*douxE(entreE(T,tTrente2,tTrente2+.8))+.5*douxE(entreE(T,tTrenteB2,tTrenteB2+.8));
      horlogeDO(c,200,320,200,{nh:12,nm:12*fl,vis:{h:0},nombres:'tous',secteur:{de:0,a:60*Math.max(fl,.001),coul:'rgba(255,212,59,.6)'}});
      panneauDo6PE(c,480,90,660,460);
      ligneDo6PE(c,[[MIN(30),tTrente2,ROSE],[' + ',tPlus2],[MIN(30),tTrenteB2,ROSE]],810,180,76,T,FONCE);
      ligneDo6PE(c,[['= ',tSoix2],[MIN(60),tSoix2,BLEU]],810,310,84,T,FONCE);
      if(T>=tSoixB2) ecrire(c,`${MIN(60)} =`,740,460,76*zoom(T,tSoixB2,.4),BLEU);
      if(T>=tHeure2) etiquetteME(c,H(1),980,460,90,{z:zoom(T,tHeure2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=mi){ /* il scie 30 min, puis il empile 15 min */
      foretDo6PE(c,{troncs:false});
      if(T>=tScie1-.3) chevaletDo6PE(c,220,500,.95);
      if(T>=tTrente1) etiquetteME(c,MIN(30),220,90,72,{z:zoom(T,tTrente1,.45),coul:ROSE});
      if(T>=tEmpile1-.3) bucheDo6PE(c,820,500,.75);
      if(T>=tQuinze1) etiquetteME(c,MIN(15),820,90,72,{z:zoom(T,tQuinze1,.45),coul:ROSE});
      if(T>=tTrenteB1-.1) panneauDo6PE(c,-60,520,1180,120);
      ligneDo6PE(c,[[MIN(30),tTrenteB1,ROSE],[' + ',tPlus1],[MIN(15),tQuinzeB1,ROSE],[' = ',tQc1],[MIN(45),tQc1,BLEU]],528,582,76,T,FONCE);
      tab.maj(); return; }

    /* la forêt de Bruno : la pile de troncs, le chevalet */
    foretDo6PE(c);
    if(T>=tBois0-.3) chevaletDo6PE(c,560,640,.9);
    brunoDo6PE(c,120,700,1.75,{T});
    if(T>=tComb0) rondNombreE(c,'?',720,120,56,{z:zoom(T,tComb0,.5),coul:ORANGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Bruno affûte sa scie'),qa('un quart d\'heure,'),qa('puis il mange'),qa('une demi-heure.'),qa('Combien de minutes'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Bruno doit travailler'),qb('une heure.'),qb('Il a déjà travaillé'),qb('quarante-cinq minutes.'),qb(`Combien lui reste-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[H(1),tqa('A'),tqa('une',2)],[MIN(45),tqa('B'),tqa('quarante-cinq')],[MIN(15),tqa('C'),tqa('quinze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Un quart d\'heure,'),ra('quinze minutes.'),ra('Une demi-heure,'),ra('trente minutes.'),ra('Quinze plus trente :'),ra('quarante-cinq minutes.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[MIN(15),tqb('A',2),tqb('quinze')],[`${H(1)} ${MIN(45)}`,tqb('B'),tqb('une',2)],[MIN(55),tqb('C'),tqb('cinquante-cinq')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Une heure,'),rb('c\'est soixante minutes,'),rb('pas cent.'),rb('Soixante moins quarante-cinq :'),rb('quinze minutes.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-une-heure')-.3,`30${NBSP}min + 30${NBSP}min<br>=<br>1${NBSP}h`);
  return { clips,FIN,titre:'La forêt du bûcheron',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mi,uh,hm,q1,r1,q2,r2,ap,f],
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
