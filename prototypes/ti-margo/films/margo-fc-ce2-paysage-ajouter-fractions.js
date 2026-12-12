/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 34 : « La clôture du poseur de clôtures » (micro ce2_fraction_add_sous), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-ajouter-fractions-paysage.json.
   Yanis pose une clôture de 6 sections égales : 2/6 le matin, 3/6 l'après-midi, 2/6 + 3/6 = 5/6 (le bas ne bouge pas) ; 6/6 − 5/6 = 1/6.
   Q1 : 3/8 lundi + 4/8 mardi ; A 1/8, B 8/8, C 7/8 → C. Q2 : 1/2 puis 1/4 ; A 2/6, B 3/4, C 2/4 → B (1/2 = 2/4 ; 2/6 barré).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc34P).
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracFc34P(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>`; }
/* Une CLÔTURE de n sections égales, de x0 à x1, le sol en y, hauteur h ; etat(i) : 0 = marquée (piquets et cordeau), 1 = bois clair, 2 = bois foncé */
function clotureFc34PE(c,x0,x1,y,h,n,etat,{lueur=()=>0}={}){ const l=(x1-x0)/n, BOIS=['','#e0b77a','#8b5a2b'], BORD=['','#9c6b30','#4a2a0f'];
  for(let i=0;i<n;i++){ const lu=lueur(i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${.6*lu})`; c.fillRect(x0+i*l,y-h-16,l,h+30); } }
  for(let i=0;i<n;i++){ const e=etat(i), a=x0+i*l;
    if(e>0){ for(const k of [.2,.5,.8]){ c.fillStyle=BOIS[e]; c.fillRect(a,y-h*k-11,l,22); c.strokeStyle=BORD[e]; c.lineWidth=3; c.strokeRect(a,y-h*k-11,l,22); } }
    else { c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([12,10]); c.beginPath(); c.moveTo(a,y-h*.5); c.lineTo(a+l,y-h*.5); c.stroke(); c.setLineDash([]); } }
  for(let j=0;j<=n;j++){ const x=x0+j*l, pose=(j>0&&etat(j-1)>0)||(j<n&&etat(j)>0), e=Math.max(j>0?etat(j-1):0,j<n?etat(j):0);
    if(pose){ c.fillStyle=BORD[e]; c.fillRect(x-9,y-h-14,18,h+14); c.beginPath(); c.moveTo(x-9,y-h-14); c.lineTo(x,y-h-30); c.lineTo(x+9,y-h-14); c.fill(); }
    else { c.fillStyle='#ced4da'; c.fillRect(x-5,y-h*.62,10,h*.62); } }
  c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(x0-10,y); c.lineTo(x1+10,y); c.stroke(); }
/* Une ligne « a/b ⊕ c/d = e/f » centrée en cx : morceaux = [[haut, bas, instant, couleur] ou [signe, instant]] */
function ligneFc34PE(c,T,cx,y,morceaux,t,pas){ const x0=cx-pas*(morceaux.length-1)/2;
  morceaux.forEach((m,k)=>{ const x=x0+k*pas; if(m.length===2){ if(T>=m[1]) ecrire(c,m[0],x,y+4,t*1.25,CRAIE.blanc); }
    else if(T>=m[2]) fractionE(c,m[0],m[1],x,y,t,{coulNum:m[3],coulDen:CRAIE.jaune,z:zoom(T,m[2],.4)}); }); return x0; }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreFc34PE(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=9; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond */
function lettreFc34PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,46,'#212529'); }
/* Un soleil (petit, dans le coin) */
function soleilFc34PE(c,x,y,r){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round';
  for(let i=0;i<8;i++){ const a=i*Math.PI/4; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3); c.lineTo(x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7); c.stroke(); } }
