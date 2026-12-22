/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — SHORT 70 : « Les cochons d'Inde » (micro perimetre_comprendre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-perimetre-short.json.
   Enclos rectangle 6 m sur 2 m : combien de mètres de barrière ? A 12 m, B 8 m, C 16 m → C (6 + 2 + 6 + 2 = 16). Commentaire : 5 m sur 3 m, le tour ?
   Ceinture blanche. Rectangles à l'échelle. Dessins propres à l'épisode (suffixe Sd70).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd70(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd70(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un COCHON D'INDE ébouriffé, de profil : (x, yBas), w (largeur ≈ 1,9 w, hauteur ≈ 0,95 w) ; sens = 1 regarde à droite ; robe = [fond, tache] ; mache = phase de mâchonnement (null : rien dans la bouche) */
function cobayeSd70(c,x,yBas,w,{sens=1,z=1,robe=['#c8763a','#f8f9fa'],mache=null}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*w/100; c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round'; const [F,Tc]=robe, S='#5c2d12';
  c.fillStyle='#f4a3a8'; for(const px of [-40,-12,30,52]){ c.beginPath(); c.ellipse(px,-4,10,5,0,0,7); c.fill(); }
  c.fillStyle=F; c.strokeStyle=S; c.lineWidth=2.5; c.beginPath(); c.ellipse(-6,-42,64,38,0,0,7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.ellipse(-6,-42,63,37,0,0,7); c.clip(); c.fillStyle=Tc; c.beginPath(); c.ellipse(-34,-30,34,34,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(4,-74,20,14,0,0,7); c.fill(); c.restore();
  for(const [rx,ry,cl] of [[-40,-62,Tc],[-6,-70,F],[22,-62,F]]){ c.fillStyle=cl; c.strokeStyle=S; c.lineWidth=2; c.beginPath(); c.arc(rx,ry,15,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(rx,ry,7,.5,5.6); c.stroke(); }
  c.fillStyle=F; c.beginPath(); c.ellipse(52,-44,32,29,.15,0,7); c.fill(); c.stroke(); c.fillStyle=Tc; c.beginPath(); c.ellipse(70,-36,14,12,0,0,7); c.fill();
  c.fillStyle='#d9a37a'; c.strokeStyle=S; c.beginPath(); c.ellipse(38,-72,11,8,-.5,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(60,-54,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(62,-56,1.8,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.ellipse(82,-40,4,3,0,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=1.3; for(const d of [-4,0,4]){ c.beginPath(); c.moveTo(78,-37); c.lineTo(100,-40+d*1.6); c.stroke(); }
  if(mache!=null){ c.save(); c.translate(84,-26); c.rotate(.4+.12*Math.sin(mache)); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=2; c.beginPath(); c.ellipse(20,0,24,10,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-2,0); c.lineTo(42,0); c.stroke(); c.restore(); }
  c.restore(); }
/* Le JARDIN : ciel, haie, pelouse, fleurs */
function jardinSd70(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,360); c.fillStyle='#ffe066'; c.beginPath(); c.arc(1000,80,40,0,7); c.fill();
  c.fillStyle='#fff'; const nx=220+(T*10)%80; c.beginPath(); c.ellipse(nx,90,70,26,0,0,7); c.ellipse(nx+40,74,40,24,0,0,7); c.fill();
  c.fillStyle='#2f9e44'; for(let a=-40;a<1120;a+=70){ c.beginPath(); c.arc(a,300,58,Math.PI,0); c.fill(); } c.fillRect(-50,300,1160,40);
  c.fillStyle='#8ce99a'; c.fillRect(-50,330,1160,450); c.fillStyle='#69db7c'; for(let i=0;i<7;i++) c.fillRect(-50+i*170,330,85,450);
  for(let i=0;i<9;i++){ const fx=(i*131)%1060, fy=360+(i*47)%60; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.moveTo(fx,fy+22); c.lineTo(fx,fy); c.stroke(); c.fillStyle=['#f06595','#fcc419','#fff'][i%3]; for(let p=0;p<5;p++){ c.beginPath(); c.arc(fx+Math.cos(p*1.26)*7,fy+Math.sin(p*1.26)*7,6,0,7); c.fill(); } c.fillStyle='#e67700'; c.beginPath(); c.arc(fx,fy,4,0,7); c.fill(); } }
/* Une petite BARRIÈRE grillagée, de face : de x0 à x1, posée en yBas, hauteur h */
function grillageSd70(c,x0,x1,yBas,h){ if(x1<=x0) return; c.save(); c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.beginPath(); for(let a=x0;a<=x1;a+=18){ c.moveTo(a,yBas); c.lineTo(Math.min(x1,a+h*.5),yBas-h); c.moveTo(Math.min(x1,a+18),yBas); c.lineTo(Math.max(x0,a+18-h*.5),yBas-h); } c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,yBas-h); c.lineTo(x1,yBas-h); c.moveTo(x0,yBas); c.lineTo(x1,yBas); c.stroke();
  c.fillStyle='#8a4b2a'; for(let a=x0;a<=x1+1;a+=90) c.fillRect(a-4,yBas-h-8,8,h+12); c.restore(); }
/* l'HERBE d'un rectangle vu d'en haut */
function preSd70(c,x0,y0,x1,y1){ c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.fillStyle='#40c057'; c.fill(); c.clip(); c.fillStyle='#37b24d'; for(let a=x0;a<x1;a+=60) c.fillRect(a,y0,30,y1-y0); c.restore(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y0,x1-x0,y1-y0); }
function surTourSd70(pts,d){ for(let i=0;i<pts.length;i++){ const a=pts[i],b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(d<=l||i===pts.length-1){ const u=Math.min(1,Math.max(0,d/l)); return {x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u}; } d-=l; } }
function longTourSd70(pts){ let L=0; pts.forEach((a,i)=>{ const b=pts[(i+1)%pts.length]; L+=Math.hypot(b[0]-a[0],b[1]-a[1]); }); return L; }
function traitSd70(c,pts,d,coul,lw){ if(d<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); let r=d;
  for(let i=0;i<pts.length;i++){ const a=pts[i],b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(r>=l-.01){ if(i===pts.length-1) c.closePath(); else c.lineTo(b[0],b[1]); r-=l; } else { c.lineTo(a[0]+(b[0]-a[0])*r/l,a[1]+(b[1]-a[1])*r/l); break; } } c.stroke(); c.restore(); }
function piquetSd70(c,x,y,r,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z); c.scale(k,k); c.fillStyle='#8a4b2a'; c.strokeStyle='#4a2511'; c.lineWidth=2; c.beginPath(); c.roundRect(-r*.55,-r*1.6,r*1.1,r*1.9,3); c.fill(); c.stroke(); c.fillStyle='#c0792f'; c.beginPath(); c.moveTo(-r*.55,-r*1.6); c.lineTo(0,-r*2.2); c.lineTo(r*.55,-r*1.6); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['perimetre']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.295, '01-question':16.825, '01b-reponse':14.15, '02-commentaire':6.715, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['perimetre'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Mes')-.08, tCo=m0('cochons'), tEn=m0('enclos'), tAc=m0('acheter'), tBa=m0('barrière');
  const qRe=mq('rectangle'), q6=mq('six'), q2=mq('deux'), qCo=mq('Combien');
  const rTo=mr('tour'), r6=mr('six'), rP=mr('plus'), r2=mr('deux'), rP2=mr('plus',2), r6b=mr('six',2), rP3=mr('plus',3), r2b=mr('deux',2), r16=mr('seize'), LA=lettreT('01b-reponse','A'), rCa=mr('calcule'), rDe=mr('dedans'), LB=lettreT('01b-reponse','B'), rFa=mr('fait'), rCt=mr('côtés'), rEc=mr('s\'échapper');
  const c5=mc('cinq'), c3=mc('trois');
  /* l'enclos 6 m × 2 m (u = 126) ; dans la réponse, la barrière fait le tour depuis le coin en haut à gauche */
  const QR=[[110,230],[866,230],[866,482],[110,482]], RR=[[110,190],[866,190],[866,442],[110,442]], LR=longTourSd70(RR);
  const RT=[rTo,r6+.4,r2+.4,r6b+.4,r2b+.4], RD=[0,756,1008,1764,2016];
  const dR=T=>{ if(T<=RT[0]) return 0; for(let i=0;i<4;i++) if(T<RT[i+1]) return RD[i]+(RD[i+1]-RD[i])*(T-RT[i])/(RT[i+1]-RT[i]); return LR; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le jardin, les deux cochons d'Inde, Ti Margo déroule la barrière */
      jardinSd70(c,T); cobayeSd70(c,520,600,150,{sens:1,mache:T*9}); cobayeSd70(c,900,610,140,{sens:-1,robe:['#f8f9fa','#a0522d'],mache:T*8+1.5});
      const L=Math.max(.07,Math.min(1,Math.max(0,(T-tAc+.6)/2.2))*.95); grillageSd70(c,262,262+L*760,708,80);
      margoSd70(c,150,700,1,{coiffe:'chapeau'}); const xr=262+L*760+24; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(xr-24,622,48,86,10); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=2; for(let yy=636;yy<704;yy+=12){ c.beginPath(); c.moveTo(xr-22,yy); c.lineTo(xr+22,yy); c.stroke(); } c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(xr,622,24,9,0,0,7); c.fill(); c.stroke();
      if(T<tBa) et(c,T,tCo,'mes cochons d’Inde',600,110,62,ROSE); else et(c,T,tBa,'la barrière qui fait le tour',528,110,58,ORANGE);
      et(c,T,tEn,'un enclos',710,215,58,BLEU); }
    else if(T>=com){ /* à toi : 5 m sur 3 m */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      preSd70(c,278,170,778,470); et(c,T,c5,'5 m',528,522,62,J); et(c,T,c3,'3 m',868,320,62,J);
      ligneTA(c,T,528,636,[['le tour',tReponds,ORANGE],[':',tReponds],['?',tReponds,J]],92,{maxW:940}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); bandeauSd70(c,T,[['6',q],['+',q,J],['2',q],['+',q,J],['6',q],['+',q,J],['2',q],['=',q],[`16${NBSP}m`,q,OK]],88);
      preSd70(c,288,190,768,350); if(T>=rDe&&T<LB){ c.save(); c.globalAlpha=.6; c.fillStyle='#b2f2bb'; c.fillRect(291,193,474,154); c.restore(); ecrire(c,'le dedans',528,270,56,'#2b8a3e'); }
      if(T<rDe||T>=LB){ c.save(); c.strokeStyle='#ff922b'; c.lineWidth=10; c.strokeRect(288,190,480,160); c.restore(); }
      piegeTA(c,T,'A',120,450,['6 × 2 : le dedans'],LA,rCa,rDe+.3,{taille:84,r:44,maxW:820}); piegeTA(c,T,'B',120,610,['deux côtés','seulement'],LB,rFa,rCt+.3,{taille:84,r:44,maxW:820}); }
    else if(T>=r-.1){ /* la barrière fait le tour : 6 + 2 + 6 + 2 = 16 m */
      ardoise(c); bandeauSd70(c,T,[['6',r6],['+',rP,J],['2',r2],['+',rP2,J],['6',r6b],['+',rP3,J],['2',r2b],['=',r16-.05],[`16${NBSP}m`,r16,OK]],88);
      preSd70(c,110,190,866,442); cobayeSd70(c,330,410,110,{sens:1}); cobayeSd70(c,640,416,104,{sens:-1,robe:['#f8f9fa','#a0522d']});
      const d=dR(T); traitSd70(c,RR,d,'#ff922b',12); for(let i=0;i<24;i++){ const dd=i*LR/24; if(dd<=d+1){ const p=surTourSd70(RR,dd); piquetSd70(c,p.x,p.y,13); } }
      et(c,T,r6,'6 m',488,500,62,J); if(T>=r2) et(c,T,r2,'2 m',950,316,62,J);
      et(c,T,r16,`16${NBSP}m de barrière`,528,625,70,VERT,1); }
    else { /* l'enclos : un rectangle de 6 m sur 2 m */
      ardoise(c); preSd70(c,110,210,866,462); cobayeSd70(c,330,430,110,{sens:1}); cobayeSd70(c,640,436,104,{sens:-1,robe:['#f8f9fa','#a0522d']});
      et(c,T,q6,'6 m',528,520,62,J); et(c,T,q2,'2 m',950,336,62,J);
      if(T<qCo) bandeauSd70(c,T,[['un',qRe],['rectangle',qRe]],88); else bandeauSd70(c,T,[['la barrière',qCo],[':',qCo],['?',qCo,J]],88);
      margoSd70(c,160,712,.7,{coiffe:'chapeau'}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Combien de mètres de barrière${NBSP}?`,qCo,mq('de',2),mq('mètres',3),mq('de',3),mq('barrière'))],pause:pauseQ,
    choix:[[`12${NBSP}m`,'douze'],[`8${NBSP}m`,'huit'],[`16${NBSP}m`,'seize']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`6 + 2 + 6 + 2 = 16${NBSP}m`,r6,rP,r2,rP2,r6b,rP3,r2b,r16,r16)],suite:[] };
  poserMiniature(outils,q-.3,'Combien de<br>barrière ?',ardoiseMini([[`6${NBSP}m sur 2${NBSP}m`,'#ffd43b'],[`barrière${NBSP}: ?`]],560,310));
  return { clips,FIN,titre:"Les cochons d'Inde",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
