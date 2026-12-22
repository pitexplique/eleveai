/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 88 : « Le zèbre » (micro symetrie_axe), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-axe-symetrie-short.json.
   Ti Margo dessine un zèbre de face. A la ligne entre les yeux, B sur un œil, C sous les oreilles (pliée, les oreilles tombent sur le museau) → A.
   Un vrai zèbre : rayures jamais exactement pareilles. Commentaire : la lettre H, combien d'axes ? (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe As88).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs88(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* LE PLI : la figure dessin(c, bouge) pliée sur un axe vertical x = pos ; p de 0 à 1 ; la moitié droite se replie, un peu transparente */
function pliAs88(c,pos,dessin,{p=0,alpha=.72}={}){ p=Math.max(0,Math.min(1,p)); if(p<=0){ dessin(c,false); return; } const k=Math.cos(Math.PI*p)||1e-3;
  c.save(); c.beginPath(); c.rect(-1e4,-1e4,pos+1e4,2e4); c.clip(); dessin(c,false); c.restore();
  c.save(); c.globalAlpha=p>.5?alpha:1; c.translate(pos,0); c.scale(k,1); c.translate(-pos,0); c.beginPath(); c.rect(pos,-1e4,1e4,2e4); c.clip(); dessin(c,p>.5); c.restore(); }
const rampeAs88=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs88=u=>u*u*(3-2*u);

/* LA TÊTE DE ZÈBRE, de face : (x, y) le centre, s ; pointes des oreilles y = −230 s, yeux HAUT sur les côtés (±100 s, −110 s), museau noir centré y = +150 s, bas y = +215 s.
   reel : un vrai zèbre, rayures pas exactement pareilles des deux côtés ; bouge : la moitié repliée, teintée */
function zebreAs88(c,x,y,s,{reel=false,bouge=false,trait=false}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const N='#212529', BL=bouge?'#ffe8cc':'#f8f9fa';
  for(const sg of [-1,1]){ c.fillStyle=BL; c.strokeStyle=N; c.lineWidth=6; c.beginPath(); c.moveTo(sg*34,-150); c.quadraticCurveTo(sg*52,-226,sg*78,-232); c.quadraticCurveTo(sg*104,-190,sg*100,-128); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=N; c.beginPath(); c.moveTo(sg*70,-232); c.quadraticCurveTo(sg*80,-236,sg*86,-222); c.lineTo(sg*64,-216); c.closePath(); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(sg*70,-180,10,30,sg*-.15,0,7); c.fill(); }
  c.fillStyle=BL; c.strokeStyle=N; c.lineWidth=6; c.beginPath(); c.moveTo(-104,-150); c.quadraticCurveTo(0,-196,104,-150); c.quadraticCurveTo(128,-60,92,40); c.quadraticCurveTo(80,120,76,170); c.quadraticCurveTo(70,218,0,218); c.quadraticCurveTo(-70,218,-76,170); c.quadraticCurveTo(-80,120,-92,40); c.quadraticCurveTo(-128,-60,-104,-150); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle=N; c.lineWidth=13; /* les rayures : des chevrons pareils à gauche et à droite (pas tout à fait pour un vrai zèbre) */
  for(const [i,yy] of [-150,-112,-74,-36,2,40,78].entries()) for(const sg of [-1,1]){ const d=reel&&sg>0?[16,-22,26,-14,20,-24,14][i]:0, e=reel&&sg>0?[-18,20,-12,22,-20,12,-16][i]:0;
    c.beginPath(); c.moveTo(sg*130,yy+d); c.quadraticCurveTo(sg*(56+e),yy+20+d,sg*8,yy+36+d*.5); c.stroke(); }
  c.restore();
  c.fillStyle=N; for(const [a,b] of [[-12,-200],[12,-200],[-4,-214],[4,-214]]){ c.beginPath(); c.ellipse(a,b,7,18,0,0,7); c.fill(); } /* la crinière entre les oreilles */
  for(const sg of [-1,1]){ c.fillStyle='#fff'; c.strokeStyle=N; c.lineWidth=4; c.beginPath(); c.ellipse(sg*98,-110,20,15,0,0,7); c.fill(); c.stroke(); c.fillStyle='#3b2314'; c.beginPath(); c.arc(sg*98,-108,10,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*98+3,-112,3.4,0,7); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,160,76,58,0,0,7); c.fill(); c.fillStyle='#000'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,150,12,17,sg*.35,0,7); c.fill(); }
  c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,192); c.quadraticCurveTo(0,204,26,192); c.stroke();
  c.restore(); }
