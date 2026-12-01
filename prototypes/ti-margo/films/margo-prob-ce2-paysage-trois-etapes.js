/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 05 : « Le repas des singes » (micro ce2_probleme_trois_etapes), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-trois-etapes-paysage.json.
   4 seaux de 12 bananes, 15 pommes, les singes mangent 40 fruits : 4 × 12 = 48, 48 + 15 = 63, 63 − 40 = 23.
   Questions : 5 bottes de 20 branches, + 10, − 30 → B (80) ; 3 classes de 25, 5 absents, 2 parents → A (72).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe5p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Maya, la soigneuse (≈ 320 px à s = 1) : chemise kaki, short vert, bottes, casquette */
function soigneuseDe5p(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-34,-60,30,60,6); c.roundRect(4,-60,30,60,6); c.fill();
  c.fillStyle='#e0ac69'; c.fillRect(-28,-112,22,54); c.fillRect(6,-112,22,54);
  c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(-40,-150,80,46,8); c.fill();
  c.fillStyle='#c0a36e'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-255,84,112,20); c.fill(); c.stroke();
  c.fillStyle='#8a6d3b'; c.fillRect(-26,-225,18,16); c.fillRect(8,-225,18,16);
  c.strokeStyle='#c0a36e'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-240); c.lineTo(-56,-168); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-240); c.lineTo(38+Math.sin(a+1.6)*80,-240-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(38+Math.sin(a+1.6)*86,-240-Math.cos(a+1.6)*86,11,0,7); c.arc(-56,-164,11,0,7); c.fill();
  c.fillStyle='#e0ac69'; c.fillRect(-10,-272,20,20); c.beginPath(); c.arc(0,-296,36,0,7); c.fill();
  c.fillStyle='#7a4a2a'; c.beginPath(); c.ellipse(-30,-280,12,26,-.2,0,7); c.ellipse(30,-280,12,26,.2,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-296,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-286,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-310,37,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.ellipse(28,-312,32,8,0,0,7); c.fill();
  c.restore(); }
/* Un singe assis (centre x, y ; s) ; mange = tient une banane près de la bouche */
function singeDe5p(c,x,y,s=1,{T=0,k=0,mange=0}={}){ c.save(); c.translate(x,y+Math.sin(T*2+k)*3); c.scale(s,s);
  c.strokeStyle='#6f4518'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(30,30); c.bezierCurveTo(80,40,80,-20,60,-30); c.stroke();
  c.fillStyle='#8b5a2b'; c.beginPath(); c.ellipse(0,20,38,44,0,0,7); c.fill(); c.beginPath(); c.arc(0,-40,34,0,7); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*34,-44,13,0,7); c.fill(); c.fillStyle='#e8c39e'; c.beginPath(); c.arc(sx*34,-44,7,0,7); c.fill(); c.fillStyle='#8b5a2b'; }
  c.fillStyle='#e8c39e'; c.beginPath(); c.ellipse(0,-32,24,22,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,22,22,28,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*10,-44,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-30,9,.15*Math.PI,.85*Math.PI); c.stroke();
  if(mange){ c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2; c.beginPath(); c.ellipse(-26,-14,9,24,.6,0,7); c.fill(); c.stroke(); }
  c.lineCap='butt'; c.restore(); }
/* Une banane (centre x, y ; longueur L) */
function bananeDe5p(c,x,y,L,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2;
  c.beginPath(); c.moveTo(-L/2,0); c.quadraticCurveTo(0,L*.45,L/2,0); c.quadraticCurveTo(0,L*.22,-L/2,0); c.fill(); c.stroke();
  c.fillStyle='#5c3d0a'; c.fillRect(L/2-4,-4,6,6); c.restore(); }
/* Un seau de bananes (x, yBas ; largeur w), l'étiquette « 12 » */
function seauBananesDe5p(c,x,yBas,w,{z=1,lueur=0,n='12'}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w*.95; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-h*.7,w*.8,h*.9,0,0,7); c.fill(); }
  for(let i=0;i<6;i++) bananeDe5p(c,-w*.3+i*w*.12,-h-8+(i%2)*8,w*.55,-1.2+i*.45);
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.38,0); c.lineTo(-w*.38,0); c.closePath(); c.fill(); c.stroke();
  ecrire(c,n,0,-h*.45,w*.42,'#fff'); c.restore(); }
