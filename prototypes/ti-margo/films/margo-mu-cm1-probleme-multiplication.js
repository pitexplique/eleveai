/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 42 : « Les narvals » (micro multiplication_probleme), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-probleme-multiplication-short.json.
   7 groupes de 6 narvals : A 42, B 1, C 13 → A. Commentaire : 9 groupes de 8. Le signe « × » n'est écrit que dans la réponse.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu42).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu42(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu42(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* La MER glacée, surface à yS, blocs de glace */
function merMu42(c,T,yS){ c.fillStyle='#e7f5ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff'; c.strokeStyle='#a5d8ff'; c.lineWidth=4; for(const [x,w,h] of [[40,220,110],[330,180,64],[700,240,92],[960,200,130]]){ c.beginPath(); c.moveTo(x-w/2,yS+6); c.lineTo(x-w*.36,yS-h*.7); c.lineTo(x-w*.05,yS-h); c.lineTo(x+w*.3,yS-h*.6); c.lineTo(x+w/2,yS+6); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#1971c2'; c.fillRect(-50,yS,1160,800); c.fillStyle='#1c7ed6'; c.fillRect(-50,yS,1160,90);
  c.strokeStyle='#a5d8ff'; c.lineWidth=6; c.lineCap='round'; for(let i=0;i<9;i++){ const x=((i*150+T*24)%1300)-100, y=yS+22; c.beginPath(); c.moveTo(x-30,y); c.quadraticCurveTo(x-15,y-13,x,y); c.quadraticCurveTo(x+15,y-13,x+30,y); c.stroke(); } }
/* Un NARVAL de côté, tourné vers la droite, longue dent torsadée : (x, y) le centre du corps, w = longueur du CORPS ; la dent ajoute 0,45 × w à droite */
function narvalMu42(c,T,x,y,w,ph=0){ c.save(); c.translate(x,y+Math.sin(T*1.5+ph)*w*.018); const k=w/400; c.scale(k,w<150?k*1.32:k); const D=w<150?300:384; c.lineJoin='round'; c.lineCap='round'; const q=Math.sin(T*2+ph)*8;
  c.strokeStyle='#8a6d3b'; c.fillStyle='#fff3bf'; c.lineWidth=4; c.beginPath(); c.moveTo(190,-22); c.lineTo(D,-58); c.lineTo(192,-2); c.closePath(); c.fill(); c.stroke(); if(w>150){ c.lineWidth=3; for(let i=1;i<9;i++){ const u=i/9.5, X=190+194*u; c.beginPath(); c.moveTo(X-5,-22-36*u); c.lineTo(X+6,-3-53*u); c.stroke(); } }
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=w>150?5:7; c.beginPath(); c.moveTo(-168,2); c.quadraticCurveTo(-206,-10,-236,-50+q); c.quadraticCurveTo(-190,-44+q*.5,-172,-22); c.quadraticCurveTo(-214,0,-246,40+q); c.quadraticCurveTo(-196,40+q*.5,-160,18); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-180,-4); c.quadraticCurveTo(-90,-66,40,-72); c.quadraticCurveTo(170,-76,198,-22); c.quadraticCurveTo(206,18,150,44); c.quadraticCurveTo(20,78,-90,40); c.quadraticCurveTo(-150,22,-180,-4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(186,18); c.quadraticCurveTo(150,44,150,42); c.quadraticCurveTo(20,74,-90,38); c.quadraticCurveTo(40,46,186,18); c.closePath(); c.fill();
  c.fillStyle='#5c636a'; for(const [a,b,r] of w>150?[[-110,-14,9],[-70,-34,12],[-40,-8,8],[-6,-46,11],[30,-20,9],[56,-52,8],[-84,8,7],[84,-34,7],[8,4,7]]:[[-90,-14,13],[-30,-34,15],[30,-26,13]]){ c.beginPath(); c.ellipse(a,b,r*1.25,r*.8,-.2,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(70,40); c.quadraticCurveTo(50,92,2,100); c.quadraticCurveTo(8,60,34,40); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(148,-22,w>150?8:13,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(192,0); c.quadraticCurveTo(170,12,152,6); c.stroke(); c.restore(); }
/* Un GROUPE de 6 narvals dans une bulle d'eau claire : (x, y) le centre, w, h */
function groupe6Mu42(c,T,x,y,w,h,z=1,i=0){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='rgba(165,216,255,.32)'; c.strokeStyle='#d0ebff'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,38); c.fill(); c.stroke(); for(let j=0;j<6;j++) narvalMu42(c,T,(j%2-.5)*w*.48-w*.012,(Math.floor(j/2)-1)*h*.31,w*.345,j+i*2); c.restore(); }
/* Le petit BATEAU et Ti Margo, bonnet et parka */
function bateauMu42(c,T,x,y,s){ c.save(); c.translate(x,y+Math.sin(T*1.6)*5); c.rotate(Math.sin(T*1.6)*.025); c.scale(s,s); margoMu42(c,10,-14,1,{coiffe:'bonnet',maillot:'#e8590c',echarpe:'#1c7ed6'}); c.fillStyle='#e03131'; c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.moveTo(-150,-64); c.lineTo(160,-64); c.quadraticCurveTo(140,14,90,18); c.lineTo(-90,18); c.quadraticCurveTo(-136,8,-150,-64); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-140,-50,288,13); c.restore(); }

FILMS['probleme-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.765, '01-question':14.605, '01b-reponse':9.845, '02-commentaire':5.35, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-multiplication'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Voici')-.08, tNa=m0('narvals'), tCo=m0('corne'), tDe=m0('dent');
  const t7=mq('sept'), t6=mq('six'), tComb=mq('Combien');
  const r7=mr('Sept'), rE=mr('égaux'), r7b=mr('sept',2), rf=mr('fois'), r6=mr('six',2), t42=mr('quarante-deux'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tSo=mr('soustrait'), tAd=mr('additionne');
  const t9c=mc('neuf'), t8c=mc('huit');
  const bandG=(c,T,parts)=>bandeauMu42(c,T,parts,84);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la mer glacée */
      merMu42(c,T,250); narvalMu42(c,T,430,520,520); narvalMu42(c,T,820,360,190,2); narvalMu42(c,T,850,650,190,4); bateauMu42(c,T,180,316,.9); if(T<tCo) et(c,T,tNa,'des narvals',700,84,72,ROSE); else if(T<tDe-.3) et(c,T,tCo,`une corne${NBSP}?`,700,84,72,ORANGE); else et(c,T,tDe-.3,`c'est une dent${NBSP}!`,680,84,72,VERT,1);
      if(T>=tCo){ const g=Math.sin(T*5)*8; c.strokeStyle=c.fillStyle='#ffd43b'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(780,560+g); c.lineTo(780,512+g); c.stroke(); c.beginPath(); c.moveTo(780,482+g); c.lineTo(756,520+g); c.lineTo(804,520+g); c.closePath(); c.fill(); } }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); narvalMu42(c,T,430,240,470); et(c,T,t9c,'9 groupes',250,430,70,BLEU); et(c,T,t8c,'de 8 narvals',770,430,66,ROSE); ligneTA(c,T,528,600,[['combien',t8c+.4],['?',t8c+.5,J]],130); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['7',q],['×',q,J],['6',q],['=',q],['42',q,OK]],150);
      piegeTA(c,T,'B',200,350,['7 − 6 = 1'],LB,tSo,tSo+.6,{taille:104,r:48,maxW:760}); piegeTA(c,T,'C',200,540,['7 + 6 = 13'],LC,tAd,tAd+.6,{taille:104,r:48,maxW:760}); }
    else { /* 7 groupes de 6 */
      merMu42(c,T,90); if(T<t7) narvalMu42(c,T,440,420,540); for(let i=0;i<7;i++){ const l=i<4?0:1, k=l?i-4:i, n=l?3:4, t=t7+i*.12; if(T>=t) groupe6Mu42(c,T,528+(k-(n-1)/2)*258,302+l*276,240,256,zoom(T,t,.25),i); }
      if(T<r7b-.1) bandG(c,T,[['7 groupes',T>=r?r7-9:t7],['de 6',T>=r?r7-9:t6,'#ffc078'],...(T>=r?[]:[['=',tComb],['?',tComb+.1,J]])]); else bandG(c,T,[['7',r7b],['×',rf,J],['6',r6],['=',t42-.05],['42',t42,OK]]); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`de narvals${NBSP}?`,mq('de',2),mq('narvals',2))],pause:pauseQ,
    choix:[['42','quarante-deux'],['1','un'],['13','treize']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`42${NBSP}narvals`,t42)],suite:[] };
  poserMiniature(outils,tComb,'7 groupes<br>de 6',ardoiseMini([['7 groupes','#ffd43b'],['de 6 narvals'],['combien ?']],560,310));
  return { clips,FIN,titre:"Les narvals",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
