/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 16 : « Les pots de confiture » (micro cp_calcul_complement_dizaine), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-complement-dizaine-paysage.json.
   Une étagère, des rangées de dix pots : 37 pots (3 rangées et 7). Pour 40 : 7 et 3, amis de dix ; 37 + 3 = 40.
   Questions : 24 + … = 30 (cadres de dix) → C (6) ; page 58, aller à 60 → A (2). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['complement-dizaine']=function(outils){
  const DUR={'00-accroche':11.215,'01-regard':6.405,'02-ami':4.785,'03-calcul':5.2,'04-question':12.57,'04b-reponse':7.645,
    '05-question':14.86,'05b-reponse':7.255,'06-appris':6.98,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-regard':1,'02-ami':1,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rg,am,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur=m0('Sur'), tDix0=m0('dix'), t37=m0('trente-sept'), tCombien0=m0('Combien'), t40=m0('quarante');
  const m1=(w,n=1)=>mot('01-regard',w,n), tDerniere=m1('dernière'), tSept1=m1('sept'), tManque=m1('manque');
  const m2=(w,n=1)=>mot('02-ami',w,n), tSeptA=m2('Sept'), tEtA=m2('et'), tTroisA=m2('trois'), tAmisA=m2('amis'), tManqueA=m2('manque'), tTroisA2=m2('trois',2);
  const m3=(w,n=1)=>mot('03-calcul',w,n), tTS=m3('Trente-sept'), tPlusC=m3('plus'), tTroisC=m3('trois'), tQuaranteC=m3('quarante'), tTroisC2=m3('trois',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ24=mq1('Vingt-quatre'), tQPlus=mq1('plus'), tQCombien=mq1('combien'), tQEgale=mq1('égale'), tQ30=mq1('trente');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQuatre1=mr1('Quatre'), tSix1=mr1('six'), tAmis1=mr1('amis'), tV1=mr1('Vingt-quatre'), tPlus1=mr1('plus'), tSix1b=mr1('six',2), tTrente1=mr1('trente');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ58=mq2('cinquante-huit'), tQCombien2=mq2('Combien'), tQ60=mq2('soixante');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tHuit2=mr2('Huit'), tDeux2=mr2('deux'), tAmis2=mr2('amis'), t58b=mr2('Cinquante-huit'), tPlus2=mr2('plus'), tDeux2b=mr2('deux',2), t60b=mr2('soixante');
  const mA=w=>mot('06-appris',w), tRegarde=mA('regarde'), tCherche=mA('cherche');
  const finTitre=tSur-.08;

  const CONF=['#c92a2a','#e8590c','#862e9c','#f08c00','#a61e4d'];
  /* un pot de confiture (sans étiquette) : (x, yBas) ; vide = la place libre en pointillés */
  function potE(c,x,yBas,w,coul,{z=1,lueur=0,vide=false,T=0}={}){ const h=w*1.2, x0=x-w/2, y0=yBas-h;
    if(vide){ c.strokeStyle=`rgba(255,212,59,${.55+.3*Math.sin(T*3)})`; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.roundRect(x0,y0,w,h,[10,10,16,16]); c.stroke(); c.setLineDash([]); return; }
    if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k); c.translate(-x,-yBas);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x0-10,y0-26,w+20,h+34,16); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y0,w,h,[8,8,16,16]); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(x0+6,y0+8,7,h-20);
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x0+w*.2,y0+h*.42,w*.6,h*.3,5); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x0-9,y0+4); c.quadraticCurveTo(x,y0-26,x0+w+9,y0+4); c.lineTo(x0+w+4,y0+12); c.lineTo(x0-4,y0+12); c.closePath(); c.fill();
    c.restore(); }

  /* l'étagère : 4 planches, des rangées de 10 pots ; 37 = 3 rangées pleines et 7 */
  const PX=i=>165+i*80, PY=k=>230+k*140;
  function etagere(c,T){
    c.fillStyle='#8a5a2b'; c.fillRect(110,150,16,570); c.fillRect(930,150,16,570);
    for(let k=0;k<4;k++){ c.fillStyle='#a0522d'; c.fillRect(110,PY(k),836,16); }
    const enCa=T>=ca;
    for(let k=0;k<4;k++) for(let i=0;i<10;i++){ const n=k*10+i, t0=t37+k*.15;
      if(n<37){ if(T<t0) continue;
        const lu=(T>=tDerniere&&T<am&&k===3)||(T>=tSeptA&&T<tEtA&&k===3)?.8:0;
        potE(c,PX(i),PY(k),58,CONF[(n*3)%5],{z:T>=rg?1:zoom(T,t0,.4),lueur:lu}); }
      else { if(T<t40) continue; const j=n-37, tp=tTroisC+j*.25;
        if(enCa&&T>=tp) potE(c,PX(i),PY(k),58,CONF[j%5],{z:zoom(T,tp,.4),lueur:T<tQuaranteC+.6?.8:0});
        else potE(c,PX(i),PY(k),58,'',{vide:true,T}); } }
  }
  function grande(c,T){ etagere(c,T);
    if(T<rg){
      if(T>=t37) rondNombreE(c,'37',60,PY(3)-60,46,{z:zoom(T,t37,.5)});
      if(T>=t40) rondNombreE(c,'40',995,PY(3)-60,46,{z:zoom(T,t40,.5),coul:CRAIE.ok});
      if(T>=tDix0&&T<t37) ecrire(c,'10',1000,PY(0)-60,64*zoom(T,tDix0,.4),CRAIE.jaune);
      if(T>=tCombien0) ecrire(c,'?',PX(8),80,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else if(T<am){
      if(T>=tSept1) rondNombreE(c,'7',60,PY(3)-60,44,{z:zoom(T,tSept1,.5),coul:CRAIE.r0});
      if(T>=tManque) ecrire(c,'?',PX(8),80,110*zoom(T,tManque,.5),CRAIE.jaune); }
    else if(T<ca){
      formuleE(c,T,528,75,['7','+','3','=','10'],[tSeptA,tEtA,tTroisA,tAmisA,tDixA()],100,[CRAIE.r0,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tManqueA) rondNombreE(c,'3',995,PY(3)-60,46,{z:zoom(T,tTroisA2,.5),coul:CRAIE.ok}); }
    else formuleE(c,T,528,75,['37','+','3','=','40'],[tTS,tPlusC,tTroisC,tQuaranteC,tQuaranteC],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
  }
  function tDixA(){ return mot('02-ami','dix'); }

  /* question 1 : 24 + … = 30, trois cadres de dix (2 pleins, un de 4) */
  function question1(c,T){ const rep=T>=r1;
    ecrire(c,rep?'':'24 + … = 30',250,70,64*zoom(T,tQ24,.4),CRAIE.blanc);
    for(let k=0;k<3;k++){ const t0=tQ24+k*.15; if(T<t0&&!rep) continue;
      let n=k<2?10:4; if(k===2&&rep) n=4+Math.max(0,Math.min(6,Math.floor((T-tSix1)/.18)+1));
      cadreDixE(c,50,140+k*160,72,n,rep?1:zoom(T,t0,.4),k===2&&rep&&T>=tQuatre1&&T<tV1?.8:0);
      ecrire(c,k<2?'10':String(Math.min(10,n)),455,212+k*160,58,k<2?CRAIE.r1:(n===10?CRAIE.ok:CRAIE.r0)); }
    if(rep){ bandeauE(c,250,660,470,96,entreE(T,r1,r1+.3));
      if(T>=tQuatre1&&T<tV1) formuleE(c,T,250,660,['4','+','6','=','10'],[tQuatre1,tSix1,tSix1,tAmis1,tAmis1],64,[CRAIE.r0,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tV1) formuleE(c,T,250,660,['24','+','6','=','30'],[tV1,tPlus1,tSix1b,tTrente1,tTrente1],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
  }
  /* question 2 : un livre ouvert à la page 58 ; aller jusqu'à 60 */
  const LX=v=>60+(v-56.5)*115;
  function question2(c,T){ const rep=T>=r2;
    if(T>=tQ58||rep){ const z=rep?1:zoom(T,tQ58,.4);
      c.save(); c.translate(250,265); c.scale(1.15*Math.min(1.1,z),1.15*Math.min(1.1,z));
      c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-205,-150,410,290,14); c.fill();
      c.fillStyle='#fffdf7'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-195,-140,192,268,8); c.roundRect(3,-140,192,268,8); c.fill(); c.stroke();
      c.strokeStyle='#ced4da'; c.lineWidth=4; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-175,-100+k*36); c.lineTo(-25,-100+k*36); c.moveTo(25,-100+k*36); c.lineTo(175,-100+k*36); c.stroke(); }
      ecrire(c,'57',-100,100,40,'#495057'); ecrire(c,'58',100,100,52,'#c92a2a'); c.restore(); }
    /* la piste des pages */
    if(T>=tQ58||rep){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(LX(56.6),540); c.lineTo(LX(60.4),540); c.stroke();
      for(const v of [57,58,59,60]){ c.beginPath(); c.moveTo(LX(v),525); c.lineTo(LX(v),555); c.stroke();
        ecrire(c,String(v),LX(v),598,v===58?62:54,v===58?CRAIE.jaune:(v===60?CRAIE.ok:CRAIE.blanc)); } }
    if(!rep){ if(T>=tQ60) rondNombreE(c,'60',LX(60),470,38,{z:zoom(T,tQ60,.5),coul:CRAIE.ok});
      if(T>=tQCombien2) ecrire(c,'?',LX(59),460,90*zoom(T,tQCombien2,.5),CRAIE.jaune); }
    else { [[58,59],[59,60]].forEach(([a,b],k)=>{ const t=tDeux2+k*.35; if(T<t) return; const u=entreE(T,t,t+.35);
        c.strokeStyle=CRAIE.ok; c.lineWidth=5; c.beginPath(); for(let s=0;s<=20*u;s++){ const v=s/20; c.lineTo(LX(a)+(LX(b)-LX(a))*v,540-60*Math.sin(Math.PI*v)); } c.stroke(); });

      if(T>=tHuit2&&T<t58b){ bandeauE(c,250,660,470,96,1); } if(T>=tHuit2&&T<t58b) formuleE(c,T,250,660,['8','+','2','=','10'],[tHuit2,tDeux2,tDeux2,tAmis2,tAmis2],60,[CRAIE.r0,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=t58b){ bandeauE(c,250,660,470,96,1); formuleE(c,T,250,660,['58','+','2','=','60'],[t58b,tPlus2,tDeux2b,t60b,t60b],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ formuleE(c,T,528,240,['37','+','3','=','40'],[ap+.2,ap+.2,ap+.2,ap+.2,ap+.2],120);
      if(T>=tRegarde) formuleE(c,T,528,410,['7','+','3','=','10'],[tRegarde,tRegarde,tRegarde,tRegarde,tRegarde],90,[CRAIE.r0,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tCherche) ecrire(c,"je cherche l'ami de dix des unités",528,560,58*zoom(T,tCherche,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    grande(c,T); tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('24 + … = 30',[tQ24,tQPlus,tQCombien,tQEgale,tQ30])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['4',tqa('A'),tqa('quatre')],['16',tqa('B'),tqa('seize')],['6',tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('24 + 6 = 30',[tV1,tPlus1,tSix1b,tTrente1,tTrente1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('page 58 → 60',[tQ58,tQ58,tQ60,tQ60])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['2',tqb('A',2),tqb('deux')],['8',tqb('B'),tqb('huit')],['12',tqb('C'),tqb('douze')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('58 + 2 = 60',[t58b,tPlus2,tDeux2b,t60b,t60b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-regard')-.3,'37 + ?<br>= 40');
  return { clips,FIN,titre:'Les pots de confiture',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,rg,am,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tQuaranteC&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
