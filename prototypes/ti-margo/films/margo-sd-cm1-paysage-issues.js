/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — PAYSAGE 73 : « Les dés de l'inventrice de jeux » (micro probabilite_issues), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-issues-paysage.json.
   Lou, inventrice de jeux de société, et son chat noir. Dé à 6 faces : 6 issues ; roue de 8 cases, 3 couleurs : 3 issues ; dé à 12 faces : 13 n'est pas une issue.
   Q1 : sac de 5 vertes, 2 bleues, 1 rouge : combien de couleurs ? → B (3). Q2 : dé à 6 faces, au moins 5 : combien de faces ? → A (2).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd73P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd73P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd73P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Le CHAT NOIR assis, de profil : (x, yBas), h (hauteur ≈ 1,3 h, largeur ≈ 1,1 h) ; sens = 1 regarde à droite ; pousse = patte avant tendue */
function chatSd73P(c,x,yBas,h,{sens=1,z=1,pousse=false,queue=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round'; const N='#212529', B='#868e96';
  c.strokeStyle=B; c.lineWidth=17; c.beginPath(); c.moveTo(-26,-10); c.quadraticCurveTo(-74,-8,-70,-50+8*Math.sin(queue)); c.quadraticCurveTo(-68,-80,-52,-86+6*Math.sin(queue)); c.stroke();
  c.strokeStyle=N; c.lineWidth=12; c.beginPath(); c.moveTo(-26,-10); c.quadraticCurveTo(-74,-8,-70,-50+8*Math.sin(queue)); c.quadraticCurveTo(-68,-80,-52,-86+6*Math.sin(queue)); c.stroke();
  c.fillStyle=N; c.strokeStyle=B; c.lineWidth=2.5; c.beginPath(); c.ellipse(-4,-40,36,40,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-18,-8,22,9,0,0,7); c.fill(); c.stroke();
  if(pousse){ c.strokeStyle=B; c.lineWidth=15; c.beginPath(); c.moveTo(18,-48); c.lineTo(60,-18); c.stroke(); c.strokeStyle=N; c.lineWidth=10; c.beginPath(); c.moveTo(18,-48); c.lineTo(60,-18); c.stroke(); }
  else { c.strokeStyle=B; c.lineWidth=15; c.beginPath(); c.moveTo(16,-44); c.lineTo(20,-4); c.stroke(); c.strokeStyle=N; c.lineWidth=10; c.beginPath(); c.moveTo(16,-44); c.lineTo(20,-4); c.stroke(); }
  c.fillStyle=N; c.strokeStyle=B; c.lineWidth=2.5; c.beginPath(); c.moveTo(2,-100); c.lineTo(-2,-130); c.lineTo(18,-110); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(24,-112); c.lineTo(36,-132); c.lineTo(42,-102); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(5,-104); c.lineTo(3,-121); c.lineTo(14,-110); c.closePath(); c.fill(); c.beginPath(); c.moveTo(28,-111); c.lineTo(35,-124); c.lineTo(38,-105); c.closePath(); c.fill();
  c.fillStyle=N; c.strokeStyle=B; c.beginPath(); c.arc(20,-86,26,0,7); c.fill(); c.stroke();
  for(const ex of [14,32]){ c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(ex,-90,6,7,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex+1,-90,1.8,6,0,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(38,-80); c.lineTo(46,-80); c.lineTo(42,-75); c.closePath(); c.fill();
  c.strokeStyle='#dee2e6'; c.lineWidth=1.5; for(const d of [-3,2]){ c.beginPath(); c.moveTo(40,-74); c.lineTo(62,-76+d*2); c.stroke(); }
  c.restore(); }
/* Les POINTS d'une face de dé (n de 1 à 6) dans le repère (u, v) de −1 à 1 */
function pointsSd73P(c,n,r){ const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];
  c.fillStyle='#212529'; for(const [u,v] of P){ c.beginPath(); c.arc(u*.55,v*.55,r,0,7); c.fill(); } }
/* Un DÉ en perspective : (x, y) le centre de la face avant, s le côté ; f = [avant, dessus, droite] */
function de3Sd73P(c,x,y,s,f=[1,2,3],{z=1,a=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(a); const k=Math.min(1.08,z); c.scale(k,k); const h=s/2, dx=s*.36, dy=-s*.3; c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=3;
  const poly=(P,coul)=>{ c.fillStyle=coul; c.beginPath(); P.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py)); c.closePath(); c.fill(); c.stroke(); };
  poly([[-h,-h],[h,-h],[h+dx,-h+dy],[-h+dx,-h+dy]],'#e9ecef'); poly([[h,-h],[h+dx,-h+dy],[h+dx,h+dy],[h,h]],'#ced4da'); poly([[-h,-h],[h,-h],[h,h],[-h,h]],'#f8f9fa');
  const PT={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  const face=(n,ox,oy,a1,b1,a2,b2)=>{ c.fillStyle='#212529'; for(const [u,v] of PT[n]){ c.beginPath(); for(let j=0;j<16;j++){ const t=j*Math.PI/8, pu=u*.55+.16*Math.cos(t), pv=v*.55+.16*Math.sin(t); const X=ox+pu*a1+pv*a2, Y=oy+pu*b1+pv*b2; j?c.lineTo(X,Y):c.moveTo(X,Y); } c.closePath(); c.fill(); } };
  face(f[0],0,0,h,0,0,h); face(f[1],dx/2,-h+dy/2,h,0,dx/2,dy/2); face(f[2],h+dx/2,dy/2,dx/2,dy/2,0,h); c.restore(); }
/* Une FACE de dé à plat : (x, y) le centre, s le côté, n ; lueur = la face s'allume */
function faceSd73P(c,x,y,s,n,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); if(lueur){ c.shadowColor='#8ce99a'; c.shadowBlur=26*lueur; }
  c.fillStyle=lueur?'#d3f9d8':'#f8f9fa'; c.strokeStyle=lueur?'#2b8a3e':'#495057'; c.lineWidth=lueur?6:3; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,s*.16); c.fill(); c.stroke(); c.shadowBlur=0;
  c.save(); c.scale(s/2,s/2); pointsSd73P(c,n,.16); c.restore(); c.restore(); }
