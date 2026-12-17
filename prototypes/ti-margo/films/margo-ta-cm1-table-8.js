/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 23 : « Les scorpions » (micro table_8), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-8-short.json.
   Un scorpion = 8 pattes (et 2 pinces). Huit scorpions : A 64, B 16, C 32 → A (8 → 16 → 32 → 64, trois doubles). Commentaire : 3 scorpions.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta23).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa23(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauTa23(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un SCORPION vu de dessus, la tête en haut : (x, y) le centre, h ; on = nombre de pattes éclairées ; pinces = 1 (normales), 0 (effacées), 2 (éclairées) */
function scorpionTa23(c,x,y,h,{z=1,on=0,pinces=1,coul='#c97b2d'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z)*h/200; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; const D='#4a2508';
  for(let i=0;i<8;i++){ const sg=i<4?-1:1, j=i%4, al=i<on, y0=-22+j*15, x1=sg*(50+j*2), y1=-46+j*27, x2=sg*(82-Math.abs(j-1.5)*5), y2=-20+j*33; for(const [cl,l] of [[al?'#e67700':D,al?17:10],[al?'#ffd43b':coul,al?10:6]]){ c.strokeStyle=cl; c.lineWidth=l; c.beginPath(); c.moveTo(sg*14,y0); c.lineTo(x1,y1); c.lineTo(x2,y2); c.stroke(); } }
  c.save(); if(pinces===0) c.globalAlpha=.28; for(const sg of [-1,1]){ for(const [cl,l] of [[D,13],[pinces===2?'#ffd43b':coul,8]]){ c.strokeStyle=cl; c.lineWidth=l; c.beginPath(); c.moveTo(sg*10,-38); c.lineTo(sg*34,-58); c.lineTo(sg*31,-74); c.stroke(); } c.save(); c.translate(sg*30,-84); c.scale(sg,1); c.rotate(.12); c.fillStyle=pinces===2?'#ffd43b':coul; c.strokeStyle=D; c.lineWidth=3; c.beginPath(); c.moveTo(-5,12); c.quadraticCurveTo(-17,-6,-10,-27); c.quadraticCurveTo(-5,-14,1,-9); c.quadraticCurveTo(8,-16,13,-25); c.quadraticCurveTo(19,-4,7,12); c.closePath(); c.fill(); c.stroke(); c.restore(); } c.restore();
  c.fillStyle=coul; c.strokeStyle=D; c.lineWidth=3; c.beginPath(); c.moveTo(-15,-44); c.quadraticCurveTo(0,-52,15,-44); c.bezierCurveTo(30,-20,26,28,12,42); c.lineTo(-12,42); c.bezierCurveTo(-26,28,-30,-20,-15,-44); c.closePath(); c.fill(); c.stroke(); c.lineWidth=2; for(const yy of [-18,-4,10,24]){ c.beginPath(); c.moveTo(-21+Math.abs(yy-2)*.12,yy); c.quadraticCurveTo(0,yy+5,21-Math.abs(yy-2)*.12,yy); c.stroke(); }
  c.lineWidth=2.5; [[0,48,9],[3,60,8.5],[9,71,8],[18,79,7.5],[29,81,7]].forEach(([a,b,r])=>{ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); }); c.fillStyle='#7a3b0c'; c.beginPath(); c.moveTo(34,88); c.quadraticCurveTo(50,84,44,62); c.quadraticCurveTo(36,66,31,75); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*6,-35,3.4,0,7); c.fill(); } c.restore(); }
/* Le désert, la nuit : ciel, lune, étoiles, dunes, un cactus */
function desertTa23(c){ c.fillStyle='#152a4f'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff'; for(let i=0;i<34;i++){ const h=k=>{ const v=Math.sin(i*12.9898+k*78.233)*43758.5453; return v-Math.floor(v); }; c.beginPath(); c.arc(h(1)*1056,h(2)*330,1.5+h(3)*3,0,7); c.fill(); } c.fillStyle='#fff3bf'; c.beginPath(); c.arc(130,165,58,0,7); c.fill(); c.fillStyle='#ffe8a3'; c.beginPath(); c.arc(112,150,11,0,7); c.arc(148,182,8,0,7); c.fill();
  c.fillStyle='#6b5a7a'; c.beginPath(); c.ellipse(260,540,480,130,0,0,7); c.ellipse(900,550,430,110,0,0,7); c.fill(); c.fillStyle='#8f7590'; c.fillRect(-50,540,1160,300); }
