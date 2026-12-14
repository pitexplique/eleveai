/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 68 : « Les barres de l'échafaudeur » (micro ce2_figure_triangle_rectangle), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-triangle-rectangle-paysage.json.
   Malik, échafaudeur (casque, harnais, gants), monte un échafaudage le long d'un mur et fixe une barre en diagonale.
   Le poteau, le plancher et la barre : un triangle ; poteau et plancher font un angle droit → triangle rectangle ; l'angle droit en bas, en haut, sur le côté.
   Q1 : combien d'angles droits au maximum ? A 1, B 3, C 2 → A (avec 2, les côtés montent tout droit sans se rejoindre).
   Q2 : lequel est rectangle ? A, B, C (C : petit carré en haut) → C ; l'équerre laisse un jour dans A et B.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp68P.
   ============================================================ */

/* Une étiquette sur deux lignes, centrée en (x, y) */
function etiquette2Gp68P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Le chantier : ciel, grand mur de briques, sol */
function chantierGp68PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-100,0,1220,720);
  c.fillStyle='#e8a87c'; c.fillRect(-100,40,1220,600); c.strokeStyle='#c97c4a'; c.lineWidth=3;
  for(let y=40;y<640;y+=36){ c.beginPath(); c.moveTo(-100,y); c.lineTo(1120,y); c.stroke(); for(let x=-100+((y/36)%2)*40;x<1120;x+=80){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+36); c.stroke(); } }
  c.fillStyle='#868e96'; c.fillRect(-100,640,1220,80); }
