/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 51 : « Le lama » (micro algebre_egalite), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-egalite-short.json.
   À gauche 3 paquets de 4 kg ; à droite ? : A 8 + 4, B 3 + 4, C 12 + 4 → A (3 × 4 = 12 = 8 + 4). Commentaire : 5 × 4 = 10 + ?.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al51). Le paquet de 8 kg est deux fois plus haut que celui de 4 kg.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl51(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl51(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un PAQUET ficelé : (x, yBas), w, h, son poids écrit dessus */
function paquetAl51(c,x,yBas,w,h,txt){ c.save(); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,6); c.fill(); c.stroke(); c.strokeStyle='#e9c46a'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2+3,yBas-h+11); c.lineTo(x+w/2-3,yBas-h+11); c.stroke();
  if(txt){ c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(x-w*.42,yBas-h*.5-w*.06-4,w*.84,w*.32,6); c.fill(); ecrire(c,txt,x,yBas-h*.5+w*.1-2,w*.3,'#212529'); } c.restore(); }
/* Un SAC de voyage (l'accroche) : (x, yBas), w */
function sacAl51(c,x,yBas,w,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-w*.9,w,w*.9,w*.22); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-w*.28,yBas-w*.9); c.quadraticCurveTo(x,yBas-w*1.25,x+w*.28,yBas-w*.9); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-w*.3,yBas-w*.55,w*.6,w*.08); c.restore(); }
/* Le LAMA de face, bât sur le dos, un panier de chaque côté : (x, yBas), s ; gauche, droite = ce que porte chaque panier, de bas en haut :
   [['4 kg', h], …] (des paquets) ou [['sac', couleur]] ; qd = un « ? » au-dessus du panier de droite ; incl = l'inclinaison (négatif : penche à gauche).
   Hauteur 600 × s ; largeur ± 270 × s. */
function lamaAl51(c,x,yBas,s,{gauche=[],droite=[],qd=null,incl=0}={}){ c.save(); c.translate(x,yBas); c.rotate(incl); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const L='#efe3c2', LB='#8a6d3b';
  for(const sg of [-1,1]){ c.fillStyle='#d8c59a'; c.strokeStyle=LB; c.lineWidth=4; c.beginPath(); c.roundRect(sg*62-13,-210,26,206,10); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.ellipse(sg*62,-4,16,7,0,0,7); c.fill(); }
  for(const sg of [-1,1]){ c.fillStyle=L; c.strokeStyle=LB; c.lineWidth=4; c.beginPath(); c.roundRect(sg*32-15,-220,30,220,12); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(sg*32,-2,18,8,0,0,7); c.fill(); }
  c.fillStyle=L; c.strokeStyle=LB; c.lineWidth=4; c.beginPath(); c.ellipse(0,-262,125,92,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(138,109,59,.35)'; c.lineWidth=3; for(const [a,b] of [[-80,-240],[-50,-200],[60,-230],[86,-270],[20,-196],[-96,-290]]){ c.beginPath(); c.arc(a,b,12,Math.PI,0); c.stroke(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.roundRect(-116,-352,232,62,14); c.fill(); c.stroke(); c.fillStyle='#fcc419'; for(let k=-100;k<100;k+=40) c.fillRect(k,-332,22,22); c.strokeStyle='#1c7ed6'; c.lineWidth=5; for(let k=-108;k<=108;k+=14){ c.beginPath(); c.moveTo(k,-290); c.lineTo(k,-278); c.stroke(); }
  const panier=(sg,charge)=>{ const px=sg*200; c.strokeStyle='#6b3f1d'; c.lineWidth=7; c.beginPath(); c.moveTo(sg*112,-340); c.lineTo(px-sg*40,-222); c.moveTo(sg*112,-300); c.lineTo(px+sg*40,-222); c.stroke();
    c.fillStyle='#d9a441'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(px-72,-226,144,66,10); c.fill(); c.stroke(); c.strokeStyle='rgba(138,90,43,.6)'; c.lineWidth=3; for(let k=-50;k<=50;k+=25){ c.beginPath(); c.moveTo(px+k,-222); c.lineTo(px+k,-164); c.stroke(); } c.beginPath(); c.moveTo(px-68,-193); c.lineTo(px+68,-193); c.stroke();
    let y=-228; for(const [t,h] of charge){ if(t==='sac') sacAl51(c,px,y,112,h); else { paquetAl51(c,px,y,132,h,t); y-=h; } } };
  panier(-1,gauche); panier(1,droite); if(qd!=null) ecrire(c,'?',200,-300,110*qd,'#ffd43b');
  c.fillStyle=L; c.strokeStyle=LB; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-480,68,220,30); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.save(); c.translate(sg*30,-560); c.rotate(sg*.28); c.fillStyle=L; c.beginPath(); c.ellipse(0,0,12,40,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,4,5,26,0,0,7); c.fill(); c.restore(); }
  c.fillStyle=L; c.beginPath(); c.ellipse(0,-505,46,44,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff8e6'; for(const [a,b] of [[-14,-548],[0,-554],[14,-548]]){ c.beginPath(); c.arc(a,b,14,0,7); c.fill(); }
  c.fillStyle='#f8f1dc'; c.beginPath(); c.ellipse(0,-472,30,24,0,0,7); c.fill(); c.stroke(); c.fillStyle='#5c4430'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*10,-478,4,6,0,0,7); c.fill(); } c.strokeStyle='#5c4430'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-468); c.lineTo(0,-458); c.moveTo(-10,-456); c.quadraticCurveTo(0,-450,10,-456); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(sg*22,-512,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*22+3,-515,2.6,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(sg*16,-522); c.lineTo(sg*12,-530); c.moveTo(sg*24,-522); c.lineTo(sg*26,-531); c.stroke(); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-472,32,25,0,0,7); c.stroke(); c.beginPath(); c.moveTo(-36,-488); c.lineTo(-42,-520); c.moveTo(36,-488); c.lineTo(42,-520); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(0,-446,6,0,7); c.fill();
  c.restore(); }
