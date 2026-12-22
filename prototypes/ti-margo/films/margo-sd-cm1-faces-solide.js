/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 76 : « La niche » (micro solide_face), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-faces-solide-short.json.
   Ti Margo, pinceau à la main, répare la niche de son teckel ; le toit = un prisme droit à base triangulaire (une tente).
   Q : ses faces, dessous compris → B 2 triangles et 3 rectangles (A : oublie les triangles ; C : nombres échangés). Commentaire : un dé (cube), combien de faces et quelle forme (non dit).
   Prisme : triangle de base 2, hauteur 1,3, longueur 1,4 (la niche : 3,4 × 2,2 × 2,4, mêmes proportions) ; patron : pente, dessous, pente (1,64 ; 2 ; 1,64 × 1,4) + 2 triangles sur le dessous.
   Perspective cavalière : fuyante à 45°, coefficient 0,42 ; arêtes cachées en pointillés. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd76).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd76(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd76(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
const KCSd76=.42;
const pjSd76=(o,s,X,Y,Z)=>[o[0]+s*(X+KCSd76*Z),o[1]-s*(Y+KCSd76*Z)];
const easeSd76=u=>u*u*(3-2*u);
function polySd76(c,P,{f=null,st='#343a40',lw=4,dash=null}={}){ c.save(); c.beginPath(); P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath();
  if(f){ c.fillStyle=f; c.fill(); } if(st){ c.strokeStyle=st; c.lineWidth=lw; c.lineJoin='round'; if(dash) c.setLineDash(dash); c.stroke(); } c.restore(); }
function areteSd76(c,a,b,cache,{coul='#343a40',lw=5}={}){ c.save(); c.strokeStyle=coul; c.lineCap='round'; c.lineWidth=cache?lw*.75:lw; if(cache) c.setLineDash([12,10]); c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); c.restore(); }
/* LE TOIT, un PRISME droit à base triangulaire : triangle de base b, de hauteur h ; longueur Lz en profondeur.
   Faces vues : devant (triangle) et la pente de droite ; le sommet caché (0, 0, Lz) et ses 3 arêtes en pointillés. lumDessous éclaire le dessous (caché) */
function prismeSd76(c,o,s,b,h,Lz,{lumDessous=0,lw=5,cTri='#ffa94d',cPente='#e8590c',contour='#343a40',caches=true}={}){ const V=(X,Y,Z)=>pjSd76(o,s,X,Y,Z);
  const A=V(0,0,0), B=V(b,0,0), S=V(b/2,h,0), A2=V(0,0,Lz), B2=V(b,0,Lz), S2=V(b/2,h,Lz);
  polySd76(c,[B,B2,S2,S],{f:cPente,st:null}); polySd76(c,[A,B,S],{f:cTri,st:null});
  if(lumDessous>0) polySd76(c,[A,B,B2,A2],{f:`rgba(255,212,59,${.62*Math.min(1,lumDessous)})`,st:null});
  for(const [p,q,k] of [[A,B,0],[B,S,0],[S,A,0],[B,B2,0],[S,S2,0],[B2,S2,0],[A,A2,1],[A2,B2,1],[A2,S2,1]]) if(caches||!k) areteSd76(c,p,q,k,{lw,coul:contour}); }
/* LE TECKEL : (x, yBas), s, sens (1 = tête à gauche) ; dort = 1 : couché, yeux fermés ; sinon debout, la queue remue (T). Corps très long, pattes courtes, longues oreilles tombantes */
function teckelSd76(c,x,yBas,s,{dort=1,T=0,sens=1}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const P='#a0522d', F='#6b3410';
  const y0=dort?-30:-52;
  c.strokeStyle=P; c.lineWidth=9; c.beginPath(); c.moveTo(82,y0-4); c.quadraticCurveTo(110,y0-20+(dort?0:8*Math.sin(T*12)),122,y0-40+(dort?10:12*Math.sin(T*12))); c.stroke();
  if(!dort){ c.fillStyle=F; for(const k of [-60,-40,46,66]){ c.beginPath(); c.roundRect(k-8,y0+10,18,42,7); c.fill(); } }
  c.fillStyle=P; c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.ellipse(4,y0,90,dort?28:30,0,0,7); c.fill(); c.stroke();
  if(dort){ c.fillStyle=F; for(const k of [-118,-96]){ c.beginPath(); c.ellipse(k,-8,20,8,0,0,7); c.fill(); } }
  const hx=-92, hy=dort?-36:-74; c.fillStyle=P; c.beginPath(); c.ellipse(hx,hy,30,24,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(hx-14,hy-12); c.quadraticCurveTo(hx-66,hy-6,hx-70,hy+8); c.quadraticCurveTo(hx-48,hy+20,hx-12,hy+16); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(hx-68,hy+4,7,0,7); c.fill();
  c.fillStyle=F; c.beginPath(); c.ellipse(hx+14,hy+16,13,30,.25,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3.5; if(dort){ c.beginPath(); c.arc(hx-14,hy-4,7,.15*Math.PI,.85*Math.PI); c.stroke(); } else { c.fillStyle='#212529'; c.beginPath(); c.arc(hx-14,hy-6,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(hx-12,hy-8,1.8,0,7); c.fill(); }
  c.restore(); }
/* Un PINCEAU tenu à la main (le manche de (x, y) vers le haut à droite), la pointe rouge de peinture */
function pinceauSd76(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.moveTo(-12,26); c.lineTo(22,-40); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=12; c.beginPath(); c.moveTo(22,-40); c.lineTo(28,-52); c.stroke(); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(22,-54); c.quadraticCurveTo(36,-74,40,-84); c.quadraticCurveTo(42,-66,34,-50); c.closePath(); c.fill(); c.restore(); }
function margoPinceauSd76(c,x,yBas,s){ margoSd76(c,x,yBas,s,{coiffe:'casquette',teinte:'#1c7ed6'}); pinceauSd76(c,x+70*s,yBas-140*s,s); }
/* LA NICHE dans le jardin : murs (pavé 3 × 2 × 2,4) rouges, porte en arc, toit-tente (prisme 3,4 × 2,2 × 2,4) ; lumToit éclaire le toit */
function jardinSd76(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(120,110,50,0,7); c.fill();
  c.fillStyle='#ffffff'; for(const [x,y] of [[420,90],[480,80],[540,95]]){ c.beginPath(); c.arc(x,y,32,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(-50,520,1160,260); c.fillStyle='#69db7c'; for(let x=10;x<1056;x+=70){ c.beginPath(); c.moveTo(x,560); c.lineTo(x+8,536); c.lineTo(x+16,560); c.closePath(); c.fill(); } }
function nicheSd76(c,o,s,{lumToit=0}={}){ const V=(X,Y,Z)=>pjSd76(o,s,X,Y,Z);
  polySd76(c,[V(3,0,0),V(3,0,2.4),V(3,2,2.4),V(3,2,0)],{f:'#c92a2a',st:'#5c1010'}); polySd76(c,[V(0,0,0),V(3,0,0),V(3,2,0),V(0,2,0)],{f:'#e03131',st:'#5c1010'});
  const [px,py]=V(1.5,0,0); c.fillStyle='#3b1a0a'; c.beginPath(); c.moveTo(px-s*.55,py); c.lineTo(px-s*.55,py-s*.9); c.arc(px,py-s*.9,s*.55,Math.PI,0); c.lineTo(px+s*.55,py); c.closePath(); c.fill();
  prismeSd76(c,pjSd76(o,s,-.2,2,0),s,3.4,2.2,2.4,{cTri:'#ffa94d',cPente:'#e8590c',caches:false}); /* le vrai toit : on ne voit pas ses arêtes cachées */
  if(lumToit>0){ const q=(X,Y,Z)=>pjSd76(o,s,X-.2,Y+2,Z); polySd76(c,[q(0,0,0),q(3.4,0,0),q(3.4,0,2.4),q(1.7,2.2,2.4),q(1.7,2.2,0)],{f:null,st:`rgba(255,212,59,${Math.min(1,lumToit)})`,lw:12}); } }
/* UN DÉ (cube d'arête 1) : faces vues devant (5), dessus (1), droite (3) */
function deSd76(c,o,s){ const V=(X,Y,Z)=>pjSd76(o,s,X,Y,Z);
  polySd76(c,[V(0,1,0),V(1,1,0),V(1,1,1),V(0,1,1)],{f:'#f1f3f5',st:null}); polySd76(c,[V(1,0,0),V(1,0,1),V(1,1,1),V(1,1,0)],{f:'#dee2e6',st:null}); polySd76(c,[V(0,0,0),V(1,0,0),V(1,1,0),V(0,1,0)],{f:'#ffffff',st:null});
  const pt=(f,u,v)=>f==='av'?V(u,v,0):f==='de'?V(u,1,v):V(1,v,u), dot=(f,u,v,r)=>{ const [x,y]=pt(f,u,v); c.fillStyle='#212529'; c.beginPath(); if(f==='av') c.arc(x,y,r,0,7); else c.ellipse(x,y,f==='de'?r:r*.55,f==='de'?r*.55:r,f==='de'?0:0,0,7); c.fill(); };
  for(const [u,v] of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]) dot('av',u,v,s*.075);
  dot('de',.5,.5,s*.08); for(const [u,v] of [[.25,.25],[.5,.5],[.75,.75]]) dot('dr',u,v,s*.07);
  const K=[]; for(const X of [0,1]) for(const Y of [0,1]) for(const Z of [0,1]) K.push([X,Y,Z]);
  for(let i=0;i<8;i++) for(let j=i+1;j<8;j++){ const a=K[i], b=K[j]; if((a[0]!==b[0])+(a[1]!==b[1])+(a[2]!==b[2])!==1) continue; areteSd76(c,V(...a),V(...b),[a,b].some(p=>p[0]===0&&p[1]===0&&p[2]===1),{lw:5,coul:'#868e96'}); } }

FILMS['faces-solide']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.65, '01-question':18.41, '01b-reponse':13.61, '02-commentaire':8.425, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['faces-solide'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), JA='#ffd43b';
  const finTitre=m0('Je')-.08, tNi=m0('niche'), tTe=m0('teckel'), tTo=m0('toit'), tTn=m0('tente');
  const qTo=mq('toit'), qDe=mq('dessous'), qQu=mq('Quelles');
  const rDv=mr('Devant'), rDr=mr('derrière'), r2=mr('deux'), rTr=mr('triangles'), rPe=mr('pentes'), rDs=mr('dessous'), r3=mr('trois'), rRe=mr('rectangles'),
    LA=lettreT('01b-reponse','A'), rOu=mr('oublie'), rTr2=mr('triangles',2), LC=lettreT('01b-reponse','C'), rEc=mr('échange'), rNo=mr('nombres');
  const cDe=mc('dé'), cCu=mc('cube'), cCo=mc('Combien'), cFo=mc('forme');
  /* le patron du toit (b = 2, h = 1,3, Lz = 1,4) à 120 px l'unité : pente √(1² + 1,3²) ≈ 1,64 ; bande pente | dessous | pente de y 316 à 484 ; triangles sur le dessous */
  const U=120, PE=U*Math.sqrt(1+1.3*1.3), DS=2*U, LZ=1.4*U, HT=1.3*U, X0=528-(2*PE+DS)/2, Y0=316;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la niche du teckel au jardin */
      jardinSd76(c,T); nicheSd76(c,[660,600],90,{lumToit:lu(T,tTo)});
      teckelSd76(c,480,700,1.3,{dort:1});
      if(T>=tTe-.4){ const a=.5+.5*Math.sin(T*2.5); ecrire(c,'z',300,625-10*a,40,'rgba(73,80,87,.8)'); ecrire(c,'z',270,598-10*a,30,'rgba(73,80,87,.6)'); }
      margoPinceauSd76(c,130,690,1.15);
      if(T<tTn) et(c,T,tNi,'la niche',840,60,70,ROSE); else et(c,T,tTn,'une tente de camping',640,60,66,ORANGE,1);
      et(c,T,tTe,'mon teckel',470,520,60,BLEU); }
    else if(T>=com){ /* à toi : un dé (non dit : 6 faces carrées) */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      deSd76(c,[560,470],210);
      et(c,T,cDe,'un dé',250,230,66,BLEU); et(c,T,cCu,'un cube',250,360,66,VERT);
      et(c,T,cCo,`combien de faces${NBSP}?`,528,560,60,ROSE); et(c,T,cFo,`quelle forme${NBSP}?`,528,660,60,ROSE); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['2',q,OK],['triangles',q,OK],['+',q,OK],['3',q,OK],['rectangles',q,OK]],84,{maxW:960});
      piegeTA(c,T,'A',130,350,['devant,','c’est un triangle'],LA,rOu,rTr2+.3,{taille:80,r:44,maxW:800});
      piegeTA(c,T,'C',130,580,['nombres échangés'],LC,rEc,rNo+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=rDv-.12){ /* le toit s'ouvre : 2 triangles, 3 rectangles */
      ardoise(c);
      const box=(t,P,col,txt)=>{ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.4)), cx=P.reduce((a,p)=>a+p[0],0)/P.length, cy=P.reduce((a,p)=>a+p[1],0)/P.length;
        polySd76(c,P.map(([x,y])=>[cx+(x-cx)*z,cy+(y-cy)*z]),{f:col,st:'#212529',lw:5}); if(txt) ecrire(c,txt,cx,cy+(P.length===3?(P[2][1]<cy?14:-14):0),40,'#3b1a0a'); };
      const a=X0, b=X0+PE, d=X0+PE+DS, e=X0+2*PE+DS;
      box(rPe,[[a,Y0],[b,Y0],[b,Y0+LZ],[a,Y0+LZ]],'#e8590c','pente'); box(rPe,[[d,Y0],[e,Y0],[e,Y0+LZ],[d,Y0+LZ]],'#e8590c','pente');
      box(rDs,[[b,Y0],[d,Y0],[d,Y0+LZ],[b,Y0+LZ]],'#ffd8a8','dessous');
      box(rDv,[[b,Y0],[d,Y0],[(b+d)/2,Y0-HT]],'#ffa94d',null); box(rDr,[[b,Y0+LZ],[d,Y0+LZ],[(b+d)/2,Y0+LZ+HT]],'#ffa94d',null);
      et(c,T,rDv,'devant',300,232,56,ORANGE); et(c,T,rDr,'derrière',300,572,56,ORANGE);
      if(T>=rDs) teckelSd76(c,900,690,.85,{dort:0,T});
      bandeauSd76(c,T,[['2',r2,JA],['triangles',rTr],['+',r3-.05],['3',r3,JA],['rectangles',rRe]],84); }
    else { /* la question : le toit seul, avec son dessous */
      ardoise(c); margoPinceauSd76(c,130,690,1); teckelSd76(c,880,690,.85,{dort:1});
      prismeSd76(c,[330,560],210,2,1.3,1.4,{lumDessous:T>=qDe?lu(T,qDe,.4)-lu(T,qDe+1.6,.6):0});
      bandeauSd76(c,T,[['Quelles',qQu],['faces',mq('faces')],['?',mq('faces')]],90); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph('Quelles sont ses',mq('Quelles'),mq('sont'),mq('ses')),ph(`faces${NBSP}?`,mq('faces'))],pause:pauseQ,
    choix:[['5 rectangles','cinq'],['2 triangles et 3 rectangles','deux'],['3 triangles et 2 rectangles','trois',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('2 triangles et 3 rectangles',r2,rTr,r3-.05,r3,rRe)],suite:[] };
  poserMiniature(outils,q+6.2,`Quelles<br>faces${NBSP}?`);
  return { clips,FIN,titre:"La niche",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