/* LE ZÈBRE ENTIER, de face (accroche) : le cou, le poitrail et les pattes, puis la tête ; (x, yBas) le bas des sabots, s */
function zebreEntierAs88(c,x,yBas,s,T=0,reel=false){ c.save(); c.translate(x,yBas); c.scale(s,s); const N='#212529'; c.lineJoin='round';
  c.fillStyle='#f8f9fa'; c.strokeStyle=N; c.lineWidth=5; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*62-22,-250,44,236,14); c.fill(); c.stroke(); c.fillStyle=N; c.fillRect(sg*62-22,-30,44,30); for(const k of [-210,-170,-130,-90]){ c.fillRect(sg*62-22,k,44,12); } c.fillStyle='#f8f9fa'; }
  c.beginPath(); c.ellipse(0,-300,150,96,0,0,7); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle=N; c.lineWidth=14; for(const k of [-120,-70,-20,30,80,130]){ c.beginPath(); c.moveTo(k,-400); c.quadraticCurveTo(k+30,-300,k,-200); c.stroke(); } c.restore();
  c.beginPath(); c.moveTo(-70,-470); c.lineTo(70,-470); c.lineTo(84,-330); c.lineTo(-84,-330); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle=N; c.lineWidth=14; for(const k of [-450,-410,-370]){ c.beginPath(); c.moveTo(-90,k); c.quadraticCurveTo(0,k+24,90,k); c.stroke(); } c.restore();
  zebreAs88(c,0,-640+Math.sin(T*1.2)*3,1,{reel}); c.restore(); }
/* LA SAVANE : ciel, herbe jaune, un acacia */
function savaneAs88(c,yS,xa=107){ c.fillStyle='#ffe8cc'; c.fillRect(-50,-50,1160,830); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(985,110,56,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.fillRect(-50,yS,1160,600); c.strokeStyle='#c9a227'; c.lineWidth=4; for(let i=0;i<30;i++){ const x=-30+i*37, y=yS+30+(i*53)%220; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-22); c.moveTo(x,y); c.lineTo(x+6,y-22); c.stroke(); }
  c.fillStyle='#6b4f2a'; c.fillRect(xa-9,yS-150,18,160); c.fillStyle='#5c940d'; c.beginPath(); c.ellipse(xa,yS-160,120,34,0,0,7); c.fill(); }
/* LE CARNET de Ti Margo et son crayon */
function carnetAs88(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.12); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.fillRect(-40,-52,80,104); c.strokeRect(-40,-52,80,104); c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.moveTo(-18,-30); c.lineTo(0,-40); c.lineTo(18,-30); c.lineTo(10,20); c.lineTo(-10,20); c.closePath(); c.stroke(); c.restore();
  c.save(); c.translate(x+40*s,y-10*s); c.rotate(.7); c.fillStyle='#fab005'; c.fillRect(-5*s,-40*s,10*s,60*s); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-5*s,20*s); c.lineTo(5*s,20*s); c.lineTo(0,32*s); c.closePath(); c.fill(); c.restore(); }
/* LA LETTRE H en gros traits : (x, y) le centre, hauteur 300 s */
function lettreHAs88(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=CRAIE.blanc; c.fillRect(-110,-150,54,300); c.fillRect(56,-150,54,300); c.fillRect(-110,-27,220,54); c.restore(); }

