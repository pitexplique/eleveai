/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 55 : « Le vol des oies » (micro algebre_motif), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-motif-short.json.
   Le V des oies : 3, 5, 7 ; + 2 à chaque étape → étape 4 : 9, étape 5 : 11 ; A 9, B 11, C 8 → B. Commentaire : étape 7.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al55).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl55(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl55(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une OIE SAUVAGE vue d'en dessous, qui vole vers le haut : (x, y) le centre, L = l'envergure ; k = son décalage de battement */
function oieAl55(c,T,x,y,L,{z=1,lueur=0,k=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const s=Math.min(1.08,z)*L/100; c.scale(s,s); c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(0,0,58,0,7); c.fill(); }
  const w=Math.sin(T*5+k)*9; c.fillStyle='#7a6a58'; c.strokeStyle='#343a40'; c.lineWidth=3;
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*8,-6); c.quadraticCurveTo(sg*30,-16+w,sg*50,-6+w); c.lineTo(sg*44,4+w*.6); c.quadraticCurveTo(sg*26,6,sg*8,12); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(sg*50,-6+w); c.lineTo(sg*44,4+w*.6); c.lineTo(sg*38,-2+w*.8); c.closePath(); c.fill(); c.fillStyle='#7a6a58'; }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,26,7,8,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#a8957f'; c.beginPath(); c.ellipse(0,6,11,22,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(0,-12); c.lineTo(0,-32); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-38,6,9,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-35,4.5,3,0,0,7); c.fill(); c.restore(); }
/* Le V des oies : n oies par aile, la première devant ; (x, y) = la première ; dx, dy = le pas ; tO = l'instant où elles paraissent ; neuf = halo des oies du bout */
function volAl55(c,T,x,y,n,dx,dy,L,{tO=-1e9,neuf=0,nNeuf=0}={}){ oieAl55(c,T,x,y,L,{z:zoom(T,tO,.25),k:0}); let i=1;
  for(let j=1;j<=n;j++) for(const sg of [-1,1]){ oieAl55(c,T,x+sg*j*dx,y+j*dy,L,{z:zoom(T,tO+i*.07,.25),k:j*.8+sg,lueur:j>n-nNeuf?neuf:0}); i++; } }
/* Le CIEL d'automne et l'étang (yE = le bord de l'eau) */
function cielAl55(c,T,yE,arbres=true){ const g=c.createLinearGradient(0,0,0,yE); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(-50,-50,1160,830);
  if(arbres){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,110,52,0,7); c.fill();
    for(const [x,r,col] of [[20,90,'#e8590c'],[120,70,'#f08c00'],[1000,80,'#d9480f']]){ c.fillStyle='#5c3d1e'; c.fillRect(x-10,yE-130,20,130); c.fillStyle=col; c.beginPath(); c.arc(x,yE-150,r,0,7); c.fill(); } }
  c.fillStyle='#4dabf7'; c.fillRect(-50,yE,1160,800); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let i=0;i<6;i++){ const x=(i*190+T*20)%1100-20, y=yE+30+(i%3)*30; c.beginPath(); c.moveTo(x,y); c.lineTo(x+70,y); c.stroke(); } }
