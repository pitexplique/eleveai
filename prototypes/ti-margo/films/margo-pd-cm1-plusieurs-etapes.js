/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — SHORT 61 : « Le roller derby » (micro probleme_plusieurs_etapes), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-plusieurs-etapes-short.json.
   Déjà 15 points, 3 passages à 4 points : A 12, B 57, C 27 → C (1. 3 × 4 = 12 ; 2. 15 + 12 = 27). Commentaire : déjà 20 points, 5 passages à 3 points.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Pd61). Ti Margo en patins, casque à étoile ; les 4 adversaires du peloton = les 4 points d'un passage.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd61(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoPd61(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauPd61(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function bustePd61(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSPd61=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXPd61=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVPd61=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : minePd61(i) */
const minePd61=i=>({haut:HAUTSPd61[(i*3)%7],peau:PEAUXPd61[(i*2)%5],cheveux:CHEVPd61[(i*4+1)%5]});
/* Une JOUEUSE de roller derby, de face : maillot (couleur, numéro), casque, coudières et genouillères, patins à 4 roues ; (x, yBas) le sol, s (hauteur ≈ 560 × s) ; ph = la phase du balancement */
function joueusePd61(c,x,yBas,s,T,{maillot='#f06595',num='7',peau='#c68642',cheveux='#3b2314',ph=0}={}){ const b=Math.sin(T*4+ph);
  persoPd61(c,x,yBas-18*s,s,{haut:maillot,bas:'#212529',bottes:'#f8f9fa',peau,cheveux,coupe:'long',brasG:[[-96,-300+b*16],[-70,-236+b*30]],brasD:[[96,-300-b*16],[70,-236-b*30]]});
  c.save(); c.translate(x,yBas-18*s); c.scale(s,s);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-474,50,64,0,Math.PI,Math.PI*2); c.closePath(); c.fill(); c.stroke(); c.fillStyle=maillot; c.beginPath(); c.roundRect(-9,-536,18,60,4); c.fill(); c.fillStyle='#212529'; c.fillRect(-52,-480,104,8);
  ecrire(c,num,0,-300,70,'#fff');
  c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*26-24,-124,48,40,12); c.fill(); c.stroke(); }
  for(const sg of [-1,1]){ const fx=sg*30; c.fillStyle='#adb5bd'; c.fillRect(fx-30,0,60,7); c.fillStyle='#ffd43b'; c.strokeStyle='#495057'; c.lineWidth=3; for(const d of [-18,18]){ c.beginPath(); c.arc(fx+d,16,11,0,7); c.fill(); c.stroke(); } }
  c.restore(); }
/* TI MARGO en roller : casque rouge à ÉTOILE jaune, genouillères, patins ; (x, yBas) le sol */
function margoRollerPd61(c,x,yBas,s,{maillot='#4dabf7'}={}){ const y0=yBas-24*s; margoPd61(c,x,y0,s,{coiffe:'casque',maillot});
  c.save(); c.translate(x,y0); c.scale(s,s);
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); for(let i=0;i<10;i++){ const r=i%2?8:19, a=-Math.PI/2+i*Math.PI/5; c.lineTo(24+r*Math.cos(a),-230+r*Math.sin(a)); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*14,-33,12,10,0,0,7); c.fill(); }
  for(const fx of [-2,26]){ c.fillStyle='#adb5bd'; c.fillRect(fx-20,4,40,6); c.fillStyle='#ffd43b'; c.strokeStyle='#495057'; c.lineWidth=2.5; for(const d of [-12,12]){ c.beginPath(); c.arc(fx+d,16,8,0,7); c.fill(); c.stroke(); } }
  c.restore(); }
/* La SALLE de roller derby : gradins, parquet, piste ovale bleue bordée de blanc */
function pistePd61(c,T,{gradins=true}={}){ c.fillStyle='#1b2a41'; c.fillRect(-50,-50,1160,830);
  c.fillStyle='#2f4b6e'; for(let r=0;r<2;r++) c.fillRect(-50,150+r*62,1160,52);
  c.fillStyle='#e9ecef'; c.fillRect(-50,292,1160,48); c.fillStyle='#e03131'; c.fillRect(-50,306,1160,10);
  if(gradins) for(let r=0;r<2;r++) for(let k=0;k<19;k++){ const i=r*19+k; bustePd61(c,20+k*56+(r%2)*28,158+r*62,13,{...minePd61(i)}); }
  c.fillStyle='#c08a4a'; c.fillRect(-50,340,1160,440); c.strokeStyle='rgba(0,0,0,.15)'; c.lineWidth=3; for(let y=360;y<780;y+=34){ c.beginPath(); c.moveTo(-50,y); c.lineTo(1110,y); c.stroke(); }
  c.fillStyle='#4c6ef5'; c.beginPath(); c.ellipse(528,575,680,215,0,0,7); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.stroke();
  c.fillStyle='#c08a4a'; c.beginPath(); c.ellipse(528,575,330,64,0,0,7); c.fill(); c.stroke(); }

