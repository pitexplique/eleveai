/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 39 : « Les sacs du grainetier » (micro ce2_fraction_defi), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fraction-defi-paysage.json.
   Joachim, grainetier, vend ses graines en sacs. Défi : 1/2 à la fermière + 1/4 au jardinier → le sac en 4 : 2/4 + 1/4 = 3/4 partis ; 4/4 − 3/4 = 1/4 reste.
   Relire la question : ce qui part ? ce qui reste ? Q1 : 1/3 d'un sac de 12 kg ? A 3, B 9, C 4 → C (12 ÷ 3 = 4 ; 3 = le partage, pas la réponse).
   Q2 : deux galettes pareilles, entre 3 ou entre 5 : où la part est-elle la plus grosse ? A entre 5, B entre 3, C pareil → B (1/3 > 1/5).
   Questions et réponses à x < 512. Fractions EMPILÉES. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc39P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc39PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un sac de toile en n parts égales (de bas en haut) : (x, yBas) = le milieu du fond ; coulPart(i) → couleur de la part i (null = toile) ;
   ecart(i) → décalage horizontal de la part (elle s'en va) ; alpha(i) → opacité de la part */
function sacFc39PE(c,x,yBas,w,h,n,{coulPart=()=>null,ecart=()=>0,alpha=()=>1,z=1,lueurPart=()=>0}={}){ if(z<=0) return; const k=Math.min(1.08,z), W=w*k, H=h*k, ph=H/n;
  /* le col noué */
  c.fillStyle='#c8a26a'; c.strokeStyle='#7a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-W*.32,yBas-H); c.quadraticCurveTo(x,yBas-H-50*k,x+W*.32,yBas-H); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#8f3d1c'; c.lineWidth=8; c.beginPath(); c.moveTo(x-W*.2,yBas-H-14*k); c.lineTo(x+W*.2,yBas-H-14*k); c.stroke();
  for(let i=0;i<n;i++){ const y0=yBas-(i+1)*ph, dx=ecart(i), a=alpha(i); if(a<=0) continue; c.globalAlpha=a;
    c.fillStyle=coulPart(i)||'#e9c98f'; c.strokeStyle='#7a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x-W/2+dx,y0,W,ph,i===0||i===n-1?14:2); c.fill(); c.stroke();
    if(!coulPart(i)){ c.strokeStyle='rgba(122,90,43,.25)'; c.lineWidth=2; for(let yy=y0+12;yy<y0+ph-4;yy+=14){ c.beginPath(); c.moveTo(x-W/2+dx+8,yy); c.lineTo(x+W/2+dx-8,yy); c.stroke(); } }
    const l=lueurPart(i); if(l>0){ c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=9; c.beginPath(); c.roundRect(x-W/2+dx+5,y0+5,W-10,ph-10,6); c.stroke(); }
    c.globalAlpha=1; } }
/* Une galette des rois partagée en n parts égales, garnie d'une fève dorée */
function galetteFc39PE(c,x,y,r,n,{z=1,lueur=0,pris=0}={}){ if(z<=0) return; disquePartsE(c,x,y,r,n,pris,{fond:'#f4b860',bord:'#a0611d',coul:'#ffd43b',z,lueur}); }
/* La boutique : murs, étagères, sacs, comptoir */
function boutiqueFc39PE(c){ c.fillStyle='#f3e6cf'; c.fillRect(-120,-60,1300,820); c.fillStyle='#8a5a2b'; c.fillRect(-120,560,1300,200);
  c.fillStyle='#a0703c'; for(const y of [170,330]) c.fillRect(-100,y,560,18);
  const couls=['#ffd43b','#a9e34b','#ff922b','#e9c98f','#d0bfff'];
  for(let i=0;i<5;i++){ c.fillStyle=couls[i]; c.beginPath(); c.roundRect(-80+i*105,90,72,80,14); c.fill(); c.strokeStyle='#7a5a2b'; c.lineWidth=3; c.stroke(); }
  for(let i=0;i<5;i++){ c.fillStyle=couls[4-i]; c.beginPath(); c.roundRect(-80+i*105,250,72,80,14); c.fill(); c.strokeStyle='#7a5a2b'; c.lineWidth=3; c.stroke(); }
  c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(-110,470,640,100,10); c.fill(); c.fillStyle='#8a5a2b'; c.fillRect(-110,460,640,22); }
/* JOACHIM, le grainetier : tablier vert, chemise à carreaux, casquette, un sac dans les bras */
function joachimFc39PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-42,-230,38,200,8); c.roundRect(4,-230,38,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-50,-36,48,36,8); c.roundRect(2,-36,48,36,8); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let i=-40;i<=40;i+=26){ c.beginPath(); c.moveTo(i,-428); c.lineTo(i,-202); c.stroke(); }
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-380,92,200,12); c.fill();
  c.fillStyle='#e9c98f'; c.strokeStyle='#7a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(-70,-340,140,110,22); c.fill(); c.stroke();
  c.strokeStyle='#c92a2a'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-405); c.lineTo(-74,-300); c.moveTo(50,-405); c.lineTo(74,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-74,-292,16,0,7); c.arc(74,-292,16,0,7); c.fill();
  c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-460,30,.1*Math.PI,.9*Math.PI); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-510,44,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(0,-516,66,12,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un petit poids de 1 kg (on en voit 4 dans chaque tiers à la réponse) */
function poidsFc39PE(c,x,y,s=1){ c.fillStyle='#495057'; c.beginPath(); c.moveTo(x-20*s,y+16*s); c.lineTo(x-14*s,y-12*s); c.lineTo(x+14*s,y-12*s); c.lineTo(x+20*s,y+16*s); c.closePath(); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5*s; c.beginPath(); c.arc(x,y-16*s,8*s,Math.PI,2*Math.PI); c.stroke(); }

FILMS['fraction-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.975,'01-defi':13.835,'02-reste':8.05,'03-relire':6.85,'04-question':16.095,'04b-reponse':13.69,
    '05-question':18.28,'05b-reponse':7.345,'06-appris':8.08,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.2,'02-reste':1.2,'03-relire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,df,re,rl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:96px;} #carte .q{font-size:40px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJoachim0=m0('Joachim'), tGrainetier0=m0('grainetier'), tSacs0=m0('sacs'), tDefis0=m0('défis');
  const m1=(w,k=1)=>mot('01-defi',w,k), tMoitie1=m1('moitié'), tFermiere1=m1('fermière'), tQuart1=m1('quart'), tJardinier1=m1('jardinier'), tQuelle1=m1('Quelle'), tReste1=m1('reste-t-il'),
    tPartage1=m1('partage'), tQuatre1=m1('quatre'), tMoitie1b=m1('moitié',2), tDeux1=m1('deux'), tQuarts1=m1('quarts');
  const m2=(w,k=1)=>mot('02-reste',w,k), tDeux2=m2('Deux'), tPlus2=m2('plus'), tUn2=m2('un'), tTrois2=m2('trois'), tPartis2=m2('partis'), tQuatre2=m2('Quatre'), tMoins2=m2('moins'),
    tTrois2b=m2('trois',2), tReste2=m2('reste'), tUn2b=m2('un',2), tQuart2b=m2('quart',2);
  const m3=(w,k=1)=>mot('03-relire',w,k), tRelis3=m3('relis'), tQuestion3=m3('question'), tPart3=m3('part'), tReste3=m3('reste');
  const mq1=(w,k=1)=>mot('04-question',w,k), tJoachimQ=mq1('Joachim'), tTiersQ=mq1('tiers'), tDouzeQ=mq1('douze'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tPartageR=mr1('partage'), tPartsR=mr1('parts'), tDouzeR2=mr1('Douze',2), tDiviseR=mr1('divisé'), tTroisR2=mr1('trois',2), tQuatreR=mr1('quatre'),
    tTroisR3=mr1('Trois',3), tBasR=mr1('bas'), tPartageR2=mr1('partage',2), tReponseR=mr1('réponse');
  const mq2=(w,k=1)=>mot('05-question',w,k), tGalettesQ=mq2('galettes'), tTroisQ2=mq2('trois'), tCinqQ2=mq2('cinq'), tGrosseQ2=mq2('grosse');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tMoinsR2=mr2('Moins'), tNombreuxR2=mr2('nombreux'), tGrosseR2=mr2('grosse'), tTiersR2=mr2('tiers'), tGrandR2=mr2('grand'), tCinquiemeR2=mr2('cinquième');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTiersA=mA('tiers'), tDouzeA=mA('douze'), tDouzeA2=mA('douze',2), tDiviseA=mA('divisé'), tTroisA=mA('trois'), tDefiA=mA('défi'), tRelisA=mA('relis'), tQuestionA=mA('question');
  const finTitre=tJoachim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const CF='#ffa94d', CJ='#74c0fc';   /* la part de la fermière (orange), celle du jardinier (bleue) */
  const zz=(T,t)=>Math.min(1.06,zoom(T,t,.4));
  const clign=(T,t)=>.5+.5*Math.abs(Math.sin((T-t)*5));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 1/3 de 12 = 12 ÷ 3 ; je relis la question */
      if(T>=tTiersA) fractionE(c,1,3,150,240,90,{coulNum:OR,coulDen:BL,z:zoom(T,tTiersA,.4)});
      ligneFc39PE(c,T,560,240,[['de',tDouzeA,B],['12',tDouzeA,J],['=',tDouzeA2,B],['12',tDouzeA2,J],['÷',tDiviseA,B],['3',tTroisA,BL]],90,700);
      if(T>=tDefiA) etiquetteME(c,'défi',120,500,66,{z:zoom(T,tDefiA,.45),coul:ORANGE});
      if(T>=tRelisA) ligneFc39PE(c,T,640,500,[['je relis',tRelisA,B],['la question',tQuestionA,J]],76,620);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=rl){ /* 03 : relire la question */
      if(T>=tRelis3) ligneFc39PE(c,T,500,170,[['je relis',tRelis3,B],['la question',tQuestion3,J]],92,900);
      if(T>=tPart3) etiquetteME(c,`ce qui part${NBSP}?`,220,430,64,{z:zoom(T,tPart3,.45),coul:ORANGE});
      if(T>=tReste3) etiquetteME(c,`ce qui reste${NBSP}?`,800,430,64,{z:zoom(T,tReste3,.45),coul:VERT});
      if(T>=tReste3) ecrire(c,'ou',510,430,60,B);
      tab.maj(); return; }
    if(T>=df){ /* 01-02 : le sac en 4 ; 2/4 fermière, 1/4 jardinier ; il reste 1/4 */
      const en4=T>=tPartage1, sortie=T>=re?douxE(entreE(T,tPartis2-.3,tPartis2+.5)):0;
      const coulPart=i=>{ if(!en4) return T>=tMoitie1&&i<2?CF:(T>=tQuart1&&i===2?CJ:null); return i<2&&T>=tMoitie1?CF:(i===2&&T>=tQuart1?CJ:null); };
      if(!en4){ /* avant le partage en 4 : le sac en 2 moitiés, puis un quart dans la moitié du haut */
        sacFc39PE(c,190,640,250,440,2,{coulPart:i=>i===0&&T>=tMoitie1?CF:null,z:zoom(T,df+.1,.4)});
        if(T>=tQuart1){ c.fillStyle=CJ; c.strokeStyle='#7a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(65,310,250,110,2); c.fill(); c.stroke(); }
      } else sacFc39PE(c,190,640,250,440,4,{coulPart,ecart:i=>i<3?-0*sortie:0,alpha:i=>i<3?1-.75*sortie:1,lueurPart:i=>(i===3&&T>=tReste2)?clign(T,tReste2):0});
      if(T<re){
        if(T>=tMoitie1){ fractionE(c,1,2,440,190,72,{coul:CF,z:zoom(T,tMoitie1,.4)}); if(T>=tFermiere1) etiquetteME(c,'la fermière',650,190,50,{z:zoom(T,tFermiere1,.45),coul:ORANGE}); }
        if(T>=tQuart1){ fractionE(c,1,4,440,360,72,{coul:CJ,z:zoom(T,tQuart1,.4)}); if(T>=tJardinier1) etiquetteME(c,'le jardinier',650,360,50,{z:zoom(T,tJardinier1,.45),coul:BLEU}); }
        if(T>=tQuelle1&&!en4) etiquetteME(c,`il reste${NBSP}?`,560,540,56,{z:zoom(T,tQuelle1,.45),coul:ROSE,lueur:1});
        if(en4&&T>=tDeux1){ fractionE(c,1,2,470,540,64,{coul:CF}); ecrire(c,'=',560,540,64,B); fractionE(c,2,4,650,540,64,{coul:CF,z:zoom(T,tQuarts1,.4)}); }
        if(en4&&T>=tQuatre1&&T<tDeux1) etiquetteME(c,'en 4 parts égales',620,540,52,{z:zoom(T,tQuatre1,.45),coul:VERT});
      } else {
        /* 02 : 2/4 + 1/4 = 3/4 partis ; 4/4 − 3/4 = 1/4 reste */
        if(T>=tDeux2) fractionE(c,2,4,440,220,72,{coul:CF,z:zoom(T,tDeux2,.4)});
        if(T>=tPlus2) ecrire(c,'+',525,220,72,B);
        if(T>=tUn2) fractionE(c,1,4,605,220,72,{coul:CJ,z:zoom(T,tUn2,.4)});
        if(T>=tTrois2){ ecrire(c,'=',690,220,72,B); fractionE(c,3,4,775,220,72,{coul:B,z:zoom(T,tTrois2,.4)}); }
        if(T>=tPartis2) etiquetteME(c,'partis',930,220,50,{z:zoom(T,tPartis2,.45),coul:ORANGE});
        if(T>=tQuatre2) fractionE(c,4,4,440,470,72,{coul:B,z:zoom(T,tQuatre2,.4)});
        if(T>=tMoins2) ecrire(c,'−',525,470,72,B);
        if(T>=tTrois2b) fractionE(c,3,4,605,470,72,{coul:B,z:zoom(T,tTrois2b,.4)});
        if(T>=tReste2){ ecrire(c,'=',690,470,72,B); }
        if(T>=tUn2b) fractionE(c,1,4,775,470,72,{coul:OK,z:zoom(T,tUn2b,.4),lueur:1});
        if(T>=tQuart2b) etiquetteME(c,'reste',930,470,50,{z:zoom(T,tQuart2b,.45),coul:VERT,lueur:1});
      }
      tab.maj(); return; }
    /* l'accroche : la boutique, Joachim, ses sacs */
    boutiqueFc39PE(c);
    joachimFc39PE(c,860,720,.95);
    if(T>=tSacs0) [[600,'#ffd43b'],[700,'#a9e34b']].forEach(([x,col],k)=>sacFc39PE(c,x,700,90,150,1,{coulPart:()=>col,z:zoom(T,tSacs0+k*.15,.4)}));
    if(T>=tJoachim0) etiquetteME(c,'Joachim',230,640,62,{z:zoom(T,tJoachim0,.45),coul:BLEU});
    if(T>=tGrainetier0) etiquetteME(c,'grainetier',650,70,58,{z:zoom(T,tGrainetier0,.45),coul:ORANGE});
    if(T>=tDefis0) etiquetteME(c,'défis de fractions',650,170,50,{z:zoom(T,tDefis0,.45),coul:VERT});
    tab.maj();
  }
  /* Q1 : un sac de 12 kg, on en vend 1/3 ; réponse : 3 parts égales de 4 kg ; 12 ÷ 3 = 4 ; le 3 du bas = le partage */
  function question1(c,T){ const enR=T>=r1, x=115, yb=650, SW=220, SH=450;
    if(T>=tJoachimQ||enR) sacFc39PE(c,x,yb,SW,SH,enR&&T>=tPartsR?3:1,{z:enR?1:zoom(T,tJoachimQ,.4),coulPart:i=>enR&&T>=tQuatreR&&i===0?'#ffd43b':null,lueurPart:i=>enR&&T>=tQuatreR&&i===0?1:0});
    if(enR&&T>=tPartsR) for(let p=0;p<3;p++){ const y0=yb-(p+.5)*SH/3; if(T>=tPartsR+p*.2) for(let j=0;j<4;j++) poidsFc39PE(c,x-66+j*44,y0+10,1.1); }
    if(T>=tDouzeQ||enR) etiquetteME(c,'12 kg',x,138,54,{z:enR?1:zoom(T,tDouzeQ,.45),coul:BLEU});
    if(T>=tTiersQ||enR) fractionE(c,1,3,388,190,76,{coulNum:OR,coulDen:BL,z:enR?1:zoom(T,tTiersQ,.4),lueur:enR&&T>=tTroisR3&&T<tReponseR?clign(T,tTroisR3):0});
    if(!enR){ if(T>=tCombienQ) etiquetteME(c,'? kg vendus',388,420,38,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tPartageR&&T<tDouzeR2) etiquetteME(c,'3 parts égales',388,420,32,{z:zoom(T,tPartageR,.45),coul:VERT});
    if(T>=tDouzeR2) ligneFc39PE(c,T,388,430,[['12',tDouzeR2,J],['÷',tDiviseR,B],['3',tTroisR2,BL],['=',tQuatreR,B],['4',tQuatreR,OK]],76,230);
    if(T>=tQuatreR) etiquetteME(c,'4 kg',x+200,yb-75,42,{z:zoom(T,tQuatreR,.45),coul:VERT,lueur:1});
    if(T>=tBasR) etiquetteME(c,'3 : le partage',388,330,32,{z:zoom(T,tBasR,.45),coul:'#1864ab'});
  }
  /* Q2 : deux galettes pareilles, l'une en 3, l'autre en 5 ; la part la plus grosse : 1/3 > 1/5 */
  function question2(c,T){ const enR=T>=r2, Y=320, R=140, X=[45,360];
    [[3,tTroisQ2,'3 apprentis'],[5,tCinqQ2,'5 apprentis']].forEach(([n,t,lib],k)=>{ if(T<tGalettesQ&&!enR) return;
      galetteFc39PE(c,X[k],Y,R,T>=t||enR?n:1,{z:enR?1:zoom(T,tGalettesQ+k*.15,.4),pris:enR&&T>=tGrosseR2?1:0,lueur:enR&&k===0&&T>=tGrosseR2?1:0});
      if(T>=t||enR) etiquetteME(c,lib,X[k],Y+195,38,{z:enR?1:zoom(T,t,.45),coul:k?ORANGE:BLEU}); });
    if(!enR){ if(T>=tGrosseQ2) etiquetteME(c,'la part la plus grosse ?',240,640,40,{z:zoom(T,tGrosseQ2,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tNombreuxR2&&T<tTiersR2) etiquetteME(c,'moins nombreux → plus grosse',240,640,36,{z:zoom(T,tNombreuxR2,.45),coul:VERT});
    if(T>=tTiersR2) fractionE(c,1,3,150,640,60,{coul:OK,z:zoom(T,tTiersR2,.4)});
    if(T>=tGrandR2) ecrire(c,'>',245,640,64*zz(T,tGrandR2),J);
    if(T>=tCinquiemeR2) fractionE(c,1,5,340,640,60,{coul:B,z:zoom(T,tCinquiemeR2,.4)});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Joachim vend un tiers'),qa('d\'un sac de douze kilos.'),qa('Combien de kilos'),qa(`vend-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Deux galettes pareilles :'),qb("l'une est partagée entre"),qb("trois apprentis, l'autre"),qb('entre cinq. Où la part'),qb(`est-elle la plus grosse${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`3${NBSP}kg`,tqa('A'),tqa('trois')],[`9${NBSP}kg`,tqa('B'),tqa('neuf')],[`4${NBSP}kg`,tqa('C'),tqa('quatre')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('12 ÷ 3 = 4',[tDouzeR2,tDiviseR,tTroisR2,tQuatreR,tQuatreR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['entre 5',tqb('A'),tqb('cinq',2)],['entre 3',tqb('B'),tqb('trois',2)],['pareil',tqb('C'),tqb('pareil')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('moins nombreux, plus grosse part',[tMoinsR2,tNombreuxR2,mr2('plus'),tGrosseR2,mr2('part')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuarts1+.8,'Défis<br>de fractions');
  return { clips,FIN,titre:'Les sacs du grainetier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,df,re,rl,q1,r1,q2,r2,ap,f],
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
