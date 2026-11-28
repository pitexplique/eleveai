/* ============================================================
   Série Ti Margo, calcul CP — SHORT 03 : « Les noix de l'écureuil » (micro cp_signe_egal), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-signe-egal-short.json.
   Ma balance : 2 noix et 2 noix à gauche ; combien à droite pour qu'elle reste droite ? Bonne réponse C (4) ; 2 + 2 = 4.
   Commentaire : 1 + 5 = 6, juste ou faux ? Ceinture blanche.
   ============================================================ */
FILMS['signe-egal']=function(outils){
  const DUR={'00-accroche':8.98,'01-question':9.09,'01b-reponse':8.035,'02-commentaire':9.215,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n);
  const tSur=m0('Sur'), tBalance=m0('balance'), tDeuxA=m0('deux'), tEt=m0('et'), tDeuxB=m0('deux',2), tCombien0=m0('Combien'), tDroite=m0('droite');
  const mq=(w,n=1)=>mot('01-question',w,n), tQA=mq('A'), tQB=mq('B'), tQC=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tDeux1=mr('Deux'), tQuatre1=mr('quatre'), tDeux3=mr('Deux',3), tPlus2=mr('plus',2), tDeux4=mr('deux',4), tEgale=mr('égale'), tQuatre2=mr('quatre',2), tDroiteR=mr('droite');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tUn=mc('un'), tPlusC=mc('plus'), tCinqC=mc('cinq'), tEgaleC=mc('égale'), tSixC=mc('six'), tJuste=mc('juste'), tFaux=mc('faux'), tDis=mc('Dis-le');
  const finTitre=tSur-.08;

  const BX=490, BY=560, BS=1.05, NR=40;
  const GAUCHE=[[-62,0],[-62,1],[62,0],[62,1]];
  const DROITE=[[-62,0],[-62,1],[62,0],[62,1]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* 1 + 5 = 6 : juste ou faux ? */
      bandeauE(c,528,100,560,150,entreE(T,tUn-.2,tUn+.1));
      formuleE(c,T,528,100,['1','+','5','=','6'],[tUn,tPlusC,tCinqC,tEgaleC,tSixC],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      balanceCal(c,528,690,1,{penche:0,
        gauche:(c,x,y)=>{ if(T<tUn) return; cubeE(c,x-64,y,58,'#ff6b6b',zoom(T,tUn,.4)); [0,1,2,3,4].forEach(i=>{ if(T>=tCinqC){ const p=i<2?[x+(i*64),y]:[x+(i-3)*64,y-62]; cubeE(c,p[0],p[1],58,'#4dabf7',zoom(T,tCinqC+i*.06,.4)); } }); },
        droite:(c,x,y)=>{ if(T<tSixC) return; [0,1,2,3,4,5].forEach(i=>cubeE(c,x+(i%3-1)*64,y-Math.floor(i/3)*62,58,'#fcc419',zoom(T,tSixC+i*.06,.4))); }});
      if(T>=tJuste){ rondNombreE(c,'?',528,235,58,{z:zoom(T,tJuste,.5),coul:'#ff922b'}); }
      if(T>=tJuste) ecrire(c,'juste ?',190,235,64*zoom(T,tJuste,.4),CRAIE.ok);
      if(T>=tFaux) ecrire(c,'faux ?',870,235,64*zoom(T,tFaux,.4),CRAIE.faux);
      tab.maj(); return; }

    const enRep=T>=r;
    /* la balance penche à gauche (4 noix contre rien), puis se redresse quand les 4 noix se posent à droite */
    const uDroite=enRep?entreE(T,tQuatre1-.4,tQuatre1+.6):0;
    const penche=T<tDeuxA?0:-1*entreE(T,tDeuxA,tDeuxB+.6)*(1-douxE(uDroite));
    ecureuilE(c,985,260,.95,'#e8590c',-1,T);
    balanceCal(c,BX,BY,BS,{penche,lueurPied:enRep&&T>=tDroiteR?.8:0,
      gauche:(c,x,y)=>GAUCHE.forEach(([dx,row],k)=>{ const t=k<2?tDeuxA+k*.15:tDeuxB+(k-2)*.15; if(T<t&&!enRep) return; noisetteE(c,x+dx,y-NR*.85-row*NR*1.6,NR,enRep?1:zoom(T,t,.4),enRep&&T>=tDeux1&&T<tQuatre1?.6:0); }),
      droite:(c,x,y)=>{ if(!enRep) return; DROITE.forEach(([dx,row],k)=>{ const t=tQuatre1-.4+k*.12, u=entreE(T,t,t+.5); if(u<=0) return;
        noisetteE(c,x+dx,y-NR*.85-row*NR*1.6-200*(1-douxE(u)),NR,1,T>=tQuatre1&&T<tQuatre1+1.2?.7:0); }); }});
    /* le calcul en haut */
    if(T>=tDeuxA){ bandeauE(c,490,90,560,140,entreE(T,tDeuxA-.2,tDeuxA+.1));
      if(!enRep) formuleE(c,T,490,90,['2','+','2','=','?'],[tDeuxA,tEt,tDeuxB,tCombien0,tCombien0],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#ff922b']);
      else formuleE(c,T,490,90,['2','+','2','=','4'],[r,r,r,tEgale,tQuatre2],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.ok]); }
    /* les trois choix, dessinés : A 2 noix, B 6 noix, C 4 noix */
    if(T>=q){ [[tQA,'A',2,190],[tQB,'B',6,520],[tQC,'C',4,860]].forEach(([t,L,n,cx],i)=>{ if(T<t) return; const z=zoom(T,t,.4);
        const bon=enRep&&i===2, terne=enRep&&i!==2; c.globalAlpha=terne?.35:1;
        if(bon) lueurCP(c,cx,650,150,.6);
        rondNombreE(c,L,cx,600,30,{z,coul:bon?CRAIE.ok:CRAIE.jaune});
        for(let k=0;k<n;k++) noisetteE(c,cx+(k-(n-1)/2)*64,672,29,z);
        c.globalAlpha=1; }); }
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Combien de noix à droite ?',[q+.2,q+.2,q+.2,q+.2,q+.2])];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('2 + 2 = 4',[tDeux3,tPlus2,tDeux4,tEgale,tQuatre2]);

  poserMiniature(outils,q-.3,'2 + 2<br>= ?',ardoiseMini([['2 + 2 = ?','#ffd43b']]));
  return { clips,FIN,titre:"Les noix de l'écureuil",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2',tq('A'),tq('deux')],['6',tq('B'),tq('six')],['4',tq('C'),tq('quatre')]],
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
      else if(T<com){ T>=tDroiteR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
