/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 85 : « Les câbles de la constructrice de parcours » (micro angle_notation), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-nommer-angle-paysage.json.
   Salomé, constructrice de parcours dans les arbres (harnais, casque), et un écureuil roux. Plan : plateformes R, L, G ; câbles de L à R et de L à G ; l'angle RLG (chapeau), sommet L au milieu ; RLG = GLR.
   Q1 : « l'angle TMS », sans figure → B (M). Q2 : câbles de P vers B et vers E → A (BPE ; B : PBE, C : BEP).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As85P). Chapeau = V renversé dessiné au-dessus des trois lettres.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs85P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs85P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const BOISAs85P='#c08a4a', BOISFAs85P='#6b3f1d', CRAs85P='#343a40';
const bosseAs85P=(T,t,d=.45)=>T<t||T>t+d?0:Math.sin(Math.PI*(T-t)/d);
/* Le CHAPEAU d'un angle : un V renversé de x0 à x1, la base en y, la pointe h plus haut ; u (0 → 1) = tracé */
function chapAs85P(c,x0,x1,y,h,coul,lw,u=1){ if(!(u>0)) return; u=Math.min(1,u); const xm=(x0+x1)/2; c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y);
  if(u<=.5){ const f=u/.5; c.lineTo(x0+(xm-x0)*f,y-h*f); } else { const f=(u-.5)/.5; c.lineTo(xm,y-h); c.lineTo(xm+(x1-xm)*f,y-h+h*f); } c.stroke(); c.restore(); }
/* Le NOM d'un angle : 3 lettres centrées en (x, y), taille t, et le chapeau ; z = apparition de chaque lettre ; k = agrandissement de chaque lettre ;
   mil = agrandissement de la lettre du milieu (le sommet), coulMil sa couleur ; chap (0 → 1) = le chapeau tracé. Renvoie les centres des lettres. */
function nomAs85P(c,s,x,y,t,{coul=CRAIE.blanc,coulMil=null,mil=1,z=[1,1,1],k=[1,1,1],chap=1}={}){ c.save(); c.font=`800 ${t}px "Segoe UI"`; const w=[...s].map(ch=>c.measureText(ch).width), e=t*.06, W=w[0]+w[1]+w[2]+2*e; c.restore();
  let xx=x-W/2; const X=[]; for(let i=0;i<3;i++){ X.push(xx+w[i]/2); xx+=w[i]+e; }
  for(let i=0;i<3;i++) if(z[i]>0) ecrire(c,s[i],X[i],y,t*(i===1?mil:1)*k[i]*Math.min(1.08,z[i]),i===1&&coulMil?coulMil:coul);
  chapAs85P(c,X[0]-w[0]*.42,X[2]+w[2]*.42,y-Math.max(.52*t,.36*t*mil+.16*t),t*.2,coul,Math.max(4,t*.075),chap); return X; }
/* Un PIÈGE dont le texte commence par un nom d'angle à chapeau : « nom : reste » */
function piegeChapAs85P(c,T,l,x,y,nom,reste,t,tTxt,tBar,{taille=50,maxW=470}={}){ const s=`${nom} : ${reste}`; piegeTA(c,T,l,x,y,[s],t,tTxt,tBar,{taille,maxW}); if(T<tTxt) return;
  c.save(); c.font=`800 ${taille}px "Segoe UI"`; const L=c.measureText(s).width, kk=L>maxW?maxW/L:1, tt=taille*kk; c.font=`800 ${tt}px "Segoe UI"`; const w=c.measureText(nom).width; c.restore();
  const x0=x+30+18; chapAs85P(c,x0+tt*.08,x0+w-tt*.08,y-tt*.54,tt*.2,'#ff8787',Math.max(4,tt*.075)); }
/* Le PLAN de Salomé : S le sommet, P et Q les deux autres plateformes ; noms = [S, P, Q] ; u1, u2 = câbles S → P et S → Q (0 → 1) ; zs = apparition des plateformes ;
   arc (0 → 1) = l'angle marqué ; lS = halo du sommet ; gS = lettre du sommet agrandie (et jaune) ; lC = lueur des câbles. Les lettres se posent dans le prolongement, hors des câbles. */
