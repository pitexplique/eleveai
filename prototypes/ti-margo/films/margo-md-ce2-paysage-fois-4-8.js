/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 27 : « Les roues du charron » (micro ce2_calcul_multiplier_4_8), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-4-8-paysage.json.
   Victor, charron : chaque charrette a 4 roues. 23 × 4 : doubler deux fois, 23 → 46 → 92.
   Chaque roue a 8 rayons ; 12 × 8 : doubler trois fois (2 × 2 × 2 = 8), 12 → 24 → 48 → 96. × 4 : 2 doubles ; × 8 : 3 doubles.
   Q1 : 15 charrettes, 4 roues chacune ; A 45, B 60, C 19 → B (15 → 30 → 60 ; « 19 = 15 + 4 » seul 19 barré).
   Q2 : 11 roues, 8 rayons chacune ; A 44, B 19, C 88 → C (11 → 22 → 44 → 88 ; 44 = un double oublié).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md27P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneMd27PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un trait rouge qui barre un nombre : de x0 à x1 à la hauteur y, u (0 → 1) */
function barreMd27PE(c,x0,x1,y,u=1){ if(u<=0) return; c.strokeStyle='#ff6b6b'; c.lineWidth=9; c.lineCap='round';
  c.beginPath(); c.moveTo(x0-10,y); c.lineTo(x0-10+(x1-x0+20)*Math.min(1,u),y); c.stroke(); }
/* Une roue de charrette : (x, y) le centre, r le rayon, n rayons ; cercle de fer ; lueur */
function roueMd27PE(c,x,y,r,n=8,{lueur=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(0,0,r*1.18,0,7); c.fill(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(3,r*.09); c.lineCap='round';
  for(let i=0;i<n;i++){ const a=i*2*Math.PI/n-Math.PI/2; c.beginPath(); c.moveTo(Math.cos(a)*r*.16,Math.sin(a)*r*.16); c.lineTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86); c.stroke(); }
  c.strokeStyle='#a8743f'; c.lineWidth=Math.max(5,r*.16); c.beginPath(); c.arc(0,0,r*.9,0,7); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=Math.max(3,r*.07); c.beginPath(); c.arc(0,0,r*1.0,0,7); c.stroke();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(0,0,r*.2,0,7); c.fill(); c.fillStyle='#868e96'; c.beginPath(); c.arc(0,0,r*.08,0,7); c.fill();
  c.restore(); }
/* Une charrette vue de côté : (x, yBas) le bas des roues, w la longueur */
function charretteMd27PE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k); const r=w*.2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-r*2-w*.36,w*1.24,r*2+w*.42,16); c.fill(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(3,w*.03); c.lineCap='round'; c.beginPath(); c.moveTo(-w*.45,-r*1.6); c.lineTo(-w*.62,-r*1.1); c.stroke();
  c.fillStyle='#c48a4a'; c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(2,w*.02); c.beginPath(); c.rect(-w*.45,-r*1.6-w*.26,w*.9,w*.26); c.fill(); c.stroke();
  c.beginPath(); for(let i=1;i<4;i++){ c.moveTo(-w*.45+i*w*.225,-r*1.6-w*.26); c.lineTo(-w*.45+i*w*.225,-r*1.6); } c.stroke();
  roueMd27PE(c,-w*.26,-r,r,8); roueMd27PE(c,w*.26,-r,r,8); c.restore(); }
/* VICTOR, le charron : chemise bleue, tablier de cuir, un marteau */
function victorMd27PE(c,x,yBas,s=1,{frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.fillStyle='#8b5a2b'; c.beginPath(); c.roundRect(-46,-380,92,260,14); c.fill(); c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-380); c.lineTo(-40,-428); c.moveTo(34,-380); c.lineTo(40,-428); c.stroke();
  c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(-26,-300,52,40,6); c.fill();
  const a=-.5+Math.max(0,Math.sin(frappe))*.6; c.save(); c.translate(-90,-310); c.rotate(a);
  c.fillStyle='#8a5a2b'; c.fillRect(-7,-90,14,100); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-30,-112,60,30,6); c.fill(); c.restore();
  c.strokeStyle='#1971c2'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-88,-312); c.moveTo(40,-400); c.lineTo(62,-280); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-90,-310,17,0,7); c.arc(62,-272,17,0,7); c.fill();
  c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(0,-468,30,16,0,0,Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-494,6,0,7); c.arc(15,-494,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier du charron : mur de planches, sol de terre, un établi */
function atelierMd27PE(c){ c.fillStyle='#e9d5b5'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=3; for(let x=-120;x<1180;x+=80){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,590); c.stroke(); }
  c.fillStyle='#b08968'; c.fillRect(-120,590,1300,180); }

