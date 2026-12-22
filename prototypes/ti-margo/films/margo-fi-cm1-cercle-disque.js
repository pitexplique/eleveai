/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 99 : « Le poisson archer » (micro cercle_ensemble_points), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-cercle-disque-short.json.
   Dans la mangrove, un poisson archer (argenté, rayures noires verticales, museau pointu) crache un jet d'eau vers une feuille ; Ti Margo ouvre un parapluie jaune.
   Q : son jet va à 2 m ; un moustique à 3 m, sans position → B (hors du disque) ; A le croit dedans, C sur le cercle. Échelle : 2 m = 150 px, le moustique posé à 225 px. Commentaire : une mouche à 1 m ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Fi99).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi99(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauFi99(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const lisseFi99=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* Le POISSON ARCHER de profil, museau vers la droite : (x, y) le centre, s ; argenté, 5 rayures noires, nageoires jaunâtres */
function archerFi99(c,T,x,y,s,sens=1){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.lineJoin='round'; const q=Math.sin(T*5)*.15;
  c.fillStyle='#e9c46a'; c.strokeStyle='#495057'; c.lineWidth=3; c.save(); c.translate(-78,0); c.rotate(q); c.beginPath(); c.moveTo(0,0); c.lineTo(-44,-34); c.quadraticCurveTo(-34,0,-44,34); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.moveTo(-10,-36); c.quadraticCurveTo(20,-62,46,-34); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-10,36); c.quadraticCurveTo(20,58,40,34); c.closePath(); c.fill(); c.stroke();
  const g=c.createLinearGradient(0,-40,0,40); g.addColorStop(0,'#adb5bd'); g.addColorStop(1,'#f8f9fa'); c.fillStyle=g; c.beginPath(); c.moveTo(-80,0); c.quadraticCurveTo(-40,-46,30,-38); c.quadraticCurveTo(78,-30,96,-6); c.lineTo(100,2); c.quadraticCurveTo(70,34,10,38); c.quadraticCurveTo(-50,36,-80,0); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle='#212529'; for(const k of [-58,-30,-2,26,52]){ c.beginPath(); c.ellipse(k,-10,7,24,0,0,7); c.fill(); } c.restore();
  c.fillStyle='#fff'; c.beginPath(); c.arc(70,-12,11,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(73,-12,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(75,-14,2,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(100,2); c.lineTo(84,8); c.stroke(); c.restore(); }
/* La MANGROVE : eau, racines-échasses, feuillage ; la ligne d'eau en y */
function mangroveFi99(c,T,y){ c.fillStyle='#c5f6fa'; c.fillRect(-50,-50,1160,y+50); c.fillStyle='#2f9e44'; for(const [x,yy,r] of [[80,40,110],[260,10,90],[880,30,120],[1040,60,90],[640,-20,100]]){ c.beginPath(); c.arc(x,yy,r,0,7); c.fill(); }
  c.strokeStyle='#5c3a1e'; c.lineWidth=14; c.lineCap='round'; for(const x0 of [40,180,900,1010]){ for(const d of [-60,-20,30,70]){ c.beginPath(); c.moveTo(x0,120); c.quadraticCurveTo(x0+d*.4,y-60,x0+d,y+60); c.stroke(); } }
  c.fillStyle='#3bc9db'; c.fillRect(-50,y,1160,830-y); c.fillStyle='rgba(255,255,255,.5)'; for(let i=0;i<9;i++){ const x=((i*137+T*30)%1160)-50; c.beginPath(); c.ellipse(x,y+6,40,5,0,0,7); c.fill(); } }
/* Une FEUILLE sur une branche, et l'insecte posé dessus */
function feuilleFi99(c,x,y,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.moveTo(-50,0); c.quadraticCurveTo(0,-30,50,0); c.quadraticCurveTo(0,30,-50,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,0); c.lineTo(50,0); c.stroke(); c.restore(); }
/* Le MOUSTIQUE (ailes transparentes, longues pattes, trompe) : (x, y), s */
function moustiqueFi99(c,T,x,y,s,{z=1}={}){ if(z<=0) return; const k=Math.min(1.08,z)*s, b=Math.sin(T*40)*.3; c.save(); c.translate(x,y); c.scale(k,k); c.lineCap='round';
  c.strokeStyle='#343a40'; c.lineWidth=2.5; for(const [a,l] of [[-.5,40],[.1,44],[.6,40]]) for(const sg of [-1,1]){ c.beginPath(); c.moveTo(0,4); c.lineTo(sg*Math.cos(a)*20,4+Math.sin(a)*10+14); c.lineTo(sg*Math.cos(a)*l,36); c.stroke(); }
  c.fillStyle='rgba(208,235,255,.85)'; c.strokeStyle='#868e96'; c.lineWidth=1.5; for(const sg of [-1,1]){ c.save(); c.rotate(sg*(.5+b)); c.beginPath(); c.ellipse(sg*22,-14,24,9,0,0,7); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle='#495057'; c.beginPath(); c.ellipse(-6,0,22,7,0,0,7); c.fill(); c.fillStyle='#868e96'; for(const k2 of [-18,-10,-2]) c.fillRect(k2,-6,3,12); c.fillStyle='#343a40'; c.beginPath(); c.arc(18,-2,8,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=2; c.beginPath(); c.moveTo(24,0); c.lineTo(44,8); c.stroke(); c.restore(); }
/* Le PARAPLUIE jaune de Ti Margo (tenu dans la main), ouvert à o (0 → 1) */
function parapluieFi99(c,x,y,o){ c.save(); c.translate(x,y); c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(0,40); c.lineTo(0,-150); c.stroke(); c.beginPath(); c.arc(-12,40,12,0,Math.PI); c.stroke();
  const w=40+110*lisseFi99(o); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(-w,-110); c.quadraticCurveTo(0,-230,w,-110); for(let i=3;i>=-3;i--){ const xx=i*w/3; c.quadraticCurveTo(xx+w/6,-96,xx,-110); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le JET d'eau, en arc, de A vers B ; u = avancée */
function jetFi99(c,A,B,u){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.strokeStyle='rgba(116,192,252,.9)'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(...A); const n=24; for(let i=1;i<=n*u;i++){ const f=i/n; c.lineTo(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f-90*Math.sin(Math.PI*f)); } c.stroke();
  c.fillStyle='#a5d8ff'; for(let i=0;i<5;i++){ const f=Math.min(1,u)*(.3+i*.15); c.beginPath(); c.arc(A[0]+(B[0]-A[0])*f+6,A[1]+(B[1]-A[1])*f-90*Math.sin(Math.PI*f)+10,4,0,7); c.fill(); } c.restore(); }
const OFFi99=[300,302], RFFi99=140;

FILMS['cercle-disque']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.755, '01-question':17.9, '01b-reponse':14.835, '02-commentaire':7.015, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['cercle-disque'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Voici')-.08, tPo=m0('poisson'), tCr=m0('crache'), tIn=m0('insectes'), tDe=m0('deux'), tDi=m0('directions');
  const qMo=mq('moustique'), qTr=mq('trois'), qPe=mq('Peut-il');
  const rTr=mr('Trois'), rPl=mr('plus'), rDe=mr('deux'), rHo=mr('hors'), rDa=mr('Dans'), rDe2=mr('deux',2), rMe=mr('mètres',2), rCe=mr('cercle'), rDe3=mr('deux',3), rJu=mr('juste'), rOu=mr('Ouf');
  const cMo=mc('mouche'), cUn=mc('un'), cDi=mc('disque');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la mangrove, le jet, le parapluie */
      mangroveFi99(c,T,470); feuilleFi99(c,700,190,-.3); if(T<tIn+.8) moustiqueFi99(c,T,706,160,.8);
      else { const u=Math.min(1,(T-tIn-.8)/1.2); moustiqueFi99(c,T,706+120*u,160+330*u*u,.8); }
      archerFi99(c,T,520,520,1.1); jetFi99(c,[628,512],[700,180],T>=tCr?(T-tCr)/.6:0);
      margoFi99(c,170,680,1.2,{}); parapluieFi99(c,170+70*1.2,680-140*1.2,T>=tCr?(T-tCr)/.8:0);
      if(T<tDe) et(c,T,tPo,'le poisson archer',528,72,62,BLEU); else et(c,T,tDe,`son jet : 2${NBSP}m`,528,72,62,ORANGE,1);
      if(T>=tDi){ c.save(); c.globalAlpha=.8; c.strokeStyle='#1971c2'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.arc(570,520,170*Math.min(1,(T-tDi)/.6),0,7); c.stroke(); c.restore(); } }
    else if(T>=com){ /* à toi : une mouche à 1 m */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      cercleFA(c,280,430,140,{coul:'rgba(116,192,252,.35)',trait:'#f8f9fa',lw:6}); archerFi99(c,T,280,430,.55); c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.moveTo(280,430); c.lineTo(420,430); c.stroke(); c.restore(); coteFA(c,280,430,420,430,`2${NBSP}m`,{dec:-46,taille:44});
      if(T>=cMo) ecrire(c,'une mouche',780,330,62*Math.min(1,zoom(T,cMo,.35)),'#f8f9fa'); if(T>=cUn) ecrire(c,`à 1${NBSP}m${NBSP}:`,780,410,62*Math.min(1,zoom(T,cUn,.35)),'#ffd43b'); if(T>=cDi) ecrire(c,`dans le disque${NBSP}?`,780,490,56*Math.min(1,zoom(T,cDi,.35)),'#ff8787');
      margoFi99(c,900,705,.65,{}); }
    else { /* le disque du jet, rayon 2 m ; le moustique à 3 m */
      ardoise(c); const rep=T>=r;
      cercleFA(c,...OFFi99,RFFi99,{coul:'rgba(116,192,252,.35)',trait:'#f8f9fa',lw:7,lueur:rep&&T>=rCe&&T<rOu?1:0}); archerFi99(c,T,...OFFi99,.56);
      c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.moveTo(...OFFi99); c.lineTo(OFFi99[0]+RFFi99,OFFi99[1]); c.stroke(); c.restore(); coteFA(c,...OFFi99,OFFi99[0]+RFFi99,OFFi99[1],`2${NBSP}m`,{dec:-40,taille:42});
      if(!rep){ if(T>=qMo){ c.fillStyle='#343a40'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(540,210,280,250,20); c.fill(); c.stroke(); moustiqueFi99(c,T,680,300,1.6,{z:zoom(T,qMo,.35)}); }
          if(T>=qTr) ecrire(c,`à 3${NBSP}m`,690,420,56*Math.min(1,zoom(T,qTr,.35)),'#ffd43b');
          margoFi99(c,900,690,1.0,{}); parapluieFi99(c,900+70,690-140,0); bandeauFi99(c,T,[['peut-il l’atteindre',qPe],['?',qPe+.1,J]],80); }
      else { const P=[OFFi99[0]+RFFi99*1.5,OFFi99[1]], yL=OFFi99[1]+RFFi99+32;
        if(T>=rHo){ c.save(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=2.5; c.setLineDash([6,7]); c.beginPath(); c.moveTo(OFFi99[0],OFFi99[1]+14); c.lineTo(OFFi99[0],yL+14); c.moveTo(P[0],OFFi99[1]+30); c.lineTo(P[0],yL+14); c.stroke(); c.setLineDash([]); c.strokeStyle=c.fillStyle='#ff8787'; c.lineWidth=6; c.beginPath(); c.moveTo(OFFi99[0]+16,yL); c.lineTo(P[0]-16,yL); c.stroke(); for(const [x,sg] of [[OFFi99[0],1],[P[0],-1]]){ c.beginPath(); c.moveTo(x,yL); c.lineTo(x+sg*22,yL-12); c.lineTo(x+sg*22,yL+12); c.closePath(); c.fill(); } c.restore(); coteFA(c,OFFi99[0],yL,P[0],yL,`3${NBSP}m`,{dec:-40,taille:44,vis:zoom(T,rHo,.35)}); }
        moustiqueFi99(c,T,P[0]+4,P[1]-30,1.05,{z:zoom(T,rHo,.35)});
        piegeTA(c,T,'A',80,580,[`dedans${NBSP}: moins de 2${NBSP}m`],rDa,rDe2,rMe+.3,{taille:80,r:40,maxW:900}); piegeTA(c,T,'C',80,666,[`sur le cercle${NBSP}: 2${NBSP}m`],rCe,rDe3,rJu+.3,{taille:80,r:40,maxW:900});
        margoFi99(c,900,520,.9,{}); parapluieFi99(c,900+63,520-126,0); bandeauFi99(c,T,[['3',rTr],['>',rPl,J],['2',rDe],[':',rHo],['hors du disque',rHo,OK]],88); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Peut-il',qPe),ph(`l’atteindre${NBSP}?`,mq("l'atteindre"))],pause:pauseQ,
    choix:[['Oui, dans le disque','oui'],['Non, hors du disque','non'],['Oui, sur le cercle','oui',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('non, hors du disque',rHo,rHo,mr('du'),mr('disque'))],suite:[] };
  poserMiniature(outils,q+6,'Le poisson<br>archer',ardoiseMini([[`un jet de 2${NBSP}m`,'#74c0fc'],[`un moustique à 3${NBSP}m${NBSP}?`,'#ffd43b']],560,310));
  return { clips,FIN,titre:"Le poisson archer",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
