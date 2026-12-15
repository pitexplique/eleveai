/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 82 : « Le robot de la magasinière » (micro ce2_algo_instruction), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-programme-paysage.json.
   Nadia, magasinière (gilet jaune, chaussures de sécurité), scanne des colis ; un petit robot plat suit un programme sur le sol quadrillé.
   Un programme = une liste d'instructions, de haut en bas, dans l'ordre ; avancer puis tourner ≠ tourner puis avancer.
   Q1 : avancer de 2 cases, puis de 3, tout droit : en tout ? A 5, B 2, C 3 → A (2 + 3 = 5).
   Q2 : il regarde vers la droite ; avancer de 3, tourner à gauche, avancer de 2 : quel colis ? → C (3 → puis 2 ↑) ; A = tourné à droite ; B = nombres échangés.
   Le chemin n'est PAS dessiné avant la réponse. Questions et réponses à x < 512. Ceinture blanche. Suffixe Pr82P.
   ============================================================ */

function etiquetteLignesPr82P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* L'entrepôt : mur, grandes étagères chargées de colis, sol gris */
function entrepotPr82PE(c,{etageres=true}={}){ c.fillStyle='#e9ecef'; c.fillRect(-100,0,1260,720); c.fillStyle='#ced4da'; c.fillRect(-100,600,1260,120);
  if(!etageres) return;
  for(const x0 of [20,560]){ c.fillStyle='#1c7ed6'; c.fillRect(x0,120,16,480); c.fillRect(x0+460,120,16,480);
    c.fillStyle='#f76707'; for(const y of [220,380,540]) c.fillRect(x0,y,476,14);
    for(const [k,y] of [[0,220],[1,380],[2,540]]) for(let i=0;i<4;i++){ const w=70+((i*31+k*17)%40), h=60+((i*23+k*11)%30); colisPr82P(c,x0+40+i*108,y-h,w,h); } } }
/* Un colis en carton : (x, y) = coin haut gauche ; lueur = halo */
function colisPr82P(c,x,y,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-12,y-12,w+24,h+24,12); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+4,y+5,w,h); c.fillStyle='#d9a066'; c.fillRect(x,y,w,h); c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.strokeRect(x,y,w,h);
  c.fillStyle='#e9c48b'; c.fillRect(x+w*.42,y,w*.16,h); }
/* Le sol quadrillé : G = {x, y, s, cols, rows} en CASES ; centre de la case (i, j), j depuis le bas */
function solPr82P(c,G,{fond='#f1f3f5'}={}){ const {x,y,s,cols,rows}=G; c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(x+6,y+8,cols*s,rows*s);
  c.fillStyle=fond; c.fillRect(x,y,cols*s,rows*s); c.strokeStyle='#868e96'; c.lineWidth=3;
  for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); }
  c.strokeStyle='#fab005'; c.lineWidth=6; c.strokeRect(x,y,cols*s,rows*s); }
const casePr82=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-1-j+.5)*G.s];
/* La trace d'un chemin déjà parcouru : liste de cases [[i, j], …] en pointillés de couleur */
function tracePr82P(c,G,pts,{coul='#1c7ed6',lw=7}={}){ if(pts.length<2) return; c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.setLineDash([16,10]); c.lineCap='round'; c.beginPath();
  pts.forEach((p,k)=>{ const [x,y]=casePr82(G,...p); k?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); c.restore(); }
/* NADIA, la magasinière : queue de cheval, gilet jaune à bandes, chaussures de sécurité, scanner à la main */
function nadiaPr82PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.fillRect(-44,-170,36,160); c.fillRect(8,-170,36,160);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-58,-20,58,22,8); c.roundRect(4,-20,58,22,8); c.fill(); c.fillStyle='#868e96'; c.fillRect(-58,-20,14,22); c.fillRect(48,-20,14,22);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-62,-390,124,230,18); c.fill(); c.fillStyle='#e9ecef'; c.fillRect(-62,-300,124,14); c.fillRect(-62,-240,124,14);
  const lv=Math.sin(T*2.4)*6; c.strokeStyle='#495057'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-120,-310); c.lineTo(-160,-350+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(100,-290); c.lineTo(80,-220); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-160,-352+lv,17,0,7); c.arc(80,-218,17,0,7); c.fill();
  /* le scanner : poignée noire, tête grise, rayon rouge */
  c.save(); c.translate(-160,-352+lv); c.fillStyle='#212529'; c.fillRect(-12,-4,24,44); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-30,-26,46,26,8); c.fill();
  c.strokeStyle='rgba(240,62,62,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-14); c.lineTo(-90,-6); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-484,53,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(56,-470,16,44,.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-468,6,0,7); c.arc(18,-468,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le robot plat à roulettes vu de dessus : pionRSA + deux roues */
