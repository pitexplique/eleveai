/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 95 : « Le béluga et les bulles » (micro figure_cercle), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-cercle-short.json.
   Un grand bassin d'eau froide ; un béluga tout blanc (gros front rond, pas d'aileron) souffle un anneau de bulles ; Ti Margo (masque et tuba) passe au travers.
   Q : anneau de diamètre 60 cm dessiné à 440 px (rayon 220 px) → C (30 cm ; A 60 le diamètre, B 120 à l'envers). Commentaire : rayon 9 cm, diamètre ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Fi95).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi95(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* TI MARGO en plongée : masque (vitre bleutée, sangle orange) et tuba jaune */
function margoPlongeeFi95(c,x,yBas,s){ margoFi95(c,x,yBas,s,{}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#f76707'; c.lineWidth=9; c.beginPath(); c.moveTo(-16,-200); c.quadraticCurveTo(-30,-190,-22,-170); c.stroke();
  c.fillStyle='rgba(165,216,255,.5)'; c.strokeStyle='#f76707'; c.lineWidth=7; c.beginPath(); c.roundRect(-16,-218,78,44,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(-4,-210); c.lineTo(8,-182); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.moveTo(48,-152); c.quadraticCurveTo(84,-148,86,-180); c.lineTo(88,-282); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=9; c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.roundRect(78,-300,22,22,5); c.fill(); c.restore(); }
/* LE BÉLUGA, de profil, tête à droite : (x, y) le milieu du corps, s (longueur ≈ 460 × s) ; tout blanc, gros front rond (le melon), petit bec, sourire, nageoires courtes, pas d'aileron ; q = la queue qui bat */
function belugaFi95(c,x,y,s,{q=0,sens=1}={}){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.lineJoin='round'; c.lineCap='round'; const BL='#f1f3f5', GR='#adb5bd', TR='#868e96';
  c.save(); c.translate(-200,6); c.rotate(q*.25); c.fillStyle=BL; c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.moveTo(20,0); c.quadraticCurveTo(-30,-24,-84,-20); c.quadraticCurveTo(-58,-2,-84,14); c.quadraticCurveTo(-30,22,20,0); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle=BL; c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.moveTo(-190,4); c.quadraticCurveTo(-100,-80,60,-86); c.quadraticCurveTo(150,-120,210,-60); c.quadraticCurveTo(250,-20,236,14); c.quadraticCurveTo(250,30,226,40); c.quadraticCurveTo(120,90,-40,60); c.quadraticCurveTo(-140,40,-190,4); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=GR; c.lineWidth=3; c.beginPath(); c.moveTo(-60,-70); c.quadraticCurveTo(0,-82,60,-78); c.stroke();
  c.beginPath(); c.moveTo(150,24); c.quadraticCurveTo(196,44,232,22); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(166,-6,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(169,-9,2.6,0,7); c.fill();
  c.fillStyle='#e9ecef'; c.strokeStyle=TR; c.beginPath(); c.moveTo(80,44); c.quadraticCurveTo(70,100,30,112); c.quadraticCurveTo(40,70,46,48); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(173,181,189,.35)'; c.beginPath(); c.ellipse(178,-74,30,8,.3,0,7); c.fill(); c.restore(); }
/* UN ANNEAU DE BULLES : centre (x, y), rayon r ; z = apparition ; t = le temps (les bulles tremblent) */
function anneauFi95(c,x,y,r,{z=1,t=0,lueur=0}={}){ if(!(z>0)) return; const k=Math.min(1.06,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.lineWidth=40; c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); }
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=18; c.beginPath(); c.arc(0,0,r,0,7); c.stroke();
  const n=Math.round(r/7); for(let i=0;i<n;i++){ const a=i*2*Math.PI/n, d=Math.sin(i*2.3+t*3)*5, rr=6+((i*7)%5); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2.5; c.beginPath(); c.arc(Math.cos(a)*(r+d),Math.sin(a)*(r+d),rr,0,7); c.stroke(); }
  c.restore(); }
/* LE BASSIN d'eau froide : eau bleu-vert, reflets, blocs de glace en haut */
function bassinFi95(c,T,{sombre=false}={}){ c.fillStyle=sombre?'#0b4f6c':'#1098ad'; c.fillRect(-50,-50,1160,830); c.fillStyle='rgba(255,255,255,.07)';
  for(const x of [80,420,760]){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x+90,-50); c.lineTo(x+250,780); c.lineTo(x+110,780); c.closePath(); c.fill(); }
  if(!sombre){ c.fillStyle='#e7f5ff'; for(const [x,w] of [[-20,180],[200,120],[560,200],[860,220]]){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x+w,-50); c.lineTo(x+w-20,30+((x/20)%3)*10); c.lineTo(x+20,40); c.closePath(); c.fill(); }
    c.fillStyle='#c5f6fa'; c.fillRect(-50,690,1160,100); }
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; for(let i=0;i<5;i++){ const y=700-((T*50+i*140)%700); c.beginPath(); c.arc(80+i*210+Math.sin(T+i)*8,y,5+i%3*3,0,7); c.stroke(); } }
function bandFi95(c){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); }
/* Un segment tracé au fil de u */
function segFi95(c,A,B,{u=1,coul='#ffd43b',lw=10}={}){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...A); c.lineTo(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u); c.stroke(); c.restore(); }

