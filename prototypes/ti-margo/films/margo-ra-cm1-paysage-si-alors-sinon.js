/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 107 : « Les wagons de l'opératrice de montagnes russes » (micro algo_logique), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-si-alors-sinon-paysage.json.
   Joséphine, opératrice (veste rouge, casquette, pupitre à boutons), règle la barrière automatique des montagnes russes aux wagons-dragons.
   Règle : si la taille est de 120 cm ou plus, alors la barrière s'ouvre, sinon elle dit « Reviens bientôt ! ». La toise est à l'échelle (3,2 px par cm).
   Q1 : Salomon, 120 cm tout juste : 120 compte (« ou plus ») → C (elle s'ouvre). Q2 : motif rouge, rouge, bleu ; après un rouge, un deuxième rouge → B.
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa107P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa107P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const lerpRa107P=(a,b,f)=>a+(b-a)*f, douxRa107P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const ORBRa107P='#f08c00', BLBRa107P='#4c6ef5', VIBRa107P='#ae3ec9', ROUGERa107P='#e03131', BLEUWRa107P='#1c7ed6';
/* Le BLOC « si … alors … sinon » (façon Scratch) : (x, y) le coin haut gauche, w ; tete = lignes de l'en-tête, chacune [[texte, instant, couleur], …] ;
   alors = [texte, instant, couleur du bloc], sinon = idem ; tSinon = l'instant où paraît la rangée « sinon » ; lA, lS = lueur du bloc d'alors / de sinon ; z = apparition. Renvoie la hauteur. */
function blocSiRa107P(c,T,x,y,w,{tete,alors,sinon,tSinon,lA=0,lS=0,z=1,taille=40,hb=74}={}){ const ht=taille*1.3, hT=tete.length*ht+26, hS=taille*1.6, H=hT+12+hb+12+hS+12+hb+12+30; if(z<=0) return H;
  const k=Math.min(1.06,z); c.save(); c.translate(x+w/2,y+H/2); c.scale(k,k); c.translate(-w/2,-H/2);
  const yS=hT+12+hb+12; c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(4,6,w,T>=tSinon?H:yS+30,14); c.fill(); c.fillStyle=ORBRa107P; c.beginPath(); c.roundRect(0,0,w,hT,[14,14,0,0]); c.fill(); c.fillRect(0,hT-2,34,yS-hT+4);
  if(T>=tSinon){ c.beginPath(); c.roundRect(0,yS,w*.5,hS,[0,10,10,0]); c.fill(); c.fillRect(0,yS+hS-2,34,H-yS-hS-28); c.beginPath(); c.roundRect(0,H-30,w*.5,30,[0,0,14,14]); c.fill(); ecrire(c,'sinon',22,yS+hS/2+2,taille,'#fff','left'); }
  else { c.beginPath(); c.roundRect(0,yS,w*.5,30,[0,0,14,14]); c.fill(); }
  tete.forEach((parts,i)=>ligneTA(c,T,22,ht*(i+.5)+13,parts,taille,{align:'left',maxW:w-40}));
  if(T>=alors[1]) blocRSA(c,42,hT+12,w-58,hb,alors[0],{coul:alors[2],taille,enCours:lA,z:Math.min(1,zoom(T,alors[1],.35))});
  if(T>=sinon[1]&&T>=tSinon) blocRSA(c,42,yS+hS+12,w-58,hb,sinon[0],{coul:sinon[2],taille,enCours:lS,z:Math.min(1,zoom(T,sinon[1],.35))});
  c.restore(); return H; }
/* La TOISE : (x, yBas) le pied, k = px par cm ; graduée tous les 10 cm ; la marque des 120 cm en rouge ; tete = la hauteur (cm) du curseur posé sur la tête */
function toiseRa107P(c,x,yBas,k,{tete=null,marque=true,haut=160}={}){ c.save(); c.fillStyle='#fff3bf'; c.strokeStyle='#8c6239'; c.lineWidth=4; c.beginPath(); c.roundRect(x-16,yBas-haut*k,32,haut*k,6); c.fill(); c.stroke();
  c.strokeStyle='#5c3612'; c.lineWidth=3; for(let h=10;h<haut;h+=10){ const yy=yBas-h*k, L=h%50?10:20; c.beginPath(); c.moveTo(x+16-L,yy); c.lineTo(x+16,yy); c.stroke(); }
  if(marque){ const yy=yBas-120*k; c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(x-24,yy); c.lineTo(x+24,yy); c.stroke(); }
  if(tete){ const yy=yBas-tete*k; c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+12,yy-7,96,14,5); c.fill(); }
  c.restore(); }
