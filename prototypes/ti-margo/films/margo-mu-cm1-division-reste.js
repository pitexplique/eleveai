/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 48 : « La gymnastique rythmique » (micro division_reste), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-reste-short.json.
   29 gymnastes, équipes de 5 : A 5, B 6, C 4 → A (5 × 5 = 25, reste 4). Commentaire : 33 gymnastes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu48).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu48(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauMu48(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu48(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu48=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu48=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu48=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu48(i) */
const mineMu48=i=>({haut:HAUTSMu48[(i*3)%7],peau:PEAUXMu48[(i*2)%5],cheveux:CHEVMu48[(i*4+1)%5]});
/* Une GYMNASTE, bras levés, en justaucorps : (x, yBas) les pieds, h = sa hauteur ; pose 0 = debout, 1 = jambe tendue de côté */
function gymMu48(c,x,yBas,h,i,{z=1,pose=0}={}){ if(z<=0) return; const m=mineMu48(i), k=Math.min(1.06,z)*h/200; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=m.peau; c.lineWidth=13; c.beginPath(); c.moveTo(-7,-78); c.lineTo(-8,-6); c.stroke(); c.beginPath(); c.moveTo(8,-78); if(pose) c.lineTo(64,-52); else c.lineTo(9,-6); c.stroke(); c.lineWidth=11; c.beginPath(); c.moveTo(-15,-126); c.lineTo(-36,-160); c.lineTo(-24,-192); c.moveTo(15,-126); c.lineTo(36,-160); c.lineTo(24,-192); c.stroke();
  c.fillStyle=m.haut; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-19,-133); c.lineTo(19,-133); c.lineTo(13,-100); c.lineTo(18,-74); c.lineTo(0,-64); c.lineTo(-18,-74); c.lineTo(-13,-100); c.closePath(); c.fill(); c.stroke(); c.fillStyle=m.peau; c.fillRect(-5,-140,10,10); c.beginPath(); c.arc(0,-154,18,0,7); c.fill(); c.fillStyle=m.cheveux; c.beginPath(); c.arc(0,-177,8,0,7); c.fill(); c.beginPath(); c.arc(0,-158,19,Math.PI*1.03,Math.PI*1.97); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-152,2.4,0,7); c.arc(6,-152,2.4,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,-147,5,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le RUBAN qui tourne : (x, y) la main */
function rubanMu48(c,T,x,y){ c.save(); c.lineCap='round'; c.lineJoin='round'; const bx=x+46, by=y-158; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.moveTo(x,y); c.lineTo(bx,by); c.stroke(); for(const [coul,l] of [['#c2255c',19],['#f06595',11]]){ c.strokeStyle=coul; c.lineWidth=l; c.beginPath(); for(let i=0;i<=90;i++){ const u=i/90, a=u*17-T*5, R=16+u*46, X=bx+u*330+Math.sin(a)*R*.75-Math.sin(-T*5)*16*.75*(1-u), Y=by-8+Math.cos(a)*R-Math.cos(-T*5)*16*(1-u)+u*28; i?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke(); } c.restore(); }
/* Le GYMNASE ; yS = le bas du mur */
function gymnaseMu48(c,yS){ c.fillStyle='#e7f0fa'; c.fillRect(-50,-50,1160,830); c.fillStyle='#a5d8ff'; c.strokeStyle='#fff'; c.lineWidth=8; if(yS>250) for(let i=0;i<4;i++){ c.beginPath(); c.rect(30+i*262,yS-215,210,110); c.fill(); c.stroke(); } c.fillStyle='#c98a4b'; c.fillRect(-50,yS-14,1160,14); c.fillStyle='#74a9d8'; c.fillRect(-50,yS,1160,600); c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(-60,yS+44); c.lineTo(1120,yS+44); c.stroke(); }

FILMS['division-reste']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.22, '01-question':14.565, '01b-reponse':12.5, '02-commentaire':7.73, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-reste'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('En')-.08, tGy=m0('gymnastique'), tRu=m0('ruban'), t5=m0('cinq');
  const t29=mq('vingt-neuf'), tComb=mq('Combien');
  const t5r=mr('Cinq'), tF=mr('fois'), t5b=mr('cinq',2), t25=mr('vingt-cinq'), t5c=mr('cinq',3), t4=mr('quatre'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tCo=mr('compte'), tCp=mr('complète'), tDo=mr('donne'), tRe=mr('reste',2);
  const t33=mc('trente-trois'), tCb=mc('Combien'), tCc=mc('complètes');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le gymnase */
      gymnaseMu48(c,330); gymMu48(c,565,655,255,1); gymMu48(c,740,690,255,3,{pose:1}); gymMu48(c,935,655,255,5); const h=Math.abs(Math.sin(T*2.2))*12; margoMu48(c,215,690-h,1.75,{maillot:'#9c36b5'}); rubanMu48(c,T,337,445-h);
      if(T<t5) et(c,T,T>=tRu?tRu:tGy,T>=tRu?'le ruban':'gymnastique rythmique',528,74,T>=tRu?72:60,ROSE); else et(c,T,t5,'équipes de 5',528,74,74,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,68,66,ORANGE); for(let i=0;i<5;i++) gymMu48(c,328+i*100,298,170,i,{z:T>=t33+i*.1?zoom(T,t33+i*.1,.25):0}); et(c,T,t33,'33 gymnastes',528,370,64,BLEU); ligneTA(c,T,528,497,[['33',tCb],['÷',tCb+.2,J],['5',tCb+.3]],122); et(c,T,tCc,`équipes complètes${NBSP}?`,528,644,68,ROSE); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); et(c,T,q,'5 équipes, reste 4',528,130,84,VERT);
      piegeTA(c,T,'B',130,350,['une équipe pas complète'],LB,tCo,tCp+.4,{taille:84,r:44,maxW:800}); piegeTA(c,T,'C',130,530,[`le reste${NBSP}: 4`],LC,tDo,tRe+.4,{taille:92,r:44,maxW:800}); }
    else if(T>=t5r-.1){ /* cinq équipes de cinq, et quatre gymnastes */
      gymnaseMu48(c,-60); c.fillStyle='#1f3b2c'; c.fillRect(-50,252,1160,520); for(let g=0;g<6;g++){ const x=92+g*174, t=g<5?t5r+g*.3:t4-.4; if(T<t) continue; if(g<5){ c.fillStyle='rgba(255,255,255,.4)'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(x-81,14,162,226,18); c.fill(); c.stroke(); } for(let i=0;i<(g<5?5:4);i++) gymMu48(c,x+(i<3?i-1:i-3.5)*50,(i<3?122:232),100,g*5+i,{z:zoom(T,t+i*.05,.2)}); }
      ligneTA(c,T,528,338,[['5',t5r],['×',tF,J],['5',t5b],['=',t25-.05],['25',t25]],136); ligneTA(c,T,528,484,[['29',t4-.5],['−',t4-.4,J],['25',t4-.3],['=',t4-.05],['4',t4,'#ffc078']],136); et(c,T,t4+.4,'5 équipes, reste 4',528,634,78,VERT); }
    else { /* 29 gymnastes, des équipes de 5 */
      gymnaseMu48(c,150); for(let i=0;i<29;i++){ const l=Math.floor(i/10), t=t29+i*.03; if(T>=t) gymMu48(c,(l<2?72:123)+(i%10)*101.5,306+l*152,142,i,{z:zoom(T,t,.25)}); }
      bandeauMu48(c,T,[['29',t29],['÷',t29+.5,J],['5',t29+.6]],96); et(c,T,t29+.8,'29 gymnastes',275,664,58,BLEU); et(c,T,t29+1.2,'équipes de 5',760,664,58,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph("Combien d'équipes",tComb,mq("d'équipes")),ph(`complètes${NBSP}?`,mq('complètes'))],pause:pauseQ,
    choix:[['5','cinq'],['6','six'],['4','quatre']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`5${NBSP}équipes`,t5c)],suite:[] };
  poserMiniature(outils,q-.3,'Équipes<br>complètes ?',ardoiseMini([['29 gymnastes','#ffd43b'],['équipes de 5'],['29 ÷ 5']],620,310));
  return { clips,FIN,titre:"La gymnastique rythmique",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
