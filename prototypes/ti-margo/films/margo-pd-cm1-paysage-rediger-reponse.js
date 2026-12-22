/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 62 : « La laine de l'éleveuse d'alpagas » (micro probleme_rediger), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-rediger-reponse-paysage.json.
   Rosalie, éleveuse d'alpagas. 5 × 3 = 15 ; « 15 » seul ne veut rien dire ; « Les alpagas donnent 15 kilos de laine en tout. »
   Q1 : 6 bonnets, 4 pelotes chacun, 6 × 4 = 24 → B « Il faut 24 pelotes. ». Q2 : 90 kg de foin, 1. 5 × 12 = 60, 2. 90 − 60 = 30 → C « Il reste 30 kg de foin. ».
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd62P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd62P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd62P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un ALPAGA de profil, tout frisé : (x, yBas) les sabots, h la hauteur (oreilles comprises ; longueur ≈ 0,8 h) ; sens = 1 regarde à droite ;
   cut = la laine n'est gardée qu'à droite de cut (unités de l'alpaga, de −45 à 45 : −99 = toute la laine) ; la houppe tombe sur les yeux */
function alpagaPd62P(c,x,yBas,h,{sens=1,coul='#f3e5c8',z=1,cut=-99,tete=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/118; c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round'; const SB='rgba(60,40,20,.6)', PE='#e7cfa8';
  for(const lx of [-28,-15,17,29]){ c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2; c.beginPath(); c.roundRect(lx-4.5,-40,9,38,4); c.fill(); c.stroke(); c.fillStyle='#4a3b2c'; c.beginPath(); c.ellipse(lx,-2,6,3,0,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2; c.beginPath(); c.arc(-41,-54,7,0,7); c.fill(); c.stroke();
  c.fillStyle=PE; c.beginPath(); c.ellipse(0,-50,33,14,0,0,7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(cut,-130,200,140); c.clip(); c.fillStyle=coul; for(let a=0;a<6.28;a+=.38){ c.beginPath(); c.arc(Math.cos(a)*36,-50+Math.sin(a)*19,6.5,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-50,36,18,0,0,7); c.fill();
  c.strokeStyle='rgba(60,40,20,.25)'; for(const [a,b] of [[-20,-52],[-4,-44],[12,-54],[24,-46],[-28,-44],[2,-58]]){ c.beginPath(); c.arc(a,b,4,0,Math.PI*1.4); c.stroke(); } c.restore();
  c.save(); c.translate(26,-58); c.rotate(tete); c.translate(-26,58); c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2;
  c.beginPath(); c.roundRect(20,-98,19,54,9); c.fill(); c.stroke(); for(let y=-90;y<=-52;y+=9) for(const xx of [20,39]){ c.beginPath(); c.arc(xx,y,4.5,0,7); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(21.5,-97,16,50,8); c.fill();
  for(const [ex,r] of [[30,-.25],[39,.2]]){ c.save(); c.translate(ex,-106); c.rotate(r); c.beginPath(); c.ellipse(0,-6,3.6,8.5,0,0,7); c.fill(); c.stroke(); c.restore(); }
  c.beginPath(); c.ellipse(37,-97,12,9,0,0,7); c.fill(); c.stroke(); c.fillStyle=PE; c.beginPath(); c.ellipse(47,-93,7,6,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#4a3b2c'; c.beginPath(); c.ellipse(52,-94,2,1.7,0,0,7); c.fill(); c.strokeStyle='#4a3b2c'; c.lineWidth=1.4; c.beginPath(); c.moveTo(49,-90); c.quadraticCurveTo(51,-88.5,53,-90); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(41,-98,2.7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(41.8,-98.8,.9,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle=SB; c.lineWidth=2; for(const [hx,hy,r] of [[29,-105,6],[35,-108,6.5],[41,-105,6],[44.5,-101,4.6]]){ c.beginPath(); c.arc(hx,hy,r,0,7); c.fill(); c.stroke(); }
  c.restore(); c.restore(); }
/* Rosalie, l'éleveuse : gros pull de laine torsadé à col roulé, jean, bottes, cheveux roux ; geste : 'tond' (tondeuse), 'tricote' (aiguilles), 'fourche' */
function rosaliePd62P(c,x,yBas,s,{geste=null}={}){ const o={haut:'#e9d8a6',bas:'#364fc7',bottes:'#6b3f1d',peau:'#f1c27d',cheveux:'#b5461f',coupe:'long'};
  if(geste==='tond') o.brasD=[[100,-280],[150,-235]]; if(geste==='tricote'){ o.brasG=[[-72,-300],[-14,-282]]; o.brasD=[[72,-300],[16,-286]]; } if(geste==='fourche'){ o.brasD=[[96,-300],[112,-262]]; o.brasG=[[-40,-300],[106,-346]]; }
  persoPd62P(c,x,yBas,s,o); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#c9ad6a'; c.lineWidth=5; for(const cx of [-32,0,32]){ c.beginPath(); for(let y=-392;y<=-200;y+=16) c.lineTo(cx+(((y+392)/16)%2?7:-7),y); c.stroke(); }
  c.fillStyle='#d9c07f'; c.beginPath(); c.roundRect(-30,-426,60,28,12); c.fill();
  if(geste==='tond'){ c.save(); c.translate(150,-235); c.rotate(.6); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-12,-34,26,62,9); c.fill(); c.fillStyle='#adb5bd'; c.fillRect(-12,26,26,10); c.fillStyle='#e03131'; c.beginPath(); c.arc(1,-20,4,0,7); c.fill(); c.restore(); }
  if(geste==='tricote'){ c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-44,-338); c.lineTo(34,-246); c.moveTo(44,-338); c.lineTo(-34,-246); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-26,-280,52,46,8); c.fill(); c.strokeStyle='#a61e1e'; c.lineWidth=3; for(let k=-18;k<=18;k+=9){ c.beginPath(); c.moveTo(k,-276); c.lineTo(k,-238); c.stroke(); } }
  if(geste==='fourche'){ c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.moveTo(112,-470); c.lineTo(112,-30); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(90,-470); c.lineTo(134,-470); for(const tx of [90,112,134]){ c.moveTo(tx,-470); c.lineTo(tx,-540); } c.stroke(); }
  c.restore(); }
/* Un SAC de laine, ficelé, la laine qui déborde : (x, yBas), w ; txt sur l'étiquette */
function sacPd62P(c,x,yBas,w,{txt='',z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); const h=w*.9; c.lineJoin='round'; c.fillStyle='#f8f0e3'; c.strokeStyle='rgba(60,40,20,.5)'; c.lineWidth=2;
  for(const [a,b,r] of [[-.25,-1.02,.16],[0,-1.08,.18],[.25,-1.02,.16]]){ c.beginPath(); c.arc(a*w,b*h,r*w,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#c9a36b'; c.strokeStyle='#7a5a2b'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.42,-h); c.quadraticCurveTo(-w*.6,-h*.4,-w*.46,0); c.lineTo(w*.46,0); c.quadraticCurveTo(w*.6,-h*.4,w*.42,-h); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#7a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.42,-h*.92); c.lineTo(w*.42,-h*.92); c.stroke();
  if(txt){ c.fillStyle='#fff9db'; c.strokeStyle='#7a5a2b'; c.lineWidth=2; c.beginPath(); c.roundRect(-w*.38,-h*.66,w*.76,h*.42,8); c.fill(); c.stroke(); ecrire(c,txt,0,-h*.45+2,w*.27,'#212529'); }
  c.restore(); }
/* Un BONNET tricoté à pompon : (x, yBas), w */
function bonnetPd62P(c,x,yBas,w,coul='#e03131',z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=2.5;
  c.beginPath(); c.moveTo(-w*.46,-w*.2); c.quadraticCurveTo(-w*.48,-w*.82,0,-w*.84); c.quadraticCurveTo(w*.48,-w*.82,w*.46,-w*.2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(0,-w*.9,w*.14,0,7); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2,-w*.26,w,w*.26,w*.08); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=2; for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(i*w*.13,-w*.24); c.lineTo(i*w*.13,-w*.03); c.stroke(); } c.restore(); }
/* Une PELOTE de laine : (x, y) le centre, r */
function pelotePd62P(c,x,y,r,coul='#4dabf7',z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2.2; for(const [a,b] of [[-.6,.5],[.2,.7],[.9,.45]]){ c.beginPath(); c.ellipse(0,0,r*.85,r*b,a,0,7); c.stroke(); } c.strokeStyle=coul; c.lineWidth=3; c.beginPath(); c.moveTo(r*.7,r*.7); c.quadraticCurveTo(r*1.3,r*1.1,r*1.6,r*.9); c.stroke(); c.restore(); }
/* Une MEULE de foin : (x, yBas), w, h ; txt sur une plaque */
function foinPd62P(c,x,yBas,w,h,txt=''){ c.save(); c.fillStyle='#f2c94c'; c.strokeStyle='#b8860b'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2+x,yBas); c.bezierCurveTo(x-w*.55,yBas-h*.9,x-w*.2,yBas-h*1.05,x,yBas-h); c.bezierCurveTo(x+w*.2,yBas-h*1.05,x+w*.55,yBas-h*.9,x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(140,100,0,.55)'; c.lineWidth=2.5; for(let i=0;i<9;i++){ const a=x-w*.35+i*w*.09, b=yBas-h*(.25+(i%3)*.2); c.beginPath(); c.moveTo(a,b); c.lineTo(a+12,b-10); c.stroke(); }
  if(txt){ c.fillStyle='#fff9db'; c.strokeStyle='#7a5a2b'; c.lineWidth=2; c.beginPath(); c.roundRect(x-w*.3,yBas-h*.55,w*.6,h*.36,8); c.fill(); c.stroke(); ecrire(c,txt,x,yBas-h*.37+2,h*.22,'#212529'); } c.restore(); }
/* Une PIÈCE d'un euro : (x, y), r */
function piecePd62P(c,x,y,r){ c.save(); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); ecrire(c,'€',x,y+1,r*1.1,'#e67700'); c.restore(); }
/* Une BULLE de parole : (x, y) le centre, w, h ; la pointe vers (px, py) */
function bullePd62P(c,x,y,w,h,px,py,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(w*.1,h/2-4); c.lineTo((px-x)/k,(py-y)/k); c.lineTo(w*.28,h/2-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.4); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(w*.1+3,h/2-8,w*.18-6,8); c.restore(); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille */
function cochePd62P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }
/* Une CROIX rouge qui se trace : (x, y), s */
function croixPd62P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.4); c.save(); c.strokeStyle='#ff6b6b'; c.lineWidth=s*.16; c.lineCap='round'; c.beginPath(); c.moveTo(x-s/2,y-s/2); c.lineTo(x-s/2+s*Math.min(1,u*2),y-s/2+s*Math.min(1,u*2)); if(u>.5){ c.moveTo(x+s/2,y-s/2); c.lineTo(x+s/2-s*(u-.5)*2,y-s/2+s*(u-.5)*2); } c.stroke(); c.restore(); }
/* Un FOND lumineux derrière des mots : de x0 à x1, centré en y, hauteur h */
function lueurPd62P(c,x0,x1,y,h,coul,m=12){ c.save(); c.fillStyle=coul; c.beginPath(); c.roundRect(x0-m,y-h/2,x1-x0+2*m,h,h*.3); c.fill(); c.restore(); }
/* Le PRÉ EN PENTE : ciel, montagnes enneigées, pré qui monte vers la droite, clôture */
function prePd62P(c,T){ c.fillStyle='#bde0fe'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffe066'; c.beginPath(); c.arc(520,62,40,0,7); c.fill();
  c.fillStyle='#8aa1b8'; for(const [a,h] of [[180,300],[520,360],[860,320],[1120,380]]){ c.beginPath(); c.moveTo(a-260,470); c.lineTo(a,470-h); c.lineTo(a+260,470); c.closePath(); c.fill(); }
  c.fillStyle='#f8f9fa'; for(const [a,h] of [[520,360],[1120,380],[860,320]]){ c.beginPath(); c.moveTo(a-58,470-h+90); c.lineTo(a,470-h); c.lineTo(a+58,470-h+90); c.lineTo(a+22,470-h+72); c.lineTo(a,470-h+88); c.lineTo(a-22,470-h+72); c.closePath(); c.fill(); }
  c.fillStyle='#82c91e'; c.beginPath(); c.moveTo(-140,540); c.lineTo(1200,360); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); c.fillStyle='#74b816'; c.beginPath(); c.moveTo(-140,640); c.quadraticCurveTo(500,560,1200,470); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=6; for(let i=0;i<9;i++){ const a=-120+i*160, b=540-(a+140)*180/1340; c.beginPath(); c.moveTo(a,b+10); c.lineTo(a,b-46); c.stroke(); } c.lineWidth=4; c.beginPath(); c.moveTo(-140,540-30); c.lineTo(1200,360-30); c.moveTo(-140,540-12); c.lineTo(1200,360-12); c.stroke();
  c.fillStyle='#fff'; for(let i=0;i<14;i++){ const a=(i*97)%1300-120, b=600+(i*61)%190; c.beginPath(); c.arc(a,b,4,0,7); c.fill(); } }
/* Des flocons de LAINE qui tombent de (x, y) jusqu'au sol yS */
function floconsPd62P(c,T,x,y,yS){ c.save(); c.fillStyle='#f8f0e3'; c.strokeStyle='rgba(60,40,20,.4)'; c.lineWidth=1.5; for(let i=0;i<5;i++){ const u=((T*.6+i*.2)%1), xx=x+i*14-30+Math.sin(T*3+i)*8; c.beginPath(); c.arc(xx,y+(yS-y)*u,7,0,7); c.fill(); c.stroke(); } c.restore(); }

FILMS['rediger-reponse']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.74, '01-question':10.68, '02-nombre-seul':9.86, '03-phrase':12.08, '04-question':24.13, '04b-reponse':13.425, '05-question':28.55, '05b-reponse':13.975, '06-appris':10.24, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['rediger-reponse'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:38px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const CR='#adb5bd';
  const finTitre=m0('Rosalie')-.08, tEl=m0('élève'), tTo=m0('tond'), tLa=m0('laine'), tCl=m0('clients');
  const a5=m1('Cinq'), aAl=m1('alpagas'), a3=m1('trois'), aKi=m1('kilos'), aCh=m1('chacun'), aDe=m1('demande'), aCo=m1('combien'), aDe2=m1('de',2), aKi2=m1('kilos',2), aDe3=m1('de',3), aLa2=m1('laine',2), aEn=m1('en'), aTo=m1('tout'), aCa=m1('calcule'), a5b=m1('cinq',2), aFo=m1('fois'), a3b=m1('trois',2), a15=m1('quinze');
  const b15=m2('quinze'), bQu=m2('quoi'), b15c=m2('Quinze',3), bAl=m2('alpagas'), b15d=m2('Quinze',4), bEu=m2('euros'), bCo=m2('comprend');
  const cQ=m3('question'), cLes=m3('les',2), cAl=m3('alpagas'), cDo=m3('donnent'), c15=m3('quinze'), cKi=m3('kilos'), cDe=m3('de',2), cLa=m3('laine'), cEn=m3('en'), cTo=m3('tout'), cNo=m3('nombre'), cCo=m3('compte'), cPh=m3('phrase'), cRe=m3('réponse');
  const d6=mq1('six'), dBo=mq1('bonnets'), d4=mq1('quatre'), dPe=mq1('pelotes'), dCh=mq1('chacun'), d6b=mq1('Six',2), dFo=mq1('fois'), d4b=mq1('quatre',2), d24=mq1('vingt-quatre'), dCo=mq1('Combien'), dFa=mq1('faut-il');
  const R1=w=>lettreT('04b-reponse',w), eLa=mr1('La'), eQ=mr1('question'), ePe=mr1('pelotes'), eRe=mr1('réponse'), eAu=mr1('aussi'), eA=R1('A'), eOu=mr1('oublie'), eQuoi=mr1('quoi'), eC=R1('C'), eTr=mr1('trompe'), eBo=mr1('bonnets');
  const f90=mq2('quatre-vingt-dix'), fFo=mq2('foin'), f12=mq2('douze'), fJo=mq2('jour'), fPe=mq2('pendant'), f5=mq2('cinq'), f60=mq2('soixante'), f90b=mq2('Quatre-vingt-dix',2), fMo=mq2('moins'), f60b=mq2('soixante',2), f30=mq2('trente'), fCo=mq2('Combien'), fRe=mq2('reste-t-il');
  const R2=w=>lettreT('05b-reponse',w), gOn=mr2('On'), gRe=mr2('reste'), gDer=mr2('dernier'), g30=mr2('trente'), gA=R2('A'), gVr=mr2('vrai'), gQ=mr2('question'), gB=R2('B'), gPr=mr2('prend'), gPrem=mr2('première'), gEt=mr2('étape');
  const hRe=mA('relis'), hRep=mA('réponds'), hDer=mA('derrière');
  const rep1=eLa-.12, rep2=gOn-.12;
  const COULS=['#f3e5c8','#f8f9fa','#b07d4f','#d6c3a5','#8d6e63'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'rédiger la réponse',520,62,62,ORANGE); apprisPd62P(c,T,1,-30,195,['je relis la question'],hRe,{taille:64,coul:'#74c0fc'});
      apprisPd62P(c,T,2,-30,335,['je réponds avec ses mots,','par une phrase entière'],hRep,{taille:64});
      apprisPd62P(c,T,3,-30,560,['le nombre,',`et ce que je compte${NBSP}!`],hDer,{taille:64,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* le résultat du DERNIER calcul */
      ligneTA(c,T,215,55,[[`combien reste-t-il${NBSP}?`,gRe]],60,{maxW:580});
      ligneTA(c,T,215,155,[['1.',gOn,CR],['5',gOn,CR],['×',gOn,CR],['12',gOn,CR],['=',gOn,CR],['60',gOn,T>=gPrem?RG:CR]],70,{maxW:560});
      const X=ligneTA(c,T,215,250,[['2.',gOn],['90',gOn],['−',gOn,J],['60',gOn],['=',gOn],['30',gOn,T>=g30?OK:B]],70,{maxW:560});
      if(T>=gDer){ c.save(); c.strokeStyle=OK; c.lineWidth=5; c.beginPath(); c.ellipse((X[5][0]+X[5][1])/2+6,250,(X[5][1]-X[5][0])/2+8,44,0,0,7*Math.min(1,(T-gDer)/.5)); c.stroke(); c.restore(); }
      et(c,T,gDer,'le dernier calcul',215,345,50,VERT);
      piegeTA(c,T,'A',-54,482,['ce n’est pas','la question'],gA,gVr,gQ+.3,{taille:52,maxW:500}); piegeTA(c,T,'B',-54,630,['le nombre','de l’étape 1'],gB,gPr,gEt+.3,{taille:52,maxW:500}); }
    else if(T>=q2){ /* le foin : 90 kg, 12 kg par jour pendant 5 jours */
      rosaliePd62P(c,5,272,.5,{geste:'fourche'}); foinPd62P(c,210,272,210,156,T>=f90?'90 kg':''); alpagaPd62P(c,405,272,204,{sens:-1,coul:'#f3e5c8',z:zoom(T,mq2('alpagas'),.3),tete:-.25+.08*Math.sin(T*2)});
      ligneTA(c,T,215,322,[['12 kg',f12],['par jour',fJo]],58,{maxW:580}); ligneTA(c,T,215,390,[['pendant',fPe],['5 jours',f5]],58,{maxW:580});
      ligneTA(c,T,215,476,[['1.',f60,'#ffc078'],['5',f60],['×',f60,J],['12',f60],['=',f60],['60',f60]],74,{maxW:580});
      ligneTA(c,T,215,568,[['2.',f90b,'#ffc078'],['90',f90b],['−',fMo,J],['60',f60b],['=',f30-.05],['30',f30]],74,{maxW:580});
      ligneTA(c,T,215,660,[['Combien',fCo,'#ffc078'],[`reste-t-il${NBSP}?`,fRe,'#ffc078']],58,{maxW:580}); }
    else if(T>=rep1){ /* la question parle de pelotes */
      ligneTA(c,T,215,55,[['Combien de',eQ,CR],['pelotes',eQ,T>=ePe?J:CR],['faut-il',eQ,CR],['?',eQ,CR]],56,{maxW:580});
      ligneTA(c,T,215,165,[['Il faut 24',eRe]],84,{maxW:560}); ligneTA(c,T,170,262,[['pelotes.',eRe,J]],84); cochePd62P(c,T,eAu,420,262,80);
      piegeTA(c,T,'A',-54,420,[`24 quoi${NBSP}?`],eA,eOu,eQuoi+.3,{taille:56,maxW:500}); piegeTA(c,T,'C',-54,575,['on compte','les pelotes'],eC,eTr,eBo+.3,{taille:54,maxW:500}); }
    else if(T>=q1){ /* 6 bonnets, 4 pelotes pour chacun */
      et(c,T,dCo,'Combien de pelotes',215,50,48,ORANGE); et(c,T,dFa,`faut-il${NBSP}?`,215,136,48,ORANGE);
      for(let i=0;i<6;i++){ const t=d6+i*.08; if(T>=t) bonnetPd62P(c,215+(i-2.5)*82,252,66,['#e03131','#1c7ed6','#2f9e44','#f08c00','#9c36b5','#e64980'][i],zoom(T,t,.25)); }
      ligneTA(c,T,310,302,[['6',d6],['bonnets',dBo]],56);
      for(let i=0;i<4;i++){ const t=d4+i*.1; if(T>=t) pelotePd62P(c,310+(i-1.5)*62,360,24,['#4dabf7','#ff8787','#ffd43b','#69db7c'][i],zoom(T,t,.25)); }
      ligneTA(c,T,310,418,[['4',d4],['pelotes',dPe]],56,{maxW:370}); ligneTA(c,T,310,474,[['pour chacun',dCh]],56,{maxW:370});
      ligneTA(c,T,315,552,[['6',d6b],['×',dFo,J],['4',d4b],['=',d24-.05],['24',d24,OK]],90,{maxW:370});
      rosaliePd62P(c,10,705,.7,{geste:'tricote'}); alpagaPd62P(c,450,716,110,{sens:-1,coul:'#f3e5c8',tete:.05*Math.sin(T*1.5)}); }
    else if(T>=l3){ /* la phrase-réponse */
      ligneTA(c,T,520,70,[['Combien',cQ,CR],['de',cQ,CR],['kilos de laine',cQ,J],['en tout',cQ,J],['?',cQ,CR]],56,{maxW:1100});
      const L1=[['Les',cLes],['alpagas',cAl],['donnent',cDo],['15',c15]], L2=[['kilos',cKi,J],['de',cDe,J],['laine',cLa,J],['en',cEn,J],['tout.',cTo,J]];
      const X1=ligneTA(c,-1e9,520,225,L1,84,{maxW:1100}), X2=ligneTA(c,-1e9,520,345,L2,84,{maxW:1100});
      if(T>=cPh){ c.save(); c.strokeStyle=OK; c.lineWidth=6; c.beginPath(); c.roundRect(Math.min(X1[0][0],X2[0][0])-44,160,Math.max(X1[3][1],X2[4][1])-Math.min(X1[0][0],X2[0][0])+88,250,30); c.stroke(); c.restore(); }
      if(T>=cNo) lueurPd62P(c,X1[3][0],X1[3][1],225,98,'rgba(255,146,43,.45)',6); if(T>=cCo) lueurPd62P(c,X2[0][0],X2[2][1],345,104,'rgba(240,101,149,.45)');
      ligneTA(c,T,520,225,L1,84,{maxW:1100}); ligneTA(c,T,520,345,L2,84,{maxW:1100});
      et(c,T,cNo,'le nombre',170,480,54,ORANGE); et(c,T,cCo,'ce que je compte',640,480,54,ROSE); et(c,T,cPh,'une phrase entière',520,570,54,VERT); if(T>=cRe){ et(c,T,cRe,`une réponse claire${NBSP}!`,470,660,54,VERT,1); cochePd62P(c,T,cRe+.3,850,655,64); } }
    else if(T>=l2){ /* « 15 » tout seul : 15 quoi ? */
      if(T>=b15) ecrire(c,'15',200,250,220*Math.min(1.08,zoom(T,b15,.4)),B); croixPd62P(c,T,bCo,420,270,110);
      const g=Math.sin(T*7)*10; persoPd62P(c,880,705,.72,{haut:'#5f3dc4',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008',brasG:[[-86,-380],[-40,-476+g*.4]]});
      if(T>=b15&&T<bQu-.35){ c.save(); for(let i=0;i<3;i++){ const a=T*1.5+i*2.1; ecrire(c,'?',880+Math.cos(a)*90,705-.72*560+Math.sin(a)*20,44,'#ffd43b'); } c.restore(); }
      if(T>=bQu-.35){ bullePd62P(c,650,130,420,124,820,320,zoom(T,bQu-.35,.3)); if(T>=bQu-.2) ecrire(c,`15 quoi${NBSP}?`,650,132,76,'#212529'); }
      if(T>=bAl){ ecrire(c,`15 alpagas${NBSP}?`,230,470,66,'#ced4da'); alpagaPd62P(c,560,540,130,{sens:-1,z:zoom(T,bAl,.3)}); }
      if(T>=bEu){ ecrire(c,`15 euros${NBSP}?`,230,610,66,'#ced4da'); piecePd62P(c,540,612,28); piecePd62P(c,600,606,28); piecePd62P(c,570,580,28); } }
    else if(T>=l1){ /* 5 alpagas, 3 kg de laine chacun : combien en tout ? */
      et(c,T,a5,'5 alpagas',150,52,50,BLEU); et(c,T,a3,'3 kg de laine chacun',720,52,50,ROSE);
      for(let i=0;i<5;i++){ const t=a5+i*.1, x=520+(i-2)*215; if(T>=t) alpagaPd62P(c,x,268,165,{coul:COULS[i],sens:1,z:zoom(T,t,.25),tete:.04*Math.sin(T*1.5+i)}); if(T>=a3+i*.1) sacPd62P(c,x,388,92,{txt:'3 kg',z:zoom(T,a3+i*.1,.25)}); }
      const X=ligneTA(c,T,520,470,[['Combien',aCo],['de',aDe2],['kilos',aKi2],['de',aDe3],['laine',aLa2],['en',aEn],[`tout${NBSP}?`,aTo]],70,{maxW:1150});
      if(T>=aTo+.2){ const u=Math.min(1,(T-aTo-.2)/.5); c.save(); c.strokeStyle=J; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X[0][0],516); c.lineTo(X[0][0]+(X[6][1]-X[0][0])*u,516); c.stroke(); c.restore(); }
      ligneTA(c,T,520,620,[['5',a5b],['×',aFo,J],['3',a3b],['=',a15-.05],['15',a15,OK]],110); }
    else { /* l'accroche : le pré, Rosalie tond un alpaga */
      prePd62P(c,T); alpagaPd62P(c,830,600,230,{sens:-1,coul:'#f8f9fa',tete:.06*Math.sin(T*1.2)}); alpagaPd62P(c,1030,556,200,{sens:-1,coul:'#b07d4f',tete:.05*Math.sin(T*1.5+1)});
      c.save(); c.fillStyle='#f8f0e3'; c.strokeStyle='rgba(60,40,20,.4)'; c.lineWidth=2; for(const [a,b,r] of [[430,700,22],[460,690,26],[495,702,20],[455,710,18],[405,708,16]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); } c.restore();
      alpagaPd62P(c,575,705,300,{sens:1,coul:'#f3e5c8',cut:-12+Math.min(1,Math.max(0,(T-tTo)/3))*10}); floconsPd62P(c,T,470,540,690); rosaliePd62P(c,345,705,.74,{geste:'tond'});
      et(c,T,finTitre+.08,'Rosalie',180,94,58,BLEU); et(c,T,tEl,'éleveuse d’alpagas',250,186,52,VERT); et(c,T,tTo,'elle les tond',840,94,52,ORANGE); et(c,T,tLa,'leur laine',840,186,52,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de pelotes',dCo,mq1('de'),mq1('pelotes',2)),ph(`faut-il${NBSP}?`,dFa)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Il faut 24.','faut',2],[`Il faut 24${NBSP}pelotes.`,'faut',3],[`Il faut 24${NBSP}bonnets.`,'faut',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`Il faut 24${NBSP}pelotes.`,eAu,eAu,eAu)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien reste-t-il',fCo,fRe),ph(`de foin${NBSP}?`,mq2('de',2),mq2('foin',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`Ils ont mangé 60${NBSP}kg de foin.`,'ils'],[`Il reste 60${NBSP}kg${NBSP}de${NBSP}foin.`,'reste'],[`Il reste 30${NBSP}kg${NBSP}de${NBSP}foin.`,'reste',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`Il reste 30${NBSP}kg de foin.`,g30,g30,g30,g30,g30)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l3+3,'Rédiger une<br>réponse claire');
  return { clips,FIN,titre:"La laine de l'éleveuse d'alpagas",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
