/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 27 : « Les tours de VTT » (micro tables_trous), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-tables-trous-short.json.
   1 tour = 6 km, course de 42 km : A 7, B 36, C 8 → A (7 × 6 = 42). Commentaire : 1 tour = 9 km, course de 45 km.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta27).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa27(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauTa27(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un VTT vu de côté : (x, yBas) le milieu du bas des roues, w ; margo = Ti Margo dessus, casqué, de la boue sur les joues */
function vttTa27(c,x,yBas,w,{margo=false,tour=0,coul='#1c7ed6',rot=0}={}){ c.save(); c.translate(x,yBas); c.rotate(rot); const r=w*.23, yR=-r, ax=w*.3, sx=-w*.1, sy=-w*.5, px=-w*.02, py=-w*.22, gx=w*.2, gy=-w*.56; c.lineCap='round'; c.lineJoin='round';
  for(const a of [-ax,ax]){ c.strokeStyle='#212529'; c.lineWidth=w*.045; c.beginPath(); c.arc(a,yR,r,0,7); c.stroke(); c.lineWidth=w*.022; for(let i=0;i<16;i++){ const g=tour+i*Math.PI/8; c.beginPath(); c.moveTo(a+Math.cos(g)*r*1.06,yR+Math.sin(g)*r*1.06); c.lineTo(a+Math.cos(g)*r*1.15,yR+Math.sin(g)*r*1.15); c.stroke(); } c.strokeStyle='#adb5bd'; c.lineWidth=w*.008; for(let i=0;i<4;i++){ const g=tour+i*Math.PI/4; c.beginPath(); c.moveTo(a-Math.cos(g)*r,yR-Math.sin(g)*r); c.lineTo(a+Math.cos(g)*r,yR+Math.sin(g)*r); c.stroke(); } }
  c.strokeStyle='#495057'; c.lineWidth=w*.034; c.beginPath(); c.moveTo(ax,yR); c.lineTo(gx,gy); c.stroke(); c.strokeStyle=coul; c.lineWidth=w*.034; c.beginPath(); c.moveTo(-ax,yR); c.lineTo(sx,sy+w*.07); c.lineTo(gx+w*.025,gy+w*.12); c.lineTo(px,py); c.lineTo(-ax,yR); c.moveTo(px,py); c.lineTo(sx,sy+w*.07); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=w*.026; c.beginPath(); c.moveTo(sx,sy+w*.07); c.lineTo(sx-w*.01,sy); c.moveTo(gx-w*.05,gy-w*.02); c.lineTo(gx+w*.02,gy-w*.01); c.stroke(); c.lineWidth=w*.045; c.beginPath(); c.moveTo(sx-w*.08,sy); c.lineTo(sx+w*.05,sy); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(px,py,w*.045,0,7); c.fill(); c.lineWidth=w*.02; c.strokeStyle='#212529'; c.beginPath(); c.moveTo(px,py); c.lineTo(px+w*.03,py+w*.08); c.stroke();
  if(margo){ const s=w*.0034; margoTa27(c,sx-w*.005,py+w*.1,s*1.0,{coiffe:'casque',guidon:true}); c.save(); c.translate(sx-w*.005,py+w*.1); c.scale(s,s); c.fillStyle='#7a4a21'; for(const [a,b,q] of [[2,-160,5],[-8,-170,3.5],[58,-176,4],[10,-151,3],[-12,-110,5],[6,-70,4]]){ c.beginPath(); c.arc(a,b,q,0,7); c.fill(); } c.restore(); } c.restore(); }
/* La FORÊT et son sentier */
function foretTa27(c,yS,T=0){ c.fillStyle='#c3fae8'; c.fillRect(-50,-50,1160,830); for(let i=0;i<11;i++){ const x=-20+i*112, h=250+(i*53)%90; c.fillStyle='#6b4423'; c.fillRect(x-11,yS-100,22,110); c.fillStyle=i%2?'#2b8a3e':'#37804a'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x,yS-60-h+k*62); c.lineTo(x+46+k*13,yS-70-h+(k+1)*105); c.lineTo(x-46-k*13,yS-70-h+(k+1)*105); c.closePath(); c.fill(); } }
  c.fillStyle='#69b34c'; c.fillRect(-50,yS-6,1160,900); c.fillStyle='#b08968'; c.beginPath(); c.moveTo(-50,yS+34); for(let x=-50;x<=1110;x+=40) c.lineTo(x,yS+34+Math.sin(x*.011)*9); c.lineTo(1110,yS+125); c.lineTo(-50,yS+125); c.closePath(); c.fill(); c.fillStyle='#7a5230'; for(let i=0;i<12;i++){ c.beginPath(); c.ellipse(20+(i*197)%1040,yS+62+(i*29)%48,16+(i*5)%12,5,0,0,7); c.fill(); } }
