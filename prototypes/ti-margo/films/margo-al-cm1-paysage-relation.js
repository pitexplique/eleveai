/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 56 : « Les calèches de la cochère » (micro algebre_relation), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-relation-paysage.json.
   Apolline, cochère. Calèches 1, 2, 3, 5 → chevaux 2, 4, 6, 10 (× 2) ; Étoile a 4 ans de plus que son poulain (1 → 5, 6 → 10).
   Q1 : calèches 2, 3, 5 → passagers 12, 18, 30 ; A + 10, B × 6, C + 6 → B. Q2 : 4 fers par cheval, 36 fers → 9 chevaux ; A 32, B 144, C 9 → C.
   (05b : la lettre B est collée à « Et » dans les instants, « Et B » ; prise à la main.) Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al56P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl56P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAl56P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un CHEVAL de profil, tourné vers la gauche (dir = 1 : vers la droite) : (x, yBas) les sabots, s ; etoile = la tache blanche du front */
function chevalAl56P(c,x,yBas,s,{coul='#adb5bd',crin='#495057',dir=-1,etoile=false,sombre=false}={}){ c.save(); c.translate(x,yBas); c.scale(dir<0?s:-s,s); c.lineJoin='round'; c.lineCap='round';
  const loin=sombre?'#868e96':'rgba(0,0,0,.18)'; c.strokeStyle='#343a40'; c.lineWidth=3;
  for(const lx of [-62,78]){ c.fillStyle=coul; c.beginPath(); c.roundRect(lx-11,-150,22,140,8); c.fill(); c.fillStyle=loin; c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(lx-13,-18,26,18,4); c.fill(); }
  c.strokeStyle=crin; c.lineWidth=18; c.beginPath(); c.moveTo(118,-188); c.quadraticCurveTo(156,-130,140,-62); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(-72,-200); c.lineTo(-142,-300); c.lineTo(-96,-322); c.lineTo(-28,-208); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-168,125,58,0,0,7); c.fill(); c.stroke();
  for(const lx of [-96,100]){ c.fillStyle=coul; c.beginPath(); c.roundRect(lx-12,-150,24,142,8); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(lx-14,-18,28,18,4); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.ellipse(-160,-284,60,27,-.68,0,7); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-197,-254,17,13,-.68,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.moveTo(-132,-318); c.lineTo(-124,-352); c.lineTo(-110,-316); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=crin; c.lineWidth=15; c.beginPath(); c.moveTo(-118,-324); c.lineTo(-52,-212); c.stroke();
  if(etoile){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(-146,-322); c.lineTo(-138,-310); c.lineTo(-146,-298); c.lineTo(-154,-310); c.closePath(); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-154,-298,5,0,7); c.fill(); c.restore(); }