/* YANIS, le poseur de clôtures, debout : salopette marron, t-shirt rouge, gants épais, une masse en bois */
function yanisFc34PE(c,x,yBas,s=1,{frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#795548'; c.beginPath(); c.roundRect(-42,-220,36,220,12); c.roundRect(6,-220,36,220,12); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-54,-24,52,26,8); c.roundRect(4,-24,56,26,8); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-58,-430,116,240,30); c.fill();
  c.fillStyle='#795548'; c.beginPath(); c.roundRect(-52,-340,104,160,14); c.fill(); c.fillRect(-38,-410,12,72); c.fillRect(26,-410,12,72);
  const a=Math.sin(frappe*Math.PI*2)*.35;
  c.strokeStyle='#e03131'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-410); c.lineTo(-104,-320); c.moveTo(46,-410); c.lineTo(-30,-310); c.stroke();
  /* la masse */
  c.save(); c.translate(-90,-320); c.rotate(-1.1+a); c.fillStyle='#a0622d'; c.fillRect(-6,-120,12,130); c.fillStyle='#5c3a1a'; c.beginPath(); c.roundRect(-34,-150,68,40,8); c.fill(); c.restore();
  /* les gants épais */
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-128,-344,52,48,14); c.roundRect(-58,-334,52,48,14); c.fill();
  /* tête, casquette */
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-498,5,0,7); c.arc(13,-498,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-482,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-506,40,Math.PI,0); c.fill(); c.fillRect(-60,-512,60,12);
  c.restore(); }
/* Le pré : ciel, pelouse */
function preFc34PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,360);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(300,300,600,110,0,Math.PI,0); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-120,300,1300,500);
  c.fillStyle='rgba(43,138,62,.3)'; for(let x=-100;x<1180;x+=60) for(let y=330;y<760;y+=60) c.fillRect(x+((y/60)%2)*30,y,5,16); }

