/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 86 : « Les éventails du fabricant d'éventails » (micro angle_comparer_sans_mesure), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-comparer-angles-paysage.json.
   Ugo, fabricant d'éventails, et son petit singe. L'angle = l'ouverture entre la première et la dernière lame, jamais la longueur des lames. Calque : sommet sur sommet, un côté sur un côté ; le deuxième côté dépasse → plus grand.
   Q1 : petit éventail ouvert de 140°, grand éventail ouvert de 40° → A (le petit). Q2 : lames de 260 → 440 px, ouverture 60° inchangée → B (le même).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As86P). Aucun degré écrit (CM1).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs86P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs86P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const radAs86P=d=>-d*Math.PI/180, lerpAs86P=(a,b,f)=>a+(b-a)*f, douxAs86P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
/* Un ÉVENTAIL ouvert : S = le pivot (le sommet), lames de a1 à a2 degrés (90 = vers le haut), longueur L ; papier = deux couleurs des plis ;
   l1, l2 = halo jaune de la première et de la dernière lame (les deux côtés de l'angle) */
function eventailAs86P(c,S,a1,a2,L,{papier=['#4dabf7','#339af0'],l1=0,l2=0}={}){ const [x,y]=S, N=Math.max(4,Math.round((a2-a1)/9)), R0=L*.38; c.save(); c.lineCap='round'; c.lineJoin='round';
  for(const [a,l] of [[a1,l1],[a2,l2]]) if(l>0){ c.strokeStyle=`rgba(255,212,59,${.75*Math.min(1,l)})`; c.lineWidth=30; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(radAs86P(a))*L,y+Math.sin(radAs86P(a))*L); c.stroke(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=6; for(let i=1;i<N;i++){ const a=radAs86P(a1+(a2-a1)*i/N); c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*R0*1.05,y+Math.sin(a)*R0*1.05); c.stroke(); }
  for(let i=0;i<N;i++){ const b1=radAs86P(a1+(a2-a1)*i/N), b2=radAs86P(a1+(a2-a1)*(i+1)/N); c.fillStyle=papier[i%2]; c.beginPath(); c.arc(x,y,L,b1,b2,true); c.arc(x,y,R0,b2,b1,false); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,255,255,.75)'; for(let i=0;i<N;i++){ const a=radAs86P(a1+(a2-a1)*(i+.5)/N), rr=L*(i%2?.62:.8); c.beginPath(); c.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,Math.max(3,L*.025),0,7); c.fill(); }
  c.strokeStyle='#1b2a41'; c.lineWidth=3; c.beginPath(); c.arc(x,y,L,radAs86P(a1),radAs86P(a2),true); c.stroke(); c.beginPath(); c.arc(x,y,R0,radAs86P(a1),radAs86P(a2),true); c.stroke();
  c.strokeStyle='#6b3f1d'; c.lineWidth=12; for(const a of [a1,a2]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(radAs86P(a))*L,y+Math.sin(radAs86P(a))*L); c.stroke(); }
  c.strokeStyle='#c08a4a'; c.lineWidth=6; for(const a of [a1,a2]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(radAs86P(a))*(L-3),y+Math.sin(radAs86P(a))*(L-3)); c.stroke(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); c.stroke(); c.restore(); }
/* Le CALQUE : une feuille transparente bordée EXACTEMENT par l'angle décalqué (un secteur de sommet S, de a1 à a2, de rayon L) ;
   ses deux côtés tracés dans la couleur de l'éventail décalqué (coul), liserés de blanc ; lc1, lc2 = lueur d'un côté ; z = apparition */
function calqueAs86P(c,S,a1,a2,L,{z=1,lc1=0,lc2=0,lS=0,coul='#1c7ed6'}={}){ if(!(z>0)) return; const [x,y]=S; c.save(); c.globalAlpha=Math.min(1,z); c.lineCap='round';
  c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,L,radAs86P(a1),radAs86P(a2),true); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,L,radAs86P(a1),radAs86P(a2),true); c.stroke();
  for(const [a,l] of [[a1,lc1],[a2,lc2]]){ const ex=x+Math.cos(radAs86P(a))*L, ey=y+Math.sin(radAs86P(a))*L;
    if(l>0){ c.strokeStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.lineWidth=24; c.beginPath(); c.moveTo(x,y); c.lineTo(ex,ey); c.stroke(); }
    c.strokeStyle='#fff'; c.lineWidth=11; c.beginPath(); c.moveTo(x,y); c.lineTo(ex,ey); c.stroke(); c.strokeStyle=coul; c.lineWidth=6; c.stroke(); }
  if(lS>0) halo_FA(c,x,y,22,lS); c.fillStyle=coul; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.restore(); }
