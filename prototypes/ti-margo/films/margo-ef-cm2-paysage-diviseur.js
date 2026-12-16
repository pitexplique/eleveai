/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 02 : « Les petits pains du cantinier »
   (micro entier_diviseur), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-diviseur-paysage.json.
   Enzo range 72 petits pains par plaques de 8 : 9 plaques pleines, 72 ÷ 8 = 9, reste 0 → 8 est un diviseur de 72, et 9 aussi (8 × 9 = 72).
   Par plaques de 7 : 10 plaques pleines et 2 seuls, 72 ÷ 7 = 10, reste 2 → 7 n'est pas un diviseur de 72.
   Q1 : 84 petits pains, plaques toutes pleines : A 8, B 9, C 7 → C (7 × 12 = 84). Q2 : 8 pizzas de 12 parts, 96 parts ; 8 est un diviseur de 96 ;
   quel autre à coup sûr ? A 12, B 104, C 88 → A. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF02P).
   ============================================================ */

/* ENZO, le cantinier : veste et tablier blancs, charlotte blanche ; ≈ 480 px à s = 1 ; roule = les mains roulent la pâte */
function enzoEF02P(c,x,yBas,s=1,{T=0,roule=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-50,-24,48,24,8); c.roundRect(2,-24,48,24,8); c.fill();
  c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,210,28); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-48,-300,96,190,14); c.fill(); c.stroke();
  const d=roule*14*Math.sin(T*7);
  c.strokeStyle='#f1f3f5'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-362); c.lineTo(-30+d,-262); c.stroke(); c.beginPath(); c.moveTo(56,-362); c.lineTo(70-d,-262); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-26+d,-254,14,0,7); c.arc(66-d,-254,14,0,7); c.fill();
  c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,50,28,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-446,5,0,7); c.arc(14,-446,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un PETIT PAIN doré, (x, y) = le centre ; s = 1 → 60 × 36 px */
function painEF02P(c,x,y,s=1,coul='#e8a33d'){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle='#a0611b'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,30,18,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#c47a26'; c.lineWidth=3; for(const dx of [-10,4]){ c.beginPath(); c.moveTo(dx,-10); c.lineTo(dx+8,8); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-10,-8,10,4,-.3,0,7); c.fill(); c.restore(); }
/* Une PLAQUE de cuisson (x, y = coin haut gauche) avec n pains rangés en colonnes × 2 rangées ; vue = nombre de pains posés */
function plaqueEF02P(c,x,y,w,h,n,vue=n,{s=1,lueur=0}={}){ c.save();
  if(lueur>0){ c.fillStyle=`rgba(140,233,154,${.5*lueur})`; c.beginPath(); c.roundRect(x-10,y-10,w+20,h+20,16); c.fill(); }
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x+6,y+6,w-12,h-12,7); c.fill(); c.restore();
  const cols=Math.ceil(n/2), px=w/cols, py=h/2;
  for(let k=0;k<Math.min(n,vue);k++){ const i=k%cols, j=Math.floor(k/cols); painEF02P(c,x+px*(i+.5),y+py*(j+.5),s); } }
/* Une PIZZA en parts égales, (x, y) = le centre */
function pizzaEF02P(c,x,y,r,parts=12){ c.save(); c.fillStyle='#d9480f'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r*.84,0,7); c.fill();
  c.fillStyle='#c92a2a'; for(let k=0;k<parts;k++){ const a=(k+.5)*2*Math.PI/parts; c.beginPath(); c.arc(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.09,0,7); c.fill(); }
  c.strokeStyle='#7a3410'; c.lineWidth=2.5; for(let k=0;k<parts;k++){ const a=k*2*Math.PI/parts; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); c.stroke(); }
  c.restore(); }
/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleEF02P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette réduite pour tenir dans maxW */
function etiquetteEF02P(c,txt,x,y,taille,o={},maxW=580){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.8; c.restore();
  return etiquetteME(c,txt,x,y,taille*Math.min(1,maxW/w),o); }
/* Une ligne de l'ardoise (gauche), réduite si elle dépasse maxW */
function ligneEF02P(c,T,t,txt,x,y,taille,coul,maxW=1060){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  const k=Math.min(zoom(T,t,.2),maxW/w); ecrire(c,txt,x,y,taille*k,coul,'left'); c.restore(); }
/* Un tas de n pains (places fixes, en désordre) dans une ellipse (cx, cy, rx, ry) */
function tasEF02P(n,cx,cy,rx,ry){ const l=[]; for(let k=0;k<n;k++){ const a=Math.sin(k*12.9898+1)*43758.5453, b=Math.sin(k*78.233+2)*12345.678;
  const u=a-Math.floor(a), v=b-Math.floor(b), ang=u*2*Math.PI, rr=Math.sqrt(v); l.push([cx+Math.cos(ang)*rx*rr,cy+Math.sin(ang)*ry*rr]); } return l.sort((p,q)=>p[1]-q[1]); }

