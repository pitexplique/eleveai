/* ============================================================
   Série Angles 6e (angle_relations) — LES BÂTONS CROISÉS. Outils : films/6e-commun.js + 6e-angle-relations.js.
   Ti Margo croise deux bâtons : un angle de 50°… « l'angle en face doit faire 130°, pour que ça fasse 180 ».
   Face à face = opposés par le sommet : égaux, 50° (C) ; 130°, c'est l'angle d'à côté. Commentaire : 65°, l'angle d'à côté ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Les bâtons à gauche (croisement en RE_X, RE_Y), le texte à droite (x ≈ 860) */
const RE_X=330, RE_Y=380, RE_L=300, RE_XR=860;

/* Deux bâtons qui se croisent : l'un de direction d1, l'autre d2 (d'un bout à l'autre) */
function reBatons(c,d1,d2,u=1){ c.lineCap='round';
  for(const d of [d1,d2]){ const [ax,ay]=biPt(RE_X,RE_Y,d,RE_L*u), [bx,by]=biPt(RE_X,RE_Y,d+180,RE_L*u);
    c.strokeStyle='#5c3d1e'; c.lineWidth=22; c.beginPath(); c.moveTo(bx,by); c.lineTo(ax,ay); c.stroke();
    c.strokeStyle='#a9743a'; c.lineWidth=12; c.beginPath(); c.moveTo(bx,by); c.lineTo(ax,ay); c.stroke(); }
  biSommet(c,RE_X,RE_Y); }

