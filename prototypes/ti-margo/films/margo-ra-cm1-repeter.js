/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 110 : « Le pic-vert » (micro algo_repetition), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-repeter-short.json.
   Un pic-vert à calotte rouge tape sur le grand chêne de Ti Margo, comme s'il suivait un programme : répéter 3 fois, taper 4 coups, faire une pause.
   4 coups par tour, 3 tours : 3 × 4 = 12 coups → B. A additionne (3 + 4 = 7), C ne fait qu'un tour (4).
   Commentaire : répéter 5 fois, taper 2 coups. Ceinture blanche.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa110(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const lerpRa110=(a,b,f)=>a+(b-a)*f, douxRa110=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
/* Le PIC-VERT accroché à droite d'un tronc, le bec vers la gauche : (x, y) le haut de son dos, s ; tape = le coup de tête (0 → 1) */
function picRa110(c,x,y,s,{tape=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.25*tape); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#5c7a29'; c.strokeStyle='#2b3a12'; c.lineWidth=4; c.beginPath(); c.moveTo(30,150); c.lineTo(10,250); c.lineTo(56,240); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#82a83a'; c.beginPath(); c.ellipse(26,90,44,82,.12,0,7); c.fill(); c.stroke();
  c.fillStyle='#d8e9a8'; c.beginPath(); c.ellipse(4,110,22,56,.12,0,7); c.fill();
  c.fillStyle='#4a6320'; c.beginPath(); c.ellipse(46,96,24,60,.2,0,7); c.fill(); c.fillStyle='#f4f4f4'; for(const [a,b] of [[44,78],[52,104],[42,126]]){ c.beginPath(); c.arc(a,b,4,0,7); c.fill(); }
  c.fillStyle='#82a83a'; c.strokeStyle='#2b3a12'; c.beginPath(); c.arc(4,-4,36,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(8,-14,34,Math.PI*1.02,Math.PI*1.95); c.quadraticCurveTo(20,-20,-28,-12); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(-30,-6); c.lineTo(0,-6); c.lineTo(-6,6); c.lineTo(-30,4); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-10,-4,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-4,4,0,7); c.fill();
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-30,-6); c.lineTo(-86,4); c.lineTo(-30,10); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(0,160); c.lineTo(-24,170); c.moveTo(10,150); c.lineTo(-22,148); c.stroke();
  c.restore(); }
