/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 96 : « Attention, émeus ! » (micro figure_propriete), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-proprietes-figures-short.json.
   Une longue route de terre rouge ; un panneau jaune posé sur la pointe, un émeu dessiné dessus ; un vrai émeu (grand, plumage brun en mèches, long cou bleuté) traverse.
   Q : le panneau = un carré posé sur la pointe (demi-diagonale 220 px), 4 côtés codés et 4 angles droits → C (carré ; A rectangle pas assez précis, B triangle). Il tourne de 45° et se pose à plat dans la réponse.
   Commentaire : un rectangle, un côté de 7 cm, celui d'en face ? Ceinture blanche. Dessins propres à l'épisode (suffixe Fi96).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi96(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function traitsFi96(c,A,B,n,{u=1,coul='#c92a2a',L=40,lw=8,lueur=0}={}){ if(!(u>0)) return; const k=Math.min(1.15,u), dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  if(lueur>0) halo_FA(c,mx,my,L*1.2+n*8,lueur); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, cx=mx+ux*o, cy=my+uy*o; c.beginPath(); c.moveTo(cx-nx*L/2*k,cy-ny*L/2*k); c.lineTo(cx+nx*L/2*k,cy+ny*L/2*k); c.stroke(); } c.restore(); }
const tourneFi96=(pts,cx,cy,a)=>{ const t=a*Math.PI/180, co=Math.cos(t), si=Math.sin(t); return pts.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co]); };
const easeFi96=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
/* L'ÉMEU de profil, tête à droite : (x, yBas) les pieds, s (hauteur ≈ 330 × s) ; corps rond en mèches brunes, long cou gris-bleu, petite tête, bec noir, longues pattes grises ; pas = la marche */
function emeuFi96(c,x,yBas,s,{pas=0,silhouette=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const S=silhouette;
  c.strokeStyle=S||'#868e96'; c.lineWidth=10; for(const [x0,d] of [[-10,pas],[14,-pas]]){ c.beginPath(); c.moveTo(x0,-150); c.lineTo(x0+d*22,-70); c.lineTo(x0+d*10,0); c.stroke(); c.beginPath(); c.moveTo(x0+d*10,0); c.lineTo(x0+d*10+22,0); c.stroke(); }
  c.fillStyle=S||'#6b4f2a'; c.beginPath(); c.ellipse(-10,-190,92,62,-.1,0,7); c.fill();
  if(!S){ c.strokeStyle='#4a3519'; c.lineWidth=4; for(let i=0;i<14;i++){ const a=-2.8+i*.42, r=70; c.beginPath(); c.moveTo(-10+Math.cos(a)*r*.5,-190+Math.sin(a)*r*.4); c.quadraticCurveTo(-10+Math.cos(a)*r*1.05,-190+Math.sin(a)*r*.75,-10+Math.cos(a+.2)*r*1.2,-184+Math.sin(a+.2)*r*.8); c.stroke(); } }
  c.strokeStyle=S||'#748ea6'; c.lineWidth=20; c.beginPath(); c.moveTo(62,-210); c.quadraticCurveTo(84,-270,80,-318); c.stroke();
  c.fillStyle=S||'#5c6e80'; c.beginPath(); c.ellipse(86,-326,22,16,.1,0,7); c.fill(); c.fillStyle=S||'#212529'; c.beginPath(); c.moveTo(104,-330); c.lineTo(130,-322); c.lineTo(104,-318); c.closePath(); c.fill();
  if(!S){ c.fillStyle='#e67700'; c.beginPath(); c.arc(92,-330,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(93,-330,2.5,0,7); c.fill(); } c.restore(); }
/* LE PANNEAU jaune posé sur la pointe : P = les 4 sommets ; un émeu noir dessiné dedans ; poteau en dessous si poteau */
function panneauFi96(c,P,{poteau=false,emeu=true,lueur=0}={}){ const g=[(P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2], h=Math.hypot(P[2][0]-P[0][0],P[2][1]-P[0][1])/2;
  if(poteau){ c.fillStyle='#adb5bd'; c.fillRect(g[0]-9,P[2][1]-4,18,250); }
  c.save(); c.lineJoin='round'; if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=34; c.beginPath(); c.moveTo(...P[0]); for(const p of P.slice(1)) c.lineTo(...p); c.closePath(); c.stroke(); }
  c.fillStyle='#fcc419'; c.strokeStyle='#212529'; c.lineWidth=h*.06; c.beginPath(); c.moveTo(...P[0]); for(const p of P.slice(1)) c.lineTo(...p); c.closePath(); c.fill(); c.stroke();
  if(emeu) emeuFi96(c,g[0]-h*.08,g[1]+h*.44,h*.0026,{silhouette:'#212529'}); c.restore(); }
/* LA ROUTE australienne : ciel, terre rouge, route goudronnée qui file vers l'horizon, buissons secs */
function routeFi96(c){ c.fillStyle='#ffd8a8'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff4e6'; c.beginPath(); c.arc(860,110,50,0,7); c.fill();
  c.fillStyle='#d9480f'; c.fillRect(-50,330,1160,450); c.fillStyle='#495057'; c.beginPath(); c.moveTo(470,330); c.lineTo(586,330); c.lineTo(1000,780); c.lineTo(60,780); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; for(let i=0;i<5;i++){ const t=i/5, y=340+t*t*440, w=4+t*14, hh=10+t*40; c.fillRect(528-w/2,y,w,hh); }
  c.fillStyle='#a9e34b'; for(const [x,y,r] of [[60,380,26],[140,360,18],[940,400,30],[1010,370,20]]){ c.beginPath(); c.arc(x,y,r,Math.PI,0); c.fill(); } }
function bandFi96(c){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); }

FILMS['proprietes-figures']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.84, '01-question':16.335, '01b-reponse':15.975, '02-commentaire':9.27, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['proprietes-figures'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('En')-.08, tPa=m0('panneau'), tAt=m0('attention'), tEm=m0('émeus'), tFo=m0('forme');
  const qQu=mq('quatre'), qEg=mq('égaux'), qQ2=mq('quatre',2), qDr=mq('droits'), qNo=mq('Quel');
  const rTo=mr('tourne'), rTe=mr('tête'), rCa=mr('carré'), rPo=mr('pointe'), rUn=mr('Un',2), rPr=mr('précis'), rTr=mr('triangle'), rTs=mr('trois'), rCo=mr('côtés',2);
  const cSe=mc('sept'), cFa=mc('face');
  /* le panneau : un carré posé sur la pointe, centre (528, 450), demi-diagonale 220 px (côté ≈ 311 px) */
  const G=[528,450], P0=[[528,230],[748,450],[528,670],[308,450]];
  /* à toi : rectangle 7 cm × 4 cm à 60 px par cm */
  const RC=[[318,300],[738,300],[738,540],[318,540]];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la route, le panneau, l'émeu qui traverse */
      routeFi96(c); panneauFi96(c,[[820,170],[920,270],[820,370],[720,270]],{poteau:true,lueur:T>=tFo?1:0});
      const xe=Math.min(1200,-120+Math.max(0,T-1)*95); emeuFi96(c,xe,640,1.25,{pas:Math.sin(T*7)});
      margoFi96(c,150,700,.85,{coiffe:'chapeau'});
      if(T<tAt) et(c,T,tPa,'le panneau',820,450,60,BLEU); else if(T<tFo) et(c,T,tAt,`attention, émeus${NBSP}!`,735,630,54,RG); else et(c,T,tFo,'sa forme ?',800,470,62,VERT,1); }
    else if(T>=com){ /* à toi : un rectangle, 7 cm, et en face ? */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      figureFA(c,RC,{coul:'#fcc419',trait:'#f8f9fa',lw:8}); for(let i=0;i<4;i++) codeFA(c,RC[i],RC[(i+3)%4],RC[(i+1)%4],{t:30});
      coteFA(c,...RC[0],...RC[1],`7${NBSP}cm`,{dec:50,taille:56,vis:z3(T,cSe)}); coteFA(c,...RC[2],...RC[3],'?',{dec:50,taille:62,vis:z3(T,cFa),lueur:T>=cFa?1:0});
      margoFi96(c,150,705,.6,{coiffe:'chapeau'}); }
    else if(T>=rUn){ /* les deux pièges */
      ardoise(c); bandFi96(c); ecrire(c,'un carré',528,81,92,OK);
      { const Ps=[[480,590],[590,590],[590,700],[480,700]]; panneauFi96(c,Ps); for(let i=0;i<4;i++) codeFA(c,Ps[i],Ps[(i+3)%4],Ps[(i+1)%4],{t:20}); }
      piegeTA(c,T,'A',110,320,['pas assez précis'],(rPr)-.5,rPr,rPr+.5,{taille:80,r:44,maxW:840});
      piegeTA(c,T,'B',110,500,['4 côtés, pas 3'],(rTs)-.5,rTs,rCo+.3,{taille:80,r:44,maxW:840});
      margoFi96(c,880,712,.55,{coiffe:'chapeau'}); }
    else if(T>=r){ /* je le tourne dans ma tête : un carré posé sur la pointe */
      ardoise(c); const a=-45*easeFi96((T-rTo)/(rTe+.5-rTo)), P=tourneFi96(P0,G[0],G[1],a);
      panneauFi96(c,P); for(let i=0;i<4;i++){ codeFA(c,P[i],P[(i+3)%4],P[(i+1)%4],{t:34}); traitsFi96(c,P[i],P[(i+1)%4],1); }
      if(T>=rCa){ bandFi96(c); ecrire(c,'un carré',528,81,92,OK); }
      et(c,T,rPo,'posé sur la pointe',528,668,50,VERT,1); }
    else { /* le panneau : 4 côtés égaux, 4 angles droits */
      ardoise(c); panneauFi96(c,P0); for(let i=0;i<4;i++){ traitsFi96(c,P0[i],P0[(i+1)%4],1,{u:z3(T,qEg)}); codeFA(c,P0[i],P0[(i+3)%4],P0[(i+1)%4],{t:34,u:(T-qDr)/.5}); }
      et(c,T,qQu,'4 côtés égaux',240,205,52,BLEU); et(c,T,qQ2,'4 angles droits',815,205,52,BLEU);
      if(T>=qNo){ bandFi96(c); ecrire(c,`le nom le plus précis${NBSP}: ?`,528,81,64,ORANGE); }
      margoFi96(c,120,712,.55,{coiffe:'chapeau'}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Quel est son nom le plus précis${NBSP}?`,qNo,Math.max(qNo+.15,mq('est')),mq('son'),mq('nom'),mq('le'),mq('plus'),mq('précis'))],pause:pauseQ,
    choix:[['Un rectangle','rectangle'],['Un triangle','triangle'],['Un carré','carré']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`un carré, posé sur la pointe`,mr('un'),rCa,mr('posé'),mr('sur'),mr('la'),rPo)],suite:[] };
  poserMiniature(outils,q+4.5,'Attention,<br>émeus !',ardoiseMini([['4 côtés égaux','#ffd43b'],['4 angles droits','#ffd43b'],['son nom ?']],560,310));
  return { clips,FIN,titre:"Attention, émeus !",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
