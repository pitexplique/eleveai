/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — PAYSAGE 70 : « Le parcours de l'éducatrice de chiens » (micro perimetre_comprendre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-perimetre-paysage.json.
   Noémie, éducatrice de chiens, et son chien de berger noir et blanc. Le tour du terrain = le périmètre ; 12 + 7 + 12 + 7 = 38 m ; le dedans = la surface.
   Q1 : pour quel travail faut-il le périmètre ? → B (la clôture). Q2 : enclos 9 m, 4 m, 6 m, 5 m → A (24 m).
   Questions et réponses à x < 512. Ceinture blanche. Enclos des chiots = trapèze à l'échelle (9, 4, 6, 5 : côté de 5 = 3-4-5). Dessins propres à l'épisode (suffixe Sd70P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd70P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd70P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Le CHIEN DE BERGER noir et blanc, de profil : (x, yBas) les pattes, w (largeur ≈ 1,95 w, hauteur ≈ 1,36 w) ; sens = 1 regarde à droite ;
   course = la phase des pattes (0 : debout) ; saut = 1 pattes tendues (en l'air) */
function chienSd70P(c,x,yBas,w,{sens=1,z=1,course=null,saut=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*w/100; c.scale(sens*k,k); c.lineJoin='round'; c.lineCap='round'; const N='#1b1f24', W='#f8f9fa', p=course??0, a=course==null?0:.45*Math.sin(p);
  const patte=(lx,ang,coul)=>{ c.save(); c.translate(lx,-40); c.rotate(ang); c.strokeStyle=coul; c.lineWidth=11; c.beginPath(); c.moveTo(0,0); c.lineTo(0,28); c.stroke(); c.strokeStyle=W; c.beginPath(); c.moveTo(0,28); c.lineTo(0,38); c.stroke(); c.restore(); };
  const ar=saut?.8:0, av=saut?-.8:0;
  patte(-26,ar-a,'#343a40'); patte(46,av+a,'#343a40');
  c.strokeStyle=N; c.lineWidth=13; c.beginPath(); c.moveTo(-48,-62); c.quadraticCurveTo(-80,-58,-90,-80+6*Math.sin(p*1.3)); c.stroke(); c.strokeStyle=W; c.beginPath(); c.moveTo(-88,-74+6*Math.sin(p*1.3)); c.lineTo(-91,-84+6*Math.sin(p*1.3)); c.stroke();
  c.fillStyle=N; c.beginPath(); c.ellipse(0,-60,54,22,0,0,7); c.fill();
  c.fillStyle=W; c.beginPath(); c.ellipse(14,-45,30,9,0,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.ellipse(48,-80,16,21,.45,0,7); c.fill();
  c.fillStyle=W; c.beginPath(); c.ellipse(56,-62,14,21,-.2,0,7); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(42,-92); c.lineTo(60,-76); c.stroke();
  patte(-38,ar+a,N); patte(34,av-a,N);
  c.fillStyle=N; c.beginPath(); c.arc(64,-98,19,0,7); c.fill();
  c.beginPath(); c.moveTo(50,-108); c.lineTo(46,-134); c.lineTo(62,-114); c.closePath(); c.fill(); c.beginPath(); c.moveTo(62,-114); c.lineTo(70,-136); c.lineTo(76,-108); c.closePath(); c.fill();
  c.fillStyle=W; c.beginPath(); c.ellipse(82,-90,15,9,0,0,7); c.fill(); c.beginPath(); c.ellipse(68,-106,4.5,12,.25,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.arc(96,-92,4.5,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(76,-102,3.6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(77,-103,1.2,0,7); c.fill();
  if(course!=null){ c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(86,-80,5,7,.2,0,7); c.fill(); }
  c.restore(); }
/* NOÉMIE, l'éducatrice : polo vert à patte blanche, sifflet rouge au cou, sacoche de friandises à la ceinture */
function noemieSd70P(c,x,yBas,s,{brasD=null,brasG=null}={}){ const o={haut:'#2f9e44',bas:'#495057',bottes:'#7a4a1e',peau:'#f1c27d',cheveux:'#b5651d',coupe:'long'}; if(brasD) o.brasD=brasD; if(brasG) o.brasG=brasG;
  persoSd70P(c,x,yBas,s,o); c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(-26,-318,9,0,7); c.fill(); for(const [dx,dy] of [[-12,-12],[0,-15],[12,-12]]){ c.beginPath(); c.arc(-26+dx,-318+dy,4.5,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.roundRect(38,-236,42,38,8); c.fill(); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,-428); c.quadraticCurveTo(-8,-368,10,-346); c.quadraticCurveTo(22,-372,18,-428); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.roundRect(4,-350,32,17,6); c.fill(); c.stroke(); c.beginPath(); c.arc(6,-341,10,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Une HAIE d'agility, de face : (x, yBas), w, h ; barre rayée rouge et blanc */
function haieSd70P(c,x,yBas,w,h){ c.save(); c.lineCap='round'; for(const sg of [-1,1]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(x+sg*w/2-6,yBas-h,12,h,4); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+sg*w/2-16,yBas-8,32,8,3); c.fill(); }
  const yb=yBas-h*.78; for(let i=0;i<6;i++){ c.strokeStyle=i%2?'#f8f9fa':'#e03131'; c.lineWidth=10; c.lineCap='butt'; c.beginPath(); c.moveTo(x-w/2+i*w/6,yb); c.lineTo(x-w/2+(i+1)*w/6,yb); c.stroke(); } c.restore(); }
/* Un TUNNEL d'agility, de profil : (x, yBas), w, h ; posé sur deux sacs de sable */
function tunnelSd70P(c,x,yBas,w,h,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,h/2); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; for(let a=x-w/2+h*.5;a<x+w/2-h*.3;a+=28){ c.beginPath(); c.moveTo(a,yBas-h+6); c.lineTo(a,yBas-6); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(x-w/2+h*.22,yBas-h/2,h*.2,h*.42,0,0,7); c.fill();
  c.fillStyle='#868e96'; for(const dx of [-.28,.28]){ c.beginPath(); c.ellipse(x+dx*w,yBas-4,26,10,0,0,7); c.fill(); } c.restore(); }
/* Le PRÉ d'entraînement : ciel, collines, herbe, barrière du fond */
function preSd70P(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,420); c.fillStyle='#ffe066'; c.beginPath(); c.arc(1060,70,44,0,7); c.fill();
  c.fillStyle='#fff'; for(const [a,b,r] of [[120,60,34],[520,90,28],[860,40,30]]){ const xx=a+((T*8)%60); c.beginPath(); c.ellipse(xx,b,r*1.8,r*.8,0,0,7); c.ellipse(xx+r,b-r*.4,r,r*.7,0,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(200,380,520,120,0,0,7); c.ellipse(900,390,480,110,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-140,330,1340,480); c.fillStyle='#51cf66'; for(let i=0;i<8;i++) c.fillRect(-140+i*180,330,90,480);
  c.strokeStyle='#a0522d'; c.lineWidth=7; c.beginPath(); c.moveTo(-140,316); c.lineTo(1200,316); c.moveTo(-140,296); c.lineTo(1200,296); c.stroke(); c.fillStyle='#8a4b2a'; for(let a=-120;a<1200;a+=90) c.fillRect(a,276,10,58);
  c.fillStyle='#fcc419'; for(let i=0;i<14;i++){ c.beginPath(); c.arc((i*97)%1200-80,600+(i*53)%170,4,0,7); c.fill(); } }
/* Le TERRAIN vu d'en haut (polygone pts) : herbe rayée, bord blanc */
function terrainSd70P(c,pts,{herbe='#40c057',raie='#37b24d',bord='#f8f9fa',lw=6}={}){ c.save(); c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fillStyle=herbe; c.fill(); c.save(); c.clip(); c.fillStyle=raie; for(let a=-200;a<1300;a+=70) c.fillRect(a,0,35,800); c.restore();
  c.strokeStyle=bord; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); c.restore(); }
/* la position à la distance d le long du tour (départ = pts[0]) ; et le trait du tour jusqu'à d */
function surTourSd70P(pts,d){ for(let i=0;i<pts.length;i++){ const a=pts[i],b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(d<=l||i===pts.length-1){ const u=Math.min(1,Math.max(0,d/l)); return {x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,dx:(b[0]-a[0])/l,dy:(b[1]-a[1])/l}; } d-=l; } }
function longTourSd70P(pts){ let L=0; pts.forEach((a,i)=>{ const b=pts[(i+1)%pts.length]; L+=Math.hypot(b[0]-a[0],b[1]-a[1]); }); return L; }
function traitSd70P(c,pts,d,coul,lw){ if(d<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); let r=d;
  for(let i=0;i<pts.length;i++){ const a=pts[i],b=pts[(i+1)%pts.length], l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(r>=l-.01){ if(i===pts.length-1) c.closePath(); else c.lineTo(b[0],b[1]); r-=l; } else { c.lineTo(a[0]+(b[0]-a[0])*r/l,a[1]+(b[1]-a[1])*r/l); break; } } c.stroke(); c.restore(); }
/* un CÔTÉ allumé de a à b */
function coteSd70P(c,a,b,coul,lw=12){ c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); c.restore(); }
/* Un PIQUET de clôture (vu d'en haut, en biais) : (x, y), r */
function piquetSd70P(c,x,y,r,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z); c.scale(k,k); c.fillStyle='#8a4b2a'; c.strokeStyle='#4a2511'; c.lineWidth=2; c.beginPath(); c.roundRect(-r*.55,-r*1.6,r*1.1,r*1.9,3); c.fill(); c.stroke(); c.fillStyle='#c0792f'; c.beginPath(); c.moveTo(-r*.55,-r*1.6); c.lineTo(0,-r*2.2); c.lineTo(r*.55,-r*1.6); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* LETTRE d'un choix dans un rond orange */
function lettreSd70P(c,T,l,x,y,t,r=30){ if(T<t) return; const R=r*Math.min(1.08,zoom(T,t,.4)); c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); ecrire(c,l,x,y+1,R*1.15,'#fff'); }
/* SEMER : un sachet de graines penché, des graines qui tombent sur la terre ; (x, y) le centre, w */
function semisSd70P(c,T,x,y,w,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k);
  c.fillStyle='#8a5a3c'; c.beginPath(); c.ellipse(0,w*.32,w*.5,w*.14,0,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle='#40c057'; c.lineWidth=4; c.lineCap='round';
  for(const dx of [-.28,0,.28]){ c.beginPath(); c.moveTo(dx*w,w*.24); c.lineTo(dx*w,w*.12); c.moveTo(dx*w,w*.16); c.quadraticCurveTo(dx*w-10,w*.08,dx*w-14,w*.12); c.moveTo(dx*w,w*.16); c.quadraticCurveTo(dx*w+10,w*.08,dx*w+14,w*.12); c.stroke(); }
  c.save(); c.translate(-w*.18,-w*.22); c.rotate(-.7); c.fillStyle='#e9c46a'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.16,-w*.22,w*.32,w*.42,6); c.fill(); c.stroke(); c.fillStyle='#40c057'; c.beginPath(); c.arc(0,0,w*.07,0,7); c.fill(); c.restore();
  c.fillStyle='#f1e3c8'; for(let i=0;i<5;i++){ const u=((T*.9+i*.2)%1); c.beginPath(); c.arc(-w*.02+i*6,-w*.12+u*w*.32,3.5,0,7); c.fill(); } c.restore(); }
/* Une CLÔTURE de face : (x, yBas), w, h, n piquets */
function clotureSd70P(c,x,yBas,w,h,z=1,n=4){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#a0522d'; c.strokeStyle='#4a2511'; c.lineWidth=2.5;
  for(const f of [.32,.72]){ c.beginPath(); c.roundRect(-w/2,-h*f-6,w,12,4); c.fill(); c.stroke(); }
  for(let i=0;i<n;i++){ const px=-w/2+8+i*(w-16)/(n-1); c.fillStyle='#c0792f'; c.beginPath(); c.moveTo(px-9,0); c.lineTo(px-9,-h+12); c.lineTo(px,-h); c.lineTo(px+9,-h+12); c.lineTo(px+9,0); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
/* La GAMELLE d'eau : (x, yBas), w */
function gamelleSd70P(c,x,yBas,w,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); const h=w*.34; c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.38,0); c.lineTo(-w*.38,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(0,-h,w/2,w*.1,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-h-w*.56); c.quadraticCurveTo(w*.14,-h-w*.32,0,-h-w*.24); c.quadraticCurveTo(-w*.14,-h-w*.32,0,-h-w*.56); c.fill(); c.stroke(); c.restore(); }

FILMS['perimetre']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.62, '01-tour':12.195, '02-calcul':10.675, '03-dedans':9.525, '04-question':16.605, '04b-reponse':13.95, '05-question':19.985, '05b-reponse':17.1, '06-appris':11.43, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['perimetre'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Noémie')-.08, tEd=m0('éducatrice'), tTe=m0('terrain');
  const aCo=m1('court'), aDe=m1('départ'), aLo=m1('longueur'), aPe=m1('périmètre'), aSu=m1('suit'), aJa=m1('jamais');
  const bRe=m2('rectangle'), bAj=m2('J\'ajoute'), bCo=m2('côtés'), b12=m2('douze'), bP1=m2('plus'), b7=m2('sept'), bP2=m2('plus',2), b12b=m2('douze',2), bP3=m2('plus',3), b7b=m2('sept',2), b38=m2('Trente-huit');
  const cAt=m3('Attention'), cDe=m3('dedans'), cSu=m3('surface'), cPe=m3('périmètre'), cLo=m3('longueur'), cMe=m3('mètres');
  const dPo=mq1('Pour'), dPe=mq1('périmètre'), QA=lettreT('04-question','A'), QB=lettreT('04-question','B'), QC=lettreT('04-question','C');
  const eLa=mr1('La'), eCl=mr1('clôture'), eTe=mr1('terrain'), ePe=mr1('périmètre'), eSe=mr1('semer'), eDe=mr1('dedans'), eSu=mr1('surface'), eGa=mr1('gamelle'), eMe=mr1('mesure'), eLi=mr1('litres');
  const fCo=mq2('côtés'), f9=mq2('neuf'), f4=mq2('quatre',2), f6=mq2('six'), f5=mq2('cinq'), fPe=mq2('périmètre');
  const R2=w=>lettreT('05b-reponse',w), gJe=mr2('Je'), gTo=mr2('tour'), g9=mr2('neuf'), gPl=mr2('plus'), g4=mr2('quatre'), g13=mr2('treize'), gPl2=mr2('Plus',2), g6=mr2('six'), g19=mr2('dix-neuf'), gPl3=mr2('Plus',3), g5=mr2('cinq'), g24=mr2('vingt-quatre'), gB=R2('B'), gMu=mr2('multiplie'), gCo=mr2('côtés'), gC=R2('C'), gOu=mr2('oublie'), gFi=mr2('fini');
  const hPe=mA('périmètre'), hAj=mA('J\'ajoute'), hLo=mA('longueur',2), hTo=mA('tour');
  const rep1=eLa-.12, rep2=gJe-.12;
  /* le grand terrain du tour (départ en bas à gauche), le terrain 12 m × 7 m, l'enclos 9-4-6-5 (u = 45, puis u = 27 dans la réponse) */
  const TOUR=[[170,450],[170,110],[870,110],[870,450]], LT=longTourSd70P(TOUR);
  const RE=[[140,130],[620,130],[620,410],[140,410]];
  const enclos=(x0,y0,u)=>[[x0,y0],[x0+9*u,y0],[x0+9*u,y0+4*u],[x0+3*u,y0+4*u]];
  const EQ=enclos(-40,125,45), ER=enclos(0,96,27);
  const ER_L=[9,4,6,5].map(v=>v*27), ER_T=[gTo,g9+.5,g4+.5,g6+.5,g5+.5], ER_D=[0,ER_L[0],ER_L[0]+ER_L[1],ER_L[0]+ER_L[1]+ER_L[2],longTourSd70P(ER)];
  const dChiot=T=>{ if(T<=ER_T[0]) return 0; for(let i=0;i<4;i++) if(T<ER_T[i+1]) return ER_D[i]+(ER_D[i+1]-ER_D[i])*(T-ER_T[i])/(ER_T[i+1]-ER_T[i]); return ER_D[4]; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le périmètre',520,62,62,ORANGE);
      apprisSd70P(c,T,1,-30,190,['le périmètre :','la longueur du tour'],hPe,{taille:64,coul:'#ffc078'});
      apprisSd70P(c,T,2,-30,390,['j’ajoute tous les côtés,','sans en oublier'],hAj,{taille:64,coul:'#74c0fc'});
      apprisSd70P(c,T,3,-30,570,['c’est une longueur :','en m, en cm'],hLo,{taille:64,coul:'#8ce99a'});
      const P=[[840,190],[1080,190],[1080,330],[840,330]]; if(T>=hTo){ terrainSd70P(c,P,{lw:4}); traitSd70P(c,P,longTourSd70P(P)*Math.min(1,(T-hTo)/1.2),'#ff922b',10); } }
    else if(T>=rep2){ /* un chiot fait le tour : 9 + 4 = 13, + 6 = 19, + 5 = 24 */
      terrainSd70P(c,ER,{lw:4}); const d=dChiot(T); traitSd70P(c,ER,d,'#ff922b',10);
      const lab=[['9 m',112,46,g9],['4 m',335,155,g4],['6 m',160,262,g6],['5 m',-30,215,g5]]; lab.forEach(([s,x,y,t])=>et(c,T,t,s,x,y,48,J));
      if(T>=gTo){ const fini=d>=ER_D[4], p=surTourSd70P(ER,fini?0:Math.min(d,ER_D[4]-.01)); chienSd70P(c,p.x,p.y+6,38,{sens:p.dx<-.5?-1:1,course:fini?null:T*16}); }
      ligneTA(c,T,215,345,[['9',g9],['+',gPl,J],['4',g4],['=',g13-.05],['13',g13]],68,{maxW:520});
      ligneTA(c,T,215,425,[['13',gPl2],['+',gPl2,J],['6',g6],['=',g19-.05],['19',g19]],68,{maxW:520});
      ligneTA(c,T,215,505,[['19',gPl3],['+',gPl3,J],['5',g5],['=',g24-.05],[`24${NBSP}m`,g24,OK]],68,{maxW:520});
      piegeTA(c,T,'B',-54,605,['9 × 4 : deux côtés'],gB,gMu,gCo+.3,{taille:50,maxW:500}); piegeTA(c,T,'C',-54,682,['un côté oublié'],gC,gOu,gFi+.3,{taille:50,maxW:500}); }
    else if(T>=q2){ /* l'enclos des chiots : 9 m, 4 m, 6 m, 5 m */
      terrainSd70P(c,EQ); const lab=[['9 m',162,80,f9],['4 m',437,215,f4],['6 m',230,350,f6],['5 m',-29,257,f5]]; lab.forEach(([s,x,y,t])=>et(c,T,t,s,x,y,50,J));
      chienSd70P(c,180,292,54,{sens:1}); chienSd70P(c,305,294,52,{sens:-1});
      et(c,T,fCo,'4 côtés',270,440,52,BLEU); et(c,T,fPe,`le tour${NBSP}: ?`,270,560,52,ORANGE);
      noemieSd70P(c,-20,705,.45); }
    else if(T>=rep1){ /* la clôture fait le tour, piquet après piquet */
      const P=[[30,60],[410,60],[410,280],[30,280]], L=longTourSd70P(P); terrainSd70P(c,P,{lw:4});
      if(T>=eDe&&T<eGa){ c.save(); c.globalAlpha=.55; c.fillStyle='#b2f2bb'; c.fillRect(36,66,368,208); c.restore(); }
      const u=Math.min(1,Math.max(0,(T-eCl)/(eTe+.3-eCl))); traitSd70P(c,P,L*u,'#ff922b',8);
      for(let i=0;i<28;i++){ const dd=i*L/28; if(dd<=L*u+1){ const p=surTourSd70P(P,dd); piquetSd70P(c,p.x,p.y,10,zoom(T,eCl+(eTe+.3-eCl)*dd/L,.2)); } }
      et(c,T,ePe,'le tour : le périmètre',215,345,48,ORANGE);
      piegeTA(c,T,'A',-54,475,['le dedans :','la surface'],eSe,eDe,eSu+.3,{taille:50,maxW:500}); piegeTA(c,T,'C',-54,625,['de l’eau :','en litres'],eGa,eMe,eLi+.3,{taille:50,maxW:500}); }
    else if(T>=q1){ /* trois travaux : semer, clôturer, remplir la gamelle */
      noemieSd70P(c,-30,262,.42); et(c,T,dPo,`quel travail${NBSP}?`,285,80,50,BLEU); et(c,T,dPe,`le périmètre${NBSP}?`,285,175,50,ORANGE);
      const R=[['A',QA,305,['semer','l’herbe']],['B',QB,445,['poser','une clôture']],['C',QC,585,['remplir','la gamelle']]];
      R.forEach(([l,t,y,txt],i)=>{ if(T<t) return; lettreSd70P(c,T,l,-50,y,t); const z=zoom(T,t,.3);
        if(i===0) semisSd70P(c,T,70,y-8,120,z); else if(i===1) clotureSd70P(c,70,y+48,130,96,z); else gamelleSd70P(c,70,y+42,110,z);
        txt.forEach((s,j)=>ecrire(c,s,150,y+(j-.5)*56,48,'#f8f9fa','left')); }); }
    else if(T>=l3){ /* le dedans = la surface ; le bord = le tour, en mètres */
      terrainSd70P(c,RE,{herbe:T>=cDe?'#69db7c':'#2b8a3e',raie:T>=cDe?'#8ce99a':'#2f9e44'});
      if(T>=cPe){ c.save(); c.shadowColor='#ff922b'; c.shadowBlur=18; traitSd70P(c,RE,longTourSd70P(RE),'#ff922b',12); c.restore(); }
      [['12 m',380,85],['7 m',700,270],['12 m',380,455],['7 m',60,270]].forEach(([s,x,y])=>et(c,T,l3,s,x,y,50,J));
      et(c,T,cSu,'la surface',380,270,56,VERT);
      et(c,T,cAt,`Attention${NBSP}!`,920,110,56,ROSE); et(c,T,cPe,'le tour',920,230,54,ORANGE); et(c,T,cLo,'une longueur',920,360,54,ORANGE); et(c,T,cMe,'en mètres',920,470,54,BLEU); }
    else if(T>=l2){ /* le rectangle 12 m × 7 m : 12 + 7 + 12 + 7 = 38 m */
      terrainSd70P(c,RE,{herbe:'#2b8a3e',raie:'#2f9e44'});
      const S=[[RE[0],RE[1],b12],[RE[1],RE[2],b7],[RE[2],RE[3],b12b],[RE[3],RE[0],b7b]]; S.forEach(([a,b,t])=>{ if(T>=t) coteSd70P(c,a,b,'#ff922b',12); });
      et(c,T,b12,'12 m',380,85,50,J); et(c,T,b7,'7 m',700,270,50,J); et(c,T,b12b,'12 m',380,455,50,J); et(c,T,b7b,'7 m',60,270,50,J);
      et(c,T,bRe,'un rectangle',940,120,50,BLEU); et(c,T,bAj,'j’ajoute',940,240,50,VERT); et(c,T,bCo,'tous les côtés',950,362,50,VERT);
      ligneTA(c,T,520,590,[['12',b12],['+',bP1,J],['7',b7],['+',bP2,J],['12',b12b],['+',bP3,J],['7',b7b],['=',b38-.05],[`38${NBSP}m`,b38,OK]],100,{maxW:1150}); }
    else if(T>=l1){ /* le chien fait le tour du terrain */
      terrainSd70P(c,TOUR); for(const [hx,hy] of [[330,190],[700,190],[700,380]]){ c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(hx-32,hy); c.lineTo(hx+32,hy); c.stroke(); c.fillStyle='#e03131'; for(const sg of [-1,1]){ c.beginPath(); c.arc(hx+sg*34,hy,8,0,7); c.fill(); } }
      c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(300,360,160,44,22); c.fill();
      if(T<aJa){ c.fillStyle='#e03131'; c.fillRect(150,380,5,70); c.beginPath(); c.moveTo(155,380); c.lineTo(195,393); c.lineTo(155,406); c.closePath(); c.fill(); }
      const u=Math.min(1,Math.max(0,(T-aCo)/(aDe+.3-aCo))), d=LT*u; traitSd70P(c,TOUR,d,'#ff922b',14);
      if(T>=aJa){ c.save(); c.setLineDash([18,14]); c.strokeStyle='#ff8787'; c.lineWidth=8; c.beginPath(); c.moveTo(230,280); c.lineTo(810,280); c.stroke(); c.restore(); barreTA(c,480,230,560,330,(T-aJa)/.3,12); barreTA(c,480,330,560,230,(T-aJa-.2)/.3,12); }
      const p=surTourSd70P(TOUR,Math.min(d,LT-.01)); chienSd70P(c,p.x,p.y+4,58,{sens:p.dx<-.5?-1:1,course:u>0&&u<1?T*16:null});
      et(c,T,aDe,'départ',170,505,48,BLEU);
      ligneTA(c,T,520,590,[['la longueur du tour',aLo],['=',aPe-.05,J],['le périmètre',aPe,ORANGE]],84,{maxW:1150});
      et(c,T,aSu,'on suit le bord',250,668,48,VERT); et(c,T,aJa,`jamais au milieu${NBSP}!`,800,668,48,ROSE); }
    else { /* l'accroche : le pré, Noémie et son chien qui saute la haie */
      preSd70P(c,T); tunnelSd70P(c,980,520,280,120,'#1c7ed6'); haieSd70P(c,560,520,90,70); haieSd70P(c,770,690,120,100);
      noemieSd70P(c,250,712,.72,{brasD:[[96,-330],[150,-410]]});
      const ph=(T%6)/6, x=ph<.5?470+ph/.5*620:1090-(ph-.5)/.5*620, sens=ph<.5?1:-1, dx=x-770, l=Math.abs(dx)<150?130*Math.cos(Math.PI/2*dx/150):0;
      chienSd70P(c,x,690-l,108,{sens,course:T*14,saut:l>40?1:0});
      et(c,T,finTitre+.08,'Noémie',250,70,58,VERT); et(c,T,tEd,'éducatrice de chiens',330,160,50,BLEU); et(c,T,tTe,'un nouveau terrain',820,70,52,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Pour quel travail${NBSP}?`,dPo,mq1('quel'),mq1('travail'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['semer l’herbe','semer'],['poser une clôture','poser'],['remplir la gamelle','remplir']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('la clôture fait le tour',eLa,eCl,mr1('suit'),mr1('le'),mr1('tour'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`L’enclos des chiots${NBSP}:`,mq2('L\'enclos'),mq2('des'),mq2('chiots')),ph(`quel est son périmètre${NBSP}?`,mq2('Quel'),mq2('est'),mq2('son'),fPe)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`24${NBSP}m`,'vingt-quatre'],[`36${NBSP}m`,'trente-six'],[`19${NBSP}m`,'dix-neuf']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`9 + 4 + 6 + 5 = 24${NBSP}m`,g9,gPl,g4,gPl2,g6,gPl3,g5,g24,g24)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+5,'Le périmètre :<br>la longueur du tour');
  return { clips,FIN,titre:"Le parcours de l'éducatrice de chiens",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
