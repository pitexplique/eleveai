/* ============================================================
   Série Bissectrice 6e — ÉPISODE 04 : L'ÉVENTAIL DE PAPIER. Outils : films/6e-commun.js + 6e-bissectrice.js.
   Ti Margo plie un angle plat (180°) en deux, puis encore en deux… et croit qu'il reste 90°.
   Deux plis : 180 ÷ 2 = 90, puis 90 ÷ 2 = 45° (C), 4 petits angles. Commentaire : un pli de plus ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La feuille (un demi-disque) à gauche, le texte à droite (x ≈ 860) */
const DE_X=330, DE_Y=610, DE_R=300, DE_XR=860, DE_PAPIER='#fff3bf', DE_PLI='#e8590c';

/* La feuille, de d1 à d2 (un morceau du demi-disque) ; parts = 0 : unie, sinon parts colorées alternées */
function dePapier(c,d1,d2,parts=0){ const n=Math.max(1,parts), pas=(d2-d1)/n;
  for(let k=0;k<n;k++){ c.fillStyle=parts?(k%2?'#99e9f2':'#66d9e8'):DE_PAPIER; c.beginPath(); c.moveTo(DE_X,DE_Y);
    c.arc(DE_X,DE_Y,DE_R,-(d1+k*pas)*Math.PI/180,-(d1+(k+1)*pas)*Math.PI/180,true); c.closePath(); c.fill(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(DE_X,DE_Y); c.arc(DE_X,DE_Y,DE_R,-d1*Math.PI/180,-d2*Math.PI/180,true); c.closePath(); c.stroke(); }
/* Les plis (pointillés orange) aux directions données */
function dePlis(c,dirs,coul=DE_PLI){ c.save(); c.setLineDash([14,10]); c.strokeStyle=coul; c.lineWidth=6;
  for(const d of dirs){ const [x,y]=biPt(DE_X,DE_Y,d,DE_R); c.beginPath(); c.moveTo(DE_X,DE_Y); c.lineTo(x,y); c.stroke(); } c.restore(); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':12.18,'01-plier':6.09,'02-question':19.58,'02b-reponse':11.81,'03-ouf':5.36,'04-commentaire':8.89,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-plier':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,pli,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortBi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-plier',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tPlat=m0(8), t180=m0(11), tPlie=m0(16), tEncore=m0(20), tReste=m0(23), t90=m0(25);
  const tDeplie=m1(1), tPlein=m1(5), tPetits=m1(12);
  const tC=mr(1), r180=mr(4), rDiv=mr(6), r2=mr(8), r90=mr(9), r90b=mr(12), rDiv2=mr(13), r2b=mr(15), r45=mr(16);
  const oPret=m3(9);
  const cPlie=m4(4), cCombien=m4(10), tRep=m4(15);
  const finTitre=tPlat-.08, finR=r180-.08;
  const u=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un pli de plus, dans chaque petit angle */
      dePapier(c,0,180,4); dePlis(c,[45,90,135]); biSommet(c,DE_X,DE_Y);
      ecrire(c,'4 angles',DE_XR,130,64,CRAIE.gris); ecrire(c,'de 45°',DE_XR,220,72,BI_EGAL);
      if(T>=cPlie){ dePlis(c,[22.5,67.5,112.5,157.5],'#ffffff'); ecrire(c,'Encore',DE_XR,360,64*zoom(T,cPlie,.4),CRAIE.jaune); ecrire(c,'un pli !',DE_XR,440,64*zoom(T,cPlie,.4),CRAIE.jaune); }
      if(T>=cCombien){ biEtiq(c,'?',DE_X,DE_Y,12.5,12.5,255,52*zoom(T,cCombien,.4),CRAIE.jaune);  /* (relecture HD : ne touche plus la base) */ }
      tab.maj(); return; }
    if(T<pli){ /* l'angle plat, plié en deux (il reste 90°), puis encore en deux… « il reste 90° » */
      const d2=T<tPlie?180:T<tEncore?180-90*u(T,tPlie,.8):90-45*u(T,tEncore,.8);
      dePapier(c,0,d2); biDemi(c,DE_X,DE_Y,0,DE_R,1,BI_COTE,8); biSommet(c,DE_X,DE_Y);
      if(T<tPlie) biDemi(c,DE_X,DE_Y,180,DE_R,1,BI_COTE,8);
      if(T>=t180){ ecrire(c,'Angle plat :',DE_XR,130,62,CRAIE.gris); ecrire(c,'180°',DE_XR,235,100,BI_A1);
        if(T<tPlie) biEtiq(c,'180°',DE_X,DE_Y,0,180,150,56*zoom(T,t180,.4),BI_A1); }
      if(T>=tPlie){ ecrire(c,'÷ 2',DE_XR-60,350,62,CRAIE.gris); }
      if(T>=tEncore){ ecrire(c,'÷ 2',DE_XR+60,350,62,CRAIE.gris); }
      if(T>=t90){ ecrire(c,'Il reste',DE_XR,470,62,CRAIE.gris); ecrire(c,'90° ?',DE_XR,580,96*zoom(T,t90,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<q){ /* je déplie : 4 petits angles */
      dePapier(c,0,180,T>=tPlein?4:0); dePlis(c,[45,90,135]); biSommet(c,DE_X,DE_Y);
      if(T>=tPetits) for(let k=0;k<4;k++) ecrire(c,'?',...biPt(DE_X-14,DE_Y+18,22.5+45*k,DE_R*.65),60,CRAIE.jaune);
      ecrire(c,'Plein de',DE_XR,200,64,CRAIE.gris); ecrire(c,'petits angles !',DE_XR,290,64,CRAIE.gris);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 180 ÷ 2 = 90, puis 90 ÷ 2 = 45° */
      dePapier(c,0,180,0); if(T>=r90){ dePapier(c,0,T>=r45?45:90,1); dePlis(c,T>=r45?[45,90]:[90]); } biSommet(c,DE_X,DE_Y);
      biProg(c,[[r180,'180'],[rDiv,'180 ÷'],[r2,'180 ÷ 2'],[r90,'180 ÷ 2 = 90']],T,DE_XR-10,170,58,CRAIE.ok);
      biProg(c,[[r90b,'90'],[rDiv2,'90 ÷'],[r2b,'90 ÷ 2'],[r45,'90 ÷ 2 = 45°']],T,DE_XR-10,290,58,CRAIE.ok);
      if(T>=r90&&T<r45) biEtiq(c,'90°',DE_X,DE_Y,0,90,200,56,BI_EGAL);
      if(T>=r45) biEtiq(c,'45°',DE_X,DE_Y,0,45,220,56*zoom(T,r45,.4),BI_EGAL);
      tab.maj(); return; }
    /* ouf : 4 petits angles de 45° */
    dePapier(c,0,180,4); dePlis(c,[45,90,135]); biSommet(c,DE_X,DE_Y);
    for(let k=0;k<4;k++) biEtiq(c,'45°',DE_X,DE_Y,45*k,45*k+45,215,48,BI_EGAL);
    ecrire(c,'4 angles',DE_XR,180,66,BI_EGAL); ecrire(c,'de 45°',DE_XR,270,76,BI_EGAL);
    if(T>=oPret){ coche(c,DE_XR-70,400,.6); ecrire(c,'Prêt !',DE_XR,560,74*zoom(T,oPret,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-plier'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je plie une feuille'),a0('pour faire un éventail.')),
    ...suiteDe(pli,60,62,[PH(m0,'L’angle plat fait 180 degrés.',[8,9,10,11,13])],[a0.saute(6)('Je le plie en deux,'),a0('puis encore en deux.')],[a0('Il reste 90 degrés !')]),
    ...suiteDe(q,60,62,[a1('Je déplie…')],[a1('Il y a plein de petits angles.')],[a1('Et ils sont tout petits !')]),
    ...suiteDe(ouf,60,62,[PH(mr,'Premier pli : 180 ÷ 2 = 90.',[2,3,4,6,8,8,9])],[PH(mr,'Deuxième pli : 90 ÷ 2 = 45 degrés.',[10,11,12,13,15,15,16,17])]),
    ...suiteDe(com,60,62,[PH(m3,'4 petits angles de 45 degrés…',[0,1,2,3,4,5])],[a3.saute(6)('Mon éventail est prêt !')]),
    ...suiteDe(f,60,60,[a4('À toi : Ti Margo plie encore'),a4('une fois en deux.')],[a4('Combien mesure chaque petit angle ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[PH(mq,'Un angle de 180°,',[1,2,3,4]),qd.saute(6)('plié en deux,'),qd('puis encore en deux.'),qd('Combien mesure'),qd('chaque petit angle ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Premier'); const rep=[dr('Premier pli :')];
  const tq=k=>mq(k)-q;
  const choix=[['90°',tq(20),tq(21)],['60°',tq(23),tq(24)],['45°',tq(26),tq(27)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M20 210 A105 105 0 0 1 230 210 Z" fill="${DE_PAPIER}"/><line x1="125" y1="210" x2="125" y2="105" stroke="${DE_PLI}" stroke-width="5" stroke-dasharray="10 7"/>`+
    `<line x1="125" y1="210" x2="199" y2="136" stroke="${DE_PLI}" stroke-width="5" stroke-dasharray="10 7"/>`+
    `<text x="276" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'180° plié deux fois :<br>il reste 90° ?'+PARI,mini);
  return { clips,FIN,titre:'L’éventail de papier',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,pli,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinBi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<pli){ T<tReste?g.montre():g.fier(); }
      else if(T<q){ T<tPetits?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPret?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
