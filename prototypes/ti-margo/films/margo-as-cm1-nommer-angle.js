/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 85 : « La raie manta » (micro angle_notation), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-nommer-angle-short.json.
   La raie manta = un losange étiré ; l'angle KND au bout de l'aile (sommet N) : A KDN, B NKD, C DNK → C. Commentaire : l'angle ZOE, quel sommet ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe As85). Ti Margo masque et tuba. Chapeau = V renversé dessiné au-dessus des trois lettres.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs85(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const bosseAs85=(T,t,d=.45)=>T<t||T>t+d?0:Math.sin(Math.PI*(T-t)/d);
/* Le CHAPEAU d'un angle : un V renversé de x0 à x1, la base en y, la pointe h plus haut ; u (0 → 1) = tracé */
function chapAs85(c,x0,x1,y,h,coul,lw,u=1){ if(!(u>0)) return; u=Math.min(1,u); const xm=(x0+x1)/2; c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y);
  if(u<=.5){ const f=u/.5; c.lineTo(x0+(xm-x0)*f,y-h*f); } else { const f=(u-.5)/.5; c.lineTo(xm,y-h); c.lineTo(xm+(x1-xm)*f,y-h+h*f); } c.stroke(); c.restore(); }
/* Le NOM d'un angle : 3 lettres centrées en (x, y), taille t, et le chapeau ; z = apparition de chaque lettre ; mil = la lettre du milieu agrandie, coulMil sa couleur ; chap (0 → 1) */
function nomAs85(c,s,x,y,t,{coul=CRAIE.blanc,coulMil=null,mil=1,z=[1,1,1],k=[1,1,1],chap=1}={}){ c.save(); c.font=`800 ${t}px "Segoe UI"`; const w=[...s].map(ch=>c.measureText(ch).width), e=t*.06, W=w[0]+w[1]+w[2]+2*e; c.restore();
  let xx=x-W/2; const X=[]; for(let i=0;i<3;i++){ X.push(xx+w[i]/2); xx+=w[i]+e; }
  for(let i=0;i<3;i++) if(z[i]>0) ecrire(c,s[i],X[i],y,t*(i===1?mil:1)*k[i]*Math.min(1.08,z[i]),i===1&&coulMil?coulMil:coul);
  chapAs85(c,X[0]-w[0]*.42,X[2]+w[2]*.42,y-Math.max(.52*t,.36*t*mil+.16*t),t*.2,coul,Math.max(4,t*.075),chap); return X; }
/* Un PIÈGE dont le texte commence par un nom d'angle à chapeau : « nom : reste » */
function piegeChapAs85(c,T,l,x,y,nom,reste,t,tTxt,tBar,{taille=84,r=44,maxW=800}={}){ const s=`${nom} : ${reste}`; piegeTA(c,T,l,x,y,[s],t,tTxt,tBar,{taille,r,maxW}); if(T<tTxt) return;
  c.save(); c.font=`800 ${taille}px "Segoe UI"`; const L=c.measureText(s).width, kk=L>maxW?maxW/L:1, tt=taille*kk; c.font=`800 ${tt}px "Segoe UI"`; const w=c.measureText(nom).width; c.restore();
  const x0=x+r+18; chapAs85(c,x0+tt*.08,x0+w-tt*.08,y-tt*.54,tt*.2,'#ff8787',Math.max(5,tt*.075)); }
/* Le DOIGT qui suit le chemin : le bout en (x, y), la main en haut à droite */
function doigtAs85(c,x,y,s=1){ c.save(); c.translate(x,y); c.rotate(.5); c.scale(s,s); c.fillStyle='#f1c27d'; c.strokeStyle='#8a5a2b'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-30,-114,60,60,20); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-11,-70,22,70,11); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-30,-86); c.quadraticCurveTo(-44,-74,-30,-62); c.stroke(); c.fillStyle='#ffe3e3'; c.beginPath(); c.ellipse(0,-10,6,8,0,0,7); c.fill(); c.restore(); }
function routeAs85(T,K,fin){ if(T<K[0][0]||T>fin) return null; let i=0; while(i+1<K.length&&T>=K[i+1][0]) i++; const p=K[i][1];
  if(i+1<K.length&&T>K[i+1][0]-.35){ const f=(T-(K[i+1][0]-.35))/.35, q=K[i+1][1]; return [p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]; } return p; }
