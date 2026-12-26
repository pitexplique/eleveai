/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 — PAYSAGE 18 : « Les bacs de l'agent de tri » (micro ce1_tri_critere), 25/12/2026.
   Série « 16 micros sans vidéo », script § 04 validé par Frédéric le 25/12. Voix : manim/voix/margo-sda-ce1-trier-paysage.json.
   Jules, agent de tri (gilet orange à bandes, casquette, gants verts), au centre de recyclage : trois bacs (verre vert, papier bleu,
   plastique jaune), une mouette posée sur une barrière. Critère = la matière ; « est-il en verre ? » : bouteille oui, journal non, pot oui.
   Q1 : dans le bac du papier, journal, carton, canette, cahier → C (la canette, en métal). Q2 : bouteilles vertes / blanches,
   grandes et petites mélangées → A (la couleur). Questions et réponses à x < 512. Ceinture blanche. Dessins locaux (suffixe Tr18P).
   ============================================================ */

/* Une PERSONNE debout, de face : (x, yBas) les pieds ; bras = [coude, main] de chaque côté (repère de la personne, la tête en (0, −466)) */
function persoTr18P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',peau='#c68642',mains=null,cheveux='#212529',casquette=null,gilet=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(gilet){ c.fillStyle=gilet; c.beginPath(); c.roundRect(-58,-392,116,196,26); c.fill();
    c.fillStyle='#dee2e6'; c.fillRect(-58,-300,116,16); c.fillRect(-58,-250,116,16); c.fillStyle=haut; c.beginPath(); c.moveTo(-16,-400); c.lineTo(0,-350); c.lineTo(16,-400); c.closePath(); c.fill(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]], M=mains||peau;
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=gilet||haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=M; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=M; c.beginPath(); c.arc(ma[0],ma[1],16,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(casquette){ c.fillStyle=casquette; c.beginPath(); c.arc(0,-484,44,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.ellipse(26,-486,40,10,0,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-462,5,0,7); c.arc(14,-462,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-448,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* JULES, l'agent de tri : gilet orange à bandes grises, casquette verte, gants verts */
function julesTr18P(c,x,yBas,s,{brasG=null,brasD=null}={}){ persoTr18P(c,x,yBas,s,{haut:'#1971c2',bas:'#343a40',peau:'#e0ac69',mains:'#2f9e44',cheveux:'#5c3d1e',casquette:'#2b8a3e',gilet:'#ff922b',brasG,brasD}); }
/* UN BAC de tri, de face : (x, yBas) le bas, w × h ; coul = sa couleur ; nom écrit sur le devant (ou rien) */
function bacTr18P(c,x,yBas,w,h,coul,{nom='',zn=1,lueur=0,fonce='#495057'}={}){ c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-22,yBas-h-34,w+44,h+50,26); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x,yBas+4,w*.56,14,0,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w/2-14,yBas); c.lineTo(x-w/2+14,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=fonce; c.globalAlpha=.25; c.fillRect(x-w/2+8,yBas-h+30,w-16,10); c.globalAlpha=1;
  c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2-10,yBas-h-16,w+20,22,8); c.fill(); c.stroke();
  if(nom&&zn>0){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-w*.44,yBas-h*.52-30,w*.88,60,14); c.fill(); c.strokeStyle=fonce; c.lineWidth=3; c.stroke();
    let tn=Math.min(44,w*.2); c.font=`800 ${tn}px "Segoe UI"`; const lw=c.measureText(nom).width; if(lw>w*.74) tn*=w*.74/lw; /* le nom tient dans sa plaque, 7 % de marge de chaque côté */
    c.save(); c.translate(x,yBas-h*.52); const k=Math.min(1.12,zn); c.scale(k,k); ecrire(c,nom,0,2,tn,'#212529'); c.restore(); }
  c.restore(); }
const halo18P=(c,x,y,r,u,coul='255,212,59')=>{ if(u<=0) return; c.fillStyle=`rgba(${coul},${.42*Math.min(1,u)})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
/* UNE BOUTEILLE en verre, (x, yBas) le fond, h la hauteur ; coul = 'vert' ou 'blanc' */
function bouteilleTr18P(c,x,yBas,h,{coul='vert',z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const w=h*.3, V=coul==='vert'?['#2f9e44','#1b5e20','rgba(255,255,255,.35)']:['#e7f5ff','#4dabf7','rgba(255,255,255,.8)'];
  c.fillStyle=V[0]; c.strokeStyle=V[1]; c.lineWidth=4; c.beginPath();
  c.moveTo(-w/2,0); c.lineTo(-w/2,-h*.55); c.quadraticCurveTo(-w/2,-h*.72,-w*.18,-h*.78); c.lineTo(-w*.18,-h); c.lineTo(w*.18,-h); c.lineTo(w*.18,-h*.78); c.quadraticCurveTo(w/2,-h*.72,w/2,-h*.55); c.lineTo(w/2,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=V[2]; c.fillRect(-w*.32,-h*.58,w*.14,h*.48);
  c.fillStyle=coul==='vert'?'#fff3bf':'#ffe066'; c.fillRect(-w/2+3,-h*.42,w-6,h*.2);
  c.restore(); }
/* LE POT DE CONFITURE en verre (couvercle à carreaux), (x, yBas) le fond */
function potTr18P(c,x,yBas,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.78;
  c.fillStyle='#e7f5ff'; c.strokeStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h*.82,w,h*.82,14); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-w/2+6,-h*.66,w-12,h*.6,10); c.fill();
  c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-w*.36,-h*.62,w*.1,h*.48);
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.52,-h,w*1.04,h*.2,8); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=3; c.stroke();
  c.fillStyle='#e03131'; for(let i=0;i<4;i++) c.fillRect(-w*.48+i*w*.26,-h,w*.13,h*.1); for(let i=0;i<4;i++) c.fillRect(-w*.35+i*w*.26,-h*.9,w*.13,h*.1);
  c.restore(); }
/* LE BOCAL en verre (couvercle gris) */
function bocalTr18P(c,x,yBas,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.66;
  c.fillStyle='#e7f5ff'; c.strokeStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h*.86,w,h*.86,18); c.fill(); c.stroke();
  c.fillStyle='#f59f00'; c.beginPath(); c.roundRect(-w/2+7,-h*.5,w-14,h*.44,12); c.fill();
  c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-w*.34,-h*.76,w*.1,h*.6);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-w*.44,-h,w*.88,h*.16,6); c.fill(); c.restore(); }
/* LE FLACON en plastique (bouchon bleu, rainures) */
function flaconTr18P(c,x,yBas,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.36;
  c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath();
  c.moveTo(-w/2,-4); c.lineTo(-w/2,-h*.62); c.quadraticCurveTo(-w/2,-h*.78,-w*.2,-h*.84); c.lineTo(-w*.2,-h*.92); c.lineTo(w*.2,-h*.92); c.lineTo(w*.2,-h*.84); c.quadraticCurveTo(w/2,-h*.78,w/2,-h*.62); c.lineTo(w/2,-4); c.quadraticCurveTo(0,4,-w/2,-4); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#4dabf7'; c.lineWidth=3; for(let i=1;i<5;i++){ c.beginPath(); c.moveTo(-w/2+3,-h*.12*i); c.lineTo(w/2-3,-h*.12*i); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-w*.28,-h,w*.56,h*.1,5); c.fill(); c.restore(); }
/* LE JOURNAL plié (x, yBas) le bas, w la largeur */
function journalTr18P(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*1.2;
  c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(-w/2+10,-h+12,w-20,h*.12);
  c.fillStyle='#adb5bd'; c.fillRect(-w/2+10,-h+h*.24,w*.42,h*.3);
  c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let i=0;i<6;i++){ const y=-h+h*.27+i*h*.1; c.beginPath(); c.moveTo(w*.02,y); c.lineTo(w/2-10,y); c.stroke(); }
  for(let i=0;i<3;i++){ const y=-h*.3+i*h*.1; c.beginPath(); c.moveTo(-w/2+10,y); c.lineTo(w/2-10,y); c.stroke(); }
  c.restore(); }
/* LE CARTON (boîte brune), (x, yBas) le bas */
function cartonTr18P(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*.78;
  c.fillStyle='#c08a4a'; c.strokeStyle='#7c4f1d'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-w/2+w*.2,-h-w*.2); c.lineTo(w/2+w*.2-w*.2,-h-w*.2); c.lineTo(w/2,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e9c46a'; c.fillRect(-w*.1,-h,w*.2,h);
  c.strokeStyle='#7c4f1d'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.3,-h*.35); c.lineTo(-w*.2,-h*.2); c.lineTo(-w*.1-2,-h*.35); c.stroke();
  c.restore(); }
/* LA CANETTE en métal (rouge, haut gris), (x, yBas) le bas, h la hauteur */
function canetteTr18P(c,x,yBas,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.56;
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,w/2,w*.14,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-h,w/2,w*.14,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(w*.08,-h,w*.16,w*.06,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-h*.5,w*.36,h*.13,-.2,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-w*.38,-h*.92,w*.1,h*.84);
  c.restore(); }
/* LE CAHIER (couverture verte, spirale), (x, yBas) le bas */
function cahierTr18P(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const h=w*1.3;
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,8); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.3,-h*.72,w*.68,h*.24,6); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.22,-h*.62); c.lineTo(w*.3,-h*.62); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=4; for(let i=0;i<7;i++){ const y=-h+h*.08+i*h*.135; c.beginPath(); c.arc(-w/2,y,7,Math.PI*.5,Math.PI*1.5,true); c.stroke(); }
  c.restore(); }
/* LA BARRIÈRE (rouge et blanche) et la MOUETTE posée dessus, pattes sur la barre */
function barriereTr18P(c,x,yBas,{T=0}={}){ c.fillStyle='#495057'; c.fillRect(x-70,yBas-130,14,130); c.fillRect(x+56,yBas-130,14,130);
  for(let i=0;i<5;i++){ c.fillStyle=i%2?'#fff':'#e03131'; c.fillRect(x-80+i*32,yBas-150,32,24); }
  c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x-80,yBas-150,160,24);
  c.strokeStyle='#f59f00'; c.lineWidth=4; c.lineCap='round'; for(const dx of [-8,8]){ c.beginPath(); c.moveTo(x+dx,yBas-168); c.lineTo(x+dx,yBas-150); c.stroke(); }
  mouetteE(c,x,yBas-196,1.6,{T}); }
/* Le centre de recyclage : le ciel, le hangar, la haie, le sol */
function centreTr18P(c,{sol=620}={}){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,sol+40);
  c.fillStyle='#adb5bd'; c.fillRect(-170,200,560,sol-200); c.fillStyle='#868e96'; for(let x=-160;x<390;x+=40) c.fillRect(x,200,6,sol-200);
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(-190,210); c.lineTo(110,120); c.lineTo(410,210); c.closePath(); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(390,sol-110,840,110); c.fillStyle='#51cf66'; for(let x=400;x<1230;x+=60){ c.beginPath(); c.arc(x,sol-110,34,Math.PI,0); c.fill(); }
  c.fillStyle='#ced4da'; c.fillRect(-170,sol,1396,800-sol); c.fillStyle='#fff'; for(let x=-140;x<1220;x+=180) c.fillRect(x,sol+90,90,10); }
const fondTr18P=c=>{ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,800); c.fillStyle='#dee2e6'; c.fillRect(-170,640,1396,160); };
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisTr18P(c,T,n,x,y,lignes,t,{taille=54,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,36*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,46,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+60,y+i*taille*1.25,taille,coul,'left')); }

FILMS['trier']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.685,'01-critere':9.125,'02-meme-question':17.19,'03-intrus':8.875,'04-question':18.37,'04b-reponse':9.215,
    '05-question':21.3,'05b-reponse':11.235,'06-appris':12.375,'07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{'00-accroche':1.1,'01-critere':1.2,'02-meme-question':1.4,'03-intrus':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const [acc,cr,mq,it,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:58px!important;min-height:90px;} #carte .q{font-size:50px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} body.repTr18P #carte .q{font-size:44px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  /* une étiquette qui reste dans le cadre (à gauche de la carte pendant une question), même pendant son rebond */
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); };
  /* l'instant d'une LETTRE de choix (« A » dit après une pause) */
  const lettreT=(clip,l)=>{ const W=window.CUES['trier'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };

  const finTitre=m0('Jules')-.08, tAg0=m0('agent'), tCe0=m0('centre'), tBac0=m0('bac'), tTr0=m0('trie');
  const aTr=m1('Trier'), aCr=m1('critère'), aCr2=m1('critère',2), aMa=m1('matière'), aVe=m1('verre'), aPa=m1('papier'), aPl=m1('plastique');
  const bMe=m2('même'), bEs=m2('est-il'), bBo=m2('bouteille'), bOu1=m2('oui'), bJo=m2('journal'), bNo=m2('non'), bCo=m2('confiture'), bOu2=m2('oui',2), bOu3=m2('oui',3), bBac=m2('bac'), bNo2=m2('non',2), bAi=m2('ailleurs');
  const cPl=m3('place'), cIn=m3("l'intrus"), cTr=m3('trouver'), cAu=m3('autres'), cCo=m3('commun');
  const dPa=mq1('papier'), dJo=mq1('journal'), dCa=mq1('carton'), dCn=mq1('canette'), dCh=mq1('cahier'), dQu=mq1('Quel');
  const eJo=mr1('journal'), eCa=mr1('carton'), eCh=mr1('cahier'), ePa=mr1('papier'), eCn=mr1('canette'), eMe=mr1('métal'), eIn=mr1("l'intrus");
  const gDe=mq2('deux'), gVe=mq2('vertes'), gBl=mq2('blanches'), gGr=mq2('grandes'), gPe=mq2('petites'), gMe=mq2('mélangées'), gQu=mq2('Quel');
  const hCh=mr2('chaque'), hCo=mr2('couleur'), hTa=mr2('taille'), hVe=mr2('verre'), hMa=mr2('matière');
  const iCh=mA('choisis'), iPo=mA('pose'), iTr=mA('trouver');

  /* les trois bacs du centre (accroche, 01) */
  const BACS=[[420,'#2f9e44','verre',()=>aVe],[650,'#1c7ed6','papier',()=>aPa],[880,'#fcc419','plastique',()=>aPl]]; /* 180 de large + rebords : 30 px entre deux bacs */
  function decor(c,T,{noms=false,lueurs=[0,0,0]}={}){ centreTr18P(c);
    BACS.forEach(([x,coul,nom,t],i)=>bacTr18P(c,x,700,180,220,coul,{nom:noms&&T>=t()?nom:'',zn:zoom(T,t(),.45),lueur:lueurs[i],fonce:i===2?'#e67700':'#343a40'}));
    barriereTr18P(c,1072,700,{T}); }
  /* Jules à gauche, le bras droit tendu vers les bacs */
  const julesG=(c,x=130,yBas=700,s=.92)=>julesTr18P(c,x,yBas,s,{brasD:[[106,-300],[150,-250]]});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTr18P(c,T,1,-40,190,['je choisis un critère'],iCh,{coul:'#74c0fc'});
      apprisTr18P(c,T,2,-40,340,['je pose la même question','à chaque objet'],iPo,{coul:'#ffd43b'});
      apprisTr18P(c,T,3,-40,550,["pour l'intrus, je cherche","ce que les autres ont en commun"],iTr);
      if(T>=iCh+.3){ const z=Math.min(1,zoom(T,iCh+.3,.35)); bacTr18P(c,1010,330,170*z,190*z,'#2f9e44'); bouteilleTr18P(c,965,300,150*z); potTr18P(c,1052,300,96*z); } /* côte à côte dans le bac */
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : les bouteilles vertes d'un côté, les blanches de l'autre */
      fondTr18P(c); const enR=T>=r2;
      julesTr18P(c,-28,700,.6,{brasD:[[80,-300],[110,-250]]}); /* 12 px plus à droite (main gauche loin du cadre), main droite loin du plateau des vertes */
      /* deux zones au sol ; dans chaque zone, grandes (190) et petites (115) mélangées */
      const Z=[[175,'vert',gVe,'les vertes'],[412,'blanc',gBl,'les blanches']], TAILLES=[[-76,150],[-23,95],[23,95],[76,150]], TAILLES2=[[-84,95],[-31,150],[31,150],[84,95]]; /* ≥ 12 px entre deux bouteilles et jusqu'au bord du plateau */
      Z.forEach(([x,coul,t,nom],g)=>{ if(T<t) return; const z=Math.min(1,zoom(T,t,.35));
        if(enR&&T>=hCo) { c.fillStyle='rgba(255,212,59,.38)'; c.beginPath(); c.roundRect(x-116,392,232,316,30); c.fill(); }
        c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(x-112,660,224,40,14); c.fill(); c.stroke();
        (g?TAILLES2:TAILLES).forEach(([dx,h])=>bouteilleTr18P(c,x+dx,664,h,{coul,z}));
        et(c,T,t,nom,x,450,28,coul==='vert'?VERT:BLEU); });
      if(!enR){ if(T>=gQu) et(c,T,gQu,`quel critère${NBSP}?`,215,60,54,ORANGE); else if(T>=gMe) et(c,T,gMe,`mélangées${NBSP}!`,215,60,54,ROSE); else if(T>=gGr) et(c,T,gGr,'grandes et petites',215,60,52,ROSE); else if(T>=gDe) et(c,T,gDe,'deux groupes',215,60,54,BLEU); }
      else { if(T>=hVe) et(c,T,hVe,'toutes en verre',215,60,54,BLEU); else if(T>=hTa) et(c,T,hTa,'pas la même taille',215,60,54,ROSE); else if(T>=hCo) et(c,T,hCo,'même couleur',215,60,54,VERT,1); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le bac du papier ; journal, carton, canette, cahier */
      fondTr18P(c); const enR=T>=r1;
      julesTr18P(c,-28,700,.6,{brasD:[[66,-300],[86,-252]]}); /* épaule et main gauche ≥ 10 px du cadre, main droite loin du bac */
      /* le bac du papier, ouvert : le fond bleu foncé, les quatre objets debout dedans, puis la paroi de devant */
      c.fillStyle='#1864ab'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(60,300,450,240,14); c.fill(); c.stroke(); /* 15 px plus à gauche : loin de la carte de question */
      const O=[[125,dJo,(x,y,z)=>journalTr18P(c,x,y,104,{z}),eJo],[235,dCa,(x,y,z)=>cartonTr18P(c,x,y,110,{z}),eCa],[345,dCn,(x,y,z)=>canetteTr18P(c,x,y,140,{z}),eCn],[447,dCh,(x,y,z)=>cahierTr18P(c,x,y,92,{z}),eCh]];
      O.forEach(([x,t,d,tr],i)=>{ if(T<t) return;
        d(x,545,zoom(T,t,.4));
        if(enR&&T>=tr&&i===2){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.roundRect(x-42,392,84,176,18); c.stroke(); c.restore(); } /* la canette, cerclée de jaune (bien distinct de la canette rouge et du bac bleu), devant le fond du bac (≥ 15 px du carton et du cahier) ; les objets en papier sont marqués par leurs étiquettes */ });
      bacTr18P(c,285,700,450,180,'#1c7ed6',{nom:T>=dPa?'papier':'',zn:zoom(T,dPa,.45)});
      if(enR){ if(T>=ePa&&T<eCn) [[135,330],[235,388],[437,330]].forEach(([x,y])=>et(c,T,ePa,'papier',x,y,28,BLEU)); /* ≥ 10 px des bords du bac */
        if(T>=eMe) et(c,T,eMe,'métal',345,350,30,ROUGE);
        if(T>=eIn) et(c,T,eIn,`l'intrus${NBSP}!`,215,60,56,ROUGE,1); }
      else if(T>=dQu) et(c,T,dQu,`l'intrus${NBSP}?`,215,60,56,ORANGE);
      else if(T>=dPa) et(c,T,dPa,'le bac du papier',215,60,52,BLEU);
      tab.maj(); return; }

    if(T>=it){ /* 03 : l'intrus ; ce que les autres ont en commun */
      fondTr18P(c);
      c.fillStyle='#a5673f'; c.fillRect(170,480,720,26); c.fillStyle='#7c4f1d'; c.fillRect(200,506,20,190); c.fillRect(840,506,20,190);
      const O=[[260,(z)=>bouteilleTr18P(c,260,480,200,{z})],[430,(z)=>potTr18P(c,430,480,130,{z})],[610,(z)=>bocalTr18P(c,610,480,150,{z})],[790,(z)=>flaconTr18P(c,790,480,200,{z})]];
      O.forEach(([x,d],i)=>{ const t=it+.2+i*.25; if(i<3&&T>=cCo) halo18P(c,x,372,104,1,'140,233,154'); if(i===3&&T>=cCo+.9) halo18P(c,x,372,104,1,'255,135,135'); /* bas des halos au-dessus du plateau de la table */ d(zoom(T,t,.4)); });
      if(T>=cCo) [260,430,610].forEach(x=>et(c,T,cCo,'verre',x,236,36,VERT)); /* au-dessus des objets, loin des pieds de la table */
      if(T>=cCo+.9) et(c,T,cCo+.9,'plastique',790,236,32,ROUGE);
      julesTr18P(c,1060,700,.66,{brasG:[[-100,-300],[-150,-262]]});
      if(T>=cAu) et(c,T,cAu,'ce que les autres ont en commun',470,60,50,VERT,1); else if(T>=cIn) et(c,T,cIn,`l'intrus${NBSP}?`,470,60,58,ROUGE); else if(T>=cPl) et(c,T,cPl,'pas à sa place',470,60,58,ORANGE);
      tab.maj(); return; }

    if(T>=mq){ /* 02 : est-il en verre ? oui, non, oui ; oui → le bac du verre ; non → ailleurs */
      fondTr18P(c);
      c.fillStyle='#a5673f'; c.fillRect(340,400,520,24); c.fillStyle='#7c4f1d'; c.fillRect(370,424,18,276); c.fillRect(812,424,18,276);
      c.save(); c.setLineDash([18,12]); c.strokeStyle=T>=bAi?ORANGE:'#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(880,500,270,205,26); c.stroke(); c.restore();
      julesTr18P(c,-40,700,.62,{brasD:[[96,-300],[140,-250]]});
      /* l'un après l'autre : la bouteille, puis le pot (du verre, vers la gauche), puis le journal (vers la droite) */
      const uB=entreE(T,bOu3,bOu3+1.3), uP=entreE(T,bOu3+1.3,bOu3+2.9), uN=entreE(T,bNo2,bNo2+1.6);
      /* posé, l'objet GLISSE sur la table jusqu'au bord, puis tombe dans le bac placé juste au bout (ou dans la zone « ailleurs ») */
      const glisse=(x0,xe,x1,y1,u)=>{ if(u<.6) return [x0+(xe-x0)*douxE(u/.6),400]; const v=(u-.6)/.4; return [xe+(x1-xe)*v,400+(y1-400)*v*v]; };
      if(T>=bBo){ const [x,y]=glisse(420,330,175,668,uB); bouteilleTr18P(c,x,y,180,{z:zoom(T,bBo,.4)}); if(uB<.02&&T>=bOu1) et(c,T,bOu1,'oui',420,165,46,VERT); }
      if(T>=bJo){ const [x,y]=glisse(770,870,1015,680,uN); journalTr18P(c,x,y,120,{z:zoom(T,bJo,.4)}); if(T<bOu3&&T>=bNo) et(c,T,bNo,'non',770,165,46,ROUGE); }
      if(T>=bCo){ const [x,y]=glisse(590,330,255,668,uP); potTr18P(c,x,y,110,{z:zoom(T,bCo,.4)}); if(uB<.02&&T>=bOu2) et(c,T,bOu2,'oui',590,165,46,VERT); }
      bacTr18P(c,205,700,250,170,'#2f9e44',{nom:'verre',lueur:T>=bBac&&T<bBac+1?1:0});
      if(T>=bAi) et(c,T,bNo2,'si non : il va ailleurs',520,60,52,ORANGE,1); else if(T>=bNo2) et(c,T,bNo2,'si non : il va ailleurs',520,60,52,ORANGE);
      else if(T>=bOu3) et(c,T,bOu3,'si oui : le bac du verre',520,60,52,VERT,T>=bBac?1:0);
      else if(T>=bEs) et(c,T,bEs,`est-il en verre${NBSP}?`,520,60,56,ROSE); else if(T>=bMe) et(c,T,bMe,'la même question à chaque objet',520,60,50,BLEU);
      tab.maj(); return; }

    if(T>=cr){ /* 01 : trier selon un critère ; le critère de Jules, la matière */
      decor(c,T,{noms:true,lueurs:[T>=aVe&&T<aPa?1:0,T>=aPa&&T<aPl?1:0,T>=aPl&&T<aPl+1.2?1:0]});
      julesG(c);
      if(T>=aTr) et(c,T,aTr,T>=aCr?'trier : ranger selon un critère':'trier',600,56,50,BLEU);
      if(T>=aCr2) et(c,T,aCr2,T>=aMa?'le critère de Jules : la matière':'le critère de Jules',600,160,48,ORANGE,T>=aMa?1:0);
      tab.maj(); return; }

    /* l'accroche : le centre de recyclage, Jules, les trois bacs, la mouette sur la barrière */
    decor(c,T,{lueurs:[0,0,0].map((_,i)=>T>=tBac0&&T<tBac0+1.4?1:0)});
    julesG(c);
    et(c,T,finTitre+.08,'Jules',130,90,58,BLEU);
    if(T<tCe0) et(c,T,tAg0,'agent de tri',650,70,56,ORANGE); else if(T<tBac0) et(c,T,tCe0,'au centre de recyclage',650,70,54,VERT); else if(T<tTr0) et(c,T,tBac0,'chaque déchet dans le bon bac',650,70,50,BLEU); else et(c,T,tTr0,`je trie avec lui${NBSP}!`,650,70,54,ROSE);
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Quel'); const phrase1=[qa(`Quel est l'intrus${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Quel'); const phrase2=[qb(`Quel critère a-t-il choisi${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:phrase1,pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['le carton','carton',2],['le cahier','cahier',2],['la canette','canette',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('La canette est en métal.',mr1('La'),eCn,mr1('est'),mr1('en',2),eMe)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:phrase2,pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['la couleur','couleur'],['la taille','taille'],['la matière','matière']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('Dans chaque groupe,',mr2('Dans'),hCh,mr2('groupe')),ph('la même couleur.',mr2('la'),mr2('même'),hCo)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,aMa+1,'Trier selon<br>un critère');
  return { clips,FIN,titre:"Les bacs de l'agent de tri",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cr,mq,it,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repTr18P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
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
