/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 09 : « Les défis du garage » (micro ce1_probleme_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-defi-paysage.json.
   Zoé, la mécanicienne. Défi 1 : 5 voitures, 4 roues chacune, 5 × 4 = 20. La méthode en 4 étapes.
   Défi 2 : 36 boulons, 20 utilisés, 10 achetés : 36 − 20 = 16, 16 + 10 = 26.
   Questions : 6 motos et 4 voitures → C (28) ; 50 €, 3 bidons à 10 € → B (20 €).
   Questions et réponses à x < 480 (la carte est à droite).
   ============================================================ */

/* La mécanicienne (centre du bas x, yBas ; ≈ 340 px à s = 1) : bleu de travail, clé à molette, queue de cheval */
function mecanoP9E(c,x,yBas,s=1,{T=0,peau='#8d5524'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const BLEU='#1971c2';
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-17,-7,21,10,0,0,7); c.ellipse(17,-7,21,10,0,0,7); c.fill();
  c.fillStyle=BLEU; c.fillRect(-27,-150,23,142); c.fillRect(4,-150,23,142); c.beginPath(); c.roundRect(-42,-262,84,124,18); c.fill();
  c.fillStyle='#ffd43b'; c.fillRect(-42,-200,84,8); c.fillStyle='#a5d8ff'; c.fillRect(-12,-240,24,26);
  const hx=64+3*Math.sin(T*2), hy=-178;
  c.strokeStyle=BLEU; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-246); c.lineTo(-54,-160); c.moveTo(38,-246); c.lineTo(hx,hy); c.stroke();
  c.lineCap='butt'; c.fillStyle=peau; c.beginPath(); c.arc(-54,-154,10,0,7); c.arc(hx,hy,10,0,7); c.fill();
  c.save(); c.translate(hx,hy); c.rotate(-.6); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2; c.fillRect(-6,-70,12,64); c.strokeRect(-6,-70,12,64);
  c.beginPath(); c.arc(0,-78,16,0,7); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(-5,-96,10,18); c.restore();
  c.fillStyle=peau; c.fillRect(-9,-280,18,22); c.beginPath(); c.arc(0,-306,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-314,37,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(-40,-296,12,30,.3,0,7); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-306,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Un boulon (écrou hexagonal vu de face) */
function boulonP9E(c,x,y,r,{z=1,lueur=0,alpha=1}={}){ if(z<=0||alpha<=0) return; r*=Math.min(1.15,z); c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a)); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*.42,0,7); c.fill(); c.restore(); }
/* Une moto de profil (centre x, yBas ; w ≈ largeur) */
function motoP9E(c,x,yBas,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; zk(c,x,yBas,z); const r=w*.2;
  lueurE(c,0,-r*1.6,w*.62,r*2,lueur);
  for(const sx of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(sx*w*.34,-r,r,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(sx*w*.34,-r,r*.42,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.34,-r); c.lineTo(-w*.18,-r*2.4); c.lineTo(w*.14,-r*2.4); c.lineTo(w*.34,-r); c.lineTo(w*.1,-r*1.2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w*.22,-r*2.85,w*.3,r*.5,6); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(w*.2,-r*2.4); c.lineTo(w*.28,-r*3.1); c.stroke(); c.restore(); }
/* Un bidon d'huile (centre x, yBas ; h) */
function bidonP9E(c,x,yBas,h,{z=1,lueur=0}={}){ if(z<=0) return; zk(c,x,yBas,z); const w=h*.7; lueurE(c,0,-h/2,w*.9,h*.7,lueur);
  c.fillStyle='#f59f00'; c.strokeStyle='#a35f00'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,10); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.fillRect(w*.12,-h-16,w*.26,18); c.strokeStyle='#a35f00'; c.lineWidth=7; c.beginPath(); c.arc(-w*.12,-h,w*.2,Math.PI,0); c.stroke();
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(-w*.36,-h*.66,w*.72,h*.36,6); c.fill(); c.fillStyle='#a35f00'; c.beginPath(); c.ellipse(0,-h*.48,w*.1,h*.1,0,0,7); c.fill(); c.restore(); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':7.8,'01-defi1':9.64,'02-methode':10.36,'03-defi2':13.38,'04-question':15.805,'04b-reponse':11.22,
    '05-question':17.995,'05b-reponse':9.5,'06-appris':10.05,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi1':1.2,'02-methode':1,'03-defi2':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,d1,me,d2,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tZoe0=m0('Zoé'), tDefis0=m0('défis');
  const md=(w,n=1)=>mot('01-defi1',w,n), tUn=md('un'), tCinqD=md('cinq'), tVoitures=md('voitures'), tQuatreD=md('Quatre'), tRouesD=md('roues',2), tCinqF=md('Cinq',2), tFoisD=md('fois'), tQuatreF=md('quatre',2), tVingtD=md('vingt');
  const mm=(w,n=1)=>mot('02-methode',w,n), tLis=mm('lis'), tDessine=mm('dessine'), tEtape=mm('étape'), tReponds=mm('réponds');
  const m2=(w,n=1)=>mot('03-defi2',w,n), tDeux2=m2('deux'), tTS2=m2('trente-six'), tUtilise=m2('utilise'), tVingtU=m2('vingt'), tAchete=m2('achète'), tDix2=m2('dix'),
    tTS2b=m2('Trente-six',2), tMoins2=m2('moins'), tVingt2b=m2('vingt',2), tSeize2=m2('seize'), tSeize2b=m2('Seize',2), tPlus2=m2('plus'), tDix2b=m2('dix',2), tVS2=m2('vingt-six');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSixQ=mq1('six'), tMotos=mq1('motos'), tQuatreQ=mq1('quatre'), tVoituresQ=mq1('voitures'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tSix1=mr1('Six'), tFois1=mr1('fois'), tDeux1=mr1('deux'), tDouze1=mr1('douze'), tQuatre1=mr1('Quatre'), tFois1b=mr1('fois',2), tQuatre1b=mr1('quatre',2), tSeize1=mr1('seize'),
    tDouze1b=mr1('Douze',2), tPlus1=mr1('plus'), tSeize1b=mr1('seize',2), tVH1=mr1('vingt-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCinquanteQ=mq2('cinquante'), tTroisQ=mq2('trois'), tBidons=mq2('bidons'), tDixQ=mq2('dix'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tTrois2=mr2('Trois'), tFois2=mr2('fois'), tDix2r=mr2('dix'), tTrente2=mr2('trente'), tCinquante2=mr2('Cinquante'), tMoins2r=mr2('moins'), tTrente2b=mr2('trente',2), tVingt2=mr2('vingt'),
    tIl2=mr2('Il'), tEuros2b=mr2('euros',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tLisA=mA('lis'), tDessineA=mA('dessine'), tEtapeA=mA('étape'), tRepondsA=mA('réponds'), tUniteA=mA("l'unité");
  const finTitre=tJe-.08;
  const lue=(T,a,b)=>T>=a&&T<b?.7:0;

  function garage(c){ c.fillStyle='#dee2e6'; c.fillRect(0,0,1056,720); c.fillStyle='#868e96'; c.fillRect(0,560,1056,160);
    c.fillStyle='#fcc419'; for(let x=0;x<1056;x+=120) c.fillRect(x,600,60,10);
    c.fillStyle='#495057'; c.fillRect(380,70,620,16); /* le tableau d'outils */
    c.fillStyle='#c08550'; c.fillRect(400,90,580,170);
    c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round';
    [[450,0],[530,1],[610,0],[690,1],[770,0],[850,1],[930,0]].forEach(([x,k])=>{ c.beginPath(); c.moveTo(x,115); c.lineTo(x,k?225:205); c.stroke();
      if(k){ c.beginPath(); c.arc(x,232,12,0,7); c.stroke(); } else { c.fillStyle='#e03131'; c.fillRect(x-10,195,20,40); } }); c.lineCap='butt'; }
  const METHODE=[['1.','je lis deux fois'],['2.','je dessine'],['3.','étape par étape'],['4.','une phrase']];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ const ts=[tLisA,tDessineA,tEtapeA,tRepondsA];
      METHODE.forEach(([n,txt],i)=>{ if(T<ts[i]) return; const z=Math.min(1,zoom(T,ts[i],.4)), y=120+i*125; ecrire(c,n,200,y,84*z,CRAIE.jaune); ecrire(c,txt,260,y,76*z,CRAIE.blanc,'left'); });
      if(T>=tUniteA) ecrire(c,"avec l'unité",620,640,76*Math.min(1,zoom(T,tUniteA,.4)),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ /* 50 €, 3 bidons à 10 € */
      if(T>=tCinquanteQ) euroE(c,50,150,140,84,{z:zoom(T,tCinquanteQ,.4),grand:1});
      [[235,0],[360,1],[485,2]].forEach(([x,k])=>{ const t=tTroisQ+k*.12; if(T<t) return;
        bidonP9E(c,x-60,360,150,{z:zoom(T,t,.4),lueur:T>=r2&&T>=tTrois2&&T<tTrente2+.5?.7:0}); });
      if(T>=tDixQ) prixE(c,'10 € chacun',325,410,40,{z:zoom(T,tDixQ,.4)});
      if(T>=r2&&T>=tTrois2) formuleE(c,T,240,480,['3','×','10','=','30'],[tTrois2,tFois2,tDix2r,tTrente2,tTrente2],60);
      if(T>=r2&&T>=tCinquante2) formuleE(c,T,240,570,['50','−','30','=','20'],[tCinquante2,tMoins2r,tTrente2b,tVingt2,tVingt2],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=r2&&T>=tIl2) ecrire(c,'Il lui reste 20 €.',240,665,58*Math.min(1,zoom(T,tIl2,.4)),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q1){ /* 6 motos, 4 voitures */
      const lM=T>=r1&&T>=tSix1&&T<tDouze1+.5?.7:0, lV=T>=r1&&T>=tQuatre1&&T<tSeize1+.5?.7:0;
      [[85,180],[240,180],[395,180],[85,320],[240,320],[395,320]].forEach(([x,y],k)=>{ const t=tSixQ+k*.08; if(T>=t) motoP9E(c,x,y,145,['#e03131','#1c7ed6','#f08c00'][k%3],{z:T>=r1?1:zoom(T,t,.4),lueur:lM||lue(T,tMotos-.2,tMotos+.8)}); });
      [[60,442],[175,442],[290,442],[405,442]].forEach(([x,y],k)=>{ const t=tQuatreQ+k*.1; if(T>=t) voitureE(c,x,y,110,['#2f9e44','#7048e8','#fab005','#e64980'][k],{z:T>=r1?1:zoom(T,t,.4),lueur:lV||lue(T,tVoituresQ-.2,tVoituresQ+.8)}); });
      if(T>=tSixQ) rondNombreE(c,'6',497,180,30,{z:zoom(T,tSixQ,.5)});
      if(T>=tQuatreQ) rondNombreE(c,'4',497,432,30,{z:zoom(T,tQuatreQ,.5),coul:'#ffa8a8'});
      if(T>=r1&&T>=tSix1) formuleE(c,T,240,490,['6','×','2','=','12'],[tSix1,tFois1,tDeux1,tDouze1,tDouze1],58);
      if(T>=r1&&T>=tQuatre1) formuleE(c,T,240,575,['4','×','4','=','16'],[tQuatre1,tFois1b,tQuatre1b,tSeize1,tSeize1],58);
      if(T>=r1&&T>=tDouze1b) formuleE(c,T,240,660,['12','+','16','=','28'],[tDouze1b,tPlus1,tSeize1b,tVH1,tVH1],58,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }

    if(T>=d2){ /* défi 2 : les boulons */
      ecrire(c,'Défi 2',140,70,64,CRAIE.jaune);
      const enleve=T>=tUtilise, ajout=T>=tAchete;
      for(let i=0;i<36;i++){ const t=tTS2+i*.02; if(T<t) continue; const x=80+(i%10)*68, y=150+Math.floor(i/10)*68, part=i>=16;
        const a=part&&enleve?1-entreE(T,tUtilise,tUtilise+.8)*.82:1;
        boulonP9E(c,x,y,29,{z:zoom(T,t,.35),alpha:a,lueur:!part&&T>=tSeize2&&T<tSeize2b?.7:0}); }
      for(let i=0;i<10;i++){ const t=tDix2+i*.05; if(!ajout||T<t) continue; boulonP9E(c,80+i*68,150+4*68+12,29,{z:zoom(T,t,.35),lueur:T>=tDix2b&&T<tVS2+.6?.7:0}); }
      if(T>=tTS2) rondNombreE(c,'36',790,150,42,{z:zoom(T,tTS2,.5)});
      if(T>=tVingtU) rondNombreE(c,'20',790,270,42,{z:zoom(T,tVingtU,.5),coul:'#ffa8a8'});
      if(T>=tDix2) rondNombreE(c,'10',790,434,42,{z:zoom(T,tDix2,.5),coul:'#8ce99a'});
      if(T>=tTS2b) formuleE(c,T,270,560,['36','−','20','=','16'],[tTS2b,tMoins2,tVingt2b,tSeize2,tSeize2],62);
      if(T>=tSeize2b) formuleE(c,T,790,560,['16','+','10','=','26'],[tSeize2b,tPlus2,tDix2b,tVS2,tVS2],62,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tVS2) ecrire(c,'26 boulons',790,660,62*Math.min(1,zoom(T,tVS2,.4)),CRAIE.ok);
      tab.maj(); return; }
    if(T>=me){ const ts=[me+.2,tDessine,tEtape,tReponds];
      METHODE.forEach(([n,txt],i)=>{ if(T<ts[i]) return; const z=Math.min(1,zoom(T,ts[i],.4)), y=130+i*150; ecrire(c,n,200,y,92*z,CRAIE.jaune); ecrire(c,txt,260,y,84*z,CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=d1){ /* défi 1 : 5 voitures, 4 roues */
      ecrire(c,'Défi 1',140,70,64,CRAIE.jaune);
      const VX=k=>k<3?200+k*328:364+(k-3)*328, VY=k=>k<3?310:500;
      for(let k=0;k<5;k++){ const t=tCinqD+k*.1; if(T>=t) voitureE(c,VX(k),VY(k),270,['#e03131','#1c7ed6','#fab005','#2f9e44','#7048e8'][k],{z:zoom(T,t,.4)}); }
      if(T>=tRouesD-.3){ for(let k=0;k<5;k++) for(const dx of [-1,1]){ const x=VX(k)+dx*270*.3, y=VY(k)-270*.32*.18; c.strokeStyle=`rgba(255,212,59,${T<tCinqF?.9:.5})`; c.lineWidth=6; c.beginPath(); c.arc(x,y,38,0,7); c.stroke(); } }
      if(T>=tCinqD) rondNombreE(c,'5',300,70,40,{z:zoom(T,tCinqD,.5)});
      if(T>=tQuatreD) ecrire(c,'4 roues par voiture',700,70,58*Math.min(1,zoom(T,tQuatreD,.4)),CRAIE.blanc);
      if(T>=tCinqF) formuleE(c,T,420,625,['5','×','4','=','20'],[tCinqF,tFoisD,tQuatreF,tVingtD,tVingtD],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tVingtD) ecrire(c,'roues',700,630,70,CRAIE.ok,'left');
      tab.maj(); return; }

    /* le garage, Zoé */
    garage(c); if(T>=tZoe0-.3) mecanoP9E(c,200,705,1.5,{T});
    voitureE(c,720,560,360,'#e03131');
    if(T>=tDefis0){ bandeauE(c,700,370,460,110,1); ecrire(c,'des défis !',700,374,72*Math.min(1,zoom(T,tDefis0,.4)),CRAIE.jaune); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de roues en tout ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien lui reste-t-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['10',tqa('A'),tqa('dix')],['40',tqa('B'),tqa('quarante')],['28',tqa('C'),tqa('vingt-huit')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('12 + 16 = 28',[tDouze1b,tPlus1,tSeize1b,tVH1,tVH1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['30 €',tqb('A'),tqb('euros',3)],['20 €',tqb('B'),tqb('euros',4)],['47 €',tqb('C'),tqb('euros',5)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('50 − 30 = 20',[tCinquante2,tMoins2r,tTrente2b,tVingt2,tVingt2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tVingtD+.6,'Les défis<br>du garage');
  return { clips,FIN,titre:'Les défis du garage',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,d1,me,d2,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) ((T>=tVingtD&&T<me)||(T>=tVS2))?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
