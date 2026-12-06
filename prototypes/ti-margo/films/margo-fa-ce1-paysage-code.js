/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 06 : « Le plan du parqueteur » (micro ce1_angle_droit_code), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-code-paysage.json.
   Bastien, le parqueteur (genouillères, salopette, casquette, crayon de menuisier), pose des lattes de bois ; avant, il dessine le plan de la pièce.
   Le code de l'angle droit = petit carré ROUGE dans le coin (codeFA) ; quand il est là, pas besoin de l'équerre ; un code par angle droit.
   Q1 : que veut dire ce petit carré ? → A un angle droit. Q2 : un triangle rectangle, combien de codes ? A 3, B 0, C 1 → C.
   Dessins communs : figureFA, rectPtsFA, triRectPtsFA, codeFA, equerreFA (margo-dessins-ce1-figures.js). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* La pièce : le mur, la plinthe, le sol (béton à droite, parquet déjà posé à gauche jusqu'à xPose) */
function pieceFa6PE(c,{xPose=380,lueurSol=0}={}){ c.fillStyle='#f4ead8'; c.fillRect(-170,-40,1396,520);
  c.fillStyle='#e8dcc4'; for(let x=-170;x<1226;x+=120) c.fillRect(x,-40,6,520);
  /* la fenêtre */
  c.fillStyle='#d0ebff'; c.fillRect(640,70,250,190); c.strokeStyle='#fff'; c.lineWidth=14; c.strokeRect(640,70,250,190);
  c.beginPath(); c.moveTo(765,70); c.lineTo(765,260); c.stroke();
  c.fillStyle='#fff'; c.fillRect(-170,466,1396,16);
  /* le sol en béton */
  c.fillStyle='#ced4da'; c.fillRect(-170,482,1396,320); c.fillStyle='rgba(134,142,150,.25)'; for(let k=0;k<30;k++){ c.beginPath(); c.arc(400+(k*173)%800,500+(k*67)%140,4,0,7); c.fill(); }
  /* le parquet déjà posé : des lattes en rangs décalés */
  c.save(); c.beginPath(); c.rect(-170,482,xPose+170,320); c.clip();
  for(let r=0;r<8;r++){ const y=482+r*22, dec=(r%3)*70; for(let x=-170-dec;x<xPose;x+=210){ c.fillStyle=(r+Math.floor(x/210))%2?'#d9a066':'#c8894e';
    c.fillRect(x,y,208,20); } }
  c.fillStyle='rgba(90,50,20,.25)'; for(let r=0;r<8;r++) c.fillRect(-170,482+r*22+20,xPose+170,2);
  c.restore();
  if(lueurSol>0){ c.fillStyle=`rgba(255,212,59,${.35*Math.min(1,lueurSol)})`; c.fillRect(-170,482,xPose+170,180); } }
/* La pile de lattes de bois (à plat), le bas en yBas */
function lattesFa6PE(c,x,yBas,w,n,{lueur=0}={}){ if(lueur>0) halo_FA(c,x+w/2,yBas-n*12,w*.62,lueur);
  for(let k=0;k<n;k++){ const y=yBas-(k+1)*24, d=(k%2)*18; c.fillStyle=k%2?'#d9a066':'#e0b07a'; c.fillRect(x+d,y,w,22);
    c.fillStyle='#a5703f'; c.fillRect(x+d+w-12,y,12,22); c.strokeStyle='rgba(90,50,20,.35)'; c.lineWidth=2; c.strokeRect(x+d,y,w,22); } }
/* La planchette (bois) avec sa feuille : (x, y) = coin haut gauche ; la pince en haut */
function planchetteFa6PE(c,x,y,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-22,y-22,w+44,h+44,30); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,18); c.fill();
  c.fillStyle='#c8894e'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.stroke();
  const m=Math.max(10,w*.05); c.fillStyle='#fffdf7'; c.fillRect(x+m,y+m*2,w-2*m,h-m*3);
  c.strokeStyle='rgba(116,192,252,.35)'; c.lineWidth=1.5; for(let gx=x+m+30;gx<x+w-m;gx+=30){ c.beginPath(); c.moveTo(gx,y+m*2); c.lineTo(gx,y+h-m); c.stroke(); }
  for(let gy=y+m*2+30;gy<y+h-m;gy+=30){ c.beginPath(); c.moveTo(x+m,gy); c.lineTo(x+w-m,gy); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x+w/2-w*.14,y-10,w*.28,m*2.2,8); c.fill(); c.fillStyle='#495057'; c.fillRect(x+w/2-w*.06,y-4,w*.12,8); }
