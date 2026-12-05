/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 03 : LES DEUX CADRES DE FENÊTRE. Outils : films/6e-commun.js + 6e-quadri.js.
   Deux cadres de fenêtre, chacun 4 angles droits : « pareil, donc deux carrés ! ». Ti Margo mesure : le premier,
   50 cm partout ; le second, 50 cm et 80 cm. Question : A, un rectangle (4 angles droits, pas 4 côtés égaux).
   Commentaire : un losange a-t-il toujours 4 angles droits ?
   ⛔⛔ Le second cadre est VISIBLEMENT allongé (200 × 320, comme 50 × 80) ; le premier est un vrai carré.
   Les longueurs à côté des côtés, jamais dessus ; rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
/* FIGURE (05/12) : le premier cadre décalé de 22 px (son « 50 cm » de gauche était coupé), le second de 62 px (le « 50 cm » du premier le touchait) */
const DI_C=qdCarre(262,350,200);                 /* le 1er cadre : A bas-gauche, B, C, D */
const DI_R=qdRect(662,300,200,320);              /* le 2nd cadre : 50 × 80 (200 × 320) */
const DI_BOIS='#c0803f', DI_VITRE='#a5d8ff';

/* Un cadre de fenêtre : la vitre, le bois, la croisée ; ses 4 coins droits (codés) quand coins */
/* FIGURE (05/12) : jamais de bandeau de sous-titre VIDE. Une légende de suiteDe paraît 0,08 s avant son premier mot :
   elle commence maintenant AU premier mot, et la légende d'avant reste affichée jusque-là (outil commun non modifié). */
function qdSansVide(gs){ const t0=g=>{ const p=g.phrases[0]; return (p&&p[3]&&p[3][0]!=null)?p[3][0]:p?p[0]:g.de; };
  for(const g of gs){ const t=t0(g); if(t>g.de){ for(const h of gs) if(h!==g&&Math.abs(h.a-g.de)<1e-6) h.a=t; g.de=t; } } return gs; }
function diCadre(c,P,{u=1,coins=false,brille=null,nom=''}={}){ if(u<=0) return; qdVerifier(P,coins?[0,1,2,3]:[],[0,0,0,0],nom);
  c.globalAlpha=u; polyCraie(c,P,DI_VITRE,.22,12); c.strokeStyle=brille||DI_BOIS; c.lineWidth=12; c.lineJoin='round';
  c.beginPath(); P.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.stroke();
  const mx=(P[0][0]+P[1][0])/2, my=(P[1][1]+P[2][1])/2; c.lineWidth=5; c.strokeStyle=DI_BOIS; c.globalAlpha=u*.7;
  c.beginPath(); c.moveTo(mx,P[2][1]); c.lineTo(mx,P[1][1]); c.moveTo(P[0][0],my); c.lineTo(P[1][0],my); c.stroke(); c.globalAlpha=u;
  if(coins) qdCoins(c,P,[0,1,2,3],30); c.globalAlpha=1; }

