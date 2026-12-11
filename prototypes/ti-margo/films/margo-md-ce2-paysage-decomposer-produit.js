/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 29 : « La lavande de la cultivatrice » (micro ce2_calcul_distributivite), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-decomposer-produit-paysage.json.
   Camille cultive la lavande, fait des bottes de 23 brins. 4 bottes : 23 × 4 ; 23 = 20 + 3 ; 20 × 4 = 80 ; 3 × 4 = 12 ; 80 + 12 = 92.
   Q1 : 6 bottes de 16 brins ; A 66, B 96, C 22 → B (16 = 10 + 6 ; 10 × 6 = 60 ; 6 × 6 = 36 ; 60 + 36 = 96 ; « 66 » barré : les unités oubliées).
   Q2 : 7 bottes de 11 brins ; A 77, B 18, C 70 → A (11 = 10 + 1 ; 10 × 7 = 70 ; 1 × 7 = 7 ; 70 + 7 = 77).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md29P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneMd29PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un trait rouge qui barre un nombre : de x0 à x1 à la hauteur y, u (0 → 1) */
function barreMd29PE(c,x0,x1,y,u=1){ if(u<=0) return; c.strokeStyle='#ff6b6b'; c.lineWidth=9; c.lineCap='round';
  c.beginPath(); c.moveTo(x0-10,y); c.lineTo(x0-10+(x1-x0+20)*Math.min(1,u),y); c.stroke(); }
/* Une botte de lavande : (x, yBas) le bas des tiges, h la hauteur ; tiges vertes, épis violets, ruban */
function botteMd29PE(c,x,yBas,h,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-h*.55,h*.36,h*.62,0,0,7); c.fill(); }
  const n=7, yN=-h*.38;
  c.strokeStyle='#5c940d'; c.lineWidth=Math.max(2,h*.025); c.lineCap='round';
  for(let i=0;i<n;i++){ const a=(i-(n-1)/2)/(n-1); c.beginPath(); c.moveTo(a*h*.1,0); c.lineTo(a*h*.04,yN); c.lineTo(a*h*.36,-h*.78); c.stroke(); }
  c.fillStyle='#7048e8'; for(let i=0;i<n;i++){ const a=(i-(n-1)/2)/(n-1); c.beginPath(); c.ellipse(a*h*.4,-h*.9,h*.045,h*.14,a*.5,0,7); c.fill(); }
  c.fillStyle='#9775fa'; for(let i=0;i<n;i++){ const a=(i-(n-1)/2)/(n-1); c.beginPath(); c.ellipse(a*h*.4-h*.01,-h*.94,h*.022,h*.07,a*.5,0,7); c.fill(); }
  c.fillStyle='#e64980'; c.beginPath(); c.roundRect(-h*.07,yN-h*.035,h*.14,h*.07,h*.02); c.fill();
  c.restore(); }
/* CAMILLE, la cultivatrice : chapeau de paille, chemise mauve, salopette, un sécateur */
function camilleMd29PE(c,x,yBas,s=1,{coupe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#b197fc'; c.beginPath(); c.roundRect(-52,-430,104,230,24); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-350,80,150,10); c.fill(); c.fillRect(-36,-410,10,62); c.fillRect(26,-410,10,62);
  c.strokeStyle='#b197fc'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-42,-400); c.lineTo(-90,-312); c.moveTo(42,-400); c.lineTo(64,-286); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-90,-310,17,0,7); c.arc(64,-278,17,0,7); c.fill();
  /* le sécateur */
  const o=.25+Math.max(0,Math.sin(coupe))*.3; c.save(); c.translate(-92,-300);
  c.fillStyle='#e03131'; c.save(); c.rotate(-.3); c.fillRect(-6,0,12,46); c.restore(); c.save(); c.rotate(.3); c.fillRect(-6,0,12,46); c.restore();
  c.fillStyle='#adb5bd'; c.save(); c.rotate(Math.PI-o); c.beginPath(); c.moveTo(-5,0); c.lineTo(5,0); c.lineTo(0,40); c.closePath(); c.fill(); c.restore();
  c.save(); c.rotate(Math.PI+o); c.beginPath(); c.moveTo(-5,0); c.lineTo(5,0); c.lineTo(0,40); c.closePath(); c.fill(); c.restore(); c.restore();
  /* la tête, les cheveux, le chapeau de paille */
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-46,-520,92,96,30); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-494,6,0,7); c.arc(14,-494,6,0,7); c.fill();
  c.strokeStyle='#c2255c'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#f5d491'; c.beginPath(); c.ellipse(0,-528,86,18,0,0,7); c.fill(); c.beginPath(); c.roundRect(-44,-574,88,50,[24,24,4,4]); c.fill();
  c.fillStyle='#7048e8'; c.fillRect(-44,-538,88,10);
  c.restore(); }
