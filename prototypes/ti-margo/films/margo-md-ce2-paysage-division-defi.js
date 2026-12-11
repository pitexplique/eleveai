/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 25 : « Le bac du batelier » (micro ce2_division_defi), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-division-defi-paysage.json.
   Paul, batelier : bac de 8 places, 30 personnes. 3 voyages pleins (3 × 8 = 24), il reste 6 (30 − 24 = 6) → un voyage de plus : 4 voyages (le reste compte).
   Bac de 10 places : 30 ÷ 10 = 3 voyages ; plus le bac est grand, moins il faut de voyages.
   Q1 : 22 cyclistes, 5 par voyage ; combien de voyages ? A 5, B 4, C 17 → A (4 × 5 = 20, reste 2 : un voyage de plus ; « 4 voyages » barré).
   Q2 : 47 tickets en carnets de 10 ; combien de carnets complets ? A 5, B 4, C 7 → B (4 × 10 = 40 ; les 7 tickets ne font pas un carnet).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md25P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd25PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }
/* Un trait rouge HORIZONTAL qui barre : (x, y) son centre, w sa largeur, u (0 → 1) */
function barreMd25PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }
/* Une personne : (x, yBas), h ; k varie ; casque de vélo si velo */
function personneMd25PE(c,x,yBas,h,{k=0,z=1,velo=false}={}){ if(z<=0) return; const s=h/100*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#6f4518','#3b1f0e','#e0a526','#212529'][k%5], TS=['#1c7ed6','#e64980','#f59f00','#7048e8','#2b8a3e','#e03131'][k%6];
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-15,-36,12,36,4); c.roundRect(3,-36,12,36,4); c.fill();
  c.fillStyle=TS; c.beginPath(); c.roundRect(-20,-74,40,44,9); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-88,17,0,7); c.fill();
  if(velo){ c.fillStyle=['#fab005','#40c057','#228be6'][k%3]; c.beginPath(); c.arc(0,-92,19,Math.PI,2*Math.PI); c.fill(); }
  else { c.fillStyle=CHEV; c.beginPath(); c.arc(0,-92,17,Math.PI*1.05,Math.PI*1.95); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-88,2.6,0,7); c.arc(6,-88,2.6,0,7); c.fill();
  c.restore(); }
