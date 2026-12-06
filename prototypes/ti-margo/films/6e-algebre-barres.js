/* ============================================================
   Série Algèbre 6e — SHORT 01 : LE MIEL DES DEUX RUCHES. Outils : films/6e-commun.js + 6e-algebre.js.
   48 kg de miel, la grande ruche 12 kg de plus. Ti Margo partage 48 en deux : 24 et 24… pareil ! Faux.
   Question : C, on retire 12 de 48 d'abord. Réponse : le morceau de 12 s'efface, 48 − 12 = 36, 36 ÷ 2 = 18.
   Ouf : 18 et 30 (le morceau revient), 18 + 30 = 48. Commentaire : somme 30, écart 6, le petit ?
   ⛔⛔ Longueurs JUSTES (k = 20 px par kilo ; commentaire : petit 12, écart 6). Rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
const BS_K=20, BS_X=150, BS_H=100, BS_YP=160, BS_YG=290;

FILMS['barres']=function(outils){
  const DUR={'00-accroche':11.945,'01-verifier':8.105,'02-question':17.155,'02b-reponse':10.205,'03-ouf':8.83,'04-commentaire':10.36,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-verifier':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const WP=18*BS_K, WE=12*BS_K, W24=24*BS_K, WC=12*BS_K, WCE=6*BS_K;
  alVerifier(BS_K,[[WP,18,'petite'],[WE,12,'écart'],[W24,24,'24'],[WC,12,'comm. petit'],[WCE,6,'comm. écart']],'short barres');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-verifier',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=mr(6)-.08, tB=mr(1);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : somme 30, le grand dépasse le petit de 6 */
      const t30=m4(7), tg=m4(9), t6=m4(14), tq=m4(18);
      ecrire(c,'petit',85,BS_YP+BS_H/2,40,AL_BLANC); alBarre(c,BS_X+20,BS_YP,WC,BS_H,{u:alAp(T,com+.2,.6),txt:'?'});
      if(T>=tg){ ecrire(c,'grand',85,BS_YG+BS_H/2,40,AL_BLANC);   /* (BS_X-80, 46) : « grand » à 4 px du bord gauche */ alBarre(c,BS_X+20,BS_YG,WC,BS_H,{u:alAp(T,tg,.6),txt:'?'}); }
      if(T>=t6) alEcart(c,BS_X+20+WC,BS_YG,WCE,BS_H,{u:alAp(T,t6,.4),txt:'6'});
      if(T>=t30) alAccoladeV(c,BS_X+20+WC+WCE+24,BS_YP,BS_YG+BS_H,{u:alAp(T,t30,.4),txt:'30',taille:58});
      if(T>=tq) etiqCraie(c,'Le petit ?',780,500,58*alZ(T,tq),AL_TOTAL);
      tab.maj(); return; }
    if(T>=finR&&T<com){ /* réponse et ouf : le schéma en barres */
      const enOuf=T>=ouf, tP=enOuf?m3(5):1e9, tV=enOuf?m3(10):1e9;
      const aE=enOuf?alAp(T,ouf,.5):1-alAp(T,finR,1);
      /* étiquettes à 25 px des barres (elles touchaient « grande ») ; l'accolade suit le bout des barres quand le 12 s'efface */
      const XR=BS_X+20;
      ecrire(c,'petite',82,BS_YP+BS_H/2,36,AL_BLANC);
      alBarre(c,XR,BS_YP,WP,BS_H,{txt:T>=mr(11)?'18':'?',coul:enOuf?AL_BAR:AL_OK});
      ecrire(c,'grande',82,BS_YG+BS_H/2,36,AL_BLANC);
      alBarre(c,XR,BS_YG,WP,BS_H,{txt:T>=mr(11)?'18':'?',coul:enOuf?AL_BAR:AL_OK});
      alEcart(c,XR+WP,BS_YG,WE,BS_H,{alpha:aE,txt:'12'});
      alAccoladeV(c,XR+WP+WE*aE+24,BS_YP,BS_YG+BS_H,{txt:!enOuf&&T>=finR+.3?'36 kg':'48 kg',taille:54});
      if(!enOuf){ alProg(c,[[finR+.05,'48 − 12 = 36']],T,400,480,60,AL_BLANC);
        alProg(c,[[mr(7),'36'],[mr(8),'36 ÷'],[mr(10),'36 ÷ 2'],[mr(11),'36 ÷ 2 = 18']],T,400,560,60,AL_OK); }
      else { if(T>=tP) etiqCraie(c,'grande : 30 kg',400,480,52*alZ(T,tP),AL_ECART);
        alProg(c,[[tV,'18 +'],[m3(12),'18 + 30'],[m3(13),'18 + 30 = 48']],T,400,560,60,AL_OK);
        if(T>=m3(14)) etiqCraie(c,'✓ juste !',860,560,58*alZ(T,m3(14)),AL_OK); }
      tab.maj(); return; }
    if(T<q){ /* les deux ruches ; Ti Margo partage 48 en deux : 24 et 24… */
      const u=alAp(T,finTitre,.6); c.globalAlpha=u; alRuche(c,200,520,150,200); alRuche(c,430,520,170,320); c.globalAlpha=1;
      ecrire(c,'petite',200,575,40,AL_BLANC); ecrire(c,'grande',430,575,40,AL_BLANC);
      for(let i=0;i<4;i++){ const a=T*1.4+i*1.6; alAbeille(c,(i<2?200:430)+Math.cos(a)*120,(i<2?250:140)+Math.sin(a*1.3)*35,1,T+i); }
      if(T>=m0(16)) etiqCraie(c,'+ 12 kg',610,470,50*alZ(T,m0(16)),AL_ECART);
      const t24=m0(22);
      if(T>=m0(17)){ alProg(c,[[m0(18),'48'],[m0(19),'48 ÷'],[m0(21),'48 ÷ 2'],[t24,'48 ÷ 2 = 24']],T,820,120,56,AL_BLANC);
        if(T>=m1(13)) alBarreTrait(c,T,m1(13),820,120,330); }
      if(T>=t24){ const z=alZ(T,t24); etiqCraie(c,'24 kg',200,410,52*z,AL_BLANC); etiqCraie(c,'24 kg',430,410,52*z,AL_BLANC); }
      if(T>=reg){ if(T>=m1(6)) ecrire(c,'pareil !',850,230,54*alZ(T,m1(6)),AL_FAUX);
        if(T>=m1(9)) ecrire(c,'la grande :',820,340,52*alZ(T,m1(9)),AL_TOTAL); if(T>=m1(15)) ecrire(c,'12 de plus !',820,405,52*alZ(T,m1(15)),AL_TOTAL); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-verifier'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mes deux ruches ont donné'),a0('48 kilos de miel.')),
    ...suiteDe(reg,60,62,[a0('La grande a donné 12 kilos de plus.')],[alPh(a0,'Facile : 48 ÷ 2,'),a0('24 kilos chacune !')]),
    ...suiteDe(q,60,62,[a1('Hum… 24 et 24, c’est pareil.')],[a1('Mais la grande devait'),a1('en avoir 12 de plus !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour trouver la petite ruche,'),qd('que fait-on d’abord ?')];
  const tq=k=>mq(k)-q;
  const choix=[['on partage 48 en deux',tq(9),tq(10)],['on ajoute 12 à 48',tq(15),tq(16)],['on retire 12 de 48',tq(21),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('48'); const rep=[dr('48 − 12, 36.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[alPh(dr,'Puis 36 ÷ 2,'),dr('18 kilos pour la petite ruche.')]),
    ...suiteDe(com,60,62,[a3('18 kilos pour la petite,'),a3('30 kilos pour la grande.')],[a3('18 + 30, 48 :'),a3('c’est juste !')]),
    ...suiteDe(f,60,60,[a4('À toi : deux nombres ont pour somme 30.')],[a4('Le grand dépasse le petit de 6.')],[a4('Quel est le petit ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="36" y="50" width="120" height="50" rx="6" fill="#4dabf7" fill-opacity=".45" stroke="#4dabf7" stroke-width="5"/>`+
    `<rect x="36" y="130" width="120" height="50" rx="6" fill="#4dabf7" fill-opacity=".45" stroke="#4dabf7" stroke-width="5"/>`+
    `<rect x="156" y="130" width="80" height="50" rx="6" fill="none" stroke="#ff922b" stroke-width="5"/>`+
    `<text x="280" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'48 ÷ 2…<br>24 chacune ?'+PARI,mini);
  alSansVide(groupes);
  return { clips,FIN,titre:'Le miel des deux ruches',ceinture:0,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<reg){ T<m0(17)?g.montre():g.fier(); }
      else if(T<q){ T<m1(6)?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<m3(14)?g.montre():g.fier(); }
      else if(T<f){ T<m4(18)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
