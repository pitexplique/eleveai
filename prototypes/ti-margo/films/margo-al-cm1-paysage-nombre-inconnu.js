/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 53 : « Les chiens de la conductrice de traîneau » (micro algebre_nombre_inconnu), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-nombre-inconnu-paysage.json.
   Solveig, conductrice de traîneau. ? + 9 = 41 → 32 ; ? × 4 = 48 → 12 ; ? ÷ 5 = 8 → 40.
   Q1 : ? − 14 = 28 ; A 42, B 14, C 32 → A. Q2 : ? + 26 = 75 ; A 75 + 26, B 75 − 26, C 75 × 26 → B (49 km).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al53P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl53P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisAl53P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un CHIEN de traîneau (husky), de profil : (x, yBas), s (longueur 210 × s, hauteur 150 × s) ; sens = 1 (tête à droite) ou -1 ; T = il court ; chiot = plus clair */
function chienAl53P(c,x,yBas,s,{sens=1,T=null,chiot=false,z=1}={}){ if(z<=0) return; const k=Math.min(1.08,z)*s, G=chiot?'#adb5bd':'#6c757d', GF=chiot?'#868e96':'#495057', W='#f8f9fa'; c.save(); c.translate(x,yBas); c.scale(sens*k,k); c.lineCap='round'; c.lineJoin='round';
  for(const [lx,p,arr] of [[-40,0,1],[-26,Math.PI,0],[34,Math.PI,1],[48,0,0]]){ const a=T==null?0:Math.sin(T*9+p)*.45; c.strokeStyle=arr?GF:G; c.lineWidth=13; c.beginPath(); c.moveTo(lx,-52); c.lineTo(lx+Math.sin(a)*48,-52+Math.cos(a)*48); c.stroke(); c.fillStyle=W; c.beginPath(); c.arc(lx+Math.sin(a)*48,-4+Math.cos(a)*0,7,0,7); c.fill(); }
  c.strokeStyle=G; c.lineWidth=15; c.beginPath(); c.moveTo(-56,-74); c.quadraticCurveTo(-96,-112,-64,-118); c.stroke(); c.strokeStyle=W; c.lineWidth=6; c.beginPath(); c.moveTo(-82,-108); c.quadraticCurveTo(-74,-118,-64,-118); c.stroke();
  c.fillStyle=G; c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,-68,64,28,0,0,7); c.fill(); c.stroke(); c.fillStyle=W; c.beginPath(); c.ellipse(6,-55,48,13,0,0,7); c.fill();
  if(!chiot){ c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(40,-94); c.lineTo(40,-44); c.moveTo(-30,-95); c.lineTo(40,-95); c.stroke(); }
  c.fillStyle=G; c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.moveTo(38,-90); c.lineTo(62,-120); c.lineTo(86,-96); c.lineTo(62,-56); c.closePath(); c.fill();
  for(const [a,b] of [[58,64],[72,80]]){ c.fillStyle=G; c.beginPath(); c.moveTo(a,-118); c.lineTo(a+4,-148); c.lineTo(b+2,-120); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(a+4,-122); c.lineTo(a+5,-138); c.lineTo(b-2,-122); c.closePath(); c.fill(); }
  c.fillStyle=G; c.beginPath(); c.arc(72,-100,26,0,7); c.fill(); c.stroke(); c.fillStyle=W; c.beginPath(); c.ellipse(82,-90,22,15,0,0,7); c.fill(); c.beginPath(); c.ellipse(100,-90,17,10,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(114,-94,5.5,0,7); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.arc(82,-105,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(83,-105,2.2,0,7); c.fill();
  if(T!=null){ c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(100,-76,6,10,.2,0,7); c.fill(); } c.restore(); }
/* Une TÊTE de husky, de face : (x, y) le centre, r */
function teteChienAl53P(c,x,y,r,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*r/20; c.save(); c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#343a40'; c.fillStyle='#6c757d';
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*6,-14); c.lineTo(sg*16,-30); c.lineTo(sg*19,-8); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(0,-8); c.quadraticCurveTo(-16,0,-10,16); c.quadraticCurveTo(0,22,10,16); c.quadraticCurveTo(16,0,0,-8); c.fill();
  c.fillStyle='#4dabf7'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*7,-2,3.2,0,7); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.arc(0,7,3.4,0,7); c.fill(); c.restore(); }
