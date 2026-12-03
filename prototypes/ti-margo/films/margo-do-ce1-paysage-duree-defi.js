/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 08 : « Les confitures de la confiturière » (micro ce1_duree_defi), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-duree-defi-paysage.json.
   Rose, la confiturière (tablier, grande cuillère en bois), met les fraises à cuire à 10 h 30 ; cuisson 45 min.
   La frise passe par l'heure pile : 10 h 30 → 11 h : 30 min ; 45 − 30 = 15 ; 11 h → 11 h 15 : 15 min.
   Questions : 11 h 15 + 30 min → C 11 h 45 (15 + 30 = 45) ; 4 h de l'après-midi → A 16 h (4 + 12 = 16).
   Zone visible du tableau ≈ x 0 → 1056 ; questions à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* L'atelier : un mur carrelé crème, une étagère, un plan de travail */
function atelierDo8PE(c){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(232,89,12,.12)'; c.lineWidth=2; for(let x=-170;x<1230;x+=70){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,600); c.stroke(); }
  for(let y=0;y<600;y+=70){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1230,y); c.stroke(); }
  c.fillStyle='#c08552'; c.fillRect(-170,600,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,630,1396,130); }
/* Un pot de confiture : verre, confiture rouge, couvercle à carreaux ; plein (0 → 1) ; fume = vapeur */
function potDo8PE(c,x,yBas,w,{plein=1,T=0,fume=0,lueur=0}={}){ const h=w*1.15;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(x,yBas-h*.55,w*.8,h*.75,0,0,7); c.fill(); }
  c.fillStyle='rgba(208,235,255,.6)'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,[10,10,16,16]); c.fill(); c.stroke();
  if(plein>0){ c.fillStyle='#c92a2a'; const ph=(h-14)*Math.min(1,plein); c.beginPath(); c.roundRect(x-w/2+5,yBas-ph-5,w-10,ph,[6,6,12,12]); c.fill();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-w*.32,yBas-ph+6,w*.1,ph*.7); }
  c.fillStyle='#fff'; c.strokeStyle='#c92a2a'; c.beginPath(); c.roundRect(x-w*.56,yBas-h-w*.2,w*1.12,w*.22,6); c.fill(); c.stroke();
  c.fillStyle='#e03131'; for(let i=0;i<4;i++) c.fillRect(x-w*.5+i*w*.28,yBas-h-w*.19,w*.14,w*.1);
  if(fume>0) for(let k=0;k<3;k++){ const u=(T*.5+k/3)%1; c.strokeStyle=`rgba(173,181,189,${fume*(1-u)})`; c.lineWidth=5;
    c.beginPath(); const x0=x+(k-1)*w*.25, y0=yBas-h-w*.25-u*90; c.moveTo(x0,y0); c.bezierCurveTo(x0-14,y0-20,x0+14,y0-36,x0,y0-56); c.stroke(); } }
/* La grande bassine en cuivre sur le réchaud, pleine de fraises qui bouillonnent */
function bassineDo8PE(c,x,yBas,w,T){ c.fillStyle='#495057'; c.fillRect(x-w*.42,yBas-w*.22,w*.84,w*.22);
  c.fillStyle='#ff6b6b'; for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(x-w*.3+k*w*.15,yBas-w*.22,w*.05,8+3*Math.sin(T*6+k),0,Math.PI,2*Math.PI); c.fill(); }
  const yb=yBas-w*.24; c.fillStyle='#d9480f'; c.strokeStyle='#a33a0a'; c.lineWidth=5;
  c.beginPath(); c.moveTo(x-w/2,yb-w*.32); c.quadraticCurveTo(x-w*.46,yb,x,yb); c.quadraticCurveTo(x+w*.46,yb,x+w/2,yb-w*.32); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.ellipse(x,yb-w*.32,w/2,w*.07,0,0,7); c.fill();
  c.fillStyle='#e03131'; for(let k=0;k<9;k++){ const fx=x-w*.4+k*w*.1, fy=yb-w*.32+4*Math.sin(T*5+k*1.7); c.beginPath(); c.arc(fx,fy,w*.035,0,7); c.fill(); }
  c.strokeStyle='#a33a0a'; c.lineWidth=7; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*w*.52,yb-w*.27,w*.06,s<0?Math.PI*.5:-Math.PI*.5,s<0?Math.PI*1.5:Math.PI*.5); c.stroke(); }
  for(let k=0;k<3;k++){ const u=(T*.4+k/3)%1; c.strokeStyle=`rgba(173,181,189,${.6*(1-u)})`; c.lineWidth=6; const x0=x+(k-1)*w*.22, y0=yb-w*.4-u*110;
    c.beginPath(); c.moveTo(x0,y0); c.bezierCurveTo(x0-16,y0-24,x0+16,y0-44,x0,y0-66); c.stroke(); } }
