/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 82 : « La patte du prothésiste pour animaux » (micro angle_reconnaitre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-reconnaitre-angle-paysage.json.
   Soline, prothésiste pour animaux ; un grand chien (museau, oreille tombante, queue qui remue) porte une patte artificielle bleue : H la hanche, G le genou, P le bout de la patte.
   La patte se plie au genou : l'angle se ferme, puis s'ouvre (l'arc rétrécit puis grandit).
   Q1 : quel point est le sommet ? A le point A, B le point C, C le point B → B. Q2 : les deux côtés de l'angle de sommet C → C (de C vers A, et de C vers B) ; A et B se servent du ressort A–B.
   Questions et réponses à x < 512. Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As82P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs82P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs82P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const radAs82P=d=>d*Math.PI/180, lisseAs82P=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* direction (degrés, 90 = vers le haut) de S vers Q */
const dirAs82P=(S,Q)=>Math.atan2(S[1]-Q[1],Q[0]-S[0])*180/Math.PI;
/* Une LETTRE de point dans une pastille claire (lisible sur le pelage comme sur l'ardoise) : (x, y) le centre */
function pastilleAs82P(c,T,t,x,y,l,{r=31,lueur=0,cadre=0}={}){ if(T<t) return; const z=Math.min(1.08,zoom(T,t,.3)); c.save(); c.translate(x,y); c.scale(z,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,0,r*1.75,0,7); c.fill(); }
  c.fillStyle='#fff9db'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); ecrire(c,l,0,2,r*1.6,'#212529');
  if(cadre>0){ c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(-r-12,-r-12,2*r+24,2*r+24,12); c.stroke(); } c.restore(); }
/* L'ARC de l'angle de sommet S, entre les directions a1 et a2 (degrés, a1 < a2, sens inverse des aiguilles) ; u = il se trace ; lueur = l'ouverture éclairée */
function arcAs82P(c,S,a1,a2,r,{u=1,coul='#ffd43b',lueur=0}={}){ if(!(u>0)) return; u=Math.min(1,u); const b=a1+(a2-a1)*u; c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.42*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r*2.3,-radAs82P(a1),-radAs82P(a2),true); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,224,102,.32)'; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,-radAs82P(a1),-radAs82P(b),true); c.closePath(); c.fill();
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.arc(S[0],S[1],r,-radAs82P(a1),-radAs82P(b),true); c.stroke(); c.restore(); }
/* l'arc entre les côtés S→Q1 et S→Q2 (le plus petit des deux) */
function arcPtsAs82P(c,S,Q1,Q2,r,o={}){ let a=dirAs82P(S,Q1), b=dirAs82P(S,Q2); let d=((b-a)%360+360)%360; if(d>180){ [a,b]=[b,a]; d=360-d; } arcAs82P(c,S,a,a+d,r,o); }
/* Un TRAIT orange qui pousse de S vers Q (un côté qui s'allume) */
function coteAs82P(c,S,Q,u,{coul='#ff922b',lw=14}={}){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.strokeStyle='rgba(255,146,43,.35)'; c.lineWidth=lw*2.2; c.lineCap='round'; c.beginPath(); c.moveTo(...S); c.lineTo(S[0]+(Q[0]-S[0])*u,S[1]+(Q[1]-S[1])*u); c.stroke();
  c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(...S); c.lineTo(S[0]+(Q[0]-S[0])*u,S[1]+(Q[1]-S[1])*u); c.stroke(); c.restore(); }
