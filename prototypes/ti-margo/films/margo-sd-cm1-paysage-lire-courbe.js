/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — PAYSAGE 71 : « Le vautour de l'ornithologue » (micro graphique_courbe_lire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-lire-courbe-paysage.json.
   Étienne, ornithologue (gilet kaki, chapeau, jumelles, longue-vue sur trépied). Courbe de l'altitude du vautour : 8 h 200 m, 9 h 300, 10 h 500, 11 h 800 (le sommet), 12 h 600, 13 h 400.
   La courbe passe EXACTEMENT par ces points (cubique monotone : rien ne dépasse le sommet de 11 h). Axe de gauche gradué de 100 en 100 m, axe du bas de 1 h en 1 h.
   Lecture : je pars d'en bas, je monte jusqu'à la courbe, je vais à gauche (flèches jaunes, au mot). Q1 : à 12 h → C 600 m (A 800 m : le sommet, à 11 h ; B 12 m : l'heure).
   Q2 : 9 h 300 m, 11 h 800 m → A 500 m (B 800 + 300 ; C la hauteur d'arrivée). Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd71P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd71P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd71P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une COURBE LISSE qui passe EXACTEMENT par les points P = [[x, y], …] et ne dépasse jamais entre deux points (cubique monotone de Fritsch-Carlson) ; renvoie f(x) */
function lisseSd71P(P){ const n=P.length, d=[], m=[]; for(let i=0;i<n-1;i++) d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  m[0]=d[0]; m[n-1]=d[n-2]; for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){ if(d[i]===0){ m[i]=0; m[i+1]=0; continue; } const a=m[i]/d[i], b=m[i+1]/d[i], s=a*a+b*b; if(s>9){ const k=3/Math.sqrt(s); m[i]=k*a*d[i]; m[i+1]=k*b*d[i]; } }
  return x=>{ let i=0; while(i<n-2&&x>P[i+1][0]) i++; const h=P[i+1][0]-P[i][0], t=Math.max(0,Math.min(1,(x-P[i][0])/h)), t2=t*t, t3=t2*t;
    return (2*t3-3*t2+1)*P[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*P[i+1][1]+(t3-t2)*h*m[i+1]; }; }
/* Une GRADUATION qui s'allume : l = 0 → 1 (fond jaune, plus grande) ; rouge = la graduation d'un piège */
function graduSd71P(c,s,x,y,t,l=0,align='center',rouge=false){ const k=t*(1+.12*Math.min(1,l)); c.save(); c.font=`800 ${k}px "Segoe UI"`; const w=c.measureText(s).width, x0=align==='right'?x-w:x-w/2;
  if(l>0){ c.fillStyle=rouge?`rgba(255,135,135,${.3*Math.min(1,l)})`:`rgba(255,212,59,${.3*Math.min(1,l)})`; c.beginPath(); c.roundRect(x0-8,y-k*.62,w+16,k*1.24,10); c.fill(); }
  c.restore(); ecrire(c,s,x,y,k,l>0?(rouge?'#ff8787':'#ffd43b'):'#f8f9fa',align); }
/* Un REPÈRE : G = {x0, y0 (l'origine), X(v), Y(v), xs : [[valeur, texte]] (bas), ys : [valeurs] (une ligne de grille chacune), yTexte : valeurs écrites, xFin, yHaut, tx (taille)} ;
   lumX / lumY = {valeur : 0 → 1} : la graduation s'allume ; rouge = {valeur : true} */
function repereSd71P(c,G,{lumX={},lumY={},rouge={},u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.lineCap='round'; const yG=G.Y(G.ys[G.ys.length-1]);
  c.strokeStyle='rgba(255,255,255,.17)'; c.lineWidth=2;
  for(const v of G.ys) if(v!==G.ys[0]){ c.beginPath(); c.moveTo(G.x0,G.Y(v)); c.lineTo(G.xFin-26,G.Y(v)); c.stroke(); }
  for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),yG); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.fillStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(G.x0,G.y0); c.lineTo(G.xFin-16,G.y0); c.moveTo(G.x0,G.y0); c.lineTo(G.x0,G.yHaut+16); c.stroke();
  c.beginPath(); c.moveTo(G.xFin,G.y0); c.lineTo(G.xFin-22,G.y0-11); c.lineTo(G.xFin-22,G.y0+11); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(G.x0,G.yHaut); c.lineTo(G.x0-11,G.yHaut+22); c.lineTo(G.x0+11,G.yHaut+22); c.closePath(); c.fill();
  c.lineWidth=4; for(const v of G.ys){ c.beginPath(); c.moveTo(G.x0-9,G.Y(v)); c.lineTo(G.x0,G.Y(v)); c.stroke(); } for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),G.y0+9); c.stroke(); }
  for(const v of (G.yTexte||G.ys)) graduSd71P(c,String(v),G.x0-16,G.Y(v),G.tx,lumY[v]||0,'right',!!rouge['y'+v]);
  for(const [v,s] of G.xs) graduSd71P(c,s,G.X(v),G.y0+G.tx*.98,G.tx,lumX[v]||0,'center',!!rouge['x'+v]);
  c.restore(); }
