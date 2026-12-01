/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 03 : « Les briques des maçons » (micro ce1_probleme_comparaison), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-comparaison-paysage.json.
   Le muret de Karim : 42 briques (rangées de 10) ; celui d'Awa : 15 de plus → 42 + 15 = 57. L'écart : 57 − 42 = 15.
   Les briques d'Awa sont rangées comme celles de Karim : ses 15 briques « en plus » (ce qui dépasse) s'éclairent.
   Questions : 38 sacs de sable, 9 sacs de ciment de moins → A (29) ; carreaux 23 et 40, combien de plus → C (17).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une brique (x, y = coin haut gauche ; w, h) */
function briqueOp3E(c,x,y,w,h,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), cx=x+w/2, cy=y+h/2; c.save(); c.translate(cx,cy); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.fillRect(-w/2-3,-h/2-3,w+6,h+6); }
  c.fillStyle='#d9480f'; c.strokeStyle='#f1dcc0'; c.lineWidth=3; c.beginPath(); c.rect(-w/2+1.5,-h/2+1.5,w-3,h-3); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.18)'; c.fillRect(-w/2+5,-h/2+5,w-10,5); c.restore(); }
/* Une tête de maçon avec son casque jaune (k : peau) */
function maconOp3E(c,x,y,r,k){ const PEAU=['#8d5524','#c68642'][k%2];
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(x-r*1.1,y+r*.8,r*2.2,r*1.3,r*.4); c.fill();
  c.fillStyle='#fff3bf'; c.fillRect(x-r*1.1,y+r*1.3,r*2.2,r*.18);
  c.fillStyle=PEAU; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.35,y+r*.05,r*.12,0,7); c.arc(x+r*.35,y+r*.05,r*.12,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y+r*.3,r*.35,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(x,y-r*.25,r*1.08,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.fillRect(x-r*1.35,y-r*.3,r*2.7,r*.2); }
/* La bétonnière qui tourne doucement */
function betonniereOp3E(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-60,-30,120,14); c.beginPath(); c.arc(-40,-8,14,0,7); c.arc(40,-8,14,0,7); c.fill();
  c.save(); c.translate(0,-90); c.rotate(-.5); c.fillStyle='#f76707'; c.strokeStyle='#a84300'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-50,-50); c.lineTo(50,-30); c.lineTo(50,30); c.lineTo(-50,50); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; const d=(T*30)%40; for(let u=-40+d;u<50;u+=40){ c.beginPath(); c.moveTo(u,-44+(u+50)*.2); c.lineTo(u,44-(u+50)*.2); c.stroke(); }
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(52,0,10,30,0,0,7); c.fill(); c.restore();
  c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(-20,-30); c.lineTo(-10,-80); c.moveTo(20,-30); c.lineTo(10,-80); c.stroke(); c.restore(); }
/* Un sac (de sable ou de ciment) couché (centre, w, h) */
function sacOp3E(c,x,y,w,h,coul,{z=1,lueur=0,pointille=false}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,146,43,${.6*lueur})`; c.beginPath(); c.roundRect(-w/2-5,-h/2-4,w+10,h+8,8); c.fill(); }
  if(pointille){ c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; c.setLineDash([7,5]); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,6); c.stroke(); c.setLineDash([]); }
  else { c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,6); c.fill(); c.stroke(); }
  c.restore(); }
/* Un carreau (coin haut gauche, côté) */
function carreauOp3E(c,x,y,a,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x+a/2,y+a/2); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,146,43,${.7*lueur})`; c.fillRect(-a/2-3,-a/2-3,a+6,a+6); }
  c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=2; c.fillRect(-a/2+2,-a/2+2,a-4,a-4); c.strokeRect(-a/2+2,-a/2+2,a-4,a-4);
  c.strokeStyle='rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(-a/2+6,a/2-6); c.lineTo(a/2-6,-a/2+6); c.stroke(); c.restore(); }

