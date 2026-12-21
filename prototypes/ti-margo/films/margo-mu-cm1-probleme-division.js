/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 49 : « Les lucioles » (micro division_probleme), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-probleme-division-short.json.
   96 lucioles, 8 buissons : A 88, B 12, C 768 → B (96 ÷ 8 = 12). Commentaire : 63 ÷ 7.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu49).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu49(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu49(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une LUCIOLE : (x, y), r = le rayon de sa lumière ; ecl = 0..1, son éclat */
function lucioleMu49(c,x,y,r,ecl=1,z=1){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.fillStyle=`rgba(190,255,90,${.1+.22*ecl})`; c.beginPath(); c.arc(x,y,r*2,0,7); c.fill(); c.fillStyle='#8a6d3b'; c.beginPath(); c.ellipse(x,y-r*.72,r*.5,r*.78,0,0,7); c.fill(); c.fillStyle=ecl>.4?'#eaff7b':'#b6d94c'; c.beginPath(); c.arc(x,y+r*.25,r*.72,0,7); c.fill(); c.restore(); }
/* Un BUISSON : (x, yBas), w, h */
function buissonMu49(c,x,yBas,w,h,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#1d5c38'; c.strokeStyle='#0e3520'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.46,0); c.quadraticCurveTo(-w*.56,-h*.34,-w*.4,-h*.52); c.quadraticCurveTo(-w*.38,-h*.86,-w*.14,-h*.86); c.quadraticCurveTo(0,-h*1.1,w*.16,-h*.86); c.quadraticCurveTo(w*.4,-h*.84,w*.4,-h*.52); c.quadraticCurveTo(w*.56,-h*.34,w*.46,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le JARDIN la nuit ; yS = le bas du ciel */
function nuitMu49(c,yS){ c.fillStyle='#16244a'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff3bf'; for(let i=0;i<26;i++){ c.beginPath(); c.arc((i*197)%1056,14+(i*61)%Math.max(30,yS-30),1.6+i%3,0,7); c.fill(); } c.fillStyle='#123322'; c.fillRect(-50,yS,1160,830); }
const ECLMu49=(T,i)=>(Math.sin(T*2.1+i*1.9)+1)/2;

FILMS['probleme-division']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.51, '01-question':17.57, '01b-reponse':11.83, '02-commentaire':6.155, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-division'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('La')-.08, tNu=m0('nuit'), tLu=m0('lucioles'), t8=m0('huit');
  const t96=mq('quatre-vingt-seize'), tCh=mq('chaque'), tComb=mq('Combien');
  const t96r=mr('Quatre-vingt-seize'), tD=mr('divisé'), t8r=mr('huit'), t12=mr('douze'), t8b=mr('huit',2), tF=mr('fois'), t12b=mr('douze',2), t96b=mr('quatre-vingt-seize',2), LA=lettreT('01b-reponse','A'), LC=lettreT('01b-reponse','C'), tEn=mr('enlève'), t8c=mr('huit',3), tMu=mr('multiplie');
  const t63=mc('soixante-trois'), t7=mc('sept');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le jardin la nuit */
      nuitMu49(c,330); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(930,70,42,0,7); c.fill(); c.fillStyle='#16244a'; c.beginPath(); c.arc(912,60,36,0,7); c.fill(); const X=i=>i<4?390+i*180:440+(i-4)*168, Y=i=>i<4?440:660;
      for(let i=0;i<8;i++){ buissonMu49(c,X(i),Y(i),i<4?164:170,i<4?140:150); } if(T>=tLu-.3) for(let i=0;i<40;i++){ const g=i%8, [a,b]=[[-46,-46],[2,-92],[44,-40],[-20,-18],[24,-68]][Math.floor(i/8)]; lucioleMu49(c,X(g)+a+(g%3-1)*6,Y(g)+b-6+(g%2)*8,8.5,ECLMu49(T,i),zoom(T,tLu-.3+i*.03,.4)); }
      margoMu49(c,184,690,1.6,{}); if(T<tLu) et(c,T,tNu,'la nuit tombe',470,90,66,BLEU); else if(T<t8) et(c,T,tLu,'les lucioles',470,90,70,VERT); else et(c,T,t8,'8 buissons',470,90,76,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,68,66,ORANGE); for(let i=0;i<7;i++){ const t=t7+i*.07; if(T>=t){ buissonMu49(c,96+i*144,300,134,140,zoom(T,t,.3)); ecrire(c,'?',96+i*144,238,72,'#ffd43b'); } } et(c,T,t63,'63 lucioles',280,390,70,VERT); et(c,T,t7,'7 buissons',780,390,70,BLEU); ligneTA(c,T,528,575,[['63',t63],['÷',t7-.2,J],['7',t7],['=',t7+.4],['?',t7+.5,J]],180); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['96',q],['÷',q,J],['8',q],['=',q],['12',q,OK]],140);
      piegeTA(c,T,'A',130,350,['96 − 8 = 88'],LA,tEn,t8c+.4,{taille:92,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['96 × 8 = 768'],LC,tMu,tMu+.5,{taille:92,r:44,maxW:800}); }
    else if(T>=t96r-.1){ /* huit buissons de douze lucioles */
      nuitMu49(c,60); for(let i=0;i<8;i++) buissonMu49(c,70+i*131,236,124,196); for(let i=0;i<96;i++){ const g=i%8, n=Math.floor(i/8), t=t96r+i*.022; if(T>=t) lucioleMu49(c,70+g*131+(n%3-1)*31,104+Math.floor(n/3)*36,8.5,.55+.45*ECLMu49(T,i),zoom(T,t,.2)); }
      c.fillStyle='#1f3b2c'; c.fillRect(-50,252,1160,520); ligneTA(c,T,528,338,[['96',t96r],['÷',tD,J],['8',t8r],['=',t12-.05],['12',t12,OK]],140); ligneTA(c,T,528,486,[['8',t8b],['×',tF,J],['12',t12b],['=',t96b-.05],['96',t96b]],140); et(c,T,t12+.4,'12 lucioles par buisson',528,634,72,VERT); }
    else { /* 96 lucioles, 8 buissons */
      nuitMu49(c,440); for(let i=0;i<96;i++){ const t=t96+i*.012; if(T>=t) lucioleMu49(c,56+(i%16)*63,182+Math.floor(i/16)*46,10,.4+.6*ECLMu49(T,i),zoom(T,t,.2)); }
      for(let i=0;i<8;i++){ buissonMu49(c,70+i*131,606,122,132); if(T>=tComb) ecrire(c,'?',70+i*131,548,70,'#ffd43b'); }
      bandeauMu49(c,T,[['96',t96],['÷',tCh+.1,J],['8',tCh+.2],['=',tComb],['?',tComb+.1,J]],96); et(c,T,t96+.7,'96 lucioles',280,662,56,VERT); et(c,T,tCh+.2,'8 buissons',780,662,56,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph("Combien",tComb),ph(`par buisson${NBSP}?`,mq('par'),mq('buisson',2))],pause:pauseQ,
    choix:[['88','quatre-vingt-huit'],['12','douze'],['768','sept']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`12${NBSP}lucioles`,t12)],suite:[] };
  poserMiniature(outils,q-.3,'96 ÷ 8<br>lucioles ?',ardoiseMini([['96 lucioles','#ffd43b'],['8 buissons'],['96 ÷ 8 = ?']],560,310));
  return { clips,FIN,titre:"Les lucioles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
