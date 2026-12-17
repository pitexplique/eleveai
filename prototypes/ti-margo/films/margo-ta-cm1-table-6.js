/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 21 : « Les flocons de neige » (micro table_6), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-6-short.json.
   Un flocon = 6 branches. Huit flocons : A 48, B 14, C 40 → A (5 × 8 = 40, 40 + 8 = 48). Commentaire : 6 flocons, combien de branches ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta21).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa21(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauTa21(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un FLOCON à 6 branches : (x, y) le centre, r ; on = nombre de branches éclairées en bleu vif, jaune = la 6e en jaune ; coul = les autres */
function floconTa21(c,x,y,r,{coul='#e7f5ff',on=0,jaune=false,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z)*r/100; c.scale(k,k); c.lineCap='round'; c.lineJoin='round';
  for(let i=0;i<6;i++){ c.save(); c.rotate(i*Math.PI/3); const al=i<on, j=al&&jaune&&i===5; c.strokeStyle=j?'#ffd43b':al?'#4dabf7':coul; c.lineWidth=al?13:10; c.beginPath(); c.moveTo(0,-14); c.lineTo(0,-96); c.moveTo(-24,-84); c.lineTo(0,-62); c.lineTo(24,-84); c.moveTo(-18,-54); c.lineTo(0,-38); c.lineTo(18,-54); c.stroke(); c.restore(); }
  c.fillStyle=coul; c.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.lineTo(Math.sin(a)*20,-Math.cos(a)*20); } c.closePath(); c.fill(); c.restore(); }
/* La neige qui tombe */
function neigeTa21(c,T,n=46){ c.fillStyle='#fff'; for(let i=0;i<n;i++){ const h=k=>{ const v=Math.sin(i*12.9898+k*78.233)*43758.5453; return v-Math.floor(v); }; const x=h(1)*1100-20+Math.sin(T+i)*14, y=(h(2)*780+T*(34+h(3)*40))%780-20; c.beginPath(); c.arc(x,y,4+h(4)*6,0,7); c.fill(); } }
/* Le paysage d'hiver */
function hiverTa21(c){ c.fillStyle='#91b8dc'; c.fillRect(-50,-50,1160,830); c.fillStyle='#dceaf7'; c.beginPath(); c.ellipse(220,600,470,170,0,0,7); c.ellipse(860,590,480,150,0,0,7); c.fill(); c.fillStyle='#f8fbff'; c.fillRect(-50,590,1160,300);
  for(const [x,y,h] of [[88,530,230],[985,520,210]]){ c.fillStyle='#7a4b22'; c.fillRect(x-11,y-22,22,44); for(let i=0;i<3;i++){ c.fillStyle='#2b6b4f'; const w=h*(.62-i*.14), yy=y-20-i*h*.26; c.beginPath(); c.moveTo(x-w/2,yy); c.lineTo(x,yy-h*.42); c.lineTo(x+w/2,yy); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.17,yy-h*.28); c.lineTo(x,yy-h*.42); c.lineTo(x+w*.17,yy-h*.28); c.quadraticCurveTo(x,yy-h*.2,x-w*.17,yy-h*.28); c.fill(); } } }
/* La MANCHE du manteau, tendue vers la droite : la main verte, le bord en laine, les plis */
function mancheTa21(c){ c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=34; for(const a of [-64,-22,22,64]){ c.beginPath(); c.moveTo(985,435+a*.7); c.lineTo(1048,435+a*1.35); c.stroke(); } c.strokeStyle='#7cc242'; c.lineWidth=27; for(const a of [-64,-22,22,64]){ c.beginPath(); c.moveTo(985,435+a*.7); c.lineTo(1048,435+a*1.35); c.stroke(); } c.fillStyle='#7cc242'; c.beginPath(); c.ellipse(975,435,46,82,0,0,7); c.fill();
  c.fillStyle='#8f2742'; c.strokeStyle='#4a0f1f'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,172); c.lineTo(905,212); c.lineTo(905,668); c.lineTo(-60,704); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f1e3cf'; c.strokeStyle='#b59b78'; c.beginPath(); c.roundRect(888,200,78,480,30); c.fill(); c.stroke(); c.lineWidth=4; for(const x of [908,927,946]){ c.beginPath(); c.moveTo(x,222); c.lineTo(x,658); c.stroke(); } }

