/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 102 : « Le fennec du désert » (micro reperage_coordonnees), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-lire-coordonnees-short.json.
   Des dunes au coucher du soleil ; le fennec aux oreilles immenses creuse ; Ti Margo, foulard sur la tête, déplie sa carte. Le terrier est sur l'axe qui monte, en (0 ; 3).
   A (3 ; 0) inversé, sur l'axe du bas ; B (0 ; 3) ; C (3 ; 3), trois pas à droite pour rien → B. Commentaire : les coordonnées du coin en bas à gauche (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ra102).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa102(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeRa102=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa102=u=>u*u*(3-2*u);
const NBRa102=' ', cpRa102=(i,j)=>`(${i}${NBRa102};${NBRa102}${j})`;

/* LA CARTE de Ti Margo : quadrillage couleur sable sur une feuille claire qui porte aussi les graduations ; renvoie R.xy(i, j) */
function carteRa102(c,G,o={}){ const t=Math.round(G.s*.42); c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7);
  c.fillStyle='#fff4e6'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7);
  return quadrillageRSA(c,G,{fond:'#fff4e6',trait:'#d9a066',lw:3,texteDepart:'',...o}); }
/* LE CHEMIN depuis 0 ; « → 3 » AU-DESSUS de la flèche horizontale, « ↑ 3 » à droite de la verticale */
function cheminRa102(c,R,i,j,u,taille=46){ cheminRSA(c,R,i,j,{u,etiquettes:false,lw:12}); const [a,b]=R.xy(0,0), [m,n]=R.xy(i,0), [p,q]=R.xy(i,j);
  if(i&&u>=1) texteRSA(c,`→${NBRa102}${i}`,(a+m)/2,b-taille*.75,taille,'#d9480f'); if(j&&u>=2) texteRSA(c,`↑${NBRa102}${j}`,m+18,(n+q)/2,taille,'#1864ab','left'); }
/* L'ENTRÉE DU TERRIER, posée sur un nœud : un trou sombre dans une butte de sable ; le point rouge au centre */
function terrierRa102(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.12,z),Math.min(1.12,z));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,0,r*1.5,0,7); c.fill(); }
  c.fillStyle='#e0a96d'; c.strokeStyle='#a0642d'; c.lineWidth=3; c.beginPath(); c.ellipse(0,4,r,r*.75,0,0,7); c.fill(); c.stroke(); c.fillStyle='#3d2610'; c.beginPath(); c.ellipse(0,2,r*.55,r*.4,0,0,7); c.fill();
  c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(0,0,6,0,7); c.fill(); c.stroke(); c.restore(); }
