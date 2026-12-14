/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 67 : « Les plaques de l'émailleuse » (micro ce2_figure_reconnaitre), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-figures-paysage.json.
   Sarah, émailleuse (tablier, lunettes de protection), saupoudre de l'émail sur des plaques de cuivre ; le petit four rougeoie.
   Les quatre plaques : carré, rectangle, triangle, cercle ; côtés, sommets, angles droits (petits carrés), côtés égaux (petits traits) ; le cercle, une ligne courbe.
   Q1 : 4 côtés égaux ET 4 angles droits ? A le rectangle, B le triangle, C le carré → C. Q2 : une plaque posée de travers (4 angles droits, côtés opposés égaux)
   → B un rectangle, même penché. Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp67P.
   ============================================================ */

/* Les petits traits du codage : n traits (1 ou 2) au milieu du côté A → B, perpendiculaires au côté */
function traitsGp67P(c,A,B,n,{t=26,ecart=16,coul='#e03131',lw=7,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
/* Une figure à 4 sommets codée : traits:[n0,n1,n2,n3] (côté i de pts[i] à pts[i+1]) ; carres = petits carrés d'angle droit (u) */
function coderGp67P(c,pts,{traits=[0,0,0,0],uT=1,carres=0,t=34}={}){
  traits.forEach((n,i)=>traitsGp67P(c,pts[i],pts[(i+1)%4],n,{u:uT}));
  if(carres>0) for(let i=0;i<4;i++) codeFA(c,pts[i],pts[(i+3)%4],pts[(i+1)%4],{t,u:carres}); }
/* Une étiquette sur deux lignes (fond crème, bord gris), centrée en (x, y) */
function etiquette2Gp67P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* L'atelier : mur clair, étagère, établi ; le petit four (porte ouverte qui rougeoie) en (xf, yf) */
function atelierGp67PE(c,T,{four=true,etagere=true,bas=false}={}){ c.fillStyle='#fff4e6'; c.fillRect(-100,0,1220,720);
  const yR=bas?672:560; c.fillStyle='#e9ecef'; c.fillRect(-100,yR+40,1220,120);
  if(etagere){ c.fillStyle='#8a5a2b'; c.fillRect(-60,250,420,16); }
  if(etagere) ['#1c7ed6','#e03131','#2b8a3e','#f59f00'].forEach((col,k)=>{ c.fillStyle=col; c.beginPath(); c.roundRect(-40+k*96,172,64,78,10); c.fill(); c.fillStyle='#fff'; c.fillRect(-30+k*96,188,44,14); });
  c.fillStyle='#b5835a'; c.fillRect(-100,yR,1220,30); c.fillStyle='#8a5a2b'; c.fillRect(-100,yR+30,1220,14);
  if(four){ const x=470, y=330; c.fillStyle='#495057'; c.beginPath(); c.roundRect(x,y,230,230,18); c.fill(); c.fillStyle='#343a40'; c.fillRect(x+20,y+20,190,14);
    const b=.6+.4*Math.sin(T*3); c.fillStyle=`rgb(${230+25*b|0},${90+50*b|0},20)`; c.beginPath(); c.roundRect(x+40,y+70,150,110,12); c.fill();
    c.fillStyle=`rgba(255,212,59,${.5*b})`; c.beginPath(); c.roundRect(x+60,y+90,110,70,10); c.fill();
    c.fillStyle='#868e96'; c.fillRect(x+30,y+196,170,12); } }
/* Une plaque de cuivre (rectangle arrondi) en (x, y), w × h, avec un peu d'émail bleu */
function plaqueCuivreGp67PE(c,x,y,w,h,email=0){ c.fillStyle='#d9480f'; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.fillStyle='#f08c00'; c.beginPath(); c.roundRect(x+6,y+6,w-12,h-12,6); c.fill();
  if(email>0){ c.fillStyle=`rgba(51,154,240,${.9*Math.min(1,email)})`; c.beginPath(); c.roundRect(x+12,y+12,(w-24)*Math.min(1,email),h-24,6); c.fill(); } }
/* SARAH, l'émailleuse, debout derrière l'établi : chignon, lunettes de protection, tablier gris, un petit tamis à la main */
function sarahGp67PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#7048e8'; c.beginPath(); c.roundRect(-74,-300,148,300,32); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-56,-250,112,250,16); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-44,-250); c.lineTo(-30,-300); c.moveTo(44,-250); c.lineTo(30,-300); c.stroke();
  /* le bras droit tient le tamis, il secoue un peu */
  const sec=Math.sin(T*9)*5; c.strokeStyle='#7048e8'; c.lineWidth=32; c.lineCap='round';
  c.beginPath(); c.moveTo(-64,-270); c.lineTo(-120,-190); c.lineTo(-170,-160+sec); c.stroke();
  c.beginPath(); c.moveTo(64,-270); c.lineTo(96,-180); c.lineTo(70,-110); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-172,-160+sec,18,0,7); c.arc(70,-108,18,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=6; c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(-214,-150+sec,46,16,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(51,154,240,.8)'; for(let k=0;k<7;k++){ const yy=((T*120+k*23)%70); c.beginPath(); c.arc(-240+k*8,-130+sec+yy,4,0,7); c.fill(); }
  /* la tête */
  c.fillStyle=PEAU; c.fillRect(-14,-330,28,32); c.beginPath(); c.arc(0,-372,54,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-392,56,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.arc(0,-444,28,0,7); c.fill();
  c.fillStyle='rgba(165,216,255,.65)'; c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.roundRect(-48,-392,96,38,14); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-20,-373,6,0,7); c.arc(20,-373,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-346,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['figures']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.115,'01-quatre':5.625,'02-cotes':11.945,'03-cercle':5.065,'04-question':14.165,'04b-reponse':11.915,
    '05-question':18.01,'05b-reponse':14.325,'06-appris':7.0,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-quatre':1.2,'02-cotes':1.4,'03-cercle':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,qu,co,ce,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:54px!important;min-height:88px;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSarah0=m0('Sarah'), tEmailleuse0=m0('émailleuse'), tPlaques0=m0('plaques'), tMetal0=m0('métal'), tEmail0=m0("l'émail"), tFour0=m0('four'), tFormes0=m0('formes');
  const m1=(w,k=1)=>mot('01-quatre',w,k), tPlaques1=m1('plaques'), tCarre1=m1('carré'), tRect1=m1('rectangle'), tTri1=m1('triangle'), tCercle1=m1('cercle');
  const m2=(w,k=1)=>mot('02-cotes',w,k), tTri2=m2('triangle'), tTrois2=m2('trois'), tSommets2=m2('sommets'), tCarre2=m2('carré'), tEgaux2=m2('égaux'), tDroits2=m2('droits'),
    tRect2=m2('rectangle'), tDroits2b=m2('droits',2), tOpposes2=m2('opposés');
  const m3=(w,k=1)=>mot('03-cercle',w,k), tLigne3=m3('ligne'), tCourbe3=m3('courbe'), tAucun3=m3('aucun'), tSommet3=m3('sommet');
  const mq1=(w,k=1)=>mot('04-question',w,k), tPlaqueQ1=mq1('plaque'), tDroitsQ1=mq1('droits');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tCarreR1=mr1('carré'), tEgauxR1=mr1('égaux'), tDroitsR1=mr1('droits'), tRectR1=mr1('rectangle'), tPasR1=mr1('pas'), tTousR1=mr1('tous');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPlaqueQ2=mq2('plaque'), tTraversQ2=mq2('travers'), tDroitsQ2=mq2('droits'), tOpposesQ2=mq2('opposés');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tRectR2=mr2('rectangle'), tPencheR2=mr2('penché'), tTourneR2=mr2('tourne'), tDroitR2=mr2('droit'), tLosangeR2=mr2('losange');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCotesA=mA('côtés'), tAnglesA=mA('angles'), tJamaisA=mA('jamais');
  const finTitre=tSarah0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BL='#74c0fc', OR='#ffa94d';
  /* les quatre plaques de la leçon (toute la largeur) : carré, rectangle, triangle, cercle */
  const CAR=rectPtsFA(-60,150,230,230), REC=rectPtsFA(265,165,290,200), TRI=[[600,380],[830,380],[715,150]], CER=[970,265,100];
  const dim=(c,pts)=>{ c.fillStyle='rgba(255,244,230,.6)'; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); };
  function quatre(c,T,{z=[1,1,1,1],code=false,lt={},st={},lo=0,actif=-1}={}){
    figureFA(c,CAR,{coul:'#4dabf7',trait:'#1864ab',lw:10,z:z[0]});
    figureFA(c,REC,{coul:'#69db7c',trait:'#2b8a3e',lw:10,z:z[1]});
    figureFA(c,TRI,{coul:'#ffd43b',trait:'#e67700',lw:10,z:z[2],lueurCotes:lt,lueurSommets:st});
    if(z[3]>0) cercleFA(c,...CER,{coul:'#ff8787',trait:'#a51d1d',lw:10,z:z[3],lueur:lo});
    if(code){ if(T>=tEgaux2) coderGp67P(c,CAR,{traits:[1,1,1,1],uT:entreE(T,tEgaux2,tEgaux2+.4),carres:T>=tDroits2?entreE(T,tDroits2,tDroits2+.5):0,t:32});
      if(T>=tDroits2b) coderGp67P(c,REC,{traits:T>=tOpposes2?[1,2,1,2]:[0,0,0,0],uT:T>=tOpposes2?entreE(T,tOpposes2,tOpposes2+.4):0,carres:entreE(T,tDroits2b,tDroits2b+.5),t:32}); }
    if(actif>=0){ if(actif!==0) dim(c,CAR); if(actif!==1) dim(c,REC); if(actif!==2) dim(c,TRI);
      if(actif!==3){ c.fillStyle='rgba(255,244,230,.6)'; c.beginPath(); c.arc(CER[0],CER[1],CER[2]+6,0,7); c.fill(); } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tCotesA) ecrire(c,'je regarde les côtés',500,250,72,OR);
      if(T>=tAnglesA) ecrire(c,'je regarde les angles',500,400,72,BL);
      if(T>=tJamaisA) ecrire(c,'pas la position',500,550,72,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=qu){ /* 01 à 03 : les quatre plaques, leurs côtés, leurs angles ; le cercle */
      atelierGp67PE(c,T,{four:false,etagere:false,bas:true});
      const z=T>=co?[1,1,1,1]:[zoom(T,tCarre1-.2,.4),zoom(T,tRect1-.2,.4),zoom(T,tTri1-.2,.4),zoom(T,tCercle1-.2,.4)];
      let actif=-1; if(T>=co&&T<ce) actif=T>=tRect2?1:T>=tCarre2?0:2; if(T>=ce) actif=3;
      const lt={}, st={}; if(T>=tTrois2&&T<tCarre2){ for(let i=0;i<3;i++){ lt[i]=Math.min(1,entreE(T,tTrois2+i*.2,tTrois2+i*.2+.2)); if(T>=tSommets2) st[i]=1; } }
      quatre(c,T,{z,code:T>=co,lt,st,lo:T>=ce&&T>=tLigne3?1:0,actif});
      if(T<co){ [[tCarre1,'carré',55],[tRect1,'rectangle',410],[tTri1,'triangle',715],[tCercle1,'cercle',970]].forEach(([t,s,x])=>{ if(T>=t) ecrire(c,s,x,470,58*zoom(T,t,.4),'#212529'); }); }
      if(T>=co&&T<ce){
        if(T<tCarre2&&T>=tTrois2) etiquetteME(c,T>=tSommets2?`le triangle${NBSP}: 3 côtés, 3 sommets`:`le triangle${NBSP}: 3 côtés`,510,560,56,{z:zoom(T,tTrois2,.45),coul:ORANGE});
        if(T>=tCarre2&&T<tRect2&&T>=tEgaux2){ if(T>=tDroits2) etiquette2Gp67P(c,`le carré${NBSP}: 4 côtés égaux,`,'4 angles droits',510,580,54,{coul:BLEU}); else etiquetteME(c,`le carré${NBSP}: 4 côtés égaux`,510,560,54,{z:zoom(T,tEgaux2,.45),coul:BLEU}); }
        if(T>=tRect2&&T>=tDroits2b){ if(T>=tOpposes2) etiquette2Gp67P(c,`le rectangle${NBSP}: 4 angles droits,`,'côtés opposés égaux',510,580,54,{coul:VERT}); else etiquetteME(c,`le rectangle${NBSP}: 4 angles droits`,510,560,54,{z:zoom(T,tDroits2b,.45),coul:VERT}); } }
      if(T>=ce){ if(T>=tCourbe3) etiquette2Gp67P(c,'une ligne','courbe',930,452,44,{z:zoom(T,tCourbe3,.45),coul:ROUGE});
        if(T>=tAucun3) (T>=tSommet3?etiquette2Gp67P(c,`aucun côté,`,'aucun sommet',925,592,40,{coul:ROSE,lueur:1}):etiquetteME(c,'aucun côté',925,592,40,{z:zoom(T,tAucun3,.45),coul:ROSE,lueur:1})); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, Sarah et son tamis, des plaques de cuivre, le petit four */
    atelierGp67PE(c,T);
    plaqueCuivreGp67PE(c,-20,500,150,60,T>=tEmail0?entreE(T,tEmail0,tEmail0+1.5):0); plaqueCuivreGp67PE(c,170,490,110,70,T>=tEmail0?entreE(T,tEmail0+.4,tEmail0+2):0);
    plaqueCuivreGp67PE(c,310,505,130,55,0);
    sarahGp67PE(c,890,590,1.0,{T});
    if(T>=tSarah0) etiquetteME(c,'Sarah',890,70,62,{z:zoom(T,tSarah0,.45),coul:BLEU});
    if(T>=tEmailleuse0) etiquetteME(c,'émailleuse',230,70,62,{z:zoom(T,tEmailleuse0,.45),coul:ORANGE});
    if(T>=tMetal0&&T<tFormes0) etiquetteME(c,T>=tEmail0?'du métal et de l’émail':'des plaques de métal',230,380,52,{z:zoom(T,tMetal0,.45),coul:VERT});
    if(T>=tFour0&&T<tFormes0) etiquetteME(c,'le four',585,290,52,{z:zoom(T,tFour0,.45),coul:ROUGE});
    if(T>=tFormes0){ c.fillStyle=`rgba(33,37,41,${.5*Math.min(1,entreE(T,tFormes0,tFormes0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'des formes différentes',450,320,64,{z:zoom(T,tFormes0,.45),coul:VERT}); }
    tab.maj();
  }
  /* Q1 (x < 512) : le rectangle, le triangle, le carré ; 4 côtés égaux ET 4 angles droits ? → le carré */
  const QR=rectPtsFA(-80,90,270,170), QT=[[250,270],[490,270],[370,80]], QC=rectPtsFA(85,310,200,200);
  function question1(c,T){ const enR=T>=r1;
    atelierGp67PE(c,T,{four:false,etagere:false,bas:true});
    figureFA(c,QR,{coul:'#69db7c',trait:'#2b8a3e',lw:10}); figureFA(c,QT,{coul:'#ffd43b',trait:'#e67700',lw:10,alpha:enR&&T>=tCarreR1?.35:1});
    figureFA(c,QC,{coul:'#4dabf7',trait:'#1864ab',lw:10,lueurCotes:enR&&T>=tEgauxR1&&T<tRectR1?{0:1,1:1,2:1,3:1}:{}});
    if(!enR){ if(T>=tPlaqueQ1) etiquette2Gp67P(c,'4 côtés égaux ET',`4 angles droits${NBSP}?`,205,592,50,{z:zoom(T,tPlaqueQ1,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tEgauxR1) coderGp67P(c,QC,{traits:[1,1,1,1],uT:entreE(T,tEgauxR1,tEgauxR1+.4),carres:T>=tDroitsR1?entreE(T,tDroitsR1,tDroitsR1+.5):0,t:32});
    if(T>=tRectR1) coderGp67P(c,QR,{carres:entreE(T,tRectR1,tRectR1+.5),t:30});
    if(T>=tCarreR1&&T<tRectR1) etiquetteME(c,`le carré${NBSP}: les deux`,205,600,54,{z:zoom(T,tCarreR1,.45),coul:BLEU});
    if(T>=tPasR1) etiquette2Gp67P(c,`✗ rectangle${NBSP}: côtés pas`,T>=tTousR1?'forcément tous égaux':'forcément…',215,596,44,{z:zoom(T,tPasR1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : la plaque posée de travers : 4 angles droits, côtés opposés égaux → un rectangle, même penché ; puis elle se redresse */
  function question2(c,T){ const enR=T>=r2;
    atelierGp67PE(c,T,{four:false,etagere:false,bas:true});
    const a=enR&&T>=tTourneR2?30*(1-douxE(entreE(T,tTourneR2,tDroitR2+.3))):30;
    const P=rectPtsFA(0,150,400,235,a);
    figureFA(c,P,{coul:'#69db7c',trait:'#2b8a3e',lw:11,z:zoom(T,tPlaqueQ2-.2,.45)});
    if(T>=tDroitsQ2) coderGp67P(c,P,{traits:T>=tOpposesQ2?[1,2,1,2]:[0,0,0,0],uT:T>=tOpposesQ2?entreE(T,tOpposesQ2,tOpposesQ2+.4):0,carres:entreE(T,tDroitsQ2,tDroitsQ2+.5),t:34});
    if(!enR){ if(T>=tTraversQ2) etiquetteME(c,'posée de travers',215,612,54,{z:zoom(T,tTraversQ2,.45),coul:ORANGE}); return; }
    if(T>=tRectR2&&T<tLosangeR2){ if(T>=tPencheR2) etiquette2Gp67P(c,'un rectangle,','même penché',215,598,50,{coul:VERT,lueur:1}); else etiquetteME(c,'un rectangle',215,612,54,{z:zoom(T,tRectR2,.45),coul:VERT,lueur:1}); }
    if(T>=tLosangeR2) etiquette2Gp67P(c,`✗ losange${NBSP}:`,'4 côtés égaux',215,598,50,{z:zoom(T,tLosangeR2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Quelle plaque a'),qa('quatre côtés égaux'),qa(`et quatre angles droits${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Cette plaque, posée'),qb('de travers, a quatre'),qb('angles droits et ses'),qb('côtés opposés égaux.'),qb(`Qu'est-ce que c'est${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le rectangle',tqa('A'),tqa('rectangle')],['le triangle',tqa('B'),tqa('triangle')],['le carré',tqa('C'),tqa('carré')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('le carré',[mr1('Le'),tCarreR1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['un losange',tqb('A'),tqb('losange')],['un rectangle',tqb('B'),tqb('rectangle')],['un triangle',tqb('C'),tqb('triangle')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('un rectangle',[mr2('un'),tRectR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCercle1+.8,'Carré, rectangle,<br>triangle, cercle');
  return { clips,FIN,titre:"Les plaques de l'émailleuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,qu,co,ce,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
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
