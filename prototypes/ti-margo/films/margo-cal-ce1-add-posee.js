/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 01 : « Les œufs de la ferme » (micro ce1_addition_posee), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-add-posee-short.json.
   J'aide la fermière : 38 œufs le matin, 24 le soir ; je pose 38 + 24. Bonne réponse A (62) : 8 + 4 = 12, je retiens 1 ; 1 + 3 + 2 = 6.
   Commentaire : pose 67 + 26. Ceinture blanche.
   ============================================================ */
FILMS['add-posee']=function(outils){
  const DUR={'00-accroche':9.11,'01-question':12.565,'01b-reponse':11.095,'02-commentaire':8.685,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tAide=m0("J'aide"), tFermiere=m0('fermière'), tMatin=m0('matin'), t38=m0('trente-huit'), tSoir=m0('soir'), t24=m0('vingt-quatre');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tHuit=mr('Huit'), tPlus=mr('plus'), tQuatre=mr('quatre'), tDouze=mr('douze'), tDeux=mr('deux'), tRetiens=mr('retiens'),
    tUn=mr('Un',2), tPlus2=mr('plus',2), tTrois=mr('trois'), tPlus3=mr('plus',3), tDeux2=mr('deux',2), tSix=mr('six'), tSD=mr('Soixante-deux');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tSS=mc('soixante-sept'), tPlusC=mc('plus'), tVS=mc('vingt-six'), tPoseC=mc('Pose-la'), tDis=mc('Dis-le');
  const finTitre=tAide-.08;

  /* un panier plein d'œufs : (x, yBas) ; w = la largeur */
  function panierOeufs(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,-w*.4,w*.7,lueur);
    [[-.27,-.62],[0,-.68],[.27,-.62],[-.14,-.78],[.14,-.78]].forEach(([a,b])=>oeufE(c,a*w,b*w,w*.3));
    panierE(c,0,0,w); c.restore(); }

  /* un cadre sombre pour lire les nombres sur le ciel et le pré */
  function boite(c,x,y,u){ if(u<=0) return; c.fillStyle=`rgba(33,37,41,${.8*Math.min(1,u)})`; c.beginPath(); c.roundRect(x-165,y-95,330,190,26); c.fill(); }
  /* la ferme : le ciel, le pré, la barrière */
  function decor(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,420,1056,300);
    c.fillStyle='#c08550'; for(let x=20;x<1056;x+=90) c.fillRect(x,340,18,110); c.fillRect(0,360,1056,14); c.fillRect(0,405,1056,14); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 67 + 26, posée */
      const lu=T>=tPoseC&&T<tDis?1:0;
      if(T>=tSS) poseeCe1(c,T,620,250,67,26,{taille:140,lueurs:{u:lu,d:lu*.5},z:zoom(T,tSS,.4)});
      if(T>=tVS+.3) ecrire(c,'?',540,590,150*zoom(T,tVS+.3,.5),CRAIE.jaune);
      tab.maj(); return; }

    decor(c);
    const enQ=T>=q, enRep=T>=r;
    if(T>=tMatin){ panierOeufs(c,150,350,260,{z:zoom(T,tMatin,.4)}); boite(c,445,250,zoom(T,tMatin,.4)); ecrire(c,'Ce matin',445,200,56*zoom(T,tMatin,.4),CRAIE.blanc); }
    if(T>=t38) ecrire(c,'38 œufs',445,295,74*zoom(T,t38,.4),CRAIE.jaune);
    if(T>=tSoir){ panierOeufs(c,150,670,260,{z:zoom(T,tSoir,.4)}); boite(c,445,570,zoom(T,tSoir,.4)); ecrire(c,'Ce soir',445,520,56*zoom(T,tSoir,.4),CRAIE.blanc); }
    if(T>=t24) ecrire(c,'24 œufs',445,615,74*zoom(T,t24,.4),CRAIE.ok);
    if(!enQ){ pouleE(c,760,660,1.1,{T}); dameE(c,930,680,1.5,{tend:T>=tFermiere?.6:0,T,robe:'#2f9e44'}); }
    else { c.fillStyle='rgba(31,59,44,.92)'; c.beginPath(); c.roundRect(640,20,410,690,26); c.fill();
      const lu=enRep&&T>=tHuit&&T<tUn?1:0, ld=enRep&&T>=tUn&&T<tSD?1:0;
      poseeCe1(c,T,900,200,38,24,{taille:120,res:enRep?62:null,tRes:[tDeux,tSix,0],retenue:enRep?{col:'d',t:tRetiens}:null,lueurs:{u:lu,d:ld},z:zoom(T,q,.4)});
      if(!enRep&&T>=tQCombien) ecrire(c,'?',820,560,120*zoom(T,tQCombien,.5),CRAIE.jaune);
      if(enRep&&T>=tHuit&&T<tUn) formuleE(c,T,845,640,['8','+','4','=','12'],[tHuit,tPlus,tQuatre,tDouze,tDouze],56,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(enRep&&T>=tUn&&T<tSD) formuleE(c,T,845,640,['1','+','3','+','2','=','6'],[tUn,tPlus2,tTrois,tPlus3,tDeux2,tSix,tSix],50,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(enRep&&T>=tSD) ecrire(c,'62 œufs',845,640,66*zoom(T,tSD,.4),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'œufs ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('38 + 24 = 62',[tSD,tSD,tSD,tSD,tSD]);

  poserMiniature(outils,q-.3,"Combien<br>d'œufs ?",ardoiseMini([['  38','#f8f9fa'],['+ 24','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les œufs de la ferme',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['62',tq('A'),tq('soixante-deux')],['512',tq('B'),tq('cinq')],['52',tq('C'),tq('cinquante-deux')]],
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
      else if(T<com){ T>=tSD?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