/* La ROUE de 8 cases (4 bleues, 3 jaunes, 1 rouge) sur son pied : (x, y) le centre, r, a = l'angle */
function roueSd73P(c,x,y,r,a){ const C=['#1c7ed6','#fcc419','#1c7ed6','#fcc419','#1c7ed6','#fcc419','#1c7ed6','#e03131']; c.save();
  c.fillStyle='#8a4b2a'; c.fillRect(x-12,y,24,r+70); c.beginPath(); c.roundRect(x-80,y+r+62,160,20,8); c.fill();
  c.translate(x,y); c.strokeStyle='#f8f9fa'; c.lineWidth=4; C.forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r,a+i*Math.PI/4,a+(i+1)*Math.PI/4); c.closePath(); c.fill(); c.stroke(); });
  c.lineWidth=8; c.strokeStyle='#495057'; c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(0,0,18,0,7); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-22,-r-34); c.lineTo(22,-r-34); c.lineTo(0,-r+14); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un DÉ À 12 FACES vu de face : (x, y), R ; nums = les nombres des 6 faces visibles (centre d'abord) ; tN = instant où ils paraissent */
function d12Sd73P(c,T,x,y,R,nums,tN){ c.save(); c.translate(x,y); const r=R*.5, D=[...Array(10)].map((_,i)=>[R*Math.cos(-Math.PI/2+i*Math.PI/5),R*Math.sin(-Math.PI/2+i*Math.PI/5)]), P=[...Array(5)].map((_,i)=>[r*Math.cos(-Math.PI/2+i*2*Math.PI/5),r*Math.sin(-Math.PI/2+i*2*Math.PI/5)]);
  c.lineJoin='round'; c.strokeStyle='#5f3dc4'; c.lineWidth=4; c.fillStyle='#9775fa'; c.beginPath(); D.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#b197fc'; c.beginPath(); P.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); for(let i=0;i<5;i++){ c.moveTo(P[i][0],P[i][1]); c.lineTo(D[2*i][0],D[2*i][1]); } c.stroke();
  if(T>=tN){ const zz=Math.min(1.08,zoom(T,tN,.35)); ecrire(c,nums[0],0,4,R*.3*zz,'#fff'); for(let i=0;i<5;i++){ const V=[P[i],D[2*i],D[2*i+1],D[(2*i+2)%10],P[(i+1)%5]], m=[V.reduce((a,v)=>a+v[0],0)/5,V.reduce((a,v)=>a+v[1],0)/5]; ecrire(c,nums[i+1],m[0],m[1],R*.24*zz,'#f3f0ff'); } }
  c.restore(); }
/* Une BILLE : (x, y), r, coul */
function billeSd73P(c,x,y,r,coul,z=1){ if(z<=0) return; const R=r*Math.min(1.08,z); c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(x-R*.35,y-R*.38,R*.3,R*.2,-.6,0,7); c.fill(); c.restore(); }
/* Le SAC de toile ouvert : (x, yBas), w ; yB = le bord du sac */
function sacSd73P(c,x,yBas,w){ const h=w*.85, yB=yBas-h; c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6f4518'; c.lineWidth=4;
  c.beginPath(); c.moveTo(x-w*.46,yB); c.quadraticCurveTo(x-w*.62,yBas-h*.3,x-w*.4,yBas); c.lineTo(x+w*.4,yBas); c.quadraticCurveTo(x+w*.62,yBas-h*.3,x+w*.46,yB); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a26b3a'; c.beginPath(); c.ellipse(x,yB,w*.46,w*.08,0,0,Math.PI); c.fill(); c.stroke();
  c.strokeStyle='#f1e3c8'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w*.44,yB+12); c.quadraticCurveTo(x,yB+30,x+w*.44,yB+12); c.stroke(); c.restore(); }