/* Un PANNEAU de bois : (x, y) le centre, w, h ; pieds jusqu'à yP */
function boisTa27(c,x,y,w,h,yP){ c.save(); c.fillStyle='#7a4a21'; c.strokeStyle='#3b1d08'; c.lineWidth=4; for(const sg of [-1,1]){ c.fillRect(x+sg*w*.32-10,y,20,yP-y); } c.fillStyle='#f1dbb5'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); c.restore(); }
/* La BANDEROLE d'arrivée : (x, y) le centre, w ; texte au mot */
function banderoleTa27(c,x,y,w,yP){ c.save(); c.fillStyle='#495057'; for(const sg of [-1,1]) c.fillRect(x+sg*w/2-9,y-62,18,yP-y+62); c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=5; c.fillRect(x-w/2,y-56,w,112); c.strokeRect(x-w/2,y-56,w,112); c.fillStyle='#212529'; for(const sg of [-1,1]) for(let i=0;i<3;i++) for(let j=0;j<4;j++) if((i+j)%2) c.fillRect(x+(sg<0?-w/2:w/2-84)+i*28,y-56+j*28,28,28); c.restore(); }
/* Un TOUR de circuit : (x, y) le centre, w : la boucle et sa flèche ; texte au milieu */
function boucleTa27(c,x,y,w,txt,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.strokeStyle='#8a5a2b'; c.lineWidth=w*.11; c.beginPath(); c.ellipse(0,0,w*.44,w*.33,0,0,7); c.stroke(); c.strokeStyle='#f1dbb5'; c.lineWidth=w*.065; c.beginPath(); c.ellipse(0,0,w*.44,w*.33,0,0,7); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(w*.1,-w*.33); c.lineTo(-w*.07,-w*.43); c.lineTo(-w*.07,-w*.23); c.closePath(); c.fill(); c.stroke(); ecrire(c,txt,0,w*.04,w*.2,'#fff'); c.restore(); }

FILMS['tables-trous']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.81, '01-question':14.82, '01b-reponse':12.92, '02-commentaire':9.205, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tables-trous'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tVe=m0('vélo'), tUn=m0('Un'), tSi=m0('six');
  const tCo=mq('course'), t42=mq('quarante-deux'), tComb=mq('Combien');
  const tS=mr('Sept'), tFo=mr('fois'), tSx=mr('six'), t42R=mr('quarante-deux'), LB=lettreT('01b-reponse','B'), tEnl=mr('enlève'), tLieu=mr('lieu'), tEt=mr('Et'), tHu=mr('huit'), t48=mr('quarante-huit'), tS2=mr('sept',2);
  const tT9=mc('tour'), t9=mc('neuf'), tCou=mc('course'), t45=mc('quarante-cinq'), tComC=mc('Combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo en VTT dans la forêt */
      foretTa27(c,540,T); boisTa27(c,815,330,400,170,575); vttTa27(c,330+Math.sin(T*1.1)*14,645-Math.abs(Math.sin(T*5))*5,400,{margo:true,tour:T*4});
      if(T<tUn) ecrire(c,'VTT',815,333,104,'#3b1d08'); else { ecrire(c,'1 tour',815,295,74,'#3b1d08'); if(T>=tSi) ecrire(c,'= 6 km',815,372,74*Math.min(1.06,zoom(T,tSi,.3)),'#c92a2a'); } et(c,T,tVe,'vélo tout-terrain',528,78,66,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,735,78,62,ORANGE); c.fillStyle='#c3fae8'; c.beginPath(); c.roundRect(22,122,386,368,36); c.fill(); vttTa27(c,215,460,320,{margo:true}); ligneTA(c,T,735,235,[['1 tour',tT9],['=',t9],['9 km',t9,J]],96,{maxW:560}); ligneTA(c,T,735,385,[['course',tCou],['=',t45],['45 km',t45,J]],96,{maxW:560});
      ligneTA(c,T,528,605,[['?',tComC,J],['tours',tComC]],126); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['7',q,OK],['×',q,J],['6',q],['=',q],['42',q]],140);
      piegeTA(c,T,'B',130,350,['42 − 6 = 36'],LB,tEnl,tLieu,{taille:76,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['8 × 6 = 48',`48 km${NBSP}: trop long`],tEt,tHu,t48,{taille:70,r:44,maxW:800}); }
    else if(T>=tS-.1){ /* 7 tours de 6 km */
      ardoise(c); bandeauTa27(c,T,[['7',tS,OK],['×',tFo,J],['6',tSx],['=',t42R],['42',t42R]],96);
      for(let i=0;i<7;i++){ const t=tS+i*.2, l=i<4?0:1; if(T>=t) boucleTa27(c,l?268+(i-4)*260:138+i*260,300+l*260,236,'6 km',zoom(T,t,.25)); } }
    else { /* la banderole de la course */
      foretTa27(c,560,T); banderoleTa27(c,640,235,760,620); boisTa27(c,845,445,370,130,600); ecrire(c,'1 tour = 6 km',845,448,48,'#3b1d08'); if(T>=t42) ecrire(c,'42 km',640,238,92*Math.min(1.06,zoom(T,t42,.3)),'#c92a2a'); vttTa27(c,425,665,330,{margo:true,tour:T*3});
      bandeauTa27(c,T,[['?',tComb,J],['×',tComb+.1,J],['6',tComb+.2],['=',tComb+.3],['42',tComb+.4]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`de tours${NBSP}?`,mq('de'),mq('tours'))],pause:pauseQ,
    choix:[['7','sept'],['36','trente-six'],['8','huit']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`7${NBSP}tours`,tS2)],suite:[] };
  poserMiniature(outils,q-.3,'42 km,<br>? tours',ardoiseMini([['1 tour = 6 km','#ffd43b'],['course : 42 km'],['? × 6 = 42']],560,310));
  return { clips,FIN,titre:"Les tours de VTT",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
