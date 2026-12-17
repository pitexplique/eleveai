/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 29 : « Le frisbee » (micro calcul_mental), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-calcul-mental-short.json.
   Le double de 38 m : A 66, B 76, C 40 → B (60 + 16). Commentaire : la moitié de 70 m (35). Les deux lancers sont à l'échelle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca29).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa29(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Le FRISBEE, vu de trois quarts : (x, y), w ; traits de vitesse si vole */
function disqueCa29(c,x,y,w,{rot=-.12,vole=false}={}){ c.save(); c.translate(x,y); if(vole){ c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=6; c.lineCap='round'; for(const [dy,l] of [[-w*.16,.5],[w*.02,.8],[w*.2,.45]]){ c.beginPath(); c.moveTo(-w*.65,dy+w*.06); c.lineTo(-w*(.65+l),dy+w*.14); c.stroke(); } } c.rotate(rot); c.strokeStyle='#8a5a00'; c.lineWidth=Math.max(3,w*.03); c.fillStyle='#f5a50a'; c.beginPath(); c.ellipse(0,w*.05,w/2,w*.2,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(0,0,w/2,w*.18,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#e8a200'; c.beginPath(); c.ellipse(0,0,w*.3,w*.1,0,0,7); c.stroke(); c.restore(); }
/* Le grand PARC */
function parcCa29(c,h=330){ c.fillStyle='#bfe3f7'; c.fillRect(-50,-50,1160,h+50); c.fillStyle='#fff'; if(h>200) for(const [x,y] of [[250,120],[820,80]]){ for(const [dx,dy,r] of [[0,0,30],[36,-14,38],[76,0,28]]){ c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); } } for(const [x,r] of [[40,80],[190,56],[760,60],[905,84],[1040,66]]){ c.fillStyle='#7a4a21'; c.fillRect(x-11,h-60,22,80); c.fillStyle='#3a9a4a'; c.beginPath(); c.arc(x,h-80,r,0,7); c.fill(); } c.fillStyle='#7cc46a'; c.fillRect(-50,h,1160,900); }
/* Une LONGUEUR de lancer, de x0 à x1 : trait, deux bouts, texte au-dessus */
function longueurCa29(c,x0,x1,y,texte,coul,taille,u=1){ if(u<=0) return; const x=x0+(x1-x0)*Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x,y); c.moveTo(x0,y-20); c.lineTo(x0,y+20); if(u>=1){ c.moveTo(x1,y-20); c.lineTo(x1,y+20); } c.stroke(); c.restore(); if(u>=1&&texte) etiquetteME(c,texte,(x0+x1)/2,y-62,taille,{coul}); }

FILMS['calcul-mental']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':4.815, '01-question':15.62, '01b-reponse':16.12, '02-commentaire':5.85, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['calcul-mental'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tLa=m0('lance'), tFr=m0('frisbee'), t38=m0('trente-huit');
  const tCo=mq('copine'), tDe=mq('deux'), tComb=mq('Combien');
  const t38R=mr('trente-huit'), r30=mr('trente'), r30b=mr('trente',2), r60=mr('soixante'), r8=mr('Huit'), r8b=mr('huit',2), r16=mr('seize'), r76=mr('Soixante-seize'), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tS2=mr('seize',2), tAj=mr('ajoute'), tDb=mr('doubler');
  const tMoi=mc('moitié'), t70=mc('soixante-dix'), D=CRAIE.r1, U=CRAIE.r0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le disque file dans l'air */
      parcCa29(c,380); const u=Math.max(0,Math.min(1,(T-tLa)/1.5)), e=1-(1-u)*(1-u); margoCa29(c,218,680,1.95); disqueCa29(c,385+e*550,395-Math.sin(e*Math.PI)*150-e*70,200,{vole:u>0&&u<1}); longueurCa29(c,365,945,620,null,'#1c7ed6',70,(T-tLa)/1.5); et(c,T,tFr,'frisbee',620,120,60,ORANGE); et(c,T,t38,'38 m',655,530,84,BLEU,1); }
    else if(T>=com){ /* à toi : la moitié */
      parcCa29(c,300); et(c,T,com+.2,`À toi${NBSP}!`,528,65,62,ORANGE); if(T>=tMoi){ margoCa29(c,122,445,1.05); c.strokeStyle='#1c7ed6'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(200,470); c.lineTo(960,470); c.moveTo(200,448); c.lineTo(200,492); c.moveTo(960,448); c.lineTo(960,492); c.stroke(); disqueCa29(c,945,395,130); c.strokeStyle='#c2255c'; c.beginPath(); c.moveTo(580,440); c.lineTo(580,500); c.stroke(); et(c,T,tMoi,'?',580,385,64,ROSE); et(c,T,t70,'70 m',770,534,50,BLEU);
        c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(70,600,916,104,34); c.fill(); c.stroke(); ligneTA(c,T,528,653,[['la moitié de',tMoi],['70 m',t70],['=',t70+.4],['?',t70+.5,J]],84,{maxW:840}); } }
    else if(T>=t38R-.6){ /* 60 + 16 = 76, puis les pièges */
      ardoise(c); ligneTA(c,T,528,75,[['le double de',t38R-.6],['38',t38R,J]],92); ligneTA(c,T,528,192,[['30',r30,D],['+',r30+.3,J],['30',r30b,D],['=',r60],['60',r60,D]],116); ligneTA(c,T,528,312,[['8',r8,U],['+',r8+.3,J],['8',r8b,U],['=',r16],['16',r16,U]],116); ligneTA(c,T,528,440,[['60',r76-.6,D],['+',r76-.5,J],['16',r76-.4,U],['=',r76],['76',r76,OK]],128);
      piegeTA(c,T,'A',110,564,[`66${NBSP}: la dizaine oubliée`],LA,tOu,tS2+.4,{taille:66,r:38,maxW:840}); piegeTA(c,T,'C',110,664,['38 + 2 = 40'],LC,tAj,tDb+.3,{taille:66,r:38,maxW:840}); }
    else { /* les deux lancers, à l'échelle : 38 m et le double */
      parcCa29(c,110); const L=380; margoCa29(c,122,322,1.05); longueurCa29(c,195,195+L,300,'38 m','#1c7ed6',62); disqueCa29(c,195+L,225,130);
      c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.beginPath(); c.moveTo(-50,370); c.lineTo(1110,370); c.stroke(); if(T>=tCo){ margoCa29(c,122,640,1.05,{coiffe:'casquette',teinte:'#f06595'}); const u=(T-tDe)/1; if(u<=0) disqueCa29(c,250,480,110,{vole:false}); else { disqueCa29(c,Math.min(1,u)*(2*L-60)+255,u<1?540-Math.sin(u*Math.PI)*70:545,130,{vole:u<1}); longueurCa29(c,195,195+2*L,625,null,'#c2255c',62,u); } et(c,T,tDe+1,`le double${NBSP}: ?`,480,555,60,ROSE); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`de mètres${NBSP}?`,mq('de'),mq('mètres'))],pause:pauseQ,
    choix:[['66','soixante-six'],['76','soixante-seize'],['40','quarante']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`76${NBSP}mètres`,r76)],suite:[] };
  poserMiniature(outils,q+4,'Le double<br>de 38 m ?',ardoiseMini([['30 + 30','#ffc078'],['8 + 8','#74c0fc'],['en tout : ?']],560,310));
  return { clips,FIN,titre:"Le frisbee",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