FILMS['distinguer']=function(outils){
  const DUR={'00-accroche':7.745,'01-mesurer':10.045,'02-question':18.13,'02b-reponse':7.475,'03-ouf':4.65,'04-commentaire':6.71,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-mesurer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,mes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-mesurer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tLes=m0(4), tDroits=m0(7), tPareil=m0(10), tCarres=m0(14);
  const sMes=m1(1), s50=m1(4), sPartout=m1(6), s50b=m1(9), s80=m1(12);
  const tB=mr(1), rCest=mr(10), rPas=mr(13);
  const oCarre=m3(1), oRect=m3(4), oPlus=m3(5);
  const cLos=m4(3), cDroits=m4(6), cOui=m4(10), tRep=m4(9);
  const finTitre=tLes-.08, finR=rCest-.08;
  const lon=(c,P,i,s)=>qdLongueur(c,P,i,s,44,CRAIE.blanc,34);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un losange (côtés codés, aucun coin droit), 4 angles droits toujours ? */
      const L=qdLosange(528,420,240,150); qdFigure(c,L,{noms:'',cotes:[1,1,1,1],op:.3,nom:'distinguer défi'});
      if(T>=cLos){ ecrire(c,'Un losange a-t-il toujours',528,95,52*zoom(T,cLos,.4),CRAIE.blanc); }
      if(T>=cDroits) ecrire(c,'4 angles droits ?',528,160,52*zoom(T,cDroits,.4),CRAIE.blanc);
      /* FIGURE (05/12) : « Oui ou non ? » plus petit (46), il ne couvre plus les côtés du losange */
      etiqCraie(c,T>=cOui?'Oui ou non ?':'?',528,420,T>=cOui?46:90,CRAIE.jaune);
      tab.maj(); return; }
    const okR=T>=finR&&T<com, glow=T>=oPlus?.5+.5*Math.sin((T-oPlus)*6):0;
    diCadre(c,DI_C,{u:borne01((T-finTitre)/.6),coins:T>=tDroits,brille:T>=oCarre&&T<oRect?CRAIE.ok:null,nom:'distinguer carré'});
    diCadre(c,DI_R,{u:borne01((T-finTitre-.3)/.6),coins:T>=tDroits,brille:T>=oRect&&glow<.9?CRAIE.ok:null,nom:'distinguer rectangle'});
    if(T>=s50){ lon(c,DI_C,0,'50 cm'); lon(c,DI_C,3,'50 cm'); }
    if(T>=sPartout){ lon(c,DI_C,1,'50 cm'); }
    if(T>=s50b) lon(c,DI_R,0,'50 cm');
    if(T>=s80) lon(c,DI_R,1,'80 cm');
    if(T<mes){
      if(T>=tCarres){ ecrire(c,'Deux carrés !',528,80,62*zoom(T,tCarres,.4),CRAIE.jaune); }
      else if(T>=tDroits){ ecrire(c,'4 angles droits',528,80,56*zoom(T,tDroits,.4),CRAIE.blanc); }
      tab.maj(); return; }
    if(T<q){
      if(T>=s80){ ecrire(c,'50 cm ≠ 80 cm',528,80,62*zoom(T,s80,.4),CRAIE.faux); }
      else if(T>=sMes) ecrire(c,'Je mesure…',528,80,58,CRAIE.blanc);
      tab.maj(); return; }
    if(okR){ /* la réponse et ouf : chaque cadre a son nom */
      ecrire(c,'carré',262,190,54*zoom(T,finR,.4),CRAIE.ok);
      ecrire(c,'rectangle',662,85,54*zoom(T,finR,.4),CRAIE.ok);
      if(T>=rPas&&T<ouf){ etiqCraie(c,'pas un carré',880,560,46*zoom(T,rPas,.4),CRAIE.faux); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-mesurer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Deux cadres de fenêtre.')),
    ...suiteDe(mes,60,62,[a0('Les deux ont 4 angles droits.')],[a0('Pareil, donc ce sont deux carrés !')]),
    ...suiteDe(q,60,62,[a1('Je mesure…')],[a1('Le premier : 50 centimètres partout.')],[a1('Le second : 50 centimètres'),a1('et 80 centimètres.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Le second cadre a 4 angles droits,'),qd('et des côtés de 50 et 80 centimètres.'),qd('Qu’est-ce que c’est ?')];
  const tq=k=>mq(k)-q;
  const choix=[['un rectangle',tq(20),tq(22)],['un carré',tq(23),tq(25)],['un losange',tq(26),tq(28)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('4'); const rep=[dr('4 angles droits,'),dr('mais pas 4 côtés égaux :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('c’est un rectangle,'),dr('pas un carré.')]),
    ...suiteDe(com,60,62,[a3('Un carré et un rectangle.')],[a3('Je ne les confonds plus !')]),
    ...suiteDe(f,60,60,[a4('À toi : un losange a-t-il toujours'),a4('4 angles droits ?')],[a4('Réponds oui ou non en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="95" width="85" height="85" fill="#a5d8ff" fill-opacity=".25" stroke="#c0803f" stroke-width="7"/>`+
    `<rect x="140" y="45" width="85" height="136" fill="#a5d8ff" fill-opacity=".25" stroke="#c0803f" stroke-width="7"/>`+
    `<text x="278" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'4 angles droits…<br>deux carrés ?'+PARI,mini);
  qdSansVide(groupes);
  return { clips,FIN,titre:'Deux cadres de fenêtre',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,mes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinQd(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<mes){ T<tPareil?g.montre():g.fier(); }
      else if(T<q){ T<s80?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPlus?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
