/* ============================================================
   Série Ti Margo, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 78 : « Le ski nautique » (micro droite_parallele), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-paralleles-short.json.
   Ti Margo, gilet orange, fait du ski nautique derrière un bateau ; un cygne s'écarte, vexé. Deux traces (vues d'en haut), 40 cm d'écart au départ, au milieu, au bout →
   C (l'écart ne change pas : parallèles) ; A : même très longues, jamais ; B : penchées ou pas. Commentaire : cherche deux droites parallèles autour de toi.
   Géométrie : les deux traces ont la MÊME direction (1, 0) ; écart 140 px = 40 cm, mesuré perpendiculairement (flèches verticales). Ceinture blanche. Dessins propres à l'épisode (suffixe Sd78).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd78(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd78(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* LE CYGNE : (x, y) le centre du corps (sur l'eau), s ; sens 1 = tourné vers la droite ; vexe = petits traits de colère au-dessus de la tête ; T = l'instant (il ondule).
   Blanc, long cou en S, bec ORANGE avec la bosse noire. Hauteur ≈ 190 × s. */
function cygneSd78(c,x,y,s,{sens=1,vexe=0,T=0}={}){ c.save(); c.translate(x,y+3*Math.sin(T*2)); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; for(const k of [0,1]){ c.beginPath(); c.ellipse(-10,22+k*10,90+k*26,8+k*3,0,0,Math.PI); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-86,-8); c.quadraticCurveTo(-96,-46,-62,-40); c.quadraticCurveTo(-20,-44,30,-22); c.quadraticCurveTo(64,-2,46,18); c.quadraticCurveTo(0,30,-60,18); c.quadraticCurveTo(-86,10,-86,-8); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#dee2e6'; c.lineWidth=3; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(-50+k*22,-24); c.quadraticCurveTo(-30+k*22,-8,-6+k*22,-14); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=26; c.beginPath(); c.moveTo(30,-14); c.bezierCurveTo(70,-60,10,-110,40,-150); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=20; c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(52,-156,22,16,-.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(64,-166); c.quadraticCurveTo(78,-162,74,-150); c.lineTo(62,-148); c.closePath(); c.fill();
  c.fillStyle='#f76707'; c.beginPath(); c.moveTo(70,-162); c.lineTo(102,-150); c.lineTo(70,-146); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(56,-160,3.4,0,7); c.fill();
  if(vexe>0){ c.strokeStyle=`rgba(255,107,107,${Math.min(1,vexe)})`; c.lineWidth=5; for(const [a,b,d,e] of [[30,-196,40,-212],[50,-200,52,-220],[68,-196,80,-210]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); } }
  c.restore(); }
