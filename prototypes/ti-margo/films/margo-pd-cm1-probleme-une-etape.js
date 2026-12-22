/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 60 : « Les renards » (micro probleme_une_etape), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-probleme-une-etape-short.json.
   Chaque nuit, la renarde attrape 9 souris ; en 14 nuits ? A 96, B 23, C 126 → C (9 × 10 = 90 ; 9 × 4 = 36 ; 90 + 36 = 126). Commentaire : 150 m, déjà 65 m : ?.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Pd60).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd60(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd60(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const ARDPd60='#1f3b2c';
/* Un RENARD roux, de profil, debout : (x, yBas) le sol, s ; sens = 1 tête à droite ; proie = une souris dans la gueule ; saut = hauteur du bond. Longueur ≈ 405 × s (queue comprise), hauteur ≈ 255 × s */
function renardPd60(c,x,yBas,s,{sens=1,proie=false,saut=0,queue=0}={}){ c.save(); c.translate(x,yBas-saut); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const R='#e8590c', RF='#a63c06', BC='#fff4e6', N='#2b1d14';
  const patte=(a,clair)=>{ c.fillStyle=clair?R:RF; c.beginPath(); c.moveTo(a-4,-112); c.quadraticCurveTo(a+12,-80,a+16,-52); c.lineTo(a+18,-6); c.lineTo(a+2,-6); c.lineTo(a-2,-52); c.quadraticCurveTo(a-8,-80,a-14,-108); c.closePath(); c.fill(); c.fillStyle=N; c.beginPath(); c.moveTo(a-1,-50); c.lineTo(a+17,-50); c.lineTo(a+18,-6); c.lineTo(a+2,-6); c.closePath(); c.fill(); c.beginPath(); c.ellipse(a+14,-4,14,6,0,0,7); c.fill(); };
  for(const a of [-60,66]) patte(a,false);
  c.save(); c.translate(-80,-112); c.rotate(queue); c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.moveTo(0,-10); c.quadraticCurveTo(-100,-46,-132,30); c.quadraticCurveTo(-120,62,-88,52); c.quadraticCurveTo(-46,24,0,22); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=BC; c.beginPath(); c.ellipse(-118,44,22,17,.6,0,7); c.fill(); c.restore();
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.ellipse(0,-118,98,42,0,0,7); c.fill(); c.stroke(); c.fillStyle=BC; c.beginPath(); c.ellipse(16,-88,58,12,0,0,7); c.fill();
  for(const a of [-44,82]) patte(a,true);
  c.fillStyle=R; c.beginPath(); c.moveTo(56,-150); c.lineTo(108,-200); c.lineTo(134,-156); c.lineTo(96,-96); c.closePath(); c.fill(); c.fillStyle=BC; c.beginPath(); c.moveTo(100,-156); c.lineTo(130,-156); c.lineTo(100,-100); c.closePath(); c.fill();
  c.fillStyle=R; c.strokeStyle=RF; for(const [a,b,d] of [[96,-206,122],[120,-208,146]]){ c.beginPath(); c.moveTo(a,b); c.lineTo((a+d)/2-4,-254); c.lineTo(d,b+4); c.closePath(); c.fill(); c.stroke(); c.fillStyle=N; c.beginPath(); c.moveTo((a+d)/2-10,-238); c.lineTo((a+d)/2-4,-254); c.lineTo((a+d)/2+2,-238); c.closePath(); c.fill(); c.fillStyle=R; }
  c.beginPath(); c.ellipse(118,-186,38,30,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(140,-202); c.lineTo(192,-182); c.lineTo(140,-166); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=BC; c.beginPath(); c.moveTo(138,-178); c.lineTo(186,-178); c.lineTo(140,-166); c.closePath(); c.fill(); c.beginPath(); c.ellipse(116,-168,22,10,0,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.arc(190,-182,6.5,0,7); c.fill(); c.beginPath(); c.ellipse(130,-194,7,5,-.3,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(132,-196,1.8,0,7); c.fill();
  if(proie) sourisPd60(c,186,-150,.75,1,true);
  c.restore(); }
/* Une SOURIS grise, de profil : (x, y) le centre, s ; pendue = tête en haut, dans la gueule du renard. Longueur ≈ 110 × s */
function sourisPd60(c,x,y,s,z=1,pendue=false){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(s*Math.min(1.08,z),s*Math.min(1.08,z)); if(pendue) c.rotate(-1.5); c.lineCap='round';
  c.strokeStyle='#e599a8'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,4); c.quadraticCurveTo(-52,-14,-60,12); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.ellipse(-2,0,28,18,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(18,-12); c.quadraticCurveTo(46,-4,50,6); c.quadraticCurveTo(30,14,16,12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(20,-16,10,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(34,-3,3,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.arc(50,6,3.2,0,7); c.fill(); c.restore(); }
/* Un CROISSANT DE LUNE sur l'ardoise : (x, y), r */
function lunePd60(c,x,y,r,z=1,coul='#ffe066'){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle=ARDPd60; c.beginPath(); c.arc(x+r*.45,y-r*.25,r*.82,0,7); c.fill(); c.restore(); }
/* Le TALUS FLEURI au soleil couchant, le terrier creusé dedans (l'accroche) */
function talusPd60(c,T){ c.fillStyle='#ffb25b'; c.fillRect(-50,-50,1160,830); c.fillStyle='#ffd08a'; c.fillRect(-50,200,1160,200); c.fillStyle='rgba(255,236,153,.45)'; c.beginPath(); c.arc(840,250,100,0,7); c.fill(); c.fillStyle='#ff922b'; c.beginPath(); c.arc(840,250,64,0,7); c.fill(); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(828,238,44,0,7); c.fill();
  c.fillStyle='#b07b9e'; c.beginPath(); c.moveTo(-50,400); c.quadraticCurveTo(250,300,520,380); c.quadraticCurveTo(800,320,1110,390); c.lineTo(1110,500); c.lineTo(-50,500); c.closePath(); c.fill();
  c.fillStyle='#5c940d'; c.beginPath(); c.moveTo(-50,470); c.quadraticCurveTo(400,380,1110,450); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill();
  c.fillStyle='#8a5a35'; c.beginPath(); c.ellipse(620,560,96,64,0,Math.PI,0); c.lineTo(716,580); c.lineTo(524,580); c.closePath(); c.fill(); c.fillStyle='#2b1d14'; c.beginPath(); c.ellipse(620,566,70,48,0,Math.PI,0); c.lineTo(690,580); c.lineTo(550,580); c.closePath(); c.fill();
  c.fillStyle='#74b816'; c.fillRect(-50,580,1160,200); c.fillStyle='#66a80f'; for(let x=-40;x<1100;x+=34){ c.beginPath(); c.moveTo(x,600); c.lineTo(x+8,580); c.lineTo(x+16,600); c.closePath(); c.fill(); }
  for(const [a,b,co] of [[40,520,'#f783ac'],[120,640,'#fff'],[260,500,'#ffd43b'],[420,470,'#f783ac'],[760,480,'#fff'],[900,690,'#ffd43b'],[60,690,'#f783ac'],[480,700,'#fff'],[1010,520,'#f783ac'],[330,470,'#fff'],[820,640,'#f783ac']]){ c.fillStyle='#2b8a3e'; c.fillRect(a-1.5,b,3,16); c.fillStyle=co; for(let k=0;k<5;k++){ c.beginPath(); c.arc(a+Math.cos(k*1.26)*7,b+Math.sin(k*1.26)*7,5,0,7); c.fill(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(a,b,4,0,7); c.fill(); } }
/* Le TRONC derrière lequel Ti Margo se cache : de x0 à x1 */
function troncPd60(c,x0,x1){ c.save(); c.fillStyle='#6b4423'; c.beginPath(); c.moveTo(x0-12,700); c.lineTo(x0+6,-40); c.lineTo(x1-6,-40); c.lineTo(x1+12,700); c.closePath(); c.fill(); c.strokeStyle='#4a2e16'; c.lineWidth=4; for(const k of [.3,.55,.8]){ c.beginPath(); c.moveTo(x0+(x1-x0)*k,40); c.lineTo(x0+(x1-x0)*k+6,660); c.stroke(); } c.restore(); }
/* L'herbe en bas de l'ardoise, de x0 à x1, le haut à y */
function herbePd60(c,x0,x1,y){ c.save(); c.fillStyle='#69b34c'; c.beginPath(); c.roundRect(x0,y,x1-x0,20,10); c.fill(); c.restore(); }
/* Une ACCOLADE horizontale de x0 à x1 à la hauteur y, ouverte vers le bas (bas = true : vers le haut) */
function accoladePd60(c,x0,x1,y,coul,bas=false,u=1){ if(u<=0) return; const d=bas?-1:1, m=(x0+x1)/2; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y+d*18); c.quadraticCurveTo(x0,y,x0+20,y); c.lineTo(m-20,y); c.quadraticCurveTo(m,y,m,y-d*16); c.quadraticCurveTo(m,y,m+20,y); c.lineTo(x1-20,y); c.quadraticCurveTo(x1,y,x1,y+d*18); c.stroke(); c.restore(); }

FILMS['probleme-une-etape']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.78, '01-question':16.04, '01b-reponse':14.93, '02-commentaire':11.665, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-une-etape'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Chut')-.08, tCh=m0('Chut'), tRe=m0('renarde'), tAp=m0('apporte'), tRx=m0('renardeaux');
  const tNu=mq('nuit'), tAt=mq('attrape'), t9=mq('neuf'), tSo=mq('souris'), tCo=mq('Combien'), t14=mq('quatorze'), tNs=mq('nuits');
  const r9=mr('Neuf'), rF=mr('fois'), r10=mr('dix'), r90=mr('quatre-vingt-dix'), r9b=mr('Neuf',2), rFb=mr('fois',2), r4=mr('quatre'), r36=mr('trente-six'), r126=mr('Cent'), rSo=mr('souris'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rOu=mr('oublie'), rRe=mr('retenue'), rAd=mr('additionne'), rNu=mr('nuits');
  const cTe=mc('terrier'), c150=mc('cent'), c65=mc('soixante-cinq'), cCo=mc('Combien');
  const XL=[0,1,2,3,4,5,6,7,8,9].map(i=>60+i*48), XL4=[0,1,2,3].map(i=>660+i*48);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le talus, la renarde et ses renardeaux, Ti Margo cachée derrière un tronc */
      talusPd60(c,T);
      for(const [x,y,s,sens,ph] of [[505,652,.6,-1,0],[765,712,.6,1,1.7]]) renardPd60(c,x,y,s,{sens,saut:Math.max(0,Math.sin(T*4.2+ph))*34,queue:Math.sin(T*5+ph)*.15});
      renardPd60(c,205,640,.9,{proie:T>=tAp,queue:Math.sin(T*2)*.08});
      c.save(); c.translate(990,0); c.scale(-1,1); margoPd60(c,0,690,1.1,{}); c.restore(); troncPd60(c,1005,1075);
      et(c,T,tCh,'chut…',640,80,66,ROSE); et(c,T,tRe,'une renarde',250,196,62,ORANGE); et(c,T,tRx,'ses renardeaux',520,330,60,VERT); }
    else if(T>=com){ /* à toi : le terrier à 150 m, déjà 65 m */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      const x0=110, x1=950, xk=x0+(x1-x0)*65/150, y=500;
      c.save(); c.strokeStyle='#d9b98a'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.restore();
      if(T>=cTe){ c.fillStyle='#8a5a35'; c.beginPath(); c.ellipse(x1+12,y,74,62,0,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#120b07'; c.beginPath(); c.ellipse(x1+12,y,44,38,0,Math.PI,0); c.closePath(); c.fill(); et(c,T,cTe,'le terrier',x1-50,200,52,VERT); }
      if(T>=c150){ accoladePd60(c,x0,x1+12,345,'#ffd43b',false,(T-c150)/.3); ecrire(c,`150${NBSP}m`,(x0+x1)/2,282,84*Math.min(1.08,zoom(T,c150,.35)),'#ffd43b'); }
      if(T>=c65){ c.save(); c.strokeStyle='#ff8787'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+(xk-x0)*Math.min(1,(T-c65)/.6),y); c.stroke(); c.restore();
        accoladePd60(c,x0,xk,560,'#ff8787',true,(T-c65)/.3); ecrire(c,`déjà 65${NBSP}m`,(x0+xk)/2,620,72*Math.min(1.08,zoom(T,c65,.35)),'#ff8787'); }
      if(T>=cCo){ accoladePd60(c,xk,x1+12,560,'#74c0fc',true,(T-cCo)/.3); ecrire(c,'?',(xk+x1)/2,628,110*Math.min(1.08,zoom(T,cCo,.35)),'#ffd43b'); }
      renardPd60(c,T>=c65?x0+(xk-x0)*Math.min(1,(T-c65)/.6):x0,y-6,.42,{queue:Math.sin(T*3)*.1}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['9 × 14',q],['=',q],['126',q,OK]],130);
      piegeTA(c,T,'A',130,350,['96 ?',`retenue oubliée${NBSP}!`],LA,rOu,rRe+.3,{taille:82,r:44,maxW:800}); piegeTA(c,T,'B',130,565,['9 + 14 = 23',`souris + nuits${NBSP}!`],LB,rAd,rNu+.3,{taille:82,r:44,maxW:800}); }
    else if(T>=r-.1){ /* 14 nuits = 10 nuits + 4 nuits */
      ardoise(c); for(const x of XL) lunePd60(c,x,86,21); for(const x of XL4) lunePd60(c,x,86,21);
      if(T>=r10){ accoladePd60(c,XL[0]-28,XL[9]+28,140,'#ffd43b',true,(T-r10)/.3); }
      if(T>=r4){ accoladePd60(c,XL4[0]-28,XL4[3]+28,140,'#ffa94d',true,(T-r4)/.3); }
      ligneTA(c,T,528,245,[['9',r9],['×',rF,J],['10',r10,'#ffd43b'],['=',r90-.05],['90',r90]],100); ligneTA(c,T,528,365,[['9',r9b],['×',rFb,J],['4',r4,'#ffa94d'],['=',r36-.05],['36',r36]],100);
      ligneTA(c,T,528,505,[['90',r126-.3],['+',r126-.3,J],['36',r126-.3],['=',r126-.05],['126',r126,OK]],120);
      et(c,T,rSo,'126 souris',528,640,72,VERT,1); }
    else { /* chaque nuit, 9 souris ; 14 nuits ? */
      ardoise(c); herbePd60(c,20,420,690); renardPd60(c,230,692,.78,{queue:Math.sin(T*2)*.08});
      if(T>=tNu) lunePd60(c,520,240,40,zoom(T,tNu,.3));
      for(let i=0;i<9;i++){ const t=t9+i*.08; if(T>=t9) sourisPd60(c,660+(i%3)*135,200+Math.floor(i/3)*82,1,zoom(T,t,.25)); }
      if(T>=t14) for(let i=0;i<14;i++){ const t=t14+i*.04; if(T>=t) lunePd60(c,520+(i%7)*78,430+Math.floor(i/7)*86,28,zoom(T,t,.25)); }
      et(c,T,tNs,'14 nuits',750,640,62,BLEU);
      bandeauPd60(c,T,[[`chaque nuit${NBSP}:`,tNu,'#74c0fc'],['9 souris',t9]],88); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tCo),ph(`en 14 nuits${NBSP}?`,mq('en'),t14,tNs)],pause:pauseQ,
    choix:[['96','quatre-vingt-seize'],['23','vingt-trois'],['126','cent']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('126 souris',r126,rSo)],suite:[] };
  poserMiniature(outils,q-.3,'Combien<br>de souris ?',ardoiseMini([['chaque nuit','#ffd43b'],['9 souris'],[`14 nuits${NBSP}: ?`]],560,310));
  return { clips,FIN,titre:"Les renards",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