/* Le plan de la pièce dessiné sur la feuille : le rectangle bleu, les lattes en traits pâles, la porte (un arc) */
function planPieceFa6PE(c,pts,{u=1}={}){ if(u<=0) return; const [a,,b2]=[pts[0],pts[1],pts[2]];
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='rgba(200,137,78,.45)'; c.lineWidth=3;
  for(let y=a[1]+26;y<b2[1]-8;y+=26){ c.beginPath(); c.moveTo(a[0]+8,y); c.lineTo(b2[0]-8,y); c.stroke(); } c.restore();
  figureFA(c,pts,{coul:null,trait:'#1864ab',lw:9,u,ombre:false}); }
/* Le crayon de menuisier (plat, rouge), la pointe en (x, y) */
function crayonFa6PE(c,x,y,{a=-.8,z=1,s=1}={}){ if(z<=0) return; const k=s*Math.min(1.1,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(0,0); c.lineTo(36,-14); c.lineTo(36,14); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(0,0); c.lineTo(12,-5); c.lineTo(12,5); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.fillRect(36,-14,200,28); c.fillStyle='#c92a2a'; c.fillRect(36,6,200,8); c.restore(); }
/* BASTIEN, le parqueteur, à genoux sur le sol (yBas) : genouillères noires, salopette bleue, tee-shirt jaune, casquette, barbe ;
   il tient la planchette devant lui (main gauche) et dessine (main droite, crayon) */
function bastienFa6PE(c,x,yBas,s=1,{T=0,dessine=0,lueurPlan=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68e5a';
  /* un genou à terre : la jambe gauche agenouillée (genouillère au sol, pied derrière), la droite en avant (genou levé, pied à plat) */
  c.strokeStyle='#1c5f9e'; c.lineWidth=44; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-12,-150); c.lineTo(-12,-32); c.lineTo(-120,-26); c.stroke();
  c.beginPath(); c.moveTo(22,-150); c.lineTo(104,-150); c.lineTo(104,-34); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-166,-58,46,52,10); c.roundRect(88,-34,74,32,12); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-44,-60,64,56,14); c.roundRect(118,-182,30,64,12); c.fill();
  c.fillStyle='#495057'; c.fillRect(-44,-40,64,8); c.fillRect(118,-156,30,8);
  /* le tee-shirt et la salopette */
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-70,-350,140,200,34); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-58,-290,116,150,14); c.fill(); c.fillRect(-60,-180,120,40);
  c.strokeStyle='#1c7ed6'; c.lineWidth=14; c.beginPath(); c.moveTo(-44,-290); c.lineTo(-40,-345); c.moveTo(44,-290); c.lineTo(40,-345); c.stroke();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-30,-262,60,44,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-44,-286,6,0,7); c.arc(44,-286,6,0,7); c.fill();
  /* la planchette, tenue devant, penchée vers nous */
  c.save(); c.translate(-10,-240); c.rotate(-.12); planchetteFa6PE(c,-20,-10,190,140,{lueur:lueurPlan});
  figureFA(c,rectPtsFA(14,32,120,80),{coul:null,trait:'#1864ab',lw:5,ombre:false}); c.restore();
  /* bras gauche (tient la planchette par le bas) */
  c.strokeStyle='#fcc419'; c.lineWidth=28; c.beginPath(); c.moveTo(-58,-330); c.lineTo(-86,-250); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(-86,-250); c.lineTo(-40,-120); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-34,-112,16,0,7); c.fill();
  /* bras droit : la main dessine sur la feuille */
  const dx=dessine?Math.sin(T*9)*10:0, dy=dessine?Math.cos(T*7)*6:0;
  c.strokeStyle='#fcc419'; c.lineWidth=28; c.beginPath(); c.moveTo(58,-330); c.lineTo(96,-268); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(96,-268); c.lineTo(70+dx,-196+dy); c.stroke();
  crayonFa6PE(c,56+dx,-188+dy,{a:-1.1,s:.42});
  c.fillStyle=PEAU; c.beginPath(); c.arc(70+dx,-200+dy,16,0,7); c.fill();
  /* la tête, la barbe, la casquette rouge, le crayon sur l'oreille */
  c.fillStyle=PEAU; c.fillRect(-16,-380,32,36); c.beginPath(); c.arc(0,-420,50,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-408,48,.1*Math.PI,.9*Math.PI); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(0,-404,26,12,0,0,7); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.arc(0,-406,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-428,6,0,7); c.arc(18,-428,6,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-446,50,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-10,-452,82,14,7); c.fill();
  c.save(); c.translate(-50,-438); c.rotate(.5); c.fillStyle='#e03131'; c.fillRect(-4,-30,10,56); c.restore();
  c.restore(); }
