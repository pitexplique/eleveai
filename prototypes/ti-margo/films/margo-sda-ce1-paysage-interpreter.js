/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 10 : « Les truites du pisciculteur » (micro ce1_donnees_interpreter), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-interpreter-paysage.json.
   Yanis, pisciculteur (bottes, seau de grain), et ses bassins : bassin 1 : 12, bassin 2 : 7, bassin 3 : 12 (valeurs ÉCRITES au-dessus des barres) ; puis le bassin 4 : 10.
   La plus haute = le plus ; même hauteur = autant (12 = 12) ; combien de plus = l'écart (12 − 7 = 5).
   Q1 : bassin 4 (10) : combien de plus que le bassin 2 ? A 10, B 17, C 3 → C. Q2 : le bassin qui en a le moins ? A le bassin 2, B le bassin 4, C le bassin 1 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sda10P).
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ (valeurs écrites au-dessus des barres si ecrites[i]) : x0, yb = l'origine ; pas = la hauteur d'un carreau ; grad = ce que vaut un carreau ;
   u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; icones[i](c,x,y) sous la barre */
function diagSda10PE(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],ecrites=[],tv=44,z=1}=o;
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
/* Le trait pointillé « même hauteur » : de (x1, y) à (x2, y), tracé de u = 0 à 1 */
function niveauSda10PE(c,x1,x2,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*u,y); c.stroke(); c.setLineDash([]); }
/* L'ÉCART : au-dessus de la barre basse (x = centre, lb = largeur), une boîte pointillée orange de yHaut à yBas, et une accolade à droite (z = apparition) */
function ecartSda10PE(c,x,lb,yHaut,yBas,z=1){ if(z<=0) return; const k=Math.min(1,z); c.save(); c.globalAlpha=k;
  c.fillStyle='rgba(255,146,43,.35)'; c.fillRect(x-lb/2,yHaut,lb,yBas-yHaut);
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([12,9]); c.strokeRect(x-lb/2,yHaut,lb,yBas-yHaut); c.setLineDash([]);
  const xa=x+lb/2+14, ym=(yHaut+yBas)/2; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xa,yHaut); c.quadraticCurveTo(xa+16,yHaut,xa+16,yHaut+14); c.lineTo(xa+16,ym-12); c.lineTo(xa+28,ym); c.lineTo(xa+16,ym+12); c.lineTo(xa+16,yBas-14); c.quadraticCurveTo(xa+16,yBas,xa,yBas); c.stroke();
  c.restore(); }
