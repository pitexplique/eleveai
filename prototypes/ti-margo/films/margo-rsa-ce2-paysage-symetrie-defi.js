/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 81 : « Le portail du métallier » (micro ce2_symetrie_defi), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-symetrie-defi-paysage.json.
   Antoine, métallier (masque relevé, gants de cuir), soude les volutes d'un portail symétrique à deux battants.
   Défi : je plie, je compte les axes, je reporte à la même distance ; l'axe entre les battants ; un battant + son reflet = le portail.
   Q1 : plaque carrée et plaque rectangle, laquelle a le plus d'axes ? A le rectangle, 2 de plus ; B le carré, 2 de plus ; C autant → B (4 − 2 = 2).
   Q2 : une barre part de l'axe, 3 carreaux vers la gauche ; avec son reflet ? A 3, B 9, C 6 → C (3 + 3 = 6).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Sd81P.
   ============================================================ */

/* Une étiquette à plusieurs lignes (lignes centrées) */
function etiquetteLignesSd81P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* L'atelier : mur gris-bleu, sol de béton */
function atelierSd81PE(c){ c.fillStyle='#dbe4ee'; c.fillRect(-100,0,1260,720); c.fillStyle='#adb5bd'; c.fillRect(-100,600,1260,120);
  c.strokeStyle='#c3ccd6'; c.lineWidth=3; for(let x=-60;x<1160;x+=140){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,600); c.stroke(); } }
/* Une volute : spirale de fer forgé centrée en (x, y), rayon r ; sens = 1 ou −1 (miroir) ; lueur = halo jaune */
function voluteSd81P(c,x,y,r,{sens=1,lueur=0,coul='#343a40',lw=9}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.translate(x,y); c.scale(sens,1); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath();
  for(let a=0;a<=Math.PI*3.2;a+=.08){ const R=r*(1-a/(Math.PI*3.6)); const X=Math.cos(a+Math.PI)*R, Y=Math.sin(a+Math.PI)*R; a?c.lineTo(X,Y):c.moveTo(X,Y); }
  c.stroke(); c.restore(); }
/* LE BATTANT GAUCHE d'un portail dont l'axe est x = ax : largeur w, du haut y0 au bas y1 ; lueurs[k] = halo de la volute k.
   Le battant droit s'obtient en dessinant le gauche en miroir (portailSd81P). */
function battantSd81P(c,ax,y0,y1,w,{lueurs=[0,0,0]}={}){ const x0=ax-w, H=y1-y0;
  c.strokeStyle='#343a40'; c.lineWidth=12; c.lineJoin='round'; c.strokeRect(x0+6,y0+6,w-12,H-12);
  c.lineWidth=7; for(let k=1;k<5;k++){ const X=x0+k*w/5; c.beginPath(); c.moveTo(X,y0+6); c.lineTo(X,y1-6); c.stroke(); }
  c.lineWidth=9; c.beginPath(); c.moveTo(x0+6,y0+H*.5); c.lineTo(ax-6,y0+H*.5); c.stroke();
  /* pointes de lance en haut */
  c.fillStyle='#343a40'; for(let k=1;k<5;k++){ const X=x0+k*w/5; c.beginPath(); c.moveTo(X-11,y0+6); c.lineTo(X,y0-22); c.lineTo(X+11,y0+6); c.closePath(); c.fill(); }
  const V=[[x0+w*.3,y0+H*.24,w*.17],[x0+w*.7,y0+H*.76,w*.17],[x0+w*.62,y0+H*.3,w*.11]];
  V.forEach(([x,y,r],k)=>voluteSd81P(c,x,y,r,{lueur:lueurs[k]||0})); }
function portailSd81P(c,ax,y0,y1,w,{gauche=true,droite=true,lueurs=[0,0,0],reflet=1}={}){
  if(gauche) battantSd81P(c,ax,y0,y1,w,{lueurs});
  if(droite&&reflet>0){ c.save(); c.translate(ax,0); c.scale(-reflet,1); c.translate(-ax,0); battantSd81P(c,ax,y0,y1,w,{lueurs}); c.restore(); } }
