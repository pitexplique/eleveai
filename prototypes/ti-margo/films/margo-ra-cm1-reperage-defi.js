/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 105 : « Les noisettes du mulot » (micro reperage_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-reperage-defi-short.json.
   Un sous-bois ; un mulot aux joues gonflées a caché trois noisettes en ligne droite ; Ti Margo, une loupe à la main. Quadrillage de feuilles mortes : colonnes A à E, lignes 1 à 5.
   Noisettes en D3 et D4, D5 vide → la troisième en D2 (colonne D). A D2, B C4, C E3 → A ; C4 et E3 ne sont pas alignées. Commentaire : B2, C2, A2 vide (non dit : D2).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ra105).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa105(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeRa105=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa105=u=>u*u*(3-2*u);
const LETRa105='ABCDE';
/* LE QUADRILLAGE DE FEUILLES MORTES : cases, colonnes A à E en bas, lignes 1 à 5 à gauche ; renvoie R.xy(colonne 1-5, ligne 1-5) = le centre de la case */
function solRa105(c,G,{bande=null,ub=0}={}){ const W=G.cols*G.s, H=G.rows*G.s, R={xy:(i,j)=>[G.x+(i-.5)*G.s,G.y+(G.rows-j+.5)*G.s]};
  c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.55+8,G.y-14+8,W+G.s*.55+14,H+G.s*.55+14); c.fillStyle='#fff4e6'; c.fillRect(G.x-G.s*.55,G.y-14,W+G.s*.55+14,H+G.s*.55+14);
  for(let i=0;i<G.cols;i++) for(let j=0;j<G.rows;j++){ c.fillStyle=(i+j)%2?'#ffd8a8':'#ffe8cc'; c.fillRect(G.x+i*G.s,G.y+j*G.s,G.s,G.s); }
  if(bande!=null&&ub>0){ c.save(); c.globalAlpha=.55*ub; c.fillStyle='#ffd43b'; c.fillRect(G.x+(bande-1)*G.s,G.y,G.s,H); c.restore(); }
  c.strokeStyle='#d9480f'; c.lineWidth=3; for(let i=0;i<=G.cols;i++){ c.beginPath(); c.moveTo(G.x+i*G.s,G.y); c.lineTo(G.x+i*G.s,G.y+H); c.stroke(); } for(let j=0;j<=G.rows;j++){ c.beginPath(); c.moveTo(G.x,G.y+j*G.s); c.lineTo(G.x+W,G.y+j*G.s); c.stroke(); }
  const t=Math.round(G.s*.4); for(let i=1;i<=G.cols;i++) texteRSA(c,LETRa105[i-1],G.x+(i-.5)*G.s,G.y+H+t*.75,t,'#d9480f'); for(let j=1;j<=G.rows;j++) texteRSA(c,String(j),G.x-t*.7,G.y+(G.rows-j+.5)*G.s,t,'#1864ab');
  return R; }
/* LA NOISETTE au centre d'une case : (x, y), r ; z ; lueur */
function noisetteRa105(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,r*1.6,lueur); c.save(); c.translate(x,y); const k=Math.min(1.12,z)*r/30; c.scale(k,k);
  c.fillStyle='#a0612a'; c.strokeStyle='#6f3d14'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,6,24,22,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-8,0,6,9,-.4,0,7); c.fill();
  c.fillStyle='#82c91e'; c.strokeStyle='#5c940d'; c.beginPath(); c.moveTo(-22,-6); c.quadraticCurveTo(0,-30,22,-6); c.quadraticCurveTo(10,-14,0,-10); c.quadraticCurveTo(-10,-14,-22,-6); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* LA CASE VIDE : une croix de pointillés gris + « vide » */
function videRa105(c,x,y,s,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#868e96'; c.lineWidth=5; c.setLineDash([8,7]); c.beginPath(); c.arc(x,y,s*.32,0,7); c.stroke(); c.restore(); if(u>=.6) texteRSA(c,'vide',x,y,Math.round(s*.24),'#495057'); }
function fauxRa105(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=6; c.setLineDash([10,7]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
/* LE MULOT aux joues gonflées (de face) : (x, yBas), s ; T : il frémit des moustaches */
function mulotRa105(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; const M='#a0703c', N='#6f4a2a';
  c.strokeStyle=M; c.lineWidth=8; c.beginPath(); c.moveTo(40,-20); c.quadraticCurveTo(120,-10,130,-70); c.stroke();
  c.fillStyle=M; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.ellipse(0,-50,52,50,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,-36,30,32,0,0,7); c.fill();
  for(const sg of [-1,1]){ c.fillStyle=M; c.beginPath(); c.arc(sg*40,-150,26,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(sg*40,-150,15,0,7); c.fill(); }
  c.fillStyle=M; c.beginPath(); c.ellipse(0,-112,44,38,0,0,7); c.fill(); c.stroke(); c.fillStyle='#c08552'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*34,-100,22,18,0,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*16,-122,7,0,7); c.fill(); } c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*16+2,-125,2.5,0,7); c.fill(); }
  c.fillStyle='#f06595'; c.beginPath(); c.arc(0,-102,6,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=1.5; const m=Math.sin(T*8)*3; for(const sg of [-1,1]) for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(sg*8,-100); c.lineTo(sg*50,-104+d+m); c.stroke(); }
  c.restore(); }
