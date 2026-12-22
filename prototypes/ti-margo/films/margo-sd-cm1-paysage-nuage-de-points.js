/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — PAYSAGE 72 : « Les chiots de l'éleveur de chiens » (micro graphique_nuage_points), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-nuage-de-points-paysage.json.
   Hippolyte, éleveur (salopette, chemise rouge, casquette), chiots de montagne tricolores. Nuage : en bas l'âge (semaines, gradué de 2 en 2), à gauche la masse (kg, de 1 en 1).
   Oslo (2 sem., 3 kg), Java (4, 6), Milo (6, 8), Nala (8, 5), Rex (10, 9) : chaque point à sa VRAIE place. Q1 : 4 semaines, 6 kg → B Java (A Milo : nombres échangés ; C Nala : 8 semaines).
   Q2 : plus de 5 kg → C 3 chiots, Java, Milo, Rex (A 4 : Nala pèse 5, pas plus ; B 5 : tous). Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd72P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd72P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd72P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une COURBE LISSE qui passe EXACTEMENT par les points P = [[x, y], …] et ne dépasse jamais entre deux points (cubique monotone de Fritsch-Carlson) ; renvoie f(x) */
function lisseSd72P(P){ const n=P.length, d=[], m=[]; for(let i=0;i<n-1;i++) d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  m[0]=d[0]; m[n-1]=d[n-2]; for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){ if(d[i]===0){ m[i]=0; m[i+1]=0; continue; } const a=m[i]/d[i], b=m[i+1]/d[i], s=a*a+b*b; if(s>9){ const k=3/Math.sqrt(s); m[i]=k*a*d[i]; m[i+1]=k*b*d[i]; } }
  return x=>{ let i=0; while(i<n-2&&x>P[i+1][0]) i++; const h=P[i+1][0]-P[i][0], t=Math.max(0,Math.min(1,(x-P[i][0])/h)), t2=t*t, t3=t2*t;
    return (2*t3-3*t2+1)*P[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*P[i+1][1]+(t3-t2)*h*m[i+1]; }; }
/* Une GRADUATION qui s'allume : l = 0 → 1 (fond jaune, plus grande) ; rouge = la graduation d'un piège */
function graduSd72P(c,s,x,y,t,l=0,align='center',rouge=false){ const k=t*(1+.12*Math.min(1,l)); c.save(); c.font=`800 ${k}px "Segoe UI"`; const w=c.measureText(s).width, x0=align==='right'?x-w:x-w/2;
  if(l>0){ c.fillStyle=rouge?`rgba(255,135,135,${.3*Math.min(1,l)})`:`rgba(255,212,59,${.3*Math.min(1,l)})`; c.beginPath(); c.roundRect(x0-8,y-k*.62,w+16,k*1.24,10); c.fill(); }
  c.restore(); ecrire(c,s,x,y,k,l>0?(rouge?'#ff8787':'#ffd43b'):'#f8f9fa',align); }
/* Un REPÈRE : G = {x0, y0 (l'origine), X(v), Y(v), xs : [[valeur, texte]] (bas), ys : [valeurs] (une ligne de grille chacune), yTexte : valeurs écrites, xFin, yHaut, tx (taille)} ;
   lumX / lumY = {valeur : 0 → 1} : la graduation s'allume ; rouge = {valeur : true} */
