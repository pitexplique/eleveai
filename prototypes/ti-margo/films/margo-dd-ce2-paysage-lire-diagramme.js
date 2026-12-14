/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 56 : « Les escargots de l'héliciculteur » (micro ce2_donnees_lire_graphique), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-lire-diagramme-paysage.json.
   Paul, héliciculteur : diagramme « escargots ramassés », 1 carreau = 10 escargots ; lundi 3, mardi 5, mercredi 2, jeudi 4 carreaux.
   Mardi : 10, 20, 30, 40, 50 ; 5 × 10 = 50. Q1 : jeudi ? A 4, B 40, C 20 → B (4 : sans l'échelle ; 20 : mercredi, la barre d'à côté).
   Q2 : combien de plus mardi que mercredi ? A 30, B 70, C 3 → A (50 − 20 = 30 ; 3 carreaux d'écart, 3 × 10 = 30 ; 70 = 50 + 20).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd56P.
   ============================================================ */

/* Un diagramme en barres sur quadrillage : x0 = bord gauche, yb = la ligne du bas, u = un carreau ; barres = [[étiquette, n, colonne, couleur]] (2 carreaux de large) */
function diagrammeDd56PE(c,o){ const {x0,yb,u,nc,nl,barres,lueur={},z=1,tEt=50,ecart=null}=o; const W=nc*u, H=nl*u;
  const bx=i=>x0+barres[i][2]*u, top=n=>yb-n*u, R={bx,top,W,H};
  /* HD : les jours tous à la même taille, ≥ 14 px entre deux étiquettes */
  c.font=`800 ${tEt}px "Segoe UI"`; const wMax=Math.max(...barres.map(b=>c.measureText(b[0]).width)), pas=Math.min(...barres.slice(1).map((b,i)=>(b[2]-barres[i][2])*u)), tJ=wMax>pas-14?tEt*(pas-14)/wMax:tEt;
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x0+W/2,yb-H/2); c.scale(k,k); c.translate(-x0-W/2,-yb+H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x0-22+8,yb-H-22+8,W+44,H+22+tEt*1.5,16); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x0-22,yb-H-22,W+44,H+22+tEt*1.5,16); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=0;k<=nc;k++){ c.beginPath(); c.moveTo(x0+k*u,yb-H); c.lineTo(x0+k*u,yb); c.stroke(); } for(let k=0;k<=nl;k++){ c.beginPath(); c.moveTo(x0,yb-k*u); c.lineTo(x0+W,yb-k*u); c.stroke(); }
  barres.forEach(([lab,n,col,coul],i)=>{ const x=bx(i), l=lueur[i]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.fillRect(x-8,top(n)-8,2*u+16,n*u+8); }
    c.fillStyle=coul; c.fillRect(x,top(n),2*u,n*u); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x,top(k)); c.lineTo(x+2*u,top(k)); c.stroke(); }
    c.strokeStyle=l>0?'#e8590c':'rgba(0,0,0,.5)'; c.lineWidth=l>0?6:3; c.strokeRect(x,top(n),2*u,n*u);
    const t=tJ; c.font=`800 ${t}px "Segoe UI"`;
    c.fillStyle=l>0?'#d9480f':'#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lab,x+u,yb+tEt*.75); });
  if(ecart){ const [i,a,b,v]=ecart; if(v>0){ const x=bx(i); c.fillStyle=`rgba(255,146,43,${.55*Math.min(1,v)})`; c.fillRect(x,top(b),2*u,(b-a)*u); c.strokeStyle='#d9480f'; c.lineWidth=6; c.strokeRect(x,top(b),2*u,(b-a)*u);
    c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.moveTo(bx(i+1)+2*u,top(a)); c.lineTo(x,top(a)); c.stroke(); c.setLineDash([]); } }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,yb-H-10); c.lineTo(x0,yb); c.lineTo(x0+W+10,yb); c.stroke();
  c.restore(); return R; }
