/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 12 : « L'enquête du cuisinier de la cantine » (micro ce1_donnees_produire), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-produire-paysage.json.
   Karim, cuisinier (toque, tablier), fait une enquête : un bâton par réponse ; il compte : pomme 6, banane 3, mangue 5 (14 enfants) ;
   puis le diagramme : une barre par fruit (axe 0 à 6), pas une barre par enfant.
   Q1 : combien de barres ? A 3, B 14, C 6 → A. Q2 : quel diagramme est juste ? A (banane à 5), B (juste), C (mangue à 3) → B.
   Questions et réponses à x < 512 (Q2 : quatre cases, les diagrammes A, B, C et le tableau). Ceinture blanche. Dessins propres à l'épisode (suffixe Sda12P).
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ (valeurs écrites au-dessus des barres si ecrites[i]) : x0, yb = l'origine ; pas = la hauteur d'un carreau ; grad = ce que vaut un carreau ;
   u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; icones[i](c,x,y) sous la barre */
function diagSda12PE(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],ecrites=[],tv=44,z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v/grad*pas;
  if(z<=0) return {bx,yv,xF};
  c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(x0-tn*1.9,yb-nc*pas-50,xF-x0+tn*1.9+20,nc*pas+50+tNom*2.1,18); c.fill();
  c.strokeStyle='#d0ebff'; c.lineWidth=3; for(let k=1;k<=nc;k++){ c.beginPath(); c.moveTo(x0,yb-k*pas); c.lineTo(xF,yb-k*pas); c.stroke(); }
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v/grad*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#e67700':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    if(ecrites[i]&&k>=1) ecrire(c,String(v),bx(i),yb-h-tv*.62,tv*(lu>0?1.15:1),lu>0?'#c92a2a':'#212529'); });
  c.strokeStyle='#343a40'; c.fillStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yb-nc*pas-30); c.stroke(); c.beginPath(); c.moveTo(x0,yb-nc*pas-44); c.lineTo(x0-11,yb-nc*pas-24); c.lineTo(x0+11,yb-nc*pas-24); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let k=0;k<=nc;k++){ const y=yb-k*pas, lu=num[k]||0; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0-12,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45+.4*Math.min(1,lu)})`; c.beginPath(); c.arc(x0-20-tn*.5,y,tn*.72,0,7); c.fill(); }
    ecrire(c,String(k*grad),x0-20,y,tn*(1+.25*Math.min(1,lu)),lu>0?'#c92a2a':'#212529','right'); }
  noms.forEach((nm,i)=>{ if(icones[i]) icones[i](c,bx(i),yb+tNom*.9); else ecrire(c,nm,bx(i),yb+tNom*.85,tNom,'#1864ab'); });
  c.restore(); return {bx,yv,xF}; }
/* Une étiquette barrée (le piège) */
function barreSda12PE(c,txt,x,y,t,z){ if(z<=0) return; etiquetteME(c,txt,x,y,t,{z,coul:'#868e96'}); c.save(); c.font=`800 ${t*Math.min(1.15,z)}px "Segoe UI"`; const w=c.measureText(txt).width*.6;
  c.strokeStyle='#c92a2a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w,y+t*.35); c.lineTo(x+w,y-t*.35); c.stroke(); c.restore(); }
/* Un tableau (recopié du 07) : x, y ; lc = largeurs des colonnes ; lh = hauteurs des lignes ; cell(c,r,k,cx,cy,w,h) dessine une case ;
   lueurL[r] éclaire une ligne ; lueurK['r,k'] une case (orange) ; trait = ligne r au-dessus de laquelle le trait est épais (le total) */
function tableauSda12PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurK={},trait=-1,z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,lc[0],H); if(trait>=0){ c.fillStyle='#fff3bf'; c.fillRect(x,Y(trait),W,H-(Y(trait)-y)); c.fillStyle='#ffe8a1'; c.fillRect(x,Y(trait),lc[0],H-(Y(trait)-y)); }
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.75*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.lineWidth=r===trait?9:4; c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+4,Y(r)+4,lc[k]-8,lh[r]-8); } }
  c.restore(); return R; }
function encreSda12P(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Les bâtons d'une enquête : x, y = le pied du 1er bâton ; n bâtons (u = combien sont tracés, décimal) ; par paquets de 5 (le 5e barre les 4 autres) ;
   h = la hauteur ; e = l'écart ; compte = combien sont numérotés au-dessus */
function batonsSda12PE(c,x,y,n,{u=n,h=70,e=22,coul='#343a40',compte=0,paquets=true}={}){ const xs=[]; let xx=x;
  for(let k=0;k<n;k++){ const dans5=paquets&&k%5===4; if(!dans5){ xs.push([xx,0]); xx+=e; } else xs.push([xx,1]); if(dans5) xx+=e*1.6; }
  c.save(); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round';
  xs.forEach(([bx,diag],k)=>{ const v=Math.min(1,u-k); if(v<=0) return;
    if(!diag){ c.beginPath(); c.moveTo(bx,y); c.lineTo(bx,y-h*v); c.stroke(); }
    else { const x0=bx-4*e-6; c.beginPath(); c.moveTo(x0,y-h*.15); c.lineTo(x0+(4*e+12)*v,y-h*.15-h*.7*v); c.stroke(); } });
  for(let k=0;k<Math.min(compte,xs.length);k++) if(!xs[k][1]) ecrire(c,String(k+1),xs[k][0],y-h-26,34,'#c92a2a');
  c.restore(); return xx; }
/* Les fruits : 'pomme', 'banane', 'mangue' (centre x, y ; r = la taille) */
function fruitSda12PE(c,x,y,r,sorte){ c.save(); c.translate(x,y);
  if(sorte==='pomme'){ c.fillStyle='#e03131'; c.beginPath(); c.arc(-r*.3,0,r*.62,0,7); c.arc(r*.3,0,r*.62,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(-r*.4,-r*.25,r*.18,0,7); c.fill();
    c.strokeStyle='#5c3d1e'; c.lineWidth=r*.12; c.beginPath(); c.moveTo(0,-r*.5); c.lineTo(r*.08,-r*.9); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(r*.3,-r*.8,r*.25,r*.12,-.4,0,7); c.fill(); }
  else if(sorte==='banane'){ c.strokeStyle='#fab005'; c.lineWidth=r*.55; c.lineCap='round'; c.beginPath(); c.arc(0,-r*.6,r*1.05,.25*Math.PI,.75*Math.PI); c.stroke();
    c.strokeStyle='#5c3d1e'; c.lineWidth=r*.15; c.beginPath(); c.moveTo(r*.72,r*.1); c.lineTo(r*.9,-r*.05); c.stroke(); }
  else { c.fillStyle='#fd7e14'; c.beginPath(); c.ellipse(0,0,r*.72,r*.95,.5,0,7); c.fill(); c.fillStyle='#82c91e'; c.beginPath(); c.ellipse(r*.25,-r*.4,r*.35,r*.5,.5,0,7); c.fill();
    c.fillStyle='#fd7e14'; c.beginPath(); c.ellipse(0,r*.05,r*.62,r*.8,.5,0,7); c.fill(); }
  c.restore(); }
/* KARIM, le cuisinier : toque blanche, veste blanche, tablier bleu ; il épluche une pomme (un couteau) */
function karimSda12PE(c,x,yBas,s=1,{T=0,epluche=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a0663a';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-46,-220,42,200,12); c.roundRect(4,-220,42,200,12); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-56,-40,54,40,10); c.roundRect(2,-40,54,40,10); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-64,-414,128,210,30); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; for(const yy of [-380,-340,-300]){ c.beginPath(); c.arc(-14,yy,5,0,7); c.arc(14,yy,5,0,7); c.fill(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-54,-280,108,250,[10,10,16,16]); c.fill();
  const d=epluche*6*Math.sin(T*8);
  c.strokeStyle='#f8f9fa'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(58,-390); c.lineTo(70,-300); c.stroke(); c.beginPath(); c.moveTo(-58,-390); c.lineTo(-62,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(70,-300); c.lineTo(30,-250+d); c.stroke(); c.beginPath(); c.moveTo(-62,-300); c.lineTo(-20,-256); c.stroke();
  fruitSda12PE(c,0,-256,34,'pomme');
  c.fillStyle='#adb5bd'; c.save(); c.translate(30,-250+d); c.rotate(-.6); c.fillRect(-4,-30,8,30); c.fillStyle='#5c3d1e'; c.fillRect(-5,0,10,26); c.restore();
  if(epluche>0){ c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(20,-236); c.quadraticCurveTo(40,-190,24,-150+6*Math.sin(T*3)); c.stroke(); }
  c.fillStyle=PEAU; c.fillRect(-15,-444,30,34); c.beginPath(); c.arc(0,-480,48,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-486,6,0,7); c.arc(17,-486,6,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-18,-466); c.quadraticCurveTo(0,-474,18,-466); c.stroke();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-462,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-552,92,34,6); c.fill(); c.stroke();
  for(const [dx,r] of [[-30,30],[0,36],[30,30]]){ c.beginPath(); c.arc(dx,-566,r,0,7); c.fill(); }
  c.restore(); }
/* Un enfant de la file, avec son plateau (pied x, yBas ; coul = son pull) */
function enfantSda12PE(c,x,yBas,s,coul,peau){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.fillRect(-22,-110,18,110); c.fillRect(4,-110,18,110);
  c.fillStyle=coul; c.beginPath(); c.roundRect(-34,-230,68,124,18); c.fill();
  c.fillStyle='#adb5bd'; c.fillRect(-60,-170,120,12); c.fillStyle='#fff'; c.beginPath(); c.arc(-24,-178,12,0,7); c.fill(); fruitSda12PE(c,20,-182,12,['pomme','banane','mangue'][Math.abs(Math.round(x))%3]);
  c.fillStyle=peau; c.beginPath(); c.arc(0,-262,32,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-10,-266,4,0,7); c.arc(10,-266,4,0,7); c.fill();
  c.restore(); }
/* La cuisine de la cantine : carrelage, plan de travail, casseroles ; la salle et la file d'enfants */
function cantineSda12PE(c){ c.fillStyle='#fff9db'; c.fillRect(-170,-40,1396,520);
  c.strokeStyle='rgba(0,0,0,.07)'; c.lineWidth=2; for(let x=-170;x<1226;x+=50){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,480); c.stroke(); } for(let y=-40;y<480;y+=50){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(-170,360,1396,30); c.fillStyle='#ced4da'; c.fillRect(-170,390,1396,410);
  for(const [x,col] of [[580,'#495057'],[680,'#adb5bd']]){ c.fillStyle=col; c.beginPath(); c.roundRect(x,300,80,60,8); c.fill(); c.fillRect(x-14,306,14,8); }
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(380,320,160,40,10); c.fill(); fruitSda12PE(c,410,330,18,'pomme'); fruitSda12PE(c,460,334,18,'banane'); fruitSda12PE(c,510,330,18,'mangue');
  [[-40,'#f783ac','#e0ac69'],[60,'#4dabf7','#8d5a3b'],[160,'#69db7c','#f1c27d'],[260,'#ffa94d','#a0663a']].forEach(([x,col,peau])=>enfantSda12PE(c,x,640,1.05,col,peau)); }
/* Une marque ✓ (vert) ou ✗ (rouge) */
function marqueSda12PE(c,ok,x,y,t,z=1){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.fillStyle=ok?'rgba(211,249,216,.95)':'rgba(255,227,227,.95)'; c.beginPath(); c.arc(x,y,t*.62*k,0,7); c.fill();
  ecrire(c,ok?'✓':'✗',x,y+2,t*k,ok?'#2b8a3e':'#c92a2a'); c.restore(); }

FILMS['produire']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.065,'01-batons':6.025,'02-tableau':10.06,'03-diagramme':8.605,'04-question':12.89,'04b-reponse':11.1,
    '05-question':8.355,'05b-reponse':7.11,'06-appris':9.96,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-batons':1.2,'02-tableau':1.2,'03-diagramme':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ba,tb,dg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tKarim0=m0('Karim'), tCuisinier0=m0('cuisinier'), tFruit0=m0('fruit'), tEnfants0=m0('enfants'), tEnquete0=m0('enquête');
  const m1=(w,n=1)=>mot('01-batons',w,n), tChaque1=m1('Chaque'), tBaton1=m1('bâton'), tReponse1=m1('réponse');
  const m2=(w,n=1)=>mot('02-tableau',w,n), tCompte2=m2('compte'), tTableau2=m2('tableau'), tPomme2=m2('Pomme'), tSix2=m2('six'), tBanane2=m2('Banane'), tTrois2=m2('trois'), tMangue2=m2('Mangue'), tCinq2=m2('cinq');
  const m3=(w,n=1)=>mot('03-diagramme',w,n), tDiag3=m3('diagramme'), tFruit3=m3('fruit'), tEnfant3=m3('enfant'), tPommes3=m3('pommes'), tSix3=m3('six');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBarresQ=mq1('barres');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tFruit4=mr1('fruit'), tPomme4=mr1('pomme'), tBanane4=mr1('banane'), tMangue4=mr1('mangue'), tTrois4=mr1('Trois'), tQuatorze4=mr1('quatorze'), tEnfant4=mr1('enfant');
  const mq2=(w,n=1)=>mot('05-question',w,n), tJusteQ=mq2('juste');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tPomme5=mr2('Pomme'), tBanane5=mr2('banane'), tTrois5=mr2('trois'), tMangue5=mr2('mangue'), tCinq5=mr2('cinq'), tHauteur5=mr2('hauteur');
  const mA=(w,n=1)=>mot('06-appris',w,n), tBatonA=mA('bâton'), tCompteA=mA('compte'), tRemplisA=mA('remplis'), tBarreA=mA('barre'), tPossibleA=mA('possible');
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const FR=['pomme','banane','mangue'], VALS=[6,3,5], COULS=['#ff6b6b','#ffd43b','#ffa94d'];
  /* l'ordre des 14 réponses (6 pommes, 3 bananes, 5 mangues) */
  const ORDRE=[0,1,2,0,0,2,1,0,2,2,0,1,2,0];
  const nbJusque=(k,u)=>ORDRE.slice(0,Math.floor(u)).filter(x=>x===k).length+((ORDRE[Math.floor(u)]===k)?u%1:0);
  /* les bâtons, une ligne par fruit (x, y0 = le haut ; dy = l'écart des lignes) ; u = combien de réponses tracées ; lL[k] = lueur de la ligne k */
  function lignesBatons(c,x,y0,dy,{u=14,lL={},t=1}={}){ FR.forEach((fr,k)=>{ const y=y0+k*dy, l=lL[k]||0;
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.5*l})`; c.beginPath(); c.roundRect(x-20,y-dy*.45,470*t,dy*.9,16); c.fill(); }
      fruitSda12PE(c,x+24*t,y,28*t,fr); ecrire(c,fr,x+64*t,y,44*t,'#1864ab','left');
      batonsSda12PE(c,x+250*t,y+34*t,VALS[k],{u:nbJusque(k,u),h:68*t,e:22*t}); }); }
  const tableauFruits=(c,G,{lL={},nums=[1,1,1],tn=46,rf=24,dxf=40,dxt=20,tv=62}={})=>tableauSda12PE(c,{...G,lueurL:lL,cell:(c,ri,k,x,y,w)=>{
    if(k===0){ const fx=x-w/2+dxf, g=fx+rf+8; fruitSda12PE(c,fx,y,rf,FR[ri]);   /* HD 09/12 : le nom commence APRÈS le fruit (il mordait sur « pomme ») */
      c.font=`800 ${tn}px "Segoe UI"`; const tw=c.measureText(FR[ri]).width, t2=Math.min(tn,tn*(x+w/2-8-g)/tw);
      encreSda12P(c,FR[ri],g,y,t2,'#1864ab','left'); return; }
    const z=nums[ri]; if(z>0) encreSda12P(c,String(VALS[ri]),x,y,tv*Math.min(1.15,z)); }});
  const icoE=i=>(c,x,y)=>{ fruitSda12PE(c,x-64,y+2,18,FR[i]); ecrire(c,FR[i],x-34,y,32,'#1864ab','left'); };   /* HD 09/12 : le fruit ne touche plus le nom */
  const icoQ=i=>(c,x,y)=>fruitSda12PE(c,x,y+4,22,FR[i]);
  const DE={x0:170,yb:510,pas:62,grad:1,nc:6,vals:VALS,couls:COULS,icones:[0,1,2].map(icoE),noms:FR,lb:120,ecart:56,tn:40,tNom:40};
  const DQ={x0:150,yb:520,pas:58,grad:1,nc:6,vals:VALS,couls:COULS,icones:[0,1,2].map(icoQ),noms:FR,lb:76,ecart:34,tn:36,tNom:36};
  const icoM=i=>(c,x,y)=>fruitSda12PE(c,x,y-2,16,FR[i]);
  const PETITS=[[6,5,5],[6,3,5],[6,3,3]];
  const diag=(c,D,o={})=>diagSda12PE(c,{...D,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,50*zoom(T,t,.4),coul,'left'); };
      L(tBatonA,'1. un bâton par réponse',170,215);
      L(tCompteA,'2. je compte,',170,315); L(tRemplisA,'je remplis le tableau',235,390,CRAIE.jaune);
      L(tBarreA,'3. une barre',170,490); L(tPossibleA-.2,'par réponse possible',235,565,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : quel diagramme est juste ? quatre cases : A, B, C et le tableau */
      cantineSda12PE(c); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      const CASES=[[12,46],[264,46],[12,350]];
      PETITS.forEach((vals,d)=>{ const [qx,qy]=CASES[d];
        c.fillStyle='rgba(255,255,255,.95)'; c.strokeStyle=enR&&d===1&&T>=tB2?'#2b8a3e':'#adb5bd'; c.lineWidth=enR&&d===1&&T>=tB2?7:3; c.beginPath(); c.roundRect(qx,qy,240,294,16); c.fill(); c.stroke();
        const lu=[]; if(enR){ if(T>=tPomme5) lu[0]=d===1?1:0; if(T>=tBanane5) lu[1]=d===1||d===0?1:0; if(T>=tMangue5) lu[2]=d===1||d===2?1:0; }
        const D={x0:qx+52,yb:qy+232,pas:30,grad:1,nc:6,vals,couls:COULS,icones:[0,1,2].map(icoM),noms:FR,lb:42,ecart:14,tn:28,tNom:26};
        const R=diagSda12PE(c,{...D,lueurs:lu});
        rondNombreE(c,'ABC'[d],qx+214,qy+30,26,{coul:'#fff'});
        if(enR){ if(d===0&&T>=tTrois5) marqueSda12PE(c,false,R.bx(1),R.yv(5)-24,32,zoom(T,tTrois5,.4));
          if(d===2&&T>=tCinq5) marqueSda12PE(c,false,R.bx(2),R.yv(3)-24,32,zoom(T,tCinq5,.4));
          if(d===1){ [[tSix2,0],[tTrois5,1],[tCinq5,2]].forEach(([t,i],j)=>{ const tt=[tPomme5,tTrois5,tCinq5][j]; if(T>=tt+.15) marqueSda12PE(c,true,R.bx(i),R.yv(vals[i])-24,30,zoom(T,tt+.15,.4)); }); } } });
      /* le tableau (case 4) */
      const lL={}; if(enR){ if(T>=tPomme5&&T<tBanane5) lL[0]=.7; if(T>=tBanane5&&T<tMangue5) lL[1]=.7; if(T>=tMangue5&&T<tHauteur5) lL[2]=.7; }
      tableauFruits(c,{x:268,y:360,lc:[160,78],lh:[90,90,90]},{lL,tn:34,rf:16,dxf:22,dxt:16,tv:56});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : combien de barres ? réponse : une par fruit, 3 ; pas 14 */
      cantineSda12PE(c); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const u=[0,0,0]; if(enR){ [tPomme4,tBanane4,tMangue4].forEach((t,i)=>{ u[i]=entreE(T,t-.1,t+.4); }); }
      diag(c,DQ,{u,lueurs:enR&&T>=tTrois4?[1,1,1]:[]});
      if(!enR&&T>=tBarresQ) rondNombreE(c,'?',330,260,52,{z:zoom(T,tBarresQ,.5),coul:ORANGE});
      if(enR){ if(T>=tFruit4&&T<tTrois4) etiquetteME(c,'une barre par fruit',300,100,44,{z:zoom(T,tFruit4,.45),coul:BLEU});
        if(T>=tTrois4) etiquetteME(c,'3 barres',300,100,52,{z:zoom(T,tTrois4,.45),coul:VERT,lueur:1});
        if(T>=tQuatorze4) barreSda12PE(c,'14 enfants',300,612,42,zoom(T,tQuatorze4,.45)); }
      tab.maj(); return; }

    if(T>=dg){ /* 03 : le diagramme ; une barre par fruit, pas une par enfant ; la barre des pommes monte jusqu'à 6 */
      cantineSda12PE(c); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-170,-40,1396,800);
      const u=[entreE(T,tPommes3,tSix3+.1),entreE(T,tFruit3-.1,tFruit3+.4),entreE(T,tFruit3-.1,tFruit3+.4)];
      const R=diag(c,{...DE,z:zoom(T,dg-.2,.45)},{u,lueurs:T>=tPommes3?[1,0,0]:[],num:T>=tSix3?{6:1}:{}});
      if(T>=tFruit3){ etiquetteME(c,'une barre',890,140,46,{z:zoom(T,tFruit3,.45),coul:BLEU,lueur:1}); etiquetteME(c,'par fruit',890,220,46,{z:zoom(T,tFruit3,.45),coul:BLEU,lueur:1}); }
      if(T>=tEnfant3) barreSda12PE(c,'par enfant',890,330,44,zoom(T,tEnfant3,.45));
      if(T>=tSix3) etiquetteME(c,'pomme : 6'.replace(' :',NBSP+':'),890,450,48,{z:zoom(T,tSix3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=ba){ /* 01-02 : un bâton par réponse ; puis on compte et on remplit le tableau */
      cantineSda12PE(c); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-170,-40,1396,800);
      if(T<tb){ const u=14*entreE(T,tChaque1+.2,fin('01-batons'));
        lignesBatons(c,150,170,150,{u});
        if(T>=tBaton1) etiquetteME(c,'un bâton par réponse',450,610,48,{z:zoom(T,tBaton1,.45),coul:ROSE,lueur:T>=tReponse1?1:0});
        tab.maj(); return; }
      const lL={}; [[tPomme2,tBanane2,0],[tBanane2,tMangue2,1],[tMangue2,1e9,2]].forEach(([a,b,k])=>{ if(T>=a&&T<b+.6) lL[k]=1; });
      if(T>=tCompte2&&T<tPomme2){ lL[0]=lL[1]=lL[2]=.4; }
      lignesBatons(c,110,170,150,{lL,t:.9});
      if(T>=tTableau2){ const nums=[T>=tSix2?zoom(T,tSix2,.4):0,T>=tTrois2?zoom(T,tTrois2,.4):0,T>=tCinq2?zoom(T,tCinq2,.4):0];
        tableauFruits(c,{x:620,y:110,lc:[250,140],lh:[130,130,130],z:zoom(T,tTableau2,.45)},{lL,nums}); }
      tab.maj(); return; }

    /* l'accroche : la cuisine ; Karim épluche une pomme ; les enfants font la queue */
    cantineSda12PE(c);
    karimSda12PE(c,820,650,.95,{T,epluche:T<tFruit0?1:0});
    if(T>=tKarim0) etiquetteME(c,'Karim',560,90,56,{z:zoom(T,tKarim0,.45),coul:BLEU});
    if(T>=tCuisinier0) etiquetteME(c,'cuisinier',560,180,46,{z:zoom(T,tCuisinier0,.45),coul:VERT});
    if(T>=tFruit0){ etiquetteME(c,`quel fruit${NBSP}?`,170,100,48,{z:zoom(T,tFruit0,.45),coul:ROSE}); }
    if(T>=tEnquete0) etiquetteME(c,'une enquête',560,270,52,{z:zoom(T,tEnquete0,.45),coul:ORANGE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de'),qa('barres Karim'),qa(`doit-il dessiner${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quel diagramme'),qb('est juste${NBSP}?'.replace('${NBSP}',NBSP)),qb(`A, B, ou C${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['14',tqa('B'),tqa('quatorze')],['6',tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra(`Une barre par fruit${NBSP}:`),ra('pomme, banane,'),ra('mangue. Trois barres.'),ra(`Pas quatorze${NBSP}:`),ra('on ne fait pas une'),ra(`barre par enfant${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tqb('A'),tqb('A')],['',tqb('B'),tqb('B')],['',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Pomme six,'),rb('banane trois,'),rb('mangue cinq${NBSP}:'.replace('${NBSP}',NBSP)),rb('chaque barre a'),rb('la bonne hauteur.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSix3+.6,`Faire un<br>diagramme`);
  return { clips,FIN,titre:`L'enquête du cuisinier de la cantine`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ba,tb,dg,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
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
