/* ============================================================
   Série Ti Margo, calcul CP — SHORT 18 : « Les paniers de letchis » (micro cp_calcul_ajouter_deux_nombres), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-deux-nombres-short.json.
   Deux paniers : 24 letchis (2 grappes de dix et 4) et 35 (3 grappes et 5). Bonne réponse B (59) ;
   20 + 30 = 50 (les grappes), 4 + 5 = 9 (les letchis seuls), 59. Commentaire : 42 + 36 = ? Ceinture blanche.
   ============================================================ */
FILMS['deux-nombres']=function(outils){
  const DUR={'00-accroche':6.395,'01-question':12.98,'01b-reponse':9.63,'02-commentaire':6.815,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tUn0=m0('Un'), t24=m0('vingt-quatre'), tAutre=m0('autre'), t35=m0('trente-cinq');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tVingt=mr('Vingt'), tPlus=mr('plus'), tTrente=mr('trente'), t50=mr('cinquante'), tQuatre=mr('Quatre'), tPlus2=mr('plus',2), tCinq=mr('cinq'), tNeuf=mr('neuf'), t59=mr('Cinquante-neuf');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), t42=mc('quarante-deux'), tPlusC=mc('plus'), t36=mc('trente-six'), tDis=mc('Dis-le');
  const finTitre=tUn0-.08;

  /* un letchi : (x, y) = le centre ; r = le rayon (rouge, la peau en petites bosses) */
  function letchiE(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.2,z);
    c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#a61e1e'; for(let k=0;k<6;k++){ const a=k*1.05+.3; c.beginPath(); c.arc(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.16,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(x-r*.35,y-r*.38,r*.22,0,7); c.fill(); }
  /* une grappe de dix letchis : une tige en haut, 2 colonnes de 5 ; (x, yTop) = le haut de la tige */
  function grappeE(c,x,yTop,r,{z=1,lueur=0}={}){ if(z<=0) return; const p=r*1.95;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-r*2.3,yTop-6,r*4.6,p*5+r*1.6+30,r); c.fill(); }
    c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(x,yTop); c.lineTo(x,yTop+30+p*4); c.stroke();
    c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+14,yTop+8,16,7,-.5,0,7); c.fill();
    for(let k=0;k<10;k++) letchiE(c,x+(k%2?1:-1)*r*1.02,yTop+30+r+Math.floor(k/2)*p,r,z); }
  /* un panier bas en osier : (x, yBas) = le milieu du bas ; w, h */
  function panierE(c,x,yBas,w,h){ c.fillStyle='#c08a4a'; c.strokeStyle='#7a4f1e'; c.lineWidth=5;
    c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w/2-24,yBas); c.lineTo(x-w/2+24,yBas); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(122,79,30,.7)'; c.lineWidth=3; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x-w/2+8*k,yBas-h+k*h/3); c.lineTo(x+w/2-8*k,yBas-h+k*h/3); c.stroke(); }
    c.fillStyle='#a0703a'; c.beginPath(); c.roundRect(x-w/2-8,yBas-h-12,w+16,18,9); c.fill(); }

  /* les deux paniers : 2 grappes + 4 letchis, 3 grappes + 5 letchis */
  const R=24, YT=310, YB=700, HP=90, YR=YB-HP-12;
  const P1={x:225,w:400,g:[85,210],u:[[310,YR-R],[362,YR-R],[310,YR-R*3],[362,YR-R*3]]};
  const P2={x:780,w:470,g:[570,695,820],u:[[920,YR-R],[972,YR-R],[920,YR-R*3],[972,YR-R*3],[946,YR-R*5]]};
  function paniers(c,T,enRep){
    const lg=enRep&&T>=tVingt&&T<tQuatre?.8:0, lu=enRep&&T>=tQuatre&&T<t59?.8:0;
    P1.g.forEach((x,i)=>grappeE(c,x,YT,R,{z:enRep?1:zoom(T,t24+i*.12,.4),lueur:lg}));
    P1.u.forEach(([x,y],i)=>{ if(lu) lueurCP(c,x,y,R*1.6,lu); letchiE(c,x,y,R,enRep?1:zoom(T,t24+.3+i*.08,.4)); });
    if(T>=tAutre){ P2.g.forEach((x,i)=>grappeE(c,x,YT,R,{z:enRep?1:zoom(T,tAutre+i*.12,.4),lueur:lg}));
      P2.u.forEach(([x,y],i)=>{ if(lu) lueurCP(c,x,y,R*1.6,lu); letchiE(c,x,y,R,enRep?1:zoom(T,tAutre+.35+i*.08,.4)); }); }
    panierE(c,P1.x,YB,P1.w,HP); if(T>=tAutre) panierE(c,P2.x,YB,P2.w,HP);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 42 + 36 = ? : 4 barres et 2 cubes, + 3 barres et 6 cubes */
      ecrire(c,'42 + 36 = ?',528,95,112*zoom(T,t42,.4),CRAIE.blanc);
      costumeE(c,60,600,46,4,2,{zb:i=>zoom(T,t42+i*.08,.4),zu:i=>zoom(T,t42+.4+i*.08,.4),ligne:3});
      if(T>=t36) costumeE(c,580,600,46,3,6,{zb:i=>zoom(T,t36+i*.08,.4),zu:i=>zoom(T,t36+.3+i*.06,.4),ligne:3});
      if(T>=tPlusC) ecrire(c,'+',515,470,110,CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    paniers(c,T,enRep);
    if(!enRep){
      if(T>=t24) rondNombreE(c,'24',P1.x,215,50,{z:zoom(T,t24,.5)});
      if(T>=t35) rondNombreE(c,'35',P2.x,215,50,{z:zoom(T,t35,.5)});
      if(T>=tQCombien) ecrire(c,'?',528,110,120*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      if(T>=tVingt){ bandeauE(c,528,60,600,92,entreE(T,tVingt-.2,tVingt+.1));
        formuleE(c,T,528,60,['20','+','30','=','50'],[tVingt,tPlus,tTrente,t50,t50],76,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tQuatre){ bandeauE(c,528,158,520,92,entreE(T,tQuatre-.2,tQuatre+.1));
        formuleE(c,T,528,158,['4','+','5','=','9'],[tQuatre,tPlus2,tCinq,tNeuf,tNeuf],76,[CRAIE.r1,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
      if(T>=t59) rondNombreE(c,'59',528,250,46,{z:zoom(T,t59,.5),coul:CRAIE.ok});
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de letchis en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('24 + 35 = 59',[tVingt,tPlus,tTrente,t59,t59]);

  poserMiniature(outils,q-.3,'24 + 35<br>= ?',ardoiseMini([['24 letchis','#ffd43b'],['+ 35']]));
  return { clips,FIN,titre:'Les paniers de letchis',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['50',tq('A'),tq('cinquante')],['59',tq('B'),tq('cinquante-neuf')],['49',tq('C'),tq('quarante-neuf')]],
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
      else if(T<com){ T>=t59?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