/* ANTOINE, le métallier : masque de soudeur relevé sur le front, tablier de cuir, gros gants de cuir, chalumeau à la main gauche */
function antoineSd81PE(c,x,yBas,s=1,{T=0,etincelles=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0a370', CUIR='#8b5a2b';
  c.fillStyle='#343a40'; c.fillRect(-44,-170,36,170); c.fillRect(8,-170,36,170);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill();
  c.fillStyle=CUIR; c.beginPath(); c.roundRect(-56,-350,112,260,14); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.strokeRect(-32,-262,64,42);
  const lv=Math.sin(T*2.2)*6; c.strokeStyle='#495057'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-120,-300); c.lineTo(-168,-318+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(100,-290); c.lineTo(80,-220); c.stroke();
  /* le chalumeau tenu dans le gant : manche, buse, flamme bleue */
  c.save(); c.translate(-168,-318+lv); c.strokeStyle='#868e96'; c.lineWidth=12; c.beginPath(); c.moveTo(0,0); c.lineTo(-80,-10); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(-80,-10); c.lineTo(-108,-14); c.stroke();
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(-108,-24); c.lineTo(-150,-14); c.lineTo(-108,-4); c.closePath(); c.fill();
  if(etincelles){ c.strokeStyle='#ffd43b'; c.lineWidth=4; for(let k=0;k<9;k++){ const a=k*.7+T*5, L=18+((k*37+Math.floor(T*12)*13)%30);
    c.beginPath(); c.moveTo(-152+Math.cos(a)*8,-14+Math.sin(a)*8); c.lineTo(-152+Math.cos(a)*L,-14+Math.sin(a)*L); c.stroke(); } }
  c.restore();
  c.fillStyle=CUIR; c.beginPath(); c.arc(-168,-318+lv,24,0,7); c.arc(80,-218,24,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#6b3e1f'; c.beginPath(); c.arc(0,-486,52,Math.PI*1.05,Math.PI*1.95); c.fill();
  /* le masque de soudeur relevé : plaque sombre basculée sur le haut du crâne, petite vitre verte */
  c.save(); c.translate(0,-528); c.rotate(-.18); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-58,-34,116,52,16); c.fill();
  c.fillStyle='#2b8a3e'; c.fillRect(-30,-24,60,20); c.restore();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-466,6,0,7); c.arc(18,-466,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-448,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une plaque de métal (rectangle gris clair, reflet) */
function plaqueSd81P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x+6,y+8,w,h); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke();
  c.save(); c.globalAlpha=.6; c.strokeStyle='#fff'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.2,y+h*.35); c.lineTo(x+w*.35,y+h*.18); c.stroke(); c.restore(); }
/* L'établi vu de dessus : plateau de bois */
function etabliSd81P(c,x,y,w,h){ c.fillStyle='#b07a3f'; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.strokeStyle='#8a5a2b'; c.lineWidth=3;
  for(let Y=y+40;Y<y+h-10;Y+=46){ c.beginPath(); c.moveTo(x+10,Y); c.lineTo(x+w-10,Y); c.stroke(); } c.strokeStyle='#6b4423'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,14); c.stroke(); }
/* Une barre de métal soudée, de x1 à x2 (horizontale), centre y, épaisseur e ; nombres 1, 2, 3 au fil de n (cases de côté s) */
function barreSd81P(c,x1,x2,y,e,{n=0,s=55,coul='#868e96'}={}){ if(x2<=x1+1) return; c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x1+4,y-e/2+5,x2-x1,e);
  c.fillStyle=coul; c.fillRect(x1,y-e/2,x2-x1,e); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(x1,y-e/2+4,x2-x1,6);
  c.strokeStyle='#343a40'; c.lineWidth=4; c.strokeRect(x1,y-e/2,x2-x1,e);
  for(let k=0;k<3;k++){ const u=Math.max(0,Math.min(1,n-k)); if(u<=0) continue; c.globalAlpha=u; ecrire(c,String(k+1),x1+s*(k+.5),y+2,34,'#fff'); c.globalAlpha=1; } }

