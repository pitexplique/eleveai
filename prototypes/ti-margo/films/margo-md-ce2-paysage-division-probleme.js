/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 24 : « Les fraises de la cueilleuse » (micro ce2_division_probleme), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-division-probleme-paysage.json.
   Julie, cueilleuse de fraises : 48 fraises en barquettes de 6 ; combien de fois 6 dans 48 ? 6 × 8 = 48, 48 ÷ 6 = 8 barquettes.
   Partage : 40 fraises entre 5 enfants ; 40 ÷ 5 = 8 chacun.
   Q1 : 63 fraises, barquettes de 9 ; combien de barquettes ? A 54, B 7, C 72 → B (9 × 7 = 63 ; 63 ÷ 9 = 7).
   Q2 : 32 fraises, sachets de 4 ; quel calcul ? A 32 × 4, B 32 − 4, C 32 ÷ 4 → C (32 ÷ 4 = 8 ; 4 × 8 = 32).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md24P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd24PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }
/* Une fraise : (x, y) le centre, r */
function fraiseMd24PE(c,x,y,r){ c.fillStyle='#e03131'; c.strokeStyle='#a51111'; c.lineWidth=Math.max(1.5,r*.08);
  c.beginPath(); c.moveTo(x,y+r*1.1); c.bezierCurveTo(x-r*1.25,y+r*.2,x-r*1.05,y-r*.85,x,y-r*.7); c.bezierCurveTo(x+r*1.05,y-r*.85,x+r*1.25,y+r*.2,x,y+r*1.1); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; for(const [a,b] of [[-.4,-.2],[.35,-.25],[0,.2],[-.3,.45],[.3,.45]]){ c.beginPath(); c.arc(x+a*r,y+b*r,Math.max(1.2,r*.07),0,7); c.fill(); }
  c.fillStyle='#2b8a3e'; c.beginPath(); for(let i=0;i<5;i++){ const an=Math.PI+i*Math.PI/4; c.ellipse(x+Math.cos(an)*r*.35,y-r*.75+Math.sin(an)*r*.12,r*.32,r*.12,an,0,7); } c.fill(); }
/* Une barquette verte : (x, yBas), w ; n fraises dessus (rangées de 3) ; txt sur le devant */
function barquetteMd24PE(c,x,yBas,w,n,{txt='',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.42, rf=w*.11;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-h*2.3,w*1.24,h*2.5,20); c.fill(); }
  for(let i=0;i<n;i++){ const rg=Math.floor(i/3), col=i%3; fraiseMd24PE(c,(col-1)*w*.28+(rg%2?w*.06:0),-h-rf*.6-rg*rf*1.15,rf); }
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(3,w*.02); c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.4,0); c.lineTo(-w*.4,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(const u of [-.25,0,.25]){ c.beginPath(); c.moveTo(u*w,-h*.85); c.lineTo(u*w*.85,-h*.12); c.stroke(); }
  if(txt) ecrire(c,txt,0,-h*.5,h*.7,'#fff'); c.restore(); }
/* Un sachet en papier : (x, yBas), w ; n fraises qui dépassent ; txt */
function sachetMd24PE(c,x,yBas,w,n,{txt='',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*1.05, rf=w*.15;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.7,-h*1.35,w*1.4,h*1.5,20); c.fill(); }
  for(let i=0;i<n;i++) fraiseMd24PE(c,(i-(n-1)/2)*w*.22,-h-rf*.2-(i%2)*rf*.5,rf);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(3,w*.03); c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.46,0); c.lineTo(-w*.46,0); c.closePath(); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,0,-h*.45,w*.5,'#5c3a1e'); c.restore(); }
/* Un enfant : (x, yBas), h ; k varie */
function enfantMd24PE(c,x,yBas,h,{k=0,z=1}={}){ if(z<=0) return; const s=h/100*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#6f4518','#3b1f0e','#e0a526','#212529'][k%5], TS=['#1c7ed6','#e64980','#f59f00','#7048e8','#2b8a3e'][k%5];
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-15,-36,12,36,4); c.roundRect(3,-36,12,36,4); c.fill();
  c.fillStyle=TS; c.beginPath(); c.roundRect(-20,-74,40,44,9); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-88,17,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(0,-92,17,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-88,2.6,0,7); c.arc(6,-88,2.6,0,7); c.fill();
  c.restore(); }
