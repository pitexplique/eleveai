/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 43 : « Le cyclisme sur piste » (micro multiplication_decimale_posee), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-multiplier-decimal-short.json.
   8 tours de 0,25 km : A 20, B 200, C 2 → C (25 × 8 = 200, deux chiffres après la virgule). Commentaire : 0,25 × 12.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu43).
   ============================================================ */

/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauMu43(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Ti Margo sur un VÉLO DE PISTE, de profil, vers la droite : (x, yBas) le sol sous le pédalier, s ; roue arrière pleine, casque profilé */
function pistardMu43(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const V='#7cc242', VF='#2b8a3e', a=T*7, M=[0,-50], H=[-34,-148], pied=k=>[M[0]+Math.cos(a+k*Math.PI)*24,M[1]+Math.sin(a+k*Math.PI)*24];
  const jambe=(k,coul)=>{ const P=pied(k), dx=P[0]-H[0], dy=P[1]-H[1], D=Math.hypot(dx,dy), L=68, h=Math.sqrt(Math.max(0,L*L-D*D/4)), K=[(H[0]+P[0])/2+dy/D*h,(H[1]+P[1])/2-dx/D*h]; c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(...H); c.lineTo(...K); c.lineTo(...P); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(P[0]+6,P[1]+3,16,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=15; c.beginPath(); c.moveTo(-40,-142); c.quadraticCurveTo(-118,-150,-136,-186); c.quadraticCurveTo(-138,-212,-114,-206); c.stroke(); jambe(1,VF);
  c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(-88,-46,43,0,7); c.fill(); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(-88,-46); c.arc(-88,-46,36,a*.8,a*.8+.7); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-88,-46); c.arc(-88,-46,36,a*.8+Math.PI,a*.8+Math.PI+.7); c.closePath(); c.fill(); c.lineWidth=8; c.beginPath(); c.arc(92,-46,42,0,7); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=2.5; for(let k=0;k<6;k++){ const b=a+k*Math.PI/3; c.beginPath(); c.moveTo(92,-46); c.lineTo(92+Math.cos(b)*38,-46+Math.sin(b)*38); c.stroke(); }
  c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.moveTo(-88,-46); c.lineTo(0,-50); c.lineTo(-30,-128); c.lineTo(-88,-46); c.moveTo(0,-50); c.lineTo(58,-122); c.lineTo(-27,-120); c.moveTo(62,-140); c.lineTo(92,-46); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.moveTo(60,-138); c.quadraticCurveTo(98,-144,94,-122); c.quadraticCurveTo(90,-112,78,-114); c.moveTo(-50,-134); c.lineTo(-12,-134); c.stroke();
  c.strokeStyle='#1c7ed6'; c.lineWidth=42; c.beginPath(); c.moveTo(-28,-150); c.lineTo(10,-188); c.stroke(); jambe(0,V); c.strokeStyle=V; c.lineWidth=14; c.beginPath(); c.moveTo(18,-190); c.lineTo(44,-146); c.lineTo(80,-122); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(82,-120,9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(46,-212,38,28,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(54,-236,15,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(55,-237,11,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(58,-236,6,0,7); c.fill(); c.strokeStyle='#5c1f0e'; c.beginPath(); c.arc(60,-210,15,.1*Math.PI,.65*Math.PI); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#8a6500'; c.beginPath(); c.moveTo(78,-250); c.quadraticCurveTo(60,-276,28,-268); c.quadraticCurveTo(-20,-256,-64,-206); c.quadraticCurveTo(-24,-214,8,-230); c.lineTo(36,-246); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le VÉLODROME : tribunes, virage relevé en bois ; tout défile vers la gauche */
function velodromeMu43(c,T){ c.fillStyle='#364fc7'; c.fillRect(-50,-50,1160,830); c.fillStyle='#3b5bdb'; for(let i=0;i<4;i++) c.fillRect(-50,40+i*66,1160,30); const PU=['#ffa94d','#f06595','#69db7c','#ffe066','#74c0fc']; for(let l=0;l<4;l++) for(let i=0;i<17;i++){ const x=((i*72+l*30-T*46+9000)%1224)-60; c.fillStyle=PU[(i*3+l)%5]; c.beginPath(); c.roundRect(x-16,34+l*66,32,24,9); c.fill(); c.fillStyle=['#f1c27d','#8d5524','#c68642'][(i+l)%3]; c.beginPath(); c.arc(x,24+l*66,13,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.fillRect(-50,300,1160,22); c.fillStyle='#d9a066'; c.fillRect(-50,322,1160,500); c.strokeStyle='rgba(122,74,26,.35)'; c.lineWidth=4; for(let i=0;i<12;i++){ const x=((i*110-T*330+99000)%1320)-120; c.beginPath(); c.moveTo(x+60,322); c.lineTo(x-90,760); c.stroke(); } for(const y of [400,478,556]){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); } c.fillStyle='#1c7ed6'; c.fillRect(-50,664,1160,90); c.fillStyle='#e03131'; c.fillRect(-50,610,1160,9); c.fillStyle='#212529'; c.fillRect(-50,640,1160,9); }
function decimMu43(c,T,cx,y,ent,dec,taille,t,tU,coul=CRAIE.blanc){ if(T<t) return; c.font=`800 ${taille}px "Segoe UI"`; const m=s=>c.measureText(s).width, a=m(ent), v=m(','), b=m(dec), x0=cx-(a+v+b)/2, k=Math.min(1.05,zoom(T,t,.35)); ecrire(c,ent,x0+a/2,y,taille*k,coul); ecrire(c,',',x0+a+v/2,y,taille*k,ROUGE_MU); ecrire(c,dec,x0+a+v+b/2,y,taille*k,coul);
  if(T>=tU){ const u=Math.min(1,(T-tU)/.4); c.strokeStyle=CRAIE.ret; c.lineWidth=taille*.075; c.lineCap='round'; c.beginPath(); c.moveTo(x0+a+v+6,y+taille*.56); c.lineTo(x0+a+v+6+(b-12)*u,y+taille*.56); c.stroke(); } }

FILMS['multiplier-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.05, '01-question':13.31, '01b-reponse':15.26, '02-commentaire':4.505, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplier-decimal'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tCy=m0('cyclisme'), tTo=m0('tour'), t025=m0('zéro');
  const t8=mq('huit'), tComb=mq('Combien');
  const a25=mr('Vingt-cinq'), aF=mr('fois'), a8=mr('huit'), a200=mr('deux'), tD=mr('Deux',2), t2v=mr('deux',3), t2=mr('deux',4), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), tRe=mr('remet'), tUn=mr("qu'un"), tOu=mr('oublie');
  const t12=mc('douze');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le vélodrome */
      velodromeMu43(c,T); pistardMu43(c,T,520,640,1.5); if(T<tTo) et(c,T,tCy,'cyclisme sur piste',528,96,72,ROSE); else et(c,T,tTo,T>=t025-.1?`1 tour${NBSP}: 0,25 km`:'1 tour',528,96,78,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,84,66,ORANGE); et(c,T,t12,'12 tours',528,240,86,BLEU); et(c,T,t12+.4,`1 tour${NBSP}: 0,25 km`,528,380,70,ROSE); ligneTA(c,T,528,570,[['0,25',t12],['×',t12+.4,J],['12',t12+.5],['=',t12+.8],['?',t12+.9,J]],170,{maxW:980}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,120,[['0,25',q],['×',q,J],['8',q],['=',q],['2,00',q,OK],['=',q],['2',q,OK]],124,{maxW:980});
      piegeTA(c,T,'A',110,330,['1 seul chiffre','après la virgule'],LA,tRe,tUn+.5,{taille:88,r:46,maxW:840}); piegeTA(c,T,'B',110,560,['virgule oubliée'],LB,tOu,tOu+.7,{taille:92,r:46,maxW:840}); }
    else if(T>=a25-.1){ /* 25 × 8 = 200, puis 2,00 */
      ardoise(c); poseeCA(c,T,375,165,['25','8'],{taille:128,signe:'×',tNb:[a25,a8],retenues:[{r:'d',t:a200,v:4}],res:'200',tRes:{u:a200,d:a200+.12,c:a200+.24}});
      et(c,T,tD,'2 chiffres',770,90,62,ORANGE); et(c,T,tD+.5,'après la virgule',770,196,60,ORANGE); decimMu43(c,T,770,320,'0','25',120,tD+.3,tD+.8); decimMu43(c,T,770,490,'2','00',140,t2v,t2v+.6,OK); if(T>=t2) et(c,T,t2,`2,00 = 2 km`,528,640,82,VERT); }
    else { /* 8 tours de 0,25 km */
      velodromeMu43(c,T); pistardMu43(c,T,528,660,1.4); et(c,T,q-.5,`1 tour${NBSP}: 0,25 km`,270,215,54,ORANGE); et(c,T,t8,'8 tours',850,215,64,ROSE); bandeauMu43(c,T,[['0,25',t8],['×',t8+.2,J],['8',t8+.3],['=',tComb],['?',tComb+.1,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de kilomètres${NBSP}?`,mq('de'),mq('kilomètres'))],pause:pauseQ,
    choix:[['20','vingt'],['200','deux'],['2','deux',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`2${NBSP}kilomètres`,t2)],suite:[] };
  poserMiniature(outils,tComb,'0,25 × 8<br>= ?',ardoiseMini([['1 tour : 0,25 km','#ffd43b'],['8 tours'],['0,25 × 8 = ?']],560,310));
  return { clips,FIN,titre:"Le cyclisme sur piste",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
