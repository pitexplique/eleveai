/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 43 : « Les poissons de la mareyeuse » (micro ce2_calcul_soustraire_9_19), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-moins-9-19-paysage.json.
   Louna, mareyeuse : 52 − 9 = 52 − 10 + 1 = 43 ; 83 − 29 = 83 − 30 + 1 = 54 ; 100 − 39 = 100 − 40 + 1 = 61.
   Q1 : 64 − 19 ? A 44, B 45, C 43 → B (44 = oublier de rajouter 1). Q2 : 91 − 39 ? A 52, B 50, C 51 → A (50 = − 1 au lieu de + 1).
   Droite des nombres (coupée quand l'écart est grand), bonds orange. Questions et réponses à x < 512. Ceinture blanche. Suffixe Fc43P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, instant du trait qui barre], …], centrée en cx, réduite si plus large que maxW */
function ligneFc43PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
/* pont = bords presque verticaux (le grand bond abrite le petit) ; petit = arc ± 1, trait épais, texte juste au-dessus */
function bondFc43PE(c,xv,Y,va,vb,u,txt,h=80,taille=54,{pont=false,petit=false}={}){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1, L=Math.abs(xb-xa);
  const forme=s=>{ if(!pont) return 4*s*(1-s); const k=Math.min(1,Math.min(s,1-s)*L/25); return k*k*(3-2*k); };
  c.strokeStyle='#ff922b'; c.lineWidth=petit?9:7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=120*u;i++){ const s=i/120, x=xa+(xb-xa)*s, y=Y-8-h*forme(s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-28); c.lineTo(xb+4*sg,Y-30); c.closePath(); c.fill();
    ecrire(c,txt,xm,petit?Y-h-40:Y-h-34,taille,'#ffa94d'); } }
/* La droite des nombres de a à b, de X0 à X1, graduée de 10 en 10, avec une COUPURE facultative [c1, c2] (tronçon replié en 70 px,
   deux traits obliques) : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc43PE(c,X0,X1,Y,a,b,marques,T,taille=58,coupe=null,unite=null){ /* unite = [u0, u1, largeur] : la graduation de l'unité élargie */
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
/* Un poisson (couleur, sens) */
function poissonFc43PE(c,x,y,L=90,coul='#adb5bd',d=1){ c.save(); c.translate(x,y); c.scale(d,1);
  c.fillStyle=coul; c.beginPath(); c.ellipse(0,0,L/2,L*.2,0,0,7); c.fill(); c.beginPath(); c.moveTo(-L*.42,0); c.lineTo(-L*.68,-L*.2); c.lineTo(-L*.68,L*.2); c.fill();
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(L*.05,L*.06,L*.32,L*.07,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(L*.3,-L*.04,L*.06,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(L*.31,-L*.04,L*.03,0,7); c.fill(); c.restore(); }
/* Une caisse de glace pleine de poissons (bois bleu, glace pilée) */
function caisseFc43PE(c,x,yBas,w,h,nPoissons=5){ c.fillStyle='#4dabf7'; c.fillRect(x-w/2,yBas-h,w,h); c.strokeStyle='#1971c2'; c.lineWidth=6; c.strokeRect(x-w/2,yBas-h,w,h);
  c.beginPath(); c.moveTo(x-w/2,yBas-h/2); c.lineTo(x+w/2,yBas-h/2); c.stroke();
  c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(x,yBas-h,w/2-4,22,0,Math.PI,0); c.fill();
  const C=['#adb5bd','#868e96','#ffa8a8','#ced4da','#a5d8ff'];
  for(let i=0;i<nPoissons;i++) poissonFc43PE(c,x-w/2+w*(i+.5)/nPoissons,yBas-h-10-(i%2)*18,Math.min(110,w/nPoissons*1.4),C[i%5],i%2?1:-1); }
/* Un seau (pour les poissons rendus) */
function seauFc43PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-60,-110); c.lineTo(60,-110); c.lineTo(46,0); c.lineTo(-46,0); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(0,-110,60,Math.PI,0); c.stroke(); c.restore(); }
/* LOUNA, la mareyeuse : pull bleu, grand tablier blanc, bottes blanches, gants orange, un poisson à la main */
function lounaFc43PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-230,36,120,8); c.roundRect(4,-230,36,120,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-46,-130,44,130,10); c.roundRect(2,-130,44,130,10); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=3; c.strokeRect(-46,-130,44,130); c.strokeRect(2,-130,44,130);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-50,-380,100,250,12); c.fill(); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.strokeRect(-50,-380,100,250);
  c.strokeStyle='#1c7ed6'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-80,-300); c.moveTo(46,-405); c.lineTo(80,-320); c.stroke();
  c.fillStyle='#f76707'; c.beginPath(); c.arc(-80,-296,17,0,7); c.arc(82,-316,17,0,7); c.fill();
  poissonFc43PE(c,110,-330,110,'#adb5bd',1);
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-508,45,Math.PI*.9,Math.PI*2.1); c.fill(); c.beginPath(); c.ellipse(-36,-470,14,36,.2,0,7); c.fill(); c.beginPath(); c.arc(-30,-540,20,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un bateau de pêche au loin */
function bateauFc43PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-90,0); c.lineTo(90,0); c.lineTo(66,40); c.lineTo(-70,40); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(-30,-46,60,46); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(40,0); c.lineTo(40,-90); c.lineTo(-60,-6); c.stroke(); c.restore(); }