FILMS['axe-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.32, '01-question':16.01, '01b-reponse':18.81, '02-commentaire':6.82, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['axe-symetrie'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Je')-.08, tZe=m0('zèbre'), tFa=m0('face'), tMe=m0('mêmes'), tDe=m0('deux');
  const tOu=mq('Où'), tA=lettreT('01-question','A'), tB=lettreT('01-question','B'), tC=lettreT('01-question','C');
  const rEn=mr('Entre'), rPl=mr('pliés'), rSu=mr('superposent'), rAv=mr('Avec'), LB=lettreT('01b-reponse','B'), rLa=mr('large'), LC=lettreT('01b-reponse','C'), rOr=mr('oreilles'), rMu=mr('museau'), rVr=mr('vrai'), rRa=mr('rayures'), rJa=mr('jamais');
  const cH=mc('H'), cCo=mc('combien');
  const XZ=528, YZ=400, SZ=1.05, xA=XZ, xB=XZ+98*SZ, yC=YZ-40*SZ; /* le dessin du zèbre et ses trois lignes */
  const lignes=(c,T,lu)=>{ /* A entre les yeux, B sur un œil, C sous les oreilles ; lu = lueur de A */
    if(T>=tA){ axeRSA(c,xA,140,xA,640,{u:rampeAs88(T,tA,.5),coul:BLEU,lw:9,lueur:lu}); choixSurDessinRSA(c,'A',xA,672,{cote:[0,0],r:30,coul:BLEU,z:zoom(T,tA,.3)}); }
    if(T>=tB){ axeRSA(c,xB,140,xB,640,{u:rampeAs88(T,tB,.5),coul:ROSE,lw:9}); choixSurDessinRSA(c,'B',xB,672,{cote:[0,0],r:30,coul:ROSE,z:zoom(T,tB,.3)}); }
    if(T>=tC){ axeRSA(c,330,yC,736,yC,{u:rampeAs88(T,tC,.5),coul:ORANGE,lw:9}); choixSurDessinRSA(c,'C',290,yC,{cote:[0,0],r:30,coul:ORANGE,z:zoom(T,tC,.3)}); } };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la savane */
      savaneAs88(c,470); zebreEntierAs88(c,770,700,.72,T); margoAs88(c,210,690,1.25,{coiffe:'chapeau'}); carnetAs88(c,210+80*1.25,690-150*1.25,1.2);
      c.fillStyle='#f06595'; c.beginPath(); c.ellipse(210+46*1.25,690-146*1.25,7*1.25,9*1.25,.3,0,7); c.fill(); /* la langue tirée */
      if(T<tMe) et(c,T,tZe,'le zèbre',290,92,72,BLEU); else et(c,T,tMe,'les mêmes rayures',290,92,58,ROSE);
      if(T>=tDe) et(c,T,tDe,'des deux côtés',290,212,58,ROSE); }
    else if(T>=com){ /* à toi : la lettre H */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,78,66,ORANGE); if(T>=cH) lettreHAs88(c,528,360,Math.min(1.06,zoom(T,cH,.35)));
      et(c,T,cCo,`combien d’axes${NBSP}?`,528,610,72,VERT); }
    else if(T>=rVr){ /* un vrai zèbre : jamais exactement pareilles */
      savaneAs88(c,470,960); zebreEntierAs88(c,720,730,.72,T,true); et(c,T,rVr,'un vrai zèbre',250,92,64,BLEU); if(T>=rRa) et(c,T,rRa,'ses rayures',250,300,56,ROSE); if(T>=rJa){ et(c,T,rJa,'jamais exactement',250,410,52,ROSE); et(c,T,rJa+.3,`pareilles${NBSP}!`,250,510,56,ROSE); } }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); et(c,T,r+.1,'entre les deux yeux',528,80,66,OK); zebreAs88(c,528,330,.8); axeRSA(c,528,146,528,515,{coul:BLEU,lw:7});
      piegeTA(c,T,'B',110,560,['un côté plus large'],LB,rLa-.3,rLa+.3,{taille:72,r:44,maxW:800}); piegeTA(c,T,'C',110,665,['oreilles sur le museau'],LC,rOr,rMu+.3,{taille:64,r:44,maxW:800}); }
    else if(T>=r){ /* le dessin se plie entre les yeux : pile */
      ardoise(c); const p=T<rAv?douxAs88(rampeAs88(T,rPl-.3,1)):1-douxAs88(rampeAs88(T,rAv,.5)); pliAs88(c,xA,(g,b)=>zebreAs88(g,XZ,YZ,SZ,{bouge:b}),{p}); axeRSA(c,xA,140,xA,640,{coul:BLEU,lw:9,lueur:T>=rEn&&T<rPl?1:0}); choixSurDessinRSA(c,'A',xA,672,{cote:[0,0],r:30,coul:BLEU});
      et(c,T,rEn,'entre les deux yeux',528,80,66,OK); if(T>=rSu) marqueFA(c,850,300,true,{s:90,u:rampeAs88(T,rSu,.4)}); }
    else { /* le dessin et les trois lignes */
      ardoise(c); zebreAs88(c,XZ,YZ,SZ); lignes(c,T,0); et(c,T,tOu,`l’axe de symétrie${NBSP}?`,528,80,66,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Où est l’axe de symétrie${NBSP}?`,tOu,mq('est'),mq("l'axe"),mq('de'),mq('symétrie'))],pause:pauseQ,
    choix:[['Entre les deux yeux','entre'],['Sur un œil','sur'],['Sous les oreilles','sous']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('Entre les deux yeux',rEn,mr('les'),mr('deux'),mr('yeux'))],suite:[] };
  poserMiniature(outils,q+3.5,'Le zèbre<br>et son axe',ardoiseMini([['Où est l’axe','#ffd43b'],['de symétrie ?']],560,310));
  return { clips,FIN,titre:"Le zèbre",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