/* Le fond calme des explications : le sol en parquet, la planchette posée dessus */
function fondFa6PE(c){ c.fillStyle='#e0b07a'; c.fillRect(-170,-40,1396,800);
  for(let r=0;r<36;r++){ const y=-40+r*24, dec=(r%3)*90; for(let x=-170-dec;x<1226;x+=260){ c.fillStyle=(r+Math.floor(x/260))%2?'#d9a066':'#cf9459'; c.fillRect(x,y,258,22); } } }

FILMS['code']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.145,'01-code':7.75,'02-affirme':5.455,'03-un-par-angle':7.97,'04-question':13.965,'04b-reponse':8.43,
    '05-question':15.085,'05b-reponse':6.2,'06-appris':9.62,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-code':1.2,'02-affirme':1.2,'03-un-par-angle':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cd,af,up,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme au lot 5 et aux épisodes 01, 03, 05) : zone visible ≈ x −10..1040, y 20..640 */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repFa6P #carte .q{margin-bottom:36px;font-size:40px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBastien0=m0('Bastien'), tLattes0=m0('lattes'), tSol0=m0('sol'), tDessine0=m0('dessine'), tPlan0=m0('plan');
  const m1=(w,n=1)=>mot('01-code',w,n), tPetit1=m1('petit'), tCarre1=m1('carré'), tCoin1=m1('coin'), tAngle1=m1('angle'), tDroit1=m1('droit'), tCode1=m1('code'), tLangle1=m1("l'angle");
  const m2=(w,n=1)=>mot('02-affirme',w,n), tVois2=m2('vois'), tCode2=m2('code'), tPas2=m2('pas'), tVerif2=m2('vérifier'), tDit2=m2('dit'), tDroit2=m2('droit');
  const m3=(w,n=1)=>mot('03-un-par-angle',w,n), tUn3=m3('un'), tPar3=m3('par'), tRect3=m3('rectangle'), tQuatre3=m3('quatre'),
    tCompte3=[m3('un',2),m3('deux'),m3('trois'),m3('quatre',2)], tCodes3=m3('codes');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCarreQ1=mq1('carré'), tCoinQ1=mq1('coin');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCarre1r=mr1('carré'), tCode1r=mr1('code'), tAngle1r=mr1('angle'), tPas1r=mr1('pas');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBastienQ2=mq2('Bastien'), tDessineQ2=mq2('dessine'), tRectQ2=mq2('rectangle'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTri2=mr2('triangle'), tUn2=mr2('un',2), tAngle2=mr2('angle'), tUnCode2=mr2('un',3), tCode2r=mr2('code');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPetitA=mA('petit'), tCodeA=mA('code'), tDessineA=mA('dessine'), tQuandA=mA('Quand'), tDroitA=mA('droit',3);
  const finTitre=tBastien0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a';
  /* les explications (01 à 03) : la planchette en grand, de (50, 80) à (640, 610) ; le plan de la pièce dedans */
  const PL=[50,80,590,530], PLAN=rectPtsFA(130,190,430,330), CS=3;   /* le code au coin bas gauche (sommet 3) */
  const coin=(pts,i)=>[pts[i],pts[(i+pts.length-1)%pts.length],pts[(i+1)%pts.length]];
  /* le rectangle du 03 (un couloir) */
  const RECT=rectPtsFA(140,230,410,250);
  /* les questions : la planchette de (30, 170) à (480, 590) */
  const PQ=[20,150,470,470], PLANQ=rectPtsFA(85,250,340,280), CQ=1;   /* le code au coin haut droit (sommet 1) */
  const TRI=triRectPtsFA(100,570,330,290,0);   /* angle droit en bas à gauche */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const icone=(t,y,n=1)=>{ if(T<t) return; const z=zoom(T,t,.4); c.save(); c.translate(70,y+40); c.scale(z,z);
        c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,-80); c.lineTo(0,0); c.lineTo(90,0); c.stroke();
        codeFA(c,[0,0],[0,-80],[90,0],{t:34,lw:5}); c.restore(); };
      icone(tPetitA,250); icone(tDessineA,370); icone(tQuandA,490);
      if(T>=tPetitA) ecrire(c,`petit carré${NBSP}:`,200,250,52*zoom(T,tPetitA,.4),CRAIE.blanc,'left');
      if(T>=tCodeA) ecrire(c,'angle droit',560,250,52*zoom(T,tCodeA,.4),CRAIE.jaune,'left');
      if(T>=tDessineA) ecrire(c,'un code par angle droit',200,370,52*zoom(T,tDessineA,.4),CRAIE.blanc,'left');
      if(T>=tQuandA) ecrire(c,`le code dit${NBSP}:`,200,490,52*zoom(T,tQuandA,.4),CRAIE.blanc,'left');
      if(T>=tDroitA) ecrire(c,`c'est droit`,560,490,52*zoom(T,tDroitA,.4),CRAIE.jaune,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : Bastien dessine un triangle rectangle ; réponse : un seul code, dans le coin droit */
      fondFa6PE(c); planchetteFa6PE(c,...PQ); const enR=T>=r2;
      const u=enR?1:entreE(T,tDessineQ2,tRectQ2+.8);
      figureFA(c,TRI,{coul:'#ffd8a8',trait:'#d9480f',lw:9,u,ombre:false});
      if(!enR&&T<tRectQ2+.8&&T>=tDessineQ2-.4){ const s=u*3, i=Math.min(2,Math.floor(s)), a=TRI[i], b=TRI[(i+1)%3], fr=Math.min(1,s-i);
        crayonFa6PE(c,a[0]+(b[0]-a[0])*fr,a[1]+(b[1]-a[1])*fr,{a:-.9,s:.8,z:zoom(T,tDessineQ2-.4,.35)}); }
      if(!enR){ if(T>=tBastienQ2&&T<tCombienQ2) etiquetteME(c,'Bastien',255,100,52,{z:zoom(T,tBastienQ2,.45),coul:BLEU});
        if(T>=tCombienQ2) rondNombreE(c,'?',405,100,46,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
        tab.maj(); return; }
      const [S,P,Q]=coin(TRI,0);
      if(T>=tUn2) codeFA(c,S,P,Q,{t:62,lw:8,u:entreE(T,tUn2,tUn2+.5),lueur:T>=tUnCode2?1:0});
      if(T>=tUn2) etiquetteME(c,'un seul angle droit',255,90,42,{z:zoom(T,tUn2,.45),coul:ROSE});
      if(T>=tUnCode2) etiquetteME(c,'1 seul code',340,235,46,{z:zoom(T,tUnCode2,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le plan ; un petit carré clignote dans un coin ; réponse : c'est le code */
      fondFa6PE(c); planchetteFa6PE(c,...PQ); planPieceFa6PE(c,PLANQ); const enR=T>=r1;
      const [S,P,Q]=coin(PLANQ,CQ);
      const cl=!enR&&T>=tCarreQ1?.5+.5*Math.sin(T*7):(enR&&T>=tCode1r?1:0);
      codeFA(c,S,P,Q,{t:54,lw:7,lueur:cl});
      if(!enR){ if(T>=tCarreQ1) rondNombreE(c,'?',405,100,46,{z:zoom(T,tCarreQ1,.5),coul:ORANGE}); tab.maj(); return; }
      if(T>=tCode1r&&T<tPas1r) etiquetteME(c,'le code',255,95,56,{z:zoom(T,tCode1r,.45),coul:ROSE});
      if(T>=tAngle1r&&T<tPas1r) etiquetteME(c,'angle droit',255,400,48,{z:zoom(T,tAngle1r,.45),coul:'#2b8a3e'});
      if(T>=tPas1r) etiquetteME(c,'pas une figure à compter',268,95,34,{z:Math.min(1.05,zoom(T,tPas1r,.45)),coul:'#495057'});
      tab.maj(); return; }

    if(T>=up){ /* un code par angle droit : le rectangle, un code dans chaque coin au mot */
      fondFa6PE(c); planchetteFa6PE(c,...PL); const nu={};
      tCompte3.forEach((t,i)=>{ if(T>=t) nu[i]=zoom(T,t,.5); });
      figureFA(c,RECT,{coul:'#b2f2bb',trait:'#2b8a3e',lw:10,numSommets:nu,taille:44,ecart:56,ombre:false});
      tCompte3.forEach((t,i)=>{ if(T>=t-.05){ const [S,P,Q]=coin(RECT,i); codeFA(c,S,P,Q,{t:50,lw:7,u:entreE(T,t-.05,t+.4),lueur:T<t+.8?1:0}); } });
      if(T>=tUn3) etiquetteME(c,'un code',840,150,60,{z:zoom(T,tUn3,.45),coul:ROSE});
      if(T>=tPar3) etiquetteME(c,'par angle droit',840,240,48,{z:zoom(T,tPar3,.45),coul:ROSE});
      if(T>=tQuatre3) etiquetteME(c,'4 angles droits',840,380,48,{z:zoom(T,tQuatre3,.45),coul:'#2b8a3e'});
      if(T>=tCodes3) etiquetteME(c,'4 codes',840,480,56,{z:zoom(T,tCodes3,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }

    if(T>=cd){ /* le plan en grand ; le code se dessine dans le coin (01), puis l'équerre s'approche et repart (02) */
      fondFa6PE(c); planchetteFa6PE(c,...PL); planPieceFa6PE(c,PLAN);
      const [S,P,Q]=coin(PLAN,CS);
      const uc=T>=af?1:entreE(T,tPetit1,tCarre1+.4);
      const lc=T<af?(T>=tAngle1&&T<tCode1?1:0):(T>=tCode2&&T<tPas2||T>=tDroit2?1:0);
      codeFA(c,S,P,Q,{t:58,lw:7,u:uc,lueur:lc});
      if(T<af){
        if(T>=tCarre1) etiquetteME(c,'un petit carré',840,140,52,{z:zoom(T,tCarre1,.45),coul:ROUGE});
        if(T>=tDroit1) etiquetteME(c,'angle droit',840,250,52,{z:zoom(T,tDroit1,.45),coul:'#2b8a3e'});
        if(T>=tCode1) etiquetteME(c,'le code',840,380,64,{z:zoom(T,tCode1,.45),coul:ROSE,lueur:1});
        if(T>=tLangle1) etiquetteME(c,"de l'angle droit",840,495,48,{z:zoom(T,tLangle1,.45),coul:ROSE});
        tab.maj(); return; }
      /* 02 : l'équerre s'approche du coin codé, puis repart */
      const p=T<tPas2?douxE(entreE(T,tVois2-.2,tCode2+.3)):1-douxE(entreE(T,tPas2,tVerif2+.4));
      /* le coin de l'équerre glisse le long du côté du bas et se pose PILE sur le sommet codé (rien sous la feuille) */
      if(p>0) equerreFA(c,S[0]+190*(1-p),S[1],{a:0,sens:1,L1:260,L2:230,alpha:Math.min(1,p*1.6)});
      if(T>=tPas2) etiquetteME(c,'pas besoin',840,150,58,{z:zoom(T,tPas2,.45),coul:ROSE});
      if(T>=tVerif2) etiquetteME(c,'de vérifier',840,240,58,{z:zoom(T,tVerif2,.45),coul:ROSE});
      if(T>=tDit2){ etiquetteME(c,"l'angle",840,380,52,{z:zoom(T,tDit2,.45),coul:'#2b8a3e',lueur:T>=tDroit2?1:0});
        etiquetteME(c,'est droit',840,470,52,{z:zoom(T,tDit2,.45),coul:'#2b8a3e',lueur:T>=tDroit2?1:0}); }
      tab.maj(); return; }

    /* l'accroche : la pièce, le parquet posé à gauche, la pile de lattes ; Bastien à genoux dessine le plan */
    pieceFa6PE(c,{xPose:360,lueurSol:T>=tSol0&&T<tDessine0?1:0});
    lattesFa6PE(c,30,600,260,5,{lueur:T>=tLattes0&&T<tSol0+.4?1:0});
    if(T>=tLattes0) etiquetteME(c,'des lattes de bois',240,410,44,{z:zoom(T,tLattes0,.45),coul:'#8a5a2b'});
    bastienFa6PE(c,540,598,1.05,{T,dessine:T>=tDessine0,lueurPlan:T>=tPlan0?1:0});
    if(T>=tBastien0) etiquetteME(c,'Bastien',895,330,56,{z:zoom(T,tBastien0,.45),coul:BLEU});
    if(T>=tPlan0) etiquetteME(c,'un plan',895,430,56,{z:zoom(T,tPlan0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Que veut dire'),qa('ce petit carré,'),qa(`dans le coin${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Bastien dessine'),qb('un triangle rectangle.'),qb('Combien de codes'),qb(`doit-il dessiner${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un angle droit',tqa('A'),tqa('droit')],['un carré caché',tqa('B'),tqa('caché')],['un angle aigu',tqa('C'),tqa('aigu')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Ce petit carré,'),ra(`c'est le code${NBSP}:`),ra('cet angle est droit.'),ra(`Ce n'est pas`),ra('une figure à compter.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois')],['0',tqb('B'),tqb('zéro')],['1',tqb('C'),tqb('un',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Un triangle rectangle'),rb('a un seul angle droit'+NBSP+':'),rb('un seul code.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCodes3+.6,`Le code de<br>l'angle droit`);
  return { clips,FIN,titre:'Le plan du parqueteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cd,af,up,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repFa6P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.12;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
