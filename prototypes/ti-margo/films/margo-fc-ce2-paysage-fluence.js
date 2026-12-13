/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 45 : « Les colis de la livreuse à vélo » (micro ce2_calcul_fluence), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fluence-paysage.json.
   Anaïs, livreuse à vélo : 7 × 8 = 56 (table), 100 − 35 = 65 (complément), 48 + 9 = 57 (+ 10 − 1) ; 15 calculs en 3 minutes.
   Q1 : 6 caisses de 9 ? A 56, B 54, C 63 → B (6 × 10 − 6 ; 56 = 7 × 8). Q2 : 100 − 78 ? A 32, B 12, C 22 → C (78 + 32 = 110 barré).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Fc45P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, instant du trait qui barre], …], centrée en cx, réduite si plus large que maxW */
function ligneFc45PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
/* pont = bords presque verticaux ; petit = arc court, trait épais, texte juste au-dessus */
function bondFc45PE(c,xv,Y,va,vb,u,txt,h=80,taille=54,{pont=false,petit=false}={}){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1, L=Math.abs(xb-xa);
  const forme=s=>{ if(!pont) return 4*s*(1-s); const k=Math.min(1,Math.min(s,1-s)*L/25); return k*k*(3-2*k); };
  c.strokeStyle='#ff922b'; c.lineWidth=petit?9:7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=120*u;i++){ const s=i/120, x=xa+(xb-xa)*s, y=Y-8-h*forme(s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-28); c.lineTo(xb+4*sg,Y-30); c.closePath(); c.fill();
    ecrire(c,txt,xm,petit?Y-h-40:Y-h-34,taille,'#ffa94d'); } }
/* La droite des nombres de a à b, de X0 à X1, graduée de 10 en 10, avec une COUPURE facultative [c1, c2] (tronçon replié en 70 px,
   deux traits obliques) : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc45PE(c,X0,X1,Y,a,b,marques,T,taille=58,coupe=null,unite=null){ /* unite = [u0, u1, largeur] : graduation élargie */
  const sp=[]; if(coupe) sp.push([coupe[0],coupe[1],70]); if(unite) sp.push(unite);
  const pas=(X1-X0-sp.reduce((t,q)=>t+q[2],0))/((b-a)-sp.reduce((t,q)=>t+q[1]-q[0],0));
  const xv=v=>{ let x=X0+(v-a)*pas; for(const [p,q,g] of sp) if(v>p) x+=(Math.min(v,q)-p)*(g/(q-p)-pas); return x; };
  c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath();
  if(coupe){ const xa=xv(coupe[0])+14, xb=xv(coupe[1])-14; c.moveTo(X0-20,Y); c.lineTo(xa,Y); c.moveTo(xb,Y); c.lineTo(X1+20,Y); c.stroke();
    c.lineWidth=5; c.beginPath(); c.moveTo(xa-6,Y+16); c.lineTo(xa+8,Y-16); c.moveTo(xb-8,Y+16); c.lineTo(xb+6,Y-16); c.stroke(); }
  else { c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke(); }
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ if(coupe&&v>coupe[0]&&v<coupe[1]) continue; c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-16); c.lineTo(x,Y+16); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+18); c.lineTo(x,Y+22+dy); c.stroke(); }
    ecrire(c,txt,x,Y+54+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Une carte de calcul (rectangle blanc, calcul écrit morceau par morceau) */
function carteCalcFc45PE(c,T,cx,cy,w,h,parts,taille=64,t0=0){ if(T<t0) return; c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(cx-w/2,cy-h/2,w,h,20); c.fill();
  c.strokeStyle='#fab005'; c.lineWidth=6; c.stroke(); ligneFc45PE(c,T,cx,cy+4,parts,taille,w-30); }
/* Une caisse de colis (carton), un nombre dessus */
function caisseColisFc45PE(c,x,yBas,w,h,txt){ c.fillStyle='#d9a066'; c.fillRect(x-w/2,yBas-h,w,h); c.strokeStyle='#b07040'; c.lineWidth=5; c.strokeRect(x-w/2,yBas-h,w,h);
  c.strokeStyle='#e9c46a'; c.lineWidth=12; c.beginPath(); c.moveTo(x-w/2,yBas-h*.55); c.lineTo(x+w/2,yBas-h*.55); c.stroke();
  if(txt){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-42,yBas-h*.52,84,70,12); c.fill(); ecrire(c,txt,x,yBas-h*.52+37,60,'#1864ab'); } }
