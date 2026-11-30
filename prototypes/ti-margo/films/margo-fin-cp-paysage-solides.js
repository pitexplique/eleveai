/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 15 : « Le coffre à jouets » (micro cp_solide_reconnaitre), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-solides-paysage.json.
   Le coffre : un ballon (boule), un dé (cube), une boîte (pavé), un cornet (cône), une boîte de conserve (cylindre).
   Questions : le ballon de foot → A (une boule) ; la boîte de mouchoirs → C (un pavé). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* ---- Les solides du paquet « figures et données » (fin du CP, suffixe Fg : recopiés d'un film à l'autre) ---- */
/* Un pavé (ou un cube si L = H = P) en vraie perspective : (x, y) = le centre ; L, H, P = largeur, hauteur, profondeur (px) ;
   ry, rx = la rotation (ry < 0 : on voit la face de droite ; rx > 0 : le dessus) ; coul = la couleur ; faces : 0 devant, 1 derrière,
   2 droite, 3 gauche, 4 dessus, 5 dessous ; lueurs[k] (0 → 1) éclaire une face ; deco(c,k) dessine dans le carré unité de la face k. */
function paveFgE(c,x,y,L,H,P,{ry=-.62,rx=.38,coul='#fcc419',bord='#5c3d0a',lueurs=[],deco=null,z=1,lw=5}={}){ if(z<=0) return; const k=Math.min(1.15,z); L*=k; H*=k; P*=k;
  const cy=Math.cos(ry), sy=Math.sin(ry), cx=Math.cos(rx), sx=Math.sin(rx);
  const pr=([a,b,d])=>{ const x1=a*cy+d*sy, z1=-a*sy+d*cy; return [x+x1, y-(b*cx-z1*sx), b*sx+z1*cx]; };
  const l=L/2, h=H/2, p=P/2;
  /* chaque face : un coin, deux arêtes (u vers la droite, v vers le bas de la face vue de face), la normale */
  const F=[[[-l,h,p],[L,0,0],[0,-H,0],[0,0,1]],[[l,h,-p],[-L,0,0],[0,-H,0],[0,0,-1]],[[l,h,p],[0,0,-P],[0,-H,0],[1,0,0]],
    [[-l,h,-p],[0,0,P],[0,-H,0],[-1,0,0]],[[-l,h,-p],[L,0,0],[0,0,P],[0,1,0]],[[-l,-h,p],[L,0,0],[0,0,-P],[0,-1,0]]];
  const base=c.fillStyle;
  F.forEach(([o,u,v,n],kf)=>{ const nz=pr(n)[2]-pr([0,0,0])[2]; if(nz<=.02) return;
    const O=pr(o), U=pr([o[0]+u[0],o[1]+u[1],o[2]+u[2]]), V=pr([o[0]+v[0],o[1]+v[1],o[2]+v[2]]), W=[U[0]+V[0]-O[0],U[1]+V[1]-O[1]];
    const nl=[pr(n)[0]-x,pr(n)[1]-y]; const lum=.72+.28*(-nl[0]*.45-nl[1]*.75+nz*.5);
    c.save(); c.beginPath(); c.moveTo(O[0],O[1]); c.lineTo(U[0],U[1]); c.lineTo(W[0],W[1]); c.lineTo(V[0],V[1]); c.closePath();
    c.fillStyle=coul; c.fill(); c.fillStyle=lum<1?`rgba(0,0,0,${(1-lum)*.75})`:`rgba(255,255,255,${(lum-1)*.6})`; c.fill();
    const lu=lueurs[kf]||0; if(lu>0){ c.fillStyle=`rgba(255,236,120,${.55*lu})`; c.fill(); }
    if(deco){ c.save(); c.clip(); c.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],O[0],O[1]); deco(c,kf); c.restore(); }
    c.strokeStyle=lu>0?'#ffd43b':bord; c.lineWidth=lu>0?lw+3:lw; c.lineJoin='round'; c.stroke(); c.restore(); });
  c.fillStyle=base; }
