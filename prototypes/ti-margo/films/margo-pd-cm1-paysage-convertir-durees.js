/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 66 : « Les images de la réalisatrice animalière » (micro duree_convertir), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-convertir-durees-paysage.json.
   Jeanne, réalisatrice animalière (pull kaki, grosse caméra sur trépied, cabane de branches). 60 minutes font 1 heure, 60 secondes font 1 minute : jamais 100.
   Les durées sont des PELLICULES à l'échelle (une case = 5 min) et des CHRONOS (un tour = 60 s).
   Q1 : 2 h 40 min = ? min → A 160 (B : 1 h = 100 min ; C : 2 + 40). Q2 : 200 s = ? → B 3 min 20 s (A : 1 min = 100 s ; C : 2 au lieu de 20).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd66P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd66P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd66P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const KAKIPd66P='#7d8a3c';
/* La CAMÉRA sur son trépied, dans le repère de Jeanne (x, yBas, s) : l'œilleton est sur l'œil droit de Jeanne (y = −464 × s), l'objectif vise à droite jusqu'à x + 300 × s */
function cameraPd66P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(108,-424); c.lineTo(28,-4); c.moveTo(108,-424); c.lineTo(192,-4); c.moveTo(108,-424); c.lineTo(118,-4); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(84,-432,48,12,4); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(6,-480,46,32,9); c.fill();
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(48,-508,126,86,12); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(72,-528,82,18,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(160,-494,6,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.rect(174,-492,90,54); c.fill(); c.fillStyle='#868e96'; for(const k of [192,222,248]) c.fillRect(k,-492,8,54);
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(262,-500); c.lineTo(302,-516); c.lineTo(302,-414); c.lineTo(262,-430); c.closePath(); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(302,-465,8,46,0,0,7); c.fill(); c.restore(); }
/* JEANNE, la réalisatrice animalière : pull kaki, cheveux longs ; cam = l'œil collé à sa caméra (sinon les bras le long du corps). Hauteur 520 × s. */
function jeannePd66P(c,x,yBas,s,{cam=true}={}){ persoPd66P(c,x,yBas,s,{haut:KAKIPd66P,bas:'#4a4632',bottes:'#5c3d1e',peau:'#f1c27d',cheveux:'#7a4a1e',coupe:'long',
    brasG:cam?[[-86,-300],[-50,-250]]:null,brasD:cam?[[96,-330],[110,-418]]:null}); if(cam) cameraPd66P(c,x,yBas,s); }
/* La CABANE de branches (l'affût) : (x, yBas), s ; devant = le muret de branches devant Jeanne (jusqu'à sa taille), sinon les perches derrière elle */
function cabanePd66P(c,x,yBas,s,devant){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  const feuilles=(pts,r)=>{ for(const [a,b,k] of pts){ c.fillStyle=k%2?'#2f6b3a':'#3f8a4a'; c.beginPath(); c.ellipse(a,b,r,r*.6,(a%7)*.2,0,7); c.fill(); } };
  if(!devant){ c.strokeStyle='#6d4c2f'; c.lineWidth=16; for(const [a,b] of [[-240,-6],[240,-6],[-130,-6],[140,-6]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a>0?-14:14,-640); c.stroke(); }
    feuilles([[-180,-150,1],[-150,-280,2],[-110,-400,1],[-70,-520,2],[180,-150,2],[150,-280,1],[112,-400,2],[70,-520,1],[0,-610,2]],46); }
  else { c.strokeStyle='#7a5230'; c.lineWidth=20; for(let k=0;k<5;k++){ const y=-30-k*52; c.beginPath(); c.moveTo(-215+k*6,y); c.lineTo(215-k*8,y-6); c.stroke(); }
    feuilles([[-190,-250,1],[-120,-262,2],[-40,-258,1],[50,-262,2],[130,-256,1],[196,-248,2],[-200,-120,2],[205,-110,1]],34); }
  c.restore(); }
/* Un CERF de profil : (x, yBas), s, sens = 1 (tête à droite) ou −1 ; pas = la phase de la marche (les pattes se balancent). Hauteur 500 × s (bois compris), largeur −135 → 190 × s */
function cerfPd66P(c,x,yBas,s,sens=1,pas=null){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineCap='round'; c.lineJoin='round'; const P='#a0603a';
  for(const [lx,ph,fonce] of [[-60,Math.PI,1],[90,0,1],[-88,0,0],[66,Math.PI,0]]){ const a=pas===null?0:Math.sin(pas+ph)*.28; c.save(); c.translate(lx,-178); c.rotate(a); c.fillStyle=fonce?'#7a4526':P; c.beginPath(); c.roundRect(-9,0,18,170,8); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-10,164,20,14,4); c.fill(); c.restore(); }
  c.fillStyle=P; c.beginPath(); c.ellipse(0,-218,128,58,0,0,7); c.fill(); c.fillStyle='#d9a877'; c.beginPath(); c.ellipse(4,-180,92,20,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-120,-232,16,26,0,0,7); c.fill(); c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(-130,-246,8,13,.3,0,7); c.fill();
  c.strokeStyle=P; c.lineWidth=54; c.beginPath(); c.moveTo(84,-236); c.lineTo(132,-332); c.stroke();
  c.strokeStyle='#e9d8a6'; c.lineWidth=9; for(const d of [0,22]){ c.beginPath(); c.moveTo(134+d,-376); c.quadraticCurveTo(120+d,-440,92+d,-492); c.moveTo(124+d,-420); c.lineTo(150+d,-446); c.moveTo(108+d,-458); c.lineTo(134+d,-486); c.moveTo(98+d,-480); c.lineTo(74+d,-508); c.stroke(); }
  c.fillStyle=P; c.save(); c.translate(156,-352); c.rotate(.42); c.beginPath(); c.ellipse(0,0,48,25,0,0,7); c.fill(); c.fillStyle='#3b2314'; c.beginPath(); c.ellipse(40,3,11,10,0,0,7); c.fill(); c.restore();
  c.fillStyle=P; c.beginPath(); c.ellipse(120,-372,24,10,-.5,0,7); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(120,-372,13,5,-.5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(150,-366,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(152,-368,1.8,0,7); c.fill(); c.restore(); }
/* Un RENARD debout de profil : (x, yBas), s, sens. Largeur −165 → 135 × s, hauteur 150 × s */
function renardPd66P(c,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; const R='#e8590c';
  c.save(); c.translate(-58,-62); c.rotate(.42); c.fillStyle=R; c.beginPath(); c.ellipse(-52,0,58,22,0,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-100,0,16,14,0,0,7); c.fill(); c.restore();
  c.fillStyle='#5c2d12'; for(const lx of [-44,-22,34,56]){ c.beginPath(); c.roundRect(lx-6,-46,12,46,5); c.fill(); }
  c.fillStyle=R; c.beginPath(); c.ellipse(0,-62,72,30,0,0,7); c.fill(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(16,-44,44,12,0,0,7); c.fill();
  c.fillStyle=R; c.beginPath(); c.ellipse(58,-82,26,28,0,0,7); c.fill(); c.beginPath(); c.ellipse(80,-100,30,24,0,0,7); c.fill();
  c.beginPath(); c.moveTo(96,-112); c.lineTo(134,-92); c.lineTo(98,-84); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(96,-88,22,9,.1,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(133,-92,5,0,7); c.fill(); c.beginPath(); c.arc(90,-106,4.5,0,7); c.fill();
  for(const [a,b] of [[62,72],[80,92]]){ c.fillStyle=R; c.beginPath(); c.moveTo(a,-116); c.lineTo(a+6,-150); c.lineTo(b,-118); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(a+3,-136); c.lineTo(a+6,-150); c.lineTo(a+10,-137); c.closePath(); c.fill(); }
  c.restore(); }
/* La FORÊT et sa clairière (l'accroche) */
function foretPd66P(c){ c.fillStyle='#b8dfc0'; c.fillRect(-140,-60,1340,860);
  c.fillStyle='rgba(255,250,210,.35)'; for(const a of [300,620,900]){ c.beginPath(); c.moveTo(a-40,-60); c.lineTo(a+40,-60); c.lineTo(a+190,600); c.lineTo(a+40,600); c.closePath(); c.fill(); }
  for(const [a,b,r] of [[-60,330,150],[120,300,130],[330,340,140],[560,310,150],[780,330,140],[990,300,150],[1150,340,130]]){ c.fillStyle='#5b4332'; c.fillRect(a-14,b,28,260); c.fillStyle='#5f9e6e'; c.beginPath(); c.ellipse(a,b,r*.8,r,0,0,7); c.fill(); c.fillStyle='#4c8a5c'; c.beginPath(); c.ellipse(a+30,b+20,r*.5,r*.6,0,0,7); c.fill(); }
  c.fillStyle='#8fbf5a'; c.beginPath(); c.moveTo(-140,560); c.quadraticCurveTo(520,500,1200,560); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill();
  c.strokeStyle='#5c8f32'; c.lineWidth=4; c.lineCap='round'; for(const [a,b] of [[-40,640],[400,600],[560,690],[700,615],[1080,650],[300,700]]){ for(const d of [-10,0,10]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+d*1.4,b-24); c.stroke(); } } }
/* Un SOL d'herbe sous une scène de l'ardoise : de x0 à x1, à la hauteur y */
function solPd66P(c,x0,x1,y){ c.save(); c.fillStyle='#69b34c'; c.beginPath(); c.roundRect(x0,y,x1-x0,18,9); c.fill(); c.restore(); }
/* Une PELLICULE : une case = 5 minutes (ou 5 secondes), longueur minutes × ppm, à l'échelle ; coul = couleur des cases (ou fonction du n° de case) ; u = elle se déroule (0 → 1) */
function pelliculePd66P(c,x,y,minutes,ppm,h,{coul='#74c0fc',u=1,lueur=0}={}){ if(u<=0) return; const W=minutes*ppm, w=W*Math.min(1,u), fw=5*ppm; c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-10,y-h/2-10,w+20,h+20,12); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y-h/2,w,h,6); c.fill();
  for(let i=0;i<minutes/5;i++){ const fx=x+i*fw; if(fx+fw>x+w+.5) break; c.fillStyle=typeof coul==='function'?coul(i):coul; c.fillRect(fx+3,y-h*.3,fw-6,h*.6);
    c.fillStyle='#f8f9fa'; c.fillRect(fx+fw*.32,y-h*.44,fw*.36,h*.09); c.fillRect(fx+fw*.32,y+h*.35,fw*.36,h*.09); }
  c.restore(); }
/* Une ACCOLADE sous (ou sur) un morceau, de x0 à x1, depuis la hauteur y, et son texte ; z = apparition */
function accoladePd66P(c,x0,x1,y,txt,coul,taille=50,{dessus=false,z=1}={}){ if(z<=0) return; const sg=dessus?-1:1, m=(x0+x1)/2; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+4,y+sg*14); c.lineTo(x1-4,y+sg*14); c.lineTo(x1-4,y); c.moveTo(m,y+sg*14); c.lineTo(m,y+sg*26); c.stroke(); c.restore();
  if(txt) ecrire(c,txt,m,y+sg*(26+taille*.62),taille*Math.min(1.08,z),coul); }
