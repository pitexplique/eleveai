/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 89 : « Le jardin de la jardinière du château » (micro symetrie_completer), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-completer-symetrie-paysage.json.
   Nina, jardinière d'un château, taille un buisson en boule ; un faisan se promène. Le plan quadrillé : l'allée = l'axe ; l'arbuste à 2 carreaux, son jumeau à 2 carreaux de l'autre côté, même hauteur ; la haie en escalier, coin par coin, puis reliée dans le même ordre.
   Q1 : statue de cerf à 3 carreaux à gauche ; A 3 à gauche, B 6 à droite, C 3 à droite → C. Q2 : moitié de bassin de 4 carreaux contre l'allée ; A 8, B 4, C 12 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As89P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs89P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs89P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const rampeAs89P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs89P=u=>u*u*(3-2*u);

/* Nina, jardinière : polo vert, salopette marron, chapeau de paille, gants orange, la cisaille à deux mains (elle s'ouvre et se ferme : clac) */
function ninaAs89P(c,x,yBas,s,T=0,{cisaille=true}={}){ const brasG=[[-30,-300],[112,-292]], brasD=[[96,-300],[140,-344]];
  persoAs89P(c,x,yBas,s,{haut:'#2f9e44',bas:'#6b4f2a',tablier:'#8a5a2b',peau:'#f1c27d',cheveux:'#7a4e22',coupe:'long',bottes:'#2b8a3e',brasG,brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle='#e9c46a'; c.strokeStyle='#a8743f'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-500,78,15,0,0,7); c.fill(); c.stroke(); /* le chapeau de paille */
  c.beginPath(); c.moveTo(-42,-502); c.quadraticCurveTo(-38,-548,0,-548); c.quadraticCurveTo(38,-548,42,-502); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#2f9e44'; c.fillRect(-42,-516,84,10);
  if(cisaille){ const o=.14+.12*Math.max(0,Math.sin(T*5)), P=[204,-322];
    c.strokeStyle='#8a5a2b'; c.lineWidth=13; c.beginPath(); c.moveTo(112,-292); c.lineTo(P[0],P[1]); c.moveTo(140,-344); c.lineTo(P[0],P[1]); c.stroke(); /* les manches */
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; for(const a of [-o,o]){ c.save(); c.translate(P[0],P[1]); c.rotate(.05+a); c.beginPath(); c.moveTo(0,-5); c.lineTo(104,-3); c.lineTo(0,7); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#495057'; c.beginPath(); c.arc(P[0],P[1],7,0,7); c.fill(); }
  c.fillStyle='#ffa94d'; for(const [a,b] of [[112,-292],[140,-344]]){ c.beginPath(); c.arc(a,b,17,0,7); c.fill(); } /* les gants */
  c.restore(); }

/* LE FAISAN, de profil, tourné vers la gauche : (x, yBas) les pattes, s ; tête vert bleuté, joue rouge, collier blanc, corps cuivré tacheté, très longue queue rayée */
function faisanAs89P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const b=Math.sin(T*2)*4;
  c.strokeStyle='#868e96'; c.lineWidth=7; for(const [a,d] of [[-20,-6],[18,8]]){ c.beginPath(); c.moveTo(a,-70); c.lineTo(a+d,-4); c.lineTo(a+d-18,0); c.moveTo(a+d,-4); c.lineTo(a+d+10,0); c.stroke(); } /* les pattes */
  c.fillStyle='#c9a35a'; c.strokeStyle='#7a5a1e'; c.lineWidth=4; c.beginPath(); c.moveTo(50,-110); c.quadraticCurveTo(170,-136,268,-170); c.lineTo(272,-156); c.quadraticCurveTo(180,-110,56,-80); c.closePath(); c.fill(); c.stroke(); /* la longue queue */
  c.strokeStyle='#5c3a1e'; c.lineWidth=5; for(let k=0;k<7;k++){ const u=.12+k*.12, X=50+u*218, Y=-110+u*(-68)+u*14; c.beginPath(); c.moveTo(X,Y-6); c.lineTo(X+4,Y+20-u*14); c.stroke(); }
  c.fillStyle='#b5541c'; c.strokeStyle='#6b2e0e'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-112,80,52,-.12,0,7); c.fill(); c.stroke(); /* le corps cuivré */
  c.fillStyle='#3b1f0e'; for(const [a,d] of [[-30,-130],[0,-140],[30,-128],[-14,-104],[18,-100],[48,-112],[-44,-100]]){ c.beginPath(); c.ellipse(a,d,7,4,.4,0,7); c.fill(); }
  c.fillStyle='#8f3d12'; c.beginPath(); c.ellipse(16,-118,46,26,-.3,0,7); c.fill(); /* l'aile */
  c.save(); c.translate(-62,-150+b*.3); c.fillStyle='#b5541c'; c.strokeStyle='#6b2e0e'; c.lineWidth=4; c.beginPath(); c.moveTo(-10,30); c.quadraticCurveTo(-26,-30,-6,-58); c.lineTo(24,-48); c.quadraticCurveTo(14,0,26,28); c.closePath(); c.fill(); c.stroke(); /* le cou */
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(4,-36,20,8,-.2,0,7); c.fill(); /* le collier blanc */
  c.fillStyle='#1b5e5a'; c.strokeStyle='#0b2e2c'; c.beginPath(); c.ellipse(4,-70,26,24,0,0,7); c.fill(); c.stroke(); /* la tête vert bleuté */
  c.fillStyle='#1b5e5a'; c.beginPath(); c.moveTo(14,-90); c.lineTo(26,-106); c.lineTo(20,-86); c.closePath(); c.fill(); /* l'aigrette */
  c.fillStyle='#e03131'; c.beginPath(); c.ellipse(-6,-70,14,17,0,0,7); c.fill(); /* la joue rouge */
  c.fillStyle='#fff'; c.beginPath(); c.arc(-8,-74,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-74,3,0,7); c.fill();
  c.fillStyle='#f1e3c6'; c.strokeStyle='#a8743f'; c.lineWidth=2; c.beginPath(); c.moveTo(-20,-74); c.lineTo(-42,-66); c.lineTo(-20,-62); c.closePath(); c.fill(); c.stroke(); /* le bec */
  c.restore(); c.restore(); }

/* UNE BOULE TAILLÉE vue de côté (accroche) : (x, y) le centre, r */
function bouleAs89P(c,x,y,r){ c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x,y+r*.95,r*.9,r*.18,0,0,7); c.fill();
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#40c057'; for(const [a,b,k] of [[-.4,-.4,.32],[.2,-.5,.24],[-.1,.1,.26],[.45,.05,.2],[-.5,.3,.18]]){ c.beginPath(); c.arc(x+a*r,y+b*r,k*r,0,7); c.fill(); } }

/* LE CHÂTEAU au fond, symétrique : centre x 520 */
function chateauAs89P(c){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.fillRect(392,176,256,124); c.strokeRect(392,176,256,124);
  for(let k=0;k<8;k++){ c.fillRect(392+k*34,162,18,16); c.strokeRect(392+k*34,162,18,16); }
  for(const x of [366,674]){ c.fillStyle='#dee2e6'; c.fillRect(x-28,150,56,150); c.strokeRect(x-28,150,56,150); c.fillStyle='#4c6ef5'; c.beginPath(); c.moveTo(x-36,152); c.lineTo(x,92); c.lineTo(x+36,152); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.fillRect(x-8,190,16,26); }
  c.fillStyle='#495057'; for(const x of [420,470,570,620]){ c.fillRect(x-10,200,20,30); c.fillRect(x-10,250,20,30); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(500,300); c.lineTo(500,252); c.quadraticCurveTo(520,232,540,252); c.lineTo(540,300); c.closePath(); c.fill(); c.stroke(); }

/* LE JARDIN À LA FRANÇAISE (accroche) : ciel, château, pelouse, allée en perspective, boules taillées par paires */
function jardinAs89P(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,400); c.fillStyle='#fff'; for(const [a,b] of [[60,90],[930,70]]){ c.beginPath(); c.ellipse(a,b,70,24,0,0,7); c.ellipse(a+50,b-14,50,22,0,0,7); c.fill(); }
  chateauAs89P(c); c.fillStyle='#8ce99a'; c.fillRect(-140,300,1340,520); c.fillStyle='#e9d8a6'; c.beginPath(); c.moveTo(506,300); c.lineTo(534,300); c.lineTo(620,800); c.lineTo(420,800); c.closePath(); c.fill();
  for(const sg of [-1,1]){ bouleAs89P(c,520+sg*44,330,14); bouleAs89P(c,520+sg*80,385,26); bouleAs89P(c,520+sg*130,470,42); }
  c.fillStyle='#f06595'; for(const sg of [-1,1]) for(let k=0;k<5;k++){ c.beginPath(); c.arc(520+sg*(250+k*55),360+k*8,9,0,7); c.fill(); } }

/* LE PLAN : pelouse quadrillée, et l'allée de gravier sous l'axe */
function planAs89P(c,G,{allee=1}={}){ quadrillageRSA(c,G,{fond:'#d8f5a2',trait:'#94b97a',lw:2,nombres:false,depart:0});
  if(allee>0){ const ax=G.x+G.cols/2*G.s; c.save(); c.globalAlpha=Math.min(1,allee); c.fillStyle='#f1e3c6'; c.fillRect(ax-13,G.y-2,26,G.rows*G.s+4); c.restore(); } }

/* UN ARBUSTE vu de dessus, sur le plan : (x, y) le centre (un nœud du quadrillage), r */
function arbusteAs89P(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.1,z); c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.arc(x+4,y+5,r,0,7); c.fill();
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#51cf66'; for(const [a,b,k] of [[-.35,-.35,.3],[.3,-.25,.24],[-.05,.3,.26]]){ c.beginPath(); c.arc(x+a*r,y+b*r,k*r,0,7); c.fill(); } }

/* LES SAUTS DE CARREAU : n petits bonds de s px depuis (x, y), vers dir = 1 (droite) ou −1 (gauche) ; u = bonds déjà faits (réel) ; numéros 1, 2, 3 ; bas : bonds sous la ligne */
function sautsAs89P(c,x,y,s,n,u,{dir=1,bas=false,coul='#e8590c',taille=34}={}){ const sg=bas?1:-1, ry=s*.42;
  for(let k=0;k<n;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const cx=x+dir*(k+.5)*s;
    const a0=dir>0?Math.PI:0, a1=a0+(dir>0?1:-1)*(bas?-1:1)*Math.PI*v; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.ellipse(cx,y,s/2,ry,0,a0,a1,(dir>0)===bas); c.stroke();
    if(v>=.6){ c.save(); c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.arc(cx,y+sg*(ry+taille*.62),taille*.62,0,7); c.fill(); c.restore(); ecrire(c,String(k+1),cx,y+sg*(ry+taille*.62)+2,taille,coul); } } }

/* UN COIN de haie : un rond, et son numéro à côté (cote = [dx, dy]) */
function coinAs89P(c,x,y,n,{coul='#e8590c',z=1,cote=[-30,-30]}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(x,y,11*k,0,7); c.fill(); c.stroke();
  ecrire(c,String(n),x+cote[0],y+cote[1],32*k,'#5c3c00'); }
/* LA HAIE : la ligne brisée pts, tracée au fil de u (0 → 1) */
function haieAs89P(c,pts,u=1){ if(u<=0) return; let L=0; const d=[]; for(let i=1;i<pts.length;i++){ d.push(Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])); L+=d[i-1]; }
  let reste=L*Math.min(1,u); c.lineCap='round'; c.lineJoin='round';
  for(const [lw,coul] of [[24,'#1b5e20'],[12,'#40c057']]){ c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(...pts[0]); let r=reste;
    for(let i=1;i<pts.length&&r>0;i++){ const f=Math.min(1,r/d[i-1]); c.lineTo(pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f); r-=d[i-1]; } c.stroke(); } }

