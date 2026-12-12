/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 33 : « Les rosiers de la rosiériste » (micro ce2_fraction_egalite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fractions-egales-paysage.json.
   Clémence, rosiériste, a deux massifs de même taille : l'un en 2 parts (1 fleurie) = 1/2, l'autre en 4 parts (2 fleuries) = 2/4 ;
   posés l'un sur l'autre : même surface. Couper chaque part en 2, puis en 3 : 1/2 = 2/4 = 3/6.
   Q1 : quel massif est fleuri à moitié ? A 4/8, B 2/8, C 3/4 → A (2/8 = 1/4). Q2 : 1/3 = ?/6 ; A 1, B 3, C 2 → C.
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc33P).
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracFc33P(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>`; }
/* Un MASSIF de rosiers vu de dessus : (x, y) le centre, w × h, n parts égales côte à côte ; fleuri(i) → 0..1 ; roses rouges ou jaunes */
function massifFc33PE(c,x,y,w,h,n,fleuri,{z=1,lueur=0,rose='#e03131',alpha=1}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=w*k, H=h*k, x0=x-W/2, y0=y-H/2, l=W/n;
  c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x0-16,y0-16,W+32,H+32,22); c.fill(); }
  c.fillStyle='#8b5a2b'; c.fillRect(x0,y0,W,H);
  c.fillStyle='rgba(59,36,18,.35)'; for(let i=0;i<W;i+=26) for(let j=8;j<H;j+=26) { c.beginPath(); c.arc(x0+i+((j/26)%2)*13+6,y0+j,3,0,7); c.fill(); }
  for(let i=0;i<n;i++){ const p=fleuri(i); if(p<=0) continue; const px=x0+i*l;
    c.globalAlpha=alpha*Math.min(1,p); c.fillStyle='#2f9e44'; c.fillRect(px+5,y0+5,l-10,H-10);
    const cols=Math.max(1,Math.round((l-10)/46)), rangs=Math.max(1,Math.round((H-10)/46)), dx=(l-10)/cols, dy=(H-10)/rangs, rr=Math.min(dx,dy)*.32;
    for(let a=0;a<cols;a++) for(let b=0;b<rangs;b++){ const cx=px+5+(a+.5)*dx+Math.sin(a*3.1+b*1.7)*dx*.12, cy=y0+5+(b+.5)*dy+Math.cos(a*2.3+b*2.9)*dy*.12;
      c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(cx,cy,rr*1.45,0,7); c.fill();
      c.fillStyle=rose; c.beginPath(); c.arc(cx,cy,rr,0,7); c.fill();
      c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(cx-rr*.25,cy-rr*.25,rr*.4,0,7); c.fill(); }
    c.globalAlpha=alpha; }
  c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.setLineDash([16,10]);
  for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*l,y0); c.lineTo(x0+i*l,y0+H); c.stroke(); } c.setLineDash([]);
  c.strokeStyle='#5c940d'; c.lineWidth=12; c.strokeRect(x0,y0,W,H); c.restore(); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx */
function ligneFc33PE(c,T,cx,y,parts,taille){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  const W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp; }); }
/* Une lettre de choix dans un rond */
function lettreFc33PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,46,'#212529'); }
/* CLÉMENCE, la rosiériste, debout : chapeau de paille, tablier vert, gants épais, sécateur rouge */
function clemenceFc33PE(c,x,yBas,s=1,{coupe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-210,34,210,12); c.roundRect(6,-210,34,210,12); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-50,-22,48,24,8); c.roundRect(4,-22,52,24,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-56,-420,112,230,30); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-50,-340,100,190,14); c.fill(); c.fillRect(-36,-400,12,62); c.fillRect(24,-400,12,62);
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-26,-290,52,36,6); c.fill();
  const a=Math.sin(coupe*Math.PI*2)*.12;
  c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-400); c.lineTo(-110,-300); c.moveTo(44,-400); c.lineTo(-40,-290); c.stroke();
  /* les gants épais */
  c.fillStyle='#d9480f'; c.beginPath(); c.roundRect(-136,-320,52,46,14); c.roundRect(-66,-312,52,46,14); c.fill();
  /* le sécateur */
  c.save(); c.translate(-140,-300); c.rotate(-.5+a); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-8,-6,60,14,6); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-6,-6); c.lineTo(-52,-14); c.lineTo(-6,8); c.closePath(); c.fill(); c.restore();
  /* tête et chapeau de paille */
  c.fillStyle=PEAU; c.fillRect(-12,-452,24,36); c.beginPath(); c.arc(0,-484,40,0,7); c.fill();
  c.fillStyle='#7a4a1d'; c.beginPath(); c.arc(0,-470,42,Math.PI*.05,Math.PI*.95,true); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-484,36,.2,Math.PI-.2); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-488,5,0,7); c.arc(13,-488,5,0,7); c.fill();
  c.strokeStyle='#862e2e'; c.lineWidth=4; c.beginPath(); c.arc(0,-472,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#f4d35e'; c.beginPath(); c.ellipse(0,-516,88,20,0,0,7); c.fill(); c.beginPath(); c.roundRect(-44,-562,88,50,18); c.fill();
  c.fillStyle='#e03131'; c.fillRect(-44,-530,88,12);
  c.restore(); }
/* La roseraie : ciel, haie, pelouse */
function roseraieFc33PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,240);
  c.fillStyle='#2b8a3e'; for(let x=-120;x<1200;x+=70){ c.beginPath(); c.arc(x,180,52,Math.PI,0); c.fill(); }
  c.fillStyle='#94d82d'; c.fillRect(-120,180,1300,620);
  c.fillStyle='rgba(43,138,62,.25)'; for(let x=-100;x<1180;x+=60) for(let y=220;y<760;y+=70){ c.fillRect(x+((y/70)%2)*30,y,4,14); } }

FILMS['fractions-egales']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.68,'01-demi':4.62,'02-quarts':11.375,'03-decouper':10.545,'04-question':14.555,'04b-reponse':11.285,
    '05-question':14.785,'05b-reponse':13.71,'06-appris':8.3,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-demi':1.0,'02-quarts':1.0,'03-decouper':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,qu,dc,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:56px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1.15em;padding:4px 0;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tClemence0=m0('Clémence'), tRosieriste0=m0('rosiériste'), tCultive0=m0('cultive'), tDeux0=m0('deux'), tTaille0=m0('taille');
  const m1=(w,k=1)=>mot('01-demi',w,k), tDeux1=m1('deux'), tFleurie1=m1('fleurie'), tDemi1=m1('demi');
  const m2=(w,k=1)=>mot('02-quarts',w,k), tQuatre2=m2('quatre'), tFleuries2=m2('fleuries'), tQuarts2=m2('quarts'), tPose2=m2('pose'), tSurface2=m2('surface'),
    tDemi2=m2('demi'), tEgale2=m2('égale'), tQuarts2b=m2('quarts',2);
  const m3=(w,k=1)=>mot('03-decouper',w,k), tCoupe3=m3('coupe'), tFleuries3=m3('fleuries'), tTrois3=m3('trois'), tSixiemes3=m3('sixièmes'), tDemi3=m3('demi');
  const mq1=(w,k=1)=>mot('04-question',w,k), tMassifQ=mq1('massif'), tMoitieQ=mq1('moitié');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tHuitR=mr1('Huit'), tQuatreR=mr1('quatre'), tMoitieR=mr1('moitié'), tQuatre2R=mr1('quatre',2),
    tEgaleR=mr1('égale'), tDemiR=mr1('demi'), tDeuxR=mr1('Deux'), tQuartR=mr1('quart');
  const mq2=(w,k=1)=>mot('05-question',w,k), tTiersQ=mq2('tiers'), tJaunesQ=mq2('jaunes'), tCombienQ=mq2('Combien'), tSixiemesQ=mq2('sixièmes');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tCoupeR=mr2('coupe'), tSixR=mr2('six'), tDeux2R=mr2('deux',2), tEgale2R=mr2('égale'), tSixiemesR=mr2('sixièmes'),
    tSixiemeR=mr2('sixième'), tPetiteR=mr2('petite');
  const mA=(w,k=1)=>mot('06-appris',w,k), tSurfaceA=mA('surface'), tDemiA=mA('demi'), tQuartsA=mA('quarts'), tSixiemesA=mA('sixièmes');
  const finTitre=tClemence0-.08;
  const ORANGE='#e67700', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', ROSE='#ff8787';
  const moitie=(n)=>(i)=>i<n/2?1:0;
  /* « a/b = c/d » en grand, centré en cx */
  function egalite(c,T,cx,y,[a,b,ta],[cc,d,tc],tEg,t=80){ const dx=t*1.75;
    if(T>=ta) fractionE(c,a,b,cx-dx,y,t,{coulNum:ROSE,coulDen:J,z:zoom(T,ta,.4)});
    if(T>=tEg) ecrire(c,'=',cx,y+4,t*.95,B);
    if(T>=tc) fractionE(c,cc,d,cx+dx,y,t,{coulNum:ROSE,coulDen:J,z:zoom(T,tc,.4)}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tSurfaceA) etiquetteME(c,'même surface',500,170,66,{z:zoom(T,tSurfaceA,.45),coul:VERT,lueur:1});
      const t=82, X=[260,500,740];
      if(T>=tDemiA) fractionE(c,1,2,X[0],470,t,{coulNum:ROSE,coulDen:J,z:zoom(T,tDemiA,.4)});
      if(T>=tQuartsA){ ecrire(c,'=',380,474,t*.95,B); fractionE(c,2,4,X[1],470,t,{coulNum:ROSE,coulDen:J,z:zoom(T,tQuartsA,.4)}); }
      if(T>=tSixiemesA){ ecrire(c,'=',620,474,t*.95,B); fractionE(c,3,6,X[2],470,t,{coulNum:ROSE,coulDen:J,z:zoom(T,tSixiemesA,.4)}); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=dc){ /* 03 : couper chaque part en 2, puis en 3 */
      const n=T>=tTrois3?6:(T>=tCoupe3?4:2);
      massifFc33PE(c,500,190,720,230,n,moitie(n),{lueur:(T>=tCoupe3&&T<tCoupe3+1)||(T>=tTrois3&&T<tTrois3+1)?.8:0});
      if(T<tTrois3) egalite(c,T,500,540,[1,2,dc],[2,4,tFleuries3],tFleuries3);
      else egalite(c,T,500,540,[1,2,dc],[3,6,tSixiemes3],tSixiemes3);
      tab.maj(); return; }
    if(T>=de){ /* 01-02 : le demi, puis les deux quarts, posés l'un sur l'autre */
      const enQ=T>=qu, u=T<tPose2?0:Math.min(1,(T-tPose2)/.9), yB=480+(190-480)*u;
      massifFc33PE(c,380,190,620,230,2,(i)=>i===0&&T>=tFleurie1?1:0,{lueur:T>=tSurface2&&T<tDemi2?.8:0});
      if(T>=tDeux1) fractionE(c,T>=tFleurie1?1:null,2,860,190,76,{coulNum:ROSE,coulDen:J,z:zoom(T,tDeux1,.4)});
      if(enQ){ massifFc33PE(c,380,yB,620,230,4,(i)=>i<2&&T>=tFleuries2?1:0,{z:zoom(T,tQuatre2,.4),alpha:u>0?.62:1});
        if(u<1&&T>=tQuatre2) fractionE(c,T>=tFleuries2?2:null,4,860,480,76,{coulNum:ROSE,coulDen:J,z:zoom(T,tQuatre2,.4)});
        if(T>=tDemi2) egalite(c,T,500,530,[1,2,tDemi2],[2,4,tQuarts2b],tEgale2,78); }
      tab.maj(); return; }
    /* l'accroche : la roseraie, Clémence et ses deux massifs */
    roseraieFc33PE(c);
    massifFc33PE(c,380,330,600,170,1,()=>T>=tCultive0?.9:0,{lueur:T>=tDeux0&&T<tTaille0+.8?.6:0});
    massifFc33PE(c,380,570,600,170,1,()=>T>=tCultive0?.9:0,{lueur:T>=tDeux0&&T<tTaille0+.8?.6:0});
    clemenceFc33PE(c,880,700,.92,{coupe:T>=tCultive0?T*1.3:0});
    if(T>=tClemence0) etiquetteME(c,'Clémence',640,80,62,{z:zoom(T,tClemence0,.45),coul:BLEU});
    if(T>=tRosieriste0) etiquetteME(c,'rosiériste',640,190,58,{z:zoom(T,tRosieriste0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : trois massifs A 4/8, B 2/8, C 3/4 ; réponse : A = moitié (4/8 = 1/2), B = 2/8 = 1/4 */
  function question1(c,T){ const enR=T>=r1, Y=[180,390,600], X=enR?136:275, W=enR?268:330, H=enR?160:140;
    if(!enR&&T>=tMoitieQ) etiquetteME(c,`à moitié${NBSP}?`,280,52,48,{z:zoom(T,tMoitieQ,.45),coul:'#c92a2a'});
    const ch=[[8,4,'A',mq1('quatre')],[8,2,'B',mq1('deux')],[4,3,'C',mq1('trois')]];
    ch.forEach(([n,p,L,tL],k)=>{ if(!enR&&T<mq1(L)) return;
      const lu=enR&&((k===0&&T>=tA1&&T<tDeuxR)||(k===1&&T>=tDeuxR));
      massifFc33PE(c,X,Y[k],W,H,n,(i)=>i<p?1:0,{z:enR?1:zoom(T,mq1(L),.4),lueur:lu?.8:0});
      if(k===0&&enR&&T>=tMoitieR){ const x0=X-W/2, u=Math.min(1,(T-tMoitieR)/.4); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([18,10]);
        c.beginPath(); c.moveTo(X,Y[k]-H/2-14); c.lineTo(X,Y[k]-H/2-14+(H+28)*u); c.stroke(); c.setLineDash([]); }
      lettreFc33PE(c,L,enR?-52:60,Y[k],{lueur:lu});
      const xf=enR?330:484;
      if(T>=tL) fractionE(c,p,n,xf,Y[k],56,{coulNum:ROSE,coulDen:J,z:enR?1:zoom(T,tL,.4)}); });
    if(enR){
      if(T>=tEgaleR){ ecrire(c,'=',400,Y[0]+4,56,B); fractionE(c,1,2,470,Y[0],56,{coulNum:ROSE,coulDen:J,z:zoom(T,tDemiR,.4)}); }
      if(T>=tQuartR){ ecrire(c,'=',400,Y[1]+4,56,B); fractionE(c,1,4,470,Y[1],56,{coulNum:RG,coulDen:J,z:zoom(T,tQuartR,.4)}); } }
  }
  /* Q2 : un massif en 3 parts, 1 en roses jaunes ; « 1/3 = ?/6 » ; réponse : chaque tiers coupé en 2, 2 parts jaunes sur 6 */
  function question2(c,T){ const enR=T>=r2, n=enR&&T>=tCoupeR?6:3, p=n===6?2:1;
    if(T>=tTiersQ||enR) massifFc33PE(c,enR?195:265,220,enR?320:430,230,n,(i)=>i<p&&(enR||T>=tJaunesQ)?1:0,{rose:'#fcc419',z:enR?1:zoom(T,tTiersQ,.4),
      lueur:enR&&T>=tDeux2R&&T<tEgale2R?.8:0});
    if(enR&&T>=tSixiemeR){ massifFc33PE(c,425,220,320/6,230,1,()=>1,{rose:'#fcc419',z:zoom(T,tSixiemeR,.4),lueur:1});
      fractionE(c,1,6,425,440,54,{coulNum:RG,coulDen:J,z:zoom(T,tSixiemeR,.4)}); }
    const y=580;
    if(T>=tTiersQ) fractionE(c,1,3,110,y,66,{coulNum:'#ffd43b',coulDen:J,z:enR?1:zoom(T,tTiersQ,.4)});
    if(T>=tCombienQ){ ecrire(c,'=',220,y+4,64,B);
      if(enR&&T>=tSixiemesR) fractionE(c,2,6,330,y,66,{coulNum:OK,coulDen:J,z:zoom(T,tSixiemesR,.4)});
      else if(!enR||T<tSixiemesR) fractionE(c,'?',T>=tSixiemesQ?6:null,330,y,66,{coulNum:'#ffa94d',coulDen:J,z:enR?1:zoom(T,tCombienQ,.4)}); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Quel massif'),qa('est fleuri à moitié,'),qa(`comme le premier${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Un tiers du massif'),qb('est en roses jaunes.'),qb('Combien de sixièmes,'),qb(`ça fait${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracFc33P(4,8),tqa('A'),tqa('quatre')],[fracFc33P(2,8),tqa('B'),tqa('deux')],[fracFc33P(3,4),tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('quatre huitièmes',[tQuatre2R,mr1('huitièmes')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['1',tqb('A'),tqb('un',2)],['3',tqb('B'),tqb('trois')],['2',tqb('C'),tqb('deux')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('deux sixièmes',[tDeux2R,tSixiemesR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuarts2b+.8,'Deux fractions<br>égales');
  return { clips,FIN,titre:'Les rosiers de la rosiériste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,qu,dc,q1,r1,q2,r2,ap,f],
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
