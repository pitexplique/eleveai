/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 06 : LE MESSAGE DU JARDIN. Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo reçoit un message : « mon jardin a 4 côtés égaux ». Il dessine un carré… mais le message ne dit rien
   sur les angles (C : un losange est le seul nom sûr). Il redessine un losange. Commentaire : 4 côtés égaux ET
   4 angles droits, quel nom ?
   ⛔⛔ Le dessin ne contredit jamais la réponse : après la réponse, le losange n'a AUCUN angle droit codé.
   ============================================================ */
const LN_X=528, LN_R=800;                   /* le papier en haut au centre ; la figure à gauche, le texte à droite */
const LN_C=qdCarre(370,420,300);              /* le carré (son erreur) */
const LN_L=qdLosange(370,420,230,150);         /* le losange : 4 côtés égaux, pas d'angle droit */

function lnMessage(c,brille=-1){ /* le petit papier en haut : « Mon jardin a / 4 côtés égaux » */
  c.fillStyle='#fff8e1'; c.globalAlpha=.92; c.fillRect(LN_X-280,28,560,150); c.globalAlpha=1;
  c.strokeStyle='#c0803f'; c.lineWidth=5; c.strokeRect(LN_X-280,28,560,150);
  ecrire(c,'Mon jardin a',LN_X,70,46,'#3b2a1a'); ecrire(c,'4 côtés égaux',LN_X,135,54,brille===1?'#2b8a3e':'#3b2a1a'); }

FILMS['lien']=function(outils){
  const DUR={'00-accroche':9.69,'01-relire':5.71,'02-question':15.53,'02b-reponse':9.04,'03-ouf':5.28,'04-commentaire':8.75,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-relire':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  qdVerifier(LN_C,[0,1,2,3],[1,1,1,1],'lien carré'); qdVerifier(LN_L,[],[1,1,1,1],'lien losange');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-relire',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tMsg=m0(2), tCotes=m0(7), tCarre=m0(13), tDess=m0(15), tCoins=m0(17);
  const cCotes=m1(5), cRien=m1(9), cAngles=m1(12);
  const tB=mr(1), rPour=mr(9);
  const oLos=m3(3), oResp=m3(4);
  const cQuad=m4(2), cNom=m4(12), tRep=m4(16);
  const finTitre=tMsg-.08, finR=rPour-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 4 côtés égaux ET 4 angles droits, son nom ? */
      const D=qdCarre(528,440,300); qdFigure(c,D,{noms:'',droits:[0,1,2,3],cotes:[1,1,1,1],op:.3,nom:'lien défi'});
      if(T>=cNom) ecrire(c,'?',528,440,130*zoom(T,cNom,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=tMsg) { c.globalAlpha=borne01((T-tMsg)/.5); lnMessage(c,(T>=tCotes&&T<tCarre)||(T>=cCotes&&T<q)?1:-1); c.globalAlpha=1; }
    if(T<q){ /* il dessine un carré, puis relit le message */
      if(T>=tDess){ const u=borne01((T-tDess)/1.2); qdTrace(c,LN_C,u); if(u>=1) qdCotes(c,LN_C,[1,1,1,1]); }
      if(T>=tCoins) qdCoins(c,LN_C,[0,1,2,3],30);
      if(T>=tCarre&&T<tes) ecrire(c,'un carré ?',LN_R,420,60,CRAIE.jaune);
      if(T>=tes){
        if(T>=cAngles) { const z=zoom(T,cAngles,.4); ecrire(c,'Et les',LN_R,380,62*z,CRAIE.faux); ecrire(c,'angles ?',LN_R,460,62*z,CRAIE.faux); }
        else if(T>=cRien) ecrire(c,'Rien sur…',LN_R,420,60,CRAIE.blanc); }
      tab.maj(); return; }
    if(T<ouf){ /* après la réponse : le losange, 4 côtés égaux, aucun angle droit */
      if(T>=finR){ qdTrace(c,LN_L,1); qdCotes(c,LN_L,[1,1,1,1]); ecrire(c,'un losange',LN_R,420,62*zoom(T,finR,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : il redessine le losange, le message est respecté */
    const u=borne01((T-ouf)/1.2); qdTrace(c,LN_L,T>=oLos?1:u); if(T>=oLos||u>=1) qdCotes(c,LN_L,[1,1,1,1]);
    if(T>=oResp) { const z=zoom(T,oResp,.4); ecrire(c,'Message',LN_R,380,62*z,CRAIE.ok); ecrire(c,'respecté !',LN_R,460,62*z,CRAIE.ok); }
    else if(T>=oLos) ecrire(c,'un losange',LN_R,420,62,CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-relire'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('J’ai reçu')),
    ...suiteDe(tes,60,62,[a0('un message :'),a0('mon jardin a 4 côtés égaux.')],[a0('Facile, c’est un carré !')],[a0('Je dessine des coins bien droits.')]),
    ...suiteDe(q,60,62,[a1('Attends… le message parle des côtés.')],[a1('Il ne dit rien sur les angles !')])
  ];
  qd('Question !');
  const phraseQ=[qd('4 côtés égaux,'),qd('et rien sur les angles.'),qd('Quel nom est sûr ?')];
  const tq=k=>mq(k)-q;
  const choix=[['un carré',tq(14),tq(16)],['un rectangle',tq(17),tq(19)],['un losange',tq(20),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('4'); const rep=[dr('4 côtés égaux suffisent'),dr('pour un losange.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Pour un carré, il faudrait aussi'),dr('4 angles droits.')]),
    ...suiteDe(com,60,62,[a3('Je redessine : un losange.')],[a3('Le message est respecté !')]),
    ...suiteDe(f,60,60,[a4('À toi : un quadrilatère a'),a4('4 côtés égaux et 4 angles droits.')],[a4('Quel est son nom ?'),a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="28" width="170" height="70" fill="#fff8e1" stroke="#c0803f" stroke-width="4"/>`+
    `<text x="125" y="74" font-family="Segoe UI" font-weight="800" font-size="30" fill="#3b2a1a" text-anchor="middle">4 côtés =</text>`+
    `<polygon points="125,115 190,170 125,225 60,170" fill="#74c0fc" fill-opacity=".3" stroke="#74c0fc" stroke-width="6"/>`+
    `<text x="270" y="170" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'4 côtés égaux…<br>quel nom est sûr ?'+PARI,mini);
  return { clips,FIN,titre:'Le message du jardin',ceinture:0,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<tes){ T<tCarre?g.montre():g.fier(); }
      else if(T<q){ T<cRien?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oResp?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