function fauxRa102(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=6; c.setLineDash([10,7]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }

/* LE FENNEC, de profil vers la gauche, qui creuse : (x, yBas), s ; oreilles immenses roses dedans, queue touffue au bout noir ; T : les pattes grattent, le sable vole */
function fennecRa102(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const F='#efc690', N='#8a5a2b', g=Math.sin(T*9);
  c.fillStyle='#e9c48f'; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.moveTo(70,-60); c.quadraticCurveTo(170,-90,190,-20); c.quadraticCurveTo(150,-10,120,-30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(178,-56); c.quadraticCurveTo(198,-40,190,-20); c.quadraticCurveTo(176,-30,170,-48); c.closePath(); c.fill(); /* le bout noir de la queue */
  c.fillStyle=F; c.beginPath(); c.ellipse(40,-60,72,44,-.15,0,7); c.fill(); c.stroke(); /* le corps */
  for(const [a,d] of [[80,0],[60,0]]){ c.strokeStyle=F; c.lineWidth=16; c.beginPath(); c.moveTo(a,-40); c.lineTo(a+6,-4); c.stroke(); }
  c.strokeStyle=F; c.lineWidth=16; c.beginPath(); c.moveTo(0,-40); c.lineTo(-28+g*8,-6); c.moveTo(-14,-44); c.lineTo(-44-g*8,-10); c.stroke(); /* les pattes de devant grattent */
  c.fillStyle=F; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.ellipse(-46,-86,34,30,0,0,7); c.fill(); c.stroke(); /* la tête */
  c.beginPath(); c.moveTo(-70,-80); c.quadraticCurveTo(-96,-74,-104,-66); c.quadraticCurveTo(-84,-60,-60,-66); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-104,-67,6,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-56,-92,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-54,-94,2,0,7); c.fill();
  for(const [bx,a] of [[-60,-.45],[-24,.25]]){ c.save(); c.translate(bx,-108); c.rotate(a); c.fillStyle=F; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.moveTo(-22,6); c.quadraticCurveTo(-26,-70,0,-118); c.quadraticCurveTo(26,-70,22,6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(-12,0); c.quadraticCurveTo(-14,-60,0,-96); c.quadraticCurveTo(14,-60,12,0); c.closePath(); c.fill(); c.restore(); } /* les oreilles immenses */
  c.fillStyle='#d9a066'; for(let k=0;k<5;k++){ const v=(T*1.8+k*.2)%1; c.globalAlpha=1-v; c.beginPath(); c.arc(-40-v*120-k*6,-10-v*90+v*v*80,6,0,7); c.fill(); } c.globalAlpha=1;
  c.fillStyle='#3d2610'; c.beginPath(); c.ellipse(-40,2,40,10,0,0,7); c.fill();
  c.restore(); }

/* LES DUNES au coucher du soleil */
function dunesRa102(c,T){ for(const [y,coul] of [[-50,'#ff922b'],[120,'#ffa94d'],[260,'#ffc078'],[360,'#ffd8a8']]){ c.fillStyle=coul; c.fillRect(-50,y,1160,830); }
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(820,330,80,0,7); c.fill(); c.fillStyle='rgba(255,243,191,.35)'; c.beginPath(); c.arc(820,330,120,0,7); c.fill();
  c.fillStyle='#e8a15a'; c.beginPath(); c.moveTo(-50,420); c.quadraticCurveTo(260,330,560,400); c.quadraticCurveTo(820,460,1110,380); c.lineTo(1110,800); c.lineTo(-50,800); c.closePath(); c.fill();
  c.fillStyle='#f0bb7a'; c.beginPath(); c.moveTo(-50,520); c.quadraticCurveTo(300,450,640,520); c.quadraticCurveTo(900,570,1110,500); c.lineTo(1110,800); c.lineTo(-50,800); c.closePath(); c.fill(); }

FILMS['lire-coordonnees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.27, '01-question':16.375, '01b-reponse':14.8, '02-commentaire':6.785, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['lire-coordonnees'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Voici')-.08, tFe=m0('fennec'), tRe=m0('renard'), tCa=m0('carte'), tTe=m0('terrier');
  const tTq=mq('terrier'), tAx=mq("l'axe"), tMo=mq('monte'), tQu=mq('Quelles');
  const tZe=mr('zéro'), tMr=mr('monte'), tTr=mr('trois'), tZe2=mr('zéro',2), tTr2=mr('trois',2), LA=lettreT('01b-reponse','A'), tPo=mr('point'), tBa=mr('bas'), LC=lettreT('01b-reponse','C'), tAv=mr('avance'), tRi=mr('rien');
  const cCo=mc('coin'), cCd=mc('coordonnées');
  const G={x:300,y:150,s:88,cols:6,rows:5};
  const gR=T=>{ const k=douxRa102(rampeRa102(T,LA-.12,.35)), s=88+(64-88)*k; return {x:300+(358-300)*k,y:150+(128-150)*k,s,cols:6,rows:5}; }; /* aux pièges, la carte rapetisse */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : les dunes, le fennec qui creuse, Ti Margo et sa carte */
      dunesRa102(c,T); fennecRa102(c,720,610,1.35,T); margoRa102(c,170,700,1.15,{coiffe:'foulard'});
      c.save(); c.translate(170,700); c.scale(1.15,1.15); c.fillStyle='#fff4e6'; c.strokeStyle='#a0642d'; c.lineWidth=4; c.beginPath(); c.roundRect(64,-150,120,94,6); c.fill(); c.stroke();
      c.strokeStyle='#d9a066'; c.lineWidth=2; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(64+k*24,-150); c.lineTo(64+k*24,-56); c.stroke(); } for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(64,-150+k*23.5); c.lineTo(184,-150+k*23.5); c.stroke(); } c.restore();
      if(T<tRe) et(c,T,finTitre+.08,'le fennec',620,78,66,BLEU); else if(T<tCa) et(c,T,tRe,'le petit renard du désert',560,78,58,BLEU); else et(c,T,tCa,'sur ma carte',528,78,62,ORANGE);
      if(T>=tTe) et(c,T,tTe,'son terrier',720,668,56,VERT); }
    else if(T>=com){ /* à toi : le coin en bas à gauche */
      ardoise(c); const R=carteRa102(c,G); const [a,b]=R.xy(0,0); if(T>=cCo){ haloRSA(c,a,b,G.s*.5,.7+.3*Math.sin(T*6)); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(a,b,14,0,7); c.fill(); }
      if(T<cCd) et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); else et(c,T,cCd,`le coin${NBSP}: ses coordonnées${NBSP}?`,528,72,54,VERT); }
    else if(T>=LA-.12){ /* les pièges */
      ardoise(c); const g=gR(T), R=carteRa102(c,g); cheminRa102(c,R,0,3,2,40); const [x,y]=R.xy(0,3); terrierRa102(c,x,y,g.s*.42,{lueur:.4});
      et(c,T,r+.1,`${cpRa102(0,3)}${NBSP}!`,528,72,64,OK);
      if(T>=LA){ const [a,b]=R.xy(3,0); fauxRa102(c,a,b,g.s*.34,rampeRa102(T,LA,.3)); marqueFA(c,a,b,false,{s:30,u:rampeRa102(T,tPo,.4)}); }
      if(T>=LC){ const [a,b]=R.xy(3,3); fauxRa102(c,a,b,g.s*.34,rampeRa102(T,LC,.3)); marqueFA(c,a,b,false,{s:30,u:rampeRa102(T,tAv,.4)}); }
      piegeTA(c,T,'A',90,575,['sur l’axe du bas'],LA,tPo,tBa,{taille:58,r:38,maxW:640}); piegeTA(c,T,'C',90,670,['3 pas à droite pour rien'],LC,tAv,tRi,{taille:58,r:38,maxW:760}); }
    else if(T>=r){ /* je n'avance pas : 0 ; je monte de 3 */
      ardoise(c); const R=carteRa102(c,G,{depart:1}); const [a,b]=R.xy(0,0); if(T>=tZe&&T<tMr) haloRSA(c,a,b,G.s*.5,.7+.3*Math.sin(T*6));
      cheminRa102(c,R,0,3,T<tMr?0:1+rampeRa102(T,tMr-.2,.6),46); const [x,y]=R.xy(0,3); terrierRa102(c,x,y,G.s*.42,{lueur:.4*rampeRa102(T,tTr2,.4)});
      if(T<tZe) et(c,T,mr("n'avance"),'je n’avance pas',528,72,62,ORANGE); else if(T<tMr) et(c,T,tZe,`j’avance de 0`,528,72,62,ORANGE); else if(T<tZe2) et(c,T,tTr,'je monte de 3',528,72,62,BLEU); else if(T<tTr2) et(c,T,tZe2,'le terrier',528,72,62,BLEU); else et(c,T,tTr2,`${cpRa102(0,3)}${NBSP}!`,528,72,64,OK); }
    else { /* le terrier, juste sur l'axe qui monte */
      ardoise(c); const R=carteRa102(c,G); if(T>=tTq){ const [x,y]=R.xy(0,3); terrierRa102(c,x,y,G.s*.42,{z:zoom(T,tTq,.35)}); }
      if(T>=tMo&&T<tQu){ const [a,b]=R.xy(0,0), [m,n]=R.xy(0,5); c.save(); c.strokeStyle=`rgba(255,212,59,${.8*rampeRa102(T,tMo,.3)})`; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(m,n); c.stroke(); c.restore(); }
      if(T<tAx) et(c,T,tTq,'le terrier',528,72,62,BLEU); else if(T<tQu) et(c,T,tAx,'sur l’axe qui monte',528,72,60,BLEU); else et(c,T,tQu,`ses coordonnées${NBSP}?`,528,72,62,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Le terrier est sur l’axe qui monte.',mq('Le'),tTq,mq('est'),mq('sur'),tAx,mq('qui'),tMo),ph(`Ses coordonnées${NBSP}?`,mq('ses'),mq('coordonnées'))],pause:pauseQ,
    choix:[['(3 ; 0)','zéro'],['(0 ; 3)','trois',2],['(3 ; 3)','trois',4]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`(0${NBSP};${NBSP}3)`,tTr2)],suite:[] };
  poserMiniature(outils,q+4.5,'Le fennec<br>du désert',ardoiseMini([['Le terrier :','#ffd43b'],['ses coordonnées ?']],560,310));
  return { clips,FIN,titre:"Le fennec du désert",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
