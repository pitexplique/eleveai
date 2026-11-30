/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 07 : « Les tuiles de la couvreuse » (micro ce1_entier_decomposer), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-decomposer-paysage.json.
   Zoé, la couvreuse, doit monter 365 tuiles : 3 palettes de 100, 6 paquets de 10, 5 tuiles seules → 365 = 300 + 60 + 5
   = 3 centaines, 6 dizaines, 5 unités ; 802 = 800 + 2 (pas de paquet de 10).
   Questions : décomposer 426 → A (400 + 20 + 6) ; 700 + 50 → B (750).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un nombre à trois chiffres sous ses colonnes « c d u » (recopié de cduE_dc) ; zc = zoom par chiffre */
function cduDe7pE(c,x,y,n,{taille=110,lu={},zc={},coul={}}={}){ const s=String(n).padStart(3,' '), K=['c','d','u'], col=taille*.82;
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(cx-col*.45,y-taille*1.2,col*.9,taille*1.8,16); c.fill(); }
    ecrire(c,k,cx,y-taille*.85,taille*.4,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]);
    const z=zc[k]??1; if(s[i]!==' '&&z>0) ecrire(c,s[i],cx,y,taille*Math.min(1.1,z),coul[k]||CRAIE.blanc); }); }
/* Une tuile (vue de face, une vague) : (x, yBas) = le milieu du bas ; w */
function tuileDe7pE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; w*=Math.min(1.12,z); const h=w*.7;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(x,yBas-h/2,w*.75,0,7); c.fill(); }
  c.fillStyle='#e8590c'; c.strokeStyle='#a33a07'; c.lineWidth=Math.max(2,w*.06);
  c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-h*.7); c.quadraticCurveTo(x-w/4,yBas-h*1.1,x,yBas-h*.7); c.quadraticCurveTo(x+w/4,yBas-h*1.1,x+w/2,yBas-h*.7); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(x-w*.3,yBas-h*.2); c.lineTo(x-w*.3,yBas-h*.6); c.stroke(); }
/* Un PAQUET de 10 tuiles (empilées, une sangle) : (x, yBas) ; w ; lbl « 10 » */
function paquetDe7pE(c,x,yBas,w,{z=1,lueur=0,lbl=true}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*1.15; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-h-8,w+16,h+16,12); c.fill(); }
  for(let i=0;i<10;i++){ c.fillStyle=i%2?'#e8590c':'#d9480f'; c.strokeStyle='#a33a07'; c.lineWidth=2; c.beginPath(); c.rect(-w/2,-(i+1)*h/10,w,h/10); c.fill(); c.stroke(); }
  c.fillStyle='#343a40'; c.fillRect(-w*.08,-h,w*.16,h);
  if(lbl){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.36,-h*.62,w*.72,h*.26,8); c.fill(); ecrire(c,'10',0,-h*.49,h*.2,'#2b8a3e'); }
  c.restore(); }
/* Une PALETTE de 100 tuiles : (x, yBas) ; w ; lbl « 100 » */
function paletteDe7pE(c,x,yBas,w,{z=1,lueur=0,lbl=true}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.78; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h-10,w+20,h+20,14); c.fill(); }
  c.fillStyle='#a9714b'; c.fillRect(-w/2,-h*.14,w,h*.14); c.fillStyle='#6b4423'; for(const u of [-.42,-.05,.32]) c.fillRect(u*w,-h*.14,w*.1,h*.14);
  for(let j=0;j<6;j++) for(let i=0;i<5;i++){ c.fillStyle=(i+j)%2?'#e8590c':'#d9480f'; c.strokeStyle='#a33a07'; c.lineWidth=2; c.beginPath(); c.rect(-w/2+i*w/5,-h*.14-(j+1)*h*.86/6,w/5,h*.86/6); c.fill(); c.stroke(); }
  if(lbl){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.3,-h*.66,w*.6,h*.3,10); c.fill(); ecrire(c,'100',0,-h*.51,h*.22,'#c92a2a'); }
  c.restore(); }
