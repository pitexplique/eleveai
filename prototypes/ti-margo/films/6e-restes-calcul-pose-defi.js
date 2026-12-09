/* ============================================================
   « 6e fin » lot 6 — SHORT 02 : LES MINIBUS DU TOURNOI (entier_calcul_pose_defi), ceinture blanche, 09/12/2026.
   Outils : films/6e-commun.js + 6e-algebre.js + 6e-restes.js. Voix : manim/voix/6e-calcul-pose-defi-short.json.
   50 joueurs, 8 places par minibus : Ti Margo pose 50 ÷ 8 = 6, reste 2, et réserve 6 minibus. Le jour du départ : 6 minibus
   pleins (48 places), 2 joueurs sur le trottoir. Question → A (7 minibus). Réponse : un minibus de plus pour le reste.
   Commentaire : 75 supporters, 4 places par voiture. Ti Margo couvre le bas gauche (x 150 → 500, y > 600).
   ============================================================ */
FILMS['calcul-pose-defi']=function(outils){
  const DUR={'00-accroche':14.605,'01-rater':8.45,'02-question':14.125,'02b-reponse':10.4,'03-ouf':5.7,'04-commentaire':11.115,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  /* Les minibus en petit : 2 rangées (4 puis 3), w 190 */
  const MW=230, posBus=i=>[20+(i%4)*245,i<4?170:330];

  /* Une voiture (4 places) vue de côté : (x, yBas) = bas gauche, w */
  function voiture(c,x,yBas,w,coul='#4dabf7'){ const h=w*.32, y=yBas-w*.1-h; c.fillStyle=coul; c.strokeStyle='#0b3d7a'; c.lineWidth=4;
    c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+w*.2,y); c.lineTo(x+w*.32,y-h*.75); c.lineTo(x+w*.72,y-h*.75); c.lineTo(x+w*.86,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.fillRect(x+w*.33,y-h*.62,w*.17,h*.55); c.fillRect(x+w*.54,y-h*.62,w*.17,h*.55);
    for(const fr of [.22,.78]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*fr,yBas-w*.1,w*.09,0,7); c.fill(); } }
  /* La division posée de Ti Margo : 50 ÷ 8 = 6, reste 2 */
  function division(c,T,y0){
    rsColonnes(c,T,{xd:640,y:y0,cw:56,rh:72,taille:66,lignes:[{s:'50',t:m0(16)},{s:'48',signe:'−',t:m0(20)},{s:'2',t:m0(21),coul:AL_ECART}],barres:[{apres:1,t:m0(20),de:1}]});
    rsPotence(c,T,{xv:685,y:y0,rh:72,taille:66,diviseur:'8',quotient:[[m0(20),'6']],nb:3,larg:150,u:alAp(T,m0(16),.4),tDiv:m0(19)});
    if(T>=m0(21)) ecrire(c,'reste 2',900,y0+144,50*alZ(T,m0(21)),AL_ECART); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : 75 supporters, 4 places par voiture */
      for(let i=0;i<15;i++){ const ti=com+.3+i*.05; if(T>=ti) rsJoueur(c,60+(i%5)*72,i<5?150:i<10?280:410,.8,{maillot:['#e03131','#fab005','#1c7ed6'][i%3]}); }
      if(T>=com+1.1) ecrire(c,'…',400,370,60,AL_BLANC);
      if(T>=m4(2)) ecrire(c,'75 supporters',240,480,50*alZ(T,m4(2)),JA);
      if(T>=m4(5)){ c.globalAlpha=alAp(T,m4(5),.4); voiture(c,560,330,400); c.globalAlpha=1; }
      if(T>=m4(7)) ecrire(c,'4 places',760,400,50*alZ(T,m4(7)),AL_BLANC);
      if(T>=m4(11)) etiqCraie(c,'combien de voitures ?',650,530,54*alZ(T,m4(11)),OK);
      tab.maj(); return; }
    if(T>=finTitre&&T<reg){ /* le minibus de 8 places ; la division posée 50 ÷ 8 */
      c.globalAlpha=alAp(T,finTitre,.5); rsMinibus(c,60,260,360,{occ:0}); c.globalAlpha=1;
      if(T>=m0(12)) etiqCraie(c,'8 places',240,300,48*alZ(T,m0(12)),JA);
      if(T>=finTitre) ecrire(c,'50 joueurs',800,110,54*alZ(T,finTitre),AL_BLANC);
      division(c,T,250);
      if(T>=m0(23)) etiqCraie(c,'je réserve 6 minibus !',620,560,52*alZ(T,m0(23)),JA); }
    if(T>=reg&&T<q){ /* le départ : 6 minibus pleins, 2 joueurs sur le trottoir */
      for(let i=0;i<6;i++){ const [x,y]=posBus(i), ti=reg+.2+i*.12; if(T>=ti) rsMinibus(c,x,y,MW,{occ:8,num:String(i+1),alpha:alAp(T,ti,.3)}); }
      c.fillStyle='#868e96'; c.fillRect(760,330,290,22);
      if(T>=m1(8)) for(let i=0;i<2;i++) rsJoueur(c,790+i*120,330,1.15,{maillot:'#e03131',peau:i?'#8d5524':'#f1c27d'});
      if(T>=m1(4)) rsLigne(c,T,[{s:'6 minibus',t:m1(4)},{s:':',t:m1(6)},{s:'48 places',t:m1(6)}],528,450,56);
      if(T>=m1(8)) ecrire(c,'2 joueurs sur le trottoir !',528,550,52*alZ(T,m1(8)),RO); }
    if(T>=finR&&T<com){ /* réponse et ouf : un minibus de plus, 7 minibus */
      const dx=T>=ouf?Math.max(0,T-ouf-1)*90:0;
      for(let i=0;i<7;i++){ const [x,y]=posBus(i); rsMinibus(c,x+dx,y,MW,{occ:i<6?8:(T>=mr(16)?2:0),num:dx>0?'':String(i+1),coul:i<6?'#fab005':'#69db7c'}); }
      if(T<mr(16)) for(let i=0;i<2;i++) rsJoueur(c,780+i*110,330,1.1,{maillot:'#e03131',peau:i?'#8d5524':'#f1c27d'});
      if(T<ouf){ rsLigne(c,T,[{s:'il reste 2',t:mr(7),coul:AL_ECART},{s:'→',t:mr(11)},{s:'+ 1 minibus',t:mr(13),coul:OK}],528,450,56);
        if(T>=mr(17)) etiqCraie(c,'7 minibus',528,550,60*alZ(T,mr(17)),OK); }
      else { etiqCraie(c,'7 minibus',528,450,60,OK); if(T>=m3(2)) ecrire(c,'tout le monde à bord !',528,550,52*alZ(T,m3(2)),JA); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon club de basket part au tournoi :'),a0('50 joueurs.')),
    ...suiteDe(reg,60,62,[a0('Un minibus a 8 places.')],[alPh(a0,'Je calcule : 50 ÷ 8,'),a0('6, reste 2.')],[a0('Je réserve 6 minibus !')]),
    ...suiteDe(q,60,62,[a1('Le jour du départ…')],[a1('6 minibus, 48 places.')],[a1('2 joueurs restent sur le trottoir !')])];
  qd('Question !');
  const phraseQ=[qd('Combien de minibus'),qd('fallait-il réserver ?')];
  const tq=k=>mq(k)-q;
  const choix=[['7 minibus',tq(6),tq(7)],['6 minibus',tq(9),tq(10)],['8 minibus',tq(12),tq(13)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('6'); const rep=[dr('6 minibus emmènent'),dr('48 joueurs.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Il en reste 2 :'),dr('il faut un minibus de plus.')],[dr('7 minibus.')]),
    ...suiteDe(com,60,62,[a3('7 minibus, et tout le monde est à bord.')],[a3('En route pour le tournoi !')]),
    ...suiteDe(f,60,60,[a4('À toi : 75 supporters partent en voiture,')],[a4('4 places par voiture.')],[a4('Combien de voitures faut-il ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['50 ÷ 8'],['6 reste 2','#ff922b']]);
  poserMiniature(outils,acc+1,'50 joueurs,<br>6 minibus ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Les minibus du tournoi',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg){ T<m0(23)?g.montre():g.fier(); }
      else if(T<q){ T<m1(8)?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(15)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
