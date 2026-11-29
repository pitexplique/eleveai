/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 04 : « Les gobelets de la fête » (micro ce1_add_sous_estimer), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-estimer-paysage.json.
   308 gobelets roses et 390 bleus : environ 500 ou environ 700 ? Sur la droite 0 → 500 : 308 ≈ 300, 390 ≈ 400 ;
   3 plaques + 4 plaques : 300 + 400 = 700 ; le calcul exact 308 + 390 = 698, tout près de 700.
   Questions : 49 + 32 ≈ ? → A (80) ; 298 poules et 101 canards → C (400). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['estimer']=function(outils){
  const DUR={'00-accroche':11.64,'01-arrondir':13.19,'02-calcul':6.045,'03-verifier':6.515,'04-question':13.33,'04b-reponse':10.685,
    '05-question':16.725,'05b-reponse':10.705,'06-appris':9.59,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-arrondir':1,'02-calcul':1,'03-verifier':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ar,ca,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPour=m0('Pour'), tFete=m0('fête'), t308=m0('huit'), tRoses=m0('roses'), t390=m0('quatre-vingt-dix'), tBleus=m0('bleus'), t500=m0('cinq'), t700=m0('sept');
  const m1=(w,n=1)=>mot('01-arrondir',w,n), tCherche=m1('cherche'), t1_308=m1('Trois'), tP300=m1('trois',2), t1_390=m1('Trois',3), tP400=m1('quatre');
  const m2=(w,n=1)=>mot('02-calcul',w,n), t2a=m2('Trois'), t2Plus=m2('plus'), t2b=m2('quatre'), t2c=m2('sept'), t2Env=m2('environ');
  const m3=(w,n=1)=>mot('03-verifier',w,n), t3Exact=m3('exact'), t698=m3('six'), tPres=m3('près'), t3_700=m3('sept');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ49=mq1('Quarante-neuf'), tQPlus=mq1('plus'), tQ32=mq1('trente-deux'), tQEnv=mq1('environ');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tR49=mr1('Quarante-neuf'), tR50=mr1('cinquante'), tR32=mr1('Trente-deux'), tR30=mr1('trente'),
    tR50b=mr1('Cinquante',2), tRPlus=mr1('plus'), tR30b=mr1('trente',2), tR80=mr1('quatre-vingts');
  const mq2=(w,n=1)=>mot('05-question',w,n), tFerme=mq2('ferme'), tQ298=mq2('deux'), tPoules=mq2('poules'), tQ101=mq2('cent',2), tCanards=mq2('canards'), tQEnv2=mq2('Environ');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tS298=mr2('Deux'), tS300=mr2('trois'), tS101=mr2('Cent',2), tS100=mr2('cent',3), tS300b=mr2('Trois',2), tSPlus=mr2('plus'), tS100b=mr2('cent',4), tS400=mr2('quatre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tRemplace=mA('remplace'), tCalcule=mA('calcule'), tAide=mA("m'aide");
  const finTitre=tPour-.08;
  const ROSE='#f783ac', BLEU='#4dabf7';

  /* une pile de gobelets emboîtés : (x, yBas) ; n gobelets ; w = la largeur */
  function gobelets(c,x,yBas,n,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.9, pas=w*.16; c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w*.75,-h-(n-1)*pas-20,w*1.5,h+(n-1)*pas+30,18); c.fill(); }
    for(let i=0;i<n;i++){ const y=-i*pas; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath();
      c.moveTo(-w*.36,y); c.lineTo(w*.36,y); c.lineTo(w/2,y-h); c.lineTo(-w/2,y-h); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-w/2,y-h,w,8); }
    c.restore(); }
  /* un canard : (x, yBas) */
  function canard(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-50,70,42,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.arc(55,-110,32,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(64,-118,5,0,7); c.fill();
    c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(84,-112); c.lineTo(118,-104); c.lineTo(84,-96); c.closePath(); c.fill();
    c.strokeStyle='#ff922b'; c.lineWidth=7; c.beginPath(); c.moveTo(-10,-10); c.lineTo(-10,0); c.moveTo(15,-10); c.lineTo(15,0); c.stroke(); c.restore(); }

  /* la droite de 0 à 500 */
  const XD=v=>90+v*1.75;
  function droite500(c,T){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(XD(0)-20,380); c.lineTo(XD(500)+20,380); c.stroke();
    for(let v=0;v<=500;v+=100){ c.beginPath(); c.moveTo(XD(v),362); c.lineTo(XD(v),398); c.stroke(); ecrire(c,String(v),XD(v),436,44,(v===300&&T>=tP300)||(v===400&&T>=tP400)?CRAIE.ok:CRAIE.blanc); }
    for(let v=0;v<500;v+=10){ c.lineWidth=2; c.beginPath(); c.moveTo(XD(v),372); c.lineTo(XD(v),388); c.stroke(); }
    [[308,t1_308,tP300,300,ROSE],[390,t1_390,tP400,400,BLEU]].forEach(([v,t0,t1,rond,coul])=>{ if(T<t0) return;
      c.fillStyle=coul; c.beginPath(); c.arc(XD(v),380,13*zoom(T,t0,.4),0,7); c.fill();
      ecrire(c,String(v),XD(v),310,50*zoom(T,t0,.4),coul);
      if(T>=t1){ const u=entreE(T,t1-.3,t1+.3); c.strokeStyle=CRAIE.ok; c.lineWidth=6; c.beginPath(); c.moveTo(XD(v),345); c.lineTo(XD(v)+(XD(rond)-XD(v))*u,345); c.stroke(); } }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      formuleE(c,T,528,170,['308','+','390','≈','300','+','400'],[ap,ap,ap,ap,ap,ap,ap],60,[ROSE,CRAIE.blanc,BLEU,CRAIE.jaune,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
      [[tRemplace,'1. un nombre rond tout proche',CRAIE.blanc],[tCalcule,'2. je calcule avec les nombres ronds',CRAIE.r0],[tAide,"3. ça m'aide à vérifier",CRAIE.ok]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,90,330+k*115,48*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* question 2 : 298 poules, 101 canards */
      const rep=T>=r2;
      if(T>=tPoules) pouleE(c,120,290,.85,{T,z:zoom(T,tPoules,.4)});
      if(T>=tQ298){ ecrire(c,'298',120,330,56*zoom(T,tQ298,.4),CRAIE.jaune); ecrire(c,'poules',120,380,40*zoom(T,tQ298,.4),CRAIE.jaune); }
      if(T>=tCanards){ c.save(); c.globalAlpha=Math.min(1,zoom(T,tCanards,.4)); canard(c,350,290,.95); c.restore(); }
      if(T>=tQ101){ ecrire(c,'101',350,330,56*zoom(T,tQ101,.4),CRAIE.r0); ecrire(c,'canards',350,380,40*zoom(T,tQ101,.4),CRAIE.r0); }
      if(!rep){ if(T>=tQEnv2) ecrire(c,'≈ ?',240,540,120*zoom(T,tQEnv2,.5),CRAIE.jaune); }
      else { if(T>=tS300) ecrire(c,'298 ≈ 300',120,450,44*zoom(T,tS300,.4),CRAIE.ok);
        if(T>=tS100) ecrire(c,'101 ≈ 100',355,450,44*zoom(T,tS100,.4),CRAIE.ok);
        for(let i=0;i<3;i++) if(T>=tS300b) plaqueCentE(c,60+i*100,590,9,zoom(T,tS300b+i*.1,.4));
        if(T>=tS100b) plaqueCentE(c,400,590,9,zoom(T,tS100b,.4));
        if(T>=tS300b) ecrire(c,'+',330,545,56,CRAIE.blanc);
        if(T>=tS300b){ bandeauE(c,240,665,470,86,1); formuleE(c,T,240,665,['300','+','100','=','400'],[tS300b,tSPlus,tS100b,tS400,tS400],56); } }
      tab.maj(); return; }
    if(T>=q1){ /* question 1 : 49 + 32 ≈ ? */
      const rep=T>=r1;
      formuleE(c,T,240,70,['49','+','32','≈','?'],[tQ49,tQPlus,tQ32,tQEnv,tQEnv],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]);
      if(T>=tQ49) costumeE(c,15,350,16,4,9,{ligne:5,zb:i=>zoom(T,tQ49+i*.08,.4),zu:i=>zoom(T,tQ49+.35+i*.05,.4)});
      if(T>=tQ32) costumeE(c,270,350,16,3,2,{ligne:5,zb:i=>zoom(T,tQ32+i*.08,.4),zu:i=>zoom(T,tQ32+.3+i*.05,.4)});
      if(T>=tQ49) ecrire(c,'49',110,400,52,CRAIE.blanc); if(T>=tQ32) ecrire(c,'32',330,400,52,CRAIE.blanc); if(T>=tQPlus) ecrire(c,'+',240,280,60,CRAIE.jaune);
      if(rep){ if(T>=tR50) ecrire(c,'49 ≈ 50',110,500,52*zoom(T,tR50,.4),CRAIE.ok);
        if(T>=tR30) ecrire(c,'32 ≈ 30',350,500,52*zoom(T,tR30,.4),CRAIE.ok);
        if(T>=tR50b){ bandeauE(c,240,640,440,96,1); formuleE(c,T,240,640,['50','+','30','=','80'],[tR50b,tRPlus,tR30b,tR80,tR80],60); } }
      tab.maj(); return; }
    if(T>=ve){ /* le calcul exact */
      formuleE(c,T,528,200,['308','+','390','=','698'],[ve,ve,ve,t698,t698],90,[ROSE,CRAIE.blanc,BLEU,CRAIE.blanc,CRAIE.jaune]);
      if(T>=t3_700){ ecrire(c,'698',360,420,90,CRAIE.jaune); ecrire(c,'≈',528,420,90*zoom(T,tPres,.4),CRAIE.blanc); ecrire(c,'700',700,420,90*zoom(T,t3_700,.4),CRAIE.ok); }
      tab.maj(); return; }
    if(T>=ca){ /* 3 plaques + 4 plaques */
      for(let i=0;i<3;i++) plaqueCentE(c,90+i*135,450,12,zoom(T,t2a+i*.12,.4));
      for(let i=0;i<4;i++) plaqueCentE(c,560+i*135,450,12,zoom(T,t2b+i*.12,.4));
      if(T>=t2a) ecrire(c,'300',225,505,56,CRAIE.ok); if(T>=t2b) ecrire(c,'400',762,505,56,CRAIE.ok); if(T>=t2Plus) ecrire(c,'+',480,380,80,CRAIE.jaune);
      formuleE(c,T,528,90,['300','+','400','=','700'],[t2a,t2Plus,t2b,t2c,t2c],90);
      if(T>=t2Env){ bandeauE(c,528,630,620,96,zoom(T,t2Env,.4)); ecrire(c,'environ 700 gobelets',528,630,58*zoom(T,t2Env,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T>=ar){ /* l'ordre de grandeur sur la droite */
      formuleE(c,T,528,90,['308','+','390'],[ar,ar,ar],70,[ROSE,CRAIE.blanc,BLEU]);
      if(T>=tCherche) droite500(c,T);
      if(T>=tP300) ecrire(c,'308 ≈ 300',300,580,62*zoom(T,tP300,.4),ROSE);
      if(T>=tP400) ecrire(c,'390 ≈ 400',760,580,62*zoom(T,tP400,.4),BLEU);
      tab.maj(); return; }
    /* la fête : guirlande, deux piles de gobelets */
    c.fillStyle='#2b3a55'; c.fillRect(0,0,1056,720); c.fillStyle='#f1e3c8'; c.fillRect(0,560,1056,160);
    if(T>=tFete) guirlandeE(c,0,1056,60,T,16);
    if(T>=t308){ gobelets(c,230,600,10,150,ROSE,{z:zoom(T,t308,.4)}); bandeauE(c,230,150,300,90,zoom(T,t308,.4)); ecrire(c,'308 roses',230,150,56*zoom(T,t308,.4),ROSE); }
    if(T>=t390){ gobelets(c,530,600,11,150,BLEU,{z:zoom(T,t390,.4)}); bandeauE(c,530,150,300,90,zoom(T,t390,.4)); ecrire(c,'390 bleus',530,150,56*zoom(T,t390,.4),BLEU); }
    if(T>=t500){ bandeauE(c,860,300,330,90,zoom(T,t500,.4)); ecrire(c,'environ 500 ?',860,300,48*zoom(T,t500,.4),CRAIE.blanc); }
    if(T>=t700){ bandeauE(c,860,430,330,90,zoom(T,t700,.4)); ecrire(c,'environ 700 ?',860,430,48*zoom(T,t700,.4),CRAIE.blanc); }
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('49 + 32 ≈ ?',[tQ49,tQPlus,tQ32,tQEnv,tQEnv])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['80',tqa('A'),tqa('quatre-vingts')],['100',tqa('B'),tqa('cent')],['50',tqa('C'),tqa('cinquante')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('50 + 30 = 80',[tR50b,tRPlus,tR30b,tR80,tR80])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE("Environ combien d'animaux ?",[tQEnv2,tQEnv2+.5,tQEnv2+1,tQEnv2+1])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['500',tqb('A'),tqb('cinq')],['300',tqb('B'),tqb('trois')],['400',tqb('C'),tqb('quatre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('300 + 100 = 400',[tS300b,tSPlus,tS100b,tS400,tS400])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-arrondir')-.3,'Estimer<br>un résultat');
  return { clips,FIN,titre:'Les gobelets de la fête',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ar,ca,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t2Env&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
