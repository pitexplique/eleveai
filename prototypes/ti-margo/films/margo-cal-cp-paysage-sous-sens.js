/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 02 : « Les bougies du gâteau » (micro cp_sous_sens), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-sous-sens-paysage.json.
   8 bougies, je souffle, 3 s'éteignent : soustraire, c'est retirer ; 8 − 3 = 5.
   Questions : 9 oiseaux, 4 s'envolent → A (5) ; 7 crayons, j'en prête 2, quel calcul → C (7 − 2), « 2 − 7 » barré.
   Ceinture blanche. ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['sous-sens']=function(outils){
  const DUR={'00-accroche':10.375,'01-retirer':7.195,'02-signe':4.54,'03-calcul':5.79,'04-question':16.8,'04b-reponse':7.745,
    '05-question':17.96,'05b-reponse':11.235,'06-appris':7.31,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-retirer':.8,'02-signe':.6,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,si,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur=m0('Sur'), tHuit0=m0('huit'), tSouffle=m0('souffle'), tTrois0=m0('trois'), tEteignent=m0("s'éteignent"), tCombien0=m0('Combien');
  const mR=(w,n=1)=>mot('01-retirer',w,n), tRetirer=mR('retirer'), tRetire=mR('retire');
  const mS=(w,n=1)=>mot('02-signe',w,n), tSigne=mS('moins'), tHuitS=mS('Huit'), tTroisS=mS('trois');
  const mC=(w,n=1)=>mot('03-calcul',w,n), tRestent=mC('restent'), tCinqC=mC('cinq'), tCinqC2=mC('cinq',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tNeufQ=mq1('Neuf'), tQuatreQ=mq1('Quatre'), tEnvolent=mq1("s'envolent"), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tVont=mr1('vont'), tNeuf1=mr1('Neuf'), tMoins1=mr1('moins'), tQuatre1=mr1('quatre'), tCinq1=mr1('cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSeptQ=mq2('sept'), tPrete=mq2('prête'), tVoisin=mq2('voisin'), tCombien2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tSept2=mr2('Sept',2), tMoins2=mr2('moins'), tDeux2=mr2('deux',2), tCinq2=mr2('cinq'), tOrdre=mr2("l'ordre");
  const mA=(w,n=1)=>mot('06-appris',w,n), tSoustraire=mA('Soustraire'), tEcrisA=mA("J'écris"), tPars=mA('pars');
  const finTitre=tSur-.08;

  /* ---- l'histoire : le gâteau, 8 bougies, les 3 de gauche s'éteignent puis vont sur l'assiette ---- */
  function bougieL(c,x,yBas,s,T,{allume=1,lueur=0,fumee=0,z=1}={}){ if(z<=0) return; s*=Math.min(1.15,z); const h=110*s, w=28*s;
    if(lueur>0) lueurCP(c,x,yBas-h-20*s,52*s,lueur);
    c.fillStyle='#74c0fc'; c.fillRect(x-w/2,yBas-h,w,h); c.strokeStyle='#f8f9fa'; c.lineWidth=5*s;
    for(let y=yBas-h+14*s;y<yBas;y+=28*s){ c.beginPath(); c.moveTo(x-w/2,y+9*s); c.lineTo(x+w/2,y-5*s); c.stroke(); }
    c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x,yBas-h-10*s); c.stroke();
    if(allume>0){ const fl=allume*(1+.12*Math.sin(T*11+x)); c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(x,yBas-h-24*s,13*s*fl,26*s*fl,0,0,7); c.fill();
      c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x,yBas-h-19*s,6*s*fl,13*s*fl,0,0,7); c.fill(); }
    if(fumee>0&&fumee<1){ c.strokeStyle=`rgba(222,226,230,${1-fumee})`; c.lineWidth=4; c.beginPath(); const y0=yBas-h-12*s;
      c.moveTo(x,y0); c.bezierCurveTo(x+14,y0-30*fumee-10,x-14,y0-60*fumee-20,x+6,y0-100*fumee-30); c.stroke(); } }
  const GX=600, GY=650, GW=640, HAUT=GY-GW*.38+10;
  const BOUG=[0,1,2,3,4,5,6,7].map(k=>[GX-275+k*78,HAUT]);
  const ETEINTES=[0,1,2], RESTENT=[3,4,5,6,7];
  const ASSIETTE=[[70,640],[130,640],[190,640]];
  function histoire(c,T){
    c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720); guirlandeE(c,20,1036,40,T,16); c.fillStyle='#d9a066'; c.fillRect(0,640,1056,80);
    gateauCraie(c,GX,GY,GW);
    assietteCraie(c,130,660,240);
    BOUG.forEach(([x,y],k)=>{ if(T<tHuit0-.2+k*.08&&T<re) return; const z=T>=re?1:zoom(T,tHuit0-.2+k*.08,.4);
      const j=ETEINTES.indexOf(k);
      if(j>=0){ const te=tEteignent-.4+j*.25, allume=1-entreE(T,te,te+.3), fum=entreE(T,te,te+2);
        const ur=entreE(T,tRetire+j*.3,tRetire+j*.3+.8), p=sautE([x,y],ASSIETTE[j],ur,160);
        bougieL(c,p[0],p[1],1.3,T,{allume,fumee:fum,z,lueur:T>=tTrois0&&T<tTrois0+.8?.6:0}); return; }
      const lu=T>=ca&&T>=tCinqC2&&T<tCinqC2+1.2?.7:(T>=tHuit0&&T<tHuit0+.8?.5:0);
      bougieL(c,x,y,1.3,T,{z,lueur:lu}); });
    /* le souffle */
    if(T>=tSouffle-.2&&T<tEteignent+.8){ const u=entreE(T,tSouffle-.2,tEteignent+.4); c.strokeStyle=`rgba(165,216,255,${.9-.6*u})`; c.lineWidth=7; c.lineCap='round';
      for(let i=0;i<3;i++){ const y=HAUT-140+i*40, x0=20+u*120; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0+90,y-20,x0+180+u*60,y); c.stroke(); } c.lineCap='butt'; }
    if(T<re){
      if(T>=tHuit0) rondNombreE(c,'8',GX,GY-80,52,{z:zoom(T,tHuit0,.5)});
      if(T>=tTrois0) rondNombreE(c,'3',130,500,52,{z:zoom(T,tTrois0,.5),coul:CRAIE.faux});
      if(T>=tCombien0) rondNombreE(c,'?',960,300,62,{z:zoom(T,tCombien0,.5),coul:'#ff922b'}); }
    if(T>=tRetirer&&T<si){ bandeauE(c,600,110,420,140,entreE(T,tRetirer-.2,tRetirer+.1)); ecrire(c,'retirer',600,110,96*zoom(T,tRetirer,.4),CRAIE.jaune); }
    if(T>=Math.min(tSigne,tHuitS)-.25){ const t0=Math.min(tSigne,tHuitS); bandeauE(c,600,110,T>=ca?620:480,150,entreE(T,t0-.25,t0));
      if(T<ca){ const g=T>=tSigne?1+.35*Math.max(0,Math.sin(Math.min(1,(T-tSigne)/.8)*Math.PI)):1;
        if(T>=tHuitS) ecrire(c,'8',490,110,120,CRAIE.blanc);
        if(T>=tSigne) ecrire(c,'−',600,110,120*g,CRAIE.jaune);
        if(T>=tTroisS) ecrire(c,'3',710,110,120,CRAIE.faux); }
      else formuleE(c,T,600,110,['8','−','3','=','5'],[ca,ca,ca,tCinqC2,tCinqC2],120,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
    if(T>=ca) RESTENT.forEach((k,i)=>{ const t=tRestent+(tCinqC-tRestent)*i/5; if(T>=t) rondNombreE(c,String(i+1),BOUG[k][0],HAUT+70,32,{z:zoom(T,t,.5),coul:CRAIE.ok}); });
  }

  /* ---- question 1 : 9 oiseaux sur un arbre, 4 s'envolent (x < 480) ---- */
  const COUL_O=['#4dabf7','#ff8787','#69db7c','#fcc419','#da77f2','#ff922b','#63e6be','#f783ac','#748ffc'];
  const NID=[[120,250],[240,215],[360,250],[90,360],[210,345],[330,345],[420,370],[160,465],[300,465]];
  const PARTENT=[1,3,6,8], RESTE=[0,2,4,5,7];
  const HAUTV=[[90,80],[190,60],[290,80],[390,60]];
  function arbre(c,T){
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,490,720); herbeE(c,640,490);
    c.fillStyle='#8a5a2b'; c.fillRect(220,430,50,220);
    c.fillStyle='#2f9e44'; for(const [x,y,rr] of [[245,330,190],[110,370,110],[380,370,110],[245,200,120]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    const enR=T>=r1, lueReste=enR&&T>=tNeuf1&&T<tCinq1+1?.8:0;
    NID.forEach(([x,y],k)=>{ const t=tNeufQ+k*.08; if(T<t&&!enR) return; const z=enR?1:zoom(T,t,.4);
      const j=PARTENT.indexOf(k);
      if(j>=0){ const u=entreE(T,tEnvolent+j*.2,tEnvolent+j*.2+1.2); let p=sautE([x,y],HAUTV[j],u,-40); let vol=u>0;
        if(enR){ const v=entreE(T,tVont+j*.1,tVont+j*.1+1.2); p=[HAUTV[j][0]-560*douxE(v),HAUTV[j][1]-40*v]; }
        oiseauE(c,p[0],p[1]+(vol?Math.sin(T*6+j)*6:0),46,{coul:COUL_O[k],T,k,aile:vol?1:0,dir:-1,z,lueur:T>=tQuatreQ&&T<tEnvolent+.5&&!enR?.6:0}); return; }
      oiseauE(c,x,y,46,{coul:COUL_O[k],T,k,z,lueur:lueReste}); });
    if(!enR){
      if(T>=tNeufQ) rondNombreE(c,'9',60,600,46,{z:zoom(T,tNeufQ,.5)});
      if(T>=tQuatreQ) rondNombreE(c,'4',440,150,46,{z:zoom(T,tQuatreQ,.5),coul:CRAIE.faux});
      if(T>=tCombien1) rondNombreE(c,'?',430,600,52,{z:zoom(T,tCombien1,.5),coul:'#ff922b'}); }
    else if(T>=tNeuf1){ bandeauE(c,262,80,400,120,entreE(T,tNeuf1-.2,tNeuf1+.1)); formuleE(c,T,262,80,['9','−','4','=','5'],[tNeuf1,tMoins1,tQuatre1,tCinq1,tCinq1],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  /* ---- question 2 : 7 crayons, j'en prête 2 au voisin (x < 480) ---- */
  const CRAY=[0,1,2,3,4,5,6].map(k=>[75+k*55,430]);
  const COUL_C=['#e03131','#1c7ed6','#2f9e44','#fcc419','#be4bdb','#ff922b','#f783ac'];
  const DONNES=[5,6], CHEZ_LUI=[[300,705],[350,705]];
  function crayons(c,T){
    const enR=T>=r2;
    c.fillStyle='#d9a066'; c.fillRect(10,440,470,30);
    enfantE(c,435,715,1.05,{k:2,T});
    CRAY.forEach(([x,y],k)=>{ const t=tSeptQ+k*.08; if(T<t&&!enR) return; const z=enR?1:zoom(T,t,.4);
      const j=DONNES.indexOf(k);
      if(j>=0){ const u=entreE(T,tPrete+j*.25,tPrete+j*.25+.8), p=sautE([x,y],CHEZ_LUI[j],u,80);
        crayonE(c,p[0],p[1],220,COUL_C[k],38,z,T>=tPrete&&T<tVoisin+.8&&!enR?.6:0); return; }
      crayonE(c,x,y,260,COUL_C[k],38,z,enR&&T>=tCinq2&&T<tCinq2+1.2?.8:0); });
    if(!enR){
      if(T>=tSeptQ) rondNombreE(c,'7',245,95,46,{z:zoom(T,tSeptQ,.5)});
      if(T>=tPrete) rondNombreE(c,'2',215,630,46,{z:zoom(T,tPrete,.5),coul:CRAIE.faux});
      if(T>=tCombien2) rondNombreE(c,'?',400,95,52,{z:zoom(T,tCombien2,.5),coul:'#ff922b'}); }
    else {
      if(T>=tSept2){ bandeauE(c,262,85,400,120,entreE(T,tSept2-.2,tSept2+.1)); formuleE(c,T,262,85,['7','−','2','=','5'],[tSept2,tMoins2,tDeux2,tCinq2,tCinq2],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tOrdre){ const z=zoom(T,tOrdre,.4); ecrire(c,'2 − 7',130,580,76*z,CRAIE.blanc);
        const u=entreE(T,tOrdre+.3,tOrdre+.8); c.strokeStyle=CRAIE.faux; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(40,600); c.lineTo(40+180*u,600-40*u); c.stroke(); c.lineCap='butt'; } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tSoustraire,"1. soustraire, c'est retirer",230],[tEcrisA,'2. j’écris −',370],[tPars,'3. je pars du nombre du début',510]].forEach(([t,s,y],k)=>{
        if(T>=t) ecrire(c,s,528,y,76*zoom(T,t,.4),k===2?CRAIE.ok:CRAIE.blanc); });
      tab.maj(); return; }
    if(T>=q2){ crayons(c,T); tab.maj(); return; }
    if(T>=q1){ arbre(c,T); tab.maj(); return; }
    histoire(c,T); tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa("Combien d'oiseaux restent sur l'arbre ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien m'en reste-t-il ?"),qb('Quel calcul ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5',tqa('A'),tqa('cinq')],['13',tqa('B'),tqa('treize')],['4',tqa('C'),tqa('quatre',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('9 − 4 = 5',[tNeuf1,tMoins1,tQuatre1,tCinq1,tCinq1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2 − 7',tqb('A',2),tqb('sept',2)],['7 + 2',tqb('B'),tqb('deux',3)],['7 − 2',tqb('C'),tqb('deux',4)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('7 − 2 = 5',[tSept2,tMoins2,tDeux2,tCinq2,tCinq2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-calcul')-.3,'Soustraire,<br>c’est retirer');
  return { clips,FIN,titre:'Les bougies du gâteau',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,si,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCinqC2&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
