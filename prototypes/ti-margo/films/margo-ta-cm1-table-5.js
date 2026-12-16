/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 20 : « Les équipes de futsal » (micro table_5), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-5-short.json.
   1 équipe de futsal = 5 joueurs. Huit équipes : A 13, B 40, C 35 → B (la moitié de 8 × 10 = 80). Commentaire : 45 joueurs, combien d'équipes ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta20).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa20(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauTa20(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un MAILLOT : (x, y) le centre, w la largeur */
function maillotTa20(c,x,y,w,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z)*w/100; c.scale(k,k); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=2.4;
  c.beginPath(); c.moveTo(-16,-42); c.quadraticCurveTo(0,-30,16,-42); c.lineTo(30,-38); c.lineTo(50,-14); c.lineTo(36,0); c.lineTo(28,-8); c.lineTo(28,42); c.lineTo(-28,42); c.lineTo(-28,-8); c.lineTo(-36,0); c.lineTo(-50,-14); c.lineTo(-30,-38); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(-27,2,54,9); c.fillRect(-27,16,54,9); c.restore(); }
/* Un JOUEUR en pied : (x, yBas), h */
function joueurTa20(c,x,yBas,h,coul,peau,{z=1,cheveux='#212529'}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(k,k); c.lineCap='round';
  c.strokeStyle=peau; c.lineWidth=8; c.beginPath(); c.moveTo(-7,-30); c.lineTo(-8,-8); c.moveTo(7,-30); c.lineTo(8,-8); c.moveTo(-15,-56); c.lineTo(-22,-38); c.moveTo(15,-56); c.lineTo(22,-38); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(-12,-16,8,8); c.fillRect(4,-16,8,8); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-9,-3.5,7.5,4,0,0,7); c.ellipse(9,-3.5,7.5,4,0,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-15,-42,30,16,4); c.fill();
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=1.6; c.beginPath(); c.roundRect(-17,-66,34,30,8); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,-81,14,0,7); c.fill(); c.fillStyle=cheveux; c.beginPath(); c.arc(0,-85,14.5,Math.PI,0); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-5,-80,1.8,0,7); c.arc(5,-80,1.8,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=1.6; c.beginPath(); c.arc(0,-76,4,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un BALLON : (x, y), r, angle */
function ballonTa20(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=r*.09; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); for(let i=0;i<5;i++){ const b=i*2*Math.PI/5-Math.PI/2; c.lineTo(Math.cos(b)*r*.36,Math.sin(b)*r*.36); } c.closePath(); c.fill();
  for(let i=0;i<5;i++){ const b=i*2*Math.PI/5-Math.PI/2; c.beginPath(); c.moveTo(Math.cos(b)*r*.36,Math.sin(b)*r*.36); c.lineTo(Math.cos(b)*r*.72,Math.sin(b)*r*.72); c.stroke(); c.beginPath(); c.arc(Math.cos(b)*r*.84,Math.sin(b)*r*.84,r*.14,0,7); c.fill(); } c.restore(); }
/* Le gymnase : mur, espalier, but, parquet et ses lignes */
function gymnaseTa20(c,yS){ c.fillStyle='#dbe4ff'; c.fillRect(-50,-50,1160,830); c.strokeStyle='#c48a4a'; c.lineWidth=8; for(let y=yS-250;y<yS-20;y+=34){ c.beginPath(); c.moveTo(20,y); c.lineTo(180,y); c.stroke(); } c.lineWidth=12; c.beginPath(); c.moveTo(20,yS-270); c.lineTo(20,yS); c.moveTo(180,yS-270); c.lineTo(180,yS); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=2.5; for(let x=740;x<=1010;x+=27){ c.beginPath(); c.moveTo(x,yS-185); c.lineTo(x,yS); c.stroke(); } for(let y=yS-185;y<=yS;y+=27){ c.beginPath(); c.moveTo(735,y); c.lineTo(1015,y); c.stroke(); } c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.moveTo(735,yS+6); c.lineTo(735,yS-190); c.lineTo(1015,yS-190); c.lineTo(1015,yS+6); c.stroke();
  c.fillStyle='#e6b36a'; c.fillRect(-50,yS,1160,500); c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.moveTo(-50,yS+40); c.lineTo(1110,yS+40); c.stroke(); c.beginPath(); c.ellipse(528,yS+270,330,90,0,0,7); c.stroke(); }

FILMS['table-5']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.415, '01-question':16.405, '01b-reponse':11.45, '02-commentaire':6.81, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-5'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const COUL=['#e03131','#1c7ed6','#2b8a3e','#f5c211','#ae3ec9','#e8590c','#0c8599','#e64980'], PEAUX=['#e0ac69','#8d5524','#f1c27d','#c68642','#a9714b'];
  const finTitre=m0('Je')-.08, tFut=m0('futsal'), tEq=m0('équipe'), t50=m0('cinq');
  const tH=mq('Huit'), t5Q=mq('cinq'), tComb=mq('Combien');
  const tHR=mr('Huit'), tFo=mr('fois'), tDix=mr('dix'), t80=mr('quatre-vingts'), tMo=mr('moitié'), t40=mr('quarante'), LA=lettreT('01b-reponse','A'), tAdd=mr('additionne'), tCi=mr('cinq'), LC=lettreT('01b-reponse','C'), tOub=mr('oublie'), tEqR=mr('équipe');
  const t45=mc('quarante-cinq'), tComC=mc('combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo et ses 4 coéquipiers */
      gymnaseTa20(c,400); for(let i=0;i<4;i++){ const t=tEq+i*.14; if(T>=t) joueurTa20(c,[410,570,730,890][i],610+(i%2)*28,250,'#1c7ed6',PEAUX[i],{z:zoom(T,t,.25),cheveux:['#212529','#212529','#a8480f','#3b2314'][i]}); }
      margoTa20(c,180,655,1.45,{maillot:'#1c7ed6'}); ballonTa20(c,290,628,32,T*2+Math.sin(T*4)*.4);
      if(T<tEq) et(c,T,tFut,'futsal',528,75,70,ROSE,1); et(c,T,tEq,T>=t50?'1 équipe = 5 joueurs':'1 équipe',528,75,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); for(let i=0;i<5;i++){ const t=com+.4+i*.08; if(T>=t) joueurTa20(c,208+i*160,445,270,'#1c7ed6',PEAUX[i],{z:zoom(T,t,.25),cheveux:i===2?'#a8480f':'#212529'}); }
      ligneTA(c,T,528,580,[['45 joueurs',t45],['=',t45],['?',tComC,J],['équipes',tComC]],96,{maxW:960}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['8',q],['×',q,J],['10',q],['=',q],['80',q]],112); ligneTA(c,T,528,255,[['la moitié de 80',q,J],['=',q],['40',q,OK]],92,{maxW:940});
      piegeTA(c,T,'A',130,430,['8 + 5 = 13'],LA,tAdd,tCi,{taille:72,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['7 × 5 = 35','une équipe oubliée'],LC,tOub,tEqR+.3,{taille:60,r:44,maxW:800}); }
    else { /* 8 maillots, un par équipe ; à la réponse, les joueurs entrent */
      c.fillStyle='#e6b36a'; c.fillRect(-50,-50,1160,830); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=7; c.beginPath(); c.moveTo(-50,437); c.lineTo(1110,437); c.stroke();
      const enR=T>=tHR-.1; for(let i=0;i<8;i++){ const x=138+(i%4)*260, y=291+Math.floor(i/4)*288, t=q+.25+i*.08; if(!enR){ if(T>=t) maillotTa20(c,x,y,205,COUL[i],zoom(T,t,.25)); continue; }
        const tj=tHR+i*.2; if(T<tj){ maillotTa20(c,x,y,205,COUL[i]); continue; } /* l'équipe : 3 devant, 2 derrière */
        for(const [k,dx,dy] of [[3,-40,-14],[4,40,-14],[0,-76,118],[1,0,118],[2,76,118]]) joueurTa20(c,x+dx,y+dy+8,128,COUL[i],PEAUX[(k+i)%5],{z:zoom(T,tj,.25)}); }
      if(!enR) bandeauTa20(c,T,[['8',tH],['×',t5Q,J],['5',t5Q],['=',tComb],['?',tComb,J]],92);
      else if(T<tMo-.1) bandeauTa20(c,T,[['8',tHR-.1],['×',tFo,J],['10',tDix],['=',t80],['80',t80]],92);
      else bandeauTa20(c,T,[['la moitié de 80',tMo-.1,J],['=',t40],['40',t40,OK]],80); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',tComb),ph(`de joueurs${NBSP}?`,mq('de'),mq('joueurs',2))],pause:pauseQ,
    choix:[['13','treize'],['40','quarante'],['35','trente-cinq']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`40${NBSP}joueurs`,t40)],suite:[] };
  poserMiniature(outils,q-.3,'8 équipes,<br>? joueurs',ardoiseMini([['1 équipe :','#ffd43b'],['5 joueurs'],['8 × 5 = ?']],560,310));
  return { clips,FIN,titre:"Les équipes de futsal",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
