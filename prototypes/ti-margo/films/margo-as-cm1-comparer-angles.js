/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — SHORT 86 : « Le bâillement des hippopotames » (micro angle_comparer_sans_mesure), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-comparer-angles-short.json.
   Papa hippopotame (échelle 0,9) et son bébé (échelle 0,4) bâillent, la gueule ouverte de EXACTEMENT 40 (même dessin, même angle) ; le calque de l'angle du bébé tombe pile sur celui de papa → C (égaux).
   Commentaire : une grande et une petite paire de ciseaux ouvertes de 34 toutes les deux.
   Ceinture blanche. Dessins propres à l'épisode (suffixe As86). Aucun degré écrit (CM1).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAs86(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const radAs86=d=>-d*Math.PI/180, lerpAs86=(a,b,f)=>a+(b-a)*f, douxAs86=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const OUVAs86=40, JLAs86=230; /* l'ouverture des deux gueules (la même), la longueur d'une mâchoire à l'échelle 1 */
/* Un HIPPOPOTAME de profil, tête à droite (sens 1) : (x, yBas) les pieds, s ; ouv = l'ouverture de la gueule (degrés) ;
   la charnière H de la mâchoire en (60, −170) × s ; mâchoire du bas horizontale, mâchoire du haut tournée de ouv. Renvoie H. */
