/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 46 : « Les cigales » (micro division_lien_multiplication), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-multiplication-short.json.
   42 pattes, 6 par cigale : A 36, B 7, C 252 → B (6 × 7 = 42). Commentaire : 54 pattes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu46).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu46(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu46(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une CIGALE vue de dessus, tête en haut, six pattes bien visibles : (x, y) le centre, h ≈ sa hauteur */
function cigaleMu46(c,x,y,h,{z=1,an=0,vib=0}={}){ if(z<=0) return; const k=Math.min(1.06,z)*h/200; c.save(); c.translate(x,y); c.rotate(an); c.scale(k,k); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#2b1a0c'; c.lineWidth=9; for(const s of [-1,1]) for(const [a,b,d,e,f] of [[-46,58,-74,72,-104],[-26,74,-30,96,-6],[-6,72,28,88,72]]){ c.beginPath(); c.moveTo(s*22,a); c.lineTo(s*b,d); c.lineTo(s*e,f); c.stroke(); }
  c.fillStyle='#7a5a34'; c.strokeStyle='#2b1a0c'; c.lineWidth=5; c.beginPath(); c.ellipse(0,26,25,58,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#4a3217'; c.lineWidth=4; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(-20,28+i*13); c.lineTo(20,28+i*13); c.stroke(); }
  for(const s of [-1,1]){ c.save(); c.rotate(s*vib*.05); c.fillStyle='rgba(230,245,250,.72)'; c.strokeStyle='#4a3217'; c.lineWidth=3.5; c.beginPath(); c.moveTo(s*14,-34); c.quadraticCurveTo(s*56,-6,s*50,58); c.quadraticCurveTo(s*44,96,s*24,98); c.quadraticCurveTo(s*8,40,s*4,-20); c.closePath(); c.fill(); c.stroke(); c.lineWidth=2; c.beginPath(); c.moveTo(s*14,-24); c.quadraticCurveTo(s*40,20,s*36,86); c.moveTo(s*24,8); c.lineTo(s*47,34); c.moveTo(s*31,40); c.lineTo(s*48,66); c.stroke(); c.restore(); }
  c.fillStyle='#8f6b3e'; c.strokeStyle='#2b1a0c'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-42,31,27,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-72,37,17,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*34,-74,10,0,7); c.fill(); c.stroke(); } c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.moveTo(-14,-48); c.lineTo(0,-34); c.lineTo(14,-48); c.stroke(); c.restore(); }
/* Une PATTE seule */
function patteMu46(c,x,y,h,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*h/80; c.save(); c.translate(x,y); c.scale(k,k); c.strokeStyle='#2b1a0c'; c.lineWidth=10; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(-16,-34); c.lineTo(12,-8); c.lineTo(-2,34); c.lineTo(14,38); c.stroke(); c.restore(); }
/* L'ÉCORCE du pin, un rectangle de tronc */
function ecorceMu46(c,x,y,w,h,coin=0){ c.save(); c.beginPath(); c.roundRect(x,y,w,h,coin); c.clip(); c.fillStyle='#c08552'; c.fillRect(x,y,w,h); c.strokeStyle='#8f5b34'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<Math.ceil(w/62)+1;i++) for(let j=0;j<Math.ceil(h/120)+1;j++){ const X=x+i*62+(j%2)*28, Y=y+j*120-30; c.beginPath(); c.moveTo(X,Y); c.quadraticCurveTo(X-14,Y+40,X+4,Y+92); c.stroke(); } c.restore(); }
/* Le PIN sous le soleil */
function pinedeMu46(c,T){ c.fillStyle='#bfe3f7'; c.fillRect(-50,-50,1160,830); c.fillStyle='rgba(255,212,59,.35)'; c.beginPath(); c.arc(150,210,104+Math.sin(T*2)*6,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(150,210,72,0,7); c.fill(); c.fillStyle='#7fae62'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(20+i*170,590,110,Math.PI,0); c.fill(); } c.fillStyle='#e3c98b'; c.fillRect(-50,580,1160,300); ecorceMu46(c,560,-40,390,690); c.fillStyle='#c08552'; c.beginPath(); c.moveTo(560,600); c.quadraticCurveTo(540,670,480,690); c.lineTo(1030,690); c.quadraticCurveTo(970,670,950,600); c.closePath(); c.fill(); }

