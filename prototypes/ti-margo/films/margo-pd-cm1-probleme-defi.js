/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 64 : « Le minigolf » (micro probleme_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-probleme-defi-short.json.
   5 premiers trous à 3 coups, 4 derniers à 4 coups : A 31, B 63, C 16 → A (5 × 3 = 15 ; 4 × 4 = 16 ; 15 + 16 = 31). Commentaire : 6 trous à 2 coups et 3 trous à 5 coups.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Pd64). Ti Margo, visière rouge, putter en main, la langue tirée.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd64(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd64(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* TI MARGO au minigolf : visière, putter, balle ; langue = la langue tirée (elle vise) */
function margoGolfPd64(c,x,yBas,s,{langue=true,balle=true}={}){ margoPd64(c,x,yBas,s,{coiffe:'casquette',teinte:'#fa5252',guidon:true});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  if(langue){ c.fillStyle='#ff8787'; c.strokeStyle='#c92a2a'; c.lineWidth=2; c.beginPath(); c.ellipse(48,-139,9,7,.3,0,7); c.fill(); c.stroke(); }
  c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(72,-104); c.lineTo(124,-10); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(112,-14,40,14,4); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(64,-112,18,26,6); c.fill();
  if(balle){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.arc(170,-10,10,0,7); c.fill(); c.stroke(); }
  c.restore(); }
/* Un DRAPEAU de trou : (x, y) le trou, h la hauteur, coul */
function drapeauPd64(c,x,y,h,coul='#fa5252'){ c.save(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(x,y,h*.13,h*.05,0,0,7); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(3,h*.04); c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x+h*.42,y-h*.86); c.lineTo(x,y-h*.72); c.closePath(); c.fill(); c.restore(); }
/* Un TROU de minigolf (piste vue de dessus) : (x, y) le centre, w, h ; n = le nombre de coups écrit dans le rond, à tN */
function trouPd64(c,T,x,y,w,h,t,n,tN,coul){ if(T<t) return; const k=Math.min(1.08,zoom(T,t,.3)); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#c08a4a'; c.beginPath(); c.roundRect(-w/2-8,-h/2-8,w+16,h+16,18); c.fill(); c.fillStyle='#37b24d'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill();
  drapeauPd64(c,w*.18,h*.28,h*.82,coul); c.fillStyle='#fff'; c.beginPath(); c.arc(-w*.02,h*.3,7,0,7); c.fill();
  if(T>=tN){ const z=Math.min(1.08,zoom(T,tN,.3)); c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); c.arc(-w*.26,-h*.14,30*z,0,7); c.fill(); c.stroke(); ecrire(c,String(n),-w*.26,-h*.14+2,42*z,'#ffd43b'); }
  c.restore(); }
/* Le MINIGOLF : ciel, arbres, pistes vertes, moulin qui tourne, petit pont sur un ruisseau */
function minigolfPd64(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#69b34c'; c.fillRect(-50,300,1160,480);
  c.fillStyle='#2b8a3e'; for(const [a,b,r] of [[60,300,70],[150,280,60],[980,290,80],[1060,300,60]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(-50,470); c.quadraticCurveTo(300,430,560,500); c.quadraticCurveTo(800,560,1110,520); c.lineTo(1110,580); c.quadraticCurveTo(800,620,560,560); c.quadraticCurveTo(300,490,-50,530); c.closePath(); c.fill();
  c.fillStyle='#c08a4a'; c.beginPath(); c.roundRect(-40,560,1140,180,30); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.roundRect(-24,576,1108,148,24); c.fill();
  c.fillStyle='#c08a4a'; c.beginPath(); c.roundRect(180,330,640,120,26); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.roundRect(196,346,608,88,20); c.fill();
  /* le petit pont de bois, sur le ruisseau */
  { const x0=410,x1=610,yb=548,hh=70, Y=x=>yb-Math.sin((x-x0)/(x1-x0)*Math.PI)*hh; c.lineCap='round';
    c.strokeStyle='#6b3f1d'; c.lineWidth=5; for(let x=x0+20;x<=x1-20;x+=30){ c.beginPath(); c.moveTo(x,Y(x)); c.lineTo(x,Y(x)-46); c.stroke(); }
    c.lineWidth=7; c.beginPath(); for(let x=x0+10;x<=x1-10;x+=5) c.lineTo(x,Y(x)-46); c.stroke();
    c.fillStyle='#a0522d'; c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); for(let x=x0;x<=x1;x+=5) c.lineTo(x,Y(x)); for(let x=x1;x>=x0;x-=5) c.lineTo(x,Y(x)+22); c.closePath(); c.fill(); c.stroke(); }
  /* le moulin */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(660,440); c.lineTo(690,230); c.lineTo(790,230); c.lineTo(820,440); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(722,380,36,60,16); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(670,236); c.lineTo(740,170); c.lineTo(810,236); c.closePath(); c.fill(); c.stroke();
  c.save(); c.translate(740,250); c.rotate(T*1.4); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; for(let i=0;i<4;i++){ c.rotate(Math.PI/2); c.beginPath(); c.rect(8,-14,120,28); c.fill(); c.stroke(); } c.fillStyle='#495057'; c.beginPath(); c.arc(0,0,12,0,7); c.fill(); c.restore();
  drapeauPd64(c,880,410,110,'#fab005'); drapeauPd64(c,700,690,120,'#fa5252'); }

FILMS['probleme-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.11, '01-question':18.765, '01b-reponse':15.405, '02-commentaire':6.305, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Grande')-.08, tMi=m0('minigolf'), tBu=m0('but'), tMo=m0('moins');
  const q5=mq('cinq'), qPr=mq('premiers'), q3=mq('trois'), q4=mq('quatre'), qDe=mq('derniers'), q4b=mq('quatre',2), qCh=mq('chaque');
  const r5=mr('Cinq'), rF=mr('fois'), r3=mr('trois'), r15=mr('quinze'), r4=mr('Quatre'), rF2=mr('fois',2), r4b=mr('quatre',2), r16=mr('seize'), rEn=mr('En'), r31=mr('trente'), rCp=mr('coups'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), rCo=mr('compte'), rTr=mr('trous'), rOu=mr('oublie'), rPa=mr('partie');
  const c6=mc('six'), cTr=mc('trous'), c2=mc('deux'), cCp=mc('coups'), c3=mc('trois'), cTr2=mc('trous',2), c5=mc('cinq'), cCp2=mc('coups',2);
  const ORC='#ffa94d';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q5-.15){ /* l'accroche : le minigolf, gardé jusqu'à « cinq » */
      minigolfPd64(c,T); margoGolfPd64(c,150,712,1.15);
      if(T<tMo) et(c,T,tMi,'le minigolf',528,72,72,ROSE); else if(T<q) et(c,T,tMo,'le moins de coups possible',528,72,58,VERT,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,470,215,[['6',c6],['trous',cTr],['à',c2-.1,'#74c0fc'],['2',c2],['coups',cCp]],100,{maxW:840});
      ligneTA(c,T,470,355,[['3',c3],['trous',cTr2],['à',c5-.1,'#74c0fc'],['5',c5],['coups',cCp2]],100,{maxW:840});
      ligneTA(c,T,470,500,[['?',cCp2+.4,J]],130);
      margoGolfPd64(c,800,706,.78,{langue:false}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['3.',q,ORC],['15',q],['+',q,J],['16',q],['=',q],['31',q,OK]],130);
      piegeTA(c,T,'B',130,355,['9 trous','× 7 coups'],LB,rCo,rTr+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',130,575,['le début','oublié'],LC,rOu,rPa+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r5-.1){ /* 1. 5 × 3 = 15 ; 2. 4 × 4 = 16 ; 3. 15 + 16 = 31 */
      ardoise(c);
      ligneTA(c,T,110,150,[['1.',r5-.2,ORC],['5',r5],['×',rF,J],['3',r3],['=',r15-.05],['15',r15]],116,{maxW:860,align:'left'});
      ligneTA(c,T,110,290,[['2.',r4-.2,ORC],['4',r4],['×',rF2,J],['4',r4b],['=',r16-.05],['16',r16]],116,{maxW:860,align:'left'});
      ligneTA(c,T,110,430,[['3.',rEn,ORC],['15',rEn+.15],['+',rEn+.3,J],['16',rEn+.45],['=',r31-.05],['31',r31,OK]],116,{maxW:860,align:'left'});
      et(c,T,rCp,`31${NBSP}coups`,400,570,72,VERT,1);
      margoGolfPd64(c,830,706,.72,{langue:false}); }
    else { /* 5 trous à 3 coups ; 4 trous à 4 coups */
      ardoise(c);
      et(c,T,qPr,'5 premiers trous',528,72,62,BLEU);
      for(let i=0;i<5;i++) trouPd64(c,T,128+i*200,196,168,104,q5+i*.12,3,q3+i*.08,'#fa5252');
      et(c,T,qCh,'3 coups chacun',528,318,56,ORANGE);
      et(c,T,qDe,'4 derniers trous',528,430,60,BLEU);
      for(let i=0;i<4;i++) trouPd64(c,T,228+i*200,548,168,104,q4+i*.12,4,q4b+i*.08,'#4dabf7');
      et(c,T,q4b+.4,'4 coups chacun',528,660,56,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de coups',mq('Combien'),mq('de'),mq('coups',3)),ph(`en tout${NBSP}?`,mq('en'),mq('tout'))],pause:pauseQ,
    choix:[['31','trente'],['63','soixante-trois'],['16','seize']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`31${NBSP}coups`,r31)],suite:[] };
  poserMiniature(outils,q-.3,'Combien<br>de coups ?',ardoiseMini([[`5 trous${NBSP}: 3 coups`,'#ffd43b'],[`4 trous${NBSP}: 4 coups`]],560,310));
  return { clips,FIN,titre:"Le minigolf",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
