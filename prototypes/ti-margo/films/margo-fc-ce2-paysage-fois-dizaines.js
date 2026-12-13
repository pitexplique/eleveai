/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 44 : « Les bidons du laitier » (micro ce2_calcul_dizaines_entieres), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fois-dizaines-paysage.json.
   Victor, laitier : 6 × 40 = 6 × 4 = 24 dizaines = 240 L ; 3 × 200 = 6 centaines = 600 ; 5 × 60 = 30 dizaines = 300 (le zéro de 30 reste).
   Q1 : 7 bidons de 30 L ? A 210, B 21, C 2 100 → A (21 = oublier les dizaines). Q2 : ? × 50 = 400 ? A 9, B 80, C 8 → C (80 × 50 = 4 000).
   Tableau c d u. Questions et réponses à x < 512. Ceinture blanche. Suffixe Fc44P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, instant du trait qui barre], …], centrée en cx, réduite si plus large que maxW */
function ligneFc44PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Le tableau c d u : chiffres = [[texte, instant, couleur] ×3] (c, d, u) ; lueur = [colonne, instant] : un cercle jaune autour du chiffre */
function cduFc44PE(c,T,x,y,w,h,chiffres,lueur=null){ const cw=w/3, ENT=[['c','#ff8787'],['d','#74c0fc'],['u','#8ce99a']];
  c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.strokeRect(x,y,w,h); c.beginPath(); c.moveTo(x,y+70); c.lineTo(x+w,y+70); c.moveTo(x+cw,y); c.lineTo(x+cw,y+h); c.moveTo(x+2*cw,y); c.lineTo(x+2*cw,y+h); c.stroke();
  ENT.forEach(([e,coul],i)=>ecrire(c,e,x+cw*(i+.5),y+38,54,coul));
  chiffres.forEach(([s,t,coul],i)=>{ if(s&&T>=t) ecrire(c,s,x+cw*(i+.5),y+70+(h-70)/2,Math.min(110,(h-70)*.8)*Math.min(1.06,zoom(T,t,.4)),coul); });
  if(lueur&&T>=lueur[1]){ c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.arc(x+cw*(lueur[0]+.5),y+70+(h-70)/2,(h-70)*.48*Math.min(1.08,zoom(T,lueur[1],.4)),0,7); c.stroke(); } }
/* Un bidon de lait (gris, épaules, couvercle), étiquette « 40 L » */
function bidonFc44PE(c,x,yBas,s=1,txt='40 L'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-40,-130,80,130,10); c.fill(); c.beginPath(); c.moveTo(-40,-128); c.lineTo(-22,-160); c.lineTo(22,-160); c.lineTo(40,-128); c.fill();
  c.fillStyle='#adb5bd'; c.fillRect(-20,-178,40,20); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-26,-188,52,14,6); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,-30); c.lineTo(40,-30); c.moveTo(-40,-110); c.lineTo(40,-110); c.stroke();
  c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-30,-126,10,92);
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-34,-96,68,46,8); c.fill(); ecrire(c,txt,0,-72,txt.length>4?26:32,'#1864ab'); c.restore(); }
/* La camionnette du laitier */
function camionnetteFc44PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-220,-200,280,160,10); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(60,-160,110,120,14); c.fill();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(90,-148,62,44,6); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(-220,-110,280,18);
  c.fillStyle='#212529'; for(const xx of [-150,110]){ c.beginPath(); c.arc(xx,-36,34,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const xx of [-150,110]){ c.beginPath(); c.arc(xx,-36,13,0,7); c.fill(); }
  c.restore(); }
/* Une vache au fond (la ferme) */
function vacheFc44PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-70,-110,140,70,24); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-90,20,14,0,0,7); c.ellipse(30,-70,16,12,0,0,7); c.fill();
  c.fillStyle='#fff'; for(const xx of [-55,-25,25,55]) c.fillRect(xx-6,-44,12,44); c.beginPath(); c.ellipse(84,-110,30,24,0,0,7); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(100,-100,14,10,0,0,7); c.fill(); c.restore(); }
