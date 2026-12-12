/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 41 : « Les bûches de la livreuse de bois » (micro ce2_calcul_decompose), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-calcul-decompose-paysage.json.
   Maud, livreuse de bois : 47 + 35 = 47 + 30 + 5 = 82 ; 82 − 26 = 82 − 20 − 6 = 56 ; 56 + 8 = 56 + 4 + 4 = 64 (par 60).
   Q1 : 58 + 24 ? A 82, B 72, C 84 → A (58 + 20 + 4 = 82 ; 72 = oublier la dizaine de 8 + 4 = 12). Q2 : 93 − 47 ? A 54, B 56, C 46 → C (93 − 40 − 7 = 46 ; 54 = 7 − 3 à l'envers).
   Droite des nombres, bonds orange (dizaines puis unités). Questions et réponses à x < 512. Ceinture blanche. Suffixe Fc41P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc41PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width+(s==='✗'?esp:0),0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k*(s==='✗'?2:1); }); return X; }
/* La droite des nombres de a à b, de X0 à X1, graduée de 10 en 10 : marques = [[v, texte, couleur, instant]] ; renvoie x(v) */
function droiteFc41PE(c,X0,X1,Y,a,b,marques,T,taille=50){ const xv=v=>X0+(X1-X0)*(v-a)/(b-a);
  c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-16); c.lineTo(x,Y+16); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+18); c.lineTo(x,Y+22+dy); c.stroke(); }
    ecrire(c,txt,x,Y+52+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
function bondFc41PE(c,xv,Y,va,vb,u,txt,h=80,taille=50){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1;
  c.strokeStyle='#ff922b'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-28); c.lineTo(xb+6*sg,Y-30); c.closePath(); c.fill();
    ecrire(c,txt,xm,Y-h-34,taille,'#ffa94d'); } }
/* Une bûche vue de bout */
function bucheFc41PE(c,x,y,r){ c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#e0b973'; c.beginPath(); c.arc(x,y,r*.8,0,7); c.fill();
  c.strokeStyle='#b08048'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r*.5,0,7); c.stroke(); c.beginPath(); c.arc(x,y,r*.22,0,7); c.stroke(); }
/* Le tas de bûches (rangées en pyramide) */
function tasFc41PE(c,x,yBas,rangs,r=26){ for(let k=0;k<rangs;k++){ const n=rangs-k; for(let i=0;i<n;i++) bucheFc41PE(c,x+(i-(n-1)/2)*2*r,yBas-r-k*r*1.75,r); } }
/* Le camion de livraison */
function camionFc41PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-200,-150,260,110,8); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(64,-150,110,110,14); c.fill();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(100,-136,60,44,6); c.fill();
  c.fillStyle='#212529'; for(const xx of [-140,10,120]){ c.beginPath(); c.arc(xx,-36,32,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const xx of [-140,10,120]){ c.beginPath(); c.arc(xx,-36,12,0,7); c.fill(); }
  for(let i=0;i<5;i++) bucheFc41PE(c,-175+i*50,-172,22); for(let i=0;i<4;i++) bucheFc41PE(c,-150+i*50,-208,22);
  c.restore(); }
