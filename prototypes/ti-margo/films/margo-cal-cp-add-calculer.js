/* ============================================================
   Série Ti Margo, calcul CP — SHORT 04 : « La tour de cubes » (micro cp_add_calculer), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-calculer-short.json.
   Ma tour a 8 cubes, j'en pose 2 dessus : combien ? Bonne réponse A (10) ; je pars de 8, j'avance de 2 : 9, 10.
   Commentaire : 3 + 6, pars du grand nombre. Ceinture blanche.
   ============================================================ */
FILMS['add-calculer']=function(outils){
  const DUR={'00-accroche':5.89,'01-question':11.9,'01b-reponse':7.53,'02-commentaire':8.3,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tMa=m0('Ma'), tHuit0=m0('huit'), tPose=m0('pose'), tDeux0=m0('deux');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tPars=mr('pars'), tHuit=mr('huit'), tAvance=mr("j'avance"), tDeux=mr('deux'), tNeuf=mr('neuf'), tDix=mr('dix'), tDix2=mr('dix',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tPlusC=mc('plus'), tSixC=mc('six'), tPars2=mc('Pars'), tGrand=mc('grand'), tDis=mc('Dis-le');
  const finTitre=tMa-.08;

  /* un cube de la tour, en brique large (lisible de loin) : (x, yBas) = le milieu du bas ; h = la hauteur */
  function brique(c,x,yBas,h,coul,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z), w=h*1.9; c.save(); c.translate(x,yBas-h/2); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,0,w*.6,lueur*.8);
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
    for(const dx of [-w*.25,w*.25]){ c.beginPath(); c.roundRect(dx-w*.1,-h/2-h*.16,w*.2,h*.2,4); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(-w/2,-h/2,w,h,8); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.roundRect(-w*.42,-h*.36,w*.3,h*.18,5); c.fill(); c.restore(); }
  const cubeE=(c,x,y,s,coul,z,lueur)=>brique(c,x,y,s,coul,z,lueur);
  const S=60, TX=330, TY=690;            /* la tour : hauteur des cubes, pied */
  const COUL=['#ff6b6b','#4dabf7','#fcc419','#51cf66','#cc5de8','#ff922b','#22b8cf','#f783ac'];
  const HAUT=[[700,330],[700,420]];      /* les 2 cubes tenus au-dessus, à droite */
  const posTour=k=>[TX,TY-k*S];

  function decor(c){ c.fillStyle='#2b3a55'; c.fillRect(0,0,1056,720); c.fillStyle='#8a5a2b'; c.fillRect(0,TY,1056,30); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 3 cubes et 6 cubes : je pars du grand nombre */
      decor(c);
      const lue=T>=tPars2&&T<tDis+1?.8:0;
      for(let k=0;k<3;k++) if(T>=tTroisC+k*.1) cubeE(c,300,TY-k*S*1.3,S*1.3,'#ff6b6b',zoom(T,tTroisC+k*.1,.4));
      for(let k=0;k<6;k++) if(T>=tSixC+k*.08) cubeE(c,700,TY-k*S*1.3,S*1.3,'#4dabf7',zoom(T,tSixC+k*.08,.4),lue);
      if(T>=tTroisC) rondNombreE(c,'3',300,690-3*78-70,60,{z:zoom(T,tTroisC,.5)});
      if(T>=tSixC) rondNombreE(c,'6',880,500,60,{z:zoom(T,tSixC,.5),coul:lue?CRAIE.ok:CRAIE.jaune});
      if(T>=tTroisC){ bandeauE(c,528,95,560,140,entreE(T,tTroisC-.2,tTroisC+.1)); formuleE(c,T,528,95,['3','+','6','=','?'],[tTroisC,tPlusC,tSixC,tSixC+.4,tSixC+.4],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      tab.maj(); return; }

    decor(c);
    const enRep=T>=r;
    /* la tour de 8 */
    for(let k=0;k<8;k++){ const t=tHuit0-.3+k*.08; if(T<t&&!enRep) continue;
      const [x,y]=posTour(k); cubeE(c,x,y,S,COUL[k],enRep?1:zoom(T,t,.4),enRep&&T>=tPars&&T<tAvance?.6:0); }
    if(T>=tHuit0&&!enRep) rondNombreE(c,'8',130,TY-4*S,60,{z:zoom(T,tHuit0,.5)});
    if(enRep&&T>=tHuit){ rondNombreE(c,'8',TX+120,TY-7.5*S,34,{z:zoom(T,tHuit,.5)}); }
    /* les 2 cubes en plus */
    [0,1].forEach(j=>{ const t0=tPose+j*.15; if(T<t0) return;
      let p=HAUT[j], lu=0;
      if(enRep){ const tj=j?tDix:tNeuf, u=entreE(T,tj-.55,tj); p=sautE(HAUT[j],posTour(8+j),u,90); lu=T>=tj&&T<tj+1?.8:0; }
      cubeE(c,p[0],p[1],S,'#e64980',enRep?1:zoom(T,t0,.4),lu);
      if(enRep){ const tj=j?tDix:tNeuf; if(T>=tj) rondNombreE(c,j?'10':'9',TX+120,TY-(8.5+j)*S,34,{z:zoom(T,tj,.5),coul:CRAIE.ok}); } });
    if(T>=tDeux0&&!enRep) rondNombreE(c,'2',880,370,60,{z:zoom(T,tDeux0,.5),coul:CRAIE.ok});
    if(T>=q&&!enRep&&T>=tQCombien) ecrire(c,'?',560,560,170*zoom(T,tQCombien,.5),CRAIE.jaune);
    if(enRep&&T>=tHuit){ formuleE(c,T,760,400,['8','+','2','=','10'],[tHuit,tAvance,tDeux,tDix2,tDix2],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cubes dans ma tour ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('8 + 2 = 10',[tHuit,tAvance,tDeux,tDix2,tDix2]);

  poserMiniature(outils,q-.3,'Combien<br>de cubes ?',ardoiseMini([['8 + 2','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'La tour de cubes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['10',tq('A'),tq('dix')],['9',tq('B'),tq('neuf')],['6',tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tDix2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
