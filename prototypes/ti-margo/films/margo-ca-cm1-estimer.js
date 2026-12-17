/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 36 : « Les papillons monarques » (micro calcul_estimer), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-estimer-short.json.
   5 jours de 78 km : A 80, B 400, C 40 → B (5 × 80 = 400). Commentaire : 6 jours de 82 km.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca36).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa36(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa36(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un papillon MONARQUE : (x, y) le corps, s ; b = battement (0 à 1), rot ; orange veiné de noir, points blancs au bord */
function monarqueCa36(c,x,y,s,b=1,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  for(const sg of [-1,1]){ c.save(); c.scale(sg*(.45+.55*b),1); c.fillStyle='#f76707'; c.strokeStyle='#1b1b1b'; c.lineWidth=9;
    c.beginPath(); c.moveTo(6,6); c.bezierCurveTo(30,2,84,14,70,62); c.bezierCurveTo(60,92,20,78,6,28); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(6,-8); c.bezierCurveTo(26,-70,92,-104,112,-82); c.bezierCurveTo(122,-50,80,2,6,10); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=4; c.beginPath(); c.moveTo(8,0); c.lineTo(92,-72); c.moveTo(8,2); c.lineTo(92,-40); c.moveTo(48,-36); c.lineTo(66,-84); c.moveTo(8,14); c.lineTo(62,46); c.moveTo(10,20); c.lineTo(40,70); c.stroke();
    c.fillStyle='#fff'; for(const [a,e] of [[108,-74],[106,-58],[96,-40],[82,-24],[90,-88],[72,50],[62,66],[44,76]]){ c.beginPath(); c.arc(a,e,3.4,0,7); c.fill(); } c.restore(); }
  c.fillStyle='#1b1b1b'; c.beginPath(); c.ellipse(0,10,7,36,0,0,7); c.fill(); c.beginPath(); c.arc(0,-28,9,0,7); c.fill(); c.strokeStyle='#1b1b1b'; c.lineWidth=3; c.beginPath(); c.moveTo(-3,-34); c.quadraticCurveTo(-12,-54,-24,-60); c.moveTo(3,-34); c.quadraticCurveTo(12,-54,24,-60); c.stroke(); c.restore(); }
/* Le CIEL doux et le champ de fleurs, horizon yS */
function champCa36(c,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#e7f5ff'; for(const [x,y,r] of [[170,150,52],[235,165,66],[310,155,48],[820,90,44],[880,104,56],[945,94,42]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#b2d8a0'; c.beginPath(); c.moveTo(-50,yS); c.quadraticCurveTo(260,yS-70,560,yS-8); c.quadraticCurveTo(840,yS-60,1110,yS-6); c.lineTo(1110,800); c.lineTo(-50,800); c.fill(); c.fillStyle='#7bbf5a'; c.fillRect(-50,yS+28,1160,800);
  for(let i=0;i<22;i++){ const x=10+(i*283)%1050, y=yS+62+(i*67)%(690-yS); c.strokeStyle='#37804a'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+26); c.stroke(); c.fillStyle=['#faa2c1','#fff','#ffe066'][i%3]; for(let k=0;k<5;k++){ const g=k*1.257; c.beginPath(); c.arc(x+Math.cos(g)*8,y+Math.sin(g)*8,6,0,7); c.fill(); } c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } }
/* Les JOURS de vol : n bonds en pointillé de x0 à x1 ; txt sous chaque bond (vide = rien), le papillon au bout */
function volsCa36(c,T,x0,x1,y,n,h,{t0=0,pas=.18,txt='',taille=50,coulT='#212529',coulL='#1b1b1b',jour=true}={}){ const w=(x1-x0)/n; for(let i=0;i<n;i++){ const t=t0+i*pas; if(T<t) continue; const a=x0+i*w, u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle=coulL; c.lineWidth=6; c.lineCap='round'; c.setLineDash([2,14]); c.beginPath(); for(let k=0;k<=20*u;k++){ const p=k/20; k?c.lineTo(a+w*p,y-h*4*p*(1-p)):c.moveTo(a,y); } c.stroke(); c.setLineDash([]); c.fillStyle='#c2255c'; c.beginPath(); c.arc(a,y,9,0,7); c.fill(); c.beginPath(); c.arc(a+w,y,9,0,7); c.fill(); c.restore(); if(u>=1&&txt) ecrire(c,txt,a+w/2,y+taille*.85,taille,coulT); if(jour&&u>=1) ecrire(c,`jour ${i+1}`,a+w/2,y-h-taille*.55,taille*.92,coulT); } }

FILMS['estimer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.155, '01-question':13.97, '01b-reponse':13.165, '02-commentaire':6.825, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['estimer'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Les')-.08, tPa=m0('papillons'), tIm=m0('immense'), t78=m0('soixante-dix-huit');
  const tComb=mq('Combien'), t5=mq('cinq'), tPeu=mq('peu');
  const tS=mr('Soixante-dix-huit'), tPre=mr('presque'), t80=mr('quatre-vingts'), tC=mr('Cinq'), tFo=mr('fois'), t80b=mr('quatre-vingts',2), t400=mr('quatre'), tEnv=mr('environ'), LA=lettreT('01b-reponse','A'), tSeul=mr('seul'), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tZe=mr('zéro');
  const t6=mc('six'), t82=mc('quatre-vingt-deux'), tPeuC=mc('peu'), bat=(T,k=0)=>.5+.5*Math.sin(T*4+k);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : les monarques au-dessus du champ */
      champCa36(c,450); for(const [x,y,s,k] of [[830,262,1.05,0],[585,330,.62,1.4],[975,440,.5,2.2],[395,245,.5,3.1],[690,505,.55,4]]) monarqueCa36(c,x+Math.sin(T*.8+k)*14,y+Math.cos(T*1.1+k)*12,s,bat(T,k),.18*Math.sin(T*.6+k)+.2); margoCa36(c,170,690,1.75,{coiffe:'chapeau'});
      if(T<t78) et(c,T,tPa,'papillons monarques',528,72,62,ROSE); else et(c,T,t78,'78 km par jour',528,72,70,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,735,78,62,ORANGE); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(22,122,386,368,36); c.fill(); monarqueCa36(c,215,316,1.4,bat(T)); ligneTA(c,T,735,240,[['6 jours',t6]],106,{maxW:560}); ligneTA(c,T,735,395,[['de',t82-.15],['82 km',t82,J]],106,{maxW:560});
      ligneTA(c,T,528,605,[['environ',tPeuC-.1],['?',tPeuC,J]],126); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['5',q],['×',q,J],['80',q],['=',q],['400 km',q,OK]],124,{maxW:930});
      piegeTA(c,T,'A',130,350,['un seul jour'],LA,tSeul,tSeul+.5,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['un zéro oublié'],LC,tOu,tZe,{taille:80,r:44,maxW:800}); }
    else if(T>=tS-.1){ /* 78 ≈ 80, 5 × 80 = 400 */
      ardoise(c); ligneTA(c,T,528,100,[['78',tS],['≈',tPre,J],['80',t80,OK]],130); volsCa36(c,T,48,1008,360,5,62,{t0:0,txt:T>=tC?'80 km':'78 km',taille:54,coulT:T>=tC?OK:B,coulL:'#f8f9fa'});
      ligneTA(c,T,528,530,[['5',tC],['×',tFo,J],['80',t80b],['=',t400],['400 km',t400,OK]],124,{maxW:930}); et(c,T,tEnv,'environ 400 km',528,655,60,VERT); }
    else { /* 5 jours de 78 km */
      champCa36(c,520); volsCa36(c,T,40,860,430,5,62,{t0:t5,txt:'78 km',taille:46}); const uq=Math.max(0,Math.min(1,(T-t5)/.95)); monarqueCa36(c,T<t5?120:120+838*uq,395-Math.sin(T*1.3)*8,.62,bat(T),.5);
      bandeauCa36(c,T,[['5 jours',t5],['de 78 km',t5+.4]],84); et(c,T,tPeu-.1,'environ ?',528,610,74,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien de km,',tComb),ph(`à peu près${NBSP}?`,tPeu-.1,tPeu,mq('près'))],pause:pauseQ,
    choix:[['80','quatre-vingts'],['400','quatre'],['40','quarante']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('environ 400 km',tEnv)],suite:[] };
  poserMiniature(outils,q-.3,'5 jours<br>de 78 km ?',ardoiseMini([['1 jour : 78 km','#ffd43b'],['78 ≈ 80'],['5 jours ≈ ?']],560,310));
  return { clips,FIN,titre:"Les papillons monarques",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