FILMS['division-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.23, '01-question':16.035, '01b-reponse':9.37, '02-commentaire':5.01, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-multiplication'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Tu')-.08, tEc=m0('entends'), tCi=m0('cigales'), tUn=m0('Une'), t6=m0('six');
  const t42=mq('quarante-deux'), tComb=mq('Combien');
  const t6r=mr('Six'), tF=mr('fois'), t7=mr('sept'), t42r=mr('quarante-deux'), t7c=mr('sept',2), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tEn=mr('enlève'), tCg=mr('cigale'), tMu=mr('multiplie');
  const t54=mc('cinquante-quatre'), tPa=mc('pattes');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le pin */
      pinedeMu46(c,T); const v=T<tUn?Math.sin(T*30):0; if(T<tUn){ cigaleMu46(c,660,275,165,{an:.12,vib:v}); cigaleMu46(c,850,330,165,{an:-.15,vib:-v}); cigaleMu46(c,672,470,165,{an:-.05,vib:v}); cigaleMu46(c,850,560,160,{an:.2,vib:-v}); } else cigaleMu46(c,755,390,370*Math.min(1,.45+.55*(T-tUn)/.4),{});
      margoMu46(c,240,690,1.75,{coiffe:'chapeau'}); if(T<tUn) et(c,T,tCi,'les cigales',528,82,70,VERT); else et(c,T,t6,'6 pattes',528,82,76,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); ecorceMu46(c,96,128,270,284,24); cigaleMu46(c,231,270,240,{}); et(c,T,t54,'54 pattes',724,235,84,BLEU); et(c,T,tPa+.3,`combien de cigales${NBSP}?`,724,370,54,ROSE); ligneTA(c,T,528,570,[['6',tPa+.5],['×',tPa+.55,J],['?',tPa+.6,J],['=',tPa+.65],['54',tPa+.7]],180); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['6',q],['×',q,J],['7',q,OK],['=',q],['42',q]],140);
      piegeTA(c,T,'A',130,350,['42 − 6 = 36'],LA,tEn,tCg+.4,{taille:92,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['42 × 6 = 252'],LC,tMu,tMu+.5,{taille:92,r:44,maxW:800}); }
    else if(T>=t6r-.1){ /* sept cigales de six pattes */
      ardoise(c); ecorceMu46(c,12,12,1032,196,20); for(let i=0;i<7;i++){ const t=t6r+i*.2; if(T>=t) cigaleMu46(c,88+i*146.7,112,134,{z:zoom(T,t,.25)}); }
      ligneTA(c,T,528,310,[['6',t6r],['×',tF,J],['7',t7],['=',t42r-.05],['42',t42r]],150); ligneTA(c,T,528,475,[['42',t7c-.35],['÷',t7c-.3,J],['6',t7c-.2],['=',t7c-.05],['7',t7c,OK]],150); et(c,T,t7c+.4,'7 cigales',528,634,78,VERT); }
    else { /* 42 pattes sur le tronc */
      ardoise(c); ecorceMu46(c,388,162,650,546,24); for(let i=0;i<42;i++){ const l=Math.floor(i/11), t=t42+i*.03; if(T>=t) patteMu46(c,713+((i%11)-(l<3?5:4))*56,216+l*112,84,zoom(T,t,.2)); }
      ecorceMu46(c,14,162,364,340,24); cigaleMu46(c,196,334,300,{}); et(c,T,q+.2,'6 pattes',196,560,64,ORANGE); et(c,T,t42+1.1,'42 pattes',713,655,62,BLEU); bandeauMu46(c,T,[['6',t42-.6],['×',t42-.5,J],['?',t42-.3,J],['=',t42-.1],['42',t42]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`de cigales${NBSP}?`,mq('de'),mq('cigales'))],pause:pauseQ,
    choix:[['36','trente-six'],['7','sept'],['252','deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`7${NBSP}cigales`,t7c)],suite:[] };
  poserMiniature(outils,q-.3,'42 pattes,<br>? cigales',ardoiseMini([['42 pattes','#ffd43b'],['6 par cigale'],['6 × ? = 42']],560,310));
  return { clips,FIN,titre:"Les cigales",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
