/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 31 : « Les bâches de la bâchière » (micro ce2_fraction_lire), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-lire-fraction-paysage.json.
   Romane, bâchière, coud des bâches faites de bandes égales. 5 bandes, 2 rouges : 2/5 (le 5 en bas d'abord, puis le 2 en haut).
   En bas : le partage ; en haut : les parts prises. Demis, tiers, quarts, cinquièmes, sixièmes.
   Q1 : 8 bandes, 3 bleues ; A 3/5, B 5/8, C 3/8 → C (5/8 = les blanches ; 3/5 mélange).
   Q2 : la commande dit 4/6 en rouge ; A 6 bandes 4 rouges, B 6 bandes 2 rouges, C 4 bandes 2 rouges → A (B = 2/6).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc31P).
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracFc31P(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>`; }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc31PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Une BÂCHE : (x, y) le centre, w × h, n bandes verticales égales ; coul(i) → couleur de la bande i ; œillets sur le bord ; lueur(i) */
function bacheFc31PE(c,x,y,w,h,n,coul,{z=1,lueur=()=>0,numeros=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=w*k, H=h*k, x0=x-W/2, y0=y-H/2, l=W/n;
  for(let i=0;i<n;i++){ const lu=lueur(i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${.6*lu})`; c.fillRect(x0+i*l-8,y0-14,l+16,H+28); } }
  for(let i=0;i<n;i++){ c.fillStyle=coul(i); c.fillRect(x0+i*l,y0,l,H); }
  c.strokeStyle='#343a40'; c.lineWidth=4; c.setLineDash([12,8]); for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*l,y0); c.lineTo(x0+i*l,y0+H); c.stroke(); } c.setLineDash([]);
  c.lineWidth=6; c.strokeRect(x0,y0,W,H);
  c.fillStyle='#adb5bd'; for(let i=0;i<=n;i++) for(const yy of [y0+12,y0+H-12]){ c.beginPath(); c.arc(x0+Math.min(W-12,Math.max(12,i*l)),yy,7,0,7); c.fill(); }
  if(numeros>0) for(let i=0;i<n;i++) if(numeros>i) ecrire(c,String(i+1),x0+(i+.5)*l,y0+H/2,Math.min(48,l*.6),'#212529'); }
