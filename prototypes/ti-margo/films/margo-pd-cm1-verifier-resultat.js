/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 63 : « La baleine bleue » (micro probleme_verifier), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-verifier-resultat-short.json.
   La maman 28 m, le bébé 7 m : de combien plus longue ? A 35 m, B 21 m, C 196 m → B (28 − 7 = 21 ; 21 + 7 = 28). Commentaire : 5 baleines de 29 m bout à bout, environ ?
   Les deux baleines sont dessinées À L'ÉCHELLE (même nombre de pixels par mètre). « Et C » est un seul mot horodaté : instant lu avec motX. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd63).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd63(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd63(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une BALEINE BLEUE de profil, tête à droite : (cx, cy) le milieu, L = la longueur du museau à la queue (≈ 1,06 L avec la nageoire) ; la nageoire caudale va jusqu'à cx − 0,56 L, le museau à cx + 0,5 L ; hauteur ≈ 0,24 L */
function baleinePd63(c,cx,cy,L,{ondule=0}={}){ c.save(); c.translate(cx,cy); c.scale(L,L); c.lineJoin='round'; const B='#4a6fa5', BF='#2c4a75', V='#c5d6ea';
  const corps=()=>{ c.beginPath(); c.moveTo(.5,0); c.bezierCurveTo(.48,-.11,.2,-.13,-.05,-.1); c.quadraticCurveTo(-.3,-.07,-.42,-.025); c.lineTo(-.46,-.012); c.lineTo(-.46,.012); c.lineTo(-.42,.028); c.quadraticCurveTo(-.2,.1,.05,.11); c.bezierCurveTo(.3,.12,.48,.08,.5,0); c.closePath(); };
  c.save(); c.translate(-.46,0); c.rotate(ondule); c.fillStyle=B; c.strokeStyle=BF; c.lineWidth=.004; c.beginPath(); c.moveTo(0,-.012); c.quadraticCurveTo(-.05,-.03,-.1,-.1); c.quadraticCurveTo(-.08,-.03,-.06,0); c.quadraticCurveTo(-.08,.03,-.1,.1); c.quadraticCurveTo(-.05,.03,0,.012); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle=B; c.strokeStyle=BF; c.lineWidth=.004; corps(); c.fill(); c.stroke();
  c.save(); corps(); c.clip(); c.fillStyle=V; c.beginPath(); c.moveTo(.5,.005); c.quadraticCurveTo(.2,.06,-.2,.07); c.lineTo(-.2,.2); c.lineTo(.6,.2); c.closePath(); c.fill(); c.strokeStyle='#8aa6c8'; c.lineWidth=.003; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(.46-k*.005,.02+k*.014); c.quadraticCurveTo(.2,.06+k*.012,-.05,.08+k*.008); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.18)'; for(const [a,b,r] of [[.1,-.07,.012],[-.1,-.06,.01],[.25,-.08,.009],[-.25,-.04,.008],[0,-.04,.01]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } c.restore();
  c.fillStyle=BF; c.beginPath(); c.moveTo(-.3,-.06); c.quadraticCurveTo(-.27,-.1,-.24,-.075); c.closePath(); c.fill();
  c.fillStyle=B; c.strokeStyle=BF; c.beginPath(); c.ellipse(.2,.085,.07,.018,.5,0,7); c.fill(); c.stroke();
  c.strokeStyle=BF; c.lineWidth=.004; c.beginPath(); c.moveTo(.5,.002); c.quadraticCurveTo(.4,.03,.3,.028); c.stroke(); c.fillStyle='#14213d'; c.beginPath(); c.arc(.31,.008,.011,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(.314,.004,.004,0,7); c.fill(); c.restore(); }
/* La MER du large, surface à y0 (ciel au-dessus) */
function merPd63(c,y0,ciel=true){ if(ciel){ c.fillStyle='#bfe3ff'; c.fillRect(-50,-50,1160,y0+50); c.fillStyle='#fff'; for(const [a,b] of [[180,90],[820,60]]){ c.beginPath(); c.ellipse(a,b,70,22,0,0,7); c.ellipse(a+50,b-12,50,22,0,0,7); c.fill(); } }
  c.fillStyle='#1971c2'; c.fillRect(-50,y0,1160,830); c.fillStyle='#1864ab'; c.fillRect(-50,y0+260,1160,600); c.fillStyle='#145591'; c.fillRect(-50,y0+420,1160,600);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let x=-40;x<1100;x+=80){ c.beginPath(); c.arc(x+40,y0+2,40,Math.PI*1.15,Math.PI*1.85); c.stroke(); } }
