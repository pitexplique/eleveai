/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 26 : « Le concours de plongeon » (micro tables_melangees), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-tables-melangees-short.json.
   Points = note × difficulté. Note 8, difficulté 4 : A 28, B 12, C 32 → C (8 → 16 → 32). Commentaire : note 9, difficulté 3.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta26).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa26(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauTa26(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Ti Margo en MAILLOT de bain, les deux bras levés : (x, yBas), s ; rot = penché */
function plongeurTa26(c,x,yBas,s,rot=0){ c.save(); c.translate(x,yBas); c.translate(0,-90*s); c.rotate(rot); c.translate(0,90*s); c.save(); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=13; c.beginPath(); c.moveTo(-16,-122); c.lineTo(-52,-160); c.lineTo(-40,-228); c.stroke(); c.restore(); margoTa26(c,0,0,s);
  c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.moveTo(-34,-88); c.lineTo(35,-84); c.lineTo(33,-56); c.lineTo(14,-50); c.lineTo(2,-62); c.lineTo(-10,-50); c.lineTo(-30,-58); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#7cc242'; c.lineCap='round'; c.strokeStyle='#7cc242'; c.lineWidth=13; c.beginPath(); c.moveTo(62,-128); c.lineTo(82,-176); c.lineTo(80,-226); c.stroke(); c.restore(); }
/* La PISCINE : mur, plongeoir à gauche, eau à partir de yE */
function piscineTa26(c,yE,T,{tour=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,900); c.strokeStyle='#a5d8ff'; c.lineWidth=4; for(let x=-20;x<1100;x+=88){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x,yE); c.stroke(); } for(let y=60;y<yE;y+=88){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); }
  if(tour){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.fillRect(20,458,52,400); c.strokeRect(20,458,52,400); c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-20,440,330,26,8); c.fill(); c.stroke(); }
  c.fillStyle='#339af0'; c.beginPath(); c.moveTo(-50,yE); for(let x=-50;x<=1110;x+=20) c.lineTo(x,yE+Math.sin(x*.03+T*1.6)*5); c.lineTo(1110,900); c.lineTo(-50,900); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.5)'; c.lineCap='round'; for(let i=0;i<9;i++){ const x=(i*233)%1000+20, y=yE+28+(i*41)%Math.max(30,690-yE); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-9,x+36,y); c.quadraticCurveTo(x+54,y+9,x+72,y); c.stroke(); } }
/* Le PANNEAU du jury : (x, y) le centre, w, h */
function panneauTa26(c,x,y,w,h){ c.save(); c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,30); c.fill(); c.stroke(); c.restore(); }

FILMS['tables-melangees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.23, '01-question':16.355, '01b-reponse':12.145, '02-commentaire':7.62, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tables-melangees'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tPlo=m0('plongeon'), tPts=m0('points'), tNo=m0('note'), tFoi=m0('fois'), tDif=m0('difficulté');
  const t8=mq('huit'), tJ=mq('jury'), tDQ=mq('difficulté'), t4=mq('quatre'), tComb=mq('Combien');
  const tFo=mr('Fois'), t4R=mr('quatre'), tDe=mr('deux'), t16=mr('seize'), t32=mr('trente-deux'), LA=lettreT('01b-reponse','A'), tSe=mr('sept'), tQ2=mr('quatre',2), LB=lettreT('01b-reponse','B'), tAdd=mr('additionne'), tMul=mr('multiplier');
  const tNc=mc('note'), t9c=mc('neuf'), tDc=mc('difficulté'), t3c=mc('trois'), tComC=mc('Combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo sur le plongeoir */
      piscineTa26(c,560,T); const reb=Math.abs(Math.sin(T*2.2))*8; plongeurTa26(c,200,442-reb,1.55);
      if(T<tPts) et(c,T,tPlo,'le plongeon',700,90,76,ROSE,1);
      else { panneauTa26(c,690,265,620,300); ligneTA(c,T,690,170,[['points',tPts,J],['=',tPts+.3]],84,{maxW:560}); ligneTA(c,T,690,268,[['note',tNo],['×',tFoi,J]],84); ligneTA(c,T,690,362,[['difficulté',tDif]],84,{maxW:560}); } }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,62,ORANGE); panneauTa26(c,640,345,700,350); plongeurTa26(c,142,520,1.2);
      ligneTA(c,T,640,255,[[`note${NBSP}:`,tNc],['9',t9c,J]],100,{maxW:640}); ligneTA(c,T,640,435,[[`difficulté${NBSP}:`,tDc],['3',t3c,J]],100,{maxW:640}); ligneTA(c,T,528,632,[['?',tComC,J],['points',tComC]],116); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); chaineTA(c,q+2,528,190,[['8',q],['16',q],['32',q]],{taille:118}); ligneTA(c,T,528,325,[['8',q],['×',q,J],['4',q],['=',q],['32',q,OK]],104);
      piegeTA(c,T,'A',130,480,['7 × 4 = 28'],LA,tSe,tQ2,{taille:72,r:44,maxW:800}); piegeTA(c,T,'B',130,625,['8 + 4 = 12'],LB,tAdd,tMul,{taille:72,r:44,maxW:800}); }
    else if(T>=tFo-.1){ /* deux doubles */
      ardoise(c); chaineTA(c,T,528,310,[['8',tFo],['16',t16],['32',t32]],{taille:170}); ligneTA(c,T,528,545,[['8',tFo],['×',tFo+.1,J],['4',t4R],['=',t32],['32',t32,OK]],150); }
    else { /* le panneau du jury */
      piscineTa26(c,600,T); plongeurTa26(c,160,442,1.4); panneauTa26(c,690,300,640,500);
      ligneTA(c,T,690,135,[[`note${NBSP}:`,tJ],['8',t8,J]],100,{maxW:580}); ligneTA(c,T,690,285,[[`difficulté${NBSP}:`,tDQ],['4',t4,J]],100,{maxW:540}); ligneTA(c,T,690,450,[['8',tComb],['×',tComb,J],['4',tComb],['=',tComb],['?',tComb+.1,J]],118,{maxW:580}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de points${NBSP}?`,mq('de',2),mq('points'))],pause:pauseQ,
    choix:[['28','vingt-huit'],['12','douze'],['32','trente-deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`32${NBSP}points`,t32)],suite:[] };
  poserMiniature(outils,q-.3,'Note 8,<br>difficulté 4',ardoiseMini([['note × difficulté','#ffd43b'],['8 × 4 = ?'],['? points']],560,310));
  return { clips,FIN,titre:"Le concours de plongeon",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