FILMS['comparaison']=function(outils){
  const DUR={'00-accroche':13.38,'01-comparer':7.895,'02-calcul':6.265,'03-ecart':9.9,'04-question':17.23,'04b-reponse':8.895,
    '05-question':18.685,'05b-reponse':8.85,'06-appris':10.84,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-comparer':1.2,'02-calcul':1.2,'03-ecart':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,ca,ec,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDeux0=m0('Deux'), tMurets0=m0('murets'), tKarim0=m0('Karim'), tQuaranteD0=m0('quarante-deux'), tAwa0=m0("d'Awa"), tQuinze0=m0('quinze'), tPlus0=m0('plus'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-comparer',w,n), tAutant1=m1('autant'), tKarim1=m1('Karim'), tQuinze1=m1('quinze'), tGrand1=m1('grand');
  const m2=(w,n=1)=>mot('02-calcul',w,n), tAjoute2=m2("j'ajoute"), tQuaranteD2=m2('Quarante-deux'), tPlus2=m2('plus',2), tQuinze2=m2('quinze'), tCinquanteS2=m2('cinquante-sept');
  const m3=(w,n=1)=>mot('03-ecart',w,n), tEcart3=m3("l'écart"), tDepasse3=m3('dépasse'), tCinquanteS3=m3('Cinquante-sept'), tMoins3=m3('moins'), tQuaranteD3=m3('quarante-deux'), tQuinze3=m3('quinze'), tDiff3=m3('différence');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTrenteHQ=mq1('trente-huit'), tSableQ=mq1('sable'), tNeufQ=mq1('neuf'), tCimentQ=mq1('ciment'), tMoinsQ=mq1('moins'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tMoins1=mr1('moins'), tEnleve1=mr1("J'enlève"), tTrenteH1=mr1('Trente-huit'), tMoins1b=mr1('moins',3), tNeuf1=mr1('neuf'), tVingtN1=mr1('vingt-neuf');
  const mq2=(w,n=1)=>mot('05-question',w,n), tVingtTQ=mq2('vingt-trois'), tAwaQ=mq2('Awa'), tQuaranteQ=mq2('quarante'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tEcart2=mr2("l'écart"), tQuarante2=mr2('Quarante'), tMoins2r=mr2('moins'), tVingtT2=mr2('vingt-trois'), tDixS2=mr2('dix-sept');
  const mA=(w,n=1)=>mot('06-appris',w,n), tComparerA=mA('comparer'), tPlusA=mA('plus',2), tAjouteA=mA("j'ajoute"), tMoinsA=mA('moins'), tEnleveA=mA("j'enlève"), tEcartA=mA("L'écart"), tDepasseA=mA('dépasse');
  const finTitre=tDeux0-.08;

  /* les murets : rangées de 10 briques, de bas en haut ; Karim à gauche (42), Awa à droite (57) */
  const BW=44, BH=40, YB=650, MX=[30,510];
  const brique=(m,k)=>[MX[m]+(k%10)*BW+(Math.floor(k/10)%2?BW*.25:0)*0, YB-(Math.floor(k/10)+1)*BH];
  function murets(c,T){
    const dep=(T>=co&&T>=tQuinze1&&T<ca)||(T>=ec&&T>=tDepasse3);
    for(let k=0;k<42;k++){ const t=tQuaranteD0+k*.02; if(T<t&&T<co) continue; const [x,y]=brique(0,k); briqueOp3E(c,x,y,BW,BH,{z:T>=co?1:zoom(T,t,.3),lueur:T>=co&&T>=tKarim1&&T<tQuinze1?.5:0}); }
    for(let k=0;k<57;k++){ const t=(k<42?tAwa0:tQuinze0)+(k<42?k:k-42)*.02; if(T<t&&T<co) continue;
      const [x,y]=brique(1,k), ici=k>=42; if(ici&&T<ca&&!(T>=co)) { /* avant le calcul : les 15 de plus, en pointillés */ }
      briqueOp3E(c,x,y,BW,BH,{z:T>=co?1:zoom(T,t,.3),lueur:ici&&dep?.9:(T>=co&&T>=tAutant1&&T<tQuinze1&&!ici?.5:0)}); }
    if(T>=ec&&T>=tDepasse3){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath();
      c.moveTo(MX[1]+2*BW-4,YB-4*BH-4); c.lineTo(MX[1]+10*BW+4,YB-4*BH-4); c.lineTo(MX[1]+10*BW+4,YB-6*BH-4); c.lineTo(MX[1]-4,YB-6*BH-4); c.lineTo(MX[1]-4,YB-5*BH+4); c.lineTo(MX[1]+2*BW-4,YB-5*BH+4); c.closePath(); c.stroke(); }
  }

  /* question 1 : sable en piles de 10 (3 piles + 8), ciment (2 piles + 9) ; les 9 « de moins » s'éclairent */
  const SW=46, SH=18;
  const sac=(x0,k)=>[x0+Math.floor(k/10)*56, 600-(k%10)*(SH+2)];
  function sacs(c,T){
    for(let k=0;k<38;k++){ const t=tTrenteHQ+k*.03; if(T<t) continue; const [x,y]=sac(30,k); sacOp3E(c,x,y,SW,SH,'#ffe066',{z:T>=r1?1:zoom(T,t,.3),lueur:T>=r1&&k>=29&&T>=tNeuf1?.9:0}); }
    if(T>=tCimentQ-.2) for(let k=0;k<29;k++){ const [x,y]=sac(290,k), plein=T>=r1&&T>=tMoins1+.2+k*.04; sacOp3E(c,x,y,SW,SH,'#adb5bd',{pointille:!plein}); }
    if(T>=tSableQ) ecrire(c,'sable',115,640,42,CRAIE.blanc);
    if(T>=tCimentQ) ecrire(c,'ciment',346,640,42,CRAIE.blanc);
    if(T>=tTrenteHQ) rondNombreE(c,'38',115,330,40,{z:zoom(T,tTrenteHQ,.5)});
    if(T>=tCimentQ) rondNombreE(c,T>=r1&&T>=tVingtN1?'29':'?',346,330,40,{z:zoom(T,tCimentQ,.5),coul:T>=r1&&T>=tVingtN1?CRAIE.ok:'#e67700'});
    if(T>=tMoinsQ) ecrire(c,'9 de moins',240,250,52*zoom(T,tMoinsQ,.4),'#ffa94d');
    if(T>=r1&&T>=tEnleve1&&T<tTrenteH1) ecrire(c,"de moins → j'enlève",240,90,46,'#ff8787');
    if(T>=r1&&T>=tTrenteH1){ bandeauE(c,240,90,440,84,entreE(T,tTrenteH1-.2,tTrenteH1+.1));
      formuleE(c,T,240,90,['38','−','9','=','29'],[tTrenteH1,tMoins1b,tNeuf1,tVingtN1,tVingtN1],64,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
  }
  /* question 2 : les carreaux posés, en rangées de 10 : Karim 23, Awa 40 ; ce qui dépasse « ? » */
  const CA=38;
  function carreaux(c,T){
    for(let k=0;k<23;k++){ const t=tVingtTQ+k*.03; if(T<t) continue; carreauOp3E(c,30+(k%10)*CA,150+Math.floor(k/10)*CA,CA,'#a5d8ff',{z:T>=r2?1:zoom(T,t,.3)}); }
    for(let k=0;k<40;k++){ const t=tQuaranteQ+k*.025; if(T<t) continue; carreauOp3E(c,30+(k%10)*CA,345+Math.floor(k/10)*CA,CA,'#ffc9c9',{z:T>=r2?1:zoom(T,t,.3),lueur:k>=23&&(T>=tCombienQ2)?(T>=r2&&T>=tDixS2?1:.55):0}); }
    if(T>=tVingtTQ-.3){ ecrire(c,'Karim',30,118,40,CRAIE.blanc,'left'); }
    if(T>=tVingtTQ) rondNombreE(c,'23',446,207,32,{z:zoom(T,tVingtTQ,.5)});
    if(T>=tAwaQ){ ecrire(c,'Awa',30,313,40,CRAIE.blanc,'left'); }
    if(T>=tQuaranteQ) rondNombreE(c,'40',446,402,32,{z:zoom(T,tQuaranteQ,.5)});
    if(T>=tCombienQ2) rondNombreE(c,T>=r2&&T>=tDixS2?'17':'?',446,478,32,{z:zoom(T,tCombienQ2,.5),coul:T>=r2&&T>=tDixS2?CRAIE.ok:'#e67700'});
    if(T>=r2&&T>=tEcart2) ecrire(c,"l'écart = ce qui dépasse",240,575,42*zoom(T,tEcart2,.4),'#ffa94d');
    if(T>=r2&&T>=tQuarante2){ bandeauE(c,240,655,440,84,entreE(T,tQuarante2-.2,tQuarante2+.1));
      formuleE(c,T,240,655,['40','−','23','=','17'],[tQuarante2,tMoins2r,tVingtT2,tDixS2,tDixS2],62,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tComparerA) ecrire(c,'qui en a le plus ?',528,170,64*zoom(T,tComparerA,.4),CRAIE.blanc);
      if(T>=tPlusA) ecrire(c,'de plus →',380,310,72*zoom(T,tPlusA,.4),CRAIE.ok);
      if(T>=tAjouteA) ecrire(c,"j'ajoute",700,310,72*zoom(T,tAjouteA,.4),CRAIE.ok);
      if(T>=tMoinsA) ecrire(c,'de moins →',380,440,72*zoom(T,tMoinsA,.4),'#ff8787');
      if(T>=tEnleveA) ecrire(c,"j'enlève",700,440,72*zoom(T,tEnleveA,.4),'#ff8787');
      if(T>=tEcartA) ecrire(c,"l'écart →",380,570,72*zoom(T,tEcartA,.4),'#ffa94d');
      if(T>=tDepasseA) ecrire(c,'ce qui dépasse',740,570,66*zoom(T,tDepasseA,.4),'#ffa94d');
      tab.maj(); return; }
    if(T>=q2){ carreaux(c,T); tab.maj(); return; }
    if(T>=q1){ sacs(c,T); tab.maj(); return; }

    /* le petit chantier */
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#c9a77c'; c.fillRect(0,650,1056,70);
    betonniereOp3E(c,1008,650,.6,T);
    murets(c,T);
    if(T>=tKarim0-.3){ maconOp3E(c,MX[0]+220,YB-5*BH-76,34,0); ecrire(c,'Karim',MX[0]+220,688,42,'#5c3a1e'); }
    if(T>=tAwa0-.3){ maconOp3E(c,MX[1]+220,YB-6*BH-76,34,1); ecrire(c,'Awa',MX[1]+220,688,42,'#5c3a1e'); }
    if(T>=tQuaranteD0) rondNombreE(c,'42',MX[0]+370,YB-5*BH-60,42,{z:zoom(T,tQuaranteD0,.5)});
    const vAwa=T>=ca&&T>=tCinquanteS2?'57':(T>=tCombien0?'?':null);
    if(vAwa) rondNombreE(c,vAwa,MX[1]+370,YB-6*BH-60,42,{z:zoom(T,tCombien0,.5),coul:vAwa==='57'?CRAIE.ok:'#e8590c'});
    if(T>=tPlus0&&T<ca) ecrire(c,'15 de plus',MX[1]+220,YB-6*BH-150,46*zoom(T,tPlus0,.4),'#e8590c');
    if(T>=ca&&T<ec){
      if(T>=tAjoute2&&T<tQuaranteD2) ecrire(c,"plus → j'ajoute",528,70,60,CRAIE.ok);
      if(T>=tQuaranteD2){ bandeauE(c,528,70,620,110,entreE(T,tQuaranteD2-.2,tQuaranteD2+.1));
        formuleE(c,T,528,70,['42','+','15','=','57'],[tQuaranteD2,tPlus2,tQuinze2,tCinquanteS2,tCinquanteS2],86,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); } }
    if(T>=ec){
      if(T>=tEcart3&&T<tCinquanteS3) ecrire(c,"l'écart ?",528,70,64,'#e8590c');
      if(T>=tCinquanteS3){ bandeauE(c,528,70,620,110,entreE(T,tCinquanteS3-.2,tCinquanteS3+.1));
        formuleE(c,T,528,70,['57','−','42','=','15'],[tCinquanteS3,tMoins3,tQuaranteD3,tQuinze3,tQuinze3],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,'#ffa94d']); }
      if(T>=tDiff3) ecrire(c,'la différence',MX[1]+220,YB-6*BH-150,46*zoom(T,tDiff3,.4),'#e8590c'); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de sacs de ciment ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien de carreaux Awa a‑t‑elle posés de plus ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['29',tqa('A',3),tqa('vingt-neuf')],['47',tqa('B'),tqa('quarante-sept')],['9',tqa('C'),tqa('neuf',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('38 − 9 = 29',[tTrenteH1,tMoins1b,tNeuf1,tVingtN1,tVingtN1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['63',tqb('A'),tqb('soixante-trois')],['23',tqb('B'),tqb('vingt-trois',2)],['17',tqb('C'),tqb('dix-sept')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('40 − 23 = 17',[tQuarante2,tMoins2r,tVingtT2,tDixS2,tDixS2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-ecart')-.6,'Qui en a<br>le plus ?');
  return { clips,FIN,titre:'Les briques des maçons',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,ca,ec,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=ca&&T>=tCinquanteS2&&T<ec)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
