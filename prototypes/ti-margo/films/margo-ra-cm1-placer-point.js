/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 103 : « La poule et ses œufs » (micro reperage_placer_point), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-placer-point-short.json.
   Une cour de ferme quadrillée à la craie ; une poule rousse cache ses œufs ; Ti Margo la suit avec un panier. La poule part de 0, monte de 3, puis va de 4 vers la droite : l'œuf est en (4 ; 3).
   Pendant la question, seules les deux cartes-flèches « ↑ 3 » et « → 4 » ; le trajet et l'œuf ne paraissent qu'à la réponse. A (3 ; 4) l'ordre du trajet, B (7 ; 0) tout additionné, C (4 ; 3) → C.
   Commentaire : la poule en (5 ; 0), sur l'axe du bas ? (non dit). Ceinture blanche. Dessins propres à l'épisode (suffixe Ra103).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa103(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const rampeRa103=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa103=u=>u*u*(3-2*u);
const NBRa103=' ', cpRa103=(i,j)=>`(${i}${NBRa103};${NBRa103}${j})`;

/* LE PLAN de Ti Margo : feuille claire, quadrillage, graduations depuis 0 ; renvoie R.xy(i, j) */
function planRa103(c,G,o={}){ const t=Math.round(G.s*.42); c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7);
  c.fillStyle='#fff9db'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7);
  return quadrillageRSA(c,G,{fond:'#fff9db',trait:'#c9b458',lw:3,texteDepart:'',...o}); }
function cheminRa103(c,R,i,j,u,taille=46){ cheminRSA(c,R,i,j,{u,etiquettes:false,lw:12}); const [a,b]=R.xy(0,0), [m,n]=R.xy(i,0), [p,q]=R.xy(i,j);
  if(i&&u>=1) texteRSA(c,`→${NBRa103}${i}`,(a+m)/2,b-taille*.75,taille,'#d9480f'); if(j&&u>=2) texteRSA(c,`↑${NBRa103}${j}`,m+18,(n+q)/2,taille,'#1864ab','left'); }
function fauxRa103(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=6; c.setLineDash([10,7]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }

/* LA POULE ROUSSE, de profil vers la droite : (x, yBas) les pattes, s ; crête rouge, bec jaune, barbillon, queue sombre ; T : elle hoche la tête */
function pouleRa103(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const h=Math.sin(T*6)*3;
  c.strokeStyle='#f59f00'; c.lineWidth=5; for(const a of [-10,12]){ c.beginPath(); c.moveTo(a,-30); c.lineTo(a,0); c.lineTo(a+12,0); c.moveTo(a,0); c.lineTo(a-8,2); c.stroke(); }
  c.fillStyle='#862e0f'; c.beginPath(); c.moveTo(-40,-60); c.quadraticCurveTo(-78,-110,-60,-118); c.quadraticCurveTo(-44,-90,-24,-74); c.closePath(); c.fill(); /* la queue */
  c.fillStyle='#d9480f'; c.strokeStyle='#862e0f'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-56,46,32,-.1,0,7); c.fill(); c.stroke(); /* le corps */
  c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(-6,-56,24,15,-.3,0,7); c.fill(); c.stroke(); /* l'aile */
  c.fillStyle='#d9480f'; c.beginPath(); c.ellipse(34,-92+h,18,20,0,0,7); c.fill(); c.stroke(); /* la tête */
  c.fillStyle='#e03131'; for(const [a,b] of [[26,-112],[34,-116],[42,-112]]){ c.beginPath(); c.arc(a,b+h,6,0,7); c.fill(); } c.beginPath(); c.ellipse(48,-78+h,4,7,0,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(50,-94+h); c.lineTo(64,-89+h); c.lineTo(50,-84+h); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(40,-96+h,3.5,0,7); c.fill();
  c.restore(); }
/* L'ŒUF, posé sur un nœud : (x, y) le nœud ; z ; lueur */
function oeufRa103(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; if(lueur>0) haloRSA(c,x,y,r*2,lueur); c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k);
  c.fillStyle='#fff8f0'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-r*.2,r*.78,r,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(-r*.3,-r*.55,r*.15,r*.25,-.4,0,7); c.fill(); c.restore();
  c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); c.stroke(); }
