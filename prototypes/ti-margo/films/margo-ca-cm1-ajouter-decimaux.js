/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 33 : « Le patinage artistique » (micro calcul_decimal_addition), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-ajouter-decimaux-short.json.
   Sauts 7,5 + danse 8,7 : A 16,2, B 15,12, C 15,2 → A. Commentaire : 6,9 + 8,4.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca33).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa33(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa33(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Ti Margo PATINEUR : costume à paillettes, patins ; (x, yBas) la glace, s ; T fait glisser et tourner doucement */
function patineurCa33(c,x,yBas,s,T){ const b=Math.sin(T*1.6); c.save(); c.translate(x,yBas-16*s); c.rotate(b*.05); margoCa33(c,0,0,s,{maillot:'#7048e8'}); c.scale(s,s); c.fillStyle='#ffe066'; for(const [a,d,r] of [[-22,-126,4],[-4,-112,5],[18,-128,4],[24,-104,5],[-20,-96,5],[2,-84,4],[22,-78,4],[-12,-76,3.5]]){ c.beginPath(); for(let i=0;i<8;i++){ const g=i*Math.PI/4+T*.8, q=i%2?r*.45:r*1.4; c.lineTo(a+Math.cos(g)*q,d+Math.sin(g)*q); } c.closePath(); c.fill(); }
  for(const sg of [-1,1]){ const p=sg*14+10; c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(p-15,-26); c.lineTo(p+6,-26); c.lineTo(p+10,-10); c.lineTo(p+20,-6); c.lineTo(p+20,3); c.lineTo(p-15,3); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(p-17,12); c.lineTo(p+20,12); c.quadraticCurveTo(p+27,11,p+27,5); c.stroke(); } c.restore(); }
/* La PATINOIRE : lumières, gradins, balustrade, glace */
function glaceCa33(c,yS,T){ c.fillStyle='#1b2a5c'; c.fillRect(-50,-50,1160,830); for(let i=0;i<5;i++){ const x=110+i*210; c.fillStyle=['rgba(255,135,135,.2)','rgba(116,192,252,.22)','rgba(255,212,59,.2)','rgba(177,151,252,.24)','rgba(140,233,154,.2)'][i]; c.beginPath(); c.moveTo(x-12,0); c.lineTo(x+12,0); c.lineTo(x+120,yS+60); c.lineTo(x-120,yS+60); c.closePath(); c.fill(); }
  c.fillStyle='#34437a'; c.fillRect(-50,yS-120,1160,70); for(let i=0;i<27;i++){ c.fillStyle=['#ffc9c9','#a5d8ff','#ffec99','#d0bfff'][i%4]; c.beginPath(); c.arc(8+i*40,yS-124+(i%2)*12,14,0,7); c.fill(); } c.fillStyle='#f8f9fa'; c.fillRect(-50,yS-78,1160,78); c.fillStyle='#4dabf7'; c.fillRect(-50,yS-78,1160,14); c.fillStyle='#e7f5ff'; c.fillRect(-50,yS,1160,900); c.strokeStyle='#bcdffb'; c.lineWidth=4; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(330+i*130,yS+110+(i%2)*46,120,20,0,.2,2.6); c.stroke(); } }
/* Un PANNEAU de note lumineux : (x, y) le centre, w, h ; nom, puis note au mot */
function noteCa33(c,T,x,y,w,h,nom,tN,note,tNote){ c.save(); c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,20); c.fill(); c.stroke(); if(T>=tN) ecrire(c,nom,x,y-h*.24,h*.27,'#74c0fc'); if(T>=tNote) ecrire(c,note,x,y+h*.16,h*.46*Math.min(1.06,zoom(T,tNote,.3)),'#ffd43b'); c.restore(); }

