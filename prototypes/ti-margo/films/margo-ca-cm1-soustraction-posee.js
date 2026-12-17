/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 31 : « Les éléphants » (micro calcul_soustraction_posee), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-soustraction-posee-short.json.
   4 250 − 2 380 : A 2 130, B 1 870, C 2 970 → B. Commentaire : 4 250 − 1 640 (2 610).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca31).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa31(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const pattesCa31=(c,xs,y0,w,coul,b,haut)=>{ c.fillStyle=coul; c.strokeStyle=b; for(const x of xs){ c.beginPath(); c.roundRect(x-w/2,y0,w,-y0,[2,2,w*.22,w*.22]); c.fill(); c.stroke(); if(haut){ c.fillRect(x-w/2+2.6,y0-5,w-5.2,12); } } };
/* Un ÉLÉPHANT, la tête à droite : (x, yBas), w */
function elephantCa31(c,x,yBas,w,dir=1){ c.save(); c.translate(x,yBas); const k=w/420; c.scale(k*dir,k); c.lineJoin='round'; c.lineCap='round'; c.lineWidth=5; const G='#95a0ab', F='#6f7b87', B='#343f4a';
  c.strokeStyle=B; c.lineWidth=7; c.beginPath(); c.moveTo(-176,-200); c.quadraticCurveTo(-204,-160,-194,-112); c.stroke(); c.lineWidth=5; pattesCa31(c,[-112,52],-120,52,F,B); c.fillStyle=G; c.strokeStyle=B; c.beginPath(); c.ellipse(-46,-192,140,92,0,0,7); c.fill(); c.stroke(); pattesCa31(c,[-142,22],-130,56,G,B,1); c.fillStyle=G; c.beginPath(); c.ellipse(-60,-178,112,60,0,0,7); c.fill();
  for(const [cl,e] of [[B,50],[G,40]]){ c.strokeStyle=cl; c.lineWidth=e; c.beginPath(); c.moveTo(152,-206); c.bezierCurveTo(196,-160,176,-96,184,-58); c.stroke(); } c.strokeStyle=clCa31; c.lineWidth=4; for(const [a,b] of [[178,-150],[180,-120],[182,-92]]){ c.beginPath(); c.moveTo(a-17,b); c.lineTo(a+15,b-3); c.stroke(); }
  c.strokeStyle=B; c.lineWidth=5; c.fillStyle=G; c.beginPath(); c.ellipse(116,-234,66,62,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fffbe8'; c.beginPath(); c.moveTo(134,-190); c.quadraticCurveTo(156,-140,206,-146); c.quadraticCurveTo(172,-166,156,-198); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#808c98'; c.beginPath(); c.moveTo(92,-284); c.bezierCurveTo(30,-316,-8,-262,12,-206); c.bezierCurveTo(24,-166,62,-152,80,-176); c.bezierCurveTo(96,-200,104,-250,92,-284); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(138,-240,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(140,-242,2.4,0,7); c.fill(); c.restore(); }
const clCa31='#6f7b87';
/* Un RHINOCÉROS, la tête à droite */
function rhinoCa31(c,x,yBas,w,dir=1){ c.save(); c.translate(x,yBas); const k=w/400; c.scale(k*dir,k); c.lineJoin='round'; c.lineCap='round'; const G='#a39a8c', F='#7d7568', B='#453f36'; c.strokeStyle=B; c.lineWidth=7; c.beginPath(); c.moveTo(-168,-146); c.quadraticCurveTo(-192,-120,-182,-86); c.stroke(); c.lineWidth=5; pattesCa31(c,[-104,46],-80,46,F,B); c.fillStyle=G; c.strokeStyle=B; c.beginPath(); c.moveTo(-172,-120); c.bezierCurveTo(-178,-196,-90,-206,-40,-190); c.bezierCurveTo(0,-182,40,-214,74,-190); c.bezierCurveTo(104,-166,96,-70,50,-58); c.lineTo(-120,-54); c.bezierCurveTo(-156,-60,-170,-90,-172,-120); c.closePath(); c.fill(); c.stroke(); pattesCa31(c,[-132,20],-84,50,G,B,1); c.fillStyle=G; c.fillRect(-150,-96,200,26);
  c.beginPath(); c.moveTo(62,-178); c.bezierCurveTo(100,-182,130,-160,150,-128); c.bezierCurveTo(176,-116,186,-84,166,-70); c.bezierCurveTo(140,-60,110,-70,88,-82); c.bezierCurveTo(60,-96,50,-150,62,-178); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f1e9d8'; c.beginPath(); c.moveTo(150,-126); c.quadraticCurveTo(186,-150,190,-200); c.quadraticCurveTo(204,-140,176,-104); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(122,-154); c.quadraticCurveTo(140,-166,140,-188); c.quadraticCurveTo(152,-158,144,-136); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=G; c.beginPath(); c.ellipse(76,-192,12,22,-.3,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(118,-124,6,0,7); c.arc(164,-92,4,0,7); c.fill(); c.lineWidth=4; c.beginPath(); c.moveTo(160,-76); c.quadraticCurveTo(140,-74,128,-80); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(-60,-186); c.quadraticCurveTo(-76,-130,-64,-84); c.moveTo(40,-190); c.quadraticCurveTo(26,-140,38,-96); c.stroke(); c.restore(); }
/* Un HIPPOPOTAME, la tête à droite */
function hippoCa31(c,x,yBas,w,dir=1){ c.save(); c.translate(x,yBas); const k=w/380; c.scale(k*dir,k); c.lineJoin='round'; c.lineCap='round'; const G='#a58a9b', F='#80697a', B='#463541'; c.strokeStyle=B; c.lineWidth=5; pattesCa31(c,[-98,38],-62,50,F,B); c.fillStyle=G; c.beginPath(); c.ellipse(-44,-112,134,78,0,0,7); c.fill(); c.stroke(); pattesCa31(c,[-128,10],-66,52,G,B,1); c.fillStyle=G; c.beginPath(); c.ellipse(-50,-98,112,48,0,0,7); c.fill(); c.beginPath(); c.moveTo(64,-190); c.bezierCurveTo(110,-204,126,-160,150,-146); c.bezierCurveTo(196,-140,200,-76,160,-68); c.bezierCurveTo(110,-60,60,-70,48,-110); c.bezierCurveTo(40,-144,46,-178,64,-190); c.closePath(); c.fill(); c.stroke(); for(const a of [66,92]){ c.beginPath(); c.ellipse(a,-194,10,13,0,0,7); c.fill(); c.stroke(); } c.fillStyle='#212529'; c.beginPath(); c.arc(108,-160,6.5,0,7); c.fill(); c.beginPath(); c.ellipse(164,-128,5,7,0,0,7); c.ellipse(182,-120,4,6,0,0,7); c.fill(); c.lineWidth=4; c.beginPath(); c.moveTo(184,-88); c.quadraticCurveTo(140,-74,104,-94); c.stroke(); c.restore(); }
/* La SAVANE */
function savaneCa31(c,h=330){ c.fillStyle='#ffe3b3'; c.fillRect(-50,-50,1160,h+60); c.fillStyle='#ffb84d'; c.beginPath(); c.arc(120,120,58,0,7); c.fill(); c.strokeStyle='#6b4423'; c.lineCap='round'; for(const [x,s] of [[945,1],[690,.62]]){ c.lineWidth=18*s; c.beginPath(); c.moveTo(x,h+10); c.lineTo(x-8*s,h-110*s); c.moveTo(x-5*s,h-70*s); c.lineTo(x+50*s,h-140*s); c.stroke(); c.fillStyle='#7a9a3a'; c.beginPath(); c.ellipse(x,h-142*s,140*s,32*s,0,0,7); c.fill(); c.beginPath(); c.ellipse(x+26*s,h-168*s,90*s,24*s,0,0,7); c.fill(); }
  c.fillStyle='#e0b45c'; c.fillRect(-50,h,1160,900); c.strokeStyle='#b98a35'; c.lineWidth=5; for(let i=0;i<22;i++){ const x=(i*197)%1060, y=h+30+(i*89)%350; c.beginPath(); c.moveTo(x,y); c.lineTo(x-9,y-22); c.moveTo(x,y); c.lineTo(x+3,y-27); c.moveTo(x,y); c.lineTo(x+14,y-20); c.stroke(); } }

FILMS['soustraction-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.395, '01-question':16.385, '01b-reponse':21.47, '02-commentaire':10.62, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['soustraction-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Cet')-.08, t4250=m0('quatre'), tRh=m0('rhinocéros'), t2380=m0('deux',2);
  const tComb=mq('Combien');
  const a0=mr('Zéro'), a0b=mr('zéro',2), a0c=mr('zéro',3), k1=mr('casse'), kC=mr('centaine'), b15=mr('quinze'), b8=mr('huit'), b7=mr('sept'), k2=mr('casse',2), kM=mr('millier'), c11=mr('onze'), c3=mr('trois'), c8=mr('huit',2), d3=mr('Trois',2), d2=mr('deux'), d1=mr('un',2), e1870=mr('Mille'), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tCal=mr('calcule'), tEnv=mr("l'envers"), tOu=mr('oublie'), tCas=mr('cassés');
  const tHi=mc('hippopotame'), t1640=mc('mille'), tCc=mc('Combien'), D=CRAIE.r1, U=CRAIE.r0, C=CRAIE.r2, M4=CRAIE.r3, dans=(T,a,b)=>T>=a&&T<b?1:0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la savane */
      savaneCa31(c,330); elephantCa31(c,235,650,430); rhinoCa31(c,840,650,360,-1); margoCa31(c,535,700,1.15,{coiffe:'chapeau'});
      et(c,T,t4250,`4${NBSP}250 kg`,240,255,74,BLEU,1); et(c,T,tRh,T>=t2380?`2${NBSP}380 kg`:'rhinocéros',835,378,T>=t2380?74:60,ROSE,T>=t2380?1:0); }
    else if(T>=com){ /* à toi : l'hippopotame */
      savaneCa31(c,225); et(c,T,com+.2,`À toi${NBSP}!`,528,58,58,ORANGE); elephantCa31(c,255,515,400); et(c,T,com+.3,`4${NBSP}250 kg`,430,165,54,BLEU); if(T>=tHi-.1) hippoCa31(c,820,515,320,-1); et(c,T,t1640,`1${NBSP}640 kg`,830,281,60,ROSE);
      if(T>=tCc){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.roundRect(50,548,956,145,36); c.fill(); c.stroke(); ligneTA(c,T,528,622,[[`4${NBSP}250`,tCc],['−',tCc+.2,J],[`1${NBSP}640`,tCc+.3],['=',tCc+.6],['?',tCc+.7,J]],112,{maxW:880}); } }
    else { /* 4 250 − 2 380, posée */
      ardoise(c); const rep=T>=a0-.12; const o=poseeCA(c,T,965,rep?135:170,['4250','2380'],{taille:rep?108:118,signe:'−',res:'1870',tRes:{u:a0c,d:b7,c:c8,m:d1},casses:[{r:'c',t:kC,v:'1'},{r:'d',t:b15,v:'15'},{r:'m',t:kM,v:'3'},{r:'c',t:c11,v:'11'}],lueurs:{u:dans(T,a0-.12,k1-.1),d:dans(T,k1-.1,k2-.1),c:dans(T,k2-.1,d3-.1),m:dans(T,d3-.1,e1870-.1)}});
      if(!rep){ if(T>=tComb) ecrire(c,'?',823,o.yRes,128*Math.min(1.06,zoom(T,tComb,.35)),RG); elephantCa31(c,235,305,370); et(c,T,q+.2,`4${NBSP}250 kg`,235,365,56,BLEU); rhinoCa31(c,235,582,300); et(c,T,q+.2,`2${NBSP}380 kg`,235,648,56,ROSE); }
      else { ligneTA(c,T,235,70,[['0',a0],['−',a0+.3,J],['0',a0b],['=',a0c],['0',a0c,U]],96,{maxW:430}); ligneTA(c,T,235,175,[['15',b15],['−',b15+.3,J],['8',b8],['=',b7],['7',b7,D]],96,{maxW:430}); ligneTA(c,T,235,280,[['11',c11],['−',c11+.3,J],['3',c3],['=',c8],['8',c8,C]],96,{maxW:430}); ligneTA(c,T,235,385,[['3',d3],['−',d3+.2,J],['2',d2],['=',d1],['1',d1,M4]],96,{maxW:430}); if(T>=e1870) ecrire(c,`1${NBSP}870 kg de plus`,528,505,82*Math.min(1.06,zoom(T,e1870,.35)),OK);
        piegeTA(c,T,'A',95,596,[`2${NBSP}130${NBSP}: colonnes à l'envers`],LA,tCal,tEnv+.4,{taille:60,r:33,maxW:880}); piegeTA(c,T,'C',95,678,[`2${NBSP}970${NBSP}: rangs cassés, pas diminués`],LC,tOu,tCas+.4,{taille:54,r:33,maxW:845}); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien de kilos',tComb,mq('de'),mq('kilos')),ph(`de plus${NBSP}?`,mq('de',2),mq('plus'))],pause:pauseQ,
    choix:[[`2${NBSP}130`,'deux'],[`1${NBSP}870`,'mille',2],[`2${NBSP}970`,'deux',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`1${NBSP}870 kilos`,e1870)],suite:[] };
  poserMiniature(outils,q-.3,'4 250 − 2 380 = ?',ardoiseMini([['4 250'],['− 2 380','#ffd43b'],['= ?']],440,330));
  return { clips,FIN,titre:"Les éléphants",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
