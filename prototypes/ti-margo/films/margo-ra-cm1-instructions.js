/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 106 : « Le sandwich du blaireau » (micro algo_instruction), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-instructions-short.json.
   Le blaireau (masque blanc à deux bandes noires, serviette au cou) suit le programme de Ti Margo (toque de cuisinier) : couper le pain, fermer le sandwich, mettre le fromage, manger.
   Fermer avant de mettre le fromage : le fromage reste dehors → C. On échange les étapes 2 et 3.
   Commentaire : un programme de 3 instructions pour se laver les dents. Ceinture blanche.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa106(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const lerpRa106=(a,b,f)=>a+(b-a)*f, douxRa106=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
/* Le BLAIREAU assis, de face : corps gris, pattes noires, tête blanche à DEUX BANDES NOIRES sur les yeux, nez noir, petites oreilles bordées de blanc ;
   serviette blanche à liseré rouge nouée au cou ; (x, yBas) le bas, s ; haut ≈ 340 × s ; mange = la bouche ouverte */
function blaireauRa106(c,x,yBas,s,{mange=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const GR='#9aa0a6', GF='#495057', NO='#212529';
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,-4,120,16,0,0,7); c.fill();
  c.fillStyle=GR; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-112,100,112,0,0,7); c.fill(); c.stroke();
  c.fillStyle=NO; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*58,-18,40,20,0,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-70,-196); c.lineTo(70,-196); c.lineTo(0,-96); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-52,-178); c.lineTo(0,-108); c.lineTo(52,-178); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(-56,-198,20,13,.4,0,7); c.ellipse(56,-198,20,13,-.4,0,7); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle=NO; c.beginPath(); c.arc(sg*66,-300,20,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(sg*66,-304,9,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.moveTo(-64,-282); c.quadraticCurveTo(-70,-200,-18,-196); c.lineTo(18,-196); c.quadraticCurveTo(70,-200,64,-282); c.quadraticCurveTo(0,-330,-64,-282); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=NO; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*14,-318); c.quadraticCurveTo(sg*30,-322,sg*42,-296); c.quadraticCurveTo(sg*44,-246,sg*26,-214); c.quadraticCurveTo(sg*16,-238,sg*14,-318); c.closePath(); c.fill(); }
  for(const sg of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(sg*30,-262,6,0,7); c.fill(); c.fillStyle=NO; c.beginPath(); c.arc(sg*30,-262,3,0,7); c.fill(); }
  c.fillStyle=NO; c.beginPath(); c.ellipse(0,-212,14,10,0,0,7); c.fill(); c.strokeStyle=NO; c.lineWidth=3; c.beginPath(); if(mange>0){ c.fillStyle='#c92a2a'; c.ellipse(0,-196,10,6*mange,0,0,7); c.fill(); } else c.arc(0,-200,7,.2*Math.PI,.8*Math.PI); c.stroke();
  c.strokeStyle=NO; c.lineWidth=20; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*80,-150); c.quadraticCurveTo(sg*88,-100,sg*40,-86); c.stroke(); }
  c.restore(); }
/* Un SANDWICH : (x, y) le centre, s ; dedans = le fromage entre les tranches ; ferme = la tranche du haut posée ; dehors = le fromage à côté */
function sandwichRa106(c,x,y,s,{ferme=true,dedans=true,dehors=false}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  const tr=(yy)=>{ c.fillStyle='#c5862b'; c.strokeStyle='#7c4a12'; c.lineWidth=4; c.beginPath(); c.roundRect(-110,yy-22,220,44,20); c.fill(); c.stroke(); c.fillStyle='#ffe8b3'; c.beginPath(); c.roundRect(-98,yy-12,196,24,12); c.fill(); };
  tr(30); if(dedans){ c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(-104,4); c.lineTo(104,4); c.lineTo(96,-12); c.lineTo(-96,-12); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#82c91e'; c.beginPath(); c.ellipse(-60,-2,26,8,0,0,7); c.ellipse(64,-2,24,8,0,0,7); c.fill(); }
  if(ferme) tr(dedans?-34:-12);
  if(dehors){ c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(150,54); c.lineTo(262,54); c.lineTo(240,-18); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e9a800'; for(const [a,b] of [[205,30],[235,40],[222,8]]){ c.beginPath(); c.arc(a,b,6,0,7); c.fill(); } }
  c.restore(); }
/* La TOQUE de cuisinier posée sur la tête de Ti Margo dessinée par margoRa106 (mêmes x, yBas, s) */
function toqueRa106(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4;
  for(const [a,b,r] of [[-2,-252,26],[22,-266,30],[48,-252,26]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-22,-240,88,32,8); c.fill(); c.stroke(); c.restore(); }
/* La BROSSE À DENTS et le tube de dentifrice */
function brosseRa106(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.35); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-150,-14,250,28,14); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.beginPath(); c.roundRect(40,-52,60,40,6); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(46,-74,48,24,10); c.fill(); c.restore();
  c.save(); c.translate(x+10,y+120); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-120,-30); c.lineTo(80,-38); c.lineTo(80,38); c.lineTo(-120,30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-60,-30,70,60); c.fillStyle='#495057'; c.beginPath(); c.roundRect(80,-16,34,32,6); c.fill(); c.restore(); }