FILMS['ajouter-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.135, '01-question':18.225, '01b-reponse':16.325, '02-commentaire':6.385, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['ajouter-decimaux'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tPa=m0('patinage'), tJu=m0('deux'), tSa=m0('sauts'), tDa=m0('danse');
  const n75=mq('Sept'), n87=mq('huit'), tComb=mq('Combien');
  const r5=mr('Cinq'), rP=mr('plus'), r7=mr('sept'), r12=mr('douze'), r2=mr('deux'), rR=mr('retiens'), s7=mr('Sept',2), sP=mr('plus',2), s8=mr('huit'), sP2=mr('plus',3), s1=mr('un'), s16=mr('seize'), t162=mr('Seize',2), LB=lettreT('01b-reponse','B'), tEc=mr('écrit'), tAp=mr('après'), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tRe=mr('retenue');
  const c6=mc('six'), cP=mc('plus'), c8=mc('huit');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la patinoire */
      glaceCa33(c,500,T); patineurCa33(c,250+Math.sin(T*.9)*26,690,1.75,T); noteCa33(c,T,590,280,290,210,'sauts',tSa,'?',tJu); noteCa33(c,T,885,440,290,210,'danse',tDa,'?',tJu); et(c,T,tPa,'patinage artistique',528,78,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,740,80,62,ORANGE); c.save(); c.beginPath(); c.roundRect(26,40,360,420,36); c.clip(); glaceCa33(c,300,T); patineurCa33(c,210,440,1.45,T); c.restore();
      noteCa33(c,T,564,300,284,240,'sauts',c6,'6,9',c6); noteCa33(c,T,880,300,284,240,'danse',cP,'8,4',c8); ligneTA(c,T,528,585,[['6,9',c6],['+',cP,J],['8,4',c8],['=',c8+.5],['?',c8+.5,J]],140); }
    else if(T>=r5-.1){ /* 7,5 + 8,7, la retenue */
      ardoise(c); poseeCA(c,T,320,200,['7,5','8,7'],{taille:140,retenues:[{r:'u',t:rR,v:1}],res:'16,2',tRes:{di:r2,u:s16,d:s16+.12},lueurs:{di:T<s7-.1?1:0,u:T>=s7-.1&&T<t162?1:0}});
      if(T<LB-.1){ ligneTA(c,T,790,170,[['5',r5],['+',rP,J],['7',r7],['=',r12],['12',r12]],92); ligneTA(c,T,790,265,[['dixièmes',r12+.4]],70); ligneTA(c,T,800,430,[['7',s7],['+',sP,J],['8',s8],['+',sP2,J],['1',s1,CRAIE.ret],['=',s16],['16',s16]],92,{maxW:460}); }
      else { piegeTA(c,T,'B',580,200,['12 dixièmes','écrits en entier'],LB,tEc,tAp+.5,{taille:62,r:42,maxW:390}); piegeTA(c,T,'C',580,420,['retenue','oubliée'],LC,tOu,tRe+.4,{taille:62,r:42,maxW:390}); }
      ligneTA(c,T,790,630,[['16,2 points',t162,OK]],84); }
    else { /* les deux notes */
      glaceCa33(c,540,T); patineurCa33(c,170,690,1.35,T); noteCa33(c,T,500,330,310,270,'sauts',q,'7,5',n75); noteCa33(c,T,850,330,310,270,'danse',q,'8,7',n87); bandeauCa33(c,T,[['7,5',tComb],['+',tComb+.15,J],['8,7',tComb+.3],['=',tComb+.45],['?',tComb+.45,J]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de points',tComb,mq('de'),mq('points')),ph(`en tout${NBSP}?`,mq('en'),mq('tout'))],pause:pauseQ,
    choix:[['16,2','seize'],['15,12','quinze'],['15,2','quinze',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`16,2${NBSP}points`,t162)],suite:[] };
  poserMiniature(outils,q-.3,'7,5 + 8,7',ardoiseMini([['sauts : 7,5','#ffd43b'],['danse : 8,7','#74c0fc'],['total : ?']],560,310));
  return { clips,FIN,titre:"Le patinage artistique",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