/* La PATTE ARTIFICIELLE bleue : emboîture en H, tube jusqu'au genou G (articulation à vis), tube jusqu'au pied P (semelle noire) ; s = l'échelle */
function patteAs82P(c,H,G,P,s){ c.save(); c.lineCap='round'; c.lineJoin='round';
  for(const [a,b,w] of [[H,G,30],[G,P,24]]){ c.strokeStyle='#0b3d78'; c.lineWidth=(w+8)*s; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); c.strokeStyle='#1c7ed6'; c.lineWidth=w*s; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke();
    c.strokeStyle='#74c0fc'; c.lineWidth=5*s; c.beginPath(); c.moveTo(a[0]+(b[0]-a[0])*.15-4*s,a[1]+(b[1]-a[1])*.15); c.lineTo(a[0]+(b[0]-a[0])*.85-4*s,a[1]+(b[1]-a[1])*.85); c.stroke(); }
  c.fillStyle='#a5d8ff'; c.strokeStyle='#0b3d78'; c.lineWidth=4*s; c.beginPath(); c.ellipse(H[0],H[1],40*s,32*s,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#1864ab'; c.lineWidth=7*s; c.beginPath(); c.moveTo(H[0]-38*s,H[1]); c.lineTo(H[0]+38*s,H[1]); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(P[0],P[1]-9*s,27*s,11*s,0,0,7); c.fill();
  c.fillStyle='#4dabf7'; c.strokeStyle='#0b3d78'; c.lineWidth=4*s; c.beginPath(); c.arc(G[0],G[1],22*s,0,7); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; c.beginPath(); c.arc(G[0],G[1],7*s,0,7); c.fill(); c.restore(); }
/* Le GRAND CHIEN de profil, tête à droite : (x, yBas) les pattes, s (largeur ≈ 660 × s, hauteur ≈ 445 × s) ; om = l'ouverture du genou (degrés) ;
   la queue remue ; patte arrière de devant = la patte artificielle bleue. Renvoie {H, G, P} (hanche, genou, bout de la patte) à l'écran. */
