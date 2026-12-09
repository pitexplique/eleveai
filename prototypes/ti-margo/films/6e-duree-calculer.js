/* ============================================================
   Série Durées 6e — SHORT 01 : RENDEZ-VOUS À 17 H 80. Outils : films/6e-commun.js + 6e-duree.js (+ 6e-algebre.js).
   Mon match de foot commence à 16 h 50 et dure 1 h 30. Ti Margo pose : 16 + 1 = 17, 50 + 30 = 80 → « 17 h 80 » !
   L'entraîneur rigole : 80 min = 1 h 20 ; la retenue (+ 1) passe sur les heures. Question → A (18 h 20).
   Ouf : les parents attendent encore à « 17 h 80 ». Commentaire : un film de 20 h 45, 1 h 50.
   Compte à rebours 8 s (barre visible). Rien d'important sous y ≈ 600 entre x 290 et 760 (Ti Margo).
   ============================================================ */
/* Un ballon de foot : centre (x, y), rayon r */
function scBallon(c,x,y,r){ c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; const pent=(cx,cy,s)=>{ c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s); } c.closePath(); c.fill(); };
  pent(x,y,r*.32); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; pent(x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78,r*.2); } }
/* Un clap de cinéma : (x, y) = le centre, w */
function scClap(c,x,y,w){ const h=w*.62; c.fillStyle='#212529'; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2+18,w,h,8); c.fill(); c.stroke();
  c.save(); c.translate(x-w/2,y-h/2+14); c.rotate(-.22); c.fillStyle='#f8f9fa'; c.fillRect(0,-26,w,26); c.fillStyle='#212529'; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(i*w/6+10,-26); c.lineTo(i*w/6+w/12+10,-26); c.lineTo(i*w/6+10,0); c.lineTo(i*w/6-w/12+10,0); c.closePath(); c.fill(); } c.restore(); }

FILMS['calculer']=function(outils){
  const DUR={'00-accroche':15.8,'01-retenue':11.835,'02-question':13.54,'02b-reponse':5.645,'03-ouf':6.125,'04-commentaire':9.66,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-retenue':.5,'02-question':8.4,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl(); duInsecables();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-retenue',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=fin('02b-reponse')+.4, tB=mr(1);
  const XP=620, YP=200;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un film de 20 h 45, 1 h 50 */
      scClap(c,760,250,250);
      if(T>=m4(6)) duEcran(c,'20 h 45',260,140,70,{z:alZ(T,m4(6))});
      if(T>=m4(10)) etiqCraie(c,'+ 1 h 50',260,290,64*alZ(T,m4(10)),DU_BOND);
      if(T>=m4(14)) etiqCraie(c,'fin : ? h ?',260,430,64*alZ(T,m4(14)),DU_DUREE);
      tab.maj(); return; }
    if(T>=ouf){ /* les parents attendent à « 17 h 80 » */
      duPerso(c,210,640,.95,{peau:'#c68e5a',cheveux:'#212529',haut:'#5c7cfa',bas:'#343a40',T,bras:'montre'});
      duPerso(c,420,640,.9,{peau:'#f1c27d',cheveux:'#8d5524',coiffure:'long',haut:'#f06595',bas:'#495057',T:T+1});
      if(T>=m3(7)) etiqCraie(c,'17 h 80 ?',320,90,64*alZ(T,m3(7)),DU_FAUX);
      etiqCraie(c,'match fini : 18 h 20',720,300,54*alZ(T,ouf+.2),DU_OK);
      tab.maj(); return; }
    if(T>=finR) { tab.maj(); return; }
    if(T<q){ /* le ballon, l'horloge à 16 h 50 ; le calcul posé : 17 h 80 ! puis la retenue : 80 min = 1 h 20 */
      const enReg=T>=reg;
      scBallon(c,90,560,55);
      duHorloge(c,190,250,150,16,50,{z:alAp(T,finTitre,.5)});
      duPose(c,T,XP,YP+20,{taille:70,pas:115,entete:finTitre+.2,lignes:[{h:16,m:50,t:Math.max(finTitre+.3,m0(6))},{s:'+',h:1,m:30,t:m0(11)}],trait:m0(14),
        res:{h:17,m:80,th:m0(19),tm:m0(23),coul:enReg?DU_FAUX:DU_BLANC,mB:enReg?[m1(12),'20',135]:null}});
      if(T>=m0(24)&&!enReg) etiqCraie(c,'Rendez-vous : 17 h 80 !',540,555,52*alZ(T,m0(24)),DU_DUREE);
      if(enReg){ if(T>=m1(3)) etiqCraie(c,'80 min > 1 h !',360,615,50*alZ(T,m1(3)),DU_FAUX);
        if(T>=m1(9)) etiqCraie(c,'80 min = 1 h 20',790,630,48*alZ(T,m1(9)),DU_OK);
        if(T>=m1(16)) ecrire(c,'+ 1',XP-1.5*70,YP+20-82,54*alZ(T,m1(16)),DU_RET); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-retenue'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon match de foot'),duPh(a0,'commence à 16 h 50.')),
    ...suiteDe(reg,60,62,[duPh(a0,'Il dure 1 h 30.')],[duPh(a0,'Je calcule : 16 + 1, 17.'),duPh(a0,'50 + 30, 80.')],[duPh(a0,'Rendez-vous à 17 h 80 !')]),
    ...suiteDe(q,60,62,[a1('Mon entraîneur rigole.')],[duPh(a1,'80 min, c’est plus d’une heure !')],[duPh(a1,'80 min, c’est 1 h 20.')],[a1('Je reporte la retenue'),a1('sur les heures.')])
  ];
  qd('Question !');
  const phraseQ=[qd('À quelle heure'),qd('finit mon match ?')];
  const tq=k=>mq(k)-q;
  const choix=[['18 h 20',tq(7),tq(8)],['18 h 30',tq(11),tq(12)],['17 h 20',tq(15),tq(16)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('17'); const rep=[duPh(dr,'17 h + 1 h 20 :'),duPh(dr,'18 h 20.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('J’ai donné rendez-vous'),duPh(a3,'à mes parents à 17 h 80.')],[a3('Ils m’attendent encore !')]),
    ...suiteDe(f,60,60,[a4('À toi : un film commence'),duPh(a4,'à 20 h 45 et dure 1 h 50.')],[a4('À quelle heure finit-il ?')],[a4('Réponds en commentaire !')]));

  poserMiniature(outils,acc+1,'16 h 50 + 1 h 30…<br>17 h 80 ?'+PARI,ardoiseMini([['16 h 50'],['+ 1 h 30'],['17 h 80 ?','#ff8787']]));
  alSansVide(groupes);
  return { clips,FIN,titre:'Rendez-vous à 17 h 80',ceinture:0,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<reg){ T<m0(24)?g.montre():g.fier(); }
      else if(T<q){ T<m1(9)?g.oups():g.reflechit(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com) g.oups();
      else if(T<f){ T<m4(18)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
