/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 19 : « Les dromadaires » (micro table_4), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-4-short.json.
   Un dromadaire a 4 pattes (et une seule bosse). Neuf dromadaires : A 18, B 36, C 13 → B (9 → 18 → 36). Commentaire : 28 pattes, combien de dromadaires ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta19).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa19(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauTa19(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un DROMADAIRE de profil, tourné vers la droite, une bosse, 4 pattes (les 2 du fond plus sombres) : (x, yBas), w ; lueur = ses pattes éclairées ; tapis */
function dromaTa19(c,x,yBas,w,{z=1,lueur=0,tapis='#e03131',pas=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*w/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; const R='#d9a05b', S='#a86f32', N='#6b421a';
  const patte=(px,d,fond)=>{ const f=()=>{ c.beginPath(); c.moveTo(px,-40); c.lineTo(px+d*.4,-21); c.lineTo(px+d,-3); c.stroke(); };
    if(lueur>0){ c.strokeStyle=`rgba(255,236,60,${lueur})`; c.lineWidth=12; f(); } c.strokeStyle=N; c.lineWidth=7.4; f(); c.strokeStyle=fond?S:R; c.lineWidth=5.4; f(); c.fillStyle=fond?S:R; c.strokeStyle=N; c.lineWidth=1; c.beginPath(); c.ellipse(px+d+1.2,-2.4,4.6,2.6,0,0,7); c.fill(); c.stroke(); };
  const o=Math.sin(pas)*3; patte(-13,-o,true); patte(21,o,true);
  c.strokeStyle=N; c.lineWidth=2.4; c.beginPath(); c.moveTo(-34,-50); c.quadraticCurveTo(-41,-42,-38,-31); c.stroke();
  patte(-26,o,false); patte(9,-o,false);
  c.fillStyle=R; c.strokeStyle=N; c.lineWidth=1.3; c.beginPath(); c.moveTo(-35,-46); c.quadraticCurveTo(-35,-60,-22,-61); c.quadraticCurveTo(-14,-62,-10,-74); c.quadraticCurveTo(-4,-86,3,-74); c.quadraticCurveTo(7,-62,16,-59); c.quadraticCurveTo(27,-57,30,-72); c.quadraticCurveTo(31,-86,36,-91);
  c.quadraticCurveTo(39,-95,44,-92); c.lineTo(52,-87); c.quadraticCurveTo(55,-82,50,-80); c.lineTo(41,-79); c.quadraticCurveTo(40,-60,30,-47); c.quadraticCurveTo(24,-38,10,-37); c.lineTo(-24,-37); c.quadraticCurveTo(-34,-37,-35,-46); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=R; c.beginPath(); c.ellipse(37,-94,2,3.6,-.4,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(44,-87.5,1.6,0,7); c.fill(); c.lineWidth=1.1; c.beginPath(); c.moveTo(52,-83); c.lineTo(47,-82.5); c.stroke();
  c.fillStyle=tapis; c.strokeStyle='#5c1010'; c.beginPath(); c.moveTo(-14,-64); c.quadraticCurveTo(-4,-60,8,-64); c.lineTo(10,-46); c.lineTo(-16,-46); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ffe066'; c.lineWidth=1.8; c.beginPath(); c.moveTo(-14.5,-51); c.lineTo(8.5,-51); c.stroke();
  c.restore(); }
/* Les dunes au soleil */
function dunesTa19(c,yH){ c.fillStyle='#ffe8b3'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff9db'; c.beginPath(); c.arc(988,95,46,0,7); c.fill(); c.fillStyle='#f5cf86'; c.beginPath(); c.ellipse(230,yH+70,520,150,0,0,7); c.ellipse(900,yH+90,500,130,0,0,7); c.fill(); c.fillStyle='#eebc6a'; c.fillRect(-50,yH+50,1160,800); }

FILMS['table-4']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.05, '01-question':14.585, '01b-reponse':12.485, '02-commentaire':6.125, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-4'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const TAPIS=['#e03131','#1c7ed6','#2b8a3e','#ae3ec9','#0c8599','#c2255c','#5f3dc4','#d9480f','#364fc7'];
  const finTitre=m0('Une')-.08, tDro=m0('dromadaire'), tQu0=m0('quatre');
  const t9=mq('Neuf'), tComb=mq('Combien');
  const tLe=mr('Le'), t18=mr('dix-huit'), t36=mr('trente-six'), LA=lettreT('01b-reponse','A'), tOub=mr('oublie'), tDb3=mr('double',3), LC=lettreT('01b-reponse','C'), tAdd=mr('additionne'), tQuR=mr('quatre');
  const tComC=mc('combien'), t28=mc('vingt-huit');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo et un dromadaire */
      dunesTa19(c,480); dromaTa19(c,670,668,500,{lueur:T>=tQu0?1:0}); margoTa19(c,180,690,1.5,{coiffe:'foulard'});
      et(c,T,tDro,T>=tQu0?`1 dromadaire = 4 pattes`:'1 dromadaire',500,75,66,ROSE,1); }
    else if(T>=com){ /* à toi */
      dunesTa19(c,330); et(c,T,com+.2,`À toi${NBSP}!`,528,75,62,ORANGE); if(T>=tComC) dromaTa19(c,528,480,350,{z:zoom(T,tComC,.3)});
      if(T>=Math.min(t28,tComC)){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(40,530,976,150,40); c.fill(); } ligneTA(c,T,528,607,[['28 pattes',t28],['=',t28],['?',tComC,J],['dromadaires',tComC]],88,{maxW:900}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); chaineTA(c,T,528,255,[['9',q],['18',q],['36',q]],{taille:150,maxW:900});
      piegeTA(c,T,'A',130,440,[`18${NBSP}: un seul double`],LA,tOub,tDb3,{taille:66,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['9 + 4 = 13'],LC,tAdd,tQuR,{taille:72,r:44,maxW:800}); }
    else { /* la caravane : 9 dromadaires en file sur les crêtes */
      c.fillStyle='#ffe8b3'; c.fillRect(-50,-50,1160,830); for(let l=0;l<3;l++){ c.fillStyle=['#f7d794','#f1c376','#eab25c'][l]; c.beginPath(); c.moveTo(-50,325+l*188); c.quadraticCurveTo(528,312+l*188,1110,325+l*188); c.lineTo(1110,800); c.lineTo(-50,800); c.closePath(); c.fill(); }
      for(let i=0;i<9;i++){ const t=q+.25+i*.08; if(T>=t) dromaTa19(c,185+(i%3)*340,336+Math.floor(i/3)*186,184,{z:zoom(T,t,.25),tapis:TAPIS[i],lueur:T>=tLe&&T>=tLe+i*.18?1:0,pas:T<r?T*3+i:i}); }
      if(T<tLe-.1) bandeauTa19(c,T,[['9',t9],['×',t9+.5,J],['4',t9+.7],['=',tComb],['?',tComb,J]],92);
      else bandeauTa19(c,T,[['9',tLe],['→',t18,J],['18',t18],['→',t36,J],['36',t36,OK]],100); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`de pattes${NBSP}?`,mq('de'),mq('pattes'))],pause:pauseQ,
    choix:[['18','dix-huit'],['36','trente-six'],['13','treize']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`36${NBSP}pattes`,t36)],suite:[] };
  poserMiniature(outils,q-.3,'9 dromadaires,<br>? pattes',ardoiseMini([['1 dromadaire :','#ffd43b'],['4 pattes'],['9 × 4 = ?']],560,310));
  return { clips,FIN,titre:"Les dromadaires",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
