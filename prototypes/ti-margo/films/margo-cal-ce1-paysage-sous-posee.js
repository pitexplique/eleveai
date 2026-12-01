/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 02 : « Les places du cinéma » (micro ce1_soustraction_posee), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-sous-posee-paysage.json.
   La salle a 64 places (4 rangées de 16), 37 enfants assis : je pose 64 − 37 ; 4 − 7 impossible : je casse une dizaine
   (6 barres et 4 cubes → 5 barres et 14 cubes) ; 14 − 7 = 7, 5 − 3 = 2 ; 27 places libres.
   Questions : 52 − 18 → B (34) ; 83 − 45 → C (38), le piège 42 (faire 5 − 3). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['sous-posee']=function(outils){
  const DUR={'00-accroche':12.145,'01-poser':8.58,'02-casser':11.075,'03-calcul':10.165,'04-question':13.305,'04b-reponse':12.54,
    '05-question':13.325,'05b-reponse':19.785,'06-appris':10.225,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-poser':1,'02-casser':1,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,po,ca,cl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSuis=m0('suis'), tSalle=m0('salle'), t64=m0('soixante-quatre'), t37=m0('Trente-sept'), tCombien0=m0('Combien'), tLibres0=m0('libres');
  const mp=(w,n=1)=>mot('01-poser',w,n), tPose=mp('pose'), tP64=mp('Soixante-quatre'), tP37=mp('trente-sept'), tUnitesP=mp('unités');
  const mc=(w,n=1)=>mot('02-casser',w,n), tQuatreC=mc('Quatre'), tMoinsC=mc('moins'), tSeptC=mc('sept'), tPeux=mc('peux'), tCasse=mc('casse'), tDix=mc('dix'),
    tReste=mc('reste'), tCinqD=mc('cinq'), tQuatorze=mc('quatorze');
  const ml=(w,n=1)=>mot('03-calcul',w,n), tQz=ml('Quatorze'), tMoinsL=ml('moins'), tSeptL=ml('sept'), tSeptL2=ml('sept',2), tCinqL=ml('Cinq'), tMoinsL2=ml('moins',2), tTroisL=ml('trois'), tDeuxL=ml('deux'),
    tL64=ml('Soixante-quatre'), tMoinsL3=ml('moins',3), tL37=ml('trente-sept'), tEgale=ml('égale'), tL27=ml('vingt-sept'), tL27b=ml('Vingt-sept',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ52=mq1('Cinquante-deux'), tQMoins=mq1('moins'), tQ18=mq1('dix-huit');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDeux1=mr1('Deux'), tCasse1=mr1('casse'), tDouze1=mr1('Douze'), tMoins1=mr1('moins',2), tHuit1=mr1('huit',2), tQuatre1=mr1('quatre'),
    tQuatre1b=mr1('Quatre',2), tMoins1b=mr1('moins',3), tUn1=mr1('un'), tTrois1=mr1('trois'), tTQ1=mr1('Trente-quatre');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ83=mq2('Quatre-vingt-trois'), tQMoins2=mq2('moins'), tQ45=mq2('quarante-cinq');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTrois2=mr2('Trois'), tCasse2=mr2('casse'), tTreize2=mr2('Treize'), tMoins2=mr2('moins',2), tCinq2=mr2('cinq',2), tHuit2=mr2('huit'),
    tSept2=mr2('Sept'), tMoins2b=mr2('moins',3), tQuatre2=mr2('quatre'), tTrois2b=mr2('trois',2), tTH2=mr2('Trente-huit'), tQD2=mr2('Quarante-deux'), tPiege2=mr2('piège'),
    tCinq2b=mr2('cinq',3), tMoins2c=mr2('moins',4), tTrois2c=mr2('trois',3), tPars2=mr2('pars');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPoseA=mA('pose'), tSi=mA('Si'), tCasseA=mA('casse'), tParsA=mA('pars');
  const finTitre=tSuis-.08;

  /* le matériel d'un nombre (b barres, u cubes) ; à tc, la dernière barre se casse en 10 cubes */
  function matCasse(c,T,x0,yBas,s,b,u,tc,{t0=-1,ligne=5}={}){ const casse=tc!=null&&T>=tc;
    if(!casse){ costumeE(c,x0,yBas,s,b,u,{ligne,zb:i=>t0<0?1:zoom(T,t0+i*.08,.4),zu:i=>t0<0?1:zoom(T,t0+.4+i*.06,.4)}); return; }
    const r=costumeE(c,x0,yBas,s,b-1,u+10,{ligne,lb:()=>0,lu:i=>i>=u&&T<tc+1.6?.8:0,zu:i=>i<u?1:zoom(T,tc+.25+(i-u)*.05,.35)});
    const v=1-Math.min(1,(T-tc)/.5); if(v>0){ c.save(); c.globalAlpha=v; barreDixE(c,r.xb.length?r.xb[r.xb.length-1]+s*1.35:x0+s/2,yBas,s,1,1); c.restore(); } }

  /* la salle de cinéma : l'écran, 4 rangées de 16 fauteuils ; n enfants assis (rangées du fond d'abord) */
  const SX=i=>78+i*60, SY=k=>330+k*100;
  function salle(c,T){ c.fillStyle='#212032'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,244,214,.12)'; c.beginPath(); c.moveTo(180,210); c.lineTo(876,210); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
    c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(180,24,696,190,12); c.fill(); c.fillStyle='#1c2b4a'; c.beginPath(); c.roundRect(192,36,672,166,8); c.fill();
    for(let k=0;k<4;k++) for(let i=0;i<16;i++){ const n=k*16+i, x=SX(i), y=SY(k), occ=T>=t37&&n<37&&T>=t37+n*.03, libre=T>=tLibres0-.3&&n>=37;
      if(occ){ const sk=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][n%5]; c.fillStyle=sk; c.beginPath(); c.arc(x,y-48,19,0,7); c.fill();
        c.fillStyle=['#212529','#7a4a2a','#343a40','#a0522d','#212529'][(n*3)%5]; c.beginPath(); c.arc(x,y-54,19,Math.PI,0); c.fill(); }
      if(libre){ c.fillStyle=`rgba(255,212,59,${.35+.15*Math.sin(T*3)})`; c.beginPath(); c.roundRect(x-30,y-50,60,72,10); c.fill(); }
      c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=3; c.beginPath(); c.roundRect(x-25,y-40,50,58,[12,12,4,4]); c.fill(); c.stroke();
      c.fillStyle='#a51d1d'; c.beginPath(); c.roundRect(x-27,y+8,54,14,5); c.fill(); }
  }

  function lecon(c,T){
    const enCa=T>=ca, cas=enCa?tCasse:null;
    if(T>=tP64) matCasse(c,T,20,690,20,6,4,cas,{t0:T<ca?tP64:-1});
    if(!enCa&&T>=tP64) ecrire(c,'64',150,440,64,CRAIE.jaune);
    if(enCa&&T>=tCinqD) ecrire(c,'5 d',80,420,56*zoom(T,tCinqD,.4),CRAIE.r1);
    if(enCa&&T>=tQuatorze) ecrire(c,'14 u',230,420,56*zoom(T,tQuatorze,.4),CRAIE.r0);
    const lu=(T>=tUnitesP&&T<ca)||(T>=cl&&T<tCinqL)?1:0, ld=T>=tCinqL&&T<tL64?1:0;
    poseeCe1(c,T,640,230,64,37,{taille:130,signe:'−',res:T>=cl?27:null,tRes:[tSeptL2,tDeuxL,0],casse:{col:'d',t:tCasse,nouveau:'5',unites:'14'},lueurs:{u:lu,d:ld},z:zoom(T,tPose,.4)});
    if(T>=ca&&T<cl){ formuleE(c,T,900,250,['4','−','7','?'],[tQuatreC,tMoinsC,tSeptC,tSeptC],66,[CRAIE.faux,CRAIE.faux,CRAIE.faux,CRAIE.faux]);
      if(T>=tCasse-.2) ecrire(c,'je casse',900,360,50*zoom(T,tCasse-.2,.4),CRAIE.ret); if(T>=tCasse+.35) ecrire(c,'une dizaine',900,420,50*zoom(T,tCasse+.35,.4),CRAIE.ret); }
    if(T>=cl&&T<tL64){ formuleE(c,T,900,250,['14','−','7','=','7'],[tQz,tMoinsL,tSeptL,tSeptL2,tSeptL2],56,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tCinqL) formuleE(c,T,900,350,['5','−','3','=','2'],[tCinqL,tMoinsL2,tTroisL,tDeuxL,tDeuxL],56,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(T>=tL64){ formuleE(c,T,890,250,['64','−','37','=','27'],[tL64,tMoinsL3,tL37,tEgale,tL27],54);
      if(T>=tL27b){ bandeauE(c,890,380,300,140,zoom(T,tL27b,.4)); ecrire(c,'27 places',890,355,52*zoom(T,tL27b,.4),CRAIE.ok); ecrire(c,'libres',890,410,46*zoom(T,tL27b,.4),CRAIE.ok); } }
  }

  /* question 1 : 52 − 18, 5 barres et 2 cubes */
  function question1(c,T){ const rep=T>=r1;
    const lu=rep&&T>=tDeux1&&T<tQuatre1b?1:0, ld=rep&&T>=tQuatre1b&&T<tTQ1+1?1:0;
    if(T>=tQ52||rep) poseeCe1(c,T,330,230,52,18,{taille:100,signe:'−',z:rep?1:zoom(T,tQ52,.4),res:rep?34:null,tRes:[tQuatre1,tTrois1,0],casse:rep?{col:'d',t:tCasse1,nouveau:'4',unites:'12'}:null,lueurs:{u:lu,d:ld}});
    if(!rep||T<tDouze1){ if(T>=tQ52) matCasse(c,T,20,705,16,5,2,rep?tCasse1:null,{t0:rep?-1:tQ52}); }
    else { bandeauE(c,240,640,470,100,entreE(T,tDouze1-.3,tDouze1));
      if(T<tQuatre1b) formuleE(c,T,240,640,['12','−','8','=','4'],[tDouze1,tMoins1,tHuit1,tQuatre1,tQuatre1],60,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      else formuleE(c,T,240,640,['4','−','1','=','3'],[tQuatre1b,tMoins1b,tUn1,tTrois1,tTrois1],60,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
  }
  /* question 2 : 83 − 45, 8 barres et 3 cubes */
  function question2(c,T){ const rep=T>=r2;
    const lu=rep&&((T>=tTrois2&&T<tSept2)||T>=tPars2)?1:0, ld=rep&&T>=tSept2&&T<tTH2+1?1:0;
    if(T>=tQ83||rep) poseeCe1(c,T,330,230,83,45,{taille:100,signe:'−',z:rep?1:zoom(T,tQ83,.4),res:rep?38:null,tRes:[tHuit2,tTrois2b,0],casse:rep?{col:'d',t:tCasse2,nouveau:'7',unites:'13'}:null,lueurs:{u:lu,d:ld}});
    if(!rep||T<tTreize2){ if(T>=tQ83) matCasse(c,T,20,705,14,8,3,rep?tCasse2:null,{t0:rep?-1:tQ83}); }
    else if(T<tQD2){ bandeauE(c,240,640,470,100,entreE(T,tTreize2-.3,tTreize2));
      if(T<tSept2) formuleE(c,T,240,640,['13','−','5','=','8'],[tTreize2,tMoins2,tCinq2,tHuit2,tHuit2],60,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      else formuleE(c,T,240,640,['7','−','4','=','3'],[tSept2,tMoins2b,tQuatre2,tTrois2b,tTrois2b],60,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    else { bandeauE(c,240,640,470,100,1);
      ecrire(c,'42',110,640,64,CRAIE.faux); croixE(c,110,640,80,entreE(T,tPiege2-.2,tPiege2+.4));
      if(T>=tCinq2b) formuleE(c,T,320,640,['5','−','3'],[tCinq2b,tMoins2c,tTrois2c],60,[CRAIE.faux,CRAIE.faux,CRAIE.faux]);
      if(T>=tTrois2c+.3) croixE(c,320,640,130,entreE(T,tTrois2c+.3,tTrois2c+.9)); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      poseeCe1(c,T,200,210,64,37,{taille:80,signe:'−',res:27,tRes:[ap,ap,0],casse:{col:'d',t:ap,nouveau:'5',unites:'14'},lueurs:{u:T>=tPoseA&&T<tSi?.8:0,d:T>=tSi&&T<tParsA?.8:0}});
      if(T>=tPoseA) ecrire(c,'1. unités sous unités',330,190,46*zoom(T,tPoseA,.4),CRAIE.blanc,'left');
      if(T>=tSi){ ecrire(c,'2. trop petit en haut :',330,320,46*zoom(T,tSi,.4),CRAIE.r0,'left'); }
      if(T>=tCasseA) ecrire(c,'je casse une dizaine',380,385,46*zoom(T,tCasseA,.4),CRAIE.ret,'left');
      if(T>=tParsA) ecrire(c,'3. je pars du chiffre du haut',330,515,46*zoom(T,tParsA,.4),CRAIE.ok,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=po){ lecon(c,T); tab.maj(); return; }
    salle(c,T);
    if(T>=t64) ecrire(c,'64 places',528,90,70*zoom(T,t64,.4),CRAIE.blanc);
    if(T>=t37) ecrire(c,'37 enfants',528,160,58*zoom(T,t37,.4),CRAIE.jaune);
    if(T>=tCombien0){ bandeauE(c,800,665,380,90,zoom(T,tCombien0,.4)); ecrire(c,'libres : ?',800,665,60*zoom(T,tCombien0,.4),CRAIE.jaune); }
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('52 − 18 ?',[tQ52,tQMoins,tQ18,tQ18])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['46',tqa('A'),tqa('quarante-six')],['34',tqa('B'),tqa('trente-quatre')],['44',tqa('C'),tqa('quarante-quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('52 − 18 = 34',[tTQ1,tTQ1,tTQ1,tTQ1,tTQ1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('83 − 45 ?',[tQ83,tQMoins2,tQ45,tQ45])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['42',tqb('A'),tqb('quarante-deux')],['48',tqb('B'),tqb('quarante-huit')],['38',tqb('C'),tqb('trente-huit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('83 − 45 = 38',[tTH2,tTH2,tTH2,tTH2,tTH2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-casser')-.3,'Poser une<br>soustraction');
  return { clips,FIN,titre:'Les places du cinéma',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,po,ca,cl,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tL27b&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