/* Le petit arc ORANGE de ce qui DÉPASSE : entre a et b degrés, au rayon r */
function depasseAs86P(c,S,a,b,r,u){ if(!(u>0)) return; const f=Math.min(1,u); c.save(); c.fillStyle='rgba(255,146,43,.45)'; c.beginPath(); c.moveTo(S[0],S[1]); c.arc(S[0],S[1],r,radAs86P(a),radAs86P(a+(b-a)*f),b>a); c.closePath(); c.fill();
  c.strokeStyle='#ff922b'; c.lineWidth=7; c.beginPath(); c.arc(S[0],S[1],r,radAs86P(a),radAs86P(a+(b-a)*f),b>a); c.stroke(); c.restore(); }
/* UGO, fabricant d'éventails : chemise orange, tablier blanc taché de peinture, pinceau à la main droite */
function ugoAs86P(c,x,yBas,s,{pinceau=true,brasD=null,colle=false}={}){ const D=brasD||[[96,-296],[150,-250]];
  persoAs86P(c,x,yBas,s,{haut:'#f08c00',bas:'#495057',tablier:'#f8f9fa',peau:'#8d5524',cheveux:'#1a1008',brasD:D});
  c.save(); c.translate(x,yBas); c.scale(s,s); for(const [a,b,co] of [[-20,-300,'#4dabf7'],[18,-262,'#f783ac'],[-8,-220,'#ffd43b']]){ c.fillStyle=co; c.beginPath(); c.arc(a,b,9,0,7); c.fill(); }
  if(pinceau){ const [hx,hy]=D[1]; c.lineCap='round'; c.strokeStyle='#c08a4a'; c.lineWidth=8; c.beginPath(); c.moveTo(hx-14,hy+12); c.lineTo(hx+44,hy-30); c.stroke(); c.strokeStyle=colle?'#495057':'#4dabf7'; c.lineWidth=colle?16:13; c.beginPath(); c.moveTo(hx+42,hy-28); c.lineTo(hx+58,hy-40); c.stroke(); if(colle){ c.strokeStyle='#f8f9fa'; c.lineWidth=11; c.stroke(); } }
  c.restore(); }
