/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 21 : « Les poissons du soigneur » (micro ce2_division_sens), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-partage-paysage.json.
   Théo, soigneur : 24 poissons pour 4 phoques. Partage un par un → 6 chacun ; 24 ÷ 4 = 6. Le signe ÷ se lit « divisé par » ; je vérifie : 4 × 6 = 24.
   Paquets : 24 poissons en seaux de 6 → 4 seaux ; 24 ÷ 6 = 4.
   Q1 : 18 poissons, 3 manchots ; quel calcul donne la part de chacun ? A 18 ÷ 3, B 18 − 3, C 18 × 3 → A (6 chacun ; 3 × 6 = 18).
   Q2 : 30 poissons, seaux de 5 ; combien de seaux ? A 25, B 35, C 6 → C (30 ÷ 5 = 6 ; 6 × 5 = 30).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md21P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd21PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }
/* Un poisson : (x, y) le centre, w la longueur ; tourné vers la droite */
function poissonMd21PE(c,x,y,w,{coul='#74c0fc'}={}){ const h=w*.42; c.fillStyle=coul; c.strokeStyle='#1864ab'; c.lineWidth=Math.max(2,w*.05);
  c.beginPath(); c.moveTo(x-w*.32,y); c.lineTo(x-w*.5,y-h*.55); c.lineTo(x-w*.5,y+h*.55); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(x+w*.06,y,w*.4,h*.5,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*.28,y-h*.1,Math.max(2,w*.05),0,7); c.fill(); }
/* Un phoque assis : (x, yBas), w ; lueur */
function phoqueMd21PE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k*w/100,k*w/100);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-55,70,70,0,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(0,-35,52,36,0,0,7); c.fill();
  c.beginPath(); c.ellipse(-8,-78,30,34,-.2,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(4,-32,32,22,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-48,-12,22,10,.5,0,7); c.ellipse(46,-10,22,10,-.5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-86,5,0,7); c.arc(4,-88,5,0,7); c.fill(); c.beginPath(); c.arc(-6,-74,5,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(-14,-72); c.lineTo(-34,-68); c.moveTo(2,-72); c.lineTo(22,-68); c.stroke();
  c.restore(); }
/* Un manchot debout : (x, yBas), h */
function manchotMd21PE(c,x,yBas,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k*h/100,k*h/100);
  c.fillStyle='#f08c00'; c.beginPath(); c.ellipse(-12,-3,13,5,0,0,7); c.ellipse(12,-3,13,5,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-45,30,42,0,0,7); c.fill(); c.beginPath(); c.arc(0,-88,20,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-40,20,32,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-48,8,24,.25,0,7); c.ellipse(30,-48,8,24,-.25,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-7,-91,5,0,7); c.arc(7,-91,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-91,2.4,0,7); c.arc(8,-91,2.4,0,7); c.fill();
  c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(-6,-84); c.lineTo(6,-84); c.lineTo(0,-75); c.closePath(); c.fill();
  c.restore(); }
/* Un seau : (x, yBas), w ; txt écrit dessus ; lueur */
function seauMd21PE(c,x,yBas,w,txt,{z=1,lueur=0,poissons=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.9;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.7,-h*1.25,w*1.4,h*1.4,20); c.fill(); }
  for(let i=0;i<poissons;i++){ c.save(); c.translate(-w*.3+i*w*.6/Math.max(1,poissons-1),-h*1.02); c.rotate(-Math.PI/2+(i%2?.2:-.2)); poissonMd21PE(c,0,0,w*.42); c.restore(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.38,0); c.lineTo(-w*.38,0); c.closePath(); c.fill();
  c.fillStyle='#1864ab'; c.fillRect(-w/2,-h,w,h*.14); c.strokeStyle='#495057'; c.lineWidth=Math.max(3,w*.04); c.beginPath(); c.arc(0,-h,w*.5,Math.PI,2*Math.PI); c.stroke();
  if(txt) ecrire(c,txt,0,-h*.45,w*.42,'#fff'); c.restore(); }
/* THÉO, le soigneur : bottes vertes, salopette, un seau à la main */
function theoMd21PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-230,36,170,8); c.roundRect(4,-230,36,170,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-90,44,90,8); c.roundRect(2,-90,44,90,8); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-46,-370,92,180,14); c.fill(); c.fillRect(-40,-430,12,70); c.fillRect(28,-430,12,70);
  c.strokeStyle='#868e96'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-74,-300); c.moveTo(40,-400); c.lineTo(66,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-76,-292,15,0,7); c.arc(68,-292,15,0,7); c.fill();
  /* le seau, main gauche (côté droit de l'image) */
  c.save(); c.translate(70,-170); c.rotate(Math.sin(T*2)*.05); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-30,-60); c.lineTo(0,-120); c.lineTo(30,-60); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-40,-60); c.lineTo(40,-60); c.lineTo(30,10); c.lineTo(-30,10); c.closePath(); c.fill();
  for(let i=0;i<3;i++){ c.save(); c.translate(-18+i*18,-66); c.rotate(-Math.PI/2+(i-1)*.25); poissonMd21PE(c,0,0,30); c.restore(); } c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#6f4518'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le bassin : ciel, eau, rochers, bord carrelé */
