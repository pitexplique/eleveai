/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 05 : « Les pommes de l'arbre » (micro ce1_add_sous_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-add-sous-defi-short.json.
   Mon pommier a 40 pommes ; le vent en fait tomber 9, j'en cueille 11. Bonne réponse A (20) : 40 − 9 = 31, 31 − 11 = 20.
   Commentaire : un train de 60 voyageurs, 20 descendent, 15 montent. Ceinture blanche.
   ============================================================ */
FILMS['add-sous-defi']=function(outils){
  const DUR={'00-accroche':7.605,'01-question':12.595,'01b-reponse':7.475,'02-commentaire':12.17,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n);
  const tMon=m0('Mon'), tPommier=m0('pommier'), t40=m0('quarante'), tVent=m0('vent'), t9=m0('neuf'), tCueille=m0('cueille'), t11=m0('onze');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tR40=mr('Quarante'), tMoins=mr('moins'), tNeuf=mr('neuf'), tR31=mr('trente'), tR31b=mr('Trente',2), tMoins2=mr('moins',2), tOnze=mr('onze'), tR20=mr('vingt');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTrain=mc('train'), t60=mc('soixante'), t20=mc('Vingt'), t15=mc('quinze'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  function boite(c,x,y,u){ if(u<=0) return; c.fillStyle=`rgba(33,37,41,${.8*Math.min(1,u)})`; c.beginPath(); c.roundRect(x-182,y-95,364,190,26); c.fill(); }
  function pastille(c,txt,x,y,coul){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); ecrire(c,txt,x,y+2,40,'#212529'); }
  /* le pommier : un tronc, un feuillage rond, n pommes dessus ; tombe = pommes qui tombent (0 → 1) */
  const POM=[...Array(40)].map((_,i)=>{ const a=i*2.39996, rr=Math.sqrt((i+.5)/40); return [Math.cos(a)*rr,Math.sin(a)*rr]; });
  function pommier(c,T,x,yBas,R,{z=1,tTombe=1e9,tCueille=1e9}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    c.fillStyle='#8a5a2b'; c.fillRect(-R*.12,-R*1.2,R*.24,R*1.2); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(0,-R*1.75,R,0,7); c.fill();
    POM.forEach(([a,b],i)=>{ let px=a*R*.85, py=-R*1.75+b*R*.8, al=1;
      if(i<9&&T>=tTombe){ const u=entreE(T,tTombe+i*.05,tTombe+i*.05+.7); py+=u*(R*1.75+b*-R*.8-12); px+=u*(i%2?20:-20); }
      if(i>=9&&i<20&&T>=tCueille){ al=1-entreE(T,tCueille+(i-9)*.05,tCueille+(i-9)*.05+.5); }
      if(al>0){ c.globalAlpha=al; pommeE(c,px,py,R*.11); c.globalAlpha=1; } }); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le train */
      c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); railsE(c,340);
      locoE(c,830,340,200,T); wagonE(c,560,340,230,'#e64980'); wagonE(c,300,340,230,'#4dabf7');
      if(T>=t60){ bandeauE(c,528,90,420,96,zoom(T,t60,.4)); ecrire(c,'60 voyageurs',528,90,60*zoom(T,t60,.4),CRAIE.jaune); }
      if(T>=t20){ bandeauE(c,280,450,400,90,zoom(T,t20,.4)); ecrire(c,'20 descendent',280,450,52*zoom(T,t20,.4),CRAIE.faux); }
      if(T>=t15){ bandeauE(c,780,450,380,90,zoom(T,t15,.4)); ecrire(c,'15 montent',780,450,52*zoom(T,t15,.4),CRAIE.ok); }
      if(T>=tCombienC){ bandeauE(c,528,585,150,140,zoom(T,tCombienC,.4)); ecrire(c,'?',528,585,120*zoom(T,tCombienC,.5),CRAIE.jaune); }
      tab.maj(); return; }

    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,600,1056,120);
    const enQ=T>=q, enRep=T>=r;
    if(T>=tPommier){ pommeE(c,140,240,70,zoom(T,tPommier,.4)); boite(c,445,250,zoom(T,tPommier,.4)); ecrire(c,'Mon pommier',445,200,44*zoom(T,tPommier,.4),CRAIE.blanc); }
    if(T>=t40) ecrire(c,'40 pommes',445,295,56*zoom(T,t40,.4),CRAIE.jaune);
    if(T>=t9){ boite(c,445,570,zoom(T,t9,.4)); ecrire(c,'tombées : 9',445,525,52*zoom(T,t9,.4),CRAIE.faux); pommeE(c,140,560,55,zoom(T,t9,.4)); }
    if(T>=t11) ecrire(c,'cueillies : 11',445,615,52*zoom(T,t11,.4),CRAIE.r1);
    if(!enQ){ if(T>=tPommier) pommier(c,T,850,600,175,{z:zoom(T,tPommier,.4),tTombe:t9,tCueille:t11}); }
    else { c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(640,20,410,690,26); c.fill();
      formuleE(c,T,845,110,['40','−','9','−','11'],[q,q,q,q,q],60,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.r1]);
      if(!enRep||T<tR40){ if(T>=tQCombien) ecrire(c,'?',845,400,180*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune); }
      else { if(T>=tR40){ pastille(c,'1',680,280,CRAIE.r0); formuleE(c,T,875,280,['40','−','9','=','31'],[tR40,tMoins,tNeuf,tR31,tR31],50); }
        if(T>=tR31b){ pastille(c,'2',680,400,CRAIE.r1); formuleE(c,T,875,400,['31','−','11','=','20'],[tR31b,tMoins2,tOnze,tR20,tR20],50); }
        if(T>=tR20){ bandeauE(c,845,580,390,96,zoom(T,tR20,.4)); ecrire(c,'20 pommes',845,580,52*zoom(T,tR20,.4),CRAIE.ok); } } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien de pommes restent sur l'arbre ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('20 pommes',[tR20,tR20]);

  poserMiniature(outils,q-.3,'Combien<br>de pommes ?',ardoiseMini([['40 − 9 − 11','#f8f9fa'],['= ?','#ffd43b']]));
  return { clips,FIN,titre:"Les pommes de l'arbre",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['20',tq('A'),tq('vingt')],['60',tq('B'),tq('soixante')],['31',tq('C'),tq('trente')]],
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
      else if(T<com){ T>=tR20?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