/* Rose, la confiturière : foulard vert, tablier rouge à pois, grande cuillère en bois ; (x, yBas) = les pieds */
function confiturierePE8(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[100,-210+8*Math.sin(T*2)];
  c.strokeStyle='#fff3bf'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-76,-180); c.lineTo(-42,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fff3bf'; c.strokeStyle='#e0b040'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#a61e4d'; c.beginPath(); c.roundRect(-38,-214,76,176,10); c.fill(); c.stroke();
  c.fillStyle='#fff'; for(const [dx,dy] of [[-20,-190],[12,-170],[-8,-140],[20,-120],[-18,-95],[10,-70]]){ c.beginPath(); c.arc(dx,dy,5,0,7); c.fill(); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-214); c.lineTo(-20,-250); c.moveTo(30,-214); c.lineTo(20,-250); c.stroke();
  /* la grande cuillère en bois */
  c.save(); c.translate(hd[0],hd[1]); c.rotate(-.5); c.fillStyle='#c08552'; c.strokeStyle='#7f4f24'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-6,-150,12,170,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-165,22,32,0,0,7); c.fill(); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.arc(0,-290,39,Math.PI*.98,Math.PI*2.02); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(34,-296); c.lineTo(62,-312); c.lineTo(58,-284); c.closePath(); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-280,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#3b1f0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-42,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* La camionnette de livraison, chargée de pots ; (x, yBas) = le milieu du bas */
function camionnetteDo8PE(c,x,yBas,w,{T=0}={}){ const h=w*.48; c.save(); c.translate(x,yBas);
  c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(0,0,w*.52,12,0,0,7); c.fill();
  c.fillStyle='#ffffff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h-14,w*.66,h,[14,6,6,10]); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(w*.16,-h*.78-14,w*.32,h*.78,[6,30,8,6]); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(w*.22,-h*.7-10,w*.17,h*.34,[4,20,4,4]); c.fill();
  /* une fraise peinte sur le côté */
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-w*.17,-h*.32-14); c.quadraticCurveTo(-w*.31,-h*.62-14,-w*.17,-h*.74-14); c.quadraticCurveTo(-w*.03,-h*.62-14,-w*.17,-h*.32-14); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(-w*.17,-h*.74-14,w*.06,w*.02,0,0,7); c.fill();
  c.fillStyle='#fff3bf'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(-w*.17+(k%3-1)*w*.06,-h*.52-14+Math.floor(k/3)*w*.04,2.5,0,7); c.fill(); }
  for(const rx of [-w*.3,w*.3]){ c.save(); c.translate(rx,-12); c.rotate(T*3); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,w*.08,0,7); c.fill();
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(0,0,w*.035,0,7); c.fill(); c.restore(); }
  c.restore(); }
