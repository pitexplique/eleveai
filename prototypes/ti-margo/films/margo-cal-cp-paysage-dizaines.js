/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 15 : « Les sachets de graines » (micro cp_calcul_dizaines_entieres), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-dizaines-paysage.json.
   32 graines (3 sachets de dix et 2), on m'offre 2 sachets : 32 + 20 = 52 ; puis j'enlève 3 sachets : 52 − 30 = 22.
   Questions : 45 + 30 → B (75) ; 90 − 50 → A (40). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['dizaines']=function(outils){
  const DUR={'00-accroche':10.945,'01-dizaines':5.925,'02-calcul':8.61,'03-retirer':6.735,'04-question':13.675,'04b-reponse':7.75,
    '05-question':13.01,'05b-reponse':7.125,'06-appris':7.5,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dizaines':1,'02-calcul':1,'03-retirer':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,di,ca,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tTD0=m0('trente-deux'), tVingt0=m0('vingt'), tDeux0=m0('deux'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-dizaines',w,n), tTrois1=m1('trois'), tDeux1=m1('deux'), tAjoute=m1("J'ajoute"), tDeux1b=m1('deux',2);
  const m2=(w,n=1)=>mot('02-calcul',w,n), tTrois2=m2('Trois'), tDeux2=m2('deux'), tCinq2=m2('cinq'), tEt2=m2('Et'), tTD2=m2('Trente-deux'), tPlus2=m2('plus',2), tVingt2=m2('vingt'), tCD2=m2('cinquante-deux');
  const m3=(w,n=1)=>mot('03-retirer',w,n), tEnleve=m3("j'enlève"), tCD3=m3('Cinquante-deux'), tMoins3=m3('moins'), tTrente3=m3('trente',2), tVD3=m3('vingt-deux');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ45=mq1('Quarante-cinq'), tQPlus=mq1('plus'), tQ30=mq1('trente');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tQuatre1=mr1('Quatre'), tPlus1=mr1('plus'), tTrois1r=mr1('trois'), tSept1=mr1('sept'), tSF1=mr1('Soixante-quinze');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ90=mq2('Quatre-vingt-dix'), tQMoins=mq2('moins'), tQ50=mq2('cinquante');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tNeuf2=mr2('Neuf'), tMoins2=mr2('moins'), tCinq2r=mr2('cinq'), tQuatre2=mr2('quatre'), tQuarante2=mr2('Quarante');
  const mA=w=>mot('06-appris',w), tSeul=mA('seul'), tLes=mA('Les');
  const finTitre=tJe-.08;

  /* un sachet de dix graines : (x, yBas) = le milieu du bas ; w = la largeur */
  function sachetE(c,x,yBas,w,{z=1,lueur=0,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.15,z), W=w*k, H=W*1.45; c.save(); c.globalAlpha=alpha;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-W/2-12,yBas-H-14,W+24,H+26,16); c.fill(); }
    c.fillStyle='#f4e3c1'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.moveTo(x-W/2,yBas); c.lineTo(x-W/2,yBas-H+10);
    for(let i=0;i<=6;i++) c.lineTo(x-W/2+i*W/6,yBas-H+(i%2?0:10)); c.lineTo(x+W/2,yBas); c.closePath(); c.fill(); c.stroke();
    /* la fleur dessinée sur le sachet */
    const fx=x, fy=yBas-H*.62, fr=W*.12; c.fillStyle='#ff6b6b'; for(let a=0;a<5;a++){ c.beginPath(); c.arc(fx+Math.cos(a*1.257)*fr*1.3,fy+Math.sin(a*1.257)*fr*1.3,fr,0,7); c.fill(); }
    c.fillStyle='#fcc419'; c.beginPath(); c.arc(fx,fy,fr*.9,0,7); c.fill();
    c.strokeStyle='#2f9e44'; c.lineWidth=4; c.beginPath(); c.moveTo(fx,fy+fr*2); c.lineTo(fx,yBas-H*.3); c.stroke();
    c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(x-W*.36,yBas-H*.27,W*.72,H*.22,8); c.fill();
    ecrire(c,'10',x,yBas-H*.16,H*.18,'#fff'); c.restore(); }
  function graineE(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.2,z); if(lueur>0) lueurCP(c,x,y,r*1.8,lueur);
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y,r,r*.68,-.4,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-r*.3,y-r*.25,r*.3,r*.16,-.4,0,7); c.fill(); }
  function potager(c){ c.fillStyle='#6b4226'; c.fillRect(0,610,1056,110); c.strokeStyle='#4a2c17'; c.lineWidth=5;
    for(let y=640;y<720;y+=30){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
    for(let x=40;x<1056;x+=120){ c.strokeStyle='#51cf66'; c.lineWidth=4; c.beginPath(); c.moveTo(x,630); c.quadraticCurveTo(x-10,612,x-16,604); c.moveTo(x,630); c.quadraticCurveTo(x+8,610,x+16,602); c.stroke(); } }

  /* la scène du début : 5 places pour les sachets, les 2 graines à droite ; les 2 sachets offerts attendent à droite */
  const S=i=>130+i*165, YS=605, GR=[[930,560],[990,580]], CAD=[[830,360],[990,360]];
  function potagerScene(c,T){ potager(c);
    const enCa=T>=ca, enRe=T>=re;
    for(let i=0;i<5;i++){
      let x=S(i), y=YS, al=1, z=1, lu=0;
      if(i<3){ if(T<tTD0) continue; z=T>=di?1:zoom(T,tTD0+i*.12,.4); }
      else { const j=i-3; if(T<tVingt0) continue;
        const u=entreE(T,tDeux1b+j*.2,tDeux1b+j*.2+.7); [x,y]=sautE(CAD[j],[S(i),YS],u,-120); z=T>=di?1:zoom(T,tVingt0+j*.15,.4); }
      if(enRe&&i>=2){ const u=entreE(T,tEnleve+(i-2)*.2,tEnleve+(i-2)*.2+.8); y-=u*380; x+=u*260; al=1-u; }
      if(enCa&&!enRe) lu=(T>=tTrois2&&T<tDeux2&&i<3)||(T>=tDeux2&&T<tCinq2&&i>=3)||(T>=tCinq2&&T<tEt2)?.8:0;
      if(!enCa&&T>=di) lu=(T>=tTrois1&&T<tDeux1&&i<3)?.8:0;
      if(enRe&&T>=tVD3&&i<2) lu=.7;
      sachetE(c,x,y,145,{z,lueur:lu,alpha:al}); }
    GR.forEach(([x,y],k)=>{ if(T<tTD0+.4) return; const lu=(T>=di&&T>=tDeux1&&T<tAjoute)||(enCa&&!enRe&&T>=tEt2&&T<tTD2)||(enRe&&T>=tVD3)?.8:0;
      graineE(c,x,y,34,{z:T>=di?1:zoom(T,tTD0+.4+k*.1,.4),lueur:lu}); });
    if(T<di){
      if(T>=tTD0) rondNombreE(c,'32',300,250,62,{z:zoom(T,tTD0,.5)});
      if(T>=tVingt0){ rondNombreE(c,'20',910,70,58,{z:zoom(T,tVingt0,.5),coul:CRAIE.ok}); }
      if(T>=tCombien0) ecrire(c,'?',560,250,150*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else if(T<ca){
      ecrire(c,'32 = 3 sachets et 2 graines',500,80,62*zoom(T,di,.4),CRAIE.blanc);
      if(T>=tAjoute) ecrire(c,'+ 2 sachets',500,180,62*zoom(T,tAjoute,.4),CRAIE.ok); }
    else if(T<re){
      if(T>=tCinq2&&T<tTD2) ecrire(c,'5 sachets',470,250,72*zoom(T,tCinq2,.4),CRAIE.jaune);
      if(T>=tTD2) formuleE(c,T,528,100,['32','+','20','=','52'],[tTD2,tPlus2,tVingt2,tCD2,tCD2],110,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
    else {
      if(T>=tEnleve&&T<tCD3) ecrire(c,'− 3 sachets',330,250,66*zoom(T,tEnleve,.4),CRAIE.faux);
      if(T>=tCD3) formuleE(c,T,528,100,['52','−','30','=','22'],[tCD3,tMoins3,tTrente3,tVD3,tVD3],110,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  /* les questions : tout à gauche (x < 480) ; deux rangées de sachets */
  const QX=i=>58+i*94;
  function question1(c,T){ const rep=T>=r1;
    if(!rep) ecrire(c,'45 + 30 = ?',260,70,66*zoom(T,tQ45,.4),CRAIE.blanc);
    for(let i=0;i<4;i++){ if(T<tQ45+i*.08&&!rep) continue; const lu=rep&&((T>=tQuatre1&&T<tPlus1)||(T>=tSept1))?.8:0; sachetE(c,QX(i),340,88,{z:rep?1:zoom(T,tQ45+i*.08,.4),lueur:lu}); }
    for(let i=0;i<5;i++){ if(T<tQ45+.4+i*.06&&!rep) continue; graineE(c,425+(i%2)*40,200+Math.floor(i/2)*48+(i%2)*22,20,{z:rep?1:zoom(T,tQ45+.4+i*.06,.4),lueur:rep&&T>=tSF1?.7:0}); }
    for(let i=0;i<3;i++){ if(T<tQ30+i*.1&&!rep) continue; let x=QX(i), y=560;
      if(!rep) x+=(1-douxE(entreE(T,tQ30+i*.1,tQ30+i*.1+.6)))*500;
      const lu=rep&&((T>=tTrois1r&&T<tSept1)||T>=tSept1)?.8:0; sachetE(c,x,y,88,{lueur:lu}); }
    if(!rep){ if(T>=tQ45) rondNombreE(c,'45',445,410,40,{z:zoom(T,tQ45,.5)}); if(T>=tQ30) rondNombreE(c,'30',380,470,40,{z:zoom(T,tQ30,.5),coul:CRAIE.ok}); }
    else { if(T>=tSept1) ecrire(c,'7 dizaines',230,392,46*zoom(T,tSept1,.4),CRAIE.jaune);
      bandeauE(c,250,660,470,96,entreE(T,r1,r1+.3)); formuleE(c,T,250,660,['45','+','30','=','75'],[tQuatre1,tPlus1,tTrois1r,tSF1,tSF1],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
  }
  function question2(c,T){ const rep=T>=r2;
    if(!rep) ecrire(c,'90 − 50 = ?',260,70,66*zoom(T,tQ90,.4),CRAIE.blanc);
    for(let i=0;i<9;i++){ const rangA=i<5, x=QX(rangA?i:i-5), y=rangA?340:560, t0=tQ90+i*.06; if(T<t0&&!rep) continue;
      let al=1, yy=y, lu=0;
      if(rangA&&!rep&&T>=tQ50) al=1-.55*entreE(T,tQ50,tQ50+.6);
      if(rangA&&rep){ const u=entreE(T,tCinq2r+i*.1,tCinq2r+i*.1+.7); al=.45*(1-u); yy=y-u*300; }
      if(!rangA&&rep&&T>=tQuatre2) lu=.8;
      if(rep&&T>=tNeuf2&&T<tMoins2) lu=.7;
      sachetE(c,x,yy,86,{z:rep?1:zoom(T,t0,.4),lueur:lu,alpha:al});
      if(rangA&&!rep&&T>=tQ50) croixE(c,x,y-55,56,entreE(T,tQ50,tQ50+.6)); }
    if(!rep){ if(T>=tQ90) rondNombreE(c,'90',440,180,40,{z:zoom(T,tQ90,.5)}); if(T>=tQ50) rondNombreE(c,'50',440,440,40,{z:zoom(T,tQ50,.5),coul:CRAIE.faux}); }
    else { bandeauE(c,250,660,470,96,entreE(T,r2,r2+.3)); formuleE(c,T,250,660,['90','−','50','=','40'],[tNeuf2,tMoins2,tCinq2r,tQuarante2,tQuarante2],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ const zz=zoom(T,ap+.2,.4), t=130*zz, y=250;
      /* 32 + 20 = 52 : le chiffre des dizaines en orange, celui des unités en bleu */
      const nb=(n,x)=>{ ecrire(c,n[0],x-t*.3,y,t,CRAIE.r1); ecrire(c,n[1],x+t*.3,y,t,CRAIE.r0); };
      if(T>=ap+.2){ nb('32',230); ecrire(c,'+',385,y,t,CRAIE.blanc); nb('20',540); ecrire(c,'=',700,y,t,CRAIE.blanc); nb('52',860); }
      if(T>=tSeul) ecrire(c,'les dizaines changent',528,430,64*zoom(T,tSeul,.4),CRAIE.r1);
      if(T>=tLes) ecrire(c,'les unités ne bougent pas',528,550,64*zoom(T,tLes,.4),CRAIE.r0);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    potagerScene(c,T); tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('45 + 30 = ?',[tQ45,tQPlus,tQ30,tQ30,tQ30])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['48',tqa('A'),tqa('quarante-huit')],['75',tqa('B'),tqa('soixante-quinze')],['65',tqa('C'),tqa('soixante-cinq')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('45 + 30 = 75',[tQuatre1,tPlus1,tTrois1r,tSF1,tSF1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('90 − 50 = ?',[tQ90,tQMoins,tQ50,tQ50,tQ50])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['40',tqb('A'),tqb('quarante')],['30',tqb('B'),tqb('trente')],['85',tqb('C'),tqb('quatre-vingt-cinq')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('90 − 50 = 40',[tNeuf2,tMoins2,tCinq2r,tQuarante2,tQuarante2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-calcul')-.4,'32 + 20<br>= ?');
  return { clips,FIN,titre:'Les sachets de graines',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,di,ca,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tVD3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
