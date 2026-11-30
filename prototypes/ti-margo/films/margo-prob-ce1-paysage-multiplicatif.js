/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 05 : « Le miel de l'apicultrice » (micro ce1_probleme_multiplicatif), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-multiplicatif-paysage.json.
   Clara range ses pots : 4 cartons de 6 pots → des groupes égaux ; 6 + 6 + 6 + 6 = 24 ; plus vite : 4 × 6 = 24.
   Questions : 5 ruches de 10 cadres → C (5 × 10 = 50) ; 3 rangées de 8 pots → B (8, 16, 24 ; 3 × 8 = 24).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Clara, l'apicultrice : combinaison blanche, chapeau à voile, gants jaunes ; (x, yBas) = les pieds ; ≈ 400 px à s = 1 */
function apicultriceOp5E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.fillRect(-32,-130,28,112); c.fillRect(4,-130,28,112); c.strokeRect(-32,-130,28,112); c.strokeRect(4,-130,28,112);
  c.beginPath(); c.roundRect(-50,-270,100,152,24); c.fill(); c.stroke();
  c.strokeStyle='#adb5bd'; c.beginPath(); c.moveTo(0,-262); c.lineTo(0,-130); c.stroke();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#f1f3f5'; c.lineWidth=24; c.lineCap='round';
  c.beginPath(); c.moveTo(-46,-248); c.lineTo(-66,-162); c.stroke();
  c.beginPath(); c.moveTo(46,-248); c.lineTo(46+30*Math.cos(-.9*a+1.2),-248+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-68,-152,15,0,7); c.arc(46+32*Math.cos(-.9*a+1.2),-248+96*Math.sin(1.2-1.9*a),15,0,7); c.fill();
  c.fillStyle='#f3c9a0'; c.beginPath(); c.arc(0,-306,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-310,4.5,0,7); c.arc(12,-310,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-298,12,.3,2.8); c.stroke();
  /* le voile (grillage clair) et le chapeau */
  c.fillStyle='rgba(222,226,230,.45)'; c.strokeStyle='rgba(73,80,87,.5)'; c.lineWidth=1.5; c.beginPath(); c.roundRect(-46,-350,92,84,14); c.fill();
  for(let u=-40;u<=40;u+=10){ c.beginPath(); c.moveTo(u,-348); c.lineTo(u,-268); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-350,70,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-32,-388,64,40,14); c.fill(); c.stroke();
  c.restore(); }
/* Un pot de miel (x, yBas, w) */
function potMielOp5E(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.12,z); c.scale(k,k); const h=w*1.15;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(0,-h/2,w*.85,h*.75,0,0,7); c.fill(); }
  c.fillStyle='#f59f00'; c.strokeStyle='#b35c00'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-w/2,-h*.82,w,h*.82,w*.18); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(-w*.34,-h*.58,w*.68,h*.3,4); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-w*.42,-h,w*.84,h*.2,4); c.fill();
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-w*.38,-h*.75,w*.1,h*.5); c.restore(); }
/* Un carton ouvert de 6 pots (2 rangées de 3) : (x, yBas = le bas du carton, w) */
function cartonPotsOp5E(c,x,yBas,w,{z=1,lueur=0,n=6}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.1,z); c.scale(k,k); const h=w*.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-h-w*.6,w+28,h+w*.66,18); c.fill(); }
  for(let i=0;i<n;i++){ const rg=Math.floor(i/3); potMielOp5E(c,-w*.3+(i%3)*w*.3,-h*.62+rg*h*.42-(1-rg)*h*.05,w*.25); }
  c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h*.6,w,h*.6,6); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-w/2,-h*.6); c.lineTo(-w/2-18,-h*.95); c.lineTo(-w/2+10,-h*.6); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(w/2,-h*.6); c.lineTo(w/2+18,-h*.95); c.lineTo(w/2-10,-h*.6); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une ruche en bois (x, yBas, w) */
function rucheOp5E(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.1,z); c.scale(k,k); const h=w*1.05;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h-24,w+20,h+30,14); c.fill(); }
  c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; for(let j=0;j<3;j++){ c.beginPath(); c.rect(-w/2,-h*(j+1)/3.4-h*.02,w,h/3.4); c.fill(); c.stroke(); }
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-w*.6,-h*.9); c.lineTo(0,-h*1.12); c.lineTo(w*.6,-h*.9); c.closePath(); c.fill();
  c.fillStyle='#5c3a1e'; c.fillRect(-w*.18,-h*.1,w*.36,h*.07); c.restore(); }