FILMS['symetrie-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.995,'01-defi':8.38,'02-portail':6.765,'03-moitie':5.93,'04-question':19.195,'04b-reponse':12.695,
    '05-question':18.815,'05b-reponse':14.15,'06-appris':12.855,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.2,'02-portail':1.2,'03-moitie':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,po,mo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAntoine0=m0('Antoine'), tMetal0=m0('métallier'), tSym0=m0('symétriques');
  const m1=(w,k=1)=>mot('01-defi',w,k), tPlie1=m1('plie'), tCompte1=m1('compte'), tReporte1=m1('reporte'), tDistance1=m1('distance');
  const m2=(w,k=1)=>mot('02-portail',w,k), tAxe2=m2("L'axe"), tBattants2=m2('battants'), tChaque2=m2('Chaque'), tGauche2=m2('gauche'), tDroite2=m2('droite');
  const m3=(w,k=1)=>mot('03-moitie',w,k), tBattant3=m3('battant'), tReflet3=m3('reflet'), tEntier3=m3('entier');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCarreeQ1=mq1('carrée'), tRectQ1=mq1('rectangle'), tPlusQ1=mq1("d'axes");
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tCarre1=mr1('carré'), tQuatre1=mr1('quatre'), tRect1=mr1('rectangle'), tDeuxRect1=mr1('deux'),
    tQuatreM1=mr1('quatre',2), tMoins1=mr1('moins'), tDeuxM1=mr1('deux',2), tDeuxP1=mr1('deux',3), tCotes1=mr1('côtés'), tDiag1=mr1('diagonales');
  const mq2=(w,k=1)=>mot('05-question',w,k), tBarreQ2=mq2('barre'), tTroisQ2=mq2('trois'), tGaucheQ2=mq2('gauche'), tEntiereQ2=mq2('entière');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tTrois2=mr2('Trois'), tReflet2=mr2('reflet'), tTroisD2=mr2('trois',2), tDroite2R=mr2('droite'),
    tTroisA=mr2('trois',3), tPlus2=mr2('plus'), tTroisB=mr2('trois',4), tSix2=mr2('six'), tMoitie2=mr2('moitié'), tNeuf2=mr2('neuf'), tFois2=mr2('fois'), tTroisF=mr2('trois',6);
  const mA=(w,k=1)=>mot('06-appris',w,k), tCarreA=mA('carré'), tDistA=mA('même'), tMoitieA=mA('moitié');
  const finTitre=tAntoine0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCarreA) ecrire(c,`carré${NBSP}: 4 axes, rectangle${NBSP}: 2`,528,250,58,OR);
      if(T>=tDistA) ecrire(c,"même distance, de l'autre côté",528,400,58,BL);
      if(T>=tMoitieA) ecrire(c,'la moitié + son reflet',528,550,64,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=mo){ /* 03 : un battant seul, puis son reflet qui s'ouvre depuis l'axe */
      atelierSd81PE(c); const ax=400, refl=T>=tReflet3?douxE(entreE(T,tReflet3,tReflet3+1)):0;
      portailSd81P(c,ax,170,560,250,{reflet:refl});
      if(refl>0) axeRSA(c,ax,130,ax,595,{u:1});
      if(T>=tBattant3) etiquetteME(c,'un battant',790,220,52,{z:zoom(T,tBattant3,.45),coul:BLEU});
      if(T>=tReflet3) etiquetteME(c,'+ son reflet',790,340,52,{z:zoom(T,tReflet3,.45),coul:ROUGE});
      if(T>=tEntier3) etiquetteME(c,'= le portail entier',790,470,44,{z:zoom(T,tEntier3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    if(T>=po){ /* 02 : le portail en grand ; l'axe entre les battants ; les volutes s'allument deux à deux */
      atelierSd81PE(c); const ax=400, k=T>=tChaque2?Math.min(2.99,(T-tChaque2)/((tDroite2+.4-tChaque2)/3)):-1;
      const lueurs=[0,1,2].map(i=>k>=i?1:0);
      portailSd81P(c,ax,160,560,250,{lueurs});
      if(T>=tAxe2) axeRSA(c,ax,125,ax,592,{u:entreE(T,tAxe2,tBattants2),lueur:T<tChaque2?1:0});
      if(T>=tAxe2) etiquetteME(c,"l'axe",790,180,58,{z:zoom(T,tAxe2,.45),coul:ROUGE});
      if(T>=tBattants2) etiquetteLignesSd81P(c,['entre les','2 battants'],860,330,44,{z:zoom(T,tBattants2,.45),coul:BLEU});
      if(T>=tGauche2) etiquetteME(c,'à gauche',260,650,46,{z:zoom(T,tGauche2,.45),coul:ORANGE});
      if(T>=tDroite2) etiquetteME(c,'à droite',540,650,46,{z:zoom(T,tDroite2,.45),coul:ORANGE});
      tab.maj(); return; }
    if(T>=de){ /* 01 : défi ! je plie, je compte les axes, je reporte à la même distance */
      atelierSd81PE(c);
      ecrire(c,`Défi${NBSP}!`,528,100,84*zoom(T,de,.4),ROSE);
      if(T>=tPlie1) etiquetteME(c,'je plie',528,250,62,{z:zoom(T,tPlie1,.45),coul:BLEU});
      if(T>=tCompte1) etiquetteME(c,'je compte les axes',528,390,62,{z:zoom(T,tCompte1,.45),coul:ROUGE});
      if(T>=tReporte1) etiquetteME(c,T>=tDistance1?'je reporte à la même distance':'je reporte',528,530,58,{z:zoom(T,tReporte1,.45),coul:VERT,lueur:T>=tDistance1?1:0});
      tab.maj(); return; }
    /* l'accroche : l'atelier, le portail, Antoine qui soude */
    atelierSd81PE(c); portailSd81P(c,380,200,560,230);
    antoineSd81PE(c,850,640,.9,{T});
    if(T>=tAntoine0) etiquetteME(c,'Antoine',850,80,58,{z:zoom(T,tAntoine0,.45),coul:BLEU});
    if(T>=tMetal0) etiquetteME(c,'métallier',380,110,60,{z:zoom(T,tMetal0,.45),coul:ORANGE});
    if(T>=tSym0) etiquetteME(c,'symétriques',380,650,56,{z:zoom(T,tSym0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : une plaque carrée et une plaque rectangle sur l'établi ; leurs axes */
  function question1(c,T){ const enR=T>=r1, SQ={x:38,y:170,w:220,h:220}, RE={x:280,y:220,w:214,h:120};
    atelierSd81PE(c); etabliSd81P(c,14,124,494,312);
    plaqueSd81P(c,SQ.x,SQ.y,SQ.w,SQ.h); plaqueSd81P(c,RE.x,RE.y,RE.w,RE.h);
    const mx=SQ.x+SQ.w/2, my=SQ.y+SQ.h/2, rx=RE.x+RE.w/2, ry=RE.y+RE.h/2, d=18;
    if(!enR){
      if(T>=tCarreeQ1) etiquetteME(c,'carrée',148,490,46,{z:zoom(T,tCarreeQ1,.45),coul:BLEU});
      if(T>=tRectQ1) etiquetteME(c,'rectangle',387,490,42,{z:zoom(T,tRectQ1,.45),coul:BLEU});
      if(T>=tPlusQ1) etiquetteME(c,`le plus d'axes${NBSP}?`,256,64,46,{z:zoom(T,tPlusQ1,.45),coul:ROSE,lueur:1});
      return; }
    /* le carré : 4 axes (2 médianes, 2 diagonales) ; le rectangle : 2 axes */
    const u=entreE(T,tCarre1,tQuatre1+.6), lD=T>=tDiag1?1:0;
    axeRSA(c,mx,SQ.y-d,mx,SQ.y+SQ.h+d,{u,lw:6}); axeRSA(c,SQ.x-d,my,SQ.x+SQ.w+d,my,{u,lw:6});
    axeRSA(c,SQ.x-d*.7,SQ.y-d*.7,SQ.x+SQ.w+d*.7,SQ.y+SQ.h+d*.7,{u,lw:6,coul:'#7048e8',lueur:lD}); axeRSA(c,SQ.x-d*.7,SQ.y+SQ.h+d*.7,SQ.x+SQ.w+d*.7,SQ.y-d*.7,{u,lw:6,coul:'#7048e8',lueur:lD});
    if(T>=tRect1){ const v=entreE(T,tRect1,tDeuxRect1+.5); axeRSA(c,rx,RE.y-d,rx,RE.y+RE.h+d,{u:v,lw:6}); axeRSA(c,RE.x-d,ry,RE.x+RE.w+d,ry,{u:v,lw:6}); }
    if(T>=tQuatre1) etiquetteME(c,'4 axes',148,490,44,{z:zoom(T,tQuatre1,.45),coul:VERT});
    else etiquetteME(c,'carrée',148,490,46,{coul:BLEU});
    if(T>=tDeuxRect1) etiquetteME(c,'2 axes',387,490,44,{z:zoom(T,tDeuxRect1,.45),coul:VERT});
    else etiquetteME(c,'rectangle',387,490,42,{coul:BLEU});
    if(T>=tQuatreM1){ const s=T>=tDeuxM1?(T>=tDeuxP1?'4 − 2 = 2':'4 − 2'):(T>=tMoins1?'4 −':'4'); ecrire(c,s,256,66,76,ROUGE); }
    if(T>=tCotes1) etiquetteLignesSd81P(c,[`4 côtés égaux${NBSP}:`,'les diagonales',T>=tDiag1?'sont des axes':''].filter(Boolean),256,T>=tDiag1?620:595,34,{z:zoom(T,tCotes1,.45),coul:'#5f3dc4',lueur:T>=tDiag1?1:0});
  }
  /* Q2 (x < 512) : le plan d'Antoine sur quadrillage ; la barre part de l'axe, 3 carreaux vers la gauche ; son reflet */
  function question2(c,T){ const enR=T>=r2, G={x:36,y:125,s:72,cols:6,rows:4}, ax=G.x+3*G.s, yb=G.y+1.5*G.s;
    atelierSd81PE(c); quadrillageRSA(c,G,{nombres:false,depart:0,lw:3});
    axeRSA(c,ax,G.y-28,ax,G.y+G.rows*G.s+28,{u:1});
    const nG=enR?Math.max(0,Math.min(3,(T-tTrois2)/((tReflet2-tTrois2)/3))):0;
    barreSd81P(c,ax-3*G.s,ax,yb,48,{n:nG,s:G.s});
    if(!enR){
      if(T>=tTroisQ2) etiquetteME(c,'← 3 carreaux',256,54,42,{z:zoom(T,tTroisQ2,.45),coul:ORANGE});
      if(T>=tEntiereQ2) etiquetteME(c,`la barre entière${NBSP}?`,256,482,50,{z:zoom(T,tEntiereQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tReflet2){ const u=douxE(entreE(T,tReflet2,tReflet2+.7)), nD=Math.max(0,Math.min(3,(T-tTroisD2)/((tDroite2R+.3-tTroisD2)/3)));
      c.save(); c.translate(ax,0); c.scale(-u,1); c.translate(-ax,0); barreSd81P(c,ax-3*G.s,ax,yb,48,{coul:'#74c0fc',s:G.s}); c.restore();
      if(u>=1) for(let k=0;k<3;k++){ const v=Math.max(0,Math.min(1,nD-k)); if(v>0){ c.globalAlpha=v; ecrire(c,String(k+1),ax+G.s*(k+.5),yb+2,38,'#fff'); c.globalAlpha=1; } } }
    if(T>=tTroisA){ const s=T>=tSix2?'3 + 3 = 6':(T>=tTroisB?'3 + 3':(T>=tPlus2?'3 +':'3')); ecrire(c,s,256,482,80,VERT); }
    if(T>=tMoitie2) etiquetteLignesSd81P(c,[`✗ 3${NBSP}:`,'la moitié seulement'],256,578,34,{z:zoom(T,tMoitie2,.45),coul:ROUGE});
    if(T>=tNeuf2) etiquetteME(c,T>=tFois2?'✗ 9 = 3 × 3':'✗ 9',256,672,40,{z:zoom(T,tNeuf2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Laquelle'); const phrase1=[qa('Laquelle a le plus'),qa(`d'axes de symétrie${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Avec'); const phrase2=[qb('Avec son reflet,'),qb('combien de carreaux'),qb(`mesure la barre entière${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le rectangle,<br>2 de plus',tqa('A',2),tqa('plus',2)],['le carré,<br>2 de plus',tqa('B'),tqa('plus',3)],['autant toutes<br>les deux',tqa('C'),tqa('deux',3)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('le carré, 2 de plus',[mr1('le',3),mr1('carré',2),tDeuxP1,mr1('de'),mr1('plus')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A',2),tqb('trois',2)],['9',tqb('B'),tqb('neuf')],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('3 + 3 = 6',[tTroisA,tPlus2,tTroisB,tSix2,tSix2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,po+3.8,'Défi de<br>symétrie');
  return { clips,FIN,titre:'Le portail du métallier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,po,mo,q1,r1,q2,r2,ap,f],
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
