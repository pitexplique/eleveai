/* ============================================================
   Série Durées 6e — SHORT 03 : 1,5 HEURE DE CONSOLE. Outils : films/6e-commun.js + 6e-duree.js (+ 6e-algebre.js).
   Maman a dit : 1,5 h de console. Je commence à 14 h ; « 1,5 h, c'est 1 h 50 » → j'arrête à 15 h 50 ! Mais après la virgule,
   ce ne sont pas des minutes : 0,5 h = la MOITIÉ du cadran (30 min). Question → C (1 h 30). Ouf : il est 15 h 50,
   Maman est là, la console est confisquée 1,5 semaine. Commentaire : un film de 2,25 h.
   ⚠ duFusionnerDecimaux() d'abord : les numéros de marques se comptent après la fusion (« 1,5 » = une marque).
   Compte à rebours 8 s. Rien d'important sous y ≈ 600 entre x 290 et 760 (Ti Margo).
   ============================================================ */
/* Une manette de console : centre (x, y), largeur w */
function sdManette(c,x,y,w){ const h=w*.5; c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2+h/2,y-h/2); c.lineTo(x+w/2-h/2,y-h/2);
  c.arc(x+w/2-h/2,y,h/2,-Math.PI/2,Math.PI*.6); c.lineTo(x-w/2+h/2+20,y+h*.2); c.arc(x-w/2+h/2,y,h/2,Math.PI*.4,Math.PI*1.5); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(x-w*.32,y-8,w*.16,16); c.fillRect(x-w*.24-8,y-w*.08,16,w*.16);
  for(const [dx,dy,co] of [[.26,-.08,'#fa5252'],[.34,0,'#40c057'],[.26,.08,'#4dabf7'],[.18,0,'#fcc419']]){ c.fillStyle=co; c.beginPath(); c.arc(x+w*dx,y+w*dy,w*.035,0,7); c.fill(); } }
/* Un écran de télé : coin haut gauche (x, y), w × h ; le jeu dessus */
function sdTele(c,x,y,w,h,T){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.fillStyle='#1864ab'; c.fillRect(x+12,y+12,w-24,h-24);
  c.fillStyle='#8ce99a'; c.fillRect(x+12,y+h-50,w-24,38); c.fillStyle='#ffd43b'; const bx=x+40+((T*120)%(w-110)); c.beginPath(); c.arc(bx,y+h-70,18,0,7); c.fill();
  c.fillStyle='#495057'; c.fillRect(x+w/2-12,y+h,24,26); c.fillRect(x+w/2-60,y+h+22,120,10); }

