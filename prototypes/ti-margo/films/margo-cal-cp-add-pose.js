/* ============================================================
   Série Ti Margo, calcul CP — SHORT 07 : « Les pages du livre » (micro cp_add_pose), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-pose-short.json.
   Hier 12 pages, aujourd'hui 16 pages : je pose 12 + 16. Bonne réponse B (28) ; unités 2 + 6 = 8, dizaines 1 + 1 = 2.
   Commentaire : pose 20 + 45. Ceinture blanche.
   ============================================================ */
FILMS['add-pose']=function(outils){
  const DUR={'00-accroche':8.595,'01-question':12.275,'01b-reponse':9.995,'02-commentaire':6.795,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tHier=m0('Hier'), tDouze=m0('douze'), tAujourd=m0("Aujourd'hui"), tSeize=m0('seize'), tPose=m0('pose');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tUnites=mr('unités'), tDeuxU=mr('deux'), tPlusU=mr('plus'), tSixU=mr('six'), tHuit=mr('huit'),
    tDizaines=mr('dizaines'), tUnD=mr('un'), tPlusD=mr('plus',2), tUnD2=mr('un',2), tDeuxD=mr('deux',2), tVH=mr('Vingt-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tPoseC=mc('pose'), tVingtC=mc('vingt'), tQCC=mc('quarante-cinq'), tDis=mc('Dis-le');
  const finTitre=tHier-.08;

  /* un livre ouvert : (x, y) = le milieu du dos ; w = la largeur ; n lignes de texte par page */
  function livre(c,x,y,w,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,0,w*.6,lueur);
    const h=w*.62;
    c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-w/2-12,-h/2+10,w+24,h+12,12); c.fill();
    [-1,1].forEach(sg=>{ c.fillStyle='#fffdf7'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath();
      c.moveTo(0,-h/2+18); c.quadraticCurveTo(sg*w*.25,-h/2-6,sg*w/2,-h/2+4); c.lineTo(sg*w/2,h/2+4); c.quadraticCurveTo(sg*w*.25,h/2-8,0,h/2+14); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let i=0;i<6;i++){ const yy=-h/2+44+i*h*.13; c.beginPath(); c.moveTo(sg*w*.08,yy); c.lineTo(sg*w*.42,yy); c.stroke(); } });
    c.restore(); }

  /* nuit dans la chambre : la lune, des étoiles */
  function decor(c,T){ c.fillStyle='#1b2a4a'; c.fillRect(0,0,1056,720); etoilesE(c,T,14,1056,220); luneE(c,1000,640,40); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 20 + 45, posé */
      if(T>=tVingtC) poseeCal(c,T,620,250,20,45,{taille:140,z:zoom(T,tVingtC,.4)}); if(T>=tQCC+.3) ecrire(c,'?',565,600,150*zoom(T,tQCC+.3,.5),CRAIE.jaune);
      tab.maj(); return; }

    decor(c,T);
    const enRep=T>=r;
    livre(c,250,180,280,{z:zoom(T,tHier,.4)});
    if(T>=tDouze){ ecrire(c,'Hier :',60,370,64*zoom(T,tHier,.4),CRAIE.blanc,'left'); ecrire(c,'12 pages',60,445,78*zoom(T,tDouze,.4),CRAIE.jaune,'left'); }
    if(T>=tSeize){ ecrire(c,"Aujourd'hui :",60,545,64*zoom(T,tAujourd,.4),CRAIE.blanc,'left'); ecrire(c,'16 pages',60,620,78*zoom(T,tSeize,.4),CRAIE.ok,'left'); }
    if(T>=tPose){
      const lu=enRep&&T>=tUnites&&T<tDizaines?1:0, ld=enRep&&T>=tDizaines&&T<tVH?1:0;
      poseeCal(c,T,870,260,12,16,{taille:140,res:enRep?[8,2]:null,tRes:[tHuit,tDeuxD],lueurU:lu,lueurD:ld,z:zoom(T,tPose,.4)});
      if(enRep&&T>=tDeuxU&&T<tDizaines) ecrire(c,'2 + 6 = 8',780,680,60,CRAIE.jaune);
      if(enRep&&T>=tUnD&&T<tVH+1) ecrire(c,'1 + 1 = 2',780,680,60,CRAIE.jaune);
      if(enRep&&T>=tVH) rondNombreE(c,'28',250,180,74,{z:zoom(T,tVH,.5),coul:CRAIE.ok}); }
    if(T>=q&&!enRep&&T>=tQCombien) ecrire(c,'?',815,600,130*zoom(T,tQCombien,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de pages en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('12 + 16 = 28',[tVH,tVH,tVH,tVH,tVH]);

  poserMiniature(outils,q-.3,'Combien<br>de pages ?',ardoiseMini([['  12','#f8f9fa'],['+ 16','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les pages du livre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['24',tq('A'),tq('vingt-quatre')],['28',tq('B'),tq('vingt-huit')],['18',tq('C'),tq('dix-huit')]],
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
      else if(T<com){ T>=tVH?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