function hippoAs86(c,x,yBas,s,{ouv=OUVAs86,sens=1}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round';
  const G='#8f7f9f', GF='#4f4060', RO='#f4a3b5', H=[60,-170], L=JLAs86, a=ouv*Math.PI/180;
  c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4/Math.max(.5,s);
  for(const px of [-290,-215,-70,5]){ c.beginPath(); c.roundRect(px-26,-80,54,80,16); c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(-340,-176); c.quadraticCurveTo(-372,-150,-366,-128); c.stroke();
  c.beginPath(); c.ellipse(-150,-155,196,120,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(15,-172,78,88,0,0,7); c.fill();
  c.beginPath(); c.moveTo(H[0]-20,H[1]); c.lineTo(H[0]+L-30,H[1]); c.quadraticCurveTo(H[0]+L+14,H[1],H[0]+L+4,H[1]+40); c.quadraticCurveTo(H[0]+L-14,H[1]+80,H[0]+L-90,H[1]+74); c.quadraticCurveTo(H[0]+40,H[1]+96,H[0]-30,H[1]+84); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=RO; c.beginPath(); c.moveTo(H[0],H[1]); c.lineTo(H[0]+L-6,H[1]); c.lineTo(H[0]+(L-6)*Math.cos(a),H[1]-(L-6)*Math.sin(a)); c.closePath(); c.fill();
  c.fillStyle='#e8829a'; c.beginPath(); c.ellipse(H[0]+90,H[1]-8,70,14,0,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2/Math.max(.5,s); for(const tx of [L-40,L-95]){ c.beginPath(); c.moveTo(H[0]+tx-11,H[1]); c.lineTo(H[0]+tx,H[1]-36); c.lineTo(H[0]+tx+11,H[1]); c.closePath(); c.fill(); c.stroke(); }
  c.save(); c.translate(H[0],H[1]); c.rotate(-a); c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4/Math.max(.5,s);
  c.beginPath(); c.moveTo(-70,14); c.lineTo(L-34,0); c.quadraticCurveTo(L+16,0,L+12,-46); c.quadraticCurveTo(L+8,-108,L-56,-104); c.quadraticCurveTo(120,-94,60,-126); c.quadraticCurveTo(-20,-160,-74,-90); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2/Math.max(.5,s); for(const tx of [L-30,L-80]){ c.beginPath(); c.moveTo(tx-9,0); c.lineTo(tx,24); c.lineTo(tx+9,0); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4/Math.max(.5,s); c.beginPath(); c.arc(L-34,-100,20,Math.PI,0); c.fill(); c.stroke(); c.fillStyle='#3b2f45'; c.beginPath(); c.ellipse(L-34,-104,5,8,0,0,7); c.fill();
  c.fillStyle=G; c.beginPath(); c.arc(30,-128,22,Math.PI,0); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(30,-132,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(32,-132,4.5,0,7); c.fill();
  c.fillStyle=G; c.beginPath(); c.ellipse(-26,-150,12,20,-.4,0,7); c.fill(); c.stroke(); c.fillStyle=RO; c.beginPath(); c.ellipse(-26,-150,5,11,-.4,0,7); c.fill();
  c.restore(); c.restore(); return [x+sens*s*H[0],yBas+s*H[1]]; }
/* L'ANGLE de la gueule, à la craie : sommet H, côtés vers 0 et ouv degrés, longs de L ; arc */
function gueuleAs86(c,H,L,{coul='#ffd43b',r=40}={}){ c.save(); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; for(const a of [0,OUVAs86]){ c.beginPath(); c.moveTo(H[0],H[1]); c.lineTo(H[0]+Math.cos(radAs86(a))*L,H[1]+Math.sin(radAs86(a))*L); c.stroke(); } c.restore();
  angleFA(c,H,0,OUVAs86,{L:1,lw:1,coul,arc:1,r,coulArc:coul,sommet:false}); }
/* Le CALQUE : feuille transparente bordée EXACTEMENT par l'angle décalqué (secteur de sommet S, de a1 à a2, de rayon L) ; côtés violets liserés de blanc */
function calqueAs86(c,S,a1,a2,L,{z=1,lS=0,coul='#5f3dc4'}={}){ if(!(z>0)) return; const [x,y]=S; c.save(); c.globalAlpha=Math.min(1,z); c.lineCap='round';
  c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,L,radAs86(a1),radAs86(a2),true); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,L,radAs86(a1),radAs86(a2),true); c.stroke();
  for(const a of [a1,a2]){ const ex=x+Math.cos(radAs86(a))*L, ey=y+Math.sin(radAs86(a))*L; c.strokeStyle='#fff'; c.lineWidth=10; c.beginPath(); c.moveTo(x,y); c.lineTo(ex,ey); c.stroke(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); }
  if(lS>0) halo_FA(c,x,y,22,lS); c.fillStyle=coul; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); c.restore(); }
/* La RIVIÈRE : ciel, berges, eau (à poser PAR-DESSUS les pattes : eauAs86) */
function riviereAs86(c){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#82c91e'; c.beginPath(); c.moveTo(-50,420); c.quadraticCurveTo(500,380,1110,430); c.lineTo(1110,560); c.lineTo(-50,560); c.closePath(); c.fill();
  c.fillStyle='#2f9e44'; for(const [a,b] of [[60,400],[980,410],[880,395]]){ c.beginPath(); c.arc(a,b,40,0,7); c.arc(a+40,b+10,32,0,7); c.fill(); } c.fillStyle='#4dabf7'; c.fillRect(-50,560,1160,220); }
function eauAs86(c,T){ c.fillStyle='rgba(51,154,240,.72)'; c.fillRect(-50,600,1160,180); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.lineCap='round'; for(let i=0;i<7;i++){ const x=((i*170+T*30)%1200)-60, y=630+(i%3)*30; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+25,y-8,x+50,y); c.stroke(); } }
/* TI MARGO qui bâille : la bouche grande ouverte */
function margoBailleAs86(c,x,yBas,s,b){ margoAs86(c,x,yBas,s,{}); if(!(b>0)) return; c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(40,-158,15,20*b,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(40,-148,9,8*b,0,0,7); c.fill(); c.restore(); }
/* Une PAIRE DE CISEAUX : vis en P, lames vers la droite ouvertes de ouv degrés (longues de 200 × s), anneaux à gauche */
function ciseauxAs86(c,P,s,ouv,coul){ const [x,y]=P; c.save(); c.lineJoin='round'; c.lineCap='round';
  for(const sg of [1,-1]){ const a=radAs86(sg*ouv/2), b=radAs86(180-sg*ouv/2), ex=x+Math.cos(a)*200*s, ey=y+Math.sin(a)*200*s, nx=-Math.sin(a), ny=Math.cos(a), w=14*s*sg;
    c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-nx*w*.2,y-ny*w*.2); c.lineTo(ex,ey); c.lineTo(x+nx*w+Math.cos(a)*30*s,y+ny*w+Math.sin(a)*30*s); c.closePath(); c.fill(); c.stroke();
    const hx=x+Math.cos(b)*95*s, hy=y+Math.sin(b)*95*s; c.strokeStyle=coul; c.lineWidth=14*s; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(b)*55*s,y+Math.sin(b)*55*s); c.stroke(); c.beginPath(); c.ellipse(hx,hy,40*s,26*s,b,0,7); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,9*s,0,7); c.fill(); c.restore(); }

