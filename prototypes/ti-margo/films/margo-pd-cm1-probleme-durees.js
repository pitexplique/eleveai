/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 67 : « La sieste du lion » (micro duree_probleme), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-probleme-durees-short.json.
   13 h 30 → 17 h 15 : la LIGNE DU TEMPS passe par les heures pile : 30 min (→ 14 h 00) + 3 h (→ 17 h 00) + 15 min = 3 h 45 min → A (B 4 h 45 min, C 4 h 15 min).
   Commentaire : 11 h 50 → 12 h 30 (sans réponse ni indice). Ceinture blanche. Dessins propres à l'épisode (suffixe Pd67). Ligne du temps schématique : l'heure longue est la plus longue.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd67(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd67(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const NBPd67=' ';
const HPd67=(h,m=0)=>`${h}${NBPd67}h${NBPd67}${String(m).padStart(2,'0')}`, MINPd67=m=>`${m}${NBPd67}min`, HMPd67=(h,m)=>`${h}${NBPd67}h${NBPd67}${m}${NBPd67}min`;
/* Panneau clair où l'on trace la ligne du temps : coin (x, y), w, h */
function fichePd67(c,x,y,w,h){ c.save(); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x+7,y+8,w,h,18); c.fill(); c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.stroke(); c.restore(); }
/* Un BOND sur la ligne du temps (hauteur y) : arc de a vers b qui se trace de t0 à t1 ; txt écrit au-dessus à tTxt */
function bondPd67(c,T,y,a,b,t0,t1,txt,tTxt,coul,taille=46){ const u=entreE(T,t0,t1); if(u<=0) return; const cx=(a+b)/2, rx=Math.abs(b-a)/2, ry=Math.min(110,rx*.55);
  c.save(); c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); if(a<b) c.ellipse(cx,y-10,rx,ry,0,Math.PI,Math.PI+Math.PI*u); else c.ellipse(cx,y-10,rx,ry,0,2*Math.PI,2*Math.PI-Math.PI*u,true); c.stroke();
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(b,y-4); c.lineTo(b-14,y-30); c.lineTo(b+14,y-30); c.closePath(); c.fill(); }
  if(txt&&T>=tTxt) ecrire(c,txt,cx,y-10-ry-12-taille*.5,taille*Math.min(1.08,zoom(T,tTxt,.35)),coul); c.restore(); }
