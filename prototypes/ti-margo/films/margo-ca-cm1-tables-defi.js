/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 28 : « Les étoiles de mer » (micro tables_defi), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-tables-defi-short.json.
   1 étoile de mer = 5 bras, 1 pieuvre = 8 bras. 7 étoiles et 2 pieuvres : A 51, B 35, C 45 → A (35 + 16). Commentaire : 3 étoiles et 5 pieuvres (15 + 40 = 55).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca28).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa28(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une ÉTOILE DE MER : (x, y) le centre, r ; 5 bras arrondis */
function etoileCa28(c,x,y,r,{z=1,coul='#f76707',rot=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(rot); const k=Math.min(1.06,z)*r/100; c.scale(k,k); c.lineJoin='round'; c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, R=i%2?36:88; i?c.lineTo(Math.cos(a)*R,Math.sin(a)*R):c.moveTo(Math.cos(a)*R,Math.sin(a)*R); } c.closePath();
  c.strokeStyle='#7a2e04'; c.lineWidth=30; c.stroke(); c.strokeStyle=coul; c.lineWidth=20; c.stroke(); c.fillStyle=coul; c.fill(); c.fillStyle='#ffd8a8'; for(let i=0;i<5;i++){ const a=-Math.PI/2+i*Math.PI*.4; for(const q of [28,46,64,80]){ c.beginPath(); c.arc(Math.cos(a)*q,Math.sin(a)*q,6-q*.035,0,7); c.fill(); } }
  c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*13,-8,9,0,7); c.fill(); } c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*13,-7,4.6,0,7); c.fill(); } c.strokeStyle='#5c1f0e'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.arc(0,7,9,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une PIEUVRE : (x, y) le milieu, w la largeur ; 8 bras bien séparés, en éventail */
function pieuvreCa28(c,x,y,w,{z=1,u=0,coul='#ae3ec9'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z)*w/300; c.scale(k,k); c.lineCap='round'; c.lineJoin='round';
  for(const [cl,ep] of [['#4a1259',26],[coul,17]]) for(let i=0;i<8;i++){ const q=i-3.5, sg=Math.sign(q), xe=q*36, ye=118-Math.abs(q)*Math.abs(q)*5.5+Math.sin(u*2+i)*3; c.strokeStyle=cl; c.lineWidth=ep; c.beginPath(); c.moveTo(q*15,10); c.quadraticCurveTo(q*34,40,xe,ye-16); c.quadraticCurveTo(xe+sg*2,ye+10,xe+sg*15,ye+2); c.stroke(); }
  c.fillStyle=coul; c.strokeStyle='#4a1259'; c.lineWidth=5; c.beginPath(); c.moveTo(-58,22); c.bezierCurveTo(-92,-40,-78,-120,0,-122); c.bezierCurveTo(78,-120,92,-40,58,22); c.quadraticCurveTo(0,44,-58,22); c.closePath(); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(sg*25,-28,17,0,7); c.fill(); c.lineWidth=3; c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*25,-25,8.5,0,7); c.fill(); } c.lineWidth=5; c.beginPath(); c.arc(0,-6,13,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le FOND de la mer : eau claire, sable, rochers, bulles */
function merCa28(c,T,sable=600){ c.fillStyle='#4dabd6'; c.fillRect(-50,-50,1160,850); c.fillStyle='rgba(255,255,255,.13)'; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(120+i*260,-50); c.lineTo(200+i*260,-50); c.lineTo(90+i*260,sable); c.lineTo(-40+i*260,sable); c.closePath(); c.fill(); }
  c.fillStyle='#ecd9a8'; c.beginPath(); c.moveTo(-50,sable+20); c.quadraticCurveTo(260,sable-30,560,sable+10); c.quadraticCurveTo(820,sable+35,1110,sable-10); c.lineTo(1110,820); c.lineTo(-50,820); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.65)'; c.lineWidth=4; for(let i=0;i<8;i++){ const y=((i*173-T*26)%sable+sable)%sable; c.beginPath(); c.arc(30+(i*317)%1000,y,7+i%3*4,0,7); c.stroke(); } }
