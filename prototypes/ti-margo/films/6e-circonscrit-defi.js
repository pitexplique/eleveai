/* ============================================================
   Série Cercle circonscrit 6e — ÉPISODE 03 : LES TROIS CAILLOUX. Outils : films/6e-commun.js + 6e-circonscrit.js.
   Trois cailloux bien alignés : la médiatrice du premier segment, celle du deuxième… elles sont parallèles,
   elles ne se croisent pas : pas de centre. Question : combien de cercles ? (C : aucun.) Ti Margo pousse un
   caillou hors de la ligne : les médiatrices se croisent, et voilà le cercle.
   Commentaire : trois points non alignés, combien de cercles passent par les trois ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Les cailloux à gauche, le texte à droite (x ≈ 850) */
const DE_Y=430, DE_P=[[140,DE_Y],[330,DE_Y],[520,DE_Y]], DE_BH=[330,290], DE_XR=850;
const DE_O=ciCentre(DE_P[0],DE_BH,DE_P[2]), DE_R=Math.hypot(DE_P[0][0]-DE_O[0],DE_P[0][1]-DE_O[1]);

/* Un caillou gris (centre x, y) et sa lettre dessous */
function deCaillou(c,x,y,nom,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,30,22,.2,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-8,-8,9,5,.2,0,7); c.fill(); c.restore();
  if(nom) ecrire(c,nom,x,y+64,48,CRAIE.blanc); }