/* Un tube d'échafaudage (gris métal) de A à B */
function tubeGp68PE(c,A,B,lw=16,coul='#adb5bd'){ c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=lw+6; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke();
  c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
/* L'échafaudage de l'accroche : 3 poteaux, 2 planchers, une barre en diagonale posée au fil de u */
function echafaudageGp68PE(c,u=1){ for(const x of [-20,250,520]) tubeGp68PE(c,[x,100],[x,640]);
  for(const y of [360,640]){ c.fillStyle='#b5835a'; c.fillRect(-40,y-16,580,22); tubeGp68PE(c,[-20,y],[520,y],12); }
  tubeGp68PE(c,[-20,120],[520,120],12);
  if(u>0) tubeGp68PE(c,[250,640],[250+270*Math.min(1,u),640-280*Math.min(1,u)],16,'#fab005'); }
/* MALIK, l'échafaudeur : casque jaune, harnais orange, gants, debout sur le plancher */
function malikGp68PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#6f4518';
  c.fillStyle='#1864ab'; c.fillRect(-46,-170,40,170); c.fillRect(6,-170,40,170); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-52,-18,52,20,8); c.roundRect(4,-18,52,20,8); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-64,-380,128,220,26); c.fill();
  c.strokeStyle='#f76707'; c.lineWidth=12; c.beginPath(); c.moveTo(-40,-380); c.lineTo(-40,-170); c.moveTo(40,-380); c.lineTo(40,-170); c.moveTo(-58,-250); c.lineTo(58,-250); c.stroke();
  const lv=Math.sin(T*3)*8; c.strokeStyle='#1971c2'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-56,-360); c.lineTo(-120,-300); c.lineTo(-170,-360+lv); c.stroke(); c.beginPath(); c.moveTo(56,-360); c.lineTo(100,-280); c.lineTo(80,-200); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-172,-362+lv,20,0,7); c.arc(80,-198,20,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(0,-450,50,0,7); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(0,-468,56,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke(); c.fillRect(-66,-472,132,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-446,6,0,7); c.arc(18,-446,6,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Fait tourner des points de « a » degrés autour de (cx, cy) */
const tournerGp68P=(pts,cx,cy,a)=>{ const t=-a*Math.PI/180, co=Math.cos(t), si=Math.sin(t); return pts.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co]); };

FILMS['triangle-rectangle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.36,'01-triangle':10.11,'02-def':7.69,'03-place':6.175,'04-question':14.58,'04b-reponse':11.005,
    '05-question':8.98,'05b-reponse':11.345,'06-appris':6.385,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-triangle':1.2,'02-def':1.2,'03-place':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tr,de,pl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:56px!important;min-height:88px;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMalik0=m0('Malik'), tEchaf0=m0('échafaudeur'), tMurs0=m0('murs'), tBarres0=m0('barres'), tDiag0=m0('diagonale');
  const m1=(w,k=1)=>mot('01-triangle',w,k), tPoteau1=m1('poteau'), tPlancher1=m1('plancher'), tBarre1=m1('barre'), tTriangle1=m1('triangle'), tDroit1=m1('droit'), tRect1=m1('rectangle');
  const m2=(w,k=1)=>mot('02-def',w,k), tTri2=m2('triangle'), tDroit2=m2('droit'), tMot2=m2('mot'), tAnnonce2=m2('annonce');
  const m3=(w,k=1)=>mot('03-place',w,k), tBas3=m3('bas'), tHaut3=m3('haut'), tCote3=m3('côté'), tReste3=m3('reste');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCombienQ1=mq1('combien'), tMaxQ1=mq1('maximum');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tSeul1=mr1('seul'), tAvec1=mr1('Avec'), tMonteraient1=mr1('monteraient'), tJamais1=mr1('jamais'), tFermerait1=mr1('fermerait');
  const mq2=(w,k=1)=>mot('05-question',w,k), tLequelQ2=mq2('Lequel');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tHautR2=mr2('haut'), tRectR2=mr2('rectangle'), tAucunR2=mr2('aucun'), tEquerreR2=mr2("l'équerre"), tJourR2=mr2('jour');
  const mA=(w,k=1)=>mot('06-appris',w,k), tDroitA=mA('droit'), tSeulA=mA('seul'), tOuA=mA("n'importe");
  const finTitre=tMalik0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le grand triangle de la leçon : poteau (180, 70 → 590), plancher (180 → 820, 590), barre de (180, 70) à (820, 590) */
  const PO=[180,130], CO=[180,590], PL=[820,590];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tDroitA) ecrire(c,`triangle rectangle${NBSP}: un angle droit`,500,250,64,OR);
      if(T>=tSeulA) ecrire(c,'un seul, au maximum',500,400,72,BL);
      if(T>=tOuA) ecrire(c,"n'importe où",500,550,72,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pl){ /* 03 : le même triangle qui tourne : angle droit en bas, en haut, sur le côté */
      chantierGp68PE(c); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-100,0,1220,720);
      const a=T>=tCote3?douxE(entreE(T,tCote3,tCote3+.6))*90+180:T>=tHaut3?douxE(entreE(T,tHaut3,tHaut3+.6))*180:0;
      const base=triRectPtsFA(0,0,380,282,0), [gx,gy]=centreFA(base), pts=tournerGp68P(base,gx,gy,a).map(([x,y])=>[x-gx+520,y-gy+332]); /* HD : triangle −12 % et plus haut, loin de « toujours rectangle » */
      figureFA(c,pts,{coul:'#ffd8a8',trait:'#e67700',lw:12});
      codeFA(c,pts[0],pts[1],pts[2],{t:44,lw:7,lueur:1});
      const ou=T>=tCote3?'sur le côté':T>=tHaut3?'en haut':T>=tBas3?'en bas':'';
      if(ou) etiquetteME(c,`angle droit ${ou}`,510,60,56,{coul:ROUGE});
      if(T>=tReste3) etiquetteME(c,'toujours rectangle',510,652,50,{z:zoom(T,tReste3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    if(T>=tr){ /* 01 et 02 : le poteau, le plancher, la barre ; l'angle droit ; la définition */
      chantierGp68PE(c); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-100,0,1220,720);
      const tri=T>=tTriangle1;
      if(tri) figureFA(c,[PO,CO,PL],{coul:'rgba(255,212,59,.45)',trait:'rgba(0,0,0,0)',lw:1,ombre:false,z:zoom(T,tTriangle1,.4)});
      tubeGp68PE(c,CO,PO,22); tubeGp68PE(c,CO,PL,22); c.fillStyle='#b5835a'; c.fillRect(CO[0],PL[1]+10,PL[0]-CO[0],18);
      if(T>=tBarre1) tubeGp68PE(c,PO,PL,22,'#fab005');
      if(T>=tPoteau1&&T<tPlancher1+.6){ c.strokeStyle='rgba(255,212,59,.8)'; c.lineWidth=40; c.beginPath(); c.moveTo(...CO); c.lineTo(...PO); c.stroke(); tubeGp68PE(c,CO,PO,22); }
      if(T>=tDroit1) codeFA(c,CO,PO,PL,{t:54,lw:8,u:entreE(T,tDroit1,tDroit1+.5),lueur:T<de?1:0});
      if(T>=tPoteau1) etiquetteME(c,'le poteau',25,380,44,{z:zoom(T,tPoteau1,.45),coul:BLEU});
      if(T>=tPlancher1) etiquetteME(c,'le plancher',500,665,52,{z:zoom(T,tPlancher1,.45),coul:BLEU});
      if(T>=tBarre1&&T<de) etiquetteME(c,'la barre',620,250,52,{z:zoom(T,tBarre1,.45),coul:ORANGE});
      if(T<de&&T>=tRect1) etiquetteME(c,'triangle rectangle',800,120,58,{z:zoom(T,tRect1,.45),coul:ROUGE,lueur:1});
      if(T>=de&&T>=tDroit2) etiquetteME(c,'triangle rectangle = un angle droit',510,60,56,{z:zoom(T,tDroit2,.45),coul:ROUGE,lueur:1});
      if(T>=de&&T>=tAnnonce2) etiquetteME(c,'« rectangle » → angle droit',740,205,46,{z:zoom(T,tAnnonce2,.45),coul:VERT});
      tab.maj(); return; }
    /* l'accroche : le mur, l'échafaudage, Malik qui pose la barre en diagonale */
    chantierGp68PE(c);
    echafaudageGp68PE(c,T>=tDiag0?entreE(T,tDiag0,tDiag0+1):(T>=tBarres0?.15:0));
    malikGp68PE(c,840,640,.82,{T});
    if(T>=tMalik0) etiquetteME(c,'Malik',900,56,54,{z:zoom(T,tMalik0,.45),coul:BLEU});
    if(T>=tEchaf0) etiquetteME(c,'échafaudeur',900,156,50,{z:zoom(T,tEchaf0,.45),coul:ORANGE});
    if(T>=tDiag0) etiquetteME(c,'une barre en diagonale',290,60,52,{z:zoom(T,tDiag0,.45),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : combien d'angles droits au maximum ? ; l'essai avec 2 angles droits ne ferme pas */
  function question1(c,T){ const enR=T>=r1;
    chantierGp68PE(c); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-100,0,1220,720);
    if(!enR||T<tAvec1){ const pts=triRectPtsFA(-30,500,420,330,0); figureFA(c,pts,{coul:'#ffd8a8',trait:'#e67700',lw:12}); codeFA(c,pts[0],pts[1],pts[2],{t:44,lw:7});
      if(!enR&&T>=tMaxQ1) etiquette2Gp68P(c,"au maximum, combien",`d'angles droits${NBSP}?`,200,620,46,{z:zoom(T,tMaxQ1,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tSeul1) etiquetteME(c,'1 seul',300,180,72,{z:zoom(T,tSeul1,.45),coul:VERT,lueur:1});
      return; }
    /* l'essai : la base, deux côtés qui montent tout droit, sans jamais se rejoindre */
    const g=[-10,520], d=[400,520], h=80+400*(1-douxE(entreE(T,tMonteraient1,tJamais1+.8)));
    c.strokeStyle='#e67700'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(...g); c.lineTo(...d); c.stroke();
    c.beginPath(); c.moveTo(...g); c.lineTo(g[0],h); c.moveTo(...d); c.lineTo(d[0],h); c.stroke();
    c.setLineDash([16,14]); c.lineWidth=6; c.beginPath(); c.moveTo(g[0],h); c.lineTo(g[0],20); c.moveTo(d[0],h); c.lineTo(d[0],20); c.stroke(); c.setLineDash([]);
    codeFA(c,g,[g[0],h],d,{t:44,lw:7}); codeFA(c,d,g,[d[0],h],{t:44,lw:7});
    if(T>=tJamais1) etiquetteME(c,'?',195,140,64,{z:zoom(T,tJamais1,.45),coul:ROUGE});
    if(T>=tAvec1) etiquette2Gp68P(c,`2 angles droits${NBSP}:`,T>=tFermerait1?'ça ne ferme pas ✗':'…',195,630,46,{z:zoom(T,tAvec1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : trois triangles ; C a un petit carré en haut ; l'équerre laisse un jour dans A et B */
  const TA=[[-50,300],[190,300],[30,60]], TB=[[250,300],[490,300],[290,90]], TC=[[220,380],[400,560],[40,560]];
  function jour(c,S,P,Q,u){ /* l'équerre posée le long de S→P ; le jour entre l'équerre et S→Q s'éclaire en jaune */
    const a=Math.atan2(-(P[1]-S[1]),P[0]-S[0])*180/Math.PI;
    const aq=Math.atan2(-(Q[1]-S[1]),Q[0]-S[0])*180/Math.PI; let d=aq-a; while(d>180) d-=360; while(d<-180) d+=360; const sens=d>0?1:-1;
    equerreFA(c,S[0],S[1],{a,sens,L1:170,L2:130,z:u,lueurCoin:1});
    const t1=-(a+90*sens)*Math.PI/180, t2=-aq*Math.PI/180; let e=t2-t1; while(e>Math.PI) e-=2*Math.PI; while(e<-Math.PI) e+=2*Math.PI;
    c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,u)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],125,t1,t1+e,e<0); c.closePath(); c.fill();
    c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.arc(S[0],S[1],125,t1,t1+e,e<0); c.stroke(); }
  function question2(c,T){ const enR=T>=r2;
    chantierGp68PE(c); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-100,0,1220,720);
    figureFA(c,TA,{coul:'#a5d8ff',trait:'#1864ab',lw:10}); figureFA(c,TB,{coul:'#b2f2bb',trait:'#2b8a3e',lw:10}); figureFA(c,TC,{coul:'#ffd8a8',trait:'#e67700',lw:10});
    codeFA(c,TC[0],TC[1],TC[2],{t:40,lw:7,lueur:enR&&T>=tHautR2?1:0});
    [['A',70,352],['B',370,352],['C',455,445]].forEach(([s,x,y])=>{ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,36,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke(); ecrire(c,s,x,y+2,50,'#212529'); });
    if(!enR&&T>=tLequelQ2) etiquetteME(c,`triangle rectangle${NBSP}?`,220,652,48,{z:zoom(T,tLequelQ2,.45),coul:ROSE});
    if(!enR) return;
    if(T>=tHautR2&&T<tAucunR2) etiquetteME(c,'angle droit en haut',220,652,50,{z:zoom(T,tHautR2,.45),coul:VERT,lueur:1});
    if(T>=tEquerreR2){ jour(c,TA[2],TA[0],TA[1],zoom(T,tEquerreR2,.4)); jour(c,TB[0],TB[1],TB[2],zoom(T,tEquerreR2+.3,.4)); }
    if(T>=tAucunR2) etiquette2Gp68P(c,`A, B${NBSP}: aucun angle droit`,T>=tJourR2?'un jour':'',220,648,40,{z:zoom(T,tAucunR2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Malik se demande${NBSP}:`),qa('un triangle peut avoir'),qa("combien d'angles droits,"),qa(`au maximum${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Lequel est'),qb('un triangle rectangle ?'),qb(`A, B, ou C${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['1',tqa('A'),tqa('un')],['3',tqa('B'),tqa('trois')],['2',tqa('C'),tqa('deux')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('Un seul',[mr1('Un'),tSeul1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['A',tqb('A'),tqb('A')],['B',tqb('B'),tqb('B')],['C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('un triangle rectangle',[mr2('un',2),mr2('triangle'),tRectR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tRect1+.8,'Le triangle<br>rectangle');
  return { clips,FIN,titre:"Les barres de l'échafaudeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tr,de,pl,q1,r1,q2,r2,ap,f],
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