/* La SAVANE en pleine chaleur : ciel orangé, gros soleil, collines, herbe sèche ; l'air qui ondule */
function savanePd67(c,T){ const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#ffc078'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(-60,-60,1180,860);
  c.fillStyle='rgba(255,224,102,.35)'; c.beginPath(); c.arc(930,120,105,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(930,120,66,0,7); c.fill();
  c.fillStyle='#e8b26a'; c.beginPath(); c.moveTo(-60,520); c.quadraticCurveTo(200,430,430,500); c.quadraticCurveTo(700,420,1120,505); c.lineTo(1120,560); c.lineTo(-60,560); c.closePath(); c.fill();
  c.fillStyle='#e9c46a'; c.fillRect(-60,540,1180,260); c.strokeStyle='#c9a227'; c.lineWidth=4; c.lineCap='round';
  for(let i=0;i<26;i++){ const x=(i*97)%1100-20, y=575+(i*53)%130; c.beginPath(); c.moveTo(x,y); c.lineTo(x-8,y-22); c.moveTo(x,y); c.lineTo(x+2,y-26); c.moveTo(x,y); c.lineTo(x+10,y-20); c.stroke(); }
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4; for(const [x,y] of [[160,330],[420,300],[760,350]]){ c.beginPath(); for(let k=0;k<=40;k++){ const xx=x+k*4, yy=y+Math.sin(k*.5+T*3)*6; k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } }
/* L'ACACIA : tronc en (x, yBas), s ; parasol plat */
function acaciaPd67(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#6b4423'; c.lineCap='round'; c.lineWidth=26; c.beginPath(); c.moveTo(0,0); c.lineTo(18,-160); c.stroke(); c.lineWidth=16;
  c.beginPath(); c.moveTo(18,-160); c.lineTo(-90,-250); c.moveTo(18,-160); c.lineTo(130,-255); c.moveTo(18,-160); c.lineTo(22,-270); c.stroke();
  for(const [a,b,rx,ry,col] of [[-70,-272,150,34,'#5c940d'],[110,-278,150,34,'#5c940d'],[20,-300,200,38,'#74b816'],[-130,-262,80,24,'#74b816'],[170,-266,90,24,'#74b816']]){ c.fillStyle=col; c.beginPath(); c.ellipse(a,b,rx,ry,0,0,7); c.fill(); } c.restore(); }
/* Le LION qui dort SUR LE DOS, les pattes en l'air : (x, yBas), s (largeur ≈ 560 s, hauteur ≈ 230 s) ; la tête à droite, les yeux fermés */
function lionPd67(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const P='#e0a85a', PF='#8a5a2b', V='#f3d29b', ph=Math.sin(T*1.6)*3;
  c.strokeStyle='#d4943f'; c.lineWidth=14; c.beginPath(); c.moveTo(-148,-40); c.quadraticCurveTo(-220,-6,-256,-24); c.stroke(); c.fillStyle='#7a4a1e'; c.beginPath(); c.ellipse(-264,-28,17,12,-.4,0,7); c.fill();
  const patte=(x0,y0,kx,ky,x1,y1,coul)=>{ c.strokeStyle=coul; c.lineWidth=40; c.beginPath(); c.moveTo(x0,y0); c.lineTo(kx,ky); c.stroke(); c.lineWidth=30; c.beginPath(); c.moveTo(kx,ky); c.lineTo(x1,y1); c.stroke(); c.fillStyle=V; c.strokeStyle=PF; c.lineWidth=3; c.beginPath(); c.ellipse(x1,y1-6,22,16,0,0,7); c.fill(); c.stroke(); c.beginPath(); for(const d of [-8,0,8]){ c.moveTo(x1+d,y1-20); c.lineTo(x1+d,y1-12); } c.stroke(); };
  patte(-100,-92,-150,-140,-126,-196+ph,'#c98a3e'); patte(70,-104,96,-160,66,-206+ph,'#c98a3e');
  c.fillStyle=P; c.strokeStyle=PF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-62,156,62+ph*.6,0,0,7); c.fill(); c.stroke();
  c.fillStyle=V; c.beginPath(); c.ellipse(-6,-92-ph*.4,108,24,0,0,7); c.fill();
  patte(-60,-100,-100,-150,-62,-200+ph,P); patte(110,-96,140,-140,124,-190+ph,P);
  c.save(); c.translate(196,-74); c.fillStyle='#a0522d'; c.strokeStyle='#6b3a16'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=28;i++){ const a=i/28*2*Math.PI, R=i%2?86:70; i?c.lineTo(Math.cos(a)*R,Math.sin(a)*R):c.moveTo(R,0); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e9b872'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*36,-44,15,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#e9b872'; c.beginPath(); c.arc(0,0,54,0,7); c.fill(); c.stroke(); c.fillStyle=V; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*13,16,17,14,0,0,7); c.fill(); }
  c.fillStyle='#5c3317'; c.beginPath(); c.moveTo(-11,2); c.lineTo(11,2); c.lineTo(0,14); c.closePath(); c.fill(); c.strokeStyle='#3b2314'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*20,-14,10,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.lineWidth=3; c.beginPath(); c.moveTo(0,14); c.lineTo(0,22); c.quadraticCurveTo(-8,30,-16,24); c.moveTo(0,22); c.quadraticCurveTo(8,30,16,24); c.stroke(); c.restore(); c.restore(); }
/* Des « Z » qui montent et s'effacent au-dessus de (x, y) */
function zzzPd67(c,T,x,y,k,coul){ c.save(); for(let i=0;i<3;i++){ const ph=(T*.45+i/3)%1; c.globalAlpha=Math.min(1,(1-ph)*1.6); ecrire(c,'Z',x+ph*70*k,y-ph*130*k,(28+ph*34)*k,coul); } c.restore(); }