function repereSd72P(c,G,{lumX={},lumY={},rouge={},u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.lineCap='round'; const yG=G.Y(G.ys[G.ys.length-1]);
  c.strokeStyle='rgba(255,255,255,.17)'; c.lineWidth=2;
  for(const v of G.ys) if(v!==G.ys[0]){ c.beginPath(); c.moveTo(G.x0,G.Y(v)); c.lineTo(G.xFin-26,G.Y(v)); c.stroke(); }
  for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),yG); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.fillStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(G.x0,G.y0); c.lineTo(G.xFin-16,G.y0); c.moveTo(G.x0,G.y0); c.lineTo(G.x0,G.yHaut+16); c.stroke();
  c.beginPath(); c.moveTo(G.xFin,G.y0); c.lineTo(G.xFin-22,G.y0-11); c.lineTo(G.xFin-22,G.y0+11); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(G.x0,G.yHaut); c.lineTo(G.x0-11,G.yHaut+22); c.lineTo(G.x0+11,G.yHaut+22); c.closePath(); c.fill();
  c.lineWidth=4; for(const v of G.ys){ c.beginPath(); c.moveTo(G.x0-9,G.Y(v)); c.lineTo(G.x0,G.Y(v)); c.stroke(); } for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),G.y0+9); c.stroke(); }
  for(const v of (G.yTexte||G.ys)) graduSd72P(c,String(v),G.x0-16,G.Y(v),G.tx,lumY[v]||0,'right',!!rouge['y'+v]);
  for(const [v,s] of G.xs) graduSd72P(c,s,G.X(v),G.y0+G.tx*.98,G.tx,lumX[v]||0,'center',!!rouge['x'+v]);
  c.restore(); }
/* La COURBE de f, de la valeur a à la valeur b (u = 0 → 1 : elle se trace de gauche à droite) */
function courbeSd72P(c,G,f,a,b,{u=1,coul='#ff8787',lw=8}={}){ if(u<=0) return; const e=a+(b-a)*Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  for(let k=0;k<=80;k++){ const x=a+(e-a)*k/80, px=G.X(x), py=G.Y(f(x)); k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.restore(); }
/* Une FLÈCHE de (x1, y1) à (x2, y2) qui pousse (u = 0 → 1) */
function flecheSd72P(c,x1,y1,x2,y2,u=1,coul='#ffd43b',lw=7,p=22){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x-x1,y-y1);
  c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(L>p*.7){ c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*p*.7,y-Math.sin(a)*p*.7); c.stroke(); }
  const q=Math.min(p,L+6); c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a)*q-Math.sin(a)*q*.6,y-Math.sin(a)*q+Math.cos(a)*q*.6); c.lineTo(x-Math.cos(a)*q+Math.sin(a)*q*.6,y-Math.sin(a)*q-Math.cos(a)*q*.6); c.closePath(); c.fill(); c.restore(); }
/* Un POINTILLÉ de (x1, y1) à (x2, y2) */
function pointilleSd72P(c,x1,y1,x2,y2,coul='#ffd43b',lw=4,u=1){ if(u<=0) return; u=Math.min(1,u); c.save(); c.setLineDash([12,10]); c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); c.restore(); }
/* La LECTURE d'une valeur : un rond en bas (tD), je monte jusqu'à la courbe (tM0 → tM1), je vais à gauche (tG0 → tG1) */
function lectureSd72P(c,T,G,xv,yv,tD,tM0,tM1,tG0,tG1,coul='#ffd43b'){ if(T<tD) return; const px=G.X(xv), py=G.Y(yv);
  c.fillStyle=coul; c.beginPath(); c.arc(px,G.y0,11*Math.min(1.15,zoom(T,tD,.4)),0,7); c.fill();
  flecheSd72P(c,px,G.y0-14,px,py+8,(T-tM0)/(tM1-tM0),coul);
  if(T>=tM1-.05){ c.fillStyle=coul; c.beginPath(); c.arc(px,py,12*Math.min(1.15,zoom(T,tM1-.05,.4)),0,7); c.fill(); }
  flecheSd72P(c,px-14,py,G.x0+8,py,(T-tG0)/(tG1-tG0),coul); }
/* Un CHIOT DE MONTAGNE tricolore (noir, poitrail et liste blancs, joues et pattes rousses, oreilles tombantes) : (x, yBas) les pattes, s (hauteur ≈ 115 × s) ;
   sens = 1 (tête à droite) ou -1 ; mord = 0 → 1 (il baisse la tête vers un lacet) ; T fait remuer la queue */