/* LA STATUE DE CERF, en pierre, sur son socle : (x, y) le centre du socle (un nœud), s ; dir = 1 regarde à droite, −1 à gauche ; fantome = pâle, en pointillés */
function statueAs89P(c,x,y,s,dir=1,{z=1,fantome=false}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z)*s; c.scale(dir*k,k); c.lineJoin='round'; c.lineCap='round';
  if(fantome){ c.globalAlpha=.45; c.setLineDash([8,6]); }
  const P='#ced4da', D='#495057'; c.fillStyle='#868e96'; c.strokeStyle=D; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,30,11,0,0,7); c.fill(); c.stroke(); /* le socle, centré sur le nœud */
  c.fillStyle=P; c.beginPath(); c.roundRect(-26,-14,52,14,4); c.fill(); c.stroke();
  c.fillStyle='#6c757d'; for(const [a,d] of [[-24,-4],[-12,2],[14,-3],[26,4]]){ c.beginPath(); c.moveTo(a-3,-58); c.lineTo(a+d-3,-14); c.lineTo(a+d+3,-14); c.lineTo(a+3,-58); c.closePath(); c.fill(); } c.fillStyle=P; /* les pattes, fines */
  c.beginPath(); c.ellipse(2,-64,36,17,0,0,7); c.fill(); c.stroke(); /* le corps */
  c.beginPath(); c.moveTo(22,-72); c.lineTo(32,-104); c.lineTo(44,-100); c.lineTo(38,-64); c.closePath(); c.fill(); c.stroke(); /* le cou */
  c.beginPath(); c.ellipse(46,-104,16,9,.35,0,7); c.fill(); c.stroke(); c.fillStyle=D; c.beginPath(); c.arc(44,-107,2.6,0,7); c.fill(); /* la tête, l'œil */
  c.strokeStyle='#6c757d'; c.lineWidth=5; c.beginPath(); c.moveTo(38,-112); c.lineTo(28,-146); c.moveTo(32,-128); c.lineTo(18,-136); c.moveTo(30,-140); c.lineTo(20,-158); c.moveTo(44,-112); c.lineTo(52,-148); c.moveTo(49,-132); c.lineTo(62,-140); c.stroke(); /* les bois */
  c.restore(); }

