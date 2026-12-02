/* ============================================================
   Série Bissectrice 6e — ÉPISODE 02 : TOUJOURS 45° ? Outils : films/6e-commun.js + 6e-bissectrice.js.
   Ti Margo trace la bissectrice d'un angle de 100°… à 45°, « comme toujours » : il mesure 45° et 55°.
   La bissectrice coupe l'angle en deux : 100 ÷ 2 = 50° de chaque côté (A). Commentaire : un angle de 150° ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. L'angle à gauche (sommet en bas), le texte à droite (x ≈ 860) */
const CO_X=170, CO_Y=630, CO_L=440, CO_XR=860;

FILMS['construire']=function(outils){
  const DUR={'00-accroche':7.89,'01-tracer':7.61,'02-question':16.20,'02b-reponse':11.18,'03-ouf':5.63,'04-commentaire':10.20,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tracer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tra,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortBi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tracer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const t100=m0(7), tUne=m0(9), tToujours=m0(12), t45=m0(14);
  const tMesure=m1(1), tm45=m1(5), tm55=m1(8), tBiz=m1(10);
  const tA=mr(1), r100=mr(8), rDiv=mr(9), r2=mr(11), r50=mr(12), r45=mr(14), rDroit=mr(21);
  const oEgal=m3(8);
  const c150=m4(5), cCombien=m4(9), tRep=m4(18);
  const finTitre=tUne-.08, finR=r100-.08;
  const u=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));

  function angle(c,d2=100){ biDemi(c,CO_X,CO_Y,0,CO_L,1,BI_COTE,10); biDemi(c,CO_X,CO_Y,d2,CO_L,1,BI_COTE,10); biSommet(c,CO_X,CO_Y); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un angle de 150° */
      const X=420, Y=600; biDemi(c,X,Y,0,330,1,BI_COTE,10); biDemi(c,X,Y,150,380,1,BI_COTE,10); biSommet(c,X,Y);
      /* (relecture HD 02/12) l'étiquette 150° de l'angle s'efface quand la bissectrice arrive (elle la traversait) ;
         le grand « 150° » à droite reste */
      if(T>=c150){ biSecteur(c,X,Y,0,150,110,BI_A1,.3); if(T<cCombien) biEtiq(c,'150°',X,Y,0,150,190,56*zoom(T,c150,.4),BI_A1);
        ecrire(c,'Angle :',CO_XR,130,64,CRAIE.gris); ecrire(c,'150°',CO_XR,235,100,BI_A1); }
      if(T>=cCombien){ const z=zoom(T,cCombien,.4); biDemi(c,X,Y,75,330,u(T,cCombien,.5),BI_BISSEC,9);
        biEtiq(c,'?',X,Y,0,75,250,64*z,CRAIE.jaune); biEtiq(c,'?',X,Y,75,150,250,64*z,CRAIE.jaune);
        ecrire(c,'De chaque',CO_XR,380,62*z,CRAIE.jaune); ecrire(c,'côté ?',CO_XR,460,62*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* l'angle de 100°, la demi-droite tracée à 45°, puis les mesures 45 / 55 */
      angle(c);
      if(T>=t100&&T<tm45){ biSecteur(c,CO_X,CO_Y,0,100,130,BI_A1,.3); biEtiq(c,'100°',CO_X,CO_Y,72,72,245,58*zoom(T,t100,.4),BI_A1); }  /* (relecture HD 02/12 : à 85°, il touchait le côté) */
      if(T>=t100){ ecrire(c,'Angle :',CO_XR,130,64,CRAIE.gris); ecrire(c,'100°',CO_XR,235,100,BI_A1); }
      if(T>=t45){ biDemi(c,CO_X,CO_Y,45,CO_L,u(T,t45,.6),'#fff',10); ecrire(c,'Toujours 45° ?',CO_XR-20,370,56*zoom(T,t45,.4),CRAIE.jaune); }
      if(T>=tm45){ biSecteur(c,CO_X,CO_Y,0,45,190,BI_A1,.35); biEtiq(c,'45°',CO_X,CO_Y,0,45,280,56*zoom(T,tm45,.4),BI_A1); }
      if(T>=tm55){ biSecteur(c,CO_X,CO_Y,45,100,150,BI_A2,.35); biEtiq(c,'55°',CO_X,CO_Y,45,100,290,56*zoom(T,tm55,.4),BI_A2);
        ecrire(c,'45° et 55°',CO_XR,500,64*zoom(T,tm55,.4),CRAIE.faux); }
      if(T>=tBiz) ecrire(c,'≠',CO_XR,610,96*zoom(T,tBiz,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 100 ÷ 2 = 50, la bissectrice à 50° */
      angle(c); biProg(c,[[r100,'100'],[rDiv,'100 ÷'],[r2,'100 ÷ 2'],[r50,'100 ÷ 2 = 50°']],T,CO_XR-10,170,62,CRAIE.ok);
      biDemi(c,CO_X,CO_Y,50,CO_L,u(T,r100,.6),BI_BISSEC,10);
      if(T>=r50){ const z=zoom(T,r50,.4); biSecteur(c,CO_X,CO_Y,0,50,170,BI_EGAL,.35); biSecteur(c,CO_X,CO_Y,50,100,170,BI_EGAL,.35);
        biCodage(c,CO_X,CO_Y,0,50,170); biCodage(c,CO_X,CO_Y,50,100,170); biEtiq(c,'50°',CO_X,CO_Y,0,50,285,56*z,BI_EGAL); biEtiq(c,'50°',CO_X,CO_Y,50,100,285,56*z,BI_EGAL); }
      if(T>=r45){ const z=zoom(T,r45,.4); ecrire(c,'45° :',CO_XR,330,64*z,CRAIE.gris); }
      if(T>=rDroit-.3){ const z=zoom(T,rDroit-.3,.4); ecrire(c,'seulement',CO_XR,420,58*z,CRAIE.gris); ecrire(c,'l’angle droit',CO_XR,500,58*z,CRAIE.gris); }
      tab.maj(); return; }
    /* ouf : 50° et 50° */
    angle(c); biDemi(c,CO_X,CO_Y,50,CO_L,1,BI_BISSEC,10);
    biSecteur(c,CO_X,CO_Y,0,50,170,BI_EGAL,.35); biSecteur(c,CO_X,CO_Y,50,100,170,BI_EGAL,.35);
    biCodage(c,CO_X,CO_Y,0,50,170); biCodage(c,CO_X,CO_Y,50,100,170); biEtiq(c,'50°',CO_X,CO_Y,0,50,285,56,BI_EGAL); biEtiq(c,'50°',CO_X,CO_Y,50,100,285,56,BI_EGAL);
    ecrire(c,'50° et 50°',CO_XR,200,68,BI_EGAL);
    if(T>=oEgal){ coche(c,CO_XR-70,340,.6); ecrire(c,'Égal !',CO_XR,520,74*zoom(T,oEgal,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tracer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je trace la bissectrice'),a0('d’un angle de 100 degrés.')),
    ...suiteDe(tra,60,62,[a0('Une bissectrice, c’est toujours'),a0('à 45 degrés !')]),
    ...suiteDe(q,60,62,[a1('Je mesure les deux morceaux…')],[a1('45 degrés, et 55 degrés.'),a1('Bizarre !')]),
    ...suiteDe(ouf,60,62,[PH(mr,'100 ÷ 2 = 50 degrés.',[8,9,11,11,12,13])],[PH(mr,'45 degrés, c’est seulement',[14,15,16,17]),PH(mr,'pour un angle droit.',[18,19,20,21])]),
    ...suiteDe(com,60,62,[a3('50 degrés et 50 degrés…')],[a3('Cette fois, c’est égal !')]),
    ...suiteDe(f,60,60,[PH(m4,'À toi : un angle mesure 150 degrés.',[0,1,2,3,4,5,7])],[a4.saute(8)('À combien de degrés de chaque côté'),a4('passe sa bissectrice ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour un angle de 100°,'),qd('où tracer la bissectrice ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('La'); const rep=[dr('La bissectrice coupe l’angle en deux.')];
  const tq=k=>mq(k)-q;
  const choix=[['50° de chaque côté',tq(12),tq(17)],['à 45°',tq(19),tq(21)],['à 100°',tq(23),tq(25)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="50" y1="210" x2="230" y2="210" stroke="${BI_COTE}" stroke-width="7"/><line x1="50" y1="210" x2="20" y2="35" stroke="${BI_COTE}" stroke-width="7"/>`+
    `<line x1="50" y1="210" x2="170" y2="90" stroke="#ffffff" stroke-width="6"/>`+
    `<text x="272" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Angle de 100° :<br>bissectrice à 45° ?'+PARI,mini);
  return { clips,FIN,titre:'Toujours 45° ?',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tra,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinBi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tra){ T<tToujours?g.montre():g.fier(); }
      else if(T<q){ T<tBiz?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oEgal?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
