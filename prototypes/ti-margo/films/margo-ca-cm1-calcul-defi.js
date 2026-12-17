/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — SHORT 38 : « Le paddle » (micro calcul_defi), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-calcul-defi-short.json.
   Plage-bouée 125 m, 3 allers-retours : A 375, B 250, C 750 → C (2 × 125 = 250 ; 3 × 250 = 750). Commentaire : 150 m, 2 allers-retours.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ca38).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoCa38(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauCa38(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Ti Margo en PADDLE : (x, y) le milieu de la planche sur l'eau, s ; gilet orange, pagaie en main ; p = le coup de pagaie (0 à 1) */
function paddleCa38(c,x,y,s,p=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,-10); c.quadraticCurveTo(0,-22,130,-16); c.quadraticCurveTo(168,-18,176,-32); c.quadraticCurveTo(170,10,120,12); c.lineTo(-130,12); c.quadraticCurveTo(-156,8,-150,-10); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(-138,0); c.lineTo(134,0); c.stroke();
  margoCa38(c,-10,-14,1,{maillot:'#f76707'}); c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(-10,-150); c.lineTo(-10,-84); c.stroke(); c.fillStyle='#212529'; c.fillRect(-44,-118,68,7);
  const a=.28-.5*p; c.save(); c.translate(58,-142); c.rotate(a); c.strokeStyle='#8a5a34'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-74); c.lineTo(0,118); c.stroke(); c.lineWidth=11; c.beginPath(); c.moveTo(-13,-76); c.lineTo(13,-76); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.ellipse(0,146,15,34,0,0,7); c.fill(); c.stroke(); c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,11,0,7); c.arc(0,-40,11,0,7); c.fill(); c.restore(); c.restore(); }
/* Une BOUÉE de mer : (x, y) sur l'eau, s */
function boueeCa38(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-34,0); c.lineTo(-16,-74); c.lineTo(16,-74); c.lineTo(34,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-27,-28); c.lineTo(-21,-52); c.lineTo(21,-52); c.lineTo(27,-28); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-86,13,0,7); c.fill(); c.stroke(); c.restore(); }
/* La MER calme, horizon yH ; plage à gauche jusqu'à xP (0 = pas de plage) */
function merCa38(c,T,yH,xP=0){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(905,222,44,0,7); c.fill(); c.fillStyle='#339af0'; c.fillRect(-50,yH,1160,900); c.fillStyle='#1c7ed6'; c.fillRect(-50,yH,1160,12); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<16;i++){ const x=(i*233)%1060+Math.sin(T*.7+i)*10, y=yH+45+(i*61)%(700-yH); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+22,y-10,x+44,y); c.stroke(); }
  if(xP){ c.fillStyle='#ffe8b0'; c.beginPath(); c.moveTo(-50,yH-26); c.quadraticCurveTo(xP*.7,yH-20,xP,yH+70); c.quadraticCurveTo(xP+20,yH+260,xP-60,800); c.lineTo(-50,800); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(xP*.82,yH+12); c.quadraticCurveTo(xP+26,yH+110,xP-4,yH+260); c.stroke(); } }
/* Une FLÈCHE droite, de (x0, y) à (x1, y), u de 0 à 1 */
function flecheCa38(c,x0,x1,y,u,coul,ep=11){ if(u<=0) return; u=Math.min(1,u); const x=x0+(x1-x0)*u, s=Math.sign(x1-x0); c.save(); c.strokeStyle=c.fillStyle=coul; c.lineWidth=ep; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x-s*22,y); c.stroke(); c.beginPath(); c.moveTo(x,y); c.lineTo(x-s*34,y-20); c.lineTo(x-s*34,y+20); c.closePath(); c.fill(); c.restore(); }