function chienAs82P(c,T,x,yBas,s,{om=140,queue=1}={}){ const F='#d6a25b', FD='#a87238', FC='#f3d9a8', TR='#6b4423';
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const jambe=(pts,w,coul)=>{ c.strokeStyle=TR; c.lineWidth=w+7; c.beginPath(); c.moveTo(...pts[0]); for(const p of pts.slice(1)) c.lineTo(...p); c.stroke(); c.strokeStyle=coul; c.lineWidth=w; c.beginPath(); c.moveTo(...pts[0]); for(const p of pts.slice(1)) c.lineTo(...p); c.stroke();
    const q=pts[pts.length-1]; c.fillStyle=coul; c.strokeStyle=TR; c.lineWidth=3; c.beginPath(); c.ellipse(q[0]+10,-10,26,11,0,0,7); c.fill(); c.stroke(); };
  jambe([[158,-230],[164,-14]],32,FD); jambe([[-20,-240],[22,-150],[-4,-14]],32,FD);
  c.save(); c.translate(-165,-292); c.rotate(Math.sin(T*9)*.32*queue); c.strokeStyle=TR; c.lineWidth=30; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-55,-25,-72,-112); c.stroke(); c.strokeStyle=F; c.lineWidth=22; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-55,-25,-72,-112); c.stroke(); c.fillStyle=FC; c.beginPath(); c.arc(-72,-112,9,0,7); c.fill(); c.restore();
  const corps=()=>{ c.beginPath(); c.ellipse(0,-262,180,78,0,0,7); c.moveTo(207,-268); c.ellipse(135,-268,72,88,0,0,7); };
  c.strokeStyle=TR; c.lineWidth=8; corps(); c.stroke(); c.fillStyle=F; corps(); c.fill(); c.fillStyle=FC; c.beginPath(); c.ellipse(40,-205,105,20,0,0,7); c.fill();
  jambe([[118,-215],[124,-14]],36,F);
  const cou=()=>{ c.beginPath(); c.moveTo(100,-296); c.quadraticCurveTo(140,-380,196,-424); c.lineTo(262,-370); c.quadraticCurveTo(226,-306,214,-246); c.closePath(); }, tete=()=>{ c.beginPath(); c.arc(250,-388,56,0,7); }, museau=()=>{ c.beginPath(); c.ellipse(308,-362,54,30,0,0,7); };
  c.strokeStyle=TR; c.lineWidth=8; cou(); c.stroke(); tete(); c.stroke(); museau(); c.stroke(); c.fillStyle=F; cou(); c.fill(); tete(); c.fill();
  c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=2.5; c.beginPath(); c.ellipse(324,-332,11,18,0,0,7); c.fill(); c.stroke(); c.fillStyle=FC; museau(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(357,-374,15,11,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(352,-378,3.5,0,7); c.fill();
  c.strokeStyle=TR; c.lineWidth=3.5; c.beginPath(); c.moveTo(357,-362); c.quadraticCurveTo(338,-344,300,-348); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(268,-404,9,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(271,-407,3,0,7); c.fill(); c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.arc(268,-412,14,Math.PI*1.15,Math.PI*1.75); c.stroke();
  c.save(); c.translate(226,-430); c.rotate(.35); c.fillStyle='#8a5a2b'; c.strokeStyle=TR; c.lineWidth=4; c.beginPath(); c.ellipse(0,46,25,52,0,0,7); c.fill(); c.stroke(); c.restore();
  c.strokeStyle='#e03131'; c.lineWidth=16; c.beginPath(); c.moveTo(170,-370); c.lineTo(232,-318); c.stroke(); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(214,-306,11,0,7); c.fill(); c.stroke();
  c.restore();
  const W=(a,b)=>[x+a*s,yBas+b*s], H=W(-116,-271), G=W(-80,-136), th=radAs82P(105+om), P=[G[0]+150*s*Math.cos(th),G[1]-150*s*Math.sin(th)];
  patteAs82P(c,H,G,P,s); return {H,G,P}; }
/* SOLINE, la prothésiste : blouse blanche, poche à stylos, cheveux attachés ; tournevis dans la main droite (vers « vise », à l'écran) */
function solineAs82P(c,x,yBas,s,{brasG=[[-92,-300],[-62,-246]],brasD=[[92,-300],[66,-246]],vise=null}={}){ persoAs82P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#1864ab',bottes:'#495057',peau:'#e0ac69',cheveux:'#6b3f1d',coupe:'chignon',brasG,brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-64,-262,128,142,12); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0,-400); c.lineTo(0,-122); c.stroke(); c.fillStyle='#868e96'; for(const yy of [-360,-310,-260,-210]){ c.beginPath(); c.arc(8,yy,4,0,7); c.fill(); }
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-50,-372,34,38,5); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(-44,-392,6,26); c.fillStyle='#e03131'; c.fillRect(-32,-388,6,22);
  c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.beginPath(); c.moveTo(-26,-430); c.lineTo(0,-400); c.lineTo(26,-430); c.stroke(); c.restore();
  if(vise){ const m=[x+brasD[1][0]*s,yBas+brasD[1][1]*s], d=Math.hypot(vise[0]-m[0],vise[1]-m[1]), ux=(vise[0]-m[0])/d, uy=(vise[1]-m[1])/d; c.save(); c.lineCap='round';
    c.strokeStyle='#495057'; c.lineWidth=7*s; c.beginPath(); c.moveTo(m[0]+ux*30*s,m[1]+uy*30*s); c.lineTo(vise[0]-ux*8,vise[1]-uy*8); c.stroke();
    c.strokeStyle='#e03131'; c.lineWidth=20*s; c.beginPath(); c.moveTo(m[0]-ux*22*s,m[1]-uy*22*s); c.lineTo(m[0]+ux*30*s,m[1]+uy*30*s); c.stroke();
    c.fillStyle='#e0ac69'; c.beginPath(); c.arc(m[0],m[1],15*s,0,7); c.fill(); c.restore(); } }
/* L'ATELIER : mur, étagère de moules en plâtre, outils accrochés, table de soin en métal */
function atelierAs82P(c){ c.fillStyle='#f3e6cf'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d8c3a0'; c.fillRect(-140,600,1340,220); c.strokeStyle='rgba(0,0,0,.08)'; c.lineWidth=3; for(let i=0;i<12;i++){ c.beginPath(); c.moveTo(-140+i*120,600); c.lineTo(-200+i*130,800); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-80,196,380,16); c.fillStyle='#6b4423'; c.fillRect(-60,212,14,26); c.fillRect(260,212,14,26);
  for(const [mx,h] of [[-30,62],[70,48],[170,70],[250,40]]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(mx-38,196-h,76,h,8); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(mx,196-h*.45,15,11,0,0,7); c.fill(); for(const k of [-16,-5,6,17]){ c.beginPath(); c.arc(mx+k,196-h*.45-16,5,0,7); c.fill(); } }
  c.fillStyle='#c9a46a'; c.fillRect(-70,250,360,110); c.fillStyle='rgba(0,0,0,.18)'; for(let i=0;i<9;i++) for(let j=0;j<3;j++){ c.beginPath(); c.arc(-50+i*40,270+j*34,3,0,7); c.fill(); }
  c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(-20,268); c.lineTo(-20,340); c.stroke(); c.fillStyle='#e67700'; c.fillRect(-36,262,32,18);
  c.strokeStyle='#868e96'; c.lineWidth=10; c.beginPath(); c.moveTo(70,268); c.lineTo(70,334); c.stroke(); c.lineWidth=6; c.beginPath(); c.arc(70,262,13,Math.PI*.2,Math.PI*1.8); c.stroke(); c.beginPath(); c.arc(70,340,10,Math.PI*1.2,Math.PI*2.8); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=14; c.beginPath(); c.moveTo(160,266); c.lineTo(160,296); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(160,296); c.lineTo(160,344); c.stroke();
  c.strokeStyle='#1c7ed6'; c.lineWidth=12; c.beginPath(); c.moveTo(232,270); c.lineTo(250,330); c.moveTo(268,270); c.lineTo(250,330); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(470,480,620,22,6); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; for(const lx of [492,1052]){ c.fillRect(lx,502,16,190); } c.fillRect(492,640,576,10); }
/* La PATTE seule (questions) : A en haut, C au genou, B au pied ; pastilles placées par « ou » ([dx, dy] pour chaque lettre) */
function patteQAs82P(c,T,t,A,C,B,s,ou){ if(T<t) return; const z=Math.min(1,zoom(T,t,.35)); c.save(); c.globalAlpha=Math.min(1,(T-t)/.25); patteAs82P(c,A,C,B,s); c.restore();
  pastilleAs82P(c,T,t+.1,A[0]+ou[0][0],A[1]+ou[0][1],'A'); pastilleAs82P(c,T,t+.2,C[0]+ou[1][0],C[1]+ou[1][1],'C'); pastilleAs82P(c,T,t+.3,B[0]+ou[2][0],B[1]+ou[2][1],'B'); }
/* Le RESSORT gris entre deux points (alpha = il s'efface) */
function ressortAs82P(c,A,B,alpha=1){ if(alpha<=0) return; const n=14, dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), nx=-dy/L, ny=dx/L; c.save(); c.globalAlpha=alpha; c.strokeStyle='#ced4da'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(...A);
  for(let i=1;i<n;i++){ const f=i/n, e=(i%2?1:-1)*16; c.lineTo(A[0]+dx*f+nx*e,A[1]+dy*f+ny*e); } c.lineTo(...B); c.stroke(); c.restore(); }