FILMS['plusieurs-etapes']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.77, '01-question':18.355, '01b-reponse':12.54, '02-commentaire':6.61, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['plusieurs-etapes'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Je')-.08, tRo=m0('roller'), tPa=m0('patins'), tMa=m0('marquer'), tDo=m0('doubler');
  const qDe=mq('déjà'), q15=mq('quinze'), qPt=mq('points'), q3=mq('trois'), qPa=mq('passages'), q4=mq('quatre');
  const r3=mr('Trois'), rF=mr('fois'), r4=mr('quatre'), r12=mr('douze'), r15=mr('Quinze'), rP=mr('plus'), r12b=mr('douze',2), r27=mr('vingt-sept'), rPt=mr('points'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), rOu=mr('oublie'), rDe=mr('début'), rAj=mr('ajoute'), rMu=mr('multiplier');
  const cDe=mc('déjà'), c20=mc('vingt'), cPt=mc('points'), c5=mc('cinq'), cPa=mc('passages'), cA=mc('à',2), c3=mc('trois'), cPt2=mc('points',2);
  const ROSE2='#f06595', TEAL='#20c997', ORC='#ffa94d';
  const ADV=[{num:'3',ph:0},{num:'8',ph:1.3,peau:'#8d5524',cheveux:'#1a1008'},{num:'12',ph:2.4,peau:'#f1c27d',cheveux:'#b5651d'},{num:'21',ph:3.6,peau:'#e0ac69'}];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la piste de roller derby */
      pistePd61(c,T); const u=Math.max(0,Math.min(1,(T-finTitre)/(q-1.6-finTitre)));
      joueusePd61(c,170+18*Math.sin(T*.9),548,.46,T,{maillot:ROSE2,num:'3',ph:0}); joueusePd61(c,880+18*Math.sin(T*.9+2),552,.46,T,{maillot:TEAL,num:'9',ph:2,peau:'#8d5524'});
      joueusePd61(c,420+20*Math.sin(T*.8+1),600,.5,T,{maillot:TEAL,num:'5',ph:1,peau:'#f1c27d',cheveux:'#b5651d'}); joueusePd61(c,650+20*Math.sin(T*.8+3),606,.5,T,{maillot:ROSE2,num:'12',ph:3,peau:'#e0ac69'});
      margoRollerPd61(c,240+560*u,712,.92);
      if(T<tPa) et(c,T,tRo,'le roller derby',528,72,70,ROSE); else if(T<tMa) et(c,T,tPa,'patins à roulettes',528,72,66,BLEU); else if(T<tDo) et(c,T,tMa,'pour marquer…',528,72,70,ORANGE); else et(c,T,tDo,`doubler${NBSP}!`,528,72,72,VERT,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,470,210,[['déjà',cDe,'#74c0fc'],['20',c20],['points',cPt]],104,{maxW:820});
      ligneTA(c,T,470,345,[['5',c5],['passages',cPa]],104,{maxW:820}); ligneTA(c,T,470,475,[['à',cA,'#74c0fc'],['3',c3],['points',cPt2]],104,{maxW:820});
      ligneTA(c,T,470,610,[['?',cPt2+.4,J]],130);
      margoRollerPd61(c,905,706,.72); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['2.',q,ORC],['15',q],['+',q,J],['12',q],['=',q],['27',q,OK]],130);
      piegeTA(c,T,'A',130,355,['les 15 points','oubliés'],LA,rOu,rDe+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'B',130,575,['15 + 4,','puis × 3'],LB,rAj,rMu+.3,{taille:80,r:44,maxW:800}); }
    else if(T>=r3-.1){ /* 1. 3 × 4 = 12 ; 2. 15 + 12 = 27 */
      ardoise(c);
      ligneTA(c,T,120,170,[['1.',r3-.2,ORC],['3',r3],['×',rF,J],['4',r4],['=',r12-.05],['12',r12]],120,{maxW:900,align:'left'});
      ligneTA(c,T,120,320,[['2.',r15-.2,ORC],['15',r15],['+',rP,J],['12',r12b],['=',r27-.05],['27',r27,OK]],120,{maxW:900,align:'left'});
      et(c,T,rPt,`27${NBSP}points`,430,470,72,VERT,1);
      margoRollerPd61(c,880,706,.8); }
    else { /* déjà 15 points ; 3 passages à 4 points */
      pistePd61(c,T);
      ADV.forEach((a,i)=>{ const t=q4+i*.15; if(T>=t){ const z=Math.min(1,zoom(T,t,.3)), x=390+i*170; c.save(); c.translate(x,560); c.scale(z,z); c.translate(-x,-560); joueusePd61(c,x,560,.4,T,{maillot:ROSE2,...a}); c.restore(); } });
      margoRollerPd61(c,135,700,.85);
      bandeauPd61(c,T,[['déjà',qDe,'#74c0fc'],['15',q15],['points',qPt]],96);
      et(c,T,q3,'3 passages',405,650,62,BLEU); et(c,T,q4,'à 4 points',850,650,62,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien de points',mq('Combien'),mq('de'),mq('points',3)),ph(`maintenant${NBSP}?`,mq('maintenant'))],pause:pauseQ,
    choix:[['12','douze'],['57','cinquante-sept'],['27','vingt-sept']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`27${NBSP}points`,r27)],suite:[] };
  poserMiniature(outils,q-.3,'Combien<br>de points ?',ardoiseMini([[`déjà${NBSP}15 points`,'#ffd43b'],['3 passages'],[`à 4 points`]],560,310));
  return { clips,FIN,titre:"Le roller derby",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