/* Zoé, la couvreuse : casque blanc, baudrier orange ; (x, yBas) = les pieds */
function zoeDe7pE(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-28,-115,22,115); c.fillRect(6,-115,22,115);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-40,-225,80,120,18); c.fill();
  c.strokeStyle='#fd7e14'; c.lineWidth=9; c.beginPath(); c.moveTo(-34,-215); c.lineTo(30,-120); c.moveTo(34,-215); c.lineTo(-30,-120); c.moveTo(-40,-125); c.lineTo(40,-125); c.stroke();
  c.strokeStyle='#1971c2'; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-210); c.lineTo(-64,-150); c.moveTo(36,-210); c.lineTo(66,-260); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.beginPath(); c.arc(-64,-146,11,0,7); c.arc(68,-264,11,0,7); c.fill();
  c.beginPath(); c.arc(0,-266,38,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-264,5,0,7); c.arc(13,-264,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-256,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-280,40,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillRect(-46,-284,92,9);
  c.restore(); }

FILMS['decomposer']=function(outils){
  const DUR={'00-accroche':11.16,'01-morceaux':7.82,'02-autrement':7.745,'03-zero':7.745,'04-question':18.545,'04b-reponse':8.415,
    '05-question':16.89,'05b-reponse':8.67,'06-appris':9.93,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-morceaux':1,'02-autrement':1,'03-zero':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,au,ze,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur0=m0('Sur'), tZoe0=m0('Zoé'), tMonter0=m0('monter'), tSC0=m0('soixante-cinq'), tTuiles0=m0('tuiles');
  const m1=(w,n=1)=>mot('01-morceaux',w,n), tCents1=m1('cents'), tPlus1=m1('plus'), tSoixante1=m1('soixante'), tPlus1b=m1('plus',2), tCinq1=m1('cinq'), tDecomp1=m1('décomposer');
  const m2=(w,n=1)=>mot('02-autrement',w,n), tTrois2=m2('trois'), tCentaines2=m2('centaines'), tSix2=m2('six'), tDizaines2=m2('dizaines'), tCinq2=m2('cinq'), tUnites2=m2('unités'), tMeme2=m2('même');
  const m3=(w,n=1)=>mot('03-zero',w,n), tHuit3=m3('huit'), tDeux3=m3('deux'), tCents3=m3('cents'), tPlus3=m3('plus'), tDeux3b=m3('deux',2), tPas3=m3('Pas'), tDizaines3=m3('dizaines');
  const mq1=(w,n=1)=>mot('04-question',w,n), tVS_Q=mq1('vingt-six');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tChaque1=mr1('Chaque'), tCents1r=mr1('cents'), tPlus1r=mr1('plus'), tVingt1r=mr1('vingt'), tPlus1r2=mr1('plus',2), tSix1r=mr1('six');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCentsQ2=mq2('cents'), tPlusQ2=mq2('plus'), tCinquanteQ2=mq2('cinquante'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSept2=mr2('Sept'), tEt2=mr2('et'), tCinquante2=mr2('cinquante'), tCinquante2b=mr2('cinquante',2), tPas2=mr2('Pas'), tZero2=mr2('zéro');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDecompA=mA('Décomposer'), tCentainesA=mA('centaines'), tDizainesA=mA('dizaines'), tUnitesA=mA('unités'), tAdditionneA=mA('additionne'), tRevientA=mA('revient');
  const finTitre=tSur0-.08;
  const lis=(t0,t1,T)=>T>=t0&&T<t1?1:0;

  /* 365 en matériel : 3 palettes, 6 paquets (2 rangées de 3), 5 tuiles en colonne */
  function materiel365(c,T,lp,lb,lu){
    for(let i=0;i<3;i++) paletteDe7pE(c,110+i*195,330,175,{lueur:lp});
    for(let k=0;k<6;k++) paquetDe7pE(c,650+(k%3)*88,k<3?190:340,68,{lueur:lb});
    for(let k=0;k<5;k++) tuileDe7pE(c,940,110+k*55,52,{lueur:lu});
  }
  const F365=['365','=','300','+','60','+','5'];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      formuleE(c,T,528,220,F365,[ap,ap,ap,ap,ap,ap,ap],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]);
      if(T>=tCentainesA) ecrire(c,'centaines',470,320,48*zoom(T,tCentainesA,.4),CRAIE.r2);
      if(T>=tDizainesA) ecrire(c,'dizaines',690,320,48*zoom(T,tDizainesA,.4),CRAIE.r1);
      if(T>=tUnitesA) ecrire(c,'unités',875,320,48*zoom(T,tUnitesA,.4),CRAIE.r0);
      if(T>=tAdditionneA) formuleE(c,T,528,520,['300','+','60','+','5','=','365'],[tAdditionneA,tAdditionneA,tAdditionneA,tAdditionneA,tAdditionneA,tRevientA,tRevientA],76,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q2){ /* 700 + 50 */
      const rep=T>=r2;
      if(!rep){
        for(let i=0;i<7;i++){ const t=tCentsQ2+i*.08; if(T>=t) paletteDe7pE(c,70+(i%4)*112,i<4?210:380,100,{z:zoom(T,t,.35)}); }
        for(let k=0;k<5;k++){ const t=tCinquanteQ2+k*.08; if(T>=t) paquetDe7pE(c,60+k*84,560,62,{z:zoom(T,t,.35)}); }
        if(T>=tCentsQ2){ bandeauE(c,240,650,420,90,entreE(T,tCentsQ2-.2,tCentsQ2+.1));
          formuleE(c,T,240,650,['700','+','50','=','?'],[tCentsQ2,tPlusQ2,tCinquanteQ2,tCombienQ2,tCombienQ2],58,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,'#ffa94d']); }
      } else {
        for(let i=0;i<7;i++) paletteDe7pE(c,40+i*62,150,56,{lueur:lis(tSept2,tEt2,T)});
        for(let k=0;k<5;k++) paquetDe7pE(c,60+k*50,240,38,{lueur:lis(tCinquante2,tCinquante2b,T),lbl:false});
        cduDe7pE(c,240,420,750,{taille:130,lu:{u:lis(tPas2,f,T)},zc:{c:T>=tSept2?zoom(T,tSept2,.4):0,d:T>=tCinquante2?zoom(T,tCinquante2,.4):0,u:T>=tZero2?zoom(T,tZero2,.4):0},coul:{u:'#ffa94d'}});
        if(T>=tSept2){ bandeauE(c,240,640,460,92,entreE(T,tSept2-.2,tSept2+.1));
          formuleE(c,T,240,640,['700','+','50','=','750'],[tSept2,tEt2,tCinquante2,tCinquante2b,tCinquante2b],54,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
      }
      tab.maj(); return; }
    if(T>=q1){ /* décomposer 426 */
      const rep=T>=r1;
      if(T>=tVS_Q){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(130,40,220,120,20); c.fill(); ecrire(c,'426',240,102,96*zoom(T,tVS_Q,.4),'#c92a2a'); }
      for(let i=0;i<4;i++){ const t=tVS_Q+.3+i*.08; if(T>=t) paletteDe7pE(c,62+i*112,350,100,{z:zoom(T,t,.35),lueur:rep&&lis(tCents1r,tPlus1r,T)}); }
      for(let k=0;k<2;k++){ const t=tVS_Q+.7+k*.08; if(T>=t) paquetDe7pE(c,60+k*84,540,64,{z:zoom(T,t,.35),lueur:rep&&lis(tVingt1r,tPlus1r2,T)}); }
      for(let k=0;k<6;k++){ const t=tVS_Q+.9+k*.06; if(T>=t) tuileDe7pE(c,230+(k%3)*70,k<3?460:540,56,{z:zoom(T,t,.35),lueur:rep&&T>=tSix1r?1:0}); }
      if(rep&&T>=tCents1r){ bandeauE(c,240,645,460,92,entreE(T,tCents1r-.2,tCents1r+.1));
        formuleE(c,T,240,645,['400','+','20','+','6'],[tCents1r,tPlus1r,tVingt1r,tPlus1r2,tSix1r],58,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]); }
      tab.maj(); return; }
    if(T>=ze){ /* 802 = 800 + 2 : pas de paquet de 10 */
      for(let i=0;i<8;i++){ const t=tHuit3+i*.06; if(T>=t) paletteDe7pE(c,80+(i%4)*125,i<4?200:370,112,{z:zoom(T,t,.35),lueur:lis(tCents3,tPlus3,T)}); }
      c.strokeStyle=CRAIE.gris; c.lineWidth=4; c.setLineDash([12,8]); if(T>=tPas3){ c.beginPath(); c.roundRect(600,180,150,190,16); c.stroke(); } c.setLineDash([]);
      if(T>=tPas3) ecrire(c,'pas de dizaine',675,420,44*zoom(T,tPas3,.4),'#ffa94d');
      for(let k=0;k<2;k++){ const t=tDeux3+k*.1; if(T>=t) tuileDe7pE(c,880+k*80,370,62,{z:zoom(T,t,.35),lueur:lis(tDeux3b,tPas3,T)}); }
      if(T>=tDeux3){ bandeauE(c,528,600,700,110,entreE(T,tDeux3-.2,tDeux3+.1)); }
      formuleE(c,T,528,600,['802','=','800','+','2'],[tDeux3,tCents3,tCents3,tPlus3,tDeux3b],84,[CRAIE.jaune,CRAIE.blanc,CRAIE.r2,CRAIE.blanc,CRAIE.r0]);
      tab.maj(); return; }
    if(T>=mo){ /* 365 = 300 + 60 + 5 ; 3 centaines, 6 dizaines, 5 unités */
      const dans2=T>=au;
      materiel365(c,T,dans2?lis(tCentaines2-.3,tSix2,T):lis(tCents1,tPlus1,T),dans2?lis(tSix2,tCinq2,T):lis(tSoixante1,tPlus1b,T),dans2?lis(tCinq2,tMeme2,T):lis(tCinq1,au,T));
      formuleE(c,T,528,600,F365,[mo,mo,tCents1,tPlus1,tSoixante1,tPlus1b,tCinq1],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0]);
      if(!dans2&&T>=tDecomp1) ecrire(c,'décomposer',528,450,64*zoom(T,tDecomp1,.4),CRAIE.jaune);
      if(dans2){
        if(T>=tCentaines2) ecrire(c,'3 centaines',300,430,52*zoom(T,tCentaines2,.4),CRAIE.r2);
        if(T>=tDizaines2) ecrire(c,'6 dizaines',680,430,46*zoom(T,tDizaines2,.4),CRAIE.r1);
        if(T>=tUnites2) ecrire(c,'5 unités',945,430,44*zoom(T,tUnites2,.4),CRAIE.r0);
        if(T>=tMeme2){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.roundRect(140,540,776,120,30); c.stroke(); ecrire(c,'le même nombre !',528,692,40,CRAIE.jaune); } }
      tab.maj(); return; }

    /* le toit, l'échelle, Zoé ; les tuiles au sol */
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,600,1056,120);
    c.fillStyle='#f1dcc0'; c.fillRect(520,330,500,270); c.fillStyle='#74c0fc'; c.fillRect(600,400,110,100); c.fillRect(840,400,110,100);
    c.fillStyle='#d9480f'; c.beginPath(); c.moveTo(490,340); c.lineTo(770,120); c.lineTo(1050,340); c.closePath(); c.fill();
    c.strokeStyle='#a33a07'; c.lineWidth=3; for(let k=1;k<6;k++){ const y=120+k*37, dx=(y-120)*1.27; c.beginPath(); c.moveTo(770-dx,y); c.lineTo(770+dx,y); c.stroke(); }
    c.strokeStyle='#868e96'; c.lineWidth=9; c.beginPath(); c.moveTo(430,600); c.lineTo(560,250); c.moveTo(480,600); c.lineTo(610,250); c.stroke(); c.lineWidth=6;
    for(let k=1;k<9;k++){ const u=k/9; c.beginPath(); c.moveTo(430+130*u,600-350*u); c.lineTo(480+130*u,600-350*u); c.stroke(); }
    if(T>=tZoe0-.3) zoeDe7pE(c,800,200,.7);
    if(T>=tMonter0){ paletteDe7pE(c,110,640,150,{z:zoom(T,tMonter0,.4),lbl:false}); paletteDe7pE(c,270,640,150,{z:zoom(T,tMonter0+.1,.4),lbl:false}); }
    if(T>=tSC0) rondNombreE(c,'365',190,370,62,{z:zoom(T,tSC0,.5)});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('Comment décomposer 426 ?',[mq1('Comment'),mq1('décomposer'),tVS_Q,tVS_Q])]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de tuiles ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['400 + 20 + 6',tqa('A'),tqa('six')],['4 + 2 + 6',tqa('B'),tqa('six',2)],['40 + 20 + 6',tqa('C'),tqa('six',3)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('400 + 20 + 6',[tCents1r,tPlus1r,tVingt1r,tPlus1r2,tSix1r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['705',tqb('A'),tqb('cinq')],['750',tqb('B'),tqb('cinquante',2)],['57',tqb('C'),tqb('cinquante-sept')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('700 + 50 = 750',[tSept2,tEt2,tCinquante2,tCinquante2b,tCinquante2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-morceaux')-.4,'Décomposer<br>un nombre');
  return { clips,FIN,titre:'Les tuiles de la couvreuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,au,ze,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=au&&T<ze)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
