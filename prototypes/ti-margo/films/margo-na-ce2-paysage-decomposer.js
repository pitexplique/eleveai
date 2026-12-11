/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 03 : « Les cordes de la cordière »
   (micro ce2_entier_decomposer), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-decomposer-paysage.json.
   Léa, cordière, tresse une grosse corde et l'enroule sur des bobines : grande 1 000 m, moyenne 100 m, petite 10 m, un bout 1 m.
   2 grandes, 3 moyennes, 4 petites, 6 bouts : 2 000 + 300 + 40 + 6 = 2 346. Pas de moyenne : le zéro garde la place (5 000 + 30 + 8 = 5 038).
   Q1 : 6 000 + 400 + 9 : A 6 490, B 649, C 6 409 → C. Q2 : 7 093 : A 7 000 + 90 + 3, B 7 000 + 900 + 3, C 700 + 90 + 3 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na03P).
   ============================================================ */

/* Une BOBINE de corde vue de face : (x, yBas) = le milieu du bas ; w = la largeur ; etiq = texte de l'étiquette (sur les joues) ;
   coul = la corde ; taille : grande, moyenne, petite (proportions identiques) */
function bobineNa03P(c,x,yBas,w,{z=1,lueur=0,etiq='',tEtiq=40,coul='#e8c170'}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.9;
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-12,-h-12,w+24,h+24,16); c.fill(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=Math.max(2,w*.02);
  c.beginPath(); c.roundRect(-w/2,-h,w*.14,h,6); c.roundRect(w/2-w*.14,-h,w*.14,h,6); c.fill(); c.stroke();
  c.fillStyle=coul; c.fillRect(-w/2+w*.14,-h*.88,w*.72,h*.76);
  c.strokeStyle='rgba(122,74,30,.5)'; c.lineWidth=Math.max(1.5,w*.018); for(let i=0;i<9;i++){ const yy=-h*.88+(i+.5)*h*.76/9; c.beginPath(); c.moveTo(-w/2+w*.14,yy-h*.03); c.lineTo(w/2-w*.14,yy+h*.03); c.stroke(); }
  if(etiq){ c.fillStyle='#fff9db'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.34,-h*.66,w*.68,h*.34,8); c.fill(); c.stroke(); ecrire(c,etiq,0,-h*.49,tEtiq,'#1864ab'); }
  c.restore(); }
