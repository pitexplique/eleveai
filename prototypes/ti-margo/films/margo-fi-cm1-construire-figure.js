/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 97 : « La cabane de la tortue » (micro figure_construire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-construire-figure-short.json.
   Ti Margo, crayon à la main, construit le sol d'une cabane : un carré de 40 cm ; sa tortue de terre (carapace bombée à écailles) croque un pissenlit.
   Q : premier côté tracé, et ensuite ? → A (un angle droit à chaque bout) ; B trace des ronds, C oublie que les côtés sont égaux. Commentaire : 3 cm, angles droits, 5 cm, relie.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Fi97).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi97(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauFi97(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const lisseFi97=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* Le JARDIN : ciel, herbe, quelques fleurs */
function jardinFi97(c){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,500); c.fillStyle='#69db7c'; c.fillRect(-50,430,1160,400); c.fillStyle='#51cf66'; c.fillRect(-50,430,1160,26);
  c.strokeStyle='#2f9e44'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<60;k++){ const x=(k*53)%1100, y=470+(k*37)%240; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x,y); c.lineTo(x+6,y-16); c.stroke(); }
  for(const [x,y] of [[60,520],[990,600],[560,690]]){ c.fillStyle='#fff'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(x+Math.cos(i)*10,y+Math.sin(i)*10,7,0,7); c.fill(); } c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); } }
/* La TORTUE DE TERRE de profil, tête vers la gauche : (x, yBas), s ; carapace bombée à écailles ; mache = elle croque (le pissenlit dans le bec) */
function tortueFi97(c,T,x,yBas,s,mache=true){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const P='#a9b56b', PF='#5c6b2a';
  c.fillStyle=P; c.strokeStyle=PF; c.lineWidth=4; for(const k of [-70,-30,40,78]){ c.beginPath(); c.roundRect(k-16,-44,32,44,10); c.fill(); c.stroke(); }
  const m=mache?Math.sin(T*6)*4:0; c.beginPath(); c.ellipse(-128,-58+m*.3,34,24,-.2,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-104,-60); c.quadraticCurveTo(-92,-40,-80,-34); c.lineTo(-90,-74); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-136,-66,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-134,-68,1.8,0,7); c.fill(); c.strokeStyle=PF; c.lineWidth=3; c.beginPath(); c.moveTo(-160,-50+m*.3); c.lineTo(-140,-48+m*.5); c.stroke();
  if(mache){ c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(-160,-48+m*.3); c.quadraticCurveTo(-196,-30,-206,8); c.stroke(); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=2; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; c.beginPath(); c.ellipse(-168+Math.cos(a)*14,-56+m*.3+Math.sin(a)*14,9,4,a,0,7); c.fill(); c.stroke(); } c.fillStyle='#f08c00'; c.beginPath(); c.arc(-168,-56+m*.3,8,0,7); c.fill(); }
  c.fillStyle='#8f6a2b'; c.strokeStyle='#4a3410'; c.lineWidth=5; c.beginPath(); c.moveTo(-96,-36); c.quadraticCurveTo(-96,-150,8,-152); c.quadraticCurveTo(112,-150,112,-36); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c9a24a'; c.strokeStyle='#4a3410'; c.lineWidth=4; for(const [p,q,r] of [[8,-104,30],[-52,-78,24],[66,-78,24],[-30,-122,18],[44,-122,18]]){ c.beginPath(); for(let i=0;i<6;i++){ const a=i/6*Math.PI*2+Math.PI/6; c[i?'lineTo':'moveTo'](p+Math.cos(a)*r,q+Math.sin(a)*r*.8); } c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#6b4f1d'; c.fillRect(-98,-44,212,10); c.restore(); }
/* Le CRAYON tenu dans la main : (x, y) la mine, vers le bas à gauche */
function crayonFi97(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.7); c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=2; c.fillRect(14,-7,90,14); c.strokeRect(14,-7,90,14); c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(0,0); c.lineTo(16,-7); c.lineTo(16,7); c.closePath(); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(0,0); c.lineTo(6,-3); c.lineTo(6,3); c.closePath(); c.fill(); c.fillStyle='#ff8787'; c.fillRect(104,-7,14,14); c.restore(); }
/* La PLANCHE de bois où Ti Margo trace le sol de la cabane */
function plancheBFi97(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,12); c.fill(); c.fillStyle='#e8c592'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let yy=y+40;yy<y+h-20;yy+=58){ c.beginPath(); c.moveTo(x+14,yy); c.quadraticCurveTo(x+w/2,yy+10,x+w-14,yy); c.stroke(); } }
/* Le carré de la cabane : côté 240, A en bas à gauche */
const SAFi97=[160,440], SBFi97=[400,440], SCFi97=[400,200], SDFi97=[160,200];
const sUFi97=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
function traitFi97(c,A,B,u,coul='#343a40'){ if(!(u>0)) return; c.save(); c.strokeStyle=coul; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...A); c.lineTo(...sUFi97(A,B,Math.min(1,u))); c.stroke(); c.restore(); }
/* un petit trait de codage au milieu de [AB] */
function marqueFi97(c,A,B,u){ if(!(u>0)) return; const m=sUFi97(A,B,.5), dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), nx=-dy/L*22*Math.min(1,u), ny=dx/L*22*Math.min(1,u); c.save(); c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(m[0]-nx,m[1]-ny); c.lineTo(m[0]+nx,m[1]+ny); c.stroke(); c.restore(); }