/* Un ENFANT debout : la taille h (cm) à l'échelle k (px par cm) ; persoRa107P mesure 512 de haut à l'échelle 1 */
function enfantHRa107P(c,x,yBas,h,k,o){ persoRa107P(c,x,yBas,h*k/512,o); }
/* La BARRIÈRE automatique : le poteau en (x, yBas), le bras rayé rouge et blanc de longueur L vers la gauche ; ouv de 0 (fermée) à 1 (levée) ; un haut-parleur sur le poteau */
function barriereRa107P(c,x,yBas,L,ouv){ c.save(); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(x-24,yBas-200,48,200,8); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,yBas-158,16,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; for(const d of [-5,0,5]){ c.beginPath(); c.arc(x+d,yBas-158,2.5,0,7); c.fill(); }
  c.translate(x,yBas-110); c.rotate(douxRa107P(ouv)*Math.PI*.45); for(let i=0;i<6;i++){ c.fillStyle=i%2?'#fff':'#e03131'; c.fillRect(-L+i*L/6,-12,L/6,24); } c.strokeStyle='#212529'; c.lineWidth=3; c.strokeRect(-L,-12,L,24);
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,0,18,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une BULLE de parole, pointe vers (px, py), centrée en (x, y) */
function bulleRa107P(c,x,y,txt,taille,px,py,{z=1,coul='#212529'}={}){ if(z<=0) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*1.1, h=taille*1.7, k=Math.min(1.08,z);
  c.translate(x,y); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.12,h/2-4); c.lineTo((px-x)/k,(py-y)/k); c.lineTo(w*.12,h/2-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.45); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-w*.12+3,h/2-8,w*.24-6,8); ecrire(c,txt,0,3,taille,coul); c.restore(); }
/* Un WAGON-DRAGON, de profil : (x, y) le centre, w de large ; coul = rouge ou bleu ; écailles jaunes sur le dos, deux roues ; q = un wagon « ? » en pointillés */
function wagonRa107P(c,x,y,w,coul,{z=1,q=false,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.08,z)*w/120; c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-72,-58,144,116,24); c.fill(); }
  if(q){ c.setLineDash([12,8]); c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.roundRect(-58,-36,116,66,16); c.stroke(); c.setLineDash([]); ecrire(c,'?',0,0,62,'#ffd43b'); c.restore(); return; }
  c.fillStyle='#ffd43b'; for(const d of [-36,-6,24]){ c.beginPath(); c.moveTo(d-12,-34); c.lineTo(d+2,-54); c.lineTo(d+16,-34); c.closePath(); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-58,-36,116,66,16); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.roundRect(-46,-26,92,16,8); c.fill();
  for(const d of [-32,32]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(d,34,13,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(d,34,5,0,7); c.fill(); } c.restore(); }
