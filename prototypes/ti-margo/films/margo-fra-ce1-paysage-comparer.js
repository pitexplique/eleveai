/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 09 : « Les gâteaux du cuisinier » (micro ce1_fraction_comparer_meme_denominateur), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-comparer-paysage.json.
   Ravi, le cuisinier, a deux gâteaux pareils en 6 parts égales : Léa mange deux sixièmes, Tom quatre sixièmes. Les parts ont la même taille
   (une part se pose sur l'autre) : je compte les parts, Tom mange le plus. Quatre sixièmes est plus grand que deux sixièmes.
   Questions : la plus grande fraction → A (cinq huitièmes) ; le signe entre deux cinquièmes et quatre cinquièmes → B (<).
   ⭐ Fractions EMPILÉES (fractionE, et dans la carte). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Ravi, le cuisinier : veste blanche croisée, foulard rouge, toque haute ; (x, yBas) = les pieds */
function cuisinierFr9PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round';
  const a=.3+tend*1.1+Math.sin(T*2)*.05;
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-254,88,140,16); c.fill(); c.stroke();
  c.fillStyle='#495057'; for(const v of [-225,-195,-165]){ c.beginPath(); c.arc(-14,v,4,0,7); c.arc(14,v,4,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.fillRect(-40,-120,80,105); c.strokeStyle='#adb5bd'; c.strokeRect(-40,-120,80,105);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-22,-256); c.lineTo(22,-256); c.lineTo(0,-228); c.closePath(); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-14,-272); c.quadraticCurveTo(0,-266,14,-272); c.stroke();
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-266,9,.15*Math.PI,.85*Math.PI); c.stroke();
  /* la toque haute et plissée */
  c.fillStyle='#ffffff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-334,68,28,6); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-34,-330); c.lineTo(-44,-400); c.quadraticCurveTo(0,-436,44,-400); c.lineTo(34,-330); c.closePath(); c.fill(); c.stroke();
  for(const u of [-16,0,16]){ c.beginPath(); c.moveTo(u,-334); c.lineTo(u*1.2,-404); c.stroke(); }
  c.restore(); }
/* La cuisine du restaurant : carrelage, plan de travail */
function cuisineFr9PE(c){ c.fillStyle='#e7f5ff'; c.fillRect(-140,-40,1340,800);
  c.strokeStyle='rgba(116,192,252,.35)'; c.lineWidth=2; for(let x=-140;x<1200;x+=80){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,560); c.stroke(); } for(let y=0;y<560;y+=80){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); }
  c.fillStyle='#adb5bd'; c.fillRect(-140,560,1340,22); c.fillStyle='#868e96'; c.fillRect(-140,582,1340,180); }
const GATO_FR9={fond:'#f3d9fa',bord:'#862e9c',coul:'#ff8787'};