/* Le vélo-cargo jaune (une caisse à l'avant) */
function veloCargoFc45PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=8; for(const xx of [-120,130]){ c.beginPath(); c.arc(xx,-50,48,0,7); c.stroke(); }
  c.strokeStyle='#fab005'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(130,-50); c.lineTo(60,-130); c.lineTo(-40,-130); c.lineTo(-120,-50); c.moveTo(-40,-130); c.lineTo(-70,-170); c.moveTo(60,-130); c.lineTo(70,-190); c.stroke();
  c.fillStyle='#212529'; c.fillRect(-92,-178,46,12); c.fillRect(56,-196,44,10);
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-250,-200,150,110,8); c.fill(); c.strokeStyle='#e67700'; c.lineWidth=4; c.strokeRect(-250,-200,150,110);
  caisseColisFc45PE(c,-210,-200,70,60,''); caisseColisFc45PE(c,-140,-200,60,50,''); c.restore(); }
/* ANAÏS, la livreuse à vélo : casque, coupe-vent jaune, sacoche, un colis dans les bras */
function anaisFc45PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill(); c.fillStyle='#e8590c'; c.fillRect(-56,-300,112,14);
  c.strokeStyle='#fcc419'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-40,-320); c.moveTo(46,-405); c.lineTo(40,-320); c.stroke();
  caisseColisFc45PE(c,0,-280,120,90,'');
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-34,-470,18,0,7); c.arc(34,-470,18,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.ellipse(0,-520,52,36,0,Math.PI,0); c.fill(); c.fillRect(-52,-524,104,10);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le chronomètre */
function chronoFc45PE(c,T,x,y,r,t0){ c.fillStyle='#adb5bd'; c.fillRect(x-18,y-r-40,36,34); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=12; c.stroke();
  for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.lineWidth=4; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8); c.lineTo(x+Math.cos(a)*r*.92,y+Math.sin(a)*r*.92); c.stroke(); }
  const a=-Math.PI/2+Math.max(0,T-t0)*1.2; c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75); c.stroke(); }