/* LE PANIER de Ti Margo : (x, y) le haut de l'anse */
function panierRa103(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.arc(0,50,40,Math.PI,0); c.stroke();
  c.fillStyle='#b07d45'; c.strokeStyle='#6f4a2a'; c.lineWidth=3; c.beginPath(); c.moveTo(-50,48); c.lineTo(50,48); c.lineTo(38,100); c.lineTo(-38,100); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#8a5a2b'; for(const y of [62,76,90]){ c.beginPath(); c.moveTo(-46,y); c.lineTo(46,y); c.stroke(); } c.fillStyle='#fff8f0'; c.beginPath(); c.ellipse(-12,44,12,15,0,0,7); c.ellipse(12,44,12,15,0,0,7); c.fill(); c.restore(); }
/* LA COUR DE FERME : grange rouge, clôture, sol de terre quadrillé à la craie */
function courRa103(c){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#c92a2a'; c.fillRect(620,60,380,300); c.fillStyle='#a51111'; c.beginPath(); c.moveTo(600,70); c.lineTo(810,-30); c.lineTo(1020,70); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(740,200,140,160); c.strokeStyle='#c92a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(740,200); c.lineTo(880,360); c.moveTo(880,200); c.lineTo(740,360); c.stroke();
  c.fillStyle='#e0c9a6'; c.fillRect(-50,360,1160,460); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; for(let x=-20;x<1100;x+=110){ c.beginPath(); c.moveTo(x,380); c.lineTo(x,780); c.stroke(); } for(let y=400;y<780;y+=90){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); } }