/* Une étiquette barrée (le piège) */
function barreSda10PE(c,txt,x,y,t,z){ if(z<=0) return; etiquetteME(c,txt,x,y,t,{z,coul:'#868e96'}); c.save(); c.font=`800 ${t*Math.min(1.15,z)}px "Segoe UI"`; const w=c.measureText(txt).width*.6;
  c.strokeStyle='#c92a2a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w,y+t*.35); c.lineTo(x+w,y-t*.35); c.stroke(); c.restore(); }
/* Une truite (centre x, y ; s = l'échelle, 1 ≈ 120 px de long ; sens = 1 vers la droite) */
function truiteSda10PE(c,x,y,s=1,sens=1,T=0){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.rotate(.08*Math.sin(T*5));
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-50,0); c.lineTo(-74,-20); c.lineTo(-70,0); c.lineTo(-74,20); c.closePath(); c.fill();
  const g=c.createLinearGradient(0,-22,0,22); g.addColorStop(0,'#5c7a5a'); g.addColorStop(.5,'#ffa8a8'); g.addColorStop(1,'#f1f3f5'); c.fillStyle=g;
  c.beginPath(); c.ellipse(0,0,56,20,0,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.stroke();
  c.fillStyle='#343a40'; for(const [dx,dy] of [[-30,-8],[-14,-12],[4,-10],[-22,-2],[14,-4],[-4,-4]]){ c.beginPath(); c.arc(dx,dy,2.6,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(38,-5,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(40,-5,3,0,7); c.fill();
  c.restore(); }
/* YANIS, le pisciculteur : casquette, pull bleu, salopette-bottes vert olive (waders), seau de grain ; il jette du grain (jette 0 → 1) */
function yanisSda10PE(c,x,yBas,s=1,{T=0,jette=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5a3b';
  c.fillStyle='#4f5d2f'; c.beginPath(); c.roundRect(-48,-230,44,218,14); c.roundRect(4,-230,44,218,14); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-58,-40,58,40,10); c.roundRect(0,-40,58,40,10); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-62,-410,124,200,30); c.fill();
  c.fillStyle='#4f5d2f'; c.beginPath(); c.roundRect(-50,-300,100,90,[10,10,0,0]); c.fill(); c.fillRect(-44,-410,14,120); c.fillRect(30,-410,14,120);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-37,-300,7,0,7); c.arc(37,-300,7,0,7); c.fill();
  /* le bras gauche tient le seau */
  c.strokeStyle='#1c7ed6'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-390); c.lineTo(-92,-290); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=20; c.beginPath(); c.moveTo(-92,-290); c.lineTo(-100,-240); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,-230); c.lineTo(-50,-230); c.lineTo(-62,-140); c.lineTo(-138,-140); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(-100,-230,50,Math.PI,2*Math.PI); c.stroke(); c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(-100,-230,48,10,0,0,7); c.fill();
  /* le bras droit lance le grain */
  const a=-.4-1.1*jette*(.5+.5*Math.sin(T*5)); const ex=56+Math.cos(a)*90, ey=-390+Math.sin(a)*90;
  c.strokeStyle='#1c7ed6'; c.lineWidth=26; c.beginPath(); c.moveTo(56,-390); c.lineTo(ex,ey); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=20; c.beginPath(); c.moveTo(ex,ey); c.lineTo(ex+40,ey-10); c.stroke(); c.fillStyle=PEAU; c.beginPath(); c.arc(ex+44,ey-10,14,0,7); c.fill();
  if(jette>0){ c.fillStyle='#e9c46a'; for(let k=0;k<14;k++){ const p=((T*1.2+k/14)%1); c.beginPath(); c.arc(ex+60+p*260+(k%3)*12,ey-10-80*p+260*p*p+(k%4)*6,5,0,7); c.fill(); } }
  /* la tête, la casquette */
  c.fillStyle=PEAU; c.fillRect(-15,-444,30,34); c.beginPath(); c.arc(0,-480,48,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-484,6,0,7); c.arc(17,-484,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-464,13,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-500,50,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-10,-506,92,14,7); c.fill();
  c.restore(); }
/* La pisciculture : ciel, collines, la rivière au fond, trois bassins de béton avec leurs truites */
function piscicultureSda10PE(c,{T=0,lueurs=[]}={}){ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,520);
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(-170,300); c.quadraticCurveTo(200,180,560,290); c.quadraticCurveTo(900,200,1226,300); c.lineTo(1226,480); c.lineTo(-170,480); c.fill();
  c.fillStyle='#4dabf7'; c.fillRect(-170,300,1396,60); c.fillStyle='rgba(255,255,255,.5)'; for(let k=0;k<14;k++) c.fillRect(-160+k*100+((T*40)%100),325,40,5);
  c.fillStyle='#b2f2bb'; c.fillRect(-170,360,1396,440);
  [[-40,440],[220,440],[480,440]].forEach(([x,y],i)=>{ const lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.beginPath(); c.roundRect(x-14,y-14,248,198,20); c.fill(); }
    c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x,y,220,170,14); c.fill(); c.fillStyle='#339af0'; c.beginPath(); c.roundRect(x+12,y+12,196,146,10); c.fill();
    for(let k=0;k<3;k++) truiteSda10PE(c,x+60+k*50+12*Math.sin(T+k+i),y+50+k*36,.55,k%2?-1:1,T+k);
    ecrire(c,String(i+1),x+110,y-24,40,'#1864ab'); }); }