/* Les points d'un dé dans le carré unité (face k : 1 devant, 6 derrière, 3 droite, 4 gauche, 2 dessus, 5 dessous) */
const DE_FG=[1,6,3,4,2,5];
function pointsDeFg(c,kf,coul='#c92a2a'){ const n=DE_FG[kf], P={1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],
  5:[[.26,.26],[.74,.26],[.5,.5],[.26,.74],[.74,.74]],6:[[.28,.22],[.72,.22],[.28,.5],[.72,.5],[.28,.78],[.72,.78]]}[n];
  c.fillStyle=coul; P.forEach(([a,b])=>{ c.beginPath(); c.arc(a,b,.095,0,7); c.fill(); }); }
/* Un dé : un cube blanc à points rouges */
function deFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s,s,s,{coul:'#fffdf7',bord:'#495057',deco:(c,k)=>pointsDeFg(c,k),...o}); }
/* Une boule (ballon de plage) qui roule : (x, y) = le centre ; r ; a = l'angle de rotation */
function bouleFgE(c,x,y,r,{a=0,z=1,lueur=0,cols=['#e03131','#fff','#1c7ed6','#fff','#fcc419','#fff']}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip();
  cols.forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r+2,a+i*Math.PI/3,a+(i+1)*Math.PI/3); c.closePath(); c.fill(); });
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore();
  c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r*.13,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); }
/* Un ballon de foot qui roule (a = l'angle) */
function footFgE(c,x,y,r,{a=0,z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.save(); c.translate(x,y); c.rotate(a); ballonFootE(c,0,0,r); c.restore();
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip(); const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'rgba(255,255,255,.4)'); g.addColorStop(.55,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); c.restore(); }
/* Une orange (une boule) */
function orangeFgE(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#ffc078'); g.addColorStop(.6,'#fd7e14'); g.addColorStop(1,'#d9480f');
  c.fillStyle=g; c.strokeStyle='#a33c06'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(160,60,6,.35)'; for(let k=0;k<14;k++){ const t=k*2.4, d=r*(.25+.6*((k*37)%10)/10); c.beginPath(); c.arc(x+Math.cos(t)*d,y+Math.sin(t)*d,2.6,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+r*.18,y-r*.98,r*.22,r*.1,-.5,0,7); c.fill();
  c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(x,y-r*.92,r*.07,0,7); c.fill(); }
