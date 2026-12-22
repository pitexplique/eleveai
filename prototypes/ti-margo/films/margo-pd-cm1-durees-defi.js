/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 69 : « La course de pirogues » (micro duree_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-durees-defi-short.json.
   Aller 1 h 35 min, retour 50 min : A 2 h 25 min, B 1 h 85 min, C 2 h 15 min → A (35 + 50 = 85 min = 1 h 25 min ; B n'échange pas 60 min ; C perd 10 min).
   Commentaire : 45 min + 45 min = ?. Barres de durée à l'échelle (une case = 5 min). Ceinture blanche. Dessins propres à l'épisode (suffixe Pd69).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd69(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd69(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function bustePd69(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSPd69=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXPd69=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVPd69=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : minePd69(i) */
const minePd69=i=>({haut:HAUTSPd69[(i*3)%7],peau:PEAUXPd69[(i*2)%5],cheveux:CHEVPd69[(i*4+1)%5]});
/* Une PIROGUE peinte, de x0 à x1, la ligne de l'eau à y ; n rameurs (bustes) qui pagaient en rythme ; pointes relevées ; s = l'échelle des rameurs */
function piroguePd69(c,T,x0,x1,y,{coul='#1c7ed6',motif='#ffd43b',n=6,s=1,fin=0}={}){ c.save(); c.lineCap='round'; const L=x1-x0;
  for(let i=0;i<n;i++){ const xr=x0+L*.16+i*(L*.62-fin)/Math.max(1,n-1), a=Math.sin(T*5+i*.15);
    bustePd69(c,xr,y-62*s,22*s,{...minePd69(i+3)});
    c.strokeStyle='#8a5a2b'; c.lineWidth=7*s; c.beginPath(); c.moveTo(xr+28*s+a*14*s,y-70*s); c.lineTo(xr-10*s-a*40*s,y+44*s); c.stroke();
    c.fillStyle='#6b3f1d'; c.beginPath(); c.ellipse(xr-12*s-a*42*s,y+46*s,9*s,22*s,.35,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.moveTo(x0,y-56*s); c.quadraticCurveTo(x0+28*s,y+26*s,x0+110*s,y+26*s); c.lineTo(x1-110*s,y+26*s); c.quadraticCurveTo(x1-28*s,y+26*s,x1,y-56*s); c.lineTo(x1-58*s,y-16*s); c.lineTo(x0+58*s,y-16*s); c.closePath(); c.fill();
  c.fillStyle=motif; const pas=34*s; for(let x=x0+80*s;x<x1-100*s;x+=pas){ c.beginPath(); c.moveTo(x,y-10*s); c.lineTo(x+pas/2,y+12*s); c.lineTo(x+pas,y-10*s); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x0+40*s,y+28*s,L-80*s,6*s); c.restore(); }
/* Le TAMBOUR : (x, yBas) posé, r ; frappe = 0 → 1 (la baguette tape) */
function tambourPd69(c,x,yBas,r,frappe=0){ c.save(); c.fillStyle='#a0522d'; c.beginPath(); c.moveTo(x-r,yBas-r*1.5); c.lineTo(x+r,yBas-r*1.5); c.lineTo(x+r*.75,yBas); c.lineTo(x-r*.75,yBas); c.closePath(); c.fill();
  c.strokeStyle='#ffd43b'; c.lineWidth=4; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x+k*r*.4,yBas-r*1.5); c.lineTo(x+k*r*.3+r*.2,yBas); c.stroke(); }
  c.fillStyle='#fff4e6'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-r*1.5,r,r*.3,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#6b3f1d'; c.lineWidth=7; c.lineCap='round'; const h=r*.9*(1-frappe); c.beginPath(); c.moveTo(x-r*1.4,yBas-r*1.9-h*.4); c.lineTo(x-r*.1,yBas-r*1.6-h); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x-r*.1,yBas-r*1.6-h,8,0,7); c.fill(); c.restore(); }
/* Le GRAND FLEUVE : le ciel, la rive d'en face et ses arbres, l'eau */
function fleuvePd69(c,T){ c.fillStyle='#ffe8cc'; c.fillRect(-50,-50,1160,300); c.fillStyle='#ffd8a8'; c.beginPath(); c.arc(860,140,60,0,7); c.fill();
  c.fillStyle='#5c940d'; c.fillRect(-50,200,1160,80); c.fillStyle='#2b8a3e'; for(let x=-40;x<1100;x+=70){ c.beginPath(); c.ellipse(x,206+(x%3)*6,48,38,0,0,7); c.fill(); }
  c.fillStyle='#3d8fd1'; c.fillRect(-50,270,1160,510); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=4; c.lineCap='round';
  for(const [a,b] of [[60,320],[400,300],[760,340],[200,480],[900,470],[520,690],[80,700]]){ const d=(T*40)%120; c.beginPath(); c.moveTo(a-d,b); c.lineTo(a-d+70,b); c.stroke(); } }
/* Une BARRE DE DURÉE : une case = 5 min, longueur minutes × ppm ; u = elle se trace (0 → 1) */
function barrePd69(c,x,y,minutes,ppm,h,{coul='#74c0fc',u=1}={}){ if(u<=0) return; const w=minutes*ppm*Math.min(1,u), fw=5*ppm; c.save();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y-h/2,w,h,6); c.fill();
  for(let i=0;i<minutes/5;i++){ const fx=x+i*fw; if(fx+fw>x+w+.5) break; c.fillStyle=coul; c.fillRect(fx+2,y-h*.36,fw-4,h*.72); } c.restore(); }
/* Une ACCOLADE sous un morceau, de x0 à x1, depuis la hauteur y, et son texte */
function accoladePd69(c,x0,x1,y,txt,coul,taille=52,z=1){ if(z<=0) return; const m=(x0+x1)/2; c.save(); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+4,y+16); c.lineTo(x1-4,y+16); c.lineTo(x1-4,y); c.moveTo(m,y+16); c.lineTo(m,y+30); c.stroke(); c.restore();
  if(txt) ecrire(c,txt,m,y+30+taille*.62,taille*Math.min(1.08,z),coul); }
/* Une FLÈCHE horizontale de x0 à x1 (la pointe en x1) */
function flechePd69(c,x0,x1,y,coul,u=1){ if(u<=0) return; const xe=x0+(x1-x0)*Math.min(1,u), sg=Math.sign(x1-x0); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(xe-sg*16,y); c.stroke();
  c.beginPath(); c.moveTo(xe+sg*8,y); c.lineTo(xe-sg*26,y-22); c.lineTo(xe-sg*26,y+22); c.closePath(); c.fill(); c.restore(); }

FILMS['durees-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.7, '01-question':18.17, '01b-reponse':16.875, '02-commentaire':6.87, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['durees-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const U=s=>s.split(' ').join(NBSP), BLC='#74c0fc', ORC='#ffc078', JAC='#ffe066';
  const finTitre=m0('Grande')-.08, tPi=m0('pirogues'), tFl=m0('fleuve'), tRy=m0('rythme'), tB1=m0('boum'), tB2=m0('boum',2);
  const tAl=mq("L'aller"), t1=mq('une'), t35=mq('trente-cinq'), tRe=mq('retour'), t50=mq('cinquante'), tCo=mq('Combien'), tTo=mq('tout');
  const r35=mr('Trente-cinq'), rP=mr('plus'), r50=mr('cinquante'), r85=mr('quatre-vingt-cinq'), rUne=mr('une'), r25=mr('vingt-cinq'), rEn=mr('En'), r2=mr('deux'), r25b=mr('vingt-cinq',2), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), rOu=mr('oublie'), rHe=mr('heure',2), rPe=mr('perd'), rRo=mr('route');
  const c45=mc('quarante-cinq'), cP=mc('plus'), c45b=mc('quarante-cinq',2), cMi=mc('minutes',2);
  const coup=T=>{ const d=[tB1,tB2].map(t=>T-t).filter(x=>x>=0&&x<.35); return d.length?1-d[0]/.35:0; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la course sur le grand fleuve */
      fleuvePd69(c,T); const b=Math.sin(T*2)*4;
      piroguePd69(c,T,140+T*6,860+T*6,400+b,{coul:'#c92a2a',motif:'#f8f9fa',n:6,s:.72});
      piroguePd69(c,T,20,1000,610-b,{coul:'#1c7ed6',motif:'#ffd43b',n:6,s:1,fin:120});
      margoPd69(c,836,596-b,.78,{coiffe:'casquette',teinte:'#f08c00'}); tambourPd69(c,930,596-b,38,coup(T));
      if(T<tFl) et(c,T,tPi,'la course de pirogues',528,72,64,BLEU); else if(T<tRy) et(c,T,tFl,'le grand fleuve',528,72,66,VERT); else if(T<tB1) et(c,T,tRy,'je donne le rythme',528,72,64,ORANGE);
      else et(c,T,tB1,T<tB2?`boum${NBSP}!`:`boum, boum${NBSP}!`,640,72,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,250,[[U('45 min'),c45],['+',cP,J],[U('45 min'),c45b],['=',cMi],['?',cMi+.1,J]],110,{maxW:960});
      c.save(); c.fillStyle='#3d8fd1'; c.beginPath(); c.roundRect(80,560,896,130,30); c.fill(); c.restore(); piroguePd69(c,T,150,906,610,{coul:'#1c7ed6',motif:'#ffd43b',n:5,s:.72}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[[`en tout${NBSP}:`,q,JAC],[U('2 h 25 min'),q,OK]],110,{maxW:940});
      piegeTA(c,T,'B',130,350,[U('1 h 85 min :'),`60${NBSP}min à échanger${NBSP}!`],LB,rOu,rHe+.3,{taille:76,r:44,maxW:820}); piegeTA(c,T,'C',130,570,[U('2 h 15 min :'),`10${NBSP}min perdues${NBSP}!`],LC,rPe,rRo+.3,{taille:76,r:44,maxW:820}); }
    else if(T>=r){ /* 35 + 50 = 85 min = 1 h 25 min ; en tout 2 h 25 min */
      ardoise(c); const ppm=8.6, x0=528-85*ppm/2;
      barrePd69(c,x0,250,35,ppm,72,{coul:ORC,u:(T-r35)/.4}); barrePd69(c,x0+35*ppm,250,50,ppm,72,{coul:JAC,u:(T-r50)/.4});
      if(T>=r35+.3) accoladePd69(c,x0,x0+35*ppm,294,'35',ORC,50); if(T>=r50+.3) accoladePd69(c,x0+35*ppm,x0+85*ppm,294,'50',JAC,50);
      if(T>=rUne){ barrePd69(c,x0,450,60,ppm,72,{coul:BLC,u:(T-rUne)/.4}); barrePd69(c,x0+60*ppm,450,25,ppm,72,{coul:ORC,u:(T-r25)/.3}); }
      if(T>=rUne+.3) accoladePd69(c,x0,x0+60*ppm,494,U('1 h'),BLC,52); if(T>=r25) accoladePd69(c,x0+60*ppm,x0+85*ppm,494,'25',ORC,52,zoom(T,r25,.3));
      if(T>=rEn) ligneTA(c,T,528,650,[[U('1 h'),rEn],['+',rEn,J],[U('1 h 25 min'),rEn],['=',r2-.05],[U('2 h 25 min'),r2,OK]],80,{maxW:930});
      if(T<rUne) bandeauPd69(c,T,[['35',r35],['+',rP,J],['50',r50],['=',r85-.05],[U('85 min'),r85]],96); else bandeauPd69(c,T,[[U('85 min'),rUne],['=',rUne],[U('1 h'),rUne,OK],[U('25 min'),r25,OK]],96); }
    else { /* la question : l'aller, le retour */
      ardoise(c);
      ligneTA(c,T,528,230,[[`l’aller${NBSP}:`,tAl,'#8ce99a'],[U('1 h'),t1],[U('35 min'),t35]],84,{maxW:960}); flechePd69(c,140,916,300,'#8ce99a',(T-tAl)/.6);
      ligneTA(c,T,528,400,[[`le retour${NBSP}:`,tRe,ORC],[U('50 min'),t50]],84,{maxW:960}); flechePd69(c,916,140,470,ORC,(T-tRe)/.6);
      c.save(); c.fillStyle='#3d8fd1'; c.beginPath(); c.roundRect(40,560,976,140,30); c.fill(); c.restore(); piroguePd69(c,T,110,946,612,{coul:'#1c7ed6',motif:'#ffd43b',n:5,s:.72,fin:80});
      margoPd69(c,820,602,.5,{coiffe:'casquette',teinte:'#f08c00'}); tambourPd69(c,876,602,26,0);
      bandeauPd69(c,T,[[`en tout${NBSP}:`,tCo,JAC],['?',tTo,J]],100); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien de temps',tCo,mq('de'),mq('temps')),ph(`en tout${NBSP}?`,mq('en'),tTo)],pause:pauseQ,
    choix:[[`2${NBSP}h${NBSP}25${NBSP}min`,'deux'],[`1${NBSP}h${NBSP}85${NBSP}min`,'une',2],[`2${NBSP}h${NBSP}15${NBSP}min`,'deux',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`2${NBSP}h${NBSP}25${NBSP}min`,r2)],suite:[] };
  poserMiniature(outils,q-.3,'Combien de<br>temps en tout ?',ardoiseMini([['l’aller','#ffd43b'],[`1${NBSP}h 35${NBSP}min`],[`retour${NBSP}: 50${NBSP}min`]],560,310));
  return { clips,FIN,titre:"La course de pirogues",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