/* Une botte de branches (x, yBas ; largeur w), étiquette n */
function botteDe5p(c,x,yBas,w,{z=1,n='20',lueur=0,coul='#5c940d'}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w*1.6; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-h*.5,w*.75,h*.6,0,0,7); c.fill(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=5; for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(-w*.1+i*w*.03,0); c.lineTo(-w*.45+i*w*.15,-h); c.stroke(); }
  c.fillStyle=coul; for(let i=0;i<7;i++){ c.beginPath(); c.ellipse(-w*.45+i*w*.15,-h,w*.13,w*.2,-.5+i*.17,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.fillRect(-w*.3,-h*.42,w*.6,w*.16);
  ecrire(c,n,0,-h*.2,w*.42,'#fff'); c.restore(); }
/* Un grand arbre (tronc x, yBas) */
function arbreDe5p(c,x,yBas){ c.fillStyle='#8a5a2b'; c.fillRect(x-28,yBas-330,56,330); c.fillRect(x-150,yBas-300,140,22); c.fillRect(x,yBas-220,140,22);
  c.fillStyle='#2f9e44'; for(const [dx,dy,r] of [[-120,-360,90],[0,-420,110],[120,-350,95],[60,-290,70],[-80,-300,70]]){ c.beginPath(); c.arc(x+dx,yBas+dy,r,0,7); c.fill(); }
  c.fillStyle='#51cf66'; for(const [dx,dy,r] of [[-90,-390,40],[30,-450,45],[130,-380,40]]){ c.beginPath(); c.arc(x+dx,yBas+dy,r,0,7); c.fill(); } }
/* Un petit élève en tenue (icône) */
function petitEleveDe5p(c,x,y,s,coul){ c.fillStyle=coul; c.beginPath(); c.roundRect(x-12*s,y,24*s,28*s,8*s); c.fill(); c.fillStyle='#e0ac69'; c.beginPath(); c.arc(x,y-10*s,11*s,0,7); c.fill(); }

FILMS['trois-etapes']=function(outils){
  const DUR={'00-accroche':14.775,'01-etape1':6.465,'02-etape2':6.58,'03-etape3':9.55,'04-question':21.465,'04b-reponse':12.91,
    '05-question':21.41,'05b-reponse':11.395,'06-appris':10.72,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-etape3':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,e1,e2,e3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tMaya=m0('Maya'), tQuatre0=m0('quatre'), tDouze0=m0('douze'), tQuinze0=m0('quinze'), tMangent0=m0('mangent'), tQuarante0=m0('quarante'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-etape1',w,n), tEt1=m1('Étape'), tSeaux=m1('seaux'), t4=m1('Quatre'), tFois1=m1('fois'), t12=m1('douze'), t48=m1('quarante-huit');
  const m2=(w,n=1)=>mot('02-etape2',w,n), tEt2=m2('Étape'), tPommes2=m2('pommes'), t48b=m2('Quarante-huit'), tPlus2=m2('plus'), t15=m2('quinze'), t63=m2('soixante-trois');
  const m3=(w,n=1)=>mot('03-etape3',w,n), tEt3=m3('Étape'), tMangent3=m3('mangent'), t63b=m3('Soixante-trois'), tMoins3=m3('moins'), t40=m3('quarante'), t23=m3('vingt-trois'), tChaque=m3('Chaque'), tResultat=m3('résultat');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCinqQ=mq1('cinq'), tVingtQ=mq1('vingt'), tDixQ=mq1('dix'), tGir2=mq1('girafes',2), tTrenteQ=mq1('trente'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), t5r=mr1('Cinq'), tFoisR1=mr1('fois'), t20r=mr1('vingt'), t100r=mr1('cent'), t100rb=mr1('cent',2), tPlusR1=mr1('plus'), t10r=mr1('dix'), t110r=mr1('cent',3),
    t110rb=mr1('cent',4), tMoinsR1=mr1('moins'), t30r=mr1('trente'), t80r=mr1('quatre-vingts'), tA1=mr1('A');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ=mq2('Trois'), t25Q=mq2('vingt-cinq'), tCinqQ2=mq2('Cinq'), tDeuxQ=mq2('Deux'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), t3r=mr2('Trois'), tFoisR2=mr2('fois'), t25r=mr2('vingt-cinq'), t75r=mr2('soixante-quinze'), tMoinsR2=mr2('Moins'), t5r2=mr2('cinq'), t70r=mr2('soixante-dix'),
    tPlusR2=mr2('Plus'), t2r=mr2('deux'), t72r=mr2('soixante-douze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLongue=mA('longue'), tCoupe=mA('coupe'), tChaqueA=mA('Chaque'), tResA=mA('résultat'), tVerifie=mA('vérifie'), tQuestionA=mA('question');
  const finTitre=tJe-.08;

  const SX=[80,205,330,455];
  function decorDe5p(c,T){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,560,1056,160);
    c.fillStyle='#b2f2bb'; for(const [x,r] of [[150,90],[460,70]]){ c.beginPath(); c.arc(x,560,r,Math.PI,0); c.fill(); }
    arbreDe5p(c,900,640);
    const mangent=T>=e3&&T>=tMangent3&&T<q1;
    [[790,300],[920,230],[1010,330]].forEach(([x,y],k)=>singeDe5p(c,x,y,.95,{T,k,mange:mangent||(T<e1&&T>=tMangent0)?1:0}));
    const lue1=T>=e1&&T<e2&&T>=t4, lue2=T>=e2&&T<e3&&T>=tPommes2;
    SX.forEach((x,i)=>{ const t=tQuatre0+i*.15; if(T>=t) seauBananesDe5p(c,x,660,116,{z:T>=e1?1:zoom(T,t,.4),lueur:(lue1||lue2)?.8:0}); });
    if(T>=tQuinze0){ const z=T>=e1?1:zoom(T,tQuinze0,.4), lu=lue2?.8:0;
      c.save(); c.translate(620,660); c.scale(1.25*Math.min(1.1,z),1.25*Math.min(1.1,z));
      if(lu){ c.fillStyle='rgba(255,212,59,.4)'; c.beginPath(); c.ellipse(0,-60,120,90,0,0,7); c.fill(); }
      for(let j=0;j<3;j++) for(let i=0;i<5-j;i++) pommeE(c,-64+j*16+i*32,-92-j*26,17);
      c.fillStyle='#c08550'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-95,-90); c.lineTo(95,-90); c.lineTo(75,0); c.lineTo(-75,0); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let j=1;j<4;j++){ c.beginPath(); c.moveTo(-95+j*5,-90+j*22); c.lineTo(95-j*5,-90+j*22); c.stroke(); }
      ecrire(c,'15',0,-40,40,'#fff'); c.restore(); }
    soigneuseDe5p(c,770,690,.95,{T,bras:T>=tMaya&&T<tMaya+1.5?1:0});
  }
  /* les trois calculs, l'un sous l'autre, une icône à droite ; flèches du résultat vers le calcul suivant */
  const LY=[150,350,550];
  function etapes(c,T,ts,{fleches=-1,icones=true}={}){
    const L=[[['4','×','12','=','48'],[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]],
             [['48','+','15','=','63'],[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]],
             [['63','−','40','=','23'],[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]]];
    L.forEach(([tk,co],i)=>{ const y=LY[i]; if(!ts[i]||T<ts[i][0]) return;
      ecrire(c,'étape '+(i+1),140,y,44,CRAIE.jaune); formuleE(c,T,540,y,tk,ts[i],90,co);
      if(!icones) return;
      if(i===0){ seauBananesDe5p(c,880,y+70,92); seauBananesDe5p(c,990,y+70,92); }
      if(i===1){ c.save(); c.translate(930,y+60); for(let jj=0;jj<3;jj++) for(let ii=0;ii<5-jj;ii++) pommeE(c,-64+jj*16+ii*32,-92-jj*26,17);
        c.fillStyle='#c08550'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-95,-90); c.lineTo(95,-90); c.lineTo(75,0); c.lineTo(-75,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      if(i===2) singeDe5p(c,930,y+10,1.1,{T,mange:1}); });
    if(fleches>=0&&T>=fleches){ const u=entreE(T,fleches,fleches+.6); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=6;
      for(let i=0;i<2;i++){ const ax=725, ay=LY[i]+48, bx=345, by=LY[i+1]-50;
        c.beginPath(); c.moveTo(ax,ay); c.quadraticCurveTo(ax,by,ax+(bx-ax)*u,by); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(bx-4,by); c.lineTo(bx+18,by-12); c.lineTo(bx+18,by+12); c.closePath(); c.fill(); } } }
  }
  /* question 1 : 5 bottes de 20, une botte de 10 en plus ; les girafes en mangent 30 */
  function girafes(c,T){
    for(let i=0;i<5;i++){ const t=tCinqQ+i*.12; if(T>=t) botteDe5p(c,66+i*86,290,88,{z:zoom(T,t,.4),lueur:T>=r1&&T>=t5r&&T<t100rb?.7:0}); }
    if(T>=tCinqQ) pastilleDe5p(c,'5 bottes',150,335,58,{z:zoom(T,tCinqQ,.5)});
    if(T>=r1){ if(T>=tDixQ) pastilleDe5p(c,'+10',300,410,58,{coul:CRAIE.ok}); if(T>=tTrenteQ) pastilleDe5p(c,'−30',140,410,58,{coul:'#ff8787'}); }
    else {
    if(T>=tDixQ){ botteDe5p(c,330,500,72,{z:zoom(T,tDixQ,.4),n:'10',coul:'#82c91e'}); pastilleDe5p(c,'+10',430,420,58,{z:zoom(T,tDixQ,.5),coul:CRAIE.ok}); }
    if(T>=tTrenteQ){ const z=zoom(T,tTrenteQ,.4)*1.35; /* une tête de girafe qui mange */
      c.save(); c.translate(80,440); c.scale(Math.min(1.45,z),Math.min(1.45,z)); c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-14,-10,28,90,10); c.fill(); c.beginPath(); c.ellipse(0,-20,34,22,-.3,0,7); c.fill();
      c.fillStyle='#e67700'; for(const [u,v] of [[-6,20],[6,50],[-4,70]]){ c.beginPath(); c.arc(u,v,6,0,7); c.fill(); } c.fillStyle='#5c3d0a'; c.fillRect(-12,-56,6,20); c.fillRect(4,-56,6,20);
      c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-26,4,0,7); c.fill(); c.restore();
      pastilleDe5p(c,'−30',190,430,58,{z:zoom(T,tTrenteQ,.4),coul:'#ff8787'}); }
    }
    if(T<r1){ if(T>=tCombienQ1) ecrire(c,'?',300,600,140*zoom(T,tCombienQ1,.5),CRAIE.jaune); }
    else {
      const L=[[510,['5','×','20','=','100'],[t5r,tFoisR1,t20r,t100r,t100r],[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]],
               [595,['100','+','10','= ','110'],[t100rb,tPlusR1,t10r,t110r,t110r],[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]],
               [680,['110','−','30','=','80'],[t110rb,tMoinsR1,t30r,t80r,t80r],[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]]];
      L.forEach(([y,tk,ts,co],i)=>{ if(T<ts[0]) return; formuleE(c,T,255,y,tk,ts,62,co); });
      if(T>=tA1){ c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.beginPath(); c.roundRect(363,559,140,74,32); c.stroke(); }
    }
  }
  /* question 2 : 3 classes de 25 (3 barres), 5 absents, 2 parents */
  function visiteurs(c,T){ const COUL=['#ff8787','#74c0fc','#ffd43b'];
    for(let i=0;i<3;i++){ const t=tTroisQ+i*.15; if(T<t) continue; const x=30+i*150, z=zoom(T,t,.4);
      c.fillStyle='rgba(255,255,255,.1)'; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(x,90,140,150,10); c.fill(); c.stroke();
      for(let j=0;j<5;j++) petitEleveDe5p(c,x+20+j*25,130,.9,COUL[i]);
      if(T>=t25Q) ecrire(c,'25',x+70,205,60*zoom(T,t25Q,.4),CRAIE.blanc); }
    if(T>=tCinqQ2){ pastilleDe5p(c,'5 absents',125,320,56,{z:zoom(T,tCinqQ2,.5),coul:'#ff8787'}); }
    if(T>=tDeuxQ){ pastilleDe5p(c,'+2 parents',360,320,56,{z:zoom(T,tDeuxQ,.5),coul:CRAIE.ok}); }
    if(T<r2){ if(T>=tCombienQ2) ecrire(c,'?',240,480,140*zoom(T,tCombienQ2,.5),CRAIE.jaune); }
    else {
      const L=[[440,['3','×','25','=','75'],[t3r,tFoisR2,t25r,t75r,t75r],[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]],
               [530,['75','−','5','=','70'],[tMoinsR2,tMoinsR2,t5r2,t70r,t70r],[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.jaune]],
               [620,['70','+','2','=','72'],[tPlusR2,tPlusR2,t2r,t72r,t72r],[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]]];
      L.forEach(([y,tk,ts,co],i)=>{ if(T<ts[0]) return; formuleE(c,T,255,y,tk,ts,66,co); });
    }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* l'histoire longue, coupée en 3 étapes ; chaque étape part du résultat d'avant ; je vérifie */
      if(T>=tLongue){ const u=T>=tCoupe?entreE(T,tCoupe,tCoupe+.6):0; const w=900;
        for(let i=0;i<3;i++){ const x=78+i*(w/3)+i*26*u; c.fillStyle='rgba(255,255,255,.12)'; c.strokeStyle=u>0?CRAIE.jaune:CRAIE.blanc; c.lineWidth=5;
          c.beginPath(); c.roundRect(x,200,w/3-(u>0?10:0),110,u>0?18:4); c.fill(); c.stroke();
          if(u>=1) ecrire(c,'étape '+(i+1),x+w/6-5,256,62,CRAIE.jaune); else { c.fillStyle=CRAIE.gris; for(let k=0;k<3;k++) c.fillRect(x+20,230+k*26,w/3-40,8); } } }
      if(T>=tChaqueA){ const u=entreE(T,tResA,tResA+.6); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=7;
        for(let i=0;i<2;i++){ const x0=78+(i+1)*300+i*26-80, x1=x0+130; c.beginPath(); c.moveTo(x0,350); c.quadraticCurveTo((x0+x1)/2,420,x0+(x1-x0)*u,350); c.stroke(); }
        ecrire(c,'le résultat d’avant',528,470,58*zoom(T,tResA,.4),CRAIE.blanc); }
      if(T>=tVerifie) ecrire(c,'✓ j’ai répondu à la question ?',528,600,58*zoom(T,tVerifie,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ visiteurs(c,T); tab.maj(); return; }
    if(T>=q1){ girafes(c,T); tab.maj(); return; }

    if(T<e1){ decorDe5p(c,T);
      if(T>=tQuatre0) pastilleDe5p(c,'4 seaux',170,60,76,{z:zoom(T,tQuatre0,.5)});
      if(T>=tDouze0) pastilleDe5p(c,'12 bananes',500,60,76,{z:zoom(T,tDouze0,.5)});
      if(T>=tQuinze0) pastilleDe5p(c,'15 pommes',210,160,76,{z:zoom(T,tQuinze0,.5),coul:CRAIE.ok});
      if(T>=tQuarante0) pastilleDe5p(c,'−40',480,160,76,{z:zoom(T,tQuarante0,.5),coul:'#ff8787'});
      if(T>=tCombien0) ecrire(c,'?',640,165,110*zoom(T,tCombien0,.5),'#e8590c');
    } else {
      etapes(c,T,[[t4,tFois1,t12,t48,t48],T>=e2?[t48b,tPlus2,t15,t63,t63]:null,T>=e3?[t63b,tMoins3,t40,t23,t23]:null],{fleches:T>=e3?tResultat:-1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de branches reste‑t‑il ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de visiteurs ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['110',tqa('A',2),tqa('dix',2)],['80',tqa('B'),tqa('quatre-vingts')],['70',tqa('C'),tqa('soixante-dix')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[phraseE('5 × 20 = 100',[t5r,tFoisR1,t20r,t100r,t100r]),phraseE('100 + 10 = 110',[t100rb,tPlusR1,t10r,t110r,t110r]),phraseE('110 − 30 = 80',[t110rb,tMoinsR1,t30r,t80r,t80r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['72',tqb('A'),tqb('soixante-douze')],['75',tqb('B'),tqb('soixante-quinze')],['82',tqb('C'),tqb('quatre-vingt-deux')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[phraseE('3 × 25 = 75',[t3r,tFoisR2,t25r,t75r,t75r]),phraseE('75 − 5 = 70',[tMoinsR2,tMoinsR2,t5r2,t70r,t70r]),phraseE('70 + 2 = 72',[tPlusR2,tPlusR2,t2r,t72r,t72r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-etape3')-.3,'Trois<br>étapes');
  return { clips,FIN,titre:'Le repas des singes',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,e1,e2,e3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tChaque&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