function bassinMd21PE(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#4dabf7'; c.fillRect(-120,200,1300,330); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4;
  for(let k=0;k<10;k++){ const x=k*130+((T*25)%130)-120; for(const y of [260,360,460]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-10,x+60,y); c.stroke(); } }
  c.fillStyle='#868e96'; for(const [a,b,rx,ry] of [[60,230,90,50],[980,240,100,55]]){ c.beginPath(); c.ellipse(a,b,rx,ry,0,0,7); c.fill(); }
  c.fillStyle='#e9ecef'; c.fillRect(-120,530,1300,240); c.strokeStyle='#ced4da'; c.lineWidth=3; for(let x=-120;x<1180;x+=80){ c.beginPath(); c.moveTo(x,530); c.lineTo(x,770); c.stroke(); } }

FILMS['partage']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.36,'01-partage':7.45,'02-signe':8.97,'03-paquets':9.515,'04-question':18.465,'04b-reponse':8.71,
    '05-question':15.56,'05b-reponse':8.01,'06-appris':8.36,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-partage':1.0,'02-signe':1.0,'03-paquets':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,si,pq,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTheo0=m0('Théo'), tSoig0=m0('soigneur'), tIl0=m0('Il',2), t24_0=m0('vingt-quatre'), tQuatre0=m0('quatre'), tPhoques0=m0('phoques'), tPareil0=m0('pareil');
  const m1=(w,k=1)=>mot('01-partage',w,k), tPartage1=m1('partage'), tUn1=m1('un'), tSix1=m1('six'), t24_1=m1('Vingt-quatre'), tDiv1=m1('divisé'), tQ1=m1('quatre'), tSix1b=m1('six',2);
  const m2=(w,k=1)=>mot('02-signe',w,k), tSigne2=m2('signe'), tDiv2=m2('divisé'), tPartage2=m2('partage'), tEt2=m2('Et'), tQ2=m2('quatre'), tF2=m2('fois'), tS2=m2('six'), t24_2=m2('vingt-quatre');
  const m3=(w,k=1)=>mot('03-paquets',w,k), tPaquets3=m3('paquets'), t24_3=m3('Vingt-quatre'), tSeaux3=m3('seaux'), tSix3=m3('six'), t24_3b=m3('vingt-quatre',2), tDiv3=m3('divisé'), tSix3b=m3('six',2), tQ3=m3('quatre'), tSeaux3b=m3('seaux',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), t18Q=mq1('dix-huit'), tPoisQ=mq1('poissons'), tTroisQ=mq1('trois'), tManchotsQ=mq1('manchots'), tChacunQ=mq1('chacun');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), t18R=mr1('Dix-huit'), tDivR=mr1('divisé'), tTroisR=mr1('trois'), tSixR=mr1('six'), tCar1=mr1('Car'), tTroisR2=mr1('trois',2), tFR=mr1('fois'), tSixR2=mr1('six',2), t18R2=mr1('dix-huit',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), t30Q=mq2('Trente'), tPoisQ2=mq2('poissons'), tSeauxQ=mq2('seaux'), tDeQ2=mq2('de'), tCinqQ=mq2('cinq'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), t30R=mr2('Trente'), tDivR2=mr2('divisé'), tCinqR=mr2('cinq'), tSixS=mr2('six'), tSeauxS=mr2('seaux'), tCar2=mr2('Car'), tSixS2=mr2('six',2), tFS=mr2('fois'), tCinqS2=mr2('cinq',2), t30S=mr2('trente',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tPartagerA=mA('partager'), tPaquetsA=mA('paquets'), tVerifA=mA('vérifie');
  const finTitre=tTheo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const XP=[150,400,650,900];

  /* 01 : partage un par un : le poisson k va au phoque k % 4 ; 6 par phoque */
  function partage(c,T,{fixe=false}={}){
    XP.forEach((x,i)=>phoqueMd21PE(c,x,640,120,{lueur:!fixe&&T>=tSix1&&T<t24_1?.8:0}));
    for(let k=0;k<24;k++){ const g=k%4, j=Math.floor(k/4);
      const x0=318+(k%6)*84, y0=200+Math.floor(k/6)*52, x1=XP[g], y1=495-j*44;
      const t=tUn1+k*((tSix1-.2-tUn1)/24), u=fixe?1:entreE(T,t,t+.35);
      poissonMd21PE(c,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*40,62); }
    if(!fixe&&T>=tSix1) XP.forEach((x,i)=>rondNombreE(c,'6',x+95,420,36,{z:zoom(T,tSix1+i*.08,.5),coul:CRAIE.ok}));
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tPartagerA,`÷${NBSP}: partager en parts égales`,'#74c0fc'],[tPaquetsA,'ou faire des paquets égaux','#ffd43b'],[tVerifA,'je vérifie avec ×','#8ce99a']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,220+k*140,64*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pq){ paquets(c,T); tab.maj(); return; }
    if(T>=si){ signe(c,T); tab.maj(); return; }
    if(T>=pa){ partage(c,T);
      formuleMd21PE(c,T,528,80,['24','÷','4','=','6'],[t24_1,tDiv1,tQ1,tSix1b,tSix1b],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    /* l'accroche : le bassin, Théo et son seau, les quatre phoques */
    bassinMd21PE(c,T);
    for(let i=0;i<4;i++){ const t=tQuatre0+i*.12; if(T>=t) phoqueMd21PE(c,120+i*170,640,120,{z:zoom(T,t,.4),lueur:T>=tPareil0?.6:0}); }
    theoMd21PE(c,880,700,.95,{T});
    if(T>=tTheo0&&T<tIl0) etiquetteME(c,'Théo',620,90,62,{z:zoom(T,tTheo0,.45),coul:BLEU});
    if(T>=tSoig0&&T<tIl0) etiquetteME(c,'soigneur',620,195,56,{z:zoom(T,tSoig0,.45),coul:ORANGE});
    if(T>=t24_0) etiquetteME(c,'24 poissons',620,90,60,{z:zoom(T,t24_0,.45),coul:BLEU});
    if(T>=tPhoques0) etiquetteME(c,'4 phoques',370,400,56,{z:zoom(T,tPhoques0,.45),coul:'#495057'});
    if(T>=tPareil0) etiquetteME(c,'chacun pareil',620,195,56,{z:zoom(T,tPareil0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* 02 : le signe ÷ grandit puis rétrécit ; je vérifie : 4 × 6 = 24 */
  function signe(c,T){
    formuleMd21PE(c,T,528,80,['24','÷','4','=','6'],[si,si,si,si,si],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    const g=entreE(T,tSigne2-.2,tSigne2+.4), p=entreE(T,tPartage2,tPartage2+.6), taille=120+200*g-120*p;
    if(T>=tSigne2-.2) ecrire(c,'÷',528,290-60*p,taille,CRAIE.jaune);
    if(T>=tDiv2&&T<tEt2) etiquetteME(c,'se lit « divisé par »',528,470-60*p,58,{z:zoom(T,tDiv2,.45),coul:ORANGE});
    if(T>=tPartage2&&T<tEt2) etiquetteME(c,'le signe du partage',528,560,52,{z:zoom(T,tPartage2,.45),coul:ROSE});
    if(T>=tEt2) etiquetteME(c,'je vérifie',528,420,58,{z:zoom(T,tEt2,.45),coul:VERT});
    formuleMd21PE(c,T,528,580,['4','×','6','=','24'],[tQ2,tF2,tS2,t24_2,t24_2],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }
  /* 03 : faire des paquets : 24 poissons en seaux de 6 → 4 seaux */
  function paquets(c,T){
    const XS=[180,410,640,870];
    XS.forEach((x,i)=>{ const t=tSeaux3+i*.12; if(T>=t) seauMd21PE(c,x,650,150,'6',{z:zoom(T,t,.4),poissons:T>=tSix3+.9+i*.15?6:0,lueur:T>=tQ3?.7:0}); });
    for(let k=0;k<24;k++){ const g=Math.floor(k/6), j=k%6; const t=tSix3+.3+g*.15; if(T>=t+.6) continue;
      const x0=300+j*90, y0=180+g*58, u=entreE(T,t,t+.6), x1=XS[g], y1=500;
      poissonMd21PE(c,x0+(x1-x0)*u,y0+(y1-y0)*u,64); }
    if(T<t24_3b){ if(T>=tPaquets3) etiquetteME(c,'faire des paquets',528,70,60,{z:zoom(T,tPaquets3,.45),coul:ORANGE}); }
    else formuleMd21PE(c,T,528,80,['24','÷','6','=','4'],[t24_3b,tDiv3,tSix3b,tQ3,tQ3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tSeaux3b) etiquetteME(c,'4 seaux',528,395,56,{z:zoom(T,tSeaux3b,.45),coul:VERT,lueur:1});
  }
  /* Q1 : 18 poissons, 3 manchots ; réponse : 6 chacun ; 18 ÷ 3 = 6 ; 3 × 6 = 18 */
  function question1(c,T){ const enR=T>=r1, XM=[100,256,412];
    XM.forEach((x,i)=>{ const t=enR?0:tManchotsQ+i*.12; if(T>=t) manchotMd21PE(c,x,640,110,{z:enR?1:zoom(T,t,.4)}); });
    for(let k=0;k<18;k++){ const t=enR?0:t18Q+k*.04; if(T<t) continue; const g=k%3, j=Math.floor(k/3);
      const x0=60+(k%6)*76, y0=150+Math.floor(k/6)*50, x1=XM[g], y1=500-j*42, tk=r1+.3+k*.06, u=enR?entreE(T,tk,tk+.35):0;
      poissonMd21PE(c,x0+(x1-x0)*u,y0+(y1-y0)*u,56); }
    if(!enR){ if(T>=t18Q) etiquetteME(c,'18 poissons',256,60,50,{z:zoom(T,t18Q,.45),coul:BLEU});
      if(T>=tTroisQ) etiquetteME(c,'3 manchots',256,330,46,{z:zoom(T,tTroisQ,.45),coul:'#495057'});
      if(T>=tChacunQ) etiquetteME(c,`la part de chacun${NBSP}?`,256,690,44,{z:zoom(T,tChacunQ,.45),coul:ROSE,lueur:1}); return; }
    formuleMd21PE(c,T,256,70,['18','÷','3','=','6'],[t18R,tDivR,tTroisR,tSixR,tSixR],72,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    formuleMd21PE(c,T,256,170,['3','×','6','=','18'],[tTroisR2,tFR,tSixR2,t18R2,t18R2],72,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tSixR) XM.forEach((x,i)=>rondNombreE(c,'6',x+74,395,30,{z:zoom(T,tSixR+i*.08,.5),coul:CRAIE.ok}));
  }
  /* Q2 : 30 poissons, seaux de 5 ; réponse : 6 seaux ; 30 ÷ 5 = 6 ; 6 × 5 = 30 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      for(let k=0;k<30;k++){ const t=t30Q+k*.03; if(T>=t) poissonMd21PE(c,70+(k%6)*74,110+Math.floor(k/6)*48,54); }
      if(T>=t30Q) etiquetteME(c,'30 poissons',256,48,48,{z:zoom(T,t30Q,.45),coul:BLEU});
      if(T>=tSeauxQ) seauMd21PE(c,180,590,130,'5',{z:zoom(T,tSeauxQ,.4),poissons:5});
      if(T>=tCinqQ) etiquetteME(c,'seaux de 5',405,520,46,{z:zoom(T,tCinqQ,.45),coul:ORANGE});
      if(T>=tCombienQ2) etiquetteME(c,`combien de seaux${NBSP}?`,256,668,44,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1}); return; }
    formuleMd21PE(c,T,256,70,['30','÷','5','=','6'],[t30R,tDivR2,tCinqR,tSixS,tSixS],72,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    for(let i=0;i<6;i++){ const t=r2+.3+i*((tSixS-r2-.4)/6); if(T>=t) seauMd21PE(c,90+(i%3)*165,i<3?340:540,96,'5',{z:zoom(T,t,.4),poissons:5,lueur:T>=tSixS&&T<tCar2?.7:0}); }
    if(T>=tSeauxS&&T<tCar2) etiquetteME(c,'6 seaux',256,640,48,{z:zoom(T,tSeauxS,.45),coul:VERT,lueur:1});
    formuleMd21PE(c,T,256,650,['6','×','5','=','30'],[tSixS2,tFS,tCinqS2,t30S,t30S],72,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('18 poissons,',[t18Q,tPoisQ]),phraseE('3 manchots.',[tTroisQ,tManchotsQ])];
  qa.jusque('Quel'); phrase1.push(qa('Quel calcul donne')); phrase1.push(qa(`la part de chacun${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('30 poissons,',[t30Q,tPoisQ2]),phraseE('seaux de 5.',[tSeauxQ,tDeQ2,tCinqQ])];
  qb.jusque('Combien'); phrase2.push(qb(`Combien de seaux${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['18 ÷ 3',tqa('A'),tqa('trois',2)],['18 − 3',tqa('B'),tqa('trois',3)],['18 × 3',tqa('C'),tqa('trois',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('18 ÷ 3 = 6',[t18R,tDivR,tTroisR,tSixR,tSixR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['25',tqb('A'),tqb('vingt-cinq')],['35',tqb('B'),tqb('trente-cinq')],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('30 ÷ 5 = 6',[t30R,tDivR2,tCinqR,tSixS,tSixS])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSix1b+.8,'Le partage<br>et le signe ÷');
  return { clips,FIN,titre:'Les poissons du soigneur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,si,pq,q1,r1,q2,r2,ap,f],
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
