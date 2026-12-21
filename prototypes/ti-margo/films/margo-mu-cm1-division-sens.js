/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 45 : « Les bisons » (micro division_sens), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-sens-short.json.
   45 bisons en 5 groupes égaux : A 40, B 9, C 225 → B. Commentaire : 45 ÷ 9.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu45).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu45(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu45(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* La PRAIRIE, montagnes au loin ; horizon yS */
function prairieMu45(c,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); for(const [x,h,w] of [[120,170,260],[330,220,330],[600,180,300],[860,235,360],[1060,160,240]]){ c.fillStyle='#748ca3'; c.beginPath(); c.moveTo(x-w/2,yS); c.lineTo(x,yS-h); c.lineTo(x+w/2,yS); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x-w*.115,yS-h*.77); c.lineTo(x,yS-h); c.lineTo(x+w*.115,yS-h*.77); c.lineTo(x+w*.04,yS-h*.7); c.lineTo(x-w*.04,yS-h*.76); c.closePath(); c.fill(); }
  c.fillStyle='#a9c25d'; c.fillRect(-50,yS,1160,800); c.strokeStyle='#8aa543'; c.lineWidth=4; c.lineCap='round'; for(let i=0;i<60;i++){ const x=(i*173)%1080, y=yS+24+((i*97)%400); c.beginPath(); c.moveTo(x-7,y-12); c.lineTo(x,y); c.lineTo(x+7,y-13); c.stroke(); } }
