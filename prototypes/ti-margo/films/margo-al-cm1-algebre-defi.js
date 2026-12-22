/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 58 : « Les pandas roux » (micro algebre_defi), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-algebre-defi-short.json.
   Le papa mange 4 fois plus que le petit, 45 feuilles à eux deux → 5 parts, 45 ÷ 5 = 9 ; A 9, B 41, C 36 → A. Commentaire : 3 fois plus, 32 en tout.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al58).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl58(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl58(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un PANDA ROUX assis, de face : (x, yBas), s ; la queue annelée sur le côté */
function pandaAl58(c,x,yBas,s,T=0,k=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const R='#d9480f', RF='#8f2d06', N='#3b2314';
  for(let i=0;i<6;i++){ c.fillStyle=i%2?'#f4a261':R; c.beginPath(); c.ellipse(70+i*13,-30-i*22,26-i*1.5,20,-.6,0,7); c.fill(); }
  c.fillStyle=N; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*34,-10,24,16,0,0,7); c.fill(); }
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.ellipse(0,-70,54,66,0,0,7); c.fill(); c.stroke(); c.fillStyle=N; c.beginPath(); c.ellipse(0,-58,30,44,0,0,7); c.fill();
  c.fillStyle=N; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,-96+Math.sin(T*3+k+sg)*3,13,26,sg*.4,0,7); c.fill(); }
  c.fillStyle=R; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*22,-170); c.lineTo(sg*50,-206); c.lineTo(sg*56,-158); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(sg*30,-170); c.lineTo(sg*48,-194); c.lineTo(sg*50,-164); c.closePath(); c.fill(); c.fillStyle=R; }
  c.beginPath(); c.ellipse(0,-150,52,44,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-134,30,20,0,0,7); c.fill(); for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,-140,15,12,0,0,7); c.fill(); c.beginPath(); c.ellipse(sg*18,-172,9,5,sg*.3,0,7); c.fill(); }
  c.fillStyle=RF; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*16,-148,7,16,sg*-.2,0,7); c.fill(); } c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*16,-158,6,0,7); c.fill(); } c.beginPath(); c.ellipse(0,-136,7,5,0,0,7); c.fill(); c.restore(); }
/* Une FEUILLE de bambou : (x, y), L, angle */
function feuilleAl58(c,x,y,L,a=0,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(a); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-L/2,0); c.quadraticCurveTo(0,-L*.22,L/2,0); c.quadraticCurveTo(0,L*.22,-L/2,0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-L/2,0); c.lineTo(L*.42,0); c.stroke(); c.restore(); }
/* La FORÊT DE BAMBOUS */
function bambousAl58(c,T){ c.fillStyle='#e6fcf5'; c.fillRect(-50,-50,1160,830); for(let i=0;i<9;i++){ const x=30+i*128; c.fillStyle=i%2?'#94d82d':'#74b816'; c.fillRect(x-12,-50,24,830); c.fillStyle='#5c940d'; for(let y=60;y<720;y+=140) c.fillRect(x-14,y+(i%3)*30,28,6); feuilleAl58(c,x+34,120+(i%3)*60,60,.4); feuilleAl58(c,x-34,300+(i%2)*50,60,-.4+Math.PI); }
  c.fillStyle='#2b8a3e'; c.fillRect(-50,640,1160,200); }
/* Une BRANCHE */
function brancheAl58(c,x0,x1,y){ c.fillStyle='#6b4423'; c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,30,14); c.fill(); c.stroke(); }
/* Les PARTS : n parts de largeur w, à partir de x ; txt dans chacune */
function partsAl58(c,T,t,x,y,n,w,h,coul,txt,{coulT='#ffd43b',pas=.12}={}){ for(let i=0;i<n;i++){ const ti=t+i*pas; if(T<ti) continue; const u=Math.min(1,(T-ti)/.3); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x+i*w,y-h/2,w*u,h,8); c.fill(); c.stroke(); if(txt&&u>=1) ecrire(c,txt,x+i*w+w/2,y+2,h*.6,coulT); } }