/* Une droite verticale (une médiatrice des cailloux alignés), tracée de u = 0 à 1 */
function deVert(c,x,u,coul){ segCraie(c,x,DE_Y-300,x,DE_Y+230,u,coul,8); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':6.24,'01-tracer':8.68,'02-question':14.6,'02b-reponse':9.32,'03-ouf':7.66,'04-commentaire':8.58,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.6,'01-tracer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tra,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tracer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tVais=m0(4);
  const tMed1=m1(0), tMed2=m1(4), tCroisent=m1(7), tCentre=m1(12);
  const tC=mr(1), rIl=mr(12);
  const oPousse=m3(1), oMed=m3(8), oCercle=m3(12);
  const cTrois=m4(2), cCombien=m4(8), tRep=m4(15);
  const finTitre=m0(4)-.08, finR=rIl-.08;
  const x1=(DE_P[0][0]+DE_P[1][0])/2, x2=(DE_P[1][0]+DE_P[2][0])/2;

  function alignes(c,T){ c.setLineDash([16,12]); segCraie(c,60,DE_Y,620,DE_Y,1,'rgba(255,212,59,.7)',5); c.setLineDash([]);
    DE_P.forEach(([x,y],k)=>deCaillou(c,x,y,'ABC'[k],zoom(T,finTitre+.1+k*.25,.3))); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : trois points non alignés, combien de cercles ? */
      if(T>=cTrois){ deCaillou(c,...DE_P[0],'A'); deCaillou(c,...DE_BH,'',1); ecrire(c,'B',DE_BH[0],DE_BH[1]-64,48,CRAIE.blanc); deCaillou(c,...DE_P[2],'C');
        ecrire(c,'Pas alignés',DE_XR,150,56,CRAIE.ok); }
      if(T>=cCombien){ ecrire(c,'Combien',DE_XR,280,58,CRAIE.jaune); ecrire(c,'de cercles ?',DE_XR,350,58,CRAIE.jaune); ecrire(c,'?',DE_XR,480,130*zoom(T,cCombien,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* l'accroche : les cailloux alignés ; deux médiatrices parallèles, pas de centre */
      alignes(c,T);
      if(T>=tVais&&T<tMed1) ecrire(c,'Un cercle',DE_XR,200,62*zoom(T,tVais,.4),CI_CERC), ecrire(c,'par les 3 ?',DE_XR,275,62,CI_CERC);
      if(T>=tMed1){ deVert(c,x1,(T-tMed1)/.8,CI_MED); ecrire(c,'Médiatrice 1',DE_XR,110,54,CI_MED); }
      if(T>=tMed2){ deVert(c,x2,(T-tMed2)/.8,CI_MED2); ecrire(c,'Médiatrice 2',DE_XR,185,54,CI_MED2); }
      if(T>=tCroisent){ const y=DE_Y-230; c.strokeStyle=CI_FAUX; c.lineWidth=6; c.beginPath(); c.moveTo(x1+14,y); c.lineTo(x2-14,y);
        c.moveTo(x1+34,y-18); c.lineTo(x1+14,y); c.lineTo(x1+34,y+18); c.moveTo(x2-34,y-18); c.lineTo(x2-14,y); c.lineTo(x2-34,y+18); c.stroke();
        ecrire(c,'Parallèles :',DE_XR,300,56,CRAIE.faux); ecrire(c,'pas de',DE_XR,360,52,CRAIE.faux); ecrire(c,'croisement',DE_XR,415,52,CRAIE.faux); }  // sur deux lignes : ne déborde plus du tableau
      if(T>=tCentre) ecrire(c,'Pas de centre !',DE_XR,490,62*zoom(T,tCentre,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : il faut trois points non alignés */
      alignes(c,99); deVert(c,x1,1,CI_MED); deVert(c,x2,1,CI_MED2);
      ecrire(c,'Il faut',DE_XR,170,62,CRAIE.blanc); ecrire(c,'3 points',DE_XR,245,62,CRAIE.blanc); ecrire(c,'non alignés',DE_XR,320,62*zoom(T,rIl,.3),CRAIE.ok);
      tab.maj(); return; }
    /* ouf : B sort de la ligne ; les médiatrices se croisent ; le cercle */
    const u=lisse(borne01((T-oPousse)/1.0)), b=[DE_P[1][0],DE_Y+(DE_BH[1]-DE_Y)*u];
    c.setLineDash([16,12]); segCraie(c,60,DE_Y,620,DE_Y,1,'rgba(255,212,59,.35)',5); c.setLineDash([]);
    deCaillou(c,...DE_P[0],'A'); deCaillou(c,...b,''); ecrire(c,'B',b[0],b[1]-64,48,CRAIE.blanc); deCaillou(c,...DE_P[2],'C');
    if(T>=oPousse) ecrire(c,'Hors de la ligne',DE_XR,110,50,CRAIE.jaune);
    if(T>=oMed){ ciMed(c,DE_P[0],DE_BH,(T-oMed)/.7,CI_MED,DE_O,60,140); ciMed(c,DE_BH,DE_P[2],(T-oMed-.3)/.7,CI_MED2,DE_O,60,140);
      if(T>=oMed+1){ croixCraie(c,...DE_O,'',CRAIE.blanc); ecrire(c,'Elles se',DE_XR,210,56,CRAIE.ok); ecrire(c,'croisent !',DE_XR,275,56,CRAIE.ok); } }
    if(T>=oCercle){ cercleCraie(c,...DE_O,DE_R,(T-oCercle)/1.0,CI_CERC,8,Math.PI); ecrire(c,'Mon cercle !',DE_XR,420,64*zoom(T,oCercle,.4),CI_CERC); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tracer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Trois cailloux,'),a0('bien alignés.')),
    ...suiteDe(tra,60,62,[a0('Je vais tracer un cercle'),a0('qui passe par les trois !')]),
    ...suiteDe(q,60,62,[a1('Médiatrice du premier segment…'),a1('médiatrice du deuxième…')],[a1('Elles ne se croisent pas !')],[a1('Je n’ai pas de centre !')])];
  qd('Question !');
  const phraseQ=[qd('Trois points sont alignés.'),qd('Combien de cercles'),qd('passent par les trois ?')];
  const tq=k=>mq(k)-q;
  const choix=[['un seul',tq(12),tq(14)],['deux',tq(15),tq(16)],['aucun',tq(17),tq(18)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Les médiatrices sont parallèles :'),dr('pas de centre, pas de cercle.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Il faut trois points'),dr('non alignés.')]),
    ...suiteDe(com,60,62,[a3('Je pousse un caillou'),a3('hors de la ligne…')],[a3('Les médiatrices se croisent !')],[a3('Et voilà mon cercle.')]),
    ...suiteDe(f,60,58,[a4('À toi : trois points'),a4('ne sont pas alignés.')],[a4('Combien de cercles'),a4('passent par les trois ?')],[a4('Réponds en commentaire !')]));

  /* (relecture HD 03/12) suiteDe ouvre chaque bulle 0,08 s AVANT son premier mot : la bulle paraissait VIDE
     (« Combien de cercles », 0:56). Ici la bulle suivante s'ouvre au premier mot dit, la précédente reste jusque-là. */
  for(let k=0;k<groupes.length;k++){ const g=groupes[k], t0=g.phrases[0][0];
    if(Math.abs(g.de-(t0-.08))<1e-6){ if(k&&Math.abs(groupes[k-1].a-g.de)<1e-6) groupes[k-1].a=t0; g.de=t0; } }

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="30" y1="150" x2="230" y2="150" stroke="#ffd43b" stroke-width="4" stroke-dasharray="12 8"/>`+
    `<ellipse cx="55" cy="150" rx="17" ry="12" fill="#adb5bd"/><ellipse cx="130" cy="150" rx="17" ry="12" fill="#adb5bd"/><ellipse cx="205" cy="150" rx="17" ry="12" fill="#adb5bd"/>`+
    `<text x="275" y="165" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Un cercle par<br>3 points alignés ?'+PARI,mini);
  return { clips,FIN,titre:'Les trois cailloux',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tra,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tra) g.fier();
      else if(T<q){ T<tCroisent?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oCercle?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