function encreDd56P(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
function ecrireDd56P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd56PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un escargot (x, y = le bas ; s ≈ 1 → 110 px) */
function escargotDd56PE(c,x,y,s=1,dir=1){ c.save(); c.translate(x,y); c.scale(s*dir,s);
  c.fillStyle='#d8b48a'; c.beginPath(); c.moveTo(-50,0); c.quadraticCurveTo(10,-12,52,-6); c.quadraticCurveTo(66,-20,60,-38); c.quadraticCurveTo(48,-40,44,-24); c.lineTo(-50,-6); c.closePath(); c.fill();
  c.strokeStyle='#a07a55'; c.lineWidth=4; c.beginPath(); c.moveTo(56,-36); c.lineTo(62,-62); c.moveTo(50,-34); c.lineTo(46,-58); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(62,-64,4,0,7); c.arc(46,-60,4,0,7); c.fill();
  c.fillStyle='#b5651d'; c.strokeStyle='#6b3e1f'; c.lineWidth=4; c.beginPath(); c.arc(-4,-40,36,0,7); c.fill(); c.stroke();
  c.beginPath(); for(let a=0;a<4.4*Math.PI;a+=.2){ const r=34-a*2.3; c.lineTo(-4+r*Math.cos(a),-40+r*Math.sin(a)); } c.stroke(); c.restore(); }
/* Un seau d'escargots */
function seauDd56PE(c,x,y,w){ const h=w*.8; for(let i=0;i<3;i++) escargotDd56PE(c,x-w*.25+i*w*.25,y-h+6,w*.0048,i%2?1:-1);
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x-w/2,y-h); c.lineTo(x+w/2,y-h); c.lineTo(x+w*.38,y); c.lineTo(x-w*.38,y); c.closePath(); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.stroke(); c.beginPath(); c.arc(x,y-h,w*.5,Math.PI,2*Math.PI); c.stroke(); }
/* Le parc : herbe, filets verts tendus, planches posées */
function parcDd56PE(c){ c.fillStyle='#d3f9d8'; c.fillRect(-100,0,1220,720); c.fillStyle='#69db7c'; c.fillRect(-100,300,1220,420);
  c.strokeStyle='rgba(43,138,62,.55)'; c.lineWidth=2; for(let i=0;i<40;i++){ c.beginPath(); c.moveTo(-100+i*32,40); c.lineTo(-100+i*32,300); c.stroke(); } for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(-100,40+k*32); c.lineTo(1120,40+k*32); c.stroke(); }
  c.fillStyle='#6b4423'; for(const x of [-60,300,660,1020]) c.fillRect(x,30,14,280);
  c.fillStyle='#c48a4a'; for(const [x,y] of [[-40,420],[300,520],[-20,620]]){ c.beginPath(); c.roundRect(x,y,300,44,8); c.fill(); }
  for(const [x,y,d] of [[40,420,1],[180,420,-1],[380,520,1],[60,620,-1],[200,620,1]]) escargotDd56PE(c,x,y,.8,d); }