/* La COURBE de f, de la valeur a à la valeur b (u = 0 → 1 : elle se trace de gauche à droite) */
function courbeSd71P(c,G,f,a,b,{u=1,coul='#ff8787',lw=8}={}){ if(u<=0) return; const e=a+(b-a)*Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  for(let k=0;k<=80;k++){ const x=a+(e-a)*k/80, px=G.X(x), py=G.Y(f(x)); k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.restore(); }
/* Une FLÈCHE de (x1, y1) à (x2, y2) qui pousse (u = 0 → 1) */
function flecheSd71P(c,x1,y1,x2,y2,u=1,coul='#ffd43b',lw=7,p=22){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x-x1,y-y1);
  c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(L>p*.7){ c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*p*.7,y-Math.sin(a)*p*.7); c.stroke(); }
  const q=Math.min(p,L+6); c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a)*q-Math.sin(a)*q*.6,y-Math.sin(a)*q+Math.cos(a)*q*.6); c.lineTo(x-Math.cos(a)*q+Math.sin(a)*q*.6,y-Math.sin(a)*q-Math.cos(a)*q*.6); c.closePath(); c.fill(); c.restore(); }
/* Un POINTILLÉ de (x1, y1) à (x2, y2) */
function pointilleSd71P(c,x1,y1,x2,y2,coul='#ffd43b',lw=4,u=1){ if(u<=0) return; u=Math.min(1,u); c.save(); c.setLineDash([12,10]); c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); c.restore(); }
/* La LECTURE d'une valeur : un rond en bas (tD), je monte jusqu'à la courbe (tM0 → tM1), je vais à gauche (tG0 → tG1) */
function lectureSd71P(c,T,G,xv,yv,tD,tM0,tM1,tG0,tG1,coul='#ffd43b'){ if(T<tD) return; const px=G.X(xv), py=G.Y(yv);
  c.fillStyle=coul; c.beginPath(); c.arc(px,G.y0,11*Math.min(1.15,zoom(T,tD,.4)),0,7); c.fill();
  flecheSd71P(c,px,G.y0-14,px,py+8,(T-tM0)/(tM1-tM0),coul);
  if(T>=tM1-.05){ c.fillStyle=coul; c.beginPath(); c.arc(px,py,12*Math.min(1.15,zoom(T,tM1-.05,.4)),0,7); c.fill(); }
  flecheSd71P(c,px-14,py,G.x0+8,py,(T-tG0)/(tG1-tG0),coul); }
