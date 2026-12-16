/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 15 : « La balance du charcutier », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-ajouter-dixiemes-paysage.json.
   Mathis, charcutier : 0,45 + 0,1 = 0,55 (le chiffre des dixièmes change) ; 0,55 + 0,01 = 0,56 (celui des centièmes) ; 0,95 + 0,1 = 1,05 (10 dixièmes = 1 unité).
   Q1 : 1,38 kg + 0,1 kg ? A 1,48, B 1,39, C 2,38 → A. Q2 : 2,45 € − 5 centimes ? A 1,95, B 2,40, C 2,35 → B. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De15P).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe15P(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe15P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe15P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe15P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe15P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe15P(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=x<400?490:x===645?930:1150}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe15P(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe15P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe15P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Des DÉCIMAUX l'un SOUS l'autre, VIRGULES ALIGNÉES sur x = xv : lignes = {n:'2,5', t, zo (instant où le 0 ajouté paraît, en orange), ok (instant où la ligne passe au vert)} ;
   lueurs = {u, di, ce} : la colonne du rang s'éclaire. Renvoie les y des lignes. */
function colonneDe15P(c,T,xv,y,taille,lignes,{pas=1.12,lueurs={}}={}){ const X={u:xv-.475*taille,di:xv+.475*taille,ce:xv+1.095*taille}, Y=lignes.map((_,i)=>y+i*pas*taille);
  const haut=y-.62*taille, bas=Y[Y.length-1]+.66*taille;
  for(const r in lueurs) if(lueurs[r]>0){ c.fillStyle=`rgba(255,212,59,${.32*lueurs[r]})`; c.beginPath(); c.roundRect(X[r]-.32*taille,haut,.64*taille,bas-haut,14); c.fill(); }
  c.save(); c.strokeStyle='rgba(255,107,107,.45)'; c.lineWidth=4; c.setLineDash([10,12]); c.beginPath(); c.moveTo(xv,haut); c.lineTo(xv,bas); c.stroke(); c.restore();
  lignes.forEach((l,i)=>{ if(T<l.t) return; const z=Math.min(1.15,zoom(T,l.t,.4)), vert=l.ok!=null&&T>=l.ok, [e,d='']=l.n.split(',');
    const K=r=>l.coul?l.coul:vert?CRAIE.ok:coulRangND(r); [...e].forEach((ch,j)=>{ const p=e.length-1-j; ecrire(c,ch,X.u-p*.62*taille,Y[i],taille*z,K(p?'d':'u')); }); if(!d) return; ecrire(c,',',xv,Y[i],taille*z,COUL_VIRGULE_ND);
    ecrire(c,d[0],X.di,Y[i],taille*z,K('di')); if(d[1]) ecrire(c,d[1],X.ce,Y[i],taille*z,K('ce'));
    else if(l.zo!=null&&T>=l.zo) ecrire(c,'0',X.ce,Y[i],taille*Math.min(1.15,zoom(T,l.zo,.4)),'#ffa94d'); }); return Y; }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection ; apres(c, d) : ce qu'on ajoute par-dessus (gants, gilet, casque) */
function persoDe15P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null,apres=null}={}){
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
  if(apres) apres(c,d); c.restore(); }
/* Une BALANCE à écran : (x, yBas) = le bas, au milieu ; s ; txt = ce qu'elle affiche ; le plateau est à yBas − 150·s (valeur renvoyée) */
function balanceDe15P(c,x,yBas,s,txt,{coul='#8ce99a',bord='#495057'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#ced4da'; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.roundRect(-200,-150,400,24,8); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(-60,-126,120,16);
  c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-160,-112); c.lineTo(160,-112); c.lineTo(190,0); c.lineTo(-190,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-136,-98,272,82,10); c.fill(); ecrire(c,txt,0,-55,66,coul); c.restore(); return yBas-150*s; }
