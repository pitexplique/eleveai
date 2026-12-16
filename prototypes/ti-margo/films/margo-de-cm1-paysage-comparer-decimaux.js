/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 09 : « Les plongées du scaphandrier », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-comparer-decimaux-paysage.json.
   Nathan, scaphandrier, note la profondeur de ses plongées : 2,5 m et 2,45 m. Virgules alignées : 2 = 2, puis 5 > 4, donc 2,5 > 2,45 ; 2,5 = 2,50.
   Q1 : 3,8 m et 3,75 m, la plus profonde ? A 3,8 m, B 3,75 m, C égales → A. Q2 : 4,6 … 4,60, A <, B =, C > → B. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De09P).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe09P(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe09P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe09P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe09P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe09P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe09P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeDe09P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe09P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Des DÉCIMAUX l'un SOUS l'autre, VIRGULES ALIGNÉES sur x = xv : lignes = {n:'2,5', t, zo (instant où le 0 ajouté paraît, en orange), ok (instant où la ligne passe au vert)} ;
   lueurs = {u, di, ce} : la colonne du rang s'éclaire. Renvoie les y des lignes. */
function colonneDe09P(c,T,xv,y,taille,lignes,{pas=1.12,lueurs={}}={}){ const X={u:xv-.475*taille,di:xv+.475*taille,ce:xv+1.095*taille}, Y=lignes.map((_,i)=>y+i*pas*taille);
  const haut=y-.62*taille, bas=Y[Y.length-1]+.66*taille;
  for(const r in lueurs) if(lueurs[r]>0){ c.fillStyle=`rgba(255,212,59,${.32*lueurs[r]})`; c.beginPath(); c.roundRect(X[r]-.32*taille,haut,.64*taille,bas-haut,14); c.fill(); }
  c.save(); c.strokeStyle='rgba(255,107,107,.45)'; c.lineWidth=4; c.setLineDash([10,12]); c.beginPath(); c.moveTo(xv,haut); c.lineTo(xv,bas); c.stroke(); c.restore();
  lignes.forEach((l,i)=>{ if(T<l.t) return; const z=Math.min(1.15,zoom(T,l.t,.4)), vert=l.ok!=null&&T>=l.ok, [e,d]=l.n.split(',');
    const K=r=>vert?CRAIE.ok:coulRangND(r); ecrire(c,e,X.u,Y[i],taille*z,K('u')); ecrire(c,',',xv,Y[i],taille*z,COUL_VIRGULE_ND);
    ecrire(c,d[0],X.di,Y[i],taille*z,K('di')); if(d[1]) ecrire(c,d[1],X.ce,Y[i],taille*z,K('ce'));
    else if(l.zo!=null&&T>=l.zo) ecrire(c,'0',X.ce,Y[i],taille*Math.min(1.15,zoom(T,l.zo,.4)),'#ffa94d'); }); return Y; }
/* Un ROULEAU de corde ou de câble posé à plat, vu de dessus : (x, y) = le centre, r */
function rouleauDe09P(c,x,y,r,{coul='#d9a55b',bord='#8a5a2b'}={}){ const e=r*.17; c.lineCap='round';
  c.strokeStyle=bord; c.lineWidth=e+6; c.beginPath(); c.moveTo(x+r*.9,y+r*.1); c.quadraticCurveTo(x+r*1.05,y+r*.75,x+r*.6,y+r*.98); c.stroke(); c.strokeStyle=coul; c.lineWidth=e-2; c.stroke();
  for(let k=0;k<4;k++){ const R=r*(.92-.2*k); c.strokeStyle=bord; c.lineWidth=e+6; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.strokeStyle=coul; c.lineWidth=e-2; c.beginPath(); c.arc(x,y,R,0,7); c.stroke();
    c.strokeStyle=bord; c.lineWidth=3; const n=Math.round(R/6); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; c.beginPath(); c.moveTo(x+(R-e*.35)*Math.cos(a),y+(R-e*.35)*Math.sin(a)); c.lineTo(x+(R+e*.35)*Math.cos(a+5/R),y+(R+e*.35)*Math.sin(a+5/R)); c.stroke(); } } }
