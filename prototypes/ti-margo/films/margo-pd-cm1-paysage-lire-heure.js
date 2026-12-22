/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 65 : « La montre du guide de la baie » (micro duree_lire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-lire-heure-paysage.json.
   Corentin, guide de baie (pieds nus, sac au dos, grande montre). Leçons : 8 h 20 (petite entre 8 et 9 ; grande sur le 4 : 4 × 5 = 20) ; 10 h 45 = onze heures moins le quart.
   Q1 : petite entre 7 et 8, grande sur le 8 → B 7 h 40 (A 8 h 40 : l'heure suivante ; C 7 h 08 : pas de 5 en 5). Q2 : l'après-midi, petite juste après le 4, grande sur le 3 → A 16 h 15 (B 4 + 10 ; C aiguilles échangées).
   Horloges : horlogeDO {h, m} (la petite avance avec les minutes), petite BLEUE, grande ROUGE. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd65P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd65P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd65P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* L'HORLOGE dont les CHIFFRES restent lisibles : horlogeDO, puis chaque chiffre redessiné PAR-DESSUS les aiguilles, sur un petit disque du fond
   (un petit disque du fond sous le chiffre que montre la grande aiguille : elle passe SOUS ce chiffre), avec les nombres qui brillent (nb), puis le bouchon central. Mêmes réglages que horlogeDO. */
function horlogePd65P(c,x,y,r,o={}){ horlogeDO(c,x,y,r,o); const z=o.z??1, nombres=o.nombres||'tous'; if(z<=0||nombres==='aucun') return; const k=Math.min(1.12,z), nb=o.nb||{}, fond=o.fond||'#fffdf5';
  c.save(); c.translate(x,y); c.scale(k,k); const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11], tf=Math.round(r*(nombres==='quarts'?.26:.2));
  const vm=(o.vis&&o.vis.m!=null)?o.vis.m:1, gm=vm<=0?null:(o.h!=null?(((o.h*60+(o.m||0))%60)/5):(o.nm??null));
  c.font=`800 ${tf}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(const n of nums){ const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, l=Math.min(1,nb[n]||0);
    if(gm!==null&&Math.abs(((gm-n)%12+18)%12-6)<.6){ c.fillStyle=fond; c.beginPath(); c.arc(px,py,r*(nombres==='quarts'?.17:.13),0,7); c.fill(); }
    if(l>.05){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(String(n),px,py+r*.01); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
/* La MONTRE de Corentin, de face : horlogeDO (x, y, r) et son bracelet de cuir (br = longueur d'un brin, en r) ; o = les réglages de horlogeDO */
function montrePd65P(c,x,y,r,o={},br=.46){ const z=o.z??1; if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); const w=r*.74, a=r*.9, L=r*1.1+r*br;
  c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2c12'; c.lineWidth=Math.max(2,r*.025);
  for(const sg of [-1,1]){ c.beginPath(); if(sg<0) c.roundRect(-w/2,-L,w,L-a,r*.08); else c.roundRect(-w/2,a,w,L-a,r*.08); c.fill(); c.stroke(); }
  c.strokeStyle='rgba(255,236,200,.55)'; c.lineWidth=Math.max(1.5,r*.012); c.setLineDash([r*.04,r*.03]); for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*(w/2-r*.06),-L+r*.05); c.lineTo(sg*(w/2-r*.06),-a); c.moveTo(sg*(w/2-r*.06),a); c.lineTo(sg*(w/2-r*.06),L-r*.05); c.stroke(); } c.setLineDash([]);
  c.fillStyle='#4a2c12'; for(let i=1;i<=2;i++){ const yy=a+(L-a)*i/3; if(yy<L-r*.06){ c.beginPath(); c.arc(0,yy,r*.03,0,7); c.fill(); } }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=Math.max(2,r*.02); c.beginPath(); c.roundRect(r*1.06,-r*.1,r*.14,r*.2,r*.04); c.fill(); c.stroke(); c.restore();
  horlogePd65P(c,x,y,r,{coque:'#868e96',...o}); }
/* CORENTIN, le guide : t-shirt orange, sac à dos vert, PIEDS NUS, la montre au poignet gauche ; leve = 0 → 1 (il lève le bras pour regarder sa montre) */
function corentinPd65P(c,x,yBas,s,{leve=0,lueurMontre=0}={}){ const P='#e0ac69';
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.roundRect(-82,-398,164,176,30); c.fill(); c.stroke(); c.restore();
  const co=[-92-8*leve,-290-40*leve], ma=[-58+10*leve,-236-196*leve];
  persoPd65P(c,x,yBas,s,{haut:'#f08c00',bas:'#1864ab',bottes:P,peau:P,cheveux:'#6b3f1d',coupe:'court',brasG:[co,ma]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#1b5e20'; c.lineWidth=12; c.lineCap='round'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*34,-400); c.lineTo(sg*38,-300); c.stroke(); }
  c.fillStyle='#d9a066'; for(const sg of [-1,1]) for(const k of [0,9,18]){ c.beginPath(); c.arc(sg*(18+k),-4,4,0,7); c.fill(); }
  const mx=co[0]+(ma[0]-co[0])*.72, my=co[1]+(ma[1]-co[1])*.72;
  if(lueurMontre>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueurMontre)})`; c.beginPath(); c.arc(mx,my,30,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fffdf5'; c.beginPath(); c.arc(mx,my,12,0,7); c.fill();
  c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx+5,my+3); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=2; c.beginPath(); c.moveTo(mx,my); c.lineTo(mx+2,my-10); c.stroke(); c.restore(); }
/* Un MARCHEUR du groupe (plus loin, plus petit) : bonnet ou casquette de couleur, petit sac */
function marcheurPd65P(c,x,yBas,s,haut,peau,chev,sac){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle=sac; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-76,-392,152,150,26); c.fill(); c.stroke(); c.restore();
  persoPd65P(c,x,yBas,s,{haut,bas:'#495057',bottes:'#343a40',peau,cheveux:chev,coupe:'court'}); }
