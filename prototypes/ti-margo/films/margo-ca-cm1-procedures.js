/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 37 : « Les jongles » (micro calcul_procedures), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-procedures-short.json.
   5 séries de 24 jongles : A 240, B 100, C 120 → C (24 × 10 = 240, la moitié). Commentaire : 32 × 5.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca37).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa37(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa37(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un BALLON de foot : (x, y), r, rot */
function footCa37(c,x,y,r,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=r*.09; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.save(); c.beginPath(); c.arc(0,0,r*.96,0,7); c.clip(); c.fillStyle='#212529'; const P=(a,b,q,g)=>{ c.beginPath(); for(let i=0;i<5;i++){ const h=g+i*1.2566; c.lineTo(a+Math.cos(h)*q,b+Math.sin(h)*q); } c.closePath(); c.fill(); }; P(0,0,r*.36,-1.571); c.lineWidth=r*.07; for(let i=0;i<5;i++){ const h=-1.571+i*1.2566; c.beginPath(); c.moveTo(Math.cos(h)*r*.36,Math.sin(h)*r*.36); c.lineTo(Math.cos(h)*r*.72,Math.sin(h)*r*.72); c.stroke(); P(Math.cos(h)*r*.98,Math.sin(h)*r*.98,r*.32,h+Math.PI); } c.restore(); c.restore(); }
/* Le TERRAIN et le but, horizon yS */
function terrainCa37(c,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#37804a'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(20+i*130,yS-6,64+(i%3)*10,0,7); c.fill(); } for(let i=0;i<5;i++){ c.fillStyle=i%2?'#69b34c':'#5aa33f'; c.fillRect(-50,yS+i*72,1160,74); } c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; for(let k=0;k<=12;k++){ c.beginPath(); c.moveTo(640+k*30,yS-128); c.lineTo(640+k*30,yS+12); c.stroke(); } for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(640,yS-100+k*28); c.lineTo(1000,yS-100+k*28); c.stroke(); } c.strokeStyle='#fff'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(640,yS+14); c.lineTo(640,yS-130); c.lineTo(1000,yS-130); c.lineTo(1000,yS+14); c.stroke(); c.lineWidth=7; c.beginPath(); c.moveTo(-50,yS+16); c.lineTo(1110,yS+16); c.stroke(); }
/* Ti Margo JONGLE : (x, yBas), s ; le ballon rebondit sur son pied levé */
function jongleCa37(c,T,x,yBas,s){ const p=(T*1.15)%1, h=4*p*(1-p), fx=x+116*s, fy=yBas-34*s, k=Math.max(0,1-h*5); c.save(); c.strokeStyle='#7cc242'; c.lineWidth=17*s; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x+6*s,yBas-60*s); c.lineTo(x+46*s,yBas-46*s); c.lineTo(fx-14*s,fy+6*s-k*6*s); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=3*s; c.beginPath(); c.ellipse(fx,fy+2*s-k*6*s,24*s,11*s,-.15,0,7); c.fill(); c.stroke(); c.restore();
  margoCa37(c,x,yBas,s,{maillot:'#1c7ed6'}); footCa37(c,fx+4*s,fy-36*s-h*128*s,26*s,T*2); }
/* Une SÉRIE : le ballon et 24 ; (x, y) le centre, w */
function serieCa37(c,x,y,w,n,z=1,alpha=1){ if(z<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#1c7ed6'; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w*.3,w,w*.6,w*.16); c.fill(); c.stroke(); footCa37(c,-w*.26,0,w*.17); ecrire(c,String(n),w*.16,2,w*.36,'#fff'); c.restore(); }

FILMS['procedures']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.67, '01-question':15.15, '01b-reponse':13.915, '02-commentaire':5.2, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['procedures'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tJo=m0('jongles'), t24=m0('Vingt-quatre');
  const t5=mq('cinq'), t24Q=mq('vingt-quatre'), tComb=mq('Combien');
  const tV=mr('Vingt-quatre'), tF=mr('fois'), t10=mr('dix'), t240=mr('deux'), tMo=mr('moitié'), t120=mr('cent',2), LA=lettreT('01b-reponse','A'), tOu=mr('oublie'), tEt=lettreT('01b-reponse','B'), tSe=mr('seulement'), tV5=mr('vingt',2), tC5=mr('cinq');
  const t32=mc('trente-deux'), tFc=mc('fois'), t5c=mc('cinq');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo jongle */
      terrainCa37(c,420); jongleCa37(c,T,300,690,2.05); if(T<t24) et(c,T,tJo,'des jongles',760,84,66,ROSE); else et(c,T,t24,'24 jongles',760,84,74,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); for(let i=0;i<5;i++) serieCa37(c,128+i*200,245,176,32,T>=t32?zoom(T,t32+i*.08,.25):0); ligneTA(c,T,528,490,[['32',t32],['×',tFc,J],['5',t5c],['=',t5c+.4],['?',t5c+.5,J]],190); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['24',q],['×',q,J],['5',q],['=',q],['120',q,OK]],134);
      piegeTA(c,T,'A',130,350,['24 × 10 = 240'],LA,tOu,tOu+.9,{taille:84,r:44,maxW:800}); piegeTA(c,T,'B',130,530,['20 × 5 = 100'],tEt,tV5,tC5+.2,{taille:84,r:44,maxW:800}); }
    else if(T>=tV-.1){ /* 10 séries, puis la moitié */
      ardoise(c); for(let i=0;i<10;i++){ const d=i>=5, t=d?t10+(i-5)*.08:tV; if(T>=t) serieCa37(c,128+(i%5)*200,86+(d?1:0)*138,176,24,d?zoom(T,t,.25):1,d&&T>=tMo?.22:1); } barreTA(c,40,262,1016,186,T>=tMo?(T-tMo)/.5:0,10);
      ligneTA(c,T,528,400,[['24',tV],['×',tF,J],['10',t10],['=',t240-.05],['240',t240]],128); if(T>=tMo) ecrire(c,'la moitié',528,512,66,J); ligneTA(c,T,528,628,[['24',t120-.3],['×',t120-.2,J],['5',t120-.1],['=',t120-.05],['120',t120,OK]],134); }
    else { /* 5 séries de 24 */
      terrainCa37(c,470); for(let i=0;i<5;i++){ const t=t5+i*.12; if(T>=t) serieCa37(c,128+i*200,232,176,T>=t24Q?24:'',zoom(T,t,.25)); } jongleCa37(c,T,470,702,1.5);
      bandeauCa37(c,T,[['24',t24Q],['×',t24Q+.1,J],['5',t24Q+.2],['=',tComb],['?',tComb+.1,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de jongles${NBSP}?`,mq('de',2),mq('jongles',2))],pause:pauseQ,
    choix:[['240','deux'],['100','cent',2],['120','cent',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`120${NBSP}jongles`,t120)],suite:[] };
  poserMiniature(outils,q-.3,'24 × 5<br>de tête ?',ardoiseMini([['24 × 5 = ?','#ffd43b'],['24 × 10 = 240'],['puis la moitié']],560,310));
  return { clips,FIN,titre:"Les jongles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
