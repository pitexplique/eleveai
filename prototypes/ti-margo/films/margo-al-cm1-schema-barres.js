/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 54 : « Le wombat » (micro algebre_schema_barres), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-schema-barres-short.json.
   90 crottes : 36 sur les pierres, ? dans l'herbe ; A 126, B 54, C 64 → B (90 − 36 = 54). Commentaire : 70, 28 sur les pierres.
   Schéma à l'échelle : le tout en haut, les parties en bas. Ceinture blanche. Dessins propres à l'épisode (suffixe Al54).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl54(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl54(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un WOMBAT de profil, tête à droite : (x, yBas), s (longueur 300 × s) */
function wombatAl54(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const P='#8c8174', F='#4f463d', C='#a69c8f';
  /* pattes très courtes, griffes claires */ c.fillStyle=F; for(const a of [-92,-50,50,92]){ c.beginPath(); c.roundRect(a-18,-24,36,24,9); c.fill(); c.strokeStyle='#e9ecef'; c.lineWidth=3; for(const g of [-8,0,8]){ c.beginPath(); c.moveTo(a+g+6,-3); c.lineTo(a+g+10,1); c.stroke(); } }
  /* corps bas et rond comme un tonneau */ c.fillStyle=P; c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.ellipse(0,-76,134,68,0,0,7); c.fill(); c.stroke(); c.fillStyle=C; c.beginPath(); c.ellipse(-8,-50,102,20,0,0,7); c.fill();
  c.strokeStyle='#6f665b'; c.lineWidth=3; for(let i=0;i<7;i++){ const a=-100+i*30; c.beginPath(); c.moveTo(a,-116+(i%2)*6); c.lineTo(a+8,-100+(i%2)*6); c.stroke(); }
  /* tête large et plate collée au corps */ c.fillStyle=P; c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.ellipse(140,-82,70,50,0,0,7); c.fill(); c.stroke();
  /* petites oreilles rondes dressées */ for(const [a,b] of [[104,-128],[134,-134]]){ c.fillStyle=P; c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.arc(a,b,13,0,7); c.fill(); c.stroke(); c.fillStyle='#d9a7a0'; c.beginPath(); c.arc(a,b,6,0,7); c.fill(); }
  /* gros nez carré noir */ c.fillStyle='#212529'; c.beginPath(); c.roundRect(184,-110,40,36,9); c.fill(); c.fillStyle='#495057'; for(const a of [194,212]){ c.beginPath(); c.ellipse(a,-84,4,3,0,0,7); c.fill(); }
  c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.moveTo(196,-70); c.quadraticCurveTo(184,-62,170,-66); c.stroke();
  const cl=(Math.sin(T*1.3)>.96)?.2:1; c.fillStyle='#212529'; c.beginPath(); c.ellipse(160,-100,6,6*cl,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(162,-102,2,0,7); c.fill(); c.restore(); }
/* Une CROTTE en forme de CUBE : (x, yBas), w */
function cubeAl54(c,x,yBas,w,z=1){ if(z<=0) return; const k=Math.min(1.08,z), a=w*k, d=a*.35; c.save(); c.fillStyle='#6f4e37'; c.strokeStyle='#3d2b1f'; c.lineWidth=2; c.beginPath(); c.rect(x-a/2,yBas-a,a,a); c.fill(); c.stroke(); c.fillStyle='#8b6448'; c.beginPath(); c.moveTo(x-a/2,yBas-a); c.lineTo(x-a/2+d,yBas-a-d); c.lineTo(x+a/2+d,yBas-a-d); c.lineTo(x+a/2,yBas-a); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4e3626'; c.beginPath(); c.moveTo(x+a/2,yBas-a); c.lineTo(x+a/2+d,yBas-a-d); c.lineTo(x+a/2+d,yBas-d); c.lineTo(x+a/2,yBas); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une PIERRE plate : (x, yBas), w */
function pierreAl54(c,x,yBas,w){ c.save(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.quadraticCurveTo(x-w/2,yBas-w*.4,x-w*.1,yBas-w*.42); c.quadraticCurveTo(x+w*.45,yBas-w*.44,x+w/2,yBas); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une BARRE en parties, à l'échelle : x0 le bord gauche, y le haut, h ; u = pixels par unité ; parts = [[valeur, texte, couleur, t, pointillés]] ; renvoie les bords x */
function barreAl54(c,T,x0,y,h,u,parts,taille=50){ let x=x0; const X=[x0]; for(const [v,txt,coul,t,tir] of parts){ const w=v*u; if(T>=t){ const k=Math.min(1,(T-t)/.35); c.save(); if(tir){ c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([16,10]); c.beginPath(); c.roundRect(x+3,y+3,w*k-6,h-6,8); c.stroke(); } else { c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w*k,h,8); c.fill(); c.stroke(); } c.restore(); if(k>=1&&txt) ecrire(c,txt,x+w/2,y+h/2+2,taille,tir?coul:'#212529'); } x+=w; X.push(x); } return X; }
/* La BROUSSE la nuit, sous la lune */
function brousseAl54(c,T){ c.fillStyle='#1b2a4a'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(995,480,46,0,7); c.fill(); c.fillStyle='#1b2a4a'; c.beginPath(); c.arc(1015,469,42,0,7); c.fill();
  c.fillStyle='#fff'; for(let i=0;i<24;i++){ const a=(i*173)%1056, b=20+(i*97)%200, r=(i%3)+1.5; c.globalAlpha=.5+.5*Math.abs(Math.sin(T*1.5+i)); c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } c.globalAlpha=1;
  c.fillStyle='#c9a66b'; c.fillRect(-50,560,1160,220); c.fillStyle='#5c940d'; for(let i=0;i<30;i++){ const a=-30+i*38; c.beginPath(); c.moveTo(a,580); c.lineTo(a+8,540+(i%3)*8); c.lineTo(a+16,580); c.closePath(); c.fill(); } }

FILMS['schema-barres']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.32, '01-question':19.025, '01b-reponse':13.065, '02-commentaire':8.74, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['schema-barres'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Voici')-.08, tWo=m0('wombat'), tSe=m0('secret'), tCu=m0('cube'), tRo=m0('roule');
  const q90=mq('quatre-vingt-dix'), q36=mq('trente-six'), qPi=mq('pierres'), qAu=mq('autres'), qHe=mq("l'herbe"), qCo=mq('Combien');
  const rTo=mr('tout'), rM=mr('moins'), r90=mr('quatre-vingt-dix'), rM2=mr('moins',2), r36=mr('trente-six'), r54=mr('cinquante-quatre'), LA=lettreT('01b-reponse','A'), rAj=mr('ajoute'), rTo2=mr('tout',2), LC=lettreT('01b-reponse','C'), rOu=mr('oublie'), rCa=mr('cassée');
  const c70=mc('soixante-dix'), c28=mc('vingt-huit'), cCo=mc('Combien');
  const U=9, X0=123;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le wombat et ses crottes en cube */
      brousseAl54(c,T); wombatAl54(c,560,600,1.3,T); for(let i=0;i<3;i++){ const t=tCu+i*.15; if(T>=t) cubeAl54(c,250+i*68,640,52,zoom(T,t,.25)); }
      margoAl54(c,120,688,.9,{coiffe:'casquette',teinte:'#2f9e44'});
      if(T<tSe) et(c,T,tWo,'le wombat',528,72,70,ROSE); else if(T<tRo) et(c,T,tSe,'des crottes en cube !',528,72,62,ORANGE); else et(c,T,tRo,'ça ne roule pas !',528,72,62,BLEU,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      barreAl54(c,T,X0,200,100,U*1.2,[[70,'70 crottes','#8ce99a',c70]]); barreAl54(c,T,X0,320,100,U*1.2,[[28,'28',  '#ced4da',c28],[42,'?','#ffa94d',cCo]]);
      et(c,T,c28,'pierres',X0+28*U*.6,470,56,BLEU); et(c,T,cCo,'herbe',X0+28*U*1.2+21*U*1.2,470,56,ORANGE);
      c.save(); c.fillStyle='#c9a66b'; c.beginPath(); c.roundRect(300,684,440,22,10); c.fill(); c.restore(); wombatAl54(c,500,690,.7,T); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['90',q],['−',q,J],['36',q],['=',q],['54',q,OK]],130);
      piegeTA(c,T,'A',130,300,['90 + 36 = 126',`ajouté au tout${NBSP}!`],LA,rAj,rTo2+.3,{taille:84,r:44,maxW:800}); piegeTA(c,T,'C',130,540,['64 : la dizaine','cassée oubliée'],LC,rOu,rCa+.3,{taille:84,r:44,maxW:800}); }
    else if(T>=r90-.6){ /* 90 − 36 = 54 */
      brousseAl54(c,T); barreAl54(c,T,X0,200,100,U,[[90,'90 crottes','#8ce99a',q]]); barreAl54(c,T,X0,320,100,U,[[36,'36','#ced4da',q],[54,T>=r54?'54':'?','#ffa94d',q]]);
      et(c,T,q,'pierres',X0+18*U,470,56,BLEU); et(c,T,q,'herbe',X0+63*U,470,56,ORANGE);
      if(T<r54) bandeauAl54(c,T,[['90',r90],['−',rM2,J],['36',r36],['=',r54-.3],['?',r54-.3,J]],96); else bandeauAl54(c,T,[['90',r54],['−',r54,J],['36',r54],['=',r54],['54',r54,OK]],96);
      wombatAl54(c,640,705,.8,T); for(let i=0;i<3;i++) pierreAl54(c,90+i*120,700,104); for(let i=0;i<3;i++) cubeAl54(c,96+i*120,660,40); }
    else { /* la nuit : 90 crottes, le schéma */
      brousseAl54(c,T); barreAl54(c,T,X0,200,100,U,[[90,'90 crottes','#8ce99a',q90]]); barreAl54(c,T,X0,320,100,U,[[36,'36','#ced4da',q36],[54,'?','#ffa94d',qAu]]);
      et(c,T,qPi,'pierres',X0+18*U,470,56,BLEU); et(c,T,qHe,'herbe',X0+63*U,470,56,ORANGE);
      if(T>=qCo) bandeauAl54(c,T,[['36',qCo],['+',qCo+.15,J],['?',qCo+.25,J],['=',qCo+.35],['90',qCo+.45]],96);
      wombatAl54(c,640,705,.8,T); for(let i=0;i<3;i++) pierreAl54(c,90+i*120,700,104); for(let i=0;i<3;i++) cubeAl54(c,96+i*120,660,40); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Combien',qCo),ph(`dans l’herbe${NBSP}?`,mq('dans',2),mq("l'herbe",2))],pause:pauseQ,
    choix:[['126','cent'],['54','cinquante-quatre'],['64','soixante-quatre']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`54${NBSP}crottes`,r54)],suite:[] };
  poserMiniature(outils,q-.3,'Combien<br>dans l’herbe ?',ardoiseMini([['90 crottes','#ffd43b'],['36 sur les pierres'],['? dans l’herbe']],560,310));
  return { clips,FIN,titre:"Le wombat",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