/* Un cône : (x, y) = le centre du disque de base ; r ; h > 0 : la pointe en haut, h < 0 : en bas (le cornet) ; gaufre : le motif du cornet */
function coneFgE(c,x,y,r,h,{coul='#e9a23b',bord='#7a4a12',gaufre=false,z=1,lueur=0,lueurPointe=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.32, yP=y-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x,y-h/2,r*1.35,Math.abs(h)*.75,0,0,7); c.fill(); }
  const contour=()=>{ c.beginPath(); c.moveTo(x-r,y); c.lineTo(x,yP); c.lineTo(x+r,y); h>0?c.ellipse(x,y,r,e,0,0,Math.PI):c.ellipse(x,y,r,e,0,0,Math.PI,true); c.closePath(); };
  c.save(); contour();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.25)'); g.addColorStop(.35,'rgba(255,255,255,.18)'); g.addColorStop(1,'rgba(0,0,0,.3)');
  c.fillStyle=coul; c.fill(); c.fillStyle=g; c.fill();
  if(gaufre){ c.save(); c.clip(); c.strokeStyle='rgba(122,74,18,.6)'; c.lineWidth=3; for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(x+i*r*.3-r,y-h*1.2); c.lineTo(x+i*r*.3+r,y+h*.2); c.stroke(); c.beginPath(); c.moveTo(x+i*r*.3+r,y-h*1.2); c.lineTo(x+i*r*.3-r,y+h*.2); c.stroke(); } c.restore(); }
  contour(); c.strokeStyle=bord; c.lineWidth=5; c.lineJoin='round'; c.stroke(); c.restore();
  if(h<0){ c.fillStyle='#f3c27a'; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,r,e,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(122,74,18,.25)'; c.beginPath(); c.ellipse(x,y+e*.15,r*.8,e*.7,0,0,7); c.fill(); }
  else { c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,r,e,0,0,Math.PI); c.stroke(); }
  if(lueurPointe>0){ const g=c.createRadialGradient(x,yP,0,x,yP,46); g.addColorStop(0,`rgba(255,236,120,${.95*lueurPointe})`); g.addColorStop(1,'rgba(255,236,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,yP,46,0,7); c.fill(); } }
/* Un cylindre debout (la boîte de conserve) : (x, yBas) ; r ; h */
function cylindreFgE(c,x,yBas,r,h,{coul='#adb5bd',etiq='#e03131',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; h*=k; const e=r*.3, yH=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x,yBas-h/2,r*1.4,h*.75,0,0,7); c.fill(); }
  c.beginPath(); c.moveTo(x-r,yH); c.lineTo(x-r,yBas); c.ellipse(x,yBas,r,e,0,Math.PI,0,true); c.lineTo(x+r,yH); c.closePath();
  const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'rgba(0,0,0,.3)'); g.addColorStop(.35,'rgba(255,255,255,.3)'); g.addColorStop(1,'rgba(0,0,0,.35)');
  c.fillStyle=coul; c.fill(); c.save(); c.clip(); c.fillStyle=etiq; c.fillRect(x-r,yH+h*.22,2*r,h*.56); c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,yH+h*.5,r*.42,h*.14,0,0,7); c.fill(); c.restore();
  c.fillStyle=g; c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,yH,r,e,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(x,yH,r*.82,e*.8,0,0,7); c.stroke(); }
