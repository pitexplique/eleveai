/* ============================================================
   Série Algèbre 6e — SHORT 04 : LE DOUBLE DES CHOCOLATS. Outils : films/6e-commun.js + 6e-algebre.js.
   60 chocolats pour deux boîtes, la grande a le double de la petite. Ti Margo : 60 ÷ 2 = 30 dans la petite…
   mais 30 + 60 = 90, il n'en a que 60 ! Question : C, en 3 parts (1 part pour la petite, 2 pour la grande).
   60 ÷ 3 = 20 : 20 dans la petite, 40 dans la grande, 20 + 40 = 60. Commentaire : 80 chocolats, le triple : la petite ?
   ⛔⛔ Longueurs JUSTES (k = 10 px par chocolat : petite 20 → 200, grande 40 → 2 parts de 200). En 6e : aucune lettre.
   Rien d'important sous y ≈ 600 entre x 200 et 560 (la tête de Ti Margo).
   ============================================================ */
const DS_K=12, DS_X=195, DS_H=120, DS_YP=100, DS_YG=270;

FILMS['defi']=function(outils){
  const DUR={'00-accroche':11.605,'01-douter':11.07,'02-question':17.675,'02b-reponse':10.98,'03-ouf':8.125,'04-commentaire':10.09,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const WP=20*DS_K, WG=40*DS_K;
  alVerifier(DS_K,[[WP,20,'petite'],[WG,40,'grande'],[WG/2,20,'part']],'short defi');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(6)-.08, finR=mr(13)-.08, tB=mr(1);
  const XC=840;   /* la colonne de droite */

  /* Les deux boîtes : la petite, et la grande (le double : deux fois plus large) ; n = ce qu'on écrit dessous */
  function boites(c,T,{u=1,nP='',nG='',cP=AL_BLANC,cG=AL_BLANC,triple=false}={}){ c.globalAlpha=u;
    alBoite(c,150,560,200,190,{etiq:'petite',taille:40}); alBoite(c,triple?480:470,560,triple?360:300,triple?280:260,{etiq:'grande',taille:46}); c.globalAlpha=1;
    if(nP) etiqCraie(c,nP,150,612,56,cP); if(nG) etiqCraie(c,nG,triple?480:470,612,56,cG); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : 80 chocolats, la grande a le triple de la petite ; la petite ? */
      boites(c,T,{u:alAp(T,com,.5),triple:true,nP:T>=m4(17)?'?':''});
      if(T>=m4(2)) ecrire(c,'80 chocolats',XC,150,46*alZ(T,m4(2)),AL_TOTAL);   /* (XC+10, 52) : à 3 px du bord droit en grossissant */
      if(T>=m4(10)){ ecrire(c,'grande :',XC+15,250,54*alZ(T,m4(10)),AL_BLANC); ecrire(c,'le triple',XC+15,320,58*alZ(T,m4(10)),AL_ECART); }
      if(T>=m4(14)) etiqCraie(c,'petite : ?',XC+15,440,56*alZ(T,m4(14)),'#ffd43b');
      tab.maj(); return; }
    if(T>=finR){ /* réponse et ouf : 1 part pour la petite, 2 pour la grande : 3 parts égales de 20 */
      const t20=mr(17), enOuf=T>=ouf;
      ecrire(c,'petite',97,DS_YP+DS_H/2,44,AL_BLANC); ecrire(c,'grande',97,DS_YG+DS_H/2,44,AL_BLANC);
      alParts(c,DS_X,DS_YP,WP,DS_H,1,{txts:[T>=t20?'20':'1 part'],taille:T>=t20?56:44,coul:AL_OK});
      alParts(c,DS_X,DS_YG,WG,DS_H,2,{txts:T>=t20?['20','20']:['1 part','1 part'],taille:T>=t20?56:44,coul:AL_OK});
      alAccoladeV(c,DS_X+WG+22,DS_YP,DS_YG+DS_H,{txt:'60',txt2:'3 parts',taille:60});
      if(!enOuf){ alProg(c,[[finR+.05,'60'],[mr(14),'60 ÷'],[mr(16),'60 ÷ 3'],[t20,'60 ÷ 3 = 20']],T,528,480,64,AL_BLANC);
        if(T>=mr(19)) ecrire(c,'20 dans la petite',528,565,56*alZ(T,mr(19)),AL_OK); }
      else { alProg(c,[[m3(0),'petite : 20'],[m3(4),'petite : 20, grande : 40']],T,528,475,54,AL_OK);
        alProg(c,[[m3(8),'20 +'],[m3(10),'20 + 40'],[m3(11),'20 + 40 = 60 ✓']],T,528,565,62,AL_TOTAL); }
      tab.maj(); return; }
    if(T<q){ /* l'accroche : 60 chocolats, la grande = le double ; Ti Margo : 60 ÷ 2 = 30… mais 30 + 60 = 90 ! */
      const enReg=T>=reg;
      boites(c,T,{u:alAp(T,finTitre,.6),nP:T>=m0(19)?'30':'',nG:enReg&&T>=m1(8)?'60':'',cG:AL_FAUX});
      if(T>=m0(10)) etiqCraie(c,'le double',470,240,50*alZ(T,m0(10)),AL_ECART);
      ecrire(c,'60 chocolats',XC,120,54*Math.min(1,alAp(T,finTitre,.5)),AL_TOTAL);
      if(T>=m0(15)){ alProg(c,[[m0(15),'60'],[m0(16),'60 ÷'],[m0(18),'60 ÷ 2'],[m0(19),'60 ÷ 2 = 30']],T,XC,220,56,AL_BLANC);
        if(enReg&&T>=m1(17)) alBarreTrait(c,T,m1(17),XC,220,350); }
      if(enReg){ alProg(c,[[m1(1),'30 +'],[m1(8),'30 + 60'],[m1(14),'30 + 60 = 90']],T,XC,330,56,AL_FAUX);
        if(T>=m1(17)) ecrire(c,'seulement 60 !',XC-25,430,46*alZ(T,m1(17)),AL_TOTAL);   /* 50 : sortait du tableau à droite en grossissant */ }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('J’ai 60 chocolats'),a0('pour deux boîtes.')),
    ...suiteDe(reg,60,62,[a0('La grande a le double de la petite.')],[alPh(a0,'Facile : 60 ÷ 2,'),a0('30 chocolats dans la petite !')]),
    ...suiteDe(q,60,62,[a1('Hum… 30 dans la petite,'),a1('et le double, 60, dans la grande.')],[a1('Ça fait 90 !'),a1('J’en ai seulement 60.')])
  ];
  qd('Question !');
  const phraseQ=[qd('La grande boîte a le double'),qd('de la petite.'),   /* « petite. » restait seul sur sa ligne */qd('En combien de parts égales'),qd('partage-t-on 60 ?')];
  const tq=k=>mq(k)-q;
  const choix=[['en 2 parts',tq(17),tq(18)],['en 4 parts',tq(21),tq(22)],['en 3 parts',tq(25),tq(26)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('1'); const rep=[dr('1 part pour la petite,'),dr('2 pour la grande : 3 parts.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[alPh(dr,'60 ÷ 3,'),dr('20 chocolats dans la petite.')]),
    ...suiteDe(com,60,62,[a3('20 dans la petite,'),a3('40 dans la grande.')],[a3('20 + 40, 60 :'),a3('les boîtes sont pleines !')]),
    ...suiteDe(f,60,60,[a4('À toi : 80 chocolats,'),a4('et la grande boîte a le triple'),a4('de la petite.')],[a4('Combien dans la petite ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="36" y="120" width="80" height="80" rx="8" fill="#c92a2a" stroke="#5c1111" stroke-width="5"/><rect x="70" y="120" width="12" height="80" fill="#fcc419"/>`+
    `<rect x="136" y="80" width="150" height="120" rx="8" fill="#c92a2a" stroke="#5c1111" stroke-width="5"/><rect x="205" y="80" width="12" height="120" fill="#fcc419"/>`+
    `<text x="165" y="62" font-family="Segoe UI" font-weight="800" font-size="44" fill="#ffd43b" text-anchor="middle">60 ÷ 2 ?</text></svg>`;
  poserMiniature(outils,acc+1,'60 chocolats…<br>le double ?'+PARI,mini);
  alSansVide(groupes);
  return { clips,FIN,titre:'Le double des chocolats',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg){ T<m0(14)?g.montre():g.fier(); }
      else if(T<q){ T<m1(12)?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<m3(11)?g.montre():g.fier(); }
      else if(T<f){ T<m4(14)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
