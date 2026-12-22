/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 98 : « Le blason de l'équipe » (micro figure_codage), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-codage-short.json.
   Dans un vestiaire, Ti Margo brandit le drapeau de son équipe (un blason à quatre côtés, un griffon dessus) ; le bouc, la mascotte (cornes, barbiche), mâche le coin du tissu.
   Q : 4 côtés avec le même petit trait, aucun angle droit codé : nom sûr ? → B (un losange) ; A et C demanderaient des angles droits codés. Commentaire : quel code ajouter pour un carré ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Fi98).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi98(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauFi98(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const radFi98=d=>d*Math.PI/180;
const sUFi98=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
/* Les 4 sommets d'un LOSANGE : centre (cx, cy), côté L, angle a (degrés) entre deux côtés, tourné de r degrés */
function losPtsFi98(cx,cy,L,a,r){ const u=[Math.cos(radFi98(r))*L,-Math.sin(radFi98(r))*L], v=[Math.cos(radFi98(r+a))*L,-Math.sin(radFi98(r+a))*L], P0=[cx-(u[0]+v[0])/2,cy-(u[1]+v[1])/2];
  return [P0,[P0[0]+u[0],P0[1]+u[1]],[P0[0]+u[0]+v[0],P0[1]+u[1]+v[1]],[P0[0]+v[0],P0[1]+v[1]]]; }
/* LES PETITS TRAITS de codage au milieu de [AB] : n traits, u = apparition, lueur = halo */
function traitsFi98(c,A,B,n,u=1,lueur=0,lg=22){ if(!(u>0)) return; const m=sUFi98(A,B,.5), dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), tx=dx/L, ty=dy/L, nx=-ty, ny=tx, k=Math.min(1,u)*lg;
  c.save(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(...m,36,0,7); c.fill(); } c.strokeStyle='#e03131'; c.lineWidth=8; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*15, px=m[0]+tx*o, py=m[1]+ty*o; c.beginPath(); c.moveTo(px-nx*k,py-ny*k); c.lineTo(px+nx*k,py+ny*k); c.stroke(); } c.restore(); }
