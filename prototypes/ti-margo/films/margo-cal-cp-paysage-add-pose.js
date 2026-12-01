/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 07 : « Les perles du collier » (micro cp_add_pose), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-pose-paysage.json.
   23 perles bleues (2 fils de dix et 3), mon amie m'apporte 15 perles jaunes (1 fil de dix et 5) : je pose 23 + 15 = 38.
   Questions : où va le 6 dans 42 + 6 → B (sous le 2) ; 31 moutons + 24 chèvres → C (55). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['add-pose']=function(outils){
  const DUR={'00-accroche':10.195,'01-poser':7.165,'02-unites':6.05,'03-dizaines':7.28,'04-question':15.075,'04b-reponse':9.72,
    '05-question':16.83,'05b-reponse':10.9,'06-appris':8.59,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-poser':1,'02-unites':1,'03-dizaines':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,po,un,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPour=m0('Pour'), tVT0=m0('vingt-trois'), tAmie=m0('amie'), tQuinze0=m0('quinze'), tCombien0=m0('Combien');
  const mp=(w,n=1)=>mot('01-poser',w,n), tPose=mp('pose'), tUnitesP=mp('unités'), tDizainesP=mp('dizaines');
  const mu=(w,n=1)=>mot('02-unites',w,n), tUnitesU=mu('unités'), tDroite=mu('droite'), tTroisU=mu('Trois'), tPlusU=mu('plus'), tCinqU=mu('cinq'), tHuitU=mu('huit');
  const md=(w,n=1)=>mot('03-dizaines',w,n), tDeuxD=md('Deux'), tPlusD=md('plus'), tUnD=md('un'), tTroisD=md('trois'), tVTD=md('Vingt-trois'), tPlusD2=md('plus',2), tQuinzeD=md('quinze'), tTH=md('trente-huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQD=mq1('quarante-deux'), tSixQ=mq1('six'), tOu=mq1('Où');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tUnites1=mr1('unités'), tSous1=mr1('sous'), tQD1=mr1('Quarante-deux'), tPlus1=mr1('plus'), tSix1=mr1('six',2), tQH1=mr1('quarante-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTrente=mq2('trente'), tMoutons=mq2('moutons'), tVQ=mq2('vingt-quatre'), tChevres=mq2('chèvres'), tCombien2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tUnites2=mr2('unités'), tCinq2=mr2('cinq'), tDizaines2=mr2('dizaines'), tCinq2b=mr2('cinq',2), tCC2=mr2('Cinquante-cinq');
  const mA=(w,n=1)=>mot('06-appris',w,n), tUnitesA=mA('unités'), tCommence=mA('commence');
  const finTitre=tPour-.08;

  const BLEU='#339af0', JAUNE='#fcc419';
  /* les perles : nb fils de dix + nu perles seules, à partir de x0 ; r = le rayon d'une perle */
  function perles(c,T,x0,yBas,r,nb,nu,coul,t0,{lueur=0}={}){ const pas=r*3.2;
    for(let i=0;i<nb;i++) filDixE(c,x0+i*pas,yBas,r,10,zoom(T,t0+i*.15,.4),lueur,coul);
    for(let i=0;i<nu;i++) perleE(c,x0+nb*pas+(i%3)*r*2.3,yBas-r-(Math.floor(i/3))*r*2.3,r,coul,zoom(T,t0+nb*.15+i*.1,.4)); }

  function table(c){ c.fillStyle='#5c3d1e'; c.fillRect(0,0,1056,720); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=4;
    for(let y=60;y<720;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y+12); c.stroke(); } }

  /* question 1 : 42 (4 barres + 2 cubes) + 6 cubes ; trois façons de poser */
  const POSES=[{x:190,y:285,dec:1,l:'A'},{x:430,y:285,dec:0,l:'B'},{x:330,y:545,dec:2,l:'C'}];
  function q1Dessin(c,T){
    if(T>=tQD){ costumeE(c,14,185,17,4,2,{zb:i=>zoom(T,tQD+i*.08,.4),zu:i=>zoom(T,tQD+.35+i*.1,.4)}); rondNombreE(c,'42',195,100,38,{z:zoom(T,tQD,.5)}); }
    if(T>=tSixQ-.1){ ecrire(c,'+',264,100,64,CRAIE.jaune); costumeE(c,290,185,17,0,6,{zu:i=>zoom(T,tSixQ+i*.06,.4),ligne:3}); rondNombreE(c,'6',415,100,38,{z:zoom(T,tSixQ,.5),coul:CRAIE.ok}); }
    POSES.forEach((p,k)=>{ const t=mot('04-question',p.l)-.1; if(T<t) return; const z=zoom(T,t,.4);
      const bon=T>=r1&&k===1, faux=T>=r1&&k!==1;
      if(bon){ c.fillStyle='rgba(140,233,154,.25)'; c.beginPath(); c.roundRect(p.x-145,p.y-110,200,290,18); c.fill(); }
      rondNombreE(c,p.l,p.x-125,p.y-70,30,{z,coul:bon?CRAIE.ok:CRAIE.jaune});
      poseeCal(c,T,p.x,p.y,42,6,{taille:70,z,decalBas:p.dec,res:bon?[8,4]:null,tRes:[tQH1,tQH1]});
      if(faux) croixE(c,p.x-60,p.y+50,140,entreE(T,tB1+.2,tB1+.8)); });
  }

  /* question 2 : 31 moutons et 24 chèvres, en barres et cubes ; l'addition posée */
  function q2Dessin(c,T){
    c.fillStyle='rgba(81,207,102,.18)'; c.fillRect(0,0,500,720);
    if(T>=tTrente){ costumeE(c,20,262,24,3,1,{zb:i=>zoom(T,tTrente+i*.1,.4),zu:()=>zoom(T,tMoutons,.4)}); ecrire(c,'31 moutons',20,305,46*zoom(T,tTrente,.4),CRAIE.blanc,'left'); }
    if(T>=tVQ){ costumeE(c,20,598,24,2,4,{zb:i=>zoom(T,tVQ+i*.1,.4),zu:i=>zoom(T,tVQ+.25+i*.08,.4)}); ecrire(c,'24 chèvres',20,645,46*zoom(T,tChevres,.4),CRAIE.blanc,'left'); }
    if(T>=tCombien2){ const lu=T>=r2&&T>=tUnites2&&T<tDizaines2?1:0, ld=T>=r2&&T>=tDizaines2&&T<tCC2+1?1:0;
      poseeCal(c,T,420,260,31,24,{taille:90,z:zoom(T,tCombien2,.4),res:T>=r2?[5,5]:null,tRes:[tCinq2,tCinq2b],lueurU:lu,lueurD:ld}); }
    if(T>=r2&&T>=tCC2) rondNombreE(c,'55',380,600,54,{z:zoom(T,tCC2,.5),coul:CRAIE.ok});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      poseeCal(c,T,290,250,23,15,{taille:150,res:[8,3],tRes:[ap+.05,ap+.05],lueurU:T>=tUnitesA&&T<tCommence?1:(T>=tCommence?.6:0)});
      [[tUnitesA,'unités sous unités',300],[tCommence,'je commence à droite',420]].forEach(([t,s,y],k)=>{
        if(T>=t) ecrire(c,s,410,y,58*zoom(T,t,.4),k===1?CRAIE.ok:CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ q2Dessin(c,T); tab.maj(); return; }
    if(T>=q1){ q1Dessin(c,T); tab.maj(); return; }

    table(c);
    if(T<po){ /* les perles en grand */
      if(T>=tVT0){ perles(c,T,100,640,24,2,3,BLEU,tVT0); rondNombreE(c,'23',230,90,58,{z:zoom(T,tVT0,.5),coul:BLEU}); }
      if(T>=tQuinze0-.2){ perles(c,T,650,640,24,1,5,JAUNE,tQuinze0-.2); rondNombreE(c,'15',770,90,58,{z:zoom(T,tQuinze0,.5),coul:JAUNE}); }
      if(T>=tCombien0){ ecrire(c,'+',528,350,120*zoom(T,tCombien0,.4),CRAIE.blanc); ecrire(c,'?',528,520,150*zoom(T,tCombien0,.5),CRAIE.jaune); }
    } else { /* les perles, plus petites à gauche ; l'addition posée au milieu */
      perles(c,T,50,330,13,2,3,BLEU,0); perles(c,T,50,650,13,1,5,JAUNE,0);
      ecrire(c,'23',250,100,60,BLEU); ecrire(c,'15',220,410,60,JAUNE);
      const lu=(T>=tUnitesP&&T<tDizainesP)||(T>=un&&T<di)?1:0, ld=(T>=tDizainesP&&T<un)||(T>=di&&T<tVTD)?1:0;
      poseeCal(c,T,640,250,23,15,{taille:150,res:T>=un?[8,3]:null,tRes:[tHuitU,tTroisD],lueurU:lu,lueurD:ld,z:zoom(T,tPose,.4)});
      if(T>=un&&T<tVTD){ if(T>=tTroisU) ecrire(c,'3 + 5 = 8',890,600,56,CRAIE.r0); if(T>=tDeuxD) ecrire(c,'2 + 1 = 3',890,670,56,CRAIE.r1); }
      if(T>=tDroite&&T<di){ const u=entreE(T,tDroite-.3,tDroite+.3); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=7;
        c.beginPath(); c.moveTo(900,240); c.lineTo(900-90*u,240); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(800,240); c.lineTo(830,222); c.lineTo(830,258); c.closePath(); c.fill(); } }
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Où'); const phrase1=[qa('Où va le six ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien d'animaux ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['sous le 4',tqa('A'),tqa('quatre')],['sous le 2',tqa('B'),tqa('deux')],['à côté du 4',tqa('C'),tqa('quatre',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('42 + 6 = 48',[tQD1,tPlus1,tSix1,tQH1,tQH1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['54',tqb('A'),tqb('cinquante-quatre')],['45',tqb('B'),tqb('quarante-cinq')],['55',tqb('C'),tqb('cinquante-cinq')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('31 + 24 = 55',[tCC2,tCC2,tCC2,tCC2,tCC2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-poser')-.4,'Poser<br>une addition');
  return { clips,FIN,titre:'Les perles du collier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,po,un,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tTH&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