/* JULIE, la cueilleuse, à genoux : chapeau de paille, salopette, une fraise à la main */
function julieMd24PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-60,-70,150,60,24); c.fill(); c.beginPath(); c.roundRect(-50,-170,70,120,16); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(70,-50,44,50,10); c.fill();
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(-54,-370,108,220,26); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-46,-310,92,170,14); c.fill(); c.fillRect(-40,-370,12,70); c.fillRect(28,-370,12,70);
  const a=Math.sin(T*2.2)*.08; c.strokeStyle='#fff3bf'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-340); c.lineTo(-90,-240+a*60); c.moveTo(40,-340); c.lineTo(70,-230); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-92,-232+a*60,15,0,7); c.arc(72,-222,15,0,7); c.fill();
  fraiseMd24PE(c,-92,-206+a*60,16);
  c.fillStyle=PEAU; c.fillRect(-12,-402,24,36); c.beginPath(); c.arc(0,-434,42,0,7); c.fill();
  c.fillStyle='#e0a526'; c.beginPath(); c.arc(0,-448,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  /* le chapeau de paille */
  c.fillStyle='#f5d58a'; c.beginPath(); c.ellipse(0,-470,84,18,0,0,7); c.fill(); c.beginPath(); c.roundRect(-40,-520,80,52,16); c.fill();
  c.fillStyle='#e03131'; c.fillRect(-40,-482,80,10);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-430,6,0,7); c.arc(15,-430,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-414,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le champ de fraises : ciel, rangs de terre et de plants, quelques fraises rouges */
function champMd24PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#a87c5a'; c.fillRect(-120,300,1300,480);
  for(const [y,r] of [[340,22],[440,28],[560,34]]){ c.fillStyle='#8a5a3c'; c.fillRect(-120,y+r*.6,1300,r*.8);
    for(let x=-60;x<1160;x+=r*3.2){ c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,y,r,0,7); c.arc(x+r*.8,y+r*.2,r*.8,0,7); c.fill(); fraiseMd24PE(c,x+r*.5,y+r*.5,r*.3); } } }