/* La FORÊT du pique-nique : ciel, arbres, herbe, nappe à carreaux rouges, planche avec un pain et du fromage */
function foretRa106(c){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#8ce99a'; c.fillRect(-50,430,1160,350);
  for(const [x,r] of [[60,120],[330,100],[780,130],[1010,110]]){ c.fillStyle='#8c6239'; c.fillRect(x-22,300,44,150); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,260,r,0,7); c.arc(x-r*.6,300,r*.7,0,7); c.arc(x+r*.6,300,r*.7,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(150,560); c.lineTo(906,560); c.lineTo(1000,720); c.lineTo(60,720); c.closePath(); c.fill(); c.fillStyle='rgba(224,49,49,.75)';
  for(let i=0;i<8;i++) for(let j=0;j<4;j++) if((i+j)%2){ const y0=560+j*40, y1=y0+40, f0=(y0-560)/160, f1=(y1-560)/160, xa=lerpRa106(150,60,f0), xb=lerpRa106(906,1000,f0), xc=lerpRa106(150,60,f1), xd=lerpRa106(906,1000,f1);
    c.beginPath(); c.moveTo(xa+(xb-xa)*i/8,y0); c.lineTo(xa+(xb-xa)*(i+1)/8,y0); c.lineTo(xc+(xd-xc)*(i+1)/8,y1); c.lineTo(xc+(xd-xc)*i/8,y1); c.closePath(); c.fill(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8c6239'; c.lineWidth=4; c.beginPath(); c.roundRect(330,590,330,60,14); c.fill(); c.stroke();
  c.fillStyle='#c5862b'; c.strokeStyle='#7c4a12'; c.beginPath(); c.ellipse(440,594,90,34,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#ffe8b3'; c.lineWidth=4; for(const k of [-40,0,40]){ c.beginPath(); c.moveTo(440+k-10,574); c.lineTo(440+k+10,566); c.stroke(); }
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(560,616); c.lineTo(640,616); c.lineTo(620,566); c.closePath(); c.fill(); c.stroke(); }

FILMS['instructions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.37, '01-question':22.31, '01b-reponse':15.745, '02-commentaire':7.455, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['instructions'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Mon')-.08, tAm=m0('ami'), tSa=m0('sandwich'), tPr=m0('programme'), tBe=m0('bêtise');
  const qN=[mq('Un'),mq('Deux'),mq('Trois'),mq('Quatre')], qB=[mq('couper'),mq('fermer'),mq('mettre'),mq('manger')], qQu=mq('Quelle');
  const rFe=mr('ferme'), rMe=mr('mettre'), rFr=mr('fromage',2), rDe=mr('dehors'), rCo=mr('Couper'), rDb=mr('début'), rEt=mr('Et'), rMa=mr('manger'), rFi=mr('fin'), rEc=mr("J'échange"), rDx=mr('deux'), rTr=mr('trois'), rDl=mr('délicieux');
  const cPr=mc('programme'), cTr=mc('trois'), cIn=mc('instructions'), cLa=mc('laver');
  /* les quatre blocs : numéros en x = 92, blocs de x = 140 à 660, hauts de 92, l'un sous l'autre */
  const ET=['couper le pain','fermer le sandwich','mettre le fromage','manger'], YB=i=>196+i*112;
  const prog=(c,T,{ordre=[0,1,2,3],ech=0,rouge=[],vert=-1}={})=>{ for(let i=0;i<4;i++){ if(T<qN[i]) continue; const z=Math.min(1.08,zoom(T,qN[i],.35)); c.fillStyle='#f5a50a'; c.beginPath(); c.arc(92,YB(i)+46,32*z,0,7); c.fill(); ecrire(c,String(i+1),92,YB(i)+48,42*z,'#212529'); }
    ordre.forEach((e,i)=>{ let y=YB(i); if(ech>0&&(i===1||i===2)){ const f=douxRa106(ech), d=i===1?1:-1; y=lerpRa106(YB(i),YB(i+d),f); }
      const dx=ech>0&&ech<1&&(i===1||i===2)?Math.sin(Math.PI*douxRa106(ech))*(i===1?90:-0):0;
      blocRSA(c,140+dx,y,520,92,ET[e],{coul:'#4c6ef5',taille:44,z:z3(T,qB[e]),enCours:vert===e?1:0,barre:0}); if(rouge.includes(e)&&T>=qB[e]){ c.strokeStyle=RG; c.lineWidth=7; c.beginPath(); c.roundRect(130+dx,y-10,540,112,18); c.stroke(); } }); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le pique-nique en forêt */
      foretRa106(c); blaireauRa106(c,820,640,.95); margoRa106(c,190,700,.95,{}); toqueRa106(c,190,700,.95);
      if(T<tSa) et(c,T,tAm,'mon ami le blaireau',528,72,64,BLEU); else if(T<tPr) et(c,T,tSa,'un sandwich',528,72,64,ORANGE); else if(T<tBe) et(c,T,tPr,'mon programme',528,72,64,VERT); else et(c,T,tBe,'une bêtise…',528,72,64,RG); }
    else if(T>=com){ /* à toi : un programme de 3 instructions pour se laver les dents */
      ardoise(c); if(T<cTr) et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); else et(c,T,cTr,'3 instructions',528,72,62,ORANGE);
      for(let i=0;i<3;i++){ if(T<cIn) break; const z=Math.min(1.08,zoom(T,cIn+i*.2,.35)); if(T<cIn+i*.2) continue; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(92,YB(i)+46,32*z,0,7); c.fill(); ecrire(c,String(i+1),92,YB(i)+48,42*z,'#212529');
        c.save(); c.setLineDash([16,10]); c.strokeStyle='#74c0fc'; c.lineWidth=5; c.beginPath(); c.roundRect(140,YB(i),440,92,12); c.stroke(); c.restore(); ecrire(c,'?',360,YB(i)+48,56,'#74c0fc'); }
      if(T>=cLa){ et(c,T,cLa,'pour se laver les dents',528,660,60,VERT); brosseRa106(c,830,300,1.1); } }
    else if(T>=rEc-.12){ /* j'échange le 2 et le 3 : c'est délicieux */
      ardoise(c); prog(c,T,{ordre:[0,1,2,3],ech:(T-rEc)/1.1});
      ligneTA(c,T,528,80,[['j’échange',rEc,J],['2',rDx,J],['et',rDx+.15,J],['3',rTr,J]],66);
      blaireauRa106(c,880,700,.85,{mange:T>=rDl?1:0}); sandwichRa106(c,880,650,.5,{});
      if(T>=rDl) et(c,T,rDl,`délicieux${NBSP}!`,840,300,50,VERT,1); }
    else if(T>=rCo-.12){ /* les deux pièges */
      ardoise(c); et(c,T,rCo,'bien placées',528,90,70,VERT,1);
      piegeTA(c,T,'A',120,320,['couper le pain :','bien en premier'],rCo,rCo+.2,rDb+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'B',120,560,['manger :','bien en dernier'],rEt,rMa,rFi+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* fermé trop tôt : le fromage reste dehors */
      ardoise(c); prog(c,T,{rouge:[T>=rFe?1:9,T>=rMe?2:9]}); blaireauRa106(c,880,700,.85); if(T>=rFe) sandwichRa106(c,860,655,.5,{dedans:false,dehors:T>=rFr});
      if(T>=rDe) et(c,T,rDe,`le fromage reste dehors${NBSP}!`,528,80,60,RG,1); else et(c,T,rFe,'il ferme avant le fromage',528,80,60,ORANGE); }
    else { /* le programme du blaireau */
      ardoise(c); prog(c,T,{}); blaireauRa106(c,880,700,.85);
      et(c,T,qQu,`quelle étape est mal placée${NBSP}?`,528,84,56,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Quelle étape',qQu,mq('étape')),ph(`est mal placée${NBSP}?`,mq('est'),mq('mal'),mq('placée'))],pause:pauseQ,
    choix:[['Couper le pain','couper',2],['Manger','manger',2],['Fermer le sandwich','fermer',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('le fromage reste dehors',mr('le',3),rFr,mr('reste'),rDe)],suite:[] };
  poserMiniature(outils,q+2,'Quelle étape<br>est mal placée ?',ardoiseMini([['Le sandwich','#ffd43b'],['du blaireau :'],['une étape mal placée ?']],560,310));
  return { clips,FIN,titre:"Le sandwich du blaireau",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