/* Un TRAÎNEAU de côté, l'avant à gauche : (x, yBas) l'arrière des patins, s */
function traineauAl53P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(40,0); c.lineTo(-280,0); c.quadraticCurveTo(-320,0,-318,-36); c.stroke();
  c.lineWidth=7; for(const a of [-250,-150,-40]){ c.beginPath(); c.moveTo(a,0); c.lineTo(a,-60); c.stroke(); } c.fillStyle='#a0682d'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(-280,-122,250,64,10); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-268,-112,226,22,6); c.fill();
  c.strokeStyle='#5c3a1e'; c.lineWidth=9; c.beginPath(); c.moveTo(-34,-60); c.lineTo(-20,-250); c.lineTo(10,-250); c.stroke(); c.restore(); }
/* Solveig, conductrice de traîneau : parka rouge à capuche de fourrure */
function solveigAl53P(c,x,yBas,s,o={}){ persoAl53P(c,x,yBas,s,{haut:'#e03131',bas:'#343a40',bottes:'#5c3a1e',peau:'#f1c27d',cheveux:'#d9a441',coupe:'long',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#f1e3c8'; c.lineWidth=16; c.beginPath(); c.arc(0,-466,50,Math.PI*.95,Math.PI*2.05); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-64,-250,128,16,8); c.fill(); c.restore(); }
/* La FORÊT enneigée */
function foretAl53P(c){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); for(const [a,b,h] of [[-60,520,300],[90,500,360],[260,520,280],[1040,510,340],[900,520,260],[560,500,240]]){ c.fillStyle='#2b6040'; c.beginPath(); c.moveTo(a-h*.32,b); c.lineTo(a,b-h); c.lineTo(a+h*.32,b); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(a-h*.12,b-h*.62); c.lineTo(a,b-h); c.lineTo(a+h*.12,b-h*.62); c.closePath(); c.fill(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-140,500); c.quadraticCurveTo(500,450,1200,500); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); c.strokeStyle='#a5d8ff'; c.lineWidth=5; c.beginPath(); c.moveTo(-140,690); c.quadraticCurveTo(500,640,1200,690); c.stroke(); }
/* Un POISSON couché : (x, y) le centre, w */
function poissonAl53P(c,x,y,w){ c.save(); c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y,w*.38,w*.17,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-w*.34,y); c.lineTo(x-w*.52,y-w*.16); c.lineTo(x-w*.52,y+w*.16); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*.24,y-w*.03,w*.035,0,7); c.fill(); c.restore(); }
/* Un morceau de CORDE, de a à b, à la hauteur y */
function cordeAl53P(c,a,b,y){ c.save(); c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.beginPath(); c.moveTo(a,y); c.lineTo(b,y); c.stroke(); c.strokeStyle='#e9c46a'; c.lineWidth=3; for(let x=a+4;x<b-6;x+=14){ c.beginPath(); c.moveTo(x,y+6); c.lineTo(x+8,y-6); c.stroke(); } c.restore(); }
function cocheAl53P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38); if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }

