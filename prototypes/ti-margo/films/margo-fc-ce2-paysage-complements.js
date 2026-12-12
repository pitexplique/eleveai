/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 40 : « Les ardoises de l'ardoisier » (micro ce2_complements), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-complements-paysage.json.
   Théo, ardoisier, pose les ardoises des toits : 64 + ? = 100 via 70 (+ 6, + 30 → 36) ; 650 + ? = 1 000 via 700 (+ 50, + 300 → 350) ; je vérifie 650 + 350 = 1 000.
   Q1 : 820 sur 1 000 ? A 280, B 180, C 200 → B (+ 80 → 900, + 100 → 1 000 ; 280 → 1 100 : trop). Q2 : 45 sur 100 ? A 55, B 65, C 45 → A (+ 5 → 50, + 50 → 100 ; 65 → 110).
   Droite des nombres, bonds orange, chaque étape écrite au mot. Questions et réponses à x < 512. NBSP dans « 1 000 ». Ceinture blanche. Suffixe Fc40P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc40PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* La droite des nombres de a à b, de X0 à X1 : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc40PE(c,X0,X1,Y,a,b,marques,T,taille=48){ const xv=v=>X0+(X1-X0)*(v-a)/(b-a);
  c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-16); c.lineTo(x,Y+16); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+18); c.lineTo(x,Y+28+dy); c.stroke(); }
    ecrire(c,txt,x,Y+52+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb (u = 0..1 tracé), étiquette au sommet */
function bondFc40PE(c,xv,Y,va,vb,u,txt,h=80,taille=46){ if(u<=0) return; const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2; u=Math.min(1,u);
  c.strokeStyle='#ff922b'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16,Y-28); c.lineTo(xb+6,Y-30); c.closePath(); c.fill();
    ecrire(c,txt,xm,Y-h-34,taille,'#ffa94d'); } }
/* Le toit en ardoises, posées jusqu'à la part u (0..1) */
function toitFc40PE(c,x0,y0,w,h,u,murH=170){ c.fillStyle='#f1e3c6'; c.fillRect(x0+w*.08,y0+h,w*.84,murH);
  c.fillStyle='#8d6e4a'; c.beginPath(); c.moveTo(x0,y0+h); c.lineTo(x0+w/2,y0); c.lineTo(x0+w,y0+h); c.closePath(); c.fill();
  const rangs=7; let n=0, tot=0; for(let r=0;r<rangs;r++) tot+=Math.floor((r+1)*w/rangs/38);
  for(let r=0;r<rangs;r++){ const yy=y0+(r+.5)*h/rangs, lw=(r+1)/rangs*w, nb=Math.floor(lw/38);
    for(let i=0;i<nb;i++){ n++; if(n/tot>u) continue; c.fillStyle=(i+r)%2?'#495057':'#5c6670'; c.beginPath(); c.roundRect(x0+w/2-lw/2+i*38+(r%2)*6+4,yy-h/rangs/2+3,32,h/rangs-4,4); c.fill(); } }
  const fy=murH>=150?40:20, fh=murH>=150?80:murH-40; c.fillStyle='#a5d8ff'; c.fillRect(x0+w*.42,y0+h+fy,w*.16,fh); c.strokeStyle='#6b4423'; c.lineWidth=5; c.strokeRect(x0+w*.42,y0+h+fy,w*.16,fh); }