/* Une TRANCHE de jambon : (x, y) = le centre, s */
function trancheDe15P(c,x,y,s=1){ c.fillStyle='#ffa8b8'; c.strokeStyle='#e8798f'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,92*s,20*s,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#fff0f3'; c.lineWidth=5*s; c.beginPath(); c.ellipse(x,y,76*s,12*s,0,.3,2.6); c.stroke(); }
/* Un JAMBON entier, couché, l'os à droite : (x, y) = le centre, s */
function jambonDe15P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#fff4e0'; c.strokeStyle='#c9a36a'; c.lineWidth=5; c.beginPath(); c.roundRect(110,-16,84,30,12); c.fill(); c.stroke(); c.beginPath(); c.arc(194,-14,17,0,7); c.arc(194,12,17,0,7); c.fill();
  c.fillStyle='#d9695f'; c.strokeStyle='#8f2f2a'; c.beginPath(); c.moveTo(-130,0); c.bezierCurveTo(-130,-96,30,-96,124,-24); c.quadraticCurveTo(140,0,124,24); c.bezierCurveTo(30,92,-130,92,-130,0); c.fill(); c.stroke(); c.fillStyle='#ffa8b8'; c.strokeStyle='#fff0f3'; c.lineWidth=8; c.beginPath(); c.ellipse(-104,0,30,60,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un chapelet de n SAUCISSES, de gauche à droite : (x, y) = la première, s */
function saucissesDe15P(c,x,y,n,s=1,debout=false){ for(let k=0;k<n;k++){ c.save(); c.translate(debout?x:x+k*96*s,debout?y+k*92*s:y); c.rotate(debout?Math.PI/2:0); c.scale(s,s); c.fillStyle='#c0573c'; c.strokeStyle='#7d2c1a'; c.lineWidth=5; c.beginPath(); c.roundRect(-43,-21,86,42,21); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-24,-9); c.lineTo(16,-9); c.stroke(); c.fillStyle='#7d2c1a'; if(k<n-1){ c.beginPath(); c.arc(48,0,6,0,7); c.fill(); } c.restore(); } }
/* Une BARQUETTE de pâté : (x, yBas), s */
function barquetteDe15P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#a8603f'; c.strokeStyle='#6b3620'; c.lineWidth=5; c.beginPath(); c.moveTo(-128,-96); c.quadraticCurveTo(-120,-150,0,-152); c.quadraticCurveTo(120,-150,128,-96); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d9a07a'; for(const [a,b] of [[-70,-118],[-20,-134],[34,-120],[80,-112],[4,-108]]){ c.beginPath(); c.arc(a,b,7,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(-160,-104,320,24,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-146,-80); c.lineTo(146,-80); c.lineTo(118,0); c.lineTo(-118,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* La BANDE de l'unité : 10 dixièmes, de x0 à x1 ; 9 turquoise, puis le 10e (orange) à t10 ; tout s'éclaire à tU */
function dixiemesDe15P(c,T,x0,x1,y,h,t10,tU){ const w=(x1-x0)/10; if(T>=tU){ c.fillStyle='rgba(255,212,59,.5)'; c.beginPath(); c.roundRect(x0-14,y-h/2-14,x1-x0+28,h+28,18); c.fill(); }
  for(let i=0;i<10;i++){ const p=i<9?1:Math.min(1,Math.max(0,(T-t10)/.4)); c.fillStyle='rgba(255,255,255,.1)'; c.fillRect(x0+i*w,y-h/2,w,h); if(p>0){ c.fillStyle=i<9?'#63e6be':'#ffa94d'; c.fillRect(x0+i*w+4,y-h/2+4-(1-p)*60,w-8,h-8); } c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.strokeRect(x0+i*w,y-h/2,w,h); } }
/* MATHIS, charcutier : tablier blanc rayé de rouge, calot */
function mathisDe15P(c,x,yBas,s,T){ const D=[[102,-322],[162,-272]]; persoDe15P(c,x,yBas,s,{t:T*1.4,haut:'#f1f3f5',bas:'#343a40',peau:'#a9714b',cheveux:'#3b2314',brasD:D,
  apres:(g,d)=>{ g.fillStyle='#fff'; g.strokeStyle='#adb5bd'; g.lineWidth=4; g.beginPath(); g.roundRect(-48,-366,96,262,14); g.fill(); g.stroke(); g.strokeStyle='#e03131'; g.lineWidth=8; for(let k=-2;k<=2;k++){ g.beginPath(); g.moveTo(k*18,-360); g.lineTo(k*18,-110); g.stroke(); }
    g.strokeStyle='#adb5bd'; g.lineWidth=6; g.beginPath(); g.moveTo(-36,-362); g.lineTo(-18,-402); g.moveTo(36,-362); g.lineTo(18,-402); g.stroke(); g.fillStyle='#fff'; g.strokeStyle='#adb5bd'; g.lineWidth=4; g.beginPath(); g.moveTo(-44,-486); g.lineTo(-38,-532); g.lineTo(38,-532); g.lineTo(44,-486); g.closePath(); g.fill(); g.stroke(); g.fillStyle='#e03131'; g.fillRect(-43,-498,86,12);
    const [mx,my]=[D[1][0]+d,D[1][1]]; g.save(); g.translate(mx,my); g.rotate(.5); g.fillStyle='#212529'; g.fillRect(-10,-9,52,18); g.fillStyle='#dee2e6'; g.strokeStyle='#868e96'; g.lineWidth=3; g.beginPath(); g.moveTo(42,-11); g.lineTo(172,-7); g.lineTo(150,11); g.lineTo(42,11); g.closePath(); g.fill(); g.stroke(); g.restore(); }}); }

FILMS['ajouter-dixiemes']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.05, '01-dixieme':11.17, '02-centieme':9.21, '03-passage':9.98, '04-question':22.61, '04b-reponse':13.27, '05-question':22.38, '05b-reponse':17.18, '06-appris':11.52, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dixieme':1.3,'02-centieme':1.3,'03-passage':1.3,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['ajouter-dixiemes'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k);
  const m1=(w,k=1)=>mot('01-dixieme',w,k);
  const m2=(w,k=1)=>mot('02-centieme',w,k);
  const m3=(w,k=1)=>mot('03-passage',w,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Mathis')-.08, tCh=m0('charcutier'), tJa=m0('jambons'), tSa=m0('saucisses'), tCo=m0('coupe'), tBa=m0('balance'), tZe=m0('zéro');
  const t1t=m1('tranche'), t1d=m1('dixième'), t1z=m1('zéro'), t1p=m1('plus'), t1y=m1('zéro',2), t1r=m1('zéro',3), t1s=m1('Seul');
  const t2m=m2('morceau'), t2c=m2('centième'), t2z=m2('zéro'), t2s=m2('Cette');
  const t3z=m3('Zéro'), t3p=m3('plus'), t3d=m3('dixième'), t3x=m3('dix'), t3u=m3('une'), t3r=m3('Un',2);
  const tSc=mq('un'), tAj=mq('ajoute'), tDi=mq('dixième'), tCb=mq('Combien');
  const tA1=MR('A'), tUn=mr('Un'), tCf=mr('chiffre'), tTr=mr('trois'), tQu=mr('quatre'), tR=mr('Un',2), tB1=MR('B'), tBc=mr('centième'), tC1=MR('C'), tCu=mr('unité');
  const tBq=mk('barquette'), tPx=mk('deux'), tRe=mk('remise'), tQp=mk('Quel');
  const tB2=MS('B'), tCi=ms('Cinq'), tCe=ms('centièmes'), tSz=ms('zéro'), tDe=ms('Deux'), tMo=ms('moins'), tMz=ms('zéro',3), tRz=ms('deux',2), tA2=MS('A'), tA5=ms('cinquante'), tC2=MS('C'), tCd=ms('dix');
  const aDi=ma('dixième'), aDx=ma('dixièmes'), aCe=ma('centième'), aCx=ma('centièmes'), aU=ma('Et'), aV=ma('dix',2);
  const rep1=tUn-.12, rep2=tCi-.12;
  /* la balance de la leçon, à gauche, et ce qu'on pose dessus */
  const peser=(c,T,txt,n,t)=>{ const y=balanceDe15P(c,125,480,1.12,txt); for(let k=0;k<n;k++) trancheDe15P(c,95+(k%2)*34,y-20-k*25); return y; };

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      ligneDe15P(c,T,-60,130,84,[{w:'+',t:aDi-.3,c:J},{n:'0,1',t:aDi-.3},{w:'→ le chiffre des dixièmes',t:aDx-.8,c:DI,k:.72}],{align:'left',jour:.28,max:1120}); ligneDe15P(c,T,-60,255,84,[{w:'+',t:aCe-.3,c:J},{n:'0,01',t:aCe-.3},{w:'→ celui des centièmes',t:aCx-.8,c:CE,k:.72}],{align:'left',jour:.28,max:1120});
      ligneDe15P(c,T,528,430,96,[{n:'10',t:aU,c:DI},{w:'dixièmes',t:aU,c:DI,k:.75},{w:'=',t:ma('font')},{n:'1',t:ma('une'),c:U},{w:'unité',t:ma('une'),c:U,k:.75}]);
      ligneDe15P(c,T,528,590,96,[{n:'10',t:aV,c:CE},{w:'centièmes',t:aV,c:CE,k:.75},{w:'=',t:ma('font',2)},{n:'1',t:ma('un',3),c:DI},{w:'dixième',t:ma('un',3),c:DI,k:.75}]); }
    else if(T>=rep2){ /* 2,45 − 0,05 = 2,40 */
      ligneDe15P(c,T,205,75,74,[{n:'5',t:tCi},{w:'centimes',t:tCi+.3,k:.7},{w:'=',t:tSz-.3},{n:'0,05',t:tSz,c:CE},{w:'€',t:tSz+.8}],{jour:.22});
      colonneDe15P(c,T,205,215,128,[{n:'2,45',t:tDe},{n:'2,40',t:tRz}],{pas:1.15,lueurs:{ce:lu(T,tRz,1e9)}});
      ligneDe15P(c,T,205,492,74,[{n:'2,45',t:tDe},{w:'−',t:tMo,c:J},{n:'0,05',t:tMz,c:CE},{w:'=',t:tRz-.2},{n:'2,40',t:tRz,c:OK},{w:'€',t:tRz+1,c:OK}],{jour:.2});
      piegeDe15P(c,T,'A',-40,588,[`retiré 0,5${NBSP}€`],tA2,tA5-.4,tA5+.7,{taille:52}); piegeDe15P(c,T,'C',-40,667,[`retiré 0,1${NBSP}€`],tC2,tCd-.2,tCd+.7,{taille:52}); }
    else if(T>=q2){ /* la barquette de pâté */
      barquetteDe15P(c,205,285,1.45); et(c,T,tPx,`2,45${NBSP}€`,205,375,78,BLEU,1);
      et(c,T,tRe,`remise : 5${NBSP}centimes`,205,505,48,VERT); et(c,T,tQp,`le nouveau prix${NBSP}?`,205,630,54,ROSE,1); }
    else if(T>=rep1){ /* 1,38 + 0,1 = 1,48 */
      colonneDe15P(c,T,40,105,150,[{n:'1,38',t:rep1},{n:'1,48',t:tTr}],{lueurs:{di:lu(T,tCf,1e9)}});
      texteDe15P(c,T,tCf,'dixièmes',410,90,44,DI); ligneDe15P(c,T,400,215,66,[{w:'3',t:tTr,c:DI},{w:'→',t:tQu-.3,c:J},{w:'4',t:tQu,c:DI}]);
      ligneDe15P(c,T,205,430,80,[{n:'1,38',t:tR-.4},{w:'+',t:tR-.4,c:J},{n:'0,1',t:tR-.4,c:DI},{w:'=',t:tR-.2},{n:'1,48',t:tR,c:OK}],{jour:.26});
      piegeDe15P(c,T,'B',-40,545,['+ 1 centième'],tB1,tBc-.5,tBc+.5,{taille:56}); piegeDe15P(c,T,'C',-40,645,['+ 1 unité'],tC1,tCu-.5,tCu+.6,{taille:56}); }
    else if(T>=q1){ /* les saucisses sur la balance */
      const y=balanceDe15P(c,205,470,1.25,T>=tSc?`1,38${NBSP}kg`:''); saucissesDe15P(c,65,y-28,4,.98); saucissesDe15P(c,112,y-66,3,.98);
      et(c,T,tDi,`+ 0,1${NBSP}kg`,205,92,74,VERT,1); et(c,T,tCb,`combien maintenant${NBSP}?`,205,610,45,ROSE,1); }
    else if(T>=l3){ /* on dépasse : 10 dixièmes = 1 unité */
      ligneDe15P(c,T,528,120,150,[{n:'0,95',t:t3z},{w:'+',t:t3p,c:J},{n:'0,1',t:t3d,c:OR},{w:'=',t:t3r-.2},{n:'1,05',t:t3r,rangs:true,lu:{0:lu(T,t3r,1e9)}}]);
      dixiemesDe15P(c,T,-20,1076,350,130,t3d,t3u);
      ligneDe15P(c,T,528,560,124,[{n:'10',t:t3x,c:DI},{w:'dixièmes',t:t3x+.3,c:DI,k:.75},{w:'=',t:t3u-.3},{n:'1',t:t3u,c:U},{w:'unité',t:t3u,c:U,k:.75}]); }
    else if(T>=l2){ /* un centième de plus */
      const b=T>=t2z, u=lisse((T-t2m+.4)/.7), y=peser(c,T,b?`0,56${NBSP}kg`:`0,55${NBSP}kg`,4); if(T>=t2m-.4){ c.fillStyle='#ffa8b8'; c.strokeStyle='#e8798f'; c.lineWidth=4; c.beginPath(); c.roundRect(228,60+(y-96)*u,48,30,10); c.fill(); c.stroke(); }
      et(c,T,t2c,`+ 0,01${NBSP}kg`,125,120,74,VERT,1);
      colonneDe15P(c,T,790,130,190,[{n:'0,55',t:l2},{n:'0,56',t:t2z}],{lueurs:{ce:lu(T,t2s,1e9)}}); 
      ligneDe15P(c,T,528,610,124,[{n:'0,55',t:l2},{w:'+',t:t2c,c:J},{n:'0,01',t:t2c,c:CE},{w:'=',t:t2z-.2},{n:'0,56',t:t2z,c:OK}]); }
    else if(T>=l1){ /* un dixième de plus */
      const b=T>=t1r, u=lisse((T-t1t+.3)/.8), y=peser(c,T,b?`0,55${NBSP}kg`:`0,45${NBSP}kg`,3); if(T>=t1t-.3) trancheDe15P(c,129,60+(y-95-60)*u);
      et(c,T,t1d,`+ 0,1${NBSP}kg`,125,120,74,VERT,1);
      colonneDe15P(c,T,790,130,190,[{n:'0,45',t:t1z},{n:'0,55',t:t1r}],{lueurs:{di:lu(T,t1s,1e9)}});
      ligneDe15P(c,T,528,610,124,[{n:'0,45',t:t1z},{w:'+',t:t1p,c:J},{n:'0,1',t:t1y,c:DI},{w:'=',t:t1r-.2},{n:'0,55',t:t1r,c:OK}]); }
    else { /* l'accroche : la charcuterie */
      c.fillStyle='#fff9f0'; c.fillRect(-120,-20,1300,760); c.strokeStyle='#f1dcc3'; c.lineWidth=3; for(let y=40;y<560;y+=70){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); for(let x=-100+(y/70|0)%2*55;x<1180;x+=110){ c.moveTo(x,y); c.lineTo(x,y+70); } c.stroke(); }
      c.strokeStyle='#868e96'; c.lineWidth=12; c.beginPath(); c.moveTo(-110,150); c.lineTo(150,150); c.stroke(); saucissesDe15P(c,-60,205,3,.95,true); saucissesDe15P(c,20,205,3,.95,true); c.save(); c.translate(112,262); c.rotate(-Math.PI/2); jambonDe15P(c,-60,0,.62); c.restore();
      mathisDe15P(c,300,790,1.16,T); c.fillStyle='#b98a5a'; c.strokeStyle='#7a5230'; c.lineWidth=6; c.beginPath(); c.roundRect(-120,540,1300,40,6); c.fill(); c.stroke(); c.fillStyle='#e9d3b4'; c.fillRect(-120,580,1300,160);
      jambonDe15P(c,600,478,.92); for(let k=0;k<3;k++) trancheDe15P(c,445-k*8,528-k*13,.62);
      const b=balanceDe15P(c,935,540,.98,T>=tZe?`0,45${NBSP}kg`:''); for(let k=0;k<3;k++) trancheDe15P(c,925+(k%2)*24,b-16-k*22,.95);
      et(c,T,finTitre,'Mathis',250,78,62,BLEU); et(c,T,tCh,'charcutier',600,78,62,VERT); if(T>=tJa) et(c,T,T<tCo?tJa:T<tBa?tCo:T<tZe?tBa:tZe,T<tSa?'les jambons':T<tCo?'les jambons, les saucisses':T<tBa?'les tranches':T<tZe?'sa balance affiche':`0,45${NBSP}kg`,700,658,T<tZe?52:66,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[ph('Combien',tCb),ph(`maintenant${NBSP}?`,mq('maintenant'))],pause:pause1,
      choix:[[decDe15P(`1,48${NBSP}kg`),MQ('A')-q1,mq('virgule',2)-q1-.15],[decDe15P(`1,39${NBSP}kg`),MQ('B')-q1,mq('virgule',3)-q1-.15],[decDe15P(`2,38${NBSP}kg`),MQ('C')-q1,mq('deux')-q1]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[ph('un virgule',tR,mr('virgule')),ph('quarante-huit',mr('quarante-huit'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[ph('Quel est le',tQp,mk('est'),mk('le')),ph(`nouveau prix${NBSP}?`,mk('nouveau'),mk('prix'))],pause:pause2,
      choix:[[decDe15P(`1,95${NBSP}€`),MK('A')-q2,mk('un')-q2],[decDe15P(`2,40${NBSP}€`),MK('B')-q2,mk('deux',2)-q2],[decDe15P(`2,35${NBSP}€`),MK('C')-q2,mk('deux',3)-q2]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[ph('deux virgule',tRz,ms('virgule',4)),ph('quarante euros',ms('quarante'),ms('euros'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,t1s+1,"Ajouter<br>des dixièmes");
  return { clips,FIN,titre:"La balance du charcutier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
