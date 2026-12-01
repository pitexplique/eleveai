/* ============================================================
   Série Ti Margo, calcul CP — SHORT 16 : « Les étoiles du jeu » (micro cp_calcul_complement_dizaine), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-complement-dizaine-short.json.
   Un tableau d'étoiles en rangées de dix : 46 (4 rangées et 6), je veux 50. Bonne réponse C (4) ; 6 et 4, amis de dix ; 46 + 4 = 50.
   Commentaire : 61 + … = 70 (6 rangées et 1 étoile, 9 places vides). Ceinture blanche.
   ============================================================ */
FILMS['complement-dizaine']=function(outils){
  const DUR={'00-accroche':6.745,'01-question':12.47,'01b-reponse':7.955,'02-commentaire':8.075,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tJai=m0("J'ai"), t46=m0('quarante-six'), t50=m0('cinquante');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tSix=mr('Six'), tQuatre=mr('quatre'), tAmis=mr('amis'), tQS=mr('Quarante-six'), tPlus=mr('plus'), tQuatre2=mr('quatre',2), tCinquante=mr('cinquante');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t61=mc('soixante'), tPlusC=mc('plus'), tCombienC=mc('combien'), t70=mc('soixante-dix'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* une étoile à cinq branches : pleine (jaune) ou vide (pointillés) */
  function etoileE(c,x,y,R,{vide=false,z=1,lueur=0,T=0}={}){ if(z<=0) return; R*=Math.min(1.2,z);
    if(lueur>0) lueurCP(c,x,y,R*1.45,lueur);
    c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?R*.45:R; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath();
    if(vide){ c.strokeStyle=`rgba(255,212,59,${.5+.3*Math.sin(T*3)})`; c.lineWidth=3; c.setLineDash([7,6]); c.stroke(); c.setLineDash([]); return; }
    c.fillStyle='#fcc419'; c.fill(); c.strokeStyle='#e67700'; c.lineWidth=3; c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x-R*.18,y-R*.2,R*.16,0,7); c.fill(); }
  /* une grille de rangées de dix : n étoiles pleines, jusqu'à m places */
  const GX=i=>205+i*72;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 61 + … = 70 */
      ecrire(c,'61 + … = 70',528,85,104*zoom(T,t61,.4),CRAIE.blanc);
      for(let k=0;k<7;k++) for(let i=0;i<10;i++){ const n=k*10+i; const y=185+k*72;
        if(n<61){ if(T>=t61+k*.08) etoileE(c,GX(i),y,26,{z:zoom(T,t61+k*.08,.4)}); }
        else if(T>=tCombienC) etoileE(c,GX(i),y,26,{vide:true,T}); }
      if(T>=t70) rondNombreE(c,'70',975,185+6*72,40,{z:zoom(T,t70,.5),coul:CRAIE.ok});
      tab.maj(); return; }

    /* le panneau du jeu */
    c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(150,150,770,420,26); c.fill(); c.strokeStyle='#fcc419'; c.lineWidth=6; c.stroke();
    const enRep=T>=r;
    for(let k=0;k<5;k++) for(let i=0;i<10;i++){ const n=k*10+i, x=GX(i), y=200+k*80;
      if(n<46){ if(T<t46+k*.12) continue;
        const lu=enRep&&k===4&&T>=tSix&&T<tQS?.8:0;
        etoileE(c,x,y,30,{z:enRep?1:zoom(T,t46+k*.12,.4),lueur:lu}); }
      else { if(T<t50) continue; const j=n-46, tp=tQuatre+j*.22;
        if(enRep&&T>=tp) etoileE(c,x,y,30,{z:zoom(T,tp,.4),lueur:T<tQS?.8:0});
        else etoileE(c,x,y,30,{vide:true,T}); } }
    if(!enRep){
      if(T>=t46) rondNombreE(c,'46',85,360,52,{z:zoom(T,t46,.5)});
      if(T>=t50) rondNombreE(c,'50',985,520,52,{z:zoom(T,t50,.5),coul:CRAIE.ok});
      if(T>=tQCombien) ecrire(c,'?',GX(7),640,120*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      if(T>=tSix) formuleE(c,T,528,640,['6','+','4','=','10'],[tSix,tQuatre,tQuatre,tAmis,tAmis],80,[CRAIE.r0,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tQS){ bandeauE(c,528,75,640,110,entreE(T,tQS-.2,tQS+.1));
        formuleE(c,T,528,75,['46','+','4','=','50'],[tQS,tPlus,tQuatre2,tCinquante,tCinquante],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'étoiles encore ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('46 + 4 = 50',[tQS,tPlus,tQuatre2,tCinquante,tCinquante]);

  poserMiniature(outils,q-.3,'46 + ?<br>= 50',ardoiseMini([['46 étoiles','#ffd43b'],['je veux 50']]));
  return { clips,FIN,titre:'Les étoiles du jeu',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['6',tq('A'),tq('six')],['96',tq('B'),tq('quatre-vingt-seize')],['4',tq('C'),tq('quatre')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCinquante?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