/* Le VAUTOUR qui plane, vu de face : (x, y) le centre du corps, s (envergure ≈ 480 × s) ; ses grandes ailes brunes aux « doigts » écartés, sa collerette blanche, sa tête pâle et son bec crochu ;
   balise = 0 → 1 : la petite balise (antenne, lumière qui clignote) sur son dos */
function vautourSd71P(c,x,y,s,{balise=0,T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const AILE=[[18,-34],[110,-66,'q'],[190,-44],[238,-36],[204,-28],[244,-20],[206,-12],[242,-2],[204,4],[234,16],[198,18],[220,32],[186,30],[160,44],[140,36],[120,46],[100,38],[80,48],[60,40],[40,46],[20,34]];
  for(const sg of [-1,1]){ c.save(); c.scale(sg,1); c.fillStyle='#4a3020'; c.strokeStyle='#24160c'; c.lineWidth=3; c.beginPath(); c.moveTo(18,-34); c.quadraticCurveTo(110,-66,190,-44);
    for(const [a,b] of AILE.slice(3)) c.lineTo(a,b); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#8b6a47'; c.beginPath(); c.moveTo(22,-31); c.quadraticCurveTo(110,-60,184,-40); c.quadraticCurveTo(110,-22,24,-8); c.closePath(); c.fill();
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; for(const k of [70,110,150]){ c.beginPath(); c.moveTo(k,-20); c.lineTo(k-6,36); c.stroke(); } c.restore(); }
  c.fillStyle='#3a2416'; c.beginPath(); c.moveTo(-18,50); c.lineTo(-36,106); c.lineTo(36,106); c.lineTo(18,50); c.closePath(); c.fill();
  c.fillStyle='#7a5232'; c.strokeStyle='#24160c'; c.lineWidth=3; c.beginPath(); c.ellipse(0,12,32,58,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f1ede4'; for(let k=0;k<9;k++){ const a=Math.PI+k/8*Math.PI; c.beginPath(); c.arc(Math.cos(a)*24,-38+Math.sin(a)*10,12,0,7); c.fill(); } c.beginPath(); c.ellipse(0,-38,30,16,0,0,7); c.fill();
  c.fillStyle='#d9b8a8'; c.strokeStyle='#8a6a5a'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-8,-46); c.quadraticCurveTo(-4,-76,10,-84); c.lineTo(22,-78); c.quadraticCurveTo(10,-64,10,-44); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(14,-90,19,15,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#e9d8a6'; c.strokeStyle='#6b5a3a'; c.beginPath(); c.moveTo(28,-97); c.quadraticCurveTo(50,-98,52,-82); c.quadraticCurveTo(47,-87,40,-85); c.lineTo(28,-85); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(45,-92); c.quadraticCurveTo(54,-89,52,-80); c.quadraticCurveTo(48,-85,44,-87); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(17,-94,3.6,0,7); c.fill();
  if(balise>0){ c.globalAlpha=Math.min(1,balise); c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-22,-14); c.lineTo(-44,-66); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#343a40'; c.lineWidth=2; c.beginPath(); c.roundRect(-34,-22,26,16,4); c.fill(); c.stroke();
    const on=Math.sin(T*7)>0; if(on){ c.fillStyle='rgba(255,224,102,.55)'; c.beginPath(); c.arc(-44,-68,13,0,7); c.fill(); } c.fillStyle=on?'#ffd43b':'#e67700'; c.beginPath(); c.arc(-44,-68,5,0,7); c.fill(); }
  c.restore(); }
/* ÉTIENNE, l'ornithologue : gilet kaki, chapeau de toile, jumelles sur la poitrine, l'œil à la LONGUE-VUE posée sur un trépied ; a = l'angle de la longue-vue (vers le haut à droite) */
function etienneSd71P(c,x,yBas,s,a=.3){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=8; for(const k of [90,160,230]){ c.beginPath(); c.moveTo(160,-500); c.lineTo(k,0); c.stroke(); } c.restore();
  persoSd71P(c,x,yBas,s,{haut:'#6b7b3a',bas:'#5c4b3a',bottes:'#3b2a1a',peau:'#e0ac69',cheveux:'#4a2c12',coupe:'court',tablier:'#8a9a52',brasD:[[104,-396],[118,-470]],brasG:[[-84,-300],[-22,-350]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-424); c.lineTo(-15,-356); c.moveTo(26,-424); c.lineTo(15,-356); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-27,-360,23,34,6); c.roundRect(4,-360,23,34,6); c.fill();
  c.fillStyle='#c9b47a'; c.strokeStyle='#7a6a3a'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-500,72,14,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-40,-502); c.quadraticCurveTo(-36,-548,0,-548); c.quadraticCurveTo(36,-548,40,-502); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#5c4b3a'; c.fillRect(-40,-512,80,9);
  c.save(); c.translate(160,-510); c.rotate(-a); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d6b'; c.lineWidth=4; c.beginPath(); c.roundRect(-112,-15,252,30,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(140,-22,32,44,8); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-124,-10,16,20,4); c.fill(); c.restore();
  c.restore(); }
/* La FALAISE au soleil : ciel, soleil, montagnes au loin, la vallée tout en bas, la falaise à gauche (le haut à y = 600, jusqu'à x = 470) */
function falaiseSd71P(c,T){ const g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-140,-60,1340,860);
  c.fillStyle='rgba(255,236,153,.45)'; c.beginPath(); c.arc(1060,86,82,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(1060,86,52,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.9)'; for(const [a,b] of [[120,90],[560,140],[930,300]]){ const d=(T*6)%60; c.beginPath(); c.ellipse(a+d,b,64,18,0,0,7); c.ellipse(a+d+38,b-12,40,16,0,0,7); c.fill(); }
  c.fillStyle='#a5b4c8'; c.beginPath(); c.moveTo(300,860); c.lineTo(300,470); c.lineTo(420,400); c.lineTo(560,450); c.lineTo(700,360); c.lineTo(860,440); c.lineTo(1000,380); c.lineTo(1200,450); c.lineTo(1200,860); c.closePath(); c.fill();
  c.fillStyle='#8296b0'; c.beginPath(); c.moveTo(300,860); c.lineTo(300,560); c.lineTo(480,500); c.lineTo(640,560); c.lineTo(820,500); c.lineTo(1000,560); c.lineTo(1200,520); c.lineTo(1200,860); c.closePath(); c.fill();
  c.fillStyle='#8ac46a'; c.fillRect(300,640,900,220); c.fillStyle='#5c940d'; for(const [a,b] of [[560,668],[620,690],[700,662],[880,684],[960,664],[1050,690],[1110,668]]){ c.beginPath(); c.moveTo(a,b-40); c.lineTo(a-16,b); c.lineTo(a+16,b); c.closePath(); c.fill(); }
  c.strokeStyle='#4dabf7'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(520,720); c.quadraticCurveTo(760,670,1200,700); c.stroke();
  c.fillStyle='#c08a4a'; c.strokeStyle='#7a5328'; c.lineWidth=4; c.beginPath(); c.moveTo(-140,600); c.lineTo(470,600); c.lineTo(500,640); c.lineTo(488,690); c.lineTo(520,730); c.lineTo(510,860); c.lineTo(-140,860); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(90,55,20,.45)'; c.lineWidth=3; for(const y of [636,668,700]){ c.beginPath(); c.moveTo(-140,y); c.lineTo(490,y+(y-630)*.2); c.stroke(); }
  c.fillStyle='#74b816'; c.fillRect(-140,592,610,12); c.strokeStyle='#5c940d'; c.lineWidth=3; for(let x=-130;x<460;x+=34){ c.beginPath(); c.moveTo(x,596); c.lineTo(x-6,580); c.moveTo(x+6,596); c.lineTo(x+10,582); c.stroke(); } }

FILMS['lire-courbe']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.13, '01-axes':9.27, '02-lire':11.885, '03-monter':11.535, '04-question':16.29, '04b-reponse':14.435, '05-question':19.21, '05b-reponse':13.6, '06-appris':11.36, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['lire-courbe'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787', VC='#69db7c';
  const H=[8,9,10,11,12,13], VAL=[[8,200],[9,300],[10,500],[11,800],[12,600],[13,400]], fA=lisseSd71P(VAL), Y100=[0,100,200,300,400,500,600,700,800,900], XS=H.map(h=>[h,`${h}${NBSP}h`]);
  /* le grand repère des leçons, le petit des questions (x < 512), celui de « ce que tu as appris » */
  const G1={x0:40,y0:620,X:h=>110+130*(h-8),Y:v=>620-.5*v,xs:XS,ys:Y100,xFin:815,yHaut:140,tx:38};
  const G2={x0:-10,y0:430,X:h=>35+84*(h-8),Y:v=>430-.36*v,xs:XS,ys:Y100,xFin:505,yHaut:82,tx:30};
  const G3={x0:690,y0:600,X:h=>718+78*(h-8),Y:v=>600-.45*v,xs:XS,ys:Y100,yTexte:[0,200,400,600,800],xFin:1135,yHaut:168,tx:27};
  const finTitre=m0('Étienne')-.08, tOr=m0('ornithologue'), tBa=m0('balise'), tVa=m0('vautour'), tAl=m0('altitude'), tCo=m0('courbe');
  /* 01 : les axes, la courbe se trace */
  const aBas=m1('bas'), aHe=m1('heures'), aGa=m1('gauche'), aAl=m1("l'altitude"), aMe=m1('mètres'), aPl=m1('Plus'), aCo=m1('courbe'), aHa=m1('haute'), aHt=m1('haut');
  /* 02 : à 10 h, 500 m */
  const b10=m2('dix'), bPa=m2('pars'), bMo=m2('monte'), bCo=m2('courbe'), bVa=m2('vais'), bGa=m2('gauche'), b500=m2('cinq'), bMe=m2('mètres');
  /* 03 : elle monte jusqu'à 11 h (800 m), puis descend */
  const cMo=m3('monte'), cEl=m3("s'élève"), cHa=m3('haut'), c11=m3('onze',2), cH=m3('heures',2), c800=m3('huit'), cMe=m3('mètres'), cDe=m3('descend'), cAu=m3('aussi');
  /* Q1 : à 12 h */
  const d12=mq1('douze'), dAl=mq1('altitude');
  /* R1 : 600 m */
  const R1=w=>lettreT('04b-reponse',w), ePa=mr1('pars'), eMo=mr1('monte'), eCo=mr1('courbe'), eVa=mr1('vais'), eGa=mr1('gauche'), e600=mr1('six'), eA=R1('A'), ePo=mr1('point'), e11=mr1('onze'), eB=R1('B'), eLi=mr1('lit'), eAlt=mr1("l'altitude");
  /* Q2 : 9 h 300 m, 11 h 800 m */
  const f9=mq2('neuf'), f300=mq2('trois'), fMe=mq2('mètres'), f11=mq2('onze'), f800=mq2('huit'), fMe2=mq2('mètres',2), fCb=mq2('combien');
  /* R2 : 800 − 300 = 500 */
  const R2=w=>lettreT('05b-reponse',w), gEc=mr2("l'écart"), gHa=mr2('hauteurs'), g800=mr2('huit'), gMo=mr2('moins'), g300=mr2('trois'), g500=mr2('cinq'), gB=R2('B'), gAj=mr2('ajoute'), gEt=mr2('Et'), gC=R2('C'), gDo=mr2('donne'), gDe=mr2('départ');
  const tA1=mA('pars'), tA2=mA('monte'), tA3=mA('lis'), tAu=mA('augmente'), tDi=mA('diminue');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'lire une courbe',300,52,60,ORANGE);
      apprisSd71P(c,T,1,-30,160,['je pars d’en bas'],tA1,{taille:58,coul:'#ffd43b'});
      apprisSd71P(c,T,2,-30,330,['je monte jusqu’à','la courbe'],tA2,{taille:58,coul:'#ffd43b'});
      apprisSd71P(c,T,3,-30,540,['je lis à gauche'],tA3,{taille:58,coul:'#ffd43b'});
      repereSd71P(c,G3,{lumX:{12:lu(T,tA1)},lumY:{600:lu(T,tA3+.5)}});
      courbeSd71P(c,G3,fA,8,13,{coul:MR,lw:6}); courbeSd71P(c,G3,fA,8,11,{u:lu(T,tAu,.8),coul:VC,lw:8}); courbeSd71P(c,G3,fA,11,13,{u:lu(T,tDi,.6),coul:HB,lw:8});
      lectureSd71P(c,T,G3,12,600,tA1,tA2,tA2+1,tA3,tA3+.6); }
    else if(T>=r2){ /* 800 − 300 = 500 */
      repereSd71P(c,G2,{lumY:{300:1,800:1}}); courbeSd71P(c,G2,fA,8,13,{coul:MR,lw:6});
      const [x9,y3,x11,y8]=[G2.X(9),G2.Y(300),G2.X(11),G2.Y(800)];
      pointilleSd71P(c,G2.x0,y3,x9,y3,HB); pointilleSd71P(c,G2.x0,y8,x11,y8,MR); c.fillStyle=HB; c.beginPath(); c.arc(x9,y3,10,0,7); c.fill(); c.fillStyle=MR; c.beginPath(); c.arc(x11,y8,10,0,7); c.fill();
      { const u=lu(T,gEc,gHa-gEc+.3), ym=(y3+y8)/2; flecheSd71P(c,62,ym,62,ym+(y3-6-ym),u,J,7,20); flecheSd71P(c,62,ym,62,ym-(ym-y8-6),u,J,7,20); }
      ligneTA(c,T,215,525,[['800',g800,MR],['−',gMo,J],['300',g300,HB],['=',g500-.05],['500',g500,OK]],84,{maxW:520});
      piegeTA(c,T,'B',-60,606,['800 + 300'],gB,gAj,gEt-.2,{taille:56,faux:true,maxW:520}); piegeTA(c,T,'C',-60,680,['hauteur d’arrivée'],gC,gDo,gDe+.3,{taille:52,maxW:520}); }
    else if(T>=q2){ /* 9 h : 300 m ; 11 h : 800 m ; de combien ? */
      repereSd71P(c,G2,{lumX:{9:lu(T,f9),11:lu(T,f11)},lumY:{300:lu(T,f300),800:lu(T,f800)}}); courbeSd71P(c,G2,fA,8,13,{coul:MR,lw:6});
      const [x9,y3,x11,y8]=[G2.X(9),G2.Y(300),G2.X(11),G2.Y(800)];
      if(T>=f300){ pointilleSd71P(c,G2.x0,y3,x9,y3,HB,4,lu(T,f300,.5)); c.fillStyle=HB; c.beginPath(); c.arc(x9,y3,10*Math.min(1.15,zoom(T,f300,.4)),0,7); c.fill(); }
      if(T>=f800){ pointilleSd71P(c,G2.x0,y8,x11,y8,MR,4,lu(T,f800,.5)); c.fillStyle=MR; c.beginPath(); c.arc(x11,y8,10*Math.min(1.15,zoom(T,f800,.4)),0,7); c.fill(); }
      if(T>=fCb){ pointilleSd71P(c,62,y3-8,62,y8+8,J,5); ecrire(c,'?',100,(y3+y8)/2,64*Math.min(1.08,zoom(T,fCb,.35)),J); }
      etienneSd71P(c,-46,712,.34,.5);
      ligneTA(c,T,300,560,[[`9${NBSP}h`,f9,HB],[':',f300],[`300${NBSP}m`,f300,HB]],54,{maxW:400});
      ligneTA(c,T,300,645,[[`11${NBSP}h`,f11,MR],[':',f800],[`800${NBSP}m`,f800,MR]],54,{maxW:400}); }
    else if(T>=r1){ /* à 12 h : 600 m */
      repereSd71P(c,G2,{lumX:{12:lu(T,ePa)},lumY:{600:lu(T,e600)},rouge:{y800:T>=eA,x12:T>=eB}}); courbeSd71P(c,G2,fA,8,13,{coul:MR,lw:6});
      lectureSd71P(c,T,G2,12,600,ePa,eMo,eCo+.3,eVa,eGa+.4);
      et(c,T,e600,`600${NBSP}m`,95,170,50,VERT,1);
      if(T>=eA){ c.save(); c.strokeStyle='#ff8787'; c.lineWidth=5; c.beginPath(); c.arc(G2.X(11),G2.Y(800),22*Math.min(1.12,zoom(T,eA,.4)),0,7); c.stroke(); c.restore(); }
      piegeTA(c,T,'A',-60,560,['le plus haut : 11 h'],eA,ePo,e11+.5,{taille:52,maxW:520}); piegeTA(c,T,'B',-60,652,['12, c’est l’heure'],eB,eLi,eAlt+.3,{taille:52,maxW:520}); }
    else if(T>=q1){ /* à 12 h, à quelle altitude ? */
      repereSd71P(c,G2,{lumX:{12:lu(T,d12)}}); courbeSd71P(c,G2,fA,8,13,{coul:MR,lw:6});
      etienneSd71P(c,-46,712,.34,.5);
      ligneTA(c,T,300,600,[['à',d12],[`12${NBSP}h`,d12,J],[':',dAl],['?',dAl,J]],64,{maxW:400}); }
    else if(T>=l3){ /* elle monte jusqu'à 11 h, puis elle descend */
      repereSd71P(c,G1,{lumX:{11:lu(T,c11)},lumY:{800:lu(T,c800)}});
      courbeSd71P(c,G1,fA,8,13,{coul:MR}); courbeSd71P(c,G1,fA,8,11,{u:lu(T,cMo,.9),coul:VC,lw:11}); courbeSd71P(c,G1,fA,11,13,{u:lu(T,cDe,.7),coul:HB,lw:11});
      if(T>=c800) pointilleSd71P(c,G1.x0,G1.Y(800),G1.X(11),G1.Y(800),J,4,lu(T,c800,.5));
      if(T>=cHa){ c.save(); c.strokeStyle=J; c.lineWidth=6; c.beginPath(); c.arc(G1.X(11),G1.Y(800),30*Math.min(1.12,zoom(T,cHa,.4)),0,7); c.stroke(); c.restore(); }
      { const h=T<cDe?8+3*lu(T,cMo,cEl-cMo+.6):11+2*lu(T,cDe,cAu-cDe+.6); vautourSd71P(c,G1.X(h),G1.Y(fA(h))-34,.2); }
      et(c,T,cMo,'elle monte',965,190,54,VERT);
      ligneTA(c,T,965,330,[['11',c11],['h',cH]],96,{maxW:320}); ligneTA(c,T,965,445,[['800',c800,J],['m',cMe,J]],104,{maxW:320});
      et(c,T,cDe,'elle descend',965,565,54,BLEU); }
    else if(T>=l2){ /* à 10 h : je pars d'en bas, je monte, je lis à gauche : 500 m */
      repereSd71P(c,G1,{lumX:{10:lu(T,b10)},lumY:{500:lu(T,b500)}}); courbeSd71P(c,G1,fA,8,13,{coul:MR});
      lectureSd71P(c,T,G1,10,500,bPa,bMo,bCo+.3,bVa,bGa+.4);
      et(c,T,b10,`à 10${NBSP}h${NBSP}?`,965,190,56,ORANGE);
      if(T>=bPa) ecrire(c,'je pars d’en bas',965,300,42,'#ffd43b'); if(T>=bMo) ecrire(c,'je monte',965,360,42,'#ffd43b'); if(T>=bVa) ecrire(c,'je lis à gauche',965,420,42,'#ffd43b');
      ligneTA(c,T,965,545,[['500',b500,OK],['m',bMe,OK]],110,{maxW:290}); }
    else if(T>=l1){ /* les axes ; la courbe se trace */
      const uA=lu(T,l1,.5); repereSd71P(c,G1,{u:uA,lumX:T<aGa?Object.fromEntries(H.map(h=>[h,lu(T,aBas)])):{},lumY:T>=aGa&&T<aPl?Object.fromEntries(Y100.map(v=>[v,lu(T,aGa)])):{}});
      if(T>=aAl) ecrire(c,'l’altitude, en mètres',-70,100,40*Math.min(1.08,zoom(T,aAl,.35)),'#ffd43b','left');
      const uC=lu(T,aCo,aHt-aCo+.4); courbeSd71P(c,G1,fA,8,13,{u:uC,coul:MR});
      if(T>=aCo){ const h=8+5*uC; vautourSd71P(c,G1.X(h),G1.Y(fA(h))-34,.2); }
      if(T>=aHa) flecheSd71P(c,965,560,965,280,lu(T,aHa,.6),J,12,34);
      et(c,T,aHt,'plus haut',965,200,56,ORANGE); }
    else { /* l'accroche : la falaise, Étienne à sa longue-vue, l'immense vautour qui plane */
      falaiseSd71P(c,T); const vy=190+7*Math.sin(T*1.3);
      if(T>=tCo){ const u=lu(T,tCo,1.2); c.save(); c.setLineDash([14,12]); c.strokeStyle='rgba(255,212,59,.95)'; c.lineWidth=6; c.beginPath(); for(let k=0;k<=40*u;k++){ const s=k/40, px=430+330*s, py=560-300*s+60*Math.sin(s*Math.PI*2)*(1-s); k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.restore(); }
      vautourSd71P(c,790,vy,1.1,{balise:lu(T,tBa),T});
      if(T>=tAl){ const u=lu(T,tAl,.8); flecheSd71P(c,790,705,790,705-(705-vy-120)*u,1,'#e8590c',8,26); c.fillStyle='#e8590c'; c.fillRect(760,703,60,6); }
      etienneSd71P(c,190,600,.62,.25);
      if(T<tOr) et(c,T,finTitre+.08,'Étienne',150,200,58,BLEU); else et(c,T,tOr,'ornithologue',150,200,58,VERT,1);
      et(c,T,tBa,'la balise',960,360,52,ROSE,1); et(c,T,tAl,'l’altitude',960,520,52,ORANGE);
      et(c,T,tCo,`une courbe${NBSP}!`,330,70,58,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`À 12${NBSP}h, à quelle altitude${NBSP}?`,mq1('À'),mq1('douze'),mq1('à',2),mq1('quelle'),mq1('altitude'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`800${NBSP}m`,'huit'],[`12${NBSP}m`,'douze',2],[`600${NBSP}m`,'six']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`600${NBSP}m`,e600)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`De combien est-il monté${NBSP}?`,mq2('De'),mq2('combien'),mq2('est-il'),mq2('monté'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`500${NBSP}m`,'cinq'],[`1${NBSP}100${NBSP}m`,'mille'],[`800${NBSP}m`,'huit',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`500${NBSP}m`,g500)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l3+6,'Lire<br>une courbe');
  return { clips,FIN,titre:"Le vautour de l’ornithologue",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