/* THÉO, l'ardoisier : bleu de travail, harnais orange, une ardoise à la main */
function theoFc40PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.strokeStyle='#ff922b'; c.lineWidth=10; c.beginPath(); c.moveTo(-36,-428); c.lineTo(36,-240); c.moveTo(36,-428); c.lineTo(-36,-240); c.stroke(); c.fillStyle='#ff922b'; c.fillRect(-56,-250,112,16);
  c.strokeStyle='#364fc7'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-80,-300); c.moveTo(44,-405); c.lineTo(86,-330); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,16,0,7); c.arc(88,-326,16,0,7); c.fill();
  c.fillStyle='#495057'; c.save(); c.translate(104,-350); c.rotate(-.3); c.beginPath(); c.roundRect(-20,-50,40,72,4); c.fill(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-512,40,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['complements']=function(outils){
  const NBSP='\u00a0', MILLE=`1${NBSP}000`;
  const DUR={'00-accroche':8.205,'01-a-100':15.225,'02-a-1000':14.845,'03-verifier':5.2,'04-question':18.02,'04b-reponse':13.83,
    '05-question':18.305,'05b-reponse':14.675,'06-appris':7.88,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-a-100':1.2,'02-a-1000':1.2,'03-verifier':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:40px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTheo0=m0('Théo'), tArdoisier0=m0('ardoisier'), tPose0=m0('pose'), tMille0=m0('mille'), tArdoises0=m0('ardoises',2);
  const m1=(w,k=1)=>mot('01-a-100',w,k), tCent1=m1('cent'), t64_1=m1('soixante-quatre'), tDizaine1=m1('dizaine'), t70_1=m1('soixante-dix'), tPlus1=m1('plus'), tSix1=m1('six'),
    tCent1b=m1('cent',2), tPlus1b=m1('plus',2), t30_1=m1('trente'), tSix1b=m1('Six',2), tPlus1c=m1('plus',3), t30_1b=m1('trente',2), tManque1=m1('manque'), t36_1=m1('trente-six');
  const m2=(w,k=1)=>mot('02-a-1000',w,k), t650_2=m2('cinquante'), tMille2=m2('mille'), t700_2=m2('sept'), tPlus2=m2('plus'), t50_2=m2('cinquante',2), tMille2b=m2('mille',2), tPlus2b=m2('plus',2),
    t300_2=m2('trois'), tManque2=m2('manque'), t350_2=m2('trois',2), t350_2f=m2('cinquante',3);
  const m3=(w,k=1)=>mot('03-verifier',w,k), tVerifie3=m3('vérifie'), t650_3=m3('six'), tPlus3=m3('plus'), t350_3=m3('trois'), tMille3=m3('mille');
  const mq1=(w,k=1)=>mot('04-question',w,k), tToitQ=mq1('toit'), t820Q=mq1('huit'), tMilleQ=mq1('mille'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), t820R=mr1('Huit'), tPlusR=mr1('plus'), t80R=mr1('quatre-vingts'), t900R=mr1('neuf'), tPlusR2=mr1('plus',2), t100R=mr1('cent',2), tMilleR=mr1('mille'),
    t80Rb=mr1('Quatre-vingts',2), tPlusR3=mr1('plus',3), t180R=mr1('cent',4), t180Rf=mr1('quatre-vingts',3), tAvecR=mr1('Avec'), t280R=mr1('deux'), tArriveR=mr1('arrive'), t1100R=mr1('mille',2), tTropR=mr1('trop');
  const mq2=(w,k=1)=>mot('05-question',w,k), tRangeeQ2=mq2('rangée'), tCentQ2=mq2('cent'), t45Q2=mq2('quarante-cinq'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), t45R2=mr2('Quarante-cinq'), tPlusR2a=mr2('plus'), t5R2=mr2('cinq'), t50R2=mr2('cinquante'), tPlusR2b=mr2('plus',2), t50R2b=mr2('cinquante',2), t100R2=mr2('cent'),
    t5R2b=mr2('Cinq',2), tPlusR2c=mr2('plus',3), t50R2c=mr2('cinquante',3), t55R2=mr2('cinquante-cinq'), tAvecR2=mr2('Avec'), t65R2=mr2('soixante-cinq'), tDepasseR2=mr2('dépasse'), t110R2=mr2('cent',3);
  const mA=(w,k=1)=>mot('06-appris',w,k), tComplA=mA('complément'), tMonteA=mA('monte'), tRondA=mA('rond'), tPuisA=mA('puis'), tCentA=mA('cent'), tMilleA=mA('mille'), tVerifieA=mA('vérifie'), tAjoutantA=mA('ajoutant');
  const finTitre=tTheo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>Math.min(1.06,zoom(T,t,.4));
  const U=(T,a,b)=>entreE(T,a,b);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tComplA) etiquetteME(c,'un complément',500,90,60,{z:zoom(T,tComplA,.45),coul:ORANGE});
      ligneFc40PE(c,T,500,260,[['① le nombre rond',tRondA,J]],80,900);
      ligneFc40PE(c,T,500,400,[['② jusqu\'à',tPuisA,B],['100',tCentA,OK],['ou',tMilleA,B],[MILLE,tMilleA,OK]],80,900);
      ligneFc40PE(c,T,500,560,[['③ je vérifie',tVerifieA,B],['en ajoutant',tAjoutantA,BL]],74,900);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ve){ /* 03 : je vérifie */
      if(T>=tVerifie3) etiquetteME(c,'je vérifie',500,150,64,{z:zoom(T,tVerifie3,.45),coul:VERT});
      ligneFc40PE(c,T,500,400,[['650',t650_3,BL],['+',tPlus3,B],['350',t350_3,OR],['=',tMille3,B],[MILLE,tMille3,OK],['✓',tMille3+.3,OK]],100,960);
      tab.maj(); return; }
    if(T>=c2){ /* 02 : 650 + ? = 1 000 via 700 */
      ligneFc40PE(c,T,500,80,[['650',t650_2,BL],['+',tMille2,B],['?',tMille2,RG],['=',tMille2,B],[MILLE,tMille2,OK]],88,900);
      const xv=droiteFc40PE(c,80,900,400,600,1000,[[650,'650',BL,t650_2],[700,'700',J,t700_2,46],[1000,MILLE,OK,tMille2]],T,60);
      bondFc40PE(c,xv,400,650,700,U(T,tPlus2,t50_2+.3),'+ 50',70,56); bondFc40PE(c,xv,400,700,1000,U(T,tPlus2b,t300_2+.4),'+ 300',110,56);
      if(T>=tManque2) ligneFc40PE(c,T,500,600,[['il en manque',tManque2,B],['350',t350_2,OR]],80,900);
      tab.maj(); return; }
    if(T>=c1){ /* 01 : 64 + ? = 100 via 70 */
      ligneFc40PE(c,T,500,80,[['64',t64_1,BL],['+',t64_1+.3,B],['?',t64_1+.3,RG],['=',t64_1+.3,B],['100',t64_1+.3,OK]],88,900);
      const xv=droiteFc40PE(c,80,900,400,60,100,[[64,'64',BL,t64_1],[70,'70',J,t70_1],[100,'100',OK,tCent1b]],T,60);
      if(T>=tDizaine1&&T<t70_1) etiquetteME(c,'la dizaine ronde',300,250,52,{z:zoom(T,tDizaine1,.45),coul:ORANGE});
      bondFc40PE(c,xv,400,64,70,U(T,tPlus1,tSix1+.3),'+ 6',70,56); bondFc40PE(c,xv,400,70,100,U(T,tPlus1b,t30_1+.4),'+ 30',110,56);
      if(T>=tSix1b) ligneFc40PE(c,T,500,600,[['6',tSix1b,OR],['+',tPlus1c,B],['30',t30_1b,OR],['=',t36_1,B],['36',t36_1,OK]],88,900);
      tab.maj(); return; }
    /* l'accroche : le toit, Théo */
    toitFc40PE(c,40,120,620,330,T>=tPose0?.2+.8*douxE(U(T,tPose0,tPose0+5)):.15);
    theoFc40PE(c,860,720,.95);
    if(T>=tTheo0) etiquetteME(c,'Théo',860,90,62,{z:zoom(T,tTheo0,.45),coul:BLEU});
    if(T>=tArdoisier0) etiquetteME(c,'ardoisier',860,185,56,{z:zoom(T,tArdoisier0,.45),coul:ORANGE});
    if(T>=tMille0) etiquetteME(c,`${MILLE} ardoises`,350,660,58,{z:zoom(T,tMille0,.45),coul:VERT,lueur:T>=tArdoises0?1:0});
    tab.maj();
  }
  /* Q1 : 820 + ? = 1 000 ; réponse + 80 → 900, + 100 → 1 000 ; 80 + 100 = 180 ; 820 + 280 = 1 100 : trop */
  function question1(c,T){ const enR=T>=r1;
    if(T>=t820Q||enR) ligneFc40PE(c,T,210,80,[['820',enR?r1:t820Q,BL],['+',enR?r1:tMilleQ,B],['?',enR?r1:tMilleQ,RG],['=',enR?r1:tMilleQ,B],[MILLE,enR?r1:tMilleQ,OK]],76,540);
    const marques=[[820,'820',BL,enR?r1:t820Q],[1000,MILLE,OK,enR?r1:tMilleQ]]; if(enR) marques.push([900,'900',J,t900R]);
    const xv=droiteFc40PE(c,-50,440,340,800,1000,marques,T,60);
    if(!enR){ if(T>=t820Q) toitFc40PE(c,-75,440,390,140,.82,105); if(T>=tCombienQ) etiquetteME(c,'? ardoises',385,478,44,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); return; }
    bondFc40PE(c,xv,340,820,900,U(T,tPlusR,t80R+.3),'+ 80',60,54); bondFc40PE(c,xv,340,900,1000,U(T,tPlusR2,t100R+.3),'+ 100',100,54);
    if(T>=t80Rb&&T<tAvecR) ligneFc40PE(c,T,200,520,[['80',t80Rb,OR],['+',tPlusR3,B],['100',t180R-.3,OR],['=',t180R,B],['180',t180R,OK]],76,500);
    if(T>=tAvecR){ ligneFc40PE(c,T,200,520,[['80',r1,OR],['+',r1,B],['100',r1,OR],['=',r1,B],['180',r1,OK]],62,440);
      ligneFc40PE(c,T,200,605,[['820',t280R,B],['+',t280R,B],['280',t280R,RG],['=',t1100R,B],[`1${NBSP}100`,t1100R,RG]],60,440);
      if(T>=tTropR) etiquetteME(c,`trop${NBSP}!`,200,672,44,{z:zoom(T,tTropR,.45),coul:'#c92a2a'}); }
  }
  /* Q2 : 45 + ? = 100 ; réponse + 5 → 50, + 50 → 100 ; 5 + 50 = 55 ; 45 + 65 = 110 : on dépasse */
  function question2(c,T){ const enR=T>=r2;
    if(T>=t45Q2||enR) ligneFc40PE(c,T,210,80,[['45',enR?r2:t45Q2,BL],['+',enR?r2:t45Q2+.3,B],['?',enR?r2:t45Q2+.3,RG],['=',enR?r2:t45Q2+.3,B],['100',enR?r2:t45Q2+.3,OK]],80,500);
    const marques=[[45,'45',BL,enR?r2:t45Q2],[100,'100',OK,enR?r2:tCentQ2]]; if(enR) marques.push([50,'50',J,t50R2,70]);
    const xv=droiteFc40PE(c,-50,460,340,40,100,marques,T,60);
    if(!enR){ if(T>=t45Q2) toitFc40PE(c,-75,440,390,140,.45,105); if(T>=tCombienQ2) etiquetteME(c,'? ardoises',385,478,44,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1}); return; }
    bondFc40PE(c,xv,340,45,50,U(T,tPlusR2a,t5R2+.3),'+ 5',45,54); bondFc40PE(c,xv,340,50,100,U(T,tPlusR2b,t50R2b+.3),'+ 50',100,54);
    if(T>=t5R2b&&T<tAvecR2) ligneFc40PE(c,T,200,560,[['5',t5R2b,OR],['+',tPlusR2c,B],['50',t50R2c,OR],['=',t55R2,B],['55',t55R2,OK]],80,460);
    if(T>=tAvecR2){ ligneFc40PE(c,T,200,540,[['5',r2,OR],['+',r2,B],['50',r2,OR],['=',r2,B],['55',r2,OK]],62,440);
      ligneFc40PE(c,T,200,615,[['45',t65R2,B],['+',t65R2,B],['65',t65R2,RG],['=',t110R2,B],['110',t110R2,RG]],62,440);
      if(T>=tDepasseR2) etiquetteME(c,`plus de 100${NBSP}!`,200,680,40,{z:zoom(T,tDepasseR2,.45),coul:'#c92a2a'}); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Sur un autre toit, Théo'),qa('a posé huit cent vingt'),qa('ardoises sur mille.'),qa('Combien lui en'),qa(`manque-t-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Sur une rangée de cent'),qb('ardoises, Théo en a posé'),qb('quarante-cinq. Combien'),qb(`en manque-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['280',tqa('A'),tqa('quatre-vingts')],['180',tqa('B'),tqa('quatre-vingts',2)],['200',tqa('C'),tqa('cents')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('80 + 100 = 180',[t80Rb,tPlusR3,t180R-.3,t180R,t180R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['55',tqb('A'),tqb('cinquante-cinq')],['65',tqb('B'),tqb('soixante-cinq')],['45',tqb('C'),tqb('quarante-cinq',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('5 + 50 = 55',[t5R2b,tPlusR2c,t50R2c,t55R2,t55R2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t36_1+.8,`Compléments<br>à 100 et ${MILLE}`);
  return { clips,FIN,titre:"Les ardoises de l'ardoisier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,c1,c2,ve,q1,r1,q2,r2,ap,f],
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