/* La TÊTE de dragon de la locomotive, tournée vers la droite (angle a) */
function teteDragonRa107P(c,x,y,s,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,30); c.quadraticCurveTo(-46,-40,10,-40); c.lineTo(56,-18); c.quadraticCurveTo(70,0,56,14); c.lineTo(-40,30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(-20,-36); c.lineTo(-34,-66); c.lineTo(-2,-40); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(14,-18,10,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(17,-18,5,0,7); c.fill();
  c.fillStyle='#ff8787'; c.beginPath(); c.moveTo(56,4); c.lineTo(76,0); c.lineTo(76,12); c.closePath(); c.fill(); c.restore(); }
/* JOSÉPHINE, opératrice : veste rouge à bande jaune, casquette rouge, un talkie-walkie ; derrière son pupitre à boutons (vert, rouge, jaune) */
function josephineRa107P(c,x,yBas,s){ persoRa107P(c,x,yBas,s,{haut:'#c92a2a',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon',brasG:[[-86,-300],[-70,-236]],brasD:[[92,-300],[120,-356]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#ffd43b'; c.fillRect(-62,-330,124,14);
  c.fillStyle='#c92a2a'; c.strokeStyle='#7d1414'; c.lineWidth=4; c.beginPath(); c.arc(0,-490,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(36,-490,40,9,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(108,-420,28,58,6); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(130,-420); c.lineTo(130,-446); c.stroke();
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.beginPath(); c.moveTo(-120,-250); c.lineTo(120,-250); c.lineTo(140,0); c.lineTo(-140,0); c.closePath(); c.fill(); c.stroke();
  for(const [bx,co] of [[-70,'#40c057'],[0,'#fa5252'],[70,'#fcc419']]){ c.fillStyle=co; c.beginPath(); c.arc(bx,-200,20,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Le PARC : ciel, la boucle des montagnes russes sur ses piliers, le train-dragon qui tourne dedans (tours = position) */
function parcRa107P(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; for(const [x,y] of [[60,90],[920,70]]){ c.beginPath(); c.arc(x,y,34,0,7); c.arc(x+40,y+6,28,0,7); c.arc(x-36,y+8,24,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(-140,600,1340,200); const O=[640,330], R=200;
  c.strokeStyle='#adb5bd'; c.lineWidth=14; for(const px of [480,800]){ c.beginPath(); c.moveTo(px,600); c.lineTo(O[0]+(px-O[0])*.5,O[1]+150); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=22; c.beginPath(); c.arc(O[0],O[1],R,0,7); c.stroke(); c.strokeStyle='#f76707'; c.lineWidth=10; c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=22; c.beginPath(); c.moveTo(-140,O[1]+R); c.lineTo(1200,O[1]+R); c.stroke(); c.strokeStyle='#f76707'; c.lineWidth=10; c.stroke();
  const a0=T*1.4; const W=[ROUGERa107P,ROUGERa107P,BLEUWRa107P,ROUGERa107P];
  W.forEach((co,i)=>{ const a=a0-(i+1)*.42, px=O[0]+Math.cos(a)*(R-46), py=O[1]+Math.sin(a)*(R-46); c.save(); c.translate(px,py); c.rotate(a+Math.PI/2); wagonRa107P(c,0,0,90,co); c.restore(); });
  const a=a0, px=O[0]+Math.cos(a)*(R-46), py=O[1]+Math.sin(a)*(R-46); teteDragonRa107P(c,px,py,.8,a+Math.PI/2); }

FILMS['si-alors-sinon']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.22, '01-si':8.425, '02-vrai':10.3, '03-faux':9.46, '04-question':17.41, '04b-reponse':16.425, '05-question':19.915, '05b-reponse':15.5, '06-appris':12.515, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['si-alors-sinon'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#titre{font-size:48px!important;white-space:nowrap;}'; document.head.append(s2); } /* le titre est long : il tient sur une ligne */
  const finTitre=m0('Joséphine')-.08, tMo=m0('montagnes'), tSe=m0('sécurité'), tAs=m0('assez'), tBa=m0('barrière'), tRe=m0('règle');
  const aSi=m1('Si'), aCe=m1('cent'), aPl=m1('plus'), aAl=m1('alors'), aOu=m1("s'ouvre"), aSn=m1('Sinon'), aRe=m1('reviens');
  const bCe=m2('Cent'), bEs=m2('Est-ce'), bVr=m2('Vrai'), bAl=m2('alors'), bOu=m2("s'ouvre");
  const cCe=m3('Cent'), cCe2=m3('Cent',2), cFa=m3('Faux'), cSn=m3('sinon'), cRe=m3('reviens');
  const dSa=mq1('Salomon'), dCe=mq1('cent'), dTo=mq1('tout'), dQu=mq1('Que');
  const rCe=mr1('cent',2), rCo=mr1('compte'), rVr=mr1('vrai'), rOu=mr1("s'ouvre"), rA=lettreT('04b-reponse','A'), rSe=mr1('seulement'), rCe3=mr1('cent',3), rB=mr1('impossible')-.7, rTj=mr1('toujours'), rCh=mr1('chose');
  const eW=[mq2('rouge'),mq2('rouge',2),mq2('bleu'),mq2('rouge',3),mq2('rouge',4),mq2('bleu',2),mq2('rouge',5)], eSu=mq2('suivant');
  const gMo=mr2('motif'), gBl=mr2('bleu'), gPo=mr2('poser'), gDx=mr2('deuxième'), gA=lettreT('05b-reponse','A'), gAp=mr2('après'), gRo=mr2('rouges'), gEt=mr2('Et'), gVe=mr2('vert'), gMo2=mr2('motif',2);
  const tA1=mA('Si'), tA2=mA('Si',2), tA3=mA('Et');
  const rep1=mr1('Cent')-.12, rep2=mr2('Le')-.12;
  /* la leçon : le bloc à gauche (x = −60, w = 640), la scène à droite : toise en 720, l'enfant en 860, la barrière (poteau en 1090) ; 3,2 px par cm, sol en 690 */
  const KP=3.2, SOL=690;
  const regle=(T,{lA=0,lS=0,t0=-1}={})=>({ tete:[[['si la taille est de',t0<0?aSi:t0],['120 cm',t0<0?aCe:t0,J]],[['ou plus,',t0<0?aPl:t0,J],['alors',t0<0?aAl:t0]]],
    alors:['ouvrir la barrière',t0<0?aOu:t0,BLBRa107P], sinon:[`dire «${NBSP}Reviens bientôt${NBSP}!${NBSP}»`,t0<0?aRe:t0,VIBRa107P], tSinon:t0<0?aSn:t0, lA, lS });
  const sceneRe=(c,T,h,{ouv=0,dit=-1,o={}}={})=>{ c.fillStyle='#2b4a38'; c.fillRect(640,SOL,520,30); toiseRa107P(c,720,SOL,KP,{tete:h}); if(h) enfantHRa107P(c,860,SOL,h,KP,o); barriereRa107P(c,1090,SOL,170,ouv);
    if(dit>=0&&T>=dit) bulleRa107P(c,940,180,`Reviens bientôt${NBSP}!`,40,1080,SOL-200,{z:zoom(T,dit,.35)}); };
  const FILLE={haut:'#f06595',bas:'#5f3dc4',peau:'#e0ac69',cheveux:'#b5651d',coupe:'long'}, GARS={haut:'#69db7c',bas:'#1864ab',peau:'#5c3a1e',cheveux:'#1a1008'}, SAL={haut:'#ffa94d',bas:'#343a40',peau:'#c68642',cheveux:'#3b2314'};
  const RANG=[[ROUGERa107P,ROUGERa107P,BLEUWRa107P],[ROUGERa107P,ROUGERa107P,BLEUWRa107P],[ROUGERa107P,null]];
  const train=(c,T,{cadres=[],lueurQ=0,rep=false}={})=>{ RANG.forEach((r,i)=>{ const y=210+i*128; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,y+52); c.lineTo(470,y+52); c.stroke();
      if(cadres[i]>0){ c.strokeStyle=`rgba(255,212,59,${Math.min(1,cadres[i])})`; c.lineWidth=6; c.beginPath(); c.roundRect(-40,y-68,510,136,20); c.stroke(); }
      r.forEach((co,j)=>{ const n=i*3+j, x=40+j*150; if(co) wagonRa107P(c,x,y,120,co,{z:T>=eW[n]?Math.min(1,zoom(T,eW[n],.35)):0}); else if(rep) wagonRa107P(c,x,y,120,ROUGERa107P,{lueur:lueurQ}); else if(T>=eSu) wagonRa107P(c,x,y,120,null,{q:true,z:zoom(T,eSu,.35)}); }); }); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'si… alors… sinon',520,62,62,ORANGE);
      apprisRa107P(c,T,1,-30,190,['vrai : je fais ce qui suit « alors »'],tA1,{taille:56,coul:'#8ce99a'});
      apprisRa107P(c,T,2,-30,360,['faux : je fais ce qui suit « sinon »'],tA2,{taille:56,coul:'#ffa8a8'});
      apprisRa107P(c,T,3,-30,530,['un motif : je cherche','ce qui se répète'],tA3,{taille:56,coul:'#ffd43b'});
      if(T>=tA3+.4){ const z=Math.min(1,zoom(T,tA3+.4,.35)); [ROUGERa107P,ROUGERa107P,BLEUWRa107P].forEach((co,i)=>wagonRa107P(c,780+i*120,610,100*z,co)); } }
    else if(T>=rep2){ /* le motif encadré : il faut un deuxième rouge */
      train(c,T,{cadres:[T>=gMo?1:0,T>=gBl?1:0,T>=gPo?.5:0],lueurQ:T>=gDx?1:0,rep:T>=gDx});
      if(T<gA) et(c,T,gMo,'rouge, rouge, bleu',215,80,56,VERT,1); else et(c,T,gA,`un deuxième rouge${NBSP}!`,215,80,50,VERT,1);
      piegeTA(c,T,'A',-54,596,['après deux rouges'],gA,gAp,gRo+.4,{taille:50}); piegeTA(c,T,'C',-54,680,['pas dans le motif'],gEt,gVe,gMo2+.4,{taille:50}); }
    else if(T>=q2){ /* les wagons : rouge, rouge, bleu… */
      train(c,T,{}); if(T<eSu) et(c,T,mq2('motif'),'un motif',215,80,56,BLEU); else et(c,T,eSu,`le suivant${NBSP}?`,215,80,56,ORANGE); }
    else if(T>=rep1){ /* 120 compte aussi : la barrière s'ouvre */
      const k=2.4; c.fillStyle='#2b4a38'; c.fillRect(-90,SOL,620,30); toiseRa107P(c,-20,SOL,k,{tete:120,haut:140}); enfantHRa107P(c,75,SOL,120,k,SAL); barriereRa107P(c,455,SOL,240,(T-rOu)/.8);
      if(T<rVr) et(c,T,rCo,'120 compte aussi',215,62,54,VERT,1); else et(c,T,rVr,`vrai : elle s’ouvre${NBSP}!`,215,62,54,VERT,1);
      piegeTA(c,T,'A',-54,160,['seulement en dessous de 120'],rA,rCe3,rCe3+.8,{taille:44,maxW:520}); piegeTA(c,T,'B',-54,250,['il y a toujours une action'],rB,rTj,rCh+.3,{taille:44,maxW:520}); }
    else if(T>=q1){ /* Salomon, 120 cm tout juste ; la règle au-dessus */
      blocSiRa107P(c,T,-80,80,580,{...regle(T,{t0:q1+.2}),taille:34,hb:58});
      const k=1.9; c.fillStyle='#2b4a38'; c.fillRect(-90,SOL,620,30); toiseRa107P(c,110,SOL,k,{tete:T>=dCe?120:null,haut:125}); if(T>=dSa) enfantHRa107P(c,200,SOL,120,k,SAL);
      if(T>=dSa) et(c,T,dSa,'Salomon',400,505,44,BLEU); if(T>=dCe) et(c,T,dCe,'120 cm',400,585,44,J); if(T>=dTo) et(c,T,dTo,'tout juste',400,665,44,ORANGE);
      if(T>=dQu) et(c,T,dQu,`que fait la barrière${NBSP}?`,215,42,44,ORANGE); }
    else if(T>=l3){ /* 110 cm : faux, sinon */
      blocSiRa107P(c,T,-60,160,640,{...regle(T,{t0:-9,lS:T>=cSn?1:0})}); sceneRe(c,T,110,{dit:cRe,o:GARS});
      if(T>=cCe) et(c,T,cCe,'110 cm',830,SOL-110*KP-60,44,J);
      if(T<cCe2) {} else if(T<cFa) et(c,T,cCe2,`120 ou plus${NBSP}?`,520,62,56,ORANGE); else et(c,T,cFa,`faux${NBSP}! → sinon`,520,62,58,RG,1); }
    else if(T>=l2){ /* 135 cm : vrai, alors */
      blocSiRa107P(c,T,-60,160,640,{...regle(T,{t0:-9,lA:T>=bAl?1:0})}); sceneRe(c,T,135,{ouv:(T-bOu)/.8,o:FILLE});
      if(T>=bCe) et(c,T,bCe,'135 cm',990,SOL-135*KP-60,48,J);
      if(T<bEs) {} else if(T<bVr) et(c,T,bEs,`120 ou plus${NBSP}?`,520,62,56,ORANGE); else et(c,T,bVr,`vrai${NBSP}! → alors`,520,62,58,VERT,1); }
    else if(T>=l1){ /* le bloc : si … alors … sinon */
      blocSiRa107P(c,T,-60,160,640,{...regle(T),z:zoom(T,aSi,.35)}); sceneRe(c,T,0,{ouv:(T-aOu)/.8,dit:aRe}); }
    else { /* l'accroche : les montagnes russes */
      parcRa107P(c,T); josephineRa107P(c,140,705,.7); barriereRa107P(c,1080,600,150,0);
      et(c,T,finTitre+.08,'Joséphine',140,280,52,BLEU);
      if(T<tSe) et(c,T,tMo,'les montagnes russes',520,62,56,VERT); else if(T<tAs) et(c,T,tSe,'la sécurité',520,62,56,ORANGE); else if(T<tBa) et(c,T,tAs,'assez grand pour monter',520,62,56,BLEU); else if(T<tRe) et(c,T,tBa,'une barrière automatique',520,62,56,ROSE); else et(c,T,tRe,'une règle bien précise',520,62,56,VERT); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Salomon : 120 cm.',dSa,dCe,mq1('centimètres')),ph(`Que fait la barrière${NBSP}?`,dQu,mq1('fait'),mq1('la'),mq1('barrière'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`Elle dit «${NBSP}Reviens bientôt${NBSP}!${NBSP}»`,'reviens'],['Elle ne fait rien','rien'],['Elle s’ouvre',"s'ouvre"]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('120 ou plus : vrai',rCe,mr1('ou'),mr1('plus'),rVr)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph(`De quelle couleur est le suivant${NBSP}?`,mq2('De'),mq2('quelle'),mq2('couleur'),mq2('est'),mq2('le'),eSu)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Bleu','bleu',3],['Rouge','rouge',6],['Vert','vert']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('un deuxième rouge',mr2('un'),gDx,gDx)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,aRe+1.2,'Si… alors…<br>sinon');
  return { clips,FIN,titre:"Les wagons de l'opératrice de montagnes russes",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
