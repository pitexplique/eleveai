/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 38 : « Les bidons de la conductrice d'engins » (micro ce2_fraction_comparer_unite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-comparer-a-un-paysage.json.
   Salomé, conductrice d'engins, a des bidons d'huile gradués en parts égales : 4/4 = 1 (plein) ; 3/4 < 1 (il manque une part) ;
   haut = bas → 1 ; haut < bas → moins que 1. Q1 : le bidon plein ? A 8/8, B 3/4, C 7/8 → A. Q2 : 5/6 de bidon, combien de sixièmes manquent ? A 5, B 6, C 1 → C.
   Questions et réponses à x < 512. Fractions EMPILÉES. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc38P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc38PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bidon d'huile transparent gradué en n parts égales, rempli de « pris » parts : (x, yBas) = le milieu du fond ; w × h = le corps.
   lueurPart(i) → 0..1 : la part i s'éclaire (contour), coulPart = sa couleur */
function bidonFc38PE(c,x,yBas,w,h,n,pris,{z=1,lueurPart=null,coulPart='255,212,59'}={}){ if(z<=0) return; const k=Math.min(1.08,z), W=w*k, H=h*k;
  /* le bouchon et la poignée */
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(x+W/2-62,yBas-H-30,40,34,6); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.moveTo(x-W/2+20,yBas-H+4); c.lineTo(x-W/2+20,yBas-H-26); c.lineTo(x+W/2-80,yBas-H-26); c.lineTo(x+W/2-80,yBas-H+4); c.stroke();
  bandePartsE(c,x,yBas-H/2,W,H,n,pris,{vertical:true,fond:'#f1f3f5',bord:'#495057',coul:'#f59f00',rayon:16});
  if(lueurPart) for(let i=0;i<n;i++){ const l=lueurPart(i); if(l>0){ const ph=H/n, y0=yBas-(i+1)*ph; c.strokeStyle=`rgba(${coulPart},${l})`; c.lineWidth=9; c.beginPath(); c.roundRect(x-W/2+6,y0+5,W-12,ph-10,6); c.stroke(); } } }
/* La pelleteuse jaune : (x, yBas) = le milieu des chenilles ; s = échelle */
function pelleteuseFc38PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-130,-50,260,50,25); c.fill(); c.fillStyle='#868e96'; for(let i=-100;i<=100;i+=50){ c.beginPath(); c.arc(i,-25,16,0,7); c.fill(); }
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(-120,-140,200,90,12); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-110,-250,110,112,10); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(-96,-236,82,60,6); c.fill();
  /* le bras et le godet */
  c.strokeStyle='#fab005'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(60,-120); c.lineTo(160,-240); c.lineTo(230,-130); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(210,-140); c.lineTo(270,-140); c.lineTo(250,-80); c.lineTo(205,-95); c.closePath(); c.fill();
  c.restore(); }
/* Le chantier : ciel, tas de sable, sol de terre */
function chantierFc38PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#c9a26b'; c.fillRect(-120,500,1300,280);
  c.fillStyle='#e0b973'; c.beginPath(); c.moveTo(-100,520); c.quadraticCurveTo(40,330,200,520); c.closePath(); c.fill();
  c.fillStyle='#f08c00'; for(const x of [340,420]){ c.beginPath(); c.moveTo(x-22,520); c.lineTo(x,450); c.lineTo(x+22,520); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(x-12,480,24,10); c.fillStyle='#f08c00'; } }
