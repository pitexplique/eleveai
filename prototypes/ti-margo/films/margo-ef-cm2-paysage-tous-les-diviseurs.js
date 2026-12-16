/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 03 : « Les dalles de l'étancheur »
   (micro entier_diviseurs_tous), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-tous-les-diviseurs-paysage.json.
   Théo pose 24 dalles carrées en un rectangle sans trou : tour à tour 1 × 24, 2 × 12, 3 × 8, 4 × 6 ; les paires 1 – 24, 2 – 12, 3 – 8, 4 – 6 ;
   1, 2, 3, 4, 6, 8, 12, 24 : 8 diviseurs. 24 ÷ 5 = 4, reste 4 (barré) ; 6 × 4 = 4 × 6 : déjà vu, on s'arrête.
   Q1 : 28 dalles, liste 1, 2, 4, 14, 28, il en manque un : A 7, B 6, C 8 → A (4 × 7 = 28). Q2 : 20 dalles, combien de diviseurs ? A 4, B 6, C 5 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF03P).
   ============================================================ */

/* THÉO, l'étancheur : combinaison grise, genouillères noires, gants orange, une dalle dans les mains ; ≈ 470 px à s = 1 */
function theoEF03P(c,x,yBas,s=1,{T=0,porte=1}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#5c677d'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-44,-112,44,40,10); c.roundRect(0,-112,44,40,10); c.fill();
  c.beginPath(); c.roundRect(-50,-24,48,24,8); c.roundRect(2,-24,48,24,8); c.fill();
  c.fillStyle='#5c677d'; c.beginPath(); c.roundRect(-60,-385,120,205,28); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(-60,-320,120,12);
  const b=porte*6*Math.sin(T*3);
  c.strokeStyle='#5c677d'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-362); c.lineTo(-56,-262+b); c.stroke(); c.beginPath(); c.moveTo(56,-362); c.lineTo(56,-262+b); c.stroke(); c.lineCap='butt';
  if(porte){ c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-70,-276+b,140,46,6); c.fill(); c.stroke(); }
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(-56,-254+b,15,0,7); c.arc(56,-254+b,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-458,43,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-14,-446,6,0,7); c.arc(14,-446,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-446,3.5,0,7); c.arc(14,-446,3.5,0,7); c.fill();
  c.strokeStyle='#2b1a0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une DALLE carrée (x, y = coin haut gauche, côté a) */
function dalleEF03P(c,x,y,a,coul='#d8c3a5'){ c.save(); c.fillStyle=coul; c.strokeStyle='#8d7b68'; c.lineWidth=Math.max(2,a*.06); c.beginPath(); c.roundRect(x+a*.04,y+a*.04,a*.92,a*.92,a*.1); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x+a*.15,y+a*.15,a*.3,a*.1); c.restore(); }
/* Un rectangle de r rangées de n dalles, centré en (cx, cy), côté a ; vue = nombre de dalles posées */
function rectDallesEF03P(c,cx,cy,r,n,a,vue=r*n,coul){ const x0=cx-n*a/2, y0=cy-r*a/2; for(let k=0;k<Math.min(vue,r*n);k++) dalleEF03P(c,x0+(k%n)*a,y0+Math.floor(k/n)*a,a,coul); }
/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleEF03P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000,barre=0}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; });
  if(barre>0){ c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2+8,y); c.lineTo(x-w/2+8+(w-16)*Math.min(1,barre),y); c.stroke(); }
  c.restore(); }
/* Une étiquette réduite pour tenir dans maxW */
function etiquetteEF03P(c,txt,x,y,taille,o={},maxW=580){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.8; c.restore();
  return etiquetteME(c,txt,x,y,taille*Math.min(1,maxW/w),o); }
/* Une ligne de l'ardoise (gauche), réduite si elle dépasse maxW */
function ligneEF03P(c,T,t,txt,x,y,taille,coul,maxW=1060){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  const k=Math.min(zoom(T,t,.2),maxW/w); ecrire(c,txt,x,y,taille*k,coul,'left'); c.restore(); }
/* Une paire « a – b » : deux nombres dans un carton, le second paraît à t1 */
function paireEF03P(c,T,t0,t1,a,b,x,y,taille,coul){ if(T<t0) return; formuleEF03P(c,T,[[t0,a],[t1,' – '],[t1,b]],x,y,taille,{coul}); }