FILMS['comparer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.905,'01-meme':4.8,'02-compter':6.96,'03-signe':7.54,'04-question':13.325,'04b-reponse':6.265,
    '05-question':13.845,'05b-reponse':6.5,'06-appris':9.455,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-meme':1.2,'02-compter':1.2,'03-signe':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,me,co,si,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:120px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRavi0=m0('Ravi'), tGateaux0=m0('gâteaux'), tSix0=m0('six'), tLea0=m0('Léa'), tDeux0=m0('deux',2), tSixi0=m0('sixièmes'),
    tTom0=m0('Tom'), tQuatre0=m0('quatre'), tSixi0b=m0('sixièmes',2), tQui0=m0('Qui');
  const m1=(w,n=1)=>mot('01-meme',w,n), tMeme1=m1('même'), tTaille1=m1('taille'), tSixi1=m1('sixièmes');
  const m2=(w,n=1)=>mot('02-compter',w,n), tCompte2=m2('compte'), tQuatre2=m2('Quatre'), tDeux2=m2('deux'), tTom2=m2('Tom');
  const m3=(w,n=1)=>mot('03-signe',w,n), tQuatre3=m3('Quatre'), tGrand3=m3('grand'), tDeux3=m3('deux'), tSixi3b=m3('sixièmes',2), tDen3=m3('dénominateur'), tNum3=m3('numérateurs');
  const mq1=(w,n=1)=>mot('04-question',w,n), tGrandeQ1=mq1('grande'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tHuit1=mr1('huitièmes'), tCinq1=mr1('Cinq'), tPlus1=mr1('plus');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ2=mq2('deux'), tCinqQ2=mq2('cinquièmes'), tQuatreQ2=mq2('quatre'), tCinqQ2b=mq2('cinquièmes',2), tSigneQ2=mq2('signe');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tMoins2=mr2('moins'), tPetit2=mr2('petit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDenA=mA('dénominateur'), tTailleA=mA('taille'), tCompareA=mA('compare'), tPlusA=mA('plus'), tFractionA=mA('fraction');
  const finTitre=tRavi0-.08;

  /* les deux gâteaux : Léa à gauche (2 parts), Tom à droite (4 parts) */
  const LX=430, TX=800, GY=330, GR=165;
  const prend=(T,t0,t1,n)=>i=>i<n?entreE(T,t0+(t1-t0)*i/n,t0+(t1-t0)*(i+1)/n):0;
  /* une part fantôme (contour jaune) : le premier sixième, posé en (x, y) */
  function partFantome(c,x,y,R){ c.save(); c.strokeStyle='#fab005'; c.lineWidth=9; c.fillStyle='rgba(255,212,59,.35)';
    c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,-Math.PI/2,-Math.PI/2+Math.PI/3); c.closePath(); c.fill(); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tDenA) ecrire(c,'même dénominateur',528,170,72*zoom(T,tDenA,.4),'#ffa94d');
      if(T>=tTailleA) ecrire(c,'parts de même taille',528,270,58*zoom(T,tTailleA,.4),'#ffa94d');
      if(T>=tCompareA) ecrire(c,'je compare les numérateurs',528,420,64*zoom(T,tCompareA,.4),CRAIE.ok);
      if(T>=tPlusA) ecrire(c,'plus de parts : plus grande fraction',528,530,54*zoom(T,tPlusA,.4),CRAIE.ok);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : deux cinquièmes ○ quatre cinquièmes */
      cuisineFr9PE(c);
      if(T>=tDeuxQ2) bandePartsE(c,240,190,400,100,5,2,{...GATO_FR9,z:zoom(T,tDeuxQ2,.45)});
      if(T>=tQuatreQ2) bandePartsE(c,240,350,400,100,5,4,{...GATO_FR9,z:zoom(T,tQuatreQ2,.45)});
      if(T>=tDeuxQ2) fractionE(c,2,T>=tCinqQ2?5:null,100,560,72,{coul:'#212529',z:zoom(T,tDeuxQ2,.45)});
      if(T>=tQuatreQ2) fractionE(c,4,T>=tCinqQ2b?5:null,380,560,72,{coul:'#212529',z:zoom(T,tQuatreQ2,.45)});
      if(T>=tSigneQ2&&!(T>=r2&&T>=tMoins2)){ c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.arc(240,560,44*Math.min(1.1,zoom(T,tSigneQ2,.5)),0,7); c.stroke(); }
      if(T>=r2&&T>=tMoins2) ecrire(c,'<',240,565,120*zoom(T,tMoins2,.4),'#2b8a3e');
      if(T>=r2&&T>=tPetit2){ bandeauE(c,240,672,420,70,entreE(T,tPetit2-.1,tPetit2+.2)); ecrire(c,'plus petit',240,674,44*zoom(T,tPetit2,.4),'#ffd43b'); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois gâteaux en 8, en colonne */
      cuisineFr9PE(c);
      const P=[5,3,1], tl=[tAq1,tBq1,tCq1], yG=k=>155+k*200, enR=T>=r1;
      P.forEach((k,i)=>{ const z=zoom(T,q1+.3+i*.15,.45); if(z<=0) return;
        const bon=enR&&T>=tA1&&i===0, pale=enR&&T>=tA1&&i!==0;
        c.save(); if(pale) c.globalAlpha=.3;
        disquePartsE(c,230,yG(i),88,8,k,{...GATO_FR9,z,lueur:bon?entreE(T,tA1,tA1+.4):0}); c.restore();
        if(T>=tl[i]) rondNombreE(c,'ABC'[i],60,yG(i),38,{z:zoom(T,tl[i],.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR&&T>=tCinq1) fractionE(c,5,8,400,yG(0),56,{coul:'#212529',z:zoom(T,tCinq1,.45)});
      if(enR&&T>=tPlus1){ bandeauE(c,250,684,420,64,entreE(T,tPlus1-.1,tPlus1+.2)); if(T>=tPlus1+.15) ecrire(c,'le plus de parts',250,686,42*zoom(T,tPlus1+.15,.4),'#ffd43b'); }
      tab.maj(); return; }

    cuisineFr9PE(c);
    if(T>=si){ /* 4/6 > 2/6 : le gâteau de Tom à gauche, celui de Léa à droite */
      disquePartsE(c,380,240,135,6,4,GATO_FR9); disquePartsE(c,860,240,135,6,2,GATO_FR9);
      ecrire(c,'Tom',380,70,44,'#1971c2'); ecrire(c,'Léa',860,70,44,'#c2255c');
      const dl=T>=tDen3&&T<tNum3?'#e67700':null;
      if(T>=tQuatre3) fractionE(c,4,6,380,530,90,{coul:'#212529',coulDen:dl,z:zoom(T,tQuatre3,.45)});
      if(T>=tGrand3) ecrire(c,'>',620,535,130*zoom(T,tGrand3,.4),'#2b8a3e');
      if(T>=tDeux3) fractionE(c,2,T>=tSixi3b?6:null,860,530,90,{coul:'#212529',coulDen:dl,z:zoom(T,tDeux3,.45)});
      if(T>=tNum3){ const u=entreE(T,tNum3,tNum3+.5); cercle(c,380,476,62,'#e67700',u); cercle(c,860,476,62,'#e67700',u); }
      tab.maj(); return; }

    /* la cuisine : Ravi, les deux gâteaux pareils en 6 */
    if(T>=tRavi0-.3) cuisinierFr9PE(c,20,700,1.15,{T,tend:T>=tGateaux0&&T<me?1:0});
    if(T>=tGateaux0-.3){ const z=zoom(T,tGateaux0-.3,.45), lu=(T>=tSix0&&T<tLea0)?.7:0;
      disquePartsE(c,LX,GY,GR,6,prend(T,tDeux0,tSixi0+.3,2),{...GATO_FR9,z,lueur:lu});
      disquePartsE(c,TX,GY,GR,6,prend(T,tQuatre0,tSixi0b+.4,4),{...GATO_FR9,z,lueur:lu||(T>=co&&T>=tTom2&&T<si?entreE(T,tTom2,tTom2+.4):0)}); }
    if(T>=tSix0&&T<tLea0) ecrire(c,`6${NBSP}parts égales`,615,560,52*zoom(T,tSix0,.4),'#862e9c');
    if(T>=tLea0) ecrire(c,'Léa',LX,110,48*zoom(T,tLea0,.4),'#c2255c');
    if(T>=tTom0) ecrire(c,'Tom',TX,110,48*zoom(T,tTom0,.4),'#1971c2');
    if(T>=tDeux0) fractionE(c,2,T>=tSixi0?6:null,LX,600,62,{coul:'#212529',coulDen:(T>=me&&T>=tSixi1&&T<co)?'#e67700':null,z:zoom(T,tDeux0,.45),lueur:(T>=me&&T>=tSixi1&&T<co)?.8:0});
    if(T>=tQuatre0) fractionE(c,4,T>=tSixi0b?6:null,TX,600,62,{coul:'#212529',coulDen:(T>=me&&T>=tSixi1&&T<co)?'#e67700':null,z:zoom(T,tQuatre0,.45),lueur:(T>=me&&T>=tSixi1&&T<co)?.8:0});
    if(T>=tQui0&&T<me) ecrire(c,'Qui mange le plus ?',615,40,46*zoom(T,tQui0,.4),'#495057');
    /* la même taille : une part de Léa se pose sur une part de Tom */
    if(T>=me&&T>=tMeme1-.2&&T<co){ const u=douxE(entreE(T,tMeme1-.2,tTaille1+.3)); partFantome(c,LX+(TX-LX)*u,GY-Math.sin(Math.PI*u)*90,GR); }
    /* je compte les parts : 1, 2 chez Léa ; 1, 2, 3, 4 chez Tom */
    if(T>=co&&T>=tCompte2){ const num=(x,i,t)=>{ if(T<t) return; const am=-Math.PI/2+(i+.5)*Math.PI/3; ecrire(c,String(i+1),x+Math.cos(am)*GR*.62,GY+Math.sin(am)*GR*.62,54*zoom(T,t,.4),'#212529'); };
      [0,1].forEach(i=>num(LX,i,tCompte2+i*.3)); [0,1,2,3].forEach(i=>num(TX,i,tCompte2+.7+i*.3));
      if(T>=tQuatre2) ecrire(c,`4${NBSP}>${NBSP}2`,615,40,52*zoom(T,tQuatre2,.4),'#2b8a3e'); }
    tab.maj();
  }

  /* une fraction EMPILÉE dans la carte */
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quelle fraction est la plus grande ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quel signe entre deux cinquièmes et quatre cinquièmes ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(5,8),tqa('A'),tqa('huitièmes')],[fracH(3,8),tqa('B'),tqa('huitièmes',2)],[fracH(1,8),tqa('C'),tqa('huitième')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[phraseE('Des huitièmes partout.',[mr1('Des'),tHuit1,mr1('partout')]),phraseE(`5${NBSP}parts, c'est le plus.`,[tCinq1,mr1('c\'est'),mr1('le'),tPlus1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['&gt;',tqb('A'),tqb('grand')],['&lt;',tqb('B'),tqb('petit')],['=',tqb('C'),tqb('égal')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[phraseE(`2${NBSP}parts, c'est moins que 4${NBSP}parts${NBSP}:`,[mr2('Deux'),mr2('c\'est'),tMoins2,mr2('que'),mr2('quatre')]),phraseE('deux cinquièmes est plus petit.',[mr2('deux',2),mr2('cinquièmes'),mr2('est'),mr2('plus'),tPetit2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter')-.3,'Qui mange<br>le plus ?');
  return { clips,FIN,titre:'Les gâteaux du cuisinier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,me,co,si,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tTom2&&T<si+1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