FILMS['relations']=function(outils){
  const DUR={'00-accroche':10.57,'01-mesurer':6.50,'02-question':19.07,'02b-reponse':13.14,'03-ouf':5.79,'04-commentaire':10.35,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-mesurer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,mes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortBi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-mesurer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tCroise=m0(1), t50=m0(7), tFace=m0(11), t130=m0(15), t180=m0(22);
  const tMesure=m1(1), tm50=m1(4), tCasse=m1(9);
  const tC=mr(1), rEgaux=mr(14), r130=mr(15), rCote=mr(21), r50=mr(22), r130b=mr(24), r180=mr(26);
  const oMarche=m3(3), oEmmele=m3(8);
  const c65=m4(10), cCote=m4(15), tRep=m4(17);
  const finTitre=t50-.08, finR=r130-.08;
  const u=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));
  /* les bâtons : 25° et 155° → à droite 50°, en haut 130°, à gauche 50°, en bas 130° */
  const D1=25, D2=155;
  const droite=(c,z=1,coul=BI_A1)=>{ biSecteur(c,RE_X,RE_Y,-D1,D1,140,coul,.4); biEtiq(c,'50°',RE_X,RE_Y,-D1,D1,300,56*z,coul); };  /* (relecture HD : hors du rapporteur, r 230) */
  const gauche=(c,txt,coul,z=1)=>{ biSecteur(c,RE_X,RE_Y,D2,180+D1,140,coul,.4); biEtiq(c,txt,RE_X,RE_Y,D2,180+D1,245,56*z,coul); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : deux droites, un angle de 65° ; l'angle d'à côté ? */
      const d=65; reBatons(c,0,d);
      if(T>=c65){ biSecteur(c,RE_X,RE_Y,0,d,140,BI_A1,.4); biEtiq(c,'65°',RE_X,RE_Y,0,d,215,56*zoom(T,c65,.4),BI_A1);
        ecrire(c,'Un angle :',RE_XR,130,62,CRAIE.gris); ecrire(c,'65°',RE_XR,235,100,BI_A1); }
      if(T>=cCote){ const z=zoom(T,cCote,.4); biSecteur(c,RE_X,RE_Y,d,180,110,BI_A2,.4); biEtiq(c,'?',RE_X,RE_Y,d,180,200,66*z,CRAIE.jaune);
        ecrire(c,'D’à côté :',RE_XR,380,62*z,CRAIE.jaune); ecrire(c,'?',RE_XR,500,120*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<mes){ /* les bâtons se croisent, 50° à droite… « en face : 130° » */
      reBatons(c,D1,D2,T<t50?Math.max(.15,u(T,tCroise,1)):1);
      if(T>=t50){ droite(c,zoom(T,t50,.4)); ecrire(c,'Un angle :',RE_XR,130,62,CRAIE.gris); ecrire(c,'50°',RE_XR,235,100,BI_A1); }
      if(T>=tFace){ gauche(c,T>=t130?'130° ?':'?',CRAIE.faux,zoom(T,tFace,.4)); ecrire(c,'En face :',RE_XR,380,62,CRAIE.gris); }
      if(T>=t130) ecrire(c,'130° ?',RE_XR,490,90*zoom(T,t130,.4),CRAIE.faux);
      if(T>=t180) ecrire(c,'50 + 130 = 180',RE_XR-10,610,52*zoom(T,t180,.4),CRAIE.gris);
      tab.maj(); return; }
    if(T<q){ /* je mesure en face : 50° ! */
      reBatons(c,D1,D2); droite(c); ecrire(c,'Un angle :',RE_XR,130,62,CRAIE.gris); ecrire(c,'50°',RE_XR,235,100,BI_A1);
      if(T>=tMesure) biRapporteur(c,RE_X,RE_Y,180+D1,230,.9);
      if(T>=tm50){ gauche(c,'50°',BI_A1,zoom(T,tm50,.4)); ecrire(c,'En face :',RE_XR,380,62,CRAIE.gris); ecrire(c,'50° !',RE_XR,490,96*zoom(T,tm50,.4),BI_A1); }
      if(T>=tCasse) ecrire(c,'Cassé ?',RE_XR,610,60*zoom(T,tCasse,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : les opposés sont égaux ; 130°, c'est l'angle d'à côté : 50 + 130 = 180 */
      reBatons(c,D1,D2); droite(c); gauche(c,'50°',BI_A1); biCodage(c,RE_X,RE_Y,-D1,D1,140); biCodage(c,RE_X,RE_Y,D2,180+D1,140);
      ecrire(c,'Face à face :',RE_XR,120,58,CRAIE.gris); ecrire(c,'égaux',RE_XR,210,76,BI_A1);
      if(T>=rCote-.4){ const z=zoom(T,rCote-.4,.4); biSecteur(c,RE_X,RE_Y,D1,D2,110,BI_A2,.4); biEtiq(c,'130°',RE_X,RE_Y,D1,D2,190,54*z,BI_A2);
        ecrire(c,'À côté :',RE_XR,340,58*z,BI_A2); ecrire(c,'130°',RE_XR,430,76*z,BI_A2); }
      biProg(c,[[r50,'50 +'],[r130b,'50 + 130'],[r180,'50 + 130 = 180']],T,RE_XR-10,570,52,CRAIE.ok);
      tab.maj(); return; }
    /* ouf : le rapporteur marche, les opposés sont égaux */
    reBatons(c,D1,D2); droite(c); gauche(c,'50°',BI_A1); biCodage(c,RE_X,RE_Y,-D1,D1,140); biCodage(c,RE_X,RE_Y,D2,180+D1,140);
    ecrire(c,'50° en face',RE_XR,180,62,BI_A1); ecrire(c,'de 50°',RE_XR,270,62,BI_A1);
    if(T>=oMarche){ coche(c,RE_XR-70,400,.6); ecrire(c,'Égaux !',RE_XR,560,74*zoom(T,oMarche,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-mesurer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je croise deux bâtons.')),
    ...suiteDe(mes,60,62,[a0('Un angle fait 50 degrés.')],[a0('L’angle juste en face doit faire'),PH(m0,'130 degrés,',[15,17])],[PH(m0,'pour que ça fasse 180 !',[18,19,20,21,22])]),
    ...suiteDe(q,60,62,[a1('Je mesure en face…'),a1('50 degrés !')],[a1('Mon rapporteur est cassé ?')]),
    ...suiteDe(ouf,60,62,[PH(mr,'130 degrés, c’est l’angle d’à côté :',[15,17,18,19,20,21,21])],[PH(mr,'50 + 130 = 180.',[22,23,24,26,26])]),
    ...suiteDe(com,60,62,[a3('Ouf, mon rapporteur marche !')],[a3('C’est moi qui m’étais emmêlé'),a3('les bâtons.')]),
    ...suiteDe(f,60,60,[a4('À toi : deux droites se coupent,')],[a4('et un angle mesure 65 degrés.')],[a4('Combien mesure l’angle d’à côté ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Deux bâtons se croisent.'),qd('Un angle fait 50°.'),qd('Combien mesure l’angle en face ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Les'); const rep=[dr('Les angles face à face sont'),dr('opposés par le sommet : ils sont égaux.')];
  const tq=k=>mq(k)-q;
  const choix=[['130°',tq(16),tq(18)],['180°',tq(20),tq(22)],['50°',tq(24),tq(25)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="30" y1="175" x2="220" y2="85" stroke="#a9743a" stroke-width="14" stroke-linecap="round"/><line x1="30" y1="85" x2="220" y2="175" stroke="#a9743a" stroke-width="14" stroke-linecap="round"/>`+
    `<text x="276" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'50° d’un côté :<br>et juste en face ?'+PARI,mini);
  return { clips,FIN,titre:'Les bâtons croisés',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,mes,q,r,finR,ouf,com,f],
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
      else if(T<mes){ T<tFace?g.montre():g.fier(); }
      else if(T<q){ T<tCasse?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oMarche?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