/* Le bac : un plateau plat en bois avec ses barrières ; (x, yHaut), w ; places vides en cercles ; n personnes dessus */
function bacMd25PE(c,x,y,w,{places=8,n=0,z=1,lueur=0,h=70,velo=false,rouge=false}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=rouge?`rgba(224,49,49,${.35*lueur})`:`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.56,-h*1.6,w*1.12,h*2.2,20); c.fill(); }
  const pas=w*.86/places;
  for(let i=0;i<places;i++){ const px=-w*.43+pas*(i+.5);
    if(i<n) personneMd25PE(c,px,0,h,{k:i+(velo?3:0),velo});
    else { c.strokeStyle='#ffe066'; c.lineWidth=4; c.beginPath(); c.arc(px,-h*.25,Math.min(pas*.32,h*.2),0,7); c.stroke(); } }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(w/2,0); c.lineTo(w*.46,h*.32); c.lineTo(-w*.46,h*.32); c.closePath(); c.fill();
  c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.48,h*.12); c.lineTo(w*.48,h*.12); c.stroke();
  c.restore(); }
/* Un ticket : (x, y) le centre, w */
function ticketMd25PE(c,x,y,w,coul='#ffd43b'){ const h=w*.6; c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=2; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,4); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.25)'; c.setLineDash([3,3]); c.beginPath(); c.moveTo(x+w*.22,y-h/2); c.lineTo(x+w*.22,y+h/2); c.stroke(); c.setLineDash([]); }
/* Un carnet de 10 tickets : (x, yBas), w ; txt sur la couverture ; lueur */
function carnetMd25PE(c,x,yBas,w,{txt='10',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.62;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-h*1.4,w*1.24,h*1.6,16); c.fill(); }
  for(let i=4;i>=0;i--) ticketMd25PE(c,i*3,-h/2-i*4,w);
  c.fillStyle='#e67700'; c.fillRect(-w/2,-h,w*.18,h);
  if(txt) ecrire(c,txt,w*.08,-h/2-2,h*.6,'#5c3a1e'); c.restore(); }
/* PAUL, le batelier : ciré jaune, gants, bottes, une perche */
function paulMd25PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-110,-560+Math.sin(T*1.5)*10); c.lineTo(-70,40); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-230,36,170,8); c.roundRect(4,-230,36,170,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-90,44,90,8); c.roundRect(2,-90,44,90,8); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-58,-430,116,250,26); c.fill();
  c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-430); c.lineTo(0,-185); c.stroke();
  c.strokeStyle='#fcc419'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(-42,-400); c.lineTo(-88,-310); c.moveTo(42,-400); c.lineTo(66,-290); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(-92,-302,17,0,7); c.arc(68,-282,17,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#6f4518'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La rivière large : ciel, rive d'en face, eau, berge devant */
function riviereMd25PE(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#69db7c'; c.fillRect(-120,230,1300,50);
  c.fillStyle='#4dabf7'; c.fillRect(-120,280,1300,320); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4;
  for(let k=0;k<10;k++){ const x=k*130+((T*20)%130)-120; for(const y of [320,420,520]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-8,x+60,y); c.stroke(); } }
  c.fillStyle='#c5a46d'; c.fillRect(-120,600,1300,180); }

FILMS['division-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.25,'01-pleins':7.175,'02-un-de-plus':8.575,'03-plus-grand':9.155,'04-question':16.035,'04b-reponse':12.495,
    '05-question':15.51,'05b-reponse':12.705,'06-appris':10.985,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pleins':1.0,'02-un-de-plus':1.0,'03-plus-grand':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pl,up,pg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPaul0=m0('Paul'), tBatelier0=m0('batelier'), tBac0=m0('bac'), tLe0=m0('Le'), tHuit0=m0('huit'), t30_0=m0('trente');
  const m1=(w,k=1)=>mot('01-pleins',w,k), tTrois1=m1('Trois'), tPleins1=m1('pleins'), tTrois1b=m1('trois',2), tFois1=m1('fois'), tHuit1=m1('huit'), t24_1=m1('vingt-quatre'), tReste1=m1('reste'), tSix1=m1('six'), tRive1=m1('rive');
  const m2=(w,k=1)=>mot('02-un-de-plus',w,k), tVoyage2=m2('voyage'), tQuatre2=m2('quatre'), tIci2=m2('Ici'), tCompte2=m2('compte');
  const m3=(w,k=1)=>mot('03-plus-grand',w,k), tBac3=m3('bac'), tDix3=m3('dix'), t30_3=m3('trente'), tDiv3=m3('divisé'), tDix3b=m3('dix',2), tTrois3=m3('trois'), tVoy3=m3('voyages'), tPlus3=m3('Plus'), tMoins3=m3('moins');
  const mq1=(w,k=1)=>mot('04-question',w,k), t22Q=mq1('Vingt-deux'), tCycQ=mq1('cyclistes'), tEtQ=mq1('et'), tLeursQ=mq1('leurs'), tVelosQ=mq1('vélos'), tCinqQ=mq1('cinq'), tParQ=mq1('par'), tVoyQ=mq1('voyage');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tQuatreR=mr1('Quatre'), tFoisR=mr1('fois'), tCinqR=mr1('cinq'), tVingtR=mr1('vingt'), tResteR=mr1('reste'), tDeuxR=mr1('deux'),
    tUnR=mr1('un'), tCinqR2=mr1('Cinq',2), tQuatreR2=mr1('Quatre',2), tOublier=mr1('oublier');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPaulQ=mq2('Paul'), tRangeQ=mq2('range'), t47Q=mq2('quarante-sept'), tTicketsQ=mq2('tickets'), tEnQ=mq2('en'), tCarnetsQ=mq2('carnets'), tDeQ=mq2('de'), tDixQ=mq2('dix');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tQuatreS=mr2('Quatre'), tFoisS=mr2('fois'), tDixS=mr2('dix'), t40S=mr2('quarante'), tQuatreS2=mr2('quatre',2), tCarnetsS=mr2('carnets'),
    tSeptS=mr2('sept'), tFontS=mr2('font'), tCette=mr2('Cette');
  const mA=(w,k=1)=>mot('06-appris',w,k), tRelisA=mA('relis'), tPersonneA=mA('personne'), tDemandeA=mA('demande'), tPaquetsA=mA('paquets'), tCompteA=mA('compte');
  const finTitre=tPaul0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const FB=[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tRelisA,'je relis la question','#ffffff'],[tPersonneA,`personne ne reste${NBSP}:`,'#74c0fc'],[tDemandeA,'un voyage de plus','#74c0fc'],[tPaquetsA,`paquets complets${NBSP}:`,'#ffd43b'],[tCompteA,'le reste ne compte pas','#ffd43b']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,185+k*112,56*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pg){ plusGrand(c,T); tab.maj(); return; }
    if(T>=up){ unDePlus(c,T); tab.maj(); return; }
    if(T>=pl){ pleins(c,T); tab.maj(); return; }
    /* l'accroche : la rivière, le bac de 8 places, Paul sur la berge, 30 personnes */
    riviereMd25PE(c,T);
    if(T>=tBac0) bacMd25PE(c,400,450,640,{places:8,n:0,z:zoom(T,tBac0,.4),h:110});
    paulMd25PE(c,900,720,.95,{T});
    if(T>=tPaul0&&T<tLe0) etiquetteME(c,'Paul',560,90,62,{z:zoom(T,tPaul0,.45),coul:BLEU});
    if(T>=tBatelier0&&T<tLe0) etiquetteME(c,'batelier',560,195,56,{z:zoom(T,tBatelier0,.45),coul:ORANGE});
    if(T>=tHuit0) etiquetteME(c,'8 places',400,300,60,{z:zoom(T,tHuit0,.45),coul:ORANGE});
    if(T>=t30_0){ for(let i=0;i<10;i++) personneMd25PE(c,60+i*70,722,118,{k:i,z:zoom(T,t30_0+i*.04,.4)});
      etiquetteME(c,'30 personnes',470,100,64,{z:zoom(T,t30_0,.45),coul:ROSE,lueur:1}); }
    tab.maj();
  }
  /* 01 : 3 voyages pleins ; 3 × 8 = 24 ; 30 − 24 = 6 sur la rive */
  function pleins(c,T){
    for(let k=0;k<3;k++){ const t=pl+.1+k*.25; if(T>=t) bacMd25PE(c,270,205+k*197,500,{places:8,n:8,z:zoom(T,t,.4),h:112}); }
    formuleMd25PE(c,T,790,170,['3','×','8','=','24'],[tTrois1b,tFois1,tHuit1,t24_1,t24_1],90,FB);
    formuleMd25PE(c,T,790,340,['30','−','24','=','6'],[tReste1,tReste1,tReste1,tReste1,tSix1],90,FB);
    if(T>=tSix1) for(let i=0;i<6;i++) personneMd25PE(c,640+i*60,598,120,{k:i+2,z:zoom(T,tSix1+i*.06,.4)});
    if(T>=tRive1) etiquetteME(c,'sur la rive',790,670,56,{z:zoom(T,tRive1,.45),coul:ROSE});
  }
  /* 02 : un voyage de plus pour les 6 : 4 voyages ; ici le reste compte */
  function unDePlus(c,T){
    for(let k=0;k<4;k++){ const quatre=k===3, t=quatre?tVoyage2:up+.05; if(T>=t) bacMd25PE(c,k%2?790:270,252+Math.floor(k/2)*238,470,{places:8,n:quatre?6:8,z:zoom(T,t,.4),h:112,lueur:quatre?1:0}); }
    if(T>=tQuatre2) etiquetteME(c,'4 voyages',528,640,64,{z:zoom(T,tQuatre2,.45),coul:VERT,lueur:1});
    if(T>=tIci2) etiquetteME(c,'ici, le reste compte',528,62,56,{z:zoom(T,tIci2,.45),coul:ROSE});
  }
  /* 03 : un bac de 10 places : 30 ÷ 10 = 3 voyages ; plus le bac est grand, moins de voyages */
  function plusGrand(c,T){
    if(T>=tBac3) bacMd25PE(c,528,330,820,{places:10,n:10,z:zoom(T,tBac3,.4),h:110});
    if(T>=tDix3&&T<tPlus3) etiquetteME(c,'10 places',528,90,62,{z:zoom(T,tDix3,.45),coul:ORANGE});
    if(T>=tPlus3) etiquetteME(c,'plus le bac est grand,',528,90,56,{z:zoom(T,tPlus3,.45),coul:BLEU});
    formuleMd25PE(c,T,390,520,['30','÷','10','=','3'],[t30_3,tDiv3,tDix3b,tTrois3,tTrois3],96,FB);
    if(T>=tVoy3&&T<tMoins3) etiquetteME(c,'voyages',870,520,58,{z:zoom(T,tVoy3,.45),coul:VERT});
    if(T>=tMoins3) etiquetteME(c,'moins de voyages',528,660,58,{z:zoom(T,tMoins3,.45),coul:BLEU,lueur:1});
  }
  /* Q1 : 22 cyclistes, 5 par voyage ; réponse : 4 voyages pleins, reste 2, un voyage de plus : 5 voyages */
  const XB1=[[128,286],[384,286],[128,436],[384,436],[128,586]];
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      for(let n=0;n<22;n++){ const t=t22Q+n*.03; if(T>=t) personneMd25PE(c,256+((n%8)-3.5)*60,282+Math.floor(n/8)*112,88,{k:n,velo:true}); }
      if(T>=t22Q) etiquetteME(c,'22 cyclistes',256,70,58,{z:zoom(T,t22Q,.45),coul:ROSE});
      if(T>=tCinqQ) bacMd25PE(c,256,592,380,{places:5,n:0,z:zoom(T,tCinqQ,.4),h:90});
      if(T>=tVoyQ) etiquetteME(c,'5 par voyage',256,672,52,{z:zoom(T,tVoyQ,.45),coul:ORANGE});
      return; }
    formuleMd25PE(c,T,256,46,['4','×','5','=','20'],[tQuatreR,tFoisR,tCinqR,tVingtR,tVingtR],64,FB);
    formuleMd25PE(c,T,256,118,['22','−','20','=','2'],[tResteR,tResteR,tResteR,tResteR,tDeuxR],64,FB);
    for(let k=0;k<5;k++){ const cinq=k===4, t=cinq?tUnR:r1+.3+k*.2; if(T>=t) bacMd25PE(c,XB1[k][0],XB1[k][1],250,{places:5,n:cinq?2:5,z:zoom(T,t,.4),h:104,velo:true,lueur:cinq&&T<tCinqR2?1:0}); }
    if(T>=tCinqR2) etiquetteME(c,'5 voyages',378,516,46,{z:zoom(T,tCinqR2,.45),coul:VERT,lueur:T<tQuatreR2?1:0});
    if(T>=tQuatreR2){ ecrire(c,'4 voyages',378,622,48*Math.min(1.06,zoom(T,tQuatreR2,.4)),CRAIE.faux); barreMd25PE(c,378,622,205,entreE(T,tOublier,tOublier+.5)); }
  }
  /* Q2 : 47 tickets en carnets de 10 ; réponse : 4 carnets complets ; 7 tickets ne font pas un carnet */
  const F2=fin('05b-reponse')+.8;
  function question2(c,T){ const enR=T>=r2; c.save(); c.translate(272*entreE(T,F2,F2+.45),0); question2b(c,T,enR); c.restore(); }
  function question2b(c,T,enR){
    if(!enR){ let n=0;
      [10,10,9,9,9].forEach((nb,rg)=>{ for(let i=0;i<nb;i++){ const t=t47Q+n*.02; if(T>=t) ticketMd25PE(c,256+(i-(nb-1)/2)*48+(rg%2?8:0),470-rg*48,44,['#ffd43b','#ffa8a8','#a5d8ff'][n%3]); n++; } });
      if(T>=t47Q) etiquetteME(c,'47 tickets',256,70,58,{z:zoom(T,t47Q,.45),coul:ROSE});
      if(T>=tCarnetsQ) carnetMd25PE(c,256,680,170,{txt:T>=tDixQ?'10':'',z:zoom(T,tCarnetsQ,.4)});
      if(T>=tDixQ) etiquetteME(c,'carnets de 10',256,170,54,{z:zoom(T,tDixQ,.45),coul:ORANGE});
      return; }
    formuleMd25PE(c,T,256,70,['4','×','10','=','40'],[tQuatreS,tFoisS,tDixS,t40S,t40S],76,FB);
    for(let k=0;k<4;k++){ const t=tQuatreS+k*.15; if(T>=t) carnetMd25PE(c,62+k*122,290,112,{z:zoom(T,t,.4)}); }
    if(T>=tCarnetsS) etiquetteME(c,'4 carnets complets',250,372,48,{z:zoom(T,tCarnetsS,.45),coul:VERT,lueur:T<tSeptS?1:0});
    if(T>=tSeptS){ for(let i=0;i<7;i++) ticketMd25PE(c,256+(i-3)*66,452,56,['#ffd43b','#ffa8a8','#a5d8ff'][i%3]);
      etiquetteME(c,'7 tickets',256,525,52,{z:zoom(T,tSeptS,.45),coul:ORANGE}); }
    if(T>=tFontS) etiquetteME(c,'pas un carnet',256,650,52,{z:zoom(T,tFontS,.45),coul:'#c92a2a',lueur:T>=tCette?1:0});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('22 cyclistes',[t22Q,tCycQ]),phraseE('et leurs vélos,',[tEtQ,tLeursQ,tVelosQ]),phraseE('5 par voyage.',[tCinqQ,tParQ,tVoyQ])];
  qa.jusque('Combien'); phrase1.push(qa(`Combien de voyages${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('Paul range 47 tickets',[tPaulQ,tRangeQ,t47Q,tTicketsQ]),phraseE('en carnets de 10.',[tEnQ,tCarnetsQ,tDeQ,tDixQ])];
  qb.jusque('Combien'); phrase2.push(qb('Combien de')); phrase2.push(qb(`carnets complets${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5',tqa('A'),tqa('cinq',2)],['4',tqa('B'),tqa('quatre')],['17',tqa('C'),tqa('dix-sept')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('5 voyages',[tCinqR2,mr1('voyages')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5',tqb('A'),tqb('cinq')],['4',tqb('B'),tqb('quatre')],['7',tqb('C'),tqb('sept')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('4 carnets complets',[tQuatreS2,tCarnetsS,mr2('complets')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuatre2+.8,'Un voyage<br>de plus&nbsp;?');
  return { clips,FIN,titre:'Le bac du batelier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pl,up,pg,q1,r1,q2,r2,ap,f],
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
