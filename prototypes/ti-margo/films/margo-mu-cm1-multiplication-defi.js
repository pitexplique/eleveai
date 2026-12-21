/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 44 : « Le boomerang » (micro multiplication_defi), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-multiplication-defi-short.json.
   7 rattrapés à 25 points, 3 ratés à − 10 : A 145, B 205, C 175 → A (175 − 30). Commentaire : 8 rattrapés, 4 ratés.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu44).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu44(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu44(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* La grande PELOUSE, horizon yS */
function pelouseMu44(c,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff'; for(const [x,y] of [[180,yS*.45],[230,yS*.4],[276,yS*.46],[800,yS*.6],[846,yS*.56]]){ c.beginPath(); c.arc(x,y,30,0,7); c.fill(); } c.fillStyle='#4c9a3f'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(20+i*130,yS,50+(i%3)*12,0,7); c.fill(); } c.fillStyle='#74b84f'; c.fillRect(-50,yS,1160,600); c.fillStyle='#69ad47'; for(let i=0;i<4;i++) c.fillRect(-50,yS+44+i*96,1160,46); }
/* Un BOOMERANG : (x, y) le centre, w, a = l'angle */
function boomMu44(c,x,y,w,a=0,coul='#e67700'){ c.save(); c.translate(x,y); c.rotate(a); const k=w/100; c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#5c2d12'; c.lineWidth=25; c.beginPath(); c.moveTo(-42,26); c.quadraticCurveTo(-6,-46,0,-26); c.quadraticCurveTo(6,-46,42,26); c.moveTo(-42,26); c.quadraticCurveTo(-14,-22,0,-26); c.quadraticCurveTo(14,-22,42,26); c.stroke(); c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(-42,26); c.quadraticCurveTo(-14,-22,0,-26); c.quadraticCurveTo(14,-22,42,26); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=5; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*37,8); c.lineTo(g*26,14); c.stroke(); } c.restore(); }
/* Une PLAQUE : un lancer, rattrapé (+ 25) ou raté (− 10) : (x, y) le centre, w */
function plaqueMu44(c,x,y,w,ok,z=1,pts=true){ if(z<=0) return; const k=Math.min(1.06,z), h=w*1.02; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=ok?'#2b8a3e':'#c92a2a'; c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,16); c.fill(); c.stroke(); boomMu44(c,0,-h*.17,w*.6,ok?0:2.6,'#ffd43b'); if(pts) ecrire(c,ok?'+ 25':'− 10',0,h*.29,w*.33,'#fff'); c.restore(); }
/* Ti Margo et le boomerang qui part et revient : (x, yBas) les pieds */
function lancerMu44(c,T,x,yBas,s,cx,cy,rx,ry){ const a=T*1.35; c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=6; c.setLineDash([18,18]); c.beginPath(); c.ellipse(cx,cy,rx,ry,-.12,0,7); c.stroke(); c.setLineDash([]); margoMu44(c,x,yBas,s,{coiffe:'casquette',maillot:'#e8590c'}); const u=Math.cos(a)*rx, v=Math.sin(a)*ry; boomMu44(c,cx+u*Math.cos(-.12)-v*Math.sin(-.12),cy+u*Math.sin(-.12)+v*Math.cos(-.12),110,T*9); }

FILMS['multiplication-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.41, '01-question':16.61, '01b-reponse':14.175, '02-commentaire':5.505, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplication-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Concours')-.08, tBo=m0('boomerang'), tRa=m0('rattrapé'), t25=m0('vingt-cinq'), tRt=m0('raté'), t10=m0('dix');
  const t7=mq('sept'), t3=mq('trois'), tComb=mq('Combien');
  const a7=mr('Sept'), aF=mr('fois'), a25=mr('vingt-cinq'), t175=mr('cent'), b3=mr('Trois'), bF=mr('fois',2), b10=mr('dix'), t30=mr('trente'), t145=mr('Cent',2), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tAj=mr('ajoute'), tOu=mr('oublie');
  const c8=mc('huit'), c4=mc('quatre');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le lancer */
      pelouseMu44(c,360); lancerMu44(c,T,160,690,1.3,620,310,300,130); et(c,T,tBo,'concours de boomerang',528,72,60,ROSE); if(T>=tRa) plaqueMu44(c,640,560,200,true,zoom(T,tRa,.35),T>=t25); if(T>=tRt) plaqueMu44(c,900,560,200,false,zoom(T,tRt,.35),T>=t10); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); for(let i=0;i<8;i++){ const t=c8+i*.05; if(T>=t) plaqueMu44(c,80+i*128,210,116,true,zoom(T,t,.25)); } for(let i=0;i<4;i++){ const t=c4+i*.05; if(T>=t) plaqueMu44(c,80+i*128,352,116,false,zoom(T,t,.25)); } et(c,T,c8+.4,'8 rattrapés',330,490,62,VERT); et(c,T,c4+.3,'4 ratés',800,490,62,ROSE); ligneTA(c,T,528,630,[['combien',c4+.8],['?',c4+.9,J]],120); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['175',q],['−',q,J],['30',q],['=',q],['145',q,OK]],140,{maxW:980});
      piegeTA(c,T,'B',130,350,['175 + 30'],LB,tAj,tAj+.6,{taille:100,r:46,maxW:800}); piegeTA(c,T,'C',130,540,['les 3 ratés oubliés'],LC,tOu,tOu+.4,{taille:88,r:46,maxW:820}); }
    else if(T>=a7-.1){ /* deux étapes : ×, puis − */
      ardoise(c); for(let i=0;i<7;i++) plaqueMu44(c,56+i*102,74,92,true); for(let i=0;i<3;i++) plaqueMu44(c,792+i*102,74,92,false);
      ligneTA(c,T,528,240,[['7',a7],['×',aF,J],['25',a25],['=',t175-.05],['175',t175,'#8ce99a']],128); ligneTA(c,T,528,405,[['3',b3],['×',bF,J],['10',b10],['=',t30-.05],['30',t30,'#ff8787']],128); ligneTA(c,T,528,590,[['175',t145-.8,'#8ce99a'],['−',t145-.6,J],['30',t145-.4,'#ff8787'],['=',t145-.05],['145',t145,OK]],150,{maxW:1000}); }
    else { /* 7 rattrapés, 3 ratés */
      pelouseMu44(c,430); for(let i=0;i<7;i++){ const t=t7+i*.07; if(T>=t) plaqueMu44(c,81+i*149,222,134,true,zoom(T,t,.25)); } for(let i=0;i<3;i++){ const t=t3+i*.09; if(T>=t) plaqueMu44(c,677+i*149,374,134,false,zoom(T,t,.25)); } lancerMu44(c,T,130,706,1.05,640,585,320,66);
      bandeauMu44(c,T,[['7 rattrapés',t7,'#8ce99a'],['et',t3-.2],['3 ratés',t3,'#ff8787'],['=',tComb],['?',tComb+.1,J]],72); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`de points${NBSP}?`,mq('de'),mq('points'))],pause:pauseQ,
    choix:[['145','cent'],['205','deux'],['175','cent',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`145${NBSP}points`,t145)],suite:[] };
  poserMiniature(outils,tComb,'Combien<br>de points ?',ardoiseMini([['7 fois + 25','#8ce99a'],['3 fois − 10','#ff8787'],['en tout ?']],560,310));
  return { clips,FIN,titre:"Le boomerang",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
