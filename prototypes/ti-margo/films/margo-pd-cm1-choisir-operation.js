/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 59 : « Les otaries » (micro probleme_choisir_operation), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-choisir-operation-short.json.
   Ce matin 27 otaries, maintenant 63 : combien sont arrivées ? A 63 + 27, B 63 − 27, C 63 ÷ 27 → B (27 + ? = 63 ; 63 − 27 = 36). Commentaire : 5 rochers, 8 otaries sur chacun.
   Ceinture blanche. Schéma en barres à l'échelle. Dessins propres à l'épisode (suffixe Pd59).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd59(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd59(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une OTARIE assise, de profil : (x, yBas), h la hauteur ; sens = 1 regarde à droite ; ballon = angle du ballon tenu sur le nez (null : pas de ballon) */
function otariePd59(c,x,yBas,h,{sens=1,z=1,ballon=null,coul='#8a5a3c',tete=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round'; const SB='#4a2e1c';
  c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2.5;
  c.beginPath(); c.moveTo(-58,-4); c.lineTo(-84,-12); c.lineTo(-80,2); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-22,-26,42,24,-.55,0,7); c.fill(); c.stroke();
  c.save(); c.translate(0,0); c.rotate(tete); c.lineWidth=26; c.strokeStyle=coul; c.beginPath(); c.moveTo(-6,-42); c.lineTo(14,-74); c.stroke(); c.restore();
  c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2.5; c.save(); c.rotate(tete); c.beginPath(); c.ellipse(18,-82,16,13,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(33,-79,11,7,.1,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(43,-80,3.5,3,0,0,7); c.fill(); c.beginPath(); c.arc(22,-86,3.2,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(23,-87,1.1,0,7); c.fill();
  c.strokeStyle='#f1e3c8'; c.lineWidth=1.5; for(const d of [-3,1,5]){ c.beginPath(); c.moveTo(36,-76+d*.6); c.lineTo(50,-73+d*1.4); c.stroke(); }
  c.fillStyle=SB; c.beginPath(); c.ellipse(10,-88,2.5,4,-.4,0,7); c.fill();
  if(ballon!=null){ const bx=42, by=-97, r=14; for(let i=0;i<4;i++){ c.fillStyle=['#e03131','#fcc419','#1c7ed6','#f8f9fa'][i]; c.beginPath(); c.moveTo(bx,by); c.arc(bx,by,r,ballon+i*Math.PI/2,ballon+(i+1)*Math.PI/2); c.closePath(); c.fill(); } c.strokeStyle='#343a40'; c.lineWidth=2; c.beginPath(); c.arc(bx,by,r,0,7); c.stroke(); }
  c.restore();
  c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2.5; c.beginPath(); c.ellipse(14,-10,18,6,.55,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Une OTARIE couchée au soleil : (x, yBas), w ; sens = 1 tête à droite ; dort = yeux fermés */
function otarieCoucheePd59(c,x,yBas,w,{sens=1,dort=true,coul='#9c6644',z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*w/100; c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round'; const SB='#4a2e1c'; c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2.5;
  c.beginPath(); c.moveTo(-44,-6); c.lineTo(-58,-16); c.lineTo(-56,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-4,-12,44,13,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(38,-15,12,10,-.1,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(49,-12,8,5,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(56,-13,2.5,2,0,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=2;
  if(dort){ c.beginPath(); c.arc(40,-19,3,.1*Math.PI,.9*Math.PI); c.stroke(); } else { c.fillStyle='#212529'; c.beginPath(); c.arc(40,-19,2.6,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2.5; c.beginPath(); c.ellipse(16,-2,13,4.5,.3,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une TÊTE d'otarie, de face (pour compter) : (x, y) le centre, r */
function teteOtariePd59(c,x,y,r,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z)*r/20; c.scale(k,k); c.strokeStyle='#4a2e1c'; c.lineWidth=2; c.fillStyle='#8a5a3c'; c.beginPath(); c.arc(0,0,20,0,7); c.fill(); c.stroke();
  c.fillStyle='#b08968'; c.beginPath(); c.ellipse(0,8,11,8,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,4,4,3,0,0,7); c.fill(); c.beginPath(); c.arc(-8,-5,3,0,7); c.arc(8,-5,3,0,7); c.fill(); c.restore(); }
/* Un ROCHER plat : (x, yBas), w, h */
function rocherPd59(c,x,yBas,w,h,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-w/2,0); c.bezierCurveTo(-w*.52,-h*.7,-w*.3,-h,-w*.05,-h); c.lineTo(w*.2,-h*.96); c.bezierCurveTo(w*.44,-h*.9,w*.52,-h*.4,w/2,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.14)'; c.beginPath(); c.ellipse(-w*.1,-h*.8,w*.26,h*.12,0,0,7); c.fill(); c.restore(); }
/* La PLAGE DE ROCHERS : ciel, soleil, mer, rochers ; yM = le haut de la mer, yS = le rivage */
function plagePd59(c,T,yM=150,yS=440){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,yM+60); c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,80,48,0,7); c.fill(); c.strokeStyle='rgba(255,224,102,.6)'; c.lineWidth=5; for(let i=0;i<10;i++){ const a=i*Math.PI/5+T*.3; c.beginPath(); c.moveTo(930+Math.cos(a)*60,80+Math.sin(a)*60); c.lineTo(930+Math.cos(a)*80,80+Math.sin(a)*80); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.fillRect(-50,yM,1160,yS-yM+20); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<10;i++){ const x=((i*241+T*18)%1180)-60, y=yM+24+(i*53)%Math.max(30,yS-yM-50); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-9,x+40,y); c.stroke(); }
  c.fillStyle='#f1e3c8'; c.beginPath(); c.moveTo(-50,yS); c.quadraticCurveTo(500,yS-30,1110,yS+10); c.lineTo(1110,800); c.lineTo(-50,800); c.closePath(); c.fill(); }
/* Une BARRE du schéma : de x0 à x1 (u = la part tracée), en haut y, hauteur h ; txt au centre à tTxt ; vide = contour pointillé seul */
function barrePd59(c,T,x0,x1,y,h,coul,{txt='',tTxt=0,u=1,vide=false,coulTxt='#f8f9fa',taille=null}={}){ if(u<=0) return; const xu=x0+(x1-x0)*Math.min(1,u); c.save(); c.lineWidth=4;
  if(vide){ c.setLineDash([16,10]); c.strokeStyle=coul; c.beginPath(); c.roundRect(x0,y,xu-x0,h,10); c.stroke(); c.setLineDash([]); }
  else { c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.beginPath(); c.roundRect(x0,y,xu-x0,h,10); c.fill(); c.stroke(); }
  if(txt&&u>=1&&T>=tTxt) ecrire(c,txt,(x0+x1)/2,y+h/2+2,(taille||h*.6)*Math.min(1.08,zoom(T,tTxt,.35)),coulTxt);
  c.restore(); }

FILMS['choisir-operation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.67, '01-question':24.325, '01b-reponse':14.71, '02-commentaire':8.735, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['choisir-operation'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Sur')-.08, tOt=m0('otaries'), tTi=m0('Tiens'), tAr=m0('arrive');
  const t27=mq('vingt-sept'), tMa=mq('Maintenant'), t63=mq('soixante-trois'), tCo=mq('Combien'), tQu=mq('Quel');
  const rCh=mr('cherche'), rMa=mr('manque'), r27=mr('vingt-sept'), r63=mr('soixante-trois'), r36=mr('trente-six'), rOt=mr('otaries'), LA=lettreT('01b-reponse','A'), rAj=mr('ajoute'), rPl=mr('plage'), LC=lettreT('01b-reponse','C'), rDi=mr('divise'), rPa=mr('partage');
  const c5=mc('cinq'), cRo=mc('rochers'), c8=mc('huit'), cOt=mc('otaries'), cCh=mc('chacun'), cQu=mc('Quel');
  /* les otaries de la question : deux TROUPEAUX serrés (non comptables), au fond puis devant ; les arrivées sortent de l'eau à tMa */
  const MATIN=[[110,600,92,1],[190,598,90,1],[270,602,92,-1],[350,598,88,1],[425,600,90,-1],[150,656,112,1],[250,660,110,-1],[345,656,112,1]];
  const ARR=[[690,600,90,-1],[760,598,88,1],[830,602,92,-1],[900,598,88,-1],[720,656,110,-1],[810,660,112,-1],[890,656,108,1]];
  /* Ti Margo applaudit : un second bras, les deux mains se rejoignent devant elle */
  const applaudit=(c,x,yB,ouv)=>{ c.save(); c.translate(x,yB); c.lineCap='round'; c.strokeStyle='#7cc242'; c.lineWidth=13; c.beginPath(); c.moveTo(-2,-118); c.lineTo(62,-112-ouv); c.stroke();
    c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(70,-103,10,0,7); c.fill(); c.fillStyle='#7cc242'; c.beginPath(); c.arc(68,-114-ouv,10,0,7); c.fill(); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la plage de rochers */
      plagePd59(c,T); rocherPd59(c,640,690,700,190); rocherPd59(c,170,720,420,120);
      otarieCoucheePd59(c,430,514,260,{sens:-1}); otarieCoucheePd59(c,850,522,250,{sens:1,dort:false});
      otariePd59(c,630,522,230,{sens:1,ballon:T*6,tete:.04*Math.sin(T*3)});
      if(T>=tTi-.3){ for(let i=0;i<2;i++){ const u=Math.min(1,(T-tTi+.3-i*.5)/1.6); if(u>0){ const x=1150+i*60-u*300, y=250+i*80; c.fillStyle='#1c7ed6'; teteOtariePd59(c,x,y,24); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-32,y+20); c.quadraticCurveTo(x,y+30,x+32,y+20); c.stroke(); } } }
      const ap=T>=finTitre, cl=ap&&Math.sin(T*16)>0; margoPd59(c,150,690,1,{coiffe:'chapeau',guidon:ap}); if(ap) applaudit(c,150,690,cl?0:16);
      if(cl){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.lineCap='round'; for(const [a,b] of [[-.5,1],[0,1.2],[.5,1]]){ c.beginPath(); c.moveTo(150+74+Math.cos(a)*30,690-110+Math.sin(a)*30*b-40); c.lineTo(150+74+Math.cos(a)*50,690-110+Math.sin(a)*50*b-40); c.stroke(); } c.restore(); }
      if(T<tTi) et(c,T,tOt,'les otaries',470,150,70,ROSE); else et(c,T,tAr,`il en arrive encore${NBSP}!`,470,150,66,BLEU); }
    else if(T>=com){ /* à toi : 5 rochers, 8 otaries sur chacun */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,180,[['5',c5],['rochers',cRo]],88,{maxW:940}); ligneTA(c,T,528,280,[['8',c8],['otaries sur chacun',cOt]],84,{maxW:940});
      ligneTA(c,T,528,375,[[`quel calcul${NBSP}?`,cQu,J]],80,{maxW:940});
      for(let i=0;i<5;i++){ const t=c5+i*.1, x=528+(i-2)*205; if(T>=t){ rocherPd59(c,x,702,180,112,zoom(T,t,.25)); if(T>=c8){ const tt=c8+i*.08; otariePd59(c,x+14,602,112,{sens:1,z:zoom(T,tt,.25),tete:.03*Math.sin(T*2+i)}); if(T>=tt+.15) ecrire(c,`×${NBSP}8`,x,458,50*Math.min(1.08,zoom(T,tt+.15,.3)),J); } } } }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['63',q],['−',q,J],['27',q],['=',q],['36',q,OK]],120);
      piegeTA(c,T,'A',130,340,['plus que toutes',`les otaries${NBSP}!`],LA,rAj,rPl+.3,{taille:84,r:44,maxW:800}); piegeTA(c,T,'C',130,580,['aucun partage'],LC,rDi,rPa+.3,{taille:88,r:44,maxW:800}); }
    else if(T>=r-.1){ /* 27 + ? = 63, puis 63 − 27 = 36 */
      ardoise(c); const u=14.2, x0=80;
      if(T<r36) bandeauPd59(c,T,[['27',r27],['+',r27,J],['?',r27,J],['=',r63],['63',r63]],96); else bandeauPd59(c,T,[['63',r36],['−',r36,J],['27',r36],['=',r36],['36',r36,OK]],96);
      barrePd59(c,T,x0,x0+63*u,200,92,T>=r63?'#2b8a3e':'#adb5bd',{vide:T<r63,txt:'63',tTxt:r63});
      if(T>=r27) barrePd59(c,T,x0,x0+27*u,312,92,'#1c7ed6',{txt:'27',tTxt:r27});
      if(T>=rMa) barrePd59(c,T,x0+27*u+8,x0+63*u,312,92,T>=r36?'#2b8a3e':J,{vide:T<r36,txt:T>=r36?'36':'?',tTxt:T>=r36?r36:rMa,coulTxt:T>=r36?'#f8f9fa':J,taille:62});
      otariePd59(c,250,640,150,{sens:1,z:zoom(T,r,.3)});
      if(T<r36) et(c,T,rMa,'ce qui manque',680,520,70,ORANGE); else et(c,T,r36,'36 otaries',680,520,74,VERT,1); }
    else { /* ce matin 27, maintenant 63 */
      plagePd59(c,T,150,470); rocherPd59(c,528,725,1000,230);
      MATIN.forEach(([x,y,h,s],i)=>{ const t=t27+i*.06; if(T>=t) otariePd59(c,x,y,h,{sens:s,z:zoom(T,t,.25),tete:.03*Math.sin(T*2+i)}); });
      ARR.forEach(([x,y,h,s],i)=>{ const t=tMa+i*.15, u=Math.min(1,Math.max(0,(T-t)/.9)); if(T>=t) otariePd59(c,x+(1-u)*60,y-(1-u)*170,h,{sens:s,tete:.03*Math.sin(T*2+i)}); });
      et(c,T,t27,`ce matin${NBSP}: 27`,250,215,54,BLEU); et(c,T,t63,`maintenant${NBSP}: 63`,790,215,54,VERT);
      if(T>=tCo){ c.save(); c.setLineDash([16,12]); c.strokeStyle=J; c.lineWidth=6; c.beginPath(); c.ellipse(790,592,230,122,0,0,7); c.stroke(); c.restore(); ecrire(c,'?',790,410,120*Math.min(1.08,zoom(T,tCo,.35)),J); }
      if(T>=tCo) bandeauPd59(c,T,[['combien',tCo],['sont',tCo+.3],[`arrivées${NBSP}?`,tCo+.6]],80); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Combien sont arrivées${NBSP}?`,tCo,mq('sont'),mq('arrivées')),ph(`Quel calcul${NBSP}?`,tQu,mq('calcul'))],pause:pauseQ,
    choix:[['63 + 27','soixante-trois',2],['63 − 27','soixante-trois',3],['63 ÷ 27','soixante-trois',4]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph(`36${NBSP}otaries`,r36)],suite:[] };
  poserMiniature(outils,q-.3,'Quel<br>calcul ?',ardoiseMini([['ce matin : 27','#ffd43b'],[`maintenant${NBSP}: 63`],[`arrivées${NBSP}: ?`]],560,310));
  return { clips,FIN,titre:"Les otaries",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