/* Le GRIFFON du blason : corps de lion doré (pattes, queue à houppe), tête d'aigle blanche au bec jaune crochu, grande aile brune levée ; centré en (x, y), s */
function griffonFi98(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const L='#e0a84a', LF='#8a5a1e';
  c.strokeStyle=LF; c.lineWidth=7; c.beginPath(); c.moveTo(44,14); c.quadraticCurveTo(96,10,88,-36); c.stroke(); c.fillStyle=LF; c.beginPath(); c.ellipse(88,-44,9,13,0,0,7); c.fill();
  c.strokeStyle=LF; c.lineWidth=12; for(const k of [-26,-8,20,38]){ c.beginPath(); c.moveTo(k,20); c.lineTo(k,56); c.stroke(); }
  c.fillStyle=L; c.strokeStyle=LF; c.lineWidth=4; c.beginPath(); c.ellipse(8,8,50,26,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#8a5a1e'; c.beginPath(); c.moveTo(0,-4); c.quadraticCurveTo(-6,-70,40,-86); c.quadraticCurveTo(30,-62,50,-60); c.quadraticCurveTo(40,-40,56,-34); c.quadraticCurveTo(36,-16,30,4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(-28,-4); c.quadraticCurveTo(-46,-26,-40,-48); c.quadraticCurveTo(-30,-66,-12,-60); c.lineTo(-4,-74); c.lineTo(-2,-54); c.quadraticCurveTo(6,-40,-8,-8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.beginPath(); c.moveTo(-40,-50); c.lineTo(-70,-46); c.quadraticCurveTo(-72,-34,-62,-32); c.lineTo(-58,-38); c.lineTo(-40,-38); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-26,-50,4.5,0,7); c.fill(); c.restore(); }
/* Le VESTIAIRE : casiers bleus, banc */
function vestiaireFi98(c){ c.fillStyle='#e7f5ff'; c.fillRect(-50,-50,1160,830); for(let i=0;i<9;i++){ const x=-20+i*122; c.fillStyle='#1c7ed6'; c.fillRect(x,40,112,470); c.fillStyle='#1864ab'; c.fillRect(x+12,60,88,10); c.fillRect(x+12,80,88,10); c.fillStyle='#ced4da'; c.fillRect(x+90,260,8,40); }
  c.fillStyle='#ced4da'; c.fillRect(-50,560,1160,260); c.fillStyle='#a0612b'; c.fillRect(-50,500,1160,26); c.fillStyle='#5c3a1e'; c.fillRect(40,526,18,40); c.fillRect(1000,526,18,40); }
/* Le BOUC, mascotte : de profil, tête vers la gauche ; (x, yBas) les sabots, s ; cornes, barbiche ; il mâche */
function boucFi98(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const B='#f8f9fa', BF='#868e96', m=Math.sin(T*8)*3;
  c.strokeStyle='#495057'; c.lineWidth=16; for(const k of [-70,-40,60,90]){ c.beginPath(); c.moveTo(k,-110); c.lineTo(k,-8); c.stroke(); } c.fillStyle='#343a40'; for(const k of [-70,-40,60,90]) c.fillRect(k-10,-12,20,12);
  c.fillStyle=B; c.strokeStyle=BF; c.lineWidth=4; c.beginPath(); c.ellipse(10,-150,110,58,0,0,7); c.fill(); c.stroke(); c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(40,-170,50,24,0,0,7); c.fill();
  c.fillStyle=B; c.beginPath(); c.moveTo(116,-170); c.lineTo(140,-200); c.lineTo(124,-160); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-80,-180); c.quadraticCurveTo(-110,-230,-120,-250); c.lineTo(-74,-262); c.quadraticCurveTo(-60,-220,-40,-190); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-130,-268,50,34,-.35,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-172,-246+m*.4,22,16,-.3,0,7); c.fill(); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=12; for(const k of [0,22]){ c.beginPath(); c.moveTo(-120+k,-296); c.quadraticCurveTo(-90+k,-350,-50+k,-330); c.stroke(); }
  c.fillStyle=B; c.strokeStyle=BF; c.lineWidth=4; c.beginPath(); c.ellipse(-96,-282,22,9,.4,0,7); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-170,-234); c.lineTo(-160,-196+m); c.lineTo(-148,-232); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-140,-278,7,5,0,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.ellipse(-140,-278,7,2.4,0,0,7); c.fill();
  c.restore(); }
/* Le DRAPEAU de l'équipe : hampe tenue par Ti Margo, tissu rouge, blason losange blanc et griffon ; le coin bas droit est dans la bouche du bouc */
function drapeauFi98(c,T,hx,hy){ const o=Math.sin(T*2)*8; c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(hx,hy+40); c.lineTo(hx+40,150); c.stroke();
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=4; c.beginPath(); c.moveTo(hx+40,158); c.quadraticCurveTo(560,130+o,700,170); c.lineTo(742,414); c.quadraticCurveTo(580,420-o,hx+40,380); c.closePath(); c.fill(); c.stroke();
  const P=losPtsFi98(560,285,120,70,-6); figureFA(c,P,{coul:'#f8f9fa',trait:'#fcc419',lw:6,ombre:false}); griffonFi98(c,566,292,.75); }
const LOSFi98=losPtsFi98(330,385,300,70,-6);

