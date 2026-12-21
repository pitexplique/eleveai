/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 40 : « La planche à voile » (micro multiplication_posee), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-poser-multiplication-short.json.
   4 traversées de 805 m : A 3 200, B 3 220, C 340 → B (la retenue passe sur le zéro). Commentaire : 608 × 3.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu40).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu40(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu40(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* La BAIE, horizon yS ; vagues animées */
function baieMu40(c,T,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#69a96b'; c.beginPath(); c.moveTo(-50,yS); c.quadraticCurveTo(120,yS-90,300,yS-34); c.quadraticCurveTo(420,yS-80,560,yS); c.closePath(); c.fill(); c.beginPath(); c.moveTo(760,yS); c.quadraticCurveTo(920,yS-80,1110,yS-30); c.lineTo(1110,yS); c.closePath(); c.fill(); c.fillStyle='#1c8fd6'; c.fillRect(-50,yS,1160,600);
  c.strokeStyle='#a5d8ff'; c.lineWidth=6; c.lineCap='round'; for(let l=0;l<6;l++) for(let i=0;i<8;i++){ const x=((i*170+l*76+T*36)%1300)-100, y=yS+34+l*66; c.beginPath(); c.moveTo(x-32,y); c.quadraticCurveTo(x-16,y-16,x,y); c.quadraticCurveTo(x+16,y-16,x+32,y); c.stroke(); } }
/* Une BOUÉE conique : (x, yBas), h */
function boueeMu40(c,T,x,yBas,h){ c.save(); c.translate(x,yBas); c.rotate(Math.sin(T*1.7+x)*.06); c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-h*.3,0); c.lineTo(-h*.1,-h); c.lineTo(h*.1,-h); c.lineTo(h*.3,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-h*.24,-h*.3); c.lineTo(-h*.17,-h*.62); c.lineTo(h*.17,-h*.62); c.lineTo(h*.24,-h*.3); c.closePath(); c.fill(); c.restore(); c.strokeStyle='#e7f5ff'; c.lineWidth=6; c.beginPath(); c.ellipse(x,yBas,h*.46,h*.09,0,0,Math.PI); c.stroke(); }
/* La PLANCHE à voile et Ti Margo : (x, yBas) le milieu de la planche, s ; la voile est devant lui, il tient la barre */
function plancheMu40(c,T,x,yBas,s){ c.save(); c.translate(x,yBas+Math.sin(T*2)*5); c.rotate(Math.sin(T*2)*.02); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#fff3bf'; c.strokeStyle='#8a6500'; c.lineWidth=5; c.beginPath(); c.moveTo(-200,-10); c.quadraticCurveTo(-190,-24,-150,-24); c.lineTo(170,-24); c.quadraticCurveTo(226,-26,250,-46); c.quadraticCurveTo(232,6,160,8); c.lineTo(-170,8); c.quadraticCurveTo(-200,6,-200,-10); c.closePath(); c.fill(); c.stroke();
  margoMu40(c,-52,-20,1.05,{guidon:true,maillot:'#1c7ed6'});
  c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(118,-22); c.quadraticCurveTo(128,-240,86,-430); c.stroke(); c.fillStyle='rgba(255,146,43,.96)'; c.strokeStyle='#b34700'; c.lineWidth=5; c.beginPath(); c.moveTo(86,-430); c.quadraticCurveTo(286,-330,300,-120); c.quadraticCurveTo(210,-76,119,-70); c.quadraticCurveTo(126,-250,86,-430); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; for(const [a,b,d,e] of [[108,-330,208,-318],[118,-230,270,-222]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); }
  c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.moveTo(14,-128); c.lineTo(122,-150); c.stroke(); c.restore(); }
/* Une double FLÈCHE horizontale */
function flecheMu40(c,x0,x1,y,u,coul){ if(u<=0) return; const m=(x0+x1)/2, d=(x1-x0)/2*Math.min(1,u); c.save(); c.strokeStyle=c.fillStyle=coul; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(m-d+20,y); c.lineTo(m+d-20,y); c.stroke(); for(const s of [-1,1]){ c.beginPath(); c.moveTo(m+s*d,y); c.lineTo(m+s*(d-32),y-18); c.lineTo(m+s*(d-32),y+18); c.closePath(); c.fill(); } c.restore(); }

FILMS['poser-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.89, '01-question':15.785, '01b-reponse':19.24, '02-commentaire':6.005, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['poser-multiplication'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tPl=m0('planche'), tBo=m0('bouée'), t805=m0('huit');
  const t4T=mq('quatre'), tComb=mq('Combien');
  const a5=mr('Cinq'), af=mr('fois'), a4=mr('quatre'), t20=mr('vingt'), tE0=mr('zéro'), tR2=mr('deux'), b0=mr('Zéro',2), bf=mr('fois',2), b4=mr('quatre',2), b00=mr('zéro',3), bp=mr('plus'), b2=mr('deux',2), b22=mr('deux',3), c8=mr('Huit'), cf=mr('fois',3), c4=mr('quatre',3), t32=mr('trente-deux'), t3220=mr('Trois'), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tRe=mr('retenue'), tOu2=mr('oublie',2), tZ2=mr('zéro',5);
  const t3c=mc('trois'), t608=mc('six');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la baie */
      baieMu40(c,T,250); boueeMu40(c,T,110,500,120); boueeMu40(c,T,946,500,120); plancheMu40(c,T,540+Math.sin(T*.7)*36,560,1); if(T<t805) et(c,T,tPl,'planche à voile',290,80,66,ROSE); if(T>=tBo) flecheMu40(c,110,946,648,(T-tBo)/.7,'#ffd43b'); et(c,T,t805,'805 m',528,648,70,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); et(c,T,t3c,'3 traversées',528,215,76,BLEU); et(c,T,t608,'de 608 m',528,345,76,ROSE); ligneTA(c,T,528,550,[['608',t608],['×',t608+.8,J],['3',t608+.9],['=',t608+1.2],['?',t608+1.3,J]],180); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['805',q],['×',q,J],['4',q],['=',q],[`3${NBSP}220`,q,OK]],136,{maxW:960});
      piegeTA(c,T,'A',100,320,['retenue oubliée','sur le zéro'],LA,tOu,tRe+.4,{taille:88,r:44,maxW:850}); piegeTA(c,T,'C',100,560,['zéro oublié :','85 × 4 = 340'],LC,tOu2,tZ2+.3,{taille:88,r:44,maxW:850}); }
    else if(T>=a5-.1){ /* la multiplication posée */
      ardoise(c); poseeCA(c,T,500,170,['805','4'],{taille:132,signe:'×',retenues:[{r:'d',t:tR2,v:2}],res:'3220',tRes:{u:tE0,d:b22,c:t32,m:t32+.15},lueurs:{u:T<b0-.1?1:0,d:T>=b0-.1&&T<c8-.1?1:0,c:T>=c8-.1&&T<t3220?1:0}});
      ligneTA(c,T,810,110,[['5',a5],['×',af,J],['4',a4],['=',t20-.05],['20',t20]],88,{maxW:440}); ligneTA(c,T,810,250,[['0',b0],['×',bf,J],['4',b4],['=',b00-.05],['0',b00]],88,{maxW:440}); ligneTA(c,T,810,360,[['0',bp-.2],['+',bp,J],['2',b2,CRAIE.ret],['=',b22-.05],['2',b22,OK]],88,{maxW:440}); ligneTA(c,T,810,500,[['8',c8],['×',cf,J],['4',c4],['=',t32-.05],['32',t32,OK]],88,{maxW:440}); et(c,T,t3220,`3${NBSP}220 mètres`,528,645,74,VERT); }
    else { /* 4 traversées de 805 m */
      baieMu40(c,T,290); boueeMu40(c,T,90,560,110); boueeMu40(c,T,966,560,110); plancheMu40(c,T,540+Math.sin(T*.8)*50,588,.86); et(c,T,t4T,'4 traversées',256,215,64,ROSE); flecheMu40(c,90,966,668,1,'#ffd43b'); et(c,T,q-.5,'805 m',528,664,62,ORANGE);
      bandeauMu40(c,T,[['805',t4T],['×',t4T+.2,J],['4',t4T+.3],['=',tComb],['?',tComb+.1,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`de mètres${NBSP}?`,mq('de'),mq('mètres'))],pause:pauseQ,
    choix:[[`3${NBSP}200`,'trois'],[`3${NBSP}220`,'trois',2],['340','trois',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`3${NBSP}220${NBSP}mètres`,t3220)],suite:[] };
  poserMiniature(outils,q-.3,'805 × 4<br>posée',ardoiseMini([['805 mètres','#ffd43b'],['4 traversées'],['805 × 4 = ?']],560,310));
  return { clips,FIN,titre:"La planche à voile",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