FILMS['construire-figure']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.975, '01-question':18.74, '01b-reponse':12.62, '02-commentaire':13.865, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['construire-figure'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:50px!important;line-height:1.08;min-height:100px;}'; document.head.append(s2); }
  const finTitre=m0('Je')-.08, tCa=m0('cabane'), tTo=m0('tortue'), tCr=m0('carré'), tQu=m0('quarante');
  const qTr=mq('tracé'), qQu=mq('quarante'), qEn=mq('ensuite');
  const rQu=mr('quatre'), rEq=mr("l'équerre"), rCh=mr('chaque'), rB=mr('B'), rRo=mr('ronds'), rBe=mr('besoin'), rC=mr('C'), rOu=mr('oublie'), rEg=mr('égaux');
  const cTr=mc('trois'), cAn=mc('angle'), cCi=mc('cinq'), cRe=mc('Relie'), cQu=mc('Quelle');
  const monte=T=>T<rCh+.4?0:lisseFi97((T-rCh-.4)/1.1), ferme=T=>T<rCh+1.6?0:(T-rCh-1.6)/.7;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le jardin, la tortue, la planche */
      jardinFi97(c); plancheBFi97(c,320,470,340,170); tortueFi97(c,T,925,640,1.1,true);
      margoFi97(c,170,680,1.3,{}); crayonFi97(c,170+70*1.3,680-140*1.3,1.1);
      if(T>=tTo) et(c,T,tCa,'une cabane pour ma tortue',528,80,58,VERT);
      if(T>=tQu){ const z=Math.min(1,zoom(T,tQu,.35)); ecrire(c,'un carré',490,530,52*z,'#5c3a1e'); ecrire(c,`de 40${NBSP}cm`,490,592,52*z,'#5c3a1e'); } }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      const L=[[cTr,`Trace 3${NBSP}cm.`,200,'#ffd43b'],[cAn,'Un angle droit à chaque bout.',290,'#f8f9fa'],[cCi,`Monte de 5${NBSP}cm.`,380,'#74c0fc'],[cRe,'Relie.',470,'#f8f9fa']];
      for(const [t,s,y,coul] of L) if(T>=t) ecrire(c,s,528,y,60*Math.min(1,zoom(T,t,.35)),coul);
      et(c,T,cQu,`Quelle figure${NBSP}?`,440,580,64,ROSE); margoFi97(c,880,705,.7,{}); }
    else { /* la planche : le premier côté, puis l'étape suivante */
      ardoise(c); plancheBFi97(c,40,150,490,382); const rep=T>=r;
      traitFi97(c,SAFi97,SBFi97,rep?1:(T-qTr)/.8);
      if(T>=qQu||rep) coteFA(c,...SBFi97,...SAFi97,`40${NBSP}cm`,{dec:54,taille:46,vis:rep?1:zoom(T,qQu,.35)});
      if(!rep&&T>=qEn){ const z=Math.min(1,zoom(T,qEn,.35)); ecrire(c,'?',SAFi97[0]+10,SAFi97[1]-80,96*z,'#e8590c'); ecrire(c,'?',SBFi97[0]-10,SBFi97[1]-80,96*z,'#e8590c'); }
      if(rep){ if(T>=rEq&&T<rCh+2.6){ const al=T<rCh+2?1:1-(T-rCh-2)/.6; equerreFA(c,...SAFi97,{a:0,sens:1,L1:150,L2:110,z:zoom(T,rEq,.4),alpha:al}); equerreFA(c,...SBFi97,{a:180,sens:-1,L1:150,L2:110,z:zoom(T,rEq,.4),alpha:al}); }
        if(T>=rEq+.3){ codeFA(c,SAFi97,SBFi97,SDFi97,{t:30,u:(T-rEq-.3)/.4}); codeFA(c,SBFi97,SAFi97,SCFi97,{t:30,u:(T-rEq-.3)/.4}); }
        const u=monte(T); traitFi97(c,SAFi97,SDFi97,u); traitFi97(c,SBFi97,SCFi97,u); traitFi97(c,SDFi97,SCFi97,ferme(T));
        if(ferme(T)>=1.3){ codeFA(c,SDFi97,SAFi97,SCFi97,{t:30,u:ferme(T)-1.3}); codeFA(c,SCFi97,SBFi97,SDFi97,{t:30,u:ferme(T)-1.3}); }
        if(T>=rEg) for(const [A,B,k] of [[SAFi97,SBFi97,0],[SBFi97,SCFi97,1],[SCFi97,SDFi97,2],[SDFi97,SAFi97,3]]) marqueFi97(c,A,B,(T-rEg-k*.12)/.3);
        piegeTA(c,T,'B',80,596,['pas de rond'],rB,rRo,rBe+.3,{taille:80,r:38,maxW:880}); piegeTA(c,T,'C',80,676,['4 côtés égaux'],rC,rOu,rEg+.5,{taille:80,r:38,maxW:880});
        margoFi97(c,840,560,.95,{}); bandeauFi97(c,T,[['un carré',r],[':',r],['4 angles droits',rQu,OK]],80); }
      else { margoFi97(c,820,690,1.25,{}); crayonFi97(c,820+70*1.25,690-140*1.25,1.05); bandeauFi97(c,T,[['l’étape suivante',qEn],[':',qEn],['?',qEn+.1,J]],88); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Que dois-je',mq('Que'),mq('dois-je')),ph(`tracer ensuite${NBSP}?`,mq('tracer'),qEn)],pause:pauseQ,
    choix:[['Un angle droit à chaque\u00a0bout','angle'],['Un cercle à chaque\u00a0bout','cercle'],['Un deuxième côté plus long','deuxième']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('un angle droit à chaque\u00a0bout',mr('A'),mr('A'),rEq,rEq,rCh)],suite:[] };
  poserMiniature(outils,q+7.5,'La cabane<br>de la tortue',ardoiseMini([[`1er côté${NBSP}: 40${NBSP}cm`,'#ffd43b'],[`et ensuite${NBSP}?`]],560,310));
  return { clips,FIN,titre:"La cabane de la tortue",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
