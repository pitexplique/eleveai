/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 02 : « Reconnaître un carré, un rectangle, un losange » (quadrilatere_identifier_nature), ceinture verte, 04/12/2026.
   Voix validée par Frédéric le 04/12 : manim/voix/6e-quadri-nature.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Selma, mosaïste, trie ses carreaux à 4 côtés en lisant les codages. Q1 → A (losange : 4 côtés codés, AUCUN coin droit) ;
   piège : le carré penché (sur la pointe, ses 4 petits carrés et ses 4 traits) reste un carré ; Q2 → C (rectangle 2 cm × 5 cm,
   visiblement allongé) ; défi : rectangle, carré, losange. ⛔⛔ Chaque figure codée passe par qdFigure (qdVerifier).
   Pas de lettres : on ne nomme pas les sommets dans cet épisode. Questions à x < 480.
   ============================================================ */
const NQ_TUILES=['#e8590c','#1c7ed6','#2f9e44','#f08c00','#c2255c','#7048e8'];
/* Un carreau de mosaïque : rempli de sa couleur, petites tesselles claires dedans, puis les codages (vérifiés) */
function nqCarreau(c,P,coul,{droits=[],cotes=[0,0,0,0],u=1,op=.55,nom=''}={}){
  if(u<=0) return; c.save(); c.globalAlpha=u;
  qdVerifier(P,droits,cotes,nom); polyCraie(c,P,coul,op,7);
  c.restore(); if(u>=1){ qdCoins(c,P,droits); qdCotes(c,P,cotes); } }
/* Selma, mosaïste : chignon, tablier vert, un petit carreau orange dans la main */
function nqSelma(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'chignon',haut:'#f8f9fa',bas:'#495057',tablier:'#2f9e44',bras,T,
  outil:(c,x,y)=>{ c.fillStyle='#e8590c'; c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.roundRect(x-16,y-16,32,32,3); c.fill(); c.stroke(); }}); }

/* FIGURE (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question un peu plus
   petite (elle débordait en bas). Locaux à ce film, comme chez PROPRIÉTÉS (521ff6906) : le socle n'est pas touché. */
function fgBarre(c,T,tB,x,y,w){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function fgTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); c.font=`800 ${taille}px "Segoe UI"`;
  fgBarre(c,T,tB,x,y,c.measureText(s).width+24); }