function planAs85P(c,S,P,Q,noms,{u1=1,u2=1,zs=[1,1,1],arc=0,lS=0,gS=1,lC=0,t=58,r=26}={}){
  const un=(A,B)=>{ const dx=B[0]-A[0], dy=B[1]-A[1], n=Math.hypot(dx,dy); return [dx/n,dy/n]; }, deg=p=>Math.atan2(-(p[1]-S[1]),p[0]-S[0])*180/Math.PI;
  for(const [B,u] of [[P,u1],[Q,u2]]) if(u>0){ const f=Math.min(1,u), E=[S[0]+(B[0]-S[0])*f,S[1]+(B[1]-S[1])*f]; c.save(); c.lineCap='round';
    if(lC>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lC)})`; c.lineWidth=28; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(E[0],E[1]); c.stroke(); }
    c.strokeStyle='#495057'; c.lineWidth=11; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(E[0],E[1]); c.stroke(); c.strokeStyle='#e9ecef'; c.lineWidth=6; c.stroke(); c.restore(); }
  if(arc>0) angleFA(c,S,deg(P),deg(Q),{L:1,lw:1,coul:'#e9ecef',arc,r:r*3.6,coulArc:'#ffd43b',sommet:false});
  const u=un(S,P), v=un(S,Q), b=un([0,0],[u[0]+v[0],u[1]+v[1]]), d=r+t*.62;
  const dS=r*2.3+t*.62+12; const pos=[[S[0]-b[0]*dS,S[1]-b[1]*dS],[P[0]+u[0]*d,P[1]+u[1]*d],[Q[0]+v[0]*d,Q[1]+v[1]*d]];
  [S,P,Q].forEach((p,i)=>{ const z=zs[i]; if(!(z>0)) return; const k=Math.min(1.08,z);
    if(i===0&&lS>0) halo_FA(c,p[0],p[1],r*2.3,lS);
    c.save(); c.translate(p[0],p[1]); c.scale(k,k); c.fillStyle=BOISAs85P; c.strokeStyle=BOISFAs85P; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.lineWidth=2.5;
    for(const dx of [-r*.45,0,r*.45]){ const h=Math.sqrt(r*r-dx*dx)-3; c.beginPath(); c.moveTo(dx,-h); c.lineTo(dx,h); c.stroke(); } c.restore();
    ecrire(c,noms[i],pos[i][0],pos[i][1],t*k*(i===0?gS:1),i===0&&gS>1?CRAIE.jaune:'#74c0fc'); });
  return pos; }
/* Le DOIGT qui suit le chemin : le bout en (x, y), la main en haut à droite */
function doigtAs85P(c,x,y,s=1){ c.save(); c.translate(x,y); c.rotate(.5); c.scale(s,s); c.fillStyle='#f1c27d'; c.strokeStyle='#8a5a2b'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-30,-114,60,60,20); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-11,-70,22,70,11); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-30,-86); c.quadraticCurveTo(-44,-74,-30,-62); c.stroke(); c.fillStyle='#ffe3e3'; c.beginPath(); c.ellipse(0,-10,6,8,0,0,7); c.fill(); c.restore(); }
/* Où est le doigt : K = [[t, point]…] ; il glisse vers chaque point juste avant son instant ; disparaît après « fin » */
function routeAs85P(T,K,fin){ if(T<K[0][0]||T>fin) return null; let i=0; while(i+1<K.length&&T>=K[i+1][0]) i++; const p=K[i][1];
  if(i+1<K.length&&T>K[i+1][0]-.35){ const f=(T-(K[i+1][0]-.35))/.35, q=K[i+1][1]; return [p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]; } return p; }
/* SALOMÉ, constructrice de parcours : harnais orange (bretelles, ceinture, cuissardes, mousquetons), casque jaune, corde enroulée à la main gauche */
function salomeAs85P(c,x,yBas,s,{brasD=null,corde=true}={}){ const G=[[-86,-292],[-74,-238]];
  persoAs85P(c,x,yBas,s,{haut:'#1098ad',bas:'#5c4033',bottes:'#343a40',peau:'#e0ac69',cheveux:'#7a4a21',coupe:'long',brasG:G,brasD:brasD||[[88,-292],[72,-240]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#f76707'; c.lineWidth=12; c.beginPath(); c.moveTo(-34,-398); c.lineTo(-26,-216); c.moveTo(34,-398); c.lineTo(26,-216); c.moveTo(-40,-326); c.lineTo(40,-326); c.stroke();
  c.fillStyle='#f76707'; c.strokeStyle='#a33d04'; c.lineWidth=3; c.beginPath(); c.roundRect(-64,-228,128,28,8); c.fill(); c.stroke();
  c.strokeStyle='#f76707'; c.lineWidth=11; c.beginPath(); c.ellipse(-26,-172,27,10,0,0,7); c.stroke(); c.beginPath(); c.ellipse(26,-172,27,10,0,0,7); c.stroke();
  c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.ellipse(-12,-190,9,15,0,0,7); c.stroke(); c.beginPath(); c.ellipse(14,-190,9,15,0,0,7); c.stroke();
  if(corde){ c.strokeStyle='#ffd43b'; c.lineWidth=7; for(const r of [30,22]){ c.beginPath(); c.ellipse(G[1][0],G[1][1]+26,r*.7,r,0,0,7); c.stroke(); } }
  c.fillStyle='#fab005'; c.strokeStyle='#a67c00'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,50,Math.PI*1.04,Math.PI*1.96); c.lineTo(52,-470); c.lineTo(-52,-470); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-16,-506,13,6,-.4,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-42,-470); c.lineTo(-30,-436); c.moveTo(42,-470); c.lineTo(30,-436); c.stroke();
  c.restore(); }
/* L'ÉCUREUIL ROUX, de profil : (x, yBas) les pattes, s (longueur ≈ 175 × s, queue en panache au-dessus du dos) ; sens 1 = tête à droite ; pas = la course */
function ecureuilAs85P(c,x,yBas,s,{sens=1,pas=0,a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const R='#c4561d', RF='#7a3210', CL='#f6dcb4';
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.moveTo(-28,-22); c.bezierCurveTo(-100,-14,-118,-96,-76,-130); c.bezierCurveTo(-46,-156,-2,-140,-14,-108); c.bezierCurveTo(-24,-90,-50,-96,-52,-74); c.bezierCurveTo(-54,-54,-34,-40,-12,-34); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#e8803a'; c.lineWidth=4; for(const [a1,b1,a2,b2] of [[-84,-40,-96,-74],[-90,-96,-74,-122],[-60,-136,-30,-136],[-64,-70,-80,-58]]){ c.beginPath(); c.moveTo(a1,b1); c.lineTo(a2,b2); c.stroke(); }
  c.strokeStyle=RF; c.lineWidth=7; for(const [x0,x1] of [[24,30+pas*8],[-18,-26-pas*8]]){ c.beginPath(); c.moveTo(x0,-18); c.lineTo(x1,-1); c.stroke(); }
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.ellipse(0,-30,40,21,-.12,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-20,-26,20,18,0,0,7); c.fill();
  c.fillStyle=CL; c.beginPath(); c.ellipse(12,-18,22,9,-.1,0,7); c.fill();
  c.fillStyle=R; c.beginPath(); c.moveTo(30,-60); c.lineTo(28,-88); c.lineTo(42,-64); c.closePath(); c.fill(); c.stroke(); c.strokeStyle=RF; c.lineWidth=3; c.beginPath(); c.moveTo(28,-88); c.lineTo(24,-96); c.moveTo(28,-88); c.lineTo(31,-97); c.stroke();
  c.fillStyle=R; c.strokeStyle=RF; c.beginPath(); c.arc(38,-48,19,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(54,-43,12,9,0,0,7); c.fill();
  c.fillStyle=CL; c.beginPath(); c.ellipse(46,-38,11,7,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(64,-45,3.5,0,7); c.fill(); c.beginPath(); c.arc(43,-53,4.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(44.5,-54.5,1.6,0,7); c.fill();
  c.restore(); }
/* Un ARBRE : le tronc de largeur w en x, et son feuillage en haut */
function arbreAs85P(c,x,w,yBas,{clair=false}={}){ c.fillStyle=clair?'#9c6b3f':'#7a4a21'; c.fillRect(x-w/2,-60,w,yBas+60); c.strokeStyle=clair?'#7a4a21':'#5c3612'; c.lineWidth=3;
  for(let y=-20;y<yBas;y+=48){ c.beginPath(); c.moveTo(x-w*.3,y); c.quadraticCurveTo(x,y+12,x+w*.25,y-4); c.stroke(); }
  for(const [dx,dy,r,co] of [[-90,30,80,'#2b8a3e'],[60,10,90,'#2f9e44'],[-10,-30,90,'#37b24d'],[110,70,60,'#2b8a3e'],[-140,90,50,'#37b24d']]){ c.fillStyle=clair?'#69b34c':co; c.beginPath(); c.arc(x+dx,dy,r*(clair?.7:1),0,7); c.fill(); } }
/* Une PLATEFORME en planches autour d'un tronc, de x0 à x1, à la hauteur y, et ses deux jambes de force */
function plateformeAs85P(c,x0,x1,y,xt){ c.save(); c.strokeStyle=BOISFAs85P; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x0+24,y+16); c.lineTo(xt,y+90); c.moveTo(x1-24,y+16); c.lineTo(xt,y+90); c.stroke();
  c.fillStyle=BOISAs85P; c.strokeStyle=BOISFAs85P; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,22,5); c.fill(); c.stroke(); for(let x=x0+30;x<x1;x+=30){ c.beginPath(); c.moveTo(x,y+2); c.lineTo(x,y+20); c.stroke(); } c.restore(); }
/* Un PONT DE SINGE : planches suspendues de x0 à x1 (creux sag), main courante au-dessus */
function pontAs85P(c,x0,x1,y,sag){ const Y=x=>y+sag*(1-((2*(x-x0)/(x1-x0))-1)**2); c.save(); c.lineCap='round';
  c.strokeStyle='#e9c46a'; c.lineWidth=5; c.beginPath(); for(let x=x0;x<=x1;x+=10){ x===x0?c.moveTo(x,Y(x)-92):c.lineTo(x,Y(x)-92); } c.stroke();
  for(let x=x0+17;x<x1-8;x+=34){ c.strokeStyle='#e9c46a'; c.lineWidth=3; c.beginPath(); c.moveTo(x,Y(x)-92); c.lineTo(x,Y(x)); c.stroke(); c.fillStyle='#a0522d'; c.strokeStyle='#5c3612'; c.lineWidth=2; c.beginPath(); c.roundRect(x-13,Y(x)-4,26,12,3); c.fill(); c.stroke(); }
  c.restore(); }
/* La PANCARTE d'une plateforme, plantée sur les planches : (x, y) le centre, sa lettre ; le poteau descend de 64 px */
function pancarteAs85P(c,x,y,l,z){ if(!(z>0)) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=BOISFAs85P; c.fillRect(-5,30,10,34);
  c.fillStyle='#fff3bf'; c.strokeStyle=BOISFAs85P; c.lineWidth=4; c.beginPath(); c.roundRect(-36,-38,72,72,10); c.fill(); c.stroke(); ecrire(c,l,0,0,52,'#212529'); c.restore(); }
/* La FORÊT de l'accroche : arbres, plateformes, pont de singe, tyrolienne, Salomé qui accroche le câble, l'écureuil qui court dessus */
function foretAs85P(c,T,tL){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860);
  c.fillStyle='#a9d18e'; for(let i=0;i<15;i++){ c.beginPath(); c.arc(-130+i*92,330+((i*37)%70),95,0,7); c.fill(); } c.fillRect(-140,340,1340,320);
  c.fillStyle='#8cbf72'; for(let i=0;i<12;i++) c.fillRect(-90+i*108,280+((i*53)%60),16,380);
  arbreAs85P(c,720,46,600,{clair:true}); c.fillStyle='#5c940d'; c.fillRect(-140,640,1340,200); c.fillStyle='#74b816'; for(let i=0;i<16;i++){ c.beginPath(); c.ellipse(-110+i*85,648,40,14,0,0,7); c.fill(); }
  plateformeAs85P(c,640,800,210,720); pontAs85P(c,300,812,446,46); arbreAs85P(c,110,74,640); arbreAs85P(c,950,74,640); plateformeAs85P(c,20,300,440,110); plateformeAs85P(c,812,1030,440,950);
  /* la tyrolienne va de la plateforme L à la plateforme R (en haut), le pont de singe de L à G : comme sur le plan */
  const x0=175, y0=330, x1=648, y1=212, yC=x=>y0+(x-x0)*(y1-y0)/(x1-x0); c.save(); c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=3; c.stroke(); c.restore();
  const s=.56, xs=66; salomeAs85P(c,xs,440,s,{brasD:[[90,-300],[98,-232]]});
  c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(xs+4,440-196*s); c.quadraticCurveTo(xs+60,440-150*s,x0,y0+6); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(x0,y0+4,8,12,0,0,7); c.stroke(); c.restore();
  const xe=400+140*Math.sin(T*.8), se=Math.cos(T*.8)>=0?1:-1; ecureuilAs85P(c,xe,yC(xe)-3,.75,{sens:se,pas:Math.sin(T*16),a:Math.atan((y1-y0)/(x1-x0))});
  pancarteAs85P(c,250,376,'L',tL[0]); pancarteAs85P(c,770,146,'R',tL[1]); pancarteAs85P(c,1000,376,'G',tL[2]); }
/* Le CARNET de Salomé, ouvert : (x, y) le coin, w, h */
function carnetAs85P(c,x,y,w,h){ c.save(); c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let yy=y+78;yy<y+h-20;yy+=64){ c.beginPath(); c.moveTo(x+14,yy); c.lineTo(x+w-14,yy); c.stroke(); }
  c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x+52,y+12); c.lineTo(x+52,y+h-12); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=5; for(let xx=x+40;xx<x+w-20;xx+=46){ c.beginPath(); c.arc(xx,y,11,Math.PI*.9,Math.PI*2.1); c.stroke(); } c.restore(); }

FILMS['nommer-angle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.07, '01-plan':12.7, '02-milieu':9.68, '03-sens':11.77, '04-question':16.92, '04b-reponse':10.22, '05-question':18.545, '05b-reponse':13.385, '06-appris':8.77, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['nommer-angle'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .chap{display:inline-flex;flex-direction:column;align-items:center;line-height:1;} #carte .chap svg{width:86%;height:22px;margin-bottom:-6px;}'; document.head.append(s2); }
  const H=s=>`<span class="chap"><svg viewBox="0 0 100 22" preserveAspectRatio="none"><polyline points="5,20 50,3 95,20" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${s}</span>`;
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Salomé')-.08, tPa=m0('parcours'), tPo=m0('ponts'), tTy=m0('tyroliennes'), tEc=m0("L'écureuil"), tPl=m0('plateforme'), tLe=m0('lettre');
  const aR=m1('R'), aL=m1('L'), aG=m1('G'), aCa=m1('câble'), aR2=m1('R',2), aAu=m1('autre'), aG2=m1('G',2), aDe=m1('deux'), aSo=m1('sommet'), aAn=m1("l'angle");
  const bAn=m2('angle'), bT=m2('trois'), bCh=m2('chapeau'), bSo=m2('sommet'), bMi=m2('milieu'), bR=m2('R'), bL=m2('L'), bG=m2('G');
  const cDo=m3('doigt'), cR=m3('R'), cL=m3('L'), cG=m3('G'), cG2=m3('G',2), cL2=m3('L',2), cR2=m3('R',2), cMe=m3('même'), cL3=m3('L',3);
  const dCa=mq1('carnet'), dAn=mq1('angle'), dT=mq1('T'), dM=mq1('M'), dS=mq1('S'), dQu=mq1('Quel'), dSo=mq1('sommet');
  const eMi=mr1('milieu'), eM=mr1('M'), eT=mr1('T'), eS=mr1('S'), eCo=mr1('côtés');
  const fP=mq2('P'), fUn=mq2("l'un"), fB=mq2('B'), fAu=mq2("l'autre"), fE=mq2('E'), fCo=mq2('Comment');
  const gSo=mr2('sommet'), gP=mr2('P'), gMi=mr2('milieu'), gB=mr2('B'), gP2=mr2('P',2), gE=mr2('E'), gCh=mr2('choix'), gLe=mr2('lettre'), gMi2=mr2('milieu',2), gCh2=mr2('choix',2), gLe2=mr2('lettre',2), gSs=mr2('sommets');
  const tA1=mA('Je'), tA2=mA('Le'), tA3=mA('Et',2), tA4=mA('deux'), rep1=mr1('Le')-.12, rep2=mr2('Le')-.12;
  /* les figures */
  const F1=[[170,520],[620,170],[940,560]], F2=[[160,600],[520,390],[860,640]], FQ=[[95,330],[385,130],[415,440]], FR=[[80,300],[370,150],[400,400]], FM=[[70,330],[390,170],[410,440]];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'nommer un angle',520,62,62,ORANGE);
      apprisAs85P(c,T,1,-30,195,['trois lettres et un chapeau'],tA1,{taille:62,coul:'#74c0fc'});
      apprisAs85P(c,T,2,-30,345,['le sommet au milieu'],tA2,{taille:62}); if(T>=tA2+.6) nomAs85P(c,'RLG',880,358,96,{coulMil:J,mil:1.25,z:[1,1,1].map(()=>zoom(T,tA2+.6,.3))});
      apprisAs85P(c,T,3,-30,495,[`les deux sens${NBSP}: le même angle`],tA3,{taille:62,coul:'#ffd43b'});
      if(T>=tA4){ nomAs85P(c,'RLG',330,640,86,{coulMil:J,z:[1,1,1].map(()=>zoom(T,tA4,.3))}); if(T>=tA4+.3) ecrire(c,'=',520,640,86,J); nomAs85P(c,'GLR',710,640,86,{coulMil:J,z:[1,1,1].map(()=>zoom(T,tA4+.3,.3))}); } }
    else if(T>=rep2){ /* le sommet P au milieu : BPE */
      const [S,Bp,E]=FR; nomAs85P(c,'BPE',215,96,100,{z:[z3(T,gB),z3(T,gP2),z3(T,gE)],chap:(T-gE-.1)/.4,coulMil:J,mil:T>=gP2?1.22:1});
      planAs85P(c,S,Bp,E,['P','B','E'],{lS:T>=gP?1:0,gS:T>=gP?1.25:1});
      const d=routeAs85P(T,[[gB-.3,Bp],[gP2,S],[gE,E]],gE+1.2); if(d) doigtAs85P(c,d[0],d[1],.8);
      et(c,T,gMi,'le sommet au milieu',215,490,52,VERT,1);
      piegeChapAs85P(c,T,'B',-54,594,'PBE','B au milieu',gCh,gLe,gMi2+.3); piegeChapAs85P(c,T,'C',-54,684,'BEP','E au milieu',gCh2,gLe2,gSs+.3); }
    else if(T>=q2){ /* deux câbles partent de P */
      const [S,Bp,E]=FQ; planAs85P(c,S,Bp,E,['P','B','E'],{u1:(T-fUn)/.6,u2:(T-fAu)/.5,zs:[z3(T,fP),z3(T,fB),z3(T,fE)]});
      salomeAs85P(c,30,715,.45); et(c,T,fCo,`le nom${NBSP}: ?`,330,620,56,ORANGE); }
    else if(T>=rep1){ /* la lettre du milieu : M ; la figure se dessine */
      nomAs85P(c,'TMS',215,96,100,{coulMil:T>=eMi?J:null,mil:T>=eMi?1+.3*Math.min(1,(T-eMi)/.35):1});
      if(T>=eM){ const [S,P,Q]=FM; planAs85P(c,S,P,Q,['M','T','S'],{u1:(T-eM)/.6,u2:(T-eM-.2)/.6,zs:[zoom(T,eM,.3),z3(T,eM+.5),z3(T,eM+.7)],lS:1,gS:1.25}); }
      piegeTA(c,T,'A',-54,565,['au bout d’un côté'],eT,eT,eCo+.3,{taille:50,maxW:470}); piegeTA(c,T,'C',-54,670,['au bout d’un côté'],eS,eS,eCo+.4,{taille:50,maxW:470}); }
    else if(T>=q1){ /* le carnet de Salomé : l'angle TMS, sans figure */
      carnetAs85P(c,-60,70,540,330); if(T>=dAn) ecrire(c,'angle',95,250,68,CRAs85P); nomAs85P(c,'TMS',330,250,112,{coul:CRAs85P,z:[z3(T,dT),z3(T,dM),z3(T,dS)],chap:(T-dS-.1)/.4});
      salomeAs85P(c,40,715,.5); et(c,T,dSo,`le sommet${NBSP}: ?`,328,565,52,ORANGE); }
    else if(T>=l3){ /* R, L, G puis G, L, R : le même angle */
      const [S,P,Q]=F2; planAs85P(c,S,P,Q,['L','R','G'],{lS:T>=cL3?1:0,gS:T>=cL3?1.25:1});
      const hi=T>=cL3?J:null, mi=T>=cL3?1.22:1;
      nomAs85P(c,'RLG',280,150,110,{z:[z3(T,cR),z3(T,cL),z3(T,cG)],chap:(T-cG-.1)/.4,coulMil:hi,mil:mi});
      nomAs85P(c,'GLR',760,150,110,{z:[z3(T,cG2),z3(T,cL2),z3(T,cR2)],chap:(T-cR2-.1)/.4,coulMil:hi,mil:mi});
      if(T>=cMe) ecrire(c,'=',520,150,110*Math.min(1.08,zoom(T,cMe,.35)),J); if(T<q1-.06) et(c,T,cMe,'le même angle',520,262,56,VERT,1);
      const d=routeAs85P(T,[[cDo,P],[cL,S],[cG,Q],[cG2,Q],[cL2,S],[cR2,P]],cR2+1.2); if(d) doigtAs85P(c,d[0],d[1],.85); }
    else if(T>=l2){ /* l'angle RLG : trois lettres, un chapeau, le sommet au milieu */
      const [S,P,Q]=F2; planAs85P(c,S,P,Q,['L','R','G'],{lS:T>=bSo?1:0,gS:T>=bSo?1.25:1,arc:1});
      if(T>=bAn) ecrire(c,'l’angle',330,150,92*Math.min(1.08,zoom(T,bAn,.35)),B);
      const g=T>=bMi?1+.3*Math.min(1,(T-bMi)/.35):1;
      nomAs85P(c,'RLG',660,150,130,{z:[z3(T,bT),z3(T,bT+.18),z3(T,bT+.36)],k:[1+.25*bosseAs85P(T,bR),1+.25*bosseAs85P(T,bL),1+.25*bosseAs85P(T,bG)],chap:(T-bCh)/.45,coulMil:T>=bMi?J:null,mil:g});
      et(c,T,bMi,'le sommet au milieu',520,262,56,VERT,1); }
    else if(T>=l1){ /* le plan : plateformes R, L, G ; câbles de L à R et de L à G */
      const [S,P,Q]=F1; planAs85P(c,S,P,Q,['L','R','G'],{u1:(T-aCa)/(aR2-aCa),u2:(T-aAu)/(aG2-aAu),zs:[z3(T,aL),z3(T,aR),z3(T,aG)],lC:T>=aDe&&T<aSo?1:0,lS:T>=aSo?1:0,gS:T>=aSo?1.25:1,arc:(T-aAn)/.6});
      et(c,T,aSo,'le sommet',150,650,56,VERT,1); }
    else { /* l'accroche : la forêt, les plateformes, le pont de singe, la tyrolienne */
      foretAs85P(c,T,[z3(T,tLe),z3(T,tLe+.15),z3(T,tLe+.3)]);
      et(c,T,finTitre+.08,'Salomé',150,610,58,BLEU);
      if(T<tPo) et(c,T,tPa,'parcours dans les arbres',520,62,54,VERT); else if(T<tTy) et(c,T,tPo,'le pont de singe',520,62,54,ORANGE); else if(T<tEc) et(c,T,tTy,'la tyrolienne',520,62,54,ROSE); else if(T<tPl) et(c,T,tEc,'l’écureuil teste tout',520,62,54,ORANGE); else et(c,T,tPl,'une lettre par plateforme',520,62,54,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Quel point est le${NBSP}sommet${NBSP}?`,dQu,mq1('point'),mq1('est'),mq1('le'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Le point T','point',2],['Le point M','point',3],['Le point S','point',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`le sommet${NBSP}: M`,mr1('Le'),mr1('sommet'),eM)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Comment nommer',fCo,mq2('nommer')),ph(`cet angle${NBSP}?`,mq2('cet'),mq2('angle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[H('BPE'),'B',2],[H('PBE'),'P',3],[H('BEP'),'B',5]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('le sommet au milieu',mr2('Le'),gSo,mr2('au'),gMi)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bCh+1.2,'Nommer<br>un angle');
  return { clips,FIN,titre:"Les câbles de la constructrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
