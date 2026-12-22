/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 94 : « La pie et les cartes » (micro figure_quadrilatere), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-quadrilateres-short.json.
   Une table de jeu ; la pie (noir et blanc, longue queue bleu-vert) s'envole avec une carte « carreau » dans le bec ; Ti Margo saute pour la rattraper.
   Q : le carreau agrandi, losange de diagonales 280 et 420 px (côté ≈ 252 px), 4 côtés codés, aucun angle droit → B (losange ; A carré, C rectangle). Commentaire : 4 côtés égaux et 4 angles droits, qui suis-je ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Fi94).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi94(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function traitsFi94(c,A,B,n,{u=1,coul='#f8f9fa',L=40,lw=8,lueur=0}={}){ if(!(u>0)) return; const k=Math.min(1.15,u), dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  if(lueur>0) halo_FA(c,mx,my,L*1.2+n*8,lueur); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, cx=mx+ux*o, cy=my+uy*o; c.beginPath(); c.moveTo(cx-nx*L/2*k,cy-ny*L/2*k); c.lineTo(cx+nx*L/2*k,cy+ny*L/2*k); c.stroke(); } c.restore(); }
/* Une CARTE à jouer : (x, y) le centre, w, h, angle a ; un carreau rouge au milieu et dans deux coins */
function carteFi94(c,x,y,w,h,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.1); c.fill(); c.stroke();
  const car=(cx,cy,s)=>{ c.fillStyle='#e03131'; c.beginPath(); c.moveTo(cx,cy-s*1.4); c.lineTo(cx+s,cy); c.lineTo(cx,cy+s*1.4); c.lineTo(cx-s,cy); c.closePath(); c.fill(); };
  car(0,0,w*.2); car(-w*.32,-h*.36,w*.07); car(w*.32,h*.36,w*.07); c.restore(); }
/* LA PIE en vol, de profil : (x, y) le corps ; tête, poitrine et dos noirs, ventre et épaules blancs, longue queue bleu-vert ; carte dans le bec ; ailes battantes (b) */
function pieFi94(c,x,y,s,{b=0,carte=true,sens=1}={}){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#0b7285'; c.beginPath(); c.moveTo(-40,-8); c.lineTo(-180,6); c.quadraticCurveTo(-204,30,-182,52); c.lineTo(-40,16); c.closePath(); c.fill(); c.strokeStyle='#1864ab'; c.lineWidth=2; c.beginPath(); c.moveTo(-60,4); c.lineTo(-190,29); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,0,56,30,-.08,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(4,12,36,17,-.08,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(52,-14,24,0,7); c.fill(); c.beginPath(); c.moveTo(70,-20); c.lineTo(102,-10); c.lineTo(72,-4); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(58,-20,6,0,7); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(60,-20,3,0,7); c.fill();
  c.save(); c.rotate(-.5+b*.9); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-14,-14); c.quadraticCurveTo(-60,-120,-30,-150); c.quadraticCurveTo(20,-110,22,-16); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-6,-26); c.quadraticCurveTo(-30,-80,-14,-96); c.quadraticCurveTo(10,-70,12,-26); c.closePath(); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.moveTo(-30,-150); c.quadraticCurveTo(-48,-130,-50,-110); c.lineTo(-38,-108); c.closePath(); c.fill(); c.restore();
  if(carte) carteFi94(c,112,2,48,68,.3); c.restore(); }
/* LA TABLE DE JEU : tapis vert, cartes posées */
function tapisFi94(c){ c.fillStyle='#ffe8cc'; c.fillRect(-50,-50,1160,830); c.fillStyle='#d9b38c'; for(let x=0;x<1100;x+=110) c.fillRect(x,0,4,420);
  c.fillStyle='#8a5a2b'; c.fillRect(-50,420,1160,40); c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-30,440,1120,320,30); c.fill(); c.strokeStyle='#1f6f30'; c.lineWidth=8; c.stroke();
  for(const [x,y,a] of [[620,560,-.2],[700,590,.1],[790,560,.3],[880,600,-.1]]) carteFi94(c,x,y,80,112,a); }
function bandFi94(c){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); }