/* PAUL, l'héliciculteur : bottes vertes, casquette, salopette */
function paulDd56PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-120,40,120,8); c.roundRect(6,-120,40,120,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-240,34,124,8); c.roundRect(6,-240,34,124,8); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-46,-330,92,130,10); c.fill(); c.fillRect(-40,-400,14,80); c.fillRect(26,-400,14,80);
  c.strokeStyle='#fab005'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-84,-300); c.moveTo(46,-405); c.lineTo(80,-310); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-296,16,0,7); c.arc(84,-304,16,0,7); c.fill();
  escargotDd56PE(c,104,-302,.6);
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-506,44,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(-8,-516,76,16,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['lire-diagramme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.645,'01-diagramme':8.46,'02-echelle':10.48,'03-lire':3.93,'04-question':13.02,'04b-reponse':12.065,
    '05-question':13.445,'05b-reponse':12.97,'06-appris':7.71,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-diagramme':1.2,'02-echelle':1.2,'03-lire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,di,ec,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPaul0=m0('Paul'), tHelici0=m0('héliciculteur'), tEscargots0=m0('escargots'), tDiagramme0=m0('diagramme');
  const m1=(w,k=1)=>mot('01-diagramme',w,k), tDiagramme1=m1('diagramme'), tBarre1=m1('barre'), tJour1=m1('jour'), tHaute1=m1('haute');
  const m2=(w,k=1)=>mot('02-echelle',w,k), tEchelle2=m2("l'échelle"), tCarreau2=m2('carreau'), tDix2=m2('dix'), tMardi2=m2('mardi'), tCinq2=m2('cinq'), tCarreaux2=m2('carreaux'),
    tDix2b=m2('dix',2), tVingt2=m2('vingt'), tTrente2=m2('trente'), tQuarante2=m2('quarante'), tCinquante2=m2('cinquante');
  const m3=(w,k=1)=>mot('03-lire',w,k), tCinq3=m3('Cinq'), tDix3=m3('dix'), tCinquante3=m3('cinquante'), tMardi3=m3('mardi');
  const mq1=(w,k=1)=>mot('04-question',w,k), tJeudiQ=mq1('jeudi');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tQuatreR=mr1('Quatre'), tDixR=mr1('dix'), tQuaranteR=mr1('quarante'), tEscargotsR=mr1('escargots'), tQuatreR2=mr1('Quatre',2), tEchelleR=mr1("l'échelle"),
    tVingtR=mr1('vingt'), tCoteR=mr1('côté'), tMercrediR=mr1('mercredi');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPlusQ=mq2('plus'), tMardiQ=mq2('mardi'), tMercrediQ=mq2('mercredi');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), t50R=mr2('Cinquante'), tMoinsR=mr2('moins'), t20R=mr2('vingt'), t30R=mr2('trente'), tTroisR=mr2('Trois'), tEcartR=mr2("d'écart"), tDixR2=mr2('dix'),
    t70R=mr2('Soixante-dix'), tAdditionR=mr2('addition');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTitreA=mA('titre'), tEchelleA=mA("l'échelle"), tCompteA=mA('compte'), tMultiplieA=mA('multiplie'), tCarreauA=mA('carreau');
  const finTitre=tPaul0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const BAR=(cols)=>[['lundi',3,cols[0],'#94d82d'],['mardi',5,cols[1],'#94d82d'],['mercredi',2,cols[2],'#94d82d'],['jeudi',4,cols[3],'#94d82d']];
  /* le diagramme de la leçon (x 100 → 880, y 250 → 610) ; celui des questions (x −82 → 494, y 150 → 438) */
  const DL={x0:40,yb:610,u:60,nc:15,nl:6,barres:BAR([1,5,9,13]),tEt:50} /* HD : barres plus espacées */, DQ={x0:-82,yb:438,u:48,nc:12,nl:6,barres:BAR([1,4,7,10]),tEt:36};
  function titres(c,T,{y=60,cx=490,t=56,echelle=true,lE=0,maxW=1000}={}){ if(maxW<1000){ ecrireDd56P(c,'escargots ramassés',cx,28,44,J,maxW); if(echelle) ecrireDd56P(c,'1 carreau = 10 escargots',cx,82,44,OR,maxW); return; } ecrireDd56P(c,'escargots ramassés',cx,44,52,J,900);
    /* HD : l'échelle SOUS le titre, en taille lisible (plus à droite en petit) */
    if(echelle){ if(lE>0) lueurE(c,cx,108,340,40,lE*2); ecrireDd56P(c,'1 carreau = 10 escargots',cx,108,48,OR,900); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tTitreA) ecrireDd56P(c,'① je lis le titre et l\'échelle',500,250,68,J,980);
      if(T>=tCompteA) ecrireDd56P(c,'② je compte les carreaux',500,400,72,B,960);
      if(T>=tMultiplieA) ecrireDd56P(c,'③ 1 carreau = 10',500,550,76,OR,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=di){ /* 01 à 03 : le diagramme, l'échelle, lire mardi */
      const lueur={};
      if(T<ec){ if(T>=tBarre1&&T<tHaute1) [0,1,2,3].forEach(i=>lueur[i]=.5+.5*Math.sin(T*6+i)); if(T>=tHaute1) lueur[1]=1; }
      else if(T>=tMardi2) lueur[1]=1;
      const R=diagrammeDd56PE(c,{...DL,lueur,z:zoom(T,tDiagramme1,.45)});
      titres(c,T,{echelle:T>=ec&&T>=tEchelle2,lE:T>=tCarreau2&&T<tMardi2?1:0});
      if(T<ec&&T>=tHaute1) etiquetteME(c,'plus haute = plus d\'escargots',490,172,50, /* HD : ≥ 15 px de la feuille */{z:zoom(T,tHaute1,.45),coul:VERT});
      if(T>=ec){ [[tDix2b,1],[tVingt2,2],[tTrente2,3],[tQuarante2,4],[tCinquante2,5]].forEach(([t,k])=>{ if(T>=t) encreDd56P(c,String(10*k),R.bx(1)+DL.u,R.top(k)+DL.u/2,Math.min(1.1,zoom(T,t,.4))*40,'#1b4332'); });
        if(T<li&&T>=tCinq2) etiquetteME(c,'mardi : 5 carreaux',490,178,44, /* HD : centrée entre l'échelle et la feuille */{z:zoom(T,tCinq2,.45),coul:BLEU});
        if(T>=li) ligneDd56PE(c,T,490,190,[['5',tCinq3,B],['×',tDix3,B],['10',tDix3,OR],['=',tCinquante3,B],['50',tCinquante3,OK],['escargots',tCinquante3+.3,B]],70,900); }
      tab.maj(); return; }
    /* l'accroche : le parc, les filets, Paul et son seau */
    parcDd56PE(c);
    paulDd56PE(c,860,700,.92); seauDd56PE(c,700,690,130);
    if(T>=tPaul0) etiquetteME(c,'Paul',860,86,62,{z:zoom(T,tPaul0,.45),coul:BLEU});
    if(T>=tHelici0) etiquetteME(c,'héliciculteur',300,120,58,{z:zoom(T,tHelici0,.45),coul:ORANGE});
    if(T>=tEscargots0&&T<tDiagramme0) etiquetteME(c,'il élève des escargots',300,240,52,{z:zoom(T,tEscargots0,.45),coul:VERT});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'un diagramme',400,360,66,{z:zoom(T,tDiagramme0,.45),coul:BLEU}); }
    tab.maj();
  }
  /* Q1 : jeudi ? 4 carreaux de 10 → 40 ; 4 : sans l'échelle ; 20 : mercredi */
  function question1(c,T){ const enR=T>=r1, lueur={3:T>=tJeudiQ||enR?1:0}; if(enR&&T>=tVingtR) lueur[2]=.6;
    const R=diagrammeDd56PE(c,{...DQ,lueur}); titres(c,T,{y:42,cx:210,t:40,maxW:580});
    if(!enR){ if(T>=tJeudiQ) rondNombreE(c,'?',R.bx(3)+DQ.u,R.top(4)-46,36,{z:zoom(T,tJeudiQ,.5),coul:ORANGE});
      seauDd56PE(c,400,690,120); if(T>=tJeudiQ) etiquetteME(c,`jeudi${NBSP}?`,150,580,56,{z:zoom(T,tJeudiQ,.45),coul:ROSE,lueur:1}); return; }
    [1,2,3,4].forEach(k=>{ const t=tQuatreR+(tQuaranteR-tQuatreR)*(k-1)/4; if(T>=t) encreDd56P(c,String(10*k),R.bx(3)+DQ.u,R.top(k)+DQ.u/2,32,'#1b4332'); });
    ligneDd56PE(c,T,205,530,[['4',tQuatreR,B],['×',tDixR,B],['10',tDixR,OR],['=',tQuaranteR,B],['40',tQuaranteR,OK]],66,540);
    if(T>=tQuatreR2) ecrireDd56P(c,`✗ 4${NBSP}: sans l'échelle`,205,605,46,RG,540);
    if(T>=tVingtR) ecrireDd56P(c,`✗ 20${NBSP}: mercredi, à côté`,205,668,46,RG,540);
  }
  /* Q2 : combien de plus mardi que mercredi ? 50 − 20 = 30 ; 3 carreaux d'écart ; 3 × 10 = 30 ; 70 = 50 + 20 */
  function question2(c,T){ const enR=T>=r2, lueur={}; if(T>=tMardiQ||enR) lueur[1]=1; if(T>=tMercrediQ||enR) lueur[2]=1;
    const R=diagrammeDd56PE(c,{...DQ,lueur,ecart:enR&&T>=tTroisR?[1,2,5,entreE(T,tTroisR,tTroisR+.4)]:null}); titres(c,T,{y:42,cx:210,t:40,maxW:580});
    if(!enR){ seauDd56PE(c,400,690,120); if(T>=tPlusQ) etiquetteME(c,`de plus${NBSP}?`,150,580,56,{z:zoom(T,tPlusQ,.45),coul:ROSE,lueur:1}); return; }
    ligneDd56PE(c,T,205,530,[['50',t50R,B],['−',tMoinsR,B],['20',t20R,B],['=',t30R,B],['30',t30R,OK]],66,540);
    if(T>=tTroisR) ligneDd56PE(c,T,205,605,[['3',tTroisR,OR],['×',tDixR2,B],['10',tDixR2,OR],['=',tDixR2+.3,B],['30',tDixR2+.3,OK]],60,540);
    if(T>=t70R) ecrireDd56P(c,`✗ 70 = 50 + 20`,205,668,46,RG,540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa("Combien d'escargots Paul"),qa('a-t-il ramassés'),qa(`jeudi${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb("Combien d'escargots"),qb('de plus mardi'),qb(`que mercredi${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4',tqa('A'),tqa('quatre')],['40',tqa('B'),tqa('quarante')],['20',tqa('C'),tqa('vingt')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('40 escargots',[tQuaranteR,tEscargotsR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['30',tqb('A'),tqb('trente')],['70',tqb('B'),tqb('soixante-dix')],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('50 − 20 = 30',[t50R,tMoinsR,t20R,t30R,t30R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCinquante3+.8,`Lire un<br>diagramme`);
  return { clips,FIN,titre:"Les escargots de l'héliciculteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,di,ec,li,q1,r1,q2,r2,ap,f],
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
