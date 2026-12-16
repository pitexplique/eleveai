/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 17 : « Les tandems » (micro table_2), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-2-short.json.
   1 tandem = 2 cyclistes. Neuf tandems complets : A 11, B 20, C 18 → C (9 + 9 = 18). Commentaire : 12 cyclistes, combien de tandems ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta17).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa17(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauTa17(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un CYCLISTE casqué, assis : (x, y) la selle, u l'unité ; (px, py) la pédale, (gx, gy) le guidon */
function cyclisteTa17(c,x,y,u,coul,peau,px,py,gx,gy){ c.save(); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#343a40'; c.lineWidth=u*.2; c.beginPath(); c.moveTo(x,y-u*.08); c.lineTo(x+u*.5,y+u*.34); c.lineTo(px,py); c.stroke();
  c.strokeStyle=coul; c.lineWidth=u*.42; c.beginPath(); c.moveTo(x,y-u*.16); c.lineTo(x+u*.22,y-u*.72); c.stroke();
  c.strokeStyle=peau; c.lineWidth=u*.14; c.beginPath(); c.moveTo(x+u*.24,y-u*.7); c.lineTo(gx,gy); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(x+u*.34,y-u*1.2,u*.29,0,7); c.fill(); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(1.5,u*.035); c.beginPath(); c.arc(x+u*.34,y-u*1.26,u*.33,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x+u*.46,y-u*1.16,u*.045,0,7); c.fill(); c.restore(); }
/* Un TANDEM vu de côté : (x, yBas) le milieu du bas des roues, w la longueur ; nb = 0, 1 ou 2 cyclistes ; margo = Ti Margo à l'arrière */
function tandemTa17(c,x,yBas,w,coul,{nb=0,z=1,margo=false,tour=0,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z); c.scale(k,k); const r=w*.135, yR=-r, sy=-w*.31, ped=-r*.75;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w*.53,-w*.4,w*1.06,w*.43,w*.06); c.fill(); }
  c.lineCap='round'; c.lineJoin='round';
  for(const sx of [-1,1]){ c.strokeStyle='#212529'; c.lineWidth=w*.02; c.beginPath(); c.arc(sx*w*.36,yR,r,0,7); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=Math.max(1,w*.005); for(let i=0;i<4;i++){ const a=tour+i*Math.PI/4; c.beginPath(); c.moveTo(sx*w*.36-Math.cos(a)*r,yR-Math.sin(a)*r); c.lineTo(sx*w*.36+Math.cos(a)*r,yR+Math.sin(a)*r); c.stroke(); } }
  const S1=[-w*.2,sy], S2=[w*.1,sy], P1=[-w*.15,ped], P2=[w*.14,ped];
  c.strokeStyle=coul; c.lineWidth=w*.022; c.beginPath(); c.moveTo(-w*.36,yR); c.lineTo(S1[0],sy+w*.05); c.lineTo(w*.3,sy+w*.05); c.lineTo(w*.36,yR); c.moveTo(-w*.36,yR); c.lineTo(P1[0],ped); c.lineTo(P2[0],ped); c.lineTo(w*.31,sy+w*.07); c.moveTo(S1[0],sy); c.lineTo(P1[0],ped); c.moveTo(S2[0],sy); c.lineTo(P2[0],ped); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=w*.016; c.beginPath(); c.moveTo(w*.3,sy+w*.05); c.lineTo(w*.285,sy-w*.04); c.lineTo(w*.33,sy-w*.05); c.moveTo(S2[0],sy+w*.02); c.lineTo(S2[0]-w*.02,sy-w*.03); c.lineTo(S2[0]+w*.015,sy-w*.04); c.stroke();
  c.fillStyle='#212529'; for(const [a] of [S1,S2]){ c.beginPath(); c.roundRect(a-w*.04,sy-w*.012,w*.08,w*.026,w*.012); c.fill(); }
  for(const [a,b] of [P1,P2]){ c.fillStyle='#495057'; c.beginPath(); c.arc(a,b,w*.024,0,7); c.fill(); }
  const u=w*.16; if(nb>=1&&!margo) cyclisteTa17(c,S1[0],sy,u,'#f08c00','#e0ac69',P1[0]+w*.02,ped,S2[0]-w*.01,sy-w*.035); if(margo) margoTa17(c,S1[0],ped+w*.02,w*.00235,{coiffe:'casque',guidon:true}); if(nb>=2||margo) cyclisteTa17(c,S2[0],sy,u,'#1c7ed6','#8d5524',P2[0]+w*.02,ped,w*.31,sy-w*.045);
  c.restore(); }