FILMS['fluence']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.935,'01-par-coeur':15.925,'02-raccourcis':5.575,'03-defi-15':4.245,'04-question':15.665,'04b-reponse':10.03,
    '05-question':17.45,'05b-reponse':12.14,'06-appris':6.645,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-par-coeur':1.2,'02-raccourcis':1.2,'03-defi-15':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pc,ra,df,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:40px!important;line-height:1.1;} #pause{font-size:44px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAnais0=m0('Anaïs'), tLivreuse0=m0('livreuse'), tColis0=m0('colis'), tCoeur0=m0('cœur');
  const m1=(w,k=1)=>mot('01-par-coeur',w,k), t7_1=m1('Sept'), tFois1=m1('fois'), t8_1=m1('huit'), t56_1=m1('Cinquante-six'), tCoeur1=m1('cœur'),
    t100_1=m1('Cent'), tMoins1=m1('moins'), t35_1=m1('trente-cinq'), t65_1=m1('Soixante-cinq'), tCompl1=m1('complément'),
    t48_1=m1('Quarante-huit'), tPlus1=m1('plus'), t9_1=m1('neuf'), t57_1=m1('Cinquante-sept'), tPlus1b=m1('plus',2), t10_1=m1('dix'), tMoins1b=m1('moins',2), t1_1=m1('un');
  const m2=(w,k=1)=>mot('02-raccourcis',w,k), tRacc2=m2('raccourci'), tTable2=m2('table'), tCompl2=m2('complément'), tRond2=m2('rond');
  const m3=(w,k=1)=>mot('03-defi-15',w,k), tDefi3=m3('défi'), tChamp3=m3('champions'), t15_3=m3('quinze'), t3_3=m3('trois'), tMin3=m3('minutes');
  const mq1=(w,k=1)=>mot('04-question',w,k), t6Q=mq1('six'), t9Q=mq1('neuf'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), t6R=mr1('Six'), tFoisR=mr1('fois'), t10R=mr1('dix'), t60R=mr1('soixante'), tMoinsR=mr1('moins'), t6R2=mr1('six',2), t54R=mr1('cinquante-quatre'),
    t56R=mr1('Cinquante-six'), t7R=mr1('sept'), tFoisR2=mr1('fois',2), t8R=mr1('huit');
  const mq2=(w,k=1)=>mot('05-question',w,k), t100Q=mq2('cent'), tLivreQ=mq2('livré'), t78Q=mq2('soixante-dix-huit'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tPlusR=mr2('plus'), t2R=mr2('deux'), t80R=mr2('quatre-vingts'), tPlusR2=mr2('plus',2), t20R=mr2('vingt'), t100R=mr2('cent'), t22R=mr2('Vingt-deux'),
    t32R=mr2('trente-deux'), tDepasseR=mr2('dépasse'), t110R=mr2('cent',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tTablesA=mA('tables'), tComplA=mA('compléments'), tCoeurA=mA('cœur'), tChoisisA=mA('choisis'), tRaccA=mA('raccourci');
  const finTitre=tAnais0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787', NR='#212529';
  const U=(T,a,b)=>entreE(T,a,b);

  function cartesFc45(c,T,t0){ /* les trois cartes de calcul */
    carteCalcFc45PE(c,T,300,170,560,130,[['7',t7_1,NR],['×',tFois1,NR],['8',t8_1,NR],['=',t56_1,NR],['56',t56_1,VERT]],84,Math.min(t0,t7_1));
    carteCalcFc45PE(c,T,300,340,560,130,[['100',t100_1,NR],['−',tMoins1,NR],['35',t35_1,NR],['=',t65_1,NR],['65',t65_1,VERT]],84,Math.min(t0,t100_1));
    carteCalcFc45PE(c,T,300,510,560,130,[['48',t48_1,NR],['+',tPlus1,NR],['9',t9_1,NR],['=',t57_1,NR],['57',t57_1,VERT]],84,Math.min(t0,t48_1)); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc45PE(c,T,500,160,[['mes tables,',tTablesA,BL],['mes compléments',tComplA,OR]],80,960);
      ligneFc45PE(c,T,500,320,[['par cœur',tCoeurA,J]],92,900);
      ligneFc45PE(c,T,500,500,[['je choisis',tChoisisA,B],['le bon raccourci',tRaccA,OK]],80,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=df){ /* 03 : 15 calculs en 3 minutes */
      ligneFc45PE(c,T,500,90,[['le défi',tDefi3,J],['des champions',tChamp3,OR]],84,900);
      chronoFc45PE(c,T,260,430,170,df);
      if(T>=t3_3) etiquetteME(c,'3 min',260,660,62,{z:zoom(T,t3_3,.45),coul:BLEU});
      if(T>=t15_3) ligneFc45PE(c,T,720,420,[['15',t15_3,J],['calculs',t15_3+.3,B]],100,520);
      tab.maj(); return; }
    if(T>=ra){ /* 02 : les trois raccourcis */
      cartesFc45(c,T,ra);
      if(T>=tTable2) etiquetteME(c,'table',880,170,60,{z:zoom(T,tTable2,.45),coul:BLEU});
      if(T>=tCompl2) etiquetteME(c,'complément',880,340,60,{z:zoom(T,tCompl2,.45),coul:ORANGE});
      if(T>=tRond2) etiquetteME(c,'nombre rond',880,510,60,{z:zoom(T,tRond2,.45),coul:VERT});
      if(T>=tRacc2) ligneFc45PE(c,T,500,660,[['chaque calcul',tRacc2,B],['a son raccourci',tRacc2,J]],66,940);
      tab.maj(); return; }
    if(T>=pc){ /* 01 : trois calculs par cœur */
      cartesFc45(c,T,99999);
      if(T>=tCoeur1) etiquetteME(c,'par cœur',880,170,60,{z:zoom(T,tCoeur1,.45),coul:BLEU});
      if(T>=tCompl1) etiquetteME(c,'le complément',880,340,60,{z:zoom(T,tCompl1,.45),coul:ORANGE});
      if(T>=tPlus1b) ligneFc45PE(c,T,880,510,[['+ 10',t10_1,J],['− 1',t1_1,J]],80,400);
      tab.maj(); return; }
    /* l'accroche : la rue du village, la porte, le vélo-cargo, Anaïs */
    c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,480); c.fillStyle='#adb5bd'; c.fillRect(-120,560,1300,240); c.fillStyle='#dee2e6'; c.fillRect(-120,520,1300,40);
    c.fillStyle='#ffe8cc'; c.fillRect(-80,150,330,370); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-100,150); c.lineTo(85,40); c.lineTo(270,150); c.fill();
    c.fillStyle='#1c7ed6'; c.fillRect(30,330,110,190); c.fillStyle='#fab005'; c.beginPath(); c.arc(120,430,7,0,7); c.fill(); c.fillStyle='#a5d8ff'; c.fillRect(170,220,60,60);
    if(T>=tColis0) caisseColisFc45PE(c,190,560,90,80,'');
    veloCargoFc45PE(c,560,640,1.05);
    anaisFc45PE(c,880,720,.95);
    if(T>=tAnais0) etiquetteME(c,'Anaïs',880,80,62,{z:zoom(T,tAnais0,.45),coul:BLEU});
    if(T>=tLivreuse0) etiquetteME(c,'livreuse à vélo',540,150,58,{z:zoom(T,tLivreuse0,.45),coul:ORANGE});
    if(T>=tCoeur0) etiquetteME(c,'par cœur',540,260,54,{z:zoom(T,tCoeur0,.45),coul:VERT});
    tab.maj();
  }
  /* Q1 : 6 caisses de 9 colis ; 6 × 10 = 60 ; 60 − 6 = 54 ; 56 = 7 × 8 */
  function question1(c,T){ const enR=T>=r1;
    if(enR||T>=t6Q) ligneFc45PE(c,T,210,80,[['6',enR?r1:t6Q,BL],['×',enR?r1:t9Q,B],['9',enR?r1:t9Q,OR],['=',enR?r1:tCombienQ,B],[enR&&T>=t54R?'54':'?',enR?r1:tCombienQ,enR&&T>=t54R?OK:RG]],80,480);
    if(!enR){ if(T>=t6Q) for(let i=0;i<6;i++){ if(i<3||T>=t9Q) caisseColisFc45PE(c,-5+(i%3)*180,i<3?400:600,170,150,T>=t9Q?'9':''); else caisseColisFc45PE(c,-5+(i%3)*180,600,170,150,''); }
      if(T>=tCombienQ) etiquetteME(c,'? colis',175,668,54,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    ligneFc45PE(c,T,210,250,[['6',t6R,BL],['×',tFoisR,B],['10',t10R,OR],['=',t60R,B],['60',t60R,J]],84,470);
    ligneFc45PE(c,T,210,400,[['60',tMoinsR,J],['−',tMoinsR,B],['6',t6R2,OR],['=',t54R,B],['54',t54R,OK]],84,470);
    if(T>=t56R) ligneFc45PE(c,T,210,580,[['56',t56R,RG,t7R],['=',t7R,B],['7',t7R,B],['×',tFoisR2,B],['8',t8R,B]],72,470);
  }
  /* Q2 : 100 − 78 ; 78 + 2 = 80 ; + 20 = 100 ; 2 + 20 = 22 ; 78 + 32 = 110 barré */
  function question2(c,T){ const enR=T>=r2;
    if(enR||T>=t100Q) ligneFc45PE(c,T,210,80,[['100',enR?r2:t100Q,BL],['−',enR?r2:t78Q,B],['78',enR?r2:t78Q,OR],['=',enR?r2:tCombienQ2,B],[enR&&T>=t22R?'22':'?',enR?r2:tCombienQ2,enR&&T>=t22R?OK:RG]],80,480);
    if(!enR){ if(T>=t100Q){ for(let k=0;k<3;k++) for(let i=0;i<3-k;i++) caisseColisFc45PE(c,-40+i*145+k*72.5,610-k*115,135,112,''); etiquetteME(c,'100 colis',105,205,58,{z:zoom(T,t100Q,.45),coul:BLEU}); }
      anaisFc45PE(c,430,690,.68);
      if(T>=t78Q) etiquetteME(c,'78 livrés',400,250,50,{z:zoom(T,t78Q,.45),coul:VERT});
      if(T>=tCombienQ2) etiquetteME(c,'? restent',105,662,50,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    const marques=[[78,'78',BL,r2]]; if(T>=t80R) marques.push([80,'80',J,t80R]); if(T>=t100R) marques.push([100,'100',OK,t100R]);
    const xv=droiteFc45PE(c,-70,425,320,76,100,marques,T,66,[83,97],[78,80,190]);
    bondFc45PE(c,xv,320,78,80,U(T,tPlusR,t2R+.3),'+ 2',44,56,{petit:true}); bondFc45PE(c,xv,320,80,100,U(T,tPlusR2,t20R+.3),'+ 20',120,58,{pont:true});
    if(T>=t22R) ligneFc45PE(c,T,210,470,[['2',t22R,OR],['+',t22R,B],['20',t22R,OR],['=',t22R,B],['22',t22R,OK]],80,470);
    if(T>=t32R) ligneFc45PE(c,T,210,580,[['78',t32R,RG],['+',t32R,B],['32',t32R,RG],['=',t110R,B],['110',t110R,RG]],70,500);
    if(T>=tDepasseR) ligneFc45PE(c,T,210,668,[['on dépasse',tDepasseR,RG],['100',tDepasseR+.35,RG]],58,500);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Anaïs a six caisses'),qa('de neuf colis.'),qa(`Combien de colis${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Anaïs doit livrer cent colis.'),qb('Elle en a livré'),qb('soixante-dix-huit. Combien'),qb(`en reste-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['56',tqa('A'),tqa('cinquante-six')],['54',tqa('B'),tqa('cinquante-quatre')],['63',tqa('C'),tqa('soixante-trois')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('6 × 10 − 6 = 54',[t6R,tFoisR,t10R,tMoinsR,t6R2,t54R,t54R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['32',tqb('A'),tqb('trente-deux')],['12',tqb('B'),tqb('douze')],['22',tqb('C'),tqb('vingt-deux')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('78 + 2 + 20 = 100',[tPlusR,tPlusR,t2R,tPlusR2,t20R,t100R,t100R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t57_1+.8,'Enchaîner<br>des calculs rapides');
  return { clips,FIN,titre:'Les colis de la livreuse à vélo',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pc,ra,df,q1,r1,q2,r2,ap,f],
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
