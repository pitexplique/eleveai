/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 52 : « Les macareux » (micro algebre_completer_egalite), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-completer-egalite-short.json.
   9 + 7 = 11 + ? : A 16, B 5, C 27 → B (16 − 11 = 5). Commentaire : 8 + 7 = 9 + ?.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al52).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl52(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl52(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un MACAREUX debout, de face trois-quarts : dos noir, ventre et joues blancs, gros bec orange rayé, pattes orange ; (x, yBas), s (hauteur 230 × s) ;
   poissons = des poissons argentés pendus au bec ; sens = 1 (bec à droite) ou -1 */
function macareuxAl52(c,x,yBas,s,{sens=1,poissons=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const b=Math.sin(T*2.6)*2;
  /* une touffe d'herbe sous les pattes */ c.fillStyle='#69b34c'; c.beginPath(); c.ellipse(0,4,78,14,0,0,7); c.fill(); c.strokeStyle='#4c9a3f'; c.lineWidth=4; for(const a of [-66,-40,40,64]){ c.beginPath(); c.moveTo(a,6); c.lineTo(a-6,-12); c.moveTo(a,6); c.lineTo(a+6,-14); c.stroke(); }
  /* pattes orange vif, palmées, très courtes */ c.fillStyle='#ff6b00'; c.strokeStyle='#c2410c'; c.lineWidth=3; for(const a of [-20,16]){ c.beginPath(); c.rect(a-4,-18,8,14); c.fill(); c.beginPath(); c.moveTo(a-20,2); c.lineTo(a+24,2); c.lineTo(a+2,-12); c.closePath(); c.fill(); c.stroke(); }
  /* corps trapu, dos noir, ventre blanc */ c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-62,64,50,0,0,7); c.fill(); c.beginPath(); c.moveTo(-56,-60); c.lineTo(-84,-40); c.lineTo(-52,-36); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(14,-52,44,38,0,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-24,-66,32,26,-.2,0,7); c.fill();
  c.save(); c.translate(0,b);
  /* tête : calotte et collier noirs, grosses joues BLANCHES */ c.fillStyle='#212529'; c.beginPath(); c.arc(18,-124,46,0,7); c.fill();
  c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.ellipse(26,-120,34,30,0,0,7); c.fill(); c.stroke();
  /* œil : cercle rouge, petit triangle gris au-dessus */ c.fillStyle='#495057'; c.beginPath(); c.moveTo(28,-146); c.lineTo(42,-148); c.lineTo(36,-140); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(36,-130,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(36,-130,4,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(37.5,-131.5,1.5,0,7); c.fill();
  /* gros bec triangulaire rayé gris, jaune, orange */ const bec=()=>{ c.beginPath(); c.moveTo(54,-150); c.quadraticCurveTo(92,-138,100,-112); c.quadraticCurveTo(82,-100,54,-98); c.closePath(); };
  c.save(); bec(); c.clip(); c.fillStyle='#ff6b00'; c.fillRect(50,-160,60,70); c.fillStyle='#868e96'; c.fillRect(50,-160,12,70); c.fillStyle='#ffd43b'; c.fillRect(62,-160,6,70); c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); c.moveTo(78,-148); c.quadraticCurveTo(84,-124,80,-100); c.stroke(); c.restore();
  c.strokeStyle='#a33c00'; c.lineWidth=2.5; bec(); c.stroke(); c.beginPath(); c.moveTo(56,-120); c.quadraticCurveTo(80,-118,98,-114); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(54,-116,5,0,7); c.fill();
  for(let i=0;i<poissons;i++){ const px=66+i*9, pl=34, y0=-112; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.ellipse(px,y0+pl*.5,5,pl*.5,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(px,y0+pl-2); c.lineTo(px-6,y0+pl+8); c.lineTo(px+6,y0+pl+8); c.closePath(); c.fill(); c.stroke(); }
  c.restore(); c.restore(); }
/* La FALAISE verte au-dessus de la mer ; yH = le haut de la falaise */
function falaiseAl52(c,T,yH){ c.fillStyle='#c5e6ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff'; for(const [a,b] of [[180,90],[700,140]]){ c.beginPath(); c.ellipse(a,b,70,22,0,0,7); c.ellipse(a+50,b-14,46,22,0,0,7); c.fill(); }
  c.fillStyle='#1971c2'; c.fillRect(-50,yH-60,1160,90); c.strokeStyle='#a5d8ff'; c.lineWidth=4; for(let i=0;i<9;i++){ const x=((i*140+T*30)%1200)-80; c.beginPath(); c.moveTo(x,yH-30); c.quadraticCurveTo(x+16,yH-40,x+32,yH-30); c.stroke(); }
  c.fillStyle='#7a6a58'; c.beginPath(); c.moveTo(-50,yH+20); c.lineTo(1110,yH-10); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill(); c.fillStyle='#69b34c'; c.beginPath(); c.moveTo(-50,yH); c.quadraticCurveTo(500,yH-40,1110,yH-20); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill();
  c.strokeStyle='#4c9a3f'; c.lineWidth=4; for(let i=0;i<22;i++){ const x=-30+i*52, y=yH+40+(i%4)*60; if(y>630) continue; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x,y); c.lineTo(x+6,y-20); c.stroke(); }
  c.fillStyle='#8d7b68'; c.beginPath(); c.moveTo(-50,656); c.lineTo(1110,646); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill(); c.strokeStyle='#6f5f4f'; c.lineWidth=4; for(const y of [672,690]){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y-8); c.stroke(); }
  c.fillStyle='#1971c2'; c.fillRect(-50,704,1160,80); c.strokeStyle='#a5d8ff'; c.lineWidth=4; for(let i=0;i<9;i++){ const x=((i*150+T*40)%1250)-90; c.beginPath(); c.moveTo(x,714); c.quadraticCurveTo(x+16,704,x+32,714); c.stroke(); } }
/* Des JUMELLES devant les yeux de Ti Margo (dessinée en (x, yBas), s) */
function jumellesAl52(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; for(const ex of [6,40]){ c.beginPath(); c.roundRect(ex-13,-212,26,34,8); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(ex,-195,8,0,7); c.fill(); c.fillStyle='#343a40'; }
  c.beginPath(); c.rect(18,-202,10,12); c.fill(); c.strokeStyle='#7cc242'; c.lineWidth=12; c.beginPath(); c.moveTo(-14,-128); c.lineTo(-12,-180); c.moveTo(62,-128); c.lineTo(52,-182); c.stroke(); c.restore(); }

FILMS['completer-egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.955, '01-question':22.33, '01b-reponse':11.5, '02-commentaire':6.115, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['completer-egalite'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Voici')-.08, tMa=m0('macareux'), tPo=m0('poissons'), tBe=m0('bec');
  const qG=mq('gauche'), q9=mq('neuf'), qMa=mq('matin'), q7=mq('sept'), qSo=mq('soir'), qD=mq('droite'), q11=mq('onze'), qAu=mq('autant'), qCo=mq('Combien');
  const r9=mr('Neuf'), rP=mr('plus'), r7=mr('sept'), r16=mr('seize'), r16b=mr('Seize',2), rM=mr('moins'), r11=mr('onze'), r5=mr('cinq'), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), rDo=mr('donne'), rGa=mr('gauche'), rAj=mr('ajoute'), rPo=mr('poissons',2);
  const c8=mc('huit'), cP=mc('plus'), c7=mc('sept'), cEg=mc('égale'), c9=mc('neuf'), cP2=mc('plus',2), cCo=mc('combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la falaise des macareux */
      falaiseAl52(c,T,330); macareuxAl52(c,560,636,1.15,{sens:-1,poissons:T>=tPo?3:0,T}); macareuxAl52(c,860,600,1.0,{poissons:T>=tPo?4:0,T:T+1});
      margoAl52(c,170,640,1,{coiffe:'casquette',teinte:'#1c7ed6'}); jumellesAl52(c,170,640,1);
      if(T<tPo) et(c,T,tMa,'des macareux',528,90,70,ROSE); else if(T<tBe) et(c,T,tPo,'plusieurs poissons',528,90,70,BLEU); else et(c,T,tBe,'un gros bec orange',528,90,70,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,300,[['8',c8],['+',cP,J],['7',c7],['=',cEg],['9',c9],['+',cP2,J],['?',cCo,J]],150,{maxW:960});
      macareuxAl52(c,300,700,.95,{sens:1,T}); macareuxAl52(c,760,700,.95,{sens:-1,T:T+1}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['9 + 7',q],['=',q],['11 +',q],['5',q,OK]],140);
      piegeTA(c,T,'A',130,350,['16 : le total','de gauche'],LA,rDo,rGa+.3,{taille:84,r:44,maxW:800}); piegeTA(c,T,'C',130,560,['9 + 7 + 11 = 27','tout ajouté'],LC,rAj,rPo+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r9-.1){ /* 9 + 7 = 16 ; 16 − 11 = 5 */
      falaiseAl52(c,T,250); macareuxAl52(c,270,470,.95,{sens:1,poissons:3,T}); macareuxAl52(c,786,470,.95,{sens:-1,poissons:3,T:T+1});
      et(c,T,q,`matin${NBSP}: 9`,270,540,54,BLEU); et(c,T,q,`soir${NBSP}: 7`,270,636,54,ORANGE); et(c,T,q,`matin${NBSP}: 11`,786,540,54,BLEU); et(c,T,T>=r5?r5:q,T>=r5?`soir${NBSP}: 5`:`soir${NBSP}: ?`,786,636,54,T>=r5?VERT:ORANGE,T>=r5?1:0);
      if(T<r16b) bandeauAl52(c,T,[['9',r9],['+',rP,J],['7',r7],['=',r16-.05],['16',r16]],96); else bandeauAl52(c,T,[['16',r16b],['−',rM,J],['11',r11],['=',r5-.05],['5',r5,OK]],96); }
    else { /* à gauche 9 et 7, à droite 11 et ? */
      falaiseAl52(c,T,250); macareuxAl52(c,270,470,.95,{sens:1,poissons:3,T}); if(T>=qD) macareuxAl52(c,786,470,.95,{sens:-1,poissons:3,T:T+1});
      et(c,T,q9,`matin${NBSP}: 9`,270,540,54,BLEU); et(c,T,q7,`soir${NBSP}: 7`,270,636,54,ORANGE); et(c,T,q11,`matin${NBSP}: 11`,786,540,54,BLEU); et(c,T,qCo,`soir${NBSP}: ?`,786,636,54,ORANGE);
      bandeauAl52(c,T,[['9',q9],['+',q7-.15,J],['7',q7],['=',q11-.1],['11',q11],['+',qCo-.1,J],['?',qCo,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien, le soir,',qCo,mq('le',4),mq('soir',2)),ph(`à droite${NBSP}?`,mq('à',3),mq('droite',2))],pause:pauseQ,
    choix:[['16','seize'],['5','cinq'],['27','vingt-sept']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`5${NBSP}poissons`,r5)],suite:[] };
  poserMiniature(outils,q-.3,'Combien<br>le soir ?',ardoiseMini([['matin 9, soir 7','#ffd43b'],['matin 11, soir ?'],['9 + 7 = 11 + ?']],560,310));
  return { clips,FIN,titre:"Les macareux",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