FILMS['ajouter-fractions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.08,'01-matin':4.25,'02-apres-midi':13.205,'03-reste':7.645,'04-question':19.155,'04b-reponse':14.735,
    '05-question':16.45,'05b-reponse':11.84,'06-appris':10.13,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-matin':1.0,'02-apres-midi':1.0,'03-reste':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ma,am,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:56px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.02;} #carte #pause{font-size:40px!important;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tYanis0=m0('Yanis'), tPose0=m0('pose'), tSix0=m0('six'), tChaque0=m0('chaque'), tSixieme0=m0('sixième');
  const m1=(w,k=1)=>mot('01-matin',w,k), tMatin1=m1('matin'), tDeux1=m1('deux'), tSixiemes1=m1('sixièmes');
  const m2=(w,k=1)=>mot('02-apres-midi',w,k), tTrois2=m2('trois'), tSixiemes2=m2('sixièmes'), tPlus2=m2('plus'), tCinq2=m2('cinq'), tSixiemes2b=m2('sixièmes',2),
    tSix2=m2('six'), tToujours2=m2('toujours');
  const m3=(w,k=1)=>mot('03-reste',w,k), tToute3=m3('Toute'), tSixiemes3=m3('sixièmes'), tSix3=m3('six',2), tMoins3=m3('moins'), tCinq3=m3('cinq'), tUn3=m3('un'), tSixieme3=m3('sixième');
  const mq1=(w,k=1)=>mot('04-question',w,k), tLundiQ=mq1('Lundi'), tTroisQ=mq1('trois'), tMardiQ=mq1('mardi'), tQuatreQ=mq1('quatre');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tTroisR=mr1('Trois'), tQuatreR=mr1('quatre'), tSeptR=mr1('sept'), tHuitiemesR=mr1('huitièmes'), tBasR=mr1('bas'),
    tUnR=mr1('Un'), tResteR=mr1('reste'), tHuitR=mr1('huit');
  const mq2=(w,k=1)=>mot('05-question',w,k), tDemiQ=mq2('demi'), tQuartQ=mq2('quart');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tDemiR=mr2('demi'), tQuartsR=mr2('quarts'), tDeuxR=mr2('Deux',2), tPlusR=mr2('plus'), tQuartR=mr2('quart'),
    tTroisR2=mr2('trois'), tQuartsR3=mr2('quarts',3), tSixiemesR=mr2('sixièmes'), tFauxR=mr2('faux');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPartageA=mA('partage'), tAjouteA=mA("j'ajoute"), tGardeA=mA('garde'), tDemisA=mA('demis'), tQuartsA=mA('quarts'), tAbordA=mA("d'abord");
  const finTitre=tYanis0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', CL='#ffc078', FO='#d0a57a';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPartageA) ecrire(c,'même partage :',500,110,66*Math.min(1.05,zoom(T,tPartageA,.4)),J);
      if(T>=tAjouteA) ecrire(c,"j'ajoute les hauts,",500,230,64*Math.min(1.05,zoom(T,tAjouteA,.4)),OK);
      if(T>=tGardeA) ecrire(c,'je garde le bas.',500,340,64*Math.min(1.05,zoom(T,tGardeA,.4)),B);
      ligneFc34PE(c,T,400,560,[[1,2,tDemisA,RG],['=',tQuartsA],[2,4,tQuartsA,OK]],74,150);
      if(T>=tAbordA) ecrire(c,"d'abord",700,566,64*Math.min(1.05,zoom(T,tAbordA,.4)),J,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ma){ /* 01-03 : le matin, l'après-midi, ce qui reste */
      const etat=(i)=>i<2&&T>=tDeux1?1:(i>=2&&i<5&&T>=tTrois2?2:0);
      soleilFc34PE(c,T>=am?930:990,T>=am?70:150,T>=am?34:28);
      clotureFc34PE(c,90,870,T>=re?300:330,200,6,etat,{lueur:(i)=>T>=re&&T>=tUn3&&i===5?1:0});
      if(T<am){ if(T>=tSixiemes1) fractionE(c,2,6,240,540,80,{coulNum:CL,coulDen:J,z:zoom(T,tSixiemes1,.4)}); }
      else if(T<re){
        if(T>=tSix2&&T<tToujours2+1.2){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(170,560,700,110,24); c.fill(); }
        ligneFc34PE(c,T,500,540,[[2,6,am,CL],['+',tPlus2],[3,6,tTrois2,FO],['=',tCinq2],[5,6,tSixiemes2b,OK]],80,160); }
      else {
        ligneFc34PE(c,T,330,440,[[6,6,tSixiemes3,B],['=',tSixiemes3+.3]],72,160);
        if(T>=tSixiemes3+.3) ecrire(c,'1',490,444,90,B);
        ligneFc34PE(c,T,500,630,[[6,6,tSix3,B],['−',tMoins3],[5,6,tCinq3,OK],['=',tUn3],[1,6,tSixieme3,RG]],56,140); }
      tab.maj(); return; }
    /* l'accroche : le pré, Yanis, la clôture marquée en 6 sections égales */
    preFc34PE(c);
    clotureFc34PE(c,60,720,560,200,6,()=>0,{lueur:(i)=>T>=tSix0&&T<tChaque0?.5:(T>=tChaque0&&i===0?1:0)});
    yanisFc34PE(c,900,700,.92,{frappe:T>=tPose0?T*1.1:0});
    if(T>=tYanis0) etiquetteME(c,'Yanis',640,80,62,{z:zoom(T,tYanis0,.45),coul:BLEU});
    if(T>=tChaque0) etiquetteME(c,'1 section',200,190,54,{z:zoom(T,tChaque0,.45),coul:ORANGE});
    if(T>=tSixieme0){ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(380,110,130,170,18); c.fill(); c.stroke();
      ecrire(c,'=',350,194,56,'#212529'); fractionE(c,1,6,445,195,50,{coul:'#212529',coulNum:ORANGE,z:zoom(T,tSixieme0,.4)}); }
    tab.maj();
  }
  /* Q1 : 8 sections, 3 lundi (clair), 4 mardi (foncé) ; réponse 3/8 + 4/8 = 7/8, la dernière reste */
  function question1(c,T){ const enR=T>=r1, x0=-70, x1=500, l=(x1-x0)/8;
    const etat=(i)=>i<3&&T>=tTroisQ?1:(i>=3&&i<7&&T>=tQuatreQ?2:0);
    clotureFc34PE(c,x0,x1,330,230,8,etat,{lueur:(i)=>enR&&T>=tUnR&&T<tHuitR&&i===7?1:0});
    if(T>=tLundiQ) etiquetteME(c,'lundi',x0+1.5*l,50,46,{z:zoom(T,tLundiQ,.45),coul:ORANGE});
    if(T>=tMardiQ) etiquetteME(c,'mardi',x0+5*l,50,46,{z:zoom(T,tMardiQ,.45),coul:'#5c3a1a'});
    if(T>=tTroisQ) fractionE(c,3,T>=mq1('huitièmes')?8:null,x0+1.5*l,452,66,{coulNum:CL,coulDen:J,z:enR?1:zoom(T,tTroisQ,.4)});
    if(T>=tQuatreQ) fractionE(c,4,T>=mq1('huitièmes',2)?8:null,x0+5*l,452,66,{coulNum:FO,coulDen:J,z:enR?1:zoom(T,tQuatreQ,.4)});
    if(enR){
      if(T>=tUnR) fractionE(c,1,8,x0+7.5*l,452,62,{coulNum:RG,coulDen:J,z:zoom(T,tUnR,.4)});
      if(T>=tBasR&&T<tUnR){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(-60,580,560,120,24); c.fill(); }
      ligneFc34PE(c,T,215,640,[[3,8,tTroisR,CL],['+',tQuatreR],[4,8,tQuatreR,FO],['=',tSeptR],[7,8,tHuitiemesR,OK]],64,112); }
  }
  /* Q2 : 4 sections ; 1/2 posé (2 sections claires), puis 1/4 (1 foncée) ; réponse 1/2 = 2/4, 2/4 + 1/4 = 3/4, 2/6 barré */
  function question2(c,T){ const enR=T>=r2, x0=-70, x1=500, l=(x1-x0)/4;
    const etat=(i)=>i<2&&T>=tDemiQ?1:(i===2&&T>=tQuartQ?2:0);
    clotureFc34PE(c,x0,x1,330,230,4,etat,{lueur:(i)=>enR&&T>=tDemiR&&T<tDeuxR&&i<2?.9:0});
    if(!enR){ if(T>=tDemiQ) fractionE(c,1,2,x0+l,452,66,{coulNum:CL,coulDen:J,z:zoom(T,tDemiQ,.4)});
      if(T>=tQuartQ) fractionE(c,1,4,x0+2.5*l,452,66,{coulNum:FO,coulDen:J,z:zoom(T,tQuartQ,.4)}); return; }
    ligneFc34PE(c,T,120,452,[[1,2,tDemiR,CL],['=',tQuartsR],[2,4,tQuartsR,CL]],64,112);
    if(T>=tSixiemesR){ fractionE(c,2,6,410,452,64,{coulNum:RG,coulDen:RG,coul:RG,z:zoom(T,tSixiemesR,.4)}); barreFc34PE(c,370,522,450,382,(T-tFauxR)/.4); }
    ligneFc34PE(c,T,215,640,[[2,4,tDeuxR,CL],['+',tPlusR],[1,4,tQuartR,FO],['=',tTroisR2],[3,4,tQuartsR3,OK]],64,112);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Lundi, Yanis pose'),qa('trois huitièmes'),qa("d'une clôture,"),qa('et mardi,'),qa('quatre huitièmes.'),qa('Quelle part'),qa(`a-t-il posée en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Yanis pose un demi'),qb("d'une clôture,"),qb('puis un quart.'),qb('Quelle part'),qb(`a-t-il posée${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracFc34P(1,8),tqa('A'),tqa('un')],[fracFc34P(8,8),tqa('B'),tqa('huit')],[fracFc34P(7,8),tqa('C'),tqa('sept')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('sept huitièmes',[tSeptR,tHuitiemesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracFc34P(2,6),tqb('A'),tqb('deux')],[fracFc34P(3,4),tqb('B'),tqb('trois')],[fracFc34P(2,4),tqb('C'),tqb('deux',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('trois quarts',[tTroisR2,tQuartsR3])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSixiemes2b+.8,'Ajouter<br>des fractions');
  return { clips,FIN,titre:'La clôture du poseur de clôtures',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ma,am,re,q1,r1,q2,r2,ap,f],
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
