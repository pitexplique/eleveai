/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 05 : « Le camion de la chauffeuse routière »
   (micro ce2_entier_encadrer), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-encadrer-paysage.json.
   Sonia, chauffeuse routière ; son compteur : 3 468 km. Entre 3 000 et 4 000 (milliers), 3 400 et 3 500 (centaines), 3 460 et 3 470 (dizaines).
   Q1 : 6 725 km, entre quels milliers : A 6 000 et 7 000, B 6 700 et 6 800, C 7 000 et 8 000 → A.
   Q2 : 1 382 km, entre quelles centaines : A 1 000 et 2 000, B 1 300 et 1 400, C 1 380 et 1 390 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na05P).
   ============================================================ */

/* Le CAMION : cabine rouge, remorque bleue ; (x, yBas) = le milieu du bas ; w = la longueur ; tete = Sonia dans la cabine ; T fait tourner les roues */
function camionNa05P(c,x,yBas,w,{T=0,tete=false,z=1,roule=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), s=w/600; c.save(); c.translate(x,yBas); c.scale(k*s,k*s);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-300,-260,400,210,10); c.fill(); c.fillStyle='#1971c2'; c.fillRect(-300,-110,400,14);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(110,-50); c.lineTo(110,-230); c.lineTo(230,-230); c.lineTo(290,-150); c.lineTo(300,-50); c.closePath(); c.fill();
  c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(150,-210); c.lineTo(222,-210); c.lineTo(270,-150); c.lineTo(150,-150); c.closePath(); c.fill();
  if(tete){ c.fillStyle='#a0663a'; c.beginPath(); c.arc(195,-172,22,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(195,-182,23,Math.PI,0); c.fill(); c.fillRect(172,-182,10,30);
    c.beginPath(); c.arc(203,-174,3.5,0,7); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(-310,-56,620,16);
  for(const rx of [-230,-150,200]){ c.fillStyle='#212529'; c.beginPath(); c.arc(rx,-30,38,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(rx,-30,16,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=5; const a=-roule*T*5; c.beginPath(); c.moveTo(rx+Math.cos(a)*16,-30+Math.sin(a)*16); c.lineTo(rx-Math.cos(a)*16,-30-Math.sin(a)*16); c.stroke(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(292,-80,10,0,7); c.fill();
  c.restore(); }
/* Un compteur kilométrique : (x, y) = le centre, w ; txt = le nombre */
function compteurNa05P(c,x,y,w,txt,{z=1,tz=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w/2,-w*.3,w,w*.6,w*.08); c.fill();
  c.fillStyle='#000'; c.beginPath(); c.roundRect(-w*.43,-w*.17,w*.86,w*.34,10); c.fill();
  if(txt&&tz>0) ecrire(c,txt,0,2,w*.2*tz,'#8ce99a');
  ecrire(c,'km',w*.38,w*.23,w*.07,'#adb5bd'); c.restore(); }
/* La FRISE : de a à b (textes), entre x1 et x2, à la hauteur y ; pos (0 → 1) = où se pose le petit camion ; lab = son nombre ;
   ta, tb = instants des deux bornes ; tc = instant du camion ; la, lb = lueurs des bornes */
function friseNa05P(c,T,x1,x2,y,a,b,{ta=0,tb=0,tc=0,pos=.5,lab='',la=0,lb=0,taille=80,tl=66,cw=300}={}){ c.save();
  c.strokeStyle='#343a40'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x1-30,y); c.lineTo(x2+30,y); c.stroke();
  for(const [x,txt,t,l] of [[x1,a,ta,la],[x2,b,tb,lb]]){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(x,y-36); c.lineTo(x,y+36); c.stroke();
    if(T>=t){ if(l>0) etiquetteME(c,txt,x,y+40+taille*.75,taille,{z:zoom(T,t,.45),coul:'#212529',lueur:l}); else ecrire(c,txt,x,y+40+taille*.75,taille*zoom(T,t,.4),'#212529'); } }
  if(T>=tc){ const xc=x1+(x2-x1)*pos*entreE(T,tc,tc+.8); camionNa05P(c,xc,y-18,cw,{T,roule:T<tc+.8?1:0});
    c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(xc,y-16); c.lineTo(xc,y+26); c.stroke();
    if(lab&&T>=tc+.8) etiquetteME(c,lab,xc,y-cw*.5-95,tl,{z:zoom(T,tc+.8,.45),coul:'#e67700'}); }
  c.restore(); }
/* La route et le paysage */
function routeNa05P(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(-120,420); c.quadraticCurveTo(500,330,1180,410); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill();
  c.fillStyle='#868e96'; c.fillRect(-120,560,1300,110); c.fillStyle='#fff'; for(let x=-100;x<1180;x+=140) c.fillRect(x,610,80,10); }
function fondClairNa05P(c){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); }

FILMS['encadrer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.015,'01-milliers':8.435,'02-centaines':7.81,'03-dizaines':7.405,'04-question':19.61,'04b-reponse':10.45,
    '05-question':21.04,'05b-reponse':11.72,'06-appris':10.775,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-milliers':1.2,'02-centaines':1.2,'03-dizaines':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mi,ce,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSonia0=m0('Sonia'), tChauff0=m0('chauffeuse'), tCamion0=m0('camion'), tCompteur0=m0('compteur'), tTrois0=m0('trois');
  const m1=(w,n=1)=>mot('01-milliers',w,n), tPlus1=m1('plus'), tTrois1=m1('trois'), tMoins1=m1('moins'), tQuatre1=m1('quatre'), tTrois1b=m1('Trois',2), tEntre1=m1('entre');
  const m2=(w,n=1)=>mot('02-centaines',w,n), tCent2=m2('centaines'), tTrois2=m2('trois'), tSuiv2=m2('suivante'), tTrois2b=m2('trois',2);
  const m3=(w,n=1)=>mot('03-dizaines',w,n), tDiz3=m3('dizaines'), tTrois3=m3('Trois'), tTrois3b=m3('trois',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCompteurQ=mq1('compteur'), tSixQ=mq1('six'), tMilliersQ=mq1('milliers');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tPlus1r=mr1('plus'), tMoins1r=mr1('moins'), tCent1r=mr1('centaines');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMoisQ2=mq2('mois-ci'), tMilleQ2=mq2('mille'), tCentQ2=mq2('centaines');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tMille2=mr2('mille'), tMille2b=mr2('mille',2), tMil2=mr2('milliers'), tDiz2=mr2('dizaines');
  const mA=(w,n=1)=>mot('06-appris',w,n), tEncA=mA('Encadrer'), tDessousA=mA('dessous'), tDessusA=mA('au-dessus'), tRangA=mA('demandé'), tMilA=mA('milliers'), tCenA=mA('centaines'), tDizA=mA('dizaines');
  const finTitre=tSonia0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const lu=(T,a,b)=>T>=a&&T<b?1:0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,tt=52,al='left')=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,al); };
      L(tEncA,`encadrer${NBSP}:`,90,150,CRAIE.jaune,54);
      L(tDessousA,N('3 000')+' < '+N('3 468')+' < '+N('4 000'),150,255,CRAIE.blanc,60);
      L(tDessusA,N('3 400')+' < '+N('3 468')+' < '+N('3 500'),150,350,CRAIE.blanc,60);
      L(tRangA,`je regarde le rang demandé${NBSP}:`,90,480,CRAIE.blanc,54);
      L(tMilA,'milliers,',150,580,CRAIE.r3,54); L(tCenA,'centaines,',420,580,CRAIE.r2,54); L(tDizA,'ou dizaines',720,580,CRAIE.r1,54);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le carnet, 1 382 km ce mois-ci ; réponse : la frise de 1 300 à 1 400 */
      fondClairNa05P(c); const rep=T>=r2;
      if(!rep){ c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-10,110,460,360); c.fillStyle='#fffdf3'; c.fillRect(-20,100,460,360);
        c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(let y=180;y<450;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(420,y); c.stroke(); }
        if(T>=tMoisQ2) ecrire(c,`ce mois-ci${NBSP}:`,210,175,50*zoom(T,tMoisQ2,.4),BLEU);
        if(T>=tMilleQ2) ecrire(c,N('1 382 km'),210,320,96*zoom(T,tMilleQ2,.4),'#212529');
        if(T>=tCentQ2){ etiquetteME(c,'entre quelles',215,546,54,{z:zoom(T,tCentQ2,.45),coul:ROSE,lueur:1}); etiquetteME(c,`centaines${NBSP}?`,215,642,54,{z:zoom(T,tCentQ2,.45),coul:ROSE,lueur:1}); }
        tab.maj(); return; }
      friseNa05P(c,T,25,405,340,N('1 300'),N('1 400'),{ta:tMille2,tb:tMille2b,tc:r2+.3,pos:.82,lab:N('1 382'),la:lu(T,tMille2,tMille2b),lb:lu(T,tMille2b,tMille2b+1),taille:64,tl:62,cw:220});
      if(T>=tMil2) etiquetteME(c,`A${NBSP}: des milliers`,215,548,50,{z:zoom(T,tMil2,.45),coul:'#868e96'});
      if(T>=tDiz2) etiquetteME(c,`C${NBSP}: des dizaines`,215,640,50,{z:zoom(T,tDiz2,.45),coul:'#868e96'});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le compteur d'un autre camion, 6 725 km ; réponse : la frise de 6 000 à 7 000 */
      routeNa05P(c); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-120,0,1300,720); const rep=T>=r1;
      if(!rep){ camionNa05P(c,215,640,440,{T,z:zoom(T,tCompteurQ-.3,.4)});
        compteurNa05P(c,215,275,430,T>=tSixQ?N('6 725'):'',{z:zoom(T,tCompteurQ,.4),tz:zoom(T,tSixQ,.4)});
        if(T>=tMilliersQ){ etiquetteME(c,`entre quels milliers${NBSP}?`,215,55,48,{z:zoom(T,tMilliersQ,.45),coul:ROSE,lueur:1}); }
        tab.maj(); return; }
      friseNa05P(c,T,25,405,340,N('6 000'),N('7 000'),{ta:r1,tb:r1,tc:r1+.3,pos:.725,lab:N('6 725'),la:lu(T,tPlus1r,tMoins1r),lb:lu(T,tMoins1r,tCent1r),taille:64,tl:62,cw:220});
      if(T>=tCent1r) etiquetteME(c,`B${NBSP}: des centaines`,215,600,52,{z:zoom(T,tCent1r,.45),coul:'#868e96'});
      tab.maj(); return; }

    if(T>=ce){ /* 02-03 : la frise zoome, 3 400 et 3 500, puis 3 460 et 3 470 */
      fondClairNa05P(c);
      if(T<di){ friseNa05P(c,T,60,960,400,N('3 400'),N('3 500'),{ta:tTrois2,tb:tTrois2b,tc:ce,pos:.68,lab:N('3 468'),lb:lu(T,tSuiv2,tSuiv2+2)});
        if(T>=tCent2) etiquetteME(c,`entre quelles centaines${NBSP}?`,510,50,54,{z:zoom(T,tCent2,.45),coul:ROSE});
        if(T>=tSuiv2) etiquetteME(c,'la centaine suivante',760,640,54,{z:zoom(T,tSuiv2,.45),coul:VERT}); }
      else { friseNa05P(c,T,60,960,400,N('3 460'),N('3 470'),{ta:tTrois3,tb:tTrois3b,tc:di,pos:.8,lab:N('3 468')});
        if(T>=tDiz3) etiquetteME(c,`entre quelles dizaines${NBSP}?`,510,50,54,{z:zoom(T,tDiz3,.45),coul:ROSE}); }
      tab.maj(); return; }

    if(T>=mi){ /* 01 : plus que 3 000, moins que 4 000 */
      fondClairNa05P(c);
      friseNa05P(c,T,60,960,400,N('3 000'),N('4 000'),{ta:tTrois1,tb:tQuatre1,tc:tTrois1b,pos:.468,lab:N('3 468'),la:lu(T,tPlus1,tMoins1),lb:lu(T,tMoins1,tTrois1b)});
      if(T>=tEntre1){ etiquetteME(c,N('3 000')+' < '+N('3 468')+' < '+N('4 000'),510,630,64,{z:zoom(T,tEntre1,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : la route ; Sonia au volant de son gros camion ; son compteur */
    routeNa05P(c);
    camionNa05P(c,560,640,640,{T,tete:true,roule:T<tCompteur0?1:0});
    if(T>=tSonia0) etiquetteME(c,'Sonia',150,120,56,{z:zoom(T,tSonia0,.45),coul:BLEU});
    if(T>=tChauff0) etiquetteME(c,'chauffeuse routière',260,210,44,{z:zoom(T,tChauff0,.45),coul:VERT});
    if(T>=tCompteur0) compteurNa05P(c,850,150,380,T>=tTrois0?N('3 468'):'',{z:zoom(T,tCompteur0,.4),tz:zoom(T,tTrois0,.4)});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Entre'); const phrase1=[qa(`Entre quels milliers${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Entre'); const phrase2=[qb(`Entre quelles centaines${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  ra.saute(5); rb.jusque('Le');
  /* deux morceaux sur UNE ligne de la carte (pas de nombre seul sur sa ligne) */
  const lie05=(a,b)=>[a[0],b[1],a[2]+' '+b[2],a[3].concat(b[3])];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[N('6 000')+' et '+N('7 000'),tqa('A'),tqa('mille',3)],[N('6 700')+' et '+N('6 800'),tqa('B'),tqa('cents',2)],[N('7 000')+' et '+N('8 000'),tqa('C'),tqa('mille',7)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[lie05(ra(`c'est plus que`),phraseE(N('6 000,'),[mr1('six',2)])),lie05(ra.saute(2)&&ra('et moins que'),phraseE(N('7 000.'),[mr1('sept',2)])),ra.saute(2)&&ra('Le choix B,'),ra('ce sont des centaines${NBSP}!'.replace('${NBSP}',NBSP))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[N('1 000')+' et '+N('2 000'),tqb('A'),tqb('mille',3)],[N('1 300')+' et '+N('1 400'),tqb('B'),tqb('cents',2)],[N('1 380')+' et '+N('1 390'),tqb('C'),tqb('quatre-vingt-dix')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[phraseE(N('1 300')+' et '+N('1 400.'),[tMille2,mr2('et'),tMille2b]),rb('Le choix A,'),rb('ce sont des milliers${NBSP};'.replace('${NBSP}',NBSP)),rb('le choix C,'),rb('des dizaines.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-milliers')-.2,'Encadrer<br>un nombre');
  return { clips,FIN,titre:'Le camion de la chauffeuse routière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mi,ce,di,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tEntre1&&T<ce)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