FILMS['comparer-angles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.875, '01-question':18.895, '01b-reponse':13.35, '02-commentaire':9.575, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['comparer-angles'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Papa')-.08, tBe=m0('bébé'), tBa=m0('bâillent'), tGu=m0('Quelles');
  const qJe=mq('Je'), qDe=mq('décalque'), qPo=mq('pose'), qQu=mq('Quel');
  const rMe=mr('Même'), rEg=mr('égaux'), rPa=mr('Papa'), rMa=mr('mâchoires'), rOuv=mr('ouvertes'), rEt=mr('Et'), rDe=mr('dépasse'), rPl=mr('plus',3);
  const cGr=mc('grande'), cPe=mc('petite'), cQu=mc('Quel');
  /* les deux hippopotames des questions : bébé à gauche (0,4), papa à droite (0,9), la même ouverture */
  const XB=[190,640,.4], XP=[680,660,.9], HB=[XB[0]+XB[2]*60,XB[1]-XB[2]*170], HP=[XP[0]+XP[2]*60,XP[1]-XP[2]*170];
  const vue=(c,T,{cal=0,lS=0})=>{ riviereAs86(c); hippoAs86(c,XB[0],XB[1],XB[2]); hippoAs86(c,XP[0],XP[1],XP[2]); eauAs86(c,T);
    gueuleAs86(c,HB,JLAs86*XB[2],{r:34}); gueuleAs86(c,HP,JLAs86*XP[2],{r:60});
    et(c,T,q+.1,'bébé',170,665,52,BLEU); et(c,T,q+.1,'papa',640,665,52,BLEU);
    if(T>=qDe){ const f=douxAs86((T-qPo)/1.2); calqueAs86(c,[lerpAs86(HB[0],HP[0],f),lerpAs86(HB[1],HP[1],f)],0,OUVAs86,150,{z:zoom(T,qDe,.35),lS}); } };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : papa et bébé bâillent, Ti Margo aussi */
      const o=T<tBa?8:lerpAs86(8,OUVAs86,douxAs86((T-tBa)/.8)); riviereAs86(c); hippoAs86(c,500,625,.85,{ouv:o}); hippoAs86(c,910,630,.42,{ouv:o}); eauAs86(c,T); margoBailleAs86(c,95,520,.9,T>=tBa?Math.min(1,(T-tBa)/.6):0);
      if(T<tBe) et(c,T,tBe-1.3,'papa hippopotame',528,72,66,BLEU); else if(T<tBa) et(c,T,tBe,'et son bébé',528,72,66,ORANGE); else if(T<tGu) et(c,T,tBa,'ils bâillent',528,72,66,VERT); else et(c,T,tGu,`quelles grandes gueules${NBSP}!`,528,72,62,ROSE); }
    else if(T>=com){ /* à toi : deux paires de ciseaux ouvertes pareil */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cGr) ciseauxAs86(c,[470,280],1.45,34,'#e03131'); if(T>=cPe) ciseauxAs86(c,[560,500],.7,34,'#1c7ed6');
      et(c,T,cQu,`le plus grand angle${NBSP}?`,560,650,62,ORANGE); margoAs86(c,140,705,.7,{}); }
    else if(T>=rPa-.12){ /* les deux pièges */
      ardoise(c); et(c,T,rPa,'même ouverture',528,90,70,VERT,1);
      piegeTA(c,T,'A',120,300,['des mâchoires','plus longues'],rPa,rMa,rOuv+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'B',120,520,['le calque','ne dépasse pas'],rEt,rDe,rPl+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* même ouverture : les deux angles sont égaux */
      vue(c,T,{cal:1,lS:1}); et(c,T,rMe,'même ouverture',528,80,64,VERT,1); et(c,T,rEg,'angles égaux',528,190,60,ORANGE); }
    else { /* le calque de l'angle du bébé se pose sur celui de papa */
      vue(c,T,{}); et(c,T,qQu,`le plus grand angle${NBSP}?`,528,80,60,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Quel angle est',qQu,mq('angle'),mq('est')),ph(`le plus grand${NBSP}?`,mq('le',2),mq('plus'),mq('grand'))],pause:pauseQ,
    choix:[['Celui de papa','papa',2],['Celui du bébé','bébé',2],['Ils sont égaux','égaux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph('même ouverture',rMe,mr('ouverture'))],suite:[] };
  poserMiniature(outils,q+2,'Le plus<br>grand angle ?',ardoiseMini([['Papa ou bébé :','#ffd43b'],['quel angle est'],['le plus grand ?']],560,310));
  return { clips,FIN,titre:"Le bâillement des hippopotames",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