FILMS['interpreter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.11,'01-plus-haute':4.145,'02-autant':6.885,'03-de-plus':8.545,'04-question':14.425,'04b-reponse':9.185,
    '05-question':16.18,'05b-reponse':6.035,'06-appris':11.9,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-plus-haute':1.2,'02-autant':1.2,'03-de-plus':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ph,au,dp,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tYanis0=m0('Yanis'), tPisci0=m0('pisciculteur'), tTruites0=m0('truites'), tBassins0=m0('bassins'), tDiagramme0=m0('diagramme');
  const m1=(w,n=1)=>mot('01-plus-haute',w,n), tHaute1=m1('haute'), tPlus1=m1('plus',2);
  const m2=(w,n=1)=>mot('02-autant',w,n), tUn2=m2('un'), tTrois2=m2('trois'), tHauteur2=m2('hauteur'), tDouze2=m2('douze'), tDouze2b=m2('douze',2), tAutant2=m2('autant');
  const m3=(w,n=1)=>mot('03-de-plus',w,n), tUn3=m3('un'), tDeux3=m3('deux'), tEcart3=m3("l'écart"), tDouze3=m3('douze'), tMoins3=m3('moins'), tSept3=m3('sept'), tCinq3=m3('cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ=mq1('quatre'), tDixQ=mq1('dix'), tDeuxQ=mq1('deux');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tDixR=mr1('Dix'), tMoinsR=mr1('moins'), tSeptR=mr1('sept'), tTroisR=mr1('trois'), tDixSeptR=mr1('Dix-sept'), tEnsR=mr1('ensemble'), tEcartR=mr1("l'écart");
  const mq2=(w,n=1)=>mot('05-question',w,n), tMoinsQ2=mq2('moins');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tBasse5=mr2('basse'), tDeux5=mr2('deux'), tSept5=mr2('sept');
  const mA=(w,n=1)=>mot('06-appris',w,n), tHauteA=mA('haute'), tPlusA=mA('plus',2), tBasseA=mA('basse'), tMoinsA=mA('moins'), tMemeA=mA('Même'), tAutantA=mA('autant'), tCombienA=mA('combien'), tCalculeA=mA('calcule');
  const finTitre=tYanis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const COULS=['#4dabf7','#63e6be','#9775fa','#ffa94d'];
  const icoE=i=>(c,x,y)=>{ ecrire(c,'bassin',x,y-4,32,'#1864ab'); ecrire(c,String(i+1),x,y+34,40,'#1864ab'); };
  /* le diagramme des explications (3 bassins) et celui des questions (4 bassins, x < 512) */
  const DE={x0:170,yb:480,pas:56,grad:2,nc:6,vals:[12,7,12],couls:COULS,icones:[icoE(0),icoE(1),icoE(2)],noms:['1','2','3'],ecrites:[1,1,1],lb:110,ecart:44,tn:40,tNom:40,tv:46};
  const icoQ=i=>(c,x,y)=>{ ecrire(c,'bassin',x,y-6,24,'#1864ab'); ecrire(c,String(i+1),x,y+26,40,'#1864ab'); };
  const DQ={x0:110,yb:505,pas:50,grad:2,nc:6,vals:[12,7,12,10],couls:COULS,icones:[0,1,2,3].map(icoQ),noms:['1','2','3','4'],ecrites:[1,1,1,1],lb:66,ecart:26,tn:34,tNom:34,tv:38};
  const diag=(c,D,o={})=>diagSda10PE(c,{...D,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,46*zoom(T,t,.4),coul,'left'); };
      L(tHauteA,`la plus haute${NBSP}:`,170,215); L(tPlusA,'le plus',510,215,CRAIE.jaune);
      L(tBasseA,`la plus basse${NBSP}:`,170,300); L(tMoinsA,'le moins',510,300,CRAIE.jaune);
      L(tMemeA,`même hauteur${NBSP}:`,170,385); L(tAutantA,'autant',552,385,CRAIE.jaune);
      L(tCombienA,`combien de plus${NBSP}?`,170,490); L(tCalculeA,`je calcule l'écart`,170,570,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le bassin qui a le moins de truites ; réponse : la barre la plus basse, le bassin 2, 7 */
      piscicultureSda10PE(c,{T}); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      diag(c,DQ,{lueurs:enR&&T>=tBasse5?[0,1,0,0]:[]});
      if(!enR&&T>=tMoinsQ2) etiquetteME(c,'le moins',320,110,54,{z:zoom(T,tMoinsQ2,.45),coul:ROSE});
      if(enR){ if(T>=tBasse5) etiquetteME(c,'la plus basse',320,110,50,{z:zoom(T,tBasse5,.45),coul:ROUGE});
        if(T>=tSept5) etiquetteME(c,'7 truites',320,622,48,{z:zoom(T,tSept5,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le bassin 4 a 10 truites ; combien de plus que le bassin 2 ? réponse : l'écart, 10 − 7 = 3 */
      piscicultureSda10PE(c,{T}); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const u4=entreE(T,tQuatreQ-.1,tQuatreQ+.5);
      const lu=(enR||T>=tDeuxQ)?[0,1,0,1]:(T>=tQuatreQ?[0,0,0,1]:[]);
      const R=diag(c,DQ,{u:[1,1,1,u4],lueurs:lu,ecrites:[1,1,1,T>=tDixQ?1:0]});
      if(!enR&&T>=tDeuxQ) etiquetteME(c,`combien de plus${NBSP}?`,320,110,44,{z:zoom(T,tDeuxQ,.45),coul:ROSE});
      if(enR){ if(T>=tDixR){ niveauSda10PE(c,R.bx(1)-DQ.lb/2,R.bx(3)+DQ.lb/2,R.yv(10),entreE(T,tDixR,tDixR+.6));
          ecartSda10PE(c,R.bx(1),DQ.lb,R.yv(10),R.yv(7),zoom(T,tSeptR,.4)); }
        let s=''; if(T>=tDixR) s='10'; if(T>=tMoinsR) s='10 −'; if(T>=tSeptR) s='10 − 7'; if(T>=tTroisR) s='10 − 7 = 3';
        if(s) etiquetteME(c,s,320,110,50,{z:zoom(T,tDixR,.45),coul:T>=tTroisR?VERT:BLEU,lueur:T>=tTroisR?1:0});
        if(T>=tDixSeptR) barreSda10PE(c,'17',150,622,44,zoom(T,tDixSeptR,.45));
        if(T>=tEnsR) etiquetteME(c,'les deux ensemble',370,622,34,{z:zoom(T,tEnsR,.45),coul:'#868e96'}); }
      tab.maj(); return; }

    if(T>=ph){ /* 01 à 03 : le diagramme en grand */
      piscicultureSda10PE(c,{T}); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-170,-40,1396,800);
      if(T<au){ const R=diag(c,DE,{lueurs:T>=tHaute1?[1,0,1]:[]});
        if(T>=tHaute1) etiquetteME(c,'la plus haute',870,170,46,{z:zoom(T,tHaute1,.45),coul:ROSE,lueur:1});
        if(T>=tPlus1) etiquetteME(c,'= le plus',870,260,46,{z:zoom(T,tPlus1,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      if(T<dp){ const lu=[T>=tUn2?1:0,0,T>=tTrois2?1:0];
        const R=diag(c,DE,{lueurs:lu});
        niveauSda10PE(c,R.bx(0)-DE.lb/2,R.bx(2)+DE.lb/2,R.yv(12),entreE(T,tHauteur2,tHauteur2+.6));
        let s=''; if(T>=tDouze2) s='12'; if(T>=tDouze2b) s='12 = 12';
        if(s) etiquetteME(c,s,870,170,52,{z:zoom(T,tDouze2,.45),coul:BLEU});
        if(T>=tAutant2) etiquetteME(c,'autant',870,280,56,{z:zoom(T,tAutant2,.45),coul:VERT,lueur:1});
        tab.maj(); return; }
      const R=diag(c,DE,{lueurs:[T>=tUn3?1:0,T>=tDeux3?1:0,0]});
      if(T>=tEcart3){ niveauSda10PE(c,R.bx(0)-DE.lb/2,R.bx(1)+DE.lb/2,R.yv(12),entreE(T,tEcart3,tEcart3+.5)); ecartSda10PE(c,R.bx(1),DE.lb,R.yv(12),R.yv(7),zoom(T,tEcart3+.3,.4)); }
      if(T>=tDeux3){ etiquetteME(c,'combien',870,120,42,{z:zoom(T,tDeux3,.45),coul:ROSE}); etiquetteME(c,`de plus${NBSP}?`,870,190,42,{z:zoom(T,tDeux3,.45),coul:ROSE}); }
      if(T>=tEcart3) etiquetteME(c,`l'écart`,870,280,50,{z:zoom(T,tEcart3,.45),coul:ORANGE,lueur:1});
      let s=''; if(T>=tDouze3) s='12'; if(T>=tMoins3) s='12 −'; if(T>=tSept3) s='12 − 7'; if(T>=tCinq3) s='12 − 7 = 5';
      if(s) etiquetteME(c,s,870,380,48,{z:zoom(T,tDouze3,.45),coul:T>=tCinq3?VERT:BLEU,lueur:T>=tCinq3?1:0});
      tab.maj(); return; }

    /* l'accroche : la pisciculture, Yanis jette du grain ; puis le diagramme */
    piscicultureSda10PE(c,{T,lueurs:T>=tBassins0&&T<tDiagramme0?[1,1,1]:[]});
    yanisSda10PE(c,860,650,.95,{T,jette:T>=tPisci0&&T<tDiagramme0?1:0});
    const avantD=T<tDiagramme0;   /* HD 09/12 : étiquettes et truites effacées sous le diagramme (elles transparaissaient derrière les « 12 ») */
    if(T>=tTruites0&&avantD) for(let k=0;k<2;k++){ const p=((T-tTruites0)*.7+k*.5)%1; truiteSda10PE(c,120+k*260,500-160*Math.sin(p*Math.PI),.9,k?-1:1,T); }
    if(T>=tYanis0&&avantD) etiquetteME(c,'Yanis',560,100,56,{z:zoom(T,tYanis0,.45),coul:BLEU});
    if(T>=tPisci0&&avantD) etiquetteME(c,'pisciculteur',560,190,46,{z:zoom(T,tPisci0,.45),coul:VERT});
    if(T>=tTruites0&&avantD) etiquetteME(c,'des truites',240,250,48,{z:zoom(T,tTruites0,.45),coul:ROSE});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(255,255,255,${.5*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(-170,-40,1396,800);
      const z=Math.min(1,zoom(T,tDiagramme0,.45)); c.save(); c.translate(450,320); c.scale(z,z); c.translate(-450,-320); diag(c,DE); c.restore(); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Le bassin quatre'),qa('a dix truites.'),qa('Combien de truites'),qa('de plus que'),qa(`le bassin deux${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Yanis ajoute des truites'),qb('dans le bassin'),qb(`qui en a le moins.`),qb(`Lequel${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['10',tqa('A'),tqa('dix',2)],['17',tqa('B'),tqa('dix-sept')],['3',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra(`Dix moins sept${NBSP}:`),ra('trois truites de plus.'),ra(`Dix-sept, c'est`),ra('les deux ensemble,'),ra(`pas l'écart.`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le bassin 2',tqb('A'),tqb('deux')],['le bassin 4',tqb('B'),tqb('quatre')],['le bassin 1',tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('La barre la plus basse,'),rb(`c'est le bassin deux${NBSP}:`),rb('sept truites.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCinq3+.6,`Lire et<br>comparer`);
  return { clips,FIN,titre:'Les truites du pisciculteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ph,au,dp,q1,r1,q2,r2,ap,f],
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