/* TI MARGO en plongée : masque (vitre bleutée, sangle orange) et tuba jaune */
function margoPlongeeAs85(c,x,yBas,s){ margoAs85(c,x,yBas,s,{}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#f76707'; c.lineWidth=9; c.beginPath(); c.moveTo(-16,-200); c.quadraticCurveTo(-30,-190,-22,-170); c.stroke();
  c.fillStyle='rgba(165,216,255,.5)'; c.strokeStyle='#f76707'; c.lineWidth=7; c.beginPath(); c.roundRect(-16,-218,78,44,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(-4,-210); c.lineTo(8,-182); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.moveTo(48,-152); c.quadraticCurveTo(84,-148,86,-180); c.lineTo(88,-282); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=9; c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.roundRect(78,-300,22,22,5); c.fill(); c.restore(); }
/* La RAIE MANTA, vue de dessus : K = l'avant (la tête), N = le bout de l'aile droite, D = l'arrière, O = le bout de l'aile gauche ;
   bords avant bombés, bords arrière creusés ; cornes céphaliques en avant de K ; taches blanches aux épaules ; queue fine derrière D */
function mantaAs85(c,K,N,D,O,{queue=150}={}){ const mil=(A,B,d)=>{ const mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2, dx=B[0]-A[0], dy=B[1]-A[1], n=Math.hypot(dx,dy); return [mx+dy/n*d,my-dx/n*d]; };
  c.save(); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#0b1a2e'; c.lineWidth=5; c.beginPath(); c.moveTo(D[0],D[1]); c.quadraticCurveTo(D[0]-6,D[1]+queue*.5,D[0]-44,D[1]+queue); c.stroke();
  c.fillStyle='#263a57'; c.strokeStyle='#0b1a2e'; c.lineWidth=4; c.beginPath(); c.moveTo(K[0],K[1]);
  let m=mil(K,N,-14); c.quadraticCurveTo(m[0],m[1],N[0],N[1]); m=mil(N,D,24); c.quadraticCurveTo(m[0],m[1],D[0],D[1]); m=mil(D,O,24); c.quadraticCurveTo(m[0],m[1],O[0],O[1]); m=mil(O,K,-14); c.quadraticCurveTo(m[0],m[1],K[0],K[1]); c.closePath(); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.save(); c.translate(K[0]+sg*26,K[1]+4); c.rotate(sg*.18); c.fillStyle='#2b3d5a'; c.strokeStyle='#0b1a2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-22,11,28,0,0,7); c.fill(); c.stroke(); c.restore(); }
  const cx=(K[0]+D[0])/2, cy=(K[1]+D[1])/2, h=D[1]-K[1];
  c.fillStyle='rgba(222,226,230,.6)'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(cx+sg*h*.34,K[1]+h*.3,h*.2,h*.035,sg*.42,0,7); c.fill(); }
  c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.moveTo(K[0]-22,K[1]+10); c.quadraticCurveTo(K[0],K[1]+20,K[0]+22,K[1]+10); c.stroke();
  c.fillStyle='#3b5277'; c.beginPath(); c.ellipse(cx,cy+h*.05,h*.1,h*.3,0,0,7); c.fill();
  c.fillStyle='#0b1a2e'; for(const sg of [-1,1]){ c.beginPath(); c.arc(K[0]+sg*30,K[1]+18,5,0,7); c.fill(); }
  c.restore(); }
/* Le FOND MARIN : eau bleue, rayons de lumière, sable, algues, bulles */
function merAs85(c,T,{clair=false,bulles=true}={}){ c.fillStyle=clair?'#1971c2':'#1864ab'; c.fillRect(-50,-50,1160,830); c.fillStyle='rgba(255,255,255,.08)';
  for(const x of [120,420,760]){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x+90,-50); c.lineTo(x+260,780); c.lineTo(x+120,780); c.closePath(); c.fill(); }
  c.fillStyle='#e9d8a6'; c.beginPath(); c.moveTo(-50,680); c.quadraticCurveTo(500,640,1110,690); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=10; c.lineCap='round'; for(const x of [40,70,980,1010]){ c.beginPath(); c.moveTo(x,690); for(let y=690;y>540;y-=20) c.lineTo(x+Math.sin(y*.05+T*1.5)*12,y); c.stroke(); }
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; if(bulles) for(let i=0;i<6;i++){ const y=700-((T*60+i*120)%700); c.beginPath(); c.arc(330+i*90+Math.sin(T+i)*8,y,6+i%3*3,0,7); c.stroke(); } }
/* Le bandeau du haut, opaque */
function bandAs85(c){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); }

