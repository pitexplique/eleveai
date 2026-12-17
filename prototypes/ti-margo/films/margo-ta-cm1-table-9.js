/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 24 : « Les équipes de baseball » (micro table_9), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-9-short.json.
   1 équipe de baseball en défense = 9 joueurs. Huit équipes : A 17, B 72, C 71 → B (8 × 10 = 80, 80 − 8 = 72). Commentaire : 5 équipes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta24).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa24(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauTa24(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une TÊTE de joueur coiffée, vue de face : (x, y) le centre, r ; type 'bonnet' (water-polo, oreillettes) ou 'casquette' ; alpha = transparence */
function teteTa24(c,x,y,r,coul,peau,{type='bonnet',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); const k=Math.min(1.08,z)*r/20; c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke(); c.fillStyle=coul;
  if(type==='bonnet'){ c.beginPath(); c.arc(0,-1,20,Math.PI*.98,Math.PI*.02); c.quadraticCurveTo(0,-12,-20,-1); c.closePath(); c.fill(); c.stroke(); for(const sg of [-1,1]){ c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(sg*18.5,3,4.6,6.6,0,0,7); c.fill(); c.stroke(); } }
  else { c.beginPath(); c.arc(0,-4,19,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-4.5,21,4.5,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,4,2.2,0,7); c.arc(6.5,4,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,8,5.5,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une CASQUETTE vue de trois quarts, la visière à droite : (x, y) le centre, w */
function casquetteTa24(c,x,y,w,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z)*w/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(-44,18); c.bezierCurveTo(-48,-40,30,-46,28,14); c.quadraticCurveTo(-8,24,-44,18); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-6,18); c.quadraticCurveTo(28,2,54,20); c.quadraticCurveTo(30,30,-6,20); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.22)'; c.fill(); c.lineWidth=1.8; c.beginPath(); c.moveTo(-8,-27); c.quadraticCurveTo(-26,-12,-24,19); c.moveTo(-8,-27); c.quadraticCurveTo(10,-14,10,10); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(-8,-28,4,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un gros GANT de cuir, la balle dedans : (x, y) le centre, r */
function gantTa24(c,x,y,r,balle=1){ c.save(); c.translate(x,y); c.scale(r/50,r/50); c.lineJoin='round'; c.fillStyle='#a0612c'; c.strokeStyle='#4a2508'; c.lineWidth=4; for(const [a,l] of [[-.75,52],[-.3,62],[.12,64],[.52,58]]){ c.save(); c.rotate(a); c.beginPath(); c.roundRect(-11,-l,22,l,11); c.fill(); c.stroke(); c.restore(); } c.save(); c.rotate(1.25); c.beginPath(); c.roundRect(-11,-54,24,52,12); c.fill(); c.stroke(); c.restore(); c.beginPath(); c.ellipse(0,8,36,32,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#e8b04b'; c.lineWidth=3; c.beginPath(); c.arc(0,4,24,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); if(balle) balleTa24(c,x+r*.06,y-r*.12,r*.36); }
/* Une BALLE de baseball : (x, y), r */
function balleTa24(c,x,y,r){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(2,r*.08); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=Math.max(1.5,r*.09); for(const sg of [-1,1]){ c.beginPath(); c.arc(x+sg*r*1.15,y,r*.75,sg>0?Math.PI*.72:-Math.PI*.28,sg>0?Math.PI*1.28:Math.PI*.28); c.stroke(); } c.restore(); }
/* Un JOUEUR en pied, casquette et gant : (x, yBas), h */
function joueurTa24(c,x,yBas,h,peau,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(k,k); c.lineCap='round'; c.strokeStyle='#f1f3f5'; c.lineWidth=11; c.beginPath(); c.moveTo(-6,-34); c.lineTo(-9,-8); c.moveTo(6,-34); c.lineTo(9,-8); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-10,-3,8,4,0,0,7); c.ellipse(10,-3,8,4,0,0,7); c.fill(); c.strokeStyle=peau; c.lineWidth=8; c.beginPath(); c.moveTo(-15,-58); c.lineTo(-23,-42); c.moveTo(15,-58); c.lineTo(25,-50); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=1.6; c.beginPath(); c.roundRect(-17,-68,34,38,8); c.fill(); c.stroke(); c.fillStyle='#a0612c'; c.beginPath(); c.arc(28,-50,9,0,7); c.fill(); c.stroke(); c.restore(); teteTa24(c,x,yBas-h*.83,h*.16,'#e03131',peau,{type:'casquette',z}); }
/* Le TERRAIN : ciel, tribune, herbe, losange de terre */
function terrainTa24(c){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#868e96'; c.fillRect(-50,190,1160,70); for(let i=0;i<44;i++){ c.fillStyle=['#f8f9fa','#ffd43b','#ff8787','#74c0fc','#b2f2bb'][(i*3)%5]; c.beginPath(); c.arc(-6+(i%22)*51+(i>21?25:0),i>21?238:210,10,0,7); c.fill(); } c.fillStyle='#2b6b4f'; c.fillRect(-50,256,1160,34); c.fillStyle='#69b34c'; c.fillRect(-50,290,1160,500);
  c.fillStyle='#c98f5a'; c.beginPath(); c.moveTo(600,318); c.lineTo(1090,500); c.lineTo(600,720); c.lineTo(110,500); c.closePath(); c.fill(); c.fillStyle='#69b34c'; c.beginPath(); c.moveTo(600,372); c.lineTo(940,500); c.lineTo(600,652); c.lineTo(260,500); c.closePath(); c.fill(); }
/* Une ÉQUIPE : 5 et 5 têtes ; la dixième s'efface (fin : 1 → 0) */
function equipeTa24(c,x,y,p,coul,P,k,z,fin){ for(let i=0;i<10;i++) teteTa24(c,x+(i<3?i-1:i<5?i-3.5:i<8?i-6:i-8.5)*p,y+[-1.5,-.5,.5,1.5][i<3?0:i<5?1:i<8?2:3]*p*.84,p*.385,coul,P[(i*2+k)%5],{type:'casquette',z,alpha:i===9?fin:1}); }

FILMS['table-9']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.675, '01-question':16.985, '01b-reponse':11.44, '02-commentaire':5.86, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-9'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const COUL=['#e03131','#1971c2','#f5c211','#ae3ec9','#f8f9fa','#e8590c','#0c8599','#e64980'], PEAUX=['#e0ac69','#8d5524','#f1c27d','#c68642','#a9714b'];
  const finTitre=m0('Au')-.08, tBa=m0('baseball'), tNous=m0('nous'), t90=m0('neuf');
  const t8=mq('Huit'), tNQ=mq('neuf'), tComb=mq('Combien');
  const tH=mr('Huit'), tFo=mr('fois'), tDix=mr('dix'), t80=mr('quatre-vingts'), tMo=mr('moins'), tH2=mr('huit',2), t72=mr('soixante-douze'), LA=lettreT('01b-reponse','A'), tAdd=mr('additionne'), tNR=mr('neuf'), LC=lettreT('01b-reponse','C'), tEnl=mr('enlève'), tH4=mr('huit',4);
  const tComC=mc('combien'), tCi=mc('cinq');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo attrape la balle, ses 8 coéquipiers */
      terrainTa24(c); for(let i=0;i<8;i++){ const t=tNous+i*.06; if(T>=t) joueurTa24(c,[470,640,810,980,470,640,810,980][i],i<4?462:676,178,PEAUX[i%5],zoom(T,t,.25)); }
      margoTa24(c,190,700,1.6,{coiffe:'casquette',maillot:'#e03131'}); const v=Math.min(1,(T-acc)/1.2); gantTa24(c,318,462,56,v>=1?1:0); if(v<1) balleTa24(c,318+(1-v)*620,455-(1-v)*230,20);
      if(T<tNous) et(c,T,tBa,'le baseball',528,75,70,ROSE,1); et(c,T,tNous,T>=t90?'1 équipe = 9 joueurs':'1 équipe',528,75,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); for(let i=0;i<5;i++){ const t=tCi-.2+i*.08; if(T>=t) casquetteTa24(c,120+i*204,310,176,COUL[i],zoom(T,t,.25)); }
      ligneTA(c,T,528,560,[['5 équipes',tCi],['=',tCi],['?',tComC,J],['joueurs',tCi]],100,{maxW:960}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['8',q],['×',q,J],['10',q],['=',q],['80',q]],112); ligneTA(c,T,528,255,[['80',q],['−',q,J],['8',q],['=',q],['72',q,OK]],124);
      piegeTA(c,T,'A',130,430,['8 + 9 = 17'],LA,tAdd,tNR,{taille:72,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['80 − 9 = 71'],LC,tEnl,tH4,{taille:72,r:44,maxW:800}); }
    else { /* 8 casquettes, une par équipe ; à la réponse, 10 têtes, et une s'en va */
      c.fillStyle='#69b34c'; c.fillRect(-50,-50,1160,830); c.fillStyle='#7cc25c'; for(let i=0;i<6;i+=2) c.fillRect(-50,150+i*96,1160,96);
      for(let i=0;i<8;i++){ const x=138+(i%4)*260, r2=Math.floor(i/4), t=t8+i*.08, tj=tH+i*.1; if(T<tj){ if(T>=t) casquetteTa24(c,x-6,310+r2*262,200,COUL[i],zoom(T,t,.25)); } else equipeTa24(c,x,290+r2*278,76,COUL[i],PEAUX,i,zoom(T,tj,.25),T>=tMo?Math.max(0,1-(T-tMo)/.6):1); }
      if(T<tH-.1) bandeauTa24(c,T,[['8',t8],['×',tNQ,J],['9',tNQ],['=',tComb],['?',tComb,J]],92);
      else if(T<tMo-.1) bandeauTa24(c,T,[['8',tH-.1],['×',tFo,J],['10',tDix],['=',t80],['80',t80]],92);
      else bandeauTa24(c,T,[['80',tMo-.1],['−',tMo,J],['8',tH2,J],['=',t72],['72',t72,OK]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`de joueurs${NBSP}?`,mq('de'),mq('joueurs',2))],pause:pauseQ,
    choix:[['17','dix-sept'],['72','soixante-douze'],['71','soixante']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`72${NBSP}joueurs`,t72)],suite:[] };
  poserMiniature(outils,q-.3,'8 équipes<br>de baseball',ardoiseMini([['1 équipe :','#ffd43b'],['9 joueurs'],['8 × 9 = ?']],560,310));
  return { clips,FIN,titre:"Les équipes de baseball",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