function chiotSd72P(c,x,yBas,s,sens=1,{mord=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineCap='round'; c.lineJoin='round'; const N='#1c1c1c', R='#c2591a', W='#f8f9fa';
  c.strokeStyle=N; c.lineWidth=10; c.beginPath(); c.moveTo(-44,-56); c.quadraticCurveTo(-64,-70+6*Math.sin(T*8),-60,-92+8*Math.sin(T*8)); c.stroke(); c.strokeStyle=W; c.lineWidth=8; c.beginPath(); c.moveTo(-60,-88+8*Math.sin(T*8)); c.lineTo(-61,-94+8*Math.sin(T*8)); c.stroke();
  c.strokeStyle=N; c.lineWidth=15; for(const a of [-34,-18]){ c.beginPath(); c.moveTo(a,-40); c.lineTo(a,-8); c.stroke(); }
  c.fillStyle=N; c.beginPath(); c.ellipse(-4,-50,48,30,0,0,7); c.fill();
  c.fillStyle=W; c.beginPath(); c.ellipse(30,-44,18,24,0,0,7); c.fill();
  c.strokeStyle=N; c.lineWidth=15; for(const a of [20,36]){ c.beginPath(); c.moveTo(a,-40); c.lineTo(a,-8); c.stroke(); }
  c.fillStyle=R; for(const a of [-34,-18,20,36]){ c.beginPath(); c.ellipse(a,-10,8,6,0,0,7); c.fill(); } c.fillStyle=W; for(const a of [20,36]){ c.beginPath(); c.ellipse(a+2,-2,10,6,0,0,7); c.fill(); }
  c.save(); c.translate(40,-72); c.rotate(.45*mord); c.translate(0,14*mord);
  c.fillStyle=N; c.beginPath(); c.arc(8,-10,30,0,7); c.fill();
  c.fillStyle=R; c.beginPath(); c.ellipse(24,0,14,12,0,0,7); c.fill();
  c.fillStyle=W; c.beginPath(); c.moveTo(6,-40); c.quadraticCurveTo(16,-24,18,-8); c.lineTo(8,-8); c.quadraticCurveTo(6,-24,2,-40); c.closePath(); c.fill(); c.beginPath(); c.ellipse(30,0,17,12,0,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.ellipse(44,-4,7,6,0,0,7); c.fill();
  c.fillStyle=R; c.beginPath(); c.arc(22,-22,4,0,7); c.arc(0,-24,4,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(22,-15,5.5,0,7); c.fill(); c.fillStyle='#3b2314'; c.beginPath(); c.arc(23,-14,3.5,0,7); c.fill();
  c.fillStyle='#2b2b2b'; c.beginPath(); c.ellipse(-14,-2,12,22,.35,0,7); c.fill();
  if(mord>0){ c.strokeStyle='#e64980'; c.lineWidth=4; c.beginPath(); c.moveTo(30,10); c.lineTo(40,12); c.stroke(); }
  c.restore(); c.restore(); }
/* HIPPOLYTE, l'éleveur : chemise rouge à carreaux, SALOPETTE en jean, casquette verte, bottes ; brasD = [coude, main] */
function hippolyteSd72P(c,x,yBas,s,brasD=null){ persoSd72P(c,x,yBas,s,{haut:'#c92a2a',bas:'#364fc7',tablier:'#4263eb',bottes:'#5c3a1e',peau:'#f1c27d',cheveux:'#b5651d',coupe:'court',brasD,brasG:[[-90,-296],[-64,-228]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(const a of [-50,-36]){ c.beginPath(); c.moveTo(a,-400); c.lineTo(a,-200); c.stroke(); }
  c.fillStyle='#ffd43b'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*30,-352,7,0,7); c.fill(); } c.strokeStyle='#f8f9fa'; c.lineWidth=4; for(const [a,b] of [[-40,-6],[44,-6]]){ c.beginPath(); c.moveTo(a-12,b-18); c.lineTo(a+12,b-10); c.moveTo(a-12,b-10); c.lineTo(a+12,b-18); c.stroke(); }
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.moveTo(-42,-490); c.quadraticCurveTo(-38,-534,2,-534); c.quadraticCurveTo(42,-534,44,-490); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(20,-498); c.quadraticCurveTo(76,-506,96,-486); c.quadraticCurveTo(66,-480,20,-488); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* La BALANCE à plateau : (x, yBas) le pied, le plateau à yBas − 92, le cadran au-dessus à droite ; aiguille = 0 → 1 */
function balanceSd72P(c,x,yBas,aiguille=0){ c.save(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-90,yBas-26,180,26,8); c.fill(); c.stroke();
  c.fillRect(x-10,yBas-86,20,62); c.strokeRect(x-10,yBas-86,20,62); c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(x-96,yBas-100,192,16,6); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.fillRect(x+96,yBas-200,14,180); c.strokeRect(x+96,yBas-200,14,180);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x+103,yBas-236,42,0,7); c.fill(); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=2; for(let k=0;k<10;k++){ const a=-Math.PI*.8+k/9*Math.PI*1.6-Math.PI/2; c.beginPath(); c.moveTo(x+103+Math.cos(a)*30,yBas-236+Math.sin(a)*30); c.lineTo(x+103+Math.cos(a)*38,yBas-236+Math.sin(a)*38); c.stroke(); }
  const a=-Math.PI*.8+aiguille*Math.PI*.7-Math.PI/2; c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(x+103,yBas-236); c.lineTo(x+103+Math.cos(a)*30,yBas-236+Math.sin(a)*30); c.stroke(); c.restore(); }
/* La GRANGE claire : murs de planches, grande porte ouverte sur le pré, bottes de paille, paille au sol */
function grangeSd72P(c,T){ c.fillStyle='#f1d3a5'; c.fillRect(-140,-60,1340,860); c.strokeStyle='rgba(150,100,50,.35)'; c.lineWidth=3; for(let x=-140;x<1200;x+=70){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,560); c.stroke(); }
  c.fillStyle='#a5d8ff'; c.fillRect(-70,90,190,230); c.fillStyle='#8ce99a'; c.fillRect(-70,250,190,70); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(70,140,24,0,7); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.strokeRect(-70,90,190,230);
  c.fillStyle='#8a5a2b'; c.fillRect(-140,0,1340,26); c.fillStyle='#e9c46a'; c.fillRect(-140,560,1340,300);
  c.strokeStyle='#d4a017'; c.lineWidth=3; for(let k=0;k<70;k++){ const a=-130+((k*97)%1320), b=575+((k*53)%140); c.beginPath(); c.moveTo(a,b); c.lineTo(a+((k%3)-1)*18,b-10); c.stroke(); }
  for(const [a,b] of [[-40,560],[80,560],[20,478]]){ c.fillStyle='#f2c94c'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(a-62,b-82,124,82,10); c.fill(); c.stroke(); c.strokeStyle='#8a6d3b'; c.beginPath(); c.moveTo(a-30,b-82); c.lineTo(a-30,b); c.moveTo(a+30,b-82); c.lineTo(a+30,b); c.stroke(); } }

FILMS['nuage-de-points']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.575, '01-axes':11.135, '02-deux-infos':10.535, '03-extremes':11.74, '04-question':13.06, '04b-reponse':14.83, '05-question':18.155, '05b-reponse':16.81, '06-appris':8.16, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['nuage-de-points'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787';
  const CH=[['Oslo',2,3,'#74c0fc'],['Java',4,6,'#ffa94d'],['Milo',6,8,'#b197fc'],['Nala',8,5,'#f783ac'],['Rex',10,9,'#63e6be']];
  const XS=[0,2,4,6,8,10,12].map(w=>[w,String(w)]), Y10=[0,1,2,3,4,5,6,7,8,9,10];
  const G1={x0:60,y0:600,X:w=>60+55*w,Y:m=>600-46*m,xs:XS,ys:Y10,xFin:765,yHaut:108,tx:36};
  const G2={x0:-25,y0:460,X:w=>-25+40*w,Y:m=>460-40*m,xs:XS,ys:Y10,xFin:500,yHaut:42,tx:38};
  const G3={x0:700,y0:600,X:w=>700+34*w,Y:m=>600-36*m,xs:XS,ys:Y10,yTexte:[0,2,4,6,8,10],xFin:1135,yHaut:212,tx:26};
  /* les points : u = 0 → 1 (ils paraissent), noms, taille */
  const points=(c,T,G,{u=()=>1,r=12,tn=38,noms=true,cote={}}={})=>{ for(const [n,w,m,col] of CH){ const z=u(n); if(z<=0) continue; const px=G.X(w), py=G.Y(m);
    c.fillStyle=col; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(px,py,r*Math.min(1.15,z),0,7); c.fill(); c.stroke(); if(noms){ const k=cote[n]||'d'; if(k==='g') ecrire(c,n,px-32,py,tn,col,'right'); else if(k==='b') ecrire(c,n,px,py+26+tn*.5,tn,col); else ecrire(c,n,px+32,py,tn,col,'left'); } } };
  const anneau=(c,G,n,coul,u=1)=>{ if(u<=0) return; const [,w,m]=CH.find(x=>x[0]===n); c.save(); c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.arc(G.X(w),G.Y(m),24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,u)); c.stroke(); c.restore(); };
  const titres=(c,G,{ty,tx2,xT,yT,tT,lumT=0,lumX=0})=>{ if(ty!==null) graduSd72P(c,'la masse, en kilos',ty[0],ty[1],tT,lumT,'left'); if(tx2!==null) graduSd72P(c,'l’âge, en semaines',tx2[0],tx2[1],tT,lumX); };
  const finTitre=m0('Hippolyte')-.08, tMo=m0('montagne'), tPe=m0('pèse'), tGr=m0('graphique');
  /* 01 */
  const aBas=m1('bas'), aSe=m1('semaines'), aGa=m1('gauche'), aKi=m1('kilos'), aPo=m1('point'), aNu=m1('nuage');
  /* 02 : Oslo */
  const bOs=m2('Oslo'), bDe=m2('descends'), bDr=m2('droit'), b2=m2('deux'), bSe=m2('semaines'), bVa=m2('vais'), bGa=m2('gauche'), b3=m2('trois'), bKi=m2('kilos'), bPo=m2('point'), bRe=m2('renseignements');
  /* 03 : Rex */
  const cDr=m3('droite'), cAg=m3('âgé'), cHa=m3('haut'), cLo=m3('lourd'), cRe=m3('Rex'), c10=m3('dix'), cSe=m3('semaines'), c9=m3('neuf'), cKi=m3('kilos');
  /* Q1 */
  const d4=mq1('quatre'), dSe=mq1('semaines'), d6=mq1('six'), dKi=mq1('kilos');
  /* R1 : Java */
  const R1=w=>lettreT('04b-reponse',w), ePa=mr1('pars'), eMo=mr1('monte'), e6=mr1('six'), eJa=mr1('Java'), eA=R1('A'), eEc=mr1('échange'), eMi=mr1('Milo'), e6b=mr1('six',2), eC=R1('C'), eTr=mr1('trompe'), eNa=mr1('Nala'), e8=mr1('huit'), eSe2=mr1('semaines',2);
  /* Q2 */
  const fKi=mq2('kilos'), fM=[mq2('trois'),mq2('six'),mq2('huit'),mq2('cinq'),mq2('neuf')], fCb=mq2('Combien'), fCh=mq2('chiots'), fPl=mq2('plus'), f5=mq2('cinq',2), fKi2=mq2('kilos',2);
  /* R2 : 3 chiots */
  const R2=w=>lettreT('05b-reponse',w), gLi=mr2('ligne'), g5=mr2('cinq'), gAu=mr2('au-dessus'), gJa=mr2('Java'), gMi=mr2('Milo'), gRe=mr2('Rex'), gA=R2('A'), gCo=mr2('compte'), gNa=mr2('Nala'), g5c=mr2('cinq',3), gB=R2('B'), gTo=mr2('tous'), gCh=mr2('chiots',2);
  const tA1=mA('point'), tA2=mA('descends'), tA3=mA('gauche');
  const kgQ2=(c,T)=>CH.forEach(([n,w,m],i)=>{ if(T<fM[i]) return; const px=G2.X(w), py=G2.Y(m), k=34*Math.min(1.1,zoom(T,fM[i],.35)), s=`${m}${NBSP}kg`;
    if(n==='Oslo'||n==='Nala'){ c.save(); c.font='800 36px "Segoe UI"'; const wn=c.measureText(n).width; c.restore(); ecrire(c,s,px+32+wn+18,py,k,'#ffd43b','left'); } else ecrire(c,s,px-40,py,k,'#ffd43b','right'); });
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un nuage de points',250,52,58,ORANGE);
      apprisSd72P(c,T,1,-30,150,['un point :','deux renseignements'],tA1,{taille:52,coul:'#ffd43b'});
      apprisSd72P(c,T,2,-30,345,['je descends','pour lire en bas'],tA2,{taille:52,coul:'#ffd43b'});
      apprisSd72P(c,T,3,-30,540,['je vais à gauche','pour lire l’autre'],tA3,{taille:52,coul:'#ffd43b'});
      repereSd72P(c,G3,{lumX:{4:lu(T,tA2+.6)},lumY:{6:lu(T,tA3+.6)}});
      const px=G3.X(4), py=G3.Y(6); c.fillStyle='#ffa94d'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(px,py,12,0,7); c.fill(); c.stroke();
      flecheSd72P(c,px,py+16,px,G3.y0-6,lu(T,tA2,.7)); flecheSd72P(c,px-16,py,G3.x0+6,py,lu(T,tA3,.7)); }
    else if(T>=r2){ /* 3 chiots au-dessus de la ligne des 5 kg */
      repereSd72P(c,G2,{lumY:{5:lu(T,g5)},rouge:{}}); titres(c,G2,{ty:[-80,18],tx2:[250,538],tT:30});
      if(T>=gAu){ c.fillStyle=`rgba(255,212,59,${.13*lu(T,gAu,.5)})`; c.fillRect(G2.x0+3,G2.Y(10),G2.xFin-30-G2.x0,G2.Y(5)-G2.Y(10)); }
      if(T>=gLi){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.moveTo(G2.x0,G2.Y(5)); c.lineTo(G2.x0+(G2.xFin-30-G2.x0)*lu(T,gLi,.6),G2.Y(5)); c.stroke(); c.restore(); }
      if(T>=gLi){ const nx=G2.X(8)+28, ny=G2.Y(5); c.fillStyle='rgba(33,58,46,.92)'; c.fillRect(nx,ny-22,175*lu(T,gLi+.3,.3),44); }
      points(c,T,G2,{r:10,tn:36}); kgQ2(c,1e9);
      anneau(c,G2,'Java',OK,lu(T,gJa,.4)); anneau(c,G2,'Milo',OK,lu(T,gMi,.4)); anneau(c,G2,'Rex',OK,lu(T,gRe,.4)); anneau(c,G2,'Nala','#ff8787',lu(T,gNa,.4));
      piegeTA(c,T,'A',-60,598,[`Nala${NBSP}: 5${NBSP}kg, pas plus`],gA,gCo,g5c+.4,{taille:52,maxW:530}); piegeTA(c,T,'B',-60,676,['tous les chiots'],gB,gTo,gCh+.4,{taille:52,maxW:530}); }
    else if(T>=q2){ /* combien de chiots pèsent plus de 5 kg ? */
      repereSd72P(c,G2,{lumY:Object.fromEntries(CH.map(([n,w,m],i)=>[m,lu(T,fM[i])*(T<fCb?1:0)]))}); titres(c,G2,{ty:[-80,18],tx2:[250,538],tT:30,lumT:lu(T,fKi)*(T<fM[0]?1:0)});
      points(c,T,G2,{r:10,tn:36}); kgQ2(c,T);
      hippolyteSd72P(c,-46,712,.34);
      ligneTA(c,T,300,605,[['combien',fCb],['de chiots',fCh]],54,{maxW:420});
      ligneTA(c,T,300,676,[['plus de',fPl],['5',f5,J],['kg',fKi2],['?',fKi2,J]],60,{maxW:420}); }
    else if(T>=r1){ /* Java : 4 semaines, 6 kg */
      repereSd72P(c,G2,{lumX:{4:lu(T,ePa),6:lu(T,e6b),8:lu(T,e8)},lumY:{6:lu(T,e6)},rouge:{x6:T>=e6b,x8:T>=e8}}); titres(c,G2,{ty:[-80,18],tx2:[250,538],tT:30});
      const [jx,jy]=[G2.X(4),G2.Y(6)];
      if(T>=ePa){ c.fillStyle=J; c.beginPath(); c.arc(jx,G2.y0,10*Math.min(1.15,zoom(T,ePa,.4)),0,7); c.fill(); }
      flecheSd72P(c,jx,G2.y0-14,jx,jy+16,lu(T,eMo,e6-eMo+.2)); if(T>=e6) pointilleSd72P(c,G2.x0,jy,jx-14,jy,J,4,lu(T,e6,.5));
      points(c,T,G2,{r:10,tn:36,cote:{Oslo:'b'}});
      anneau(c,G2,'Java',OK,lu(T,eJa,.4)); anneau(c,G2,'Milo','#ff8787',lu(T,eMi,.4)); anneau(c,G2,'Nala','#ff8787',lu(T,eNa,.4));
      piegeTA(c,T,'A',-60,598,[`6${NBSP}semaines${NBSP}: échangés`],eA,eEc,e6b+.5,{taille:52,maxW:530}); piegeTA(c,T,'C',-60,676,[`8${NBSP}semaines`],eC,eTr,eSe2+.4,{taille:52,maxW:530}); }
    else if(T>=q1){ /* quel chiot a 4 semaines et pèse 6 kg ? */
      repereSd72P(c,G2,{lumX:{4:lu(T,d4)},lumY:{6:lu(T,d6)}}); titres(c,G2,{ty:[-80,18],tx2:[250,538],tT:30});
      points(c,T,G2,{r:10,tn:36});
      hippolyteSd72P(c,-46,712,.34);
      ligneTA(c,T,300,605,[['4',d4,J],['semaines,',dSe],['6',d6,J],['kg',dKi]],56,{maxW:420});
      ligneTA(c,T,300,676,[['qui',dKi+.3],['?',dKi+.3,J]],64,{maxW:420}); }
    else if(T>=l3){ /* Rex : le plus à droite et le plus haut */
      repereSd72P(c,G1,{lumX:{10:lu(T,c10)},lumY:{9:lu(T,c9)}}); titres(c,G1,{ty:[-60,72],tx2:[410,688],tT:40});
      const [rx,ry]=[G1.X(10),G1.Y(9)];
      if(T>=cDr) pointilleSd72P(c,rx,ry+16,rx,G1.y0,J,5,lu(T,cDr,.6)); if(T>=cHa) pointilleSd72P(c,rx-16,ry,G1.x0,ry,J,5,lu(T,cHa,.6));
      points(c,T,G1,{r:13,tn:42,cote:{Nala:'g'}}); anneau(c,G1,'Rex','#ffd43b',lu(T,cRe,.4));
      if(T>=cDr) ecrire(c,'le plus à droite',965,150,44,'#f8f9fa'); if(T>=cAg) ecrire(c,'= le plus âgé',965,205,44,'#ffd43b');
      if(T>=cHa) ecrire(c,'le plus haut',965,300,44,'#f8f9fa'); if(T>=cLo) ecrire(c,'= le plus lourd',965,355,44,'#ffd43b');
      ligneTA(c,T,965,470,[[`10${NBSP}semaines`,c10,OK]],62,{maxW:330}); ligneTA(c,T,965,575,[['9',c9,OK],['kg',cKi,OK]],92,{maxW:330}); }
    else if(T>=l2){ /* Oslo : deux renseignements */
      repereSd72P(c,G1,{lumX:{2:lu(T,b2)},lumY:{3:lu(T,b3)}}); titres(c,G1,{ty:[-60,72],tx2:[410,688],tT:40});
      const [ox,oy]=[G1.X(2),G1.Y(3)];
      points(c,T,G1,{r:13,tn:42,cote:{Nala:'g'}}); anneau(c,G1,'Oslo','#ffd43b',lu(T,bOs,.4));
      flecheSd72P(c,ox,oy+18,ox,G1.y0-8,lu(T,bDe,bDr-bDe+.3)); flecheSd72P(c,ox-18,oy,G1.x0+8,oy,lu(T,bVa,bGa-bVa+.4));
      ligneTA(c,T,965,220,[['2',b2,OK],['semaines',bSe,OK]],66,{maxW:330}); ligneTA(c,T,965,350,[['3',b3,OK],['kg',bKi,OK]],96,{maxW:330});
      ligneTA(c,T,965,490,[['un',bPo-.2],['point',bPo]],60,{maxW:330}); ligneTA(c,T,965,565,[['2',bRe,J],['renseignements',bRe,J]],44,{maxW:330}); }
    else if(T>=l1){ /* les axes ; chaque point est un chiot ; un nuage */
      repereSd72P(c,G1,{u:lu(T,l1,.5),lumX:T<aGa?Object.fromEntries(XS.map(([w])=>[w,lu(T,aBas)])):{},lumY:T>=aGa&&T<aPo?Object.fromEntries(Y10.map(m=>[m,lu(T,aGa)])):{}});
      titres(c,G1,{ty:T>=aKi?[-60,72]:null,tx2:T>=aSe?[410,688]:null,tT:40});
      points(c,T,G1,{r:13,tn:42,cote:{Nala:'g'},u:n=>{ const i=CH.findIndex(x=>x[0]===n), t=aPo+i*.3; return T<t?0:zoom(T,t,.4); }});
      if(T>=aNu){ c.save(); c.setLineDash([16,12]); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.ellipse(410,318,390,165,-.56,0,Math.PI*2*lu(T,aNu,.8)); c.stroke(); c.restore();
        ecrire(c,'un nuage',965,300,62*Math.min(1.08,zoom(T,aNu,.35)),'#ffd43b'); ecrire(c,'de points',965,380,62*Math.min(1.08,zoom(T,aNu,.35)),'#ffd43b'); } }
    else { /* l'accroche : la grange, Hippolyte pèse un chiot, les autres mordillent ses lacets */
      grangeSd72P(c,T); balanceSd72P(c,830,700,lu(T,tPe,1)); chiotSd72P(c,830,600,1.05,-1,{T:T*.3});
      c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(600,690); c.quadraticCurveTo(600,708,590+6*Math.sin(T*6),692); c.moveTo(604,692); c.quadraticCurveTo(500,724,438+6*Math.sin(T*6+1),690); c.stroke(); c.restore();
      chiotSd72P(c,60,706,1.05,1,{T}); chiotSd72P(c,205,712,1.05,1,{mord:.2,T}); chiotSd72P(c,350,706,1.05,1,{mord:.7+.3*Math.sin(T*6+1),T}); chiotSd72P(c,505,712,1.05,1,{mord:.7+.3*Math.sin(T*6),T});
      hippolyteSd72P(c,640,700,.72,[[130,-300],[200,-190]]);
      et(c,T,finTitre+.08,'Hippolyte',640,250,58,BLEU); if(T<tGr-.1) et(c,T,tMo,'chiens de montagne',430,140,56,VERT);
      et(c,T,tPe,'la balance',930,350,54,ROSE); et(c,T,tGr,`un drôle de graphique${NBSP}!`,560,60,56,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Quel chiot a 4${NBSP}semaines et pèse 6${NBSP}kg${NBSP}?`,mq1('Quel'),mq1('chiot'),mq1('a'),d4,mq1('et'),mq1('pèse'),d6)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Milo','Milo'],['Java','Java'],['Nala','Nala']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('Java',eJa)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Combien pèsent plus de 5${NBSP}kg${NBSP}?`,fCb,mq2('pèsent'),fPl,mq2('de',2),f5)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['4','quatre'],['5','cinq',3],['3','trois',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`3${NBSP}chiots`,mr2('Trois'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+9,'Un nuage<br>de points');
  return { clips,FIN,titre:"Les chiots de l’éleveur de chiens",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
