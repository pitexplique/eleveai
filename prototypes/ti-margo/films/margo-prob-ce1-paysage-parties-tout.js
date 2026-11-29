/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 02 : « Les légumes de la maraîchère » (micro ce1_probleme_add_sous), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-parties-tout-paysage.json.
   La caisse d'Inès : 35 légumes (rangées de 10), 20 tomates, combien de courgettes ? Schéma en barre « 35 » / « 20 » et « ? ».
   Je cherche une part : 35 − 20 = 15 ; je vérifie : 20 + 15 = 35.
   Questions : 26 salades le matin + 17 l'après-midi → C (43) ; 50 fraisiers, 32 en fleur → A (18).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Inès, la maraîchère : chapeau de paille, tablier vert, bottes ; (x, yBas) = les pieds ; ≈ 380 px de haut à s = 1 */
function maraichereOp2E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-32,-70,28,70,6); c.roundRect(4,-70,28,70,6); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(-30,-130,26,62); c.fillRect(4,-130,26,62);
  c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.roundRect(-38,-220,76,110,12); c.fill(); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-20,-196,40,28,6); c.fill();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#e03131'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-64,-160); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-66,-150,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-298,14,0,7); c.arc(30,-298,14,0,7); c.fill();
  c.fillStyle='#ffe066'; c.strokeStyle='#b08900'; c.lineWidth=4;
  c.beginPath(); c.ellipse(0,-330,84,16,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-34,-372,68,44,14); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-34,-344,68,10);
  c.restore(); }
/* Une tomate (centre, rayon) et une courgette couchée (centre, demi-longueur) */
function tomateOp2E(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.45,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8a1c1c'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-r*.35,y-r*.35,r*.2,r*.28,-.5,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*1.257; c.ellipse(x+Math.cos(a)*r*.25,y-r*.8+Math.sin(a)*r*.15,r*.28,r*.1,a,0,7); } c.fill(); }
function courgetteOp2E(c,x,y,L,{z=1,lueur=0}={}){ if(z<=0) return; L*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(x,y,L*1.25,L*.65,0,0,7); c.fill(); }
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=2.5; c.beginPath(); c.ellipse(x,y,L,L*.36,-.12,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(192,235,117,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-L*.7,y); c.lineTo(x+L*.6,y-L*.12); c.stroke();
  c.fillStyle='#868e96'; c.fillRect(x+L*.92,y-L*.2,L*.18,L*.14); }
/* Une cagette de 10 salades (2 rangées de 5) : (x, y) = le centre */
function cagetteOp2E(c,x,y,w,{z=1,lueur=0,n=10}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z); c.scale(k,k); const h=w*.42;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-h/2-24,w+24,h+36,16); c.fill(); }
  for(let i=0;i<n;i++) saladeE(c,-w*.4+(i%5)*w*.2,-h*.02+Math.floor(i/5)*h*.32-h*.18,w*.085);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h*.05,w,h*.55,6); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.6)'; c.beginPath(); c.moveTo(-w/2,h*.22); c.lineTo(w/2,h*.22); c.stroke(); c.restore(); }
/* Un plant de fraisier (x, yBas ; r) ; fleur = une fleur blanche au milieu */
function fraisierOp2E(c,x,yBas,r,{fleur=false,z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z); const y=yBas-r*.7;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
  c.fillStyle='#37b24d'; c.strokeStyle='#1b5e20'; c.lineWidth=2;
  for(const [dx,dy] of [[-.55,.1],[.55,.1],[0,-.35]]){ c.beginPath(); c.ellipse(x+dx*r,y+dy*r,r*.55,r*.42,dx,0,7); c.fill(); c.stroke(); }
  if(fleur){ c.fillStyle='#fff'; for(let k=0;k<5;k++){ const a=k*1.2566; c.beginPath(); c.arc(x+Math.cos(a)*r*.32,y-r*.1+Math.sin(a)*r*.32,r*.26,0,7); c.fill(); }
    c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y-r*.1,r*.18,0,7); c.fill(); } }
/* Un petit soleil (levant = moitié sous l'horizon) */
function soleilOp2E(c,x,y,r,levant){ c.save(); if(levant){ c.beginPath(); c.rect(x-r*2,y-r*2,r*4,r*2); c.clip(); }
  c.strokeStyle='#fab005'; c.lineWidth=5; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25); c.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6); c.stroke(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore();
  if(levant){ c.strokeStyle='#e9c46a'; c.lineWidth=5; c.beginPath(); c.moveTo(x-r*1.8,y); c.lineTo(x+r*1.8,y); c.stroke(); } }