FILMS['reconnaitre-angle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.365, '01-sommet':13.58, '02-cotes':9.36, '03-ouverture':9.975, '04-question':14.295, '04b-reponse':8.595, '05-question':17.275, '05b-reponse':11.855, '06-appris':8.925, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['reconnaitre-angle'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:46px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Soline')-.08, tFa=m0('fabrique'), tPa=m0('pattes'), tRe=m0('recourir'), tGe=m0('genou');
  const tVo=m1('patte'), tCo=m1('côté'), tH=m1('H'), tHa=m1('hanche'), tG=m1('G'), tGe1=m1('genou'), tP=m1('P'), tBo=m1('bout'), tPl=m1('plie'), tCoin=m1('coin'), tAn=m1('angle');
  const sSo=m2('sommet'), sG=m2('G'), sCo=m2('côtés'), sH=m2('H'), sP=m2('P');
  const oPl=m3('plie'), oFe=m3('ferme'), oDe=m3('déplie'), oOu=m3("s'ouvre"), oOuv=m3("l'ouverture");
  const aPa=mq1('patte'), aSo=mq1('sommet');
  const cJe=mr1('Je'), cPa=mr1('partent'), cC=mr1('C'), cA=mr1('A'), cB=mr1('B',2), cBo=mr1('bout'), cCo=mr1('côté');
  const bCo=mq2('côtés'), bSo=mq2('sommet');
  const dLe=mr2('Les'), dPa=mr2('partent'), dC2=mr2('C',2), dA=mr2('A'), dC3=mr2('C',3), dB=mr2('B'), dA2=mr2('A',2), dB2=mr2('B',2), dTr=mr2('trait'), dPart=mr2('part'), dSo2=mr2('sommet',2);
  const tA1=mA('Un'), tA2=mA('Deux'), tA3=mA('Et'), rep1=cJe-.12, rep2=dLe-.12;
  /* l'ouverture du genou pendant « Quand la patte se plie… quand elle se déplie » */
  const om3=T=>T<oPl?140:T<oDe?140-80*lisseAs82P((T-oPl)/1.1):140-80+80*lisseAs82P((T-oDe)/.9);
  const X0=660, Y0=690, S0=1.25;
  /* figures des questions et des réponses */
  const QA=[190,170], QC=[400,410], QB=[205,600], RA=[135,95], RC=[325,275], RB=[150,430];
  const VA=[170,100], VC=[430,290], VB=[190,460], WA=[185,80], WC=[420,235], WB=[200,385];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un angle',520,62,62,ORANGE); apprisAs82P(c,T,1,-30,200,[`un sommet${NBSP}: le coin`],tA1,{taille:62,coul:'#74c0fc'});
      apprisAs82P(c,T,2,-30,350,['deux côtés qui partent','du sommet'],tA2,{taille:62});
      apprisAs82P(c,T,3,-30,540,[`l’angle${NBSP}: l’ouverture`,'entre les deux côtés'],tA3,{taille:62,coul:'#ffd43b'});
      const S=[870,430], U=[1100,250], V=[1100,610];
      if(T>=tA1){ c.save(); c.strokeStyle=CRAIE.blanc; c.lineWidth=10; c.lineCap='round'; for(const Q of [U,V]){ c.beginPath(); c.moveTo(...S); c.lineTo(...Q); c.stroke(); } c.restore(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(...S,13,0,7); c.fill(); }
      if(T>=tA2){ coteAs82P(c,S,U,(T-tA2)/.5); coteAs82P(c,S,V,(T-tA2-.3)/.5); }
      if(T>=tA3) arcPtsAs82P(c,S,U,V,80,{u:(T-tA3)/.5,lueur:Math.min(1,(T-tA3-.4)/.5)}); }
    else if(T>=rep2){ /* les deux côtés partent de C ; le ressort A–B n'est pas un côté */
      const fa=T<dTr?1:Math.max(.22,1-(T-dTr)/.6); ressortAs82P(c,WA,WB,fa); patteAs82P(c,WA,WC,WB,.8);
      coteAs82P(c,WC,WA,T<dC2?(T-dPa)/.5:(T-dC2)/.45); coteAs82P(c,WC,WB,T<dC2?(T-dPa)/.5:(T-dC3)/.45);
      pastilleAs82P(c,T,0,WA[0]-58,WA[1]-4,'A'); pastilleAs82P(c,T,0,WC[0]+54,WC[1],'C',{cadre:T>=dPa?1:0}); pastilleAs82P(c,T,0,WB[0]-56,WB[1]+8,'B');
      if(T>=dC2) ecrire(c,'C → A',330,110,50,'#ffc078'); if(T>=dC3) ecrire(c,'C → B',345,388,50,'#ffc078');
      et(c,T,dPart,'pas un côté',200,488,48,ROSE);
      piegeTA(c,T,'A',-54,590,['un trait entre A et B'],dA2,dTr,dSo2+.3,{taille:50}); piegeTA(c,T,'B',-54,680,['un trait entre A et B'],dB2,dTr,dSo2+.3,{taille:50}); }
    else if(T>=q2){ /* l'angle de sommet C, et un ressort entre A et B */
      if(T>=q2+.3){ ressortAs82P(c,VA,VB,Math.min(1,(T-q2-.3)/.4)); patteQAs82P(c,T,q2+.3,VA,VC,VB,.9,[[-56,-6],[56,0],[-56,10]]); }
      solineAs82P(c,445,700,.5,{brasD:[[92,-300],[70,-246]]}); et(c,T,bCo,`2 côtés${NBSP}: ?`,130,640,52,ORANGE); }
    else if(T>=rep1){ /* le sommet : C, d'où partent les deux traits */
      patteAs82P(c,RA,RC,RB,.8); coteAs82P(c,RC,RA,(T-cPa)/.5); coteAs82P(c,RC,RB,(T-cPa-.15)/.5);
      pastilleAs82P(c,T,0,RA[0]-56,RA[1]-6,'A'); pastilleAs82P(c,T,0,RC[0]+54,RC[1],'C',{cadre:T>=cC?1:0,lueur:T>=cC?.6+.4*Math.sin(T*8):0}); pastilleAs82P(c,T,0,RB[0]-56,RB[1]+8,'B');
      et(c,T,cC,'le sommet',390,382,46,VERT,1);
      piegeTA(c,T,'A',-54,530,[`le point A${NBSP}:`,'bout d’un côté'],cA,cBo,cCo+.3,{taille:48}); piegeTA(c,T,'C',-54,655,[`le point B${NBSP}:`,'bout d’un côté'],cB,cBo,cCo+.3,{taille:48}); }
    else if(T>=q1){ /* une autre patte : A, C, B */
      patteQAs82P(c,T,aPa,QA,QC,QB,1,[[-58,-8],[56,0],[-58,12]]);
      solineAs82P(c,10,700,.6,{vise:null}); et(c,T,aSo,`le sommet${NBSP}: ?`,200,60,54,ORANGE); }
    else if(T>=l3){ /* la patte se plie, puis se déplie : l'angle se ferme, puis s'ouvre */
      const om=om3(T), pt=chienAs82P(c,T,X0,Y0,S0,{om});
      arcAs82P(c,pt.G,105,105+om,80,{lueur:T>=oOuv?Math.min(1,(T-oOuv)/.5):0});
      pastilleAs82P(c,T,0,pt.H[0]+48,pt.H[1]-6,'H'); pastilleAs82P(c,T,0,pt.G[0]+50,pt.G[1]+6,'G'); pastilleAs82P(c,T,0,pt.P[0]-58,pt.P[1]-22,'P');
      if(T<oOu) et(c,T,oFe,'l’angle se ferme',420,70,54,ROSE); else if(T<oOuv) et(c,T,oOu,`il s’ouvre${NBSP}!`,420,70,56,VERT); else et(c,T,oOuv,'l’ouverture entre les 2 côtés',420,70,52,ORANGE,1); }
    else if(T>=l2){ /* un sommet, G ; deux côtés, vers H et vers P */
      const pt=chienAs82P(c,T,X0,Y0,S0); coteAs82P(c,pt.G,pt.H,(T-sH)/.5); coteAs82P(c,pt.G,pt.P,(T-sP)/.5);
      pastilleAs82P(c,T,0,pt.H[0]+48,pt.H[1]-6,'H'); pastilleAs82P(c,T,0,pt.G[0]+50,pt.G[1]+6,'G',{lueur:T>=sG&&T<sCo?.6+.4*Math.sin(T*9):0,cadre:T>=sG?1:0}); pastilleAs82P(c,T,0,pt.P[0]-58,pt.P[1]-22,'P');
      et(c,T,sSo,'1 sommet',150,120,54,VERT); if(T>=sG) ecrire(c,`le point G`,150,215,52,'#ffd43b');
      et(c,T,sCo,'2 côtés',150,360,54,ORANGE); if(T>=sH) ecrire(c,'vers H',150,455,52,'#ffc078'); if(T>=sP) ecrire(c,'vers P',150,545,52,'#ffc078'); }
    else if(T>=l1){ /* la patte vue de côté : H, G, P */
      const pt=chienAs82P(c,T,X0,Y0,S0);
      if(T>=tCoin) arcAs82P(c,pt.G,105,245,80,{u:(T-tCoin)/.5});
      pastilleAs82P(c,T,tH,pt.H[0]+48,pt.H[1]-6,'H'); pastilleAs82P(c,T,tG,pt.G[0]+50,pt.G[1]+6,'G',{lueur:T>=tPl&&T<tCoin+.6?.6+.4*Math.sin(T*9):0}); pastilleAs82P(c,T,tP,pt.P[0]-58,pt.P[1]-22,'P');
      et(c,T,tCo,'vue de côté',170,80,54,BLEU);
      if(T>=tH){ ecrire(c,'H',-60,200,62,'#ffd43b','left'); if(T>=tHa) ecrire(c,'la hanche',0,200,54,CRAIE.blanc,'left'); }
      if(T>=tG){ ecrire(c,'G',-60,310,62,'#ffd43b','left'); if(T>=tGe1) ecrire(c,'le genou',0,310,54,CRAIE.blanc,'left'); }
      if(T>=tP){ ecrire(c,'P',-60,420,62,'#ffd43b','left'); if(T>=tBo){ ecrire(c,'le bout',0,420,54,CRAIE.blanc,'left'); ecrire(c,'de la patte',0,484,54,CRAIE.blanc,'left'); } }
      et(c,T,tAn,`un angle${NBSP}!`,150,620,56,ORANGE,1); }
    else { /* l'accroche : l'atelier de Soline */
      atelierAs82P(c); const pt=chienAs82P(c,T,700,480,1); solineAs82P(c,400,700,1.15,{brasG:[[-92,-300],[-60,-244]],brasD:[[112,-352],[158,-330]],vise:[pt.G[0]-6,pt.G[1]-4]});
      if(T>=tGe){ c.save(); c.fillStyle=`rgba(255,212,59,${.35+.25*Math.sin(T*8)})`; c.beginPath(); c.arc(pt.G[0],pt.G[1],46,0,7); c.fill(); c.restore(); }
      et(c,T,finTitre+.08,'Soline',110,430,58,BLEU); et(c,T,tFa,'prothésiste',110,530,52,VERT);
      if(T<tRe) et(c,T,tPa,'patte artificielle',780,580,50,ROSE); else et(c,T,tRe,`il va recourir${NBSP}!`,780,580,50,VERT,1);
      et(c,T,tGe,'le genou',110,640,52,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Quel point',mq1('quel'),mq1('point')),ph(`est le sommet${NBSP}?`,mq1('est'),mq1('le'),aSo)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Le point A','point',2],['Le point C','point',3],['Le point B','point',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('le point C',mr1('le'),mr1('point'),cC)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Les deux côtés',mq2('les'),mq2('deux'),bCo),ph(`de l’angle de sommet C${NBSP}?`,mq2('de'),mq2("l'angle"),mq2('de',2),bSo,mq2('C'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['De A vers B, et de B vers C','de',3],['De C vers A, et de A vers B','de',5],['De C vers A, et de C vers B','de',7]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('de C vers A,',mr2('de'),dC2,mr2('vers'),dA),ph('et de C vers B',mr2('et'),mr2('de',2),dC3,mr2('vers',2),dB)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tAn+.5,'Reconnaître<br>un angle');
  return { clips,FIN,titre:"La patte du prothésiste pour animaux",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