function robotPr82P(c,x,y,a,{r=30}={}){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#343a40'; c.fillRect(-r*.7,-r*1.18,r*1.4,r*.3); c.fillRect(-r*.7,r*.88,r*1.4,r*.3); c.restore();
  pionRSA(c,x,y,{r,dir:a,coul:'#f59f00'}); }

FILMS['programme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.98,'01-programme':7.98,'02-suivre':9.21,'03-ordre':7.975,'04-question':18.595,'04b-reponse':11.245,
    '05-question':17.615,'05b-reponse':18.405,'06-appris':11.645,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-programme':1.2,'02-suivre':1.2,'03-ordre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pg,su,or,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tNadia0=m0('Nadia'), tMag0=m0('magasinière'), tColis0=m0('colis'), tRobot0=m0('robot'), tProg0=m0('programme');
  const m1=(w,k=1)=>mot('01-programme',w,k), tListe1=m1('liste'), tUne1=m1('une',2), tUne1b=m1('une',3), tHaut1=m1('haut'), tOrdre1=m1("l'ordre");
  const m2=(w,k=1)=>mot('02-suivre',w,k), tAv2=m2('Avancer'), tCases2=m2('cases'), tTourner2=m2('Tourner'), tGauche2=m2('gauche'), tAvB2=m2('Avancer',2), tTrois2=m2('trois'), tCasesB2=m2('cases',2), tEtag2=m2("l'étagère");
  const m3=(w,k=1)=>mot('03-ordre',w,k), tAv3=m3('avancer'), tTou3=m3('tourner'), tTouB3=m3('tourner',2), tAvB3=m3('avancer',2), tEndroit3=m3('endroit');
  const mq1=(w,k=1)=>mot('04-question',w,k), tAvQ1=mq1('avancer'), tAvBQ1=mq1('avancer',2), tDroitQ1=mq1('droit'), tToutQ1=mq1('tout',2);
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tDeux1=mr1('Deux'), tAdd1=mr1("s'additionnent"), tDeuxP1=mr1('deux',2), tPlus1=mr1('plus'), tTroisP1=mr1('trois'), tCinq1=mr1('cinq'), tInstr1=mr1('instructions');
  const mq2=(w,k=1)=>mot('05-question',w,k), tDroiteQ2=mq2('droite'), tAvQ2=mq2('avancer'), tTouQ2=mq2('tourner'), tAvBQ2=mq2('avancer',2), tColisQ2=mq2('colis');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tTrois2R=mr2('Trois'), tDroite2R=mr2('droite'), tTou2=mr2('Tourner'), tGauche2R=mr2('gauche'), tHaut2=mr2('haut'),
    tPuis2=mr2('Puis'), tHautB2=mr2('haut',2), tC2b=mr2('C',2), tTourne2=mr2('tourné'), tEch2=mr2('échangeant');
  const mA=(w,k=1)=>mot('06-appris',w,k), tHautA=mA('haut'), tAvA=mA('Avancer'), tTouA=mA('tourner',2), tDirA=mA('direction');
  const finTitre=tNadia0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', VIOLET='#7048e8';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const D=0, HAUT=-Math.PI/2;
  const bloc=(c,x,y,w,h,txt,o={})=>blocRSA(c,x,y,w,h,txt,{coul:/tourner/.test(txt)?VIOLET:COUL_BLOC_RSA.mouvement,dir:/tourner/.test(txt)?null:'d',...o});
  /* une suite de mouvements : liste [{t0, t1, type:'av'|'tg'|'td', n}] → position (i, j) et angle à l'instant T */
  function etat(T,depart,a0,mvts){ let [i,j]=depart, a=a0; const pts=[[i,j]];
    for(const m of mvts){ const u=douxE(entreE(T,m.t0,m.t1)); if(m.type==='av'){ const p=Math.floor(u*m.n+1e-6), fr=u*m.n; const dx=Math.round(Math.cos(a)), dy=-Math.round(Math.sin(a));
        for(let k=1;k<=p;k++) pts.push([i+dx*k,j+dy*k]); i+=dx*fr; j+=dy*fr; if(u>=1){ i=Math.round(i); j=Math.round(j); } }
      else a+=(m.type==='tg'?-1:1)*Math.PI/2*u; }
    return {i,j,a,pts}; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tHautA) ecrire(c,"de haut en bas, dans l'ordre",528,200,58,OR);
      if(T>=tAvA) ecrire(c,'avancer puis tourner',528,330,58,BL);
      if(T>=tTouA) ecrire(c,'≠ tourner puis avancer',528,410,58,BL);
      if(T>=tDirA) ecrire(c,`même direction${NBSP}: j'additionne`,528,560,58,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=or){ /* 03 : deux robots, deux ordres, deux arrivées */
      entrepotPr82PE(c,{etageres:false});
      const GL={x:104,y:190,s:80,cols:4,rows:4}, GR={x:632,y:190,s:80,cols:4,rows:4};
      solPr82P(c,GL); solPr82P(c,GR);
      const eL=etat(T,[0,0],D,[{type:'av',n:2,t0:tAv3,t1:tAv3+.6},{type:'tg',t0:tTou3,t1:tTou3+.5}]);
      const eR=etat(T,[0,0],D,[{type:'tg',t0:tTouB3,t1:tTouB3+.4},{type:'av',n:2,t0:tAvB3,t1:tAvB3+.8}]);
      tracePr82P(c,GL,eL.pts,{coul:ORANGE}); tracePr82P(c,GR,eR.pts,{coul:ORANGE});
      robotPr82P(c,...casePr82(GL,eL.i,eL.j),eL.a); robotPr82P(c,...casePr82(GR,eR.i,eR.j),eR.a);
      etiquetteME(c,'avancer, puis tourner',264,110,40,{coul:BLEU,lueur:T>=tAv3&&T<tTouB3?1:0});
      if(T>=tTouB3-.5) etiquetteME(c,'tourner, puis avancer',792,110,40,{z:zoom(T,tTouB3-.5,.45),coul:VIOLET,lueur:T>=tTouB3&&T<tEndroit3?1:0});
      if(T>=tEndroit3) etiquetteME(c,'pas au même endroit',528,600,56,{z:zoom(T,tEndroit3,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }
    if(T>=su){ /* 02 : le robot suit le programme, bloc par bloc */
      entrepotPr82PE(c,{etageres:false}); const G={x:40,y:150,s:85,cols:6,rows:5};
      solPr82P(c,G); const [ex,ey]=casePr82(G,2,4); colisPr82P(c,ex-120,ey-36,70,58); colisPr82P(c,ex-35,ey-40,72,66,{lueur:T>=tEtag2?1:0}); colisPr82P(c,ex+50,ey-30,64,52);
      c.fillStyle='#f76707'; c.fillRect(ex-130,ey+26,262,12);
      const e=etat(T,[0,0],D,[{type:'av',n:2,t0:tAv2+.4,t1:tCases2+.6},{type:'tg',t0:tTourner2+.3,t1:tGauche2+.4},{type:'av',n:3,t0:tAvB2+.4,t1:tCasesB2+.9}]);
      tracePr82P(c,G,e.pts,{coul:ORANGE}); robotPr82P(c,...casePr82(G,e.i,e.j),e.a);
      const ec=[T<tTourner2?1:0,T>=tTourner2&&T<tAvB2?1:0,T>=tAvB2&&T<tEtag2?1:0];
      ['avancer de 2 cases','tourner à gauche','avancer de 3 cases'].forEach((t,k)=>bloc(c,596,190+k*120,440,86,t,{taille:34,enCours:ec[k]}));
      tab.maj(); return; }
    if(T>=pg){ /* 01 : un programme = une liste d'instructions, de haut en bas */
      entrepotPr82PE(c,{etageres:false});
      const ec=[0,1,2].map(k=>T>=tUne1+k*((tHaut1-tUne1)/3)&&T<tUne1+(k+1)*((tHaut1-tUne1)/3)?1:0);
      ['avancer de 2 cases','tourner à gauche','avancer de 3 cases'].forEach((t,k)=>bloc(c,180,170+k*120,520,96,t,{taille:42,enCours:ec[k]}));
      if(T>=tHaut1){ flecheRD(c,800,170,800,170+entreE(T,tHaut1,tHaut1+.6)*330,{coul:ROUGE,lw:14}); }
      if(T>=tListe1) etiquetteME(c,"une liste d'instructions",528,86,54,{z:zoom(T,tListe1,.45),coul:BLEU});
      if(T>=tHaut1) etiquetteME(c,T>=tOrdre1?"de haut en bas, dans l'ordre":'de haut en bas',528,620,52,{z:zoom(T,tHaut1,.45),coul:ROUGE,lueur:T>=tOrdre1?1:0});
      tab.maj(); return; }
    /* l'accroche : l'entrepôt, Nadia qui scanne, le robot à ses pieds */
    entrepotPr82PE(c); nadiaPr82PE(c,870,640,.88,{T});
    colisPr82P(c,560,560,110,70,{lueur:T>=tColis0&&T<tRobot0?1:0});
    if(T>=tRobot0) robotPr82P(c,720,650,D,{r:34});
    if(T>=tNadia0) etiquetteME(c,'Nadia',870,90,58,{z:zoom(T,tNadia0,.45),coul:BLEU});
    if(T>=tMag0) etiquetteME(c,'magasinière',300,60,58,{z:zoom(T,tMag0,.45),coul:ORANGE});
    if(T>=tProg0) etiquetteME(c,'un programme',300,655,42,{z:zoom(T,tProg0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : deux blocs « avancer », tout droit ; le robot sur une rangée de cases */
  function question1(c,T){ const enR=T>=r1, G={x:22,y:420,s:78,cols:6,rows:1};
    entrepotPr82PE(c,{etageres:false}); solPr82P(c,G);
    const e=enR?etat(T,[0,0],D,[{type:'av',n:2,t0:tDeux1,t1:tDeux1+.9},{type:'av',n:3,t0:tDeux1+1.1,t1:tAdd1+.4}]):{i:0,j:0,a:D,pts:[[0,0]]};
    if(enR) e.pts.slice(1).forEach(([i],k)=>{ const [x,y]=casePr82(G,i,0); ecrire(c,String(k+1),x,y-56,36,k<2?ORANGE:BLEU); });
    tracePr82P(c,G,e.pts,{coul:ORANGE}); robotPr82P(c,...casePr82(G,e.i,0),D,{r:26});
    const ec=enR?[T>=tDeux1&&T<tDeux1+1?1:0,T>=tDeux1+1.1&&T<tAdd1+.5?1:0]:[T>=tAvQ1&&T<tAvBQ1?1:0,T>=tAvBQ1&&T<tDroitQ1+.6?1:0];
    bloc(c,26,170,460,90,'avancer de 2 cases',{taille:38,enCours:ec[0]}); bloc(c,26,286,460,90,'avancer de 3 cases',{taille:38,enCours:ec[1]});
    if(!enR){
      if(T>=tDroitQ1) etiquetteME(c,'tout droit →',256,585,50,{z:zoom(T,tDroitQ1,.45),coul:BLEU});
      if(T>=tToutQ1) etiquetteME(c,`en tout${NBSP}?`,256,86,56,{z:zoom(T,tToutQ1,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tDeuxP1){ const s=T>=tCinq1?'2 + 3 = 5':(T>=tTroisP1?'2 + 3':(T>=tPlus1?'2 +':'2')); ecrire(c,s,256,86,80,VERT); }
    if(T>=tInstr1) etiquetteLignesPr82P(c,['✗ 2 et ✗ 3 :'.replace(' :',NBSP+':'),'une seule instruction'],256,615,38,{z:zoom(T,tInstr1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : le robot regarde vers la droite ; trois colis A, B, C ; le programme en blocs sous le sol */
  function question2(c,T){ const enR=T>=r2, G={x:91,y:112,s:66,cols:5,rows:6}, S=[0,2], PC=[3,4], PA=[3,0], PB=[2,5];
    entrepotPr82PE(c,{etageres:false}); solPr82P(c,G);
    const e=enR?etat(T,S,D,[{type:'av',n:3,t0:tTrois2R,t1:tDroite2R+.3},{type:'tg',t0:tTou2,t1:tGauche2R+.4},{type:'av',n:2,t0:tPuis2+.2,t1:tHautB2+.3}]):{i:S[0],j:S[1],a:D,pts:[S]};
    const vu=enR&&T>=tC2b;
    for(const [p,l] of [[PA,'A'],[PB,'B'],[PC,'C']]){ const [x,y]=casePr82(G,...p); colisPr82P(c,x-25,y-22,50,44,{lueur:l==='C'&&vu?1:0}); }
    if(enR&&T>=tTourne2){ c.globalAlpha=.85; tracePr82P(c,G,[[3,2],[3,0]],{coul:ROUGE,lw:6}); c.globalAlpha=1; }
    if(enR&&T>=tEch2) tracePr82P(c,G,[[0,2],[2,2],[2,5]],{coul:'#e64980',lw:6});
    { const [x,y]=casePr82(G,...S); c.strokeStyle='#2f9e44'; c.lineWidth=5; c.setLineDash([10,7]); c.strokeRect(x-26,y-26,52,52); c.setLineDash([]); }
    tracePr82P(c,G,e.pts,{coul:ORANGE}); robotPr82P(c,...casePr82(G,e.i,e.j),e.a,{r:22});
    for(const [p,l] of [[PA,'A'],[PB,'B'],[PC,'C']]){ const [x,y]=casePr82(G,...p); choixSurDessinRSA(c,l,x,y,{cote:[50,0],r:21}); }
    if(!enR||T<tC2b+.6){
      const ec=enR?[T>=tTrois2R&&T<tTou2?1:0,T>=tTou2&&T<tPuis2?1:0,T>=tPuis2&&T<tC2b?1:0]:[T>=tAvQ2&&T<tTouQ2?1:0,T>=tTouQ2&&T<tAvBQ2?1:0,T>=tAvBQ2&&T<tColisQ2?1:0];
      ['avancer de 3 cases','tourner à gauche','avancer de 2 cases'].forEach((t,k)=>bloc(c,30,520+k*64,452,54,t,{taille:30,enCours:ec[k],encoche:false})); }
    else {
      if(T>=tTourne2) etiquetteME(c,`✗ A${NBSP}: tourné à droite`,256,566,38,{z:zoom(T,tTourne2,.45),coul:ROUGE});
      if(T>=tEch2) etiquetteME(c,`✗ B${NBSP}: nombres échangés`,256,656,38,{z:zoom(T,tEch2,.45),coul:'#a61e4d'});
    }
    if(!enR&&T>=tDroiteQ2) etiquetteME(c,T>=tColisQ2?`quel colis${NBSP}?`:'il regarde →',256,46,42,{coul:T>=tColisQ2?ROSE:BLEU,z:zoom(T,T>=tColisQ2?tColisQ2:tDroiteQ2,.45),lueur:T>=tColisQ2?1:0});
    if(enR&&T>=tHaut2&&T<tC2b) etiquetteME(c,'il regarde ↑',256,46,42,{z:zoom(T,tHaut2,.45),coul:VIOLET});
    if(vu) etiquetteME(c,'le colis C',256,46,42,{z:zoom(T,tC2b,.45),coul:VERT,lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('tout').saute(2); const phrase1=[qa('De combien de cases'),qa('le robot avance-t-il'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb('Quel colis'),qb(`va-t-il chercher${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5',tqa('A'),tqa('cinq')],['2',tqa('B'),tqa('deux',2)],['3',tqa('C'),tqa('trois',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('2 + 3 = 5',[tDeuxP1,tPlus1,tTroisP1,tCinq1,tCinq1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le colis A',tqb('A',2),tqb('A',2)],['le colis B',tqb('B'),tqb('B')],['le colis C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('le colis C',[mr2('le',3),mr2('colis'),tC2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,su+5.5,'Le robot<br>programmé');
  return { clips,FIN,titre:'Le robot de la magasinière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pg,su,or,q1,r1,q2,r2,ap,f],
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
