/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 76 : « Le plan de la chauffagiste » (micro ce2_reperage_plan), 15/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-plan-paysage.json.
   Inès, chauffagiste (bleu de travail, caisse à outils), visse un radiateur ; le plan de la maison déplié sur un escabeau.
   Sur un plan : une CASE = la lettre de sa colonne, puis le numéro de sa ligne (quadrillageRD) ; la chaudière en A1 ; radiateurs B3 et D3 : même ligne.
   Q1 : cuisine C2, chambre C4 : A même colonne, B même ligne, C même case → A. Q2 : de A1, 2 cases →, puis 3 cases ↑ : A B3, B C4, C D4 → B.
   Questions et réponses à x < 512 (plan 118 → 478). Ceinture blanche. Suffixe Pl76P.
   ============================================================ */

function etiquetteLignesPl76P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* La pièce en travaux : mur crème, plinthe, parquet */
function chantierPl76PE(c){ c.fillStyle='#fff4e6'; c.fillRect(-100,-100,1260,720); c.fillStyle='#d9a066'; c.fillRect(-100,610,1260,200);
  c.strokeStyle='#b07a3f'; c.lineWidth=3; for(let x=-60;x<1100;x+=120){ c.beginPath(); c.moveTo(x,610); c.lineTo(x+40,720); c.stroke(); } c.fillStyle='#e9ecef'; c.fillRect(-100,596,1260,16); }
/* Un radiateur vu de face : (x, y) = centre, w × h ; éléments verticaux */
function radiateurPl76P(c,x,y,w,h,{lueur=0}={}){ if(lueur>0) haloRSA(c,x,y,Math.max(w,h)*.75,lueur);
  c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(x-w/2+5,y-h/2+6,w,h); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,w*.06); c.fill(); c.stroke();
  const n=Math.max(4,Math.round(w/22)); for(let k=1;k<n;k++){ const X=x-w/2+k*w/n; c.beginPath(); c.moveTo(X,y-h/2+h*.12); c.lineTo(X,y+h/2-h*.12); c.stroke(); } }
/* Une chaudière vue de face : (x, y) = centre ; petite flamme bleue au hublot */
function chaudierePl76P(c,x,y,w,h,{lueur=0}={}){ if(lueur>0) haloRSA(c,x,y,Math.max(w,h)*.75,lueur);
  c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(x-w/2+5,y-h/2+6,w,h); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,w*.08); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y+h*.12,w*.2,0,7); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(x,y+h*.12-w*.15); c.quadraticCurveTo(x+w*.12,y+h*.12+w*.05,x,y+h*.12+w*.12); c.quadraticCurveTo(x-w*.12,y+h*.12+w*.05,x,y+h*.12-w*.15); c.fill();
  c.fillStyle='#868e96'; c.fillRect(x-w*.3,y-h*.36,w*.6,h*.1); }
/* INÈS, la chauffagiste : queue de cheval, bleu de travail, tournevis à la main ; (x, yBas), s ; buste:true = seulement la tête et les épaules (vignette) */
function inesPl76PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642', BLEU='#1864ab';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-50,-34,44,34,8); c.roundRect(6,-34,44,34,8); c.fill();
  c.fillStyle=BLEU; c.fillRect(-46,-220,38,190); c.fillRect(8,-220,38,190);
  c.beginPath(); c.roundRect(-64,-420,128,230,26); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(-40,-330,80,60); c.fillStyle='#ffd43b'; c.fillRect(-64,-250,128,10);
  const lv=Math.sin(T*6)*.25; c.strokeStyle=BLEU; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-56,-395); c.lineTo(-120,-330); c.lineTo(-170,-345); c.stroke(); c.beginPath(); c.moveTo(56,-395); c.lineTo(84,-300); c.lineTo(70,-230); c.stroke();
  c.save(); c.translate(-172,-345); c.rotate(lv); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-46,-10,40,20,8); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(-46,0); c.lineTo(-88,0); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-172,-345,17,0,7); c.arc(70,-228,17,0,7); c.fill();
  c.fillRect(-13,-450,26,34); c.beginPath(); c.arc(0,-488,46,0,7); c.fill();
  c.fillStyle='#3b2410'; c.beginPath(); c.arc(0,-500,48,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(50,-478,14,40,.35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-486,5.5,0,7); c.arc(16,-486,5.5,0,7); c.fill();
  c.strokeStyle='#7a3e1d'; c.lineWidth=4; c.beginPath(); c.arc(0,-470,13,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function inesBustePl76P(c,x,y,s){ c.save(); c.beginPath(); c.rect(x-90*s,y-75*s,180*s,145*s); c.clip(); inesPl76PE(c,x,y+470*s,s); c.restore(); }
/* La caisse à outils et l'escabeau avec le plan déplié */
function caissePl76P(c,x,yBas){ c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.roundRect(x-80,yBas-70,160,70,8); c.fill(); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(x-40,yBas-70); c.lineTo(x-40,yBas-96); c.lineTo(x+40,yBas-96); c.lineTo(x+40,yBas-70); c.stroke(); }
function escabeauPl76P(c,x,yBas){ c.strokeStyle='#868e96'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x-90,yBas); c.lineTo(x-30,yBas-260); c.moveTo(x+90,yBas); c.lineTo(x+30,yBas-260); c.stroke();
  c.lineWidth=7; for(let k=1;k<4;k++){ const y=yBas-k*62, d=90-k*15; c.beginPath(); c.moveTo(x-d,y); c.lineTo(x+d,y); c.stroke(); }
  c.save(); c.translate(x,yBas-290); c.rotate(-.06); c.fillStyle='#e7f5ff'; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.fillRect(-120,-70,240,110); c.strokeRect(-120,-70,240,110);
  c.lineWidth=2; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(-120+k*40,-70); c.lineTo(-120+k*40,40); c.stroke(); } for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-120,-70+k*27.5); c.lineTo(120,-70+k*27.5); c.stroke(); } c.restore(); }

