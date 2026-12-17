/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 25 : « Les écrevisses » (micro table_10), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-10-short.json.
   1 écrevisse = 10 pattes, pinces comprises. Six écrevisses : A 50, B 16, C 60 → C (6 dizaines). Commentaire : 100 pattes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta25).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa25(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauTa25(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une ÉCREVISSE vue de dessus, la tête à droite : (x, y) le centre, w la longueur (300 unités) ; 2 grandes pinces + 4 pattes de chaque côté ; lueurP = pinces éclairées */
function ecrevisseTa25(c,x,y,w,{z=1,lueurP=0,u=0,coul='#c2410c',rot=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(rot); const k=Math.min(1.06,z)*w/300; c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; const F='#5c1a06';
  for(const sg of [-1,1]){ /* 4 pattes fines */
    for(let i=0;i<4;i++){ const px=-12+i*19, dx=(i-1.2)*15+Math.sin(u*4+i*1.7+sg)*2.5; for(const [cl,ep] of [[F,9.5],['#f08c4a',5.5]]){ c.strokeStyle=cl; c.lineWidth=ep; c.beginPath(); c.moveTo(px,sg*22); c.lineTo(px+dx*.8,sg*50); c.lineTo(px+dx*1.5,sg*80); c.stroke(); } }
    /* la grande pince */
    if(lueurP>0){ c.fillStyle=`rgba(255,212,59,${.8*lueurP})`; c.beginPath(); c.ellipse(128,sg*55,44,30,sg*.1,0,7); c.fill(); }
    for(const [cl,ep] of [[F,19],[coul,13]]){ c.strokeStyle=cl; c.lineWidth=ep; c.beginPath(); c.moveTo(56,sg*18); c.lineTo(78,sg*46); c.lineTo(102,sg*54); c.stroke(); }
    c.fillStyle=coul; c.strokeStyle=F; c.lineWidth=3.5; c.beginPath(); c.moveTo(96,sg*54); c.bezierCurveTo(100,sg*80,136,sg*82,160,sg*66); c.quadraticCurveTo(140,sg*64,130,sg*57); c.quadraticCurveTo(146,sg*52,160,sg*44); c.bezierCurveTo(140,sg*32,104,sg*34,96,sg*54); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle=F; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(84,sg*6); c.quadraticCurveTo(130,sg*8,172,sg*20); c.stroke(); } /* antennes */
  c.fillStyle='#a8360a'; c.strokeStyle=F; c.lineWidth=3; for(const a of [-.75,-.38,0,.38,.75]){ c.save(); c.translate(-112,0); c.rotate(a); c.beginPath(); c.ellipse(-22,0,24,10,0,0,7); c.fill(); c.stroke(); c.restore(); } /* l'éventail de la queue */
  for(let i=0;i<5;i++){ c.fillStyle=i%2?'#a8360a':coul; c.beginPath(); c.roundRect(-120+i*19,-(15+i*2),24,30+i*4,9); c.fill(); c.stroke(); }
  c.fillStyle=coul; c.beginPath(); c.moveTo(-28,-26); c.bezierCurveTo(10,-36,60,-28,94,0); c.bezierCurveTo(60,28,10,36,-28,26); c.quadraticCurveTo(-20,0,-28,-26); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(26,-29); c.quadraticCurveTo(12,0,26,29); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(72,sg*15,8,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(75,sg*15,4,0,7); c.fill(); } c.restore(); }
/* Le FOND du ruisseau : eau claire, cailloux, reflets */
function ruisseauTa25(c,y0,T){ c.fillStyle='#66c2d9'; c.fillRect(-50,y0,1160,900); for(let i=0;i<26;i++){ const x=(i*311)%1080-10, y=y0+30+(i*173)%Math.max(60,760-y0); c.fillStyle=['#8ad1e2','#7fc9b8','#9ad4e0'][i%3]; c.beginPath(); c.ellipse(x,y,26+(i*7)%20,14+(i*5)%9,0,0,7); c.fill(); } c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; c.lineCap='round'; for(let i=0;i<9;i++){ const x=((i*257+T*22)%1200)-60, y=y0+26+(i*119)%Math.max(60,700-y0); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-9,x+40,y); c.quadraticCurveTo(x+60,y+9,x+80,y); c.stroke(); } }
/* Une PIERRE : (x, y) le centre, w, h */
function pierreTa25(c,x,y,w,h,coul='#868e96'){ c.save(); c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,y+h*.4); c.bezierCurveTo(x-w*.56,y-h*.3,x-w*.2,y-h*.62,x+w*.08,y-h*.48); c.bezierCurveTo(x+w*.42,y-h*.42,x+w*.54,y+h*.1,x+w/2,y+h*.4); c.quadraticCurveTo(x,y+h*.6,x-w/2,y+h*.4); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.28,y-h*.16); c.quadraticCurveTo(x-w*.12,y-h*.34,x+w*.08,y-h*.3); c.stroke(); c.restore(); }
/* Ti Margo en BOTTES, penché sur l'eau */
function margoBottesTa25(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.save(); c.translate(0,-30*s); c.rotate(.2); c.translate(0,30*s); margoTa25(c,0,0,s); c.restore(); c.scale(s,s); c.fillStyle='#f5a50a'; c.strokeStyle='#8a5a00'; c.lineWidth=3; c.lineJoin='round'; for(const bx of [-22,10]){ c.beginPath(); c.moveTo(bx-3,-40); c.lineTo(bx+19,-40); c.lineTo(bx+19,-16); c.quadraticCurveTo(bx+36,-14,bx+35,2); c.lineTo(bx-3,2); c.closePath(); c.fill(); c.stroke(); } c.restore(); }

