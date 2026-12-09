/* ============================================================
   Série Durées 6e — SHORT 04 : LE CAR DÉJÀ PARTI. Outils : films/6e-commun.js + 6e-duree.js (+ 6e-algebre.js).
   Je suis à l'arrêt à 15 h 40. Le tableau : un car à 15 h 35, puis un à 16 h 05. J'attends celui de 15 h 35… mais 15 h 35,
   c'est AVANT 15 h 40 : il est déjà parti (on le voit filer). Question → A (25 min). Réponse sur la frise : 15 h 40 → 16 h
   (+ 20 min) → 16 h 05 (+ 5 min). Ouf : 25 min d'attente, le goûter mangé, et celui du chauffeur.
   Commentaire : 11 h 50, le prochain car à 12 h 15. Compte à rebours 8 s. Rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
/* Le car jaune vu de côté (même dessin que la paysage probleme) : (x, yBas), s (1 → 400 px) */
function spCar(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#fcc419'; c.strokeStyle='#a06c00'; c.lineWidth=5; c.beginPath(); c.roundRect(-200,-190,400,160,22); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; for(let i=0;i<5;i++){ c.beginPath(); c.roundRect(-180+i*68,-170,54,56,8); c.fill(); } c.beginPath(); c.roundRect(162,-170,30,90,6); c.fill();
  c.fillStyle='#212529'; c.fillRect(-200,-96,400,12);
  for(const wx of [-120,120]){ c.fillStyle='#212529'; c.beginPath(); c.arc(wx,-30,34,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,-30,14,0,7); c.fill(); }
  c.restore(); }
/* Le panneau de l'arrêt avec ses horaires : (x, yBas) = le pied ; lignes = [[texte, couleur, instant]] */
function spPanneau(c,T,x,yBas,lignes){ c.fillStyle='#868e96'; c.fillRect(x-7,yBas-420,14,420);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(x-110,yBas-500,220,74,12); c.fill(); ecrire(c,'ARRÊT',x,yBas-462,44,'#f8f9fa');
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-130,yBas-420,260,60+lignes.length*76,10); c.fill(); c.fillStyle='#fcc419'; c.fillRect(x-130,yBas-420,260,50);
  ecrire(c,'Horaires',x,yBas-394,36,'#212529');
  lignes.forEach(([s,co,t],i)=>{ if(T>=t) ecrire(c,s,x,yBas-320+i*76,52*alZ(T,t),co); }); }
/* Un sandwich (le goûter) : centre (x, y), largeur w ; mangé à u (0 → 1) */
function spGouter(c,x,y,w,u=0){ const W=w*(1-.8*u); c.fillStyle='#e8a33d'; c.beginPath(); c.roundRect(x-w/2,y-26,W,22,10); c.fill(); c.fillStyle='#69db7c'; c.fillRect(x-w/2,y-6,W,10);
  c.fillStyle='#ff8787'; c.fillRect(x-w/2,y+4,W,8); c.fillStyle='#e8a33d'; c.beginPath(); c.roundRect(x-w/2,y+12,W,20,10); c.fill(); }