/* Un BISON de profil, tête à gauche : (x, yBas) les sabots, w = sa longueur ; sens = -1 : tête à droite ; br = 0..1 : la tête descend brouter */
function bisonMu45(c,x,yBas,w,{z=1,sens=1,br=0}={}){ if(z<=0) return; const k=Math.min(1.05,z)*w/200; c.save(); c.translate(x,yBas); c.scale(k*sens,k); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#4a2c17'; c.lineWidth=15; for(const [a,b] of [[-38,-60],[-14,-58],[52,-62],[74,-62]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+(a>0?3:-1),-7); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.moveTo(92,-92); c.quadraticCurveTo(108,-76,101,-52); c.stroke(); c.fillStyle='#4a2c17'; c.beginPath(); c.ellipse(101,-47,6,11,0,0,7); c.fill();
  c.fillStyle='#8a5530'; c.strokeStyle='#3b2110'; c.lineWidth=4; c.beginPath(); c.moveTo(92,-92); c.quadraticCurveTo(66,-112,30,-114); c.quadraticCurveTo(-4,-150,-40,-142); c.quadraticCurveTo(-74,-128,-72,-84); c.quadraticCurveTo(-60,-46,-30,-46); c.quadraticCurveTo(20,-40,60,-50); c.quadraticCurveTo(100,-56,92,-92); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#54301a'; c.beginPath(); c.moveTo(4,-134); c.quadraticCurveTo(-30,-152,-56,-136); c.quadraticCurveTo(-80,-116,-74,-76); c.quadraticCurveTo(-58,-36,-36,-34); c.quadraticCurveTo(-6,-46,0,-74); c.quadraticCurveTo(14,-104,4,-134); c.closePath(); c.fill();
  c.save(); c.translate(-64,-94); c.rotate(-br*.5); c.fillStyle='#54301a'; c.beginPath(); c.moveTo(-4,44); c.quadraticCurveTo(-8,66,-18,70); c.quadraticCurveTo(-26,56,-24,40); c.closePath(); c.fill(); c.fillStyle='#43250f'; c.strokeStyle='#2b1709'; c.beginPath(); c.moveTo(14,-20); c.quadraticCurveTo(-18,-30,-30,-6); c.quadraticCurveTo(-42,22,-36,42); c.quadraticCurveTo(-22,54,-8,42); c.quadraticCurveTo(18,20,14,-20); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#f1e3c6'; c.lineWidth=8; c.beginPath(); c.moveTo(-2,-20); c.quadraticCurveTo(-18,-28,-15,-46); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-17,2,6,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(-18.5,2,3.4,0,7); c.fill(); c.fillStyle='#2b1709'; c.beginPath(); c.ellipse(-30,36,8,7,0,0,7); c.fill(); c.restore(); c.restore(); }
function jumellesMu45(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-16,-28); c.quadraticCurveTo(-14,-6,-9,0); c.moveTo(30,-26); c.quadraticCurveTo(24,-6,19,0); c.stroke(); c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=3; for(const k of [-9,17]){ c.beginPath(); c.roundRect(k-10,0,20,32,5); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.arc(k,30,8,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; } c.fillRect(0,8,10,10); c.restore(); }

FILMS['division-sens']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.23, '01-question':17.075, '01b-reponse':9.26, '02-commentaire':6.26, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-sens'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Dans')-.08, tPr=m0('prairie'), tBi=m0('bisons');
  const t45=mq('Quarante-cinq'), t5=mq('cinq'), tComb=mq('Combien');
  const t45r=mr('Quarante-cinq'), tDi=mr('divisé'), t5r=mr('cinq'), t9=mr('neuf'), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tEn=mr('enlève'), t5e=mr('cinq',2), tMu=mr('multiplie');
  const tGr=mc('groupes'), t9c=mc('neuf'), tCc=mc('combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la prairie */
      prairieMu45(c,330); [[470,400,120,1],[640,430,140,-1],[830,410,130,1],[968,440,125,1]].forEach(([x,y,w,s],i)=>bisonMu45(c,x,y,w,{sens:s})); const b=(Math.sin(T*1.4)+1)/2; bisonMu45(c,520,560,215,{br:b}); bisonMu45(c,830,585,240,{br:1-b}); bisonMu45(c,600,706,250,{sens:-1,br:b*.6}); bisonMu45(c,920,712,230,{br:.3+b*.5});
      c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(20,712); c.quadraticCurveTo(24,618,90,598); c.quadraticCurveTo(210,580,262,622); c.quadraticCurveTo(312,660,306,712); c.closePath(); c.fill(); c.stroke(); margoMu45(c,170,602,1.15,{}); jumellesMu45(c,168,464,1.15);
      if(T<tBi) et(c,T,tPr,'la grande prairie',528,86,68,VERT); else et(c,T,tBi,'un troupeau de bisons',528,86,68,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); if(T>=tGr) bisonMu45(c,528,312,232,{}); et(c,T,tGr,'45 bisons',275,398,68,BLEU); et(c,T,t9c,'groupes de 9',750,398,68,ROSE); ligneTA(c,T,528,570,[['45',tCc],['÷',tCc+.1,J],['9',tCc+.2],['=',tCc+.4],['?',tCc+.5,J]],180); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['45',q],['÷',q,J],['5',q],['=',q],['9',q,OK]],140);
      piegeTA(c,T,'A',130,350,['45 − 5 = 40'],LA,tEn,t5e+.4,{taille:92,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['45 × 5 = 225'],LC,tMu,tMu+.5,{taille:92,r:44,maxW:800}); }
    else if(T>=t45r-.1){ /* cinq groupes de neuf */
      prairieMu45(c,-60); for(let i=0;i<45;i++){ const g=i%5, n=Math.floor(i/5), t=t45r+i*.045, x=118+g*205; if(!n&&T>=t45r-.1){ c.fillStyle='rgba(255,255,255,.34)'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(x-97,18,194,232,20); c.fill(); c.stroke(); } if(T>=t) bisonMu45(c,x+(n%3-1)*61,86+Math.floor(n/3)*72,56,{z:zoom(T,t,.2)}); }
      c.fillStyle='#1f3b2c'; c.fillRect(-50,268,1160,520); ligneTA(c,T,528,400,[['45',t45r],['÷',tDi,J],['5',t5r],['=',t9-.05],['9',t9,OK]],180); et(c,T,t9+.25,'9 bisons par groupe',528,590,80,VERT); }
    else { /* 45 bisons, 5 groupes égaux */
      prairieMu45(c,150); placesTA(45,10,528,385,1030,460).forEach((p,i)=>{ const t=t45+i*.03; if(T>=t) bisonMu45(c,p.x,p.y+35,86,{z:zoom(T,t,.25),sens:i%3===1?-1:1}); });
      bandeauMu45(c,T,[['45',t45],['÷',t5-.15,J],['5',t5],['=',tComb],['?',tComb+.1,J]],96); et(c,T,t45+.7,'45 bisons',270,664,58,BLEU); et(c,T,t5+.2,'5 groupes égaux',735,664,58,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien de bisons',tComb,mq('de'),mq('bisons',2)),ph(`dans chaque groupe${NBSP}?`,mq('dans'),mq('chaque'),mq('groupe'))],pause:pauseQ,
    choix:[['40','quarante'],['9','neuf'],['225','deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`9${NBSP}bisons`,t9)],suite:[] };
  poserMiniature(outils,q-.3,'45 ÷ 5<br>bisons ?',ardoiseMini([['45 bisons','#ffd43b'],['5 groupes égaux'],['45 ÷ 5 = ?']],560,310));
  return { clips,FIN,titre:"Les bisons",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