/* La CALÈCHE, tournée vers la gauche : (x, yBas) le sol sous la roue avant, s */
function calecheAl56P(c,x,yBas,s,avant=false){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=4;
  if(!avant){ c.strokeStyle='#5c2d12'; c.lineWidth=10; c.beginPath(); c.moveTo(-40,-150); c.lineTo(-250,-165); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=4;
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(180,-240); c.quadraticCurveTo(250,-330,290,-232); c.closePath(); c.fill();
    c.fillStyle='#862e9c'; c.beginPath(); c.moveTo(-20,-240); c.lineTo(290,-240); c.lineTo(270,-120); c.lineTo(20,-120); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fab005'; c.lineWidth=6; c.beginPath(); c.moveTo(0,-222); c.lineTo(280,-222); c.stroke();
    for(const [wx,r] of [[0,70],[210,92]]){ c.strokeStyle='#5c2d12'; c.lineWidth=12; c.beginPath(); c.arc(wx,-r,r-6,0,7); c.stroke(); c.lineWidth=5; for(let i=0;i<6;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(wx+Math.cos(a)*(r-8),-r+Math.sin(a)*(r-8)); c.lineTo(wx-Math.cos(a)*(r-8),-r-Math.sin(a)*(r-8)); c.stroke(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(wx,-r,12,0,7); c.fill(); } }
  else { c.fillStyle='#5c2d12'; c.beginPath(); c.moveTo(-80,-250); c.lineTo(-8,-250); c.lineTo(-8,-40); c.lineTo(-60,-40); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.fillRect(-80,-256,72,10); }
  c.restore(); }
/* Apolline, la cochère : veste rouge, chapeau noir */
function apollineAl56P(c,x,yBas,s,o={}){ persoAl56P(c,x,yBas,s,{haut:'#c92a2a',bas:'#343a40',peau:'#f1c27d',cheveux:'#b5651d',coupe:'long',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-68,-512,136,14,6); c.roundRect(-42,-572,84,64,8); c.fill(); c.fillStyle='#c92a2a'; c.fillRect(-42,-526,84,12); c.fillStyle='#fab005'; c.beginPath(); c.arc(0,-356,8,0,7); c.arc(0,-310,8,0,7); c.fill(); c.restore(); }
/* Un FER à cheval : (x, y) le centre, w */
function ferAl56P(c,x,y,w,{z=1,coul='#adb5bd'}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z)*w/40; c.scale(k,k); c.lineCap='round';
  c.strokeStyle='#343a40'; c.lineWidth=13; c.beginPath(); c.arc(0,0,14,Math.PI*.78,Math.PI*.22+2*Math.PI); c.stroke(); c.strokeStyle=coul; c.lineWidth=8; c.stroke();
  c.fillStyle='#343a40'; for(const a of [.95,1.25,1.75,2.05]){ c.beginPath(); c.arc(Math.cos(a*Math.PI)*14,Math.sin(a*Math.PI)*14,1.8,0,7); c.fill(); } c.restore(); }
/* Un TABLEAU à deux lignes : x0 = le bord gauche, y0 = le haut ; wl = la colonne des noms, wc = une colonne, h = une ligne ;
   noms = [[texte, t], [texte, t]] ; cases = [[[texte, t, coul], …], […]] ; tG = l'instant du quadrillage */
function tableauAl56P(c,T,x0,y0,wl,wc,h,noms,cases,{taille=80,tn=54,tG=-1e9}={}){ if(T<tG) return; const n=cases[0].length, W=wl+n*wc; c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x0,y0,W,2*h,14); c.moveTo(x0,y0+h); c.lineTo(x0+W,y0+h); for(let i=0;i<n;i++){ c.moveTo(x0+wl+i*wc,y0); c.lineTo(x0+wl+i*wc,y0+2*h); } c.stroke();
  noms.forEach(([s,t],j)=>{ if(T>=t) ecrire(c,s,x0+wl/2,y0+h*(j+.5),tn,j?'#ffc078':'#74c0fc'); });
  cases.forEach((L,j)=>L.forEach(([s,t,coul],i)=>{ if(T>=t) ecrire(c,s,x0+wl+(i+.5)*wc,y0+h*(j+.5),taille*Math.min(1.08,zoom(T,t,.35)),coul||CRAIE.blanc); })); }
/* La flèche courbe d'une ligne à l'autre, à droite d'une case : (x, y0) → (x, y1), texte à côté */
function flAl56P(c,T,t,x,y0,y1,txt,coul=CRAIE.jaune){ if(T<t) return; const u=Math.min(1,(T-t)/.4), y=y0+(y1-y0)*u; c.strokeStyle=c.fillStyle=coul; c.lineWidth=6; c.lineCap='round';
  c.beginPath(); c.moveTo(x,y0); c.quadraticCurveTo(x+26,(y0+y)/2,x,y); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(x,y1+2); c.lineTo(x-12,y1-18); c.lineTo(x+10,y1-16); c.fill(); }
  if(txt) ecrire(c,txt,x+30,(y0+y1)/2,42*Math.min(1.08,zoom(T,t,.35)),coul,'left'); }