/* Un PHOQUE qui dort, couché sur le sable : (x, yBas), s ; sens = 1 (tête à droite) ou -1 ; souffle = respiration */
function phoquePd65P(c,x,yBas,s,sens=1,souffle=0){ c.save(); c.translate(x,yBas); c.scale(sens*s,s*(1+.03*Math.sin(souffle))); c.lineJoin='round';
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-92,-10); c.lineTo(-112,-26); c.lineTo(-104,-4); c.lineTo(-114,8); c.lineTo(-88,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-90,-2); c.quadraticCurveTo(-80,-40,-10,-44); c.quadraticCurveTo(50,-46,68,-34); c.quadraticCurveTo(84,-22,80,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(-6,-6,62,8,0,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(76,-34,26,0,7); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(98,-30,12,10,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(106,-33,4,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.arc(82,-42,7,.15*Math.PI,.85*Math.PI); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=1.5; for(const k of [-4,0,4]){ c.beginPath(); c.moveTo(100,-28+k*.5); c.lineTo(124,-30+k*2); c.stroke(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(30,-2,22,8,-.3,0,7); c.fill(); c.stroke(); c.restore(); }
/* La BAIE à marée basse : ciel, mer au loin (elle revient : u 0 → 1), immense plage, banc de sable ; T fait bouger les vagues */
function baiePd65P(c,T,u=0){ c.fillStyle='#bde0fe'; c.fillRect(-140,-60,1340,320); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(80,70,44,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.85)'; for(const [a,b] of [[330,70],[760,50],[1010,110]]){ c.beginPath(); c.ellipse(a,b,70,20,0,0,7); c.ellipse(a+40,b-12,46,18,0,0,7); c.fill(); }
  const yM=236+60*u; c.fillStyle='#3d8bc4'; c.fillRect(-140,170,1340,yM-170); c.fillStyle='#74b4e0'; c.fillRect(-140,170,1340,14);
  c.fillStyle='#f1d6a0'; c.fillRect(-140,yM,1340,860-yM);
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); for(let x=-140;x<=1200;x+=10){ const y=yM+5*Math.sin(x/38+T*2.2); x===-140?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
  c.fillStyle='rgba(116,180,224,.35)'; for(const [a,b,w] of [[120,420,160],[560,470,220],[980,560,190],[300,620,150]]){ c.beginPath(); c.ellipse(a,b,w,18,0,0,7); c.fill(); }
  c.strokeStyle='rgba(166,124,62,.35)'; c.lineWidth=3; for(let k=0;k<7;k++){ const y=330+k*62; c.beginPath(); for(let x=-140;x<=1200;x+=20){ const yy=y+6*Math.sin(x/30+k); x===-140?c.moveTo(x,yy):c.lineTo(x,yy); } c.stroke(); }
  c.fillStyle='#e9c98d'; c.strokeStyle='#c9a46a'; c.lineWidth=3; c.beginPath(); c.ellipse(950,396,240,40,0,0,7); c.fill(); c.stroke(); }
/* Des PAS dans le sable mouillé, de (x0, y0) à (x1, y1) */
function pasPd65P(c,x0,y0,x1,y1,n){ c.fillStyle='rgba(140,100,50,.35)'; for(let i=0;i<n;i++){ const u=i/(n-1), x=x0+(x1-x0)*u, y=y0+(y1-y0)*u+(i%2?9:-9), s=.6+.4*u; c.beginPath(); c.ellipse(x,y,9*s,5*s,0,0,7); c.fill(); } }
/* Un SOLEIL : (x, y), r, couleur */
function soleilPd65P(c,x,y,r,coul){ c.save(); c.fillStyle=coul; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); for(let i=0;i<10;i++){ const a=i/10*2*Math.PI; c.beginPath(); c.moveTo(x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8)); c.lineTo(x+Math.cos(a)*(r+20),y+Math.sin(a)*(r+20)); c.stroke(); } c.restore(); }

FILMS['lire-heure']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.245, '01-petite':8.91, '02-grande':11.63, '03-moins-le-quart':11.375, '04-question':20.145, '04b-reponse':16.905, '05-question':19.465, '05b-reponse':16.975, '06-appris':9.4, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['lire-heure'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Corentin')-.08, tGu=m0('guide'), tMa=m0('marcheurs'), tPh=m0('phoques'), tRev=m0('revient'), tReg=m0('regarde'), tMo=m0('montre',2);
  /* 01 : 8 h 20, la petite */
  const aPe=m1('petite'), aHe=m1('heures'), a8=m1('huit'), a9=m1('neuf'), a8b=m1('huit',2), aQq=m1('quelques');
  /* 02 : 8 h 20, la grande */
  const bGr=m2('grande'), bMi=m2('minutes'), b5=m2('cinq'), b4=m2('quatre'), b4b=m2('quatre',2), bF=m2('fois'), b5b=m2('cinq',2), b20=m2('vingt'), b8=m2('huit'), bH=m2('heures'), b20b=m2('vingt',2);
  /* 03 : 10 h 45 = onze heures moins le quart */
  const cGr=m3('grande'), c9=m3('neuf'), c45=m3('quarante-cinq'), cPe=m3('petite'), c11=m3('onze'), c10=m3('Dix'), cH=m3('heures'), c45b=m3('quarante-cinq',2), c11b=m3('onze',2), cMo=m3('moins'), cQu=m3('quart');
  /* Q1 : 7 h 40 */
  const dMat=mq1('matin'), dPe=mq1('petite'), dGr=mq1('grande'), dQu=mq1('Quelle');
  /* R1 */
  const R1=w=>lettreT('04b-reponse',w), rep1=mr1('la')-.12, ePe=mr1('petite'), e8=mr1('huit'), e7=mr1('sept'), eH=mr1('heures'), eGr=mr1('grande'), e8b=mr1('huit',2), e40=mr1('quarante'), e7b=mr1('sept',2), eH2=mr1('heures',2), e40b=mr1('quarante',2), eA=R1('A'), ePr=mr1('prend'), eSu=mr1('suivante'), eC=R1('C'), eOu=mr1('oublie'), e5=mr1('cinq',2);
  /* Q2 : 16 h 15 */
  const fAm=mq2("l'après-midi"), fPe=mq2('petite'), fGr=mq2('grande'), fQu=mq2('Quelle');
  /* R2 */
  const R2=w=>lettreT('05b-reponse',w), rep2=mr2("l'après-midi")-.12, g4=mr2('quatre'), gP=mr2('plus'), g12=mr2('douze',2), g16=mr2('seize'), gGr=mr2('grande'), g3=mr2('trois'), g15=mr2('quinze'), g16b=mr2('seize',2), gH=mr2('heures',2), g15b=mr2('quinze',2), gB=R2('B'), gAj=mr2('ajoute'), g12c=mr2('douze',3), gC=R2('C'), gEc=mr2('échange'), gAi=mr2('aiguilles');
  const tA1=mA('petite'), tA2=mA('grande'), tA3=mA("l'après-midi"), tA12=mA('douze');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'lire l’heure',470,52,60,ORANGE);
      apprisPd65P(c,T,1,-30,140,[`la petite aiguille${NBSP}:`,'les heures'],tA1,{taille:62,coul:HB});
      apprisPd65P(c,T,2,-30,340,[`la grande${NBSP}:`,`les minutes, de 5${NBSP}en${NBSP}5`],tA2,{taille:62,coul:MR});
      apprisPd65P(c,T,3,-30,540,[`l’après-midi${NBSP}:`,`j’ajoute 12`],tA3,{taille:62,coul:'#ffd43b'});
      /* 8 h 20 : la petite entre le 8 et le 9, la grande sur le 4 */
      horlogePd65P(c,995,390,125,{h:8,m:20,lueur:{h:T<tA2?lu(T,tA1):0,m:T<tA3?lu(T,tA2):0}}); }
    else if(T>=rep2){ /* 16 h 15 : le cadran montre 4 h 15 */
      montrePd65P(c,70,172,138,{h:4,m:15,lueur:{h:lu(T,g4)*(T<gGr?1:0),m:lu(T,gGr)},nb:{4:T<gGr?lu(T,g4):0,3:lu(T,g3)}},.03); /* 4 h 15 */
      ligneTA(c,T,372,72,[['4',g4,HB],['+',gP,J],['12',g12]],80,{maxW:270}); ligneTA(c,T,372,180,[['=',g16-.05],['16',g16,HB],['h',mr2('heures'),HB]],80,{maxW:270});
      ligneTA(c,T,215,378,[['3',g3,MR],['×',g15-.15,J],['5',g15-.15],['=',g15-.05],['15',g15,MR]],92,{maxW:560});
      ligneTA(c,T,215,478,[['16',g16b,OK],['h',gH,OK],['15',g15b,OK]],100,{maxW:560});
      piegeTA(c,T,'B',-54,580,['4 + 10'],gB,gAj,g12c+.3,{taille:56,faux:true}); piegeTA(c,T,'C',-54,672,['aiguilles échangées'],gC,gEc,gAi+.3,{taille:50}); }
    else if(T>=q2){ /* l'après-midi : petite juste après le 4, grande sur le 3 (4 h 15) */
      soleilPd65P(c,470,120,30,'#ff922b'); corentinPd65P(c,12,700,.6,{leve:1});
      montrePd65P(c,272,330,165,{h:4,m:15},.4); /* 4 h 15 : la petite juste après le 4, la grande pile sur le 3 */
      et(c,T,fAm,'l’après-midi',320,662,52,ORANGE); }
    else if(T>=rep1){ /* 7 h 40 */
      montrePd65P(c,70,172,138,{h:7,m:40,lueur:{h:T<eGr?lu(T,ePe):0,m:lu(T,eGr)},nb:{8:T<eGr?lu(T,e8):lu(T,e8b)}},.03); /* 7 h 40 */
      ligneTA(c,T,372,140,[[`7${NBSP}h`,e7,HB]],100);
      ligneTA(c,T,215,378,[['8',e8b,MR],['×',e40-.15,J],['5',e40-.15],['=',e40-.05],['40',e40,MR]],92,{maxW:560});
      ligneTA(c,T,215,478,[['7',e7b,OK],['h',eH2,OK],['40',e40b,OK]],100,{maxW:560});
      piegeTA(c,T,'A',-54,582,[`8 heures${NBSP}:`,`pas encore${NBSP}!`],eA,ePr,eSu+.3,{taille:50}); piegeTA(c,T,'C',-54,682,['8 n’est pas 8 min'],eC,eOu,e5+.3,{taille:50}); }
    else if(T>=q1){ /* ce matin : petite entre le 7 et le 8, grande sur le 8 (7 h 40) */
      soleilPd65P(c,470,72,28,'#ffd43b'); corentinPd65P(c,12,700,.6,{leve:1});
      montrePd65P(c,272,330,165,{h:7,m:40},.4); /* 7 h 40 : la petite aux 2/3 entre le 7 et le 8, la grande pile sur le 8 */
      et(c,T,dMat,'ce matin',320,662,52,ORANGE); }
    else if(T>=l3){ /* 10 h 45 : onze heures moins le quart */
      montrePd65P(c,300,370,210,{h:10,m:45,lueur:{m:T<cPe?lu(T,cGr):0,h:lu(T,cPe)},nb:{9:T<cPe?lu(T,c9):0,11:lu(T,c11)},secteur:T>=cQu?{de:45,a:60,u:lu(T,cQu,.6),coul:'rgba(116,192,252,.5)'}:null});
      ligneTA(c,T,880,130,[['9',c9,MR],['×',c45-.15,J],['5',c45-.15],['=',c45-.05],['45',c45,MR]],100,{maxW:470});
      ligneTA(c,T,880,300,[['10',c10,HB],['h',cH],['45',c45b,MR]],116,{maxW:470});
      if(T>=c11b){ ecrire(c,'onze heures',880,470,64*Math.min(1.08,zoom(T,c11b,.35)),J); } if(T>=cMo){ ecrire(c,'moins le quart',880,560,64*Math.min(1.08,zoom(T,cMo,.35)),J); } }
    else if(T>=l2){ /* 8 h 20 : la grande sur le 4 */
      const a=T<b5?0:T<bF?5:5+15*lu(T,bF,b20-bF);
      montrePd65P(c,300,370,210,{h:8,m:20,lueur:{m:lu(T,bGr)},nb:{4:lu(T,b4)},secteur:a>0?{de:0,a,u:T<bF?lu(T,b5,.5):1,coul:'rgba(255,135,135,.45)'}:null});
      { const [x1,y1]=placeNombreDO(300,370,286/.72,1), [x4,y4]=placeNombreDO(300,370,286/.72,4);
        if(T>=b5) ecrire(c,`5${NBSP}min`,x1+14,y1,46*Math.min(1.08,zoom(T,b5,.35)),'#ffa94d'); if(T>=b20) ecrire(c,`20${NBSP}min`,x4+40,y4+12,46*Math.min(1.08,zoom(T,b20,.35)),'#ffa94d'); }
      if(T>=bMi){ ecrire(c,'grande aiguille',880,120,54,MR); ecrire(c,'= les minutes',880,190,54,MR); }
      ligneTA(c,T,880,340,[['4',b4b,MR],['×',bF,J],['5',b5b],['=',b20-.05],['20',b20,MR]],100,{maxW:470});
      ligneTA(c,T,880,520,[['8',b8,HB],['h',bH,OK],['20',b20b,MR]],124,{maxW:470}); }
    else if(T>=l1){ /* 8 h 20 : la petite entre le 8 et le 9 */
      montrePd65P(c,300,370,210,{h:8,m:20,lueur:{h:lu(T,aPe)},nb:{8:lu(T,a8),9:lu(T,a9)}});
      if(T>=aHe){ ecrire(c,'petite aiguille',880,130,54,HB); ecrire(c,'= les heures',880,200,54,HB); }
      et(c,T,a8b,'8 heures',880,360,66,BLEU); if(T>=aQq) ecrire(c,'et quelques minutes',880,490,50*Math.min(1.08,zoom(T,aQq,.35)),'#ffa94d'); }
    else { /* l'accroche : la baie à marée basse */
      baiePd65P(c,T,lu(T,tRev,2.5)); pasPd65P(c,-60,690,190,700,9);
      for(const [x,y,s,sg] of [[1055,382,.72,-1],[835,390,.8,1],[960,424,.66,1]]) phoquePd65P(c,x,y,s,sg,T*1.6+x);
      if(T>=tPh) for(const [x,y] of [[935,330],[1060,326]]){ c.fillStyle='rgba(255,255,255,.9)'; c.font='800 26px "Segoe UI"'; c.textAlign='center'; c.fillText('z',x+6*Math.sin(T*2),y-((T*14)%24)); }
      marcheurPd65P(c,450,600,.44,'#e64980','#f1c27d','#b5651d','#1c7ed6'); marcheurPd65P(c,540,592,.43,'#7048e8','#8d5524','#1a1008','#f59f00'); marcheurPd65P(c,625,600,.44,'#12b886','#c68642','#212529','#e03131'); marcheurPd65P(c,705,594,.42,'#fab005','#f1c27d','#d9a441','#495057');
      const lv=lu(T,tReg,.6); corentinPd65P(c,250,700,.8,{leve:lv,lueurMontre:T>=tMo?lu(T,tMo):0});
      if(T<tReg) et(c,T,finTitre+.08,'Corentin',250,222,58,BLEU); else et(c,T,tMo,'sa montre',250,222,58,ROSE,1);
      et(c,T,tGu,'guide',45,440,54,VERT); et(c,T,tMa,'les marcheurs',635,298,52,ORANGE); et(c,T,tPh,'les phoques',960,210,52,BLEU);
      et(c,T,tRev,`la mer revient${NBSP}!`,600,90,54,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Quelle heure est-il${NBSP}?`,dQu,mq1('heure'),mq1('est-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`8${NBSP}h${NBSP}40`,'huit',3],[`7${NBSP}h${NBSP}40`,'sept',2],[`7${NBSP}h${NBSP}08`,'sept',3]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`7${NBSP}h${NBSP}40`,e7b)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Quelle heure est-il${NBSP}?`,fQu,mq2('heure'),mq2('est-il'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`16${NBSP}h${NBSP}15`,'seize'],[`14${NBSP}h${NBSP}15`,'quatorze'],[`15${NBSP}h${NBSP}20`,'quinze',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`16${NBSP}h${NBSP}15`,g16b)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+9,'Lire<br>l’heure');
  return { clips,FIN,titre:"La montre du guide de la baie",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
