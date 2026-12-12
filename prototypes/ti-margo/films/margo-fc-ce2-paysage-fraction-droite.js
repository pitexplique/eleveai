/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 36 : « Les piquets de la monteuse de lignes » (micro ce2_fraction_droite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fraction-droite-paysage.json.
   Margaux, monteuse de lignes, plante des piquets entre la borne 0 km et la borne 1 km : la droite de 0 à 1 en 4 parts égales (1/4, 2/4, 3/4, 4/4 = 1) ;
   lire un point : compter les parts entre 0 et 1, puis les bonds depuis 0 (3/5).
   Q1 : droite en 6, panneau sur la 5e graduation : A 4/6, B 1/6, C 5/6 → C. Q2 : droite en 8, où planter 3/8 ? A (3e), B (4e), C (5e) → A.
   Questions et réponses à x < 512. Fractions EMPILÉES. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc36P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc36PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* La droite graduée à la craie : de x0 à x1, n parts égales ; ecrits = {i: texte} sous les traits ; lueurPas(i) → 0..1 ; rouge = indice d'un trait en rouge ; nT = traits tracés */
function droiteFc36PE(c,x0,x1,y,n,{ecrits={},taille=72,lueurPas=null,lueurPasCoul='255,212,59',rouge=-1,nT=99}={}){ const xDe=i=>x0+(x1-x0)*i/n;
  if(lueurPas) for(let i=0;i<n;i++){ const l=lueurPas(i); if(l>0){ c.strokeStyle=`rgba(${lueurPasCoul},${.9*l})`; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(xDe(i)+8,y); c.lineTo(xDe(i+1)-8,y); c.stroke(); } }
  c.strokeStyle=CRAIE.blanc; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x0-26,y); c.lineTo(x1+26,y); c.stroke();
  for(let i=0;i<=n&&i<nT;i++){ c.strokeStyle=i===rouge?'#ff6b6b':CRAIE.blanc; c.lineWidth=i===rouge?11:7; c.beginPath(); c.moveTo(xDe(i),y-32); c.lineTo(xDe(i),y+32); c.stroke(); }
  for(const i in ecrits) ecrire(c,ecrits[i],xDe(+i),y+32+taille*.72,taille,CRAIE.blanc);
  return xDe; }
/* Un bond orange au-dessus de la droite, de xa à xb ; u de 0 à 1 */
function bondFc36PE(c,xa,xb,y,u=1,h=90,dessous=false){ if(u<=0) return; if(dessous){ c.save(); c.translate(0,2*y); c.scale(1,-1); bondFc36PE(c,xa,xb,y,u,h); c.restore(); return; } u=Math.min(1,u); const N=24, k=Math.ceil(N*u);
  c.strokeStyle='#ff922b'; c.lineWidth=9; c.lineCap='round'; c.beginPath();
  for(let j=0;j<=k;j++){ const s=j/N, px=xa+(xb-xa)*s, py=y-4*h*s*(1-s); j===0?c.moveTo(px,py):c.lineTo(px,py); } c.stroke();
  if(u>=1){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(xb,y-6); c.lineTo(xb-22,y-32); c.lineTo(xb+4,y-36); c.closePath(); c.fill(); } }
/* Un piquet en bois à bout orange, planté sur la droite : (x, yBas) ; lettre = étiquette ronde au-dessus */
function piquetFc36PE(c,x,yBas,h=100,{lettre=null,lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-22,yBas-h-(lettre?88:20),44,h+(lettre?92:24),14); c.fill(); }
  c.fillStyle='#c08a4a'; c.strokeStyle='#6b4423'; c.lineWidth=4; c.beginPath(); c.moveTo(x-9,yBas-h); c.lineTo(x+9,yBas-h); c.lineTo(x+9,yBas-14); c.lineTo(x,yBas); c.lineTo(x-9,yBas-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ff6b00'; c.fillRect(x-9,yBas-h,18,22);
  if(lettre){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,yBas-h-38,30,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,lettre,x,yBas-h-36,42,'#212529'); } }
/* Un panneau sur poteau : (x, yBas) ; la planche blanche w × h, centrée au-dessus */
function panneauFc36PE(c,x,yBas,w,h,z=1){ if(z<=0) return; const k=Math.min(1.1,z);
  c.fillStyle='#868e96'; c.fillRect(x-7,yBas-120*k,14,120*k);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w*k/2,yBas-120*k-h*k,w*k,h*k,14); c.fill(); c.stroke(); }