/* MAUD, la livreuse de bois : chemise à carreaux rouges, salopette, gants, une bûche sous le bras */
function maudFc41PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#5c7cfa'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=4; for(let i=-40;i<=40;i+=24){ c.beginPath(); c.moveTo(i,-428); c.lineTo(i,-202); c.stroke(); } for(let y=-410;y<-210;y+=24){ c.beginPath(); c.moveTo(-54,y); c.lineTo(54,y); c.stroke(); }
  c.fillStyle='#5c7cfa'; c.beginPath(); c.roundRect(-42,-340,84,140,10); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-80,-300); c.moveTo(46,-405); c.lineTo(70,-310); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-80,-296,17,0,7); c.arc(70,-306,17,0,7); c.fill();
  c.save(); c.translate(90,-330); c.rotate(.2); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-20,-70,40,140,16); c.fill(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#d9480f'; c.beginPath(); c.arc(0,-506,44,Math.PI*.95,Math.PI*2.05); c.fill(); c.beginPath(); c.ellipse(38,-468,16,40,-.2,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['calcul-decompose']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.585,'01-somme':14.55,'02-difference':11.125,'03-dizaine-ronde':9.01,'04-question':16.64,'04b-reponse':12.665,
    '05-question':18.595,'05b-reponse':12.34,'06-appris':8.08,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-somme':1.2,'02-difference':1.2,'03-dizaine-ronde':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,so,di,dr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:40px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMaud0=m0('Maud'), tLivreuse0=m0('livreuse'), tTas0=m0('tas'), tLivre0=m0('livre');
  const m1=(w,k=1)=>mot('01-somme',w,k), t47_1=m1('quarante-sept'), t35_1=m1('trente-cinq'), tDiz1=m1('dizaines'), t47_1b=m1('quarante-sept',2), tPlus1=m1('plus'), t30_1=m1('trente'), t77_1=m1('soixante-dix-sept'),
    tUnit1=m1('unités'), tPlus1b=m1('plus',2), t5_1=m1('cinq'), t82_1=m1('quatre-vingt-deux');
  const m2=(w,k=1)=>mot('02-difference',w,k), t26_2=m2('vingt-six'), tDiz2=m2('dizaines'), t82_2=m2('quatre-vingt-deux'), tMoins2=m2('moins'), t20_2=m2('vingt'), t62_2=m2('soixante-deux'),
    tUnit2=m2('unités'), tMoins2b=m2('moins',2), t6_2=m2('six'), t56_2=m2('cinquante-six');
  const m3=(w,k=1)=>mot('03-dizaine-ronde',w,k), t8_3=m3('huit'), t56_3=m3('cinquante-six'), t60_3=m3('soixante'), tPlus3=m3('plus'), t4_3=m3('quatre'), tEncore3=m3('encore'), t4_3b=m3('quatre',2), t64_3=m3('Soixante-quatre');
  const mq1=(w,k=1)=>mot('04-question',w,k), t58Q=mq1('cinquante-huit'), t24Q=mq1('vingt-quatre'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), t58R=mr1('Cinquante-huit'), tPlusR=mr1('plus'), t20R=mr1('vingt'), t78R=mr1('soixante-dix-huit'), tPlusR2=mr1('plus',2), t4R=mr1('quatre'), t82R=mr1('quatre-vingt-deux'),
    t72R=mr1('Soixante-douze'), tDizR=mr1('dizaine'), t8R=mr1('huit'), tPlusR3=mr1('plus',3), t4R2=mr1('quatre',2), t12R=mr1('douze');
  const mq2=(w,k=1)=>mot('05-question',w,k), t93Q=mq2('quatre-vingt-treize'), tCamionQ=mq2('camion'), t47Q=mq2('quarante-sept'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), t93R=mr2('Quatre-vingt-treize'), tMoinsR=mr2('moins'), t40R=mr2('quarante'), t53R=mr2('cinquante-trois'), tMoinsR2=mr2('moins',2), t7R=mr2('sept'), t46R=mr2('quarante-six'),
    t54R=mr2('Cinquante-quatre'), t7R2=mr2('sept',2), tMoinsR3=mr2('moins',3), t3R=mr2('trois'), tEnversR=mr2("l'envers");
  const mA=(w,k=1)=>mot('06-appris',w,k), tDizA=mA('dizaines'), tUnitA=mA('unités'), tPasseA=mA('passe'), tRondeA=mA('ronde'), tAideA=mA('aide');
  const finTitre=tMaud0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const U=(T,a,b)=>entreE(T,a,b);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc41PE(c,T,500,150,[['① les dizaines',tDizA,BL]],84,900);
      ligneFc41PE(c,T,500,330,[['② les unités',tUnitA,OR]],84,900);
      ligneFc41PE(c,T,500,510,[['③ la dizaine ronde',tRondeA,J],['si ça aide',tAideA,B]],72,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=dr){ /* 03 : 56 + 8 par 60 */
      ligneFc41PE(c,T,500,80,[['56',t56_3,BL],['+',t56_3,B],['8',t56_3,OR],['=',t64_3,B],['64',t64_3,OK]],92,900);
      const xv=droiteFc41PE(c,80,900,400,50,70,[[56,'56',BL,t56_3],[60,'60',J,t60_3],[64,'64',OK,t64_3]],T,60);
      bondFc41PE(c,xv,400,56,60,U(T,tPlus3,t4_3+.3),'+ 4',70,56); bondFc41PE(c,xv,400,60,64,U(T,tEncore3,t4_3b+.3),'+ 4',70,56);
      if(T>=t60_3&&T<tPlus3) etiquetteME(c,'la dizaine ronde',500,240,54,{z:zoom(T,t60_3,.45),coul:ORANGE});
      ligneFc41PE(c,T,500,600,[['56',tPlus3,BL],['+',tPlus3,B],['4',t4_3,OR],['+',tEncore3,B],['4',t4_3b,OR],['=',t64_3,B],['64',t64_3,OK]],88,900);
      tab.maj(); return; }
    if(T>=di){ /* 02 : 82 − 26 = 82 − 20 − 6 = 56 */
      ligneFc41PE(c,T,500,80,[['82',di,BL],['−',t26_2,B],['26',t26_2,OR],['=',t56_2,B],['56',t56_2,OK]],92,900);
      const xv=droiteFc41PE(c,80,900,400,50,90,[[82,'82',BL,di],[62,'62',J,t62_2],[56,'56',OK,t56_2,46]],T,60);
      bondFc41PE(c,xv,400,82,62,U(T,tMoins2,t20_2+.3),'− 20',100,56); bondFc41PE(c,xv,400,62,56,U(T,tMoins2b,t6_2+.3),'− 6',60,56);
      if(T>=tDiz2&&T<tUnit2) etiquetteME(c,"d'abord les dizaines",500,168,48,{z:zoom(T,tDiz2,.45),coul:BLEU});
      if(T>=tUnit2) etiquetteME(c,'puis les unités',500,168,48,{z:zoom(T,tUnit2,.45),coul:ORANGE});
      ligneFc41PE(c,T,500,600,[['82',t82_2,BL],['−',tMoins2,B],['20',t20_2,OR],['−',tMoins2b,B],['6',t6_2,OR],['=',t56_2,B],['56',t56_2,OK]],88,900);
      tab.maj(); return; }
    if(T>=so){ /* 01 : 47 + 35 = 47 + 30 + 5 = 82 */
      ligneFc41PE(c,T,500,80,[['47',t47_1,BL],['+',t35_1,B],['35',t35_1,OR],['=',t82_1,B],['82',t82_1,OK]],92,900);
      const xv=droiteFc41PE(c,80,900,400,40,90,[[47,'47',BL,t47_1b],[77,'77',J,t77_1],[82,'82',OK,t82_1,46]],T,60);
      bondFc41PE(c,xv,400,47,77,U(T,tPlus1,t30_1+.3),'+ 30',100,56); bondFc41PE(c,xv,400,77,82,U(T,tPlus1b,t5_1+.3),'+ 5',60,56);
      if(T>=tDiz1&&T<tUnit1) etiquetteME(c,"d'abord les dizaines",500,168,48,{z:zoom(T,tDiz1,.45),coul:BLEU});
      if(T>=tUnit1) etiquetteME(c,'puis les unités',500,168,48,{z:zoom(T,tUnit1,.45),coul:ORANGE});
      ligneFc41PE(c,T,500,600,[['47',t47_1b,BL],['+',tPlus1,B],['30',t30_1,OR],['+',tPlus1b,B],['5',t5_1,OR],['=',t82_1,B],['82',t82_1,OK]],88,900);
      tab.maj(); return; }
    /* l'accroche : la cour à bois, le tas, le camion, Maud */
    c.fillStyle='#d3f9d8'; c.fillRect(-120,-60,1300,820); c.fillStyle='#8ce99a'; c.fillRect(-120,520,1300,260);
    c.fillStyle='#2b8a3e'; for(const [x,y,r] of [[-40,200,90],[60,150,110],[190,210,90]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#6b4423'; c.fillRect(40,240,40,300);
    if(T>=tTas0) tasFc41PE(c,240,640,5,28);
    camionFc41PE(c,600,660,1); maudFc41PE(c,920,720,.95);
    if(T>=tMaud0) etiquetteME(c,'Maud',860,70,62,{z:zoom(T,tMaud0,.45),coul:BLEU});
    if(T>=tLivreuse0) etiquetteME(c,'livreuse de bois',560,165,54,{z:zoom(T,tLivreuse0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : 58 + 24 ; réponse 58 + 20 + 4 = 82 ; 72 = oublier la dizaine de 8 + 4 = 12 */
  function question1(c,T){ const enR=T>=r1;
    if(enR||T>=t58Q){ ligneFc41PE(c,T,210,80,[['58',enR?r1:t58Q,BL],['+',enR?r1:t24Q,B],['24',enR?r1:t24Q,OR],['=',enR?r1:tCombienQ,B],['?',enR?r1:tCombienQ,RG]],80,480); }
    const marques=[[58,'58',BL,enR?r1:t58Q]]; if(enR){ marques.push([78,'78',J,t78R]); marques.push([82,'82',OK,t82R,70]); }
    const xv=droiteFc41PE(c,-50,460,260,50,90,marques,T,60);
    if(!enR){ if(T>=tCombienQ) etiquetteME(c,'? bûches en tout',210,400,46,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); if(T>=t58Q) tasFc41PE(c,210,700,3,36); return; }
    bondFc41PE(c,xv,260,58,78,U(T,tPlusR,t20R+.3),'+ 20',70,54); bondFc41PE(c,xv,260,78,82,U(T,tPlusR2,t4R+.3),'+ 4',45,54);
    ligneFc41PE(c,T,210,560,[['58',tPlusR,BL],['+',tPlusR,B],['20',t20R,OR],['+',tPlusR2,B],['4',t4R,OR],['=',t82R,B],['82',t82R,OK]],70,470);
    if(T>=t72R) ligneFc41PE(c,T,210,640,[['72',t72R,RG],['✗',tDizR,RG],['8',t8R,B],['+',tPlusR3,B],['4',t4R2,B],['=',t12R,B],['12',t12R,J]],60,470);
  }
  /* Q2 : 93 − 47 ; réponse 93 − 40 − 7 = 46 ; 54 = 7 − 3 à l'envers */
  function question2(c,T){ const enR=T>=r2;
    if(enR||T>=t93Q){ ligneFc41PE(c,T,210,80,[['93',enR?r2:t93Q,BL],['−',enR?r2:t47Q,B],['47',enR?r2:t47Q,OR],['=',enR?r2:tCombienQ2,B],['?',enR?r2:tCombienQ2,RG]],80,480); }
    const marques=[[93,'93',BL,enR?r2:t93Q]]; if(enR){ marques.push([53,'53',J,t53R]); marques.push([46,'46',OK,t46R,70]); }
    const xv=droiteFc41PE(c,-50,460,260,40,100,marques,T,60);
    if(!enR){ if(T>=tCamionQ) camionFc41PE(c,240,704,1.1); if(T>=tCombienQ2) etiquetteME(c,'? bûches restent',210,398,46,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1}); return; }
    bondFc41PE(c,xv,260,93,53,U(T,tMoinsR,t40R+.3),'− 40',70,54); bondFc41PE(c,xv,260,53,46,U(T,tMoinsR2,t7R+.3),'− 7',45,54);
    ligneFc41PE(c,T,210,560,[['93',tMoinsR,BL],['−',tMoinsR,B],['40',t40R,OR],['−',tMoinsR2,B],['7',t7R,OR],['=',t46R,B],['46',t46R,OK]],70,470);
    if(T>=t54R) ligneFc41PE(c,T,210,640,[['54',t54R,RG],['✗',t7R2,RG],['7',t7R2,B],['−',tMoinsR3,B],['3',t3R,B],["à l'envers",tEnversR,RG]],56,470);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Maud empile'),qa('cinquante-huit bûches,'),qa('puis vingt-quatre.'),qa(`Combien en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Maud a quatre-vingt-treize'),qb('bûches. Un camion en'),qb('emporte quarante-sept.'),qb(`Combien en reste-t-il${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['82',tqa('A'),tqa('quatre-vingt-deux')],['72',tqa('B'),tqa('soixante-douze')],['84',tqa('C'),tqa('quatre-vingt-quatre')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('58 + 20 + 4 = 82',[tPlusR,tPlusR,t20R,tPlusR2,t4R,t82R,t82R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['54',tqb('A'),tqb('cinquante-quatre')],['56',tqb('B'),tqb('cinquante-six')],['46',tqb('C'),tqb('quarante-six')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('93 − 40 − 7 = 46',[tMoinsR,tMoinsR,t40R,tMoinsR2,t7R,t46R,t46R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t82_1+.8,'Calculer<br>en décomposant');
  return { clips,FIN,titre:'Les bûches de la livreuse de bois',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,so,di,dr,q1,r1,q2,r2,ap,f],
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