/* La route au bord d'un champ ; yR = le haut de la route */
function routeTa17(c,yR){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff9db'; c.beginPath(); c.arc(955,225,46,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-50,yR-190,1160,200); c.strokeStyle='#f5c211'; c.lineWidth=9; for(let i=0;i<30;i++){ c.beginPath(); c.moveTo(i*38-10,yR-30); c.lineTo(i*38-4,yR-110-(i%3)*12); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(-50,yR,1160,500); c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.setLineDash([60,40]); c.beginPath(); c.moveTo(-50,yR+110); c.lineTo(1110,yR+110); c.stroke(); c.setLineDash([]); }

FILMS['table-2']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.55, '01-question':15.365, '01b-reponse':10.96, '02-commentaire':6.335, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-2'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const COUL=['#e03131','#1c7ed6','#2b8a3e','#ae3ec9','#0c8599','#c2255c','#5f3dc4','#d9480f','#1864ab'];
  const finTitre=m0("Aujourd'hui")-.08, tTan=m0('tandem'), tDeux0=m0('deux');
  const t9=mq('Neuf'), tTanQ=mq('tandems'), tComb=mq('Combien');
  const tLe=mr('Le'), tDb=mr('double'), tN=mr('neuf'), tN1=mr('neuf',2), tPl=mr('plus'), tN2=mr('neuf',3), t18=mr('dix-huit'), LA=lettreT('01b-reponse','A'), tDeux=mr('deux'), tDbl=mr('doubler'), LB=lettreT('01b-reponse','B'), tUn=mr('un'), tTrop=mr('trop');
  const tComC=mc('combien'), tDouze=mc('douze');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo à l'arrière du tandem */
      routeTa17(c,560); tandemTa17(c,528,668,770,'#e03131',{margo:true,tour:T*3});
      et(c,T,tTan,T>=tDeux0?`1 tandem = 2 cyclistes`:'1 tandem',528,80,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(228,150,600,325,30); c.fill(); if(T>=tComC) tandemTa17(c,528,455,500,'#e03131',{nb:2,z:zoom(T,tComC,.3)});
      ligneTA(c,T,528,580,[['12 cyclistes',tDouze],['=',tDouze],['?',tComC,J],['tandems',tComC]],92,{maxW:960}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['9',q],['×',q,J],['2',q],['=',q],['18',q,OK]],124); ligneTA(c,T,528,260,[['9',q],['+',q,J],['9',q],['=',q],['18',q,OK]],110);
      piegeTA(c,T,'A',130,430,['9 + 2 = 11','ce n\'est pas le double'],LA,tDeux,tDbl,{taille:60,r:44,maxW:800}); piegeTA(c,T,'B',130,610,['10 × 2 = 20','un tandem de trop'],LB,tUn,tTrop,{taille:60,r:44,maxW:800}); }
    else { /* 9 tandems vides au départ ; à la réponse, les cyclistes montent deux par deux */
      c.fillStyle='#ced4da'; c.fillRect(-50,-50,1160,830); c.strokeStyle='#f8f9fa'; c.lineWidth=7; for(const y of [336,522,708]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
      for(let i=0;i<9;i++){ const t=q+.25+i*.08, tm=tLe+i*.28; if(T>=t) tandemTa17(c,188+(i%3)*340,328+Math.floor(i/3)*186,300,COUL[i],{z:zoom(T,t,.25),nb:T>=tm?2:0}); }
      if(T<tN-.1) bandeauTa17(c,T,[['9',t9],['×',t9+.4,J],['2',t9+.6],['=',tComb],['?',tComb,J]],92);
      else bandeauTa17(c,T,[['9',tN1],['+',tPl,J],['9',tN2],['=',t18],['18',t18,OK]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de cyclistes${NBSP}?`,mq('de'),mq('cyclistes'))],pause:pauseQ,
    choix:[['11','onze'],['20','vingt'],['18','dix-huit']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`18${NBSP}cyclistes`,t18)],suite:[] };
  poserMiniature(outils,q-.3,'9 tandems,<br>? cyclistes',ardoiseMini([['1 tandem :','#ffd43b'],['2 cyclistes'],['9 × 2 = ?']],560,310));
  return { clips,FIN,titre:"Les tandems",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
