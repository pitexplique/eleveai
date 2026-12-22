/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 52 : « Les rapaces de la fauconnière » (micro algebre_completer_egalite), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-completer-egalite-paysage.json.
   Anouk, fauconnière. 55 + ? = 90 → 35 ; 6 × ? = 54 → 9 ; 14 + 10 = 16 + ? → 24 − 16 = 8.
   Q1 : ? − 15 = 40 ; A 40, B 25, C 55 → C. Q2 : 28 + 12 = 25 + ? ; A 15, B 65, C 40 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al52P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl52P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAl52P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un RAPACE perché, de profil : 'faucon' (gris, moustache noire) ou 'buse' (brune) ; (x, yBas) les serres, s (hauteur 125 × s) */
function rapaceAl52P(c,x,yBas,s,{type='faucon',sens=1,z=1}={}){ if(z<=0) return; const k=Math.min(1.08,z)*s, F=type==='faucon', dos=F?'#5f6f7f':'#7a4a24', ventre=F?'#f1e3c8':'#e9d3b0', tete=F?'#4a5563':'#7a4a24'; c.save(); c.translate(x,yBas); c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#f59f00'; c.lineWidth=5; c.beginPath(); c.moveTo(-6,-24); c.lineTo(-8,-2); c.moveTo(6,-24); c.lineTo(8,-2); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=3; for(const a of [-8,8]){ c.beginPath(); c.moveTo(a-6,0); c.lineTo(a+6,0); c.stroke(); }
  c.fillStyle=dos; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-14,-42); c.lineTo(-24,-4); c.lineTo(2,-4); c.lineTo(2,-42); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=ventre; c.beginPath(); c.ellipse(2,-60,26,40,0,0,7); c.fill(); c.stroke(); c.strokeStyle=F?'#868e96':'#a0522d'; c.lineWidth=2.5; for(const [a,b] of [[8,-46],[16,-58],[4,-66],[12,-78],[-2,-50],[18,-40]]){ c.beginPath(); c.arc(a,b,4,0,Math.PI); c.stroke(); }
  c.fillStyle=dos; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.ellipse(-8,-60,17,38,.16,0,7); c.fill(); c.stroke();
  c.fillStyle=tete; c.beginPath(); c.arc(8,-106,22,0,7); c.fill(); c.stroke(); if(F){ c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(14,-98,10,9,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(12,-104); c.lineTo(17,-104); c.lineTo(14,-88); c.closePath(); c.fill(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(17,-110,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(18,-110,4,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(19,-112,1.4,0,7); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(26,-112); c.lineTo(31,-108); c.lineTo(28,-102); c.closePath(); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.moveTo(29,-110); c.quadraticCurveTo(40,-106,34,-94); c.lineTo(28,-100); c.closePath(); c.fill(); c.restore(); }
/* Une CHOUETTE effraie, de face : (x, yBas), s (hauteur 145 × s) */
function chouetteAl52P(c,x,yBas,s,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k); c.strokeStyle='#212529'; c.lineWidth=2.5;
  c.fillStyle='#f59f00'; for(const a of [-12,12]){ c.beginPath(); c.ellipse(a,-3,9,5,0,0,7); c.fill(); }
  c.fillStyle='#c8a37a'; c.beginPath(); c.ellipse(0,-58,38,52,0,0,7); c.fill(); c.stroke(); c.fillStyle='#a47148'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*30,-58,13,40,sg*.12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#fdf6e3'; c.beginPath(); c.ellipse(0,-50,24,36,0,0,7); c.fill(); c.fillStyle='#a47148'; for(const [a,b] of [[-8,-60],[8,-52],[-4,-38],[10,-30],[-10,-26]]){ c.beginPath(); c.arc(a,b,2.4,0,7); c.fill(); }
  c.fillStyle='#c8a37a'; c.beginPath(); c.arc(0,-114,36,0,7); c.fill(); c.stroke(); c.fillStyle='#fdf6e3'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*14,-112,17,23,0,0,7); c.fill(); }
  for(const sg of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(sg*14,-116,7.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*14+2.5,-118.5,2.2,0,7); c.fill(); }
  c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(-4,-104); c.lineTo(4,-104); c.lineTo(0,-94); c.closePath(); c.fill(); c.restore(); }
/* Un FAUCON en vol, ailes ouvertes : (x, y) le centre, s, a = le battement */
function fauconVolAl52P(c,x,y,s,a,sens=1){ c.save(); c.translate(x,y); c.scale(sens*s,s); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=2.5; const h=Math.sin(a);
  c.fillStyle='#5f6f7f'; c.beginPath(); c.moveTo(-26,-4); c.lineTo(-52,-12); c.lineTo(-52,10); c.lineTo(-26,4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-14,-2); c.lineTo(14,-2); c.quadraticCurveTo(10,-34*h,-18+h*8,-6-58*h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f1e3c8'; c.beginPath(); c.ellipse(0,0,30,12,0,0,7); c.fill(); c.stroke(); c.fillStyle='#4a5563'; c.beginPath(); c.arc(30,-6,12,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(40,-8); c.lineTo(48,-4); c.lineTo(40,0); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(34,-8,2.4,0,7); c.fill();
  c.fillStyle='#4a5563'; c.beginPath(); c.moveTo(-10,0); c.lineTo(12,0); c.quadraticCurveTo(8,26*h,-14-h*6,4+44*h); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un PERCHOIR : poteau et barre ; l'oiseau se pose à yBas − h */
function perchoirAl52P(c,x,yBas,h,w=100){ c.save(); c.fillStyle='#8a5a2b'; c.strokeStyle='#3b2314'; c.lineWidth=3; c.beginPath(); c.rect(x-7,yBas-h,14,h); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w/2,yBas-h-6,w,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-34,yBas-10,68,12,5); c.fill(); c.stroke(); c.restore(); }
/* Anouk, la fauconnière : veste kaki, cheveux longs, GROS GANT de cuir à la main gauche (à droite de l'image) ; faucon = un faucon posé sur le gant */
function anoukAl52P(c,x,yBas,s,{faucon=true}={}){ persoAl52P(c,x,yBas,s,{haut:'#6b7f3a',bas:'#5c4430',bottes:'#3b2314',peau:'#e0ac69',cheveux:'#b5651d',coupe:'long',brasD:[[110,-300],[150,-372]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=38; c.beginPath(); c.moveTo(106,-294); c.lineTo(150,-372); c.stroke(); c.strokeStyle='#a0682d'; c.lineWidth=31; c.stroke(); c.fillStyle='#a0682d'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.arc(152,-378,24,0,7); c.fill(); c.stroke(); c.restore();
  if(faucon) rapaceAl52P(c,x+152*s,yBas-400*s,s*.95,{type:'faucon'}); }
/* La PRAIRIE au pied du château */
function prairieAl52P(c){ c.fillStyle='#bfe3ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#adb5bd'; c.strokeStyle='#6c757d'; c.lineWidth=4; c.beginPath(); c.rect(780,250,260,260); c.fill(); c.stroke(); for(const t of [760,1000]){ c.beginPath(); c.rect(t,180,70,330); c.fill(); c.stroke(); for(let k=0;k<3;k++){ c.beginPath(); c.rect(t+k*26,164,18,18); c.fill(); c.stroke(); } }
  for(let k=0;k<6;k++){ c.beginPath(); c.rect(784+k*44,234,26,18); c.fill(); c.stroke(); } c.fillStyle='#495057'; c.beginPath(); c.roundRect(880,400,60,110,[30,30,0,0]); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(795,180); c.lineTo(795,120); c.lineTo(835,135); c.lineTo(795,150); c.fill();
  c.fillStyle='#8ac926'; c.beginPath(); c.moveTo(-140,520); c.quadraticCurveTo(300,440,700,500); c.quadraticCurveTo(1000,540,1200,480); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); c.fillStyle='#74b84f'; c.fillRect(-140,640,1340,160); }
/* Une BALANCE de cuisine : (x, yBas), w ; txt = l'écran ; viande sur le plateau */
function balanceAl52P(c,x,yBas,w,txt){ c.save(); const h=w*.36; c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12); c.fill(); c.stroke(); c.fillStyle='#2b3a2e'; c.beginPath(); c.roundRect(x-w*.32,yBas-h*.78,w*.64,h*.56,8); c.fill(); if(txt) ecrire(c,txt,x,yBas-h*.48,h*.42,'#8ce99a');
  c.fillStyle='#adb5bd'; c.beginPath(); c.rect(x-10,yBas-h-18,20,18); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(x,yBas-h-20,w*.48,w*.08,0,0,7); c.fill(); c.stroke();
  if(txt){ c.fillStyle='#e8590c'; c.strokeStyle='#a61e4d'; c.lineWidth=3; for(const [a,b,r] of [[-.2,-.07,.08],[0,-.09,.09],[.18,-.07,.075]]){ c.beginPath(); c.ellipse(x+a*w,yBas-h-20+b*w,r*w,r*w*.62,0,0,7); c.fill(); c.stroke(); } } c.restore(); }
/* Un petit OISEAU rond (crécerelle) : (x, y) le centre, r */
function piafAl52P(c,x,y,r,z=1){ if(z<=0) return; const k=Math.min(1.08,z)*r/12; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#c0763a'; c.strokeStyle='#3b2314'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-8,4); c.lineTo(-18,10); c.lineTo(-8,10); c.fill(); c.beginPath(); c.ellipse(0,3,11,9,0,0,7); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(6,-7,7,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(12,-8); c.lineTo(17,-6); c.lineTo(12,-4); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(8,-8,1.6,0,7); c.fill(); c.restore(); }
/* Une VOLIÈRE : (x, y) le centre, w, h ; n oiseaux dedans ; q = un « ? » */
function voliereAl52P(c,T,x,y,w,h,n,tn,q,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle='rgba(116,192,252,.12)'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.rect(-w/2,-h/2,w,h); c.fill(); for(let a=-w/2+16;a<w/2;a+=16){ c.beginPath(); c.moveTo(a,-h/2); c.lineTo(a,h/2); c.stroke(); }
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2-10,-h/2); c.lineTo(0,-h/2-36); c.lineTo(w/2+10,-h/2); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.rect(-w/2,-h/2,w,h); c.stroke();
  for(let i=0;i<n;i++){ const t=tn+i*.04; if(T>=t) piafAl52P(c,(i%3-1)*w*.29,(Math.floor(i/3)-1)*h*.28+4,13,zoom(T,t,.25)); } if(q&&n===0) ecrire(c,'?',0,4,h*.5,'#ffd43b'); c.restore(); }
/* Une TRIBUNE : (x, yHaut), w, h ; des gradins colorés et un toit */
function tribuneAl52P(c,x,y,w,h){ c.save(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-8,y+30); c.lineTo(x+w/2,y); c.lineTo(x+w+8,y+30); c.closePath(); c.fill(); c.stroke(); for(const a of [x+6,x+w-12]){ c.beginPath(); c.rect(a,y+30,6,h-30); c.fill(); } const PE=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9','#0c8599']; for(let r=0;r<2;r++) for(let i=0;i<Math.floor((w-40)/34);i++){ const hx=x+30+i*34+(r?17:0), hy=y+92+r*42; if(hx>x+w-24) continue; c.fillStyle=PE[(i+r*2)%6]; c.beginPath(); c.roundRect(hx-11,hy+8,22,20,6); c.fill(); c.fillStyle='#e0ac69'; c.beginPath(); c.arc(hx,hy,11,0,7); c.fill(); }
  ['#4dabf7','#f06595','#ffa94d','#69db7c'].forEach((k,i)=>{ c.fillStyle=k; c.beginPath(); c.rect(x+12,y+46+i*(h-110)/4,w-24,(h-110)/4-6); c.fill(); }); c.fillStyle='#212529'; c.beginPath(); c.roundRect(x+4,y+h-64,w-8,60,10); c.fill(); c.restore(); }
/* Le SAC de friandises : (x, yBas), w */
function sacFAl52P(c,x,yBas,w){ c.save(); c.fillStyle='#e8590c'; c.strokeStyle='#a61e4d'; c.lineWidth=2; for(const [a,b] of [[-.18,-.98],[.02,-1.02],[.2,-.96],[-.05,-.92]]){ c.beginPath(); c.ellipse(x+a*w,yBas+b*w,w*.1,w*.07,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.42,yBas-w*.9); c.quadraticCurveTo(x-w*.56,yBas,x,yBas); c.quadraticCurveTo(x+w*.56,yBas,x+w*.42,yBas-w*.9); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c08a4a'; c.beginPath(); c.roundRect(x-w*.46,yBas-w*.96,w*.92,w*.14,8); c.fill(); c.stroke(); c.restore(); }
/* Une COCHE verte */
function cocheAl52P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38); if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }
/* Une ACCOLADE sous un morceau de ligne, de a à b, à la hauteur y */
function sousAl52P(c,a,b,y){ c.save(); c.strokeStyle='#74c0fc'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(a,y-18); c.lineTo(a,y); c.lineTo(b,y); c.lineTo(b,y-18); c.moveTo((a+b)/2,y); c.lineTo((a+b)/2,y+30); c.stroke(); c.restore(); }

FILMS['completer-egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.125, '01-trou':15.415, '02-fois':10.265, '03-deux-cotes':14.03, '04-question':19.385, '04b-reponse':17.96, '05-question':16.53, '05b-reponse':14.885, '06-appris':10.32, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['completer-egalite'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Anouk')-.08, tFa=m0('fauconnière'), tFs=m0('faucons'), tCh=m0('chouettes'), tVo=m0('voler'), tPo=m0('poser'), tGa=m0('gant');
  const a90=m1('quatre-vingt-dix'), a55=m1('cinquante-cinq'), b55=m1('Cinquante-cinq',2), bP=m1('plus'), bCo=m1('combien'), bEg=m1('égale'), b90=m1('quatre-vingt-dix',2), c90=m1('Quatre-vingt-dix',3), cM=m1('moins'), c55=m1('cinquante-cinq',3), c35=m1('trente-cinq');
  const d54=m2('Cinquante-quatre'), d6=m2('six'), dVo=m2('volières'), e6=m2('Six',2), eF=m2('fois'), eCo=m2('combien'), e54=m2('cinquante-quatre',2), eTa=m2('table'), e9=m2('neuf');
  const fCh=m3('chouette'), fBu=m3('buse'), fAu=m3('autant'), f14=m3('Quatorze'), fP=m3('plus'), f10=m3('dix'), fEg=m3('égale'), f16=m3('seize'), fP2=m3('plus',2), fCo=m3('combien'), fCp=m3('complet'), f24=m3('vingt-quatre'), g24=m3('vingt-quatre',2), gM=m3('moins'), g16=m3('seize',2), g8=m3('huit');
  const q15=mq1('quinze'), q40=mq1('quarante'), qCo=mq1('Combien'), qM=mq1('moins'), q15b=mq1('quinze',2), qEg=mq1('égale'), q40b=mq1('quarante',2);
  const R1=w=>lettreT('04b-reponse',w), r15=mr1('quinze'), r40=mr1('quarante'), rP=mr1('plus'), r15b=mr1('quinze',2), r55=mr1('cinquante-cinq'), r55b=mr1('cinquante-cinq',2), rM=mr1('moins'), r15c=mr1('quinze',3), r40b=mr1('quarante',2), rA=R1('A'), rDo=mr1('donne'), rDe=mr1('départ'), rB=R1('B'), rEn=mr1('enlève'), r15d=mr1('quinze',4);
  const sAu=mq2('Autant'), s28=mq2('vingt-huit'), sP=mq2('plus'), s12=mq2('douze'), sEg=mq2('égale'), s25=mq2('vingt-cinq'), sP2=mq2('plus',2), sCo=mq2('combien');
  const R2=w=>lettreT('05b-reponse',w), uGa=mr2('gauche'), u40=mr2('quarante'), u40b=mr2('Quarante',2), uM=mr2('moins'), u25=mr2('vingt-cinq'), u15=mr2('quinze'), uB=R2('B'), uAj=mr2('ajoute'), uNo=mr2('nombres'), uC=mr2('C'), uEc=mr2('écrit'), u25b=mr2('vingt-cinq',2);
  const tA1=mA('calcule'), tA2=mA('cherche'), tA3=mA('vérifie'), rep1=r15-.4, rep2=uGa-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'compléter une égalité',520,62,58,ORANGE); apprisAl52P(c,T,1,-30,215,['je calcule le côté complet'],tA1,{taille:66,coul:'#74c0fc'});
      apprisAl52P(c,T,2,-30,370,['je cherche ce qui manque'],tA2,{taille:66});
      apprisAl52P(c,T,3,-30,525,[`je vérifie${NBSP}:`,'autant des deux côtés'],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 28 + 12 = 40 ; 40 − 25 = 15 */
      ligneTA(c,T,205,90,[['28',uGa],['+',uGa,J],['12',uGa],['=',u40-.05],['40',u40]],100,{maxW:560}); ligneTA(c,T,205,215,[['40',u40b],['−',uM,J],['25',u25],['=',u15-.05],['15',u15,OK]],100,{maxW:560});
      ligneTA(c,T,205,340,[['28 + 12',u15+.6,OK],['=',u15+.6,OK],['25 + 15',u15+.6,OK]],80,{maxW:560});
      piegeTA(c,T,'B',-54,480,['28 + 12 + 25 = 65'],uB,uAj,uNo+.3,{taille:54}); piegeTA(c,T,'C',-54,620,['40 : le côté gauche','seulement'],uC,uEc,u25b+.3,{taille:50}); }
    else if(T>=q2){ /* deux tribunes, autant de monde */
      tribuneAl52P(c,-64,30,240,210); tribuneAl52P(c,232,30,240,210);
      ligneTA(c,T,56,206,[['28',s28],['+',sP,J],['12',s12]],56); ligneTA(c,T,352,206,[['25',s25],['+',sP2,J],['?',sCo,J]],56);
      ligneTA(c,T,205,330,[['28',s28],['+',sP,J],['12',s12],['=',sEg],['25',s25],['+',sP2,J],['?',sCo,J]],84,{maxW:600});
      anoukAl52P(c,60,705,.62); if(T>=sAu) fauconVolAl52P(c,370,560,1.15,T*7); }
    else if(T>=rep1){ /* je remets les 15 dans le sac */
      ligneTA(c,T,185,90,[['40',r40],['+',rP,J],['15',r15b],['=',r55-.05],['55',r55,OK]],100,{maxW:520}); const Xv=ligneTA(c,T,185,215,[['55',r55b],['−',rM,J],['15',r15c],['=',r40b-.05],['40',r40b]],100,{maxW:520}); cocheAl52P(c,T,r40b+.3,Xv[4][1]+48,205,56);
      et(c,T,r15,'je remets les 15',205,335,52,BLEU);
      piegeTA(c,T,'A',-54,475,['ce qui reste,','pas le départ'],rA,rDo,rDe+.4,{taille:52}); piegeTA(c,T,'B',-54,630,['40 − 15 = 25'],rB,rEn,r15d+.3,{taille:58}); }
    else if(T>=q1){ /* le sac de friandises */
      ligneTA(c,T,205,80,[['?',qCo,J],['−',qM,J],['15',q15b],['=',qEg],['40',q40b]],108,{maxW:540});
      et(c,T,q15,'elle en prend 15',215,200,50,BLEU); et(c,T,q40,'il en reste 40',215,290,50,ORANGE);
      anoukAl52P(c,70,705,.62); sacFAl52P(c,380,700,160); }
    else if(T>=l3){ /* 14 + 10 = 16 + ? */
      perchoirAl52P(c,60,270,70); chouetteAl52P(c,60,194,.85,zoom(T,fCh,.3)); perchoirAl52P(c,980,270,70); rapaceAl52P(c,980,194,.95,{type:'buse',sens:-1,z:zoom(T,fBu,.3)});
      et(c,T,fCh,'la chouette',290,90,52,BLEU); et(c,T,fBu,'la buse',750,90,52,ORANGE); et(c,T,fAu,'autant de vols',520,205,52,VERT);
      const X=ligneTA(c,T,520,330,[['14',f14],['+',fP,J],['10',f10],['=',fEg],['16',f16],['+',fP2,J],[T>=g8?'8':'?',T>=g8?g8:fCo,T>=g8?OK:J]],116,{maxW:860});
      if(T>=fCp) sousAl52P(c,X[0][0],X[2][1],405); if(T>=f24) ecrire(c,'24',(X[0][0]+X[2][1])/2,478,96*Math.min(1.08,zoom(T,f24,.35)),'#74c0fc');
      ligneTA(c,T,560,620,[['24',g24,'#74c0fc'],['−',gM,J],['16',g16],['=',g8-.05],['8',g8,OK]],100); cocheAl52P(c,T,g8+.4,X[6][1]+70,330,64); }
    else if(T>=l2){ /* 6 × ? = 54 */
      for(let i=0;i<6;i++){ const t=d6+i*.1; if(T>=t) voliereAl52P(c,T,10+(i%3)*196,270+Math.floor(i/3)*200,146,140,T>=e9?9:0,e9+i*.05,true,zoom(T,t,.25)); }
      et(c,T,d54,'54 oiseaux',200,80,54,BLEU); et(c,T,dVo,'6 volières pareilles',200,640,50,VERT);
      ligneTA(c,T,820,230,[['6',e6],['×',eF,J],[T>=e9?'9':'?',T>=e9?e9:eCo,T>=e9?OK:J],['=',e54-.05],['54',e54]],120,{maxW:600});
      et(c,T,eTa,'la table de 6',820,400,56,ORANGE); }
    else if(T>=l1){ /* 55 + ? = 90 */
      perchoirAl52P(c,40,700,220); rapaceAl52P(c,40,474,1.7,{type:'faucon'}); balanceAl52P(c,300,700,250,T>=a55?'55 g':'');
      et(c,T,a90,'90 g de viande par jour',520,70,54,BLEU);
      ligneTA(c,T,820,250,[['55',b55],['+',bP,J],[T>=c35?'35':'?',T>=c35?c35:bCo,T>=c35?OK:J],['=',bEg],['90',b90]],116,{maxW:600});
      ligneTA(c,T,820,420,[['90',c90],['−',cM,J],['55',c55],['=',c35-.05],['35',c35,OK]],116,{maxW:600}); et(c,T,c35+.3,'il manque 35 g',820,580,58,VERT); }
    else { /* l'accroche : la prairie du château */
      prairieAl52P(c); perchoirAl52P(c,150,690,260); rapaceAl52P(c,150,424,1.2,{type:'buse'}); perchoirAl52P(c,940,690,260); chouetteAl52P(c,940,424,1.05);
      const vole=T>=tVo&&T<tPo, gx=520+152*1.02, gy=722-400*1.02; anoukAl52P(c,520,722,1.02,{faucon:!vole});
      if(vole){ const a=(T-tVo)*1.6, u=Math.max(0,Math.min(1,(T-(tPo-.9))/.9)), ox=520+Math.cos(a)*230, oy=95+Math.sin(a)*30; fauconVolAl52P(c,ox+(gx-ox)*u,oy+(gy-60-oy)*u,1.1,T*8,-Math.sin(a)>=0?1:-1); }
      et(c,T,finTitre+.08,'Anouk',150,62,58,BLEU); et(c,T,tFa,'fauconnière',150,170,52,VERT); if(T<tCh) et(c,T,tFs,'les faucons',950,62,52,ORANGE); else et(c,T,tCh,'les chouettes',950,62,52,ROSE); et(c,T,tGa,'son gant',760,520,52,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',qCo),ph(`moins 15 égale 40${NBSP}?`,qM,q15b,qEg,q40b)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['40','quarante',2],['25','vingt-cinq'],['55','cinquante-cinq']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`55${NBSP}friandises`,r55)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('28 + 12 =',s28,sP,s12,sEg),ph(`25 + combien${NBSP}?`,s25,sP2,sCo)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['15','quinze'],['65','soixante-cinq'],['40','quarante']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`15${NBSP}spectateurs`,u15)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,fEg+1,'Compléter<br>une égalité');
  return { clips,FIN,titre:"Les rapaces de la fauconnière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
