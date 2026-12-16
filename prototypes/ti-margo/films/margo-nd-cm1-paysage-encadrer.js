/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 03 : « Les affiches de l'imprimeur »
   (micro entier_encadrer), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-encadrer-paysage.json.
   Hugo, imprimeur, surveille sa grosse machine ; le compteur : 4 738 affiches. À la centaine : 4 700 < 4 738 < 4 800 (droite de 4 700 à 4 800).
   Méthode : je garde « 4 7 », « 3 8 » deviennent « 0 0 » : 4 700 ; 4 700 + 100 = 4 800. Dizaine : 4 730 < 4 738 < 4 740 ; millier : 4 000 < 4 738 < 5 000.
   Q1 : 6 285, à la centaine : A 6 200 < 6 285 < 6 300 → A (B « à la dizaine », C « 6 300 est déjà plus grand », barrés).
   Q2 : 3 950 < … < 4 000 : A 4 010, B 3 978, C 4 001 → B (droite de 3 950 à 4 010 ; A et C après 4 000 ; « juste après 4 000 : trop grand »).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd03P).
   ============================================================ */

/* HUGO, l'imprimeur, debout : tablier gris taché d'encre, manches retroussées, chiffon à la main ; (x, yBas), s ; ≈ 470 px à s = 1 */
function hugoNd03P(c,x,yBas,s=1,t=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-200,34,200,10); c.roundRect(6,-200,34,200,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-52,-22,50,24,8); c.roundRect(4,-22,52,24,8); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-60,-410,120,230,30); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-52,-340,104,210,14); c.fill(); c.fillRect(-36,-404,10,66); c.fillRect(26,-404,10,66);
  c.fillStyle='#1c1c1c'; for(const [a,b,r] of [[-22,-300,8],[20,-262,11],[-8,-210,7],[26,-180,6],[-30,-160,9]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle='#1971c2'; c.beginPath(); c.arc(10,-230,7,0,7); c.fill();
  const d=Math.sin(t*3)*5;
  c.strokeStyle='#4dabf7'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-390); c.lineTo(-70,-300); c.moveTo(50,-390); c.lineTo(78,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=20; c.beginPath(); c.moveTo(-70,-300); c.lineTo(-62,-224+d); c.moveTo(78,-300); c.lineTo(70,-224-d); c.stroke();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(52,-236-d,40,30,6); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-442,24,36); c.beginPath(); c.arc(0,-476,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-490,40,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.beginPath(); c.arc(-14,-478,5,0,7); c.arc(14,-478,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-462,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#1c1c1c'; c.beginPath(); c.arc(-20,-458,4,0,7); c.fill();
  c.restore(); }
/* La grosse MACHINE à imprimer : (x, yBas) = le coin bas gauche, w ; t fait tourner les rouleaux ; avec son compteur (txt) */
function machineNd03P(c,x,yBas,w,{t=0,txt='',tz=1}={}){ const s=w/520; c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(0,-300,520,300,18); c.fill(); c.fillStyle='#343a40'; c.fillRect(0,-40,520,40);
  for(const rx of [120,260,400]){ c.fillStyle='#868e96'; c.beginPath(); c.arc(rx,-150,46,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(rx,-150,14,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=6; const a=t*4; c.beginPath(); c.moveTo(rx+Math.cos(a)*40,-150+Math.sin(a)*40); c.lineTo(rx-Math.cos(a)*40,-150-Math.sin(a)*40); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.fillRect(70,-208,380,10);
  /* le compteur */
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(110,-290,300,70,12); c.fill();
  if(txt&&tz>0) ecrire(c,txt,260,-254,72*Math.min(1.06,tz),'#8ce99a');
  c.restore(); }
/* Une PILE d'affiches (feuilles colorées) : (x, yBas), w, n feuilles */
function pileAffichesNd03P(c,x,y,w,n){ const C=['#ffd43b','#ff8787','#74c0fc','#8ce99a'];
  for(let i=0;i<n;i++){ c.fillStyle=C[i%4]; c.fillRect(x-w/2+((i*7)%9)-4,y-(i+1)*8,w,8); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=1.5; c.strokeRect(x-w/2+((i*7)%9)-4,y-(i+1)*8,w,8); }
  c.fillStyle=C[n%4]; c.fillRect(x-w/2,y-n*8-w*.7,w,w*.7); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x-w/2,y-n*8-w*.7,w,w*.7);
  c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(x-w*.35,y-n*8-w*.58,w*.7,w*.1); c.fillRect(x-w*.35,y-n*8-w*.4,w*.5,w*.06); c.fillRect(x-w*.35,y-n*8-w*.28,w*.6,w*.06); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd03P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd03P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd03P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un calcul en morceaux, centré en cx : morceaux = [[texte, instant, couleur, lueur]] ; espacé ; réduit si plus large que maxW */
function calculNd03P(c,T,cx,y,morceaux,taille,maxW=1100){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=morceaux.map(m=>c.measureText(m[0]).width), esp=taille*.3, W=ws.reduce((a,b)=>a+b,0)+esp*(morceaux.length-1); c.restore();
  const k=Math.min(1,maxW/W); taille*=k; ws=ws.map(w=>w*k); esp*=k; W*=k; let x=cx-W/2;
  morceaux.forEach((m,i)=>{ if(T>=m[1]){ if(m[3]>0){ c.fillStyle=`rgba(255,212,59,${.4*m[3]})`; c.beginPath(); c.roundRect(x-8,y-taille*.62,ws[i]+16,taille*1.24,12); c.fill(); }
    ecrire(c,m[0],x+ws[i]/2,y,taille*Math.min(1.06,zoom(T,m[1],.4)),m[2]||CRAIE.blanc); } x+=ws[i]+esp; }); return W; }
/* Une flèche-repère au-dessus de la droite, en (x, y) ; étiquette au-dessus, à la hauteur dy */
function repereNd03P(c,T,x,y,t,txt,{coul='#ffd43b',dy=80,taille=50}={}){ if(T<t) return; const u=zoom(T,t,.4);
  c.fillStyle=coul; c.beginPath(); c.moveTo(x,y-14); c.lineTo(x-16*u,y-46*u); c.lineTo(x+16*u,y-46*u); c.closePath(); c.fill();
  if(txt) ecrire(c,txt,x,y-dy-taille*.3,taille*Math.min(1.05,u),coul); }

FILMS['encadrer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.41,'01-encadrer':11.2,'02-methode':11.98,'03-dizaine':9.18,'04-question':23.59,'04b-reponse':16.18,
    '05-question':20.0,'05b-reponse':14.35,'06-appris':13.12,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-encadrer':1.2,'02-methode':1.2,'03-dizaine':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,en,me,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const N=s=>s.replace(/(\d) (\d)/g,'$1'+NBSP+'$2');

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:50px!important;} #carte .q{font-size:48px!important;line-height:1.08;}
    .encNd03P{display:inline-block;font-size:44px;white-space:nowrap;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tHugo0=m0('Hugo'), tImprim0=m0('imprimeur'), tMachine0=m0('machine'), tAffiches0=m0('affiches'), tCompteur0=m0('compteur'), tQuatre0=m0('quatre');
  const m1=(w,k=1)=>mot('01-encadrer',w,k), tCentaine1=m1('centaine'), tQ1a=m1('quatre'), tQ1b=m1('quatre',2), tQ1c=m1('quatre',3), tPetit1=m1('petit'), tQ1d=m1('quatre',4), tGrand1=m1('grand');
  const m2=(w,k=1)=>mot('02-methode',w,k), tGarde2=m2('garde'), tCentaines2=m2('centaines'), tRemplace2=m2('remplace'), tZeros2=m2('zéros'), tQuatre2=m2('quatre'),
    tAjoute2=m2("j'ajoute"), tCent2=m2('cent'), tQuatre2b=m2('quatre',2);
  const m3=(w,k=1)=>mot('03-dizaine',w,k), tDizaine3=m3('dizaine'), tQ3a=m3('quatre'), tEt3=m3('et'), tQ3b=m3('quatre',2), tMillier3=m3('millier'), tQ3c=m3('quatre',3), tEt3b=m3('et',2), tCinq3=m3('cinq');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCompteurQ=mq1('compteur'), tSixQ=mq1('six'), tCentaineQ=mq1('centaine');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tGardeR=mr1('garde'), tSixR=mr1('six'), tAjouteR=mr1("j'ajoute"), tCentR=mr1('cent'), tSix2R=mr1('six',2),
    tB1=mr1('B'), tDizaineR=mr1('dizaine'), tC1=mr1('C'), tDejaR=mr1('déjà'), tGrandR=mr1('grand'), tFinR=mr1('quatre-vingt-cinq');
  const mq2=(w,k=1)=>mot('05-question',w,k), tMatinQ=mq2('matin'), tTroisQ=mq2('trois'), tMoinsQ=mq2('moins'), tQuatreQ=mq2('quatre'), tCombienQ=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tTroisR=mr2('Trois'), tPlusR=mr2('plus'), tTrois2R=mr2('trois',2), tPetitR=mr2('petit'), tQuatreR=mr2('quatre'),
    tA2=mr2('A'), tC2=mr2('C'), tDepassR=mr2('dépassent'), tQuatre3R=mr2('quatre',3), tTropR=mr2('trop'), tUn2R=mr2('un',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tEncadrerA=mA('encadrer'), tGardeA=mA('garde'), tMetsA=mA('mets'), tAjouteA=mA("j'ajoute"), tIntercalerA=mA('intercaler'),
    tPlusA=mA('plus'), tPlus2A=mA('plus',2);
  const finTitre=tHugo0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787', CO='#ff922b';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const lu=(T,a,b)=>T>=a&&T<b?1:0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      const L=(t,txt,x,y,coul=B,tt=50)=>{ if(T>=t) ecrire(c,txt,x,y,tt*Math.min(1.04,zoom(T,t,.4)),coul,'left'); };
      calculNd03P(c,T,420,90,[[N('4 700'),tEncadrerA,B],['<',tEncadrerA,J],[N('4 738'),tEncadrerA,CO],['<',tEncadrerA,J],[N('4 800'),tEncadrerA,B]],66);
      L(tGardeA,'je garde les premiers chiffres,',-40,200,OK,50);
      L(tMetsA,'je mets des 0,',-40,280,OK,50);
      L(tAjouteA,'puis + 10, + 100 ou + '+N('1 000'),-40,360,B,50);
      L(tIntercalerA,`intercaler${NBSP}:`,-40,470,J,52);
      L(tPlusA,'plus grand que le premier,',-40,550,B,50);
      L(tPlus2A,'plus petit que le second',-40,630,B,50);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 (x < 512) : 3 950 < … < 4 000 ; réponse : la droite de 3 950 à 4 010 */
      ardoise(c); const enR=T>=r2;
      if(!enR){
        pileAffichesNd03P(c,110,620,150,14); pileAffichesNd03P(c,330,620,150,9);
        if(T>=tMatinQ) etiquetteME(c,'ce matin',215,60,50,{z:zoom(T,tMatinQ,.45),coul:BLEU});
        calculNd03P(c,T,215,190,[[N('3 950'),tTroisQ,B],['<',tTroisQ+.3,J],['…',tTroisQ+.3,CO],['<',tMoinsQ,J],[N('4 000'),tQuatreQ,B]],66,560);
        if(T>=tCombienQ) etiquetteME(c,`combien${NBSP}?`,215,300,52,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      const X0=-30, PAS=75, Y=330, xDe=i=>X0+i*PAS;
      const ecrits={}; if(T>=tTrois2R) ecrits[0]=N('3 950'); if(T>=tQuatreR) ecrits[5]=N('4 000');
      droiteNA(c,T,X0,X0+6*PAS,Y,6,{ecrits,taille:40,lueurs:{5:T>=tDepassR?1:0}});
      calculNd03P(c,T,215,70,[[N('3 950'),tTrois2R,B],['<',tPlusR,J],[N('3 978'),tTroisR,OK],['<',tPetitR,J],[N('4 000'),tQuatreR,B]],58,560);
      repereNd03P(c,T,xDe(2.8),Y,tTroisR,N('3 978'),{coul:OK,dy:70,taille:46});
      repereNd03P(c,T,xDe(5.1),Y,tQuatre3R,N('4 001'),{coul:RG,dy:70,taille:44});
      repereNd03P(c,T,xDe(6),Y,tDepassR,N('4 010'),{coul:RG,dy:140,taille:44});
      if(T>=tA2){ lettreNd03P(c,'A',-50,480,{barre:(T-tUn2R-.2)/.4,z:zoom(T,tA2,.4)}); }
      if(T>=tC2){ lettreNd03P(c,'C',20,480,{barre:(T-tUn2R-.2)/.4,z:zoom(T,tC2,.4)}); }
      if(T>=tDepassR) ecrire(c,'dépassent '+N('4 000'),70,482,44*Math.min(1.04,zoom(T,tDepassR,.4)),RG,'left');
      if(T>=tTropR){ const z=Math.min(1.04,zoom(T,tTropR,.4)); ecrire(c,'juste après '+N('4 000')+NBSP+':',-50,585,44*z,RG,'left'); ecrire(c,'trop grand',-50,645,44*z,RG,'left');
        barreNd03P(c,-56,615,420,615,(T-tUn2R-.2)/.5); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 (x < 512) : le compteur affiche 6 285 ; réponse : 6 285 → 6 200 ; 6 200 + 100 = 6 300 */
      ardoise(c); const enR=T>=r1;
      if(!enR){
        machineNd03P(c,-20,560,470,{t:T,txt:T>=tSixQ?N('6 285'):'',tz:zoom(T,tSixQ,.4)});
        if(T>=tCompteurQ) etiquetteME(c,'le compteur',215,90,50,{z:zoom(T,tCompteurQ,.45),coul:BLEU});
        if(T>=tCentaineQ) etiquetteME(c,`à la centaine${NBSP}?`,190,650,50,{z:zoom(T,tCentaineQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      calculNd03P(c,T,215,90,[[N('6 285'),tGardeR,CO],['→',tSixR,B],[N('6 200'),tSixR,OK]],70,560);
      calculNd03P(c,T,215,200,[[N('6 200'),tAjouteR,OK],['+',tAjouteR,B],['100',tCentR,J],['=',tSix2R,B],[N('6 300'),tSix2R,OK]],66,560);
      if(T>=tSix2R) calculNd03P(c,T,215,300,[[N('6 200'),tSix2R+.4,OK],['<',tSix2R+.4,J],[N('6 285'),tSix2R+.4,CO],['<',tSix2R+.4,J],[N('6 300'),tSix2R+.4,OK]],56,560);
      if(T>=tB1){ lettreNd03P(c,'B',-50,420,{barre:(T-tDizaineR-.6)/.4,z:zoom(T,tB1,.4)});
        if(T>=tDizaineR){ ecrire(c,'à la dizaine',-8,422,46*Math.min(1.04,zoom(T,tDizaineR,.4)),RG,'left'); barreNd03P(c,-12,424,270,424,(T-tDizaineR-.6)/.5); } }
      if(T>=tC1){ lettreNd03P(c,'C',-50,540,{barre:(T-tFinR-.3)/.4,z:zoom(T,tC1,.4)});
        if(T>=tDejaR){ const z=Math.min(1.04,zoom(T,tDejaR,.4)); ecrire(c,N('6 300')+' est déjà',-8,542,46*z,RG,'left'); ecrire(c,'plus grand',-8,604,46*z,RG,'left');
          barreNd03P(c,-12,572,330,572,(T-tFinR-.3)/.5); } }
      tab.maj(); return; }

    if(T>=di){ /* 03 : à la dizaine, au millier */
      ardoise(c);
      if(T>=tDizaine3) etiquetteME(c,'à la dizaine',528,90,54,{z:zoom(T,tDizaine3,.45),coul:ORANGE});
      calculNd03P(c,T,528,220,[[N('4 730'),tQ3a,B],['<',tQ3a+.3,J],[N('4 738'),tQ3a+.3,CO],['<',tEt3,J],[N('4 740'),tQ3b,B]],90);
      if(T>=tMillier3) etiquetteME(c,'au millier',528,400,54,{z:zoom(T,tMillier3,.45),coul:VERT});
      calculNd03P(c,T,528,530,[[N('4 000'),tQ3c,B],['<',tQ3c+.3,J],[N('4 738'),tQ3c+.3,CO],['<',tEt3b,J],[N('5 000'),tCinq3,B]],90);
      tab.maj(); return; }

    if(T>=me){ /* 02 : je garde « 4 7 », les autres chiffres deviennent des zéros ; puis + 100 */
      ardoise(c);
      const XS=[300,440,560,680], Y=240, tz=tZeros2;
      if(T>=tGarde2&&T<tQuatre2+1){ c.fillStyle='rgba(140,233,154,.25)'; c.beginPath(); c.roundRect(240,Y-100,260,200,24); c.fill(); }
      ['4','7','3','8'].forEach((ch,i)=>{ const garde=i<2; let s=ch, col=garde?B:CO;
        if(!garde&&T>=tz){ s='0'; col=T<tQuatre2?RG:B; }
        ecrire(c,s,XS[i],Y,170*(!garde&&T>=tz?Math.min(1.06,zoom(T,tz,.4)):1),col); });
      if(T>=tGarde2) etiquetteME(c,'je garde',370,75,50,{z:zoom(T,tGarde2,.45),coul:VERT});
      if(T>=tCentaines2) ecrire(c,'centaines',440,365,40*Math.min(1.04,zoom(T,tCentaines2,.4)),CRAIE.r2);
      if(T>=tRemplace2&&T<tZeros2+.8){ ecrire(c,'→ 0',620,365,44,RG); }
      calculNd03P(c,T,528,530,[[N('4 700'),tAjoute2,OK],['+',tAjoute2,B],['100',tCent2,J],['=',tQuatre2b,B],[N('4 800'),tQuatre2b,OK]],90);
      tab.maj(); return; }

    if(T>=en){ /* 01 : la droite de 4 700 à 4 800 ; 4 700 < 4 738 < 4 800 */
      ardoise(c);
      if(T>=tCentaine1) etiquetteME(c,'à la centaine',528,70,54,{z:zoom(T,tCentaine1,.45),coul:ORANGE});
      const X0=90, X1=966, Y=330, ecrits={}; if(T>=tQ1a) ecrits[0]=N('4 700'); if(T>=tQ1b) ecrits[10]=N('4 800');
      const xDe=droiteNA(c,T,X0,X1,Y,10,{ecrits,taille:56,lueurs:{0:lu(T,tQ1c,tQ1d),10:T>=tQ1d?1:0}});
      repereNd03P(c,T,xDe(3.8),Y,en+.2,N('4 738'),{coul:CO,dy:80,taille:60});
      calculNd03P(c,T,528,580,[[N('4 700'),tQ1c,B],['<',tPetit1,J],[N('4 738'),tPetit1,CO],['<',tGrand1,J],[N('4 800'),tQ1d,B]],96);
      tab.maj(); return; }

    /* l'accroche : l'atelier, la grosse machine, Hugo, les piles d'affiches */
    c.fillStyle='#f1f3f5'; c.fillRect(-120,-20,1300,760); c.fillStyle='#ced4da'; c.fillRect(-120,580,1300,200);
    machineNd03P(c,-60,600,560,{t:T,txt:T>=tQuatre0?N('4 738'):'',tz:zoom(T,tQuatre0,.4)});
    pileAffichesNd03P(c,610,620,150,12); pileAffichesNd03P(c,1060,620,150,18);
    hugoNd03P(c,830,640,1,T);
    if(T>=tHugo0) etiquetteME(c,'Hugo',830,60,60,{z:zoom(T,tHugo0,.45),coul:BLEU});
    if(T>=tImprim0) etiquetteME(c,'imprimeur',1040,160,52,{z:zoom(T,tImprim0,.45),coul:VERT});
    if(T>=tAffiches0) etiquetteME(c,'des affiches',620,330,46,{z:zoom(T,tAffiches0,.45),coul:ORANGE});
    if(T>=tCompteur0) etiquetteME(c,'le compteur',220,170,50,{z:zoom(T,tCompteur0,.45),coul:ROSE,lueur:T>=tQuatre0?1:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quel'); const phrase1=[qa("Quel est l'encadrement"),qa(`à la centaine${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien');
  const phrase2=[phraseE(N('3 950')+' < … < '+N('4 000'),[tTroisQ,tTroisQ+.3,tTroisQ+.3,tMoinsQ,tQuatreQ]),qb(`Combien${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const ch=s=>`<span class="encNd03P">${N(s)}</span>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[ch('6 200 < 6 285 < 6 300'),tqa('A',2),tqa('cents',2)],[ch('6 280 < 6 285 < 6 290'),tqa('B'),tqa('quatre-vingt-dix')],[ch('6 300 < 6 285 < 6 400'),tqa('C'),tqa('cents',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE(N('6 200')+' + 100 = '+N('6 300'),[tSixR,tAjouteR,tCentR,tSix2R,tSix2R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[N('4 010'),tqb('A',2),tqb('dix')],[N('3 978'),tqb('B'),tqb('soixante-dix-huit')],[N('4 001'),tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE(N('3 950')+' < '+N('3 978')+' < '+N('4 000'),[tTrois2R,tPlusR,tTroisR,tPetitR,tQuatreR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-encadrer')-.3,'Encadrer<br>un nombre');
  return { clips,FIN,titre:"Les affiches de l'imprimeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,en,me,di,q1,r1,q2,r2,ap,f],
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