FILMS['table-10']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.64, '01-question':15.16, '01b-reponse':10.04, '02-commentaire':5.81, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-10'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const COUL=['#c2410c','#a83a1a','#d9480f','#b5451b','#c2410c','#a83a1a'];
  const finTitre=m0('Sous')-.08, tRu=m0('ruisseau'), tEc=m0('écrevisses'), tUne=m0('Une'), t100=m0('dix'), tPin=m0('pinces')-.5;
  const t6=mq('Six'), tD=mq('dix'), tComb=mq('Combien');
  const tS=mr('Six'), tFo=mr('fois'), tD2=mr('dix'), tS2=mr('six',2), tDz=mr('dizaines'), t60=mr('soixante'), LA=lettreT('01b-reponse','A'), tOub=mr('oublie'), tEcR=mr('écrevisse'), LB=lettreT('01b-reponse','B'), tAdd=mr('additionne'), tD3=mr('dix',2);
  const t100c=mc('cent'), tComC=mc('combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le ruisseau, une écrevisse sort d'une pierre */
      c.fillStyle='#d3f9d8'; c.fillRect(-50,-50,1160,400); c.fillStyle='#69b34c'; c.fillRect(-50,190,1160,200); c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<17;i++){ const x=330+i*46; c.beginPath(); c.moveTo(x,262); c.quadraticCurveTo(x+4,225,x+(i%2?16:-12),196-(i%3)*12); c.stroke(); }
      ruisseauTa25(c,250,T); c.fillStyle='#ecd9a8'; c.beginPath(); c.moveTo(-50,250); c.lineTo(300,250); c.quadraticCurveTo(330,520,250,800); c.lineTo(-50,800); c.closePath(); c.fill(); c.strokeStyle='#a68a4f'; c.lineWidth=6; c.stroke();
      const u=Math.max(0,Math.min(1,(T-tEc)/1.2)), e=u*u*(3-2*u); if(T>=tEc) ecrevisseTa25(c,560+e*170,470,470,{u:T,lueurP:T>=tPin?1:0}); pierreTa25(c,505,455,290,230); pierreTa25(c,960,655,150,100,'#adb5bd');
      margoBottesTa25(c,130,690,1.75);
      if(T<tUne) et(c,T,tRu,'un ruisseau',528,78,70,BLEU,1); et(c,T,tUne,T>=t100?'1 écrevisse = 10 pattes':'1 écrevisse',528,78,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,62,ORANGE); c.fillStyle='#66c2d9'; c.beginPath(); c.roundRect(170,150,716,330,40); c.fill(); ecrevisseTa25(c,520,315,500,{u:T,z:zoom(T,com+.3,.35)});
      ligneTA(c,T,528,600,[['100 pattes',t100c],['=',t100c],['?',tComC,J],['écrevisses',tComC]],94,{maxW:960}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['6',q],['×',q,J],['10',q],['=',q],['60',q,OK]],124); ligneTA(c,T,528,255,[['6 dizaines',q,CRAIE.r1],['=',q],['60',q,OK]],108);
      piegeTA(c,T,'A',130,430,['5 × 10 = 50'],LA,tOub,tEcR,{taille:72,r:44,maxW:800}); piegeTA(c,T,'B',130,590,['6 + 10 = 16'],LB,tAdd,tD3,{taille:72,r:44,maxW:800}); }
    else { /* 6 écrevisses au fond de l'eau ; à la réponse, 10 sur chacune */
      ruisseauTa25(c,-60,T*.6); for(let i=0;i<6;i++){ const x=182+(i%3)*342, y=292+Math.floor(i/3)*282, t=t6+i*.09; if(T>=t) ecrevisseTa25(c,x,y,292,{z:zoom(T,t,.25),u:T+i,coul:COUL[i]}); const tl=tS2+i*.07; if(T>=tl){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; const r=46*Math.min(1.08,zoom(T,tl,.25)); c.beginPath(); c.arc(x-18,y,r,0,7); c.fill(); c.stroke(); ecrire(c,'10',x-18,y+2,r*1.15,'#ffd43b'); } }
      if(T<tS-.1) bandeauTa25(c,T,[['6',t6],['×',tD,J],['10',tD],['=',tComb],['?',tComb,J]],92);
      else if(T<tS2-.1) bandeauTa25(c,T,[['6',tS-.1],['×',tFo,J],['10',tD2],['=',tD2+.2],['?',tD2+.2,J]],92);
      else bandeauTa25(c,T,[['6',tS2-.1],['dizaines',tDz,J],['=',t60],['60',t60,OK]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de pattes${NBSP}?`,mq('de'),mq('pattes',2))],pause:pauseQ,
    choix:[['50','cinquante'],['16','seize'],['60','soixante']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`60${NBSP}pattes`,t60)],suite:[] };
  poserMiniature(outils,q-.3,'6 écrevisses,<br>? pattes',ardoiseMini([['1 écrevisse :','#ffd43b'],['10 pattes'],['6 × 10 = ?']],560,310));
  return { clips,FIN,titre:"Les écrevisses",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