FILMS['moins-9-19']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.355,'01-moins-9':11.11,'02-moins-29':11.715,'03-moins-39':7.165,'04-question':17.38,'04b-reponse':10.67,
    '05-question':18.08,'05b-reponse':11.06,'06-appris':9.32,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moins-9':1.2,'02-moins-29':1.2,'03-moins-39':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,m9,m29,m39,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:37px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLouna0=m0('Louna'), tMareyeuse0=m0('mareyeuse'), tPoisson0=m0('poisson'), tPecheurs0=m0('pêcheurs');
  const m1=(w,k=1)=>mot('01-moins-9',w,k), t52_1=m1('cinquante-deux'), t9_1=m1('neuf'), t9_1b=m1('neuf',2), tCest1=m1("c'est"), tEnl1=m1('enlever',2), t10_1=m1('dix'), tRaj1=m1('rajouter'), t1_1=m1('un'), t42_1=m1('quarante-deux'), t43_1=m1('quarante-trois');
  const m2=(w,k=1)=>mot('02-moins-29',w,k), t83_2=m2('quatre-vingt-trois'), t29_2=m2('vingt-neuf'), tEnl2=m2("J'enlève"), t30_2=m2('trente'), t53_2=m2('cinquante-trois'), tRaj2=m2('rajoute'), t1_2=m2('un'), tTrop2=m2('trop'), t54_2=m2('cinquante-quatre');
  const m3=(w,k=1)=>mot('03-moins-39',w,k), t100_3=m3('cent'), tMoins3=m3('moins'), t39_3=m3('trente-neuf'), t100_3b=m3('cent',2), tMoins3b=m3('moins',2), t40_3=m3('quarante'), t60_3=m3('soixante'), tPlus3=m3('plus'), t1_3=m3('un'), t61_3=m3('soixante',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), t64Q=mq1('soixante-quatre'), t19Q=mq1('dix-neuf'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tMoinsR=mr1('moins'), t20R=mr1('vingt'), t44R=mr1('quarante-quatre'), tPlusR=mr1('plus'), t1R=mr1('un'), t45R=mr1('quarante-cinq'),
    t44R2=mr1('quarante-quatre',2), tOublierR=mr1('oublier'), tRajR=mr1('rajouter'), t1R2=mr1('un',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), t91Q=mq2('Quatre-vingt-onze'), tCaisseQ=mq2('caisse'), t39Q=mq2('trente-neuf'), tPetitsQ=mq2('petits'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tMoinsR2=mr2('moins'), t40R2=mr2('quarante'), t51R=mr2('cinquante'), tPlusR2=mr2('plus'), t1R2b=mr2('un',2), t52R=mr2('cinquante-deux'),
    t50R=mr2('cinquante',2), tEnleveR=mr2('enlevé'), tLieuR=mr2('lieu'), tRajR2=mr2('rajouter');
  const mA=(w,k=1)=>mot('06-appris',w,k), t9A=mA('neuf'), t10A=mA('dix'), t1A=mA('un'), t29A=mA('vingt-neuf'), t30A=mA('trente'), t1A2=mA('un',2), tAvaisA=mA("j'avais"), t1A3=mA('un',3), tTropA=mA('trop');
  const finTitre=tLouna0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const U=(T,a,b)=>entreE(T,a,b);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc43PE(c,T,500,160,[['− 9',t9A,J],['=',t10A,B],['− 10',t10A,OR],['+ 1',t1A,OR]],96,900);
      ligneFc43PE(c,T,500,340,[['− 29',t29A,J],['=',t30A,B],['− 30',t30A,OR],['+ 1',t1A2,OR]],96,900);
      ligneFc43PE(c,T,500,520,[["j'avais enlevé",tAvaisA,B],['1',t1A3,J],['de trop',tTropA,B]],72,900);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=m39){ /* 03 : 100 − 39 = 100 − 40 + 1 = 61 */
      ligneFc43PE(c,T,500,80,[['100',t100_3,BL],['−',tMoins3,B],['39',t39_3,OR],['=',t61_3,B],['61',t61_3,OK]],92,900);
      if(T>=t100_3b) ligneFc43PE(c,T,500,180,[['− 39',t100_3b,J],['=',t100_3b,B],['− 40',t40_3,OR],['+ 1',t1_3,OR]],66,700);
      const xv=droiteFc43PE(c,80,900,410,55,100,[[100,'100',BL,t100_3],[60,'60',J,t60_3],[61,'61',OK,t61_3]],T,60,[65,95],[60,61,160]);
      bondFc43PE(c,xv,410,100,60,U(T,tMoins3b,t40_3+.3),'− 40',120,54,{pont:true}); bondFc43PE(c,xv,410,60,61,U(T,tPlus3,t1_3+.3),'+ 1',36,50,{petit:true});
      ligneFc43PE(c,T,500,630,[['100',t100_3b,BL],['−',tMoins3b,B],['40',t40_3,OR],['+',tPlus3,B],['1',t1_3,OR],['=',t61_3,B],['61',t61_3,OK]],88,900);
      tab.maj(); return; }
    if(T>=m29){ /* 02 : 83 − 29 = 83 − 30 + 1 = 54 */
      ligneFc43PE(c,T,500,80,[['83',t83_2,BL],['−',t29_2,B],['29',t29_2,OR],['=',t54_2,B],['54',t54_2,OK]],92,900);
      if(T>=tEnl2) ligneFc43PE(c,T,500,180,[['− 29',tEnl2,J],['=',tEnl2,B],['− 30',t30_2,OR],['+ 1',t1_2,OR],['un de trop',tTrop2,RG]],62,860);
      const xv=droiteFc43PE(c,80,900,410,50,90,[[83,'83',BL,t83_2],[53,'53',J,t53_2],[54,'54',OK,t54_2]],T,60,[57,80],[53,54,160]);
      bondFc43PE(c,xv,410,83,53,U(T,tEnl2,t30_2+.3),'− 30',120,54,{pont:true}); bondFc43PE(c,xv,410,53,54,U(T,tRaj2,t1_2+.3),'+ 1',36,50,{petit:true});
      ligneFc43PE(c,T,500,630,[['83',tEnl2,BL],['−',tEnl2,B],['30',t30_2,OR],['+',tRaj2,B],['1',t1_2,OR],['=',t54_2,B],['54',t54_2,OK]],88,900);
      tab.maj(); return; }
    if(T>=m9){ /* 01 : 52 − 9 = 52 − 10 + 1 = 43 */
      ligneFc43PE(c,T,500,80,[['52',t52_1,BL],['−',t9_1,B],['9',t9_1,OR],['=',t43_1,B],['43',t43_1,OK]],92,900);
      if(T>=t9_1b) ligneFc43PE(c,T,500,180,[['− 9',t9_1b,J],['=',tCest1,B],['− 10',t10_1,OR],['+ 1',t1_1,OR]],66,700);
      const xv=droiteFc43PE(c,80,900,410,40,60,[[52,'52',BL,t52_1],[42,'42',J,t42_1],[43,'43',OK,t43_1]],T,60,null,[42,43,160]);
      bondFc43PE(c,xv,410,52,42,U(T,tEnl1,t10_1+.3),'− 10',120,54,{pont:true}); bondFc43PE(c,xv,410,42,43,U(T,tRaj1,t1_1+.3),'+ 1',36,50,{petit:true});
      ligneFc43PE(c,T,500,630,[['52',tEnl1,BL],['−',tEnl1,B],['10',t10_1,OR],['+',tRaj1,B],['1',t1_1,OR],['=',t43_1,B],['43',t43_1,OK]],88,900);
      tab.maj(); return; }
    /* l'accroche : le quai, les bateaux au loin, les caisses de glace, Louna */
    c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,300); c.fillStyle='#1c7ed6'; c.fillRect(-120,230,1300,170); c.fillStyle='#ced4da'; c.fillRect(-120,400,1300,400);
    c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let x=-100;x<1200;x+=120){ c.beginPath(); c.moveTo(x,400); c.lineTo(x,800); c.stroke(); }
    bateauFc43PE(c,80,240,.9); bateauFc43PE(c,330,250,.7);
    caisseFc43PE(c,170,690,260,130,4); caisseFc43PE(c,500,690,260,130,4);
    lounaFc43PE(c,860,720,.95);
    if(T>=tLouna0) etiquetteME(c,'Louna',860,80,62,{z:zoom(T,tLouna0,.45),coul:BLEU});
    if(T>=tMareyeuse0) etiquetteME(c,'mareyeuse',560,150,58,{z:zoom(T,tMareyeuse0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : 64 − 19 ; réponse 64 − 20 + 1 = 45 ; 44 = oublier de rajouter 1 */
  function question1(c,T){ const enR=T>=r1;
    if(enR||T>=t64Q){ ligneFc43PE(c,T,210,80,[['64',enR?r1:t64Q,BL],['−',enR?r1:t19Q,B],['19',enR?r1:t19Q,OR],['=',enR?r1:tCombienQ,B],['?',enR?r1:tCombienQ,RG]],80,480); }
    const marques=[[64,'64',BL,enR?r1:t64Q]]; if(enR){ marques.push([44,'44',J,t44R]); marques.push([45,'45',OK,t45R]); }
    const YD=enR?330:260, xv=droiteFc43PE(c,-50,460,YD,40,70,marques,T,60,[48,60],enR?[44,45,150]:null);
    if(!enR){ if(T>=t64Q){ caisseFc43PE(c,90,690,260,140,4); etiquetteME(c,'64 poissons',70,420,46,{z:zoom(T,t64Q,.45),coul:BLEU}); }
      if(T>=t19Q){ poissonFc43PE(c,390,570,130,'#868e96',1); poissonFc43PE(c,390,660,130,'#ffa8a8',-1); etiquetteME(c,'19 vendus',392,480,44,{z:zoom(T,t19Q,.45),coul:ORANGE}); }
      return; }
    bondFc43PE(c,xv,YD,64,44,U(T,tMoinsR,t20R+.3),'− 20',120,54,{pont:true}); bondFc43PE(c,xv,YD,44,45,U(T,tPlusR,t1R+.3),'+ 1',34,48,{petit:true});
    ligneFc43PE(c,T,210,560,[['64',tMoinsR,BL],['−',tMoinsR,B],['20',t20R,OR],['+',tPlusR,B],['1',t1R,OR],['=',t45R,B],['45',t45R,OK]],70,470);
    if(T>=t44R2) ligneFc43PE(c,T,210,648,[['44',t44R2,RG,tOublierR],['oublier',tOublierR,B],['de rajouter',tRajR,B],['1',t1R2,J]],56,470);
  }
  /* Q2 : 91 − 39 ; réponse 91 − 40 + 1 = 52 ; 50 = − 1 au lieu de + 1 */
  function question2(c,T){ const enR=T>=r2;
    if(enR||T>=t91Q){ ligneFc43PE(c,T,210,80,[['91',enR?r2:t91Q,BL],['−',enR?r2:t39Q,B],['39',enR?r2:t39Q,OR],['=',enR?r2:tCombienQ2,B],['?',enR?r2:tCombienQ2,RG]],80,480); }
    const marques=[[91,'91',BL,enR?r2:t91Q]]; if(enR){ marques.push([51,'51',J,t51R]); marques.push([52,'52',OK,t52R]); }
    const YD=enR?330:260, xv=droiteFc43PE(c,-50,460,YD,45,95,marques,T,60,[56,86],enR?[51,52,150]:null);
    if(!enR){ if(T>=tCaisseQ){ caisseFc43PE(c,90,690,260,140,4); etiquetteME(c,'91 poissons',70,420,46,{z:zoom(T,tCaisseQ,.45),coul:BLEU}); }
      if(T>=t39Q){ seauFc43PE(c,390,640,1.35); poissonFc43PE(c,365,480,70,'#adb5bd',1); poissonFc43PE(c,415,462,70,'#ffa8a8',-1); etiquetteME(c,'39 rendus',392,380,44,{z:zoom(T,t39Q,.45),coul:ORANGE}); }
      if(T>=tPetitsQ) etiquetteME(c,'trop petits',392,690,40,{z:zoom(T,tPetitsQ,.45),coul:ROSE});
      return; }
    bondFc43PE(c,xv,YD,91,51,U(T,tMoinsR2,t40R2+.3),'− 40',120,54,{pont:true}); bondFc43PE(c,xv,YD,51,52,U(T,tPlusR2,t1R2b+.3),'+ 1',34,48,{petit:true});
    ligneFc43PE(c,T,210,560,[['91',tMoinsR2,BL],['−',tMoinsR2,B],['40',t40R2,OR],['+',tPlusR2,B],['1',t1R2b,OR],['=',t52R,B],['52',t52R,OK]],70,470);
    if(T>=t50R) ligneFc43PE(c,T,210,648,[['50',t50R,RG,tEnleveR],['− 1',tEnleveR,RG],['au lieu de',tLieuR,B],['+ 1',tRajR2,OK]],56,470);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Louna a soixante-quatre'),qa('poissons, elle en vend'),qa('dix-neuf. Combien'),qa(`lui en reste-t-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quatre-vingt-onze'),qb(`poissons dans la caisse${NBSP};`),qb('elle en rend trente-neuf,'),qb('trop petits. Combien'),qb(`en garde-t-elle${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['44',tqa('A'),tqa('quarante-quatre')],['45',tqa('B'),tqa('quarante-cinq')],['43',tqa('C'),tqa('quarante-trois')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('64 − 20 + 1 = 45',[tMoinsR,tMoinsR,t20R,tPlusR,t1R,t45R,t45R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['52',tqb('A'),tqb('cinquante-deux')],['50',tqb('B'),tqb('cinquante')],['51',tqb('C'),tqb('cinquante',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('91 − 40 + 1 = 52',[tMoinsR2,tMoinsR2,t40R2,tPlusR2,t1R2b,t52R,t52R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t43_1+.8,'Soustraire<br>9, 19, 29 ou 39');
  return { clips,FIN,titre:'Les poissons de la mareyeuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,m9,m29,m39,q1,r1,q2,r2,ap,f],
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