/* LE SOUS-BOIS : ciel vert tendre, troncs, fougères, tapis de feuilles */
function boisRa105(c){ c.fillStyle='#d3f9d8'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8a5a2b'; for(const [x,w] of [[60,60],[330,44],[820,70],[1000,50]]) c.fillRect(x,-50,w,620); c.fillStyle='#2f9e44'; for(const [x,y,r] of [[90,40,140],[360,0,110],[850,30,150],[1030,60,110]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#e8590c'; c.fillRect(-50,560,1160,260); c.fillStyle='#f08c00'; for(let i=0;i<40;i++){ const x=-30+(i*131)%1120, y=575+(i*53)%140; c.beginPath(); c.ellipse(x,y,22,10,(i%5)*.6,0,7); c.fill(); } }

FILMS['reperage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.14, '01-question':17.66, '01b-reponse':14.09, '02-commentaire':8.645, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['reperage-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Le')-.08, tMu=m0('mulot'), tTr0=m0('trois'), tLi=m0('ligne'), tMo=m0('moi');
  const tTrQ=mq('trois'), tQuQ=mq('quatre'), tCiQ=mq('cinq'), tRiQ=mq('rien'), tOuQ=mq('Où');
  const tLg=mr('ligne'), tCo=mr('colonne'), tCi=mr('cinq'), tVi=mr('vide'), tRe=mr('regarde'), tD2=mr('deux'), LB=mr('C'), LC=mr('E'), tAl=mr('alignées'), tAu=mr('autres');
  const cB=mc('deux',2), cC=mc('deux',3), cRi=mc('rien'), cOu=mc('Où');
  const G={x:300,y:130,s:104,cols:5,rows:5};
  const gR=T=>{ const k=douxRa105(rampeRa105(T,LB-.12,.35)), s=104+(76-104)*k; return {x:300+(390-300)*k,y:130+(116-130)*k,s,cols:5,rows:5}; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le sous-bois, le mulot aux joues gonflées, Ti Margo et sa loupe */
      boisRa105(c); mulotRa105(c,700,640,1.5,T); margoRa105(c,250,700,1.15);
      const hx=250+70*1.15, hy=700-150*1.15; c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+50,hy-50); c.stroke(); c.fillStyle='rgba(208,235,255,.6)'; c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.arc(hx+80,hy-80,42,0,7); c.fill(); c.stroke();
      et(c,T,finTitre+.08,'le mulot',528,78,66,BLEU); if(T>=tTr0&&T<tLi) et(c,T,tTr0,'3 noisettes',700,200,60,ORANGE);
      if(T>=tLi&&T<tMo) et(c,T,tLi,'en ligne droite',700,200,60,VERT); if(T>=tMo) et(c,T,tMo,'à moi de les retrouver',640,200,56,VERT);
      if(T>=tTr0) for(let k=0;k<3;k++) noisetteRa105(c,560+k*90,690,30,{z:zoom(T,tTr0+k*.15,.35)}); }
    else if(T>=com){ /* à toi : B2, C2, et A2 vide */
      ardoise(c); const R=solRa105(c,G); if(T>=cB){ const [x,y]=R.xy(2,2); noisetteRa105(c,x,y,42,{z:zoom(T,cB,.35)}); } if(T>=cC){ const [x,y]=R.xy(3,2); noisetteRa105(c,x,y,42,{z:zoom(T,cC,.35)}); }
      if(T>=cRi){ const [x,y]=R.xy(1,2); videRa105(c,x,y,G.s,rampeRa105(T,cRi,.3)); }
      if(T<cB) et(c,T,com+.2,`À toi${NBSP}!`,528,62,66,ORANGE); else if(T<cRi) et(c,T,cB,'B2 et C2',528,62,64,BLEU); else if(T<cOu) et(c,T,cRi,'A2 : vide',528,62,64,BLEU); else et(c,T,cOu,`la troisième${NBSP}?`,528,62,64,VERT); }
    else if(T>=LB-.12){ /* les pièges */
      ardoise(c); const g=gR(T), R=solRa105(c,g,{bande:4,ub:1}); for(const j of [2,3,4]){ const [x,y]=R.xy(4,j); noisetteRa105(c,x,y,g.s*.34,{lueur:j===2?1:0}); } { const [x,y]=R.xy(4,5); videRa105(c,x,y,g.s); }
      et(c,T,r+.1,`D2${NBSP}!`,528,52,64,OK);
      if(T>=LB){ const [a,b]=R.xy(3,4); fauxRa105(c,a,b,g.s*.36,rampeRa105(T,LB,.3)); marqueFA(c,a,b,false,{s:28,u:rampeRa105(T,tAl,.4)}); }
      if(T>=LC){ const [a,b]=R.xy(5,3); fauxRa105(c,a,b,g.s*.36,rampeRa105(T,LC,.3)); marqueFA(c,a,b,false,{s:28,u:rampeRa105(T,tAl,.4)}); }
      piegeTA(c,T,'B',90,575,['C4 : pas alignée'],LB,tAl,tAu,{taille:58,r:38,maxW:640}); piegeTA(c,T,'C',90,670,['E3 : pas alignée'],LC,tAl,tAu,{taille:58,r:38,maxW:640}); }
    else if(T>=r){ /* en ligne droite : la colonne D ; D5 vide, donc de l'autre côté : D2 */
      ardoise(c); const R=solRa105(c,G,{bande:4,ub:rampeRa105(T,tCo,.4)}); for(const j of [3,4]){ const [x,y]=R.xy(4,j); noisetteRa105(c,x,y,42); } { const [x,y]=R.xy(4,5); videRa105(c,x,y,G.s,1); }
      if(T>=tVi){ const [x,y]=R.xy(4,5); fauxRa105(c,x,y,G.s*.4,rampeRa105(T,tVi,.3)); }
      if(T>=tRe){ const [a,b]=R.xy(4,3), [m,n]=R.xy(4,2); flecheRD(c,a+G.s*.42,b,m+G.s*.42,n,{u:rampeRa105(T,tRe,.4),coul:'#1c7ed6',lw:9}); }
      if(T>=tD2){ const [x,y]=R.xy(4,2); noisetteRa105(c,x,y,42,{z:zoom(T,tD2,.35),lueur:1}); }
      if(T<tCo) et(c,T,tLg,'en ligne droite',528,62,64,BLEU); else if(T<tVi) et(c,T,tCo,'la colonne D',528,62,64,BLEU); else if(T<tRe) et(c,T,tVi,'D5 : vide',528,62,64,ORANGE); else if(T<tD2) et(c,T,tRe,'de l’autre côté',528,62,62,VERT); else et(c,T,tD2,`D2${NBSP}!`,528,62,66,OK); }
    else { /* D3 et D4 ; D5 : rien du tout */
      ardoise(c); const R=solRa105(c,G); if(T>=tTrQ){ const [x,y]=R.xy(4,3); noisetteRa105(c,x,y,42,{z:zoom(T,tTrQ,.35)}); } if(T>=tQuQ){ const [x,y]=R.xy(4,4); noisetteRa105(c,x,y,42,{z:zoom(T,tQuQ,.35)}); }
      if(T>=tRiQ){ const [x,y]=R.xy(4,5); videRa105(c,x,y,G.s,rampeRa105(T,tRiQ,.3)); }
      if(T<tQuQ) et(c,T,tTrQ,'une en D3',528,62,64,BLEU); else if(T<tCiQ) et(c,T,tQuQ,'une en D4',528,62,64,BLEU); else if(T<tOuQ) et(c,T,tCiQ,'D5 : rien du tout',528,62,62,ORANGE); else et(c,T,tOuQ,`la troisième${NBSP}?`,528,62,64,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Une en D3, une en D4.',mq('une'),mq('en'),tTrQ,mq('une',2),mq('en',2),tQuQ),ph(`D5${NBSP}: rien. La troisième${NBSP}?`,tCiQ,tRiQ,mq('la'),mq('troisième'))],pause:pauseQ,
    choix:[['D2','deux'],['C4','quatre',2],['E3','trois',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('D2',tD2)],suite:[] };
  poserMiniature(outils,q+7,'Les noisettes<br>du mulot',ardoiseMini([['D3 et D4 ; D5 vide :','#ffd43b'],['où est la 3e ?']],560,310));
  return { clips,FIN,titre:"Les noisettes du mulot",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