/* Un petit soleil (l'après-midi) */
function soleilDo8PE(c,x,y,r,T){ c.strokeStyle='#fab005'; c.lineWidth=6; c.lineCap='round';
  for(let k=0;k<10;k++){ const a=k*Math.PI/5+T*.3; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25); c.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6); c.stroke(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo8PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['duree-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.345,'01-depart':6.42,'02-heure-pile':7.395,'03-reste':8.005,'04-question':18.435,'04b-reponse':8.36,
    '05-question':15.525,'05b-reponse':7.94,'06-appris':7.035,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-depart':1.2,'02-heure-pile':1.2,'03-reste':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,hp,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRose0=m0('Rose'), tFraises0=m0('fraises'), tHorl0=m0('l\'horloge');
  const m1=(w,n=1)=>mot('01-depart',w,n), tCuire1=m1('cuire'), tDix1=m1('dix'), tTrente1=m1('trente'), tCuisson1=m1('cuisson'), tQc1=m1('quarante-cinq');
  const m2=(w,n=1)=>mot('02-heure-pile',w,n), tPile2=m2('pile'), tDix2=m2('dix'), tOnze2=m2('onze'), tTrenteB2=m2('trente',2), tMin2=m2('minutes');
  const m3=(w,n=1)=>mot('03-reste',w,n), tReste3=m3('reste'), tQc3=m3('quarante-cinq'), tMoins3=m3('moins'), tTrente3=m3('trente'), tQuinze3=m3('quinze'), tOnze3=m3('Onze'), tPlus3=m3('plus'), tQuinzeB3=m3('quinze',2), tOnzeB3=m3('onze',2), tQuinzeC3=m3('quinze',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tPotsQ1=mq1('pots'), tTrenteQ1=mq1('trente'), tOnzeQ1=mq1('onze'), tQuinzeQ1=mq1('quinze'), tFroidsQ1=mq1('froids');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQuinze1r=mr1('Quinze'), tPlus1r=mr1('plus'), tTrente1r=mr1('trente'), tQc1r=mr1('quarante-cinq'), tOnze1r=mr1('Onze'), tQcB1r=mr1('quarante-cinq',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tLivreQ2=mq2('livre'), tQuatreQ2=mq2('quatre'), tApmQ2=mq2('l\'après-midi'), tCommentQ2=mq2('Comment');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tApm2r=mr2('L\'après-midi'), tDouze2r=mr2('douze'), tQuatre2r=mr2('quatre'), tPlus2r=mr2('plus'), tDouzeB2r=mr2('douze',2), tSeize2r=mr2('seize'), tSeizeB2r=mr2('Seize',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tAbordA=mA('d\'abord'), tPileA=mA('pile'), tPuisA=mA('Puis'), tResteA=mA('reste');
  const finTitre=tRose0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', FONCE='#212529';
  const h=(H,M)=>M?`${H}${NBSP}h${NBSP}${M}`:`${H}${NBSP}h`, mn=n=>`${n}${NBSP}min`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : une frise, l'heure pile d'abord, puis le reste */
      if(T>=ap+.2){ c.fillStyle='rgba(255,249,219,.95)'; c.beginPath(); c.roundRect(60,170,936,250,26); c.fill();
        const bA=entreE(T,tPileA-.5,tPileA+.2), bB=entreE(T,tResteA-.5,tResteA+.2);
        friseDO(c,110,960,330,{taille:44,marques:[{x:170,txt:h(10,30)},{x:560,txt:h(11),lueur:T>=tPileA&&T<tPuisA?1:0},{x:850,txt:h(11,15),z:zoom(T,tResteA,.4)}],
          bonds:[{a:170,b:560,txt:mn(30),u:bA},{a:560,b:850,txt:mn(15),u:bB,coul:VERT}]}); }
      if(T>=tAbordA) ecrire(c,'1. d\'abord jusqu\'à l\'heure pile',528,500,56*zoom(T,tAbordA,.4),CRAIE.jaune);
      if(T>=tPuisA) ecrire(c,'2. puis j\'ajoute le reste',528,600,56*zoom(T,tPuisA,.4),'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 4 h de l'après-midi */
      atelierDo8PE(c); const enR=T>=r2;
      if(!enR){
        if(T>=tLivreQ2-.3) camionnetteDo8PE(c,250,600,420,{T:0});
        ligneDo8PE(c,[[h(4),tQuatreQ2,BLEU],[' de l\'après-midi',tApmQ2]],247,80,50,T,FONCE);
        if(T>=tApmQ2) soleilDo8PE(c,400,200,34,T);
        if(T>=tCommentQ2) rondNombreE(c,'?',100,200,46,{z:zoom(T,tCommentQ2,.5),coul:ORANGE}); }
      else {
        ligneDo8PE(c,[['l\'après-midi :',tApm2r],[' + 12',tDouze2r,ORANGE]],247,120,48,T,FONCE);
        ligneDo8PE(c,[['4',tQuatre2r,BLEU],[' + ',tPlus2r],['12',tDouzeB2r,ORANGE],[' = ',tSeize2r],['16',tSeize2r,ROSE]],247,320,84,T,FONCE);
        if(T>=tSeizeB2r) etiquetteME(c,h(16),247,500,120,{z:zoom(T,tSeizeB2r,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : les pots refroidissent 30 min à partir de 11 h 15 */
      atelierDo8PE(c); const enR=T>=r1;
      if(!enR){
        if(T>=tPotsQ1-.2) [-20,115,250,385].forEach((x,k)=>potDo8PE(c,x,620,122,{T,fume:Math.max(0,1-(T-tPotsQ1)/14)}));
        if(T>=tOnzeQ1) etiquetteME(c,h(11,15),247,70,64,{z:zoom(T,tOnzeQ1,.45),coul:BLEU});
        if(T>=tTrenteQ1) etiquetteME(c,`+ ${mn(30)}`,247,180,64,{z:zoom(T,tTrenteQ1,.45),coul:ORANGE});
        if(T>=tFroidsQ1) rondNombreE(c,'?',247,290,50,{z:zoom(T,tFroidsQ1,.5),coul:ORANGE}); }
      else {
        ligneDo8PE(c,[[h(11,15),r1,BLEU],[` + ${mn(30)}`,r1,ORANGE]],247,56,56,T,FONCE);
        ligneDo8PE(c,[['15',tQuinze1r,BLEU],[' + ',tPlus1r],['30',tTrente1r,ORANGE],[' = ',tQc1r],['45',tQc1r,ROSE]],247,150,72,T,FONCE);
        if(T>=tOnze1r){ horlogeDO(c,180,420,150,{h:11,m:45,z:zoom(T,tOnze1r,.4)}); }
        if(T>=tQcB1r) etiquetteME(c,h(11,45),180,655,60,{z:zoom(T,tQcB1r,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=hp){ /* la frise : 10 h 30 → 11 h (30 min), puis 45 − 30 = 15, 11 h → 11 h 15 (15 min) */
      atelierDo8PE(c);
      const enRe=T>=re;
      if(!enRe&&T>=tPile2) etiquetteME(c,'d\'abord jusqu\'à l\'heure pile',528,70,56,{z:zoom(T,tPile2,.45),coul:BLEU});
      if(enRe) ligneDo8PE(c,[['45',tQc3,ORANGE],[' − ',tMoins3],['30',tTrente3,BLEU],[' = ',tQuinze3],['15',tQuinze3,VERT],[NBSP+'min',tQuinze3,VERT]],528,70,72,T,FONCE);
      const bA=entreE(T,tOnze2,tTrenteB2), bB=entreE(T,tPlus3,tQuinzeB3);
      friseDO(c,60,1000,460,{taille:52,
        marques:[{x:150,txt:h(10,30),z:zoom(T,tDix2,.4)},{x:560,txt:h(11),z:zoom(T,tOnze2,.4),lueur:T>=tOnze2&&T<re?1:0},{x:880,txt:h(11,15),z:zoom(T,tOnzeB3,.4),lueur:T>=tOnzeB3?1:0}],
        bonds:[{a:150,b:560,txt:mn(30),u:bA},{a:560,b:880,txt:mn(15),u:bB,coul:VERT}]});
      tab.maj(); return; }

    if(T>=de){ /* le départ : l'horloge à 10 h 30, cuisson 45 min */
      atelierDo8PE(c);
      horlogeDO(c,290,330,200,{h:10,m:30});
      if(T>=tTrente1) etiquetteME(c,h(10,30),290,650,64,{z:zoom(T,tTrente1,.45),coul:BLEU});
      bassineDo8PE(c,790,620,380,T);
      if(T>=tCuisson1) etiquetteME(c,`cuisson${NBSP}: ${T>=tQc1?mn(45):'…'}`,790,150,58,{z:zoom(T,tCuisson1,.45),coul:ORANGE});
      tab.maj(); return; }

    /* l'atelier de Rose : la bassine, les pots vides en rangée, l'horloge au mur */
    atelierDo8PE(c);
    c.fillStyle='#a0703c'; c.fillRect(560,300,480,18);
    for(let k=0;k<6;k++) potDo8PE(c,600+k*78,300,58,{plein:0});
    if(T>=tHorl0-.4) horlogeDO(c,800,140,105,{h:10,m:30,z:zoom(T,tHorl0-.4,.4)});
    bassineDo8PE(c,560,620,330,T);
    confiturierePE8(c,170,700,1.75,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Les pots'),qa('refroidissent pendant'),qa('trente minutes,'),qa('à partir de'),qa('onze heures quinze.'),qa('À quelle heure'),qa('sont-ils froids ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Rose livre les pots'),qb('à quatre heures'),qb('de l\'après-midi.'),qb('Comment l\'écrit-on ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[h(11,30),tqa('A'),tqa('trente',2)],[h(12,15),tqa('B'),tqa('quinze',2)],[h(11,45),tqa('C'),tqa('quarante-cinq')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Quinze minutes,'),ra('plus trente minutes :'),ra('quarante-cinq.'),ra('Onze heures'),ra('quarante-cinq !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[h(16),tqb('A'),tqb('heures',2)],[h(14),tqb('B'),tqb('heures',3)],[h(4),tqb('C'),tqb('heures',4)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('L\'après-midi,'),rb('j\'ajoute douze :'),rb('quatre plus douze,'),rb('seize.'),rb('Seize heures !')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-reste')-.3,'D\'abord<br>l\'heure pile&nbsp;!');
  return { clips,FIN,titre:'Les confitures de la confiturière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,hp,re,q1,r1,q2,r2,ap,f],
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
