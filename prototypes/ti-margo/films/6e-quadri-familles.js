/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 09 : LE CARRÉ A DEUX FAMILLES. Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo range ses cartes en familles : le carré chez les carrés, « surtout pas chez les rectangles »… mais il a
   4 angles droits (C : un carré est un rectangle particulier). Il le met chez les rectangles ET chez les
   losanges : deux familles. Commentaire : un rectangle est-il toujours un carré ?
   Short : ceinture blanche (la ceinture bleue est celle du paysage).
   ============================================================ */
const FA_X=528;
const FA_BACS=[[290,'Carrés'],[766,'Rectangles']];     /* deux bacs en bas de l'ardoise */

function faBac(c,x,nom){ c.strokeStyle='#c0803f'; c.lineWidth=6; c.globalAlpha=.9; c.strokeRect(x-200,290,400,270); c.globalAlpha=1;
  ecrire(c,nom,x,335,48,CRAIE.blanc); }
function faCarte(c,x,y,s,droits=false){ const P=qdCarre(x,y,s); polyCraie(c,P,QD_FIG,.35,6); if(droits) qdCoins(c,P,[0,1,2,3],20); }
function faRect(c,x,y,droits=true){ const P=qdRect(x,y,170,100); polyCraie(c,P,QD_FIG,.35,6); if(droits) qdCoins(c,P,[0,1,2,3],20); }
function faCroix(c,x,y,s=40,coul=CRAIE.faux){ segCraie(c,x-s,y-s,x+s,y+s,1,coul,9); segCraie(c,x-s,y+s,x+s,y-s,1,coul,9); }
function faEllipse(c,x,y,rx,ry,coul,u=1){ c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+u*2*Math.PI); c.stroke(); }

FILMS['familles']=function(outils){
  const DUR={'00-accroche':7.8,'01-hesiter':4.44,'02-question':15.6,'02b-reponse':6.33,'03-ouf':6.97,'04-commentaire':6.37,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-hesiter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  qdVerifier(qdCarre(0,0,130),[0,1,2,3],[1,1,1,1],'familles carte'); qdVerifier(qdRect(0,0,170,100),[0,1,2,3],[],'familles rectangle');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-hesiter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tCartes=m0(3), tCarre=m0(7), tMets=m0(10), tPas=m0(16);
  const hAngles=m1(5), hComme=m1(8);
  const tB=mr(1), rCest=mr(8);
  const oRect=m3(5), oLos=m3(10), oDeux=m3(15);
  const cCarre=m4(7), tRep=m4(8);
  const finTitre=m0(2)-.08, finR=rCest-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un rectangle (pas carré), toujours un carré ? */
      const R=qdRect(528,400,460,250); qdFigure(c,R,{noms:'',droits:[0,1,2,3],cotes:[1,2,1,2],op:.3,nom:'familles défi'});
      if(T>=cCarre) ecrire(c,'un carré ?',FA_X,110,60*zoom(T,cCarre,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<q){ /* les bacs, la carte carrée qu'il range chez les carrés */
      if(T>=tCartes){ c.globalAlpha=borne01((T-tCartes)/.5); FA_BACS.forEach(([x,n])=>faBac(c,x,n)); c.globalAlpha=1; }
      if(T>=tCarre){ const u=T<tMets?0:borne01((T-tMets)/.7), x=528+(290-528)*u, y=200+(460-200)*u;
        faCarte(c,x,y,130,T>=hAngles); }
      if(T>=tPas&&T<tes) faCroix(c,766,455,60);
      if(T>=hComme) faRect(c,766,460,true);
      if(T>=hAngles) ecrire(c,'4 angles droits',FA_X,110,58*zoom(T,hAngles,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<ouf){ /* après la réponse : le carré va AUSSI chez les rectangles */
      if(T>=finR){ FA_BACS.forEach(([x,n])=>faBac(c,x,n)); faCarte(c,290,460,130,true);
        const u=borne01((T-finR)/.7); faRect(c,690,460,true); faCarte(c,528+(866-528)*u,200+(460-200)*u,110,true);
        ecrire(c,'un rectangle particulier',FA_X,110,52*zoom(T,finR,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : deux familles qui se chevauchent, le carré au milieu */
    faEllipse(c,400,400,290,190,QD_COTE,borne01((T-ouf)/.8)); ecrire(c,'Rectangles',250,180,46,QD_COTE);
    faRect(c,250,400,true);
    if(T>=oLos-.6){ faEllipse(c,656,400,290,190,QD_COTE2,borne01((T-oLos+.6)/.8)); ecrire(c,'Losanges',806,180,46,QD_COTE2);
      const L=qdLosange(806,400,80,110); polyCraie(c,L,QD_FIG,.35,6); qdCotes(c,L,[1,1,1,1]); }
    faCarte(c,528,400,120,true); qdCotes(c,qdCarre(528,400,120),[1,1,1,1]);
    if(T>=oDeux) ecrire(c,'Deux familles !',FA_X,95,60*zoom(T,oDeux,.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-hesiter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je range')),
    ...suiteDe(tes,60,62,[a0('mes cartes en familles !')],[a0('Ce carré, je le mets'),a0('chez les carrés…')],[a0('et surtout pas'),a0('chez les rectangles !')]),
    ...suiteDe(q,60,62,[a1('Hum… mais il a bien'),a1('4 angles droits,')],[a1('comme les rectangles.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Un carré peut-il aller'),qd('dans la famille'),qd('des rectangles ?')];
  const tq=k=>mq(k)-q;
  const choix=[['non, jamais',tq(11),tq(13)],['seulement s’il est penché',tq(14),tq(18)],['oui, il a 4 angles droits',tq(19),tq(25)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Un'); const rep=[dr('Un carré a 4 angles droits :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('c’est un rectangle particulier.')]),
    ...suiteDe(com,60,62,[a3('Je le mets chez les rectangles…')],[a3('et aussi chez les losanges !')],[a3('Un carré, ça a deux familles.')]),
    ...suiteDe(f,60,60,[a4('À toi : un rectangle'),a4('est-il toujours un carré ?')],[a4('Réponds oui ou non en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<ellipse cx="110" cy="130" rx="90" ry="80" fill="none" stroke="#8ce99a" stroke-width="5"/><ellipse cx="200" cy="130" rx="90" ry="80" fill="none" stroke="#ffd43b" stroke-width="5"/>`+
    `<rect x="132" y="107" width="46" height="46" fill="#74c0fc" fill-opacity=".4" stroke="#74c0fc" stroke-width="5"/>`+
    `<text x="292" y="70" font-family="Segoe UI" font-weight="800" font-size="70" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Un carré,<br>combien de familles ?'+PARI,mini);
  return { clips,FIN,titre:'Le carré a deux familles',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinQd(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tPas?g.montre():g.fier(); }
      else if(T<q){ T<hComme?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oDeux?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