FILMS['algebre-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.285, '01-question':19.39, '01b-reponse':15.445, '02-commentaire':8.495, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['algebre-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Des')-.08, tPan=m0('pandas'), tCh=m0('chat'), tBam=m0('bambou');
  const tPapa=mq('papa'), t4=mq('quatre'), tFo=mq('fois'), tPe=mq('petit'), t45=mq('quarante-cinq'), tComb=mq('Combien'), tPe2=mq('petit',2);
  const tUne=mr('Une'), tPeR=mr('petit'), t4r=mr('quatre'), tPaR=mr('papa'), t5=mr('cinq'), tParts=mr('parts'), t45r=mr('Quarante-cinq'), tDiv=mr('divisé'), t5b=mr('cinq',2), t9=mr('neuf'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tEnl=mr('enlève'), tFe=mr('feuilles',2), tDon=mr('donne'), tPaR2=mr('papa',2);
  const t3c=mc('trois'), tFoc=mc('fois'), t32=mc('trente-deux'), tCombc=mc('Combien'), tPec=mc('petit');
  const W=150, X0=270;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la forêt de bambous */
      bambousAl58(c,T); brancheAl58(c,80,760,520); pandaAl58(c,260,522,1.25,T,0); pandaAl58(c,520,522,.75,T,2); feuilleAl58(c,300,350,46,.5); feuilleAl58(c,540,445,34,-.4);
      margoAl58(c,860,642,.85); feuilleAl58(c,925,522,60,-.8);
      if(T<tCh) et(c,T,tPan,'pandas roux',528,96,70,ROSE); else et(c,T,tCh,'à peine plus gros qu\'un chat',528,96,52,ORANGE,1); }
    else if(T>=com){ /* à toi : 3 fois plus, 32 en tout */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); et(c,T,t3c,'3 fois plus',528,190,60,ORANGE); et(c,T,t32,'32 feuilles en tout',528,295,60,VERT);
      if(T>=tCombc){ ecrire(c,'le petit',150,410,48,'#8ce99a'); ecrire(c,'le papa',150,520,48,'#ffc078'); } partsAl58(c,T,tCombc,X0,410,1,W,80,'#2f9e44',''); partsAl58(c,T,tCombc+.2,X0,520,3,W,80,'#e8590c','');
      ligneTA(c,T,528,628,[['le petit',tPec],[':',tPec+.1],['?',tPec+.2,J]],100); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['45',q],['÷',q,J],['5',q],['=',q],['9',q,OK]],140);
      piegeTA(c,T,'B',130,350,['45 − 4'],LB,tEnl,tFe+.3,{taille:92,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['le papa : 4 × 9'],LC,tDon,tPaR2+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=tUne-.1){ /* 1 + 4 = 5 parts ; 45 ÷ 5 = 9 */
      ardoise(c); ecrire(c,'le petit',150,120,48,'#8ce99a'); ecrire(c,'le papa',150,240,48,'#ffc078');
      partsAl58(c,T,q,X0,120,1,W,84,'#2f9e44',T>=t9?'9':'?',{coulT:T>=t9?CRAIE.ok:'#ffd43b'}); partsAl58(c,T,q,X0,240,4,W,84,'#e8590c',T>=t9?'9':'?',{coulT:T>=t9?CRAIE.ok:'#ffd43b'});
      ligneTA(c,T,528,400,[['1',tUne],['+',t4r-.15,J],['4',t4r],['=',t5-.05],['5',t5],['parts',tParts]],112); ligneTA(c,T,528,560,[['45',t45r],['÷',tDiv,J],['5',t5b],['=',t9-.05],['9',t9,OK]],130); }
    else { /* le petit : 1 part ; le papa : 4 parts ; 45 en tout */
      ardoise(c); if(T>=tPapa) ecrire(c,'le papa',150,330,48,'#ffc078'); if(T>=tPe) ecrire(c,'le petit',150,210,48,'#8ce99a');
      partsAl58(c,T,tPe,X0,210,1,W,84,'#2f9e44',T>=tComb?'?':''); partsAl58(c,T,t4,X0,330,4,W,84,'#e8590c','');
      et(c,T,tFo,'4 fois plus',528,424,58,ORANGE); et(c,T,t45,'45 feuilles en tout',528,534,58,VERT);
      brancheAl58(c,60,520,680); pandaAl58(c,130,682,.55,T,0); pandaAl58(c,300,682,.36,T,2); margoAl58(c,900,712,.5);
      bandeauAl58(c,T,[['le petit',tComb],[':',tComb+.2],['?',tComb+.3,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`pour le petit${NBSP}?`,mq('pour'),mq('le',2),tPe2)],pause:pauseQ,
    choix:[['9','neuf'],['41','quarante'],['36','trente-six']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`9${NBSP}feuilles`,t9)],suite:[] };
  poserMiniature(outils,q-.3,'4 fois plus :<br>combien ?',ardoiseMini([['papa : 4 fois plus','#ffd43b'],['45 en tout'],['le petit : ?']],560,310));
  return { clips,FIN,titre:"Les pandas roux",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