/* Le PETIT SINGE assis, de face : grandes oreilles, masque clair autour des yeux, longue queue enroulée ; il évente avec un petit éventail (ev = angle du poignet) */
function singeAs86P(c,x,yBas,s,{ev=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const BR='#7a4a21', BF='#4a2a10', CL='#f3d9b1';
  c.strokeStyle=BR; c.lineWidth=11; c.beginPath(); c.moveTo(26,-22); c.bezierCurveTo(110,-10,120,-110,80,-120); c.bezierCurveTo(52,-124,54,-90,76,-92); c.stroke();
  c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.ellipse(0,-58,36,46,0,0,7); c.fill(); c.stroke();
  c.fillStyle=CL; c.beginPath(); c.ellipse(0,-50,20,28,0,0,7); c.fill();
  c.fillStyle=BR; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*24,-10,22,12,0,0,7); c.fill(); c.stroke(); }
  c.strokeStyle=BR; c.lineWidth=12; c.beginPath(); c.moveTo(-28,-84); c.lineTo(-40,-40); c.lineTo(-22,-26); c.stroke();
  const hx=56, hy=-128; c.beginPath(); c.moveTo(28,-86); c.lineTo(46,-100); c.lineTo(hx,hy); c.stroke();
  c.save(); c.translate(hx,hy); c.rotate(ev); eventailAs86P(c,[0,0],40,140,64,{papier:['#ffd43b','#fab005']}); c.restore();
  for(const sg of [-1,1]){ c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.arc(sg*38,-132,15,0,7); c.fill(); c.stroke(); c.fillStyle='#f4a9a8'; c.beginPath(); c.arc(sg*38,-132,8,0,7); c.fill(); }
  c.fillStyle=BR; c.beginPath(); c.arc(0,-130,36,0,7); c.fill(); c.stroke();
  c.fillStyle=CL; c.beginPath(); c.arc(-12,-138,14,0,7); c.arc(12,-138,14,0,7); c.fill(); c.beginPath(); c.ellipse(0,-116,22,17,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*12,-138,5,0,7); c.fill(); } c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*12+1.5,-139.5,1.8,0,7); c.fill(); }
  c.fillStyle=BF; c.beginPath(); c.arc(-4,-120,2.2,0,7); c.arc(4,-120,2.2,0,7); c.fill(); c.strokeStyle=BF; c.lineWidth=2.5; c.beginPath(); c.arc(0,-114,8,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* L'ATELIER : mur de planches, papiers peints qui sèchent sur un fil, établi ; Ugo colle un papier bleu sur des lames ; le singe évente tout le monde */
function atelierAs86P(c,T){ c.fillStyle='#f1dfc0'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#d9c29a'; c.lineWidth=3; for(let x=-120;x<1200;x+=90){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,700); c.stroke(); }
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-120,110); c.quadraticCurveTo(520,140,1180,110); c.stroke();
  const P=[['#4dabf7','#d0ebff'],['#f783ac','#fff0f6'],['#ffd43b','#fff9db'],['#69db7c','#ebfbee'],['#9775fa','#f3f0ff'],['#ff922b','#fff4e6'],['#3bc9db','#e3fafc']];
  P.forEach(([a,b],i)=>{ const x=-60+i*175, y=118+Math.sin(i*1.7)*4; c.fillStyle=a; c.fillRect(x,y,118,110); c.fillStyle=b; for(let k=0;k<3;k++){ c.beginPath(); c.arc(x+28+k*32,y+36+(k%2)*36,11,0,7); c.fill(); } c.fillStyle='#c08a4a'; c.fillRect(x+12,y-14,10,24); c.fillRect(x+96,y-14,10,24); });
  c.fillStyle='#8c6239'; c.fillRect(-140,680,1340,200);
  eventailAs86P(c,[560,555],22,158,190,{papier:['#4dabf7','#339af0']});
  ugoAs86P(c,300,690,.78,{brasD:[[80,-262],[128,-236]],colle:true});
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3612'; c.lineWidth=4; c.beginPath(); c.rect(-120,555,1300,34); c.fill(); c.stroke(); c.fillStyle='#8a4a22'; c.fillRect(-60,589,40,100); c.fillRect(1040,589,40,100); c.fillRect(-120,589,1300,22);
  c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(400,515,50,40,6); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(404,515,42,10);
  singeAs86P(c,880,555,1.15,{ev:Math.sin(T*7)*.35});
  c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<3;k++){ const o=((T*160+k*60)%180); c.beginPath(); c.moveTo(800-o,330+k*34); c.quadraticCurveTo(780-o,322+k*34,760-o,330+k*34); c.stroke(); } }