/* Une borne kilométrique : blanche, tête rouge, texte */
function borneFc36PE(c,x,yBas,txt){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-62,yBas-150,124,150,[50,50,6,6]); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-62,yBas-150,124,52,[50,50,0,0]); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,x,yBas-58,40,'#212529'); }
/* La campagne : ciel, champs, poteaux et câbles, la route au premier plan */
function campagneFc36PE(c){ c.fillStyle='#a5d8ff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#8ce99a'; c.fillRect(-120,330,1300,240); c.fillStyle='#69db7c'; for(let i=0;i<6;i++){ c.beginPath(); c.ellipse(-60+i*240,345,170,40,0,Math.PI,2*Math.PI); c.fill(); }
  /* les poteaux et les câbles */
  c.strokeStyle='#5c3317'; c.lineWidth=14; for(const x of [250,690]){ c.beginPath(); c.moveTo(x,170); c.lineTo(x,470); c.stroke(); c.lineWidth=8; c.beginPath(); c.moveTo(x-40,190); c.lineTo(x+40,190); c.stroke(); c.lineWidth=14; }
  c.strokeStyle='#343a40'; c.lineWidth=3; for(const dy of [0,14]){ c.beginPath(); c.moveTo(-120,200+dy); c.quadraticCurveTo(30,240+dy,250,190+dy); c.quadraticCurveTo(470,240+dy,690,190+dy); c.quadraticCurveTo(910,240+dy,1180,200+dy); c.stroke(); }
  /* la route */
  c.fillStyle='#868e96'; c.fillRect(-120,570,1300,200); c.fillStyle='#f8f9fa'; for(let x=-100;x<1180;x+=140) c.fillRect(x,660,80,12);
  c.fillStyle='#c0eb75'; c.fillRect(-120,555,1300,18); }