/* Une COCHE verte dessinée */
function cocheAl56P(c,T,t,x,y){ if(T<t) return; const k=Math.min(1.08,zoom(T,t,.35)); c.save(); c.translate(x,y); c.scale(k,k); c.strokeStyle=CRAIE.ok; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(-22,0); c.lineTo(-6,18); c.lineTo(24,-20); c.stroke(); c.restore(); }
/* L'ALLÉE du château */
function alleeAl56P(c){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff3bf'; c.fillRect(840,170,300,400);
  c.fillStyle='#f1e3c2'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(860,240,280,330); c.fill(); c.stroke(); for(const tx of [840,1110]){ c.beginPath(); c.rect(tx,190,70,380); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(tx-10,192); c.lineTo(tx+35,90); c.lineTo(tx+80,192); c.closePath(); c.fill(); c.fillStyle='#f1e3c2'; }
  c.fillStyle='#74c0fc'; for(let i=0;i<3;i++) for(let j=0;j<2;j++){ c.beginPath(); c.roundRect(935+i*62,290+j*110,34,62,12); c.fill(); }
  c.fillStyle='#69b34c'; c.fillRect(-140,560,1340,260); c.fillStyle='#e9d8a6'; c.beginPath(); c.moveTo(-140,580); c.lineTo(1200,560); c.lineTo(1200,700); c.lineTo(-140,760); c.closePath(); c.fill();
  c.fillStyle='#2f9e44'; for(const [tx,r] of [[-60,80],[720,70]]){ c.fillStyle='#5c3d1e'; c.fillRect(tx-10,470,20,100); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(tx,450,r,0,7); c.fill(); } }