FILMS['table-6']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.36, '01-question':16.54, '01b-reponse':11.645, '02-commentaire':5.775, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-6'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Il')-.08, tFl=m0('flocon'), tIl=m0('il',2), tSix0=m0('six');
  const t8=mq('Huit'), tSixQ=mq('six'), tComb=mq('Combien');
  const tCi=mr('Cinq'), tFo=mr('fois'), tH1=mr('huit'), t40=mr('quarante'), tPl=mr('plus'), tH2=mr('huit',2), t48=mr('quarante-huit'), LB=lettreT('01b-reponse','B'), tAdd=mr('additionne'), tSiR=mr('six'), LC=lettreT('01b-reponse','C'), tOub=mr('oublie'), tDer=mr('dernier');
  const tComC=mc('combien'), tSiC=mc('six');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo regarde un flocon à la loupe */
      hiverTa21(c); neigeTa21(c,T); margoTa21(c,205,690,1.6,{coiffe:'bonnet',echarpe:'#f5a50a'});
      const lx=690, ly=390; c.strokeStyle='#7a4b22'; c.lineWidth=34; c.lineCap='round'; c.beginPath(); c.moveTo(lx-172,ly+128); c.lineTo(332,487); c.stroke(); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.arc(322,474,24,0,7); c.fill(); c.stroke();
      c.fillStyle='#1c3f7a'; c.strokeStyle='#ced4da'; c.lineWidth=22; c.beginPath(); c.arc(lx,ly,214,0,7); c.fill(); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(lx,ly,226,0,7); c.stroke();
      const n=T<tSix0?0:Math.min(6,1+Math.floor((T-tSix0)/.12)); floconTa21(c,lx,ly,180,{on:n}); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=12; c.beginPath(); c.arc(lx,ly,186,Math.PI*1.12,Math.PI*1.36); c.stroke();
      et(c,T,tFl,T>=tSix0?'1 flocon = 6 branches':'1 flocon',528,72,70,ROSE,1); }
    else if(T>=com){ /* à toi : 6 flocons */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); for(let i=0;i<6;i++){ const t=tSiC-.2+i*.08; if(T>=t) floconTa21(c,108+i*168,320,72,{z:zoom(T,t,.25)}); }
      ligneTA(c,T,528,560,[['6 flocons',tSiC],['=',tSiC],['?',tComC,J],['branches',tSiC]],100,{maxW:960}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['5',q],['×',q,J],['8',q],['=',q],['40',q]],112); ligneTA(c,T,528,255,[['40',q],['+',q,J],['8',q],['=',q],['48',q,OK]],124);
      piegeTA(c,T,'B',130,430,['8 + 6 = 14'],LB,tAdd,tSiR,{taille:72,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['seulement 5 × 8 = 40'],LC,tOub,tDer+.3,{taille:68,r:44,maxW:800}); }
    else { /* 8 flocons sur la manche ; à la réponse, 5 branches puis la sixième */
      c.fillStyle='#a5c8e6'; c.fillRect(-50,-50,1160,830); neigeTa21(c,T,30); mancheTa21(c);
      for(let i=0;i<8;i++){ const t=t8+i*.08, tb=tCi+i*.12; if(T>=t) floconTa21(c,118+(i%4)*216,322+Math.floor(i/4)*232,94,{z:zoom(T,t,.25),on:T>=tPl?6:T>=tb?5:0,jaune:true}); }
      if(T<tCi-.1) bandeauTa21(c,T,[['8',t8],['×',tSixQ,J],['6',tSixQ],['=',tComb],['?',tComb,J]],92);
      else if(T<tPl-.1) bandeauTa21(c,T,[['5',tCi-.1],['×',tFo,J],['8',tH1],['=',t40],['40',t40]],92);
      else bandeauTa21(c,T,[['40',tPl-.1],['+',tPl,J],['8',tH2,J],['=',t48],['48',t48,OK]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`de branches${NBSP}?`,mq('de'),mq('branches',2))],pause:pauseQ,
    choix:[['48','quarante-huit'],['14','quatorze'],['40','quarante']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`48${NBSP}branches`,t48)],suite:[] };
  poserMiniature(outils,q-.3,'8 flocons,<br>? branches',ardoiseMini([['1 flocon :','#ffd43b'],['6 branches'],['8 × 6 = ?']],560,310));
  return { clips,FIN,titre:"Les flocons de neige",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