FILMS['placer-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.645, '01-question':20.11, '01b-reponse':17.165, '02-commentaire':7.26, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['placer-point'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Ma')-.08, tPo=m0('poule'), tOe=m0('œufs'), tSu=m0('suis'), tPl=m0('plan');
  const tZe=mq('zéro'), tMo=mq('monte'), tTr=mq('trois'), tQu=mq('quatre'), tDr=mq('droite'), tQl=mq('Quelles'), tOeq=mq('œuf');
  const tPr=mr('premier'), tQr=mr('quatre'), tHt=mr('hauteur'), tTrR=mr('trois'), tQr2=mr('quatre',2), tTr2=mr('trois',2), LA=lettreT('01b-reponse','A'), tTj=mr('trajet'), tPg=mr('piège'), LB=lettreT('01b-reponse','B'), tAd=mr('additionne'), tTo=mr('tout');
  const cCi=mc('cinq'), cZe=mc('zéro'), cBa=mc('bas');
  const G={x:250,y:150,s:80,cols:7,rows:5};
  const gR=T=>{ const k=douxRa103(rampeRa103(T,LA-.12,.35)), s=80+(58-80)*k; return {x:250+(336-250)*k,y:150+(124-150)*k,s,cols:7,rows:5}; };
  const posP=u=>u<3?[0,u]:[Math.min(4,u-3),3]; /* le trajet de la poule : elle monte de 3, puis va de 4 vers la droite */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la cour, la poule, Ti Margo et son panier */
      courRa103(c); pouleRa103(c,560+Math.sin(T*.8)*40,600,1.6,T); margoRa103(c,170,700,1.15); panierRa103(c,170+70*1.15,700-150*1.15,1);
      et(c,T,finTitre+.08,'ma poule',528,78,66,BLEU); if(T>=tOe&&T<tSu) et(c,T,tOe,'ses œufs, partout',620,652,58,ORANGE);
      if(T>=tSu&&T<tPl) et(c,T,tSu,'je la suis',620,652,58,VERT); if(T>=tPl) et(c,T,tPl,'je note sur mon plan',600,652,56,VERT); }
    else if(T>=com){ /* à toi : la poule en (5 ; 0) */
      ardoise(c); const R=planRa103(c,G); if(T>=cBa){ const [a,b]=R.xy(0,0), [m,n]=R.xy(7,0); c.save(); c.strokeStyle=`rgba(255,212,59,${.8*rampeRa103(T,cBa,.3)})`; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(m,n); c.stroke(); c.restore(); }
      if(T<cZe) et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); else if(T<cBa) et(c,T,cZe,`la poule en ${cpRa103(5,0)}`,528,72,60,BLEU); else et(c,T,cBa,`sur l’axe du bas${NBSP}?`,528,72,60,VERT); }
    else if(T>=LA-.12){ /* les pièges */
      ardoise(c); const g=gR(T), R=planRa103(c,g); cheminRa103(c,R,4,3,2,38); const [x,y]=R.xy(4,3); oeufRa103(c,x,y,g.s*.32,{lueur:1});
      et(c,T,r+.1,`${cpRa103(4,3)}${NBSP}!`,528,72,64,OK);
      if(T>=LA){ const [a,b]=R.xy(3,4); fauxRa103(c,a,b,g.s*.34,rampeRa103(T,LA,.3)); marqueFA(c,a,b,false,{s:28,u:rampeRa103(T,tTj,.4)}); }
      if(T>=LB){ const [a,b]=R.xy(7,0); fauxRa103(c,a,b,g.s*.34,rampeRa103(T,LB,.3)); marqueFA(c,a,b,false,{s:28,u:rampeRa103(T,tAd,.4)}); }
      piegeTA(c,T,'A',90,575,['l’ordre du trajet'],LA,tTj,tPg,{taille:58,r:38,maxW:640}); piegeTA(c,T,'B',90,670,[`3${NBSP}+${NBSP}4${NBSP}: tout vers la droite`],LB,tAd,tTo,{taille:58,r:38,maxW:760}); }
    else if(T>=r){ /* la poule marche, l'œuf ; puis on lit : vers la droite 4, la hauteur 3 */
      ardoise(c); const R=planRa103(c,G); const w=7*douxRa103(rampeRa103(T,r+.2,1.6)), L=[[0,0],[0,3],[4,3]].map(([i,j])=>R.xy(i,j));
      c.save(); c.setLineDash([10,8]); c.strokeStyle='rgba(134,46,15,.55)'; c.lineWidth=6; c.beginPath(); c.moveTo(L[0][0],L[0][1]); const [pi,pj]=posP(w), [px,py]=R.xy(pi,pj); if(w<3) c.lineTo(px,py); else { c.lineTo(L[1][0],L[1][1]); c.lineTo(px,py); } c.stroke(); c.restore();
      if(w>=7){ const [x,y]=R.xy(4,3); oeufRa103(c,x,y,G.s*.32,{z:zoom(T,r+1.8,.3),lueur:rampeRa103(T,tTr2,.4)}); }
      cheminRa103(c,R,4,3,T<tQr?0:T<tTrR?rampeRa103(T,tQr-.2,.6):1+rampeRa103(T,tTrR-.2,.6),44);
      pouleRa103(c,px-(w>=7?50:0),py,.62,T);
      if(T<tQr) et(c,T,tPr,'le premier nombre : vers la droite',528,72,52,ORANGE); else if(T<tHt) et(c,T,tQr,`vers la droite${NBSP}: 4`,528,72,60,ORANGE); else if(T<tTr2) et(c,T,tTrR,`la hauteur${NBSP}: 3`,528,72,60,BLEU); else et(c,T,tTr2,`l’œuf${NBSP}: ${cpRa103(4,3)}`,528,72,62,OK); }
    else { /* la poule en 0 ; les cartes « ↑ 3 » puis « → 4 » */
      ardoise(c); const R=planRa103(c,G,{depart:T>=tZe?1:0}); const [a,b]=R.xy(0,0); pouleRa103(c,a+6,b,.62,T);
      if(T>=tTr){ carteFlecheRD(c,920,250,96,'h',{z:zoom(T,tTr,.35)}); ecrire(c,'3',1000,252,70*Math.min(1,zoom(T,tTr,.35)),'#74c0fc'); } if(T>=tQu){ carteFlecheRD(c,920,400,96,'d',{z:zoom(T,tQu,.35),coul:'#e8590c'}); ecrire(c,'4',1000,402,70*Math.min(1,zoom(T,tQu,.35)),'#ffa94d'); }
      if(T<tQl) et(c,T,tZe,'elle part de 0',528,72,62,BLEU); else et(c,T,tQl,`l’œuf${NBSP}: ?`,528,72,64,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Elle monte de 3,',mq('Elle',2),tMo,mq('de',2),tTr),ph('puis de 4 vers la droite.',mq('puis'),mq('de',3),tQu,mq('vers'),mq('la'),tDr),ph(`L’œuf${NBSP}?`,tOeq)],pause:pauseQ,
    choix:[['(3 ; 4)','quatre',2],['(7 ; 0)','zéro',2],['(4 ; 3)','trois',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`(4${NBSP};${NBSP}3)`,tTr2)],suite:[] };
  poserMiniature(outils,q+7.2,'La poule<br>et ses œufs',ardoiseMini([['↑ 3, puis → 4 :','#ffd43b'],['où est l’œuf ?']],560,310));
  return { clips,FIN,titre:"La poule et ses œufs",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
