/* ============================================================
   Série Ti Margo, calcul CP — SHORT 10 : « Les deux dés » (micro cp_calcul_tables_addition), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-tables-short.json.
   Ti Margo lance deux dés : 6 et 3. De combien de cases j'avance ? Bonne réponse A (9) : 6 + 3 = 9, 3 + 6 = 9 ; le pion avance de 9 cases.
   Commentaire : deux dés, 5 et 2. Ceinture blanche.
   ============================================================ */

/* Un pion de jeu (x, yBas = le bas ; s = l'échelle) */
function pionE_tab(c,x,yBas,s,coul='#e03131',{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0) lueurCP(c,0,-50,70,lueur);
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(4,4,40,10,0,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-36,0); c.quadraticCurveTo(-30,-14,-14,-50); c.lineTo(14,-50); c.quadraticCurveTo(30,-14,36,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-70,24,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(-8,-78,7,0,7); c.fill(); c.restore(); }

FILMS['tables']=function(outils){
  const DUR={'00-accroche':4.105,'01-question':11.725,'01b-reponse':7.225,'02-commentaire':8.925,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tJe=m0('Je'), tLance=m0('lance'), tSix0=m0('six'), tTrois0=m0('trois');
  const mq=w=>mot('01-question',w), tQCases=mq('cases');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tSix=mr('Six'), tPlus=mr('plus'), tTrois=mr('trois'), tNeuf=mr('neuf'), tTrois2=mr('trois',2), tPlus2=mr('plus',2), tSix2=mr('six',2), tNeuf2=mr('neuf',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCinqC=mc('cinq'), tDeuxC=mc('deux'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tJe-.08;

  /* le plateau : une piste de cases 0 (départ) → 10 ; les deux dés en haut */
  const CX=i=>78+i*90, CY=560, D1=[300,215], D2=[756,215], DS=250;
  const tSaut=i=>tSix+.2+i*.42;   /* le pion avance case par case pendant la réponse */
  function plateau(c,T,{pas=-1}={}){
    c.fillStyle='#2b8a3e'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.06)'; for(let k=0;k<12;k++){ c.fillRect(k*96,0,48,720); }
    for(let i=0;i<=10;i++){ const x=CX(i), coul=i===0?'#fcc419':(i%2?'#fff3bf':'#d0ebff'), lu=pas>=0&&i===pas&&i>0?.8:0;
      if(lu) lueurCP(c,x,CY,62,lu);
      c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-42,CY-42,84,84,12); c.fill(); c.stroke();
      ecrire(c,i===0?'↓':String(i),x,CY+2,i===0?44:46,'#212529'); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* deux dés : 5 et 2 */
      plateau(c,T);
      const u1=entreE(T,tCinqC-.7,tCinqC), u2=entreE(T,tDeuxC-.7,tDeuxC);
      if(T>=tCinqC-.7) deCal(c,D1[0],D1[1]+(1-u1)*-160,DS,u1<1?1+Math.floor(T*12)%6:5,{a:(1-u1)*4});
      if(T>=tDeuxC-.7) deCal(c,D2[0],D2[1]+(1-u2)*-160,DS,u2<1?1+Math.floor(T*12+3)%6:2,{a:-(1-u2)*4,points:'#1c7ed6'});
      if(T>=tCinqC) rondNombreE(c,'5',D1[0],D1[1]+158,38,{z:zoom(T,tCinqC,.5)});
      if(T>=tDeuxC) rondNombreE(c,'2',D2[0],D2[1]+158,38,{z:zoom(T,tDeuxC,.5)});
      if(T>=tCombienC) ecrire(c,'?',528,240,160*zoom(T,tCombienC,.5),CRAIE.jaune);
      pionE_tab(c,CX(0),CY+20,1.1,'#e03131');
      tab.maj(); return; }

    /* le pion : au départ, puis 9 sauts pendant la réponse */
    let pas=0; for(let i=0;i<9;i++) if(T>=tSaut(i)+.3) pas=i+1;
    const enRep=T>=r;
    plateau(c,T,{pas:enRep?pas:-1});
    /* les dés : lancés à « lance », ils roulent puis montrent 6 et 3 */
    const u1=entreE(T,tLance-.1,tSix0), u2=entreE(T,tLance+.1,tTrois0);
    if(T>=tLance-.1){ deCal(c,D1[0],D1[1]-(1-u1)*180,DS,u1<1?1+Math.floor(T*12)%6:6,{a:(1-u1)*5,lueur:enRep&&T>=tSix&&T<tPlus?.7:0});
      deCal(c,D2[0],D2[1]-(1-u2)*180,DS,u2<1?1+Math.floor(T*12+2)%6:3,{a:-(1-u2)*5,points:'#1c7ed6',lueur:enRep&&T>=tTrois&&T<tNeuf?.7:0}); }
    if(T>=tSix0) rondNombreE(c,'6',D1[0],D1[1]+158,38,{z:zoom(T,tSix0,.5)});
    if(T>=tTrois0) rondNombreE(c,'3',D2[0],D2[1]+158,38,{z:zoom(T,tTrois0,.5)});
    if(T>=tQCases&&T<r) ecrire(c,'?',528,240,140*zoom(T,tQCases,.5),CRAIE.jaune);
    if(enRep){
      if(T>=tSix){ bandeauE(c,272,445,430,90,1);
        formuleE(c,T,272,445,['6','+','3','=','9'],[tSix,tPlus,tTrois,tNeuf,tNeuf],76);
        if(T>=tTrois2){ bandeauE(c,784,445,430,90,1); formuleE(c,T,784,445,['3','+','6','=','9'],[tTrois2,tPlus2,tSix2,tNeuf2,tNeuf2],76); } }
    }
    /* le pion, qui saute de case en case */
    let px=CX(0), py=CY+20;
    if(enRep){ px=CX(pas); for(let i=0;i<9;i++) if(T>=tSaut(i)&&T<tSaut(i)+.3){ const p=sautE([CX(i),CY+20],[CX(i+1),CY+20],(T-tSaut(i))/.3,70); px=p[0]; py=p[1]; } }
    pionE_tab(c,px,py,1.1,'#e03131',{lueur:enRep&&pas===9?.6:0});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("De combien de cases j'avance ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 + 3 = 9',[tSix,tPlus,tTrois,tNeuf,tNeuf]);

  poserMiniature(outils,q-.3,'6 et 3 :<br>j\'avance de… ?',ardoiseMini([['6 + 3','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les deux dés',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['9',tq('A'),tq('neuf')],['3',tq('B'),tq('trois')],['8',tq('C'),tq('huit')]],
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
      else if(T<com){ T>=tNeuf2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