/* Une lettre de choix dans un rond */
function lettreFc31PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,46,'#212529'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreFc31PE(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=10; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une flèche de (x0,y0) vers (x1,y1) */
function flecheFc31PE(c,x0,y0,x1,y1,coul){ const a=Math.atan2(y1-y0,x1-x0); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1-Math.cos(a)*18,y1-Math.sin(a)*18); c.stroke();
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1-Math.cos(a-.45)*34,y1-Math.sin(a-.45)*34); c.lineTo(x1-Math.cos(a+.45)*34,y1-Math.sin(a+.45)*34); c.closePath(); c.fill(); }
/* ROMANE, la bâchière, à genoux : salopette bleue, t-shirt jaune, genouillères, une grosse aiguille et son fil */
function romaneFc31PE(c,x,yBas,s=1,{coud=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  /* jambes repliées (à genoux, de profil vers la gauche) */
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-20,-150,46,130,14); c.fill(); c.beginPath(); c.roundRect(-20,-50,170,46,14); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-34,-58,44,58,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(130,-46,50,46,8); c.fill();
  /* buste */
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-50,-360,100,220,26); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-44,-260,88,120,10); c.fill(); c.fillRect(-36,-320,14,62); c.fillRect(22,-320,14,62);
  const a=Math.sin(coud*Math.PI*2)*18;
  c.strokeStyle='#fab005'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-330); c.lineTo(-100,-230+a); c.moveTo(36,-330); c.lineTo(-40,-220); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-104,-226+a,16,0,7); c.arc(-44,-216,16,0,7); c.fill();
  /* l'aiguille et le fil */
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-110,-232+a); c.lineTo(-160,-200+a); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(-104,-226+a); c.quadraticCurveTo(-60,-150,-130,-110); c.stroke();
  /* tête */
  c.fillStyle=PEAU; c.fillRect(-12,-392,24,36); c.beginPath(); c.arc(0,-424,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-436,46,Math.PI*.9,Math.PI*2.1); c.fill(); c.beginPath(); c.arc(30,-470,22,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-424,40,.25,Math.PI-.25); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-428,5,0,7); c.arc(14,-428,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-410,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier : plancher de bois, mur, rouleaux de toile */
function atelierFc31PE(c){ c.fillStyle='#e9ecef'; c.fillRect(-120,-60,1300,420);
  for(let i=0;i<4;i++){ c.fillStyle=['#e03131','#1c7ed6','#f8f9fa','#2b8a3e'][i]; c.beginPath(); c.roundRect(-40+i*90,40,60,280,20); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=3; c.stroke(); }
  c.fillStyle='#c8956a'; c.fillRect(-120,360,1300,420);
  c.strokeStyle='rgba(122,74,29,.45)'; c.lineWidth=3; for(let y=360;y<780;y+=48){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
  for(let y=360,k=0;y<780;y+=48,k++) for(let x=-120+(k%2)*130;x<1180;x+=260){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+48); c.stroke(); } }

FILMS['lire-fraction']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.85,'01-lire':8.575,'02-bas-haut':7.625,'03-noms':11.88,'04-question':13.71,'04b-reponse':12.635,
    '05-question':12.52,'05b-reponse':10.98,'06-appris':8.06,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-lire':1.0,'02-bas-haut':1.0,'03-noms':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,li,bh,no,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:56px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1.15em;padding:4px 0;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRomane0=m0('Romane'), tBachiere0=m0('bâchière'), tCoud0=m0('coud'), tCette0=m0('Cette'), tBandes0=m0('bandes'), tRouges0=m0('rouges');
  const m1=(w,k=1)=>mot('01-lire',w,k), tCinq1=m1('Cinq'), tCinquiemes1=m1('cinquièmes'), tDeux1=m1('Deux'), tRouges1=m1('rouges'), tDeux1b=m1('deux',2), tCinquiemes1b=m1('cinquièmes',2);
  const m2=(w,k=1)=>mot('02-bas-haut',w,k), tBas2=m2('bas'), tPartage2=m2('partagé'), tHaut2=m2('haut'), tPrend2=m2('prend');
  const m3=(w,k=1)=>mot('03-noms',w,k), N3=[[m3('Deux'),m3('demis'),'2','des demis'],[m3('Trois'),m3('tiers'),'3','des tiers'],[m3('Quatre'),m3('quarts'),'4','des quarts'],
    [m3('cinquièmes'),m3('cinquièmes'),'5','des cinquièmes'],[m3('sixièmes'),m3('sixièmes'),'6','des sixièmes']], tSuite3=m3('ainsi');
  const mq1=(w,k=1)=>mot('04-question',w,k), tBacheQ=mq1('bâche'), tBleueQ=mq1('bleue');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tHuitR=mr1('Huit'), tTroisR=mr1('trois'), tBleuesR=mr1('bleues'), tHuitiemesR=mr1('huitièmes'), tCinqR=mr1('Cinq'), tHuitiemes2R=mr1('huitièmes',2),
    tBlanchesR=mr1('blanches'), tTrois3R=mr1('trois',3), tMelangeR=mr1('mélange');
  const mq2=(w,k=1)=>mot('05-question',w,k), tCommandeQ=mq2('commande'), tQuatreQ=mq2('quatre'), tSixiemesQ=mq2('sixièmes'), tQuelleQ=mq2('Quelle');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tSixR=mr2('Six'), tBandesR2=mr2('bandes'), tQuatreR=mr2('Quatre'), tRougesR2=mr2('rouges'), tBR=mr2('B'), tDeuxR=mr2('deux'), tSixiemesR=mr2('sixièmes');
  const mA=(w,k=1)=>mot('06-appris',w,k), tBasA=mA('bas'), tPartageA=mA('partage'), tHautA=mA('haut'), tPrisesA=mA('prises'), tTroisA=mA('Trois'), tHuitA=mA('huit'), tHuitiemesA=mA('huitièmes');
  const finTitre=tRomane0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLc='#74c0fc';
  const ROUGE='#e03131', BLANC='#f8f9fa', BLEUb='#4dabf7';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc31PE(c,T,500,170,[['en bas :',tBasA,J],['le partage',tPartageA,B]],70);
      ligneFc31PE(c,T,500,320,[['en haut :',tHautA,OK],['les parts prises',tPrisesA,B]],70);
      if(T>=tTroisA) fractionE(c,T>=tTroisA?3:null,T>=tHuitA?8:null,250,500,74,{coulNum:OK,coulDen:J,z:zoom(T,tTroisA,.4)});
      if(T>=tHuitiemesA) ecrire(c,':  trois huitièmes',320,500,66*Math.min(1.05,zoom(T,tHuitiemesA,.4)),B,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=no){ /* 03 : les noms */
      N3.forEach(([t0,t1,n,txt],k)=>{ const y=80+k*130; if(T>=t0) ecrire(c,n,200,y,84*Math.min(1.05,zoom(T,t0,.4)),J);
        if(T>=t0) ecrire(c,'→',290,y,70,B); if(T>=t1) ecrire(c,txt,360,y,72*Math.min(1.05,zoom(T,t1,.4)),k<3?OK:BLc,'left'); });
      if(T>=tSuite3) ecrire(c,'…',200,680,70,B);
      tab.maj(); return; }
    if(T>=bh){ /* 02 : en bas le partage, en haut les parts prises */
      fractionE(c,2,5,330,360,140,{coulNum:OK,coulDen:J});
      if(T>=tBas2){ flecheFc31PE(c,560,560,400,470,J); etiquetteME(c,'en bas : le partage',740,600,60,{z:zoom(T,tBas2,.45),coul:ORANGE,lueur:T<tHaut2?1:0}); }
      if(T>=tHaut2){ flecheFc31PE(c,560,140,400,240,OK); etiquetteME(c,'en haut : les parts prises',690,100,50,{z:zoom(T,tHaut2,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }
    if(T>=li){ /* 01 : 5 bandes, 2 rouges ; 2/5 se construit, le 5 en bas d'abord */
      bacheFc31PE(c,330,390,600,320,5,(i)=>i<2&&T>=tDeux1?ROUGE:BLANC,{z:zoom(T,li,.4),lueur:(i)=>T>=tRouges1&&i<2?.9:0});
      if(T>=tCinq1) etiquetteME(c,'5 bandes égales',330,110,62,{z:zoom(T,tCinq1,.45),coul:BLEU});
      if(T>=tCinquiemes1) fractionE(c,T>=tDeux1b?2:null,5,850,390,120,{coulNum:RG,coulDen:J,z:zoom(T,tCinquiemes1,.4)});
      if(T>=tCinquiemes1b) etiquetteME(c,'rouges',850,640,56,{z:zoom(T,tCinquiemes1b,.45),coul:'#c92a2a'});
      tab.maj(); return; }
    /* l'accroche : l'atelier, Romane coud une grande bâche */
    atelierFc31PE(c);
    bacheFc31PE(c,400,540,640,230,5,(i)=>i<2&&T>=tRouges0?ROUGE:BLANC,{lueur:(i)=>T>=tBandes0&&T<tRouges0?.6:0});
    romaneFc31PE(c,880,690,.9,{coud:T>=tCoud0?T*1.2:0});
    if(T>=tRomane0) etiquetteME(c,'Romane',640,90,62,{z:zoom(T,tRomane0,.45),coul:BLEU});
    if(T>=tBachiere0) etiquetteME(c,'bâchière',640,190,58,{z:zoom(T,tBachiere0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : 8 bandes, 3 bleues ; réponse 3/8, 5/8 les blanches, 3/5 barré */
  function question1(c,T){ const enR=T>=r1;
    const col=(i)=>i<3?BLEUb:BLANC;
    if(!enR){ if(T>=tBacheQ) bacheFc31PE(c,255,340,480,320,8,col,{z:zoom(T,tBacheQ,.4),lueur:(i)=>T>=tBleueQ&&i<3?.8:0}); return; }
    bacheFc31PE(c,255,215,480,250,8,col,{numeros:T>=tHuitR?Math.min(8,Math.floor((T-tHuitR)/.08)+1):0,
      lueur:(i)=>(T>=tTroisR&&T<tCinqR&&i<3)||(T>=tCinqR&&T<tTrois3R&&i>=3)?.9:0});
    if(T>=tHuitR) fractionE(c,T>=tTroisR?3:null,8,5,500,80,{coulNum:BLc,coulDen:J,z:zoom(T,tHuitR,.4)});
    if(T>=tBleuesR) ecrire(c,'bleues',5,640,42,BLc);
    if(T>=tCinqR) fractionE(c,5,8,225,500,80,{coulNum:B,coulDen:J,z:zoom(T,tCinqR,.4)});
    if(T>=tBlanchesR) ecrire(c,'blanches',225,640,42,B);
    if(T>=tTrois3R){ fractionE(c,3,5,410,500,80,{coul:RG,z:zoom(T,tTrois3R,.4)}); barreFc31PE(c,370,565,450,435,(T-tMelangeR)/.4); }
  }
  /* Q2 : la commande « 4/6 en rouge » ; trois bâches A, B, C */
  function question2(c,T){ const enR=T>=r2, Y=[300,465,630], X=enR?268:280, W=320, H=120;
    /* l'étiquette de la commande */
    if(T>=tCommandeQ){ const z=zoom(T,tCommandeQ,.4), k=Math.min(1.05,z);
      c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(256-230*k,20,460*k,180,18); c.fill(); c.stroke();
      c.fillStyle='#868e96'; c.beginPath(); c.arc(256-200*k,48,9,0,7); c.fill();
      if(T>=tQuatreQ) fractionE(c,4,T>=tSixiemesQ?6:null,enR?400:160,112,56,{coul:'#212529',coulNum:'#c92a2a',coulDen:'#212529',z:zoom(T,tQuatreQ,.4)});
      if(!enR&&T>=mq2('rouge')) ecrire(c,'en rouge',340,112,52*Math.min(1.05,zoom(T,mq2('rouge'),.4)),'#c92a2a');
      if(enR){ if(T>=tQuatreR) ecrire(c,'4 rouges',175,78,46,'#c92a2a'); if(T>=tSixR) ecrire(c,'6 bandes',175,148,46,'#212529'); } }
    const choix=[[6,4,'A'],[6,2,'B'],[4,2,'C']];
    choix.forEach(([n,p,L],k)=>{ if(T<mq2(L)&&!enR) return;
      const lu=enR&&((k===0&&T>=tA2&&T<tBR)||(k===1&&T>=tBR));
      bacheFc31PE(c,X,Y[k],W,H,n,(i)=>i<p?ROUGE:BLANC,{z:enR?1:zoom(T,mq2(L),.4),lueur:()=>lu?.75:0});
      lettreFc31PE(c,L,62,Y[k],{lueur:lu}); });
    if(enR&&T>=tDeuxR) fractionE(c,2,T>=tSixiemesR?6:null,476,Y[1],58,{coul:RG,z:zoom(T,tDeuxR,.4)});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Quelle fraction'),qa('de cette bâche'),qa(`est bleue${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Sur la commande,'),qb('Romane lit :'),qb('quatre sixièmes'),qb('en rouge.'),qb('Quelle bâche'),qb(`est juste${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracFc31P(3,5),tqa('A'),tqa('trois')],[fracFc31P(5,8),tqa('B'),tqa('cinq')],[fracFc31P(3,8),tqa('C'),tqa('trois',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('trois huitièmes',[tTroisR,tHuitiemesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la bâche A',tqb('A'),tqb('A')],['la bâche B',tqb('B'),tqb('B')],['la bâche C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('6 bandes, 4 rouges',[tSixR,tBandesR2,tQuatreR,tRougesR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCinquiemes1b+.6,'Lire<br>une fraction');
  return { clips,FIN,titre:'Les bâches de la bâchière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,li,bh,no,q1,r1,q2,r2,ap,f],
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
