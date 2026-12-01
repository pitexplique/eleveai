/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 04 : « Les glaces du marchand » (micro ce1_add_sous_estimer), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-estimer-short.json.
   Samedi 198 glaces, dimanche 203 : environ combien en tout ? Bonne réponse B (400) : 198 ≈ 200, 203 ≈ 200, 200 + 200 = 400.
   Commentaire : 59 + 29 ≈ ? Ceinture blanche.
   ============================================================ */
FILMS['estimer']=function(outils){
  const DUR={'00-accroche':9.99,'01-question':12.575,'01b-reponse':11.985,'02-commentaire':8.535,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n);
  const tAide=m0("J'aide"), tMarchand=m0('marchand'), tSamedi=m0('Samedi'), t198=m0('quatre-vingt-dix-huit'), tDimanche=m0('Dimanche'), t203=m0('trois');
  const mq=w=>mot('01-question',w), tQEnv=mq('Environ');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tR198=mr('Cent'), tR200a=mr('deux'), tR203=mr('Deux',2), tR200b=mr('deux',3), tS200=mr('Deux',4), tPlus=mr('plus'), tS200b=mr('deux',5), tEnv=mr('environ'), tR400=mr('quatre');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t59=mc('cinquante-neuf'), tPlusC=mc('plus'), t29=mc('vingt-neuf'), tEnvC=mc('environ'), tDis=mc('Dis-le');
  const finTitre=tAide-.08;

  function boite(c,x,y,u){ if(u<=0) return; c.fillStyle=`rgba(33,37,41,${.8*Math.min(1,u)})`; c.beginPath(); c.roundRect(x-182,y-95,364,190,26); c.fill(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 59 + 29 ≈ ? */
      formuleE(c,T,528,300,['59','+','29','≈','?'],[t59,tPlusC,t29,tEnvC,tEnvC],150,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]);
      tab.maj(); return; }

    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,600,1056,120);
    const enQ=T>=q, enRep=T>=r;
    if(T>=tSamedi){ glaceE(c,140,370,1.1,{coul:'#ff8fab',z:zoom(T,tSamedi,.4)}); boite(c,445,250,zoom(T,tSamedi,.4)); ecrire(c,'Samedi',445,200,56*zoom(T,tSamedi,.4),CRAIE.blanc); }
    if(T>=t198) ecrire(c,'198 glaces',445,295,62*zoom(T,t198,.4),CRAIE.jaune);
    if(T>=tDimanche){ glaceE(c,140,690,1.1,{coul:'#8ce99a',z:zoom(T,tDimanche,.4)}); boite(c,445,570,zoom(T,tDimanche,.4)); ecrire(c,'Dimanche',445,520,56*zoom(T,tDimanche,.4),CRAIE.blanc); }
    if(T>=t203) ecrire(c,'203 glaces',445,615,62*zoom(T,t203,.4),CRAIE.ok);
    if(!enQ){ if(T>=tMarchand) chariotGlacesE(c,830,640,320,T); }
    else { c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(640,20,410,690,26); c.fill();
      formuleE(c,T,845,110,['198','+','203','≈','?'],[q,q,q,q,q],56,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(!enRep||T<tR200a){ if(T>=tQEnv) ecrire(c,'?',845,400,180*(.92+.08*Math.sin(T*4))*zoom(T,tQEnv,.5),CRAIE.jaune); }
      else { if(T>=tR200a) ecrire(c,'198 ≈ 200',845,230,60*zoom(T,tR200a,.4),CRAIE.jaune);
        if(T>=tR200b) ecrire(c,'203 ≈ 200',845,330,60*zoom(T,tR200b,.4),CRAIE.ok);
        for(let i=0;i<2;i++) if(T>=tS200) plaqueCentE(c,705+i*85,505,7.5,zoom(T,tS200+i*.1,.4));
        for(let i=0;i<2;i++) if(T>=tS200b) plaqueCentE(c,905+i*85,505,7.5,zoom(T,tS200b+i*.1,.4));
        if(T>=tPlus) ecrire(c,'+',848,465,56,CRAIE.blanc);
        if(T>=tS200){ formuleE(c,T,845,588,['200','+','200'],[tS200,tPlus,tS200b],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
          formuleE(c,T,845,658,['≈',' 400'],[tEnv,tR400],64,[CRAIE.blanc,CRAIE.ok]); } } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Environ combien de glaces en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('198 + 203 ≈ 400',[tR400,tR400,tR400,tR400,tR400]);

  poserMiniature(outils,q-.3,'Environ<br>combien ?',ardoiseMini([['198 + 203','#f8f9fa'],['≈ ?','#ffd43b']]));
  return { clips,FIN,titre:'Les glaces du marchand',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['200',tq('A'),tq('deux')],['400',tq('B'),tq('quatre')],['300',tq('C'),tq('trois')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tR400?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
