/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 35 : « Les ricochets » (micro calcul_priorite), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-priorites-short.json.
   1 caillou de 3 rebonds et 4 cailloux de 5 rebonds : 3 + 4 × 5 ; A 35, B 12, C 23 → C. Commentaire : 2 + 6 × 3.
   Le vrai nombre de rebonds est dessiné. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca35).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa35(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa35(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Le LAC tranquille : ciel, collines, eau ; yE = le bord de l'eau au loin */
function lacCa35(c,yE){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,150,46,0,7); c.fill(); for(const [x,r,k] of [[140,210,'#8ccf9a'],[470,260,'#74b87f'],[840,240,'#8ccf9a'],[1080,180,'#74b87f']]){ c.fillStyle=k; c.beginPath(); c.ellipse(x,yE+6,r,r*.52,0,Math.PI,0); c.fill(); } c.fillStyle='#4dabf7'; c.fillRect(-50,yE,1160,900); c.strokeStyle='rgba(255,255,255,.42)'; c.lineWidth=4; c.lineCap='round'; for(let i=0;i<20;i++){ const x=30+(i*173)%1000, y=yE+18+(i*61)%(Math.max(40,700-yE)); c.beginPath(); c.moveTo(x,y); c.lineTo(x+46,y); c.stroke(); } }
/* Un CAILLOU plat : (x, y), r */
function caillouCa35(c,x,y,r,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,r,r*.44,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un RICOCHET de n rebonds, de x0 (la main ou le bord, à hauteur y0) vers la droite sur la ligne d'eau y ; pas, h = le premier saut ; u = 0..1 avance ;
   chaque rebond : un rond dans l'eau, et son numéro si nums */
function ricochetCa35(c,x0,y0,y,n,pas,h,u,{nums=false,r=20,coul='#fff',taille=44}={}){ c.save(); const X=[x0]; for(let i=1;i<=n+1;i++) X.push(x0+pas*(i<=n?i:n+.62)); const tot=n+1, p=Math.max(0,Math.min(1,u))*tot; let px=x0, py=y0; c.strokeStyle=coul; c.lineWidth=4; c.setLineDash([10,9]);
  for(let i=0;i<tot;i++){ if(p<=i) break; const q=Math.min(1,p-i), hh=i===n?h*.32:h*(1-.1*i); c.beginPath(); for(let k=0;k<=16;k++){ const v=q*k/16, a=X[i]+(X[i+1]-X[i])*v, b=(i===0?y0+(y-y0)*v:y)-4*hh*v*(1-v)*(i===0?.35:1); k?c.lineTo(a,b):c.moveTo(a,b); px=a; py=b; } c.stroke(); } c.setLineDash([]);
  for(let i=1;i<=n;i++) if(p>=i){ c.strokeStyle='#fff'; c.lineWidth=4; for(const e of [1,1.7]){ c.beginPath(); c.ellipse(X[i],y+4,r*e,r*.34*e,0,0,7); c.stroke(); } if(nums) ecrire(c,String(i),X[i],y+16+taille*.62,taille,'#1b2a5c'); } if(p<tot) caillouCa35(c,px,py-4,r); c.restore(); return p; }
/* Le groupe dessiné sur l'eau : 1 caillou de 3 rebonds, puis 4 cailloux de 5 ; t3, t4 = leurs instants */
function eauCa35(c,T,x0,y0,dy,pas,h,t3,t4,r=15){ [3,5,5,5,5].forEach((n,k)=>{ const t=k?t4+(k-1)*.3:t3, y=y0+k*dy; if(T<t) return; caillouCa35(c,x0,y-2,r*1.15); ricochetCa35(c,x0,y,y,n,pas,h,T<t3+60?Math.min(1,(T-t)/1.1):1,{r,coul:k?'#ffe066':'#fff'}); }); }

FILMS['priorites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.855, '01-question':17.73, '01b-reponse':13.125, '02-commentaire':5.135, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['priorites'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tRi=m0('ricochets'), tPr=m0('Premier'), t3=m0('trois');
  const k4=mq('quatre'), k5=mq('cinq'), b3=mq('Trois'), bP=mq('plus'), b4=mq('quatre',2), bF=mq('fois'), b5=mq('cinq',2), tComb=mq('combien');
  const tMu=mr('multiplication'), c4=mr('quatre'), c20=mr('vingt'), d3=mr('Trois'), dP=mr('plus'), d23=mr('vingt-trois'), LA=lettreT('01b-reponse','A'), tCo=mr('commence'), tQ=mr('quatre',2), LB=lettreT('01b-reponse','B'), tAj=mr('ajoute'), tTo=mr('tout');
  const e2=mc('deux'), eP=mc('plus'), e6=mc('six'), eF=mc('fois'), e3=mc('trois');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : un caillou, trois rebonds */
      lacCa35(c,330); c.fillStyle='#b08968'; c.beginPath(); c.moveTo(-50,560); c.quadraticCurveTo(210,540,330,790); c.lineTo(-50,790); c.closePath(); c.fill(); margoCa35(c,172,668,1.6,{coiffe:'casquette',maillot:'#f08c00',teinte:'#1c7ed6'});
      ricochetCa35(c,298,440,470,3,205,120,T<tPr?0:(T-tPr)/(t3+1-tPr),{nums:true,r:30,taille:66}); et(c,T,tRi,'ricochets',400,80,76,ROSE,1); et(c,T,t3,`3${NBSP}rebonds`,780,645,76,ORANGE); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); c.save(); c.beginPath(); c.roundRect(148,140,760,250,36); c.clip(); lacCa35(c,200); margoCa35(c,250,396,.92,{coiffe:'casquette',maillot:'#f08c00',teinte:'#1c7ed6'}); ricochetCa35(c,330,250,300,3,150,70,1,{r:24}); c.restore(); ligneTA(c,T,528,560,[['2',e2],['+',eP,J],['6',e6],['×',eF,J],['3',e3],['=',e3+.4],['?',e3+.4,J]],150,{maxW:980}); }
    else if(T>=tMu-.6){ /* la multiplication d'abord */
      ardoise(c); if(T<LA-.1){ prioriteCA(c,T,528,130,['3','+','4','×','5'],{taille:140,de:2,a:4,tE:tMu,tF:c20-.4,dessous:[['3',d3],['+',dP],['20',c20],['=',d23],['23',d23]],tP:tMu-.6}); ligneTA(c,T,528,600,[['23',d23,OK],['rebonds',d23+.6,OK]],124); }
      else { ligneTA(c,T,528,130,[['3',q],['+',q,J],['4',q],['×',q,J],['5',q],['=',q],['23',q,OK]],130); piegeTA(c,T,'A',150,340,["3 + 4 d'abord",'7 × 5 = 35'],LA,tCo,tQ+.3,{taille:74,r:46,maxW:800}); piegeTA(c,T,'B',150,560,['tout ajouté','3 + 4 + 5 = 12'],LB,tAj,tTo+.2,{taille:74,r:46,maxW:800}); } }
    else { /* 1 caillou de 3 rebonds, 4 cailloux de 5 */
      lacCa35(c,186); eauCa35(c,T,330,262,104,112,40,q,k4); c.fillStyle='rgba(27,42,92,.82)'; for(let k=0;k<2;k++){ if(k&&T<k4) continue; c.beginPath(); c.roundRect(20,k?318:208,270,k?386:92,18); c.fill(); } ecrire(c,'1 caillou',155,254,56,'#fff'); if(T>=k4){ ecrire(c,'4',155,430,130,'#ffe066'); ecrire(c,'cailloux',155,536,58,'#fff'); if(T>=k5) ecrire(c,'5 chacun',155,622,52,'#ffe066'); }
      bandeauCa35(c,T,[['3',b3],['+',bP,J],['4',b4],['×',bF,J],['5',b5],['=',tComb],['?',tComb,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de rebonds${NBSP}?`,mq('rebonds',2))],pause:pauseQ,
    choix:[['35','trente-cinq'],['12','douze'],['23','vingt-trois']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`23${NBSP}rebonds`,d23)],suite:[] };
  poserMiniature(outils,q-.3,'3 + 4 × 5',ardoiseMini([['1 caillou : 3 rebonds','#ffd43b'],['4 cailloux : 5 rebonds'],['3 + 4 × 5 = ?']],560,310));
  return { clips,FIN,titre:"Les ricochets",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