/* Un cylindre couché qui roule vers la droite : (x, y) = le centre du disque de devant ; r ; L = la longueur (vers le fond) ; a = l'angle */
function cylindreCoucheFgE(c,x,y,r,L,{a=0,coul='#adb5bd',etiq='#e03131',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; L*=k;
  const dx=L*.55, dy=-L*.42, n=Math.hypot(dx,dy), px=-dy/n*r, py=dx/n*r;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.38*lueur})`; c.beginPath(); c.ellipse(x+dx/2,y+dy/2,r+L*.5,r*1.3,Math.atan2(dy,dx),0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+px,y+py); c.lineTo(x+dx+px,y+dy+py); c.lineTo(x+dx-px,y+dy-py); c.lineTo(x-px,y-py); c.closePath(); c.fillStyle=etiq; c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r*.8,0,7); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.1,0,7); c.fill(); }
/* Une brique de lait (un pavé debout) */
function briqueLaitFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s*.62,s,s*.62,{coul:'#f8f9fa',bord:'#495057',
  deco:(c,k)=>{ if(k===4){ c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(.7,.5,.16,.16,0,0,7); c.fill(); return; } if(k===5) return;
    c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(0,.58); for(let i=0;i<=8;i++) c.quadraticCurveTo(i/8-.0625,.5+(i%2?.08:-.04),i/8,.58); c.lineTo(1,1); c.lineTo(0,1); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const [a,b,r] of [[.3,.22,.09],[.68,.34,.07]]){ c.beginPath(); c.ellipse(a,b,r,r*.8,.4,0,7); c.fill(); } },...o}); }
/* Une boîte de mouchoirs (un pavé long) avec son mouchoir qui dépasse */
function mouchoirsFgE(c,x,y,s,o={}){ paveFgE(c,x,y,s*2.1,s*.8,s,{coul:'#74c0fc',bord:'#1864ab',
  deco:(c,k)=>{ if(k===4){ c.fillStyle='#1864ab'; c.beginPath(); c.ellipse(.5,.5,.3,.14,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(.5,.5,.2,.09,0,0,7); c.fill(); }
    else if(k<4){ c.fillStyle='rgba(255,255,255,.55)'; for(const [a,b] of [[.2,.3],[.5,.65],[.8,.35]]){ c.beginPath(); c.arc(a,b,.08,0,7); c.fill(); } } },...o}); }
/* Le coffre à jouets en bois, ouvert : (x, yBas) ; w */
function coffreJouetsFgE(c,x,yBas,w,{devant=true}={}){ const h=w*.45, x0=x-w/2;
  if(!devant){ c.fillStyle='#6b4a2b'; c.beginPath(); c.moveTo(x0+w*.06,yBas-h); c.lineTo(x0+w*.94,yBas-h); c.lineTo(x0+w*.98,yBas-h-w*.08); c.lineTo(x0+w*.02,yBas-h-w*.08); c.closePath(); c.fill(); return; }
  c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,yBas-h,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='rgba(107,58,16,.5)'; c.lineWidth=4; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x0+8,yBas-h+h*k/3); c.lineTo(x0+w-8,yBas-h+h*k/3); c.stroke(); }
  [['#ff6b6b',.2],['#ffd43b',.5],['#51cf66',.8]].forEach(([col,u])=>{ c.fillStyle=col; c.beginPath(); c.arc(x0+w*u,yBas-h/2,h*.18,0,7); c.fill(); }); }
/* Un mot écrit sur un bandeau, qui paraît en grandissant */
function motFgE(c,txt,x,y,taille,T,t0,coul=CRAIE.jaune){ if(T<t0) return; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.9;
  bandeauE(c,x,y,w,taille*1.45,entreE(T,t0-.15,t0+.15)); ecrire(c,txt,x,y,taille*zoom(T,t0,.4),coul); }
/* Une lettre de choix posée sur un dessin (rond blanc, lettre verte) */
function lettreFgE(c,L,x,y,z=1,ok=0){ if(z<=0) return; const r=34*Math.min(1.15,z); c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
const lisseFg=u=>u<=0?0:u>=1?1:u*u*(3-2*u);

FILMS['solides']=function(outils){
  const DUR={'00-accroche':6.585,'01-boule':5.26,'02-cube-pave':8.44,'03-cone-cylindre':7.7,'04-question':12.995,'04b-reponse':6.115,'05-question':13.19,'05b-reponse':6.745,'06-appris':10.295,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-boule':1,'02-cube-pave':1,'03-cone-cylindre':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,bo,cp,cc,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tSolides=m0('solides'), tSort=m0('sort');
  const mb=(w,n=1)=>mot('01-boule',w,n), tBoule=mb('boule');
  const mp=(w,n=1)=>mot('02-cube-pave',w,n), tCube=mp('cube'), tFaces=mp('faces'), tBoite=mp('boîte'), tPave=mp('pavé'), tLongue=mp('longue');
  const mk=(w,n=1)=>mot('03-cone-cylindre',w,n), tPointe=mk('pointe'), tCone=mk('cône'), tConserve=mk('boîte'), tRoule3=mk('roule'), tCyl=mk('cylindre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuel1=mq1('quel'), tA1q=mq1('A'), tB1q=mq1('B'), tC1q=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tRoule1=mr1('roule'), tCest1=mr1("C'est"), tUne1=mr1('une'), tBoule1=mr1('boule');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuel2=mq2('quel'), tA2q=mq2('A'), tB2q=mq2('B'), tC2q=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tFaces2=mr2('faces'), tCest2=mr2("C'est"), tUn2=mr2('un'), tPave2=mr2('pavé');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLaA=mA('La'), tCubeA=mA('cube'), tPaveA=mA('pavé'), tConeA=mA('cône'), tCylA=mA('cylindre');
  const finTitre=tDans-.08;

  /* les cinq jouets : [dessin, place dans le coffre, place en rang au-dessus] */
  const JOUETS=[[(c,x,y,s)=>bouleFgE(c,x,y,62*s,{a:x*.02}),[300,420],[130,250]],[(c,x,y,s)=>deFgE(c,x,y,105*s),[410,440],[320,260]],
    [(c,x,y,s)=>paveFgE(c,x,y,170*s,80*s,80*s,{coul:'#ff8787',bord:'#c92a2a'}),[540,445],[528,270]],
    [(c,x,y,s)=>coneFgE(c,x,y-70*s,52*s,-140*s,{gaufre:true}),[660,450],[740,300]],[(c,x,y,s)=>cylindreFgE(c,x,y+70*s,55*s,140*s),[770,440],[930,260]]];
  function fleche2(c,x0,x1,y){ c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x0+20,y); c.lineTo(x1-20,y); c.stroke();
    for(const [x,s] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+s*34,y-20); c.lineTo(x+s*34,y+20); c.closePath(); c.fill(); } }
  /* les trois petits choix dessinés, sous la question (x < 480) */
  function choix3(c,T,t3,dess,bon){ dess.forEach((d,k)=>{ if(T<t3[k]) return; const x=[80,235,392][k], z=zoom(T,t3[k],.5); d(c,x,590,z,bon===k); lettreFgE(c,'ABC'[k],x,455,z*1.1,bon===k); }); }
  const pBoule=(c,x,y,z,ok)=>bouleFgE(c,x,y,74,{z,lueur:ok?.7:0}), pCube=(c,x,y,z,ok)=>paveFgE(c,x,y,118,118,118,{coul:'#fcc419',z,lueurs:ok?[.7,0,.7,0,.7]:[]}),
    pPave=(c,x,y,z,ok)=>paveFgE(c,x,y,160,76,76,{coul:'#ff8787',bord:'#c92a2a',z,lueurs:ok?[.7,0,.7,0,.7]:[]});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      const ligne=(t,y,ic,txt)=>{ if(T<t) return; ic(zoom(T,t,.4)); ecrire(c,txt,190,y,54*zoom(T,t,.3),CRAIE.blanc,'left'); };
      ligne(tLaA,100,z=>bouleFgE(c,95,100,50,{z,a:T}),'la boule roule partout');
      ligne(tCubeA,225,z=>paveFgE(c,95,225,78,78,78,{coul:'#fcc419',z}),'le cube');
      ligne(tPaveA,350,z=>paveFgE(c,95,350,130,56,56,{coul:'#ff8787',bord:'#c92a2a',z}),'le pavé, plus long');
      ligne(tConeA,475,z=>coneFgE(c,95,430,46,-100,{gaufre:true,z}),'le cône a une pointe');
      ligne(tCylA,600,z=>cylindreFgE(c,95,650,46,100,{z}),'le cylindre roule tout droit');
      tab.maj(); return; }
    if(T>=q2){ /* la boîte de mouchoirs */
      let ry=-.62+.1*Math.sin(T*.9), lu=[];
      if(T>=r2){ ry=-.62+Math.sin((T-r2)*1.1)*.5; if(T>=tFaces2&&T<tPave2+1.5) lu=[.7,0,.7,0,.7]; }
      mouchoirsFgE(c,245,250,170,{ry,lueurs:lu,z:zoom(T,q2+.3,.4)});
      if(T<r2){ if(T>=tQuel2) ecrire(c,'?',440,110,120*zoom(T,tQuel2,.5),CRAIE.jaune); }
      else { if(T>=tFaces2) if(T<tPave2) motFgE(c,'des faces rectangles',245,64,44,T,tFaces2,CRAIE.jaune);
        if(T>=tPave2) motFgE(c,'un pavé',245,64,58,T,tPave2,CRAIE.ok); }
      choix3(c,T,[tA2q,tB2q,tC2q],[pBoule,pCube,pPave],T>=r2&&T>=tC2?2:-1);
      tab.maj(); return; }
    if(T>=q1){ /* le ballon de foot */
      let x=240, a=0; if(T>=tRoule1){ const u=T-tRoule1; x=245+60*Math.sin(u*1.6); a=(x-245)/165; }
      footFgE(c,x,235,140,{a,z:zoom(T,q1+.3,.4)});
      if(T<r1){ if(T>=tQuel1) ecrire(c,'?',440,110,120*zoom(T,tQuel1,.5),CRAIE.jaune); }
      else if(T>=tBoule1) motFgE(c,'une boule',245,64,56,T,tBoule1,CRAIE.ok);
      choix3(c,T,[tA1q,tB1q,tC1q],[pBoule,pCube,pPave],T>=r1&&T>=tA1?0:-1);
      tab.maj(); return; }
    if(T>=cc){ /* le cornet (cône) et la boîte de conserve (cylindre) */
      coneFgE(c,290,260,105,-290,{gaufre:true,z:zoom(T,cc+.2,.4),lueurPointe:T>=tPointe&&T<tCone+1?1:0});
      if(T>=tCone) motFgE(c,'cône',290,640,64,T,tCone,CRAIE.ok);
      if(T>=tConserve){ if(T<tRoule3) cylindreFgE(c,760,520,105,250,{z:zoom(T,tConserve,.4)});
        else { const u=lisseFg((T-tRoule3)/1.6), x=640+230*u; cylindreCoucheFgE(c,x,450,100,170,{a:(x-640)/100,z:zoom(T,tRoule3,.3)}); } }
      if(T>=tCyl) motFgE(c,'cylindre',770,640,64,T,tCyl,CRAIE.ok);
      tab.maj(); return; }
    if(T>=cp){ /* le dé (cube) et la boîte (pavé) */
      const lu=T>=tFaces&&T<tBoite-.3?[.7,0,.7,0,.7]:[];
      deFgE(c,270,330,220,{ry:-.62+.15*Math.sin(T*.8),lueurs:lu,z:zoom(T,cp+.2,.4)});
      if(T>=tCube) motFgE(c,'cube',270,620,64,T,tCube,CRAIE.ok);
      if(T>=tBoite) paveFgE(c,740,350,330,150,150,{coul:'#ff8787',bord:'#c92a2a',z:zoom(T,tBoite,.4),lueurs:T>=tLongue&&T<tLongue+1?[.6,0,0,0,.6]:[]});
      if(T>=tLongue) fleche2(c,560,880,170);
      if(T>=tPave) motFgE(c,'pavé',740,620,64,T,tPave,CRAIE.ok);
      tab.maj(); return; }
    if(T>=bo){ /* le ballon roule partout */
      const u=T-bo, x=528+330*Math.sin(u*.9), y=380-60*Math.abs(Math.sin(u*1.7));
      c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x,505,100,16,0,0,7); c.fill();
      bouleFgE(c,x,y,115,{a:(x-528)/115});
      if(T>=tBoule) motFgE(c,'boule',528,630,70,T,tBoule,CRAIE.ok);
      tab.maj(); return; }
    /* le coffre à jouets */
    const uS=T>=tSort?lisseFg((T-tSort)/.9):0;
    coffreJouetsFgE(c,528,660,560,{devant:false});
    JOUETS.forEach(([d,p0,p1],k)=>{ const v=lisseFg(uS*1.6-k*.15), x=p0[0]+(p1[0]-p0[0])*v, y=p0[1]+(p1[1]-p0[1])*v-90*Math.sin(Math.PI*v);
      if(T>=tSolides&&T<tSolides+1.6&&v===0) lueurE(c,x,y,80,70,.8);
      d(c,x,y,1+.3*v); });
    coffreJouetsFgE(c,528,660,560);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa("Le ballon de foot, c'est quel solide ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb("La boîte de mouchoirs, c'est quel solide ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['une boule',tqa('A'),tqa('boule')],['un cube',tqa('B'),tqa('cube')],['un pavé',tqa('C'),tqa('pavé')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE("C'est une boule !",[tCest1,tUne1,tBoule1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['une boule',tqb('A'),tqb('boule')],['un cube',tqb('B'),tqb('cube')],['un pavé',tqb('C'),tqb('pavé')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE("C'est un pavé !",[tCest2,tUn2,tPave2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-boule')-.4,'Cube, pavé<br>ou boule ?');
  return { clips,FIN,titre:'Le coffre à jouets',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,bo,cp,cc,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