/* Une CORDE (ou un câble) tendue de x0 à x1, d'épaisseur e, torsadée */
function cordonDe09P(c,x0,x1,y,e=34,{coul='#d9a55b',bord='#8a5a2b'}={}){ if(x1<=x0) return; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y-e/2,x1-x0,e,e*.3); c.fill(); c.stroke();
  c.lineWidth=3; for(let x=x0+e*.5;x<x1-e*.5;x+=e*.55){ c.beginPath(); c.moveTo(x-e*.25,y+e*.42); c.lineTo(x+e*.25,y-e*.42); c.stroke(); } }
/* NATHAN en scaphandre lourd : (x, yBas) = les pieds, s (≈ 385 px à s = 1) ; casque rond en cuivre, hublot, semelles de plomb */
function scaphDe09P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const K='#d8b27a', KF='#8a6432', b=Math.sin(T*2)*6; c.lineJoin='round'; c.lineCap='round';
  c.fillStyle=K; c.strokeStyle=KF; c.lineWidth=5; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(sx*28-22,-150,44,130,16); c.fill(); c.stroke(); }
  c.fillStyle='#495057'; c.strokeStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(sx*32-32,-28,64,28,8); c.fill(); c.stroke(); }
  for(const sx of [-1,1]){ c.strokeStyle=KF; c.lineWidth=44; c.beginPath(); c.moveTo(sx*52,-240); c.lineTo(sx*92,-200); c.lineTo(sx*84,-160+b*sx); c.stroke(); c.strokeStyle=K; c.lineWidth=34; c.stroke(); c.fillStyle='#a61e4d'; c.beginPath(); c.arc(sx*84,-152+b*sx,21,0,7); c.fill(); }
  c.fillStyle=K; c.strokeStyle=KF; c.lineWidth=5; c.beginPath(); c.roundRect(-62,-272,124,160,34); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(-34,-232,68,46,8); c.fill(); c.stroke();
  c.fillStyle='#e8913a'; c.strokeStyle='#a3550f'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-268,70,22,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-326,62,0,7); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.arc(0,-322,41,0,7); c.fill(); c.fillStyle='#a9714b'; c.beginPath(); c.arc(0,-316,30,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-320,4.5,0,7); c.arc(11,-320,4.5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-309,9,.15*Math.PI,.85*Math.PI); c.stroke(); c.strokeStyle='#a3550f'; c.lineWidth=7; c.beginPath(); c.arc(0,-322,42,0,7); c.stroke();
  c.fillStyle='#ffe0b2'; for(let k=0;k<8;k++){ const a=k*Math.PI/4+.4; c.beginPath(); c.arc(52*Math.cos(a),-324+52*Math.sin(a),4,0,7); c.fill(); } c.restore(); }
/* SOUS L'EAU : la surface à yE, des bulles, le fond plus sombre ; un filin descend vers chaque plongeur de la liste X */
function eauDe09P(c,T,yE,X=[],yTete=250){ c.fillStyle='#d0ebff'; c.fillRect(-120,-20,1300,yE+20); c.fillStyle='#1c7ed6'; c.fillRect(-120,yE,1300,760-yE); c.fillStyle='#1864ab'; c.fillRect(-120,yE+(740-yE)*.5,1300,400);
  c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); for(let x=-120;x<=1180;x+=10) c.lineTo(x,yE+Math.sin(x*.03+T*1.6)*5); c.stroke();
  for(const x of X){ c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.moveTo(x,yE-30); c.lineTo(x,yTete); c.stroke();
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; for(let k=0;k<4;k++){ const v=((T*.28+k*.25)%1); c.beginPath(); c.arc(x+78+Math.sin(T*2+k*2)*8,yTete+40-v*(yTete+20-yE),7+k*2,0,7); c.stroke(); } } }

