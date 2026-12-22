/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 66 : « Le cachalot » (micro duree_convertir), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-convertir-durees-short.json.
   1 h 15 min = ? min : A 16, B 115, C 75 → C (60 + 15 = 75 ; A : 1 + 15 ; B : 1 h = 100 min). Commentaire : 90 min = ? h ? min.
   Pellicules à l'échelle (une case = 5 min). Ceinture blanche. Dessins propres à l'épisode (suffixe Pd66).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd66(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd66(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Le CACHALOT de profil, tête carrée à droite : centre (x, y), s, ang = l'inclinaison (positif : il plonge vers la droite). Longueur 690 × s */
function cachalotPd66(c,x,y,s,ang=0){ c.save(); c.translate(x,y); c.rotate(ang); c.scale(s,s); c.lineJoin='round'; const P='#5b6f86', F='#46586c';
  c.fillStyle=F; c.beginPath(); c.moveTo(-240,-14); c.lineTo(-330,-8); c.lineTo(-330,10); c.lineTo(-240,16); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-318,0); c.quadraticCurveTo(-350,-26,-398,-14); c.quadraticCurveTo(-372,0,-398,14); c.quadraticCurveTo(-350,26,-318,0); c.fill();
  c.fillStyle=P; c.beginPath(); c.moveTo(-262,-12); c.quadraticCurveTo(-120,-96,60,-102); c.lineTo(262,-102); c.quadraticCurveTo(324,-100,324,-22); c.lineTo(324,42); c.quadraticCurveTo(320,96,252,96); c.lineTo(60,96); c.quadraticCurveTo(-120,84,-262,16); c.closePath(); c.fill();
  c.fillStyle='#8a9bb0'; c.beginPath(); c.moveTo(-200,20); c.quadraticCurveTo(0,80,230,84); c.lineTo(230,96); c.lineTo(60,96); c.quadraticCurveTo(-110,86,-220,24); c.closePath(); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(90,84,170,12,6); c.fill();
  c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=4; for(const [a,b] of [[-60,-70],[20,-80],[100,-84],[180,-84]]){ c.beginPath(); c.arc(a,b+40,30,Math.PI*1.2,Math.PI*1.8); c.stroke(); }
  c.fillStyle=F; c.beginPath(); c.ellipse(110,64,38,12,.5,0,7); c.fill(); c.beginPath(); c.moveTo(-120,-80); c.lineTo(-90,-104); c.lineTo(-70,-86); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(214,30,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(216,27,2.6,0,7); c.fill(); c.restore(); }
/* L'OCÉAN bleu nuit, les rayons de la surface, des bulles */
function oceanPd66(c,T){ c.fillStyle='#163a63'; c.fillRect(-50,-50,1160,830); c.fillStyle='#0f2b4c'; c.fillRect(-50,360,1160,420); c.fillStyle='#0a1f38'; c.fillRect(-50,560,1160,220); c.fillStyle='#c9a66b'; c.beginPath(); c.moveTo(-50,640); c.quadraticCurveTo(500,600,1110,650); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill(); c.fillStyle='#6c757d'; for(const [a,b,r] of [[40,650,26],[1000,662,30],[620,640,16]]){ c.beginPath(); c.ellipse(a,b,r*1.5,r,0,0,7); c.fill(); }
  c.fillStyle='#2f6ea8'; c.fillRect(-50,-50,1160,92); c.fillStyle='rgba(165,216,255,.12)'; for(const a of [140,480,820]){ c.beginPath(); c.moveTo(a-30,40); c.lineTo(a+30,40); c.lineTo(a+150,720); c.lineTo(a+20,720); c.closePath(); c.fill(); }
  c.strokeStyle='rgba(165,216,255,.6)'; c.lineWidth=3; for(const [a,b,r,v] of [[90,500,9,30],[960,620,7,24],[880,300,11,36],[60,250,6,20]]){ const y=b-((T*v)%400); c.beginPath(); c.arc(a+Math.sin(T*2+a)*6,y,r,0,7); c.stroke(); } }
/* TI MARGO en plongée : masque, tuba, joues gonflées (par-dessus margoPd66) */
function plongeusePd66(c,x,yBas,s){ margoPd66(c,x,yBas,s,{}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='#a9e34b'; c.beginPath(); c.arc(58,-152,19,0,7); c.fill(); c.beginPath(); c.arc(-8,-150,15,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,-196); c.lineTo(-40,-190); c.stroke();
  c.fillStyle='rgba(165,216,255,.5)'; c.strokeStyle='#fab005'; c.lineWidth=7; c.beginPath(); c.roundRect(-22,-218,86,44,16); c.fill(); c.stroke();
  c.strokeStyle='#ff922b'; c.lineWidth=11; c.beginPath(); c.moveTo(44,-162); c.quadraticCurveTo(84,-164,82,-210); c.lineTo(80,-276); c.stroke(); c.restore(); }
/* Un CHRONO : centre (x, y), rayon r ; sec = les secondes passées (la part balayée se colore) */
function chronoPd66(c,x,y,r,sec,{z=1,coul='rgba(255,169,77,.85)'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-r*.16,-r*1.34,r*.32,r*.26,4); c.fill(); c.fillRect(-r*.08,-r*1.12,r*.16,r*.1);
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,0,r*1.08,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=Math.max(2,r*.03); c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  const s=Math.max(0,Math.min(60,sec)); if(s>0){ c.fillStyle=coul; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*.94,-Math.PI/2,-Math.PI/2+s/60*2*Math.PI); c.closePath(); c.fill(); }
  c.lineCap='round'; for(let j=0;j<60;j++){ const a=j/60*2*Math.PI, g=j%5===0, l=g?r*.14:r*.06; c.strokeStyle='#343a40'; c.lineWidth=g?r*.035:r*.014; c.beginPath(); c.moveTo(Math.sin(a)*(r*.94-l),-Math.cos(a)*(r*.94-l)); c.lineTo(Math.sin(a)*r*.94,-Math.cos(a)*r*.94); c.stroke(); }
  for(const n of [15,30,45,60]){ const a=n/60*2*Math.PI; ecrire(c,String(n),Math.sin(a)*r*.62,-Math.cos(a)*r*.62+2,r*.24,'#212529'); }
  const a=s/60*2*Math.PI; c.strokeStyle='#e03131'; c.lineWidth=r*.05; c.beginPath(); c.moveTo(-Math.sin(a)*r*.12,Math.cos(a)*r*.12); c.lineTo(Math.sin(a)*r*.82,-Math.cos(a)*r*.82); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
/* Une PELLICULE : une case = 5 minutes, longueur minutes × ppm, à l'échelle ; u = elle se déroule (0 → 1) */
function pelliculePd66(c,x,y,minutes,ppm,h,{coul='#74c0fc',u=1}={}){ if(u<=0) return; const w=minutes*ppm*Math.min(1,u), fw=5*ppm; c.save();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y-h/2,w,h,6); c.fill();
  for(let i=0;i<minutes/5;i++){ const fx=x+i*fw; if(fx+fw>x+w+.5) break; c.fillStyle=coul; c.fillRect(fx+3,y-h*.3,fw-6,h*.6); c.fillStyle='#f8f9fa'; c.fillRect(fx+fw*.32,y-h*.44,fw*.36,h*.09); c.fillRect(fx+fw*.32,y+h*.35,fw*.36,h*.09); }
  c.restore(); }
/* Une ACCOLADE sous un morceau, de x0 à x1, depuis la hauteur y, et son texte */
function accoladePd66(c,x0,x1,y,txt,coul,taille=56,z=1){ if(z<=0) return; const m=(x0+x1)/2; c.save(); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+4,y+16); c.lineTo(x1-4,y+16); c.lineTo(x1-4,y); c.moveTo(m,y+16); c.lineTo(m,y+30); c.stroke(); c.restore();
  if(txt) ecrire(c,txt,m,y+30+taille*.62,taille*Math.min(1.08,z),coul); }

FILMS['convertir-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.915, '01-question':16.8, '01b-reponse':12.955, '02-commentaire':7.065, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['convertir-durees'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const U=s=>s.split(' ').join(NBSP), BLC='#74c0fc', ORC='#ffc078';
  const finTitre=m0('Le')-.08, tCh=m0('champion'), tSo=m0('souffle'), tHe=m0('heure'), tMoi=m0('Moi'), tDix=m0('dix');
  const t1=mq('une'), t15=mq('quinze'), tSous=mq('sous'), tCo=mq('Combien'), tMi=mq('minutes');
  const r1=mr('Une'), r60=mr('soixante'), rP=mr('Plus'), r15=mr('quinze'), r75=mr('soixante-quinze'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rAj=mr('ajoute'), r15b=mr('quinze',2), rCr=mr('croit'), rMi=mr('minutes',2);
  const c90=mc('quatre-vingt-dix'), cMi=mc('minutes'), cCo=mc('combien'), cH=mc("d'heures"), cMi2=mc('minutes',2);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : l'océan, le cachalot plonge, Ti Margo retient son souffle */
      oceanPd66(c,T); const u=Math.max(0,Math.min(1,(T-acc)/9)); cachalotPd66(c,640+60*u,330+120*u,.82,.42);
      plongeusePd66(c,190,632,1); if(T>=tDix) chronoPd66(c,330,568,62,10*Math.min(1,(T-tDix)/.4),{z:zoom(T,tDix,.3)});
      if(T<tSo) et(c,T,tCh,'un champion',700,72,70,BLEU); else if(T<tMoi) et(c,T,tSo,`plus d’1${NBSP}h sous l’eau${NBSP}!`,600,72,64,ORANGE,1); else et(c,T,tMoi,`Moi${NBSP}: 10${NBSP}s`,560,72,70,ROSE); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,230,[[U('90 min'),c90],['=',cCo],[U('? h'),cH,J],[U('? min'),cMi2,J]],120,{maxW:940});
      c.save(); c.fillStyle='#3d8fd1'; c.beginPath(); c.roundRect(110,410,836,190,30); c.fill(); c.restore(); cachalotPd66(c,528,500,.58,.08); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[[U('1 h 15 min'),q],['=',q],[U('75 min'),q,OK]],110,{maxW:940});
      piegeTA(c,T,'A',130,350,['1 + 15 = 16',`sans convertir${NBSP}!`],LA,rAj,r15b+.4,{taille:80,r:44,maxW:800}); piegeTA(c,T,'B',130,570,[U('1 h = 100 min :'),U('faux !')],LB,rCr,rMi+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* 60 + 15 = 75 : une pellicule de 60 min et une de 15 */
      oceanPd66(c,T); cachalotPd66(c,528,555,.5,.08);
      const ppm=10, x0=528-(75*ppm+24)/2; pelliculePd66(c,x0,330,60,ppm,110,{coul:BLC,u:(T-r1)/.5}); pelliculePd66(c,x0+60*ppm+24,330,15,ppm,110,{coul:ORC,u:(T-r15)/.4});
      if(T>=r1+.4) ecrire(c,U('1 h'),x0+30*ppm,232,60,BLC);
      if(T>=r60) accoladePd66(c,x0,x0+60*ppm,398,U('60 min'),BLC,56,zoom(T,r60,.3)); if(T>=r15) accoladePd66(c,x0+60*ppm+24,x0+75*ppm+24,398,'15',ORC,56,zoom(T,r15,.3));
      if(T<rP) bandeauPd66(c,T,[[U('1 h'),r1],['=',r60-.05],[U('60 min'),r60]],96); else bandeauPd66(c,T,[['60',rP],['+',rP,J],['15',r15],['=',r75-.05],[U('75 min'),r75,OK]],96); }
    else { /* la question : le cachalot reste 1 h 15 min sous l'eau */
      oceanPd66(c,T); cachalotPd66(c,528,440,.9,.3);
      if(T>=tSous) et(c,T,tSous,'sous l’eau',528,660,62,BLEU);
      bandeauPd66(c,T,[[U('1 h'),t1],[U('15 min'),t15],['=',tCo],[U('? min'),tMi,J]],100); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien de',tCo,mq('de')),ph(`minutes${NBSP}?`,tMi)],pause:pauseQ,
    choix:[[`16${NBSP}min`,'seize'],[`115${NBSP}min`,'cent'],[`75${NBSP}min`,'soixante-quinze']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`75${NBSP}minutes`,r75)],suite:[] };
  poserMiniature(outils,q-.3,'Combien de<br>minutes ?',ardoiseMini([['sous l’eau','#ffd43b'],[`1${NBSP}h 15${NBSP}min`],[`=${NBSP}?${NBSP}min`]],560,310));
  return { clips,FIN,titre:"Le cachalot",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