/* Le SENTIER de montagne */
function montagneAl51(c){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#74a5c9'; for(const [a,h] of [[-80,300],[260,380],[640,330],[960,400]]){ c.beginPath(); c.moveTo(a-240,520); c.lineTo(a,520-h); c.lineTo(a+240,520); c.closePath(); c.fill(); }
  c.fillStyle='#f8f9fa'; for(const [a,h] of [[260,380],[960,400],[640,330]]){ c.beginPath(); c.moveTo(a-50,520-h+105); c.lineTo(a,520-h); c.lineTo(a+50,520-h+105); c.lineTo(a+20,520-h+86); c.lineTo(a,520-h+104); c.lineTo(a-22,520-h+86); c.closePath(); c.fill(); }
  c.fillStyle='#7cb342'; c.beginPath(); c.moveTo(-50,560); c.quadraticCurveTo(400,430,1110,500); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill();
  c.fillStyle='#d9b98a'; c.beginPath(); c.moveTo(-50,760); c.quadraticCurveTo(500,600,1110,560); c.lineTo(1110,640); c.quadraticCurveTo(560,700,180,780); c.closePath(); c.fill();
  c.fillStyle='#868e96'; for(const [a,b,r] of [[60,560,26],[980,690,30],[880,540,18]]){ c.beginPath(); c.ellipse(a,b,r*1.4,r,0,0,7); c.fill(); } }

