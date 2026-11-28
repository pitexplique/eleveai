/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 05 : « Les sauts de la grenouille » (micro cp_sous_calculer), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-sous-calculer-paysage.json.
   La grenouille est sur le nénuphar 9, elle recule de 3 : 8, 7, 6 ; 9 − 3 = 6.
   Questions : 10 pommes, 2 tombent → B (8, je recule : 9, 8) ; 9 chaises, 7 enfants → A (2, j'avance de 7 à 9). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['sous-calculer']=function(outils){
  const DUR={'00-accroche':8.395,'01-recule':4.46,'02-sauts':5.235,'03-calcul':5.93,'04-question':15.375,'04b-reponse':7.55,
    '05-question':15.61,'05b-reponse':10.015,'06-appris':7.07,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-recule':1,'02-sauts':1,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rc,sa,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa=m0('Ma'), tGrenouille=m0('grenouille'), tNeuf0=m0('neuf'), tRecule0=m0('recule'), tTrois0=m0('trois'), tOu=m0('Où');
  const mR=(w,n=1)=>mot('01-recule',w,n), tReculeR=mR('recule'), tNeufR=mR('Neuf'), tMoinsR=mR('moins'), tTroisR=mR('trois');
  const mS=(w,n=1)=>mot('02-sauts',w,n), tUn=mS('Un'), tHuit=mS('huit'), tDeux=mS('Deux'), tSept=mS('sept'), tTrois=mS('Trois'), tSix=mS('six');
  const mC=(w,n=1)=>mot('03-calcul',w,n), tNeufC=mC('Neuf'), tMoinsC=mC('moins'), tTroisC=mC('trois'), tSixC=mC('six'), tCompte=mC('compte');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDixQ=mq1('Dix'), tDeuxQ=mq1('Deux'), tTombent=mq1('tombent'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDix1=mr1('dix'), tRecule1=mr1('recule'), tNeuf1=mr1('neuf'), tHuit1=mr1('huit'), tHuit1b=mr1('huit',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tNeufQ=mq2('Neuf'), tSeptQ=mq2('Sept'), tAssoient=mq2("s'assoient"), tCombien2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tNeuf2=mr2('Neuf'), tMoins2=mr2('moins'), tSept2=mr2('sept'), tSept2b=mr2('sept',2), tHuit2=mr2('huit'), tNeuf2b=mr2('neuf',2), tDeux2=mr2('Deux'), tDeux2b=mr2('deux',2), tVides=mr2('vides');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSoustraire=mA('soustraire'), tProches=mA('proches'), tAvanceA=mA("j'avance");
  const finTitre=tMa-.08;

  /* un nénuphar vu de haut, un peu aplati : (x, y) = le centre */
  function nenuphar(c,x,y,rx,ry,{lueur=0,txt='',coulTxt=CRAIE.blanc,taille=40}={}){
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(x,y,rx*1.35,ry*1.5,0,0,7); c.fill(); }
    c.fillStyle='#2f9e44'; c.strokeStyle='#8ce99a'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,rx,ry,0,.25,Math.PI*2-.05); c.lineTo(x,y); c.closePath(); c.fill(); c.stroke();
    if(txt) ecrire(c,txt,x,y+2,taille,coulTxt); }
  /* les sauts : de a vers b, la grenouille arrive à l'instant t ; renvoie sa position */
  function sauts(c,T,X,y,liste,depart,{h=80,compte=false}={}){ let p=[X(depart),y];
    liste.forEach(([a,b,t],k)=>{ const u=entreE(T,t-.5,t); if(u<=0) return;
      arcSautE(c,[X(a),y-14],[X(b),y-14],u,h); p=sautE([X(a),y],[X(b),y],u,h);
      if(compte&&T>=t) ecrire(c,String(k+1),(X(a)+X(b))/2,y-h-40,40*zoom(T,t,.4),CRAIE.blanc); });
    return p; }

  /* ---- la mare : 11 nénuphars de 0 à 10 ---- */
  const PX=k=>100+(k-3)*122, PY=465;
  function mare(c,T){
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,280); c.fillStyle='#69db7c'; c.fillRect(0,280,1056,40);
    etangE(c,T,320);
    const hi={9:CRAIE.jaune}; [[8,tHuit],[7,tSept],[6,tSix]].forEach(([n,t])=>{ if(T>=t) hi[n]=n===6?CRAIE.ok:CRAIE.jaune; });
    for(let k=3;k<=10;k++){ nenuphar(c,PX(k),PY,58,42,{lueur:k===6&&T>=tSixC&&T<q1?.7:0}); ecrire(c,String(k),PX(k),PY+92,68,hi[k]&&T>=tNeuf0?hi[k]:CRAIE.blanc); }
    const p=sauts(c,T,PX,PY,[[9,8,tHuit],[8,7,tSept],[7,6,tSix]],9,{h:90,compte:true});
    if(T>=tGrenouille-.3) grenouilleE(c,p[0],p[1]+6,1.6);
    if(T>=tNeuf0&&T<rc) rondNombreE(c,'9',PX(9),300,52,{z:zoom(T,tNeuf0,.5)});
    if(T>=tRecule0&&T<rc){ /* la flèche vers la gauche */ const u=entreE(T,tRecule0,tRecule0+.6); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=10; c.lineCap='round';
      c.beginPath(); c.moveTo(820,200); c.lineTo(820-260*u,200); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(535,200); c.lineTo(575,172); c.lineTo(575,228); c.closePath(); c.fill(); } }
    if(T>=tTrois0&&T<rc) rondNombreE(c,'3',690,110,52,{z:zoom(T,tTrois0,.5),coul:CRAIE.faux});
    if(T>=tOu&&T<rc) ecrire(c,'?',PX(6),330,130*zoom(T,tOu,.5),CRAIE.jaune);
    if(T>=rc&&T<ca){ formuleE(c,T,528,110,['9','−','3'],[tNeufR,tMoinsR,tTroisR],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux]);
      if(T>=tReculeR){ const u=entreE(T,tReculeR,tReculeR+.6); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=10; c.lineCap='round';
        c.beginPath(); c.moveTo(700,215); c.lineTo(700-340*u,215); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(345,215); c.lineTo(380,189); c.lineTo(380,241); c.closePath(); c.fill(); } } }
    if(T>=ca){ bandeauE(c,528,110,560,150,entreE(T,ca-.2,ca+.1)); formuleE(c,T,528,110,['9','−','3','=','6'],[tNeufC,tMoinsC,tTroisC,tSixC,tSixC],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  /* ---- la bande de nénuphars des réponses, à gauche : de 5 à 10 ---- */
  const BX=k=>60+(k-5)*80, BY=665;
  function bande(c,T,hi){ c.fillStyle='#1864ab'; c.fillRect(0,615,490,105);
    for(let k=5;k<=10;k++) nenuphar(c,BX(k),BY,39,38,{txt:String(k),coulTxt:hi[k]||CRAIE.blanc,taille:hi[k]?56:50}); }

  /* ---- question 1 : 10 pommes sur l'arbre, 2 tombent ---- */
  const POMMES=[[150,260],[215,225],[290,235],[350,280],[120,330],[195,310],[275,320],[350,355],[170,395],[300,400]];
  const TOMBENT=[[4,[95,585]],[7,[385,590]]];
  function pommier(c,T){
    c.fillStyle='#69db7c'; c.fillRect(0,555,490,60);
    pommierCraie(c,240,570,.78);
    POMMES.forEach((p,k)=>{ if(T<tDixQ-.2+k*.06) return; const j=TOMBENT.findIndex(x=>x[0]===k); let pos=p;
      if(j>=0){ const t=tTombent+j*.25, u=entreE(T,t,t+.6); pos=[p[0]+(TOMBENT[j][1][0]-p[0])*u,p[1]+(TOMBENT[j][1][1]-p[1])*u*u]; }
      pommeE(c,pos[0],pos[1],26,zoom(T,tDixQ-.2+k*.06,.4),T>=r1&&T>=tHuit1b&&j<0?.7:0); });
    if(T<r1){
      if(T>=tDixQ) rondNombreE(c,'10',430,170,46,{z:zoom(T,tDixQ,.5)});
      if(T>=tDeuxQ) rondNombreE(c,'2',240,655,40,{z:zoom(T,tDeuxQ,.5),coul:CRAIE.faux});
      if(T>=tCombien1) ecrire(c,'?',440,450,110*zoom(T,tCombien1,.5),CRAIE.jaune); }
    else {
      const hi={10:CRAIE.jaune}; if(T>=tNeuf1) hi[9]=CRAIE.jaune; if(T>=tHuit1) hi[8]=CRAIE.ok;
      bande(c,T,hi);
      const p=sauts(c,T,BX,BY,[[10,9,tNeuf1],[9,8,tHuit1]],10,{h:60});
      grenouilleE(c,p[0],p[1]-16,.74);
      if(T>=tDix1) formuleE(c,T,240,62,['10','−','2','=','8'],[tDix1,tRecule1,tRecule1,tHuit1b,tHuit1b],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  /* ---- question 2 : 9 chaises, 7 enfants s'assoient ---- */
  function chaise(c,x,yBas,s,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
    if(lueur>0) lueurCP(c,0,-45,55,lueur);
    c.strokeStyle='#495057'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-22,0); c.lineTo(-22,-40); c.moveTo(22,0); c.lineTo(22,-40); c.moveTo(22,-40); c.lineTo(22,-95); c.stroke();
    c.fillStyle='#4dabf7'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(-28,-46,56,10,4); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(14,-98,14,52,4); c.fill(); c.stroke(); c.restore(); }
  const PEAUX=['#f1c27d','#8d5524','#e0ac69','#c68642','#ffdbac','#a0522d','#f1c27d'], TEES=['#ff6b6b','#51cf66','#fcc419','#cc5de8','#ff922b','#22b8cf','#f783ac'];
  function assis(c,x,yBas,s,k,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
    c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-20,-52,30,14,6); c.fill(); c.fillRect(-20,-50,12,48);
    c.fillStyle=TEES[k]; c.beginPath(); c.roundRect(-4,-100,30,56,10); c.fill();
    c.fillStyle=PEAUX[k]; c.beginPath(); c.arc(10,-118,20,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(10,-124,20,Math.PI*1.05,Math.PI*1.95); c.fill(); c.restore(); }
  const CHAISES=[[55,320],[150,320],[245,320],[340,320],[435,320],[100,505],[195,505],[290,505],[385,505]];
  function chaises(c,T){
    c.fillStyle='#e9c46a'; c.fillRect(0,320,490,12); c.fillRect(0,505,490,12);
    const enRep=T>=r2;
    CHAISES.forEach(([x,y],k)=>{ if(T<tNeufQ-.2+k*.06) return; const vide=k>=7;
      chaise(c,x,y,1.5,{lueur:enRep&&vide&&T>=tDeux2b?.8:0});
      if(!vide){ const t=tAssoient-.3+k*.12; if(T>=t||enRep){ const u=enRep?1:entreE(T,t,t+.4); c.save(); c.globalAlpha=Math.min(1,u*2); assis(c,x,y-60*(1-douxE(u)),1.5,k); c.restore(); } } });
    if(!enRep){
      if(T>=tNeufQ) rondNombreE(c,'9',90,58,40,{z:zoom(T,tNeufQ,.5)});
      if(T>=tSeptQ) rondNombreE(c,'7',390,58,40,{z:zoom(T,tSeptQ,.5),coul:CRAIE.ok});
      if(T>=tCombien2) ecrire(c,'?',338,570,80*zoom(T,tCombien2,.5),CRAIE.jaune); }
    else {
      if(T>=tDeux2b) rondNombreE(c,'2',338,572,36,{z:zoom(T,tDeux2b,.5),coul:CRAIE.ok});
      const hi={}; if(T>=tSept2b) hi[7]=CRAIE.jaune; if(T>=tHuit2) hi[8]=CRAIE.jaune; if(T>=tNeuf2b) hi[9]=CRAIE.ok;
      bande(c,T,hi);
      const p=sauts(c,T,BX,BY,[[7,8,tHuit2],[8,9,tNeuf2b]],7,{h:60,compte:true});
      if(T>=tSept2b-.3) grenouilleE(c,p[0],p[1]-16,.74);
      if(T>=tNeuf2) formuleE(c,T,240,62,['9','−','7','=','2'],[tNeuf2,tMoins2,tSept2,tDeux2,tDeux2],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      [[tSoustraire-.3,'1. pour soustraire, je recule',CRAIE.blanc,220],[tProches-.3,'2. nombres proches :',CRAIE.blanc,350],[tAvanceA,'j’avance du petit au grand',CRAIE.ok,440]].forEach(([t,s,coul,y])=>{
        if(T>=t) ecrire(c,s,528,y,64*zoom(T,t,.4),coul); });
      tab.maj(); return; }
    if(T>=q2){ chaises(c,T); tab.maj(); return; }
    if(T>=q1){ pommier(c,T); tab.maj(); return; }
    mare(c,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de pommes restent ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de chaises restent vides ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['12',tqa('A'),tqa('douze')],['8',tqa('B'),tqa('huit')],['9',tqa('C'),tqa('neuf')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('10 − 2 = 8',[tDix1,tRecule1,tRecule1,tHuit1b,tHuit1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['16',tqb('B'),tqb('seize')],['7',tqb('C'),tqb('sept',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('9 − 7 = 2',[tNeuf2,tMoins2,tSept2,tDeux2,tDeux2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-sauts')-.3,'Je recule<br>9 − 3');
  return { clips,FIN,titre:'Les sauts de la grenouille',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,rc,sa,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCompte&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