/* Le PETIT BATEAU, coque à la surface y : (x, y) */
function bateauPd63(c,x,y){ c.save(); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(x-110,y-40); c.lineTo(x+120,y-40); c.lineTo(x+90,y+18); c.lineTo(x-90,y+18); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-110,y-40,230,10); c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; for(const a of [-60,0,60]){ c.beginPath(); c.arc(x+a,y-12,8,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Une FLÈCHE DE MESURE de x0 à x1 à la hauteur y */
function mesurePd63(c,x0,x1,y,coul,u=1){ if(u<=0) return; const x=x0+(x1-x0)*Math.min(1,u); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y-16); c.lineTo(x0,y+16); c.moveTo(x0,y); c.lineTo(x,y); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(x1,y-16); c.lineTo(x1,y+16); c.stroke(); } c.restore(); }
const PXMPd63=29.3;

FILMS['verifier-resultat']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.53, '01-question':21.595, '01b-reponse':14.525, '02-commentaire':8.95, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['verifier-resultat'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const motX=(clip,w)=>{ const m=window.CUES['verifier-resultat'][clip].find(x=>x[1]===w); if(!m) throw new Error(clip+' : '+w); return A[clip]+m[0]; };
  const finTitre=m0('Voici')-.08, tBa=m0('baleine'), tPl=m0('plus'), tBe=m0('bébé');
  const tMa=mq('maman'), t28=mq('vingt-huit'), tBb=mq('bébé'), t7=mq('sept'), tCo=mq('combien'), tLo=mq('longue');
  const rEc=mr("L'écart"), rPe=mr('petit'), r28=mr('vingt-huit'), rMo=mr('moins'), r7=mr('sept'), r21=mr('vingt'), rMe=mr('mètres'), LA=lettreT('01b-reponse','A'), rDe=mr('dépasse'), rEn=mr('entière'), LC=motX('01b-reponse','Et C'), rMu=mr('multiplie'), rLo=mr('longue');
  const c5=mc('cinq'), c29=mc('vingt-neuf'), cBo=mc('bout'), cEn=mc('Environ');
  const LM=28*PXMPd63, LB=7*PXMPd63, X0=70, cM=X0+.56*LM, cB=X0+.56*LB, nezM=cM+.5*LM, nezB=cB+.5*LB, yM=300, yB=520;
  const deuxBaleines=T=>{ const o=Math.sin(T*2)*.08; baleinePd63(c0,cM,yM,LM,{ondule:o}); baleinePd63(c0,cB,yB,LB,{ondule:-o}); };
  let c0=null;
  function dessiner(T){ const c=tab.c; tab.effacer();
    c0=c;
    if(T<q){ /* l'accroche : le large, la baleine bleue et son petit sous le petit bateau ; Ti Margo se penche */
      merPd63(c,230); const g=Math.sin(T*.6)*14, o=Math.sin(T*2)*.08;
      baleinePd63(c,505+g,440,820,{ondule:o}); baleinePd63(c,340+g*1.2,622,240,{ondule:-o});
      c.save(); c.translate(800,226); c.rotate(.42); margoPd63(c,0,0,.62,{coiffe:'chapeau'}); c.scale(.62,.62); c.fillStyle='#7cc242'; c.beginPath(); c.ellipse(36,-150,24,15,0,0,7); c.fill(); c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(38,-152,11,14,0,0,7); c.fill(); c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(38,-146,6,5,0,0,7); c.fill(); c.restore(); bateauPd63(c,800,232);
      if(T<tPl) et(c,T,tBa,'la baleine bleue',315,90,66,BLEU); else et(c,T,tPl,'le plus gros animal',345,90,62,BLEU,1);
      et(c,T,tBe,'son bébé',700,640,62,ROSE); }
    else if(T>=com){ /* à toi : 5 baleines de 29 m bout à bout */
      merPd63(c,170,false); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      const L=190, w=1.06*L, H=1.25;
      for(let i=0;i<5;i++){ const t=cBo+i*.12; if(T>=c5+i*.1){ c.save(); c.translate(26+.56*L+i*w,430); c.scale(1,H); baleinePd63(c,0,0,L,{ondule:Math.sin(T*2+i)*.08}); c.restore(); } }
      if(T>=c5) et(c,T,c5,'5 baleines',300,250,58,BLEU); if(T>=c29) et(c,T,c29,`29${NBSP}m chacune`,760,250,58,VERT);
      if(T>=cEn){ mesurePd63(c,26,26+5*w,560,'#ffd43b',(T-cEn)/.6); if(T>=cEn+.6) ecrire(c,`environ${NBSP}?`,528,630,90*Math.min(1.08,zoom(T,cEn+.6,.35)),'#ffd43b'); } }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['28',q],['−',q,J],['7',q],['=',q],[`21${NBSP}m`,q,OK]],110);
      { const X=ligneTA(c,T,500,225,[['21',q,'#ced4da'],['+',q,J],['7',q,'#ced4da'],['=',q,'#ced4da'],['28',q,OK]],80); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=11; c.lineCap='round'; c.lineJoin='round'; const xx=X[4][1]+34; c.beginPath(); c.moveTo(xx,225); c.lineTo(xx+18,244); c.lineTo(xx+50,202); c.stroke(); c.restore(); }
      piegeTA(c,T,'A',130,390,[`35${NBSP}m : plus que`,`la maman entière${NBSP}!`],LA,rDe,rEn+.3,{taille:76,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['28 × 7 = 196 m',`aucune baleine si longue${NBSP}!`],LC,rMu,rLo+.3,{taille:76,r:44,maxW:800}); }
    else if(T>=r-.1){ /* 28 − 7 = 21 : l'écart, plus petit que la maman */
      merPd63(c,-60,false); deuxBaleines(T);
      if(T>=rEc){ c.save(); c.setLineDash([16,10]); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(nezB,yB-60); c.lineTo(nezB,yB+60); c.moveTo(nezM,yM+90); c.lineTo(nezM,yB+60); c.stroke(); c.restore();
        mesurePd63(c,nezB,nezM,yB+40,T>=r21?'#8ce99a':'#ffd43b',(T-rEc)/.5); }
      if(T<r21) et(c,T,rEc,'l’écart',(nezB+nezM)/2,yB-30,60,ORANGE); else et(c,T,r21,`21${NBSP}m`,(nezB+nezM)/2,yB-30,66,VERT,1);
      if(T>=rMe+.5){ const X=ligneTA(c,T,500,650,[['21',rMe+.5],['+',rMe+.5,J],['7',rMe+.5],['=',rMe+.5],['28',rMe+.5,OK]],90); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); const xx=X[4][1]+40; c.moveTo(xx,650); c.lineTo(xx+20,672); c.lineTo(xx+56,624); c.stroke(); c.restore(); }
      bandeauPd63(c,T,[['28',r28],['−',rMo,J],['7',r7],['=',r21-.05],[`21${NBSP}m`,r21,OK]],96); }
    else { /* la maman 28 m, le bébé 7 m, à la même échelle */
      merPd63(c,-60,false); deuxBaleines(T);
      mesurePd63(c,X0,nezM,yM+150,'#74c0fc',(T-t28)/.6);
      mesurePd63(c,X0,nezB,yB+80,'#ffc078',(T-t7)/.4);
      if(T>=tCo){ c.save(); c.setLineDash([16,10]); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(nezB,yB+80); c.lineTo(nezM,yB+80); c.moveTo(nezM,yM+150); c.lineTo(nezM,yB+96); c.stroke(); c.restore(); ecrire(c,'?',(nezB+nezM)/2,yB+135,96*Math.min(1.08,zoom(T,tCo,.35)),'#ffd43b'); }
      et(c,T,t28,`28${NBSP}m`,(X0+nezM)/2,yM+150,58,BLEU); et(c,T,t7,`7${NBSP}m`,(X0+nezB)/2,yB+135,58,ORANGE);
      if(T<tCo) bandeauPd63(c,T,[['la maman',tMa,'#74c0fc'],['et',tBb,'#ced4da'],['le bébé',tBb,'#ffc078']],88); else bandeauPd63(c,T,[['de combien',tCo,'#ffd43b'],['plus longue',tLo,'#ffd43b'],['?',tLo,'#ffd43b']],80); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Quel résultat',mq('Quel'),mq('résultat')),ph(`est possible${NBSP}?`,mq('est'),mq('possible'))],pause:pauseQ,
    choix:[[`35${NBSP}m`,'trente-cinq'],[`21${NBSP}m`,'vingt'],[`196${NBSP}m`,'cent']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`21${NBSP}m`,r21)],suite:[] };
  poserMiniature(outils,q-.3,'Quel résultat<br>est possible ?',ardoiseMini([['la maman','#ffd43b'],[`28${NBSP}m`],[`le bébé${NBSP}: 7${NBSP}m`]],560,310));
  return { clips,FIN,titre:"La baleine bleue",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