FILMS['division-probleme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.785,'01-chercher':8.75,'02-calcul':6.46,'03-partage':7.805,'04-question':15.47,'04b-reponse':5.935,
    '05-question':19.56,'05b-reponse':8.655,'06-appris':11.27,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chercher':1.0,'02-calcul':1.0,'03-partage':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ch,ca,pa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJulie0=m0('Julie'), tCueil0=m0('cueilleuse'), tElle0=m0('Elle'), t48_0=m0('quarante-huit'), tBarq0=m0('barquettes'), tSix0=m0('six');
  const m1=(w,k=1)=>mot('01-chercher',w,k), tSix1=m1('six'), tCombien1=m1('combien'), tCombien1b=m1('combien',2), t48_1=m1('quarante-huit');
  const m2=(w,k=1)=>mot('02-calcul',w,k), tSix2=m2('Six'), tFois2=m2('fois'), tHuit2=m2('huit'), t48_2=m2('quarante-huit'), t48_2b=m2('quarante-huit',2), tDiv2=m2('divisé'), tSix2b=m2('six',2), tHuit2b=m2('huit',2), tBarq2=m2('barquettes');
  const m3=(w,k=1)=>mot('03-partage',w,k), t40_3=m3('quarante'), tCinq3=m3('cinq'), tEnfants3=m3('enfants'), t40_3b=m3('Quarante',2), tDiv3=m3('divisé'), tCinq3b=m3('cinq',2), tHuit3=m3('huit'), tChacun3=m3('chacun');
  const mq1=(w,k=1)=>mot('04-question',w,k), t63Q=mq1('Soixante-trois'), tFraisesQ=mq1('fraises'), tDansQ=mq1('dans'), tDesQ=mq1('des'), tBarqQ=mq1('barquettes'), tDeQ=mq1('de'), tNeufQ=mq1('neuf'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tNeufR=mr1('Neuf'), tFoisR=mr1('fois'), tSeptR=mr1('sept'), t63R=mr1('soixante-trois'), tSeptR2=mr1('sept',2), tBarqR=mr1('barquettes');
  const mq2=(w,k=1)=>mot('05-question',w,k), tJulieQ=mq2('Julie'), tMetQ=mq2('met'), t32Q=mq2('trente-deux'), tFraisesQ2=mq2('fraises'), tDansQ2=mq2('dans'), tDesQ2=mq2('des'), tSachetsQ=mq2('sachets'), tDeQ2=mq2('de'), tQuatreQ=mq2('quatre'), tNombreQ=mq2('nombre');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), t32R=mr2('Trente-deux'), tDivR2=mr2('divisé'), tQuatreR=mr2('quatre'), tHuitR=mr2('huit'), tSachetsR=mr2('sachets'), tCar2=mr2('Car'),
    tQuatreR2=mr2('quatre',2), tFoisR2=mr2('fois'), tHuitR2=mr2('huit',2), t32R2=mr2('trente-deux',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tPartsA=mA('parts'), tChercheA=mA('cherche'), tVerifA=mA('vérifie');
  const finTitre=tJulie0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const FB=[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tPartsA,`parts ou paquets égaux${NBSP}: ÷`,'#74c0fc'],[tChercheA,`combien de fois 6 dans 48${NBSP}?`,'#ffd43b'],[tVerifA,'je vérifie avec ×','#8ce99a']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,220+k*140,62*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pa){ partage(c,T); tab.maj(); return; }
    if(T>=ca){ calcul(c,T); tab.maj(); return; }
    if(T>=ch){ /* 01 : les trois étiquettes du problème */
      etiquetteME(c,'48 fraises',528,110,66,{z:zoom(T,ch+.1,.45),coul:ROSE});
      if(T>=tSix1) etiquetteME(c,'6 par barquette',528,250,66,{z:zoom(T,tSix1,.45),coul:ORANGE});
      if(T>=tCombien1) etiquetteME(c,`combien de barquettes${NBSP}?`,528,390,62,{z:zoom(T,tCombien1,.45),coul:BLEU,lueur:T<tCombien1b?1:0});
      if(T>=tCombien1b) formuleMd24PE(c,T,528,570,['6','×','?','=','48'],[tCombien1b,tCombien1b,tCombien1b,t48_1,t48_1],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      tab.maj(); return; }
    /* l'accroche : le champ, Julie à genoux, une barquette de 6 */
    champMd24PE(c);
    julieMd24PE(c,860,700,1);
    if(T>=tBarq0) barquetteMd24PE(c,200,680,280,6,{txt:T>=tSix0?'6':'',z:zoom(T,tBarq0,.4)});
    if(T>=tJulie0&&T<tElle0) etiquetteME(c,'Julie',560,90,62,{z:zoom(T,tJulie0,.45),coul:BLEU});
    if(T>=tCueil0&&T<tElle0) etiquetteME(c,'cueilleuse de fraises',500,195,56,{z:zoom(T,tCueil0,.45),coul:ORANGE});
    if(T>=t48_0) etiquetteME(c,'48 fraises',500,100,66,{z:zoom(T,t48_0,.45),coul:ROSE,lueur:1});
    if(T>=tSix0) etiquetteME(c,'barquettes de 6',300,228,56,{z:zoom(T,tSix0,.45),coul:ORANGE});
    tab.maj();
  }
  /* 02 : 6 × 8 = 48 ; 48 ÷ 6 = 8 ; huit barquettes */
  function calcul(c,T){
    for(let k=0;k<8;k++){ const t=ca+.1+k*.09; if(T>=t) barquetteMd24PE(c,85+(k%4)*125,330+Math.floor(k/4)*230,102,6,{z:zoom(T,t,.4),lueur:T>=tBarq2?.7:0}); }
    formuleMd24PE(c,T,800,200,['6','×','8','=','48'],[tSix2,tFois2,tHuit2,t48_2,t48_2],90,FB);
    formuleMd24PE(c,T,800,390,['48','÷','6','=','8'],[t48_2b,tDiv2,tSix2b,tHuit2b,tHuit2b],90,FB);
    if(T>=tBarq2) etiquetteME(c,'8 barquettes',800,570,62,{z:zoom(T,tBarq2,.45),coul:VERT,lueur:1});
  }
  /* 03 : 40 fraises entre 5 enfants ; 40 ÷ 5 = 8 chacun */
  const XE=[140,330,520,710,900];
  function partage(c,T){
    if(T>=t40_3) etiquetteME(c,'40 fraises',528,75,64,{z:zoom(T,t40_3,.45),coul:ROSE});
    XE.forEach((x,i)=>{ const t=tCinq3+i*.1; if(T>=t) enfantMd24PE(c,x,370,170,{k:i,z:zoom(T,t,.4)});
      if(T>=tHuit3) for(let j=0;j<8;j++) fraiseMd24PE(c,x+((j%4)-1.5)*38,410+Math.floor(j/4)*40,16); });
    if(T>=tEnfants3&&T<t40_3b) etiquetteME(c,'5 enfants',528,560,60,{z:zoom(T,tEnfants3,.45),coul:BLEU});
    formuleMd24PE(c,T,400,600,['40','÷','5','=','8'],[t40_3b,tDiv3,tCinq3b,tHuit3,tHuit3],96,FB);
    if(T>=tChacun3) etiquetteME(c,'chacun',870,600,62,{z:zoom(T,tChacun3,.45),coul:VERT,lueur:1});
  }
  /* un tas de fraises : rangées données, centré en x, du bas yBas vers le haut */
  function tas(c,T,t0,rangs,x,yBas,r,pas){ let n=0; rangs.forEach((nb,rg)=>{ for(let i=0;i<nb;i++){ const t=t0+n*.02; if(T>=t) fraiseMd24PE(c,x+(i-(nb-1)/2)*pas,yBas-rg*pas*.9,r); n++; } }); }
  /* Q1 : 63 fraises, barquettes de 9 ; réponse : 7 barquettes ; 9 × 7 = 63 ; 63 ÷ 9 = 7 */
  function question1(c,T){ const enR=T>=r1;
    if(!enR||T<tNeufR){ tas(c,T,enR?0:t63Q,[10,10,9,9,9,8,8],256,470,17,42); }
    if(!enR){
      if(T>=t63Q) etiquetteME(c,'63 fraises',256,70,58,{z:zoom(T,t63Q,.45),coul:ROSE});
      if(T>=tBarqQ) barquetteMd24PE(c,256,690,170,0,{txt:T>=tNeufQ?'9':'',z:zoom(T,tBarqQ,.4)});
      if(T>=tNeufQ) etiquetteME(c,'barquettes de 9',256,160,52,{z:zoom(T,tNeufQ,.45),coul:ORANGE});
      return; }
    formuleMd24PE(c,T,256,70,['9','×','7','=','63'],[tNeufR,tFoisR,tSeptR,t63R,t63R],76,FB);
    formuleMd24PE(c,T,256,170,['63','÷','9','=','7'],[tSeptR2,tSeptR2,tSeptR2,tSeptR2,tSeptR2],76,FB);
    for(let k=0;k<7;k++){ const t=tNeufR+.1+k*((tSeptR-tNeufR)/7); if(T<t) continue; const haut=k<4;
      barquetteMd24PE(c,haut?60+k*125:122+(k-4)*125,haut?380:545,86,9,{z:zoom(T,t,.4),lueur:T>=tSeptR2?.7:0}); }
    if(T>=tBarqR) etiquetteME(c,'7 barquettes',256,650,52,{z:zoom(T,tBarqR,.45),coul:VERT,lueur:1});
  }
  /* Q2 : 32 fraises, sachets de 4 ; réponse : 32 ÷ 4 = 8 sachets ; 4 × 8 = 32 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR||T<t32R) tas(c,T,enR?0:t32Q,[8,7,6,5,4,2],256,470,20,50);
    if(!enR){
      if(T>=t32Q) etiquetteME(c,'32 fraises',256,70,58,{z:zoom(T,t32Q,.45),coul:ROSE});
      if(T>=tSachetsQ) sachetMd24PE(c,256,690,110,4,{txt:T>=tQuatreQ?'4':'',z:zoom(T,tSachetsQ,.4)});
      if(T>=tQuatreQ) etiquetteME(c,'sachets de 4',256,160,52,{z:zoom(T,tQuatreQ,.45),coul:ORANGE});
      return; }
    formuleMd24PE(c,T,256,70,['32','÷','4','=','8'],[t32R,tDivR2,tQuatreR,tHuitR,tHuitR],76,FB);
    for(let k=0;k<8;k++){ const t=t32R+.2+k*((tHuitR-t32R)/8); if(T>=t) sachetMd24PE(c,70+(k%4)*120,Math.floor(k/4)?530:360,80,4,{z:zoom(T,t,.4),lueur:T>=tSachetsR&&T<tCar2?.7:0}); }
    if(T>=tSachetsR) etiquetteME(c,'8 sachets',256,648,52,{z:zoom(T,tSachetsR,.45),coul:VERT,lueur:T<tCar2?1:0});
    formuleMd24PE(c,T,256,170,['4','×','8','=','32'],[tQuatreR2,tFoisR2,tHuitR2,t32R2,t32R2],76,FB);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('63 fraises,',[t63Q,tFraisesQ]),phraseE('dans des',[tDansQ,tDesQ]),phraseE('barquettes de 9.',[tBarqQ,tDeQ,tNeufQ])];
  qa.jusque('Combien'); phrase1.push(qa(`Combien de barquettes${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('Julie met 32 fraises',[tJulieQ,tMetQ,t32Q,tFraisesQ2]),phraseE('dans des sachets de 4.',[tDansQ2,tDesQ2,tSachetsQ,tDeQ2,tQuatreQ])];
  qb.jusque('Quel'); phrase2.push(qb('Quel calcul donne')); phrase2.push(qb(`le nombre de sachets${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['54',tqa('A'),tqa('cinquante-quatre')],['7',tqa('B'),tqa('sept')],['72',tqa('C'),tqa('soixante-douze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(`63 ÷ 9 = 7${NBSP}barquettes`,[tSeptR2,tSeptR2,tSeptR2,tSeptR2,tBarqR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['32 × 4',tqb('A'),tqb('quatre',2)],['32 − 4',tqb('B'),tqb('quatre',3)],['32 ÷ 4',tqb('C'),tqb('quatre',4)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`32 ÷ 4 = 8${NBSP}sachets`,[t32R,tDivR2,tQuatreR,tHuitR,tSachetsR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tHuit2b+.8,'Un problème<br>de division');
  return { clips,FIN,titre:'Les fraises de la cueilleuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ch,ca,pa,q1,r1,q2,r2,ap,f],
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
