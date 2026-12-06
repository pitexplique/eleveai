/* ============================================================
   Série Algèbre 6e — SHORT 02 : UN TICKET, DEUX PRIX ? Outils : films/6e-commun.js + 6e-algebre.js.
   1 ananas + 1 melon = 7 €. Ti Margo devine 5 € et 2 €… mais 4 et 3, 6 et 1 font aussi 7 !
   Question : B, non, il faut une autre information. Ouf : l'étiquette dit 4 € pour l'ananas, donc le melon 7 − 4 = 3 €.
   Commentaire : 2 citrons + 1 mangue = 7 €, la mangue 3 € : un citron ?
   Rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
const IS_A=[210,320], IS_M=[520,325];   /* l'ananas et le melon de l'accroche (centres) */

FILMS['inconnues']=function(outils){
  const DUR={'00-accroche':8.4,'01-douter':6.73,'02-question':20.26,'02b-reponse':8.73,'03-ouf':7.7,'04-commentaire':10.47,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'+
      '#carte .choix .long{display:inline-block;font-size:.9em;line-height:1.05;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=mr(5)-.08, tB=mr(1);

  /* L'ananas et le melon, leur accolade « 7 € », et une étiquette au-dessus de chacun */
  function paire(c,T,{eA='',eM='',cA,cM,u=1}={}){
    alFruit(c,'ananas',IS_A[0],IS_A[1],2.3,u); alFruit(c,'melon',IS_M[0],IS_M[1],2.3,u);
    ecrire(c,'+',365,330,72,AL_BLANC);
    alAccolade(c,90,640,460,{u,txt:'7 €',taille:64});
    if(eA) alPrix(c,eA,IS_A[0],110,52,cA?{coul:cA}:{}); if(eM) alPrix(c,eM,IS_M[0],110,52,cM?{coul:cM}:{}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : 2 citrons + 1 mangue = 7 € ; la mangue 3 € ; un citron ? */
      const tc=m4(2), tm=m4(5), t7=m4(8), t3=m4(13), tq=m4(18);
      if(T>=tc){ alFruit(c,'citron',150,330,2.1,alAp(T,tc,.4)); alFruit(c,'citron',355,330,2.1,alAp(T,tc+.15,.4)); }
      if(T>=tm){ ecrire(c,'+',470,330,72,AL_BLANC); alFruit(c,'mangue',590,330,2.1,alAp(T,tm,.4)); }
      if(T>=t7) alAccolade(c,50,690,460,{u:alAp(T,t7,.4),txt:'7 €',taille:64});
      if(T>=t3) alPrix(c,'3 €',590,120,52);
      if(T>=tq){ alPrix(c,'? €',150,130,52,{coul:'#c92a2a'}); alPrix(c,'? €',355,130,52,{coul:'#c92a2a'}); etiqCraie(c,'1 citron ?',855,330,58*alZ(T,tq),AL_TOTAL); }
      tab.maj(); return; }
    if(T>=finR&&T<com){ /* réponse puis ouf : il faut une 2e information ; l'étiquette de l'ananas dit 4 € */
      const enOuf=T>=ouf, t4=enOuf?m3(5):1e9, t3=enOuf?m3(13):1e9;
      paire(c,T,{eA:T>=t4?'4 €':'? €',eM:T>=t3?'3 €':'? €',cA:T>=t4?'#2b8a3e':'#c92a2a',cM:T>=t3?'#2b8a3e':'#c92a2a'});
      /* « 2e information » touchait le melon et le bord droit : trois lignes plus courtes, « deuxième » comme la voix */
      if(!enOuf){ if(T>=mr(6)) ecrire(c,'il faut une',835,200,50*alZ(T,mr(6)),AL_TOTAL); if(T>=mr(8)) ecrire(c,'deuxième',835,270,50*alZ(T,mr(8)),AL_TOTAL);
        if(T>=mr(9)) ecrire(c,'information',835,340,50*alZ(T,mr(9)),AL_TOTAL);
        if(T>=mr(13)){ const p=1+.12*Math.max(0,Math.sin((T-mr(13))*6)); alPrix(c,'? €',IS_A[0],110,52*p,{coul:'#c92a2a'}); } }
      else { if(T>=t4) etiqCraie(c,'ananas : 4 €',830,190,54*alZ(T,t4),AL_OK);
        alProg(c,[[m3(10),'7 −'],[m3(12),'7 − 4'],[t3,'7 − 4 = 3']],T,830,300,66,AL_BLANC);
        if(T>=t3) etiqCraie(c,'melon : 3 €',830,410,54*alZ(T,t3),AL_OK); }
      tab.maj(); return; }
    if(T<q){ /* l'accroche : 1 ananas + 1 melon = 7 € ; il devine 5 € et 2 € ; puis 4 et 3, 6 et 1 font aussi 7 */
      const u=alAp(T,finTitre,.6), eA=T>=m0(13)?'5 €':'', eM=T>=m0(17)?'2 €':'';
      paire(c,T,{u,eA,eM});
      if(T>=m0(10)&&T<reg) ecrire(c,'Je devine…',840,230,52*alZ(T,m0(10)),AL_TOTAL);   /* (850, 64) : sortait de l'ardoise en grossissant ; colonne de droite recentrée (bord à 8-11 px) */
      if(T>=reg){ ecrire(c,'5 et 2 → 7',850,150,60,AL_BLANC);
        alProg(c,[[m1(1),'4 et'],[m1(3),'4 et 3'],[m1(7),'4 et 3 → 7']],T,850,245,60,AL_BLANC);
        alProg(c,[[m1(8),'6 et'],[m1(11),'6 et 1'],[m1(12),'6 et 1 → 7']],T,850,340,60,AL_BLANC); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Un ananas et un melon'),a0('coûtent 7 euros ensemble.')),
    ...suiteDe(reg,60,62,[a0('Je devine : l’ananas coûte 5 euros,'),a0('le melon 2 euros !')]),
    ...suiteDe(q,60,62,[a1('Hum… 4 et 3, ça fait aussi 7.')],[a1('Et 6 et 1 aussi !')])
  ];
  qd('Question !');
  const phraseQ=[qd('1 ananas et 1 melon coûtent 7 euros.'),qd('Avec ce seul ticket,'),qd('peut-on trouver chaque prix ?')];
  const tq=k=>mq(k)-q;
  const choix=[['oui : 5 € et 2 €',tq(17),tq(18)],['<span class="long">non, il faut une<br>autre information</span>',tq(24),tq(25)],['oui : 7 ÷ 2',tq(31),tq(32)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Plusieurs'); const rep=[dr('Plusieurs prix marchent.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Il faut une deuxième information,')],[dr('par exemple le prix de l’ananas.')]),
    ...suiteDe(com,60,62,[a3('Je lis l’étiquette :'),a3('l’ananas coûte 4 euros.')],[a3('Alors le melon :'),a3('7 − 4, 3 euros !')]),
    ...suiteDe(f,60,60,[a4('À toi : 2 citrons et 1 mangue'),a4('coûtent 7 euros.')],[a4('La mangue coûte 3 euros.')],[a4('Combien coûte un citron ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<ellipse cx="90" cy="130" rx="38" ry="52" fill="#f59f00" stroke="#a35f00" stroke-width="5"/><path d="M90 80 L70 40 M90 80 L92 32 M90 80 L112 42" stroke="#2f9e44" stroke-width="10" stroke-linecap="round"/>`+
    `<ellipse cx="215" cy="140" rx="52" ry="46" fill="#d8f5a2" stroke="#5c940d" stroke-width="5"/>`+
    `<text x="165" y="225" font-family="Segoe UI" font-weight="800" font-size="46" fill="#ffd43b" text-anchor="middle">7 €</text></svg>`;
  poserMiniature(outils,acc+1,'1 ticket…<br>2 prix ?'+PARI,mini);
  alSansVide(groupes);
  return { clips,FIN,titre:'Un ticket, deux prix ?',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg) g.fier();
      else if(T<q){ T<m1(1)?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<m3(13)?g.montre():g.fier(); }
      else if(T<f){ T<m4(18)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