/* Le GRAND CHÊNE : ciel, prairie, tronc de x 470 à 640, feuillage ; renvoie le bord droit du tronc */
function cheneRa110(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,600,1056,120); c.fillStyle='#69db7c'; c.fillRect(0,600,1056,8);
  c.fillStyle='#7a4f2a'; c.beginPath(); c.moveTo(470,720); c.lineTo(490,160); c.lineTo(620,160); c.lineTo(640,720); c.closePath(); c.fill();
  c.strokeStyle='#5c3a1e'; c.lineWidth=5; for(const [a,b,d] of [[510,250,60],[580,330,80],[530,430,70],[600,520,60],[520,600,60]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+8,b+d/2,a,b+d); c.stroke(); }
  c.fillStyle='#2f9e44'; for(const [x,y,r] of [[380,130,130],[555,70,150],[740,130,130],[460,210,100],[660,210,100]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#40c057'; for(const [x,y,r] of [[470,90,70],[640,80,80],[760,170,60]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }
/* Un « toc ! » qui saute près du bec : (x, y) ; t0 l'instant du coup */
function tocRa110(c,T,t0,x,y,taille=40){ if(T<t0||T>t0+.5) return; const u=(T-t0)/.5; c.save(); c.globalAlpha=1-u; ecrire(c,'toc',x-u*30,y-u*40,taille,'#e8590c'); c.restore(); }
/* Les COUPS comptés : des points rangés par paquets de 4 (un paquet = un tour) ; tz = l'instant d'apparition de chaque paquet */
function coupsRa110(c,T,x,y,tz,parPaquet=4,coul='#ffd43b'){ tz.forEach((t,p)=>{ if(T<t) return; const z=Math.min(1,zoom(T,t,.3)); for(let i=0;i<parPaquet;i++){ c.fillStyle=coul; c.beginPath(); c.arc(x+p*200+i*42,y,15*z,0,7); c.fill(); } }); }
/* le petit bout de tronc de l'ardoise, à droite : de x 780 à 900 */
function boutRa110(c){ c.fillStyle='#7a4f2a'; c.fillRect(800,140,110,580); c.strokeStyle='#5c3a1e'; c.lineWidth=5; for(const [a,b] of [[830,220],[870,360],[840,520]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+8,b+30,a,b+60); c.stroke(); } }

FILMS['repeter']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.885, '01-question':15.995, '01b-reponse':12.98, '02-commentaire':7.965, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['repeter'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Le')-.08, tPi=m0('pic-vert'), tTa=m0('tape'), tPr=m0('programme');
  const qTr=mq('trois'), qQu=mq('quatre'), qFa=mq('faire'), qCo=mq('Combien');
  const rQu=mr('Quatre'), rTr=mr('trois'), rTs=mr('tours'), rDz=mr('douze'), rA=lettreT('01b-reponse','A'), rAd=mr('additionne'), rQ2=mr('quatre',2), rC=lettreT('01b-reponse','C'), rSe=mr('seul'), rTo=mr('tour',2), rOh=mr('Oh');
  const cCi=mc('cinq'), cDx=mc('deux'), cCo=mc('Combien');
  /* le pic tape à la cadence du temps (4 coups puis une pause) */
  const tap=T=>{ const u=(T*4)%5; return u<4?Math.max(0,Math.sin((u%1)*Math.PI)):0; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le grand chêne, le pic-vert tape, Ti Margo en dessous */
      cheneRa110(c); const tp=T>=tTa?tap(T):0; picRa110(c,700,300,1,{tape:tp}); if(tp>.9){ c.save(); c.globalAlpha=.8; ecrire(c,'toc',560,260,44,'#e8590c'); c.restore(); }
      margoRa110(c,250,705,.9,{});
      if(T<tTa) et(c,T,tPi,'le pic-vert',528,60,62,VERT); else if(T<tPr) et(c,T,tTa,`toc, toc, toc${NBSP}!`,528,60,62,ORANGE); else et(c,T,tPr,`un programme${NBSP}?`,528,60,62,BLEU); }
    else if(T>=com){ /* à toi : répéter 5 fois, taper 2 coups */
      ardoise(c); boutRa110(c); picRa110(c,930,330,.8,{tape:tap(T)*.6});
      blocRepeterRSA(c,30,220,700,5,[{txt:T>=cDx-.1?"taper 2 coups":NBSP,taille:52}],{hTete:104,hb:92,taille:54,z:z3(T,cCi-.1)});
      if(T<cCo) et(c,T,com+.2,`À toi${NBSP}!`,400,84,66,ORANGE); else et(c,T,cCo,`combien de coups${NBSP}?`,400,84,58,ORANGE); }
    else if(T>=rOh-.12){ /* oh, il recommence ! */
      cheneRa110(c); const tp=tap(T); picRa110(c,700,300,1,{tape:tp}); if(tp>.9) ecrire(c,'toc',560,260,44,'#e8590c'); margoRa110(c,250,705,.9,{});
      et(c,T,rOh,`oh, il recommence${NBSP}!`,528,60,62,ROSE); }
    else if(T>=rA-.12){ /* les deux pièges */
      ardoise(c); et(c,T,rA,'3 tours de 4 coups',528,90,66,VERT,1);
      piegeTA(c,T,'A',110,320,['3 + 4 = 7 :','il additionne'],rA,rAd,rQ2+.3,{taille:76,r:44,maxW:840}); piegeTA(c,T,'C',110,560,['4 coups :','un seul tour'],rC,rSe,rTo+.3,{taille:76,r:44,maxW:840}); }
    else if(T>=r){ /* 4 coups à chaque tour, 3 tours : 12 coups */
      ardoise(c); const tr=T<rTr?0:Math.min(3,1+Math.floor((T-rTr)/.3));
      blocRepeterRSA(c,30,140,700,3,[{txt:'taper 4 coups',taille:50,enCours:T>=rQu&&T<rTr?1:0},{txt:'faire une pause',taille:50}],{hTete:94,hb:82,taille:50,tour:tr});
      coupsRa110(c,T,120,520,[rQu,rTr+.3,rTr+.6]);
      ligneTA(c,T,400,630,[['3',rTr],['×',rTs],['4',rTs],['=',rDz],['12',rDz,J]],84);
      if(T<rDz) et(c,T,rQu,'4 coups à chaque tour',528,70,58,BLEU); else et(c,T,rDz,`12 coups${NBSP}!`,528,70,62,VERT,1); }
    else { /* le programme du pic-vert ; combien de coups ? */
      ardoise(c); boutRa110(c); picRa110(c,930,330,.8,{tape:tap(T)*.6});
      blocRepeterRSA(c,30,210,700,3,[{txt:T>=qQu-.1?'taper 4 coups':NBSP,taille:52},{txt:T>=qFa-.1?'faire une pause':NBSP,taille:52}],{hTete:104,hb:92,taille:54,z:z3(T,qTr-.1)});
      if(T>=qCo) et(c,T,qCo,`combien de coups${NBSP}?`,400,84,58,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Combien de coups en tout${NBSP}?`,qCo,mq('de'),mq('coups',2),mq('en'),mq('tout'))],pause:pauseQ,
    choix:[['7','sept'],['12','douze'],['4','quatre',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('12 coups',rDz,mr('coups',2))],suite:[] };
  poserMiniature(outils,q+9,'Combien<br>de coups ?',ardoiseMini([['Répéter 3 fois :','#ffd43b'],['taper 4 coups,'],['faire une pause']],560,310));
  return { clips,FIN,titre:"Le pic-vert",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
