/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 11 : « Les sacs de la meunière » (micro ce1_masse_comparer), 03/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-masses-paysage.json.
   Zoé, la meunière (foulard rouge, tablier blanc), remplit des sacs de farine. Même unité : je compare les nombres (5 kg > 3 kg).
   Le piège : 1 kg ou 900 g ? 1 kg = 1 000 g, et 1 000 g > 900 g ; sur la balance (balanceCal), le plateau du sac de 1 kg descend.
   Questions : A 2 kg, B 6 kg, C 4 kg → B ; 1 kg de farine ou 1 kg de plumes → A (pareil, plateaux à la même hauteur).
   Questions à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* Le moulin : un mur de pierres claires, des poutres, un plancher ; de la farine qui flotte dans l'air */
function moulinLm11PE(c,T,{poussiere=true}={}){ c.fillStyle='#ead7b7'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(156,122,60,.25)'; c.lineWidth=3; for(let y=40;y<640;y+=70){ const d=(y/70)%2?60:0; for(let x=-170+d;x<1230;x+=120) c.strokeRect(x,y,120,70); }
  c.fillStyle='#8a5a2b'; c.fillRect(-170,-40,1396,40); c.fillStyle='#c9a26b'; c.fillRect(-170,640,1396,120);
  c.strokeStyle='#a07a45'; c.lineWidth=3; for(let x=-170;x<1230;x+=110){ c.beginPath(); c.moveTo(x,640); c.lineTo(x,760); c.stroke(); }
  if(poussiere) for(let k=0;k<34;k++){ const x=-60+((k*157+T*(14+6*(k%3)))%1180), y=60+((k*97)%540)+12*Math.sin(T*.9+k);
    c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.arc(x,y,3+k%4,0,7); c.fill(); } }