FILMS['nombre-inconnu']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.05, '01-plus':14.545, '02-fois':12.33, '03-divise':13.01, '04-question':18.375, '04b-reponse':14.785, '05-question':24.275, '05b-reponse':17.055, '06-appris':13.45, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['nombre-inconnu'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Solveig')-.08, tCo=m0('conductrice'), tVx=m0('voix'), tVo=m0('volant'), tNo=m0('nom');
  const a9=m1('Neuf'), a41=m1('quarante'), aAv=m1('avant'), bCo=m1('Combien'), bP=m1('plus'), b9=m1('neuf',2), bEg=m1('égale'), b41=m1('quarante',2), bCt=m1('contraire'), c41=m1('quarante',3), cM=m1('moins'), c9=m1('neuf',3), c32=m1('trente-deux'), cCh=m1('chiens',2);
  const d4=m2('quatre'), d48=m2('quarante-huit'), dCo=m2('Combien'), dCt=m2('contraire'), dF=m2('fois'), dDi=m2('divisé'), d4c=m2('quatre',3), d12=m2('douze'), dCh=m2('chiens',2);
  const e5=m3('cinq'), e8=m3('huit'), eLo=m3('longueur'), eCt=m3('contraire'), f8=m3('huit',2), fF=m3('fois',2), f5=m3('cinq',4), f40=m3('quarante');
  const q14=mq1('Quatorze'), q28=mq1('vingt-huit'), qCo=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), rRe=mr1('revenir'), r28=mr1('Vingt-huit'), rP=mr1('plus'), r14=mr1('quatorze'), r42=mr1('quarante-deux'), rCh=mr1('chiens',2), rB=R1('B'), rEn=mr1('enlève'), r14b=mr1('quatorze',2), rC=R1('C'), rOu=mr1('oublie'), rAd=mr1("l'addition");
  const sMa=mq2('matinée'), s26=mq2('vingt-six'), s75=mq2('soixante-quinze'), sQu=mq2('Quel');
  const R2=w=>lettreT('05b-reponse',w), uM=mr2('moins'), u26=mr2('vingt-six',2), u49=mr2('quarante-neuf'), uMa=mr2('matin'), uA=R2('A'), uCe=mr2('cent'), uJo=mr2('journée'), uC=mr2('C'), uTr=mr2('trompe'), uF=mr2('fois');
  const tA0=mA('contraire'), tA1=mA('plus'), tA2=mA('fois'), tA3=mA('vérifie'), rep1=rRe-1.8, rep2=uM-2.4;
  const NOMS=['Kira','Odin','Nanuk','Luna'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,tA0,'je fais le contraire',520,62,60,ORANGE); apprisAl53P(c,T,1,-30,215,[`le contraire de +${NBSP}: −`],tA1,{taille:70,coul:'#74c0fc'});
      apprisAl53P(c,T,2,-30,370,[`le contraire de ×${NBSP}: ÷`],tA2,{taille:70});
      apprisAl53P(c,T,3,-30,525,['je vérifie en repartant','du début'],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 75 − 26 = 49 */
      ligneTA(c,T,205,90,[['75',uM-.2],['−',uM,J],['26',u26],['=',u49-.05],['49',u49,OK]],100,{maxW:560}); const X=ligneTA(c,T,185,215,[['49',uMa+.2],['+',uMa+.3,J],['26',uMa+.4],['=',uMa+.5],['75',uMa+.6]],100,{maxW:520}); cocheAl53P(c,T,uMa+.9,X[4][1]+48,205,56);
      et(c,T,u49+.3,'49 km le matin',205,335,54,VERT);
      piegeTA(c,T,'A',-54,480,['101 km : plus que',`toute la journée${NBSP}!`],uA,uCe,uJo+.3,{taille:50}); piegeTA(c,T,'C',-54,630,['le contraire de +',`n’est pas ×`],uC,uTr,uF+.3,{taille:50}); }
    else if(T>=q2){ /* la piste de la journée */
      if(T>=sQu) ligneTA(c,T,205,80,[['?',sQu,J],['+',sQu+.15,J],['26',sQu+.25],['=',sQu+.35],['75',sQu+.45]],108,{maxW:540});
      if(T>=sMa){ c.save(); c.lineCap='round'; c.lineWidth=16; c.strokeStyle='#74c0fc'; c.beginPath(); c.moveTo(-60,215); c.lineTo(T>=s26?290:480,215); c.stroke(); if(T>=s26){ c.strokeStyle='#ffa94d'; c.beginPath(); c.moveTo(306,215); c.lineTo(480,215); c.stroke(); } c.fillStyle='#e03131'; for(const a of [-60,298,480]){ if(a===298&&T<s26) continue; c.fillRect(a-3,165,6,50); c.beginPath(); c.moveTo(a+3,165); c.lineTo(a+34,177); c.lineTo(a+3,189); c.fill(); } c.restore(); }
      et(c,T,sMa,`le matin${NBSP}: ? km`,205,300,50,BLEU); et(c,T,s26,`l’après-midi${NBSP}: 26${NBSP}km`,205,382,50,ORANGE); et(c,T,s75,`en tout${NBSP}: 75${NBSP}km`,205,464,50,VERT);
      c.save(); c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.moveTo(112,642); c.quadraticCurveTo(160,672,212,676); c.stroke(); c.restore(); chienAl53P(c,80,708,.85,{sens:-1,T}); traineauAl53P(c,420,708,.68); solveigAl53P(c,436,700,.42); }
    else if(T>=rep1){ /* je les fais revenir */
      ligneTA(c,T,205,90,[['28',r28],['+',rP,J],['14',r14],['=',r42-.05],['42',r42,OK]],100,{maxW:560}); const X=ligneTA(c,T,185,215,[['42',rCh+.2],['−',rCh+.3,J],['14',rCh+.4],['=',rCh+.5],['28',rCh+.6]],100,{maxW:520}); cocheAl53P(c,T,rCh+.9,X[4][1]+48,205,56);
      et(c,T,rRe,'je les fais revenir',205,335,52,BLEU);
      piegeTA(c,T,'B',-54,480,['28 − 14'],rB,rEn,r14b+.4,{taille:58}); piegeTA(c,T,'C',-54,620,['retenue oubliée'],rC,rOu,rAd+.3,{taille:56}); }
    else if(T>=q1){ /* l'enclos */
      if(T>=qCo) ligneTA(c,T,205,80,[['?',qCo,J],['−',qCo+.15,J],['14',qCo+.25],['=',qCo+.35],['28',qCo+.45]],108,{maxW:540});
      et(c,T,q14,'14 partent en course',205,195,48,BLEU); et(c,T,q28,'il en reste 28',205,285,50,ORANGE);
      if(T>=q28){ c.save(); c.strokeStyle='#c08a4a'; c.lineWidth=7; c.beginPath(); c.rect(-84,350,386,350); c.stroke(); c.fillStyle='#8a5a2b'; for(const [a,b] of [[-84,350],[302,350],[-84,700],[302,700],[109,350],[109,700]]){ c.beginPath(); c.arc(a,b,9,0,7); c.fill(); } c.restore();
        for(let i=0;i<28;i++){ const t=q28+i*.03; if(T>=t) teteChienAl53P(c,-54+(i%7)*53,404+Math.floor(i/7)*80,18,zoom(T,t,.25)); } }
      solveigAl53P(c,420,705,.5); }
    else if(T>=l3){ /* ? ÷ 5 = 8 */
      if(T>=e5) for(let i=0;i<5;i++){ cordeAl53P(c,-70+i*240,-70+i*240+200,130); et(c,T,e8+i*.1,`8${NBSP}m`,30+i*240,62,48,BLEU); } else if(T>=m3('corde')) cordeAl53P(c,-70,1090,130);
      if(T>=eLo){ cordeAl53P(c,-70,1090,230); et(c,T,eLo,T>=f40?`40${NBSP}m`:`?${NBSP}m`,510,300,54,T>=f40?VERT:ORANGE,T>=f40?1:0); }
      ligneTA(c,T,510,400,[[T>=f40?'40':'?',T>=f40?f40:eLo,T>=f40?OK:J],['÷',eLo+.2,J],['5',eLo+.3],['=',eLo+.4],['8',eLo+.5]],108);
      et(c,T,eCt,`le contraire de ÷ 5${NBSP}: × 5`,510,510,52,ORANGE); ligneTA(c,T,510,630,[['8',f8],['×',fF,J],['5',f5],['=',f40-.05],['40',f40,OK]],108); }
    else if(T>=l2){ /* ? × 4 = 48 */
      chienAl53P(c,90,380,.95); if(T>=d4){ c.save(); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(220,380); c.lineTo(400,380); c.lineTo(384,320); c.lineTo(236,320); c.closePath(); c.fill(); c.stroke(); c.restore(); for(let i=0;i<4;i++) poissonAl53P(c,262+(i%2)*74,330-Math.floor(i/2)*30-14,64); }
      et(c,T,d4,'4 poissons par chien',190,470,48,BLEU); et(c,T,d48,'48 poissons en tout',190,570,48,ORANGE); et(c,T,dCo,`combien de chiens${NBSP}?`,190,670,48,ROSE);
      ligneTA(c,T,830,200,[[T>=d12?'12':'?',T>=d12?d12:dCo,T>=d12?OK:J],['×',dCo+.15,J],['4',dCo+.25],['=',dCo+.35],['48',dCo+.45]],116,{maxW:600});
      et(c,T,dCt,`le contraire de × 4${NBSP}: ÷ 4`,800,340,50,ORANGE);
      ligneTA(c,T,830,480,[['48',dDi-.3],['÷',dDi,J],['4',d4c],['=',d12-.05],['12',d12,OK]],108,{maxW:600}); const X=ligneTA(c,T,800,620,[['12',dCh+.2],['×',dCh+.3,J],['4',dCh+.4],['=',dCh+.5],['48',dCh+.6]],96,{maxW:560}); cocheAl53P(c,T,dCh+.9,X[4][1]+50,610,56); }
    else if(T>=l1){ /* ? + 9 = 41 */
      c.save(); c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(200,560,290,150,0,0,7); c.fill(); c.strokeStyle='#c49a3a'; c.lineWidth=3; for(let i=0;i<30;i++){ const a=i*2.4, r=60+(i*37)%220; c.beginPath(); c.moveTo(200+Math.cos(a)*r,560+Math.sin(a)*r*.5); c.lineTo(200+Math.cos(a)*r+18,560+Math.sin(a)*r*.5-6); c.stroke(); } c.restore();
      for(let i=0;i<9;i++){ const t=a9+i*.06; if(T>=t) chienAl53P(c,90+(i%3)*120,500+Math.floor(i/3)*80,.42,{chiot:true,sens:i%2?-1:1,z:zoom(T,t,.25)}); }
      et(c,T,a9+.3,'9 chiots',200,280,54,BLEU); et(c,T,a41,'41 chiens maintenant',200,90,50,VERT); et(c,T,aAv,`et avant${NBSP}?`,200,185,50,ORANGE);
      ligneTA(c,T,830,200,[[T>=c32?'32':'?',T>=c32?c32:bCo,T>=c32?OK:J],['+',bP,J],['9',b9],['=',bEg],['41',b41]],116,{maxW:600});
      et(c,T,bCt,`le contraire de + 9${NBSP}: − 9`,800,340,50,ORANGE);
      ligneTA(c,T,830,480,[['41',c41],['−',cM,J],['9',c9],['=',c32-.05],['32',c32,OK]],108,{maxW:600}); const X=ligneTA(c,T,800,620,[['32',cCh+.2],['+',cCh+.3,J],['9',cCh+.4],['=',cCh+.5],['41',cCh+.6]],96,{maxW:560}); cocheAl53P(c,T,cCh+.9,X[4][1]+50,610,56); }
    else { /* l'accroche : la forêt enneigée */
      foretAl53P(c); for(let i=0;i<4;i++){ chienAl53P(c,690-i*180,640,.8,{sens:-1,T:T+i*.3}); if(T>=tNo) et(c,T,tNo+i*.12,NOMS[i],690-i*180+10,i%2?350:445,48,[BLEU,ROSE,VERT,ORANGE][i]); }
      c.save(); c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(840,600); c.lineTo(770,566); c.lineTo(160,566); c.stroke(); c.restore();
      solveigAl53P(c,1010,630,.7,{brasG:[[-70,-300],[-50,-350]],brasD:[[70,-300],[40,-350]]}); traineauAl53P(c,1060,640,.75);
      et(c,T,finTitre+.08,'Solveig',150,62,58,BLEU); et(c,T,tCo,'conductrice de traîneau',430,160,50,VERT); if(T<tVo) et(c,T,tVx,'avec sa voix',800,62,52,ORANGE); else et(c,T,tVo,'sans volant ni moteur',800,62,48,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',qCo),ph(`avant${NBSP}?`,mq1('avant'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['42','quarante-deux'],['14','quatorze',2],['32','trente-deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`42${NBSP}chiens`,r42)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Quel calcul',sQu,mq2('calcul')),ph(`pour le matin${NBSP}?`,mq2('matin'),mq2('matin'),mq2('matin'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['75 + 26','soixante-quinze',2],['75 − 26','soixante-quinze',3],['75 × 26','soixante-quinze',4]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`49${NBSP}km`,u49)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,cM+.5,'Trouver le<br>nombre caché');
  return { clips,FIN,titre:"Les chiens de la conductrice de traîneau",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