/* LOU, l'inventrice de jeux : chignon traversé d'un crayon, pull violet, tablier jaune avec des dés brodés */
function louSd73P(c,x,yBas,s,{brasD=null,brasG=null}={}){ const o={haut:'#9c36b5',bas:'#364fc7',tablier:'#ffd43b',bottes:'#212529',peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon'}; if(brasD) o.brasD=brasD; if(brasG) o.brasG=brasG;
  persoSd73P(c,x,yBas,s,o); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#fab005'; c.lineWidth=9; c.beginPath(); c.moveTo(-34,-538); c.lineTo(30,-506); c.stroke(); c.strokeStyle='#f783ac'; c.beginPath(); c.moveTo(-40,-541); c.lineTo(-32,-537); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(30,-506); c.lineTo(38,-502); c.stroke();
  for(const [px,py,n] of [[-16,-290,5],[18,-250,2]]){ c.save(); c.translate(px,py); c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(-14,-14,28,28,5); c.fill(); c.stroke(); c.scale(14,14); pointsSd73P(c,n,.2); c.restore(); }
  c.restore(); }
/* Un PION de jeu : (x, yBas), h, coul */
function pionSd73P(c,x,yBas,h,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-h*.32,yBas); c.quadraticCurveTo(x-h*.2,yBas-h*.5,x-h*.1,yBas-h*.62); c.lineTo(x+h*.1,yBas-h*.62); c.quadraticCurveTo(x+h*.2,yBas-h*.5,x+h*.32,yBas); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(x,yBas-h*.76,h*.2,0,7); c.fill(); c.stroke(); c.restore(); }
/* L'ATELIER : mur, étagères de boîtes de jeux, tableau de liège avec des cartes, grande table */
function atelierSd73P(c,T){ c.fillStyle='#ffe8cc'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffd8a8'; for(let a=-140;a<1200;a+=120) c.fillRect(a,-60,60,600);
  c.fillStyle='#8a4b2a'; for(const y of [250,420]) c.fillRect(-140,y,330,14);
  [['#e03131',-120,180,90,70],['#1c7ed6',-20,195,110,55],['#2f9e44',100,170,70,80],['#f08c00',-110,352,120,68],['#9c36b5',20,360,130,60]].forEach(([col,bx,by,bw,bh])=>{ c.fillStyle=col; c.fillRect(bx,by,bw,bh); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(bx+10,by+bh*.35,bw-20,bh*.25); });
  c.fillStyle='#d9a066'; c.strokeStyle='#8a4b2a'; c.lineWidth=8; c.beginPath(); c.roundRect(600,190,420,230,8); c.fill(); c.stroke();
  [['#ffc9c9',640,215,-.1],['#a5d8ff',730,230,.08],['#b2f2bb',830,212,-.05],['#ffec99',920,228,.12],['#d0bfff',690,320,.06],['#ffd8a8',800,318,-.08],['#c3fae8',900,322,.04]].forEach(([col,cx,cy,a])=>{ c.save(); c.translate(cx+30,cy+40); c.rotate(a); c.fillStyle=col; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(-30,-40,60,80,6); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-28,4,0,7); c.fill(); c.restore(); });
  c.fillStyle='#a0522d'; c.fillRect(330,520,880,28); c.fillStyle='#8a4b2a'; c.fillRect(360,548,26,260); c.fillRect(1120,548,26,260);
  c.fillStyle='#e9c46a'; c.fillRect(-140,700,1340,140); }

