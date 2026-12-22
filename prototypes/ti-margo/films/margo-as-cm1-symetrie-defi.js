/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 92 : « Le trou de la souris » (micro symetrie_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-symetrie-defi-short.json.
   Ti Margo plie sa feuille en deux, puis encore en deux ; la souris perce un trou au milieu du paquet. Je déplie : A 4, B 1, C 2 → A (un pli ouvert : 2 trous, l'autre : 4 trous, symétriques).
   Les plis sont calculés : les trous sont aux vraies places symétriques (centres des quarts de la feuille).
   Commentaire : trois plis avant le trou, combien de trous ? (non dit). Ceinture blanche. Dessins propres à l'épisode (suffixe As92).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs92(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeAs92=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs92=u=>u*u*(3-2*u);
/* UN PLI de la figure dessin(c, bouge) sur la droite (A, B) : la partie à gauche du sens A → B se replie sur l'autre ; p de 0 (à plat) à 1 (repliée) */
function pliLAs92(c,A,B,dessin,p,{alpha=.85}={}){ p=Math.max(0,Math.min(1,p)); if(p<=0){ dessin(c,false); return; } const th=Math.atan2(B[1]-A[1],B[0]-A[0]), k=Math.cos(Math.PI*p)||1e-3;
  c.save(); c.translate(...A); c.rotate(th); c.beginPath(); c.rect(-1e4,0,2e4,1e4); c.clip(); c.rotate(-th); c.translate(-A[0],-A[1]); dessin(c,false); c.restore();
  c.save(); c.globalAlpha=p>.5?alpha:1; c.translate(...A); c.rotate(th); c.scale(1,k); c.beginPath(); c.rect(-1e4,-1e4,2e4,1e4); c.clip(); c.rotate(-th); c.translate(-A[0],-A[1]); dessin(c,p>.5); c.restore(); }
/* UN TROU grignoté, bord en dents : (x, y), r ; fond = la couleur de dessous */
function trouAs92(c,x,y,r,fond,z=1){ if(z<=0) return; r*=Math.min(1.1,z); c.fillStyle=fond; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); for(let i=0;i<16;i++){ const a=i*Math.PI/8, R=r*(i%2?.84:1); c.lineTo(x+R*Math.cos(a),y+R*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); }
/* LA FEUILLE carrée de côté S, centrée en (cx, cy) ; état : p1 = 1er pli (la moitié gauche sur la droite), p2 = 2e pli (le haut sur le bas) ;
   trous (0 → 1) : les trous, aux centres des quarts (un seul trou percé à travers les 4 épaisseurs du paquet) ; fond = couleur sous la feuille */
function feuilleQAs92(c,cx,cy,S,{p1=0,p2=0,trous=0,fond='#1f3b2c',couches=0}={}){ const h=S/2, q=S/4;
  const papier=(g,b,x,y,w,hh)=>{ g.fillStyle=b?'#ffe8a3':'#fff9db'; g.strokeStyle=b?'#e67700':'#495057'; g.lineWidth=5; g.beginPath(); g.rect(x,y,w,hh); g.fill(); g.stroke(); };
  const T=(g,pts)=>{ if(trous>0) for(const [a,b] of pts) trouAs92(g,a,b,S*.06,fond,trous); };
  const tout=(g,b)=>{ papier(g,b,cx-h,cy-h,S,S); T(g,[[cx-q,cy-q],[cx+q,cy-q],[cx-q,cy+q],[cx+q,cy+q]]); };
  const moitie=(g,b)=>{ if(!b&&couches) for(let i=couches;i>0;i--) papier(g,false,cx+i*6,cy-h+i*6,h,S); papier(g,b,cx,cy-h,h,S); T(g,[[cx+q,cy-q],[cx+q,cy+q]]); };
  const quart=g=>{ if(couches) for(let i=couches;i>0;i--) papier(g,false,cx+i*6,cy+i*6,h,h); papier(g,false,cx,cy,h,h); T(g,[[cx+q,cy+q]]); };
  if(p1<1) pliLAs92(c,[cx,cy+h],[cx,cy-h],tout,p1); else if(p2<1) pliLAs92(c,[cx-10,cy],[cx+h+10,cy],moitie,p2); else quart(c); }
/* LA SOURIS, de profil, tête à droite : (x, yBas) les pattes, s ; grandes oreilles rondes roses, museau pointu, moustaches, longue queue fine */
function sourisAs92(c,x,yBas,s,T=0,mache=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const B='#8d6e63', O='#4e342e', m=Math.sin(T*18)*mache;
  c.strokeStyle='#f3a5a5'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-20); c.quadraticCurveTo(-90,-30+Math.sin(T*2)*6,-110,-60); c.stroke();
  c.strokeStyle=O; c.lineWidth=6; for(const a of [-24,22]){ c.beginPath(); c.moveTo(a,-10); c.lineTo(a,0); c.stroke(); }
  c.fillStyle=B; c.strokeStyle=O; c.lineWidth=4; c.beginPath(); c.ellipse(-4,-28,46,28,0,0,7); c.fill(); c.stroke();
  c.save(); c.translate(30,-30); c.rotate(m*.08); c.translate(-30,30); c.beginPath(); c.moveTo(28,-46); c.quadraticCurveTo(62,-44,78,-26); c.quadraticCurveTo(60,-12,30,-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f06595'; c.beginPath(); c.arc(78,-26,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(54,-34,4.5,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=2; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(72,-26); c.lineTo(98,-28+d*1.5); c.stroke(); } c.restore();
  c.fillStyle=B; c.strokeStyle=O; c.lineWidth=4; c.beginPath(); c.arc(30,-58,18,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(30,-58,10,0,7); c.fill();
  c.restore(); }
/* LE BUREAU vu de dessus : planches de bois */
function planchesAs92(c){ c.fillStyle='#c89f6e'; c.fillRect(-50,-50,1160,830); c.strokeStyle='#a87f50'; c.lineWidth=4; for(let y=-20;y<760;y+=110){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); }
  c.strokeStyle='rgba(122,78,34,.35)'; c.lineWidth=3; for(const [x,y] of [[120,140],[900,250],[300,690],[980,600],[60,470]]){ c.beginPath(); c.ellipse(x,y,40,10,0,0,7); c.stroke(); } }

FILMS['symetrie-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.21, '01-question':16.64, '01b-reponse':15.34, '02-commentaire':7.465, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['symetrie-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0("J'avais")-.08, tPl=m0('plié'), tDe=m0('deux'), tEn=m0('encore'), tDe2=m0('deux',2), tSo=m0('souris'), tTr=m0('trou'), tMi=m0('milieu');
  const tPe=mq('percé'), tEp=mq('épaisseurs'), tDp=mq('déplie'), tCb=mq('Combien');
  const rOu=mr("J'ouvre"), rDe=mr('deux'), rOu2=mr("J'ouvre",2), rQu=mr('quatre'), rSy=mr('symétriques'), LB=lettreT('01b-reponse','B'), rOb=mr('oublie'), rDp=mr('déplier'), LC=lettreT('01b-reponse','C'), rSe=mr('seul'), rPl=mr('pli',2), rMe=mr('Merci'), rJo=mr('joli');
  const cPl=mc('plie'), cTr=mc('trois'), cCb=mc('combien');
  const CX=528, CY=330, S=400; /* la feuille de la question et de la réponse */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la feuille pliée, la souris */
      planchesAs92(c); const p1=douxAs92(rampeAs92(T,tPl,1)), p2=douxAs92(rampeAs92(T,tEn,1)); feuilleQAs92(c,600,380,360,{p1,p2,trous:T>=tTr?zoom(T,tTr,.3):0,fond:'#c89f6e',couches:p2>=1?3:0});
      if(T>=tSo){ const x=Math.min(560,440+(T-tSo)*260); sourisAs92(c,x,500,1.15,T,x>=560?1:0); }
      margoAs92(c,170,700,1.25,{}); if(T>=tSo){ c.save(); c.fillStyle='#e03131'; c.font='900 70px "Segoe UI"'; c.textAlign='center'; const k=Math.min(1.1,zoom(T,tSo,.3)); for(const [a,b] of [[120,360],[250,330]]){ c.save(); c.translate(a,b); c.scale(k,k); c.fillText('!',0,0); c.restore(); } c.restore();
        c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(170+38*1.25,700-156*1.25,14,18,0,0,7); c.fill(); } /* le cri, la bouche ouverte */
      if(T<tEn) et(c,T,tDe,'plié en deux',528,92,66,BLEU); else if(T<tSo) et(c,T,tDe2,'encore en deux',528,92,66,BLEU); else et(c,T,tSo,'la souris !'.replace(' !',`${NBSP}!`),528,92,66,ROSE);
      if(T>=tMi) et(c,T,tMi,'au milieu du paquet',650,652,56,VERT); }
    else if(T>=com){ /* à toi : trois plis */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE);
      if(T>=cPl){ const z=Math.min(1.06,zoom(T,cPl,.35)); c.save(); c.translate(528,300); c.scale(z,z); c.translate(-528,-300); for(let i=5;i>=0;i--){ c.fillStyle='#fff9db'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(463+i*6,170+i*6,130,260); c.fill(); c.stroke(); } trouAs92(c,528,300,26,'#1f3b2c'); c.restore(); }
      if(T>=cTr) et(c,T,cTr,'trois plis, un trou',528,535,60,BLEU); if(T>=cCb) et(c,T,cCb,`combien de trous${NBSP}?`,528,648,60,VERT); }
    else if(T>=rMe){ /* merci la souris : c'est joli */
      ardoise(c); feuilleQAs92(c,CX,CY,S,{trous:1}); axeRSA(c,CX,110,CX,550,{coul:'#2b8a3e',lw:6}); axeRSA(c,308,CY,748,CY,{coul:'#2b8a3e',lw:6}); et(c,T,r+.1,'4 trous',528,80,66,OK);
      sourisAs92(c,330,670,1.1,T); if(T>=rJo) et(c,T,rJo,`c’est joli${NBSP}!`,720,630,62,ROSE); }
    else if(T>=r){ /* je déplie : 2 trous, puis 4 trous, symétriques */
      ardoise(c); const p2=T<rOu?1:1-douxAs92(rampeAs92(T,rOu,1)), p1=T<rOu2?1:1-douxAs92(rampeAs92(T,rOu2,1)); feuilleQAs92(c,CX,CY,S,{p1,p2,trous:1,couches:p2>=1?3:0});
      if(T>=rOu) axeRSA(c,308,CY,748,CY,{coul:'#2b8a3e',lw:6,u:rampeAs92(T,rOu,.5),lueur:T>=rSy&&T<LB?1:0}); if(T>=rOu2) axeRSA(c,CX,110,CX,550,{coul:'#2b8a3e',lw:6,u:rampeAs92(T,rOu2,.5),lueur:T>=rSy&&T<LB?1:0});
      if(T>=rQu) et(c,T,rQu,'4 trous',528,80,66,OK); else if(T>=rDe) et(c,T,rDe,'2 trous',528,80,66,BLEU);
      piegeTA(c,T,'B',110,600,['avant de déplier'],LB,rOb,rDp,{taille:68,r:44,maxW:800}); piegeTA(c,T,'C',110,680,['un seul pli ouvert'],LC,LC+.3,rPl,{taille:68,r:44,maxW:800}); }
    else { /* la question : le paquet percé */
      ardoise(c); feuilleQAs92(c,CX,CY,S,{p1:1,p2:1,trous:T>=tPe?zoom(T,tPe,.3):0,couches:3});
      if(T>=tEp) et(c,T,tEp,'toutes les épaisseurs',528,250,56,BLEU);
      if(T<tCb) et(c,T,tDp,'je déplie tout',528,80,66,ORANGE); else et(c,T,tCb,`combien de trous${NBSP}?`,528,80,66,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Combien de trous vais-je voir${NBSP}?`,tCb,mq('de'),mq('trous'),mq('vais-je'),mq('voir'))],pause:pauseQ,
    choix:[['4','quatre'],['1','un'],['2','deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('4 trous',rQu,mr('trous',2))],suite:[] };
  poserMiniature(outils,q+3.5,'Le trou<br>de la souris',ardoiseMini([[`Je déplie tout${'\u00a0'}:`,'#ffd43b'],[`combien de trous${' '}?`]],560,310));
  return { clips,FIN,titre:"Le trou de la souris",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
