/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 32 : « Le canicross » (micro calcul_multiplication_posee), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-multiplication-posee-short.json.
   1 boucle = 475 m ; 475 × 4 : A 1 680, B 2 860, C 1 900 → C. Commentaire : 365 × 3.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca32).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa32(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa32(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un CHIEN de traîneau qui court vers la droite : (x, yBas) le sol sous lui, s ; pas = l'angle de la foulée */
function chienCa32(c,x,yBas,s,pas=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const G='#5c677d', W='#f8f9fa', N='#212529', k=Math.sin(pas);
  const patte=(a,d,coul)=>{ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(a,-78); c.lineTo(a+d*18-5,-42); c.lineTo(a+d*38,-8); c.stroke(); };
  patte(-52,-k,'#3d4657'); patte(52,k,'#3d4657');
  c.strokeStyle=G; c.lineWidth=22; c.beginPath(); c.moveTo(-74,-108); c.quadraticCurveTo(-128,-118,-122,-164); c.quadraticCurveTo(-116,-184,-98,-172); c.stroke(); c.strokeStyle=W; c.lineWidth=9; c.beginPath(); c.moveTo(-120,-148); c.quadraticCurveTo(-117,-176,-100,-171); c.stroke();
  c.fillStyle=G; c.strokeStyle=N; c.lineWidth=4; c.beginPath(); c.ellipse(0,-100,88,39,-.05,0,7); c.fill(); c.stroke(); c.fillStyle=W; c.beginPath(); c.ellipse(12,-80,66,18,-.04,0,7); c.fill();
  patte(-62,k,W); patte(60,-k,W);
  c.strokeStyle=G; c.lineWidth=46; c.beginPath(); c.moveTo(66,-116); c.lineTo(96,-146); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.moveTo(34,-137); c.lineTo(56,-134); c.lineTo(66,-66); c.lineTo(44,-63); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-34,-141,78,15,7); c.fill(); c.stroke();
  c.fillStyle=G; c.strokeStyle=N; c.lineWidth=4; for(const a of [86,112]){ c.beginPath(); c.moveTo(a-13,-176); c.lineTo(a,-214); c.lineTo(a+15,-178); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(106,-162,36,30,0,0,7); c.fill(); c.stroke(); c.fillStyle=W; c.beginPath(); c.ellipse(132,-150,29,17,.12,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(114,-166,12,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(116,-166,6,0,7); c.fill(); c.fillStyle=N; c.beginPath(); c.arc(117,-166,3,0,7); c.fill(); c.beginPath(); c.ellipse(158,-155,8,6,0,0,7); c.fill();
  c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(138,-128,8,14,-.2,0,7); c.fill(); c.restore(); }
/* Ti Margo et son chien, reliés par une longe : (x, yBas), s */
function canicrossCa32(c,x,yBas,s,T){ const b=Math.abs(Math.sin(T*6))*9*s; c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=8*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-150*s,yBas-92*s-b); c.quadraticCurveTo(x-60*s,yBas-76*s,x+112*s,yBas-133*s); c.stroke(); c.restore();
  margoCa32(c,x-185*s,yBas-b,s*1.12,{coiffe:'casquette',maillot:'#1c7ed6',teinte:'#e67700'}); c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=11*s; c.beginPath(); c.moveTo(x-222*s,yBas-92*s-b); c.lineTo(x-148*s,yBas-90*s-b); c.stroke(); c.restore(); chienCa32(c,x+150*s,yBas,s,T*6); }
/* La FORÊT et son chemin */
function foretCa32(c,yS){ c.fillStyle='#d3f9d8'; c.fillRect(-50,-50,1160,830); for(let i=0;i<10;i++){ const x=-30+i*124, r=66+(i*29)%34; c.fillStyle='#7a5230'; c.fillRect(x-13,yS-190,26,200); c.fillStyle=i%2?'#37a04b':'#2b8a3e'; c.beginPath(); c.arc(x,yS-236,r,0,7); c.arc(x-r*.6,yS-190,r*.66,0,7); c.arc(x+r*.6,yS-190,r*.66,0,7); c.fill(); }
  c.fillStyle='#74b84f'; c.fillRect(-50,yS-6,1160,900); c.fillStyle='#c49a6c'; c.fillRect(-50,yS+36,1160,104); c.fillStyle='#a87f52'; for(let i=0;i<12;i++){ c.beginPath(); c.ellipse(20+(i*197)%1040,yS+58+(i*29)%62,16+(i*5)%12,5,0,0,7); c.fill(); } }
/* Un PANNEAU de bois : (x, y) le centre, w, h ; pieds jusqu'à yP */
function boisCa32(c,x,y,w,h,yP){ c.save(); c.fillStyle='#7a4a21'; c.strokeStyle='#3b1d08'; c.lineWidth=4; for(const sg of [-1,1]) c.fillRect(x+sg*w*.32-10,y,20,yP-y); c.fillStyle='#f1dbb5'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); c.restore(); }
/* Une BOUCLE de chemin : (x, y) le centre, w ; texte au milieu */
function boucleCa32(c,x,y,w,txt,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.strokeStyle='#8a5a2b'; c.lineWidth=w*.11; c.beginPath(); c.ellipse(0,0,w*.44,w*.31,0,0,7); c.stroke(); c.strokeStyle='#f1dbb5'; c.lineWidth=w*.06; c.beginPath(); c.ellipse(0,0,w*.44,w*.31,0,0,7); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(w*.1,-w*.31); c.lineTo(-w*.07,-w*.41); c.lineTo(-w*.07,-w*.21); c.closePath(); c.fill(); c.stroke(); ecrire(c,txt,0,w*.03,w*.19,'#fff'); c.restore(); }

FILMS['multiplication-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.26, '01-question':16.06, '01b-reponse':22.09, '02-commentaire':6.52, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplication-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tCa=m0('canicross'), tUn=m0('Une'), t475=m0('quatre');
  const tQa=mq('quatre'), tBou=mq('boucles'), tComb=mq('Combien');
  const r5=mr('Cinq'), rF=mr('fois'), r4=mr('quatre'), r20=mr('vingt'), r0=mr('zéro'), rr2=mr('deux'), s7=mr('Sept'), sF=mr('fois',2), s4=mr('quatre',2), sP=mr('plus'), s2=mr('deux',2), s30=mr('trente'), s0=mr('zéro',2), sr3=mr('trois'), u4=mr('Quatre',3), uF=mr('fois',3), u4b=mr('quatre',4), uP=mr('plus',2), u3=mr('trois',2), u19=mr('dix-neuf'), tMi=mr('Mille'), tMe=mr('mètres');
  const LA=lettreT('01b-reponse','A'), tOu=mr('oublie'), tRe=mr('retenues'), LB=lettreT('01b-reponse','B'), tAj=mr('ajoute'), tTot=mr('tôt');
  const c3=mc('trois'), cB=mc('boucles'), c365=mc('trois',2);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le canicross */
      foretCa32(c,520); boisCa32(c,800,330,430,168,560); canicrossCa32(c,400,662,1.12,T);
      if(T<tUn) ecrire(c,'1 boucle',800,333,84,'#3b1d08'); else { ecrire(c,'1 boucle',800,294,68,'#3b1d08'); if(T>=t475) ecrire(c,'= 475 m',800,370,74*Math.min(1.06,zoom(T,t475,.3)),'#c92a2a'); } et(c,T,tCa,'canicross',528,80,76,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,76,62,ORANGE); c.save(); c.fillStyle='#d3f9d8'; c.beginPath(); c.roundRect(26,134,480,320,36); c.fill(); c.fillStyle='#c49a6c'; c.beginPath(); c.roundRect(40,400,452,40,18); c.fill(); canicrossCa32(c,254,420,.74,T); c.restore();
      ligneTA(c,T,788,220,[['3',c3,J],['boucles',cB]],96,{maxW:490}); ligneTA(c,T,788,360,[['de',c365],['365 m',c365,J]],96,{maxW:490});
      ligneTA(c,T,528,590,[['365',c365],['×',c365+.4,J],['3',c365+.4],['=',c365+.6],['?',c365+.6,J]],140); }
    else if(T>=r5-.1){ /* 475 × 4, les retenues */
      ardoise(c); poseeCA(c,T,460,215,['475','4'],{taille:124,signe:'×',retenues:[{r:'d',t:rr2,v:2},{r:'c',t:sr3,v:3}],res:'1900',tRes:{u:r0,d:s0,c:u19,m:u19+.12},lueurs:{u:T<s7-.1?1:0,d:T>=s7-.1&&T<u4-.1?1:0,c:T>=u4-.1&&T<tMi?1:0}});
      if(T<LA-.1){ ligneTA(c,T,800,180,[['5',r5],['×',rF,J],['4',r4],['=',r20],['20',r20]],64,{maxW:470}); ligneTA(c,T,800,310,[['7',s7],['×',sF,J],['4',s4],['+',sP,J],['2',s2,CRAIE.ret],['=',s30],['30',s30]],64,{maxW:470}); ligneTA(c,T,800,440,[['4',u4],['×',uF,J],['4',u4b],['+',uP,J],['3',u3,CRAIE.ret],['=',u19],['19',u19]],64,{maxW:470}); }
      else { piegeTA(c,T,'A',606,240,['retenues','oubliées'],LA,tOu,tRe+.4,{taille:62,r:40,maxW:370}); piegeTA(c,T,'B',606,440,['ajoutées','trop tôt'],LB,tAj,tTot+.2,{taille:62,r:40,maxW:370}); }
      ligneTA(c,T,528,650,[['1\u00a0900 m',tMi,OK]],96); }
    else { /* 4 boucles de 475 m : l'opération posée */
      ardoise(c); poseeCA(c,T,400,330,['475','4'],{taille:132,signe:'×',tNb:[q,tQa]}); ligneTA(c,T,528,92,[['1 boucle',q],['=',q,J],['475 m',q,J]],92);
      for(let i=0;i<4;i++){ const t=tQa+i*.18; if(T>=t) boucleCa32(c,660+(i%2)*256,290+Math.floor(i/2)*190,226,'475 m',zoom(T,t,.25)); } ligneTA(c,T,788,618,[['4',tQa,J],['boucles',tBou]],84); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de mètres${NBSP}?`,mq('de'),mq('mètres'))],pause:pauseQ,
    choix:[[`1${NBSP}680`,'quatre-vingts'],[`2${NBSP}860`,'deux'],[`1${NBSP}900`,'neuf']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`1${NBSP}900${NBSP}mètres`,tMi)],suite:[] };
  poserMiniature(outils,q-.3,'475 × 4',ardoiseMini([['1 boucle = 475 m','#ffd43b'],['4 boucles'],['475 × 4 = ?']],560,310));
  return { clips,FIN,titre:"Le canicross",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