FILMS['probleme']=function(outils){
  const DUR={'00-accroche':13.265,'01-erreur':8.5,'02-question':15.47,'02b-reponse':10.165,'03-ouf':7.9,'04-commentaire':10.83,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-erreur':.5,'02-question':8.4,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl(); duInsecables();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-erreur',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(8)-.08, finR=mr(11)-.08, tB=mr(1);
  const FY=330, J=[140,610,910];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : 11 h 50, le prochain car à 12 h 15 */
      duEcran(c,'11 h 50',290,150,80,{z:alAp(T,com+.1,.4)}); ecrire(c,'il est',290,50,48*alAp(T,com+.1,.4),DU_BLANC);
      if(T>=m4(7)) etiqCraie(c,'prochain car : 12 h 15',420,330,54*alZ(T,m4(7)),DU_H);
      if(T>=m4(15)) etiqCraie(c,'attente : ? min',420,460,60*alZ(T,m4(15)),DU_DUREE);
      tab.maj(); return; }
    if(T>=finR){ /* la frise de la réponse : + 20 min, + 5 min = 25 min ; puis le goûter */
      const enOuf=T>=ouf;
      duFrise(c,T,{x1:10,x2:1020,y:FY,u:enOuf?1:alAp(T,finR,.5),taille:56,tailleB:54,
        jalons:[{x:J[0],txt:'15 h 40',t:enOuf?null:finR},{x:J[1],txt:'16 h',t:enOuf?null:finR+.3},{x:J[2],txt:'16 h 05',t:enOuf?null:mr(12)}],
        bonds:[{a:J[0],b:J[1],h:90,t:enOuf?-1:finR+.4,tt:enOuf?-1:finR+.9,txt:'+ 20 min'},{a:J[1],b:J[2],h:70,t:enOuf?-1:mr(12),tt:enOuf?-1:mr(12)+.5,txt:'+ 5 min'}]});
      if(T>=mr(14)) etiqCraie(c,'en tout : 25 min',520,560,60*(enOuf?1:alZ(T,mr(14))),DU_OK);
      if(enOuf){ c.fillStyle='rgba(31,59,44,.92)'; c.fillRect(0,30,1056,140);
        if(T>=m3(3)){ spGouter(c,260,72,180,alAp(T,m3(8),1.5)); ecrire(c,'mon goûter',260,142,42,DU_BLANC); }
        if(T>=m3(12)){ spGouter(c,760,72,180,alAp(T,m3(13),1.2)); ecrire(c,'celui du chauffeur !',760,142,42*alZ(T,m3(12)),DU_DUREE); } }
      tab.maj(); return; }
    if(T<q){ /* l'arrêt, son tableau, ma montre à 15 h 40 ; le car de 15 h 35 est déjà parti */
      const enE=T>=reg, ap=alAp(T,finTitre,.5);
      c.globalAlpha=ap; spPanneau(c,T,230,700,[['15 h 35',T>=m1(7)?DU_FAUX:'#212529',m0(14)],['16 h 05','#1864ab',m0(20)]]); c.globalAlpha=1;
      if(T>=m0(16)&&T>=m1(7)) alBarreTrait(c,T,m1(7),230,380+0,190);
      duEcran(c,'15 h 40',760,118,72,{z:ap}); ecrire(c,'ma montre',760,40,38*ap,DU_BLANC);
      if(enE){ const u=alAp(T,m1(11),2.2); spCar(c,620+500*u,560,.75); if(T>=m1(11)) etiqCraie(c,'déjà parti !',730,330,54*alZ(T,m1(11)),DU_FAUX);
        if(T>=m1(7)) ecrire(c,'15 h 35 : AVANT 15 h 40',640,240,44*alZ(T,m1(7)),DU_FAUX); }
      else if(T>=m0(29)) etiqCraie(c,'j’attends le car de 15 h 35',640,300,42*alZ(T,m0(29)),DU_DUREE);
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-erreur'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je suis à l’arrêt'),duPh(a0,'à 15 h 40.')),
    ...suiteDe(reg,60,62,[a0('Le tableau dit :'),duPh(a0,'un car à 15 h 35,'),duPh(a0,'puis un à 16 h 05.')],[duPh(a0,'Le car de 15 h 35 ?'),a0('Je l’attends !')]),
    ...suiteDe(q,60,62,[a1('J’attends… j’attends…')],[duPh(a1,'Mais 15 h 35,'),duPh(a1,'c’est AVANT 15 h 40.')],[a1('Il est déjà parti !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Combien de temps'),qd('vais-je attendre'),qd('le prochain car ?')];
  const tq=k=>mq(k)-q;
  const choix=[['25 min',tq(9),tq(10)],['65 min',tq(12),tq(13)],['35 min',tq(15),tq(16)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('De'); const rep=[duPh(dr,'De 15 h 40 à 16 h :'),duPh(dr,'20 min.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[duPh(dr,'Puis 5 min.')],[duPh(dr,'En tout : 25 min.')]),
    ...suiteDe(com,60,62,[duPh(a3,'25 min d’attente.')],[a3('J’ai eu le temps de manger'),a3('tout mon goûter.')],[a3('Et celui du chauffeur !')]),
    ...suiteDe(f,60,60,[duPh(a4,'À toi : il est 11 h 50.')],[duPh(a4,'Le prochain car passe à 12 h 15.')],[a4('Combien de temps d’attente ?')],[a4('Réponds en commentaire !')]));

  poserMiniature(outils,acc+1,'Il est 15 h 40…<br>le car de 15 h 35 ?'+PARI,ardoiseMini([['15 h 35'],['16 h 05'],['? min','#ffd43b']]));
  alSansVide(groupes);
  return { clips,FIN,titre:'Le car déjà parti',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg){ T<m0(29)?g.montre():g.fier(); }
      else if(T<q){ T<m1(7)?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(19)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