/* LA MOITIÉ DE BASSIN contre l'axe ax, de yH à yB, w de large ; cote 'g' (à gauche de l'axe) ou 'd' ; u = dépliage (0 → 1) pour la moitié de droite */
function bassinAs89P(c,ax,yH,yB,w,{cote='g',u=1}={}){ if(u<=0) return; c.save(); c.translate(ax,0); c.scale(cote==='g'?1:-Math.min(1,u),1); const R=Math.min(w,yB-yH)*.35;
  c.beginPath(); c.moveTo(0,yH); c.lineTo(-w+R,yH); c.quadraticCurveTo(-w,yH,-w,yH+R); c.lineTo(-w,yB-R); c.quadraticCurveTo(-w,yB,-w+R,yB); c.lineTo(0,yB);
  c.fillStyle=cote==='g'?'#74c0fc':'#a5d8ff'; c.fill(); c.strokeStyle='#868e96'; c.lineWidth=9; c.stroke();
  c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; for(const [a,b] of [[-.3,.3],[-.62,.55],[-.4,.78]]){ c.beginPath(); c.arc(a*w,yH+b*(yB-yH),w*.1,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  c.restore(); }

/* UNE COTE en double flèche, de x1 à x2 à la hauteur y, et son texte au-dessus (haut) ou dessous */
function coteAs89P(c,x1,x2,y,txt,{coul='#c2255c',taille=36,haut=true,u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u*2); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x1+4,y); c.lineTo(x2-4,y); c.stroke(); for(const [x,d] of [[x1,1],[x2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*16,y-10); c.lineTo(x+d*16,y+10); c.closePath(); c.fill(); }
  c.beginPath(); c.moveTo(x1,y-14); c.lineTo(x1,y+14); c.moveTo(x2,y-14); c.lineTo(x2,y+14); c.stroke();
  c.font=`900 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+18, ty=y+(haut?-1:1)*(taille*.62+12); c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.roundRect((x1+x2)/2-w/2,ty-taille*.6,w,taille*1.2,10); c.fill(); c.restore();
  ecrire(c,txt,(x1+x2)/2,ty+2,taille,coul); }

FILMS['completer-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.545, '01-axe':9.06, '02-compter':10.77, '03-relier':9.395, '04-question':19.465, '04b-reponse':11.745, '05-question':18.835, '05b-reponse':10.785, '06-appris':9.725, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['completer-symetrie'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Nina')-.08, tJa=m0('jardinière'), tSy=m0('symétrique'), tGa=m0('gauche'), tDr=m0('droite');
  const tPla=m1('plan'), tAl=m1("L'allée"), tAx=m1("l'axe"), tAr=m1('arbuste'), tDe=m1('deux');
  const c1=m2('un'), c2=m2('deux'), tAu=m2("l'autre"), d1=m2('un',2), d2=m2('deux',2), tJu=m2('jumeau'), tHa=m2('hauteur');
  const tHaie=m3('haie'), tSy3=m3('symétrique'), tEns=m3('Ensuite'), tRe=m3('relie'), tOr=m3('ordre');
  const tSt=mq1('statue'), tTr=mq1('trois'), tOu=mq1('Où');
  const tMd=mr1('Même'), tAc=mr1("l'autre"), tTr1=mr1('trois'), tDr1=mr1('droite'), LA1=lettreT('04b-reponse','A'), tRe1=mr1('reste'), tCo1=mr1('côté',2), LB1=lettreT('04b-reponse','B'), tFo=mr1('fois'), tLo=mr1('loin');
  const tMo=mq2('moitié'), tQ4=mq2('quatre'), tQu=mq2('Quelle');
  const tQa=mr2('Quatre'), tQb=mr2('quatre',2), tHu=mr2('huit'), LB2=lettreT('05b-reponse','B'), tSe=mr2('moitié'), LC2=lettreT('05b-reponse','C'), tAj=mr2('ajoute'), tTrop=mr2('trop');
  const tA1=mA('Je'), tA2=mA('Je',2), tA3=mA('Et');
  const GL={x:40,y:130,s:60,cols:16,rows:7}, AL=520; /* le plan des leçons ; l'axe x = 520 */
  const GQ={x:-72,y:160,s:40,cols:14,rows:6}, AQ=208; /* le plan des questions (x < 512) ; l'axe x = 208 */
  const nL=(i,j)=>[GL.x+i*GL.s,GL.y+(GL.rows-j)*GL.s], nQ=(i,j)=>[GQ.x+i*GQ.s,GQ.y+(GQ.rows-j)*GQ.s];
  const [xa,ya]=nL(6,4), [xj]=nL(10,4); /* l'arbuste à 2 carreaux à gauche, et son jumeau */
  const HG=[[2,1],[2,3],[4,3],[4,5],[6,5]].map(([i,j])=>nL(i,j)), HD=HG.map(([x,y])=>[2*AL-x,y]); /* la haie en escalier et ses coins symétriques */
  const [xs,ys]=nQ(4,2); /* la statue de cerf, à 3 carreaux à gauche */
  const bH=nQ(0,5)[1], bB=nQ(0,2)[1]; /* le bassin : du haut au bas, 3 carreaux */
  const axeL=(c,T,t)=>axeRSA(c,AL,GL.y-6,AL,GL.y+GL.rows*GL.s+6,{u:rampeAs89P(T,t,.6),coul:'#2b8a3e',lw:8});
  const axeQ=c=>axeRSA(c,AQ,GQ.y-4,AQ,GQ.y+GQ.rows*GQ.s+4,{coul:'#2b8a3e',lw:6});
  /* le plan des questions vu en GRAND : échelle k autour de l'axe (posé à l'écran en cx), haut du plan à Y0 ; f dessine en coordonnées du plan de base (tout suit la même échelle) */
  const vueQ=(c,k,Y0,f,cx=AQ)=>{ c.save(); c.translate(cx,Y0); c.scale(k,k); c.translate(-AQ,-GQ.y); f(); c.restore(); };
  /* le quadrillage, coupé à n carreaux de chaque côté de l'axe pour tenir dans la zone des questions (n = 5 à l'échelle 1,42, 6 à 1,15, 7 à l'échelle 1) */
  const planQ=(c,k)=>{ const n=Math.min(7,Math.floor(285/(GQ.s*k)+1e-6)), h=n*GQ.s+5; c.save(); c.beginPath(); c.rect(AQ-h,GQ.y-60,2*h,GQ.rows*GQ.s+120); c.clip(); planAs89P(c,GQ); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'compléter une figure symétrique',520,62,56,ORANGE); apprisAs89P(c,T,1,-30,200,['je compte les carreaux jusqu’à l’axe'],tA1,{taille:60,coul:'#74c0fc'});
      apprisAs89P(c,T,2,-30,350,['je compte pareil de l’autre côté,','à la même hauteur'],tA2,{taille:60});
      apprisAs89P(c,T,3,-30,580,['je relie les points dans l’ordre'],tA3,{taille:60,coul:'#ffd43b'}); }
    else if(T>=r2){ /* l'autre moitié se déplie : 4 + 4 = 8 */
      const kq=douxAs89P(rampeAs89P(T,r2,.7)), k=1.42-.27*kq, Y0=235-60*kq; /* le grand plan de la question rétrécit un peu pour laisser la place aux pièges */
      vueQ(c,k,Y0,()=>{ planQ(c,k); bassinAs89P(c,AQ,bH,bB,160); bassinAs89P(c,AQ,bH,bB,160,{cote:'d',u:douxAs89P(rampeAs89P(T,tQb-.2,.9))}); axeQ(c);
        coteAs89P(c,AQ-160,AQ,bH-26,'4',{u:rampeAs89P(T,tQa,.3),coul:'#c2255c'}); coteAs89P(c,AQ,AQ+160,bH-26,'4',{u:rampeAs89P(T,tQb+.4,.3),coul:'#1c7ed6'});
        if(T>=tHu) marqueFA(c,AQ+200,bB-20,true,{s:52,u:rampeAs89P(T,tHu,.4)}); },215);
      ligneTA(c,T,AQ,70,[['4',tQa,'#c2255c'],['+',tQb],['4',tQb,'#1c7ed6'],['=',tHu],['8',tHu,OK]],84,{maxW:500});
      piegeTA(c,T,'B',-29,520,['une seule','moitié'],LB2,tSe-.2,tSe+.2,{taille:48}); piegeTA(c,T,'C',-29,635,[`4 + 4 + 4${NBSP}:`,'moitié de trop'],LC2,tAj,tTrop,{taille:48}); }
    else if(T>=q2){ /* la moitié du bassin contre l'allée */
      vueQ(c,1.42,235,()=>{ planQ(c,1.42); if(T>=tMo) bassinAs89P(c,AQ,bH,bB,160); axeQ(c); if(T>=tQ4) coteAs89P(c,AQ-160,AQ,bH-26,'4 carreaux',{u:rampeAs89P(T,tQ4,.3),coul:'#c2255c'}); },215);
      if(T<tQu) et(c,T,q2+.3,'la moitié d’un bassin',205,62,50,BLEU); else et(c,T,tQu,`le bassin entier${NBSP}: ?`,205,62,50,ORANGE); }
    else if(T>=r1){ /* 1, 2, 3 de chaque côté : à 3 carreaux, à droite */
      const kq=douxAs89P(rampeAs89P(T,r1,.7)), k=1.42-.42*kq, Y0=250-90*kq; /* le grand plan de la question revient à l'échelle 1 : place pour les 6 carreaux du piège B et pour les pièges */
      vueQ(c,k,Y0,()=>{ planQ(c,k); axeQ(c); statueAs89P(c,xs,ys,1,1);
        sautsAs89P(c,xs,ys,GQ.s,3,3*rampeAs89P(T,tMd,1.1),{dir:1,bas:true,taille:28}); sautsAs89P(c,AQ,ys,GQ.s,3,3*rampeAs89P(T,tAc,1.2),{dir:1,bas:true,coul:'#1c7ed6',taille:28});
        if(T>=tDr1){ statueAs89P(c,2*AQ-xs,ys,1,-1,{z:zoom(T,tDr1,.4)}); marqueFA(c,2*AQ-xs,455,true,{s:56,u:rampeAs89P(T,tDr1+.3,.4)}); }
        if(T>=LB1){ statueAs89P(c,AQ+6*GQ.s,ys,1,-1,{fantome:true}); marqueFA(c,AQ+6*GQ.s,455,false,{s:44,u:rampeAs89P(T,tFo,.4)}); } },215-7*kq);
      if(T>=tTr1) et(c,T,tTr1,`3 carreaux, à droite`,205,62,48,'#2b8a3e');
      piegeTA(c,T,'A',-29,535,['reste du','même côté'],LA1,tRe1,tCo1,{taille:48}); piegeTA(c,T,'B',-29,658,['deux fois','trop loin'],LB1,tFo,tLo,{taille:48}); }
    else if(T>=q1){ /* la statue de cerf à 3 carreaux à gauche */
      vueQ(c,1.42,250,()=>{ planQ(c,1.42); axeQ(c); if(T>=tSt) statueAs89P(c,xs,ys,1,1,{z:zoom(T,tSt,.4)}); if(T>=tTr) coteAs89P(c,xs,AQ,ys+30,'3 carreaux',{u:rampeAs89P(T,tTr,.3),haut:false,taille:32}); },215);
      if(T<tOu) et(c,T,tSt,'une statue de cerf',205,62,50,BLEU); else et(c,T,tOu,`la statue jumelle${NBSP}: ?`,205,62,48,ORANGE); }
    else if(T>=l3){ /* la haie en escalier : chaque coin, puis on relie */
      planAs89P(c,GL); axeL(c,T,-1); haieAs89P(c,HG,rampeAs89P(T,tHaie-.3,1)); if(T>=tRe) haieAs89P(c,HD,douxAs89P(rampeAs89P(T,tRe,1.3)));
      HG.forEach(([x,y],i)=>{ if(T>=tHaie+.6) coinAs89P(c,x,y,i+1,{cote:[-30,-30]}); const t=tSy3+i*.55; if(T>=t) coinAs89P(c,HD[i][0],HD[i][1],i+1,{coul:'#1c7ed6',z:zoom(T,t,.3),cote:[30,-30]}); });
      if(T<tEns) et(c,T,tSy3,'le symétrique de chaque coin',520,62,54,BLEU); else et(c,T,tRe,'je relie dans le même ordre',520,62,54,VERT); }
    else if(T>=l2){ /* je compte 1, 2 jusqu'à l'axe, puis 1, 2 de l'autre côté */
      planAs89P(c,GL); axeL(c,T,-1); arbusteAs89P(c,xa,ya,24);
      sautsAs89P(c,xa,ya,GL.s,2,T<c2?rampeAs89P(T,c1-.25,.5):1+rampeAs89P(T,c2-.25,.5),{dir:1,taille:36});
      if(T>=d1) sautsAs89P(c,AL,ya,GL.s,2,T<d2?rampeAs89P(T,d1-.25,.5):1+rampeAs89P(T,d2-.25,.5),{dir:1,coul:'#1c7ed6',taille:36});
      if(T>=tJu) arbusteAs89P(c,xj,ya,24,zoom(T,tJu,.4));
      if(T>=tHa){ c.save(); c.strokeStyle='#c2255c'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(xa-80,ya); c.lineTo(xj+80,ya); c.stroke(); c.restore(); et(c,T,tHa,'à la même hauteur',520,670,52,ROSE); }
      if(T<tAu) et(c,T,l2+.2,'jusqu’à l’axe',520,62,58,ORANGE); else if(T<tJu) et(c,T,tAu,'pareil de l’autre côté',520,62,58,BLEU); else et(c,T,tJu,'son jumeau',520,62,62,'#2b8a3e'); }
    else if(T>=l1){ /* le plan quadrillé, l'allée = l'axe, l'arbuste à 2 carreaux */
      planAs89P(c,GL,{allee:rampeAs89P(T,tAl,.4)}); if(T>=tAx) axeRSA(c,AL,GL.y-6,AL,GL.y+GL.rows*GL.s+6,{u:rampeAs89P(T,tAx,.6),coul:'#2b8a3e',lw:8,lueur:T<tAx+1.4?1:0});
      if(T<tAx) et(c,T,tPla,'le plan du jardin',520,62,58,BLEU); else et(c,T,tAx,`l’allée${NBSP}: l’axe de symétrie`,520,62,56,VERT);
      if(T>=tAr) arbusteAs89P(c,xa,ya,24,zoom(T,tAr,.4)); if(T>=tDe) coteAs89P(c,xa,AL,ya+46,'2 carreaux',{u:rampeAs89P(T,tDe,.3),haut:false,taille:40}); }
    else { /* l'accroche : le jardin du château */
      jardinAs89P(c,T); bouleAs89P(c,380,580,80); bouleAs89P(c,660,580,80); ninaAs89P(c,150,770,.9,T); faisanAs89P(c,840,650,1,T);
      et(c,T,finTitre+.08,'Nina',150,62,58,BLEU); if(T<tSy) et(c,T,tJa,'jardinière',170,160,50,VERT);
      else { et(c,T,tSy,'symétrique',520,62,58,ROSE); if(T>=tGa) et(c,T,tGa,'à gauche',200,210,50,ORANGE); if(T>=tDr) et(c,T,tDr,'à droite',860,210,50,ORANGE); } }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Où placer la',tOu,mq1('placer'),mq1('la')),ph(`statue jumelle${NBSP}?`,mq1('statue',2),mq1('jumelle'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['3 à gauche','trois',2],['6 à droite','six'],['3 à droite','trois',3]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('À 3 carreaux, à droite',mr1('à'),tTr1,mr1('carreaux'),mr1('à',2),tDr1)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Quelle sera la largeur',tQu,mq2('sera'),mq2('la',2),mq2('largeur')),ph(`du bassin entier${NBSP}?`,mq2('du'),mq2('bassin',2),mq2('entier'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['8 carreaux','huit'],['4 carreaux','quatre',2],['12 carreaux','douze']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('8 carreaux',tHu,mr2('carreaux',2))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+8,'Le jardin<br>symétrique');
  return { clips,FIN,titre:"Le jardin de la jardinière du château",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
