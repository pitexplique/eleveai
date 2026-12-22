/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 53 : « Le caméléon » (micro algebre_nombre_inconnu), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-nombre-inconnu-short.json.
   ? × 7 = 63 : A 56, B 70, C 9 → C (63 ÷ 7 = 9). Commentaire : ? × 6 = 48.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al53).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl53(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl53(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un CAMÉLÉON sur sa branche, de profil, tête à droite : (x, yBas) les pattes, s (longueur 260 × s) ; lg = la langue (0 à 1) vers (cx, cy) en coordonnées du tableau */
function cameleonAl53(c,x,yBas,s,{lg=0,cx=0,cy=0,T=0}={}){ const bx=x+128*s, by=yBas-68*s; if(lg>0){ c.save(); c.strokeStyle='#f06595'; c.lineCap='round'; c.lineWidth=9*s; const ex=bx+(cx-bx)*lg, ey=by+(cy-by)*lg; c.beginPath(); c.moveTo(bx,by); c.lineTo(ex,ey); c.stroke(); c.fillStyle='#e64980'; c.beginPath(); c.arc(ex,ey,13*s,0,7); c.fill(); c.restore(); }
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const V='#5cb85c', VF='#2b7a2b', VC='#b2f2bb';
  c.strokeStyle=V; c.lineWidth=20; c.beginPath(); c.moveTo(-70,-52); c.quadraticCurveTo(-120,-30,-118,8); c.stroke(); c.lineWidth=14; c.beginPath(); c.arc(-100,10,18,Math.PI,Math.PI*2.9); c.stroke();
  for(const [a,b] of [[-52,-30],[-24,-8],[34,-20],[62,6]]){ c.strokeStyle=VF; c.lineWidth=15; c.beginPath(); c.moveTo(a+(b-a)*.2,-44); c.lineTo(a+12,-14); c.lineTo(b,0); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(b,0,8,0,7); c.fill(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.moveTo(-84,-46); c.quadraticCurveTo(-60,-118,10,-112); c.quadraticCurveTo(70,-108,92,-70); c.quadraticCurveTo(60,-26,0,-26); c.quadraticCurveTo(-70,-24,-84,-46); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=VF; c.lineWidth=5; for(let k=-60;k<60;k+=18){ c.beginPath(); c.moveTo(k,-108+Math.abs(k)*.08); c.lineTo(k+8,-120+Math.abs(k)*.08); c.stroke(); } c.fillStyle=VC; for(const [a,b,r] of [[-40,-70,9],[-8,-60,11],[30,-74,8],[54,-50,7],[-58,-52,6]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle=V; c.strokeStyle=VF; c.beginPath(); c.moveTo(72,-96); c.lineTo(102,-134); c.lineTo(138,-82); c.quadraticCurveTo(136,-58,108,-56); c.lineTo(78,-60); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(108,-68); c.lineTo(134,-70); c.stroke();
  c.fillStyle='#8ce99a'; c.beginPath(); c.arc(108,-90,16,0,7); c.fill(); c.stroke(); const r=Math.sin(T*1.7)*4; c.fillStyle='#212529'; c.beginPath(); c.arc(112+r,-90,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(114+r,-92,2,0,7); c.fill(); c.restore(); }
/* Un CRIQUET posé : (x, y) le bas, w ; sens = 1 (tête à droite) */
function criquetAl53(c,x,y,w,sens=-1){ c.save(); c.translate(x,y); c.scale(sens*w/60,w/60); c.lineCap='round'; c.strokeStyle='#5c4a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,-10); c.lineTo(-26,-30); c.lineTo(-30,0); c.moveTo(10,-8); c.lineTo(14,0); c.moveTo(20,-8); c.lineTo(26,0); c.moveTo(26,-18); c.quadraticCurveTo(40,-40,30,-46); c.stroke();
  c.fillStyle='#a9c23f'; c.strokeStyle='#5c4a1e'; c.lineWidth=2; c.beginPath(); c.ellipse(0,-14,26,9,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-16,8,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(27,-18,2,0,7); c.fill(); c.restore(); }
/* Un petit criquet SANS pattes, pour compter (x, y) le centre */
function miniCriAl53(c,x,y){ c.save(); c.fillStyle='#a9c23f'; c.strokeStyle='#5c4a1e'; c.lineWidth=2; c.beginPath(); c.ellipse(x-3,y,13,7,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(x+11,y-1,5,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x+12,y-2,1.6,0,7); c.fill(); c.restore(); }
/* La BRANCHE, de x0 à x1, à la hauteur y, avec des feuilles */
function brancheAl53(c,x0,x1,y,ep=22){ c.save(); c.lineCap='round'; c.strokeStyle='#6b4423'; c.lineWidth=ep; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.fillStyle='#2f9e44'; for(let a=x0+60;a<x1;a+=170){ c.beginPath(); c.ellipse(a,y+ep*.9,26,11,.5,0,7); c.fill(); } c.restore(); }
/* La FORÊT tropicale */
function jungleAl53(c){ c.fillStyle='#d3f9d8'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8ce99a'; for(const [a,b,r] of [[60,180,150],[320,120,130],[600,170,160],[900,110,150],[1080,200,120]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } c.fillStyle='#69db7c'; for(const [a,b,r] of [[180,300,120],[760,280,130]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle='#8a6a3a'; c.fillRect(-50,640,1160,140); c.fillStyle='#51cf66'; c.fillRect(-50,630,1160,24); }
/* Une CASE de jour : (x, y) le centre, w ; txt dedans */
function jourAl53(c,x,y,w,txt,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w/2,w,w,12); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-w/2,-w/2,w,w*.22,[12,12,0,0]); c.fill(); if(txt) ecrire(c,txt,0,w*.12,w*.5,coul); c.restore(); }

FILMS['nombre-inconnu']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.385, '01-question':18.325, '01b-reponse':14.67, '02-commentaire':6.14, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['nombre-inconnu'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Regarde')-.08, tCa=m0('caméléon'), tCr=m0('criquets'), tLa=m0('langue'), tLo=m0('longue');
  const qJo=mq('jour'), q7=mq('sept'), q63=mq('soixante-trois'), qCo=mq('Combien');
  const r7=mr('sept'), r63=mr('soixante-trois'), r9=mr('Neuf'), r9b=mr('Neuf',2), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rEn=mr('enlève'), r7b=mr('sept',2), rAj=mr('ajoute'), r7c=mr('sept',3), rOu=mr('oublient');
  const cCo=mc('combien'), cF=mc('fois'), c6=mc('six'), cEg=mc('égale'), c48=mc('quarante-huit');
  const CRI=[900,330];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le caméléon et sa langue */
      jungleAl53(c); brancheAl53(c,-60,1110,470); const u=T<tLa?0:Math.min(1,(T-tLa)/.25), back=T<tLa+1.2?0:Math.min(1,(T-tLa-1.2)/.3), lg=u*(1-back);
      cameleonAl53(c,420,459,1.5,{lg,cx:CRI[0],cy:CRI[1],T}); if(back<1){ const cx=back>0?420+128*1.5+(CRI[0]-420-128*1.5)*lg:CRI[0], cy=back>0?459-68*1.5+(CRI[1]-459+68*1.5)*lg:CRI[1]; if(back>0) criquetAl53(c,cx,cy+14,100); else { c.save(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(CRI[0],CRI[1]+16,80,20,0,0,7); c.fill(); c.restore(); criquetAl53(c,CRI[0],CRI[1],100); } }
      margoAl53(c,140,640,1,{coiffe:'chapeau'});
      if(T<tCr) et(c,T,tCa,'le caméléon',528,72,70,ROSE); else if(T<tLo) et(c,T,tCr,'il attrape des criquets',528,72,62,BLEU); else et(c,T,tLo,'plus longue que son corps !',528,72,58,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); ligneTA(c,T,528,330,[['?',cCo,J],['×',cF,J],['6',c6],['=',cEg],['48',c48]],170,{maxW:900});
      brancheAl53(c,60,1000,640,18); cameleonAl53(c,520,630,.85,{T}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['9',q],['×',q,J],['7',q],['=',q],['63',q]],140);
      piegeTA(c,T,'A',130,330,['63 − 7'],LA,rEn,r7b+.4,{taille:90,r:44,maxW:800}); piegeTA(c,T,'B',130,480,['63 + 7'],LB,rAj,r7c+.4,{taille:90,r:44,maxW:800});
      et(c,T,rOu,'c’est une multiplication !',528,640,60,VERT,1); }
    else if(T>=r7-.4){ /* 63 ÷ 7 = 9 */
      jungleAl53(c); brancheAl53(c,-60,1110,330); cameleonAl53(c,300,319,1.05,{T});
      for(let i=0;i<7;i++){ jourAl53(c,90+i*146,470,124,T>=r9b?'':'?','#e67700'); if(T>=r9b) for(let k=0;k<9;k++) if(T>=r9b+i*.12) miniCriAl53(c,90+i*146-38+(k%3)*38,465+Math.floor(k/3)*28); }
      if(T<r9) bandeauAl53(c,T,[['?',q],['×',q,J],['7',q],['=',q],['63',q]],96); else bandeauAl53(c,T,[['9',r9,OK],['×',r9,J],['7',r9],['=',r9],['63',r9]],96);
      if(T<r9) et(c,T,r63,`63 ÷ 7${NBSP}= ?`,528,625,62,BLEU); else et(c,T,r9,`63 ÷ 7 = 9`,528,625,66,VERT,1); }
    else { /* 7 jours, 63 criquets */
      jungleAl53(c); brancheAl53(c,-60,1110,330); cameleonAl53(c,300,319,1.05,{T});
      for(let i=0;i<7;i++){ const t=q7+i*.08; if(T>=t) jourAl53(c,90+i*146,470,124,T>=qCo?'?':'','#e67700',zoom(T,t,.25)); }
      et(c,T,q63,'en 7 jours : 63 criquets',528,625,58,BLEU);
      bandeauAl53(c,T,[['?',qCo,J],['×',qCo+.15,J],['7',qCo+.25],['=',qCo+.35],['63',qCo+.45]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',qCo),ph(`par jour${NBSP}?`,mq('par'),mq('jour',2))],pause:pauseQ,
    choix:[['56','cinquante-six'],['70','soixante-dix'],['9','neuf']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`9${NBSP}criquets`,r9b)],suite:[] };
  poserMiniature(outils,q-.3,'Le nombre<br>caché ?',ardoiseMini([['7 jours','#ffd43b'],['63 criquets'],['? × 7 = 63']],560,310));
  return { clips,FIN,titre:"Le caméléon",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