FILMS['comparer-angles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.85, '01-ouvrir':7.055, '02-calque':8.625, '03-depasse':8.885, '04-question':20.585, '04b-reponse':15.1, '05-question':16.98, '05b-reponse':12.16, '06-appris':10.44, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['comparer-angles'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Ugo')-.08, tFa=m0('fabrique'), tLa=m0('lames'), tPa=m0('papier'), tVe=m0('vent'), tSi=m0('singe'), tAn=m0('angles');
  const aPr=m1('première'), aDe=m1('dernière'), aPl=m1('Plus'), aOu=m1('ouvert'), aGr=m1('grand');
  const bDe=m2('décalque'), bPo=m2('pose'), bSo=m2('sommet'), bCo=m2('côté');
  const cDe=m3('deuxième'), cDp=m3('dépasse'), cGr=m3('grand'), cMe=m3('mesurer');
  const dPe=mq1('petit'), dGr=mq1('grand'), dGr2=mq1('grand',2), dPei=mq1('peine'), dLe=mq1('Lequel');
  const rPe=mr1('petit'), rOu=mr1('ouvert'), rAn=mr1('angle'), rB=lettreT('04b-reponse','B'), rLo=mr1('longueur'), rOuv=mr1("l'ouverture"), rEt=mr1('Et'), rCa=mr1('calque'), rDe=mr1('dépasse');
  const fLo=mq2('longues'), fDe=mq2('devient');
  const gBo=mr2('bougé'), gMe=mr2('même'), gDes=mr2('Des'), gLo=mr2('longues'), gPa=mr2('pas',2), gEt=mr2('Et'), gRe=mr2('refermé'), gNo=mr2('non');
  const tA1=mA('Pour'), tA2=mA("J'oublie"), tA3=mA('Et'), rep1=mr1('Le')-.12, rep2=mr2("L'ouverture")-.12;
  /* les deux éventails de la leçon : A (bleu) ouvert de 70, B (rose) ouvert de 50 ; le calque de A tourne de 10 pour se poser sur B */
  const SA=[230,600], SB=[760,600], PB=['#f783ac','#e64980'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'comparer deux angles',520,62,62,ORANGE);
      apprisAs86P(c,T,1,-30,200,['je regarde l’ouverture'],tA1,{taille:62,coul:'#74c0fc'});
      apprisAs86P(c,T,2,-30,360,['j’oublie la longueur des côtés'],tA2,{taille:62,coul:'#ffd43b'});
      apprisAs86P(c,T,3,-30,520,['je vérifie avec un calque'],tA3,{taille:62});
      if(T>=tA3+.4){ const z=Math.min(1,zoom(T,tA3+.4,.35)); eventailAs86P(c,[930,650],65,115,170*z,{papier:PB}); calqueAs86P(c,[930,650],65,135,150*z,{coul:'#1c7ed6'}); if(z>=1) depasseAs86P(c,[930,650],115,135,120,1); } }
    else if(T>=rep2){ /* même ouverture : le calque de l'ancien angle tombe pile */
      const S=[230,330]; eventailAs86P(c,S,60,120,330,{papier:['#69db7c','#40c057']});
      const f=douxAs86P((T-gBo+.2)/.9); calqueAs86P(c,[S[0],lerpAs86P(180,S[1],f)],60,120,210,{z:zoom(T,gBo-.2,.3),lS:f>=1?1:0,coul:'#2b8a3e'});
      et(c,T,gMe,'même ouverture',215,414,50,VERT,1);
      piegeTA(c,T,'A',-54,532,['plus longues,','pas plus ouvertes'],gDes,gLo,gPa+.3,{taille:50}); piegeTA(c,T,'C',-54,662,['l’ouverture','n’a pas bougé'],gEt,gRe,gNo+.3,{taille:50}); }
    else if(T>=q2){ /* les lames s'allongent, l'ouverture ne bouge pas */
      const L=lerpAs86P(210,330,douxAs86P((T-fLo)/1.1)); eventailAs86P(c,[260,600],60,120,L,{papier:['#69db7c','#40c057']});
      ugoAs86P(c,-20,715,.42,{brasD:[[90,-300],[60,-250]]}); et(c,T,fDe,'l’angle devient… ?',215,60,56,ORANGE); }
    else if(T>=rep1){ /* le calque du petit éventail dépasse sur le grand */
      const SP=[60,190], SG=[360,330]; eventailAs86P(c,SP,20,160,110,{papier:['#ffd43b','#fab005']}); eventailAs86P(c,SG,70,110,280,{papier:['#9775fa','#7950f2']});
      const f=douxAs86P((T-rAn+.1)/1); if(T>=rAn-.1){ const S=[lerpAs86P(SP[0],SG[0],f),lerpAs86P(SP[1],SG[1],f)], d=50*f; calqueAs86P(c,S,20+d,160+d,110,{z:zoom(T,rAn-.1,.3),coul:'#f08c00'}); if(f>=1) depasseAs86P(c,SG,110,210,96,(T-rAn-.9)/.5); }
      if(T<rAn-.1) et(c,T,rOu,'plus ouvert',90,255,54,VERT,1);
      piegeTA(c,T,'B',-54,560,['de longues lames,','mais fermées'],rB,rLo,rOuv+.3,{taille:50}); piegeTA(c,T,'C',-54,680,['le calque dépasse'],rEt,rCa,rDe+.4,{taille:50,maxW:470}); }
    else if(T>=q1){ /* un petit éventail grand ouvert, un grand éventail à peine ouvert */
      if(T>=dPe){ const o=lerpAs86P(30,140,douxAs86P((T-dGr)/.7)); eventailAs86P(c,[110,265],90-o/2,90+o/2,150,{papier:['#ffd43b','#fab005']}); et(c,T,dPe,'le petit',110,335,52,BLEU); }
      if(T>=dGr2){ const z=Math.min(1,zoom(T,dGr2,.35)); eventailAs86P(c,[380,610],70,110,360*z,{papier:['#9775fa','#7950f2']}); et(c,T,dGr2,'le grand',380,660,52,BLEU); }
      ugoAs86P(c,-20,715,.42,{brasD:[[90,-300],[60,-250]]}); et(c,T,dLe,`le plus grand angle${NBSP}?`,215,52,52,ORANGE); }
    else if(T>=l3){ /* le deuxième côté du calque dépasse */
      eventailAs86P(c,SA,55,125,300); eventailAs86P(c,SB,65,115,330,{papier:PB}); calqueAs86P(c,SB,65,135,300,{lc2:T>=cDe&&T<cDp?1:0});
      depasseAs86P(c,SB,115,135,230,(T-cDp)/.5);
      if(T<cGr) et(c,T,cDp,`ça dépasse${NBSP}!`,520,70,58,ORANGE); else if(T<cMe) et(c,T,cGr,'l’angle du calque est plus grand',520,70,56,VERT,1); else et(c,T,cMe,'pas besoin de mesurer',520,70,58,BLEU); }
    else if(T>=l2){ /* je décalque un éventail et je pose le calque sur l'autre */
      eventailAs86P(c,SA,55,125,300); eventailAs86P(c,SB,65,115,330,{papier:PB});
      const f=douxAs86P((T-bPo)/1.1); calqueAs86P(c,[lerpAs86P(SA[0],SB[0],f),lerpAs86P(SA[1],SB[1],f)],55+10*f,125+10*f,300,{z:T>=bDe?zoom(T,bDe,.35):0,lS:T>=bSo?1:0,lc1:T>=bCo?1:0});
      if(T<bSo) et(c,T,bDe,'le calque',520,70,58,ROSE); else if(T<bCo) et(c,T,bSo,'sommet sur sommet',520,70,58,BLEU); else et(c,T,bCo,'un côté sur un côté',520,70,58,VERT); }
    else if(T>=l1){ /* l'éventail s'ouvre : la première et la dernière lame */
      const o=lerpAs86P(40,130,douxAs86P((T-aPl)/1.6)), S=[520,640]; eventailAs86P(c,S,90-o/2,90+o/2,420,{l1:T>=aPr?1:0,l2:T>=aDe?1:0});
      angleFA(c,S,90-o/2,90+o/2,{L:1,lw:1,coul:'#ffd43b',arc:1,r:110,coulArc:'#ffd43b',sommet:false});
      if(T>=aPr) et(c,T,aPr,'la première lame',880,668,52,BLEU); if(T>=aDe) et(c,T,aDe,'la dernière lame',160,668,52,BLEU);
      et(c,T,aGr,'plus ouvert, plus grand angle',520,70,56,VERT,1); }
    else { /* l'accroche : l'atelier d'éventails */
      atelierAs86P(c,T); et(c,T,finTitre+.08,'Ugo',150,640,58,BLEU);
      if(T<tLa) et(c,T,tFa,'il fabrique des éventails',520,62,54,VERT); else if(T<tPa) et(c,T,tLa,'des lames de bois',520,62,54,ORANGE); else if(T<tVe) et(c,T,tPa,'un beau papier',520,62,54,BLEU); else if(T<tSi) et(c,T,tVe,`du vent${NBSP}!`,520,62,54,VERT); else if(T<tAn) et(c,T,tSi,'son petit singe',520,62,54,ORANGE); else et(c,T,tAn,'des angles',520,62,54,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Lequel forme',dLe,mq1('forme')),ph(`le plus grand angle${NBSP}?`,mq1('le'),mq1('plus'),mq1('grand',3),mq1('angle'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Le petit éventail','petit',2],['Le grand éventail','grand',4],['Ils sont égaux','égaux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('le petit est plus ouvert',mr1('Le'),rPe,mr1('est'),mr1('plus'),rOu)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph(`Que devient l’angle${NBSP}?`,mq2('Que'),fDe,mq2("l'angle"))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Plus grand','plus',2],['Le même','même'],['Plus petit','plus',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('le même angle',mr2('le'),gMe,mr2('angle'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,cDp+1,'Comparer<br>deux angles');
  return { clips,FIN,titre:"Les éventails du fabricant d'éventails",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