FILMS['diviseur']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':14.05,'01-ranger':12.38,'02-diviseur':11.77,'03-reste':10.27,'04-question':18.1,'04b-reponse':13.54,
    '05-question':23.2,'05b-reponse':14.51,'06-appris':11.98,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ranger':1.2,'02-diviseur':1.2,'03-reste':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ra_,di,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tEnzo0=m0('Enzo'), tCant0=m0('cantinier'), tRoule0=m0('roule'), tPains0=m0('pains'), tCuisson0=m0('cuisson'), tPleines0=m0('pleines');
  const m1=(w,k=1)=>mot('01-ranger',w,k), t72=m1('soixante-douze'), tPar1=m1('Par'), tNeuf1=m1('neuf'), tPleines1=m1('pleines'), tRien1=m1('rien'), t72b=m1('Soixante-douze'),
    tDiv1=m1('divisé'), tHuit1=m1('huit',2), tNeuf1b=m1('neuf',2), tReste1=m1('reste',2), tZero1=m1('zéro');
  const m2=(w,k=1)=>mot('02-diviseur',w,k), tHuit2=m2('Huit'), tDivis2=m2('diviseur'), t722=m2('soixante-douze'), tComme2=m2('comme'), tHuit2b=m2('huit',2), tFois2=m2('fois'),
    tNeuf2=m2('neuf'), t722b=m2('soixante-douze',2), tNeuf2b=m2('neuf',2), tQuot2=m2('quotient');
  const m3=(w,k=1)=>mot('03-reste',w,k), tSept3=m3('sept'), tDix3=m3('Dix'), tPleines3=m3('pleines'), tDeux3=m3('deux'), tReste3=m3('reste'), tSept3b=m3('sept',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), t84Q=mq1('quatre-vingt-quatre'), tPleinesQ=mq1('pleines');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tSept1=mr1('Sept'), tFois1=mr1('fois'), tDouze1=mr1('douze'), t841=mr1('quatre-vingt-quatre'), tDouze1b=mr1('douze',2),
    tPlaques1=mr1('plaques'), tDe1=mr1('de'), tSept1b=mr1('sept',2), tPleines1r=mr1('pleines'), tParH=mr1('Par'), tQuatre1=mr1('quatre'), tParN=mr1('Par',2), tTrois1=mr1('trois');
  const mq2=(w,k=1)=>mot('05-question',w,k), tHuitQ=mq2('huit'), tDouzeQ=mq2('douze'), t96Q=mq2('quatre-vingt-seize'), tHuitQ2=mq2('Huit'), tQuelQ=mq2('Quel');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tHuit2r=mr2('Huit'), tFois2r=mr2('fois'), tDouze2=mr2('douze'), t962=mr2('quatre-vingt-seize'), tDouze2b=mr2('douze',2),
    tAussi2=mr2('aussi'), tCent2=mr2('Cent'), tPlusG=mr2('plus'), t962b=mr2('quatre-vingt-seize',2), t88=mr2('quatre-vingt-huit'), tReste2=mr2('reste'), tHuit2c=mr2('huit',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tTombeA=mA('tombe'), tResteA=mA('reste'), tZeroA=mA('zéro'), tQuotA=mA('quotient'), tHuitA=mA('huit'), tFoisA=mA('fois'), tNeufA=mA('neuf'), t72A=mA('soixante-douze');
  const finTitre=tEnzo0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const tas72=tasEF02P(72,540,420,420,170), tas84=tasEF02P(84,215,370,235,120);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneEF02P(c,T,tTombeA,'1. la division tombe juste : reste 0',40,150,54,CRAIE.jaune);
      ligneEF02P(c,T,tResteA,'72 ÷ 8 = 9, reste 0',110,270,58,CRAIE.blanc);
      ligneEF02P(c,T,tZeroA,'→ 8 est un diviseur de 72',110,370,54,CRAIE.ok);
      ligneEF02P(c,T,tQuotA,'2. le quotient aussi :',40,500,54,CRAIE.jaune);
      if(T>=tHuitA) formuleEF02P(c,T,[[tHuitA,'8'],[tFoisA,' × '],[tNeufA,'9'],[t72A,' = 72 : 9 aussi']],560,610,60,{coul:VERT});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 8 pizzas de 12 parts, 96 parts ; réponse : 12 aussi */
      ardoise(c); const rep=T>=r2;
      for(let k=0;k<8;k++) pizzaEF02P(c,k%4*130,300+Math.floor(k/4)*130,56,12);
      if(!rep){ formuleEF02P(c,T,[[tHuitQ,'8 pizzas'],[tDouzeQ,' × 12 parts']],215,80,46,{coul:ORANGE,maxW:580});
        if(T>=t96Q) etiquetteME(c,'= 96 parts',215,170,46,{z:zoom(T,t96Q,.45),coul:BLEU});
        if(T>=tHuitQ2) formuleEF02P(c,T,[[tHuitQ2,'96 ÷ 8 = 12, '],[tHuitQ2,'reste 0',VERT]],215,560,46,{maxW:580});
        if(T>=tQuelQ) etiquetteEF02P(c,`quel autre nombre${NBSP}?`,215,650,46,{z:zoom(T,tQuelQ,.45),coul:ROSE,lueur:1}); }
      else { formuleEF02P(c,T,[[tHuit2r,'8'],[tFois2r,' × '],[tDouze2,'12'],[t962,' = 96']],215,75,54,{maxW:580});
        if(T>=tDouze2b) formuleEF02P(c,T,[[tDouze2b,'96 ÷ 12 = 8, '],[tDouze2b,'reste 0',VERT]],215,175,48,{maxW:580,lueur:T<tCent2?1:0});
        if(T>=tCent2) formuleEF02P(c,T,[[tCent2,'✗ B : 104 > 96']],215,560,44,{coul:ROUGE,maxW:580});
        if(T>=t88) formuleEF02P(c,T,[[t88,'✗ C : 96 ÷ 88 = 1, '],[tReste2,'reste 8',ROUGE]],215,645,42,{maxW:580}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 84 petits pains ; réponse : 12 plaques de 7 */
      ardoise(c); const rep=T>=r1;
      if(!rep){ if(T>=t84Q) tas84.forEach(p=>painEF02P(c,p[0],p[1],.62));
        if(T>=t84Q) etiquetteME(c,'84 petits pains',215,100,52,{z:zoom(T,t84Q,.45),coul:BLEU});
        if(T>=tPleinesQ) etiquetteEF02P(c,`plaques toutes pleines${NBSP}?`,215,610,46,{z:zoom(T,tPleinesQ,.45),coul:ROSE,lueur:1}); }
      else { const n=Math.round(84*entreE(T,tSept1,tPleines1r));
        for(let k=0;k<12;k++) plaqueEF02P(c,-60+(k%3)*175,140+Math.floor(k/3)*80,160,64,7,Math.max(0,Math.min(7,n-k*7)),{s:.5,lueur:T>=tPleines1r&&T<tParH?1:0});
        formuleEF02P(c,T,[[tSept1,'7'],[tFois1,' × '],[tDouze1,'12'],[t841,' = 84']],215,70,56,{maxW:580});
        if(T>=tParH) formuleEF02P(c,T,[[tParH,'✗ A : 84 ÷ 8 = 10, '],[tQuatre1,'reste 4',ROUGE]],215,560,42,{maxW:580});
        if(T>=tParN) formuleEF02P(c,T,[[tParN,'✗ B : 84 ÷ 9 = 9, '],[tTrois1,'reste 3',ROUGE]],215,642,42,{maxW:580}); }
      tab.maj(); return; }

    if(T>=re){ /* 03 : par plaques de 7 : 10 pleines, 2 seuls */
      ardoise(c); const n=Math.round(70*entreE(T,re+.3,tPleines3));
      for(let k=0;k<10;k++) plaqueEF02P(c,-60+(k%5)*235,180+Math.floor(k/5)*150,210,120,7,Math.max(0,Math.min(7,n-k*7)),{s:.66});
      if(T>=tDeux3){ painEF02P(c,960,575,.9); painEF02P(c,1050,575,.9); cercle(c,1005,575,90,CRAIE.faux,zoom(T,tDeux3,.4)); }
      if(T<tReste3){ if(T>=tSept3) etiquetteME(c,'par plaques de 7',540,80,58,{z:zoom(T,tSept3,.45),coul:ORANGE}); }
      else formuleEF02P(c,T,[[tReste3,'72 ÷ 7 = 10, '],[tReste3,'reste 2',ROUGE]],540,80,64);
      if(T>=tSept3b) etiquetteME(c,'7 n\'est pas un diviseur de 72',400,655,50,{z:zoom(T,tSept3b,.45),coul:ROUGE});
      tab.maj(); return; }

    if(T>=di){ /* 02 : 8 est un diviseur de 72, et 9 aussi */
      ardoise(c);
      formuleEF02P(c,T,[[di,'72 ÷ 8 = '],[di,'9',T>=tQuot2?'#e8590c':'#212529'],[di,', reste 0']],400,110,60,{lueur:T>=tQuot2?1:0});
      if(T>=tQuot2) etiquetteME(c,'9 : le quotient',920,110,50,{z:zoom(T,tQuot2,.45),coul:'#e8590c'});
      ligneEF02P(c,T,tHuit2,'8 est un diviseur de 72',150,270,70,CRAIE.jaune);
      if(T>=tHuit2b) formuleEF02P(c,T,[[tHuit2b,'8'],[tFois2,' × '],[tNeuf2,'9'],[t722b,' = 72']],540,420,90);
      if(T>=tNeuf2b) etiquetteME(c,'9 aussi',540,590,70,{z:zoom(T,tNeuf2b,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=ra_){ /* 01 : 72 petits pains rangés par plaques de 8 : 9 plaques pleines */
      ardoise(c); const n=Math.round(72*entreE(T,tPar1,tPleines1));
      if(T>=tPar1) for(let k=0;k<9;k++) plaqueEF02P(c,-60+(k%3)*365,170+Math.floor(k/3)*160,330,140,8,Math.max(0,Math.min(8,n-k*8)),{s:.9,lueur:T>=tPleines1&&T<t72b?1:0});
      tas72.slice(n).forEach(p=>painEF02P(c,p[0],p[1],.75));
      if(T<t72b){ if(T>=t72) etiquetteME(c,'72 petits pains',540,80,58,{z:zoom(T,t72,.45),coul:BLEU}); }
      else formuleEF02P(c,T,[[t72b,'72'],[tDiv1,' ÷ '],[tHuit1,'8'],[tNeuf1b,' = 9, '],[tReste1,'reste '+(T>=tZero1?'0':''),VERT]],540,80,66,{lueur:T>=tZero1?1:0});
      tab.maj(); return; }

    /* l'accroche : la cuisine de la cantine ; Enzo roule la pâte en petits pains ; des plaques vides empilées */
    c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.strokeStyle='#d0ebff'; c.lineWidth=3;
    for(let x=-120;x<1180;x+=60){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,470); c.stroke(); } for(let y=0;y<470;y+=60){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
    c.fillStyle='#adb5bd'; c.fillRect(-120,470,1300,40); c.fillStyle='#868e96'; c.fillRect(-120,510,1300,210);
    for(let k=0;k<5;k++){ c.fillStyle='#495057'; c.beginPath(); c.roundRect(880,450-k*18,220,16,5); c.fill(); }
    c.fillStyle='#f3d9a4'; c.beginPath(); c.ellipse(420,452,70,22,0,0,7); c.fill();
    for(let k=0;k<Math.min(5,Math.max(0,Math.floor((T-tRoule0)*1.2)));k++) painEF02P(c,540+k*68,450,.8);
    enzoEF02P(c,250,690,1,{T,roule:T>=tRoule0?1:0});
    if(T>=tEnzo0) etiquetteME(c,'Enzo',250,110,56,{z:zoom(T,tEnzo0,.45),coul:BLEU});
    if(T>=tCant0) etiquetteME(c,'cantinier',560,110,52,{z:zoom(T,tCant0,.45),coul:VERT});
    if(T>=tPains0) etiquetteME(c,'petits pains',672,522,46,{z:zoom(T,tPains0,.45),coul:ORANGE});
    if(T>=tCuisson0) etiquetteME(c,'plaques de cuisson',870,318,42,{z:zoom(T,tCuisson0,.45),coul:'#495057'});
    if(T>=tPleines0) etiquetteME(c,'toutes pleines',870,212,46,{z:zoom(T,tPleines0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Avec'); const phrase1=[qa('Avec quelles plaques'),qa(`seront-elles toutes pleines${NBSP}?`),qa('Des plaques de…')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb('Quel autre nombre'),qb(`en est un, à coup sûr${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['9',tqa('B'),tqa('neuf')],['7',tqa('C'),tqa('sept')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[phraseE('7 × 12 = 84',[tSept1,tFois1,tDouze1,t841,t841]),phraseE('12 plaques de 7',[tDouze1b,tPlaques1,tDe1,tSept1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['12',tqb('A',3),tqb('douze',2)],['104',tqb('B'),tqb('quatre')],['88',tqb('C'),tqb('quatre-vingt-huit')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[phraseE('8 × 12 = 96',[tHuit2r,tFois2r,tDouze2,t962,t962]),phraseE('12 aussi',[tDouze2b,tAussi2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-ranger')-.3,'Est-ce un<br>diviseur&nbsp;?');
  return { clips,FIN,titre:'Les petits pains du cantinier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ra_,di,re,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tNeuf2b&&T<re)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