FILMS['probleme-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.18, '01-question':19.345, '01b-reponse':15.08, '02-commentaire':7.44, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-durees'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const H=HPd67, MIN=MINPd67, HM=HMPd67, FON='#212529';
  const finTitre=m0('Le')-.08, tLi=m0('lion'), tDo=m0('dormeur'), tRe=m0('repose'), tJo=m0('journée');
  const q13=mq('treize'), qRe=mq('réveille'), q17=mq('dix-sept'), qCo=mq('Combien');
  const r30=mr('Trente'), rJu=mr("jusqu'à"), r14=mr('quatorze'), r3=mr('trois'), r17=mr('dix-sept'), rEnc=mr('encore'), r15=mr('quinze'), r3b=mr('trois',2), r45=mr('quarante-cinq'),
    LB=lettreT('01b-reponse','B'), rCo=mr('compte'), rTr=mr('trop'), LC=lettreT('01b-reponse','C'), rSo=mr('soustrait'), rEnv=mr("l'envers");
  const cOnze=mc('onze'), cA=mc('à',2), cDouze=mc('douze'), c30=mc('trente');
  const zz=(T,t)=>zoom(T,t,.4);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la savane, le lion sur le dos, Ti Margo bâille */
      savanePd67(c,T); acaciaPd67(c,640,600,1.05); lionPd67(c,640,668,1.12,T); zzzPd67(c,T,860,450,1,'#1c7ed6');
      margoPd67(c,150,700,1.05,{coiffe:'chapeau'}); { const o=.55+.45*Math.sin(T*1.3); c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(150+38*1.05,700-158*1.05,13*o+3,17*o+3,0,0,7); c.fill(); }
      if(T<tDo) et(c,T,tLi,'le lion',528,72,70,ORANGE); else if(T<tRe) et(c,T,tDo,'un grand dormeur',528,72,66,BLEU); else if(T<tJo) et(c,T,tRe,'il se repose',528,72,66,VERT); else et(c,T,tJo,`toute la journée${NBSP}!`,528,72,66,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,220,[[H(11,50),cOnze],['→',cA,J],[H(12,30),cDouze]],104,{maxW:940});
      et(c,T,c30+.35,`durée${NBSP}: ?`,528,360,66,ROSE,1);
      lionPd67(c,500,690,.85,T); zzzPd67(c,T,700,540,.9,'#f8f9fa'); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['durée',r],['=',r],[HM(3,45),r,OK]],110,{maxW:960});
      piegeTA(c,T,'B',100,330,[`${HM(4,45)}${NBSP}:`,'une heure en trop'],LB,rCo,rTr+.3,{taille:80,r:44,maxW:800});
      piegeTA(c,T,'C',100,560,['17 − 13, et 30 − 15',`minutes à l’envers${NBSP}!`],LC,rSo,rEnv+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r+.5){ /* la ligne du temps passe par 14 h 00 et 17 h 00 */
      ardoise(c); bandeauPd67(c,T,[[H(13,30),r],['→',r,J],[H(17,15),r]],96);
      fichePd67(c,12,168,1034,318); const y=380, M=[{x:105,txt:H(13,30)},{x:962,txt:H(17,15)}];
      M.push({x:320,txt:T>=r14?H(14):' ',z:T>=r30?1:0,lueur:T>=r14?1:0}); M.push({x:760,txt:T>=r17?H(17):' ',z:T>=r3?1:0,lueur:T>=r17?1:0});
      friseDO(c,40,1010,y,{taille:46,marques:M});
      bondPd67(c,T,y,105,320,r30,r14+.2,'+'+NBSP+MIN(30),r30,'#e8590c'); bondPd67(c,T,y,320,760,r3,r17+.2,'+'+NBSP+'3'+NBSP+'h',r3,'#1c7ed6'); bondPd67(c,T,y,760,962,rEnc,r15+.3,'+'+NBSP+MIN(15),r15,'#e8590c');
      ligneTA(c,T,528,610,[['=',r3b],['3'+NBSP+'h'+NBSP,r3b,OK],['45'+NBSP+'min',r45,OK]],120,{maxW:940}); }
    else { /* la question : le lion dort sous l'acacia */
      savanePd67(c,T); acaciaPd67(c,600,600,.95); lionPd67(c,560,668,1.15,T); zzzPd67(c,T,790,440,1,'#1c7ed6');
      bandeauPd67(c,T,[[H(13,30),q13],['→',qRe,J],[H(17,15),q17]],96);
      et(c,T,qCo,`durée${NBSP}: ?`,528,205,66,ROSE,1); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de temps',qCo,mq('de'),mq('temps')),ph(`dure sa sieste${NBSP}?`,mq('dure'),mq('sa'),mq('sieste'))],pause:pauseQ,
    choix:[[HMPd67(3,45),'quarante-cinq'],[HMPd67(4,45),'quarante-cinq',2],[HMPd67(4,15),'quinze',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`durée${NBSP}: ${HMPd67(3,45)}`,r45)],suite:[] };
  poserMiniature(outils,q-.3,'La sieste<br>du lion',ardoiseMini([[`${HPd67(13,30)} → ${HPd67(17,15)}`,'#ffd43b'],[`durée${NBSP}: ?`]],560,310));
  return { clips,FIN,titre:"La sieste du lion",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