FILMS['comparer-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.18, '01-piege':12.5, '02-rang':12.76, '03-zero':8.77, '04-question':22.36, '04b-reponse':12.77, '05-question':18.44, '05b-reponse':10.55, '06-appris':12.66, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-piege':1.2,'02-rang':1.3,'03-zero':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['comparer-decimaux'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;} #carte .signeDe09P{font-size:92px;line-height:.8;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const m1=(w,k=1)=>mot('01-piege',w,k), M1=(l,k=1)=>lettreT('01-piege',l,k);
  const m2=(w,k=1)=>mot('02-rang',w,k), M2=(l,k=1)=>lettreT('02-rang',l,k);
  const m3=(w,k=1)=>mot('03-zero',w,k), M3=(l,k=1)=>lettreT('03-zero',l,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k), MA=(l,k=1)=>lettreT('06-appris',l,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Nathan')-.08, tSc=m0('scaphandrier'), tPl=m0('plonge'), tNote=m0('note');
  const tDeux=m1('deux'), tDeux2=m1('deux',2), tLaq=m1('Laquelle'), tAtt=m1('Attention'), tCa=m1('ça');
  const tPart=m2('parties'), tEg=m2('égales'), tComp=m2('compare'), tCinq=m2('cinq'), tCestP=m2('plus'), tQuat=m2('quatre'), tDonc=m2('Donc');
  const tZe=m3('zéro'), tZ2=m3('deux',2), tCd=m3('Cinq',2), tCd2=m3('cinquante',2);
  const tT1=mq('trois'), tT2=mq('trois',2), tQp=mq('Quelle');
  const tA1=MR('A'), tMe=mr('Mêmes'), tTr=mr('trois'), tAux=mr('Aux'), tHu=mr('huit'), tPq=mr('plus'), tSe=mr('sept'), tTr2=mr('trois',2), tB1=MR('B'), tNb=mr('nombre'), tChi=mr('chiffres');
  const tCa1=mk('quatre'), tCa2=mk('quatre',2), tSig=mk('signe');
  const tB2=MS('B'), tSix=ms('Six'), tSoi=ms('soixante'), tLes=ms('les'), tMem=ms('même'), tLeZ=ms('zéro');
  const aAl=ma("j'aligne"), aPar=ma('partie'), aDi=ma('dixièmes'), aCe=ma('centièmes'), aUn=ma('zéro');
  const rep1=tMe-.12, rep2=tSix-.12, CAB={coul:'#495057',bord:'#adb5bd'}, CAB2={coul:'#868e96',bord:'#212529'};

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteDe09P(c,T,aAl,"j'aligne les virgules",528,75,58,J);
      texteDe09P(c,T,aPar,'1. la partie entière',-40,200,58,U,'left'); texteDe09P(c,T,aDi,'2. les dixièmes',-40,300,58,DI,'left'); texteDe09P(c,T,aCe,'3. les centièmes',-40,400,58,CE,'left');
      colonneDe09P(c,T,800,215,150,[{n:'2,5',t:ap,zo:aUn},{n:'2,45',t:ap}],{lueurs:{u:lu(T,aPar,aDi),di:lu(T,aDi,aCe),ce:lu(T,aCe,aUn)}});
      ligneDe09P(c,T,528,590,130,[{n:'2,5',t:aUn},{w:'=',t:aUn},{n:'2,50',t:aUn,zo:aUn+.4}]); }
    else if(T>=rep2){ /* 4,6 = 4,60 */
      ligneDe09P(c,T,205,85,104,[{n:'4,6',t:rep2},{w:'=',t:tSoi,c:J},{n:'4,60',t:rep2,zo:rep2}]);
      texteDe09P(c,T,tSix,`6${NBSP}dixièmes`,205,205,62,DI); texteDe09P(c,T,tSoi,`= 60${NBSP}centièmes`,205,290,62,CE);
      if(T>=tLes){ const u=Math.min(1,(T-tLes)/1.1), x1=-60+530*u; ecrire(c,`4,6${NBSP}m`,205,378,50,B); cordonDe09P(c,-60,x1,430,32,CAB2); cordonDe09P(c,-60,x1,495,32,CAB2); ecrire(c,`4,60${NBSP}m`,205,550,50,B);
        if(T>=tMem){ c.save(); c.strokeStyle=J; c.lineWidth=5; c.setLineDash([10,8]); for(const x of [-60,470]){ c.beginPath(); c.moveTo(x,390); c.lineTo(x,535); c.stroke(); } c.restore(); } }
      texteDe09P(c,T,tLeZ,'le 0 au bout ne change rien',205,650,39,OR); }
    else if(T>=q2){ /* deux câbles, deux étiquettes */
      rouleauDe09P(c,50,165,112,CAB); rouleauDe09P(c,355,165,112,CAB);
      et(c,T,tCa1,`4,6${NBSP}m`,50,355,64,BLEU); et(c,T,tCa2,`4,60${NBSP}m`,355,355,64,BLEU);
      ligneDe09P(c,T,205,570,104,[{n:'4,6',t:tSig},{w:'…',t:tSig,c:J},{n:'4,60',t:tSig}]); }
    else if(T>=rep1){ /* 3,80 au-dessus de 3,75 */
      colonneDe09P(c,T,15,100,135,[{n:'3,8',t:rep1,zo:tTr2,ok:tTr2},{n:'3,75',t:rep1}],{lueurs:{u:lu(T,rep1,tAux),di:lu(T,tAux,tTr2)}});
      ligneDe09P(c,T,410,100,84,[{w:'3',t:tTr,c:U},{w:'=',t:tTr},{w:'3',t:tTr,c:U}]); ligneDe09P(c,T,410,251,84,[{w:'8',t:tHu,c:DI},{w:'>',t:tPq,c:J},{w:'7',t:tSe,c:DI}]);
      ligneDe09P(c,T,205,430,104,[{n:'3,8',t:tTr2,c:OK},{w:'>',t:tTr2+.6,c:J},{n:'3,75',t:tTr2+.6}]);
      piegeDe09P(c,T,'B',-50,595,['plus de chiffres,','pas plus grand'],tB1,tNb-.3,tChi+.5,{taille:54}); }
    else if(T>=q1){ /* deux plongées, l'après-midi */
      eauDe09P(c,T,130,[40,360],245); scaphDe09P(c,40,545,.8,T); scaphDe09P(c,360,545,.8,T+1);
      et(c,T,tT1,`3,8${NBSP}m`,40,635,72,BLEU); et(c,T,tT2,`3,75${NBSP}m`,360,635,72,BLEU); et(c,T,tQp,`la plus profonde${NBSP}?`,205,55,52,ROSE,1); }
    else if(T>=l3){ /* 2,5 = 2,50 */
      ligneDe09P(c,T,528,220,210,[{n:'2,5',t:l3},{w:'=',t:tZ2},{n:'2,50',t:tZ2,zo:tZ2+.4}]);
      ligneDe09P(c,T,528,500,110,[{w:`5${NBSP}dixièmes`,t:tCd,c:DI},{w:'=',t:tCd2-.3},{w:`50${NBSP}centièmes`,t:tCd2,c:CE}]); }
    else if(T>=l2){ /* rang par rang */
      colonneDe09P(c,T,170,160,215,[{n:'2,5',t:l2,ok:tDonc},{n:'2,45',t:l2}],{lueurs:{u:lu(T,tPart,tComp),di:lu(T,tComp,tDonc)}});
      texteDe09P(c,T,tPart,'parties entières',840,70,54,U); ligneDe09P(c,T,840,160,110,[{w:'2',t:tEg,c:U},{w:'=',t:tEg},{w:'2',t:tEg,c:U}]);
      texteDe09P(c,T,tComp,'dixièmes',840,300,54,DI); ligneDe09P(c,T,840,390,110,[{w:'5',t:tCinq,c:DI},{w:'>',t:tCestP,c:J},{w:'4',t:tQuat,c:DI}]);
      ligneDe09P(c,T,528,620,150,[{n:'2,5',t:tDonc,c:OK},{w:'>',t:tDonc+.4,c:J},{n:'2,45',t:tDonc+.4}]); }
    else if(T>=l1){ /* deux plongées : laquelle est la plus profonde ? */
      eauDe09P(c,T,130,[180,880],230); scaphDe09P(c,180,570,.9,T); scaphDe09P(c,880,570,.9,T+1);
      et(c,T,tDeux,`2,5${NBSP}m`,180,652,84,BLEU); et(c,T,tDeux2,`2,45${NBSP}m`,880,652,84,BLEU); et(c,T,tLaq,`la plus profonde${NBSP}?`,528,60,58,ROSE);
      if(T>=tAtt+.6){ et(c,T,tAtt+.6,'plus de chiffres',528,330,52,VERT); et(c,T,tAtt+.6,`= plus grand${NBSP}?`,528,425,52,VERT); barreDe09P(c,335,470,722,288,(T-tCa)/.6); } }
    else { /* l'accroche : le port */
      c.fillStyle='#d0ebff'; c.fillRect(-120,-20,1300,760); c.fillStyle='#fff'; for(const [x,y] of [[620,70],[980,130]]){ c.beginPath(); c.ellipse(x,y,70,24,0,0,7); c.ellipse(x+40,y-16,44,26,0,0,7); c.fill(); }
      c.fillStyle='#e03131'; c.strokeStyle='#7d1a1a'; c.lineWidth=6; c.beginPath(); c.moveTo(690,330); c.lineTo(1180,290); c.lineTo(1180,640); c.lineTo(790,640); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(697,345); c.lineTo(1180,306); c.lineTo(1180,336); c.lineTo(708,374); c.fill();
      c.strokeStyle='#e67700'; c.lineWidth=10; c.lineCap='round'; for(const x of [392,568]){ c.beginPath(); c.moveTo(x,330); c.lineTo(x,700); c.stroke(); } for(let y=360;y<700;y+=52){ c.beginPath(); c.moveTo(392,y); c.lineTo(568,y); c.stroke(); }
      scaphDe09P(c,480,690,1.05,T); c.fillStyle='rgba(28,126,214,.62)'; c.fillRect(300,530,880,220); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); for(let x=300;x<=1180;x+=10) c.lineTo(x,530+Math.sin(x*.03+T*1.6)*5); c.stroke();
      c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.lineWidth=5; c.fillRect(-120,400,450,360); for(let j=0;j<5;j++){ c.beginPath(); c.moveTo(-120,400+j*72); c.lineTo(330,400+j*72); for(let k=0;k<4;k++){ const x=-90+k*130+(j%2)*60; if(x<330){ c.moveTo(x,400+j*72); c.lineTo(x,472+j*72); } } c.stroke(); } c.fillStyle='#8d5524'; c.fillRect(-120,384,470,24);
      c.save(); c.translate(110,262); c.rotate(-.05); c.fillStyle='#fffdf5'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(-170,-105,340,215,14); c.fill(); c.stroke(); c.fillStyle='#e67700'; c.fillRect(-167,-102,31,209); ecrire(c,'profondeur',18,-56,48,'#1c7ed6'); c.strokeStyle='#ced4da'; c.lineWidth=4; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-115,10+k*38); c.lineTo(150,10+k*38); c.stroke(); } c.restore();
      et(c,T,finTitre,'Nathan',480,205,60,BLEU); et(c,T,tSc,'scaphandrier',850,205,60,VERT); if(T>=tPl) et(c,T,T<tNote?tPl:tNote,T<tNote?"il travaille sous l'eau":'il note la profondeur',835,655,47,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[ph('Quelle plongée est',tQp,mq('plongée'),mq('est')),ph(`la plus profonde${NBSP}?`,mq('la'),mq('plus'),mq('profonde'))],pause:pause1,
      choix:[[decDe09P(`3,8${NBSP}m`),MQ('A')-q1,mq('trois',3)-q1],[decDe09P(`3,75${NBSP}m`),MQ('B')-q1,mq('trois',4)-q1],['égales',MQ('C')-q1,mq('elles')-q1]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[ph('trois virgule huit',tTr2,mr('virgule'),mr('huit',2))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[ph('Quel signe mettre',mk('Quel'),tSig,mk('mettre')),ph(`entre les deux${NBSP}?`,mk('entre'),mk('les'),mk('deux',2))],pause:pause2,
      choix:[['<span class="signeDe09P">&lt;</span>',MK('A')-q2,mk('plus')-q2],['<span class="signeDe09P">=</span>',MK('B')-q2,mk('égal')-q2],['<span class="signeDe09P">&gt;</span>',MK('C')-q2,mk('plus',2)-q2]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[ph('la même longueur',ms('la'),tMem,ms('longueur'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,tDonc+1,"Comparer<br>des décimaux");
  return { clips,FIN,titre:"Les plongées du scaphandrier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