FILMS['relation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.905, '01-tableau':11.65, '02-regle':10.095, '03-de-plus':13.645, '04-question':21.27, '04b-reponse':18.505, '05-question':19.995, '05b-reponse':19.19, '06-appris':10.945, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['relation'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Apolline')-.08, tCo=m0('cochère'), tPro=m0('promène'), tBr=m0('brosse');
  const t1=m1('Une'), t2=m1('deux'), tD2=m1('Deux',2), t4=m1('quatre'), t3=m1('Trois'), t6=m1('six'), t5=m1('cinq'), t10=m1('Dix');
  const tRg=m2('règle'), tNb=m2('nombre'), tDF=m2('deux'), tCal=m2('calèches'), tCol=m2('colonne'), tBon=m2('bonne');
  const tAut=m3('Autre'), tJum=m3('jument'), tQ=m3('quatre'), tPl=m3('plus'), tPou=m3('poulain'), tPou2=m3('poulain',2), tUn=m3('un'), tE2=m3('Étoile',2), tC5=m3('cinq'), tSix=m3('six'), tDix=m3('dix'), tEc=m3("l'écart"), tQ4=m3('quatre',2);
  const tD2Q=mq1('Deux'), t12Q=mq1('douze'), t3Q=mq1('Trois'), t18Q=mq1('dix-huit'), t5Q=mq1('Cinq'), t30Q=mq1('trente'), tComQ=mq1('Comment'), tPasQ=mq1('passagers',2);
  const R1=w=>lettreT('04b-reponse',w), tR2=mr1('Deux'), tRf1=mr1('fois'), tR6=mr1('six'), tR12=mr1('douze'), tR3=mr1('Trois'), tRf2=mr1('fois',2), tR6b=mr1('six',2), tR18=mr1('dix-huit'), tR5=mr1('Cinq'), tRf3=mr1('fois',3), tR6c=mr1('six',3), tR30=mr1('trente'), tRtr=mr1('trois',2), tR18b=mr1('dix-huit',2), tRdo=mr1('donne'), tR12b=mr1('douze',2);
  const tUnQ=mq2('Un'), tChQ=mq2('cheval'), t4Q=mq2('quatre'), tFeQ=mq2('fers'), tMar=mq2('maréchal-ferrant'), t36Q=mq2('trente-six'), tFe2=mq2('fers',2), tComb2=mq2('Combien'), tChx=mq2('chevaux');
  const R2=w=>lettreT('05b-reponse',w), tNo=mr2('nombre'), tQf=mr2('quatre'), tCb=mr2('Combien'), tFo=mr2('fois',2), tQ4b=mr2('quatre',2), t36=mr2('trente-six'), t9=mr2('Neuf'), tEnl=mr2('enlève'), tChv=mr2('cheval'), LB2=A['05b-reponse']+14.71, tMul=mr2('multiplie'), tImp=mr2('impossible');
  const tA1=mA('cherche'), tA2=mA("J'écris"), tA3=mA('vérifie'), rep1=tR2-.12, rep2=tNo-.12;
  const XC=[290,470,650,830];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'la règle',520,66,62,ORANGE); apprisAl56P(c,T,1,-30,200,['fois plus, ou de plus ?'],tA1,{taille:72,coul:'#74c0fc'});
      apprisAl56P(c,T,2,-30,350,["j'écris la règle",'avec une phrase'],tA2,{taille:72});
      apprisAl56P(c,T,3,-30,565,['elle doit marcher','pour chaque colonne'],tA3,{taille:72,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* ? × 4 = 36 ; 36 ÷ 4 = 9 */
      ligneTA(c,T,205,80,[['?',rep2+.1,J],['×',tQf,J],['4',tQf+.15],['=',t36-.4],['36',t36-.3]],100,{maxW:520});
      ligneTA(c,T,205,200,[['36',t9-.6],['÷',t9-.45,J],['4',t9-.3],['=',t9-.05],['9',t9,OK]],100,{maxW:520});
      for(let g=0;g<9;g++){ const gx=205+((g<5?g:g-5)-(g<5?2:1.5))*96, gy=g<5?315:418, tg=t9+.15+g*.12; if(T>=tg){ c.strokeStyle=CRAIE.ok; c.lineWidth=4; c.beginPath(); c.roundRect(gx-40,gy-40,80,80,18); c.stroke(); }
        for(let k=0;k<4;k++) ferAl56P(c,gx+(k%2-.5)*36,gy+(Math.floor(k/2)-.5)*36,30); }
      piegeTA(c,T,'A',-54,560,['36 − 4'],R2('A'),tEnl,tChv+.4,{taille:58}); piegeTA(c,T,'B',-54,660,['36 × 4'],LB2,tMul,tImp+.4,{taille:58}); }
    else if(T>=q2){ /* 4 fers par cheval, 36 fers */
      ligneTA(c,T,205,72,[['1',tUnQ],['cheval',tChQ],[':',t4Q-.1],['4',t4Q,J],['fers',tFeQ]],72,{maxW:540});
      for(let k=0;k<4;k++) ferAl56P(c,85+k*84,165,60,{z:zoom(T,tFeQ+k*.08,.25)});
      for(let k=0;k<36;k++) ferAl56P(c,205+(k%12-5.5)*40,262+Math.floor(k/12)*54,34,{z:zoom(T,t36Q+k*.03,.25)});
      ligneTA(c,T,205,505,[['36',t36Q,J],['fers',tFe2],[':',tComb2-.1],['?',tComb2,J],['chevaux',tChx]],70,{maxW:520});
      apollineAl56P(c,40,1030,.8); }
    else if(T>=rep1){ /* × 6 */
      ligneTA(c,T,205,90,[['2',tR2],['×',tRf1,J],['6',tR6],['=',tR12-.05],['12',tR12]],92,{maxW:520});
      ligneTA(c,T,205,200,[['3',tR3],['×',tRf2,J],['6',tR6b],['=',tR18-.05],['18',tR18]],92,{maxW:520});
      ligneTA(c,T,205,310,[['5',tR5],['×',tRf3,J],['6',tR6c],['=',tR30-.05],['30',tR30,OK]],92,{maxW:520});
      piegeTA(c,T,'A',-54,470,['3 + 10 = 13','pas 18'],R1('A'),tRtr,tR18b+.5,{taille:54}); piegeTA(c,T,'C',-54,630,['2 + 6 = 8','pas 12'],R1('C'),tRdo,tR12b+.4,{taille:54}); }
    else if(T>=q1){ /* calèches → passagers : quelle règle ? */
      tableauAl56P(c,T,-88,45,232,116,130,[['calèches',q1],['passagers',q1]],[[['2',tD2Q],['3',t3Q],['5',t5Q]],[['12',t12Q],['18',t18Q],['30',t30Q]]],{taille:60,tn:42,tG:q1});
      ligneTA(c,T,205,400,[['Quelle',tComQ],['règle',tComQ+.2],['?',tComQ+.4,J]],76,{maxW:500});
      apollineAl56P(c,40,1010,.8); }
    else if(T>=l3){ /* Étoile a 4 ans de plus */
      et(c,T,tPl,'Étoile : 4 ans de plus',300,90,54,ROSE);
      tableauAl56P(c,T,-80,190,270,200,140,[['poulain',tPou2],['Étoile',tE2]],[[['1 an',tUn],['6 ans',tSix]],[['5 ans',tC5],['10 ans',tDix]]],{taille:54,tn:54,tG:tPou2});
      flAl56P(c,T,tQ4,352,290,370,''); flAl56P(c,T,tQ4+.25,552,290,370,'');
      et(c,T,tEc,"l'écart : 4 ans",260,580,56,VERT);
      chevalAl56P(c,760,660,.62,{coul:'#a0522d',crin:'#3b2314'}); chevalAl56P(c,980,660,.95,{coul:'#8b4513',crin:'#2b1a0e',etoile:true}); }
    else if(T>=l2){ /* × 2, pour chaque colonne */
      tableauAl56P(c,T,-80,40,280,180,140,[['calèches',l2],['chevaux',l2]],[[['1',l2],['2',l2],['3',l2],['5',l2]],[['2',l2],['4',l2],['6',l2],['10',l2]]],{taille:80,tn:54}); et(c,T,tDF,'× 2',1040,180,62,ORANGE);
      XC.forEach((x,i)=>{ flAl56P(c,T,tDF+i*.12,x+60,136,212,''); cocheAl56P(c,T,tCol+i*.2,x,365); });
      if(T>=tNb){ ecrire(c,'Le nombre de chevaux est',520,480,56,CRAIE.blanc); } if(T>=tDF) ecrire(c,'2 fois le nombre de calèches.',520,570,56,CRAIE.blanc);
      et(c,T,tBon,"c'est la bonne !",520,662,52,VERT); }
    else if(T>=l1){ /* le tableau des calèches */
      calecheAl56P(c,500,215,.42); chevalAl56P(c,365,215,.4,{sombre:true}); chevalAl56P(c,330,215,.4);
      tableauAl56P(c,T,-80,300,280,180,140,[['calèches',t1],['chevaux',t2]],[[['1',t1],['2',tD2],['3',t3],['5',t5]],[['2',t2],['4',t4],['6',t6],['10',t10,OK]]],{taille:80,tn:54,tG:l1}); }
    else { /* l'accroche : l'allée du château */
      alleeAl56P(c); chevalAl56P(c,300,610,.95,{coul:'#868e96',crin:'#343a40',sombre:true}); calecheAl56P(c,600,640,1); apollineAl56P(c,560,600,.72,{brasG:[[-100,-300],[-150,-282]],brasD:[[96,-296],[60,-250]]}); calecheAl56P(c,600,640,1,true); chevalAl56P(c,250,640,.95,{coul:'#adb5bd',crin:'#495057'});
      c.strokeStyle='#5c2d12'; c.lineWidth=3; c.beginPath(); c.moveTo(560-150*.72,600-282*.72); c.lineTo(84,398); c.stroke();
      et(c,T,finTitre+.08,'Apolline',20,62,58,BLEU); et(c,T,tCo,'cochère',80,160,52,VERT); if(T<tBr) et(c,T,tPro,'promène les visiteurs',230,262,44,ORANGE); else et(c,T,tBr,'brosse ses chevaux',220,262,46,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Quelle',tComQ),ph(`règle${NBSP}?`,mq1('passer'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['+ 10','ajoute'],['× 6','multiplie'],['+ 6','ajoute',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`× 6`,tR6)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien',tComb2),ph(`de chevaux${NBSP}?`,mq2('de',2),tChx)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['32','trente-deux'],['144','cent'],['9','neuf']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`9${NBSP}chevaux`,t9)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tCol+.6,'Trouver<br>la règle');
  return { clips,FIN,titre:"Les calèches de la cochère",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