/* Le GRAND tableau M C D U des réponses (colonnes w, en-tête 85, cases 210) : (x0, yHaut) = le coin haut gauche ; chiffres au mot (tCh) */
function mcduGrandNa03P(c,T,x0,yH,w,chiffres,{tCh=[0,0,0,0],lueurs={}}={}){ const X={}, hE=85, h=210; c.save();
  ['m','c','d','u'].forEach((r,i)=>{ X[r]=x0+w*(i+.5); const l=lueurs[r]||0;
    c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0+i*w,yH+hE,w,h);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.32*l})`; c.fillRect(x0+i*w,yH,w,hE+h); }
    ecrire(c,r.toUpperCase(),X[r],yH+hE/2,58,coulRangNA(r)); if(T>=tCh[i]) ecrire(c,chiffres[i],X[r],yH+hE+h/2+4,140*zoom(T,tCh[i],.4),coulRangNA(r)); });
  c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.strokeRect(x0,yH,4*w,hE+h);
  c.beginPath(); c.moveTo(x0,yH+hE); c.lineTo(x0+4*w,yH+hE); for(let i=1;i<4;i++){ c.moveTo(x0+i*w,yH); c.lineTo(x0+i*w,yH+hE+h); } c.stroke();
  c.restore(); return X; }
/* Un BOUT de corde d'un mètre : un petit rouleau couché ; (x, y) = le centre, w */
function boutNa03P(c,x,y,w,{lueur=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.1,z),Math.min(1.1,z));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(0,0,w*.72,w*.42,0,0,7); c.fill(); }
  c.strokeStyle='#c99a45'; c.lineWidth=w*.16; c.lineCap='round'; c.beginPath(); c.moveTo(-w*.45,w*.1); c.bezierCurveTo(-w*.15,-w*.3,w*.15,w*.3,w*.45,-w*.1); c.stroke();
  c.strokeStyle='rgba(122,74,30,.5)'; c.lineWidth=2; for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(i*w*.12-4,-w*.06+i*2); c.lineTo(i*w*.12+4,w*.06+i*2); c.stroke(); } c.restore(); }
/* LÉA, la cordière : salopette rouge, tee-shirt jaune, cheveux bouclés ; elle tient une grosse corde tressée ; ≈ 440 px à s = 1 */
function leaNa03P(c,x,yBas,s=1,{T=0,tresse=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5a3b';
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-50,-22,48,22,8); c.roundRect(2,-22,48,22,8); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-58,-380,116,200,28); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-44,-300,88,120,10); c.fill(); c.fillRect(-36,-380,12,84); c.fillRect(24,-380,12,84);
  const d=tresse*8*Math.sin(T*5);
  c.strokeStyle='#fcc419'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-54,-362); c.lineTo(-90,-280+d); c.stroke(); c.beginPath(); c.moveTo(54,-362); c.lineTo(90,-280-d); c.stroke(); c.lineCap='butt';
  /* la corde tressée, d'une main à l'autre, qui pend */
  c.strokeStyle='#c99a45'; c.lineWidth=16; c.beginPath(); c.moveTo(-90,-280+d); c.quadraticCurveTo(0,-180,90,-280-d); c.stroke();
  c.beginPath(); c.moveTo(90,-280-d); c.quadraticCurveTo(170,-200,150,0); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-90,-280+d,13,0,7); c.arc(90,-280-d,13,0,7); c.fill();
  c.fillRect(-14,-410,28,34); c.beginPath(); c.arc(0,-446,42,0,7); c.fill();
  c.fillStyle='#212529'; for(const [dx,dy] of [[-40,-470],[-26,-492],[-6,-500],[16,-496],[34,-480],[44,-458],[-44,-448]]){ c.beginPath(); c.arc(dx,dy,16,0,7); c.fill(); }
  c.beginPath(); c.arc(-14,-448,5,0,7); c.arc(14,-448,5,0,7); c.fill();
  c.strokeStyle='#3b1f0f'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La corderie : une longue allée vue de face, poutres, sol de terre battue, bobines le long du mur */
function corderieNa03P(c,avecBobines=true){ c.fillStyle='#fff3bf'; c.fillRect(-120,0,1300,720);
  c.fillStyle='#e9c46a'; for(let x=-120;x<1200;x+=160) c.fillRect(x,0,18,600);
  c.fillStyle='#d4a373'; c.fillRect(-120,600,1300,120); c.fillStyle='#b08050'; c.fillRect(-120,600,1300,8);
  if(avecBobines){ bobineNa03P(c,60,600,150); bobineNa03P(c,220,600,110,{coul:'#74c0fc'}); bobineNa03P(c,340,600,80,{coul:'#ffa8a8'}); } }
/* Une ardoise claire (fond) pour les explications */
function fondClairNa03P(c){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); c.fillStyle='#d4a373'; c.fillRect(-120,640,1300,80); }

FILMS['decomposer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.34,'01-bobines':11.075,'02-decomposer':11.75,'03-zero':10.245,'04-question':20.33,'04b-reponse':8.48,
    '05-question':24.365,'05b-reponse':9.845,'06-appris':10.885,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-bobines':1.2,'02-decomposer':1.2,'03-zero':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,bo,de,ze,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLea0=m0('Léa'), tCord0=m0('cordière'), tBateaux0=m0('bateaux'), tBobines0=m0('bobines');
  const m1=(w,n=1)=>mot('01-bobines',w,n), tGrande1=m1('grande'), tMille1=m1('mille'), tMoy1=m1('moyenne'), tCent1=m1('cent'), tPetite1=m1('petite'), tDix1=m1('dix'), tBout1=m1('bout'), tUn1=m1('un',2);
  const m2=(w,n=1)=>mot('02-decomposer',w,n), tDeux2=m2('Deux'), tTrois2=m2('trois'), tQuatre2=m2('quatre'), tSix2=m2('six'),
    tDeux2b=m2('deux',2), tTrois2b=m2('trois',2), t40=m2('quarante'), tSix2b=m2('six',2), tDeux2c=m2('Deux',3);
  const m3=(w,n=1)=>mot('03-zero',w,n), tPas3=m3('Pas'), tZero3=m3('zéro'), tCinq3=m3('cinq'), t30=m3('trente'), tHuit3=m3('huit'), tCinq3b=m3('Cinq',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tBateauQ=mq1('bateau'), tSixQ=mq1('six'), tPlusQ=mq1('plus'), tPlusQ2=mq1('plus',2), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tSix1=mr1('Six'), tQuatre1=mr1('quatre'), tZero1=mr1('zéro'), tNeuf1=mr1('neuf'), tSix1b=mr1('six',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tBobineQ2=mq2('bobine'), tSeptQ2=mq2('sept'), tQuelleQ2=mq2('Quelle');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSept2=mr2('Sept'), tZero2=mr2('zéro'), tNeuf2=mr2('neuf'), tTrois2r=mr2('trois'), tSept2b=mr2('sept',2), tPlus2=mr2('plus'), tPlus2b=mr2('plus',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tDecA=mA('Décomposer'), tChiffreA=mA('chiffre'), tDeuxA=mA('deux'), tTroisA=mA('trois'), t40A=mA('quarante'), tSixA=mA('six'), tVideA=mA('vide'), tZeroA=mA('zéro');
  const finTitre=tLea0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', VIOLET='#5f3dc4';
  const COL={m:'#5f3dc4',c:'#c2255c',d:'#e8590c',u:'#1971c2'};
  const lu=(T,a,b)=>T>=a&&T<b?.9:0;
  const CORDE={g:'#e8c170',m:'#74c0fc',p:'#ffa8a8'};
  /* les bobines par colonnes (m, c, d, u) : nombres = [g, m, p, bouts] ; X = abscisses des colonnes ; t = instants ; lL = lueurs */
  function rangees(c,T,X,yB,nb,t,lL){ const [ng,nm,np,nu]=nb, K=1.35;
    if(T>=t[0]) for(let i=0;i<ng;i++){ const r=Math.floor(i/3), k=i%3, nr=Math.min(3,ng-r*3); bobineNa03P(c,X.m+(k-(nr-1)/2)*96*K,yB-r*92*K,94*K,{z:zoom(T,t[0],.4),lueur:lL[0]}); }
    if(T>=t[1]) for(let i=0;i<nm;i++) bobineNa03P(c,X.c+(i-(nm-1)/2)*84*K,yB,76*K,{z:zoom(T,t[1],.4),lueur:lL[1],coul:CORDE.m});
    if(T>=t[2]) for(let i=0;i<np;i++) bobineNa03P(c,X.d+((i%2)-.5)*72*K,yB-Math.floor(i/2)*66*K,62*K,{z:zoom(T,t[2],.4),lueur:lL[2],coul:CORDE.p});
    if(T>=t[3]) for(let i=0;i<nu;i++) boutNa03P(c,X.u+((i%2)-.5)*84*K,yB-18*K-Math.floor(i/2)*46*K,74*K,{z:zoom(T,t[3],.4),lueur:lL[3]}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,'left'); };
      L(tDecA,`décomposer${NBSP}:`,90,150,CRAIE.jaune,54);
      L(tChiffreA,'ce que vaut chaque chiffre',150,250,CRAIE.blanc,54);
      L(tChiffreA,'2'+NBSP+'346 =',90,385,CRAIE.blanc,60); L(tDeuxA,'2'+NBSP+'000',330,385,CRAIE.r3,60); L(tTroisA,'+ 300',545,385,CRAIE.r2,60);
      L(t40A,'+ 40',740,385,CRAIE.r1,60); L(tSixA,'+ 6',900,385,CRAIE.r0,60);
      L(tVideA,'une place vide',90,520,CRAIE.blanc,54); L(tZeroA,'garde son 0',190,615,CRAIE.jaune,54);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la bobine géante 7 093 m ; réponse : M C D U 7 0 9 3 ; 7 000 + 90 + 3 */
      fondClairNa03P(c); const rep=T>=r2;
      if(!rep){ bobineNa03P(c,215,620,400,{z:zoom(T,tBobineQ2-.2,.4)});
        if(T>=tSeptQ2){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-10,310,450,160,16); c.fill(); c.stroke(); ecrire(c,'7'+NBSP+'093 m',215,392,96*zoom(T,tSeptQ2,.4),'#1864ab'); }
        if(T>=tQuelleQ2){ etiquetteME(c,'la bonne',215,70,54,{z:zoom(T,tQuelleQ2,.45),coul:ROSE,lueur:1}); etiquetteME(c,`décomposition${NBSP}?`,215,160,54,{z:zoom(T,tQuelleQ2,.45),coul:ROSE,lueur:1}); }
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(-75,28,585,664,28); c.fill();
      mcduGrandNa03P(c,T,-50,50,135,['7','0','9','3'],{tCh:[tSept2,tZero2,tNeuf2,tTrois2r],lueurs:{m:lu(T,tSept2,tZero2),c:T>=tZero2?.9:0,d:lu(T,tNeuf2,tTrois2r),u:lu(T,tTrois2r,tSept2b)}});
      if(T>=tSept2b){ ecrire(c,'7'+NBSP+'000',67,500,70*zoom(T,tSept2b,.4),CRAIE.r3); }
      if(T>=tPlus2){ ecrire(c,'+'+NBSP+'90',255,500,70*zoom(T,tPlus2,.4),CRAIE.r1); }
      if(T>=tPlus2b){ ecrire(c,'+'+NBSP+'3',402,500,70*zoom(T,tPlus2b,.4),CRAIE.r0); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : un bateau commande 6 000 + 400 + 9 ; réponse : M C D U 6 4 0 9 */
      fondClairNa03P(c); const rep=T>=r1;
      if(!rep){ bateauNa03P(c,215,215,T,zoom(T,tBateauQ-.2,.4));
        c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-55,335,545,225,16); c.fill(); c.stroke();
        if(T>=tSixQ) ecrire(c,'6'+NBSP+'000',85,400,84*zoom(T,tSixQ,.4),VIOLET);
        if(T>=tPlusQ) ecrire(c,'+'+NBSP+'400',335,400,84*zoom(T,tPlusQ,.4),ROSE);
        if(T>=tPlusQ2) ecrire(c,'+'+NBSP+'9',335,500,84*zoom(T,tPlusQ2,.4),BLEU);
        if(T>=tCombienQ) etiquetteME(c,`combien de mètres${NBSP}?`,215,630,54,{z:zoom(T,tCombienQ,.45),coul:ORANGE,lueur:1});
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(-75,28,585,664,28); c.fill();
      mcduGrandNa03P(c,T,-50,50,135,['6','4','0','9'],{tCh:[tSix1,tQuatre1,tZero1,tNeuf1],lueurs:{m:lu(T,tSix1,tQuatre1),c:lu(T,tQuatre1,tZero1),d:T>=tZero1?.9:0,u:lu(T,tNeuf1,tSix1b)}});
      if(T>=tSix1b){ bandeauE(c,220,520,440,130,1); ecrire(c,'6'+NBSP+'409 m',220,522,86*zoom(T,tSix1b,.4),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=ze){ /* 03 : 5 grandes, pas de moyenne, 3 petites, 8 bouts : 5 000 + 30 + 8 = 5 038 */
      fondClairNa03P(c); const X={m:125,c:445,d:705,u:945};
      rangees(c,T,X,330,[5,0,3,8],[ze,ze,ze,ze],[lu(T,tCinq3,t30),0,lu(T,t30,tHuit3),lu(T,tHuit3,tCinq3b)]);
      if(T>=tPas3){ c.strokeStyle=ORANGE; c.lineWidth=6; c.setLineDash([16,10]); c.beginPath(); c.roundRect(X.c-110,70,220,270,18); c.stroke(); c.setLineDash([]);
        if(T<tZero3) ecrire(c,'?',X.c,205,140,ORANGE); else ecrire(c,'0',X.c,205,160*zoom(T,tZero3,.4),ORANGE); }
      if(T>=tCinq3) ecrire(c,'5'+NBSP+'000',X.m,470,100*zoom(T,tCinq3,.4),COL.m);
      if(T>=t30){ ecrire(c,'+',590,470,100,'#495057'); ecrire(c,'30',X.d,470,100*zoom(T,t30,.4),COL.d); }
      if(T>=tHuit3){ ecrire(c,'+',830,470,100,'#495057'); ecrire(c,'8',X.u,470,100*zoom(T,tHuit3,.4),COL.u); }
      if(T>=tCinq3b){ const z=zoom(T,tCinq3b,.4); etiquetteME(c,'= 5'+NBSP+'038',520,625,92,{z,coul:'#212529',lueur:1}); }
      tab.maj(); return; }

    if(T>=de){ /* 02 : 2 grandes, 3 moyennes, 4 petites, 6 bouts : 2 000 + 300 + 40 + 6 = 2 346 */
      fondClairNa03P(c); const X={m:125,c:445,d:705,u:945};
      rangees(c,T,X,330,[2,3,4,6],[tDeux2,tTrois2,tQuatre2,tSix2],[lu(T,tDeux2b,tTrois2b),lu(T,tTrois2b,t40),lu(T,t40,tSix2b),lu(T,tSix2b,tDeux2c)]);
      if(T>=tDeux2b) ecrire(c,'2'+NBSP+'000',X.m,470,100*zoom(T,tDeux2b,.4),COL.m);
      if(T>=tTrois2b){ ecrire(c,'+',310,470,100,'#495057'); ecrire(c,'300',X.c,470,100*zoom(T,tTrois2b,.4),COL.c); }
      if(T>=t40){ ecrire(c,'+',590,470,100,'#495057'); ecrire(c,'40',X.d,470,100*zoom(T,t40,.4),COL.d); }
      if(T>=tSix2b){ ecrire(c,'+',830,470,100,'#495057'); ecrire(c,'6',X.u,470,100*zoom(T,tSix2b,.4),COL.u); }
      if(T>=tDeux2c) etiquetteME(c,'= 2'+NBSP+'346 m',520,625,92,{z:zoom(T,tDeux2c,.45),coul:'#212529',lueur:1});
      tab.maj(); return; }

    if(T>=bo){ /* 01 : grande 1 000 m, moyenne 100 m, petite 10 m, un bout 1 m */
      fondClairNa03P(c);
      if(T>=tGrande1) bobineNa03P(c,120,650,360,{z:zoom(T,tGrande1,.4),lueur:lu(T,tMille1,tMoy1)});
      if(T>=tMoy1) bobineNa03P(c,470,650,280,{z:zoom(T,tMoy1,.4),coul:CORDE.m,lueur:lu(T,tCent1,tPetite1)});
      if(T>=tPetite1) bobineNa03P(c,765,650,210,{z:zoom(T,tPetite1,.4),coul:CORDE.p,lueur:lu(T,tDix1,tBout1)});
      /* les étiquettes AU-DESSUS des bobines, avec du jour */
      if(T>=tMille1) etiquetteME(c,'1'+NBSP+'000 m',120,245,62,{z:zoom(T,tMille1,.45),coul:'#1864ab'});
      if(T>=tCent1) etiquetteME(c,'100 m',470,320,60,{z:zoom(T,tCent1,.45),coul:'#1864ab'});
      if(T>=tDix1) etiquetteME(c,'10 m',765,385,58,{z:zoom(T,tDix1,.45),coul:'#1864ab'});
      if(T>=tBout1) boutNa03P(c,980,580,200,{z:zoom(T,tBout1,.4),lueur:T>=tUn1?1:0});
      if(T>=tUn1) etiquetteME(c,'1 m',980,440,62,{z:zoom(T,tUn1,.45),coul:BLEU});
      tab.maj(); return; }

    /* l'accroche : la corderie ; Léa tresse une grosse corde ; des bobines le long du mur */
    corderieNa03P(c);
    leaNa03P(c,740,690,1,{T,tresse:T<tBobines0?1:0});
    if(T>=tLea0) etiquetteME(c,'Léa',480,180,56,{z:zoom(T,tLea0,.45),coul:BLEU});
    if(T>=tCord0) etiquetteME(c,'cordière',480,280,50,{z:zoom(T,tCord0,.45),coul:VERT});
    if(T>=tBateaux0) bateauNa03P(c,980,210,T,zoom(T,tBateaux0,.4),.6);
    if(T>=tBobines0) etiquetteME(c,'des bobines',200,340,48,{z:zoom(T,tBobines0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Un voilier sur l'eau : (x, y) = le pont ; s = l'échelle */
  function bateauNa03P(c,x,y,T,z=1,s=1){ if(z<=0) return; c.save(); c.translate(x,y+Math.sin(T*2)*4); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
    c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(0,70,230,26,0,0,7); c.fill();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(-170,0); c.lineTo(170,0); c.lineTo(120,60); c.lineTo(-120,60); c.closePath(); c.fill();
    c.fillStyle='#495057'; c.fillRect(-6,-200,12,200);
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(10,-190); c.lineTo(140,-20); c.lineTo(10,-20); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10,-170); c.lineTo(-110,-20); c.lineTo(-10,-20); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c99a45'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-200); c.lineTo(-165,0); c.stroke(); c.restore(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa(`Combien de mètres${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quelle'); const phrase2=[qb('Quelle décomposition'),qb(`est juste${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6'+NBSP+'490',tqa('A'),tqa('quatre-vingt-dix')],['649',tqa('B'),tqa('quarante-neuf')],['6'+NBSP+'409',tqa('C'),tqa('neuf',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Six milliers,'),ra('quatre centaines,'),ra('zéro dizaine,'),ra(`neuf unités${NBSP}:`),phraseE('6'+NBSP+'409',[tSix1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['7'+NBSP+'000'+NBSP+'+'+NBSP+'90'+NBSP+'+'+NBSP+'3',tqb('A'),tqb('trois')],['7'+NBSP+'000'+NBSP+'+'+NBSP+'900'+NBSP+'+'+NBSP+'3',tqb('B'),tqb('trois',2)],['700'+NBSP+'+'+NBSP+'90'+NBSP+'+'+NBSP+'3',tqb('C'),tqb('trois',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Sept milliers,'),rb('zéro centaine,'),rb('neuf dizaines,'),rb(`trois unités${NBSP}:`),phraseE('7'+NBSP+'000 + 90 + 3',[tSept2b,tPlus2,mot('05b-reponse','quatre-vingt-dix'),tPlus2b,mot('05b-reponse','trois',2)])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-decomposer')-.2,'Décomposer<br>un grand<br>nombre');
  return { clips,FIN,titre:'Les cordes de la cordière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,bo,de,ze,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tDeux2c&&T<ze)||T>=tCinq3b?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