function rocheCa28(c,x,y,w,h){ c.save(); c.fillStyle='#5f7486'; c.strokeStyle='#2f3e4c'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,y); c.bezierCurveTo(x-w*.5,y-h*.8,x-w*.2,y-h*1.05,x+w*.05,y-h*.94); c.bezierCurveTo(x+w*.4,y-h*.9,x+w*.5,y-h*.3,x+w/2,y); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Ti Margo sous l'eau : masque et tuba */
function margoMasqueCa28(c,x,yBas,s){ margoCa28(c,x,yBas,s); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; for(const [k,e] of [['#8a3a00',15],['#ff922b',9]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(20,-146); c.quadraticCurveTo(-34,-138,-36,-190); c.lineTo(-38,-272); c.stroke(); }
  c.strokeStyle='#0b3a5c'; c.lineWidth=6; c.beginPath(); c.moveTo(-14,-196); c.lineTo(-34,-190); c.stroke(); c.fillStyle='rgba(190,235,255,.35)'; c.strokeStyle='#1971c2'; c.lineWidth=8; c.beginPath(); c.roundRect(-17,-219,81,47,17); c.fill(); c.stroke(); c.restore(); }
const COULCa28=['#f76707','#e8590c','#fd7e14','#f76707','#e03131','#fd7e14','#e8590c'];

FILMS['tables-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.92, '01-question':16.24, '01b-reponse':14.98, '02-commentaire':7.86, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tables-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Sous')-.08, tEt=m0('étoile'), t5=m0('cinq'), tPi=m0('pieuvre'), t8=m0('huit');
  const t7=mq('sept'), t2=mq('deux'), tComb=mq('Combien');
  const tS=mr('Sept'), tC5=mr('cinq'), t35=mr('trente-cinq'), tD=mr('Deux'), tH=mr('huit'), t16=mr('seize'), tEn=mr('En'), t51=mr('cinquante'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tPiR=mr('pieuvres'), tDo=mr('donne'), tTo=mr('monde');
  const t3c=mc('trois'), t5c=mc('cinq'), tCc=mc('Combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : sous l'eau */
      merCa28(c,T); rocheCa28(c,590,650,300,170); rocheCa28(c,960,680,240,120); margoMasqueCa28(c,212,690,1.85);
      if(T>=tEt) etoileCa28(c,565,405,128,{z:zoom(T,tEt,.4)}); if(T>=tPi) pieuvreCa28(c,880,415,280,{z:zoom(T,tPi,.4),u:T});
      et(c,T,tEt,T>=t5?'5 bras':'étoile de mer',T>=t5?565:525,170,T>=t5?64:56,ORANGE,T>=t5?1:0); et(c,T,tPi,T>=t8?'8 bras':'pieuvre',885,170,T>=t8?64:56,ROSE,T>=t8?1:0); }
    else if(T>=com){ /* à toi */
      merCa28(c,T,640); et(c,T,com+.2,`À toi${NBSP}!`,170,70,60,ORANGE); for(let i=0;i<3;i++) if(T>=t3c) etoileCa28(c,420+i*205,150,88,{z:zoom(T,t3c+i*.1,.3),coul:COULCa28[i]}); for(let i=0;i<5;i++) if(T>=t5c) pieuvreCa28(c,528+(i-2)*204,400,178,{z:zoom(T,t5c+i*.1,.3),u:T+i}); et(c,T,tCc,'? bras',528,630,84,ROSE,1); }
    else if(T>=tS-.12){ /* 35 + 16 = 51, puis les deux pièges */
      ardoise(c); etoileCa28(c,115,88,70); ligneTA(c,T,590,88,[['7',tS],['×',tS+.3,J],['5',tC5],['=',t35],['35',t35,'#ffc078']],120);
      if(T>=tD) pieuvreCa28(c,115,240,160,{z:zoom(T,tD,.3)}); ligneTA(c,T,590,232,[['2',tD],['×',tD+.2,J],['8',tH],['=',t16],['16',t16,'#e599f7']],120); ligneTA(c,T,528,395,[['35',tEn,'#ffc078'],['+',tEn+.1,J],['16',tEn+.2,'#e599f7'],['=',t51],['51',t51,OK]],136);
      piegeTA(c,T,'B',110,540,[`35${NBSP}: sans les pieuvres`],LB,tOu,tPiR+.4,{taille:70,r:42,maxW:820}); piegeTA(c,T,'C',110,650,['9 × 5 = 45'],LC,tDo,tTo,{taille:70,r:42,maxW:820}); }
    else { /* 7 étoiles de mer et 2 pieuvres */
      merCa28(c,T,650); et(c,T,q+.15,`étoile${NBSP}: 5 bras`,300,60,52,ORANGE); et(c,T,q+.15,`pieuvre${NBSP}: 8 bras`,810,60,52,ROSE);
      for(let i=0;i<7;i++){ const l=i<2?0:i<5?1:2, n=[2,3,2][l], j=i-[0,2,5][l], t=t7+i*.08; if(T>=t) etoileCa28(c,308+(j-(n-1)/2)*195,208+l*188,84,{z:zoom(T,t,.25),coul:COULCa28[i],rot:(i%3-1)*.16}); }
      for(let i=0;i<2;i++){ const t=t2+i*.12; if(T>=t) pieuvreCa28(c,825,250+i*292,300,{z:zoom(T,t,.25),u:T+i}); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de bras',tComb,mq('de',2),mq('bras')),ph(`en tout${NBSP}?`,mq('en'),mq('tout'))],pause:pauseQ,
    choix:[['51','cinquante'],['35','trente-cinq'],['45','quarante-cinq']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`51${NBSP}bras`,t51)],suite:[] };
  poserMiniature(outils,q-.3,'7 étoiles de mer,<br>2 pieuvres : ? bras',ardoiseMini([['étoile : 5 bras','#ffc078'],['pieuvre : 8 bras','#e599f7'],['en tout : ?']],560,310));
  return { clips,FIN,titre:"Les étoiles de mer",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