FILMS['egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.695, '01-question':16.95, '01b-reponse':15.24, '02-commentaire':9.23, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['egalite'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Ce')-.08, tLa=m0('lama'), tBa=m0('bagages'), tMe=m0('même'), tGl=m0('glisse');
  const t3=mq('trois'), tPq=mq('paquets'), t4=mq('quatre'), tQue=mq('Que'), tDr=mq('droite');
  const r3=mr('Trois'), rF=mr('fois'), r4=mr('quatre'), r12=mr('douze'), r8=mr('Huit'), rP=mr('plus'), r4b=mr('quatre',2), r12b=mr('douze',2), rAu=mr('aussi'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), rAd=mr('additionne'), rLe=mr('léger'), rAj=mr('ajoute'), rLo=mr('lourd');
  const cG=mc('gauche'), c5=mc('cinq'), cF=mc('fois'), c4=mc('quatre'), cD=mc('droite'), c10=mc('dix'), cP=mc('plus'), cCo=mc('combien');
  const P4=['4 kg',70], SACS=[['sac','#4dabf7']], SACS2=[['sac','#69db7c']];
  const gauche3=T=>[0,1,2].filter(i=>T>=t3+i*.12).map(()=>T>=t4?P4:['',70]);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le sentier de montagne */
      montagneAl51(c); lamaAl51(c,640,705,.95,{gauche:T>=tBa?SACS:[],droite:T>=tBa?SACS2:[]}); margoAl51(c,130,705,1,{coiffe:'bonnet',teinte:'#7048e8',guidon:true});
      c.save(); c.strokeStyle='#e03131'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(640,705-.95*446); c.bezierCurveTo(640,560,610,660,430,648); c.quadraticCurveTo(300,640,204,605); c.stroke(); c.restore();
      if(T<tBa) et(c,T,tLa,'le lama',528,72,70,ROSE); else if(T<tMe) et(c,T,tBa,'mes bagages',528,72,70,BLEU); else if(T<tGl) et(c,T,tMe,'le même poids',528,72,70,ORANGE,1); else et(c,T,tGl,`sinon tout glisse${NBSP}!`,528,72,70,ROSE); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,190,[[`à gauche${NBSP}:`,cG,'#74c0fc'],['5',c5],['×',cF,J],['4 kg',c4]],100,{maxW:940}); ligneTA(c,T,528,315,[[`à droite${NBSP}:`,cD,'#ffc078'],['10 kg',c10],['+',cP,J],['?',cCo,J]],100,{maxW:940});
      c.save(); c.fillStyle='#69b34c'; c.beginPath(); c.roundRect(300,694,456,20,10); c.fill(); c.restore(); lamaAl51(c,528,698,.44,{}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['3 × 4',q],['=',q],['8 + 4',q,OK]],140);
      piegeTA(c,T,'B',130,350,['3 + 4 = 7 kg',`trop léger${NBSP}!`],LB,rAd,rLe+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',130,560,['12 + 4 = 16 kg',`trop lourd${NBSP}!`],LC,rAj,rLo+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r3-.1){ /* 3 × 4 = 12 = 8 + 4 */
      montagneAl51(c); const dr=[]; if(T>=r8) dr.push(['8 kg',140]); if(T>=r4b) dr.push(['4 kg',70]); const incl=T<r12b?-.04:-.04*(1-Math.min(1,(T-r12b)/.6));
      lamaAl51(c,528,700,.9,{gauche:[P4,P4,P4],droite:dr,incl}); et(c,T,r12,'12 kg',348,630,52,BLEU); et(c,T,r12b,'12 kg',708,630,52,BLEU);
      if(T<r8) bandeauAl51(c,T,[['3',r3],['×',rF,J],['4',r4],['=',r12-.05],['12 kg',r12]],96); else bandeauAl51(c,T,[['8',r8],['+',rP,J],['4',r4b],['=',r12b-.05],['12 kg',r12b,OK]],96); }
    else { /* 3 paquets de 4 kg à gauche ; à droite ? */
      montagneAl51(c); lamaAl51(c,528,700,.9,{gauche:gauche3(T),droite:[],qd:T>=tDr?Math.min(1.08,zoom(T,tDr,.35)):null,incl:-.04});
      et(c,T,tPq,'3 paquets',300,630,52,BLEU);
      bandeauAl51(c,T,[['3',t3],['×',t4-.15,J],['4 kg',t4],['=',tQue],['?',tQue+.1,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Que faut-il mettre',tQue,mq('faut-il'),mq('mettre')),ph(`à droite${NBSP}?`,mq('à',2),tDr)],pause:pauseQ,
    choix:[['8 + 4','huit'],['3 + 4','trois',2],['12 + 4','douze']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`8 + 4 = 12${NBSP}kg`,r8,rP,r4b,r12b,r12b)],suite:[] };
  poserMiniature(outils,q-.3,'Le même<br>poids ?',ardoiseMini([['à gauche','#ffd43b'],['3 × 4 kg'],[`à droite${NBSP}: ?`]],560,310));
  return { clips,FIN,titre:"Le lama",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
