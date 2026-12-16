/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 11 : « La girafe et l'autruche », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-arrondir-short.json.
   Dans la savane, une girafe mesure 5,8 m. À l'unité près ? A 6 m, B 5 m, C 8 m → A (8 dixièmes : 5 ou plus, je monte). À toi : une autruche, 2,5 m.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De11).
   ============================================================ */

/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe11(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe11(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe11(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe11(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeDe11(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe11(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles */
function margoDe11(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066', b=Math.sin(T*9)*5*haut;
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(haut){ c.lineTo(-52,-160+b); c.lineTo(-58,-212+b); } else c.lineTo(-34,-92); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(gilet){ c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-136,66,66,16); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-98); c.lineTo(29,-98); c.moveTo(4,-132); c.lineTo(4,-74); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-208,62,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10,-210); c.quadraticCurveTo(-6,-250,22,-246); c.quadraticCurveTo(50,-250,54,-210); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  if(poids){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(66,-136,19,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(60,-143,5,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120);
  if(haut){ c.lineTo(78,-150+b); c.lineTo(88,-206+b); } else if(lance){ c.lineTo(60,-140); c.lineTo(104,-172); } else if(poids){ c.lineTo(54,-92); c.lineTo(68,-116); } else if(jumelles){ c.lineTo(58,-92); c.lineTo(50,-116); } else c.lineTo(40,-94);
  c.stroke();
  if(jumelles){ c.strokeStyle='#212529'; c.lineWidth=3; for(const d of [0,26]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(26+d,-130,22,32,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(37+d,-129,9,5,0,0,7); c.fill(); } }
  c.restore(); }
/* La DROITE de l'arrondi : 10 pas entre deux entiers a et a+1 ; le nombre « txt » au pas i (instant tN) ; à tF deux flèches : la courte (verte) vers l'entier le plus proche, la longue (grise) vers l'autre */
function droiteDe11(c,T,x0,x1,y,a,i,txt,{t=0,tN=0,tF=1e9,taille=64}={}){ if(T<t) return; const xD=droiteNA(c,T,x0,x1,y,10,{ecrits:{0:String(a),10:String(a+1)},taille,lueurs:{[i>=5?10:0]:T>=tF?1:0}});
  const xi=xD(i); if(T>=tN){ const z=zoom(T,tN,.4); c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(xi,y,15*Math.min(1.1,z),0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.stroke(); decimalND(c,txt,xi,y-taille*1.05,taille*1.15,{coul:CRAIE.jaune,z}); }
  if(T<tF) return; const u=Math.min(1,(T-tF)/.7), yF=y+48, fl=(xb,coul,lw)=>{ const s=Math.sign(xb-xi), xe=xi+(xb-xi)*u; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(xi+s*8,yF); c.lineTo(xe-s*lw*1.6,yF); c.stroke();
    c.beginPath(); c.moveTo(xe,yF); c.lineTo(xe-s*lw*2.6,yF-lw*1.7); c.lineTo(xe-s*lw*2.6,yF+lw*1.7); c.closePath(); c.fill(); };
  fl(xD(i>=5?0:10)+(i>=5?34:-34),'#adb5bd',7); fl(xD(i>=5?10:0)+(i>=5?-34:34),CRAIE.ok,11); }
/* La SAVANE : ciel chaud, soleil, collines, herbe sèche ; ySol = le haut du sol */
function savaneDe11(c,ySol=600){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,ySol); c.fillStyle='#ffc078'; c.beginPath(); c.arc(90,110,58,0,7); c.fill(); c.fillStyle='#e8c98a'; c.beginPath(); c.moveTo(0,ySol); c.quadraticCurveTo(230,ySol-120,480,ySol-20); c.quadraticCurveTo(760,ySol-130,1056,ySol-30); c.lineTo(1056,ySol); c.fill();
  c.fillStyle='#e9b949'; c.fillRect(0,ySol,1056,730-ySol); c.strokeStyle='#a97b1a'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<16;k++){ const x=30+k*67, y=ySol+30+(k*41)%Math.max(20,690-ySol); c.beginPath(); c.moveTo(x,y); c.lineTo(x-8,y-22); c.moveTo(x,y); c.lineTo(x+1,y-28); c.moveTo(x,y); c.lineTo(x+9,y-21); c.stroke(); } }
/* Un ACACIA parasol : (x, yBas) = le pied, h */
function acaciaDe11(c,x,yBas,h){ c.strokeStyle='#7a5230'; c.lineCap='round'; c.lineWidth=26; c.beginPath(); c.moveTo(x,yBas); c.quadraticCurveTo(x+16,yBas-h*.45,x,yBas-h*.68); c.stroke(); c.lineWidth=13; for(const d of [-110,-40,60,120]){ c.beginPath(); c.moveTo(x,yBas-h*.62); c.lineTo(x+d,yBas-h*.86); c.stroke(); }
  c.fillStyle='#5c940d'; for(const [a,b,w] of [[-110,0,80],[0,-16,110],[110,0,84],[-50,16,90],[60,14,90]]){ c.beginPath(); c.ellipse(x+a,yBas-h*.9+b,w,34,0,0,7); c.fill(); } c.fillStyle='#74b816'; for(const [a,b,w] of [[-80,-14,50],[30,-26,70],[110,-12,44]]){ c.beginPath(); c.ellipse(x+a,yBas-h*.9+b,w,15,0,0,7); c.fill(); } }
/* La GIRAFE, la tête à droite : (x, yBas) = sous le corps ; 520 px de haut à s = 1 (les cornes touchent le haut) */
function girafeDe11(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const J='#f8c24a', F='#8a5a12', K='#b5651d', m=Math.sin(T*5)*3; c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle=F; c.lineWidth=9; c.beginPath(); c.moveTo(-108,-262); c.quadraticCurveTo(-146,-220,-136,-165); c.stroke(); c.fillStyle='#5c3d0a'; c.beginPath(); c.ellipse(-136,-156,9,17,0,0,7); c.fill();
  for(const px of [-84,-48,46,80]){ c.strokeStyle=F; c.lineWidth=31; c.beginPath(); c.moveTo(px,-200); c.lineTo(px,-14); c.stroke(); c.strokeStyle=J; c.lineWidth=22; c.stroke(); c.fillStyle='#5c3d0a'; c.fillRect(px-15,-16,30,16); }
  c.fillStyle=J; c.strokeStyle=F; c.lineWidth=6; c.beginPath(); c.moveTo(-112,-250); c.quadraticCurveTo(-90,-310,0,-306); c.quadraticCurveTo(56,-318,84,-360); c.lineTo(130,-470); c.lineTo(172,-452); c.lineTo(122,-258); c.quadraticCurveTo(106,-182,30,-180); c.quadraticCurveTo(-100,-168,-112,-250); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=K; for(const [a,b,w,h] of [[-74,-262,20,15],[-30,-280,18,14],[-34,-222,22,16],[16,-254,20,17],[60,-282,17,17],[72,-226,19,16],[102,-340,13,16],[118,-392,11,14],[138,-436,9,11],[98,-296,12,13],[-78,-214,15,12],[26,-210,16,11]]){ c.beginPath(); c.ellipse(a,b,w,h,.4,0,7); c.fill(); }
  c.strokeStyle=F; c.lineWidth=8; for(const d of [138,158]){ c.beginPath(); c.moveTo(d,-486); c.lineTo(d-4,-510); c.stroke(); c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(d-4,-512,8,0,7); c.fill(); }
  c.fillStyle=J; c.lineWidth=6; c.beginPath(); c.ellipse(120,-476,20,10,-.4,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(168,-466,42,25,.28,0,7); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.beginPath(); c.ellipse(196,-456+m*.4,21,18,.28,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(164,-476,6.5,0,7); c.fill(); c.lineWidth=4; c.beginPath(); c.moveTo(184,-448+m*.6); c.lineTo(210,-446+m*.6); c.stroke(); c.restore(); }
/* L'AUTRUCHE, la tête à gauche : (x, yBas) ; 450 px de haut à s = 1 ; pas = elle marche */
function autrucheDe11(c,x,yBas,s,T,pas=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=pas*Math.sin(T*7)*30, R='#e8a598', RF='#a85a4a'; c.lineCap='round'; c.lineJoin='round';
  for(const sg of [-1,1]){ c.strokeStyle=RF; c.lineWidth=19; c.beginPath(); c.moveTo(sg*18,-170); c.lineTo(sg*18+sg*a*.5+12,-95); c.lineTo(sg*18+sg*a,-8); c.lineTo(sg*18+sg*a-30,-6); c.stroke(); c.strokeStyle=R; c.lineWidth=11; c.stroke(); }
  c.strokeStyle=RF; c.lineWidth=31; c.beginPath(); c.moveTo(-70,-235); c.quadraticCurveTo(-140,-270,-112,-400); c.stroke(); c.strokeStyle=R; c.lineWidth=22; c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; for(const [p,q2,w] of [[118,-262,38],[132,-228,40],[112,-196,36]]){ c.beginPath(); c.ellipse(p,q2,w,21,-.3,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.ellipse(16,-232,104,68,-.06,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=5; for(let k=0;k<5;k++){ c.beginPath(); c.arc(-20+k*24,-236,26,.2*Math.PI,.8*Math.PI); c.stroke(); } c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(58,-210,44,17,-.2,0,7); c.fill();
  c.fillStyle=R; c.strokeStyle=RF; c.lineWidth=5; c.beginPath(); c.ellipse(-118,-422,33,25,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f59f00'; c.beginPath(); c.moveTo(-144,-432); c.lineTo(-194,-416); c.lineTo(-144,-406); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-124,-428,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-127,-428,6,0,7); c.fill(); c.restore(); }
/* La TOISE : (x, yBas), H px, n graduations ; un trait pointillé part du sommet vers l'animal (xA) */
function toiseDe11(c,x,yBas,H,n,xA,yA){ c.fillStyle='#fff9db'; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(x-26,yBas-H,52,H,6); c.fill(); c.stroke(); c.lineWidth=4; for(let k=1;k<n;k++){ const y=yBas-H*k/n; c.beginPath(); c.moveTo(x-24,y); c.lineTo(x-24+(k%10?18:38),y); c.stroke(); }
  c.save(); c.strokeStyle='#e03131'; c.lineWidth=6; c.setLineDash([14,9]); c.beginPath(); c.moveTo(x-30,yA); c.lineTo(xA,yA); c.stroke(); c.restore(); }

FILMS['arrondir']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.25, '01-question':13.59, '01b-reponse':11.4, '02-commentaire':10.04, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['arrondir'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const mq=(w,k=1)=>mot('01-question',w,k), MQ=(l,k=1)=>lettreT('01-question',l,k);
  const mr=(w,k=1)=>mot('01b-reponse',w,k), MR=(l,k=1)=>lettreT('01b-reponse',l,k);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), MC=(l,k=1)=>lettreT('02-commentaire',l,k);
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Je')-.08, tSav=m0('savane'), tGir=m0('girafe'), tCinq0=m0('cinq');
  const tUni=mq("l'unité");
  const tA=MR('A'), tHuit=mr('Huit'), tCinq=mr('cinq'), tMo=mr('monte'), tSix=mr('six'), tB=MR('B'), tCo=mr('coupé'), tC=MR('C'), tPris=mr('pris'), tDi=mr('dixièmes',2);
  const tAu=mc('autruche'), tPas=mc('passe'), tDeux=mc('deux'), tQuel=mc('Quel'), rep=tHuit-.12;
  /* la girafe et sa toise : 6 m = 528 px, donc 5,8 m = 510 px */
  const scene1=(c,T)=>{ savaneDe11(c,560); acaciaDe11(c,880,600,480); toiseDe11(c,360,690,528,60,690,180); girafeDe11(c,560,690,.981,T); margoDe11(c,165,690,1.25,T,{coiffe:'chapeau',jumelles:true}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la savane */
      scene1(c,T); if(T<tGir) et(c,T,tSav,'la savane',560,70,60,ORANGE); else if(T<tCinq0) et(c,T,tGir,'une girafe',560,70,60,ORANGE); et(c,T,tCinq0,`5,8${NBSP}m`,500,76,90,VERT,1); }
    else if(T>=com){ /* à toi : l'autruche, 2,5 m = 450 px */
      savaneDe11(c,560); const u=Math.max(0,Math.min(1,(T-tAu+.3)/1.6)); toiseDe11(c,360,690,540,30,460,240); autrucheDe11(c,1250-640*u,690,1,T,u<1?1:0); margoDe11(c,165,690,1.25,T,{coiffe:'chapeau',jumelles:true});
      if(T<tDeux) et(c,T,com+.2,`À toi${NBSP}!`,700,90,60,ORANGE); et(c,T,tDeux,`2,5${NBSP}m`,700,90,90,VERT,1); et(c,T,tQuel+.6,`à l'unité près${NBSP}?`,862,640,44,ROSE,1); }
    else if(T<rep){ /* la question */
      scene1(c,T); et(c,T,q,`5,8${NBSP}m`,500,76,90,VERT,1); et(c,T,tUni,`à l'unité près${NBSP}?`,862,640,44,ROSE,1); }
    else { /* la réponse : la droite de 5 à 6 */
      droiteDe11(c,T,110,946,185,5,8,'5,8',{t:rep,tN:rep,tF:tMo,taille:72});
      ligneDe11(c,T,528,385,82,[{w:`8${NBSP}:`,t:tHuit,c:DI,k:1},{w:`5 ou plus,`,t:tCinq,k:.75},{w:'je monte',t:tMo,k:.75,c:OK}]);
      ligneDe11(c,T,528,490,104,[{n:'5,8',t:tSix,c:J},{w:'→',t:tSix},{w:`6${NBSP}m`,t:tSix,c:OK,k:.95}]);
      piegeDe11(c,T,'B',90,592,['coupé, pas arrondi'],tB,tCo,tCo+1,{taille:54,r:32}); piegeDe11(c,T,'C',90,672,['le chiffre des dixièmes'],tC,tPris,tDi+.4,{taille:54,r:32}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
    phrase:[ph("À l'unité près,",tUni-.2,tUni,mq('près')),ph(`combien mesure-t-elle${NBSP}?`,mq('combien'),mq('mesure-t-elle'))],pause:pauseQ,
    choix:[[`6${NBSP}mètres`,MQ('A')-q,mq('six')-q],[`5${NBSP}mètres`,MQ('B')-q,mq('cinq')-q],[`8${NBSP}mètres`,MQ('C')-q,mq('huit')-q]],
    tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[ph('je monte : six mètres',mr('je'),tMo,tMo,tSix,mr('mètres'))],suite:[] };
  poserMiniature(outils,tUni+1,`5,8 m<br>à l'unité près${NBSP}?`,ardoiseMini([['5,8 m','#ffd43b'],[`→ ? m`,'#8ce99a']]));
  return { clips,FIN,titre:"La girafe et l'autruche",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
