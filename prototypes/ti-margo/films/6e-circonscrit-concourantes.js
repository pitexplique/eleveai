/* ============================================================
   Série Cercle circonscrit 6e — ÉPISODE 01 : LE LOUP DANS LA COUR. Outils : films/6e-commun.js + 6e-circonscrit.js.
   Trois copains A, B, C jouent au loup. Ti Margo veut être à la même distance des trois : la médiatrice de [AB],
   puis celle de [BC] ; elles se croisent. Faut-il la troisième ? (Q : B, deux suffisent.) La troisième passe pile par
   le point : elles sont concourantes. Commentaire : OA = 7 cm, combien mesure OB ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La cour à gauche, le texte à droite (x ≈ 860) */
const CC_P=[[120,560],[540,500],[250,150]], CC_XR=860;
const CC_COUL=['#ff8787','#74c0fc','#ffd43b'];
const CC_O=ciCentre(...CC_P);

function ccCour(c){ c.fillStyle='#9c6b3c'; c.beginPath(); c.roundRect(14,30,640,670,20); c.fill();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.setLineDash([16,14]); c.beginPath(); c.arc(330,365,120,0,7); c.stroke(); c.setLineDash([]); }
/* Un copain vu de dessus : la tête, les épaules (centre x, y), sa lettre à côté */
function ccCopain(c,[x,y],coul,nom,z=1,dx=-52,dy=0){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle=coul; c.beginPath(); c.ellipse(0,10,36,21,0,0,7); c.fill(); c.fillStyle='#e0ac69'; c.beginPath(); c.arc(0,-12,21,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,-18,17,Math.PI,0); c.fill(); c.restore(); if(nom) ecrire(c,nom,x+dx,y+dy,52,CRAIE.blanc); }
/* Ti Margo vu de dessus : un rond vert et « moi » */
function ccMoi(c,x,y){ c.fillStyle='#51cf66'; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.stroke(); }

