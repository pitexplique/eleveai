/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 41 : « Les gorilles » (micro multiplication_puissance_dix), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-fois-10-100-1000-short.json.
   18 kg de plantes par jour, 100 jours : A 180, B 18 000, C 1 800 → C (deux rangs). Commentaire : 150 × 10 (éléphant).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu41).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu41(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu41(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* La FORÊT dense, sol à yS */
function foretMu41(c,yS){ c.fillStyle='#b7e4c7'; c.fillRect(-50,-50,1160,830); for(const [x,w] of [[60,46],[250,34],[470,40],[700,34],[890,44],[1030,36]]){ c.fillStyle='#7a5230'; c.fillRect(x-w/2,60,w,yS-40); } for(const [k,y,r] of [['#40916c',40,96],['#2d6a4f',-6,92]]){ c.fillStyle=k; for(let i=0;i<9;i++){ c.beginPath(); c.arc(-10+i*136+(y>0?0:60),y,r,0,7); c.fill(); } } c.fillStyle='#52a566'; for(let i=0;i<10;i++){ c.beginPath(); c.arc(-20+i*124,yS+6,66,0,7); c.fill(); } c.fillStyle='#74b84f'; c.fillRect(-50,yS,1160,500); }
/* Une FOUGÈRE : (x, yBas), h */
function fougereMu41(c,x,yBas,h){ c.save(); c.translate(x,yBas); c.lineCap='round'; for(const a of [-1.05,-.62,-.2,.24,.66,1.08]){ c.save(); c.rotate(a); c.strokeStyle='#1b6b3a'; c.lineWidth=h*.03; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke(); c.fillStyle=Math.abs(a)>.5?'#2b8a3e':'#37a04f'; for(let i=1;i<9;i++) for(const g of [-1,1]){ const l=h*.24*(1-i/10.5); c.beginPath(); c.ellipse(g*l*.55,-h*i/9.2,l*.6,h*.036,g*-.45,0,7); c.fill(); } c.restore(); } c.restore(); }
/* Un GORILLE assis, de face, qui mâchonne une branche : (x, yBas), s */
function gorilleMu41(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const N='#343a40', D='#212529', P='#5c636a', m=Math.sin(T*3.2)*3, b=Math.sin(T*1.1)*8;
  c.strokeStyle=N; c.lineWidth=74; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*80,-96); c.quadraticCurveTo(g*190,-120,g*150,-34); c.stroke(); c.fillStyle=P; c.beginPath(); c.ellipse(g*150,-22,46,24,0,0,7); c.fill(); c.strokeStyle=D; c.lineWidth=4; for(const k of [-16,2,20]){ c.beginPath(); c.moveTo(g*150+k,-8); c.lineTo(g*150+k,-20); c.stroke(); } c.strokeStyle=N; c.lineWidth=74; }
  c.fillStyle=N; c.beginPath(); c.ellipse(0,-190,146,176,0,0,7); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.ellipse(0,-196,92,112,0,0,7); c.fill();
  c.strokeStyle=N; c.lineWidth=66; c.beginPath(); c.moveTo(-118,-296); c.quadraticCurveTo(-216,-190,-140,-104); c.stroke(); c.fillStyle=P; c.beginPath(); c.ellipse(-132,-92,34,28,.4,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.moveTo(-88,-392); c.quadraticCurveTo(-92,-500,0,-526); c.quadraticCurveTo(92,-500,88,-392); c.quadraticCurveTo(80,-316,0,-312); c.quadraticCurveTo(-80,-316,-88,-392); c.closePath(); c.fill(); c.fillStyle=P; for(const g of [-1,1]){ c.beginPath(); c.arc(g*90,-420,15,0,7); c.fill(); }
  c.beginPath(); c.ellipse(0,-428,66,34,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,-372,62,46,0,0,7); c.fill(); c.strokeStyle=D; c.lineWidth=11; c.beginPath(); c.moveTo(-54,-444); c.quadraticCurveTo(-28,-458,-6,-444); c.moveTo(6,-444); c.quadraticCurveTo(28,-458,54,-444); c.stroke(); c.fillStyle='#ffd8a8'; for(const g of [-28,28]){ c.beginPath(); c.arc(g,-426,10,0,7); c.fill(); } c.fillStyle=D; for(const g of [-28,28]){ c.beginPath(); c.arc(g,-425,6,0,7); c.fill(); } for(const g of [-15,15]){ c.beginPath(); c.ellipse(g,-392,10,8,g*.02,0,7); c.fill(); } c.strokeStyle=D; c.lineWidth=6; c.beginPath(); c.moveTo(-34,-358+m); c.quadraticCurveTo(0,-346+m,34,-358+m); c.stroke();
  /* la main droite porte la branche à la bouche */
  c.strokeStyle='#7a5230'; c.lineWidth=9; c.beginPath(); c.moveTo(44,-352+m); c.quadraticCurveTo(120,-344+b,208,-384+b); c.stroke(); c.fillStyle='#40c057'; for(const [u,v,a] of [[70,-372,-.6],[104,-326,.5],[140,-382,-.6],[162,-330,.5],[190,-408,-.8],[214,-364,.3],[226,-398,-.4]]){ c.beginPath(); c.ellipse(u,v+b*(u-44)/170,28,12,a,0,7); c.fill(); }
  c.strokeStyle=N; c.lineWidth=64; c.beginPath(); c.moveTo(116,-296); c.quadraticCurveTo(216,-222,142,-316+b*.6); c.stroke(); c.fillStyle=P; c.beginPath(); c.ellipse(130,-336+b*.6,32,26,-.4,0,7); c.fill(); c.restore(); }
/* Un ÉLÉPHANT d'Afrique, de côté, tourné vers la droite : (x, yBas), s */
function elephantMu41(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const G='#adb5bd', F='#868e96', L='#495057', t=Math.sin(T*1.3)*8;
  c.strokeStyle=F; c.lineWidth=8; c.beginPath(); c.moveTo(-168,-210); c.quadraticCurveTo(-204,-160,-190+t*.4,-110); c.stroke(); c.fillStyle=F; for(const g of [-96,56]){ c.beginPath(); c.roundRect(g,-130,52,130,14); c.fill(); }
  c.fillStyle=G; c.strokeStyle=L; c.lineWidth=5; c.beginPath(); c.moveTo(-172,-190); c.quadraticCurveTo(-160,-300,-30,-300); c.quadraticCurveTo(100,-306,130,-250); c.lineTo(130,-110); c.lineTo(108,0); c.lineTo(50,0); c.lineTo(38,-96); c.lineTo(-84,-96); c.lineTo(-94,0); c.lineTo(-152,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; for(const g of [-148,-128,-108,58,78,98]){ c.beginPath(); c.arc(g,-8,7,0,7); c.fill(); }
  c.fillStyle=G; c.beginPath(); c.moveTo(100,-300); c.quadraticCurveTo(170,-350,226,-290); c.quadraticCurveTo(250,-230,244,-150); c.quadraticCurveTo(240+t,-70,262+t,-40); c.quadraticCurveTo(276+t,-22,300+t,-34); c.quadraticCurveTo(296+t,-2,262+t,-8); c.quadraticCurveTo(214+t,-20,212,-90); c.quadraticCurveTo(210,-150,190,-176); c.quadraticCurveTo(130,-160,100,-200); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(196,-176); c.quadraticCurveTo(222,-124,276,-134); c.quadraticCurveTo(236,-150,222,-186); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(130,-306); c.quadraticCurveTo(40,-330,34,-230); c.quadraticCurveTo(36,-150,96,-134); c.quadraticCurveTo(150,-160,150,-230); c.quadraticCurveTo(156,-280,130,-306); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(194,-262,8,0,7); c.fill(); c.restore(); }
function zerosMu41(c,T,X,y,w,q,t){ for(let j=0;j<q;j++){ const tz=t+j*.12; if(T>=tz) ecrire(c,'0',X[j],y+2,w*.72*Math.min(1.1,zoom(T,tz,.35)),ROUGE_MU); } }

FILMS['fois-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.5, '01-question':14.405, '01b-reponse':8.84, '02-commentaire':9.285, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['fois-10-100-1000'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Chut')-.08, tGo=m0('gorille'), t18=m0('dix-huit');
  const tComb=mq('Combien'), tKg=mq('kilos'), t100=mq('cent');
  const rF=mr('Fois'), rC=mr('cent'), r2=mr('deux'), t1800=mr('mille'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), aG=mr('glisse'), aR=mr('rang'), bG=mr('glisse',2), bR=mr('rangs',2);
  const tEl=mc('éléphant'), t150=mc('cent'), tCo2=mc('Combien'), t10=mc('dix');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la forêt */
      foretMu41(c,470); gorilleMu41(c,T,610,690,1); margoMu41(c,150,690,1.05,{}); fougereMu41(c,80,712,250); fougereMu41(c,250,716,170); fougereMu41(c,980,712,210); if(T<t18) et(c,T,tGo,'un gorille',300,84,70,ROSE); else et(c,T,t18,'18 kg de plantes par jour',528,84,66,ORANGE,1); }
    else if(T>=com){ /* à toi : l'éléphant */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); if(T>=tEl){ c.save(); c.globalAlpha=Math.min(1,(T-tEl)/.3); elephantMu41(c,T,250,470,.95); c.restore(); } et(c,T,t150,'150 kg par jour',795,215,56,BLEU); et(c,T,t10,'en 10 jours',795,340,62,ROSE); ligneTA(c,T,528,600,[['150',tCo2],['×',t10-.15,J],['10',t10],['=',t10+.4],['?',t10+.5,J]],170,{maxW:980}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['18',q],['×',q,J],['100',q],['=',q],[`1${NBSP}800`,q,OK]],140,{maxW:980});
      piegeTA(c,T,'A',130,350,[`1 rang${NBSP}: × 10`],LA,aG,aR+.3,{taille:92,r:44,maxW:800}); piegeTA(c,T,'B',130,530,[`3 rangs${NBSP}: × 1${NBSP}000`],LB,bG,bR+.3,{taille:92,r:44,maxW:800}); }
    else if(T>=rF-.1){ /* les chiffres glissent */
      ardoise(c); const G=glisseMU(c,T,528,300,205,'18',{n:4,sauts:[[r2-.35,2]],dur:.95,zeros:false}); zerosMu41(c,T,G.X,300,205,2,t1800+.25);
      et(c,T,r2,'2 rangs vers la gauche',528,474,58,ORANGE); ligneTA(c,T,528,610,[['18',rF],['×',rC-.15,J],['100',rC],['=',t1800-.05],[`1${NBSP}800 kg`,t1800,OK]],128,{maxW:1000}); }
    else { /* 18 kg par jour, 100 jours */
      foretMu41(c,500); gorilleMu41(c,T,528,700,.93); fougereMu41(c,90,712,200); fougereMu41(c,970,712,200); et(c,T,q-.5,'18 kg par jour',232,215,52,BLEU); et(c,T,t100,'100 jours',850,215,62,ROSE);
      bandeauMu41(c,T,[['18',tKg],['×',t100-.15,J],['100',t100],['=',t100+.5],['?',t100+.6,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de kilos${NBSP}?`,mq('de'),mq('kilos'))],pause:pauseQ,
    choix:[['180','cent',2],[`18${NBSP}000`,'dix-huit'],[`1${NBSP}800`,'mille',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`1${NBSP}800${NBSP}kilos`,t1800)],suite:[] };
  poserMiniature(outils,t100+1,'18 × 100<br>= ?',ardoiseMini([['18 kg','#ffd43b'],['pendant 100 jours'],['18 × 100 = ?']],560,310));
  return { clips,FIN,titre:"Les gorilles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
