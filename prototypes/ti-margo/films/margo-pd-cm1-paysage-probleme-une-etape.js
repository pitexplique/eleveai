/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 60 : « Le chien du trufficulteur » (micro probleme_une_etape), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-probleme-une-etape-paysage.json.
   Firmin, trufficulteur, et son chien Filou. 125 + 48 = 173 g (je réunis) ; 240 − 85 = 155 g (j'enlève) ; la méthode : ce que je sais, ce que je cherche, mon calcul.
   Q1 : 7 rangées de 16 chênes → B 112 (A : 7 + 16 ; C : retenue oubliée). Q2 : 135 g dans 5 boîtes → A 27 g (B : 135 × 5 ; C : 135 − 5).
   Schémas en barres : le tout au-dessus, les parties dessous, à l'échelle. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd60P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd60P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd60P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un CHÊNE : (x, yBas) le pied, h la hauteur (largeur ≈ 0,8 h) */
function chenePd60P(c,x,yBas,h,coul='#2f9e44',tronc='#6b4423'){ c.save(); c.fillStyle=tronc; c.beginPath(); c.moveTo(x-h*.075,yBas); c.lineTo(x-h*.045,yBas-h*.52); c.lineTo(x+h*.045,yBas-h*.52); c.lineTo(x+h*.075,yBas); c.closePath(); c.fill();
  c.fillStyle=coul; for(const [a,b,r] of [[0,-.7,.27],[-.21,-.58,.19],[.21,-.58,.19],[-.13,-.83,.17],[.14,-.82,.17]]){ c.beginPath(); c.arc(x+a*h,yBas+b*h,r*h,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.13)'; c.beginPath(); c.arc(x-.08*h,yBas-.8*h,.11*h,0,7); c.fill(); c.restore(); }
/* Une TRUFFE noire, bosselée : (x, y) le centre, r */
function truffePd60P(c,x,y,r,z=1){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.fillStyle='#2b1d14'; c.strokeStyle='#120b07'; c.lineWidth=Math.max(1.5,r*.08);
  c.beginPath(); c.ellipse(x,y,r,r*.86,0,0,7); c.fill(); c.stroke(); c.fillStyle='#46322a'; for(let k=0;k<9;k++){ const a=k*.7; c.beginPath(); c.arc(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.45,r*.2,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.18,0,7); c.fill(); c.restore(); }
/* Le PANIER d'osier : (x, y) le haut de l'anse (là où la main le tient), s ; plein = des truffes dedans */
function panierPd60P(c,x,y,s,plein=true){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.arc(0,54,54,Math.PI,0); c.stroke();
  if(plein) for(const [a,b] of [[-38,48],[-10,44],[18,47],[42,50]]) truffePd60P(c,a,b,16);
  c.fillStyle='#d9a441'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-68,54); c.lineTo(68,54); c.lineTo(52,132); c.lineTo(-52,132); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.65)'; c.lineWidth=3; for(const yy of [76,98,118]){ c.beginPath(); c.moveTo(-64+(yy-54)*.2,yy); c.lineTo(64-(yy-54)*.2,yy); c.stroke(); } for(let k=-48;k<=48;k+=24){ c.beginPath(); c.moveTo(k,56); c.lineTo(k*.78,130); c.stroke(); } c.restore(); }
/* FIRMIN, le trufficulteur : veste de chasse verte à poches, casquette de tweed, bottes ; panier au bras droit, ou bêche plantée à sa droite. Hauteur ≈ 535 × s */
function firminPd60P(c,x,yBas,s,{panier=true,plein=true,beche=false}={}){
  const brasD=beche?[[100,-300],[112,-338]]:[[100,-296],[104,-216]];
  persoPd60P(c,x,yBas,s,{haut:'#4f6b35',bas:'#6b4f2a',bottes:'#2b2118',peau:'#e0ac69',cheveux:'#7a5230',brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#3d5229'; c.beginPath(); c.roundRect(-50,-302,36,32,6); c.roundRect(14,-302,36,32,6); c.fill();
  c.fillStyle='#8a6d3b'; c.strokeStyle='#4a3518'; c.lineWidth=3; c.beginPath(); c.arc(0,-486,46,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(74,53,24,.5)'; c.lineWidth=2; for(const k of [-26,0,26]){ c.beginPath(); c.moveTo(k,-528); c.lineTo(k*1.4,-488); c.stroke(); }
  c.fillStyle='#6b5228'; c.strokeStyle='#4a3518'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-487,54,10,0,0,7); c.fill(); c.stroke();
  if(beche){ c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(112,-352); c.lineTo(128,-72); c.stroke(); c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.moveTo(96,-354); c.lineTo(128,-352); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(108,-74); c.lineTo(148,-74); c.lineTo(146,0); c.lineTo(112,0); c.closePath(); c.fill(); c.stroke(); }
  c.restore(); if(panier&&!beche) panierPd60P(c,x+104*s,yBas-216*s,s,plein); }
/* FILOU, le chien truffier (poil bouclé crème, taches brunes), de profil : (x, yBas) le sol, s ; nez = 1 : la truffe au sol, 0 : tête haute ; sens = 1 tête à droite. Longueur ≈ 330 × s, hauteur ≈ 240 × s */
function chienPd60P(c,x,yBas,s,{nez=1,sens=1,bob=0}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const P='#e2c49c', P2='#cfae84', F='#8a5a35', L='#5c3a1e';
  /* une patte articulée : épaule (a, b), coude ou jarret (m), pied (p) ; arriere = jarret vers l'arrière */
  const patte=(pts,coul)=>{ c.strokeStyle=L; c.lineWidth=32; c.beginPath(); c.moveTo(...pts[0]); for(const q of pts.slice(1)) c.lineTo(...q); c.stroke(); c.strokeStyle=coul; c.lineWidth=25; c.beginPath(); c.moveTo(...pts[0]); for(const q of pts.slice(1)) c.lineTo(...q); c.stroke();
    const [px,py]=pts[pts.length-1]; c.fillStyle=coul; c.strokeStyle=L; c.lineWidth=3.5; c.beginPath(); c.ellipse(px+8,py-2,20,10,0,0,7); c.fill(); c.stroke(); };
  patte([[-70,-118],[-92,-62],[-70,-34],[-72,-10]],P2); patte([[64,-112],[74,-58],[66,-10]],P2);
  c.strokeStyle=L; c.lineWidth=30; c.beginPath(); c.moveTo(-104,-150); c.quadraticCurveTo(-150,-196,-120,-234); c.stroke(); c.strokeStyle=P; c.lineWidth=23; c.beginPath(); c.moveTo(-104,-150); c.quadraticCurveTo(-150,-196,-120,-234); c.stroke();
  c.fillStyle=P; c.strokeStyle=L; c.lineWidth=4; c.beginPath(); c.moveTo(-118,-128); c.bezierCurveTo(-124,-176,-70,-184,-10,-176); c.bezierCurveTo(50,-172,96,-190,112,-150); c.bezierCurveTo(124,-118,104,-92,70,-90); c.bezierCurveTo(20,-84,-30,-104,-70,-96); c.bezierCurveTo(-100,-92,-116,-104,-118,-128); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=F; c.beginPath(); c.ellipse(-40,-152,44,24,.15,0,7); c.fill();
  c.strokeStyle='rgba(92,58,30,.45)'; c.lineWidth=2.5; for(const [a,b] of [[-80,-124],[-50,-112],[-10,-150],[20,-118],[50,-150],[80,-125],[-95,-150],[5,-168],[60,-168]]){ c.beginPath(); c.arc(a,b,9,Math.PI*.1,Math.PI*1.6); c.stroke(); }
  patte([[-48,-112],[-66,-60],[-42,-32],[-44,-10]],P); patte([[86,-108],[96,-56],[90,-10]],P);
  const hx=nez?128:138, hy=(nez?-84:-212)+bob, an=nez?1.0:0;
  c.fillStyle=P; c.strokeStyle=L; c.lineWidth=4; c.beginPath(); c.moveTo(60,-176); c.quadraticCurveTo(hx-6,hy-44,hx+22,hy-14); c.lineTo(hx-12,hy+34); c.quadraticCurveTo(96,-110,70,-96); c.closePath(); c.fill(); c.stroke();
  c.save(); c.translate(hx,hy); c.rotate(an);
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-38,15,76,6); c.fill(); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(-50,36,7,0,7); c.fill();
  c.fillStyle=P; c.strokeStyle=L; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,44,38,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(24,-20,44,40,18); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(68,0,11,13,0,0,7); c.fill(); c.beginPath(); c.arc(8,-14,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(10,-16,1.8,0,7); c.fill();
  c.fillStyle=F; c.strokeStyle=L; c.beginPath(); c.ellipse(-18,8,16,32,.25,0,7); c.fill(); c.stroke(); c.restore(); c.restore(); }
/* Le BOIS DE CHÊNES au matin, dans la brume (l'accroche) ; le sol est coupé pour voir sous la terre à partir de y = 624 */
function boisPd60P(c,T){ c.fillStyle='#d6e6db'; c.fillRect(-140,-60,1340,860); c.fillStyle='#f3f0d8'; c.beginPath(); c.arc(300,130,58,0,7); c.fill();
  for(const [x,h] of [[90,300],[330,250],[600,320],[760,270],[980,300]]) chenePd60P(c,x,566,h,'#9ec2a8','#8aa08f');
  c.fillStyle='#6a9a45'; c.fillRect(-140,560,1340,70); c.fillStyle='#5c8a3a'; for(let x=-120;x<1180;x+=38){ c.beginPath(); c.moveTo(x,600); c.lineTo(x+8,578); c.lineTo(x+16,600); c.closePath(); c.fill(); }
  c.fillStyle='#6d4a2c'; c.fillRect(-140,624,1340,200); c.strokeStyle='#5a3c22'; c.lineWidth=4; c.beginPath(); c.moveTo(-140,626); c.lineTo(1200,626); c.stroke();
  c.fillStyle='#82603d'; for(const [a,b,r] of [[40,680,8],[150,705,6],[260,668,7],[700,690,9],[820,668,6],[960,700,8],[1080,676,7],[640,712,5]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.strokeStyle='#4a3a24'; c.lineWidth=3; for(const [a,b] of [[120,640],[720,640],[980,642]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+20,b+30,a+6,b+60); c.stroke(); }
  chenePd60P(c,-60,566,520,'#2b8a3e'); chenePd60P(c,1110,566,470,'#2b8a3e'); }
function brumePd60P(c,T){ c.save(); c.fillStyle='rgba(255,255,255,.3)'; for(let k=0;k<5;k++){ const x=((k*330+T*22)%1600)-280; c.beginPath(); c.ellipse(x,200+k*70,260,34,0,0,7); c.fill(); } c.restore(); }
/* Un BLOC du schéma en barres, qui pousse de gauche à droite à t ; txt écrit dedans à tTxt */
function blocPd60P(c,T,t,x0,x1,y,h,coul,txt,{tTxt=t,coulTxt='#212529',taille=58}={}){ if(T<t) return; const u=Math.min(1,(T-t)/.4); c.save(); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,Math.max(1,(x1-x0)*u),h,10); c.fill(); c.stroke();
  if(txt&&u>=1&&T>=tTxt) ecrire(c,txt,(x0+x1)/2,y+h/2+2,taille*Math.min(1.08,zoom(T,tTxt,.35)),coulTxt); c.restore(); }
/* L'ÉTAL du marché, avec sa toile rayée : de x0 à x1, plateau à y */
function etalPd60P(c,x0,x1,y,H=250){ c.save(); c.fillStyle='#868e96'; for(const x of [x0+8,x1-22]) c.fillRect(x,y-H,14,H); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x0-10,y-H); c.lineTo(x1+4,y-H); c.lineTo(x1-6,y-H-50); c.lineTo(x0,y-H-50); c.closePath(); c.fill();
  const n=7, w=(x1-x0+14)/n; for(let i=0;i<n;i+=2){ c.fillStyle='#e03131'; c.fillRect(x0-10+i*w,y-H,w,26); } c.strokeStyle='#c92a2a'; c.lineWidth=3; c.strokeRect(x0-10,y-H,x1-x0+14,26); c.restore(); }
function tablePd60P(c,x0,x1,y,yBas){ c.save(); c.fillStyle='#e9d8a6'; c.strokeStyle='#8a6d3b'; c.lineWidth=4; c.beginPath(); c.rect(x0,y,x1-x0,yBas-y); c.fill(); c.stroke(); c.strokeStyle='rgba(138,109,59,.45)'; c.lineWidth=3; for(let x=x0+30;x<x1;x+=30){ c.beginPath(); c.moveTo(x,y+6); c.lineTo(x,yBas-6); c.stroke(); } c.restore(); }
/* Une BOÎTE en bois (à truffes), ouverte : (x, yBas), w */
function boitePd60P(c,x,yBas,w,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=3; c.beginPath(); c.rect(-w/2,-w*.7,w,w*.7); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.rect(-w/2,-w*.7,w,w*.14); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.fillRect(-w*.28,-w*.42,w*.56,w*.2); c.restore(); }
/* La BALANCE de marché, à plateau : (x, yBas) */
function balancePd60P(c,x,yBas){ c.save(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-40,yBas-44,80,44,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,yBas-24,14,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x,yBas-24); c.lineTo(x+8,yBas-32); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(x,yBas-52,52,10,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille */
function cochePd60P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }

FILMS['probleme-une-etape']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.285, '01-lire':12.345, '02-reste':12.175, '03-methode':9.445, '04-question':15.665, '04b-reponse':17.845, '05-question':20.285, '05b-reponse':14.86, '06-appris':8.225, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-une-etape'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Firmin')-.08, tFi=m0('Firmin'), tTr=m0('trufficulteur'), tTu=m0('truffes'), tSo=m0('sous'), tFl=m0('Filou'), tSe=m0('sent');
  const aMa=m1('matin'), a125=m1('cent'), aAp=m1("l'après-midi"), a48=m1('quarante-huit'), aCo=m1('Combien'), aRe=m1('réunis'), a173=m1('cent',2), a173b=m1('soixante-treize');
  const bMa=m2('marché'), b240=m2('deux'), bVe=m2('vend'), b85=m2('quatre-vingt-cinq'), bRe=m2('reste-t-il'), bEn=m2("J'enlève"), b155=m2('cent',2), b155b=m2('cinquante-cinq');
  const cPa=m3('pareil'), cSa=m3('Ce'), cCh=m3('Ce',2), cCa=m3('calcul'), cSe=m3('seul');
  const qFi=mq1('Firmin'), q7=mq1('sept'), qRa=mq1('rangées'), q16=mq1('seize'), qCo=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), rGr=mr1('groupes'), rMu=mr1('multiplie'), r7=mr1('Sept'), rF=mr1('fois'), r10=mr1('dix'), r70=mr1('soixante-dix'), r7b=mr1('Sept',2), rFb=mr1('fois',2), r6=mr1('six'), r42=mr1('quarante-deux'), r112=mr1('Cent'), rCh=mr1('chênes'), rA=R1('A'), rAd=mr1('additionne'), rCh2=mr1('chênes',2), rC=R1('C'), rOu=mr1('oublie'), rRe=mr1('retenue');
  const sPa=mq2('partage'), s135=mq2('cent'), s5=mq2('cinq'), sBo=mq2('boîtes'), sAu=mq2('autant');
  const R2=w=>lettreT('05b-reponse',w), uPa=mr2('partage'), u135=mr2('cent'), uDi=mr2('divisé'), u5=mr2('cinq'), u27=mr2('vingt-sept'), uGr=mr2('grammes'), uB=R2('B'), uMu=mr2('multiplie'), uPn=mr2('panier'), uC=R2('C'), uEn=mr2('enlève'), uPt=mr2('partager');
  const tA1=mA('relis'), tA2=mA('repère'), tA3=mA('fais'), rep1=r7-.12, rep2=u135-.12;
  const GRIS='#5c636a', OR='#ffa94d', BL='#4dabf7', NOIR='#212529';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un problème à une étape',520,62,60,ORANGE); apprisPd60P(c,T,1,-10,210,['ce que je sais'],tA1,{taille:66,coul:'#74c0fc'});
      apprisPd60P(c,T,2,-10,360,['ce que je cherche'],tA2,{taille:66,coul:'#ffc078'});
      apprisPd60P(c,T,3,-10,510,['mon calcul,','puis je vérifie'],tA3,{taille:66,coul:'#8ce99a'});
      chienPd60P(c,880,705,.62,{nez:0}); firminPd60P(c,1060,705,.66,{panier:false}); }
    else if(T>=rep2){ /* 135 ÷ 5 = 27 ; 5 × 27 = 135 ✔ */
      et(c,T,uPa,'un partage égal',215,62,54,BLEU);
      ligneTA(c,T,215,175,[['135',u135],['÷',uDi,J],['5',u5],['=',u27-.05],[`27${NBSP}g`,u27,OK]],100,{maxW:560});
      const X=ligneTA(c,T,190,295,[['5',uGr+.5,'#ced4da'],['×',uGr+.5,J],['27',uGr+.5,'#ced4da'],['=',uGr+.5,'#ced4da'],['135',uGr+.5,'#ced4da']],80,{maxW:470}); cochePd60P(c,T,uGr+.8,X[4][1]+50,288,62);
      piegeTA(c,T,'B',-54,445,['135 × 5 = 675 g',`plus que le panier${NBSP}!`],uB,uMu,uPn+.3,{taille:54}); piegeTA(c,T,'C',-54,610,['135 − 5 = 130 g','sans partager'],uC,uEn,uPt+.3,{taille:54}); }
    else if(T>=q2){ /* 135 g de truffes, 5 boîtes */
      et(c,T,s135,`135${NBSP}g de truffes`,190,170,50,ROSE); et(c,T,sAu,'autant dans chacune',215,62,48,ORANGE);
      tablePd60P(c,130,505,520,560); c.fillStyle='#8a6d3b'; c.fillRect(150,560,22,145); c.fillRect(463,560,22,145);
      for(let i=0;i<5;i++){ const t=sBo+i*.1; if(T>=s5) boitePd60P(c,173+i*72,520,60,zoom(T,Math.max(s5,t),.3)); }
      et(c,T,s5,'5 boîtes',330,300,50,BLEU);
      firminPd60P(c,-20,710,.56,{panier:true,plein:true}); }
    else if(T>=rep1){ /* 7 × 16 = 7 × 10 + 7 × 6 = 112 */
      if(T<rMu) et(c,T,rGr,'des groupes égaux',215,60,52,BLEU); else et(c,T,rMu,'je multiplie',215,60,54,VERT);
      ligneTA(c,T,215,170,[['7',r7],['×',rF,J],['10',r10],['=',r70-.05],['70',r70]],92,{maxW:560});
      ligneTA(c,T,215,280,[['7',r7b],['×',rFb,J],['6',r6],['=',r42-.05],['42',r42]],92,{maxW:560});
      ligneTA(c,T,215,390,[['70',r112-.3],['+',r112-.3,J],['42',r112-.3],['=',r112-.05],['112',r112,OK]],92,{maxW:560});
      piegeTA(c,T,'A',-54,510,['7 + 16 = 23','rangées + chênes'],rA,rAd,rCh2+.3,{taille:52}); piegeTA(c,T,'C',-54,640,['72 : retenue oubliée'],rC,rOu,rRe+.4,{taille:52}); }
    else if(T>=q1){ /* 7 rangées de 16 chênes */
      if(T>=qRa) for(let r=0;r<7;r++){ const y=110+r*50, t=qRa+r*.08; if(T>=t){ c.fillStyle='#6d4a2c'; c.fillRect(-88,y-2,580,6); } if(T>=q16) for(let k=0;k<16;k++){ const tt=q16+r*.06+k*.012; if(T>=tt){ const z=Math.min(1.08,zoom(T,tt,.25)); chenePd60P(c,-70+k*36.5,y,42*z); } } }
      et(c,T,q7,'7 rangées',100,540,52,BLEU); et(c,T,q16,'de 16 chênes',130,640,52,VERT);
      firminPd60P(c,405,712,.56,{beche:true}); }
    else if(T>=l3){ /* la méthode, toujours la même */
      et(c,T,cPa,'à chaque fois, pareil',520,64,56,ORANGE);
      apprisPd60P(c,T,1,40,200,['ce que je sais'],cSa,{taille:66,coul:'#74c0fc'}); apprisPd60P(c,T,2,40,340,['ce que je cherche'],cCh,{taille:66,coul:'#ffc078'}); apprisPd60P(c,T,3,40,480,['mon calcul'],cCa,{taille:66,coul:'#8ce99a'});
      et(c,T,cSe,`un seul${NBSP}!`,690,480,56,VERT,1);
      chienPd60P(c,880,705,.62,{nez:1,bob:Math.sin(T*7)*4}); firminPd60P(c,1060,705,.66,{panier:false}); }
    else if(T>=l2){ /* 240 − 85 = 155 au marché */
      et(c,T,bMa,'au marché',458,62,54,ORANGE);
      blocPd60P(c,T,b240,120,792,140,92,GRIS,`240${NBSP}g`,{coulTxt:'#fff'});
      blocPd60P(c,T,b85,120,358,284,92,'#ff8787',`85${NBSP}g`); et(c,T,bVe,'vendus',239,436,48,ROSE);
      if(T>=bRe){ blocPd60P(c,T,bRe,358,792,284,92,b155b<=T?'#8ce99a':'#495057',''); ecrire(c,T<b155b?'?':`155${NBSP}g`,575,332,(T<b155b?70:58)*Math.min(1.08,zoom(T,T<b155b?bRe:b155b,.35)),T<b155b?J:NOIR); et(c,T,bRe,'il reste',575,436,48,VERT); }
      ligneTA(c,T,440,550,[['240',bEn],['−',bEn,J],['85',bEn],['=',b155-.05],[`155${NBSP}g`,b155,OK]],100,{maxW:720}); et(c,T,bEn,'j’enlève',440,662,50,ROSE);
      etalPd60P(c,880,1110,560,350); firminPd60P(c,1000,700,.66,{panier:false}); tablePd60P(c,870,1120,560,705); for(const [a,b] of [[910,540],[938,546],[962,538]]) truffePd60P(c,a,b,15); balancePd60P(c,1050,560); }
    else if(T>=l1){ /* 125 + 48 = 173 : je réunis */
      blocPd60P(c,T,aCo,130,787,140,92,GRIS,''); if(T>=aCo) ecrire(c,T<a173b?`en tout${NBSP}: ?`:`173${NBSP}g`,458,188,(T<a173b?60:62)*Math.min(1.08,zoom(T,T<a173b?aCo+.3:a173b,.35)),T<a173b?J:OK);
      blocPd60P(c,T,a125,130,605,284,92,OR,`125${NBSP}g`); blocPd60P(c,T,a48,605,787,284,92,BL,`48${NBSP}g`);
      et(c,T,aMa,'le matin',367,436,48,ORANGE); et(c,T,aAp,'l’après-midi',696,436,48,BLEU);
      if(T>=a125) truffePd60P(c,70,330,30,zoom(T,a125,.3));
      ligneTA(c,T,400,550,[['125',aRe],['+',aRe,J],['48',aRe],['=',a173-.05],[`173${NBSP}g`,a173,OK]],100,{maxW:720}); et(c,T,aRe,'je réunis',400,662,50,VERT);
      chienPd60P(c,895,705,.6,{nez:1,bob:Math.sin(T*7)*4}); firminPd60P(c,1065,705,.66,{panier:false}); }
    else { /* l'accroche : le bois de chênes, Firmin et Filou */
      boisPd60P(c,T); for(const [a,b,r,k] of [[515,676,22,0],[440,708,16,1],[585,704,18,2]]) if(T>=tTu) truffePd60P(c,a,b,r,zoom(T,tTu+k*.15,.3));
      chienPd60P(c,320,612,1.1,{nez:1,bob:Math.sin(T*7)*5}); firminPd60P(c,850,612,.95,{plein:false}); brumePd60P(c,T);
      et(c,T,tFi,'Firmin',520,70,58,BLEU); et(c,T,tTr,'trufficulteur',520,165,54,VERT);
      if(T<tSo) et(c,T,tTu,'des truffes',150,662,52,ROSE); else et(c,T,tSo,'sous la terre',170,662,52,ROSE);
      et(c,T,tFl,'Filou',160,300,56,ORANGE); et(c,T,tSe,`il les sent${NBSP}!`,530,262,54,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Combien de chênes${NBSP}?`,mq1('Combien'),mq1('de',2),mq1('chênes',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['23','vingt-trois'],['112','cent'],['72','soixante-douze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('112 chênes',r112,rCh)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien de grammes',mq2('Combien'),mq2('de',2),mq2('grammes',2)),ph(`par boîte${NBSP}?`,mq2('par'),mq2('boîte'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`27${NBSP}g`,'vingt-sept'],[`675${NBSP}g`,'six'],[`130${NBSP}g`,'cent',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`27${NBSP}g par boîte`,u27,uGr,uGr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tSe+.6,'Résoudre<br>un problème');
  return { clips,FIN,titre:"Le chien du trufficulteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