/* MARGAUX, la monteuse de lignes : casque blanc, gilet orange à bandes, rouleau de câble sur l'épaule, une masse pour planter */
function margauxFc36PE(c,x,yBas,s=1,{frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-40,46,40,8); c.roundRect(2,-40,46,40,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  /* le gilet orange et ses bandes */
  c.fillStyle='#ff6b00'; c.beginPath(); c.roundRect(-52,-424,104,200,20); c.fill();
  c.fillStyle='#e9ecef'; c.fillRect(-52,-330,104,16); c.fillRect(-52,-290,104,16);
  /* le rouleau de câble sur l'épaule gauche */
  c.strokeStyle='#212529'; c.lineWidth=14; c.beginPath(); c.arc(-46,-400,52,0,7); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(-46,-400,40,0,7); c.stroke();
  /* les bras ; la masse dans la main droite */
  const a=Math.sin(frappe*Math.PI*2)*.35;
  c.strokeStyle='#ff6b00'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-70,-300); c.moveTo(44,-405); c.lineTo(84,-300); c.stroke();
  c.save(); c.translate(84,-296); c.rotate(Math.PI-.35+a); c.fillStyle='#8d5524'; c.fillRect(-6,-120,12,130); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-30,-150,60,36,6); c.fill(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-70,-296,17,0,7); c.arc(84,-296,17,0,7); c.fill();
  c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#2b1a0e'; c.beginPath(); c.ellipse(-36,-468,13,32,.2,0,7); c.ellipse(36,-468,13,32,-.2,0,7); c.fill();
  /* le casque blanc */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-506,46,Math.PI,2*Math.PI); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-58,-510,116,14,6); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#7a2e0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['fraction-droite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.89,'01-partage':4.25,'02-placer':7.275,'03-compter':9.015,'04-question':16.11,'04b-reponse':10.49,
    '05-question':10.01,'05b-reponse':12.51,'06-appris':8.385,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-partage':1.0,'02-placer':1.0,'03-compter':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,pl,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:130px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:1.05em;padding:2px 0"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMargaux0=m0('Margaux'), tMonteuse0=m0('monteuse'), tCables0=m0('câbles'), tZero0=m0('zéro'), tUn0=m0('un'), tPlante0=m0('plante'), tPiquets0=m0('piquets');
  const m1=(w,k=1)=>mot('01-partage',w,k), tZero1=m1('zéro'), tUn1=m1('un'), tQuatre1=m1('quatre'), tParts1=m1('parts'), tEgales1=m1('égales');
  const m2=(w,k=1)=>mot('02-placer',w,k), tQuart2=m2('quart'), tDeux2=m2('deux'), tTrois2=m2('trois'), tQuatre2=m2('quatre'), tCest2=m2("c'est"), tUn2=m2('un',2);
  const m3=(w,k=1)=>mot('03-compter',w,k), tCompte3=m3('compte'), tEntre3=m3('entre'), tZero3=m3('zéro'), tUn3=m3('un',2), tBonds3=m3('bonds'), tTrois3=m3('Trois'), tBonds3b=m3('bonds',2),
    tSur3=m3('sur'), tCinq3=m3('cinq'), tParts3=m3('parts',2), tTrois3b=m3('trois',2), tCinquiemes3=m3('cinquièmes');
  const mq1=(w,k=1)=>mot('04-question',w,k), tPanneauQ=mq1('panneau'), tIciQ=mq1('ici'), tQuelleQ=mq1('Quelle');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tSixR=mr1('Six'), tPartsR=mr1('parts'), tZeroR=mr1('zéro'), tUnR=mr1('un'), tCinqR=mr1('cinq'), tBondsR=mr1('bonds'),
    tCinqR2=mr1('cinq',2), tSixiemesR=mr1('sixièmes'), tUnR2=mr1('Un',2), tSixiemeR=mr1('sixième'), tResteR=mr1('reste');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPiquetQ2=mq2('piquet'), tTroisQ2=mq2('trois'), tHuitiemesQ2=mq2('huitièmes'), tAQ2=mq2('A'), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tJeR2=mr2('Je'), tParsR2=mr2('pars'), tDeR2=mr2('de'), tZeroR2=mr2('zéro'), tFaisR2=mr2('fais'), tTroisR2=mr2('trois'), tBondsR2=mr2('bonds'),
    tBR2=mr2('B',1), tQuatreR2=mr2('quatre'), tHuitiemesR2=mr2('huitièmes'), tCompteR2=mr2('compté'), tTraitR2=mr2('trait'), tZeroR2b=mr2('zéro',2), tBondR2=mr2('bond'),
    tCR2=mr2('C',1), tCinqR2b=mr2('cinq'), tHuitiemesR2b=mr2('huitièmes',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tBasA=mA('bas'), tPartsA=mA('parts'), tZeroA=mA('zéro'), tUnA=mA('un'), tHautA=mA('haut'), tBondsA=mA('bonds'), tZeroA2=mA('zéro',2);
  const finTitre=tMargaux0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(t)=>Math.min(1.06,zoom(t[0],t[1],.4));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : la fraction, le haut = les bonds, le bas = les parts */
      fractionE(c,3,5,110,350,120,{coulNum:OR,coulDen:BL,z:zoom(T,ap+.1,.4)});
      ligneFc36PE(c,T,580,235,[['le haut',tHautA,OR],[':',tHautA,B],['les bonds',tBondsA,B]],64,760);
      ligneFc36PE(c,T,580,305,[['depuis',tZeroA2,B],['0',tZeroA2,B]],64,760);
      ligneFc36PE(c,T,580,435,[['le bas',tBasA,BL],[':',tBasA,B],['les parts',tPartsA,B]],64,760);
      ligneFc36PE(c,T,580,505,[['entre',tZeroA,B],['0',tZeroA,B],['et',tUnA,B],['1',tUnA,B]],64,760);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=co){ /* 03 : droite en 5, un point sur le 3e trait ; je compte les parts, puis les bonds ; 3/5 */
      const xDe=droiteFc36PE(c,40,960,430,5,{ecrits:{...(T>=tZero3?{0:'0'}:{}),...(T>=tUn3?{5:'1'}:{})},
        lueurPas:i=>{ const t=tCompte3+.15+i*.22; return T>=t&&T<tBonds3?1:0; }});
      for(let i=0;i<3;i++) bondFc36PE(c,xDe(i),xDe(i+1),426,entreE(T,tBonds3+i*.3,tBonds3+i*.3+.35),105);
      c.fillStyle=J; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(xDe(3),430,20,0,7); c.fill(); c.stroke();
      ligneFc36PE(c,T,460,80,[['3',tTrois3,OR],['bonds',tBonds3b,B],['sur',tSur3,B],['5',tCinq3,BL],['parts',tParts3,B]],80,900);
      if(T>=tTrois3b) fractionE(c,3,5,xDe(3),210,74,{coulNum:OR,coulDen:BL,z:zoom(T,tTrois3b,.4),lueur:T>=tCinquiemes3?1:0});
      tab.maj(); return; }
    if(T>=pa){ /* 01-02 : droite de 0 à 1 en 4 ; les piquets sautent : 1/4, 2/4, 3/4, 4/4 = 1 */
      const enPl=T>=pl;
      const xDe=droiteFc36PE(c,30,930,450,4,{ecrits:{...(T>=tZero1?{0:'0'}:{}),...(T>=tUn1?{4:'1'}:{})},nT:enPl?99:(T>=tQuatre1?Math.floor(entreE(T,tQuatre1,tParts1+.2)*5.01):2)});
      if(!enPl){ if(T>=tParts1) etiquetteME(c,'4 parts égales',430,110,62,{z:zoom(T,tParts1,.45),coul:BLEU,lueur:T>=tEgales1?1:0}); tab.maj(); return; }
      const T0=[tQuart2,tDeux2,tTrois2,tQuatre2];
      T0.forEach((t,i)=>{ if(T<t-.5) return; const u=douxE(entreE(T,t-.5,t)), xa=i?xDe(i):xDe(0), xb=xDe(i+1);
        const x=xa+(xb-xa)*u, saut=4*120*u*(1-u); piquetFc36PE(c,x,450-saut,100,{lueur:T>=tCest2&&i===3?1:0});
        if(T>=t){ fractionE(c,i+1,4,xb,215,70,{coulNum:OR,coulDen:BL,z:zoom(T,t,.4),lueur:T>=tCest2&&i===3?1:0}); } });
      if(T>=tUn2){ ecrire(c,'=',xDe(4)+86,215,76*zz([T,tUn2]),B); ecrire(c,'1',xDe(4)+150,215,84*zz([T,tUn2]),OK); }
      tab.maj(); return; }
    /* l'accroche : la route, les bornes 0 km et 1 km, Margaux plante des piquets */
    campagneFc36PE(c);
    borneFc36PE(c,90,600,T>=tZero0?`0${NBSP}km`:''); borneFc36PE(c,660,600,T>=tUn0?`1${NBSP}km`:'');
    if(T>=tPiquets0) [232,375,518].forEach((x,i)=>{ const t=tPiquets0+i*.18; if(T>=t) piquetFc36PE(c,x,600,90*Math.min(1,zoom(T,t,.4))); });
    margauxFc36PE(c,900,720,.95,{frappe:T>=tPlante0?(T-tPlante0)*1.6:0});
    if(T>=tMargaux0) etiquetteME(c,'Margaux',400,70,62,{z:zoom(T,tMargaux0,.45),coul:BLEU});
    if(T>=tMonteuse0) etiquetteME(c,'monteuse de lignes',400,160,54,{z:zoom(T,tMonteuse0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : droite en 6 à gauche, un panneau sur le 5e trait ; réponse : 6 parts, 5 bonds, 5/6 sur le panneau, 1/6 = le bout qui reste */
  function question1(c,T){ const enR=T>=r1, X0=-55, X1=480, Y=470;
    const xDe=droiteFc36PE(c,X0,X1,Y,6,{ecrits:{0:'0',6:'1'},taille:78,
      lueurPas:enR?(i=>{ if(T>=tUnR2) return i===5?1:0; const t=tSixR+i*.2; return T>=t&&T<tCinqR?1:0; }):null,
      lueurPasCoul:enR&&T>=tUnR2?'116,192,252':'255,212,59'});
    if(enR) for(let i=0;i<5;i++) bondFc36PE(c,xDe(i),xDe(i+1),Y-4,entreE(T,tCinqR+i*.16,tCinqR+i*.16+.3),78);
    const xp=xDe(5);
    if(T>=tPanneauQ||enR){ panneauFc36PE(c,xp,Y,130,150,enR?1:zoom(T,tPanneauQ,.4));
      if(enR&&T>=tSixiemesR) fractionE(c,5,6,xp,Y-195,54,{coulNum:'#e8590c',coulDen:'#1864ab',coul:'#212529',z:zoom(T,tSixiemesR,.4)});
      else if(T>=tQuelleQ) ecrire(c,'?',xp,Y-193,90,'#c2255c'); }
    if(!enR&&T>=tIciQ) etiquetteME(c,'ici',xp-170,Y-200,54,{z:zoom(T,tIciQ,.45),coul:ROSE,lueur:1});
    if(enR&&T>=tSixR) ligneFc36PE(c,T,205,80,[['6',tSixR,BL],['parts',tPartsR,B],['entre',tZeroR,B],['0',tZeroR,B],['et',tUnR,B],['1',tUnR,B]],62,560);
    if(enR&&T>=tCinqR) ligneFc36PE(c,T,170,180,[['5',tCinqR,OR],['bonds',tBondsR,B]],62,400);
    if(enR&&T>=tSixiemeR){ const xm=(xDe(5)+xDe(6))/2; fractionE(c,1,6,xm-16,Y+180,56,{coul:BL,z:zoom(T,tSixiemeR,.4)});
      if(T>=tResteR) etiquetteME(c,'le bout qui reste',150,Y+190,46,{z:zoom(T,tResteR,.45),coul:'#1864ab'}); }
  }
  /* Q2 : droite en 8 en haut, piquets A (3e), B (4e), C (5e) ; réponse : 3 bonds → A = 3/8 ; B = 4/8 (zéro compté) ; C = 5/8 */
  function question2(c,T){ const enR=T>=r2, X0=-55, X1=480, Y=262;
    const xDe=droiteFc36PE(c,X0,X1,Y,8,{rouge:enR&&T>=tTraitR2&&T<tCR2?0:-1});
    /* 0 et 1 un peu en dehors de leur trait : les bonds passent SOUS la droite sans les toucher ni passer sur le piquet A */
    ecrire(c,'0',xDe(0)-8,Y+86,72,B); ecrire(c,'1',xDe(8)+8,Y+86,72,B);
    if(enR) for(let i=0;i<3;i++) bondFc36PE(c,xDe(i),xDe(i+1),Y+8,entreE(T,tTroisR2+i*.22,tTroisR2+i*.22+.3),48,true);
    const lu=k=>enR&&((k===0&&T>=tTroisR2+.8&&T<tBR2)||(k===1&&T>=tBR2&&T<tCR2)||(k===2&&T>=tCR2));
    [['A',3,tAQ2],['B',4,tBQ2],['C',5,tCQ2]].forEach(([L,g,t],k)=>{ if(T>=t||enR) piquetFc36PE(c,xDe(g),Y,k===1?165:80,{lettre:L,lueur:lu(k)?1:0}); });
    if(!enR){ if(T>=tTroisQ2){ ecrire(c,'le piquet de',230,450,58,B); fractionE(c,3,8,230,580,74,{coulNum:OR,coulDen:BL,z:zoom(T,tTroisQ2,.4),lueur:1}); } return; }
    /* les trois lignes de la réponse, sous la droite */
    const ligne=(y,L,n,t,coulL,txt,tTxt,coulTxt)=>{ if(T<t) return; const z=zoom(T,t,.4);
      c.fillStyle=coulL; c.beginPath(); c.arc(10,y,30,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,10,y+2,40,'#212529');
      fractionE(c,n,8,105,y,48,{coulNum:OR,coulDen:BL,z});
      if(txt&&T>=tTxt) ecrire(c,txt,310,y,46*Math.min(1.06,zoom(T,tTxt,.4)),coulTxt); };
    ligne(425,'A',3,tBondsR2,'#ffd43b',`3${NBSP}bonds`,tBondsR2,OK);
    ligne(535,'B',4,tHuitiemesR2,'#f5a50a','le 0 compté',tCompteR2,RG);
    ligne(645,'C',5,tHuitiemesR2b,'#f5a50a','',0,B);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Margaux plante'),qa('un panneau ici.'),qa('Quelle fraction'),qa(`écrit-elle dessus${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Où Margaux doit-elle'),qb('planter le piquet'),qb(`de trois huitièmes${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(4,6),tqa('A'),tqa('sixièmes')],[fracH(1,6),tqa('B'),tqa('sixième')],[fracH(5,6),tqa('C'),tqa('sixièmes',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('cinq sixièmes',[tCinqR2,tSixiemesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le piquet A',tqb('A'),tqb('A')],['le piquet B',tqb('B'),tqb('B')],['le piquet C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`je pars de 0, 3${NBSP}bonds`,[tJeR2,tParsR2,tDeR2,tZeroR2,tTroisR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuatre2+.8,'Une fraction<br>sur la droite');
  return { clips,FIN,titre:'Les piquets de la monteuse de lignes',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,pl,co,q1,r1,q2,r2,ap,f],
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
