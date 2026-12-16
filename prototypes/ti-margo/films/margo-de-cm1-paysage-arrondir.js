/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 11 : « Les plaques du marbrier », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-arrondir-paysage.json.
   Samuel, marbrier, arrondit les longueurs de ses plaques au mètre près : 2,7 → 3 (dixièmes 5 à 9, je monte) ; 2,3 → 2 (dixièmes 0 à 4, je garde).
   Q1 : 4,6 m ? A 4 m, B 6 m, C 5 m → C. Q2 : 1,4 m ? A 2 m, B 1 m, C 1,5 m → B. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De11P).
   ============================================================ */

/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe11P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe11P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe11P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe11P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe11P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe11P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe11P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection */
function persoDe11P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); const d=Math.sin(t*3)*8;
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,42,190,8); c.roundRect(6,-210,42,190,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-58,-26,54,26,10); c.roundRect(4,-26,54,26,10); c.fill();
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke();
    c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-262); c.lineTo(44,-262); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD?[brasD[0],[brasD[1][0]+d,brasD[1][1]]]:[[92,-290],[62+d,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*54,-378); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  c.fillStyle=cheveux; if(coiffe==='long'){ c.beginPath(); c.roundRect(-48,-492,96,96,30); c.fill(); } if(coiffe==='chignon'){ c.beginPath(); c.arc(0,-524,24,0,7); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  if(lunettes){ c.fillStyle='rgba(165,216,255,.45)'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(-33,-480,66,30,12); c.fill(); c.stroke(); }
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-447,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La DROITE de l'arrondi : 10 pas entre deux entiers a et a+1 ; le nombre « txt » au pas i (instant tN) ; à tF deux flèches : la courte (verte) vers l'entier le plus proche, la longue (grise) vers l'autre */
function droiteDe11P(c,T,x0,x1,y,a,i,txt,{t=0,tN=0,tF=1e9,taille=64}={}){ if(T<t) return; const xD=droiteNA(c,T,x0,x1,y,10,{ecrits:{0:String(a),10:String(a+1)},taille,lueurs:{[i>=5?10:0]:T>=tF?1:0}});
  const xi=xD(i); if(T>=tN){ const z=zoom(T,tN,.4); c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(xi,y,15*Math.min(1.1,z),0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.stroke(); decimalND(c,txt,xi,y-taille*1.05,taille*1.15,{coul:CRAIE.jaune,z}); }
  if(T<tF) return; const u=Math.min(1,(T-tF)/.7), yF=y+48, fl=(xb,coul,lw)=>{ const s=Math.sign(xb-xi), xe=xi+(xb-xi)*u; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(xi+s*8,yF); c.lineTo(xe-s*lw*1.6,yF); c.stroke();
    c.beginPath(); c.moveTo(xe,yF); c.lineTo(xe-s*lw*2.6,yF-lw*1.7); c.lineTo(xe-s*lw*2.6,yF+lw*1.7); c.closePath(); c.fill(); };
  fl(xD(i>=5?0:10)+(i>=5?34:-34),'#adb5bd',7); fl(xD(i>=5?10:0)+(i>=5?-34:34),CRAIE.ok,11); }
/* Une PLAQUE de marbre blanc veiné : (x, y) = le coin haut gauche, w × h ; ep = la tranche */
function marbreDe11P(c,x,y,w,h,ep=14){ c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x+ep*.6,y+ep,w,h,5); c.fill(); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,5); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(x+3,y+3,w-6,h-6); c.clip(); c.strokeStyle='rgba(134,142,150,.55)'; c.lineCap='round'; for(let k=0;k<Math.max(2,Math.ceil(w/110));k++){ const a=x+30+k*110; c.lineWidth=k%2?3:5; c.beginPath(); c.moveTo(a,y); c.bezierCurveTo(a+34,y+h*.3,a-26,y+h*.55,a+46,y+h); c.moveTo(a+6,y+h*.4); c.lineTo(a+60,y+h*.2); c.stroke(); } c.restore(); }
/* Des CHIFFRES en pastilles, côte à côte, puis « : » et la règle */
function pastillesDe11P(c,T,t,ch,x,y,txt,tTxt,coul){ if(T<t) return; ch.forEach((s,i)=>{ const z=zoom(T,t+i*.09,.35); if(z<=0) return; c.fillStyle=coul; c.beginPath(); c.arc(x+i*92,y,40*Math.min(1.08,z),0,7); c.fill(); ecrire(c,s,x+i*92,y+3,60*Math.min(1.05,z),'#212529'); }); texteDe11P(c,T,tTxt,txt,x+ch.length*92-20,y+2,66,coul,'left'); }

FILMS['arrondir']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.79, '01-droite':8.11, '02-regle':12.74, '03-garder':4.97, '04-question':17.67, '04b-reponse':13.32, '05-question':17.7, '05b-reponse':15.12, '06-appris':10.85, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-droite':1.3,'02-regle':1.3,'03-garder':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['arrondir'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const m1=(w,k=1)=>mot('01-droite',w,k), M1=(l,k=1)=>lettreT('01-droite',l,k);
  const m2=(w,k=1)=>mot('02-regle',w,k), M2=(l,k=1)=>lettreT('02-regle',l,k);
  const m3=(w,k=1)=>mot('03-garder',w,k), M3=(l,k=1)=>lettreT('03-garder',l,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k), MA=(l,k=1)=>lettreT('06-appris',l,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Samuel')-.08, tMa=m0('marbrier'), tPla=m0('plaques'), tLon=m0('longueurs'), tMet=m0('mètre');
  const t1d=m1('deux'), t1s=m1('droite'), t1e=m1('entre'), t1p=m1('plus');
  const t2d=m2('deux'), t2a=m2("s'arrondit"), t2t=m2('trois'), t2c=m2('cinq'), t2m=m2('monte'), t2p=m2('petit'), t2g=m2('garde');
  const t3d=m3('Deux'), t3p=m3('plus'), t3a=m3("s'arrondit"), t3e=m3('deux',3);
  const tEs=mq('escalier'), tQ4=mq('quatre'), tAr=mq("l'unité");
  const tC1=MR('C'), tLe=mr('Le'), tSi=mr('six'), tCi=mr('cinq'), tMo=mr('monte'), tC5=mr('Cinq'), tA1=MR('A'), tCou=mr('coupé'), tVi=mr('virgule'), tB1=MR('B'), tPr=mr('pris'), tDi2=mr('dixièmes',2);
  const tTa=mk('table'), tK1=mk('un'), tAr2=mk("l'unité");
  const tB2=MS('B'), tQu=ms('Quatre'), tMoi=ms('moins'), tGa=ms('garde'), tUn=ms('Un'), tA2=MS('A'), tFa=ms('faut'), tMon=ms('monte'), tC2=MS('C'), tEn=ms('entier'), tVe=ms('veut');
  const aU=ma("l'unité"), aEn=ma("l'entier"), aZe=ma('zéro'), aGa=ma('garde'), aCi=ma('cinq'), aMo=ma('monte');
  const rep1=tLe-.12, rep2=tQu-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteDe11P(c,T,aU,"arrondir à l'unité :",528,90,62,J); texteDe11P(c,T,aEn,"trouver l'entier le plus proche",528,185,62,B);
      texteDe11P(c,T,aZe-.6,'le chiffre des dixièmes :',528,320,56,DI);
      pastillesDe11P(c,T,aZe,['0','1','2','3','4'],186,440,'je garde',aGa,'#74c0fc'); pastillesDe11P(c,T,aCi,['5','6','7','8','9'],186,580,'je monte',aMo,'#8ce99a'); }
    else if(T>=rep2){ /* 1,4 → 1 */
      droiteDe11P(c,T,-40,440,145,1,4,'1,4',{t:rep2,tN:rep2,tF:tGa,taille:60});
      ligneDe11P(c,T,205,330,62,[{w:`4${NBSP}:`,t:tQu,c:DI,k:1},{w:'moins de 5,',t:tMoi,k:.74},{w:'je garde',t:tGa,k:.74,c:BL}],{jour:.22});
      ligneDe11P(c,T,205,430,92,[{n:'1,4',t:tUn,c:J},{w:'→',t:tUn},{w:`1${NBSP}m`,t:tUn,c:OK,k:.95}]);
      piegeDe11P(c,T,'A',-50,545,['monté pour rien'],tA2,tMon,tFa+.5,{taille:52}); piegeDe11P(c,T,'C',-50,650,['pas un nombre entier'],tC2,tEn-.8,tEn+.5,{taille:52}); }
    else if(T>=q2){ /* une plaque pour une table */
      marbreDe11P(c,-30,262,470,60); c.fillStyle='#8a5a2b'; for(const x of [10,360]) c.fillRect(x,340,36,178); c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(-70,518,560,12);
      et(c,T,tTa,'une table',205,48,48,ORANGE); et(c,T,tK1,`1,4${NBSP}m`,205,172,74,BLEU,1); et(c,T,tAr2,`à l'unité près${NBSP}?`,205,620,56,ROSE,1); }
    else if(T>=rep1){ /* 4,6 → 5 */
      droiteDe11P(c,T,-40,440,145,4,6,'4,6',{t:rep1,tN:rep1,tF:tMo,taille:60});
      ligneDe11P(c,T,205,330,66,[{w:`6${NBSP}:`,t:tSi,c:DI,k:1},{w:'5 ou plus,',t:tCi,k:.74},{w:'je monte',t:tMo,k:.74,c:OK}],{jour:.22});
      ligneDe11P(c,T,205,430,92,[{n:'4,6',t:tC5,c:J},{w:'→',t:tC5},{w:`5${NBSP}m`,t:tC5,c:OK,k:.95}]);
      piegeDe11P(c,T,'A',-50,545,['coupé, pas arrondi'],tA1,tCou,tVi+.4,{taille:50}); piegeDe11P(c,T,'B',-50,650,['le chiffre des dixièmes'],tB1,tPr,tDi2+.4,{taille:46}); }
    else if(T>=q1){ /* une plaque pour un escalier */
      c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; for(let k=0;k<4;k++){ c.fillStyle='#adb5bd'; c.fillRect(-60+k*130,500-k*62,520-k*130,62+k*62); marbreDe11P(c,-70+k*130,482-k*62,530-k*130,18,4); }
      et(c,T,tEs,'un escalier',150,55,50,ORANGE); et(c,T,tQ4,`4,6${NBSP}m`,130,200,80,BLEU,1); et(c,T,tAr,`à l'unité près${NBSP}?`,205,640,56,ROSE,1); }
    else if(T>=l3){ /* 2,3 → 2 */
      droiteDe11P(c,T,90,966,230,2,3,'2,3',{t:l3,tN:t3d,tF:t3p,taille:92}); ligneDe11P(c,T,528,540,170,[{n:'2,3',t:t3d,c:J},{w:'→',t:t3a},{w:'2',t:t3e,c:OK}]); }
    else if(T>=l2){ /* la règle */
      ligneDe11P(c,T,528,110,150,[{n:'2,7',t:t2d,c:J},{w:'→',t:t2a},{w:'3',t:t2t,c:OK}]);
      texteDe11P(c,T,m2('chiffre'),'le chiffre des dixièmes :',528,265,60,DI);
      pastillesDe11P(c,T,t2c,['5','6','7','8','9'],186,400,'je monte',t2m,'#8ce99a'); pastillesDe11P(c,T,t2p,['0','1','2','3','4'],186,560,'je garde',t2g,'#74c0fc'); }
    else if(T>=l1){ /* la droite de 2 à 3 */
      marbreDe11P(c,190,50,676,86); et(c,T,t1d,`2,7${NBSP}m`,528,93,50,BLEU);
      droiteDe11P(c,T,90,966,400,2,7,'2,7',{t:t1s-.3,tN:t1s+.3,tF:t1p,taille:92}); texteDe11P(c,T,t1p,'plus près de 3',528,630,74,OK); }
    else { /* l'accroche : l'atelier du marbrier */
      c.fillStyle='#e9ecef'; c.fillRect(-120,-20,1300,760); c.fillStyle='#dee2e6'; for(let k=0;k<7;k++) c.fillRect(-120+k*200,-20,100,600); c.fillStyle='#ced4da'; c.fillRect(-120,580,1300,160); c.fillStyle='rgba(255,255,255,.75)'; for(let k=0;k<16;k++){ c.beginPath(); c.arc((k*137+T*14)%1240-90,60+(k*83)%480,5+k%4,0,7); c.fill(); }
      marbreDe11P(c,-80,250,170,340); marbreDe11P(c,-20,320,210,280); /* les plaques debout */
      c.fillStyle='#8a5a2b'; for(const x of [560,1010]) c.fillRect(x,515,34,165); c.fillStyle='#a47148'; c.fillRect(520,492,600,28); marbreDe11P(c,540,448,560,40,6);
      persoDe11P(c,390,710,1.1,{t:T,haut:'#1971c2',tablier:'#868e96',peau:'#8d5524',cheveux:'#212529',lunettes:true,brasD:[[110,-330],[158,-292]],brasG:[[-90,-300],[-50,-250]]});
      /* la scie à disque */ const sx=640+Math.sin(T*1.2)*26; c.fillStyle='#e8590c'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(sx-84,336,108,50,14); c.fill(); c.stroke(); c.save(); c.translate(sx+22,410); c.rotate(T*14); c.fillStyle='#dee2e6'; c.beginPath(); for(let k=0;k<32;k++){ const a=k*Math.PI/16, R=k%2?50:58; c.lineTo(R*Math.cos(a),R*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(0,0,11,0,7); c.fill(); c.restore();
      et(c,T,finTitre,'Samuel',390,85,62,BLEU); et(c,T,tMa,'marbrier',700,85,62,VERT); if(T<tLon) et(c,T,tPla,'des plaques de marbre',790,235,52,ORANGE); else if(T<tMet) et(c,T,tLon,'les longueurs',790,235,56,ORANGE); et(c,T,tMet,'au mètre près',790,235,60,ROSE,1);
      if(T>=tLon){ et(c,T,tLon,`2,7${NBSP}m`,85,465,60,BLEU); et(c,T,tLon+.2,`4,6${NBSP}m`,910,620,60,BLEU); } }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[ph('Quel est son arrondi',mq('Quel'),mq('est'),mq('son'),mq('arrondi')),ph(`à l'unité près${NBSP}?`,tAr-.1,tAr,mq('près'))],pause:pause1,
      choix:[[`4${NBSP}m`,MQ('A')-q1,mq('quatre',2)-q1],[`6${NBSP}m`,MQ('B')-q1,mq('six',2)-q1],[`5${NBSP}m`,MQ('C')-q1,mq('cinq')-q1]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[ph('je monte : cinq mètres',mr('je'),tMo,tMo,tC5,mr('mètres'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[ph('Quel est son arrondi',mk('Quel'),mk('est'),mk('son'),mk('arrondi')),ph(`à l'unité près${NBSP}?`,tAr2-.1,tAr2,mk('près'))],pause:pause2,
      choix:[[`2${NBSP}m`,MK('A')-q2,mk('deux')-q2],[`1${NBSP}m`,MK('B')-q2,mk('un',2)-q2],[`1,5${NBSP}m`,MK('C')-q2,mk('un',3)-q2]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[ph('je garde : un mètre',ms('je'),tGa,tGa,tUn,ms('mètre'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,t2t+1,"Arrondir<br>à l'unité");
  return { clips,FIN,titre:"Les plaques du marbrier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,...clips.slice(1).map(x=>x[1])],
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