FILMS['codage']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.305, '01-question':19.335, '01b-reponse':13.365, '02-commentaire':6.44, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['codage'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:56px!important;line-height:1.08;min-height:100px;}'; document.head.append(s2); }
  const finTitre=m0('Voici')-.08, tBl=m0('blason'), tTr=m0('travers'), tCo=m0('codes');
  const qCo=mq('côtés'), qTr=mq('trait'), qCd=mq('codé'), qQu=mq('Quel');
  const rQu=mr('Quatre'), rLo=mr('losange'), rCa=mr('carré'), rRe=mr('rectangle'), rCd=mr('coder'), rDr=mr('droits'), rCr=mr('crois');
  const cCo=mc('code'), cCa=mc('carré');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le vestiaire, le drapeau, le bouc */
      vestiaireFi98(c); drapeauFi98(c,T,280+70*1.3,680-140*1.3); boucFi98(c,T,900,690,.95); margoFi98(c,280,680,1.3,{maillot:'#c92a2a'});
      if(T<tTr) et(c,T,tBl,'le blason de mon équipe',528,72,58,BLEU); else if(T<tCo) et(c,T,tTr,'un peu de travers',528,72,58,ROSE); else et(c,T,tCo,`mais tous les codes${NBSP}!`,528,72,58,VERT,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cCo) ecrire(c,'Quel code ajouter',528,210,66*Math.min(1,zoom(T,cCo,.35)),'#ffd43b'); if(T>=cCa) ecrire(c,`pour en faire un carré${NBSP}?`,528,295,62*Math.min(1,zoom(T,cCa,.35)),'#f8f9fa');
      const P=losPtsFi98(400,520,170,70,-6); figureFA(c,P,{coul:'rgba(255,255,255,.1)',trait:'#f8f9fa',lw:7,ombre:false}); for(let i=0;i<4;i++) traitsFi98(c,P[i],P[(i+1)%4],1,1,0,18);
      ecrire(c,'?',P[0][0]-40,P[0][1]+20,80,'#ff922b'); margoFi98(c,880,700,.8,{maillot:'#c92a2a'}); }
    else { /* le blason sur l'ardoise : 4 côtés, le même petit trait */
      ardoise(c); const rep=T>=r; figureFA(c,LOSFi98,{coul:'rgba(201,42,42,.55)',trait:'#f8f9fa',lw:8,ombre:false,u:rep?1:(T-q-.2)/1});
      griffonFi98(c,340,400,1.1);
      const l=!rep&&T>=qTr&&T<qTr+1.4?.5+.5*Math.sin((T-qTr)*8):rep&&T>=rQu&&T<rLo?1:0;
      for(let i=0;i<4;i++) traitsFi98(c,LOSFi98[i],LOSFi98[(i+1)%4],1,rep?1:(T-qCo-i*.15)/.3,l);
      if(!rep){ et(c,T,qTr,'4 côtés, le même trait',330,592,50,BLEU); et(c,T,qCd,'aucun angle droit codé',420,678,44,ORANGE);
        margoFi98(c,850,690,1.1,{maillot:'#c92a2a'}); bandeauFi98(c,T,[['à coup sûr',qQu],[':',qQu],['?',qQu+.1,J]],88); }
      else { piegeTA(c,T,'A',80,572,[`carré${NBSP}: angles codés`],rCa,rCd,rDr+.3,{taille:80,r:38,maxW:900}); piegeTA(c,T,'C',80,668,[`rectangle${NBSP}: angles codés`],rRe,rCd,rDr+.3,{taille:80,r:38,maxW:900});
        margoFi98(c,890,500,.85,{maillot:'#c92a2a'}); bandeauFi98(c,T,[['4 côtés égaux',rQu],[':',rQu],['losange',rLo,OK]],80); } }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Quel nom',qQu,mq('nom')),ph(`à coup sûr${NBSP}?`,mq('à'),mq('coup'),mq('sûr'))],pause:pauseQ,
    choix:[['Un carré','carré'],['Un losange','losange'],['Un rectangle','rectangle']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('un losange',mr('un'),rLo)],suite:[] };
  poserMiniature(outils,q+6.5,'Le blason<br>de l’équipe',ardoiseMini([['4 côtés, même trait','#ffd43b'],[`son nom${NBSP}?`]],560,310));
  return { clips,FIN,titre:"Le blason de l'équipe",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
