/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 58 : « Les bocaux de la conserveuse » (micro ce2_donnees_interpreter), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-interpreter-paysage.json.
   Nadia, conserveuse : diagramme abricots 12, pêches 8, prunes 15, cerises 5 ; 1 carreau = 1 bocal ; chaque barre surmontée de son fruit.
   La plus haute : prunes 15. Combien de plus : 12 − 8 = 4 (soustraction).
   Q1 : en tout ? A 40, B 15, C 35 → A (12 + 8 = 20, 20 + 15 = 35, 35 + 5 = 40 ; 35 oublie les cerises ; 15 = la plus haute barre).
   Q2 : prunes de plus que pêches ? A 23, B 7, C 15 → B (15 − 8 = 7, l'écart surligné ; 23 = 15 + 8).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd58P.
   ============================================================ */

/* Un diagramme en barres : x0 = bord gauche, yb = la ligne du bas, ux × uy = un carreau ; barres = [[étiquette, n, colonne, couleur, fruit]] (2 carreaux de large)
   ecart = [i, a, b, v, j] : la part de la barre i entre a et b surlignée, pointillé depuis la barre j à la hauteur a */
function diagrammeDd58PE(c,o){ const {x0,yb,ux,uy,nc,nl,barres,lueur={},z=1,tEt=50,ecart=null,rf=22}=o; const W=nc*ux, H=nl*uy;
  const bx=i=>x0+barres[i][2]*ux, top=n=>yb-n*uy, R={bx,top,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x0+W/2,yb-H/2); c.scale(k,k); c.translate(-x0-W/2,-yb+H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x0-22+8,yb-H-22-rf*2+8,W+44,H+22+rf*2+tEt*1.5,16); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x0-22,yb-H-22-rf*2,W+44,H+22+rf*2+tEt*1.5,16); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=0;k<=nc;k++){ c.beginPath(); c.moveTo(x0+k*ux,yb-H); c.lineTo(x0+k*ux,yb); c.stroke(); } for(let k=0;k<=nl;k++){ c.beginPath(); c.moveTo(x0,yb-k*uy); c.lineTo(x0+W,yb-k*uy); c.stroke(); }
  barres.forEach(([lab,n,col,coul,fr],i)=>{ const x=bx(i), l=lueur[i]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,l)})`; c.fillRect(x-8,top(n)-8,2*ux+16,n*uy+8); }
    c.fillStyle=coul; c.fillRect(x,top(n),2*ux,n*uy); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x,top(k)); c.lineTo(x+2*ux,top(k)); c.stroke(); }
    c.strokeStyle=l>0?'#e8590c':'rgba(0,0,0,.5)'; c.lineWidth=l>0?6:3; c.strokeRect(x,top(n),2*ux,n*uy);
    if(fr) fruitDd58PE(c,x+ux,top(n)-rf-6,rf,fr);
    c.font=`800 ${tEt}px "Segoe UI"`; const w=Math.max(...barres.map(b=>c.measureText(b[0]).width)), /* HD : les 4 noms à la même taille */ t=w>3*ux-24?tEt*(3*ux-24)/w:tEt; c.font=`800 ${t}px "Segoe UI"`;
    c.fillStyle=l>0?'#d9480f':'#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lab,x+ux,yb+tEt*.75); });
  if(ecart){ const [i,a,b,v,j]=ecart; if(v>0){ const x=bx(i); c.fillStyle=`rgba(255,146,43,${.6*Math.min(1,v)})`; c.fillRect(x,top(b),2*ux,(b-a)*uy); c.strokeStyle='#d9480f'; c.lineWidth=6; c.strokeRect(x,top(b),2*ux,(b-a)*uy);
    const xa=Math.min(bx(j),x), xb=Math.max(bx(j)+2*ux,x+2*ux); c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.moveTo(xa,top(a)); c.lineTo(xb,top(a)); c.stroke(); c.setLineDash([]); } }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,yb-H-10); c.lineTo(x0,yb); c.lineTo(x0+W+10,yb); c.stroke();
  c.restore(); return R; }
function encreDd58P(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une étiquette sur deux lignes (HD p58 : « des fruits en bocaux » tient entre l'étagère et Nadia) */
function etiquette2Dd58P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
function ecrireDd58P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
function ligneDd58PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un fruit (centre x, y ; r = rayon) : abricot, peche, prune, cerise */
function fruitDd58PE(c,x,y,r,sorte){ c.save(); c.lineWidth=Math.max(2,r*.1); c.strokeStyle='rgba(0,0,0,.35)';
  if(sorte==='cerise'){ c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(2,r*.12); c.beginPath(); c.moveTo(x-r*.5,y+r*.2); c.quadraticCurveTo(x-r*.2,y-r*.9,x+r*.1,y-r*1.1); c.moveTo(x+r*.55,y+r*.25); c.quadraticCurveTo(x+r*.4,y-r*.6,x+r*.1,y-r*1.1); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=Math.max(2,r*.08); for(const dx of [-.5,.55]){ c.beginPath(); c.arc(x+dx*r,y+r*.45,r*.52,0,7); c.fill(); c.stroke(); } }
  else { const C={abricot:'#ffa94d',peche:'#ff8787',prune:'#7048e8'}[sorte]; c.fillStyle=C; c.beginPath(); if(sorte==='prune') c.ellipse(x,y,r*.8,r,0,0,7); else c.arc(x,y,r,0,7); c.fill(); c.stroke();
    if(sorte==='peche'){ c.fillStyle='#ffc078'; c.beginPath(); c.arc(x+r*.3,y+r*.3,r*.45,0,7); c.fill(); }
    c.strokeStyle='rgba(0,0,0,.3)'; c.beginPath(); c.moveTo(x,y-r*.9); c.quadraticCurveTo(x-r*.3,y,x,y+r*.9); c.stroke();
    c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+r*.35,y-r*.95,r*.35,r*.15,-.5,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-r*.35,y-r*.3,r*.18,r*.1,-.6,0,7); c.fill(); c.restore(); }
/* Un bocal de verre rempli de fruits (x, y = le bas ; w = largeur) */
function bocalDd58PE(c,x,y,w,sorte='abricot'){ const h=w*1.25;
  c.fillStyle='rgba(208,235,255,.55)'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(3,w*.04); c.beginPath(); c.roundRect(x-w/2,y-h,w,h,w*.14); c.fill(); c.stroke();
  for(let k=0;k<6;k++) fruitDd58PE(c,x-w*.22+(k%2)*w*.44,y-w*.2-Math.floor(k/2)*w*.32,w*.2,sorte);
  c.fillStyle='rgba(255,236,153,.35)'; c.fillRect(x-w/2+4,y-h*.78,w-8,h*.78-4);
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-w*.42,y-h-w*.16,w*.84,w*.18,6); c.fill();
  c.fillStyle='#fff'; c.fillRect(x-w*.3,y-h*.45,w*.6,w*.24); c.strokeStyle='#adb5bd'; c.lineWidth=2; c.strokeRect(x-w*.3,y-h*.45,w*.6,w*.24); }
/* La cuisine d'atelier : carrelage, étagères de bocaux, le stérilisateur qui fume */
function cuisineDd58PE(c,T){ c.fillStyle='#f1f3f5'; c.fillRect(-100,0,1220,720); c.strokeStyle='#dee2e6'; c.lineWidth=2;
  for(let i=0;i<20;i++){ c.beginPath(); c.moveTo(-100+i*64,0); c.lineTo(-100+i*64,520); c.stroke(); } for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(-100,k*64); c.lineTo(1120,k*64); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(-100,520,1220,200);
  c.fillStyle='#8a5a2b'; c.fillRect(-80,200,470,16); c.fillRect(-80,370,470,16); /* HD p58 : étagère de 5 bocaux, la place pour « des fruits en bocaux » */
  ['abricot','peche','prune','cerise','abricot'].forEach((s,i)=>{ bocalDd58PE(c,-30+i*90,198,64,s); bocalDd58PE(c,-30+i*90,368,64,['prune','cerise','abricot','peche','cerise','peche'][i]); });
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(140,430,260,190,20); c.fill(); c.strokeStyle='#495057'; c.lineWidth=6; c.stroke();
  c.fillStyle='#495057'; c.fillRect(120,420,300,20); c.fillRect(110,470,30,16); c.fillRect(400,470,30,16);
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=10; c.lineCap='round'; for(let k=0;k<3;k++){ const p=(T*.5+k/3)%1, y=410-120*p; c.globalAlpha=1-p; c.beginPath(); c.moveTo(200+k*70,y); c.quadraticCurveTo(220+k*70,y-20,200+k*70,y-40); c.stroke(); } c.globalAlpha=1; }
/* NADIA, la conserveuse : charlotte blanche, tablier, un bocal à la main */
function nadiaDd58PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a8714a';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-36,42,36,8); c.roundRect(4,-36,42,36,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-240,34,206,8); c.roundRect(6,-240,34,206,8); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-50,-370,100,250,12); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=3; c.stroke();
  c.strokeStyle='#4dabf7'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-84,-300); c.moveTo(46,-405); c.lineTo(84,-330); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-296,16,0,7); c.arc(86,-326,16,0,7); c.fill();
  bocalDd58PE(c,112,-290,62,'abricot');
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-526,52,26,0,0,7); c.fill(); c.strokeStyle='#dee2e6'; c.lineWidth=3; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['interpreter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.745,'01-diagramme':6.565,'02-plus':7.475,'03-ecart':9.46,'04-question':13.545,'04b-reponse':14.48,
    '05-question':12.095,'05b-reponse':10.165,'06-appris':9.82,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-diagramme':1.2,'02-plus':1.2,'03-ecart':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,di,pl,ec,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tNadia0=m0('Nadia'), tConserveuse0=m0('conserveuse'), tBocaux0=m0('bocaux'), tHiver0=m0("l'hiver"), tDiagramme0=m0('diagramme');
  const m1=(w,k=1)=>mot('01-diagramme',w,k), tVoici1=m1('Voici'), tBarre1=m1('barre'), tFruit1=m1('fruit'), tCarreau1=m1('carreau'), tBocal1=m1('bocal');
  const m2=(w,k=1)=>mot('02-plus',w,k), tHaute2=m2('haute'), tPrunes2=m2('prunes'), tQuinze2=m2('quinze');
  const m3=(w,k=1)=>mot('03-ecart',w,k), tCompare3=m3('compare'), tSoustraction3=m3('soustraction'), tDouze3=m3('Douze'), tMoins3=m3('moins'), tHuit3=m3('huit'), tQuatre3=m3('quatre');
  const mq1=(w,k=1)=>mot('04-question',w,k), tToutQ=mq1('tout');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tDouzeR=mr1('Douze'), tPlusR=mr1('plus'), tHuitR=mr1('huit'), tVingtR=mr1('vingt'), tPlusR2=mr1('Plus',2), tQuinzeR=mr1('quinze'), t35R=mr1('trente-cinq'),
    tPlusR3=mr1('Plus',3), tCinqR=mr1('cinq'), t40R=mr1('quarante'), t35R2=mr1('Trente-cinq',2), tCerisesR=mr1('cerises'), tQuinzeR2=mr1('quinze',2), tHauteR=mr1('haute');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPrunesQ=mq2('prunes'), tPlusQ=mq2('plus'), tPechesQ=mq2('pêches');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tQuinzeR2b=mr2('Quinze'), tMoinsR2=mr2('moins'), tHuitR2=mr2('huit'), tSeptR2=mr2('sept'), t23R=mr2('Vingt-trois'), tPlusR4=mr2('plus',2), tHuitR3=mr2('huit',2), tAdditionneR=mr2('additionné');
  const mA=(w,k=1)=>mot('06-appris',w,k), tHauteA=mA('haute'), tSoustractionA=mA('soustraction'), tAdditionA=mA('addition');
  const finTitre=tNadia0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const BAR=[['abricots',12,.5,'#ffc078','abricot'],['pêches',8,3.5,'#ffa8a8','peche'],['prunes',15,6.5,'#b197fc','prune'],['cerises',5,9.5,'#ff8787','cerise']];
  /* leçon (x 100 → 868, y 220 → 620) ; questions (x −50 → 430, y 120 → 360) */
  const DL={x0:100,yb:620,ux:64,uy:23,nc:12,nl:16,tEt:50,rf:22,barres:BAR}, DQ={x0:-60,yb:362,ux:44,uy:14.5,nc:12,nl:16,tEt:40,rf:15,barres:BAR}; /* -ql p58b : diagramme des Q remonté, les calculs ne le touchent plus */
  function titres(c,{q=false}={}){ if(q){ ecrireDd58P(c,'1 carreau = 1 bocal',190,40,42,OR,520); return; } ecrireDd58P(c,'bocaux de la semaine',250,50,50,J,520); ecrireDd58P(c,'1 carreau = 1 bocal',830,50,44,OR,440); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tHauteA) ecrireDd58P(c,'① le plus : la plus haute barre',500,230,60,J,1100);
      if(T>=tSoustractionA) ecrireDd58P(c,'② combien de plus : une soustraction',500,380,60,OR,1100);
      if(T>=tAdditionA) ecrireDd58P(c,'③ en tout : une addition',500,530,60,OK,1100); /* HD p58 : ① ② ③ à la même taille */
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=di){ /* 01 à 03 : le diagramme, la plus haute barre, l'écart */
      const lueur={}; let ecart=null;
      if(T<pl){ if(T>=tBarre1&&T<tCarreau1) [0,1,2,3].forEach(i=>lueur[i]=.5+.5*Math.sin(T*6+i)); }
      else if(T<ec){ if(T>=tHaute2-.3) lueur[2]=1; }
      else { if(T>=tCompare3) { lueur[0]=1; lueur[1]=1; } if(T>=tMoins3) ecart=[0,8,12,entreE(T,tMoins3,tMoins3+.5),1]; }
      const R=diagrammeDd58PE(c,{...DL,lueur,ecart,z:zoom(T,tVoici1,.45)});
      if(T<pl){ if(T>=tVoici1) ecrireDd58P(c,'bocaux de la semaine',250,50,50,J,520); if(T>=tCarreau1) ecrireDd58P(c,'1 carreau = 1 bocal',830,50,44,OR,440); }
      else titres(c);
      if(T>=pl&&T<ec&&T>=tHaute2) etiquetteME(c,`la plus haute${NBSP}: 15`,490,132,52,{z:zoom(T,tHaute2,.45),coul:VERT});
      if(T>=pl&&T<ec&&T>=tQuinze2) encreDd58P(c,'15',R.bx(2)+DL.ux,R.top(7.5),Math.min(1.1,zoom(T,tQuinze2,.4))*64,'#fff');
      if(T>=ec){ if(T>=tSoustraction3&&T<tDouze3) etiquetteME(c,'combien de plus = une soustraction',490,132,46,{z:zoom(T,tSoustraction3,.45),coul:BLEU});
        if(T>=tDouze3){ ligneDd58PE(c,T,490,132,[['12',tDouze3,B],['−',tMoins3,B],['8',tHuit3,B],['=',tQuatre3,B],['4',tQuatre3,OK]],72,600);
          if(T>=tQuatre3) encreDd58P(c,'4',R.bx(0)+DL.ux,R.top(10),Math.min(1.1,zoom(T,tQuatre3,.4))*56,'#fff'); } }
      tab.maj(); return; }
    /* l'accroche : la cuisine, les bocaux, le stérilisateur, Nadia */
    cuisineDd58PE(c,T);
    nadiaDd58PE(c,840,700,.95);
    if(T>=tNadia0) etiquetteME(c,'Nadia',840,86,62,{z:zoom(T,tNadia0,.45),coul:BLEU});
    if(T>=tConserveuse0) etiquetteME(c,'conserveuse',240,60,58,{z:zoom(T,tConserveuse0,.45),coul:ORANGE});
    if(T>=tBocaux0&&T<tDiagramme0) etiquette2Dd58P(c,'des fruits','en bocaux',585,300,48,{z:zoom(T,tBocaux0,.45),coul:VERT});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'un diagramme',400,360,66,{z:zoom(T,tDiagramme0,.45),coul:BLEU}); }
    tab.maj();
  }
  /* Q1 : en tout ? 12 + 8 = 20, 20 + 15 = 35, 35 + 5 = 40 */
  function question1(c,T){ const enR=T>=r1, lueur={};
    if(!enR){ if(T>=tToutQ) [0,1,2,3].forEach(i=>lueur[i]=.6); }
    else { if(T>=tDouzeR) { lueur[0]=1; lueur[1]=1; } if(T>=tQuinzeR) lueur[2]=1; if(T>=tCinqR) lueur[3]=1; }
    diagrammeDd58PE(c,{...DQ,lueur}); titres(c,{q:true});
    if(!enR){ bocalDd58PE(c,412,680,100,'prune'); if(T>=tToutQ) etiquetteME(c,`en tout${NBSP}?`,150,560,60,{z:zoom(T,tToutQ,.45),coul:ROSE,lueur:1}); return; }
    ligneDd58PE(c,T,210,478,[['12',tDouzeR,B],['+',tPlusR,B],['8',tHuitR,B],['=',tVingtR,B],['20',tVingtR,OR]],58,520);
    if(T>=tPlusR2) ligneDd58PE(c,T,210,538,[['20',tPlusR2,OR],['+',tPlusR2,B],['15',tQuinzeR,B],['=',t35R,B],['35',t35R,OR]],58,520);
    if(T>=tPlusR3) ligneDd58PE(c,T,210,598,[['35',tPlusR3,OR],['+',tPlusR3,B],['5',tCinqR,B],['=',t40R,B],['40',t40R,OK]],58,520);
    if(T>=t35R2) ecrireDd58P(c,`✗ 35${NBSP}: les cerises oubliées`,210,650,38,RG,540);
    if(T>=tQuinzeR2) ecrireDd58P(c,`✗ 15${NBSP}: la plus haute barre`,210,692,38,RG,540);
  }
  /* Q2 : prunes de plus que pêches ? 15 − 8 = 7 ; 23 = 15 + 8 */
  function question2(c,T){ const enR=T>=r2, lueur={}; if(T>=tPrunesQ||enR) lueur[2]=1; if(T>=tPechesQ||enR) lueur[1]=1;
    const R=diagrammeDd58PE(c,{...DQ,lueur,ecart:enR&&T>=tMoinsR2?[2,8,15,entreE(T,tMoinsR2,tMoinsR2+.5),1]:null}); titres(c,{q:true});
    if(!enR){ bocalDd58PE(c,412,680,100,'peche'); if(T>=tPlusQ) etiquetteME(c,`de plus${NBSP}?`,150,560,60,{z:zoom(T,tPlusQ,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tSeptR2) encreDd58P(c,'7',R.bx(2)+DQ.ux,R.top(11.5),Math.min(1.1,zoom(T,tSeptR2,.4))*48,'#fff');
    ligneDd58PE(c,T,210,500,[['15',tQuinzeR2b,B],['−',tMoinsR2,B],['8',tHuitR2,B],['=',tSeptR2,B],['7',tSeptR2,OK]],70,520);
    if(T>=t23R) ecrireDd58P(c,`✗ 23 = 15 + 8`,210,580,52,RG,540);
    if(T>=tAdditionneR) ecrireDd58P(c,`on a additionné${NBSP}!`,210,650,46,RG,540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de bocaux Nadia'),qa('a-t-elle remplis'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Combien de bocaux'),qb('de prunes de plus'),qb(`que de pêches${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['40',tqa('A'),tqa('quarante')],['15',tqa('B'),tqa('quinze')],['35',tqa('C'),tqa('trente-cinq')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('35 + 5 = 40',[tPlusR3,tPlusR3,tCinqR,t40R,t40R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['23',tqb('A'),tqb('vingt-trois')],['7',tqb('B'),tqb('sept')],['15',tqb('C'),tqb('quinze')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('15 − 8 = 7',[tQuinzeR2b,tMoinsR2,tHuitR2,tSeptR2,tSeptR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuatre3+.8,`Lire et comparer<br>des barres`);
  return { clips,FIN,titre:'Les bocaux de la conserveuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,di,pl,ec,q1,r1,q2,r2,ap,f],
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
