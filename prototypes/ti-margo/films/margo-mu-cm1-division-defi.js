/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 50 : « Les morses » (micro division_defi), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-defi-short.json.
   63 morses en groupes de 7, 2 groupes plongent : A 7, B 61, C 49 → C (63 ÷ 7 = 9, 9 − 2 = 7, 7 × 7 = 49). Commentaire : 48 morses, groupes de 6, 3 groupes plongent.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu50).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu50(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu50(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un MORSE couché, tête à gauche : (x, yBas), w = sa longueur ; sens = -1 : tête à droite */
function morseMu50(c,x,yBas,w,{z=1,sens=1,resp=0,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.05,z)*w/200; c.save(); c.globalAlpha=alpha; c.translate(x,yBas); c.scale(k*sens,k); c.lineCap='round'; c.lineJoin='round'; c.fillStyle='#9a6a4c'; c.strokeStyle='#4d2f1e'; c.lineWidth=4.5;
  c.beginPath(); c.moveTo(78,-16); c.quadraticCurveTo(98,-34,104,-22); c.quadraticCurveTo(102,-14,94,-12); c.quadraticCurveTo(106,-6,98,0); c.quadraticCurveTo(84,2,70,-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-64,-6); c.quadraticCurveTo(-74,-70,-52,-96); c.quadraticCurveTo(-20,-112-resp,20,-84-resp); c.quadraticCurveTo(66,-58-resp,86,-14); c.quadraticCurveTo(84,0,60,0); c.lineTo(-52,0); c.quadraticCurveTo(-62,0,-64,-6); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(77,47,30,.55)'; c.lineWidth=4; c.beginPath(); c.moveTo(-24,-78); c.quadraticCurveTo(-14,-60,-22,-44); c.moveTo(4,-74); c.quadraticCurveTo(14,-56,6,-40); c.stroke();
  c.fillStyle='#825640'; c.strokeStyle='#4d2f1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-34); c.quadraticCurveTo(-14,-14,-22,0); c.quadraticCurveTo(-46,6,-60,-2); c.quadraticCurveTo(-50,-14,-34,-34); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#9a6a4c'; c.lineWidth=4.5; c.beginPath(); c.arc(-62,-92,31,0,7); c.fill(); c.stroke(); c.fillStyle='#fffdf0'; c.strokeStyle='#8a7a5a'; c.lineWidth=2.6; for(const d of [-78,-56]){ c.beginPath(); c.moveTo(d-6,-76); c.quadraticCurveTo(d-8,-50,d-3,-30); c.quadraticCurveTo(d+6,-50,d+7,-76); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#c79a7c'; c.strokeStyle='#4d2f1e'; c.lineWidth=3; c.beginPath(); c.ellipse(-78,-82,15,12,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-55,-82,15,12,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-67,-93,8,5.5,0,0,7); c.fill(); c.beginPath(); c.arc(-77,-106,4,0,7); c.fill(); c.beginPath(); c.arc(-53,-106,4,0,7); c.fill(); c.fillStyle='#4d2f1e'; for(const [a,b] of [[-84,-84],[-78,-78],[-60,-78],[-52,-84]]){ c.beginPath(); c.arc(a,b,1.8,0,7); c.fill(); } c.restore(); }
/* La BANQUISE ; yS = l'horizon, yE = le bord de l'eau (null : pas d'eau devant) */
function banquiseMu50(c,T,yS,yE=null){ c.fillStyle='#cfe3f3'; c.fillRect(-50,-50,1160,830); c.fillStyle='#a9c8e0'; for(const [x,h,w] of [[80,90,260],[330,60,220],[620,110,320],[930,80,280]]){ c.beginPath(); c.moveTo(x-w/2,yS); c.lineTo(x-w*.2,yS-h*.8); c.lineTo(x,yS-h); c.lineTo(x+w*.24,yS-h*.62); c.lineTo(x+w/2,yS); c.closePath(); c.fill(); } c.fillStyle='#fbfdff'; c.fillRect(-50,yS,1160,830); c.strokeStyle='#d5e6f3'; c.lineWidth=4; for(let i=0;i<9;i++){ const x=40+(i*233)%1000, y=yS+30+(i*67)%340; c.beginPath(); c.moveTo(x,y); c.lineTo(x+40,y+12); c.lineTo(x+92,y+4); c.stroke(); }
  if(yE!=null){ c.fillStyle='#3b8fc4'; c.fillRect(-50,yE,1160,400); c.fillStyle='#a9d6ee'; c.fillRect(-50,yE,1160,12); c.strokeStyle='#8ecbe8'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<9;i++){ const x=((i*137+T*16)%1160)-50, y=yE+38+(i%2)*28; c.beginPath(); c.moveTo(x-26,y); c.quadraticCurveTo(x,y-12,x+26,y); c.stroke(); } } }

FILMS['division-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.0, '01-question':19.855, '01b-reponse':19.36, '02-commentaire':10.505, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Sur')-.08, tBa=m0('banquise'), tMo=m0('morses'), tRe0=m0('reposent');
  const t63=mq('Soixante-trois'), tGr=mq('groupes'), t7=mq('sept'), t2=mq('deux'), tPl=mq('plongent');
  const t63r=mr('Soixante-trois'), tD=mr('divisé'), t7r=mr('sept'), t9=mr('neuf'), t2r=mr('Deux'), tPr=mr('plongent'), t7b=mr('sept',2), t7c=mr('Sept',3), tF=mr('fois'), t7d=mr('sept',4), t49=mr('quarante-neuf'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), tCo=mr('compte'), tPa=mr('pas'), tEn=mr('enlève'), tMr=mr('morses',3);
  const t48=mc('quarante-huit'), t6=mc('six'), t3=mc('trois'), tCb=mc('Combien');
  /* neuf groupes de sept : cinq en haut, quatre en bas ; les deux derniers sont au bord de l'eau */
  const xg=g=>114+(g<5?g:g-5)*207, yg=g=>g<5?118:240;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la banquise */
      banquiseMu50(c,T,300,640); const r=Math.sin(T*1.5)*3; [[455,392,150,1],[610,380,150,-1],[790,392,155,1],[950,384,150,-1]].forEach(([x,y,w,s])=>morseMu50(c,x,y,w,{sens:s,resp:r})); [[500,510,215,1],[720,500,215,1],[925,512,215,-1]].forEach(([x,y,w,s])=>morseMu50(c,x,y,w,{sens:s,resp:r})); [[590,632,250,1],[870,632,250,-1]].forEach(([x,y,w,s])=>morseMu50(c,x,y,w,{sens:s,resp:r}));
      margoMu50(c,180,622,1.48,{coiffe:'bonnet',echarpe:'#e03131',maillot:'#1971c2'}); if(T<tMo) et(c,T,tBa,'la banquise',528,90,70,BLEU); else et(c,T,T>=tRe0?tRe0:tMo,T>=tRe0?'les morses se reposent':'des morses',528,90,68,ORANGE); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,64,64,ORANGE); if(T>=t48) for(let i=0;i<3;i++) morseMu50(c,300+i*228,250,190,{sens:i===2?-1:1}); et(c,T,t48,'48 morses',240,318,70,BLEU); et(c,T,t6,'groupes de 6',750,318,70,ROSE); et(c,T,t3,'3 groupes plongent',528,460,76,VERT); et(c,T,tCb,`combien sur la glace${NBSP}?`,528,612,76,ORANGE); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['7',q],['×',q,J],['7',q],['=',q],['49',q,OK]],140);
      piegeTA(c,T,'A',130,320,['7 groupes,','pas 7 morses'],LA,tCo,tPa+.8,{taille:78,r:44,maxW:800}); piegeTA(c,T,'B',130,560,['63 − 2 = 61'],LB,tEn,tMr+.5,{taille:92,r:44,maxW:800}); }
    else if(T>=t63r-.1){ /* neuf groupes, deux plongent, il en reste sept */
      c.fillStyle='#fbfdff'; c.fillRect(-50,-50,1160,310); c.fillStyle='#3b8fc4'; c.fillRect(424,130,700,130); c.fillStyle='#a9d6ee'; c.fillRect(424,130,700,8);
      const uP=T>=tPr-.3?(T-tPr+.3)/1:0; for(let g=0;g<9;g++){ const t=t63r+g*.22, x=xg(g), y=yg(g); if(T<t) continue; const pl=g>6, w=pl?Math.max(0,Math.min(1,uP)):0;
        if(!pl){ c.fillStyle='#e7f3fc'; c.strokeStyle='#74a9d8'; } else { c.fillStyle='#fbfdff'; c.strokeStyle='#a9c9e2'; } c.lineWidth=4; c.globalAlpha=1-w; c.beginPath(); c.roundRect(x-98,y-104,196,112,16); c.fill(); c.stroke(); c.globalAlpha=1;
        if(w<1) for(let i=0;i<7;i++) morseMu50(c,x+(i<4?i-1.5:i-5)*46.5,y+(i<4?-51:-2)+w*30,42,{z:zoom(T,t+i*.03,.2),alpha:1-w}); if(pl&&w>.3){ c.strokeStyle='#d0ebff'; c.lineWidth=6; for(const R of [22,44]){ c.beginPath(); c.ellipse(x,y-48,R*2*Math.min(1,w*1.2),R*.9*Math.min(1,w*1.2),0,0,7); c.stroke(); } } }
      c.fillStyle='#1f3b2c'; c.fillRect(-50,260,1160,520); ligneTA(c,T,528,335,[['63',t63r],['÷',tD,J],['7',t7r],['=',t9-.05],['9',t9],['groupes',t9+.27]],106,{maxW:980}); ligneTA(c,T,528,472,[['9',t2r-.2],['−',t2r-.1,J],['2',t2r,'#ffc078'],['=',t7b-.05],['7',t7b],['groupes',t7b+.3]],106,{maxW:980}); ligneTA(c,T,528,620,[['7',t7c],['×',tF,J],['7',t7d],['=',t49-.05],['49',t49,OK],['morses',t49+.6,OK]],124,{maxW:980}); }
    else { /* 63 morses, groupes de 7, deux groupes plongent */
      banquiseMu50(c,T,150); for(let i=0;i<63;i++){ const l=Math.floor(i/13), t=t63+i*.02; if(T>=t) morseMu50(c,(l<4?50:90)+(i%13)*79.6,218+l*75,70,{z:zoom(T,t,.2),sens:i%4===2?-1:1}); }
      bandeauMu50(c,T,[['63',t63],['÷',tGr,J],['7',t7]],96); et(c,T,t63+.7,'63 morses',285,571,54,BLEU); et(c,T,t7,'groupes de 7',730,571,54,ORANGE); et(c,T,t2,'2 groupes plongent',528,666,54,ROSE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien de morses',mq('Combien'),mq('de',2),mq('morses',2)),ph(`restent sur la glace${NBSP}?`,mq('restent'),mq('sur'),mq('la'),mq('glace'))],pause:pauseQ,
    choix:[['7','sept'],['61','soixante'],['49','quarante-neuf']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`49${NBSP}morses`,t49)],suite:[] };
  poserMiniature(outils,q-.3,'Défi :<br>les morses',ardoiseMini([['63 morses','#ffd43b'],['groupes de 7'],['2 plongent !']],560,310));
  return { clips,FIN,titre:"Les morses",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
