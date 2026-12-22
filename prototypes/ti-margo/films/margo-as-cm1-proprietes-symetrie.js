/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 91 : « Le poisson combattant » (micro symetrie_propriete), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-proprietes-symetrie-short.json.
   Le poisson combattant de Ti Margo se fâche devant son reflet. Il est à 5 cm du miroir : A 5 cm, B 0 cm, C 10 cm → C (5 + 5 = 10).
   Commentaire : il recule à 8 cm du miroir, quelle distance entre lui et son reflet ? (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe As91).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs91(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeAs91=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs91=u=>u*u*(3-2*u);
/* LE POISSON COMBATTANT (betta), de profil : (x, y) le bout du MUSEAU, s ; dir = 1 : il regarde à droite (le corps part vers la gauche), −1 : à gauche ;
   longueur ≈ 300 s (queue comprise), hauteur ≈ ±130 s ; g (0 → 1) = il gonfle ses nageoires et sort sa collerette ; alpha : le reflet, plus pâle */
function poissonAs91(c,x,y,s,{dir=1,g=0,alpha=1,T=0}={}){ c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const k=1+.28*g, o=Math.sin(T*3)*4, NB='#4263eb', NR='#c92a2a';
  const nageoire=(pts,coul)=>{ c.fillStyle=coul; c.strokeStyle='#1b2a6b'; c.lineWidth=3; c.beginPath(); c.moveTo(...pts[0]); for(let i=1;i<pts.length;i+=2) c.quadraticCurveTo(...pts[i],...pts[i+1]); c.closePath(); c.fill(); c.stroke(); };
  c.save(); c.translate(-170,0); c.scale(k,k); nageoire([[0,-30],[-90,-130+o],[-150,-70],[-170,0],[-150,70],[-90,130-o],[0,30]],NB); /* la grande queue en éventail */
  c.strokeStyle=NR; c.lineWidth=4; for(const a of [-100,-50,0,50,100]){ c.beginPath(); c.moveTo(-10,a*.2); c.quadraticCurveTo(-80,a*.7,-140,a*.9); c.stroke(); } c.restore();
  c.save(); c.translate(-90,-30); c.scale(k,k); nageoire([[40,0],[-10,-110-o],[-110,-60],[-100,10],[-80,10]],NB); c.restore(); /* la nageoire du dos */
  c.save(); c.translate(-80,30); c.scale(k,k); nageoire([[50,0],[0,120+o],[-120,70],[-110,-10],[-80,0]],NB); c.restore(); /* la nageoire du ventre */
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1b2a6b'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-6,-36,-60,-40); c.quadraticCurveTo(-150,-42,-178,-12); c.lineTo(-178,12); c.quadraticCurveTo(-150,42,-60,40); c.quadraticCurveTo(-6,36,0,0); c.closePath(); c.fill(); c.stroke(); /* le corps */
  c.strokeStyle='rgba(116,192,252,.8)'; c.lineWidth=3; for(const a of [-70,-100,-130]){ c.beginPath(); c.arc(a,0,22,-.9,.9); c.stroke(); } /* les écailles */
  if(g>0){ c.fillStyle=`rgba(201,42,42,${Math.min(1,g)})`; c.beginPath(); c.moveTo(-40,-26); c.quadraticCurveTo(-16-30*g,10,-40,52*g+26); c.quadraticCurveTo(-60,20,-40,-26); c.fill(); } /* la collerette qui sort */
  c.fillStyle='#3b5bdb'; c.beginPath(); c.ellipse(-62,14,22,10,.5,0,7); c.fill(); /* la petite nageoire de côté */
  c.fillStyle='#fff'; c.beginPath(); c.arc(-26,-12,10,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-24,-12,6,0,7); c.fill(); /* l'œil */
  if(g>.3){ c.strokeStyle='#1b2a6b'; c.lineWidth=5; c.beginPath(); c.moveTo(-42,-30); c.lineTo(-14,-22); c.stroke(); } /* le sourcil fâché */
  c.strokeStyle='#1b2a6b'; c.lineWidth=3; c.beginPath(); c.moveTo(0,2); c.lineTo(-10,6); c.stroke();
  c.restore(); }

/* LE MIROIR vu de côté : trait bleuté épais en x, de y1 à y2, le dos hachuré à droite */
function miroirCoteAs91(c,x,y1,y2,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.strokeStyle='#868e96'; c.lineWidth=4; for(let y=y1+8;y<y2;y+=22){ c.beginPath(); c.moveTo(x+6,y); c.lineTo(x+24,y-16); c.stroke(); }
  c.strokeStyle='#a5d8ff'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke(); c.restore(); }
/* UNE DOUBLE FLÈCHE horizontale de x1 à x2, en y */
function doubleAs91(c,x1,x2,y,coul,u=1){ if(u<=0) return; const m=(x1+x2)/2, d=(x2-x1)/2*Math.min(1,u); flecheRD(c,m,y,m-d,y,{coul,lw:7}); flecheRD(c,m,y,m+d,y,{coul,lw:7}); }

/* L'AQUARIUM de Ti Margo : le mur, le meuble, l'eau, le gravier, les plantes, et un petit miroir posé contre la vitre de droite */
function aquariumAs91(c,T){ c.fillStyle='#fff4e6'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8a5a2b'; c.fillRect(300,630,760,120); c.fillStyle='#6b4423'; c.fillRect(300,630,760,10);
  c.fillStyle='rgba(116,192,252,.55)'; c.fillRect(330,250,700,380); c.fillStyle='#d9b38c'; c.beginPath(); c.moveTo(330,630); c.lineTo(330,596); c.quadraticCurveTo(600,580,1030,600); c.lineTo(1030,630); c.closePath(); c.fill();
  c.fillStyle='#868e96'; for(let i=0;i<26;i++){ c.beginPath(); c.arc(345+i*26,606+(i*7)%16,6,0,7); c.fill(); }
  c.strokeStyle='#2f9e44'; c.lineWidth=12; for(const [x,h] of [[380,230],[420,170],[460,120]]){ c.beginPath(); c.moveTo(x,600); for(let y=600;y>600-h;y-=20) c.quadraticCurveTo(x+Math.sin(T*1.5+y/30)*14,y-10,x,y-20); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.7)'; for(let i=0;i<5;i++){ const y=560-((T*60+i*80)%300); c.beginPath(); c.arc(520+i*9,y,6+i%3*2,0,7); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=8; c.strokeRect(330,250,700,380); c.fillStyle='#495057'; c.fillRect(322,242,716,12); }

FILMS['proprietes-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.845, '01-question':17.99, '01b-reponse':16.82, '02-commentaire':8.78, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['proprietes-symetrie'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Mon')-.08, tPo=m0('poisson'), tRe=m0('reflet'), tMi=m0('miroir'), tRi=m0('rival'), tGo=m0('gonfle');
  const tCi=mq('cinq'), tMq=mq('miroir'), tQu=mq('quelle'), tRv=mq('rival');
  const rCi=mr('Cinq'), rMi=mr('miroir'), rCi2=mr('cinq',2), rDe=mr('derrière'), rDi=mr('dix'), LA=lettreT('01b-reponse','A'), rSa=mr("s'arrête"), rMi2=mr('miroir',2), rZe=mr('zéro'), rTo=mr('touchait'), rAl=mr('Allez'), rEn=mr("j'enlève"), rCa=mr('calme');
  const cRe=mc('recule'), cHu=mc('huit'), cQu=mc('quelle');
  const XM=528, YP=360, SP=.75, D5=160; /* le miroir ; la hauteur du poisson ; 5 cm = 160 px */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : l'aquarium */
      aquariumAs91(c,T); const g=douxAs91(rampeAs91(T,tGo,.8));
      c.save(); c.beginPath(); c.rect(330,250,700,380); c.clip();
      c.fillStyle='#e7f5ff'; c.fillRect(890,300,130,280); poissonAs91(c,850,430,.9,{g,T}); c.save(); c.beginPath(); c.rect(890,300,130,280); c.clip(); poissonAs91(c,930,430,.9,{dir:-1,g,alpha:.75,T}); c.restore();
      c.strokeStyle='#adb5bd'; c.lineWidth=8; c.strokeRect(890,300,130,280); c.restore();
      margoAs91(c,250,700,1.25,{}); c.fillStyle='rgba(255,192,203,.8)'; c.beginPath(); c.ellipse(250+64*1.25,700-162*1.25,8,11,0,0,7); c.fill(); /* le nez contre la vitre */
      if(T<tRi) et(c,T,tPo,'le poisson combattant',528,92,66,BLEU); else et(c,T,tRi,`un rival${NBSP}?`,528,92,72,ROSE);
      if(T>=tMi&&T<tRi) et(c,T,tMi,'son reflet',960,196,56,VERT); }
    else if(T>=com){ /* à toi : il recule à 8 cm */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); const d8=8*32; /* 8 cm = 256 px (même échelle que 5 cm = 160 px), poisson plus petit */
      miroirCoteAs91(c,XM,200,520); poissonAs91(c,XM-d8,YP,.62,{T}); poissonAs91(c,XM+d8,YP,.62,{dir:-1,alpha:.4,T});
      if(T>=cHu){ segmentRD(c,XM-d8,YP,XM-8,YP,{coul:CRAIE.jaune,lw:5,u:rampeAs91(T,cHu,.4)}); coteFA(c,XM-d8,YP,XM-8,YP,`8${NBSP}cm`,{dec:46,taille:46,vis:zoom(T,cHu,.35)}); }
      if(T>=cQu){ doubleAs91(c,XM-d8,XM+d8,500,'#f08c00',rampeAs91(T,cQu,.5)); et(c,T,cQu,`quelle distance${NBSP}?`,528,610,72,VERT); } }
    else if(T>=rEn){ /* j'enlève le miroir : il se calme */
      ardoise(c); const u=douxAs91(rampeAs91(T,rEn,.9)); miroirCoteAs91(c,XM,200-260*u,520-260*u,1-u); poissonAs91(c,XM-D5,YP,SP,{g:1-u,T}); poissonAs91(c,XM+D5,YP,SP,{dir:-1,alpha:.4*(1-u),T});
      if(T>=rCa) et(c,T,rCa,'du calme',528,620,72,OK); }
    else if(T>=r){ /* 5 + 5 = 10 */
      ardoise(c); miroirCoteAs91(c,XM,214,520-80*douxAs91(rampeAs91(T,rDi-.6,.5))); /* le miroir raccourcit pour laisser la place aux 10 cm */ poissonAs91(c,XM-D5,YP,SP,{g:1,T}); poissonAs91(c,XM+D5,YP,SP,{dir:-1,g:1,alpha:.45,T});
      if(T>=rCi){ segmentRD(c,XM-D5,YP,XM-8,YP,{coul:CRAIE.jaune,lw:5,u:rampeAs91(T,rCi,.4)}); coteFA(c,XM-D5,YP,XM-34,YP,`5${NBSP}cm`,{dec:46,taille:44,vis:zoom(T,rCi,.35)}); }
      if(T>=rCi2){ segmentRD(c,XM+8,YP,XM+D5,YP,{coul:CRAIE.jaune,lw:5,u:rampeAs91(T,rCi2,.4)}); coteFA(c,XM+34,YP,XM+D5,YP,`5${NBSP}cm`,{dec:46,taille:44,vis:zoom(T,rCi2,.35)}); }
      if(T>=rDi){ doubleAs91(c,XM-D5,XM+D5,470,'#40c057',rampeAs91(T,rDi,.5)); coteFA(c,XM-D5,470,XM+D5,470,`10${NBSP}cm`,{dec:-46,taille:46,vis:zoom(T,rDi+.3,.35),coul:'#2b8a3e'}); }
      ligneTA(c,T,528,80,[['5',rCi,CRAIE.blanc],['+',rCi2,CRAIE.jaune],['5',rCi2,CRAIE.blanc],['=',rDi,CRAIE.jaune],[`10${NBSP}cm`,rDi,CRAIE.ok]],88,{maxW:800});
      piegeTA(c,T,'A',110,590,['jusqu’au miroir'],LA,rSa,rMi2,{taille:68,r:44,maxW:800}); piegeTA(c,T,'B',110,680,['s’il le touchait'],rZe-.2,rZe,rTo,{taille:68,r:44,maxW:800}); }
    else { /* la question, vue de côté */
      ardoise(c); miroirCoteAs91(c,XM,214,520); poissonAs91(c,XM-D5,YP,SP,{g:1,T}); poissonAs91(c,XM+D5,YP,SP,{dir:-1,g:1,alpha:.45,T});
      if(T>=tMq) et(c,T,tMq,'miroir',XM,176,44,BLEU);
      if(T>=tCi){ segmentRD(c,XM-D5,YP,XM-8,YP,{coul:CRAIE.jaune,lw:5,u:rampeAs91(T,tCi,.4)}); coteFA(c,XM-D5,YP,XM-34,YP,`5${NBSP}cm`,{dec:46,taille:44,vis:zoom(T,tCi,.35)}); }
      if(T>=tQu){ doubleAs91(c,XM-D5,XM+D5,560,'#f08c00',rampeAs91(T,tQu,.5)); }
      if(T>=tRv) et(c,T,tRv,'?',528,630,72,ORANGE);
      et(c,T,q+.2,'vu de côté',528,80,60,BLEU); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`À quelle distance croit-il voir son rival${NBSP}?`,tQu,tQu,mq('distance'),mq('croit-il'),mq('voir'),mq('son'),tRv)],pause:pauseQ,
    choix:[[`5${NBSP}cm`,'cinq',2],[`0${NBSP}cm`,'zéro'],[`10${NBSP}cm`,'dix']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`10${NBSP}cm`,rDi)],suite:[] };
  poserMiniature(outils,q+3.5,'Le poisson<br>et son reflet',ardoiseMini([['À quelle distance','#ffd43b'],[`voit-il son rival${' '}?`]],560,310));
  return { clips,FIN,titre:"Le poisson combattant",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
