/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 62 : « Le paon » (micro probleme_rediger), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-rediger-reponse-short.json.
   150 plumes, 35 tombées, 150 − 35 = 115 : quelle phrase répond ? A « Il lui reste 115 plumes. » (bonne), B « Il lui reste 115. », C « Il a perdu 35 plumes. » → A. Commentaire : 4 nids de 12 œufs.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Pd62).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd62(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd62(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une PLUME de paon : de (0, 0) vers la droite, longueur L ; œil (ocelle) au bout */
function plumePd62(c,L,{oeil=true,larg=1}={}){ c.strokeStyle='#5c7a29'; c.lineWidth=2; c.beginPath(); c.moveTo(0,0); c.lineTo(L,0); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(L*.62,0,L*.36,7*larg,0,0,7); c.fill(); c.fillStyle='#38d9a9'; c.beginPath(); c.ellipse(L*.66,0,L*.28,3.5*larg,0,0,7); c.fill();
  if(oeil){ c.fillStyle='#fab005'; c.beginPath(); c.ellipse(L*.9,0,15*larg,12*larg,0,0,7); c.fill(); c.fillStyle='#0b7285'; c.beginPath(); c.ellipse(L*.91,0,10*larg,8.5*larg,0,0,7); c.fill(); c.fillStyle='#1b3a6b'; c.beginPath(); c.ellipse(L*.92,0,6*larg,5*larg,0,0,7); c.fill(); } }
/* Le PAON qui fait la roue : (x, yBas) les pattes, k l'échelle (roue de rayon 320 k, centrée 150 k au-dessus des pattes) ; ouvert = 0 à 1 ; manque = plumes ôtées (les dernières) */
function paonPd62(c,x,yBas,k,{ouvert=1,manque=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas-150*k); const s=k*Math.min(1.08,z); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const R=320*ouvert, N=31; c.fillStyle='#0b5d3b'; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R*.96,Math.PI,2*Math.PI); c.closePath(); c.fill();
  for(let i=0;i<N;i++){ if(i>=N-manque) continue; const a=Math.PI+(i+.5)/N*Math.PI; c.save(); c.rotate(a); plumePd62(c,R*.98,{larg:1}); c.restore(); }
  for(let i=0;i<N-1;i++){ const a=Math.PI+(i+1)/N*Math.PI; c.save(); c.rotate(a); c.translate(R*.08,0); plumePd62(c,R*.62,{larg:.75}); c.restore(); }
  c.translate(0,150); c.scale(1.3,1.3); c.translate(0,-150);
  c.fillStyle='#8c5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,40,22,46,sg*.25,0,7); c.fill(); c.stroke(); }
  c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(-12,88); c.lineTo(-16,150); c.moveTo(12,88); c.lineTo(16,150); c.moveTo(-16,150); c.lineTo(-30,152); c.moveTo(16,150); c.lineTo(30,152); c.stroke();
  c.fillStyle='#1864ab'; c.strokeStyle='#0b3d6b'; c.lineWidth=3; c.beginPath(); c.ellipse(0,46,30,50,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-14,20); c.quadraticCurveTo(-16,-40,-4,-74); c.lineTo(14,-72); c.quadraticCurveTo(10,-30,16,20); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(4,-82,17,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(7,-84,8,4,-.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(8,-84,3.2,0,7); c.fill();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(18,-84); c.lineTo(30,-79); c.lineTo(18,-75); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#1864ab'; c.lineWidth=2.5; c.fillStyle='#1c7ed6'; for(const d of [-14,-5,4,13]){ c.beginPath(); c.moveTo(4,-98); c.lineTo(4+d,-122); c.stroke(); c.beginPath(); c.arc(4+d,-124,4.5,0,7); c.fill(); }
  c.restore(); }
/* Une plume tombée, couchée : (x, y), L, angle */
function plumeAuSolPd62(c,x,y,L,a){ c.save(); c.translate(x,y); c.rotate(a); c.translate(-L/2,0); plumePd62(c,L,{larg:.7}); c.restore(); }
/* Le PARC DU CHÂTEAU : ciel, château au loin, pelouse, haies taillées */
function parcPd62(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830);
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.rect(300,250,460,190); c.fill(); c.stroke(); for(const [a,w,h] of [[250,90,280],[810,90,280],[530,110,330]]){ c.beginPath(); c.rect(a-w/2,440-h,w,h); c.fill(); c.stroke(); c.fillStyle='#5c7cfa'; c.beginPath(); c.moveTo(a-w/2-10,440-h); c.lineTo(a,440-h-80); c.lineTo(a+w/2+10,440-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ced4da'; }
  c.fillStyle='#495057'; for(let i=0;i<5;i++){ c.beginPath(); c.roundRect(340+i*86,300,34,54,[17,17,0,0]); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(-50,440,1160,400); c.fillStyle='#69db7c'; for(let i=0;i<6;i++){ c.beginPath(); c.ellipse(80+i*190,470,70,14,0,0,7); c.fill(); }
  c.fillStyle='#2b8a3e'; for(const a of [40,1010]){ c.beginPath(); c.moveTo(a-50,470); c.lineTo(a,300); c.lineTo(a+50,470); c.closePath(); c.fill(); } }
/* Un NID avec n œufs (2 rangées) : (x, yBas), w */
function nidPd62(c,x,yBas,w,n,z=1,tO=0,T=0){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(0,-w*.24,w*.5,w*.13,0,0,7); c.fill();
  for(let j=0;j<n;j++){ const r=2-Math.floor(j/4), i=j%4, ex=(i-1.5)*w*.2, ey=-w*.31-r*w*.17; if(T>=tO+j*.03){ c.fillStyle='#fff4e6'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.ellipse(ex,ey,w*.066,w*.08,0,0,7); c.fill(); c.stroke(); } }
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.52,-w*.22); c.quadraticCurveTo(0,w*.06,w*.52,-w*.22); c.quadraticCurveTo(w*.42,0,0,0); c.quadraticCurveTo(-w*.42,0,-w*.52,-w*.22); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#d9a066'; c.lineWidth=3; for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(-w*.42+i*w*.13,-w*.14); c.lineTo(-w*.34+i*w*.13,-w*.05); c.stroke(); } c.restore(); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille */
function cochePd62(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }

FILMS['rediger-reponse']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.895, '01-question':26.285, '01b-reponse':11.92, '02-commentaire':9.5, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['rediger-reponse'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:38px!important;line-height:1.08;}'; document.head.append(s2); }
  const finTitre=m0('Admire')-.08, tPa=m0('paon'), tEte=m0("l'été"), tTo=m0('tombent'), tRe=m0('repoussent');
  const t150=mq('cent'), tPl=mq('plumes'), t35=mq('Trente-cinq'), t150b=mq('Cent',2), tMo=mq('moins'), t35b=mq('trente-cinq',2), t115=mq('cent',3), tCo=mq('Combien');
  const rNo=mr('nombre'), rMot=mr('mot'), r115=mr('cent'), rPl=mr('plumes'), LB=lettreT('01b-reponse','B'), rOu=mr('oublie'), rQuoi=mr('quoi'), LC=lettreT('01b-reponse','C'), rDit=mr('dit'), rQ=mr('question');
  const c4=mc('quatre'), cNi=mc('nids'), c12=mc('douze'), cCo=mc('Combien'), cEc=mc('Écris');
  /* les plumes tombées : [x, y, longueur, angle] */
  const SOL=[[760,672,120,.15],[850,684,110,-.1],[930,670,118,.3],[810,692,100,-.35],[975,688,96,.05],[710,686,92,-.2]];
  const lunettes=(c,x,yBas,s)=>{ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#212529'; c.strokeStyle='#495057'; c.lineWidth=4; for(const [ex,ey] of [[6,-196],[40,-194]]){ c.beginPath(); c.ellipse(ex,ey,17,13,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(22,-196); c.lineTo(24,-196); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(0,-200,5,3,-.4,0,7); c.ellipse(34,-198,5,3,-.4,0,7); c.fill(); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le parc du château, le paon fait la roue */
      parcPd62(c,T); const ouv=Math.min(1,.55+.45*Math.max(0,(T-finTitre)/1.2)); paonPd62(c,620,700,.95,{ouvert:ouv});
      if(T>=tTo){ for(let i=0;i<4;i++){ const u=Math.min(1,Math.max(0,(T-tTo-i*.25)/1.4)), a=Math.PI*(1.1+i*.12); if(u>0){ const x0=620+Math.cos(a)*270, y0=557+Math.sin(a)*270; plumeAuSolPd62(c,x0+(i*40-60)*u+Math.sin(T*4+i)*10*(1-u),y0+(684-y0)*u,96,.8*(1-u)+.1); } } }
      margoPd62(c,150,700,1,{coiffe:'chapeau'}); if(T>=finTitre+.6) lunettes(c,150,700,1);
      if(T>=finTitre){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<6;i++){ const a=Math.PI*(1.05+i*.18), r=330+10*Math.sin(T*6+i); c.beginPath(); c.moveTo(620+Math.cos(a)*r,557+Math.sin(a)*r); c.lineTo(620+Math.cos(a)*(r+28),557+Math.sin(a)*(r+28)); c.stroke(); } c.restore(); }
      if(T<tEte) et(c,T,tPa,'le paon',528,72,70,BLEU); else if(T<tTo) et(c,T,tEte,'à la fin de l’été',528,72,66,ORANGE); else if(T<tRe) et(c,T,tTo,'ses plumes tombent',528,72,66,ROSE); else et(c,T,tRe,'puis repoussent',528,72,66,VERT); }
    else if(T>=com){ /* à toi : 4 nids de 12 œufs */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,185,[['4',c4],['nids',cNi],['de',c12-.1],['12',c12],['œufs',mc('œufs')]],88,{maxW:940}); ligneTA(c,T,528,290,[[`combien d’œufs${NBSP}?`,cCo,J]],80,{maxW:940});
      et(c,T,cEc,`écris la phrase entière${NBSP}!`,528,395,60,VERT);
      for(let i=0;i<4;i++){ const t=c4+i*.12; if(T>=t) nidPd62(c,528+(i-1.5)*255,650,236,12,zoom(T,t,.25),c12+i*.1,T); } }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,490,110,[['Il lui reste',q],['115',q],['plumes.',q,J]],92,{maxW:800}); cochePd62(c,T,q,975,106,70);
      piegeTA(c,T,'B',130,340,[`115 quoi${NBSP}?`],LB,rOu,rQuoi+.3,{taille:88,r:44,maxW:800}); piegeTA(c,T,'C',130,570,['ce n’est pas','la question'],LC,rDit,rQ+.3,{taille:84,r:44,maxW:800}); }
    else if(T>=r-.1){ /* le bon nombre et le bon mot */
      ardoise(c); ligneTA(c,T,528,90,[[`Combien lui en reste-t-il${NBSP}?`,r,'#adb5bd']],60,{maxW:940}); et(c,T,rNo,'le bon nombre',290,210,60,ORANGE); et(c,T,rMot,'le bon mot',780,210,60,ROSE);
      if(T>=r115) ecrire(c,'115',290,360,150*Math.min(1.08,zoom(T,r115,.4)),B); if(T>=rPl) ecrire(c,'plumes',780,360,130*Math.min(1.08,zoom(T,rPl,.4)),J);
      if(T>=rPl+.2){ ligneTA(c,T,480,560,[['Il lui reste 115',rPl+.2],['plumes.',rPl+.2,J]],84,{maxW:860}); cochePd62(c,T,rPl+.5,990,556,70); } }
    else { /* 150 plumes, 35 tombées */
      parcPd62(c,T); paonPd62(c,528,700,.94,{manque:T>=t35?5:0});
      SOL.forEach(([x,y,L,a],i)=>{ const t=t35+i*.1; if(T>=t){ const u=Math.min(1,(T-t)/.8); plumeAuSolPd62(c,x,y-(1-u)*300,L,a+(1-u)*.8); } });
      if(T<tCo) et(c,T,t150,'150 plumes',190,200,56,BLEU); else et(c,T,tCo,`combien lui en reste-t-il${NBSP}?`,528,200,52,ORANGE);
      et(c,T,t35,'35 tombées',850,612,52,ROSE);
      bandeauPd62(c,T,[['150',t150b],['−',tMo,J],['35',t35b],['=',t115-.05],['115',t115]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien lui en',tCo,mq('lui'),mq('en')),ph(`reste-t-il${NBSP}?`,mq('reste-t-il')),ph(`Quelle phrase répond bien${NBSP}?`,mq('Quelle'),mq('phrase'),mq('répond'),mq('bien'))],pause:pauseQ,
    choix:[['Il lui reste 115 plumes.','il',2],['Il lui reste 115.','il',3],['Il a perdu 35 plumes.','il',4]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`Il lui reste 115${NBSP}plumes.`,rPl,rPl,rPl,rPl)],suite:[] };
  poserMiniature(outils,q-.3,'Quelle<br>phrase ?',ardoiseMini([['150 plumes','#ffd43b'],['35 tombées'],[`il en reste${NBSP}?`]],560,310));
  return { clips,FIN,titre:"Le paon",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