/* Un CHRONO : centre (x, y), rayon r ; sec = les secondes passées (60 = un tour complet, la part balayée se colore) */
function chronoPd66P(c,x,y,r,sec,{z=1,coul='rgba(255,169,77,.85)'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-r*.16,-r*1.34,r*.32,r*.26,4); c.fill(); c.fillRect(-r*.08,-r*1.12,r*.16,r*.1);
  c.save(); c.rotate(.75); c.fillRect(-r*.08,-r*1.24,r*.16,r*.18); c.restore();
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,0,r*1.08,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=Math.max(2,r*.03); c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  const s=Math.max(0,Math.min(60,sec)); if(s>0){ c.fillStyle=coul; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*.94,-Math.PI/2,-Math.PI/2+s/60*2*Math.PI); c.closePath(); c.fill(); }
  c.lineCap='round'; for(let j=0;j<60;j++){ const a=j/60*2*Math.PI, g=j%5===0, l=g?r*.14:r*.06; c.strokeStyle='#343a40'; c.lineWidth=g?r*.035:r*.014; c.beginPath(); c.moveTo(Math.sin(a)*(r*.94-l),-Math.cos(a)*(r*.94-l)); c.lineTo(Math.sin(a)*r*.94,-Math.cos(a)*r*.94); c.stroke(); }
  for(const n of [15,30,45,60]){ const a=n/60*2*Math.PI; ecrire(c,String(n),Math.sin(a)*r*.62,-Math.cos(a)*r*.62+2,r*.24,'#212529'); }
  const a=s/60*2*Math.PI; c.strokeStyle='#e03131'; c.lineWidth=r*.05; c.beginPath(); c.moveTo(-Math.sin(a)*r*.12,Math.cos(a)*r*.12); c.lineTo(Math.sin(a)*r*.82,-Math.cos(a)*r*.82); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