/* VICTOR, le laitier : chemise verte, salopette, casquette, bottes en caoutchouc */
function victorFc44PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-230,36,150,8); c.roundRect(4,-230,36,150,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-110,44,110,10); c.roundRect(2,-110,44,110,10); c.fill();
  c.fillStyle='#66a80f'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-42,-340,84,140,10); c.fill(); c.fillRect(-36,-420,14,90); c.fillRect(22,-420,14,90);
  c.strokeStyle='#66a80f'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-80,-300); c.moveTo(46,-405); c.lineTo(76,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,17,0,7); c.arc(76,-296,17,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-510,44,Math.PI,0); c.fill(); c.beginPath(); c.roundRect(-10,-516,76,14,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['fois-dizaines']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.56,'01-calcul':10.715,'02-centaines':7.415,'03-zero':10.395,'04-question':14.845,'04b-reponse':10.2,
    '05-question':14.275,'05b-reponse':11.03,'06-appris':5.66,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-calcul':1.2,'02-centaines':1.2,'03-zero':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,ce,ze,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:40px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tVictor0=m0('Victor'), tLaitier0=m0('laitier'), tBidons0=m0('bidons'), t40_0=m0('quarante');
  const m1=(w,k=1)=>mot('01-calcul',w,k), t6_1=m1('Six'), t40_1=m1('quarante'), t6_1b=m1('six',2), tFois1=m1('fois'), t4_1=m1('quatre'), t24_1=m1('vingt-quatre'), tGarde1=m1('garde'), t24_1b=m1('vingt-quatre',2), tDiz1=m1('dizaines',2), t240_1=m1('deux'), tLitres1=m1('litres',2);
  const m2=(w,k=1)=>mot('02-centaines',w,k), t3_2=m2('trois'), tFois2=m2('fois'), t200_2=m2('deux'), t3_2b=m2('trois',2), tFois2b=m2('fois',2), t2_2=m2('deux',2), t6_2=m2('six'), tCent2=m2('centaines',2), t600_2=m2('six',2);
  const m3=(w,k=1)=>mot('03-zero',w,k), t5_3=m3('cinq'), tFois3=m3('fois'), t60_3=m3('soixante'), t5_3b=m3('cinq',2), tFois3b=m3('fois',2), t6_3=m3('six'), t30_3=m3('trente'), t30_3b=m3('trente',2), tDiz3=m3('dizaines'), t300_3=m3('trois'), tZero3=m3('zéro'), tReste3=m3('reste');
  const mq1=(w,k=1)=>mot('04-question',w,k), t7Q=mq1('sept'), t30Q=mq1('trente'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), t7R=mr1('Sept'), tFoisR=mr1('fois'), t3R=mr1('trois'), t21R=mr1('vingt'), t21R2=mr1('vingt',2), tDizR=mr1('dizaines'), t210R=mr1('deux'), tLitresR=mr1('litres'),
    t21R3=mr1('Vingt',3), tOublierR=mr1('oublier'), tDizR2=mr1('dizaines',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tBidonsQ=mq2('bidons'), t50Q=mq2('cinquante'), t400Q=mq2('quatre'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), t8R=mr2('Huit'), tFoisR2=mr2('fois'), t5R=mr2('cinq'), t40R=mr2('quarante'), tDoncR=mr2('donc'), t8R2=mr2('huit',2), tFoisR3=mr2('fois',2), t50R=mr2('cinquante'), t400R=mr2('quatre'),
    t80R=mr2('Quatre-vingts'), tFeraitR=mr2('ferait'), t4000R=mr2('quatre',2), tLitresR2=mr2('litres');
  const mA=(w,k=1)=>mot('06-appris',w,k), tMultA=mA('multiplie'), tTableA=mA('table'), tDizA=mA('dizaines'), tCentA=mA('centaines');
  const finTitre=tVictor0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc44PE(c,T,500,150,[['je multiplie',tMultA,B],['avec ma table',tTableA,J]],76,920);
      ligneFc44PE(c,T,500,330,[['6 × 40',tDizA,BL],['→',tDizA,B],['6 × 4 = 24',tDizA,B],['dizaines',tDizA,OR]],72,960);
      ligneFc44PE(c,T,500,510,[['3 × 200',tCentA,BL],['→',tCentA,B],['6',tCentA,B],['centaines',tCentA,OR]],72,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ze){ /* 03 : 5 × 60 = 300 ; le zéro de 30 reste */
      ligneFc44PE(c,T,500,80,[['5',t5_3,BL],['×',tFois3,B],['60',t60_3,OR],['=',t300_3,B],['300',t300_3,OK]],92,900);
      ligneFc44PE(c,T,260,250,[['5',t5_3b,BL],['×',tFois3b,B],['6',t6_3,OR],['=',t30_3,B],['30',t30_3,J]],84,480);
      ligneFc44PE(c,T,260,420,[['30',t30_3b,J],['dizaines',tDiz3,OR]],80,480);
      ligneFc44PE(c,T,260,580,[['=',t300_3,B],['300',t300_3,OK]],92,480);
      cduFc44PE(c,T,560,200,390,330,[['3',t30_3b,J],['0',t30_3b,J],['0',t300_3,OK]],[1,tZero3]);
      if(T>=tZero3) etiquetteME(c,'le zéro de 30 reste !',755,600,52,{z:zoom(T,tZero3,.45),coul:ORANGE});
      tab.maj(); return; }
    if(T>=ce){ /* 02 : 3 × 200 = 600 */
      ligneFc44PE(c,T,500,80,[['3',t3_2,BL],['×',tFois2,B],['200',t200_2,OR],['=',t600_2,B],['600',t600_2,OK]],92,900);
      ligneFc44PE(c,T,260,260,[['3',t3_2b,BL],['×',tFois2b,B],['2',t2_2,OR],['=',t6_2,B],['6',t6_2,J]],90,480);
      ligneFc44PE(c,T,260,440,[['6',tCent2,J],['centaines',tCent2,OR]],80,480);
      ligneFc44PE(c,T,260,600,[['=',t600_2,B],['600',t600_2,OK]],92,480);
      cduFc44PE(c,T,560,200,390,330,[['6',tCent2,J],['0',t600_2,OK],['0',t600_2,OK]]);
      tab.maj(); return; }
    if(T>=ca){ /* 01 : 6 bidons de 40 L ; 6 × 4 = 24 ; 24 dizaines = 240 L */
      ligneFc44PE(c,T,500,80,[['6',t6_1,BL],['×',t40_1,B],['40',t40_1,OR],['=',t240_1,B],['240',t240_1,OK]],92,900);
      for(let i=0;i<6;i++) if(T>=t6_1) bidonFc44PE(c,20+(i%3)*150,i<3?410:670,1.3);
      ligneFc44PE(c,T,750,210,[['6',t6_1b,BL],['×',tFois1,B],['4',t4_1,OR],['=',t24_1,B],['24',t24_1,J]],84,440);
      if(T>=tGarde1) ligneFc44PE(c,T,750,310,[['24',t24_1b,J],['dizaines',tDiz1,OR]],78,440);
      cduFc44PE(c,T,570,350,360,262,[['2',t24_1b,J],['4',t24_1b,J],['0',t240_1,OK]]);
      if(T>=tLitres1) etiquetteME(c,'240 L',750,684,58,{z:zoom(T,tLitres1,.45),coul:VERT_FC44});
      tab.maj(); return; }
    /* l'accroche : la cour de ferme, la camionnette, les bidons, Victor */
    c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,420); c.fillStyle='#b2f2bb'; c.fillRect(-120,360,1300,440);
    c.fillStyle='#c92a2a'; c.fillRect(-60,150,260,210); c.fillStyle='#862e2e'; c.beginPath(); c.moveTo(-80,150); c.lineTo(70,60); c.lineTo(220,150); c.fill(); c.fillStyle='#fff'; c.fillRect(30,250,80,110);
    vacheFc44PE(c,330,380,.8);
    camionnetteFc44PE(c,420,640,1.05);
    if(T>=tBidons0) for(let i=0;i<4;i++) bidonFc44PE(c,-30+i*100,700,1,'40 L');
    victorFc44PE(c,880,720,.95);
    if(T>=tVictor0) etiquetteME(c,'Victor',880,80,62,{z:zoom(T,tVictor0,.45),coul:BLEU});
    if(T>=tLaitier0) etiquetteME(c,'laitier',560,150,58,{z:zoom(T,tLaitier0,.45),coul:ORANGE});
    if(T>=t40_0) etiquetteME(c,'40 litres',150,440,52,{z:zoom(T,t40_0,.45),coul:BLEU});
    tab.maj();
  }
  const VERT_FC44='#2b8a3e';
  /* Q1 : 7 bidons de 30 L ; 7 × 3 = 21 ; 21 dizaines = 210 L ; 21 = oublier les dizaines */
  function question1(c,T){ const enR=T>=r1;
    if(enR||T>=t7Q) ligneFc44PE(c,T,210,80,[['7',enR?r1:t7Q,BL],['×',enR?r1:t30Q,B],['30',enR?r1:t30Q,OR],['=',enR?r1:tCombienQ,B],[enR&&T>=t210R?'210':'?',enR?r1:tCombienQ,enR&&T>=t210R?OK:RG]],80,480);
    if(!enR){ for(let i=0;i<7;i++) if(T>=t7Q) bidonFc44PE(c,-20+(i%4)*125,i<4?400:640,1.28,'30 L');
      if(T>=tCombienQ) etiquetteME(c,'? litres en tout',210,686,40,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    ligneFc44PE(c,T,210,250,[['7',t7R,BL],['×',tFoisR,B],['3',t3R,OR],['=',t21R,B],['21',t21R,J]],84,470);
    ligneFc44PE(c,T,210,380,[['21',t21R2,J],['dizaines',t21R2,OR]],84,480);
    ligneFc44PE(c,T,210,500,[['=',t210R,B],['210',t210R,OK],['L',tLitresR,OK]],90,480);
    if(T>=t21R3) ligneFc44PE(c,T,210,635,[['21',t21R3,RG,tOublierR],['oublier',tOublierR,B],['les dizaines',tDizR2,OR]],62,500);
  }
  /* Q2 : ? × 50 = 400 ; 8 × 5 = 40 ; 8 × 50 = 400 ; 80 × 50 = 4 000 barré */
  function question2(c,T){ const enR=T>=r2;
    if(enR||T>=t50Q) ligneFc44PE(c,T,210,80,[[enR&&T>=t8R2?'8':'?',enR?r2:t50Q,enR&&T>=t8R2?OK:RG],['×',enR?r2:t50Q,B],['50',enR?r2:t50Q,OR],['=',enR?r2:t400Q,B],['400',enR?r2:t400Q,BL]],80,480);
    if(!enR){ if(T>=t50Q){ bidonFc44PE(c,60,600,1.6,'50 L'); }
      if(T>=t400Q){ c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(250,330,220,330,30); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(360,340,110,26,0,0,7); c.fill();
        c.fillStyle='#fff'; c.beginPath(); c.roundRect(280,450,160,80,12); c.fill(); ecrire(c,'400 L',360,490,52,'#1864ab'); }
      if(T>=tCombienQ2) etiquetteME(c,'? bidons',90,250,52,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    ligneFc44PE(c,T,210,250,[['8',t8R,BL],['×',tFoisR2,B],['5',t5R,OR],['=',t40R,B],['40',t40R,J]],84,470);
    ligneFc44PE(c,T,210,400,[['8',t8R2,BL],['×',tFoisR3,B],['50',t50R,OR],['=',t400R,B],['400',t400R,OK]],84,470);
    if(T>=t80R) ligneFc44PE(c,T,210,560,[['80 × 50 = 4'+NBSP+'000',t80R,RG,tFeraitR]],70,470);
    if(T>=tLitresR2) etiquetteME(c,'beaucoup trop !',210,650,46,{z:zoom(T,tLitresR2,.45),coul:ROSE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Victor remplit sept bidons'),qa('de trente litres. Combien'),qa(`de litres en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Combien de bidons'),qb('de cinquante litres'),qb('faut-il pour'),qb(`quatre cents litres${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['210',tqa('A'),tqa('deux')],['21',tqa('B'),tqa('vingt')],['2'+NBSP+'100',tqa('C'),tqa('deux',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('7 × 30 = 210',[t7R,tFoisR,t3R,t210R,t210R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['9',tqb('A'),tqb('neuf')],['80',tqb('B'),tqb('quatre-vingts')],['8',tqb('C'),tqb('huit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('8 × 50 = 400',[t8R2,tFoisR3,t50R,t400R,t400R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t240_1+.8,'Multiplier<br>par des dizaines');
  return { clips,FIN,titre:'Les bidons du laitier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,ce,ze,q1,r1,q2,r2,ap,f],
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