/* La fenêtre : dehors, le moulin à vent ; ses ailes tournent doucement */
function fenetreLm11PE(c,x,y,w,h,T){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,y-14,w+28,h+28);
  c.fillStyle='#a5d8ff'; c.fillRect(x,y,w,h); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(x+w*.5,y+h,w*.75,h*.3,0,Math.PI,2*Math.PI); c.fill();
  c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
  const mx=x+w*.55, my=y+h*.42;
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(mx-30,y+h*.9); c.lineTo(mx-18,my); c.lineTo(mx+18,my); c.lineTo(mx+30,y+h*.9); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(mx-24,my+4); c.lineTo(mx,my-24); c.lineTo(mx+24,my+4); c.closePath(); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(mx-8,y+h*.9-26,16,26);
  c.save(); c.translate(mx,my-6); c.rotate(T*.5); c.fillStyle='#fff9db'; c.strokeStyle='#8a5a2b'; c.lineWidth=2;
  for(let k=0;k<4;k++){ c.rotate(Math.PI/2); c.beginPath(); c.rect(6,-9,h*.34,18); c.fill(); c.stroke(); } c.restore();
  c.fillStyle='#495057'; c.beginPath(); c.arc(mx,my-6,6,0,7); c.fill(); c.restore();
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.moveTo(x,y+h/2); c.lineTo(x+w,y+h/2); c.stroke(); }
/* Zoé, la meunière : foulard rouge à pois blancs, chemise bleue, tablier blanc taché de farine ; (x, yBas) = les pieds */
function meuniereLm11PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#a86b3c';
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[104,-196+8*Math.sin(T*2)];
  c.strokeStyle='#4dabf7'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-76,-180); c.lineTo(-42,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#4dabf7'; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.beginPath(); c.roundRect(-36,-212,72,172,10); c.fill(); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-212); c.lineTo(-20,-250); c.moveTo(30,-212); c.lineTo(20,-250); c.stroke();
  c.fillStyle='rgba(206,212,218,.9)'; for(const [dx,dy,r] of [[-14,-150,7],[12,-118,9],[-6,-80,6],[18,-176,5]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  /* le foulard noué derrière */
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-290,39,Math.PI*.98,Math.PI*2.02); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(34,-296); c.lineTo(62,-312); c.lineTo(58,-284); c.closePath(); c.moveTo(34,-292); c.lineTo(64,-280); c.lineTo(46,-266); c.closePath(); c.fill();
  c.fillStyle='#ffffff'; for(const [dx,dy] of [[-22,-306],[0,-318],[20,-304],[-6,-298],[10,-296]]){ c.beginPath(); c.arc(dx,dy,3.5,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-280,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-42,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Un sac de farine en toile, fermé par une ficelle ; (x, yBas) = le milieu du bas ; plumes : des plumes dépassent du haut */
function sacLm11PE(c,x,yBas,w,h,{coul='#ecd9b0',bord='#9c7a3c',lueur=0,mot='FARINE',plumes=false}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(x,yBas-h*.5,w*.72,h*.66,0,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x+8,yBas-2,w*.5,12,0,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.moveTo(x-w*.42,yBas-h*.8);
  c.quadraticCurveTo(x-w*.58,yBas-h*.4,x-w*.5,yBas-14); c.quadraticCurveTo(x-w*.5,yBas,x-w*.38,yBas); c.lineTo(x+w*.38,yBas);
  c.quadraticCurveTo(x+w*.5,yBas,x+w*.5,yBas-14); c.quadraticCurveTo(x+w*.58,yBas-h*.4,x+w*.42,yBas-h*.8);
  c.quadraticCurveTo(x+w*.12,yBas-h*.84,x+w*.09,yBas-h*.9); c.lineTo(x-w*.09,yBas-h*.9); c.quadraticCurveTo(x-w*.12,yBas-h*.84,x-w*.42,yBas-h*.8); c.closePath(); c.fill(); c.stroke();
  if(plumes){ for(const [dx,a,co] of [[-.12,-.5,'#ffffff'],[0,0,'#e599f7'],[.12,.5,'#ffffff']]) plumeLm11PE(c,x+dx*w,yBas-h*.9,h*.34,a,co); }
  else { c.beginPath(); c.moveTo(x-w*.09,yBas-h*.9); c.lineTo(x-w*.22,yBas-h); c.lineTo(x-w*.07,yBas-h*.96); c.lineTo(x,yBas-h*1.01); c.lineTo(x+w*.07,yBas-h*.96); c.lineTo(x+w*.22,yBas-h); c.lineTo(x+w*.09,yBas-h*.9); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w*.14,yBas-h*.93,w*.28,h*.045,4); c.fill();
  if(mot){ c.fillStyle=bord; c.font=`900 ${Math.round(Math.min(w*.17,h*.13))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(mot,x,yBas-h*.64); } }
/* Une plume : la base en (x, y), longueur L, penchée de a */
function plumeLm11PE(c,x,y,L,a=0,coul='#ffffff'){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle=coul; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-L*.32,-L*.55,0,-L); c.quadraticCurveTo(L*.32,-L*.55,0,0); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0,4); c.lineTo(0,-L*.95); c.stroke(); c.restore(); }
/* Un sachet en papier kraft, plié en haut ; (x, yBas) = le milieu du bas */
function sachetLm11PE(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(x,yBas-h*.5,w*.75,h*.66,0,0,7); c.fill(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h*.88,w,h*.88,6); c.fill(); c.stroke();
  c.fillStyle='#c08552'; c.beginPath(); c.moveTo(x-w/2,yBas-h*.88); for(let k=0;k<=6;k++) c.lineTo(x-w/2+k*w/6,yBas-h*(k%2?1:.92)); c.lineTo(x+w/2,yBas-h*.88); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#7f4f24'; c.font=`900 ${Math.round(w*.16)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('FARINE',x,yBas-h*.66); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneLm11PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['masses']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.89,'01-meme-unite':8.415,'02-piege':8.555,'03-convertir':10.265,'04-question':13.385,'04b-reponse':6.9,
    '05-question':15.42,'05b-reponse':8.91,'06-appris':7.34,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-meme-unite':1.2,'02-piege':1.2,'03-convertir':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mu,pi,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tZoe0=m0('Zoé'), tSacs0=m0('sacs'), tComp0=m0('comparer');
  const m1=(w,n=1)=>mot('01-meme-unite',w,n), tMasses1=m1('masses'), tUnite1=m1('unité'), tNombres1=m1('nombres'), tCinq1=m1('Cinq'), tPlus1=m1('plus'), tLourd1=m1('lourd'), tTrois1=m1('trois');
  const m2=(w,n=1)=>mot('02-piege',w,n), tKg2=m2('kilogramme'), tOu2=m2('ou'), tNeuf2=m2('neuf'), tNeufB2=m2('neuf',2), tPourtant2=m2('pourtant');
  const m3=(w,n=1)=>mot('03-convertir',w,n), tGr3=m3('grammes'), tKg3=m3('kilogramme'), tMille3=m3('mille'), tMilleB3=m3('mille',2), tPlus3=m3('plus'), tNeuf3=m3('neuf'), tSac3=m3('sac'), tLourd3=m3('lourd');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSacQ1=mq1('sac'), tLourdQ1=mq1('lourd'), tDeuxQ1=mq1('deux'), tSixQ1=mq1('six'), tQuatreQ1=mq1('quatre');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tSix1r=mr1('Six'), tGrand1r=mr1('grand');
  const mq2=(w,n=1)=>mot('05-question',w,n), tKgQ2=mq2('kilogramme'), tFarQ2=mq2('farine'), tKgbQ2=mq2('kilogramme',2), tPluQ2=mq2('plumes'), tLourdQ2=mq2('lourd');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tKg2r=mr2('kilogramme'), tKgb2r=mr2('kilogramme',2), tGros2r=mr2('gros'), tPareil2r=mr2('pareil');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMassesA=mA('masses'), tUniteA=mA('unité'), tKgA=mA('kilogramme'), tMilleA=mA('mille');
  const finTitre=tZoe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const kg=n=>`${n}${NBSP}kg`, G1000=`1${NBSP}000${NBSP}g`, G900=`900${NBSP}g`;
  const FONCE='#212529';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tMassesA) ecrire(c,'pour comparer deux masses :',528,250,58*zoom(T,tMassesA,.4),CRAIE.blanc);
      if(T>=tUniteA) ecrire(c,'la même unité',528,360,84*zoom(T,tUniteA,.4),CRAIE.jaune);
      ligneLm11PE(c,[[kg(1),tKgA],[` = ${G1000}`,tMilleA]],528,520,96,T,'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 1 kg de farine, 1 kg de plumes */
      moulinLm11PE(c,T,{poussiere:false}); const enR=T>=r2;
      const farine=(c,x,y,s=1)=>{ sacLm11PE(c,x,y,150*s,215*s); etiquetteME(c,kg(1),x,y-58*s,44*s,{coul:BLEU}); };
      const plumes=(c,x,y,s=1)=>{ sacLm11PE(c,x,y,190*s,300*s,{coul:'#f8f0fc',bord:'#9c36b5',mot:'PLUMES',plumes:true}); etiquetteME(c,kg(1),x,y-90*s,44*s,{coul:'#9c36b5'}); };
      if(!enR){
        if(T>=tKgQ2-.2){ sacLm11PE(c,95,590,190,270); if(T>=tKgQ2) etiquetteME(c,kg(1),95,515,54,{z:zoom(T,tKgQ2,.45),coul:BLEU}); }
        if(T>=tFarQ2) ecrire(c,'farine',95,650,54*zoom(T,tFarQ2,.4),FONCE);
        if(T>=tKgbQ2-.2){ sacLm11PE(c,335,590,280,440,{coul:'#f8f0fc',bord:'#9c36b5',mot:'PLUMES',plumes:true}); if(T>=tKgbQ2) etiquetteME(c,kg(1),335,480,56,{z:zoom(T,tKgbQ2,.45),coul:'#9c36b5'}); }
        if(T>=tPluQ2) ecrire(c,'plumes',335,650,54*zoom(T,tPluQ2,.4),FONCE);
        if(T>=tLourdQ2) rondNombreE(c,'?',95,110,54,{z:zoom(T,tLourdQ2,.5),coul:ORANGE}); }
      else {
        balanceCal(c,220,640,.61,{penche:0,gauche:(c,x,y)=>farine(c,x,y,1),droite:(c,x,y)=>plumes(c,x,y,1)});
        ligneLm11PE(c,[[kg(1),tKg2r,BLEU],[' = ',tKgb2r],[kg(1),tKgb2r,'#9c36b5']],220,70,72,T,FONCE);
        if(T>=tPareil2r){ c.strokeStyle=ORANGE; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(-30,640-201+73); c.lineTo(-30+500*entreE(T,tPareil2r,tPareil2r+.5),640-201+73); c.stroke(); c.setLineDash([]);
          etiquetteME(c,'pareil',220,662,46,{z:zoom(T,tPareil2r,.45),coul:ORANGE,lueur:1}); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois sacs, A 2 kg, B 6 kg, C 4 kg */
      moulinLm11PE(c,T,{poussiere:false}); const enR=T>=r1;
      [[75,2,tDeuxQ1,'A'],[225,6,tSixQ1,'B'],[375,4,tQuatreQ1,'C']].forEach(([x,n,t,L],k)=>{ if(T<tSacQ1-.2) return;
        const lu=enR&&k===1&&T>=tB1?1:0;
        sacLm11PE(c,x,590,145,360,{lueur:lu});
        if(T>=t){ const z=enR&&k===1&&T>=tSix1r?1+.25*Math.max(0,Math.sin(Math.min(1,(T-tSix1r)/.8)*Math.PI)):zoom(T,t,.45); etiquetteME(c,kg(n),x,500,52,{z,coul:k===1&&lu?ROSE:BLEU}); }
        if(T>=mq1(L)) ecrire(c,L,x,650,62*zoom(T,mq1(L),.4),FONCE); });
      if(!enR&&T>=tLourdQ1) rondNombreE(c,'?',225,100,54,{z:zoom(T,tLourdQ1,.5),coul:ORANGE});
      if(enR&&T>=tGrand1r) etiquetteME(c,'le plus lourd',225,110,50,{z:zoom(T,tGrand1r,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=co){ /* je mets tout en grammes : 1 kg = 1 000 g ; 1 000 g > 900 g ; la balance */
      moulinLm11PE(c,T);
      if(T>=tGr3) ecrire(c,'tout en grammes',528,42,58*zoom(T,tGr3,.4),'#495057');
      ligneLm11PE(c,[[kg(1),tKg3],[` = ${G1000}`,tMille3]],528,135,84,T,FONCE);
      ligneLm11PE(c,[[G1000,tMilleB3,ROSE],[' > ',tPlus3],[G900,tNeuf3]],528,240,84,T,FONCE);
      if(T>=tSac3-.3){ const p=douxE(entreE(T,tSac3,tSac3+.8));
        balanceCal(c,528,722,.95,{penche:p,
          gauche:(c,x,y)=>{ sacLm11PE(c,x,y,190,225,{lueur:T>=tLourd3?1:0}); etiquetteME(c,kg(1),x,y-66,50,{coul:BLEU}); },
          droite:(c,x,y)=>{ sachetLm11PE(c,x,y,145,180); etiquetteME(c,G900,x,y-52,44,{coul:'#7f4f24'}); }});
        if(T>=tLourd3) etiquetteME(c,'le plus lourd',150,640,48,{z:zoom(T,tLourd3,.45),coul:ROSE}); }
      tab.maj(); return; }

    if(T>=pi){ /* le piège : 1 kg ou 900 g ? */
      moulinLm11PE(c,T);
      if(T>=tKg2-.2){ sacLm11PE(c,260,680,330,440); if(T>=tKg2) etiquetteME(c,kg(1),260,575,76,{z:zoom(T,tKg2,.45),coul:BLEU}); }
      if(T>=tOu2) ecrire(c,'ou',528,560,70*zoom(T,tOu2,.4),FONCE);
      if(T>=tNeuf2-.2){ sachetLm11PE(c,790,680,250,320); if(T>=tNeuf2) etiquetteME(c,G900,790,605,68,{z:zoom(T,tNeuf2,.45),coul:'#7f4f24'}); }
      if(T>=tNeufB2){ const z=1+.35*Math.max(0,Math.sin(Math.min(1,(T-tNeufB2)/1.2)*Math.PI)); ecrire(c,'900',790,170,130*z*zoom(T,tNeufB2,.4),ROSE); }
      if(T>=tPourtant2) rondNombreE(c,'?',528,380,62,{z:zoom(T,tPourtant2,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=mu){ /* même unité : je compare les nombres ; 5 kg > 3 kg */
      moulinLm11PE(c,T);
      if(T>=tUnite1) ecrire(c,'même unité :',528,60,62*zoom(T,tUnite1,.4),'#495057');
      if(T>=tNombres1) ecrire(c,'je compare les nombres',528,140,62*zoom(T,tNombres1,.4),'#495057');
      if(T>=tMasses1-.2){ sacLm11PE(c,270,680,370,470,{lueur:T>=tLourd1?1:0}); if(T>=tCinq1) etiquetteME(c,kg(5),270,575,80,{z:zoom(T,tCinq1,.45),coul:ROSE});
        sacLm11PE(c,800,680,310,390); if(T>=tTrois1) etiquetteME(c,kg(3),800,600,80,{z:zoom(T,tTrois1,.45),coul:BLEU}); }
      if(T>=tPlus1) ecrire(c,'>',535,480,140*zoom(T,tPlus1,.4),ORANGE);
      tab.maj(); return; }

    /* le moulin de Zoé : la fenêtre (le moulin à vent dehors), les sacs de farine, la balance */
    moulinLm11PE(c,T);
    fenetreLm11PE(c,770,70,290,260,T);
    if(T>=tSacs0-.2){ sacLm11PE(c,390,660,180,230); sacLm11PE(c,580,660,180,230); sacLm11PE(c,485,470,170,215); }
    if(T>=tComp0-.2) balanceCal(c,905,700,.62,{penche:.8,gauche:(c,x,y)=>sacLm11PE(c,x,y,120,150,{mot:''}),droite:(c,x,y)=>sachetLm11PE(c,x,y,80,110)});
    meuniereLm11PE(c,140,700,1.9,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Quel sac est'),qa('le plus lourd\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Un kilogramme'),qb('de farine,'),qb('ou un kilogramme'),qb('de plumes\u00a0:'),qb('qui est le plus lourd\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse A\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[kg(2),tqa('A'),tqa('kilogrammes')],[kg(6),tqa('B'),tqa('kilogrammes',2)],[kg(4),tqa('C'),tqa('kilogrammes',3)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B\u00a0!']],
      reponse:[ra('Même unité\u00a0:'),ra('je compare'),ra('les nombres.'),ra('Six est le plus grand.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['pareil',tqb('A'),tqb('pareil')],['la farine',tqb('B'),tqb('farine',2)],['les plumes',tqb('C'),tqb('plumes',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A\u00a0!']],
      reponse:[rb('Un kilogramme,'),rb('c\'est un kilogramme.'),rb('Le sac de plumes'),rb('est plus gros,'),rb('mais il pèse pareil\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-piege')-.3,'Le plus lourd&nbsp;:<br>1&nbsp;kg<br>ou 900&nbsp;g&nbsp;?');
  return { clips,FIN,titre:'Les sacs de la meunière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mu,pi,co,q1,r1,q2,r2,ap,f],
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
