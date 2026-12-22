/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 111 : « La coccinelle de l'inventeur de jouets » (micro algo_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-algo-defi-paysage.json.
   Edgar, inventeur de jouets, dans son atelier plein de ressorts ; il teste une coccinelle à roulettes qu'on programme avec des boutons fléchés ; une vraie coccinelle l'inspecte.
   Un tableau, tour par tour ; 4 quarts de tour = 1 tour complet ; avancer 1, reculer 1, 5 fois : du surplace.
   Q1 : répéter 2 fois (avancer de 3, reculer de 1) : 2 cases par tour, 2 tours → 4 → B. Q2 : répéter 3 fois (avancer de 4, tourner à droite) : 3 côtés, le carré n'est pas fermé, il faut 4 fois → C.
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa111P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa111P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteRa111P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSRa111P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXRa111P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVRa111P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineRa111P(i) */
const mineRa111P=i=>({haut:HAUTSRa111P[(i*3)%7],peau:PEAUXRa111P[(i*2)%5],cheveux:CHEVRa111P[(i*4+1)%5]});
const lerpRa111P=(a,b,f)=>a+(b-a)*f, douxRa111P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const EDGARRa111P={haut:'#1c7ed6',bas:'#495057',tablier:'#868e96',peau:'#f1c27d',cheveux:'#adb5bd',coupe:'court'};
/* La COCCINELLE-JOUET vue de dessus : (x, y) le centre, r ; ang = où regarde sa tête (0 = à droite) ; boutons fléchés blancs sur le dos */
function coxRa111P(c,x,y,r,ang=0,{z=1}={}){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.translate(x,y); c.rotate(ang);
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(4,6,r,r*.82,0,0,7); c.fill();
  c.fillStyle='#343a40'; for(const [a,b] of [[-r*.5,-r*.86],[r*.4,-r*.86],[-r*.5,r*.86],[r*.4,r*.86]]){ c.beginPath(); c.roundRect(a-r*.16,b-r*.09,r*.32,r*.18,r*.06); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(r*.78,0,r*.34,r*.42,0,0,7); c.fill(); c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(r*.92,sg*r*.2,r*.09,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=Math.max(2,r*.06); c.beginPath(); c.ellipse(-r*.06,0,r*.8,r*.74,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(r*.72,0); c.lineTo(-r*.86,0); c.stroke();
  c.fillStyle='#212529'; for(const [a,b] of [[-r*.5,-r*.42],[-r*.5,r*.42],[.1*r,-r*.5],[.1*r,r*.5]]){ c.beginPath(); c.arc(a,b,r*.12,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(r*.42,-r*.2); c.lineTo(r*.58,0); c.lineTo(r*.42,r*.2); c.closePath(); c.fill();
  c.restore(); }
/* Une VRAIE petite coccinelle, de dessus : (x, y), r, ang */
function vraieRa111P(c,x,y,r,ang=0){ c.save(); c.translate(x,y); c.rotate(ang); c.strokeStyle='#212529'; c.lineWidth=2; for(const sg of [-1,1]) for(const k of [-.4,0,.4]){ c.beginPath(); c.moveTo(r*k,sg*r*.5); c.lineTo(r*k-r*.2,sg*r*1.05); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(r*.8,0,r*.38,0,7); c.fill(); c.fillStyle='#fa5252'; c.beginPath(); c.ellipse(0,0,r*.85,r*.72,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const [a,b] of [[-.3,-.35],[-.3,.35],[.3,-.3],[.3,.3]]){ c.beginPath(); c.arc(r*a,r*b,r*.13,0,7); c.fill(); } c.restore(); }
/* Un QUADRILLAGE : (x, y) le coin haut gauche, nx × ny cases de s */
function grilleRa111P(c,x,y,nx,ny,s){ c.fillStyle='#e7f5ff'; c.fillRect(x,y,nx*s,ny*s); c.strokeStyle='#74c0fc'; c.lineWidth=3; for(let i=0;i<=nx;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+ny*s); c.stroke(); } for(let j=0;j<=ny;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+nx*s,y+j*s); c.stroke(); } }
/* Une BANDE de n cases (une ligne), un drapeau sur la case de départ ; numeros = écrire 0, 1, 2… sous les cases */
function bandeRa111P(c,x,y,n,s,{numeros=false}={}){ grilleRa111P(c,x,y,n,1,s); c.fillStyle='#ffe066'; c.fillRect(x+3,y+3,s-6,s-6);
  if(numeros) for(let i=0;i<n;i++) ecrire(c,String(i),x+i*s+s/2,y+s+28,30,'#e9ecef'); }
/* Un RESSORT (zigzag) : de (x, y) vers le haut, h, w */
function ressortRa111P(c,x,y,h,w,coul='#adb5bd'){ c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x,y); for(let k=1;k<=8;k++) c.lineTo(x+(k%2?w:-w),y-k*h/9); c.lineTo(x,y-h); c.stroke(); }
/* L'ATELIER : mur, étagères pleines de ressorts et de boîtes, établi (dessus à y = 540) */
function atelierRa111P(c){ c.fillStyle='#f3d9b1'; c.fillRect(-140,-60,1340,860);
  for(const y of [190,330]){ c.fillStyle='#8c5e3c'; c.fillRect(-120,y,1300,16); }
  for(const [x,y,h,w,co] of [[-60,190,70,14,'#adb5bd'],[40,190,90,16,'#ffd43b'],[640,190,60,12,'#74c0fc'],[1000,190,80,14,'#adb5bd'],[160,330,60,12,'#ff8787'],[900,330,70,16,'#adb5bd']]) ressortRa111P(c,x,y,h,w,co);
  for(const [x,y,w,h,co] of [[220,130,90,60,'#e03131'],[360,150,70,40,'#4dabf7'],[760,120,110,70,'#69db7c'],[1080,130,60,60,'#f08c00'],[20,270,100,60,'#9775fa'],[700,280,120,50,'#ffd43b'],[1040,290,90,40,'#e64980']]){ c.fillStyle=co; c.fillRect(x,y,w,h); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.strokeRect(x,y,w,h); }
  c.fillStyle='#a9744f'; c.fillRect(-140,540,1340,30); c.fillStyle='#8c5e3c'; c.fillRect(-140,570,1340,300); }
/* une FLÈCHE de tour (arc avec pointe) autour de (x, y), rayon R, de a0 à a1 */
function arcFlecheRa111P(c,x,y,R,a0,a1,coul='#ffd43b'){ if(a1-a0<.05) return; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.arc(x,y,R,a0,a1); c.stroke();
  const px=x+Math.cos(a1)*R, py=y+Math.sin(a1)*R, d=a1+Math.PI/2; c.beginPath(); c.moveTo(px+Math.cos(d)*22,py+Math.sin(d)*22); c.lineTo(px+Math.cos(d+2.3)*16,py+Math.sin(d+2.3)*16); c.lineTo(px+Math.cos(d-2.3)*16,py+Math.sin(d-2.3)*16); c.closePath(); c.fill(); }

FILMS['algo-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.29, '01-tableau':11.235, '02-tour':9.5, '03-coincee':12.275, '04-question':17.42, '04b-reponse':16.135, '05-question':23.655, '05b-reponse':14.87, '06-appris':10.92, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['algo-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#titre{font-size:50px!important;white-space:nowrap;} #carte .choix{font-size:50px!important;min-height:80px!important;}'; document.head.append(s2); } /* le titre est long : il tient sur une ligne */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Edgar')-.08, tIn=m0('invente'), tCo=m0('coccinelle'), tBo=m0('boutons'), tTe=m0('teste'), tBi=m0('bizarres');
  const aAs=m1('astuce'), aNo=m1('note'), aTa=m1('tableau'), aT1=m1('Tour',2), aT2=m1('tour',3), aIm=m1('Impossible');
  const bQu=m2('quart'), bN=[m2('Un',2),m2('deux'),m2('trois'),m2('quatre')], bQs=m2('quarts'), bRe=m2('regarde');
  const cAv=m3('Avancer'), cRe=m3('reculer'), cCi=m3('cinq'), cSu=m3('surplace'), cLi=m3('Lire');
  const dDx=mq1('deux'), dTr=mq1('trois'), dRe=mq1('reculer'), dCo=mq1('combien');
  const rCh=mr1('chaque'), rAv=mr1('avance'), rRe=mr1('recule'), rDx=mr1('deux'), rDt=mr1('deux',2), rQu=mr1('quatre'), rA=lettreT('04b-reponse','A'), rR2=mr1('recule',2), rCi=mr1('cinq'), rC=lettreT('04b-reponse','C'), rCo=mr1('compte'), rPa=mr1('parcouru');
  const eCa=mq2('carré'), eTr=mq2('trois'), eQu=mq2('quatre'), eTo=mq2('tourner'), eRe=mq2('Revient-elle');
  const gTr=mr2('Trois'), gFe=mr2('fermé'), gQu=mr2('quatre'), gCh=mr2('chaque'), gA=lettreT('05b-reponse','A'), gMa=mr2('manque'), gCt=mr2('côté',2), gB=lettreT('05b-reponse','B'), gM2=mr2('manque',2), gDx=mr2('deux');
  const tA1=mA('Je'), tA2=mA('Je',2), tA3=mA('Et');
  const rep1=mr1('À')-.12, rep2=gTr-.12;
  /* la bande de la question 1 : 9 cases de 54 à partir de x = −60 ; la coccinelle sur la case p (p peut être fractionnaire) */
  const BS=54, coxBande=(c,x0,y0,p)=>coxRa111P(c,x0+BS/2+p*BS,y0+BS/2,22,0);
  /* la position sur la bande à l'instant T, mouvements [instant, de, à] */
  const posAt=(T,mv)=>{ let p=mv.length?mv[0][1]:0; for(const [t,a,b] of mv){ if(T>=t) p=lerpRa111P(a,b,douxRa111P((T-t)/.4)); } return p; };
  /* le carré de 4 côtés de 60 × 4 : sommets dans l'ordre (départ en haut à gauche, vers la droite) */
  const carre=(x,y,s)=>[[x,y],[x+4*s,y],[x+4*s,y+4*s],[x,y+4*s],[x,y]];
  const trait=(c,P,f,coul,lw=10,dash=null)=>{ if(f<=0) return; const [a,b]=P, xb=lerpRa111P(a[0],b[0],Math.min(1,f)), yb=lerpRa111P(a[1],b[1],Math.min(1,f)); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(xb,yb); c.stroke(); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'résoudre un défi',520,62,62,ORANGE);
      apprisRa111P(c,T,1,-30,200,['je suis le programme, tour par tour'],tA1,{taille:56,coul:'#8ce99a'});
      apprisRa111P(c,T,2,-30,360,['je note où j’en suis'],tA2,{taille:56,coul:'#74c0fc'});
      apprisRa111P(c,T,3,-30,520,['un carré : 4 fois avancer, tourner'],tA3,{taille:56,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* trois côtés : pas fermé ; il en faut quatre */
      const G=[40,150,60], P=carre(G[0]+30,G[1]+30,G[2]); grilleRa111P(c,G[0],G[1],5,5,G[2]);
      for(let k=0;k<3;k++) trait(c,[P[k],P[k+1]],(T-(gTr+k*.5))/.45,'#e03131');
      if(T>=gFe) trait(c,[P[3],P[4]],1,T>=gQu?J:'#ff8787',8,[14,12]);
      const k=T<gTr?0:Math.min(3,Math.floor((T-gTr)/.5)+1), fk=Math.min(1,Math.max(0,(T-gTr-(k-1)*.5)/.45)); const V=P[Math.min(3,k)];
      coxRa111P(c,k?lerpRa111P(P[k-1][0],P[k][0],fk):P[0][0],k?lerpRa111P(P[k-1][1],P[k][1],fk):P[0][1],22,k===0?0:[0,Math.PI/2,Math.PI][k-1]+(T>=gTr+(k-1)*.5+.7?Math.PI/2*douxRa111P((T-gTr-(k-1)*.5-.7)/.3):0));
      if(T<gFe) et(c,T,gTr,'3 répétitions, 3 côtés',215,70,50,BLEU); else if(T<gQu) et(c,T,gFe,`pas fermé${NBSP}!`,215,70,56,RG,1); else et(c,T,gQu,'il en faut 4',215,70,56,VERT,1);
      if(T>=gCh) et(c,T,gCh,'une par côté',215,515,44,ORANGE);
      piegeTA(c,T,'A',-54,600,['3 côtés : pas fermé'],gA,gMa,gCt+.3,{taille:46}); piegeTA(c,T,'B',-54,685,['2 côtés seulement'],gB,gM2,gDx+.4,{taille:46}); }
    else if(T>=q2){ /* Edgar veut un carré : répéter 3 fois (avancer de 4, tourner à droite) */
      blocRepeterRSA(c,-40,200,520,3,[{txt:T>=eQu-.1?'avancer de 4 cases':NBSP,taille:38},{txt:T>=eTo-.1?'tourner à droite':NBSP,taille:38}],{hTete:80,hb:70,taille:38,z:z3(T,eTr-.1)});
      if(T>=eCa){ const G=[150,510,40], P=carre(G[0]+20,G[1]+20,G[2]); grilleRa111P(c,G[0],G[1],5,5,G[2]); for(let k=0;k<4;k++) trait(c,[P[k],P[k+1]],1,'rgba(255,212,59,.9)',5,[10,9]); coxRa111P(c,P[0][0],P[0][1],16,0); }
      if(T<eRe) et(c,T,eCa,'un carré',215,90,54,BLEU); else { et(c,T,eRe,'revient-elle',215,52,48,ORANGE); et(c,T,eRe+.4,`au départ${NBSP}?`,215,140,48,ORANGE); } }
    else if(T>=rep1){ /* 3 en avant, 1 en arrière : 2 cases par tour ; 2 tours : 4 cases */
      blocRepeterRSA(c,-40,130,410,2,[{txt:'avancer de 3 cases',taille:34,enCours:T>=rAv&&T<rRe?1:0},{txt:'reculer de 1 case',taille:34,enCours:T>=rRe&&T<rDx?1:0}],{hTete:60,hb:52,taille:34,tour:T<rDt?(T>=rCh?1:0):2});
      const p=posAt(T,[[rAv,0,3],[rRe,3,2],[rDt,2,5],[rDt+.5,5,4]]); bandeRa111P(c,-60,380,9,BS,{numeros:true}); coxBande(c,-60,380,p);
      ligneTA(c,T,80,520,[['3',rAv],['−',rRe],['1',rRe],['=',rDx],['2',rDx,J]],52); ligneTA(c,T,350,520,[['2',rDt],['×',rDt],['2',rDt+.2],['=',rQu],['4',rQu,J]],52);
      if(T<rDx) et(c,T,rCh,'à chaque tour',215,64,52,BLEU); else if(T<rQu) et(c,T,rDx,`2 cases par tour`,215,64,52,BLEU); else et(c,T,rQu,`4 cases${NBSP}!`,215,64,56,VERT,1);
      piegeTA(c,T,'A',-54,605,['6 − 1 = 5 : un seul recul'],rA,rR2,rCi+.3,{taille:44,maxW:520}); piegeTA(c,T,'C',-54,688,['3 + 1 + 3 + 1 = 8 : tout le chemin'],rC,rCo,rPa+.3,{taille:40,maxW:530}); }
    else if(T>=q1){ /* répéter 2 fois : avancer de 3, reculer de 1 ; à combien de cases du départ ? */
      blocRepeterRSA(c,-40,200,520,2,[{txt:T>=dTr-.1?'avancer de 3 cases':NBSP,taille:38},{txt:T>=dRe-.1?'reculer de 1 case':NBSP,taille:38}],{hTete:84,hb:72,taille:40,z:z3(T,dDx-.1)});
      bandeRa111P(c,-60,560,9,BS); coxBande(c,-60,560,0); ecrire(c,'départ',-60+BS/2,650,30,'#ffe066');
      if(T>=dCo){ et(c,T,dCo,'à combien de cases',215,52,46,ORANGE); et(c,T,dCo+.5,`du départ${NBSP}?`,215,140,48,ORANGE); } }
    else if(T>=l3){ /* avancer 1, reculer 1, 5 fois : du surplace */
      blocRepeterRSA(c,-60,170,540,5,[{txt:'avancer d’une case',taille:38,z:z3(T,cAv)},{txt:'reculer d’une case',taille:38}],{hTete:84,hb:72,taille:40,z:z3(T,cAv)});
      const os=T>=cCi?Math.abs(Math.sin((T-cCi)*Math.PI*1.2)):(T>=cRe?1-douxRa111P((T-cRe)/.4):douxRa111P((T-cAv)/.4)), x0=600, y0=330, s=110;
      grilleRa111P(c,x0,y0,4,1,s); c.fillStyle='#ffe066'; c.fillRect(x0+s+3,y0+3,s-6,s-6); coxRa111P(c,x0+s*1.5+os*s,y0+s/2,40,0);
      if(T>=cSu) vraieRa111P(c,1000,560,22,-2.4);
      if(T<cSu) et(c,T,l3+.1,`et ça${NBSP}?`,520,62,58,BLEU); else if(T<cLi) et(c,T,cSu,`elle fait du surplace${NBSP}!`,520,62,58,ORANGE); else if(T<q1-.05) et(c,T,cLi,'lire avant de lancer',520,62,58,VERT,1); }
    else if(T>=l2){ /* tourner à droite = un quart de tour ; quatre quarts = un tour complet */
      const n=bN.filter(t=>T>=t).length, fr=n?douxRa111P((T-bN[n-1])/.35):0, ang=((n?n-1:0)+fr)*Math.PI/2*(n?1:0);
      grilleRa111P(c,330,210,3,3,140); coxRa111P(c,540,420,90,ang); arcFlecheRa111P(c,540,420,170,0,ang);
      if(T>=bQu&&n===0) arcFlecheRa111P(c,540,420,170,0,Math.PI/2*douxRa111P((T-bQu)/.6));
      bN.forEach((t,i)=>{ if(T>=t) ecrire(c,String(i+1),540+Math.cos((i+.5)*Math.PI/2)*240,420+Math.sin((i+.5)*Math.PI/2)*240,64*Math.min(1,zoom(T,t,.35)),J); });
      if(T<bQs) et(c,T,bQu,'1 quart de tour',520,62,58,BLEU); else if(T<bRe) et(c,T,bQs,'4 quarts = 1 tour complet',520,62,58,VERT,1); else et(c,T,bRe,'elle regarde comme au départ',520,62,56,VERT,1); }
    else if(T>=l1){ /* le tableau, tour par tour */
      blocRepeterRSA(c,-60,120,500,2,[{txt:'avancer de 2 cases',taille:34,enCours:T>=aT1&&T<aT1+.45||T>=aT2&&T<aT2+.45?1:0},{txt:'tourner à droite',taille:34,enCours:T>=aT1+.45&&T<aT2||T>=aT2+.45&&T<aT2+1.2?1:0}],{hTete:64,hb:56,taille:34,tour:T>=aT2?2:T>=aT1?1:0});
      const x0=640, y0=150, s=100; grilleRa111P(c,x0,y0,4,4,s); c.fillStyle='#ffe066'; c.fillRect(x0+3,y0+3,s-6,s-6);
      let X=x0+s/2, Y=y0+s/2, A=0; if(T>=aT1){ X+=2*s*douxRa111P((T-aT1)/.4); A=Math.PI/2*douxRa111P((T-aT1-.45)/.3); } if(T>=aT2){ Y+=2*s*douxRa111P((T-aT2)/.4); A=Math.PI/2+Math.PI/2*douxRa111P((T-aT2-.45)/.3); } coxRa111P(c,X,Y,34,A);
      if(T>=aTa){ const tx=-60, ty=420, L=[['tour','elle avance','puis'],['1','2 à droite','tourne'],['2','2 en bas','tourne']];
        L.forEach((r,j)=>{ if(j===1&&T<aT1||j===2&&T<aT2) return; c.fillStyle=j?'#fff9db':'#ffd43b'; c.fillRect(tx,ty+j*66,560,62); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(tx,ty+j*66,560,62); [100,280,180].reduce((a,w,i)=>{ ecrire(c,r[i],tx+a+w/2,ty+j*66+33,j?34:32,'#212529'); return a+w; },0); }); }
      if(T<aNo) et(c,T,aAs,'son astuce',520,62,58,BLEU); else if(T<aIm) et(c,T,aNo,'il note chaque tour',520,62,58,BLEU); else et(c,T,aIm,`impossible de se perdre${NBSP}!`,520,62,56,VERT,1); }
    else { /* l'accroche : l'atelier, Edgar, la coccinelle sur l'établi, une vraie coccinelle */
      atelierRa111P(c); grilleRa111P(c,520,440,5,1,90); c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(520,530,450,10);
      coxRa111P(c,565+(T>=tTe?90*douxRa111P(((T-tTe)%2)/1):0),485,36,0); const vt=T*1.3; vraieRa111P(c,800+Math.cos(vt)*40,470+Math.sin(vt)*14,14,vt+Math.PI/2);
      persoRa111P(c,170,714,.55,EDGARRa111P);
      et(c,T,finTitre+.08,'Edgar',170,330,50,BLEU);
      if(T<tCo) et(c,T,tIn,'il invente des jouets',520,62,56,VERT); else if(T<tTe) et(c,T,tCo,'une coccinelle à programmer',520,62,56,ORANGE); else if(T<tBi) et(c,T,tTe,'il teste tous les programmes',520,62,56,BLEU); else et(c,T,tBi,`même les plus bizarres${NBSP}!`,520,62,56,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`À combien de cases du départ${NBSP}?`,mq1('À'),dCo,mq1('de',2),mq1('cases',2),mq1('du'),mq1('départ'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['5','cinq'],['4','quatre'],['8','huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('4 cases',rQu,mr1('cases',2))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Revient‑elle au départ${NBSP}?`,eRe,mq2('au'),mq2('départ'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Oui, elle revient au départ','oui'],['Non, il faut répéter 2 fois','deux'],['Non, il faut répéter 4 fois','quatre',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('il en faut 4',mr2('Il'),mr2('en'),mr2('faut'),gQu)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bN[1]+.2,'Résoudre<br>un défi');
  return { clips,FIN,titre:"La coccinelle de l'inventeur de jouets",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