FILMS['cercle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.51, '01-question':18.315, '01b-reponse':12.235, '02-commentaire':7.645, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['cercle'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Regarde')-.08, tBe=m0('béluga'), tSo=m0('souffle'), tAn=m0('anneaux'), tRo=m0('ronds'), tJo=m0('joue');
  const qAn=mq('anneau'), qDi=mq('diamètre'), qSo=mq('soixante'), qCo=mq('Combien');
  const rRa=mr('rayon'), rMo=mr('moitié'), rTr=mr('trente'), LA=lettreT('01b-reponse','A'), rDi2=mr('diamètre',2), rMu=mr('multiplie'), rDe=mr('deux'), rDv=mr('diviser');
  const cRa=mc('rayon'), cNe=mc('neuf'), cQu=mc('Quel');
  /* l'anneau : diamètre 60 cm = 440 px, rayon 30 cm = 220 px */
  const CX=528, CY=430, RA=220;
  const ligne=(c,T)=>ligneTA(c,T,528,81,[['60',rMo,J],['÷',rMo,J],['2',rMo,J],['=',rTr,J],[`30${NBSP}cm`,rTr,J]],88,{maxW:800});
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le béluga souffle un anneau, Ti Margo passe au travers */
      bassinFi95(c,T); const g=Math.max(0,T-tSo), ra=Math.min(130,30+g*60), xa=430-Math.max(0,T-tRo)*90;
      belugaFi95(c,770,470,.95,{q:Math.sin(T*2.2),sens:-1});
      if(T>=tSo) anneauFi95(c,xa,300,ra,{t:T});
      const xm=T>=tJo?Math.min(xa-20,120+(T-tJo)*260):120; margoPlongeeFi95(c,xm,T>=tJo?450:520,.75);
      if(T<tAn) et(c,T,tBe,'le béluga',800,640,62,BLEU); else if(T<tRo) et(c,T,tAn,'un anneau de bulles',700,640,58,ORANGE); else et(c,T,tRo,`bien rond${NBSP}!`,780,640,62,VERT,1); }
    else if(T>=com){ /* à toi : rayon 9 cm */
      bassinFi95(c,T,{sombre:true}); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      anneauFi95(c,600,360,150,{t:T}); segFi95(c,[600,360],[750,360],{coul:'#e03131',lw:10,u:(T-cRa)/.5}); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(600,360,9,0,7); c.fill();
      coteFA(c,600,360,750,360,`9${NBSP}cm`,{dec:40,taille:42,vis:z3(T,cNe)});
      et(c,T,cQu,`diamètre${NBSP}: ?`,600,600,70,ORANGE); margoPlongeeFi95(c,130,700,.62); }
    else if(T>=LA-.12){ /* les deux pièges */
      bassinFi95(c,T,{sombre:true}); bandFi95(c); ligne(c,T);
      anneauFi95(c,850,380,100,{t:T}); segFi95(c,[750,380],[950,380],{coul:'rgba(255,212,59,.5)',lw:6}); segFi95(c,[850,380],[950,380],{coul:'#e03131',lw:9}); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(850,380,8,0,7); c.fill();
      coteFA(c,850,380,950,380,`30${NBSP}cm`,{dec:-138,taille:40});
      piegeTA(c,T,'A',110,300,['ça, c’est','le diamètre'],(rDi2)-.5,rDi2,rDi2+.6,{taille:80,r:44,maxW:560});
      piegeTA(c,T,'B',110,510,['60 × 2 :','à l’envers'],(rMu)-.5,rMu,rDv+.3,{taille:80,r:44,maxW:560});
      belugaFi95(c,850,660,.42,{q:Math.sin(T*2.2),sens:-1}); }
    else if(T>=r){ /* le rayon, c'est la moitié du diamètre : 30 cm */
      bassinFi95(c,T,{sombre:true}); anneauFi95(c,CX,CY,RA,{t:T});
      segFi95(c,[CX-RA,CY],[CX+RA,CY],{coul:'rgba(255,212,59,.5)',lw:8}); segFi95(c,[CX,CY],[CX+RA,CY],{coul:'#e03131',lw:12,u:(T-rRa)/.5});
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(CX,CY,10,0,7); c.fill();
      coteFA(c,CX-RA,CY,CX+RA,CY,`60${NBSP}cm`,{dec:-46,taille:48}); coteFA(c,CX,CY,CX+RA,CY,`30${NBSP}cm`,{dec:40,taille:46,vis:z3(T,rTr),lueur:T>=rTr&&T<rTr+.8?1:0});
      if(T>=rMo){ bandFi95(c); ligne(c,T); } }
    else { /* l'anneau : un diamètre de 60 cm ; le rayon ? */
      bassinFi95(c,T,{sombre:true}); anneauFi95(c,CX,CY,RA,{t:T,z:z3(T,qAn)});
      segFi95(c,[CX-RA,CY],[CX+RA,CY],{coul:'#ffd43b',lw:10,u:(T-qDi)/.6}); if(T>=qDi){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(CX,CY,10,0,7); c.fill(); }
      coteFA(c,CX-RA,CY,CX+RA,CY,`60${NBSP}cm`,{dec:46,taille:52,vis:z3(T,qSo)});
      if(T>=qCo){ bandFi95(c); ecrire(c,`rayon${NBSP}: ?`,528,81,80,ORANGE); }
      margoPlongeeFi95(c,120,712,.5); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Combien mesure son rayon${NBSP}?`,qCo,mq('mesure'),mq('son'),mq('rayon'))],pause:pauseQ,
    choix:[[`60${NBSP}cm`,'soixante',2],[`120${NBSP}cm`,'cent'],[`30${NBSP}cm`,'trente']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`la moitié${NBSP}: 30${NBSP}cm`,mr('la'),rMo,rTr)],suite:[] };
  poserMiniature(outils,q+5,'Le béluga<br>et les bulles',ardoiseMini([['diamètre : 60 cm','#ffd43b'],['rayon ?']],560,310));
  return { clips,FIN,titre:"Le béluga et les bulles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