FILMS['parties-tout']=function(outils){
  const DUR={'00-accroche':13.675,'01-tout-parts':7.25,'02-calcul':8.98,'03-verifier':6.435,'04-question':17.085,'04b-reponse':9.045,
    '05-question':18.135,'05b-reponse':10.225,'06-appris':11.325,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tout-parts':1.2,'02-calcul':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tp,ca,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0("J'aide"), tInes0=m0('Inès'), tCaisse0=m0('caisse'), tTrenteC0=m0('trente-cinq'), tTomates0=m0('tomates'), tCourg0=m0('courgettes'), tVingt0=m0('vingt'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-tout-parts',w,n), tTout1=m1('tout'), tTrenteC1=m1('trente-cinq'), tTomates1=m1('tomates'), tCourg1=m1('courgettes'), tParts1=m1('parts');
  const m2=(w,n=1)=>mot('02-calcul',w,n), tTout2=m2('tout'), tPart2=m2('part'), tAutre2=m2("l'autre"), tEnleve2=m2("j'enlève"), tTrenteC2=m2('Trente-cinq'), tMoins2=m2('moins'), tVingt2=m2('vingt'), tQuinze2=m2('quinze');
  const m3=(w,n=1)=>mot('03-verifier',w,n), tVerifie=m3('vérifie'), tVingt3=m3('vingt'), tPlus3=m3('plus'), tQuinze3=m3('quinze'), tTrenteC3=m3('trente-cinq'), tRefont=m3('refont');
  const mq1=(w,n=1)=>mot('04-question',w,n), tVingtSixQ=mq1('vingt-six'), tMatinQ=mq1('matin'), tDixSeptQ=mq1('dix-sept'), tApmQ=mq1("l'après-midi"), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tReunit=mr1('réunit'), tVingtSix1=mr1('Vingt-six'), tPlus1=mr1('plus'), tDixSept1=mr1('dix-sept'), tQuaranteT1=mr1('quarante-trois');
  const mq2=(w,n=1)=>mot('05-question',w,n), tChampQ=mq2('champ'), tCinquanteQ=mq2('cinquante'), tTrenteDQ=mq2('Trente-deux'), tFleurQ=mq2('fleur'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tTout2r=mr2('tout'), tPart2r=mr2('part'), tCinquante2=mr2('cinquante',2), tMoins2r=mr2('moins'), tTrenteD2=mr2('trente-deux'), tDixHuit2=mr2('dix-huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tToutA=mA('tout'), tPartsA=mA('parts'), tToutA2=mA('tout',2), tAjouteA=mA("J'ajoute"), tPartA=mA('part'), tEnleveA=mA("J'enlève");
  const finTitre=tJe-.08;

  /* la caisse : 4 rangées de 10 (2 de tomates, 1 de courgettes + 5) ; (x de la 1re colonne, pas, y des rangées) */
  const CX0=312, CP=76, CY=[365,445,530,610];
  function caisse(c,T,{lueT=0,lueC=0}={}){
    c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=6; c.beginPath(); c.roundRect(CX0-55,320,10*CP+34,340,16); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(CX0-45,330,10*CP+14,320);
    for(let k=0;k<35;k++){ const tom=k<20, t=(tom?tTomates0:tCourg0)+(tom?k:k-20)*.04; if(T<t-.5&&T<tp) continue;
      const x=CX0+(k%10)*CP, y=CY[Math.floor(k/10)], z=T>=tp?1:zoom(T,t-.5,.35);
      if(tom) tomateOp2E(c,x,y,30,{z,lueur:lueT}); else courgetteOp2E(c,x,y,34,{z,lueur:lueC}); }
    c.fillStyle='#d9a066'; c.strokeStyle='#6b3a10'; c.lineWidth=5; c.beginPath(); c.roundRect(CX0-55,640,10*CP+34,40,8); c.fill(); c.stroke(); }
  function barre(c,T,{x=150,y=30,w=860,h=80,taille=60,tout,p1,p2,v1,v2,t0,c1='rgba(224,49,49,.45)',c2='rgba(81,207,102,.4)',q2=0}){
    if(T<t0) return; const u=entreE(T,t0,t0+.6);
    return barreE(c,x,y,w,h,{tout:u>=1?tout:null,parts:[[p1,v1,c1],[p2,v2,c2]],u,taille,qLueur:q2}); }

  /* question 1 : le matin 2 cagettes + 6 salades, l'après-midi 1 cagette + 7 ; la barre « ? » au-dessus */
  function salades(c,T){
    const lueM=T>=r1&&T>=tVingtSix1&&T<tPlus1+.3?.7:0, lueA=T>=r1&&T>=tDixSept1&&T<tQuaranteT1?.7:0;
    const tout=T>=r1&&T>=tQuaranteT1?'43':(T>=tCombienQ?'?':null);
    barre(c,T,{x:20,y:20,w:440,h:70,taille:52,tout,p1:T>=tVingtSixQ?'26':null,p2:T>=tDixSeptQ?'17':null,v1:26,v2:17,t0:tVingtSixQ-.3,
      c1:'rgba(255,212,59,.35)',c2:'rgba(255,146,43,.35)',q2:T<r1&&T>=tCombienQ?1:0});
    if(T>=tMatinQ){ soleilOp2E(c,125,250,26,true); }
    if(T>=tApmQ){ soleilOp2E(c,355,215,26,false); }
    [[125,330],[125,425]].forEach(([x,y],i)=>{ const t=tVingtSixQ+i*.15; if(T>=t) cagetteOp2E(c,x,y,200,{z:T>=r1?1:zoom(T,t,.4),lueur:lueM}); });
    for(let i=0;i<6;i++){ const t=tVingtSixQ+.3+i*.06; if(T>=t) saladeE(c,48+(i%3)*76,545+Math.floor(i/3)*72,27,T>=r1?1:zoom(T,t,.35),lueM); }
    if(T>=tDixSeptQ) cagetteOp2E(c,355,330,200,{z:T>=r1?1:zoom(T,tDixSeptQ,.4),lueur:lueA});
    for(let i=0;i<7;i++){ const t=tDixSeptQ+.3+i*.06; if(T>=t) saladeE(c,280+(i%4)*52,440+Math.floor(i/4)*72,25,T>=r1?1:zoom(T,t,.35),lueA); }
    if(T>=r1&&T>=tVingtSix1){ bandeauE(c,240,660,450,84,entreE(T,tVingtSix1-.2,tVingtSix1+.1));
      formuleE(c,T,240,660,['26','+','17','=','43'],[tVingtSix1,tPlus1,tDixSept1,tQuaranteT1,tQuaranteT1],62,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
  }
  /* question 2 : 5 rangs de 10 fraisiers ; 32 en fleur (les 3 premiers rangs et 2 plants) */
  function fraisiers(c,T){
    const p2=T>=r2&&T>=tDixHuit2?'18':(T>=tCombienQ2?'?':null);
    barre(c,T,{x:20,y:20,w:440,h:70,taille:52,tout:'50',p1:T>=tTrenteDQ?'32':null,p2,v1:32,v2:18,t0:tCinquanteQ,c1:'rgba(255,255,255,.3)',c2:'rgba(81,207,102,.35)',q2:T<r2&&T>=tCombienQ2?1:0});
    c.fillStyle='#8a5a2b'; for(let j=0;j<5;j++) c.fillRect(14,262+j*86,452,14);
    for(let k=0;k<50;k++){ const t=tChampQ+k*.025; if(T<t) continue; const fl=k<32&&T>=tTrenteDQ+(k*.02);
      fraisierOp2E(c,36+(k%10)*45.5,268+Math.floor(k/10)*86,21,{fleur:fl,z:T>=r2?1:zoom(T,t,.35),lueur:T>=r2&&k>=32&&T>=tDixHuit2?.8:(T>=r2&&k>=32&&T>=tPart2r&&T<tCinquante2?.5:0)}); }
    if(T>=r2&&T>=tCinquante2){ bandeauE(c,240,672,450,80,entreE(T,tCinquante2-.2,tCinquante2+.1));
      formuleE(c,T,240,672,['50','−','32','=','18'],[tCinquante2,tMoins2r,tTrenteD2,tDixHuit2,tDixHuit2],60,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* le tout en haut, les parts en dessous */
      barre(c,T,{x:228,y:70,w:600,h:96,taille:70,tout:'35',p1:T>=tPartsA?'20':null,p2:T>=tPartsA?'?':null,v1:20,v2:15,t0:ap+.2});
      if(T>=tToutA) ecrire(c,'le tout',120,118,48*zoom(T,tToutA,.4),CRAIE.jaune);
      if(T>=tPartsA) ecrire(c,'les parts',120,232,48*zoom(T,tPartsA,.4),CRAIE.jaune);
      if(T>=tToutA2) ecrire(c,'je cherche le tout :',528,400,56*zoom(T,tToutA2,.4),CRAIE.blanc);
      if(T>=tAjouteA) ecrire(c,"j'ajoute les parts",528,470,62*zoom(T,tAjouteA,.4),CRAIE.ok);
      if(T>=tPartA) ecrire(c,'je cherche une part :',528,570,56*zoom(T,tPartA,.4),CRAIE.blanc);
      if(T>=tEnleveA) ecrire(c,"j'enlève l'autre part du tout",528,640,58*zoom(T,tEnleveA,.4),'#ff8787');
      tab.maj(); return; }
    if(T>=q2){ fraisiers(c,T); tab.maj(); return; }
    if(T>=q1){ salades(c,T); tab.maj(); return; }

    /* le champ au matin, des rangs bien droits */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#b5854b'; c.fillRect(0,250,1056,470);
    c.strokeStyle='#8a5a2b'; c.lineWidth=6; for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(0,270+k*66); c.lineTo(1056,270+k*66); c.stroke(); }
    if(T<tp) maraichereOp2E(c,130,700,1.12,{z:zoom(T,tInes0-.3,.4),salut:T>=tInes0&&T<tInes0+1.6?1:0,T});
    if(T>=tCaisse0-.3||T>=tp) caisse(c,T,{lueT:T>=tp&&T>=tTomates1&&T<tCourg1?.6:0,lueC:(T>=tp&&T>=tCourg1&&T<tParts1)||(T>=ca&&T>=tQuinze2&&T<ve)?.7:0});
    if(T<tp){
      if(T>=tTrenteC0) rondNombreE(c,'35',660,90,56,{z:zoom(T,tTrenteC0,.5)});
      if(T>=tVingt0) rondNombreE(c,'20',CX0+4.5*CP,262,40,{z:zoom(T,tVingt0,.5),coul:'#ff8787'});
      if(T>=tCombien0) rondNombreE(c,'?',CX0+7*CP,262,40,{z:zoom(T,tCombien0,.5),coul:CRAIE.ok}); }
    else {
      c.fillStyle='rgba(30,58,44,.93)'; c.beginPath(); c.roundRect(14,8,1028,300,22); c.fill();
      const p2=T>=ca&&T>=tQuinze2?'15':(T>=tCourg1?'?':null);
      barre(c,T,{tout:'35',p1:T>=tTomates1?'20':null,p2,v1:20,v2:15,t0:tTout1,q2:T>=ca&&T>=tAutre2&&T<tQuinze2?1:0});
      if(T>=tTout1&&T<ca) ecrire(c,'le tout',75,72,40,CRAIE.jaune);
      if(T>=tParts1&&T<ca) ecrire(c,'les parts',75,170,40,CRAIE.jaune);
      if(T>=ca&&T<ve&&T>=tEnleve2&&T<tTrenteC2) ecrire(c,"une part → j'enlève",580,262,52*zoom(T,tEnleve2,.4),'#ff8787');
      if(T>=ca&&T<ve&&T>=tTrenteC2){ bandeauE(c,580,262,520,80,1);
        formuleE(c,T,580,262,['35','−','20','=','15'],[tTrenteC2,tMoins2,tVingt2,tQuinze2,tQuinze2],66,[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]); }
      if(T>=ve&&T>=tVingt3){ bandeauE(c,580,262,520,80,1);
        formuleE(c,T,580,262,['20','+','15','=','35'],[tVingt3,tPlus3,tQuinze3,tTrenteC3,tTrenteC3],66,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=ve&&T>=tRefont){ c.strokeStyle=CRAIE.jaune; c.lineWidth=8; c.beginPath(); c.roundRect(138,18,884,206,20); c.stroke(); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de salades en tout ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien ne sont pas en fleur ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['9',tqa('A'),tqa('neuf')],['33',tqa('B'),tqa('trente-trois')],['43',tqa('C'),tqa('quarante-trois')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('26 + 17 = 43',[tVingtSix1,tPlus1,tDixSept1,tQuaranteT1,tQuaranteT1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['18',tqb('A'),tqb('dix-huit')],['82',tqb('B'),tqb('quatre-vingt-deux')],['22',tqb('C'),tqb('vingt-deux')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('50 − 32 = 18',[tCinquante2,tMoins2r,tTrenteD2,tDixHuit2,tDixHuit2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-calcul')-.6,'Le tout et<br>les parts');
  return { clips,FIN,titre:'Les légumes de la maraîchère',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tp,ca,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=ve&&T>=tRefont)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
