/* ============================================================
   Série Ti Margo, solides et droites CM1 (lot 8 de la fin du CM1) — SHORT 81 : « La grue en papier » (micro droite_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-droites-defi-short.json.
   Ti Margo plie une feuille en deux, puis replie ce pli sur lui-même ; des grues en papier pendent au plafond ; une vraie grue cendrée regarde par la fenêtre.
   Q : la feuille dépliée, deux plis qui se croisent au milieu (vertical x = 600, horizontal y = 420 : (0, 1)·(1, 0) = 0), SANS petit carré → A perpendiculaires
   (4 angles droits ; B : des parallèles ne se croisent pas ; C : l'équerre rentre). Commentaire : deux lignes voisines du cahier (non dit).
   Ceinture blanche. Dessins propres à l'épisode (suffixe Sd81).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd81(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd81(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* UNE GRUE CENDRÉE debout : (x, yBas) les pattes, s, sens 1 = tournée vers la droite ; corps gris, plumes de la queue noires et bouffantes, long cou noir
   à bande blanche, calotte ROUGE, long bec. Hauteur ≈ 430 × s. */
function grueOSd81(c,x,yBas,s,{sens=1,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.moveTo(-6,-150); c.lineTo(-10,-70); c.lineTo(-4,0); c.moveTo(14,-150); c.lineTo(18,-70); c.lineTo(26,0); c.stroke();
  c.lineWidth=5; c.beginPath(); c.moveTo(-4,0); c.lineTo(-24,4); c.moveTo(-4,0); c.lineTo(12,4); c.moveTo(26,0); c.lineTo(8,4); c.moveTo(26,0); c.lineTo(44,4); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(-60,-200); c.quadraticCurveTo(-110,-170,-96,-130); c.quadraticCurveTo(-80,-150,-70,-140); c.quadraticCurveTo(-66,-120,-50,-128); c.quadraticCurveTo(-40,-150,-30,-170); c.closePath(); c.fill();
  c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-200,74,48,-.12,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=3; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(-40+k*22,-220); c.quadraticCurveTo(-20+k*22,-196,6+k*22,-206); c.stroke(); }
  const b=3*Math.sin(T*1.6); c.strokeStyle='#212529'; c.lineWidth=20; c.beginPath(); c.moveTo(54,-224); c.bezierCurveTo(80,-280,50,-340,70+b,-392); c.stroke();
  c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.moveTo(70,-232); c.bezierCurveTo(86,-280,62,-330,82+b,-376); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(74+b,-400,20,15,.1,0,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(70+b,-412,11,6,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(80+b,-392,10,6,.3,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(90+b,-404); c.lineTo(140+b,-396); c.lineTo(90+b,-394); c.closePath(); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(80+b,-404,3.4,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(80+b,-404,1.8,0,7); c.fill(); c.restore(); }
/* UNE GRUE EN PAPIER (origami) pendue à un fil : (x, y) le centre, s, coul ; le fil monte jusqu'au plafond (y = −60) */
function origamiSd81(c,x,y,s,coul,T){ const r=.08*Math.sin(T*1.3+x); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(x,-60); c.lineTo(x,y-20*s); c.stroke();
  c.save(); c.translate(x,y); c.rotate(r); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.fillStyle=coul;
  c.beginPath(); c.moveTo(-40,4); c.lineTo(0,-6); c.lineTo(40,4); c.lineTo(0,20); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-6,-4); c.lineTo(-34,-46); c.lineTo(10,-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(4,-4); c.lineTo(30,-40); c.lineTo(18,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(30,6); c.lineTo(58,-30); c.lineTo(66,-24); c.lineTo(36,10); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-30,6); c.lineTo(-62,-18); c.lineTo(-36,12); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* LA FEUILLE dépliée, vue de face : carré de centre (x, y), côté L ; les deux PLIS (vertical et horizontal, par le centre) en creux ; lu = lueur des plis */
function feuilleSd81(c,x,y,L,{u=1,lu=0}={}){ if(u<=0) return; const h=L/2*Math.min(1,u); c.fillStyle='#d0ebff'; c.strokeStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.rect(x-h,y-L/2,2*h,L); c.fill(); c.stroke();
  c.fillStyle='rgba(0,0,0,.05)'; c.fillRect(x,y-L/2,h,L/2); c.fillRect(x-h,y,h,L/2);
  if(lu>0){ c.strokeStyle=`rgba(255,212,59,${.7*Math.min(1,lu)})`; c.lineWidth=22; c.beginPath(); c.moveTo(x,y-L/2); c.lineTo(x,y+L/2); c.moveTo(x-h,y); c.lineTo(x+h,y); c.stroke(); }
  c.save(); c.setLineDash([18,10]); c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.moveTo(x,y-L/2); c.lineTo(x,y+L/2); c.moveTo(x-h,y); c.lineTo(x+h,y); c.stroke(); c.restore(); }
/* La même ligne que ligneTA, SANS rebond du zoom (deux mots longs ne se collent plus quand ils paraissent ensemble) ; et le bandeau qui s'en sert */
function ligneSRSd81(c,T,cx,y,parts,taille=90,{maxW=1000}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; let esp=taille*.32;
  let L=parts.map(([s])=>c.measureText(s).width), W=L.reduce((a,b)=>a+b,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; esp*=k; W*=k; L=L.map(l=>l*k);
  let x=cx-W/2; parts.forEach(([s,t,coul],i)=>{ if(T>=t) ecrire(c,s,x+L[i]/2,y,taille*Math.min(1,zoom(T,t,.35)),coul||CRAIE.blanc); x+=L[i]+esp; }); c.restore(); }
function bandeauSRSd81(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneSRSd81(c,T,528,81,parts,taille,{maxW:800}); }

FILMS['droites-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.275, '01-question':16.605, '01b-reponse':15.89, '02-commentaire':8.235, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['droites-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tGr=m0('grue'), tPl=m0('plie',2), tDx=m0('deux'), tRe=m0('replie'), tEx=m0('exactement');
  const qDe=mq('déplie'), qDx=mq('deux'), qPl=mq('plis'), qCr=mq('croisent');
  const rCr=mr('croisement'), rQ=mr('quatre'), rPa=mr('pareils'), rQ2=mr('quatre',2), rAn2=mr('angles',2), rDr=mr('droits'), rPe=mr('perpendiculaires'),
    LB=lettreT('01b-reponse','B'), rTr=mr('trompe'), rCs=mr('croisent'), rPas=mr('pas'), LC=lettreT('01b-reponse','C'), rNa=mr("n'a"), rEq=mr("l'équerre");
  const cLi=mc('lignes'), cVo=mc('voisines'), cPa=mc('parallèles'), cOu=mc('ou'), cPe=mc('perpendiculaires');
  /* la feuille : centre (600, 430), côté 380 ; les plis x = 600 (direction (0, 1)) et y = 430 (direction (1, 0)) : produit scalaire 0 */
  const FX=600, FY=430, FL=380;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo plie une feuille ; les grues en papier ; la vraie grue à la fenêtre */
      c.fillStyle='#fff4e6'; c.fillRect(-50,-50,1160,830); c.fillStyle='#ffe8cc'; for(let x=-40;x<1100;x+=96) c.fillRect(x,-50,8,830);
      c.fillStyle='#a5d8ff'; c.fillRect(740,150,296,330); grueOSd81(c,975,860,1.5,{sens:-1,T}); c.fillStyle='#fff4e6'; c.fillRect(730,480,340,300);
      c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.strokeRect(740,150,296,330); c.lineWidth=8; c.beginPath(); c.moveTo(1000,150); c.lineTo(1000,480); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(724,480,328,18);
      for(const [x,y,s,k] of [[80,190,1,'#ff8787'],[240,120,.9,'#ffd43b'],[420,200,1.05,'#74c0fc'],[560,110,.85,'#8ce99a']]) origamiSd81(c,x,y,s,k,T);
      margoSd81(c,250,700,1.25,{guidon:true});
      c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.rect(230,600,520,40); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(250,640,30,90); c.fillRect(700,640,30,90);
      /* la feuille sur la table : pleine, pliée en deux, puis en quatre */
      const pl=lu(T,tDx,.6), re=lu(T,tRe,.6), w=300*(1-.5*pl), hh=36*(1-.5*re);
      c.fillStyle='#d0ebff'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.rect(340,600-hh*1.6,w,hh*1.6); c.fill(); c.stroke();
      if(pl>=1){ c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(340+w,600-hh*1.6); c.lineTo(340+w,600); c.stroke(); }
      et(c,T,tGr,'la grue en papier',380,280,62,ROSE);
      et(c,T,tDx,'plie en deux',600,488,52,ORANGE); et(c,T,tEx,'pli sur pli',545,392,52,BLEU,1); }
    else if(T>=com){ /* à toi : deux lignes voisines du cahier */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      c.fillStyle='#fffdf5'; c.fillRect(250,130,560,380); c.strokeStyle='#4dabf7'; c.lineWidth=4; for(let y=170;y<510;y+=40){ c.beginPath(); c.moveTo(250,y); c.lineTo(810,y); c.stroke(); }
      c.strokeStyle='#ff8787'; c.lineWidth=4; c.beginPath(); c.moveTo(320,130); c.lineTo(320,510); c.stroke();
      if(T>=cLi){ c.strokeStyle=`rgba(255,212,59,${.85*lu(T,cLi,.5)})`; c.lineWidth=12; for(const y of [290,330]){ c.beginPath(); c.moveTo(250,y); c.lineTo(810,y); c.stroke(); } }
      et(c,T,cLi,'2 lignes voisines',528,566,52,ORANGE);
      ligneSRSd81(c,T,528,668,[['parallèles',cPa,JA],['ou',cOu],[`perpendiculaires${NBSP}?`,cPe,JA]],66,{maxW:1000}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneSRSd81(c,T,528,120,[['perpendiculaires',q,OK]],104);
      piegeTA(c,T,'B',110,350,['ils se croisent'],LB,rTr,rPas+.3,{taille:84,r:44,maxW:820});
      piegeTA(c,T,'C',110,560,['l’équerre rentre'],LC,rNa,rEq+.3,{taille:84,r:44,maxW:820}); }
    else if(T>=r){ /* autour du croisement : quatre angles droits */
      const FY=405, FL=320; ardoise(c); feuilleSd81(c,FX,FY,FL,{lu:lu(T,rCr)});
      [[1,-1],[-1,-1],[-1,1],[1,1]].forEach(([a,b],i)=>{ const t=rQ+i*.22; if(T>=t) codeFA(c,[FX,FY],[FX+a,FY],[FX,FY+b],{t:46,lw:6,u:lu(T,t,.4)}); });
      if(T>=rCr){ c.fillStyle='#e03131'; c.beginPath(); c.arc(FX,FY,9,0,7); c.fill(); }
      et(c,T,rPa,'4 angles pareils',528,190,58,ORANGE); et(c,T,rPe,'perpendiculaires',528,640,58,VERT,1);
      bandeauSRSd81(c,T,[['4',rQ2],['angles',rAn2],['droits',rDr]],96); }
    else { /* la question : la feuille dépliée, deux plis qui se croisent */
      ardoise(c);
      feuilleSd81(c,FX,FY,FL,{u:lu(T,qDe,.8),lu:T>=qPl&&T<qCr+1.5?lu(T,qPl):0});
      if(T>=qCr){ const z=Math.min(1.1,zoom(T,qCr,.4)); c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(FX,FY,26*z,0,7); c.fill(); }
      margoSd81(c,150,700,1);
      grueOSd81(c,950,700,.85,{sens:-1,T});
      bandeauSRSd81(c,T,[['deux',qDx],['plis',qPl],[`:${NBSP}?`,qCr]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Mes deux plis se croisent.',mq('Mes'),qDx,qPl,mq('se'),qCr),ph(`Comment sont-ils${NBSP}?`,mq('Comment'),mq('sont-ils'))],pause:pauseQ,
    choix:[['Perpendiculaires','perpendiculaires'],['Parallèles','parallèles'],['Ni l’un ni l’autre','ni']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`Perpendiculaires${NBSP}!`,rPe)],suite:[] };
  poserMiniature(outils,q+4,`Comment sont<br>les plis${NBSP}?`);
  return { clips,FIN,titre:"La grue en papier",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