FILMS['decimale']=function(outils){
  duFusionnerDecimaux();   /* ⚠ AVANT voixDe : « 1,5 » dit en trois mots = une seule marque */
  const DUR={'00-accroche':13.875,'01-virgule':8.785,'02-question':13.715,'02b-reponse':8.48,'03-ouf':8.565,'04-commentaire':8.65,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-virgule':.5,'02-question':8.4,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl(); duInsecables();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-virgule',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=fin('02b-reponse')+.4, tB=mr(1);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un film de 2,25 h */
      duEcran(c,'2,25 h',300,170,90,{z:alAp(T,com+.1,.4)}); ecrire(c,'un film',300,60,52*alAp(T,com+.1,.4),DU_BLANC);
      if(T>=m4(7)) etiqCraie(c,'? h ? min',300,360,66*alZ(T,m4(7)),DU_DUREE);
      duHorloge(c,790,260,170,0,0,{secteur:[0,15,DU_OK,alAp(T,m4(7),.8)],aiguilles:false,parts:4,z:alAp(T,com+.1,.4)});
      tab.maj(); return; }
    if(T>=ouf){ /* 15 h 50 : Maman est là ; la console confisquée */
      duHorloge(c,200,230,160,15,50,{z:alAp(T,ouf+.1,.4)});
      if(T>=m3(2)) etiqCraie(c,'15 h 50',200,440,60*alZ(T,m3(2)),DU_FAUX);
      if(T>=m3(5)) duPerso(c,680,640,1.05,{peau:'#c68e5a',cheveux:'#3b2412',coiffure:'long',haut:'#e64980',bas:'#343a40',T,bras:'leve'});
      if(T>=m3(8)){ sdManette(c,880,330,190); if(T>=m3(12)) etiqCraie(c,'confisquée !',885,440,40*alZ(T,m3(12)),DU_FAUX); }
      tab.maj(); return; }
    if(T>=finR) { tab.maj(); return; }
    if(T<q){ /* la console, l'horloge à 14 h ; « 1,5 h = 1 h 50 » … puis la moitié du cadran */
      const enV=T>=reg, ap=alAp(T,finTitre,.5);
      sdTele(c,40,330,300,200,T); sdManette(c,190,600,150);
      if(T>=m0(3)) etiqCraie(c,'Maman : 1,5 h, pas plus',540,60,50*alZ(T,m0(3)),DU_DUREE);
      duHorloge(c,760,290,170,14,0,{z:ap,secteur:enV?[0,30,DU_OK,alAp(T,m1(10),.8)]:null});
      if(T>=m0(12)&&!enV) ecrire(c,'début : 14 h',760,500,50*alZ(T,m0(12)),DU_BLANC);
      if(T>=m0(14)){ if(enV) alTexteBarre(c,T,m1(7),'1,5 h = 1 h 50',300,170,58,DU_BLANC); else ecrire(c,'1,5 h = 1 h 50 ?',300,170,58*alZ(T,m0(14)),DU_BLANC); }
      if(T>=m0(23)&&!enV) etiqCraie(c,'j’arrête à 15 h 50 !',305,260,46*alZ(T,m0(23)),DU_M);
      if(enV&&T>=m1(10)){ etiqCraie(c,'0,5 h = la moitié',760,520,48*alZ(T,m1(10)),DU_OK); }
      if(enV&&T>=m1(3)) ecrire(c,T>=m1(7)?'pas des minutes !':'après la virgule…',300,260,46*alZ(T,T>=m1(7)?m1(7):m1(3)),T>=m1(7)?DU_FAUX:DU_DUREE);
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-virgule'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Maman a dit :'),duPh(a0,'1,5 h de console, pas plus.')),
    ...suiteDe(reg,60,62,[duPh(a0,'Je commence à 14 h.')],[duPh(a0,'1,5 h, c’est 1 h 50.')],[duPh(a0,'Donc j’arrête à 15 h 50 !')]),
    ...suiteDe(q,60,62,[a1('Hmm… Après la virgule,'),a1('ce ne sont pas des minutes.')],[duPh(a1,'0,5 h, c’est la moitié'),a1('d’une heure.')])
  ];
  qd('Question !');
  const phraseQ=[duPh(qd,'Combien dure 1,5 h ?')];
  const tq=k=>mq(k)-q;
  const choix=[['1 h 50',tq(5),tq(6)],['1 h 5',tq(9),tq(10)],['1 h 30',tq(13),tq(14)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('0,5'); const rep=[duPh(dr,'0,5 h, c’est 30 min.'),duPh(dr,'Je devais arrêter à 15 h 30.')];
  groupes.push(
    ...suiteDe(com,60,62,[duPh(a3,'Il est 15 h 50.'),a3('Maman est là.')],[a3('Et ma console est confisquée'),duPh(a3,'pendant 1,5 semaine !')]),
    ...suiteDe(f,60,60,[duPh(a4,'À toi : un film dure 2,25 h.')],[a4('Combien d’heures et de minutes ?')],[a4('Réponds en commentaire !')]));

  poserMiniature(outils,acc+1,'1,5 h de console…<br>1 h 50 ?'+PARI,ardoiseMini([['1,5 h'],['= 1 h 50 ?','#ff8787']]));
  alSansVide(groupes);
  return { clips,FIN,titre:'1,5 heure de console',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg){ T<m0(23)?g.montre():g.fier(); }
      else if(T<q) g.reflechit();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com) g.oups();
      else if(T<f){ T<m4(12)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