FILMS['plan']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.905,'01-case':7.98,'02-lire':4.86,'03-meme-ligne':6.78,'04-question':19.66,'04b-reponse':10.96,
    '05-question':20.34,'05b-reponse':15.85,'06-appris':10.54,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-case':1.2,'02-lire':1.2,'03-meme-ligne':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,li,ml,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tInes0=m0('Inès'), tChauf0=m0('chauffagiste'), tRad0=m0('radiateurs'), tChaud0=m0('chaudières'), tPlan0=m0('plan');
  const m1=(w,k=1)=>mot('01-case',w,k), tCrois1=m1('croisement'), tCase1=m1('case'), tCol1=m1('colonne'), tLigne1=m1('ligne');
  const m2=(w,k=1)=>mot('02-lire',w,k), tChaud2=m2('chaudière'), tUn2=m2('un'), tCol2=m2('colonne'), tLigne2=m2('ligne');
  const m3=(w,k=1)=>mot('03-meme-ligne',w,k), tRad3=m3('radiateurs'), tB3=m3('trois'), tD3=m3('trois',2), tMeme3=m3('Même'), tLigne3=m3('ligne');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCuisQ1=mq1('cuisine'), tDeuxQ1=mq1('deux'), tChambQ1=mq1('chambre'), tQuatreQ1=mq1('quatre'), tQueQ1=mq1('Que');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tLettre1=mr1('lettre'), tC1=mr1('C'), tCol1R=mr1('colonne'), tDessus1=mr1('au-dessus'), tPour1=mr1('Pour'), tNombre1=mr1('nombre');
  const mq2=(w,k=1)=>mot('05-question',w,k), tUnQ2=mq2('un'), tDeuxQ2=mq2('deux'), tTroisQ2=mq2('trois'), tDansQ2=mq2('Dans');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tBb2=mr2('B',2), tCc2=mr2('C'), tL2=mr2('deux'), tL3=mr2('trois',2), tL4=mr2('quatre'), tC4=mr2('quatre',2), tD2=mr2('D'), tDep2=mr2('départ');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCaseA=mA('case'), tLigneA=mA('ligne'), tLettreA=mA('lettre'), tNombreA=mA('nombre');
  const finTitre=tInes0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', GRIS='#868e96';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le plan : 4 colonnes A → D, 4 lignes 1 → 4, cases de 90 ; de 118 à 478 ; lettres en 45 sous le plan */
  const G={x:118,y:110,s:90,cols:4,rows:4}, PFOND='#f1f8ff';
  const plan=(c,o={})=>quadrillageRD(c,G,{fond:PFOND,trait:'#495057',...o});
  const rad=(c,R,i,j,l=0)=>{ const [x,y]=R.caseXY(i,j); radiateurPl76P(c,x,y,64,40,{lueur:l}); };
  const chaud=(c,R,l=0)=>{ const [x,y]=R.caseXY(0,1); chaudierePl76P(c,x,y,46,62,{lueur:l}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCaseA) ecrire(c,'une case : la colonne,',528,190,60,J);
      if(T>=tLigneA) ecrire(c,'puis la ligne',528,290,60,J);
      if(T>=tLettreA) ecrire(c,'même lettre : même colonne',528,420,60,OR);
      if(T>=tNombreA) ecrire(c,'même nombre : même ligne',528,545,60,BL);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ca){ chantierPl76PE(c); const XR=780;
      if(T<li){ /* 01 : pas un croisement, une case : la lettre de sa colonne, puis le numéro de sa ligne */
        const R=plan(c,{cases:{'B2':{u:T>=tCase1?entreE(T,tCase1,tCase1+.4):0}},lueurLettre:T>=tCol1?{1:1}:{},lueurNombre:T>=tLigne1?{2:1}:{},
          noeuds:T>=tCrois1&&T<tCase1?[[3,3,1]]:[]});
        if(T>=tCrois1) etiquetteME(c,`✗ pas un croisement`,XR,170,48,{z:zoom(T,tCrois1,.45),coul:ROUGE});
        if(T>=tCase1){ const L=T>=tLigne1?['une case =','la colonne, puis la ligne']:T>=tCol1?['une case =','la colonne']:['une case'];
          etiquetteLignesPl76P(c,L,XR,370,50,{z:zoom(T,tCase1,.45),coul:BLEU,lueur:T>=tLigne1?1:0}); }
        tab.maj(); return; }
      if(T<ml){ /* 02 : la chaudière en A1 */
        const R=plan(c,{colonne:T>=tCol2?{i:0,u:entreE(T,tCol2,tCol2+.4)}:null,ligne:T>=tLigne2?{j:1,u:entreE(T,tLigne2,tLigne2+.4)}:null,lueurLettre:T>=tCol2?{0:1}:{},lueurNombre:T>=tLigne2?{1:1}:{}});
        chaud(c,R,T>=tChaud2?1:0);
        if(T>=tChaud2) etiquetteME(c,'la chaudière',XR,150,52,{z:zoom(T,tChaud2,.45),coul:ORANGE});
        if(T>=tUn2) ecrire(c,'A1',XR,280,96,ROUGE);
        if(T>=tCol2) etiquetteME(c,'1re colonne',XR,410,54,{z:zoom(T,tCol2,.45),coul:'#b08900'});
        if(T>=tLigne2) etiquetteME(c,'1re ligne',XR,540,54,{z:zoom(T,tLigne2,.45),coul:BLEU});
        tab.maj(); return; }
      /* 03 : deux radiateurs B3 et D3 ; toute la ligne 3 : même nombre, même ligne */
      const R=plan(c,{ligne:T>=tMeme3?{j:3,u:entreE(T,tMeme3,tMeme3+.5)}:null,lueurNombre:T>=tMeme3?{3:1}:{}}); chaud(c,R);
      if(T>=tB3) rad(c,R,1,3,T<tMeme3?1:0); if(T>=tD3) rad(c,R,3,3,T<tMeme3?1:0);
      if(T>=tRad3) etiquetteME(c,'deux radiateurs',XR,150,52,{z:zoom(T,tRad3,.45),coul:ORANGE});
      if(T>=tB3) ecrire(c,T>=tD3?'B3 et D3':'B3',XR,280,84,ROUGE);
      if(T>=tMeme3) etiquetteLignesPl76P(c,T>=tLigne3?['même nombre :','même ligne']:['même nombre'],XR,450,54,{z:zoom(T,tMeme3,.45),coul:BLEU,lueur:T>=tLigne3?1:0});
      tab.maj(); return; }

    /* l'accroche : la maison en travaux ; Inès visse un radiateur ; la chaudière ; le plan sur l'escabeau */
    chantierPl76PE(c); escabeauPl76P(c,200,600); chaudierePl76P(c,450,340,110,150); radiateurPl76P(c,650,390,190,110); caissePl76P(c,560,600);
    inesPl76PE(c,880,600,.8,{T});
    if(T>=tInes0) etiquetteME(c,'Inès',880,120,58,{z:zoom(T,tInes0,.45),coul:BLEU});
    if(T>=tChauf0) etiquetteME(c,'chauffagiste',560,60,54,{z:zoom(T,tChauf0,.45),coul:ORANGE});
    if(T>=tRad0) etiquetteME(c,'radiateurs',680,500,46,{z:zoom(T,tRad0,.45),coul:VERT});
    if(T>=tChaud0) etiquetteME(c,'chaudières',448,190,46,{z:zoom(T,tChaud0,.45),coul:ROSE});
    if(T>=tPlan0) etiquetteME(c,'le plan',180,190,52,{z:zoom(T,tPlan0,.45),coul:BLEU,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : radiateur de la cuisine en C2, de la chambre en C4 ; réponse : la colonne C */
  function question1(c,T){ const enR=T>=r1; chantierPl76PE(c);
    const R=plan(c,{colonne:enR&&T>=tLettre1?{i:2,u:entreE(T,tLettre1,tC1+.3)}:null,lueurLettre:enR&&T>=tC1?{2:1}:{}});
    chaud(c,R); rad(c,R,2,2,!enR&&T>=tCuisQ1&&T<tChambQ1?1:0); rad(c,R,2,4,!enR&&T>=tChambQ1&&T<tQueQ1?1:0);
    inesBustePl76P(c,64,58,.6);
    if(enR&&T>=tDessus1){ const [a,b]=R.caseXY(2,2), [p,qq]=R.caseXY(2,4); flecheRD(c,a+30,b-26,p+30,qq+26,{u:entreE(T,tDessus1,tDessus1+.6),coul:'#e8590c',lw:7}); }
    if(!enR){ if(T>=tDeuxQ1) etiquetteME(c,`cuisine${NBSP}: C2`,256,592,44,{z:zoom(T,tDeuxQ1,.45),coul:ORANGE});
      if(T>=tQuatreQ1) etiquetteME(c,`chambre${NBSP}: C4`,256,670,44,{z:zoom(T,tQuatreQ1,.45),coul:'#7048e8'}); return; }
    if(T<tPour1) etiquetteLignesPl76P(c,['même lettre :','même colonne'],256,630,48,{z:zoom(T,tLettre1,.45),coul:BLEU,lueur:T>=tCol1R?1:0});
    else etiquetteLignesPl76P(c,[`✗ B${NBSP}: il faudrait`,'le même nombre'],256,630,46,{z:zoom(T,tPour1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : départ A1 (la chaudière) ; 2 cases →, puis 3 cases ↑ ; le chemin n'est PAS dessiné avant la réponse */
  function question2(c,T){ const enR=T>=r2; chantierPl76PE(c);
    const etapes=enR?[[1,1,tBb2,'1','#ffd8a8'],[2,1,tCc2,'2','#ffd8a8'],[2,2,tL2,'1','#d0ebff'],[2,3,tL3,'2','#d0ebff'],[2,4,tL4,'3','#d0ebff']]:[];
    const cases={}; etapes.forEach(([i,j,t,n,k])=>{ if(T>=t) cases[LETTRES_RD[i]+j]={coul:k,u:entreE(T,t,t+.3)}; });
    const R=plan(c,{cases});
    chaud(c,R,!enR&&T>=tUnQ2?1:0);
    etapes.forEach(([i,j,t,n,k])=>{ if(T>=t){ const [x,y]=R.caseXY(i,j); texteRSA(c,n,x,y+2,48,j===1?'#d9480f':'#1864ab'); } });
    if(enR&&T>=tC4){ const [x,y]=R.caseXY(2,4); haloRSA(c,x,y,52,1); texteRSA(c,'3',x,y+2,48,'#1864ab'); }
    if(enR&&T>=tD2){ const [x,y]=R.caseXY(3,4); choixSurDessinRSA(c,'C',x,y,{cote:[0,0],coul:GRIS}); }
    inesBustePl76P(c,64,58,.6);
    if(T>=tUnQ2) etiquetteME(c,`départ${NBSP}: A1`,300,52,46,{z:zoom(T,tUnQ2,.45),coul:ORANGE});
    if(!enR){ if(T>=tDeuxQ2) etiquetteLignesPl76P(c,T>=tTroisQ2?[`2 cases${NBSP}→,`,`puis 3 cases${NBSP}↑`]:[`2 cases${NBSP}→`],256,630,46,{z:zoom(T,tDeuxQ2,.45),coul:BLEU,lueur:T>=tDansQ2?1:0}); return; }
    if(T<tD2){ if(T>=tC4) ecrire(c,'C4',256,630,96,'#2b8a3e'); }
    else etiquetteLignesPl76P(c,[`✗ D4${NBSP}: la case de`,'départ comptée'],256,630,46,{z:zoom(T,tD2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE(`Cuisine${NBSP}: C2,`,[tCuisQ1,tDeuxQ1]),phraseE(`chambre${NBSP}: C4.`,[tChambQ1,tQuatreQ1])];
  qa.jusque('Que'); phrase1.push(qa(`Que peux-tu dire${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE(`Départ${NBSP}: A1.`,[mq2('part'),tUnQ2]),phraseE(`2 cases${NBSP}→,`,[tDeuxQ2,mq2('cases')]),phraseE(`puis 3 cases${NBSP}↑.`,[mq2('puis'),tTroisQ2,mq2('cases',2)])];
  qb.jusque('Dans'); phrase2.push(qb(`Dans quelle case arrive‑t‑elle${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['ils sont dans<br>la même colonne',tqa('A'),tqa('colonne')],['ils sont sur<br>la même ligne',tqa('B'),tqa('ligne')],['ils sont dans<br>la même case',tqa('C',3),tqa('case')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('la même colonne',[mr1('la'),mr1('même',2),tCol1R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['B3',tqb('A',2),tqb('trois',2)],['C4',tqb('B',2),tqb('quatre')],['D4',tqb('C',2),tqb('quatre',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('C4',[tC4])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,li+4,'Lire<br>un plan');
  return { clips,FIN,titre:'Le plan de la chauffagiste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,li,ml,q1,r1,q2,r2,ap,f],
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