/* La BARQUE de Ti Margo, sur l'eau à yE */
function barqueAl55(c,T,x,yE,s){ const b=Math.sin(T*1.6)*4; margoAl55(c,x,yE-26*s+b,s,{coiffe:'bonnet',teinte:'#e8590c'}); c.save(); c.translate(x,yE+b); c.scale(s,s);
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.moveTo(-150,-60); c.lineTo(150,-60); c.quadraticCurveTo(130,6,90,14); c.lineTo(-90,14); c.quadraticCurveTo(-130,6,-150,-60); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a9773f'; c.fillRect(-146,-60,292,12); c.restore(); }

FILMS['motif']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.48, '01-question':20.45, '01b-reponse':14.78, '02-commentaire':4.855, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['motif'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Les')-.08, tOies=m0('oies'), tV=m0('V');
  const tE1=mq('Étape'), t1=mq('un'), t3=mq('trois'), tE2=mq('Étape',2), t2=mq('deux'), t5=mq('cinq'), tE3=mq('Étape',3), t3b=mq('trois',2), t7=mq('sept'), tComb=mq('Combien'), tEq=mq("l'étape"), t5b=mq('cinq',2);
  const tUne=mr('Une'), tDeux=mr('deux'), tE4=mr('Étape'), t4=mr('quatre'), t9=mr('neuf'), tE5=mr('Étape',2), t5r=mr('cinq'), t11=mr('onze'), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tArr=mr("s'arrête"), tTot=mr('tôt'), tAj=mr("n'ajoute"), tOie=mr('oie',2);
  const tEc=mc("l'étape"), t7c=mc('sept');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : les oies passent au-dessus de l'étang */
      cielAl55(c,T,560); volAl55(c,T,640+Math.sin(T*.7)*10,240,3,78,52,92); barqueAl55(c,T,250,650,.85);
      if(T<tV) et(c,T,tOies,'oies sauvages',528,96,70,ROSE); else et(c,T,tV,'en forme de V',528,96,72,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); volAl55(c,T,528,170,5,60,46,74); et(c,T,com+.2,`étape 5${NBSP}: 11`,528,484,54,'#1b2a41');
      ligneTA(c,T,528,600,[['étape',tEc],['7',t7c],[':',t7c+.2],['?',t7c+.3,J]],130); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['étape',q],['5',q],[':',q],['11',q,OK]],130);
      piegeTA(c,T,'A',130,350,['étape 4 seulement'],LA,tArr,tTot+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['7 + 1'],LC,tAj,tOie+.3,{taille:92,r:44,maxW:800}); }
    else if(T>=tUne-.1){ /* une oie de plus de chaque côté */
      ardoise(c); const n=T>=t11-.3?5:T>=t9-.3?4:3; volAl55(c,T,528,170,n,66,50,82,{neuf:T>=tUne?1:0,nNeuf:T>=tUne?(n===3?0:1):0});
      if(T>=tUne&&n===3) for(const sg of [-1,1]) oieAl55(c,T,528+sg*4*66,370,82,{z:zoom(T,tUne+.3+(sg+1)*.2,.25),lueur:1});
      et(c,T,tDeux,'+ 2',528,340,66,ORANGE);
      ligneTA(c,T,528,545,[['étape',tE4],['4',t4],[':',t4+.15],['9',t9]],104); ligneTA(c,T,528,660,[['étape',tE5],['5',t5r],[':',t5r+.15],['11',t11,OK]],104); }
    else { /* le V dessiné : 3, 5, 7, ? */
      cielAl55(c,T,640,false); barqueAl55(c,T,900,708,.45);
      if(T>=tE1) volAl55(c,T,175,200,1,46,50,78,{tO:t3}); if(T>=tE2) volAl55(c,T,528,200,2,46,50,78,{tO:t5}); if(T>=tE3) volAl55(c,T,870,200,3,46,50,78,{tO:t7});
      ligneTA(c,T,175,425,[['étape',tE1,'#1b2a41'],['1',t1,'#1b2a41']],60); ligneTA(c,T,528,425,[['étape',tE2,'#1b2a41'],['2',t2,'#1b2a41']],60); ligneTA(c,T,870,425,[['étape',tE3,'#1b2a41'],['3',t3b,'#1b2a41']],60);
      ligneTA(c,T,175,505,[['3',t3,'#e67700'],['oies',t3+.15,'#1b2a41']],70); ligneTA(c,T,528,505,[['5',t5,'#e67700'],['oies',t5+.15,'#1b2a41']],70); ligneTA(c,T,870,505,[['7',t7,'#e67700'],['oies',t7+.15,'#1b2a41']],70);
      bandeauAl55(c,T,[['étape',tEq],['5',t5b],[':',t5b+.2],['?',t5b+.3,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`à l'étape 5${NBSP}?`,mq('à'),tEq,t5b)],pause:pauseQ,
    choix:[['9','neuf'],['11','onze'],['8','huit']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`11${NBSP}oies`,t11)],suite:[] };
  poserMiniature(outils,q-.3,'Le vol<br>en V',ardoiseMini([['3, 5, 7…','#ffd43b'],['étape 5 = ?']],560,310));
  return { clips,FIN,titre:"Le vol des oies",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