FILMS['concourantes']=function(outils){
  const DUR={'00-accroche':9.93,'01-tracer':8.55,'02-question':18.73,'02b-reponse':9.13,'03-ouf':7.25,'04-commentaire':11.74,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-tracer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tra,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tracer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };
  const tCopains=m0(1), tA=m0(2), tB0=m0(3), tC=m0(5), tMeme=m0(15), tTrace=m0(19);
  const tBC=m1(0), tCroisent=m1(6), tTroisieme=m1(14);
  const tB=mr(1), rDeux=mr(2), rLa=mr(5), rConc=mr(15);
  const oTrace=m3(1), oPile=m3(8), oCours=m3(13);
  const c7=m4(17), cCombien=m4(19), tRep=m4(23);
  const finTitre=m0(9)-.08, finR=rLa-.08;

  function cour(c,T){ ccCour(c);
    ccCopain(c,CC_P[0],CC_COUL[0],T>=tA?'A':'',zoom(T,tCopains,.3),-62,10);
    ccCopain(c,CC_P[1],CC_COUL[1],T>=tB0?'B':'',zoom(T,tCopains+.25,.3),62,10);
    ccCopain(c,CC_P[2],CC_COUL[2],T>=tC?'C':'',zoom(T,tCopains+.5,.3),-62,0); }
  const med1=(c,u)=>ciMed(c,CC_P[0],CC_P[1],u,CI_MED,CC_O,110,120),
        med2=(c,u)=>ciMed(c,CC_P[1],CC_P[2],u,CI_MED2,CC_O,110,120),
        med3=(c,u)=>ciMed(c,CC_P[0],CC_P[2],u,CI_MED3,CC_O,110,120);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : O, OA = 7 cm, OB = ? */
      cour(c,99); med1(c,1); med2(c,1); med3(c,1); croixCraie(c,CC_O[0],CC_O[1],'',CRAIE.blanc);
      ecrire(c,'O',CC_O[0]+44,CC_O[1]+4,52,CRAIE.blanc);
      if(T>=c7){ tiretCraie(c,CC_O,CC_P[0],CI_MIL); etiqCraie(c,'7 cm',(CC_O[0]+CC_P[0][0])/2-40,(CC_O[1]+CC_P[0][1])/2+40,46,CI_MIL);
        ecrire(c,'OA = 7 cm',CC_XR,150,66*zoom(T,c7,.4),CI_MIL); }
      if(T>=cCombien){ tiretCraie(c,CC_O,CC_P[1],CRAIE.jaune); etiqCraie(c,'?',(CC_O[0]+CC_P[1][0])/2+20,(CC_O[1]+CC_P[1][1])/2-44,58,CRAIE.jaune);
        ecrire(c,'OB = ?',CC_XR,290,80*zoom(T,cCombien,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* l'accroche : trois copains ; la médiatrice de [AB], puis celle de [BC] ; elles se croisent */
      cour(c,T);
      if(T>=tMeme&&T<tTrace) ecrire(c,'?',330,365,150*zoom(T,tMeme,.4),CRAIE.jaune);
      if(T>=tTrace){ med1(c,(T-tTrace-.5)/.9); ecrire(c,'Médiatrice',CC_XR,120,54,CI_MED); ecrire(c,'de [AB]',CC_XR,185,54,CI_MED); }
      if(T>=tBC){ med2(c,(T-tBC-.4)/.9); ecrire(c,'Médiatrice',CC_XR,280,54,CI_MED2); ecrire(c,'de [BC]',CC_XR,345,54,CI_MED2); }
      if(T>=tCroisent){ croixCraie(c,CC_O[0],CC_O[1],'',CRAIE.blanc); cercle(c,CC_O[0],CC_O[1],36,CRAIE.blanc,(T-tCroisent)/.4); }
      if(T>=tTroisieme){ ecrire(c,'La 3e ?',CC_XR,480,72*zoom(T,tTroisieme,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : deux suffisent ; la troisième passera par le même point */
      cour(c,99); med1(c,1); med2(c,1); croixCraie(c,CC_O[0],CC_O[1],'',CRAIE.blanc);
      ecrire(c,'2 suffisent !',CC_XR,140,62,CRAIE.ok);
      ecrire(c,'La 3e passe',CC_XR,270,54,CI_MED3); ecrire(c,'par le même',CC_XR,335,54,CI_MED3); ecrire(c,'point.',CC_XR,400,54,CI_MED3);
      if(T>=rConc) ecrire(c,'Concourantes',CC_XR,520,56*zoom(T,rConc,.4),CRAIE.jaune);
      tab.maj(); return; }
    /* ouf : la troisième passe pile par le point ; Ti Margo y court */
    cour(c,99); med1(c,1); med2(c,1); croixCraie(c,CC_O[0],CC_O[1],'',CRAIE.blanc);
    if(T>=oTrace){ med3(c,(T-oTrace-.3)/1.1); ecrire(c,'Médiatrice',CC_XR,120,54,CI_MED3); ecrire(c,'de [AC]',CC_XR,185,54,CI_MED3); }
    if(T>=oPile){ cercle(c,CC_O[0],CC_O[1],40,CRAIE.ok,(T-oPile)/.4); ecrire(c,'Pile au',CC_XR,320,62*zoom(T,oPile,.4),CRAIE.ok); ecrire(c,'même point !',CC_XR,390,62*zoom(T,oPile,.4),CRAIE.ok); }
    if(T>=oCours){ const u=lisse(borne01((T-oCours)/1.2)); ccMoi(c,960+(CC_O[0]-960)*u,640+(CC_O[1]-640)*u); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tracer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Trois copains,'),a0('A, B et C, jouent au loup.')),
    ...suiteDe(tra,60,62,[a0('Je veux me placer à la même'),a0('distance des trois !')],[a0('Je trace la médiatrice de [AB]…')])];
  a0.saute(1);
  groupes.push(...suiteDe(q,60,62,[a1('Puis la médiatrice de [BC]…')],[a1.saute(1)('Elles se croisent !')],[a1('Il me faut sûrement la troisième,'),a1('pour être sûr ?')]));
  qd('Question !');
  const phraseQ=[qd('Pour trouver le point'),qd('à égale distance'),qd('des trois copains,'),qd('combien de médiatrices'),qd('faut-il tracer, au minimum ?')];  // lignes courtes : plus de mot seul en fin de ligne
  const tq=k=>mq(k)-q;
  const choix=[['3 médiatrices',tq(18),tq(20)],['2 médiatrices',tq(21),tq(23)],['1 seule médiatrice',tq(24),tq(27)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Deux médiatrices suffisent.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('La troisième passe forcément'),dr('par le même point :')],[dr('elles sont concourantes.')]),
    ...suiteDe(com,60,62,[a3('Je trace quand même la troisième…')],[a3('Elle passe pile par mon point !')],[a3('Je cours m’y placer.')]),
    ...suiteDe(f,60,58,[a4('À toi : O est le point commun'),a4('des médiatrices d’un triangle ABC.')],[PH(m4,'OA = 7 cm.',[14,16,17,17]),PH(m4,'Combien mesure OB ?',[19,20,21,21])],[PH(m4,'Réponds en commentaire !',[23,24,25,25])]));

  const [ox,oy]=CC_O;
  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<polygon points="40,215 200,195 110,45" fill="none" stroke="#ffd43b" stroke-width="6"/>`+
    `<line x1="120" y1="250" x2="125" y2="60" stroke="#f783ac" stroke-width="6"/><line x1="200" y1="90" x2="60" y2="160" stroke="#b197fc" stroke-width="6"/>`+
    `<text x="270" y="165" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'2 médiatrices<br>ou 3 ?'+PARI,mini);
  return { clips,FIN,titre:'Le loup dans la cour',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tra,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tra) g.montre();
      else if(T<q){ T<tTroisieme?g.montre():g.reflechit(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPile?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
