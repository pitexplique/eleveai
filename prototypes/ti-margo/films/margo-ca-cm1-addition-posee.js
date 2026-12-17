/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 30 : « Les phoques » (micro calcul_addition_posee), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-addition-posee-short.json.
   386 + 247 : A 633, B 139, C 523 → A. Commentaire : 458 + 276 (734).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca30).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa30(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Un PHOQUE couché, la tête à droite : (x, yBas), w ; dort = yeux fermés */
function phoqueCa30(c,x,yBas,w,{coul='#8d99a6',dir=1,dort=true,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*w/300; c.scale(k*dir,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=5; c.fillStyle=coul;
  c.beginPath(); c.moveTo(-112,-22); c.quadraticCurveTo(-150,-44,-156,-28); c.quadraticCurveTo(-146,-18,-156,-4); c.quadraticCurveTo(-132,4,-108,-8); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-118,-10); c.bezierCurveTo(-104,-66,-40,-92,24,-88); c.bezierCurveTo(48,-88,56,-104,76,-112); c.bezierCurveTo(106,-124,146,-106,146,-76); c.bezierCurveTo(148,-54,128,-46,112,-44); c.bezierCurveTo(104,-20,90,0,60,0); c.lineTo(-90,0); c.quadraticCurveTo(-112,0,-118,-10); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(40,50,60,.35)'; for(const [a,b,r] of [[-60,-44,9],[-28,-62,7],[6,-60,9],[-20,-34,6],[-84,-26,6],[34,-70,6]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.moveTo(26,-34); c.quadraticCurveTo(10,-6,-20,2); c.quadraticCurveTo(26,10,54,-18); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(142,-84,8,6,0,0,7); c.fill(); if(dort){ c.lineWidth=4.5; c.beginPath(); c.arc(106,-88,9,.1*Math.PI,.9*Math.PI); c.stroke(); } else { c.beginPath(); c.arc(106,-86,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(108,-89,2.6,0,7); c.fill(); }
  c.strokeStyle='#343a40'; c.lineWidth=2.5; for(const d of [-7,0,7]){ c.beginPath(); c.moveTo(128,-70+d*.5); c.lineTo(158,-64+d*1.6); c.stroke(); } c.lineWidth=4; c.beginPath(); c.moveTo(136,-64); c.quadraticCurveTo(124,-56,112,-60); c.stroke(); c.restore(); }
/* La PLAGE de sable gris : ciel, mer, sable */
function plageCa30(c,T,yM=170,yS=330){ c.fillStyle='#d8ecf7'; c.fillRect(-50,-50,1160,yM+60); c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,82,46,0,7); c.fill(); c.fillStyle='#4a9cc4'; c.fillRect(-50,yM,1160,yS-yM+40); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<9;i++){ const x=(i*241+T*16)%1180-60, y=yM+26+(i*53)%Math.max(30,yS-yM-40); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-9,x+40,y); c.stroke(); }
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-50,yS-8); c.quadraticCurveTo(250,yS-26,540,yS-4); c.quadraticCurveTo(820,yS+16,1110,yS-12); c.lineTo(1110,900); c.lineTo(-50,900); c.closePath(); c.fill(); c.fillStyle='#b9b4ab'; c.beginPath(); c.moveTo(-50,yS+6); c.quadraticCurveTo(250,yS-12,540,yS+10); c.quadraticCurveTo(820,yS+30,1110,yS+2); c.lineTo(1110,900); c.lineTo(-50,900); c.closePath(); c.fill(); c.fillStyle='rgba(90,85,78,.35)'; for(let i=0;i<40;i++){ c.beginPath(); c.arc((i*277)%1070,yS+40+(i*131)%360,3+i%3,0,7); c.fill(); } }
function rocheCa30(c,x,y,w,h){ c.save(); c.fillStyle='#6c757d'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,y); c.bezierCurveTo(x-w*.5,y-h*.7,x-w*.36,y-h,x-w*.1,y-h); c.lineTo(x+w*.2,y-h*.97); c.bezierCurveTo(x+w*.42,y-h*.9,x+w*.5,y-h*.4,x+w/2,y); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Ti Margo et ses JUMELLES */
function margoJumellesCa30(c,x,yBas,s){ margoCa30(c,x,yBas,s); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); c.lineTo(52,-134); c.lineTo(56,-174); c.stroke(); c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=4; for(const dy of [-204,-184]){ c.beginPath(); c.roundRect(30,dy,62,21,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(92,dy+10.5,5,11,0,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; } c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.arc(58,-180,10,0,7); c.fill(); c.stroke(); c.restore(); }

FILMS['addition-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.14, '01-question':17.625, '01b-reponse':19.21, '02-commentaire':6.76, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['addition-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Chut')-.08, tPh=m0('phoques'), tPl=m0('plage'), t386=m0('trois');
  const t247=mq('deux'), tRo=mq('rochers'), tComb=mq('Combien');
  const a6=mr('Six'), a7=mr('sept'), a13=mr('treize'), a3=mr('trois'), r1=mr('un'), b8=mr('Huit'), b4=mr('quatre'), b1=mr('un',2), b13=mr('treize',2), b3=mr('trois',2), r2=mr('un',3), c3=mr('Trois',3), c2=mr('deux'), c1=mr('un',4), c6=mr('six',2), c633=mr('Six',3), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tSou=mr('soustrait'), tOu=mr('oublie'), tRe=mr('retenues');
  const t458=mc('quatre'), t276=mc('deux'), D=CRAIE.r1, U=CRAIE.r0, C=CRAIE.r2, RT=CRAIE.ret, dans=(T,a,b)=>T>=a&&T<b?1:0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la plage */
      plageCa30(c,T,190,300); phoqueCa30(c,610,430,280,{coul:'#a3aeb9'}); phoqueCa30(c,905,470,270,{dir:-1}); phoqueCa30(c,520,580,290,{coul:'#7d8894'}); phoqueCa30(c,860,640,320,{coul:'#95a1ad'}); margoJumellesCa30(c,190,700,1.75);
      if(T<tPh) et(c,T,finTitre+.08,`Chut${NBSP}!`,528,90,80,ROSE); else if(T<t386) et(c,T,tPh,'les phoques',528,90,70,BLEU); et(c,T,t386,'386 phoques',528,90,84,BLEU,1); }
    else if(T>=com){ /* à toi */
      plageCa30(c,T,120,215); et(c,T,com+.2,`À toi${NBSP}!`,528,70,62,ORANGE); phoqueCa30(c,250,390,330); phoqueCa30(c,800,410,350,{dir:-1,coul:'#a3aeb9',dort:false});
      c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.roundRect(50,470,956,190,40); c.fill(); c.stroke(); ligneTA(c,T,528,566,[['458',t458],['+',t276-.3,J],['276',t276],['=',t276+1],['?',t276+1.1,J]],136,{maxW:880}); }
    else { /* 386 + 247, posée ; à la réponse, les calculs à gauche */
      ardoise(c); const rep=T>=a6-.12; const o=poseeCA(c,T,945,rep?140:165,['386','247'],{taille:rep?120:128,tNb:rep?[]:[q+.3,t247],res:'633',tRes:{u:a3,d:b3,c:c6},retenues:[{r:'d',t:r1},{r:'c',t:r2}],lueurs:{u:dans(T,a6-.12,b8-.1),d:dans(T,b8-.1,c3-.1),c:dans(T,c3-.1,c633-.1)}});
      if(!rep){ if(T>=tComb) ecrire(c,'?',842,o.yRes,130*Math.min(1.06,zoom(T,tComb,.35)),RG); et(c,T,q+.3,`plage${NBSP}: 386`,265,75,62,BLEU); c.fillStyle='#b9b4ab'; c.beginPath(); c.roundRect(40,268,450,56,20); c.fill(); phoqueCa30(c,260,290,330,{coul:'#a3aeb9'}); et(c,T,tRo,`rochers${NBSP}: 247`,265,410,62,ORANGE); if(T>=t247){ rocheCa30(c,265,690,430,95); phoqueCa30(c,250,604,300); } }
      else { ligneTA(c,T,280,85,[['6',a6],['+',a6+.3,J],['7',a7],['=',a13],['13',a13,U]],90,{maxW:520}); ligneTA(c,T,280,215,[['8',b8],['+',b8+.2,J],['4',b4],['+',b4+.3,J],['1',b1,RT],['=',b13],['13',b13,D]],84,{maxW:505}); ligneTA(c,T,280,345,[['3',c3],['+',c3+.2,J],['2',c2],['+',c2+.2,J],['1',c1,RT],['=',c6],['6',c6,C]],84,{maxW:505}); ligneTA(c,T,280,470,[['633',c633,OK],['phoques',c633+1.2]],92,{maxW:505});
        piegeTA(c,T,'B',110,580,['386 − 247 = 139'],LB,tSou,tSou+.5,{taille:64,r:36,maxW:840}); piegeTA(c,T,'C',110,668,[`523${NBSP}: retenues oubliées`],LC,tOu,tRe+.4,{taille:64,r:36,maxW:840}); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de phoques',tComb,mq('de'),mq('phoques')),ph(`en tout${NBSP}?`,mq('en',2),mq('tout'))],pause:pauseQ,
    choix:[['633','six'],['139','cent',3],['523','cinq']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`633${NBSP}phoques`,c633)],suite:[] };
  poserMiniature(outils,q-.3,'386 phoques,<br>et 247 de plus !',ardoiseMini([['386'],['+ 247','#ffd43b'],['= ?']],420,330));
  return { clips,FIN,titre:"Les phoques",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
