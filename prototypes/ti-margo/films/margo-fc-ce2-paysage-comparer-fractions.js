/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 37 : « Les cuves du cidrier » (micro ce2_fraction_comparer), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-comparer-fractions-paysage.json.
   Aurélien, cidrier, a deux cuves de même taille. Même bas : 3/8 < 5/8 (je compare le haut). Même haut : 1/6 < 1/3 (plus on partage, plus les parts sont petites).
   Piège : 6 > 3 mais 1/6 < 1/3. Q1 : 4/10 ou 7/10 ? A 4/10, B 7/10, C pareil → B. Q2 : 1/4 ou 1/5 ? A 1/4, B 1/5, C pareil → A.
   Les deux cuves côte à côte, leur fraction au-dessus : le signe « < » se pose entre les deux (la plus petite à gauche).
   Questions et réponses à x < 512. Fractions EMPILÉES. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc37P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc37PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Une cuve en inox graduée en n parts égales, remplie de jus jusqu'à « pris » parts : (x, yBas) = le milieu du fond ; w × h = le corps.
   lueurPart(i) → 0..1 : la part i s'éclaire (contour jaune) */
function cuveFc37PE(c,x,yBas,w,h,n,pris,{z=1,lueur=0,lueurPart=null}={}){ if(z<=0) return; const k=Math.min(1.08,z), W=w*k, H=h*k, yc=yBas-H/2;
  /* les pieds */
  c.fillStyle='#868e96'; c.fillRect(x-W/2+10,yBas-6,14,40); c.fillRect(x+W/2-24,yBas-6,14,40);
  /* le couvercle */
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-H,W/2,16,0,0,7); c.fill(); c.stroke();
  if(n>0) bandePartsE(c,x,yc,W,H,n,pris,{vertical:true,fond:'#e9ecef',bord:'#495057',coul:'#fcc419',lueur,rayon:12});
  else { c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-W/2,yBas-H,W,H,12); c.fill(); c.stroke(); }
  if(lueurPart&&n>0) for(let i=0;i<n;i++){ const l=lueurPart(i); if(l>0){ const ph=H/n, y0=yBas-(i+1)*ph; c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=9; c.beginPath(); c.roundRect(x-W/2+6,y0+5,W-12,ph-10,6); c.stroke(); } }
  /* le robinet */
  c.fillStyle='#495057'; c.fillRect(x+W/2,yBas-34,26,14); c.fillRect(x+W/2+14,yBas-34,12,30); }
/* La cave : mur de pierres, sol de terre, deux tonneaux au fond */
function caveFc37PE(c){ c.fillStyle='#ced4da'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let y=-40,j=0;y<560;y+=70,j++) for(let x=-120+(j%2)*60;x<1180;x+=120){ c.beginPath(); c.roundRect(x+4,y+4,112,62,14); c.stroke(); }
  c.fillStyle='#8d6e4a'; c.fillRect(-120,560,1300,220);
  for(const x of [-40,90]){ c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(x,480,62,82,0,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(x-58,440); c.lineTo(x+58,440); c.moveTo(x-58,520); c.lineTo(x+58,520); c.stroke(); } }
/* Une pomme */
function pommeFc37PE(c,x,y,r){ c.fillStyle='#e03131'; c.beginPath(); c.arc(x-r*.35,y,r*.75,0,7); c.arc(x+r*.35,y,r*.75,0,7); c.fill();
  c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-r*.6); c.lineTo(x+3,y-r*1.05); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+r*.3,y-r*.9,r*.28,r*.12,-.4,0,7); c.fill(); }