FILMS['calcul-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.87, '01-question':16.82, '01b-reponse':15.525, '02-commentaire':9.08, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['calcul-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Je')-.08, tPa=m0('paddle'), tPl=m0('plage'), tBo=m0('bouée'), t125=m0('cent');
  const t3=mq('trois'), tAR=mq('allers-retours'), tComb=mq('Combien');
  const tU=mr('Un'), tAr=mr('aller-retour'), t2=mr('deux'), tF=mr('fois'), t125r=mr('cent'), t250=mr('deux',2), t3r=mr('Trois'), tFb=mr('fois',2), t250b=mr('deux',3), t750=mr('sept'), LA=lettreT('01b-reponse','A'), tOu=mr('oublie'), tRet=mr('retours'), LB=lettreT('01b-reponse','B'), tSeul=mr('seul');
  const tBc=mc('bouée'), t150=mc('cent'), t2c=mc('deux'), tComC=mc('Combien'), pg=T=>.5+.5*Math.sin(T*1.9);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la mer calme */
      merCa38(c,T,400,200); boueeCa38(c,945,455,.72); paddleCa38(c,480,610+Math.sin(T*1.3)*5,1.45,pg(T)); if(T<tPl) et(c,T,tPa,'le paddle',528,72,66,ROSE); else if(T<t125) et(c,T,tPl,T>=tBo?'de la plage à la bouée':'de la plage…',528,72,58,BLEU); else et(c,T,t125,'125 m',528,72,78,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,70,62,ORANGE); c.fillStyle='#339af0'; c.beginPath(); c.roundRect(60,290,936,96,28); c.fill(); c.fillStyle='#ffe8b0'; c.beginPath(); c.roundRect(60,290,130,96,28); c.fill(); paddleCa38(c,300,346,.62,pg(T)); if(T>=tBc) boueeCa38(c,905,352,1.15); if(T>=t150){ flecheCa38(c,470,800,338,(T-t150)/.5,'#fff'); ecrire(c,'150 m',635,236,84*Math.min(1.06,zoom(T,t150,.3)),J); }
      ligneTA(c,T,528,480,[['2',t2c,J],['allers-retours',t2c+.2]],110); ligneTA(c,T,528,620,[['?',tComC,J],['m',tComC+.1]],124); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['3',q],['×',q,J],['250',q],['=',q],['750 m',q,OK]],124,{maxW:930});
      piegeTA(c,T,'A',110,350,['3 × 125 : sans les retours'],LA,tOu,tRet+.3,{taille:72,r:44,maxW:800}); piegeTA(c,T,'B',110,530,['un seul aller-retour'],LB,tSeul,tSeul+.8,{taille:72,r:44,maxW:800}); }
    else if(T>=tU-.1){ /* un aller-retour, puis trois */
      ardoise(c); const tr=T>=t3r-.1; c.save(); c.translate(0,24); for(let i=0;i<3;i++){ const t=i?t3r+i*.35:0, x=tr?198+i*330:528, w=tr?138:330; if(T<t) continue; if(!tr&&i) continue; const k=tr?zoom(T,t,.25):1; c.save(); c.translate(x,0); c.scale(Math.min(1.04,k),1); c.fillStyle='#ffe8b0'; c.beginPath(); c.roundRect(-w-(tr?8:34),150,tr?22:60,120,10); c.fill(); boueeCa38(c,w+(tr?0:30),268,tr?.75:1.1); c.restore(); const a=x-w+(tr?24:46), b=x+w-(tr?38:22); flecheCa38(c,a,b,180,tr?1:(T-tAr)/.6,'#74c0fc'); flecheCa38(c,b,a,242,tr?1:(T-tAr-.7)/.6,'#ffc078'); if(!tr){ if(T>=t125r){ ecrire(c,'125 m',x,120,72,'#74c0fc'); ecrire(c,'125 m',x,310,72,'#ffc078'); } } else ecrire(c,'250 m',x,120,62,B); } c.restore();
      ligneTA(c,T,528,462,[['2',t2],['×',tF,J],['125',t125r],['=',t250-.05],['250',t250]],124); ligneTA(c,T,528,616,[['3',t3r],['×',tFb,J],['250',t250b],['=',t750-.05],['750 m',t750,OK]],124,{maxW:930}); if(T<t3r) et(c,T,tAr,'un aller-retour',528,46,52,BLEU); else et(c,T,t3r,'3 allers-retours',528,46,48,BLEU); }
    else { /* la plage, la bouée, 125 m, des flèches dans les deux sens */
      merCa38(c,T,330,190); boueeCa38(c,940,420,1); const g=T>=tAR, pr=T<tAR?.28:.5+.5*Math.sin((T-tAR)*.45-.5); paddleCa38(c,330+pr*330,674,.78,pg(T));
      flecheCa38(c,235,870,400,g?(T-tAR)/.7:0,'#fff',13); flecheCa38(c,870,235,446,g?(T-tAR-.7)/.7:0,'#ffd43b',13); et(c,T,q+.2,'125 m',552,g?316:400,62,BLEU);
      bandeauCa38(c,T,[['3',t3,J],['allers-retours',tAR],['=',tComb],['? m',tComb+.1,J]],80); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien de mètres',tComb),ph(`en tout${NBSP}?`,mq('en'),mq('tout'))],pause:pauseQ,
    choix:[['375','trois',2],['250','deux'],['750','sept']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`750${NBSP}mètres`,t750)],suite:[] };
  poserMiniature(outils,q-.3,'3 allers-<br>retours ?',ardoiseMini([['1 aller :','#ffd43b'],['125 m'],['en tout : ?']],560,310));
  return { clips,FIN,titre:"Le paddle",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
