/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 09 : « Les bandes de la tresseuse » (micro ce1_longueur_defi), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-defi-paysage.json.
   Marie tresse des paniers en feuilles de vacoa (la seule touche réunionnaise du lot, discrète).
   Une bande de 1 m coupée en morceaux de 25 cm : 1 m = 100 cm ; 25, 50, 75, 100 : quatre morceaux.
   Questions : 1 m moins 30 cm → C (70 cm) ; 60 cm et 40 cm bout à bout → A (1 m).
   ⚠ « bout à bout » : le « à » se normalise en « a » : le choix A de la question 2 est le 2e « A ».
   Les bandes sont à la bonne proportion (1 m = 900 px dans l'explication, 440 px dans les questions, à x < 480). Ceinture blanche.
   ============================================================ */

const VACOA_LM9='#d8c38a', VACOA_B_LM9='#8f7a3a';
/* Marie, la tresseuse, ASSISE sur un tabouret, un panier sur les genoux ; (x, yBas) = le bas du tabouret */
function tresseuseLm9PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#a0673a';
  /* le tabouret */
  c.fillStyle='#8a5a2b'; c.fillRect(-50,-110,100,18); c.fillRect(-44,-92,14,92); c.fillRect(30,-92,14,92);
  /* les jambes : cuisses vers l'avant, mollets vers le bas */
  c.fillStyle='#5f3dc4'; c.beginPath(); c.roundRect(-30,-150,110,40,14); c.fill();
  c.fillStyle=PEAU; c.fillRect(56,-118,24,112); c.fillStyle='#212529'; c.beginPath(); c.roundRect(52,-16,44,16,6); c.fill();
  /* le buste */
  c.fillStyle='#20c997'; c.strokeStyle='#087f5b'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-290,80,150,16); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; for(const [dx,dy] of [[-18,-250],[14,-220],[-10,-185],[20,-170]]){ c.beginPath(); c.arc(dx,dy,6,0,7); c.fill(); }
  /* les bras qui tressent (ils bougent un peu) */
  const b=Math.sin(T*5)*6; c.strokeStyle='#20c997'; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-32,-270); c.lineTo(20,-190+b); c.stroke(); c.beginPath(); c.moveTo(32,-270); c.lineTo(78,-195-b); c.stroke(); c.lineCap='butt';
  /* le panier tressé sur les genoux */
  c.fillStyle=VACOA_LM9; c.strokeStyle=VACOA_B_LM9; c.lineWidth=4; c.beginPath(); c.moveTo(0,-205); c.lineTo(110,-205); c.lineTo(96,-150); c.lineTo(14,-150); c.closePath(); c.fill(); c.stroke();
  c.lineWidth=2; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(4+k*2,-205+k*14); c.lineTo(106-k*2,-205+k*14); c.stroke(); }
  for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(k*18,-205); c.lineTo(8+k*16,-150); c.stroke(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(20,-190+b,10,0,7); c.arc(78,-195-b,10,0,7); c.fill();
  /* la tête, les cheveux tressés */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-325,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-335,37,Math.PI*1.03,Math.PI*1.97); c.closePath(); c.fill();
  for(let k=0;k<4;k++){ c.beginPath(); c.arc(-34,-318+k*16,8,0,7); c.fill(); }
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-323,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.arc(0,-311,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une bande de feuille de vacoa : (x0, y) = le bord gauche au milieu, L = longueur ; coul / lueur / z */
function bandeLm9PE(c,x0,y,L,h=80,{coul=VACOA_LM9,bord=VACOA_B_LM9,lueur=0,z=1}={}){ if(z<=0||L<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x0-12,y-h/2-12,L+24,h+24,14); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y-h/2,L,h,6); c.fill(); c.stroke();
  c.strokeStyle='rgba(143,122,58,.45)'; c.lineWidth=2; for(const v of [-.22,0,.22]){ c.beginPath(); c.moveTo(x0+8,y+v*h); c.lineTo(x0+L-8,y+v*h); c.stroke(); }
  c.restore(); }
/* Des ciseaux ouverts : (x, y) = le point de coupe */
function ciseauxLm9PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#868e96'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(-20,-70); c.moveTo(0,0); c.lineTo(20,-70); c.stroke(); c.lineCap='butt';
  c.strokeStyle='#e03131'; c.lineWidth=8; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-98,20,0,7); c.stroke(); } c.restore(); }