FILMS['nommer-angle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.065, '01-question':18.045, '01b-reponse':13.57, '02-commentaire':6.77, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['nommer-angle'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  { const s2=document.createElement('style'); s2.textContent='#carte .chap{display:inline-flex;flex-direction:column;align-items:center;line-height:1;} #carte .chap svg{width:86%;height:22px;margin-bottom:-6px;}'; document.head.append(s2); }
  const H=s=>`<span class="chap"><svg viewBox="0 0 100 22" preserveAspectRatio="none"><polyline points="5,20 50,3 95,20" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${s}</span>`;
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Regarde')-.08, tRa=m0('raie'), tVo=m0('vole'), tNo=m0('nomme');
  const qAi=mq('aile'), qAn=mq("l'angle"), qK=mq('K'), qN=mq('N'), qD=mq('D'), qQu=mq('Quel'), qNo=mq('nom');
  const rSo=mr('sommet'), rN=mr('N'), rMi=mr('milieu'), rD=mr('D'), rN2=mr('N',2), rK=mr('K'), rCh=mr('chemin'), LA=lettreT('01b-reponse','A'), rLe=mr('lettre'), rMi2=mr('milieu',2), rB=mr('B'), rK2=mr('K',2);
  const cZ=mc('Z'), cO=mc('O'), cE=mc('E'), cSo=mc('sommet');
  /* la raie : K l'avant, N le bout de l'aile droite, D l'arrière, O le bout de l'aile gauche */
  const K=[470,210], N=[890,395], D=[470,580], O=[50,395];
  const deg=p=>Math.atan2(-(p[1]-N[1]),p[0]-N[0])*180/Math.PI;
  const coins=(c,T,{lN=0,gN=1,zK=1,zN=1,zD=1,u=1})=>{ if(u>0){ const f=Math.min(1,u); c.save(); c.strokeStyle=J; c.lineWidth=8; c.lineCap='round'; for(const P of [K,D]){ c.beginPath(); c.moveTo(N[0],N[1]); c.lineTo(N[0]+(P[0]-N[0])*f,N[1]+(P[1]-N[1])*f); c.stroke(); } c.restore();
      angleFA(c,N,deg(K),deg(D),{L:1,lw:1,coul:J,arc:f,r:95,coulArc:'#ffd43b',sommet:false}); }
    if(lN>0) halo_FA(c,N[0],N[1],52,lN);
    c.fillStyle=CRAIE.blanc; for(const P of [K,N,D]){ c.beginPath(); c.arc(P[0],P[1],9,0,7); c.fill(); }
    if(zK>0) ecrire(c,'K',392,190,64*Math.min(1.08,zK),B); if(zN>0) ecrire(c,'N',968,395,64*gN*Math.min(1.08,zN),gN>1?J:B); if(zD>0) ecrire(c,'D',405,612,64*Math.min(1.08,zD),B); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la raie manta plane au-dessus de Ti Margo */
      merAs85(c,T); const dy=Math.sin(T*1.2)*12, b=Math.sin(T*2.2)*26;
      mantaAs85(c,[560,150+dy],[960,300+dy+b],[560,420+dy],[160,300+dy+b],{queue:125});
      margoPlongeeAs85(c,150,690,1);
      if(T<tVo) et(c,T,tRa,'la raie manta',760,620,62,BLEU); else if(T<tNo) et(c,T,tVo,`on dirait qu’elle vole${NBSP}!`,690,620,58,ORANGE); else et(c,T,tNo,'je nomme ses angles',690,620,60,VERT); }
    else if(T>=com){ /* à toi */
      merAs85(c,T,{clair:true}); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cZ) ecrire(c,'l’angle',330,260,96,B); nomAs85(c,'ZOE',640,265,130,{z:[z3(T,cZ),z3(T,cO),z3(T,cE)],chap:(T-cE-.1)/.4});
      et(c,T,cSo,`le sommet${NBSP}: ?`,640,450,70,ORANGE); margoPlongeeAs85(c,150,690,.85); }
    else if(T>=LA-.12){ /* les deux pièges */
      merAs85(c,T,{clair:true,bulles:false}); bandAs85(c); nomAs85(c,'KND',380,96,84); ecrire(c,'=',528,92,84,J); nomAs85(c,'DNK',676,96,84,{coul:OK});
      piegeChapAs85(c,T,'A',110,320,'KDN','D au milieu',LA,rLe,rMi2+.3); piegeChapAs85(c,T,'B',110,500,'NKD','K au milieu',rB,rK2,rK2+.7);
      margoPlongeeAs85(c,880,700,.62); }
    else if(T>=r){ /* le sommet N reste au milieu : D, N, K */
      merAs85(c,T,{clair:true}); mantaAs85(c,K,N,D,O,{queue:112}); coins(c,T,{lN:T>=rN?1:0,gN:T>=rN?1.25:1});
      const d=routeAs85(T,[[rD-.3,D],[rN2,N],[rK,K]],rK+1.2); if(d) doigtAs85(c,d[0],d[1],.9);
      bandAs85(c); nomAs85(c,'KND',380,96,84,{coulMil:T>=rMi?J:null}); if(T>=rD) ecrire(c,'=',528,92,84,J);
      nomAs85(c,'DNK',676,96,84,{z:[z3(T,rD),z3(T,rN2),z3(T,rK)],chap:(T-rK-.1)/.4,coulMil:T>=rN2?J:null});
      et(c,T,rMi,'le sommet au milieu',790,668,50,VERT,1); }
    else { /* la raie, un losange étiré ; l'angle KND au bout de l'aile */
      merAs85(c,T,{clair:true}); mantaAs85(c,K,N,D,O,{queue:112}); coins(c,T,{u:(T-qAn)/.5,lN:T>=qAi&&T<qAn+.6?1:0,zK:z3(T,qK),zN:z3(T,qN),zD:z3(T,qD)});
      if(T>=qAn){ bandAs85(c); ecrire(c,'l’angle',400,90,76,B); } nomAs85(c,'KND',650,96,84,{z:[z3(T,qK),z3(T,qN),z3(T,qD)],chap:(T-qD-.1)/.4});
      et(c,T,qNo,`un autre nom${NBSP}: ?`,780,650,56,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Quel autre nom',qQu,mq('autre'),qNo),ph(`désigne le même angle${NBSP}?`,mq('désigne'),mq('le'),mq('même'),mq('angle'))],pause:pauseQ,
    choix:[[H('KDN'),'K',2],[H('NKD'),'N',3],[H('DNK'),'D',4]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('N reste au milieu',rN,mr('rester'),mr('au'),rMi)],suite:[] };
  poserMiniature(outils,q+5,'Les angles<br>de la raie',ardoiseMini([['angle K, N, D','#ffd43b'],['un autre nom ?']],560,310));
  return { clips,FIN,titre:"La raie manta",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