/* AURÉLIEN, le cidrier : casquette, chemise à carreaux, grand tablier marron, bottes vertes ; il verse un seau de pommes pressées */
function aurelienFc37PE(c,x,yBas,s=1,{verse=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-44,-120,40,120,8); c.roundRect(4,-120,40,120,8); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-38,-240,32,130,6); c.roundRect(6,-240,32,130,6); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let i=-40;i<=40;i+=26){ c.beginPath(); c.moveTo(i,-428); c.lineTo(i,-205); c.stroke(); } for(let y=-410;y<-205;y+=30){ c.beginPath(); c.moveTo(-56,y); c.lineTo(56,y); c.stroke(); }
  /* le tablier */
  c.fillStyle='#8d5524'; c.beginPath(); c.roundRect(-50,-370,100,250,14); c.fill(); c.fillStyle='#6b4423'; c.fillRect(-30,-300,60,40);
  /* les bras tendus vers la gauche, le seau */
  c.strokeStyle='#c92a2a'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-405); c.lineTo(-120,-350); c.moveTo(40,-405); c.lineTo(-60,-320); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-124,-348,17,0,7); c.arc(-64,-318,17,0,7); c.fill();
  c.save(); c.translate(-150,-340); c.rotate(-.5-verse*.4); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-40,-40); c.lineTo(40,-40); c.lineTo(30,40); c.lineTo(-30,40); c.closePath(); c.fill(); c.stroke(); c.restore();
  if(verse>0){ c.fillStyle='rgba(252,196,25,.9)'; c.beginPath(); c.moveTo(-205,-390); c.quadraticCurveTo(-240,-320,-236,-200); c.lineTo(-220,-200); c.quadraticCurveTo(-222,-320,-190,-380); c.closePath(); c.fill(); }
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  /* la casquette */
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-508,44,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(-66,-514,70,14,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#7a2e0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['comparer-fractions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.825,'01-meme-bas':11.11,'02-meme-haut':10.63,'03-piege':5.735,'04-question':17.92,'04b-reponse':6.675,
    '05-question':16.845,'05b-reponse':11.56,'06-appris':8.735,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-meme-bas':1.0,'02-meme-haut':1.0,'03-piege':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mb,mh,pg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:130px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:1.05em;padding:2px 0"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAurelien0=m0('Aurélien'), tCidrier0=m0('cidrier'), tPommiers0=m0('pommiers'), tJus0=m0('jus'), tDeux0=m0('deux'), tCuves0=m0('cuves'), tMeme0=m0('même'), tTaille0=m0('taille');
  const m1=(w,k=1)=>mot('01-meme-bas',w,k), tTrois1=m1('trois'), tHuit1=m1('huitièmes'), tCinq1=m1('cinq'), tHuit1b=m1('huitièmes',2), tMeme1=m1('Même'), tPartage1=m1('partage'),
    tCompare1=m1('compare'), tHaut1=m1('haut'), tCinq1b=m1('cinq',2), tPlus1=m1('plus'), tTrois1b=m1('trois',2);
  const m2=(w,k=1)=>mot('02-meme-haut',w,k), tTiers2=m2('tiers'), tSixieme2=m2('sixième'), tDeux2=m2('deux'), tHaut2=m2('haut'), tPartage2=m2('partage'), tPetites2=m2('petites'),
    tSixieme2b=m2('sixième',2), tPetit2=m2('petit'), tTiers2b=m2('tiers',2);
  const m3=(w,k=1)=>mot('03-piege',w,k), tAttention3=m3('Attention'), tSix3=m3('six'), tGrand3=m3('grand'), tTrois3=m3('trois'), tMais3=m3('mais'), tSixieme3=m3('sixième'), tPetit3=m3('petit'), tTiers3=m3('tiers');
  const mq1=(w,k=1)=>mot('04-question',w,k), tQuatreQ=mq1('quatre'), tDixQ=mq1('dixièmes'), tSeptQ=mq1('sept'), tDixQ2=mq1('dixièmes',2), tLaquelleQ=mq1('Laquelle'), tJusQ=mq1('jus');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tMemeR=mr1('Même'), tPartageR=mr1('partage'), tDixR=mr1('dixièmes'), tSeptR=mr1('sept'), tPartsR=mr1('parts'), tPlusR=mr1('plus'), tQuatreR=mr1('quatre');
  const mq2=(w,k=1)=>mot('05-question',w,k), tQuartQ2=mq2('quart'), tCinqQ2=mq2('cinquième'), tLaquelleQ2=mq2('Laquelle');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tCinqR2=mr2('cinq'), tPartsR2=mr2('parts'), tPetitesR2=mr2('petites'), tQuatreR2=mr2('quatre'), tUnR2=mr2('un'), tCinquiemeR2=mr2('cinquième'),
    tMoinsR2=mr2('moins'), tQuartR2=mr2('quart'), tCinqR2b=mr2('Cinq',2), tGrandR2=mr2('grand'), tPartR2=mr2('part'), tPetiteR2=mr2('petite');
  const mA=(w,k=1)=>mot('06-appris',w,k), tMemeA=mA('Même'), tBasA=mA('bas'), tGrandeA=mA('grande'), tHautA=mA('haut'), tMemeA2=mA('Même',2), tHautA2=mA('haut',2), tBasA2=mA('bas',2), tPetitesA=mA('petites');
  const finTitre=tAurelien0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>Math.min(1.06,zoom(T,t,.4));
  /* un anneau jaune autour d'un nombre (le haut ou le bas d'une fraction) */
  const anneau=(c,x,y,r)=>{ c.strokeStyle=J; c.lineWidth=6; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc37PE(c,T,500,205,[['même bas',tBasA,OR],[':',tBasA,B]],66,900);
      ligneFc37PE(c,T,500,290,[['le plus grand haut',tGrandeA,B],['gagne',tHautA,OK]],62,960);
      ligneFc37PE(c,T,500,430,[['même haut',tHautA2,BL],[':',tHautA2,B]],66,900);
      ligneFc37PE(c,T,500,515,[['le plus petit bas',tBasA2,B],['gagne',tPetitesA,OK]],62,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pg){ /* 03 : le piège, 6 > 3 mais 1/6 < 1/3 */
      if(T>=tAttention3) etiquetteME(c,`Attention${NBSP}!`,500,80,60,{z:zoom(T,tAttention3,.45),coul:'#c92a2a',lueur:1});
      ligneFc37PE(c,T,500,240,[['6',tSix3,B],['>',tGrand3,J],['3',tTrois3,B]],120,800);
      if(T>=tMais3) ecrire(c,'mais',160,470,72*zz(T,tMais3),RG);
      if(T>=tSixieme3) fractionE(c,1,6,400,470,96,{coulDen:BL,z:zoom(T,tSixieme3,.4)});
      if(T>=tPetit3) ecrire(c,'<',560,470,110*zz(T,tPetit3),J);
      if(T>=tTiers3) fractionE(c,1,3,720,470,96,{coulDen:BL,z:zoom(T,tTiers3,.4)});
      tab.maj(); return; }
    if(T>=mh){ /* 02 : même haut : 1/6 à gauche, 1/3 à droite ; plus on partage, plus les parts sont petites */
      const enP=T>=tPartage2;
      if(T>=tTiers2) cuveFc37PE(c,810,640,180,360,3,1,{z:zoom(T,tTiers2,.4),lueurPart:i=>enP&&i===0?1:0});
      if(T>=tSixieme2) cuveFc37PE(c,190,640,180,360,6,1,{z:zoom(T,tSixieme2,.4),lueurPart:i=>enP&&i===0?1:0});
      if(T>=tTiers2) fractionE(c,1,3,810,150,80,{coulNum:OR,coulDen:BL,z:zoom(T,tTiers2,.4)});
      if(T>=tSixieme2) fractionE(c,1,6,190,150,80,{coulNum:OR,coulDen:BL,z:zoom(T,tSixieme2,.4)});
      if(T>=tHaut2){ anneau(c,190,102,46); anneau(c,810,102,46); }
      if(T>=tPetites2) etiquetteME(c,'parts plus petites',500,420,40,{z:zoom(T,tPetites2,.45),coul:BLEU});
      if(T>=tPetit2) ecrire(c,'<',500,150,110*zz(T,tPetit2),J);
      tab.maj(); return; }
    if(T>=mb){ /* 01 : même bas : 3/8 à gauche, 5/8 à droite ; je compare le haut */
      if(T>=mb) cuveFc37PE(c,190,640,180,360,8,T>=tTrois1?3:0,{z:zoom(T,mb,.4),lueurPart:i=>T>=tTrois1b&&i<3?.8:0});
      if(T>=mb) cuveFc37PE(c,810,640,180,360,8,T>=tCinq1?5:0,{z:zoom(T,mb,.4),lueurPart:i=>T>=tCinq1b&&T<tTrois1b&&i<5?1:0});
      if(T>=tHuit1) fractionE(c,3,8,190,150,80,{coulNum:OR,coulDen:BL,z:zoom(T,tHuit1,.4)});
      if(T>=tHuit1b) fractionE(c,5,8,810,150,80,{coulNum:OR,coulDen:BL,z:zoom(T,tHuit1b,.4)});
      if(T>=tMeme1) etiquetteME(c,'même partage',500,420,48,{z:zoom(T,tMeme1,.45),coul:BLEU,lueur:T<tCompare1?1:0});
      if(T>=tHaut1){ anneau(c,190,102,46); anneau(c,810,102,46); }
      if(T>=tTrois1b) ecrire(c,'<',500,150,110*zz(T,tTrois1b),J);
      tab.maj(); return; }
    /* l'accroche : la cave, Aurélien verse le jus, deux cuves de même taille */
    caveFc37PE(c);
    if(T>=tPommiers0) for(let i=0;i<5;i++) pommeFc37PE(c,560+i*58,640,26);
    if(T>=tCuves0){ cuveFc37PE(c,240,600,160,300,8,0,{z:zoom(T,tCuves0-.2,.4)}); cuveFc37PE(c,500,600,160,300,8,0,{z:zoom(T,tCuves0,.4)}); }
    aurelienFc37PE(c,900,720,.95,{verse:T>=tJus0?Math.min(1,(T-tJus0)/.6):0});
    if(T>=tAurelien0) etiquetteME(c,'Aurélien',400,70,62,{z:zoom(T,tAurelien0,.45),coul:BLEU});
    if(T>=tCidrier0) etiquetteME(c,'cidrier',400,165,58,{z:zoom(T,tCidrier0,.45),coul:ORANGE});
    if(T>=tMeme0) etiquetteME(c,'même taille',370,250,52,{z:zoom(T,tMeme0,.45),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 : cuve 4/10 à gauche, 7/10 à droite ; réponse : même partage, 4/10 < 7/10 */
  function question1(c,T){ const enR=T>=r1;
    if(T>=tDixQ||enR) cuveFc37PE(c,110,590,140,320,10,4,{z:enR?1:zoom(T,tDixQ,.4)});
    if(T>=tDixQ2||enR) cuveFc37PE(c,370,590,140,320,10,7,{z:enR?1:zoom(T,tDixQ2,.4),lueurPart:i=>enR&&T>=tSeptR&&i<7?1:0});
    if(T>=tDixQ) fractionE(c,4,10,110,140,62,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tDixQ,.4)});
    if(T>=tDixQ2) fractionE(c,7,10,370,140,62,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tDixQ2,.4)});
    if(!enR){ if(T>=tLaquelleQ) etiquetteME(c,'le plus de jus ?',240,670,40,{z:zoom(T,tLaquelleQ,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tMemeR) etiquetteME(c,'même partage',240,670,40,{z:zoom(T,tMemeR,.45),coul:BLEU});
    if(T>=tSeptR) anneau(c,370,103,38);
    if(T>=tQuatreR) ecrire(c,'<',240,140,96*zz(T,tQuatreR),J);
  }
  /* Q2 : cuve 1/5 à gauche, 1/4 à droite ; réponse : en cinq, les parts sont plus petites : 1/5 < 1/4 */
  function question2(c,T){ const enR=T>=r2;
    if(T>=tCinqQ2||enR) cuveFc37PE(c,110,590,140,320,5,1,{z:enR?1:zoom(T,tCinqQ2,.4),lueurPart:i=>enR&&T>=tPartsR2&&i===0?1:0});
    if(T>=tQuartQ2||enR) cuveFc37PE(c,370,590,140,320,4,1,{z:enR?1:zoom(T,tQuartQ2,.4),lueurPart:i=>enR&&T>=tQuatreR2&&i===0?1:0});
    if(T>=tCinqQ2) fractionE(c,1,5,110,140,62,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tCinqQ2,.4)});
    if(T>=tQuartQ2) fractionE(c,1,4,370,140,62,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tQuartQ2,.4)});
    if(!enR){ if(T>=tLaquelleQ2) etiquetteME(c,'le plus de jus ?',240,670,40,{z:zoom(T,tLaquelleQ2,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tPetitesR2) etiquetteME(c,'parts plus petites',240,670,40,{z:zoom(T,tPetitesR2,.45),coul:BLEU});
    if(T>=tMoinsR2) ecrire(c,'<',240,140,96*zz(T,tMoinsR2),J);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Une cuve est remplie'),qa('aux quatre dixièmes,'),qa("l'autre aux sept dixièmes."),qa('Laquelle contient'),qa(`le plus de jus${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Une cuve est remplie'),qb('à un quart,'),qb("l'autre à un cinquième."),qb('Laquelle contient'),qb(`le plus de jus${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(4,10),tqa('A'),tqa('dixièmes',3)],[fracH(7,10),tqa('B'),tqa('dixièmes',4)],['pareil',tqa('C'),tqa('pareil')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('sept parts, plus que quatre',[tSeptR,tPartsR,tPlusR,mr1('que'),tQuatreR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracH(1,4),tqb('A'),tqb('quart',2)],[fracH(1,5),tqb('B'),tqb('cinquième',2)],['pareil',tqb('C'),tqb('pareil')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`un cinquième, moins qu'un quart`,[tUnR2,tCinquiemeR2,tMoinsR2,mr2("qu'un"),tQuartR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTrois1b+.8,'Comparer<br>deux fractions');
  return { clips,FIN,titre:'Les cuves du cidrier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mb,mh,pg,q1,r1,q2,r2,ap,f],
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