/* Une LAMPE de poche : (x, y) la main, rot ; son faisceau va jusqu'à (fx, fy), rayon fr */
function lampeTa23(c,x,y,fx,fy,fr){ const a=Math.atan2(fy-y,fx-x), d=Math.hypot(fx-x,fy-y); c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='rgba(255,236,153,.3)'; c.beginPath(); c.moveTo(62,-18); c.lineTo(d,-fr); c.arc(d,0,fr,-Math.PI/2,Math.PI/2); c.lineTo(62,18); c.closePath(); c.fill(); c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-28,-12,66,24,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(36,-12); c.lineTo(62,-22); c.lineTo(62,22); c.lineTo(36,12); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une page du CARNET à spirale */
function carnetTa23(c){ c.fillStyle='#8a5a2b'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(22,160,1012,542,18); c.fill(); c.stroke(); }

FILMS['table-8']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.785, '01-question':16.705, '01b-reponse':10.665, '02-commentaire':5.91, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-8'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('La')-.08, tObs=m0("j'observe"), tUn=m0('Un'), t80=m0('huit'), tDeP=m0('deux');
  const t8=mq('Huit'), tH2Q=mq('huit',2), tSans=mq('sans'), tComb=mq('Combien');
  const tTr=mr('Trois'), t16=mr('seize'), t32=mr('trente-deux'), t64=mr('soixante-quatre'), LB=lettreT('01b-reponse','B'), tAdd=mr('additionne'), tH2R=mr('huit',2), LC=lettreT('01b-reponse','C'), tOub=mr('oublie'), tDb=mr('double',1);
  const tComC=mc('combien'), tTrC=mc('trois');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la nuit, Ti Margo éclaire un scorpion, de loin */
      desertTa23(c); c.fillStyle='#b8a48f'; c.strokeStyle='#5c4a3a'; c.lineWidth=6; c.beginPath(); c.ellipse(740,465,285,205,0,0,7); c.fill(); c.stroke();
      const on=T>=t80?Math.min(8,1+Math.floor((T-t80)/.09)):0; scorpionTa23(c,740,478,322,{on,pinces:T>=tDeP?2:1});
      margoTa23(c,165,700,1.35,{coiffe:'chapeau'}); lampeTa23(c,262,512,560,480,62); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(258,513,17,0,7); c.fill(); c.stroke();
      if(T<tUn) et(c,T,tObs,'un scorpion, de loin',560,72,66,ROSE,1); else et(c,T,tUn,T>=tDeP?'8 pattes + 2 pinces':T>=t80?'8 pattes':'1 scorpion',560,72,70,ROSE,1); }
    else if(T>=com){ /* à toi : 3 scorpions */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); for(let i=0;i<3;i++){ const t=tTrC-.2+i*.1; if(T>=t) scorpionTa23(c,188+i*340,320,300,{z:zoom(T,t,.25),pinces:0}); }
      ligneTA(c,T,528,600,[['3 scorpions',tTrC],['=',tTrC],['?',tComC,J],['pattes',tTrC]],96,{maxW:960}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); chaineTA(c,T,528,235,[['8',q],['16',q],['32',q],['64',q]],{taille:140,maxW:960});
      piegeTA(c,T,'B',130,430,['8 + 8 = 16'],LB,tAdd,tH2R,{taille:72,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['il manque un double'],LC,tOub,tDb,{taille:68,r:44,maxW:800}); }
    else if(T>=tTr-.12){ /* trois doubles : 2, puis 4, puis 8 pattes éclairées */
      ardoise(c); chaineTA(c,T,528,182,[['8',tTr],['16',t16],['32',t32],['64',t64]],{taille:112,maxW:960});
      for(let i=0;i<8;i++) scorpionTa23(c,140+(i%4)*259,388+Math.floor(i/4)*214,192,{pinces:0,on:T>=t64?8:T>=t32?4:T>=t16?2:1}); }
    else { /* 8 scorpions dessinés sur le carnet */
      carnetTa23(c); for(let i=0;i<8;i++){ const t=t8+i*.08; if(T>=t) scorpionTa23(c,146+(i%4)*255,312+Math.floor(i/4)*256,222,{z:zoom(T,t,.25),pinces:T>=tSans?0:1}); }
      bandeauTa23(c,T,[['8',t8],['×',tH2Q,J],['8',tH2Q],['=',tComb],['?',tComb,J]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`de pattes${NBSP}?`,mq('de'),mq('pattes',2))],pause:pauseQ,
    choix:[['64','soixante-quatre'],['16','seize'],['32','trente-deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`64${NBSP}pattes`,t64)],suite:[] };
  poserMiniature(outils,q-.3,'8 scorpions,<br>? pattes',ardoiseMini([['1 scorpion :','#ffd43b'],['8 pattes'],['8 × 8 = ?']],560,310));
  return { clips,FIN,titre:"Les scorpions",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