FILMS['fois-4-8']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.265,'01-fois-4':9.32,'02-fois-8':12.595,'03-compter':5.045,'04-question':15.425,'04b-reponse':10.185,
    '05-question':15.485,'05b-reponse':9.73,'06-appris':7.94,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fois-4':1.0,'02-fois-8':1.0,'03-compter':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,f4,f8,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tVictor0=m0('Victor'), tCharron0=m0('charron'), tRoues0=m0('roues'), tCharrettes0=m0('charrettes'), tChaque0=m0('Chaque'), t4_0=m0('quatre');
  const m1=(w,k=1)=>mot('01-fois-4',w,k), t23_1=m1('Vingt-trois'), t23_1b=m1('vingt-trois',2), tFois1=m1('fois'), t4_1=m1('quatre'), tDoubler1=m1('doubler'), t46_1=m1('quarante-six'), t92_1=m1('quatre-vingt-douze');
  const m2=(w,k=1)=>mot('02-fois-8',w,k), tRoue2=m2('roue'), t8_2=m2('huit'), tRayons2=m2('rayons'), t12_2=m2('douze'), tFois2=m2('fois'), t8_2b=m2('huit',2), tDoubler2=m2('doubler'),
    tCar2=m2('car'), tD1=m2('deux'), tF1=m2('fois',3), tD2=m2('deux',2), tF2=m2('fois',4), tD3=m2('deux',3), t8_2c=m2('huit',3), t24_2=m2('Vingt-quatre'), t48_2=m2('quarante-huit'), t96_2=m2('quatre-vingt-seize');
  const m3=(w,k=1)=>mot('03-compter',w,k), tF4_3=m3('Fois'), t4_3=m3('quatre'), tDeux3=m3('deux'), tF8_3=m3('Fois',2), t8_3=m3('huit'), tTrois3=m3('trois');
  const mq1=(w,k=1)=>mot('04-question',w,k), t15Q=mq1('Quinze'), tCharrettesQ=mq1('charrettes'), t4Q=mq1('quatre'), tRouesQ=mq1('roues'), tChacuneQ=mq1('chacune'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tDoubleR=mr1('double'), t30R=mr1('trente'), tDoubleR2=mr1('double',2), t60R=mr1('soixante'), t19R=mr1('Dix-neuf'),
    t15R=mr1('quinze'), tPlusR=mr1('plus'), t4R=mr1('quatre');
  const mq2=(w,k=1)=>mot('05-question',w,k), t11Q=mq2('Onze'), tRouesQ2=mq2('roues'), t8Q=mq2('huit'), tRayonsQ=mq2('rayons'), tChacuneQ2=mq2('chacune'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tTroisR=mr2('Trois'), t22R=mr2('vingt-deux'), t44R=mr2('quarante-quatre'), t88R=mr2('quatre-vingt-huit'), t44R2=mr2('quarante-quatre',2), tOublieR=mr2('double');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPourA=mA('Pour'), tPourA2=mA('Pour',2);
  const finTitre=tVictor0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';

  /* une chaîne de doubles : nombres [[n, t]], « × 2 » au-dessus de chaque flèche */
  function chaine(c,T,cx,y,ns,taille,maxW,yLab,tLab=44){ const parts=[]; ns.forEach(([n,t],i)=>{ if(i) parts.push(['→',t,J]); parts.push([n,t,i===ns.length-1?OK:B]); });
    const X=ligneMd27PE(c,T,cx,y,parts,taille,maxW);
    ns.forEach(([n,t],i)=>{ if(i&&T>=t){ const [a,b]=X[2*i-1]; ecrire(c,'× 2',(a+b)/2,yLab,tLab*Math.min(1.05,zoom(T,t,.4)),J); } }); return X; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPourA) ecrire(c,`× 4${NBSP}: je double 2 fois`,40,230,72*zoom(T,tPourA,.4),'#74c0fc','left');
      if(T>=tPourA2) ecrire(c,`× 8${NBSP}: je double 3 fois`,40,400,72*zoom(T,tPourA2,.4),'#8ce99a','left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=co){ /* 03 : × 4 : 2 doubles ; × 8 : 3 doubles */
      ligneMd27PE(c,T,528,230,[['× 4',tF4_3,J],[':',t4_3,B],['2 doubles',tDeux3,OK]],100);
      ligneMd27PE(c,T,528,450,[['× 8',tF8_3,J],[':',t8_3,B],['3 doubles',tTrois3,OK]],100);
      tab.maj(); return; }
    if(T>=f8){ /* 02 : une roue à 8 rayons ; 12 × 8 : doubler trois fois */
      roueMd27PE(c,180,215,115,8,{z:zoom(T,f8+.05,.4),lueur:T>=t8_2&&T<t12_2?1:0});
      if(T>=tRayons2) etiquetteME(c,'8 rayons',180,395,54,{z:zoom(T,tRayons2,.45),coul:ORANGE});
      ligneMd27PE(c,T,700,110,[['12',t12_2,B],['×',tFois2,J],['8',t8_2b,B]],100);
      ligneMd27PE(c,T,700,260,[['2',tD1,B],['×',tF1,J],['2',tD2,B],['×',tF2,J],['2',tD3,B],['=',t8_2c,B],['8',t8_2c,OK]],84,600);
      if(T>=t24_2) chaine(c,T,528,570,[['12',t24_2],['24',t24_2],['48',t48_2],['96',t96_2]],96,900,488);
      tab.maj(); return; }
    if(T>=f4){ /* 01 : 23 × 4 = doubler deux fois */
      ligneMd27PE(c,T,528,110,[['23',t23_1,B],['×',tFois1,J],['4',t4_1,B]],110);
      if(T>=tDoubler1) etiquetteME(c,'× 4 = 2 doubles',528,250,62,{z:zoom(T,tDoubler1,.45),coul:ORANGE});
      if(T>=t46_1) chaine(c,T,528,480,[['23',t46_1],['46',t46_1],['92',t92_1]],110,800,390,52);
      tab.maj(); return; }
    /* l'accroche : l'atelier, Victor, une roue cerclée de fer, une charrette */
    atelierMd27PE(c);
    if(T>=tRoues0) roueMd27PE(c,180,420,150,8,{z:zoom(T,tRoues0,.4)});
    if(T>=tCharrettes0) charretteMd27PE(c,540,640,300,{z:zoom(T,tCharrettes0,.4),lueur:T>=t4_0?.7:0});
    if(T>=t4_0) etiquetteME(c,'4 roues',540,330,62,{z:zoom(T,t4_0,.45),coul:ROSE,lueur:1});
    victorMd27PE(c,890,700,.95,{frappe:T*5});
    if(T>=tVictor0&&T<tChaque0) etiquetteME(c,'Victor',560,90,62,{z:zoom(T,tVictor0,.45),coul:BLEU});
    if(T>=tCharron0&&T<tChaque0) etiquetteME(c,'charron',560,190,58,{z:zoom(T,tCharron0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : 15 charrettes (3 rangées de 5), 4 roues chacune ; réponse : 15 → 30 → 60 */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      if(T>=t15Q) etiquetteME(c,'15 charrettes',256,75,54,{z:zoom(T,t15Q,.45),coul:ROSE});
      if(T>=t4Q) etiquetteME(c,'4 roues chacune',256,170,50,{z:zoom(T,t4Q,.45),coul:ORANGE});
      for(let i=0;i<15;i++){ const t=t15Q+i*.05; if(T>=t) charretteMd27PE(c,60+(i%5)*98,325+Math.floor(i/5)*122,92,{z:zoom(T,t,.4)}); }
      if(T>=tCombienQ) etiquetteME(c,`? roues`,256,648,56,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tDoubleR) etiquetteME(c,'je double 2 fois',256,70,50,{z:zoom(T,tDoubleR,.45),coul:ORANGE});
    chaine(c,T,256,250,[['15',r1+.1],['30',t30R],['60',t60R]],100,480,165,52);
    if(T>=t60R) etiquetteME(c,'60 roues',256,375,56,{z:zoom(T,t60R,.45),coul:VERT,lueur:1});
    if(T>=t19R){ const X=ligneMd27PE(c,T,256,520,[['19',t19R,RG],['=',t15R,B],['15',t15R,B],['+',tPlusR,B],['4',t4R,B]],76,470);
      barreMd27PE(c,X[0][0],X[0][1],520,(T-t15R)/.4); }
  }
  /* Q2 : 11 roues à 8 rayons ; réponse : 11 → 22 → 44 → 88 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      if(T>=t11Q) etiquetteME(c,'11 roues',256,75,54,{z:zoom(T,t11Q,.45),coul:ROSE});
      if(T>=t8Q) etiquetteME(c,'8 rayons chacune',256,170,50,{z:zoom(T,t8Q,.45),coul:ORANGE});
      for(let i=0;i<11;i++){ const t=t11Q+i*.06; if(T>=t) roueMd27PE(c,i<8?91+(i%4)*110:146+(i-8)*110,300+Math.floor(i/4)*108,46,8,{z:zoom(T,t,.4)}); }
      if(T>=tCombienQ2) etiquetteME(c,`? rayons`,256,615,56,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tTroisR) etiquetteME(c,'je double 3 fois',256,60,48,{z:zoom(T,tTroisR,.45),coul:ORANGE});
    [['11',r2+.1,t22R,'22'],['22',t44R,t44R,'44'],['44',t88R,t88R,'88']].forEach(([a,ta,tb,b],i)=>ligneMd27PE(c,T,256,160+i*100,[[a,ta,B],['×',tb,J],['2',tb,B],['=',tb,B],[b,tb,i===2?OK:B]],80,480));
    if(T>=t88R) etiquetteME(c,'88 rayons',256,464,54,{z:zoom(T,t88R,.45),coul:VERT,lueur:1});
    if(T>=t44R2){ const X=ligneMd27PE(c,T,256,566,[['44',t44R2,RG]],76,470); barreMd27PE(c,X[0][0],X[0][1],566,(T-tOublieR)/.4); }
    if(T>=tOublieR) etiquetteME(c,'un double oublié',256,660,50,{z:zoom(T,tOublieR,.45),coul:ROSE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('15 charrettes,',[t15Q,tCharrettesQ]),phraseE('4 roues chacune.',[t4Q,tRouesQ,tChacuneQ])];
  qa.jusque('Combien'); phrase1.push(phraseE(`Combien de roues${NBSP}?`,[tCombienQ,mq1('de'),mq1('roues',2)]));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('11 roues,',[t11Q,tRouesQ2]),phraseE('8 rayons chacune.',[t8Q,tRayonsQ,tChacuneQ2])];
  qb.jusque('Combien'); phrase2.push(phraseE(`Combien de rayons${NBSP}?`,[tCombienQ2,mq2('de'),mq2('rayons',2)]));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['45',tqa('A'),tqa('quarante-cinq')],['60',tqa('B'),tqa('soixante')],['19',tqa('C'),tqa('dix-neuf')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(`60${NBSP}roues`,[t60R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['44',tqb('A'),tqb('quarante-quatre')],['19',tqb('B'),tqb('dix-neuf')],['88',tqb('C'),tqb('quatre-vingt-huit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`88${NBSP}rayons`,[t88R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t92_1+.8,'Fois 4,<br>fois 8');
  return { clips,FIN,titre:'Les roues du charron',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,f4,f8,co,q1,r1,q2,r2,ap,f],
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