/* LE BATEAU qui tire Ti Margo, vu de côté, vers la droite : (x, y) = l'arrière au niveau de l'eau ; un pilote casqué ; l'anneau de la corde à l'arrière */
function bateauSd78(c,x,y,s,T){ c.save(); c.translate(x,y+2*Math.sin(T*3)); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='rgba(255,255,255,.85)'; for(const k of [0,1,2]){ c.beginPath(); c.ellipse(-10-k*26,8,24-k*4,8,0,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-56); c.lineTo(200,-56); c.quadraticCurveTo(260,-52,276,-40); c.quadraticCurveTo(230,4,180,8); c.lineTo(10,8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(4,-30); c.lineTo(250,-30); c.quadraticCurveTo(240,-20,228,-16); c.lineTo(6,-16); c.closePath(); c.fill();
  c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(150,-56); c.lineTo(178,-100); c.lineTo(190,-56); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(96,-104,40,50,10); c.fill(); c.fillStyle='#c68642'; c.beginPath(); c.arc(116,-118,17,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(116,-124,18,Math.PI,0); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(14,-56); c.lineTo(14,-80); c.stroke(); c.restore(); }
/* UN SKI vu d'en haut : la spatule pointe vers la gauche ; (x, y) = le centre ; longueur L */
function skiSd78(c,x,y,L){ c.fillStyle='#fd7e14'; c.strokeStyle='#a33f08'; c.lineWidth=3; c.beginPath(); c.moveTo(x-L/2,y); c.quadraticCurveTo(x-L/2+10,y-15,x-L/2+34,y-15); c.lineTo(x+L/2,y-15); c.lineTo(x+L/2,y+15); c.lineTo(x-L/2+34,y+15); c.quadraticCurveTo(x-L/2+10,y+15,x-L/2,y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(x-8,y-13,26,26); }
/* UNE TRACE d'écume (une droite du dessin), de x1 à x2 à la hauteur y ; u = elle se trace */
function traceSd78(c,x1,x2,y,u=1){ if(u<=0) return; const X=x1+(x2-x1)*Math.min(1,u); c.lineCap='round'; c.strokeStyle='rgba(231,245,255,.5)'; c.lineWidth=30; c.beginPath(); c.moveTo(x1,y); c.lineTo(X,y); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=12; c.stroke(); }
/* L'ÉCART de 40 cm : flèche double verticale en x, de y1 à y2 */
function flecheSd78(c,x,y1,y2,u=1){ if(u<=0) return; u=Math.min(1,u); const m=(y1+y2)/2, h=(y2-y1)/2*u; c.strokeStyle='#ffd43b'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,m-h); c.lineTo(x,m+h); c.stroke();
  if(u>=1){ c.beginPath(); c.moveTo(x-13,y1+28); c.lineTo(x,y1+12); c.lineTo(x+13,y1+28); c.moveTo(x-13,y2-28); c.lineTo(x,y2-12); c.lineTo(x+13,y2-28); c.stroke(); } }
/* L'EAU du lac vue d'en haut, de y0 à y1, avec des vaguelettes */
function lacHautSd78(c,y0,y1){ c.fillStyle='#1c7ed6'; c.fillRect(-50,y0,1160,y1-y0); c.strokeStyle='rgba(255,255,255,.22)'; c.lineWidth=3; for(let i=0;i<26;i++){ const x=(i*211)%1050, y=y0+20+(i*67)%(y1-y0-40); c.beginPath(); c.arc(x,y,14,Math.PI*1.15,Math.PI*1.85); c.stroke(); } }
/* La même ligne que ligneTA, SANS rebond du zoom (deux mots longs ne se collent plus quand ils paraissent ensemble) ; et le bandeau qui s'en sert */
function ligneSRSd78(c,T,cx,y,parts,taille=90,{maxW=1000}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; let esp=taille*.32;
  let L=parts.map(([s])=>c.measureText(s).width), W=L.reduce((a,b)=>a+b,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; esp*=k; W*=k; L=L.map(l=>l*k);
  let x=cx-W/2; parts.forEach(([s,t,coul],i)=>{ if(T>=t) ecrire(c,s,x+L[i]/2,y,taille*Math.min(1,zoom(T,t,.35)),coul||CRAIE.blanc); x+=L[i]+esp; }); c.restore(); }
function bandeauSRSd78(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneSRSd78(c,T,528,81,parts,taille,{maxW:800}); }

FILMS['paralleles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.75, '01-question':19.425, '01b-reponse':15.05, '02-commentaire':7.73, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['paralleles'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:46px!important;line-height:1.06;min-height:0!important;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), JA='#ffd43b';
  const finTitre=m0('Je')-.08, tSk=m0('ski'), tDe=m0('Derrière'), tTr=m0('traces'), tDr=m0('droites');
  const q40=mq('quarante'), qCm=mq('centimètres'), qPa=mq('partout'), qTr=mq('traces'), qCr=mq('croiser'), qLo=mq('loin');
  const rRe=mr('reste'), r40=mr('quarante'), rCm=mr('centimètres'), rPa=mr('parallèles'), rJa=mr('jamais'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rCr=mr('croit'), rTo=mr('toucher'), rRg=mr('regarde'), rRi=mr('rien');
  const cCh=mc('cherche'), cPa=mc('parallèles'), cAu=mc('autour'), cTr=mc('trouvé');
  /* les deux traces (vues d'en haut) : y = 300 et y = 440, direction (1, 0) toutes les deux ; skis à DROITE, traces vers la gauche : Ti Margo file vers la droite, comme dans l'accroche */
  const YA=300, YB=440, XS=175;
  const traces=(c,T,x2,{vis=1}={})=>{ lacHautSd78(c,160,720); traceSd78(c,1056-XS,1056-x2,YA,vis); traceSd78(c,1056-XS,1056-x2,YB,vis); c.save(); c.translate(1056,0); c.scale(-1,1); skiSd78(c,105,YA,140); skiSd78(c,105,YB,140); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le lac, le bateau, Ti Margo sur ses skis, le cygne vexé */
      const g=c.createLinearGradient(0,0,0,280); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-50,-50,1160,330);
      c.fillStyle='#ffe066'; c.beginPath(); c.arc(140,90,44,0,7); c.fill();
      c.fillStyle='#2f9e44'; for(let x=-40;x<1120;x+=64){ c.beginPath(); c.arc(x,278,40,Math.PI,0); c.fill(); } c.fillStyle='#1864ab'; c.fillRect(-50,276,1160,450);
      c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=3; for(let i=0;i<22;i++){ const x=((i*197)-T*60)%1150+50, y=310+(i*53)%380; c.beginPath(); c.arc(x,y,16,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
      const by=3*Math.sin(T*3), mx=560, my=566+4*Math.sin(T*2.6);
      /* les deux traces derrière les skis : deux droites de même direction (1, 0) */
      c.lineCap='round'; for(const y of [my+4,my+28]){ c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=22; c.beginPath(); c.moveTo(-50,y); c.lineTo(mx-70,y); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=10; c.stroke(); }
      c.fillStyle='rgba(255,255,255,.8)'; for(const k of [0,1,2]){ c.beginPath(); c.arc(mx-74-k*20,my-6-k*6,14-k*3,0,7); c.fill(); }
      c.fillStyle='#fd7e14'; c.strokeStyle='#a33f08'; c.lineWidth=3; for(const dy of [22,0]){ c.beginPath(); c.roundRect(mx-80,my+dy-6,190,14,7); c.fill(); c.stroke(); }
      margoSd78(c,mx,my,1.25,{guidon:true,maillot:'#fd7e14'});
      bateauSd78(c,760,424,1,T); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(mx+92,my-130); c.lineTo(774,424-80+by); c.stroke();
      c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(mx+92,my-150); c.lineTo(mx+92,my-108); c.stroke();
      cygneSd78(c,190-6*T,480,.9,{sens:-1,vexe:lu(T,tDe,.5),T});
      et(c,T,tSk,'le ski nautique',640,72,66,BLEU); et(c,T,tTr,'deux traces',215,652,58,ORANGE); et(c,T,tDr,`bien droites${NBSP}!`,690,652,58,VERT,1); }
    else if(T>=com){ /* à toi : cherche deux droites parallèles autour de toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      if(T>=cCh) ecrire(c,'cherche deux droites',600,230,72,'#fff');
      if(T>=cPa) ecrire(c,'parallèles',600,330,80*Math.min(1.08,zoom(T,cPa,.35)),JA);
      if(T>=cAu) ecrire(c,'autour de toi',600,430,72,'#fff');
      margoSd78(c,170,690,1.05,{maillot:'#fd7e14'});
      if(T>=cTr) ecrire(c,'?',600,580,150*Math.min(1.08,zoom(T,cTr,.35)),JA); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneSRSd78(c,T,528,120,[['40',q,OK],['cm',q,OK],['partout',q,OK]],110);
      piegeTA(c,T,'A',110,340,['même très longues,','jamais'],LA,rCr,rTo+.3,{taille:84,r:44,maxW:820});
      piegeTA(c,T,'B',110,580,['penchées ou pas'],LB,rRg,rRi+.3,{taille:84,r:44,maxW:820}); }
    else if(T>=r){ /* toujours 40 cm : parallèles, elles filent sans fin */
      const v=lu(T,rRe,1.4); traces(c,T,960+20*v);
      if(v>=1){ c.fillStyle='#fff'; for(const k of [1,2,3]){ c.beginPath(); c.arc(76-k*17,YA,5,0,7); c.arc(76-k*17,YB,5,0,7); c.fill(); } }
      for(const x of [150,420,690]) flecheSd78(c,x,YA,YB);
      for(const x of [150,420,690]) ecrire(c,`40${NBSP}cm`,x+108,370,54,JA);
      et(c,T,rPa,'parallèles',270,545,58,VERT,1); et(c,T,rJa,'elles ne se croisent jamais',500,662,50,ROSE);
      bandeauSRSd78(c,T,[['toujours',rRe],['40',r40],['cm',rCm]],96); }
    else { /* la question : deux traces, 40 cm partout */
      traces(c,T,960);
      flecheSd78(c,150,YA,YB,lu(T,q40,.5)); flecheSd78(c,420,YA,YB,lu(T,qPa,.5)); flecheSd78(c,690,YA,YB,lu(T,qPa+.3,.5));
      if(T>=q40) ecrire(c,`40${NBSP}cm`,258,370,54*Math.min(1.08,zoom(T,q40,.35)),JA);
      if(T>=qPa) ecrire(c,`40${NBSP}cm`,528,370,54*Math.min(1.08,zoom(T,qPa,.35)),JA);
      if(T>=qPa+.3) ecrire(c,`40${NBSP}cm`,798,370,54*Math.min(1.08,zoom(T,qPa+.3,.35)),JA);
      cygneSd78(c,880,650,.85,{sens:-1,T});
      if(T>=qLo) ecrire(c,'plus loin ?',300,600,70*Math.min(1.08,zoom(T,qLo,.35)),'#fff');
      bandeauSRSd78(c,T,[['écart',mq("L'écart")],[':',mq("L'écart")],['40',q40],['cm',qCm]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Mes traces vont-elles',mq('Mes'),mq('traces'),mq('vont-elles')),ph(`se croiser plus loin${NBSP}?`,mq('se'),mq('croiser'),mq('plus'),mq('loin'))],pause:pauseQ,
    choix:[['Oui, si elles sont très longues','oui'],['Oui, elles sont penchées','oui',2],['Non, l’écart ne change pas','non']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`Elles ne se croisent jamais${NBSP}!`,mr('elles'),mr('ne'),mr('se'),mr('croisent'),mr('jamais'))],suite:[] };
  poserMiniature(outils,q+4,`Vont-elles<br>se croiser${NBSP}?`);
  return { clips,FIN,titre:"Le ski nautique",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