FILMS['issues']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.39, '01-de':13.225, '02-roue':12.13, '03-impossible':10.8, '04-question':19.165, '04b-reponse':11.24, '05-question':16.54, '05b-reponse':14.825, '06-appris':10.67, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['issues'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Lou')-.08, tIn=m0('invente'), tCa=m0('cartes'), tPr=m0('premier'), tCh=m0('chat');
  const aPo=m1('pousse'), aQu=m1('Quels'), aN=[m1('Un',2),m1('deux'),m1('trois'),m1('quatre'),m1('cinq'),m1('six')], aIs=m1('issue'), a6=m1('six',2), aIs2=m1('issues');
  const bRo=m2('roue'), b8=m2('huit'), b3=m2('trois'), bQu=m2('Quelle'), bBl=m2('Bleu'), bJa=m2('jaune'), bRg=m2('rouge'), b3b=m2('trois',2), bCo=m2('couleurs',2), bCa=m2('cases',2);
  const c12=m3('douze'), cDe=m3('de',2), cUn=m3('un',2), cA=m3('à',2), c12b=m3('douze',2), c13=m3('treize'), cNo=m3('Non'), cIs=m3('issue');
  const d5=mq1('cinq'), dVe=mq1('vertes'), d2=mq1('deux'), dBl=mq1('bleues'), d1=mq1('une'), dRo=mq1('rouge'), dLo=mq1('Lou'), dCo=mq1('Combien'), dCou=mq1('couleurs');
  const R1=w=>lettreT('04b-reponse',w), eVe=mr1('Vert'), eBl=mr1('bleu'), eRo=mr1('rouge'), e3=mr1('trois'), e3b=mr1('trois',2), eIs=mr1('issues'), eA=R1('A'), eCo=mr1('compte'), eBi=mr1('billes'), eC=R1('C'), eCo2=mr1('compte',2), eVe2=mr1('vertes');
  const f6=mq2('six'), fGa=mq2('gagne'), fMo=mq2('moins'), f5=mq2('cinq'), fCo=mq2('Combien'), fGr=mq2('gagner');
  const R2=w=>lettreT('05b-reponse',w), gAu=mr2('Au'), gMo=mr2('moins'), g5=mr2('cinq'), gCe=mr2('c\'est'), g5b=mr2('cinq',2), gPl=mr2('plus'), g5c=mr2('cinq',3), gEt=mr2('et'), g6=mr2('six'), g2=mr2('Deux'), gFa=mr2('faces'), gB=R2('B'), gOu=mr2('oublie'), gAus=mr2('aussi'), gC=R2('C'), gRe=mr2('répète'), gFa2=mr2('faces',2);
  const hIs=mA('issue'), hLi=mA('liste'), hCh=mA('chaque');
  const rep1=eVe-.12, rep2=gAu-.12;
  const VE='#40c057', BL='#1c7ed6', RO='#e03131';
  /* les 8 billes du sac : [x, y, couleur, instant] ; 5 vertes, 2 bleues, 1 rouge */
  const BILLES=[[226,330,VE,d5],[276,330,BL,d2],[326,330,VE,d5+.1],[376,330,VE,d5+.2],[251,287,VE,d5+.3],[301,287,RO,d1],[351,287,BL,d2+.1],[301,244,VE,d5+.4]];
  const glisse=T=>Math.min(1,Math.max(0,(T-aPo)/.9));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les issues',520,62,62,ORANGE);
      apprisSd73P(c,T,1,-30,190,['une issue :','un résultat possible'],hIs,{taille:60,coul:'#ffc078'});
      apprisSd73P(c,T,2,-30,380,['je fais la liste,','sans oubli'],hLi,{taille:60,coul:'#74c0fc'});
      apprisSd73P(c,T,3,-30,565,['chaque résultat','une seule fois'],hCh,{taille:60,coul:'#8ce99a'});
      for(let i=0;i<6;i++){ const t=hLi+i*.12; if(T>=t) faceSd73P(c,930+(i%2)*110,230+Math.floor(i/2)*110,84,i+1,{z:zoom(T,t,.25)}); } }
    else if(T>=rep2){ /* le 5 et le 6 : 2 faces */
      for(let i=0;i<6;i++){ const n=i+1, l=n===5?(T>=g5c?1:0):n===6?(T>=g6?1:0):0; faceSd73P(c,60+(i%3)*155,95+Math.floor(i/3)*125,100,n,{lueur:l}); }
      ligneTA(c,T,215,330,[['au moins',gMo],['5',g5],['=',gCe],['5',g5b],['ou plus',gPl]],60,{maxW:560});
      ligneTA(c,T,215,425,[['5',g5c],['et',gEt],['6',g6],[':',g2-.05],['2 faces',g2,OK]],80,{maxW:560});
      piegeTA(c,T,'B',-54,535,['le 5 compte aussi'],gB,gOu,gAus+.3,{taille:50,maxW:500}); piegeTA(c,T,'C',-54,650,['le nombre 5, pas','le nombre de faces'],gC,gRe,gFa2+.3,{taille:50,maxW:500}); }
    else if(T>=q2){ /* un dé à 6 faces ; Lou gagne avec au moins 5 */
      et(c,T,f6,`un dé à 6${NBSP}faces`,215,62,50,BLEU);
      ligneTA(c,T,215,150,[['Lou gagne',fGa,'#ffc078'],[':',fMo-.1],['au moins',fMo],['5',f5,J]],58,{maxW:560});
      ligneTA(c,T,215,238,[['combien de faces',fCo]],56,{maxW:560}); ligneTA(c,T,215,312,[[`gagnantes${NBSP}?`,fGr,J]],56,{maxW:560});
      c.fillStyle='#a0522d'; c.fillRect(150,560,360,18); c.fillStyle='#8a4b2a'; c.fillRect(170,578,16,127); c.fillRect(470,578,16,127);
      de3Sd73P(c,300,485,150,[1,3,2]); louSd73P(c,-25,705,.5); }
    else if(T>=rep1){ /* vert, bleu, rouge : 3 issues */
      [[60,VE,'vert',eVe],[215,BL,'bleu',eBl],[370,RO,'rouge',eRo]].forEach(([x,col,s,t])=>{ if(T>=t){ billeSd73P(c,x,115,42,col,zoom(T,t,.3)); ecrire(c,s,x,200,48,col==BL?'#74c0fc':col==RO?'#ff8787':'#8ce99a'); } });
      ligneTA(c,T,215,300,[['3',e3],['couleurs possibles',e3+.2]],58,{maxW:560});
      ligneTA(c,T,215,400,[['3',e3b,OK],['issues',eIs,OK]],92,{maxW:560});
      piegeTA(c,T,'A',-54,530,['8 : toutes','les billes'],eA,eCo,eBi+.3,{taille:50,maxW:500}); piegeTA(c,T,'C',-54,655,['5 : les vertes','seulement'],eC,eCo2,eVe2+.3,{taille:50,maxW:500}); }
    else if(T>=q1){ /* le sac de billes de Lou */
      ligneTA(c,T,215,62,[['5',d5],['vertes',dVe,'#8ce99a'],['2',d2],['bleues',dBl,'#74c0fc'],['1',d1],['rouge',dRo,'#ff8787']],56,{maxW:590});
      if(T>=dCo) ligneTA(c,T,215,152,[['combien de',dCo],[`couleurs${NBSP}?`,dCou,J]],56,{maxW:560});
      c.fillStyle='#a0522d'; c.fillRect(110,600,400,18); c.fillStyle='#8a4b2a'; c.fillRect(130,618,16,87); c.fillRect(474,618,16,87);
      sacSd73P(c,301,600,300); BILLES.forEach(([x,y,col,t])=>{ if(T>=t) billeSd73P(c,x,y,24,col,zoom(T,t,.3)); });
      louSd73P(c,-25,705,.5,{brasD:T>=dLo?[[96,-330],[150,-400]]:null}); }
    else if(T>=l3){ /* le dé à 12 faces : 13 n'est pas une issue */
      d12Sd73P(c,T,280,370,230,['12','1','5','9','3','7'],c12b);
      if(T<q1-.15) et(c,T,c12,'un dé à 12 faces',830,90,54,BLEU); ligneTA(c,T,830,195,[['de',cDe],['1',cUn],['à',cA],['12',c12b]],76,{maxW:560});
      if(T>=c13){ ecrire(c,`13${NBSP}?`,830,360,130*Math.min(1.08,zoom(T,c13,.4)),J); barreTA(c,740,300,920,420,(T-cNo)/.3,12); barreTA(c,740,420,920,300,(T-cNo-.2)/.3,12); }
      if(T<q1-.15){ et(c,T,cNo,`Non${NBSP}!`,830,500,58,ROSE); et(c,T,cIs,'13 : pas une issue',830,610,54,ORANGE); } }
    else if(T>=l2){ /* la roue : 8 cases, 3 couleurs */
      const u=Math.min(1,Math.max(0,(T-bRo)/2.6)), a=-Math.PI/2+.2+(1-(1-u)*(1-u))*Math.PI*5.3; roueSd73P(c,250,320,205,a);
      et(c,T,b8,'8 cases',820,80,54,BLEU); et(c,T,b3,'3 couleurs',820,175,54,ORANGE); et(c,T,bQu,`quelle couleur${NBSP}?`,820,270,54,J);
      [[660,BL,'bleu',bBl,'#74c0fc'],[830,'#fcc419','jaune',bJa,'#ffe066'],[1000,RO,'rouge',bRg,'#ff8787']].forEach(([x,col,s,t,ct])=>{ if(T>=t){ billeSd73P(c,x,385,40,col,zoom(T,t,.3)); ecrire(c,s,x,468,50,ct); } });
      ligneTA(c,T,830,565,[['3',b3b,OK],['issues',b3b+.2,OK]],84,{maxW:560});
      et(c,T,bCo,'je compte les couleurs',300,665,48,VERT); et(c,T,bCa,'pas les cases',860,665,48,ROSE); }
    else if(T>=l1){ /* le dé à 6 faces : 6 issues */
      c.fillStyle='#a0522d'; c.fillRect(-60,360,600,18); chatSd73P(c,90,360,190,{pousse:T>=aPo&&T<aPo+1.1,queue:T*2});
      const g=glisse(T); de3Sd73P(c,270+150*g,300,110,[5,1,3],{a:Math.sin(g*Math.PI)*.08});
      et(c,T,aQu,`quels résultats${NBSP}?`,830,90,54,ORANGE); et(c,T,aIs,'une issue :',830,200,52,BLEU); et(c,T,aIs+.25,'un résultat possible',830,290,52,BLEU);
      aN.forEach((t,i)=>{ if(T>=t){ const x=520+(i-2.5)*175; faceSd73P(c,x,470,104,i+1,{z:zoom(T,t,.3)}); ecrire(c,String(i+1),x,577,62*Math.min(1.08,zoom(T,t,.35)),J); } });
      ligneTA(c,T,520,665,[['6',a6,OK],['issues',aIs2,OK]],80); }
    else { /* l'accroche : l'atelier de Lou, le chat pousse un dé */
      atelierSd73P(c,T); louSd73P(c,230,712,.72,{brasD:[[96,-320],[140,-250]]});
      for(const [px,col] of [[440,'#e03131'],[490,'#1c7ed6'],[1100,'#2f9e44']]) pionSd73P(c,px,520,64,col);
      for(const [cx,a,col] of [[560,-.25,'#ffc9c9'],[590,0,'#a5d8ff'],[620,.25,'#b2f2bb']]){ c.save(); c.translate(cx,516); c.rotate(a); c.fillStyle=col; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(-24,-70,48,70,5); c.fill(); c.stroke(); c.restore(); }
      const pp=((T-2)%4+4)%4, g=Math.min(1,Math.max(0,(pp-1)/.8)); chatSd73P(c,800,520,150,{pousse:pp>.6&&pp<2,queue:T*2});
      de3Sd73P(c,900+90*g-(pp>3.2?90*(pp-3.2)/.8:0),488,58,[2,6,3],{a:g*.05}); de3Sd73P(c,1030,490,54,[4,1,2]);
      et(c,T,finTitre+.08,'Lou',250,70,58,VERT); et(c,T,tIn,'inventrice de jeux',330,168,50,BLEU); et(c,T,tPr,'son premier testeur',820,70,52,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de couleurs différentes',dCo,mq1('de'),dCou,mq1('différentes')),ph(`peuvent sortir${NBSP}?`,mq1('peuvent'),mq1('sortir'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['8','huit'],['3','trois'],['5','cinq',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`vert, bleu, rouge${NBSP}: 3${NBSP}issues`,eVe,eBl,eRo,e3b)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien de faces',fCo,mq2('de',2),mq2('faces',2)),ph(`la font gagner${NBSP}?`,mq2('la'),mq2('font'),fGr)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['2','deux'],['1','une'],['5','cinq',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`5 et 6${NBSP}: 2 faces`,g5c,gEt,g6,g2,gFa)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+5,'Toutes les<br>issues');
  return { clips,FIN,titre:"Les dés de l'inventrice de jeux",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