/* Le champ de lavande : ciel, rangées violettes */
function champMd29PE(c){ c.fillStyle='#e7f5ff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#d3f9d8'; c.fillRect(-120,300,1300,500);
  for(let r=0;r<6;r++){ const y=330+r*62; c.fillStyle=r%2?'#845ef7':'#9775fa'; c.beginPath(); c.roundRect(-120,y,1300,34,17); c.fill(); } }

FILMS['decomposer-produit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.615,'01-couper':6.685,'02-morceaux':5.47,'03-rassembler':3.535,'04-question':14.81,'04b-reponse':14.595,
    '05-question':13.84,'05b-reponse':8.47,'06-appris':7.675,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-couper':1.0,'02-morceaux':1.0,'03-rassembler':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,mo,ra,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCamille0=m0('Camille'), tLavande0=m0('lavande'), tElle0=m0('Elle'), tBottes0=m0('bottes'), t23_0=m0('vingt-trois'),
    tQuatre0=m0('Quatre'), tBottes0b=m0('bottes',2), tCombien0=m0('combien');
  const m1=(w,k=1)=>mot('01-couper',w,k), t23_1=m1('vingt-trois'), tFois1=m1('fois'), t4_1=m1('quatre'), tDur1=m1('dur'), tCoupe1=m1('coupe'), t23_1b=m1('vingt-trois',2), t20_1=m1('vingt'), tPlus1=m1('plus'), t3_1=m1('trois');
  const m2=(w,k=1)=>mot('02-morceaux',w,k), t20_2=m2('Vingt'), tF2=m2('fois'), t4_2=m2('quatre'), t80_2=m2('quatre-vingts'), t3_2=m2('Trois'), tF2b=m2('fois',2), t4_2b=m2('quatre',2), t12_2=m2('douze');
  const m3=(w,k=1)=>mot('03-rassembler',w,k), tAjoute3=m3("J'ajoute"), t92_3=m3('quatre-vingt-douze'), tBrins3=m3('brins');
  const mq1=(w,k=1)=>mot('04-question',w,k), t6Q=mq1('Six'), tBottesQ=mq1('bottes'), t16Q=mq1('seize'), tBrinsQ=mq1('brins'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tDixR=mr1('Dix'), tFoisR=mr1('fois'), tSixR=mr1('six'), t60R=mr1('soixante'), tSixR2=mr1('six',2), tFoisR2=mr1('fois',2), tSixR3=mr1('six',3),
    t36R=mr1('trente-six'), t96R=mr1('Quatre-vingt-seize'), t66R=mr1('Soixante-six'), tOublieR=mr1('oublié'), tUnitesR=mr1('unités');
  const mq2=(w,k=1)=>mot('05-question',w,k), t7Q=mq2('Sept'), tBottesQ2=mq2('bottes'), t11Q=mq2('onze'), tBrinsQ2=mq2('brins'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tOnzeR=mr2('Onze'), tDixR2=mr2('dix'), tPlusR2=mr2('plus'), tUneR=mr2('une'), t70R=mr2('soixante-dix'), tPlusR2b=mr2('plus',2), t7R=mr2('sept'), t77R=mr2('soixante-dix-sept');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCoupeA=mA('coupe'), tDizA=mA('dizaines'), tMultA=mA('multiplie'), tMorceauA=mA('morceau'), tAjouteA=mA("j'ajoute");
  const finTitre=tCamille0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', VIOLET='#7048e8';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, BL='#74c0fc', OR='#ffa94d', RG='#ff8787';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCoupeA) ecrire(c,`je coupe${NBSP}: dizaines + unités`,500,210,66*zoom(T,tCoupeA,.4),'#74c0fc');
      if(T>=tMultA) ecrire(c,'je multiplie chaque morceau',500,370,66*zoom(T,tMultA,.4),'#ffd43b');
      if(T>=tAjouteA) ecrire(c,`j'ajoute`,500,530,72*zoom(T,tAjouteA,.4),'#8ce99a');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ra){ /* 03 : 80 + 12 = 92 ; 23 × 4 = 92 */
      ligneMd29PE(c,T,528,200,[['80',ra+.1,BL],['+',tAjoute3,J],['12',ra+.1,OR],['=',t92_3,B],['92',t92_3,OK]],110,900);
      ligneMd29PE(c,T,528,400,[['23',t92_3,B],['×',t92_3,J],['4',t92_3,B],['=',t92_3,B],['92',t92_3,OK]],110,900);
      if(T>=tBrins3) etiquetteME(c,'92 brins',528,585,62,{z:zoom(T,tBrins3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    if(T>=mo){ /* 02 : 20 × 4 = 80 ; 3 × 4 = 12 */
      ligneMd29PE(c,T,528,110,[['23',mo+.1,B],['=',mo+.1,B],['20',mo+.1,BL],['+',mo+.1,J],['3',mo+.1,OR]],80,700);
      ligneMd29PE(c,T,528,300,[['20',t20_2,BL],['×',tF2,J],['4',t4_2,B],['=',t80_2,B],['80',t80_2,BL]],110,900);
      ligneMd29PE(c,T,528,500,[['3',t3_2,OR],['×',tF2b,J],['4',t4_2b,B],['=',t12_2,B],['12',t12_2,OR]],110,900);
      tab.maj(); return; }
    if(T>=cp){ /* 01 : 23 × 4 ; 23 = 20 + 3 */
      ligneMd29PE(c,T,528,140,[['23',t23_1,B],['×',tFois1,J],['4',t4_1,B]],120);
      if(T>=tDur1) etiquetteME(c,`dur d'un coup`,528,300,58,{z:zoom(T,tDur1,.45),coul:ORANGE});
      ligneMd29PE(c,T,528,490,[['23',t23_1b,B],['=',t20_1,B],['20',t20_1,BL],['+',tPlus1,J],['3',t3_1,OR]],120);
      if(T>=t20_1) etiquetteME(c,'dizaines',418,615,58,{z:zoom(T,t20_1,.45),coul:'#1864ab'});
      if(T>=t3_1) etiquetteME(c,'unités',760,615,58,{z:zoom(T,t3_1,.45),coul:ORANGE});
      tab.maj(); return; }
    /* l'accroche : le champ, Camille, une botte de 23 brins, puis 4 bottes */
    champMd29PE(c);
    camilleMd29PE(c,900,700,.95,{coupe:T*5});
    if(T>=tBottes0&&T<tQuatre0){ botteMd29PE(c,330,660,360,{z:zoom(T,tBottes0,.4)});
      if(T>=t23_0) etiquetteME(c,'23 brins',330,175,62,{z:zoom(T,t23_0,.45),coul:VIOLET}); }
    if(T>=tQuatre0){ for(let i=0;i<4;i++){ const t=tQuatre0+i*.12; if(T>=t) botteMd29PE(c,120+i*170,660,300,{z:zoom(T,t,.4)}); }
      etiquetteME(c,'4 bottes de 23 brins',380,110,58,{z:zoom(T,tQuatre0,.45),coul:VIOLET});
      if(T>=tCombien0) etiquetteME(c,'? brins',380,240,58,{z:zoom(T,tCombien0,.45),coul:ROSE,lueur:1}); }
    if(T>=tCamille0&&T<tBottes0) etiquetteME(c,'Camille',470,90,62,{z:zoom(T,tCamille0,.45),coul:VIOLET});
    if(T>=tLavande0&&T<tBottes0) etiquetteME(c,'cultivatrice de lavande',470,200,54,{z:zoom(T,tLavande0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : 6 bottes de 16 brins ; réponse : 16 = 10 + 6 ; 10 × 6 = 60 ; 6 × 6 = 36 ; 60 + 36 = 96 ; 66 barré */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      if(T>=t6Q) etiquetteME(c,'6 bottes',256,75,58,{z:zoom(T,t6Q,.45),coul:VIOLET});
      if(T>=t16Q) etiquetteME(c,'16 brins chacune',256,175,52,{z:zoom(T,t16Q,.45),coul:ORANGE});
      for(let i=0;i<6;i++){ const t=t6Q+i*.08; if(T>=t) botteMd29PE(c,90+(i%3)*165,i<3?420:600,150,{z:zoom(T,t,.4)}); }
      if(T>=tCombienQ) etiquetteME(c,'? brins',256,660,52,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    ligneMd29PE(c,T,256,70,[['16',r1+.3,B],['=',r1+.3,B],['10',r1+.3,BL],['+',r1+.3,J],['6',r1+.3,OR]],74,470);
    ligneMd29PE(c,T,256,180,[['10',tDixR,BL],['×',tFoisR,J],['6',tSixR,B],['=',t60R,B],['60',t60R,BL]],74,470);
    ligneMd29PE(c,T,256,290,[['6',tSixR2,OR],['×',tFoisR2,J],['6',tSixR3,B],['=',t36R,B],['36',t36R,OR]],74,470);
    ligneMd29PE(c,T,256,400,[['60',t96R,BL],['+',t96R,J],['36',t96R,OR],['=',t96R,B],['96',t96R,OK]],80,470);
    if(T>=t66R){ const X=ligneMd29PE(c,T,256,515,[['66',t66R,RG]],80,470); barreMd29PE(c,X[0][0],X[0][1],515,(T-tOublieR)/.4); }
    if(T>=tOublieR) etiquetteME(c,'les unités oubliées',256,630,50,{z:zoom(T,tOublieR,.45),coul:ROSE});
  }
  /* Q2 : 7 bottes de 11 brins ; réponse : 11 = 10 + 1 ; 10 × 7 = 70 ; 1 × 7 = 7 ; 77 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      if(T>=t7Q) etiquetteME(c,'7 bottes',256,75,58,{z:zoom(T,t7Q,.45),coul:VIOLET});
      if(T>=t11Q) etiquetteME(c,'11 brins chacune',256,175,52,{z:zoom(T,t11Q,.45),coul:ORANGE});
      for(let i=0;i<7;i++){ const t=t7Q+i*.07, haut=i<4; if(T>=t) botteMd29PE(c,haut?60+i*122:121+(i-4)*122,haut?420:600,145,{z:zoom(T,t,.4)}); }
      if(T>=tCombienQ2) etiquetteME(c,'? brins',256,660,52,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    ligneMd29PE(c,T,256,80,[['11',tOnzeR,B],['=',tDixR2,B],['10',tDixR2,BL],['+',tPlusR2,J],['1',tUneR,OR]],80,470);
    ligneMd29PE(c,T,256,215,[['10',t70R,BL],['×',t70R,J],['7',t70R,B],['=',t70R,B],['70',t70R,BL]],80,470);
    ligneMd29PE(c,T,256,350,[['1',t7R,OR],['×',t7R,J],['7',t7R,B],['=',t7R,B],['7',t7R,OR]],80,470);
    ligneMd29PE(c,T,256,485,[['70',t77R,BL],['+',t77R,J],['7',t77R,OR],['=',t77R,B],['77',t77R,OK]],84,470);
    if(T>=t77R) etiquetteME(c,'77 brins',256,615,56,{z:zoom(T,t77R,.45),coul:VERT,lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('6 bottes de 16 brins.',[t6Q,tBottesQ,mq1('de'),t16Q,tBrinsQ])];
  qa.jusque('Combien'); phrase1.push(phraseE(`Combien de brins${NBSP}?`,[tCombienQ,mq1('de',2),mq1('brins',2)]));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('7 bottes de 11 brins.',[t7Q,tBottesQ2,mq2('de'),t11Q,tBrinsQ2])];
  qb.jusque('Combien'); phrase2.push(phraseE(`Combien de brins${NBSP}?`,[tCombienQ2,mq2('de',2),mq2('brins',2)]));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['66',tqa('A'),tqa('soixante-six')],['96',tqa('B'),tqa('quatre-vingt-seize')],['22',tqa('C'),tqa('vingt-deux')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(`96${NBSP}brins`,[t96R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['77',tqb('A'),tqb('soixante-dix-sept')],['18',tqb('B'),tqb('dix-huit')],['70',tqb('C'),tqb('soixante-dix')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`77${NBSP}brins`,[t77R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t92_3+.8,'Multiplier<br>en décomposant');
  return { clips,FIN,titre:'La lavande de la cultivatrice',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,mo,ra,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