/* Un cadre de cire (rectangle à alvéoles) */
function cadreCireOp5E(c,x,y,w,h,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.fillRect(-w/2-4,-h/2-3,w+8,h+6); }
  c.fillStyle='#8a5a2b'; c.fillRect(-w/2,-h/2,w,h); c.fillStyle='#fcc419'; c.fillRect(-w/2+4,-h/2+3,w-8,h-6);
  c.fillStyle='rgba(230,119,0,.5)'; for(let u=-w/2+8;u<w/2-4;u+=8) c.fillRect(u,-h/2+4,3,h-8); c.restore(); }
/* Une abeille qui vole doucement */
function abeilleOp5E(c,x,y,s,T,k){ const dx=Math.sin(T*.9+k)*30, dy=Math.sin(T*1.7+k*2)*14; c.save(); c.translate(x+dx,y+dy); c.scale(s,s);
  c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-4,-12,8,12,-.4,0,7); c.ellipse(6,-12,8,12,.4,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(0,0,14,10,0,0,7); c.fill(); c.fillStyle='#212529'; c.fillRect(-4,-9,4,18); c.fillRect(5,-8,3,16); c.restore(); }

FILMS['multiplicatif']=function(outils){
  const DUR={'00-accroche':12.955,'01-pareil':5.27,'02-ajouter':6.23,'03-fois':8.675,'04-question':16.845,'04b-reponse':10.955,
    '05-question':15.095,'05b-reponse':9.025,'06-appris':11.585,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pareil':1.2,'02-ajouter':1.2,'03-fois':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,aj,fo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tClara0=m0('Clara'), tPots0=m0('pots'), tQuatre0=m0('Quatre'), tSix0=m0('six'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-pareil',w,n), tTous1=m1('Tous'), tSix1=m1('six'), tEgaux1=m1('égaux');
  const m2=(w,n=1)=>mot('02-ajouter',w,n), tAjouter2=m2('ajouter'), S2=[1,2,3,4].map(i=>m2('six',i)), P2=[1,2,3].map(i=>m2('plus',i)), tVingtQ2=m2('vingt-quatre');
  const m3=(w,n=1)=>mot('03-fois',w,n), tQuatre3=m3('quatre'), tGroupes3=m3('groupes'), tQuatre3b=m3('quatre',2), tFois3=m3('fois'), tSix3b=m3('six',2), tVingtQ3=m3('Vingt-quatre'), tMulti3=m3('multiplication');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCinqQ=mq1('cinq'), tRucheQ=mq1('ruche'), tDixQ=mq1('dix'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tGroupes1=mr1('groupes'), tCinq1=mr1('Cinq',2), tFois1=mr1('fois'), tDix1=mr1('dix',2), tCinquante1=mr1('cinquante'), tA1=mr1('A');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ=mq2('trois'), tHuitQ=mq2('huit'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tHuit2=mr2('Huit'), tSeize2=mr2('seize'), tVingtQ2r=mr2('vingt-quatre'), tTrois2=mr2('Trois'), tFois2=mr2('fois'), tHuit2b=mr2('huit',2), tVingtQ2b=mr2('vingt-quatre',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tPareilsA=mA('pareils'), tCompteA=mA('compte'), tCompte2A=mA('compte',2), tMultiplieA=mA('multiplie'), tQuatreA=mA('Quatre'), tFoisA=mA('fois'), tSixA=mA('six'), SA=[2,3,4,5].map(i=>mA('six',i)), PA=[1,2,3].map(i=>mA('plus',i));
  const finTitre=tJe-.08;

  /* les 4 cartons de 6 pots */
  const CX=[410,590,770,950], CYB=600, CW=160;
  function cartons(c,T,{x0=null,yb=CYB,w=CW,pas=180,lue=-1}={}){
    CX.forEach((x,i)=>{ const t=tQuatre0+i*.15; if(T<t&&T<pa) return; const xx=x0!=null?x0+i*pas:x;
      const lu=(T>=pa&&T<aj&&T>=tTous1+i*.3&&T<tEgaux1+.8)||(T>=aj&&T<fo&&T>=S2[i]&&T<S2[i]+.8)||(lue===i)?.8:0;
      cartonPotsOp5E(c,xx,yb,w,{z:T>=pa?1:zoom(T,t,.4),lueur:lu});
      if((T>=pa&&T>=tSix1)||(T<pa&&T>=tSix0)) ecrire(c,'6',xx,yb+38,44,'#e67700'); }); }

  /* question 1 : 5 ruches, 10 cadres sous chaque ruche */
  const RX=[58,149,240,331,422];
  function ruches(c,T){
    RX.forEach((x,i)=>{ const t=tCinqQ+i*.12; if(T<t) return; const lu=T>=r1&&((T>=tGroupes1+i*.2&&T<tGroupes1+i*.2+.6)||(T>=tCinquante1&&T<tA1))?.8:0;
      rucheOp5E(c,x,250,78,{z:T>=r1?1:zoom(T,t,.4),lueur:lu});
      if(T>=tDixQ) for(let j=0;j<10;j++){ const tj=tDixQ+j*.04; if(T>=tj) cadreCireOp5E(c,x,288+j*21,70,15,{z:T>=r1?1:zoom(T,tj,.3),lueur:lu}); } });
    if(T>=tCinqQ) rondNombreE(c,'5',52,70,38,{z:zoom(T,tCinqQ,.5)});
    if(T>=tDixQ) ecrire(c,'10 cadres par ruche',300,70,36*zoom(T,tDixQ,.4),'#ffd43b');
    if(T>=r1&&T>=tCinq1){ bandeauE(c,240,560,440,84,entreE(T,tCinq1-.2,tCinq1+.1));
      formuleE(c,T,240,560,['5','×','10','=','50'],[tCinq1,tFois1,tDix1,tCinquante1,tCinquante1],66,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
    if(T>=r1&&T>=tA1) ecrire(c,'A : on a ajouté 5 + 10',240,650,40*zoom(T,tA1,.4),CRAIE.gris);
  }
  /* question 2 : l'étagère, 3 rangées de 8 pots ; « 8, 16, 24 » au bout des rangées */
  function etagere(c,T){
    const Y=[220,370,520], MOTS=[[tHuit2,'8'],[tSeize2,'16'],[tVingtQ2r,'24']];
    c.fillStyle='#8a5a2b'; Y.forEach(y=>c.fillRect(14,y,380,14)); c.fillRect(14,Y[0]-130,12,Y[2]-Y[0]+146); c.fillRect(382,Y[0]-130,12,Y[2]-Y[0]+146);
    for(let k=0;k<24;k++){ const rg=Math.floor(k/8), t=tTroisQ+k*.03; if(T<t) continue;
      const lu=T>=r2&&((T>=MOTS[rg][0]&&T<MOTS[rg][0]+.9)||(T>=tVingtQ2b))?.8:0;
      potMielOp5E(c,52+(k%8)*45,Y[rg],38,{z:T>=r2?1:zoom(T,t,.3),lueur:lu}); }
    if(T>=tTroisQ) rondNombreE(c,'3',440,Y[0]-40,32,{z:zoom(T,tTroisQ,.5)});
    if(T>=tHuitQ) ecrire(c,'8 pots par rangée',210,70,40*zoom(T,tHuitQ,.4),'#ffd43b');
    if(T>=r2) MOTS.forEach(([t,n],i)=>{ if(T>=t) rondNombreE(c,n,440,Y[i]-40+(i?0:0),32,{z:zoom(T,t,.5),coul:i===2?CRAIE.ok:CRAIE.jaune}); });
    if(T>=r2&&T>=tTrois2){ bandeauE(c,240,640,440,84,entreE(T,tTrois2-.2,tTrois2+.1));
      formuleE(c,T,240,640,['3','×','8','=','24'],[tTrois2,tFois2,tHuit2b,tVingtQ2b,tVingtQ2b],66,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : les 4 cartons, 6 + 6 + 6 + 6 et 4 × 6 */
      if(T>=ap+.2) CX.forEach((x,i)=>{ cartonPotsOp5E(c,228+i*200,300,150); ecrire(c,'6',228+i*200,335,40,'#e67700'); });
      if(T>=tPareilsA) ecrire(c,'des groupes tous pareils',528,80,58*zoom(T,tPareilsA,.4),CRAIE.blanc);
      if(T>=tQuatreA) formuleE(c,T,528,450,['4','×','6'],[tQuatreA,tFoisA,tSixA],88,[CRAIE.jaune,CRAIE.blanc,'#ffa94d']);
      if(T>=SA[0]) formuleE(c,T,528,580,['=','6','+','6','+','6','+','6'],[SA[0],SA[0],PA[0],SA[1],PA[1],SA[2],PA[2],SA[3]],76,[CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d']);
      if(T>=tMultiplieA&&T<tQuatreA) ecrire(c,'je multiplie',528,450,70*zoom(T,tMultiplieA,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ etagere(c,T); tab.maj(); return; }
    if(T>=q1){ ruches(c,T); tab.maj(); return; }

    /* un pré fleuri, des ruches en bois, quelques abeilles lentes */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,420,1056,300);
    for(let k=0;k<22;k++){ const x=(k*131)%1056, y=440+(k*53)%260; c.fillStyle=['#fff','#ffd43b','#f783ac'][k%3]; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    rucheOp5E(c,330,410,110); rucheOp5E(c,470,410,110); rucheOp5E(c,960,410,110);
    for(let k=0;k<4;k++) abeilleOp5E(c,300+k*210,200+(k%2)*60,1.3,T,k);
    apicultriceOp5E(c,130,700,1.12,{z:zoom(T,tClara0-.3,.4),salut:T>=tClara0&&T<tClara0+1.6?1:0,T});
    if(T>=tQuatre0||T>=pa) cartons(c,T);
    if(T<pa){
      if(T>=tQuatre0) rondNombreE(c,'4',680,90,50,{z:zoom(T,tQuatre0,.5)});
      if(T>=tCombien0) rondNombreE(c,'?',860,90,50,{z:zoom(T,tCombien0,.5),coul:'#e8590c'}); }
    else if(T<aj){ if(T>=tEgaux1) ecrire(c,'des groupes égaux',680,95,64*zoom(T,tEgaux1,.4),CRAIE.ok); }
    else if(T<fo){
      if(T>=S2[0]){ bandeauE(c,680,95,720,120,1);
        formuleE(c,T,680,95,['6','+','6','+','6','+','6','=','24'],[S2[0],P2[0],S2[1],P2[1],S2[2],P2[2],S2[3],tVingtQ2,tVingtQ2],74,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
    else {
      if(T>=tGroupes3&&T<tQuatre3b) ecrire(c,'4 groupes de 6',680,95,64*zoom(T,tGroupes3,.4),CRAIE.jaune);
      if(T>=tQuatre3b){ bandeauE(c,680,95,560,130,entreE(T,tQuatre3b-.2,tQuatre3b+.1));
        formuleE(c,T,680,95,['4','×','6','=','24'],[tQuatre3b,tFois3,tSix3b,tVingtQ3,tVingtQ3],100,[CRAIE.jaune,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
      if(T>=tMulti3){ const zm=zoom(T,tMulti3,.4); c.fillStyle='rgba(231,245,255,.92)'; c.beginPath(); c.roundRect(680-250*zm,215-36*zm,500*zm,72*zm,20); c.fill(); ecrire(c,'une multiplication',680,215,52*zm,'#1864ab'); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de cadres en tout ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de pots ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['15',tqa('A',2),tqa('quinze')],['5',tqa('B'),tqa('cinq',2)],['50',tqa('C'),tqa('cinquante')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('5 × 10 = 50',[tCinq1,tFois1,tDix1,tCinquante1,tCinquante1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['11',tqb('A'),tqb('onze')],['24',tqb('B'),tqb('vingt-quatre')],['38',tqb('C'),tqb('trente-huit')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('3 × 8 = 24',[tTrois2,tFois2,tHuit2b,tVingtQ2b,tVingtQ2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-fois')-.6,'Des groupes<br>pareils');
  return { clips,FIN,titre:"Le miel de l'apicultrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,aj,fo,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=fo&&T>=tVingtQ3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