FILMS['quadrilateres']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.645, '01-question':16.535, '01b-reponse':12.55, '02-commentaire':7.765, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['quadrilateres'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;} #carte .q{font-size:44px!important;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0, l01=(T,a,b)=>T>=a&&T<b?1:0;
  const finTitre=m0('La')-.08, tPi=m0('pie'), tCa=m0('cartes'), tSy=m0('symbole'), tCr=m0('carreau');
  const qSy=mq('symbole'), qQu=mq('quatre'), qEg=mq('égaux'), qAu=mq('aucun'), qQe=mq('Quelle');
  const rQu=mr('Quatre'), rEg=mr('égaux'), rLo=mr('losange'), rUn=mr('Un'), rCa=mr('carré'), rRe=mr('rectangle'), rDr=mr('droits'), rAl=mr('Allez');
  const cQu=mc('quatre'), cEg=mc('égaux'), cQ2=mc('quatre',2), cDr=mc('droits'), cQui=mc('Qui');
  /* le carreau agrandi : losange de demi-diagonales 140 (horizontale) et 210 (verticale) ; côté ≈ 252 px ; angles ≈ 68° et 112° */
  const LO=[[528,250],[668,460],[528,670],[388,460]];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la pie s'envole avec la carte, Ti Margo saute */
      tapisFi94(c); const u=Math.max(0,T-tPi), xp=Math.min(720,380+u*90), yp=Math.max(190,330-u*40);
      pieFi94(c,xp,yp,1.25,{b:Math.sin(T*9)}); const saut=T>=tCa?Math.max(0,Math.sin((T-tCa)*3.2))*70:0;
      margoFi94(c,240,690-saut,1.05,{});
      if(T<tCa) et(c,T,tPi,'la pie',560,620,62,BLEU); else if(T<tSy) et(c,T,tCa,`mes cartes${NBSP}!`,640,640,62,ORANGE); else if(T<tCr) et(c,T,tSy,'un symbole rouge',640,640,60,ORANGE); else et(c,T,tCr,'le carreau',640,640,64,RG,1); }
    else if(T>=com){ /* à toi : qui suis-je ? */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cQu) ecrire(c,'4 côtés égaux',528,250,84,B); if(T>=cQ2) ecrire(c,'4 angles droits',528,380,84,B);
      et(c,T,cQui,`qui suis-je${NBSP}?`,528,530,74,ORANGE); margoFi94(c,150,705,.7); }
    else if(T>=rUn){ /* les deux pièges ; la pie rend la carte */
      ardoise(c); bandFi94(c); ecrire(c,'losange',528,81,92,OK);
      const LP=[[915,300],[975,410],[915,520],[855,410]]; figureFA(c,LP,{coul:'#e03131',trait:'#ffc9c9',lw:5}); for(let i=0;i<4;i++) traitsFi94(c,LP[i],LP[(i+1)%4],1,{L:22,lw:5});
      piegeTA(c,T,'A',110,300,['un carré a','des angles droits'],(rDr)-.5,rDr,rDr+.5,{taille:70,r:40,maxW:600});
      piegeTA(c,T,'C',110,500,['un rectangle a','des angles droits'],(rDr)-.5,rDr,rDr+.5,{taille:70,r:40,maxW:600});
      if(T>=rAl){ pieFi94(c,820,640,.8,{b:Math.sin(T*9),carte:false,sens:-1}); carteFi94(c,640,650,70,98,-.2); margoFi94(c,330,712,.5); } }
    else if(T>=r){ /* quatre côtés égaux, sans angle droit : un losange */
      ardoise(c); const ec=l01(T,rQu,rEg+.8);
      figureFA(c,LO,{coul:'#e03131',trait:'#ffc9c9',lw:8,lueurCotes:{0:ec,1:ec,2:ec,3:ec}});
      for(let i=0;i<4;i++) traitsFi94(c,LO[i],LO[(i+1)%4],1);
      bandFi94(c); ecrire(c,'4 côtés égaux',528,81,80,J);
      et(c,T,rLo,'losange',850,620,70,VERT,1); }
    else { /* le carreau agrandi : 4 côtés égaux, aucun angle droit */
      ardoise(c); figureFA(c,LO,{coul:'#e03131',trait:'#ffc9c9',lw:8,u:(T-qSy)/.8});
      for(let i=0;i<4;i++) traitsFi94(c,LO[i],LO[(i+1)%4],1,{u:z3(T,qEg)});
      et(c,T,qQu,'4 côtés égaux',230,205,58,BLEU); et(c,T,qAu,'aucun angle droit',785,205,48,RG);
      if(T>=qQe){ bandFi94(c); ecrire(c,`sa forme${NBSP}: ?`,528,81,80,ORANGE); }
      margoFi94(c,120,712,.55); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Quelle est cette figure${NBSP}?`,qQe,mq('est'),mq('cette'),mq('figure'))],pause:pauseQ,
    choix:[['Un carré','carré'],['Un losange','losange'],['Un rectangle','rectangle']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`quatre côtés égaux${NBSP}: losange`,rQu,mr('côtés'),rEg,rLo)],suite:[] };
  poserMiniature(outils,q+6,'La pie et<br>les cartes',ardoiseMini([['4 côtés égaux','#ffd43b'],['quelle figure ?']],560,310));
  return { clips,FIN,titre:"La pie et les cartes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