/* L'ÉCRAN de montage : coin (x, y), w, h ; le renard dans l'image, une bande de temps en bas */
function ecranPd66P(c,x,y,w,h){ c.save(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x+w*.42,y+h,w*.16,h*.16); c.fill(); c.beginPath(); c.roundRect(x+w*.28,y+h*1.14,w*.44,h*.06,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.fillStyle='#a9d8b8'; c.fillRect(x+12,y+12,w-24,h*.68); c.fillStyle='#8fbf5a'; c.fillRect(x+12,y+12+h*.48,w-24,h*.2);
  c.save(); c.beginPath(); c.rect(x+12,y+12,w-24,h*.68); c.clip(); renardPd66P(c,x+w*.5,y+12+h*.62,h*.0024,1); c.restore();
  c.fillStyle='#495057'; c.fillRect(x+12,y+h*.8+12,w-24,h*.12); c.fillStyle='#ffa94d'; c.fillRect(x+12,y+h*.8+12,(w-24)*.4,h*.12); c.fillStyle='#e03131'; c.fillRect(x+12+(w-24)*.4-3,y+h*.78+8,6,h*.18); c.restore(); }

FILMS['convertir-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.39, '01-heures-minutes':13.55, '02-minutes-heures':12.215, '03-secondes':11.84, '04-question':18.34, '04b-reponse':15.245, '05-question':16.8, '05b-reponse':15.645, '06-appris':10.29, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['convertir-durees'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const U=s=>s.split(' ').join(NBSP), BLC='#74c0fc', ORC='#ffc078';
  const finTitre=m0('Jeanne')-.08, tFi=m0('filme'), tAn=m0('animaux'), tHe=m0('heures'), tBo=m0('bouger'), tBr=m0('bruit'), tSe=m0('secondes');
  const a1=m1('Une'), a60=m1('soixante'), aMi=m1('minutes'), a2=m1('deux'), a2b=m1('deux',2), aF=m1('fois'), a60b=m1('soixante',2), a120=m1('cent'), a3=m1('trois'), a25=m1('vingt-cinq'), a180=m1('cent',2), aP=m1('plus'), a25b=m1('vingt-cinq',2), a205=m1('deux',3);
  const b135=m2('cent'), bCe=m2('cerf'), bMi=m2('minutes'), b60=m2('soixante'), bP=m2('plus'), b60b=m2('soixante',2), b120=m2('cent',2), bH=m2('heures'), bRe=m2('reste'), b15=m2('quinze'), b2h=m2('deux',2);
  const c1=m3('une'), c60=m3('soixante'), cSe=m3('secondes',2), c4=m3('Quatre'), cFi=m3('film'), c4b=m3('Quatre',2), cF=m3('fois'), c60b=m3('soixante',2), c240=m3('deux');
  const qRe=mq1('renard'), qAt=mq1('attend'), qDeux=mq1('deux'), q40=mq1('quarante'), qCo=mq1('Combien'), qMi=mq1('minutes');
  const R1=w=>lettreT('04b-reponse',w), d2=mr1('Deux'), dF=mr1('fois'), d60=mr1('soixante'), d120=mr1('cent'), dP=mr1('Plus'), d40=mr1('quarante'), d160=mr1('cent',2), dB=R1('B'), dCr=mr1('croit'), dMi=mr1('minutes',2), dC=R1('C'), dAj=mr1('ajoute'), dHe=mr1('heures');
  const eFi=mq2('film'), e200=mq2('deux'), eCo=mq2('Combien'), eMi=mq2('minutes'), eSe=mq2('secondes',2);
  const R2=w=>lettreT('05b-reponse',w), f3=mr2('Trois'), fF=mr2('fois'), f60=mr2('soixante'), f180=mr2('cent'), fRe=mr2('reste'), f20=mr2('vingt'), f3b=mr2('trois',2), f20b=mr2('vingt',2), fA=R2('A'), fCr=mr2('croit'), fSe=mr2('secondes',2), fC=R2('C'), fTr=mr2('trompe'), fDe=mr2('deux');
  const tA1=mA('Une'), tA2=mA('Une',2), tA3=mA('Je'), rep1=d2-.12, rep2=f3-.12;
  /* une rangée de pellicules centrée en cx : items = [[minutes, instant, couleur]] ; renvoie [[x début, x fin]] */
  const rangee=(c,T,cx,y,items,ppm,h,gap)=>{ const W=items.reduce((a,[m])=>a+m*ppm,0)+gap*(items.length-1); let x=cx-W/2; const X=[];
    for(const [m,t,coul] of items){ X.push([x,x+m*ppm]); pelliculePd66P(c,x,y,m,ppm,h,{coul,u:(T-t)/.45}); x+=m*ppm+gap; } return X; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les paquets de 60',520,62,60,ORANGE); apprisPd66P(c,T,1,-30,200,[U('1 h = 60 min')],tA1,{taille:72,coul:'#74c0fc'});
      apprisPd66P(c,T,2,-30,340,[U('1 min = 60 s')],tA2,{taille:72});
      apprisPd66P(c,T,3,-30,500,['des paquets de 60,',`jamais de 100${NBSP}!`],tA3,{taille:66,coul:'#ffd43b'});
      chronoPd66P(c,T>=tA2?920:2000,340,72,60,{z:zoom(T,tA2,.35)}); pelliculePd66P(c,640,200,60,6,64,{coul:BLC,u:(T-tA1)/.45}); }
    else if(T>=rep2){ /* 3 × 60 = 180 ; 200 − 180 = 20 ; 3 min 20 s */
      ligneTA(c,T,215,72,[['3',f3],['×',fF,J],['60',f60],['=',f180-.05],[U('180 s'),f180]],92,{maxW:600});
      for(let i=0;i<4;i++){ const t=i<3?f3+i*.2:fRe; if(T<t) continue; chronoPd66P(c,20+i*130,206,46,i<3?60*Math.min(1,(T-t)/.5):20*Math.min(1,(T-t)/.5),{z:zoom(T,t,.3),coul:i<3?'rgba(116,192,252,.85)':'rgba(255,169,77,.9)'}); }
      ligneTA(c,T,215,322,[['200',fRe],['−',fRe,J],['180',fRe],['=',f20-.05],[U('20 s'),f20]],92,{maxW:600});
      ligneTA(c,T,215,432,[[U('3 min'),f3b,OK],[U('20 s'),f20b,OK]],104,{maxW:600});
      piegeTA(c,T,'A',-54,560,[U('1 min = 100 s :'),U('faux !')],fA,fCr,fSe+.3,{taille:54}); piegeTA(c,T,'C',-54,670,[U('20, pas 2 !')],fC,fTr,fDe+.3,{taille:56}); }
    else if(T>=q2){ /* le film monté : 200 s */
      et(c,T,eFi,'son petit film',215,62,54,BLEU);
      ligneTA(c,T,215,175,[[U('200 s'),e200]],116);
      ligneTA(c,T,215,292,[['=',eMi],[U('? min'),eMi,J],[U('? s'),eMi,J]],96,{maxW:600});
      ecranPd66P(c,200,410,306,196); jeannePd66P(c,-30,700,.56); solPd66P(c,-80,520,700); }
    else if(T>=rep1){ /* 2 × 60 = 120 ; 120 + 40 = 160 */
      ligneTA(c,T,215,78,[['2',d2],['×',dF,J],['60',d60],['=',d120-.05],['120',d120]],100,{maxW:600});
      ligneTA(c,T,215,192,[['120',dP],['+',dP,J],['40',d40],['=',d160-.05],[U('160 min'),d160,OK]],96,{maxW:600});
      const X=rangee(c,T,215,300,[[60,d60,BLC],[60,d60+.25,BLC],[40,d40,ORC]],3.3,56,12);
      X.forEach(([a,b],i)=>{ const t=i<2?d60+.25*i:d40; if(T>=t+.3) ecrire(c,i<2?U('1 h'):U('40 min'),(a+b)/2,360,44,i<2?BLC:ORC); });
      piegeTA(c,T,'B',-54,500,[U('1 h = 100 min :'),U('faux !')],dB,dCr,dMi+.3,{taille:54}); piegeTA(c,T,'C',-54,640,['2 + 40',`sans convertir`],dC,dAj,dHe+.3,{taille:54}); }
    else if(T>=q1){ /* Jeanne attend le renard */
      et(c,T,qAt,'attente',215,62,54,ORANGE);
      ligneTA(c,T,215,172,[[U('2 h'),qDeux],[U('40 min'),q40]],108,{maxW:600});
      ligneTA(c,T,240,288,[['=',qCo],[U('? min'),qMi,J]],100,{maxW:600});
      solPd66P(c,-80,520,700); cabanePd66P(c,55,700,.6,false); jeannePd66P(c,55,700,.6); cabanePd66P(c,55,700,.6,true);
      if(T>=qRe){ renardPd66P(c,372,700,.75,-1); et(c,T,qRe,'le renard',380,520,50,ROSE); } }
    else if(T>=l3){ /* les secondes : un tour de chrono = 60 s */
      ligneTA(c,T,520,78,[[U('1 min'),c1],['=',c60-.05],[U('60 s'),c60]],104);
      if(T<c4) chronoPd66P(c,520,400,170,60*Math.max(0,Math.min(1,(T-c1-.2)/1.6)),{z:zoom(T,c1,.4)});
      else { for(let i=0;i<4;i++){ const t=c4+i*.22, x=520+(i-1.5)*250; if(T<t) continue; chronoPd66P(c,x,340,95,60*Math.min(1,(T-t)/.5),{z:zoom(T,t,.3)}); if(T>=c60b) ecrire(c,U('60 s'),x,490,54,BLC); }
        et(c,T,cFi,'4 min de film',520,172,50,BLEU);
        ligneTA(c,T,520,612,[[U('4 min'),c4],['=',c4b-.05],['4',c4b],['×',cF,J],['60',c60b],['=',c240-.05],[U('240 s'),c240,OK]],100,{maxW:1150}); } }
    else if(T>=l2){ /* 135 min : deux paquets de 60, il reste 15 */
      ligneTA(c,T,520,78,[[U('135 min'),b135]],112);
      if(T>=bCe){ solPd66P(c,850,1110,330); cerfPd66P(c,975,330,.42,-1); }
      const ppm=5.6, x0=40, coul=i=>i<12?(T>=b60?BLC:'#ced4da'):i<24?(T>=b60b?BLC:'#ced4da'):(T>=bRe?ORC:'#ced4da');
      pelliculePd66P(c,x0,240,135,ppm,80,{coul,u:(T-b135)/Math.max(.4,bMi-b135)});
      if(T>=b60) accoladePd66P(c,x0,x0+60*ppm,290,'60',BLC,50,{z:zoom(T,b60,.3)}); if(T>=b60b) accoladePd66P(c,x0+60*ppm,x0+120*ppm,290,'60',BLC,50,{z:zoom(T,b60b,.3)});
      if(T>=bH){ ecrire(c,U('1 h'),x0+30*ppm,168,52*Math.min(1.08,zoom(T,bH,.3)),BLC); ecrire(c,U('1 h'),x0+90*ppm,168,52*Math.min(1.08,zoom(T,bH+.15,.3)),BLC); }
      if(T>=b15) accoladePd66P(c,x0+120*ppm,x0+135*ppm,290,'15',ORC,50,{z:zoom(T,b15,.3)});
      ligneTA(c,T,520,440,[['60',b60],['+',bP,J],['60',b60b],['=',b120-.05],['120',b120]],96);
      ligneTA(c,T,520,550,[['135',bRe],['−',bRe,J],['120',bRe],['=',b15-.05],['15',b15]],96);
      if(T>=b2h) ligneTA(c,T,520,655,[[U('2 h'),b2h,OK],[U('15 min'),m2('quinze',2),OK]],104); }
    else if(T>=l1){ /* des paquets de 60 minutes */
      ligneTA(c,T,520,74,[[U('1 h'),a1],['=',a60-.05],[U('60 min'),a60]],84);
      ligneTA(c,T,520,184,[[U('2 h'),a2],['=',a2b-.05],['2',a2b],['×',aF,J],['60',a60b],['=',a120-.05],[U('120 min'),a120]],84);
      ligneTA(c,T,520,294,[[U('3 h'),a3],[U('25 min'),a25],['=',a180-.05],['180',a180],['+',aP,J],['25',a25b],['=',a205-.05],[U('205 min'),a205,OK]],84,{maxW:1180});
      const ppm=4, y=480;
      if(T<a2){ const X=rangee(c,T,520,y,[[60,a1,BLC]],ppm,70,22); if(T>=a60) accoladePd66P(c,X[0][0],X[0][1],530,U('60 min'),BLC,52,{z:zoom(T,a60,.3)}); if(T>=a1+.4) ecrire(c,U('1 h'),520,404,52,BLC); }
      else if(T<a3){ const X=rangee(c,T,520,y,[[60,a2,BLC],[60,a2+.25,BLC]],ppm,70,22); X.forEach(([p,q],i)=>{ if(T>=a2+.25*i+.4) ecrire(c,U('1 h'),(p+q)/2,404,52,BLC); if(T>=a60b) ecrire(c,'60',(p+q)/2,566,50*Math.min(1.08,zoom(T,a60b+.1*i,.3)),BLC); });
        if(T>=a120) accoladePd66P(c,X[0][0],X[1][1],612,U('120 min'),'#ffffff',54,{z:zoom(T,a120,.3)}); }
      else { const X=rangee(c,T,520,y,[[60,a3,BLC],[60,a3+.15,BLC],[60,a3+.3,BLC],[25,a25,ORC]],ppm,70,22);
        X.forEach(([p,q],i)=>{ const t=i<3?a3+.15*i:a25; if(T>=t+.4) ecrire(c,i<3?U('1 h'):U('25 min'),(p+q)/2,404,i<3?52:44,i<3?BLC:ORC); });
        if(T>=a180) accoladePd66P(c,X[0][0],X[2][1],530,'180',BLC,50,{z:zoom(T,a180,.3)}); if(T>=a25b) accoladePd66P(c,X[3][0],X[3][1],530,'25',ORC,50,{z:zoom(T,a25b,.3)});
        if(T>=a205) accoladePd66P(c,X[0][0],X[3][1],622,U('205 min'),OK,54,{z:zoom(T,a205,.3)}); } }
    else { /* l'accroche : la cabane de branches dans la forêt */
      foretPd66P(c); const u=Math.max(0,Math.min(1,(T-tAn+.4)/6.5)), xc=1060-250*u;
      cabanePd66P(c,150,690,.85,false); jeannePd66P(c,150,690,.85); cabanePd66P(c,150,690,.85,true);
      cerfPd66P(c,xc,672,.8,-1,u>0&&u<1?T*5:null);
      et(c,T,finTitre+.08,'Jeanne',150,70,58,BLEU);
      if(T<tHe) et(c,T,tFi,'elle filme les animaux',640,70,54,VERT); else if(T<tBo) et(c,T,tHe,`des heures${NBSP}!`,640,70,58,ORANGE); else if(T<tSe) et(c,T,tBo,'sans bouger, sans bruit',640,70,54,ROSE); else et(c,T,tSe,`quelques secondes${NBSP}!`,700,70,56,BLEU,1);
      et(c,T,tAn,'un cerf',xc-10,180,52,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph(`Combien de minutes${NBSP}?`,qCo,mq1('de'),qMi)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`160${NBSP}min`,'cent'],[`240${NBSP}min`,'deux',2],[`42${NBSP}min`,'quarante-deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`160${NBSP}minutes`,d160)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de minutes',eCo,mq2('de'),eMi),ph(`et de secondes${NBSP}?`,mq2('et'),mq2('de',2),eSe)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`2${NBSP}min`,'deux',2],[`3${NBSP}min${NBSP}20${NBSP}s`,'trois'],[`3${NBSP}min${NBSP}2${NBSP}s`,'trois',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`3${NBSP}min${NBSP}20${NBSP}s`,f3b)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+12.5,'Convertir<br>des durées');
  return { clips,FIN,titre:"Les images de la réalisatrice animalière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