FILMS['tous-les-diviseurs']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.27,'01-rectangles':11.8,'02-paires':9.55,'03-arret':11.89,'04-question':20.53,'04b-reponse':13.77,
    '05-question':14.61,'05b-reponse':10.91,'06-appris':16.38,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-rectangles':1.2,'02-paires':1.2,'03-arret':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re_,pa,ar,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTheo0=m0('Théo'), tEtanch0=m0('étancheur'), tPluie0=m0('pluie'), t240=m0('vingt-quatre'), tRect0=m0('rectangle'), tTrou0=m0('trou');
  const m1=(w,k=1)=>mot('01-rectangles',w,k), t1a=m1('Une'), t1b=m1('vingt-quatre'), t2a=m1('Deux'), t2b=m1('douze'), t3a=m1('Trois'), t3b=m1('huit'), t4a=m1('Quatre'), t4b=m1('six'), tChaque1=m1('Chaque');
  const m2=(w,k=1)=>mot('02-paires',w,k), tP1=m2('un'), tP24=m2('vingt-quatre'), tP2=m2('deux'), tP12=m2('douze'), tP3=m2('trois'), tP8=m2('huit'), tP4=m2('quatre'), tP6=m2('six'),
    tVq2=m2('Vingt-quatre',2), tHuit2=m2('huit',2), tDiv2=m2('diviseurs',2);
  const m3=(w,k=1)=>mot('03-arret',w,k), tCinq3=m3('Cinq'), t243=m3('Vingt-quatre'), tDiv3=m3('divisé'), tCinq3b=m3('cinq',2), tReste3=m3('reste'), tQuatre3=m3('quatre'), tNon3=m3('non'),
    tQuatre3b=m3('quatre',2), tSix3=m3('six'), tSix3b=m3('six',2), tQuatre3c=m3('quatre',3), tListe3=m3('liste');
  const mq1=(w,k=1)=>mot('04-question',w,k), t28Q=mq1('vingt-huit'), tL1=mq1('un'), tL2=mq1('deux'), tL4=mq1('quatre'), tL14=mq1('quatorze'), tL28=mq1('vingt-huit',2), tOublie=mq1('oublié');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tQ1=mr1('Quatre'), tF1=mr1('fois'), tS1=mr1('sept'), t281=mr1('vingt-huit'), tPa1=mr1('un'), tPa28=mr1('vingt-huit',2),
    tPa2=mr1('deux'), tPa14=mr1('quatorze'), tPa4=mr1('quatre',3), tPa7=mr1('sept',3), tSix1=mr1('Six'), tHuit1=mr1('huit'), tReste1=mr1('reste');
  const mq2=(w,k=1)=>mot('05-question',w,k), t20Q=mq2('vingt'), tCombienQ=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tU2=mr2('un'), tV2=mr2('vingt'), tD2=mr2('deux'), tX2=mr2('dix'), tQ2=mr2('quatre'), tC2=mr2('cinq'), tSix2=mr2('Six'), tDivs2=mr2('diviseurs'),
    tA2=mr2('A'), tC2b=mr2('C');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCherA=mA('cherche'), tU=mA('un'), tUf=mA('fois'), tU24=mA('vingt-quatre'), tD=mA('deux'), tDf=mA('fois',2), tD12=mA('douze'), tTr=mA('trois'), tTrf=mA('fois',3),
    tTr8=mA('huit'), tQu=mA('quatre'), tQuf=mA('fois',4), tQu6=mA('six'), tChaqueA=mA('Chaque'), tEtA=mA('Et');
  const finTitre=tTheo0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const PAIRES=[[tP1,tP24,'1','24'],[tP2,tP12,'2','12'],[tP3,tP8,'3','8'],[tP4,tP6,'4','6']];
  const paires24=(c,T,ys,taille,lumiere=-1)=>PAIRES.forEach(([t0,t1,a,b],k)=>paireEF03P(c,T,t0,t1,a,b,ys[k][0],ys[k][1],taille,k===lumiere?VERT:BLEU));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneEF03P(c,T,tCherA,"1. je cherche les produits, dans l'ordre :",40,120,50,CRAIE.jaune);
      formuleEF03P(c,T,[[tU,'1'],[tUf,' × '],[tU24,'24, '],[tD,'2'],[tDf,' × '],[tD12,'12, '],[tTr,'3'],[tTrf,' × '],[tTr8,'8, '],[tQu,'4'],[tQuf,' × '],[tQu6,'6']],540,235,58,{coul:BLEU});
      ligneEF03P(c,T,tChaqueA,'2. chaque produit donne deux diviseurs',40,370,50,CRAIE.ok);
      ligneEF03P(c,T,tEtA,'3. 1 et le nombre lui-même',40,500,50,CRAIE.blanc);
      ligneEF03P(c,T,tEtA+.6,'sont toujours des diviseurs',110,590,50,CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 20 dalles ; réponse : 1 – 20, 2 – 10, 4 – 5, 6 diviseurs */
      ardoise(c); const rep=T>=r2;
      if(!rep){ if(T>=t20Q){ etiquetteME(c,'20 dalles',215,80,54,{z:zoom(T,t20Q,.45),coul:BLEU}); rectDallesEF03P(c,215,330,4,5,60); }
        if(T>=tCombienQ) etiquetteEF03P(c,`combien de diviseurs${NBSP}?`,215,580,48,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); }
      else { paireEF03P(c,T,tU2,tV2,'1','20',215,95,52,BLEU); paireEF03P(c,T,tD2,tX2,'2','10',215,190,52,BLEU); paireEF03P(c,T,tQ2,tC2,'4','5',215,285,52,BLEU);
        if(T>=tSix2) etiquetteME(c,'6 diviseurs',215,385,56,{z:zoom(T,tSix2,.45),coul:VERT,lueur:T<tA2?1:0});
        if(T>=tA2) etiquetteEF03P(c,'✗ A : 1 et 20 oubliés',215,505,40,{z:zoom(T,tA2,.45),coul:ROUGE});
        if(T>=tC2b) etiquetteEF03P(c,'✗ C : un diviseur oublié',215,595,40,{z:zoom(T,tC2b,.45),coul:ROUGE}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 28 dalles, la liste de Théo ; réponse : 4 × 7 = 28, les paires */
      ardoise(c); const rep=T>=r1;
      if(!rep){ if(T>=t28Q){ etiquetteME(c,'28 dalles',215,70,54,{z:zoom(T,t28Q,.45),coul:BLEU}); rectDallesEF03P(c,215,250,4,7,52); }
        formuleEF03P(c,T,[[tL1,'1, '],[tL2,'2, '],[tL4,'4, '],[tL14,'14, '],[tL28,'28']],215,450,54,{maxW:580});
        if(T>=tOublie) etiquetteEF03P(c,'il en manque un',215,570,48,{z:zoom(T,tOublie,.45),coul:ROSE,lueur:1}); }
      else { formuleEF03P(c,T,[[tQ1,'4'],[tF1,' × '],[tS1,'7'],[t281,' = 28']],215,70,60,{lueur:T>=t281&&T<tPa1?1:0});
        paireEF03P(c,T,tPa1,tPa28,'1','28',80,180,50,BLEU); paireEF03P(c,T,tPa2,tPa14,'2','14',80,275,50,BLEU); paireEF03P(c,T,tPa4,tPa7,'4','7',80,370,50,VERT);
        if(T>=t281) rectDallesEF03P(c,335,275,4,7,28,28,'#b2f2bb');
        if(T>=tSix1) formuleEF03P(c,T,[[tSix1,'✗ B : 28 ÷ 6 = 4, '],[tReste1,'reste 4',ROUGE]],215,505,40,{maxW:580});
        if(T>=tHuit1) formuleEF03P(c,T,[[tHuit1,'✗ C : 28 ÷ 8 = 3, '],[tReste1,'reste 4',ROUGE]],215,595,40,{maxW:580}); }
      tab.maj(); return; }

    if(T>=ar){ /* 03 : 5 ? non ; après 4 × 6, on s'arrête */
      ardoise(c);
      if(T<t243){ if(T>=tCinq3) etiquetteME(c,'5 ?',540,140,70,{z:zoom(T,tCinq3,.45),coul:ORANGE}); }
      else formuleEF03P(c,T,[[t243,'24'],[tDiv3,' ÷ '],[tCinq3b,'5'],[tReste3,' = 4, '],[tReste3,'reste ',ROUGE],[tQuatre3,'4',ROUGE]],540,140,70,{barre:T>=tNon3?entreE(T,tNon3,tNon3+.5):0});
      if(T>=tNon3) etiquetteME(c,'non',1060,140,60,{z:zoom(T,tNon3,.45),coul:ROUGE});
      paires24(c,T,[[110,500],[380,500],[650,500],[920,500]],56,T>=tQuatre3b?3:-1);
      formuleEF03P(c,T,[[tSix3b,'6 × 4'],[tQuatre3c,' = 4 × 6'],[tListe3," : déjà vu, on s'arrête"]],540,320,58,{coul:VERT,maxW:1180});
      tab.maj(); return; }

    if(T>=pa){ /* 02 : les paires ; la liste ; 8 diviseurs */
      ardoise(c);
      paires24(c,T,[[300,100],[300,200],[300,300],[300,400]],60);
      if(T>=tP1) etiquetteME(c,'par paires',820,250,60,{z:zoom(T,tP1,.45),coul:ORANGE});
      formuleEF03P(c,T,[[tVq2,'1, 2, 3, 4, 6, 8, 12, 24']],520,530,56);
      if(T>=tHuit2) etiquetteME(c,'8 diviseurs',520,632,54,{z:zoom(T,tHuit2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=re_){ /* 01 : les 24 dalles forment tour à tour 4 rectangles ; les produits s'empilent à droite */
      ardoise(c);
      const R=[[t1a,t1b,1,24,'1 × 24'],[t2a,t2b,2,12,'2 × 12'],[t3a,t3b,3,8,'3 × 8'],[t4a,t4b,4,6,'4 × 6']];
      let k=0; R.forEach((x,i)=>{ if(T>=x[0]) k=i; });
      const [,,rr,nn]=R[k], a=Math.min(660/nn,460/rr);
      rectDallesEF03P(c,290,330,rr,nn,a);
      R.forEach(([t0,t1,,,txt],i)=>{ if(T>=t0) formuleEF03P(c,T,[[t0,txt.split(' × ')[0]],[t1,' × '+txt.split(' × ')[1]]],960,130+i*115,60,{coul:BLEU,lueur:i===k&&T<tChaque1?1:0}); });
      if(T>=tChaque1) etiquetteEF03P(c,'chaque rectangle : 2 diviseurs',290,650,48,{z:zoom(T,tChaque1,.45),coul:VERT},640);
      tab.maj(); return; }

    /* l'accroche : un toit plat ; Théo pose des dalles ; une pile de 24 dalles */
    c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#ced4da'; c.fillRect(-120,300,1300,420); c.fillStyle='#868e96'; c.fillRect(-120,290,1300,14);
    if(T>=tPluie0&&T<t240){ c.strokeStyle='#4dabf7'; c.lineWidth=4; for(let k=0;k<26;k++){ const x=(k*97)%1300-120, y=((T*400+k*61)%300); c.beginPath(); c.moveTo(x,y); c.lineTo(x-8,y+24); c.stroke(); } }
    for(let k=0;k<Math.min(8,Math.max(0,Math.floor((T-tEtanch0)*1.2)));k++) dalleEF03P(c,430+(k%4)*86,470+Math.floor(k/4)*86,84);
    if(T>=t240){ for(let k=0;k<8;k++){ c.fillStyle=k%2?'#c9b28f':'#d8c3a5'; c.strokeStyle='#8d7b68'; c.lineWidth=3; c.beginPath(); c.roundRect(880,560-k*22,200,22,4); c.fill(); c.stroke(); } }
    theoEF03P(c,250,690,1,{T});
    if(T>=tTheo0) etiquetteME(c,'Théo',250,110,56,{z:zoom(T,tTheo0,.45),coul:BLEU});
    if(T>=tEtanch0) etiquetteME(c,'étancheur',560,110,52,{z:zoom(T,tEtanch0,.45),coul:VERT});
    if(T>=t240) etiquetteME(c,'24 dalles',980,330,50,{z:zoom(T,t240,.45),coul:ORANGE});
    if(T>=tRect0) etiquetteME(c,'un rectangle sans trou',760,220,46,{z:zoom(T,tRect0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Il'); const phrase1=[qa('Il en a oublié un.'),qa(`Lequel${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb('Combien de diviseurs'),phraseE(`a 20${NBSP}?`,[t20Q-.18,t20Q])];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A',2),tqa('sept')],['6',tqa('B'),tqa('six')],['8',tqa('C'),tqa('huit')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[phraseE('4 × 7 = 28',[tQ1,tF1,tS1,t281,t281]),phraseE('4 et 7 ensemble',[mr1('quatre',2),mr1('et'),mr1('sept',2),mr1('ensemble')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['4',tqb('A',2),tqb('quatre')],['6',tqb('B'),tqb('six')],['5',tqb('C'),tqb('cinq')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[phraseE('1 – 20, 2 – 10, 4 – 5',[tU2,tU2,tV2,tD2,tD2,tX2,tQ2,tQ2,tC2]),phraseE(`6 diviseurs${NBSP}!`,[tSix2,tDivs2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-paires')-.3,'Tous les<br>diviseurs');
  return { clips,FIN,titre:"Les dalles de l'étancheur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re_,pa,ar,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tHuit2&&T<ar)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