function fgCss(){ if(document.getElementById('fg-css')) return; const s=document.createElement('style'); s.id='fg-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

FILMS['nature']=function(outils){
  const DUR={'00-garde':6.28,'01-situation':12.67,'02-codages':8.7,'03-rectangle-losange':7.005,'04-carre':8.59,'05-question':16.245,'05b-reponse':8.28,
    '06-piege':9.91,'07-question':18.615,'07b-reponse':8.105,'08-defi':21.215,'08b-correction':9.06,'09-finale':14.38,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0, ap=(T,t,d=.5)=>T>=t?borne01((T-t)/d):0;
  /* Les figures (coordonnées de l'ardoise) */
  const SIT_C=qdCarre(330,200,190), SIT_R=qdRect(595,200,260,150), SIT_L=qdLosange(470,500,120,185);
  const COD=qdRect(320,370,480,300);
  const ER=qdRect(260,290,400,240), EL=qdLosange(780,290,150,235);
  const EC=qdCarre(290,370,400);
  const Q1L=qdLosange(250,320,140,235);
  const Q2R=qdRect(285,330,380,152);
  const D1=qdRect(190,350,300,170), D2=qdCarre(528,350,235), D3=qdLosange(865,350,130,190);
  /* FIGURE (05/12) : icônes de la fin resserrées et espacées (la pointe du losange touchait le codage du carré) */
  const AR=qdRect(140,165,180,100), AL=qdLosange(140,335,64,85), AC=qdCarre(140,515,115);

  const film=filmQuadriP(outils,{ DUR, titre:'Carré, rectangle, losange', ceinture:3,
    mini:'Carré, rectangle<br>ou losange ?', tMini:S=>S.e2+5.2,
    questions:[
      { choix:['un losange','un rectangle','un carré'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Un carreau a 4 côtés codés égaux,'),d('et aucun angle droit.'),d("Qu'est-ce que c'est ?")]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('4 côtés égaux sans angle droit :'),d("c'est un losange.")]; } },
      { choix:['un losange','un carré','un rectangle'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Un carreau a 4 angles droits.'),d('Ses côtés mesurent 2 centimètres et 5 centimètres.'),d("Qu'est-ce que c'est ?")]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [d("4 angles droits : c'est un rectangle.")]; } } ],
    dessiner(c,T,S){ S0=S; fgCss();
      if(T>=S.ap){ /* ce que tu as appris : trois lignes, une figure codée et sa règle */
        const t1=K('09-finale',5), t2=K('09-finale',9), t3=K('09-finale',13), t4=K('09-finale',19);
        /* FIGURE (05/12) : le texte calé à GAUCHE en x = 262, les flèches toutes calées en x = 700 (« droits → » avec l'espace) */
        const XG=262, XF=700, Y=[165,335,515];
        if(T>=t1){ nqCarreau(c,AR,NQ_TUILES[1],{droits:[0,1,2,3],u:ap(T,t1),nom:'appris rectangle'}); ecrire(c,'4 angles droits',XG,Y[0],50*zz(T,t1),QD_DROIT,'left'); }
        if(T>=K('09-finale',8)) ecrire(c,'→ rectangle',XF,Y[0],56*zz(T,K('09-finale',8)),QD_FIG,'left');
        if(T>=t2){ nqCarreau(c,AL,NQ_TUILES[2],{cotes:[1,1,1,1],u:ap(T,t2),nom:'appris losange'}); ecrire(c,'4 côtés égaux',XG,Y[1],50*zz(T,t2),QD_COTE,'left'); }
        if(T>=K('09-finale',12)) ecrire(c,'→ losange',XF,Y[1],56*zz(T,K('09-finale',12)),QD_FIG,'left');
        if(T>=t3){ nqCarreau(c,AC,NQ_TUILES[0],{droits:[0,1,2,3],cotes:[1,1,1,1],u:ap(T,t3),nom:'appris carré'}); ecrire(c,'les deux à la fois',XG,Y[2],48*zz(T,t3),CRAIE.blanc,'left'); }
        if(T>=K('09-finale',18)) ecrire(c,'→ carré',XF,Y[2],56*zz(T,K('09-finale',18)),QD_FIG,'left');
        if(T>=t4) etiqCraie(c,"On lit les codages, pas l’allure !",528,640,44*zz(T,t4),'#ffd43b');
        return; }
      if(T>=S.co){ /* correction : les trois noms sous les trois carreaux */
        nqCarreau(c,D1,NQ_TUILES[1],{droits:[0,1,2,3],nom:'défi 1'}); nqCarreau(c,D2,NQ_TUILES[0],{droits:[0,1,2,3],cotes:[1,1,1,1],nom:'défi 2'});
        nqCarreau(c,D3,NQ_TUILES[2],{cotes:[1,1,1,1],nom:'défi 3'});
        [190,528,865].forEach((x,i)=>ecrire(c,String(i+1),x,125,52,'#ffd43b'));
        /* FIGURE (05/12) : les trois noms à la MÊME taille (pas de « pop » : « losange » paraissait plus gros) */
        [[5,'rectangle',190],[10,'carré',528],[15,'losange',865]].forEach(([w,s,x])=>{ const t=K('08b-correction',w); if(T>=t) etiqCraie(c,s,x,580,58,CRAIE.ok); });
        return; }
      if(T>=S.de){ /* le défi : les trois carreaux arrivent un à un, avec leurs codages */
        qdBandeauDefi(c,T,S.de);
        const t1=K('08-defi',9), t2=K('08-defi',18), t3=K('08-defi',27);
        if(T>=t1){ ecrire(c,'1',190,125,52*zz(T,t1),'#ffd43b'); nqCarreau(c,D1,NQ_TUILES[1],{droits:T>=K('08-defi',10)?[0,1,2,3]:[],u:ap(T,t1),nom:'défi 1'}); }
        if(T>=t2){ ecrire(c,'2',528,125,52*zz(T,t2),'#ffd43b'); nqCarreau(c,D2,NQ_TUILES[0],{cotes:T>=K('08-defi',19)?[1,1,1,1]:[0,0,0,0],droits:T>=K('08-defi',23)?[0,1,2,3]:[],u:ap(T,t2),nom:'défi 2'}); }
        if(T>=t3){ ecrire(c,'3',865,125,52*zz(T,t3),'#ffd43b'); nqCarreau(c,D3,NQ_TUILES[2],{cotes:T>=K('08-defi',28)?[1,1,1,1]:[0,0,0,0],u:ap(T,t3),nom:'défi 3'}); }
        if(T>=K('08-defi',34)&&T<S.pz-.6) [190,528,865].forEach(x=>ecrire(c,'?',x,575,64*zz(T,K('08-defi',34)),'#ffd43b'));
        return; }
      if(T>=S.q2){ /* question 2 : le carreau 2 cm × 5 cm, 4 angles droits, visiblement allongé */
        const tc=K('07-question',4), t2=K('07-question',10), t5=K('07-question',13);
        nqCarreau(c,Q2R,NQ_TUILES[1],{droits:T>=tc?[0,1,2,3]:[],nom:'Q2 rectangle'});
        if(T>=t2) qdLongueur(c,Q2R,3,'2 cm',46,CRAIE.blanc);
        if(T>=t5){ qdLongueur(c,Q2R,0,'5 cm',46,CRAIE.blanc); qdLongueur(c,Q2R,2,'5 cm',46,CRAIE.blanc); }
        if(T>=S.r2){ const tr=K('07b-reponse',7), tp=K('07b-reponse',13);
          if(T>=tr) etiqCraie(c,'rectangle',250,620,58*zz(T,tr),CRAIE.ok);
          if(T>=tp){ etiqCraie(c,'2 ≠ 5 : pas un carré',260,700,44*zz(T,tp),QD_FAUX); } }
        return; }
      if(T>=S.pi){ /* le piège : le carré tourne, il se pose sur la pointe ; il garde ses codages : c'est toujours un carré */
        qdBandeauPiege(c,T,S.pi);
        const tp=K('06-piege',5), deg=45*borne01((T-tp)/1.2);
        const P=qdCarre(320,420,270,deg);
        nqCarreau(c,P,NQ_TUILES[0],{droits:[0,1,2,3],cotes:[1,1,1,1],nom:'piège carré penché'});
        if(T>=K('06-piege',3)) fgTexteBarre(c,T,K('06-piege',8),'« plus un carré »',790,200,48,CRAIE.blanc);
        if(T>=K('06-piege',8)) ecrire(c,'toujours un carré ✓',790,300,52*zz(T,K('06-piege',8)),CRAIE.ok);
        if(T>=K('06-piege',13)){ const z=zz(T,K('06-piege',13)); ecrire(c,'Penché ou pas :',790,420,46*z,CRAIE.blanc); ecrire(c,'peu importe',790,480,46*z,CRAIE.blanc); }
        if(T>=K('06-piege',19)){ const z=zz(T,K('06-piege',19)); ecrire(c,'4 angles droits',790,580,46*z,QD_DROIT); ecrire(c,'+ 4 côtés égaux',790,640,46*z,QD_COTE); }
        return; }
      if(T>=S.q1){ /* question 1 : 4 côtés codés égaux, aucun coin droit (losange visiblement aplati) */
        const tc=K('05-question',4);
        nqCarreau(c,Q1L,NQ_TUILES[2],{cotes:T>=tc?[1,1,1,1]:[0,0,0,0],nom:'Q1 losange'});
        if(T>=K('05-question',9)&&T<S.r1) ecrire(c,'aucun angle droit',250,640,44*zz(T,K('05-question',9)),'#ffd43b');
        if(T>=S.r1){ const tl=K('05b-reponse',10), tp=K('05b-reponse',11);
          if(T>=tl) etiqCraie(c,'losange',250,620,58*zz(T,tl),CRAIE.ok);
          if(T>=tp) etiqCraie(c,'pas d’angle droit',250,700,44*zz(T,tp),QD_FAUX); }
        return; }
      if(T>=S.e3){ /* le carré : 4 angles droits ET 4 côtés égaux ; à la fois rectangle et losange */
        const ta=K('04-carre',0), tc=K('04-carre',4), tk=K('04-carre',11);
        nqCarreau(c,EC,NQ_TUILES[0],{droits:T>=ta?[0,1,2,3]:[],cotes:T>=tc?[1,1,1,1]:[0,0,0,0],nom:'carré'});
        if(T>=ta) ecrire(c,'4 angles droits',XT,130,50*zz(T,ta),QD_DROIT);
        if(T>=tc) ecrire(c,'+ 4 côtés égaux',XT,210,50*zz(T,tc),QD_COTE);
        if(T>=tk) ecrire(c,'= carré',XT,310,72*zz(T,tk),QD_FIG);
        if(T>=K('04-carre',19)){ nqCarreau(c,qdRect(XT-120,480,180,110),NQ_TUILES[1],{droits:[0,1,2,3],u:ap(T,K('04-carre',19)),nom:'mini rect'}); ecrire(c,'rectangle',XT-120,600,44*zz(T,K('04-carre',19)),CRAIE.blanc); }
        if(T>=K('04-carre',20)) ecrire(c,'et',XT+25,480,48*zz(T,K('04-carre',20)),CRAIE.blanc);
        if(T>=K('04-carre',22)){ nqCarreau(c,qdLosange(XT+150,480,62,92),NQ_TUILES[2],{cotes:[1,1,1,1],u:ap(T,K('04-carre',22)),nom:'mini los'}); ecrire(c,'losange',XT+150,600,44*zz(T,K('04-carre',22)),CRAIE.blanc); }
        return; }
      if(T>=S.e2){ /* rectangle (4 angles droits) et losange (4 côtés égaux), côte à côte */
        const tr=K('03-rectangle-losange',0), tl=K('03-rectangle-losange',6);
        nqCarreau(c,ER,NQ_TUILES[1],{droits:T>=tr?[0,1,2,3]:[],nom:'rectangle'});
        /* FIGURE (05/12) : « rectangle » et « losange » sur la même ligne (y = 670), leurs règles aussi (y = 580) */
        if(T>=tr) ecrire(c,'4 angles droits',260,580,50*zz(T,tr),QD_DROIT);
        if(T>=K('03-rectangle-losange',5)) etiqCraie(c,'rectangle',260,670,64*zz(T,K('03-rectangle-losange',5)),QD_FIG);
        if(T>=tl){ nqCarreau(c,EL,NQ_TUILES[2],{cotes:[1,1,1,1],u:ap(T,tl,.4),nom:'losange'}); ecrire(c,'4 côtés égaux',780,580,50*zz(T,tl),QD_COTE); }
        if(T>=K('03-rectangle-losange',13)) etiqCraie(c,'losange',780,670,64*zz(T,K('03-rectangle-losange',13)),QD_FIG);
        return; }
      if(T>=S.e1){ /* lire les codages : le petit carré dans un coin, les mêmes petits traits */
        const tc=K('02-codages',1), td=K('02-codages',8), tt=K('02-codages',12), tl=K('02-codages',21);
        nqCarreau(c,COD,NQ_TUILES[3],{op:.35,nom:'codages'});
        if(T>=tc){ const p=1+.25*Math.max(0,Math.sin((T-tc)*5))*(T<td+1?1:0); qdCoins(c,COD,[3],34*p); }
        if(T>=td) ecrire(c,'□ = angle droit',XT+40,170,54*zz(T,td),QD_DROIT);
        if(T>=tt){ qdCotes(c,COD,[1,0,1,0]); if(T<tl+1){ const a=.5+.5*Math.sin((T-tt)*6); c.globalAlpha=a; segCraie(c,...COD[1],...COD[2],1,QD_COTE,14); segCraie(c,...COD[3],...COD[0],1,QD_COTE,14); c.globalAlpha=1; } }
        if(T>=K('02-codages',13)) ecrire(c,'mêmes traits',XT+40,360,54*zz(T,K('02-codages',13)),QD_COTE);
        if(T>=tl) ecrire(c,'= même longueur',XT+40,440,54*zz(T,tl),QD_COTE);
        return; }
      if(T>=S.sit){ /* Selma et ses carreaux à 4 côtés ; elle lit les codages */
        nqSelma(c,55,745,1.3,T,T>=K('01-situation',12)&&T<K('01-situation',19)?'leve':'bas');
        const t0=K('01-situation',6), t4=K('01-situation',17), tco=K('01-situation',25);
        if(T>=t0){ nqCarreau(c,SIT_C,NQ_TUILES[0],{u:ap(T,t0),droits:T>=tco?[0,1,2,3]:[],cotes:T>=tco?[1,1,1,1]:[0,0,0,0],nom:'sit carré'});
          nqCarreau(c,SIT_R,NQ_TUILES[1],{u:ap(T,t0+.3),droits:T>=tco+.3?[0,1,2,3]:[],nom:'sit rect'});
          nqCarreau(c,SIT_L,NQ_TUILES[2],{u:ap(T,t0+.6),cotes:T>=tco+.6?[1,1,1,1]:[0,0,0,0],nom:'sit losange'}); }
        if(T>=K('01-situation',4)) ecrire(c,'mosaïste',900,120,54*zz(T,K('01-situation',4)),'#ffd43b');
        if(T>=t4) ecrire(c,'carreaux',900,270,52*zz(T,t4),CRAIE.blanc);
        if(T>=t4) ecrire(c,'à 4 côtés',900,335,52*zz(T,t4),CRAIE.blanc);
        if(T>=tco){ const z=zz(T,tco); ecrire(c,'Elle lit',900,480,52*z,QD_COTE); ecrire(c,'les codages',900,545,52*z,QD_COTE); }
        return; }
    } });
  return film;
};