/* Une ligne de calcul : items = [[texte, t, coul]] posés à la suite à partir de x0 (centrée si centre) */
/* Une accolade au-dessus d'une bande, de xa à xb (ses bouts descendent, sa pointe monte au milieu) */
function accoladeLm9PE(c,xa,xb,y,coul,h=20){ const xm=(xa+xb)/2; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xa,y+h); c.quadraticCurveTo(xa,y,xa+h,y); c.lineTo(xm-h,y); c.quadraticCurveTo(xm,y,xm,y-h); c.quadraticCurveTo(xm,y,xm+h,y); c.lineTo(xb-h,y); c.quadraticCurveTo(xb,y,xb,y+h); c.stroke(); c.lineCap='butt'; }
function ligneLm9PE(c,T,items,x,y,taille,{centre=true,coul='#212529'}={}){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=items.map(([s])=>c.measureText(s).width), gap=taille*.3, tot=ws.reduce((a,b)=>a+b,0)+gap*(items.length-1); let xx=centre?x-tot/2:x;
  items.forEach(([s,t,co],k)=>{ if(T>=t){ const z=zoom(T,t,.4); ecrire(c,s,xx+ws[k]/2,y,taille*z,co||coul); } xx+=ws[k]+gap; }); }

FILMS['defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.975,'01-defi':8.045,'02-calcul':8.52,'03-astuce':6.22,'04-question':18.305,'04b-reponse':7.965,
    '05-question':17.805,'05b-reponse':8.575,'06-appris':6.305,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.2,'02-calcul':1.2,'03-astuce':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,ca,as,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau, au-dessus de son cadre */
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} html.lmDefiQ2 #carte .q{font-size:45px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMarie0=m0('Marie'), tPaniers0=m0('paniers'), tFeuilles0=m0('feuilles'), tDefi0=m0('défi');
  const m1=(w,n=1)=>mot('01-defi',w,n), tBande1=m1('bande'), tMetre1=m1('mètre'), tCoupe1=m1('coupe'), tVingt1=m1('vingt-cinq'), tCombien1=m1('Combien');
  const m2=(w,n=1)=>mot('02-calcul',w,n), tUn2=m2('Un'), tCent2=m2('cent'), tV2=m2('Vingt-cinq'), tC2=m2('cinquante'), tS2=m2('soixante-quinze'), tCent2b=m2('cent',2), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-astuce',w,n), tMetres3=m3('mètres'), tCm3=m3('centimètres'), tCalc3=m3('calcule');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTrenteQ1=mq1('trente'), tBandeQ1=mq1('bande'), tMetreQ1=mq1('mètre'), tResteQ1=mq1('reste-t-il');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tUn1r=mr1('Un'), tCent1r=mr1('cent'), tCent1rb=mr1('Cent',2), tMoins1r=mr1('moins'), tTrente1r=mr1('trente'), tSoix1r=mr1('soixante-dix');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBoutQ2=mq2('bout'), tSoixQ2=mq2('soixante'), tQuarQ2=mq2('quarante'), tToutQ2=mq2('tout');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSoix2r=mr2('Soixante'), tPlus2r=mr2('plus'), tQuar2r=mr2('quarante'), tCent2r=mr2('cent'), tCent2rb=mr2('cent',2), tCest2r=mr2('c\'est'), tUn2r=mr2('un'), tMetre2r=mr2('mètre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tUniteA=mA('unité'), tMemeA=mA('même'), tCalcA=mA('calcule');
  const finTitre=tMarie0-.08;

  const ORANGE='#e67700', VERT='#2b8a3e', BLEU='#1c7ed6';
  const fond=c=>{ c.fillStyle='#fff9db'; c.fillRect(-170,-40,1396,800); c.fillStyle='#e9c8a0'; c.fillRect(-170,640,1396,120); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneLm9PE(c,T,[[`1${NBSP}m`,ap+.1,CRAIE.jaune],['=',ap+.1,CRAIE.blanc],[`100${NBSP}cm`,ap+.1,CRAIE.jaune]],528,250,96);
      if(T>=tMemeA) ecrire(c,'tout dans la même unité,',528,420,70*zoom(T,tMemeA,.4),CRAIE.blanc);
      if(T>=tCalcA) ecrire(c,'puis je calcule',528,540,70*zoom(T,tCalcA,.4),'#8ce99a');
      tab.maj(); return; }

    fond(c); const U=5, X0=-30; /* questions : 1 cm = 5 px, 1 m = 500 px, de x -30 à 470 (loin de la carte) */
    if(T>=q2){ /* question 2 : 60 cm et 40 cm bout à bout */
      const enR=T>=r2, y=300;
      if(T>=tSoixQ2-.2){ bandeLm9PE(c,X0,y,60*U,120,{z:zoom(T,tSoixQ2-.2,.45)}); etiquetteME(c,`60${NBSP}cm`,X0+30*U,y+113,56,{z:zoom(T,tSoixQ2,.45),coul:BLEU}); }
      if(T>=tQuarQ2-.2){ bandeLm9PE(c,X0+60*U,y,40*U,120,{coul:'#c0d88a',z:zoom(T,tQuarQ2-.2,.45)}); etiquetteME(c,`40${NBSP}cm`,X0+80*U,y+113,56,{z:zoom(T,tQuarQ2,.45),coul:VERT}); }
      if(T>=tToutQ2||enR){ const ya=170; c.strokeStyle=ORANGE; c.lineWidth=7; c.beginPath(); c.moveTo(X0,ya); c.lineTo(X0+100*U,ya); c.stroke();
        c.fillStyle=ORANGE; for(const [xx,sg] of [[X0,1],[X0+100*U,-1]]){ c.beginPath(); c.moveTo(xx,ya); c.lineTo(xx+sg*26,ya-16); c.lineTo(xx+sg*26,ya+16); c.closePath(); c.fill(); }
        if(!enR) rondNombreE(c,'?',X0+50*U,95,52,{z:zoom(T,tToutQ2,.5),coul:ORANGE});
        else if(T>=tCent2r) etiquetteME(c,T>=tUn2r?`1${NBSP}m`:`100${NBSP}cm`,X0+50*U,95,54,{z:zoom(T,T>=tUn2r?tUn2r:tCent2r,.45),coul:ORANGE,lueur:T>=tMetre2r?1:0}); }
      if(enR){ ligneLm9PE(c,T,[['60',tSoix2r,BLEU],['+',tPlus2r],['40',tQuar2r,VERT],['=',tCent2r],['100',tCent2r,ORANGE]],X0+50*U,515,64);
        ligneLm9PE(c,T,[[`100${NBSP}cm`,tCent2rb,ORANGE],['=',tCest2r],[`1${NBSP}m`,tUn2r,ORANGE]],X0+50*U,610,64); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : une bande de 1 m, Marie en coupe 30 cm */
      const enR=T>=r1, y=300;
      if(T>=tBandeQ1-.2){ const ec=T>=tTrenteQ1?24*entreE(T,tBandeQ1,tBandeQ1+.5):0;
        bandeLm9PE(c,X0,y,30*U,120,{coul:'#ffd8a8',bord:'#d9480f',z:zoom(T,tBandeQ1-.2,.45)});
        bandeLm9PE(c,X0+30*U+ec,y,70*U-ec,120,{z:zoom(T,tBandeQ1-.2,.45),lueur:enR&&T>=tSoix1r?1:0});
        if(T>=tTrenteQ1) etiquetteME(c,`30${NBSP}cm`,X0+15*U,y+128,56,{coul:'#d9480f'});   /* 2e relecture : 15 px plus bas, détaché du morceau coupé */
        if(T>=tMetreQ1){ accoladeLm9PE(c,X0,X0+100*U,206,ORANGE); if(!enR) etiquetteME(c,`1${NBSP}m`,X0+50*U,140,54,{z:zoom(T,tMetreQ1,.45),coul:ORANGE}); }
        if(T>=tResteQ1&&!enR) rondNombreE(c,'?',X0+65*U+12,y,54,{z:zoom(T,tResteQ1,.5),coul:ORANGE});
        if(enR&&T>=tSoix1r) etiquetteME(c,`70${NBSP}cm`,X0+65*U+12,y,56,{z:zoom(T,tSoix1r,.45),coul:VERT,fond:'#ffffff'}); }
      if(enR){ ligneLm9PE(c,T,[[`1${NBSP}m`,tUn1r,ORANGE],['=',tCent1r],[`100${NBSP}cm`,tCent1r,ORANGE]],X0+50*U,128,62);
        ligneLm9PE(c,T,[['100',tCent1rb],['−',tMoins1r],['30',tTrente1r,'#d9480f'],['=',tSoix1r],['70',tSoix1r,VERT]],X0+50*U,532,72); }
      tab.maj(); return; }

    const L=900, BX=78, BY=330; /* l'explication : 1 m = 900 px */
    if(T>=as){ /* l'astuce : les mètres en centimètres */
      ligneLm9PE(c,T,[[`1${NBSP}m`,as+.1,ORANGE],['=',as+.1],[`100${NBSP}cm`,as+.1,ORANGE]],528,300,120);
      if(T>=tCalc3) ecrire(c,'puis je calcule',528,500,70*zoom(T,tCalc3,.4),VERT);
      tab.maj(); return; }

    if(T>=de){ /* une bande d'un mètre coupée en morceaux de 25 cm */
      const enC=T>=ca;
      if(!enC){ bandeLm9PE(c,BX,BY,L,100,{z:zoom(T,de,.45)});
        if(T>=tMetre1) etiquetteME(c,`1${NBSP}m`,528,190,64,{z:zoom(T,tMetre1,.45),coul:ORANGE});
        if(T>=tCoupe1) ciseauxLm9PE(c,BX+L/4,BY+70,1.2);
        if(T>=tVingt1){ bandeLm9PE(c,BX,BY+200,L/4,104,{coul:'#ffd8a8',bord:'#d9480f',z:zoom(T,tVingt1,.45)}); etiquetteME(c,`25${NBSP}cm`,BX+L/8,BY+200,56,{z:zoom(T,tVingt1,.45),coul:'#d9480f'}); }
        if(T>=tCombien1) rondNombreE(c,'?',700,BY+200,56,{z:zoom(T,tCombien1,.5),coul:ORANGE}); }
      else { /* 1 m = 100 cm ; 25, 50, 75, 100 : quatre morceaux */
        ligneLm9PE(c,T,[[`1${NBSP}m`,tUn2,ORANGE],['=',tCent2],[`100${NBSP}cm`,tCent2,ORANGE]],528,150,76);
        const ts=[tV2,tC2,tS2,tCent2b], vals=['25','50','75','100'];
        for(let k=0;k<4;k++){ const on=T>=ts[k];
          bandeLm9PE(c,BX+k*L/4+k*4-6,BY,L/4-4,100,{coul:on?(k%2?'#ffd8a8':'#ffe8cc'):VACOA_LM9,bord:on?'#d9480f':VACOA_B_LM9,lueur:on&&T<(ts[k+1]||tQuatre2)?1:0});
          if(on) ecrire(c,vals[k],BX+(k+1)*L/4,BY+110,60*zoom(T,ts[k],.4),'#d9480f'); }
        if(T>=tQuatre2) etiquetteME(c,'4 morceaux',528,BY+240,66,{z:zoom(T,tQuatre2,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'atelier lumineux de Marie : elle tresse un panier, les bandes de vacoa séchées à côté */
    c.fillStyle='#fff9db'; c.fillRect(-170,-40,1396,800); c.fillStyle='#ffe066'; c.beginPath(); c.arc(980,90,50,0,7); c.fill();
    c.fillStyle='#e9c8a0'; c.fillRect(-170,640,1396,120);
    tresseuseLm9PE(c,180,700,1.85,{T});
    if(T>=tFeuilles0-.3){ const z=zoom(T,tFeuilles0-.3,.45); for(let k=0;k<5;k++) bandeLm9PE(c,520+k*8,360+k*58,470-k*20,44,{z}); }
    if(T>=tPaniers0) for(const [x,w] of [[620,150],[820,120]]){ const y=640; c.fillStyle=VACOA_LM9; c.strokeStyle=VACOA_B_LM9; c.lineWidth=4;
      c.beginPath(); c.moveTo(x-w/2,y-w*.7); c.lineTo(x+w/2,y-w*.7); c.lineTo(x+w*.4,y); c.lineTo(x-w*.4,y); c.closePath(); c.fill(); c.stroke(); }
    if(T>=tDefi0) rondNombreE(c,'?',780,180,60,{z:zoom(T,tDefi0,.5),coul:ORANGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Marie coupe'),qa('trente centimètres'),qa('dans une bande'),qa('d\'un mètre.'),qa('Combien reste-t-il\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Marie met bout à bout'),qb('deux bandes\u00a0:'),qb('soixante centimètres'),qb('et quarante'),qb('centimètres.'),qb('Quelle longueur'),qb('en tout\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse A\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`30${NBSP}cm`,tqa('A'),tqa('trente',2)],[`130${NBSP}cm`,tqa('B'),tqa('cent')],[`70${NBSP}cm`,tqa('C'),tqa('soixante-dix')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C\u00a0!']],
      reponse:[ra('Un mètre, c\'est'),ra('cent centimètres.'),ra('Cent moins trente,'),ra('soixante-dix.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`1${NBSP}m`,tqb('A',2),tqb('un')],[`2${NBSP}m`,tqb('B'),tqb('deux',2)],[`20${NBSP}cm`,tqb('C'),tqb('vingt')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A\u00a0!']],
      reponse:[rb('Soixante plus'),rb('quarante,'),rb('cent centimètres.'),rb('Et cent centimètres,'),rb('c\'est un mètre\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,4,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-calcul')-.3,'1'+NBSP+'m =<br>100'+NBSP+'cm');
  return { clips,FIN,titre:'Les bandes de la tresseuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,ca,as,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 3e relecture : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom');
        /* la question 2 a 7 lignes : interligne un peu serré pour que la carte reste dans l'image */
        if(T>=A['05-question']&&T<A['05b-reponse']) e.style.setProperty('line-height','1.02','important'); else e.style.removeProperty('line-height');
        /* 4e relecture : et texte un peu plus petit (45 px au lieu de 48) : le bas de la carte était à 12 px du bas de l'image */
        document.documentElement.classList.toggle('lmDefiQ2',T>=A['05-question']&&T<A['05b-reponse']); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=ca&&T>=tQuatre2&&T<as)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