/* SALOMÉ, la conductrice d'engins : casque jaune, combinaison bleue à bandes orange, gants, un bidon à la main */
function salomeFc38PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#1c4f8a'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-40,46,40,8); c.roundRect(2,-40,46,40,8); c.fill();
  c.fillStyle='#1c4f8a'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.fillStyle='#ff922b'; c.fillRect(-56,-330,112,14); c.fillRect(-40,-150,32,12); c.fillRect(8,-150,32,12);
  c.strokeStyle='#1c4f8a'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-80,-300); c.moveTo(44,-405); c.lineTo(78,-300); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-80,-296,18,0,7); c.arc(78,-296,18,0,7); c.fill();
  /* le petit bidon dans la main droite */
  c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(58,-280,56,80,8); c.fill(); c.stroke(); c.fillStyle='#f59f00'; c.fillRect(61,-240,50,37);
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-470,16,0,7); c.arc(30,-470,16,0,7); c.fill();
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-506,46,Math.PI,2*Math.PI); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-510,116,14,6); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(-14,-490,7,0,7); c.arc(14,-490,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,4,0,7); c.arc(14,-490,4,0,7); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une lettre de choix dans un rond */
function lettreFc38PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,32,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,44,'#212529'); }

FILMS['comparer-a-un']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.105,'01-egal-1':6.495,'02-moins-1':5.555,'03-regle':7.63,'04-question':14.955,'04b-reponse':9.41,
    '05-question':18.04,'05b-reponse':8.945,'06-appris':7.905,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-egal-1':1.0,'02-moins-1':1.0,'03-regle':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,eg,mo,rg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:130px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:1.05em;padding:2px 0"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSalome0=m0('Salomé'), tConductrice0=m0('conductrice'), tPelleteuse0=m0('pelleteuse'), tBidons0=m0('bidons'), tParts0=m0('parts'), tEgales0=m0('égales');
  const m1=(w,k=1)=>mot('01-egal-1',w,k), tQuarts1=m1('quarts'), tToutes1=m1('toutes'), tPleines1=m1('pleines'), tPlein1=m1('plein'), tEgale1=m1('égale'), tUn1=m1('un');
  const m2=(w,k=1)=>mot('02-moins-1',w,k), tQuarts2=m2('quarts'), tManque2=m2('manque'), tPart2=m2('part'), tMoins2=m2('moins'), tUn2=m2('un');
  const m3=(w,k=1)=>mot('03-regle',w,k), tHaut3=m3('haut'), tEgale3=m3('égale'), tBas3=m3('bas'), tCest3=m3("c'est"), tUn3=m3('un'), tHaut3b=m3('haut',2), tPetit3=m3('petit'), tBas3b=m3('bas',2),
    tCest3b=m3("c'est",2), tMoins3=m3('moins'), tUn3b=m3('un',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tPleinQ=mq1('plein'), tLequelQ=mq1('Lequel'), tAQ=mq1('A'), tHuitQ=mq1('huitièmes'), tBQ=mq1('B'), tQuartsQ=mq1('quarts'), tCQ=mq1('C'), tSeptQ=mq1('huitièmes',2);
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tHuitR=mr1('Huit'), tHautR=mr1('haut'), tBasR=mr1('bas'), tPleinesR=mr1('pleines'), tUnR=mr1('un'), tSeptR=mr1('Sept'), tManqueR=mr1('manque');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPelleteuseQ2=mq2('pelleteuse'), tEntierQ2=mq2('entier'), tSalomeQ2=mq2('Salomé'), tSixQ2=mq2('sixièmes'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tEntierR2=mr2('entier'), tSixR2=mr2('six'), tSixiemesR2=mr2('sixièmes'), tSixR2b=mr2('Six',2), tMoinsR2=mr2('moins'), tCinqR2=mr2('cinq'),
    tUnR2=mr2('un',2), tManqueR2=mr2('manque'), tSixiemeR2=mr2('sixième');
  const mA=(w,k=1)=>mot('06-appris',w,k), tHautA=mA('haut'), tUnA=mA('un'), tPetitA=mA('petit'), tMoinsA=mA('moins'), tUnA2=mA('un',2), tManqueA=mA('manque');
  const finTitre=tSalome0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>Math.min(1.06,zoom(T,t,.4));
  const clign=(T,t)=>.5+.5*Math.abs(Math.sin((T-t)*5));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 5/5 = 1 ; 4/5 < 1 : il manque 1/5 */
      if(T>=tHautA){ fractionE(c,5,5,380,270,84,{coulNum:OR,coulDen:BL,z:zoom(T,tHautA,.4)}); }
      if(T>=tUnA){ ecrire(c,'=',490,270,84,B); ecrire(c,'1',570,270,96,OK); }
      if(T>=tPetitA) fractionE(c,4,5,180,500,84,{coulNum:OR,coulDen:BL,z:zoom(T,tPetitA,.4)});
      if(T>=tMoinsA){ ecrire(c,'<',290,500,84,J); ecrire(c,'1',360,500,96,B); }
      if(T>=tManqueA){ ecrire(c,`: il manque`,590,500,64*zz(T,tManqueA),B); fractionE(c,1,5,830,500,84,{coul:RG,z:zoom(T,tManqueA,.4)}); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=rg){ /* 03 : la règle */
      ligneFc38PE(c,T,500,220,[['haut',tHaut3,OR],['=',tEgale3,J],['bas',tBas3,BL],['→',tCest3,B],['1',tUn3,OK]],96,900);
      ligneFc38PE(c,T,500,470,[['haut',tHaut3b,OR],['<',tPetit3,J],['bas',tBas3b,BL],['→',tCest3b,B],['moins que 1',tMoins3,RG]],84,960);
      tab.maj(); return; }
    if(T>=mo){ /* 02 : 3/4 < 1, il manque une part */
      bidonFc38PE(c,260,650,230,440,4,3,{lueurPart:i=>T>=tManque2&&i===3?clign(T,tManque2):0,coulPart:'255,135,135'});
      fractionE(c,3,4,620,330,110,{coulNum:OR,coulDen:BL,z:zoom(T,mo+.1,.4)});
      if(T>=tPart2) etiquetteME(c,'il manque une part',620,560,52,{z:zoom(T,tPart2,.45),coul:'#c92a2a'});
      if(T>=tMoins2){ ecrire(c,'<',760,330,100*zz(T,tMoins2),J); ecrire(c,'1',850,330,110*zz(T,tUn2),B); }
      tab.maj(); return; }
    if(T>=eg){ /* 01 : 4/4 = 1, le bidon est plein */
      bidonFc38PE(c,260,650,230,440,4,4,{lueurPart:i=>{ const t=tToutes1+i*.25; return T>=t&&T<tPlein1?1:0; }});
      fractionE(c,4,4,620,330,110,{coulNum:OR,coulDen:BL,z:zoom(T,tQuarts1,.4)});
      if(T>=tPlein1) etiquetteME(c,'plein',620,560,62,{z:zoom(T,tPlein1,.45),coul:VERT,lueur:1});
      if(T>=tEgale1){ ecrire(c,'=',760,330,100*zz(T,tEgale1),B); ecrire(c,'1',850,330,110*zz(T,tUn1),OK); }
      tab.maj(); return; }
    /* l'accroche : le chantier, la pelleteuse, Salomé, les bidons gradués */
    chantierFc38PE(c);
    pelleteuseFc38PE(c,170,640,1.05);
    salomeFc38PE(c,900,720,.95);
    if(T>=tBidons0){ bidonFc38PE(c,560,650,110,190,4,3,{z:zoom(T,tBidons0,.4)}); bidonFc38PE(c,720,650,110,190,4,2,{z:zoom(T,tBidons0+.15,.4)}); }
    if(T>=tSalome0) etiquetteME(c,'Salomé',420,70,62,{z:zoom(T,tSalome0,.45),coul:BLEU});
    if(T>=tConductrice0) etiquetteME(c,"conductrice d'engins",420,165,54,{z:zoom(T,tConductrice0,.45),coul:ORANGE});
    if(T>=tParts0) etiquetteME(c,'parts égales',640,330,50,{z:zoom(T,tParts0,.45),coul:VERT,lueur:T>=tEgales0?1:0});
    tab.maj();
  }
  /* Q1 : trois bidons fermés A 8/8, B 3/4, C 7/8 ; à la réponse, on voit l'huile : A plein, C il manque une part */
  function question1(c,T){ const enR=T>=r1, X=[75,240,405], Y=600;
    const plein=k=>enR?[8,3,7][k]:0;
    [['A',8,tAQ,tHuitQ],['B',4,tBQ,tQuartsQ],['C',8,tCQ,tSeptQ]].forEach(([L,n,tl,tf],k)=>{ if(T<tl&&!enR) return;
      bidonFc38PE(c,X[k],Y,130,320,n,plein(k),{z:enR?1:zoom(T,tl,.4),
        lueurPart:enR?(i=>(k===0&&T>=tPleinesR&&T<tSeptR)?1:(k===2&&T>=tManqueR&&i===7?clign(T,tManqueR):0)):null,coulPart:k===2?'255,135,135':'255,212,59'});
      lettreFc38PE(c,L,X[k],Y+62,{lueur:enR&&k===0&&T>=tA1?1:0});
      if(T>=tf||enR) fractionE(c,[8,3,7][k],n,X[k],108,70,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tf,.4),lueur:enR&&k===0&&T>=tHuitR&&T<tPleinesR?1:0}); });
    if(enR&&T>=tUnR){ ecrire(c,"= 1",X[0],205,62*zz(T,tUnR),OK); }
  }
  /* Q2 : un bidon en 6, rempli à 5/6 ; la pelleteuse demande 1 bidon ; réponse : 1 = 6/6 ; 6 − 5 = 1 ; il manque 1/6 */
  function question2(c,T){ const enR=T>=r2, xb=95, yb=610;
    if(T>=tSalomeQ2||enR) bidonFc38PE(c,xb,yb,160,350,6,5,{z:enR?1:zoom(T,tSalomeQ2,.4),lueurPart:i=>enR&&T>=tManqueR2&&i===5?clign(T,tManqueR2):0,coulPart:'255,135,135'});
    if(T>=tSixQ2||enR) fractionE(c,5,6,xb,140,72,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tSixQ2,.4)});
    if(!enR){
      if(T>=tPelleteuseQ2) pelleteuseFc38PE(c,365,640,.5);
      if(T>=tEntierQ2) etiquetteME(c,`1${NBSP}bidon entier`,345,320,46,{z:zoom(T,tEntierQ2,.45),coul:BLEU});
      if(T>=tCombienQ2) etiquetteME(c,"? sixièmes",350,450,50,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tEntierR2) ecrire(c,'1',330,190,76*zz(T,tEntierR2),OK);
    if(T>=tSixR2) ecrire(c,'=',390,190,70,B);
    if(T>=tSixiemesR2) fractionE(c,6,6,460,190,56,{coulNum:OR,coulDen:BL,z:zoom(T,tSixiemesR2,.4)});
    ligneFc38PE(c,T,375,440,[['6',tSixR2b,B],['−',tMoinsR2,J],['5',tCinqR2,B],['=',tUnR2,B],['1',tUnR2,OK]],76,270);
    if(T>=tSixiemeR2) fractionE(c,1,6,238,300,60,{coul:RG,z:zoom(T,tSixiemeR2,.4)});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Salomé doit prendre'),qa('un bidon plein.'),qa(`Lequel${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('La pelleteuse demande'),qb('un bidon entier.'),qb('Salomé a cinq sixièmes'),qb('de bidon. Combien'),qb('de sixièmes'),qb(`lui manque-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(8,8),tqa('A'),tqa('huitièmes')],[fracH(3,4),tqa('B'),tqa('quarts')],[fracH(7,8),tqa('C'),tqa('huitièmes',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('toutes les parts sont pleines',[mr1('toutes'),mr1('les'),mr1('parts'),mr1('sont'),tPleinesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5',tqb('A'),tqb('cinq',2)],['6',tqb('B'),tqb('six')],['1',tqb('C'),tqb('un',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('il manque un sixième',[mr2('il',1),tManqueR2,mr2('un',3),tSixiemeR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tUn1+.8,'Comparer<br>une fraction à 1');
  return { clips,FIN,titre:"Les bidons de la conductrice d'engins",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,eg,mo,rg,q1,r1,q2,r2,ap,f],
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
