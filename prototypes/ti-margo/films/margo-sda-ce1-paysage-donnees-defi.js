/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 13 : « Les paniers de l'entraîneuse » (micro ce1_donnees_defi), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-donnees-defi-paysage.json.
   Sonia entraîne une équipe de basket ; le diagramme des paniers : Zoé 8, Adam 5, Lou 3 (axe 0, 2, 4, 6, 8, 10 ; valeurs NON écrites, lues jusqu'à l'axe).
   Adam + Lou = 5 + 3 = 8 : autant que Zoé (la barre de Lou monte sur celle d'Adam) ; l'équipe : 8 + 5 + 3 = 16 (une tour).
   Q1 : Nora 6 : combien de plus que Lou ? A 6, B 9, C 3 → C (6 − 3 = 3). Q2 : avec Nora, l'équipe ? A 22, B 6, C 16 → A (16 + 6 = 22).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sda13P).
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ (valeurs écrites au-dessus des barres si ecrites[i]) : x0, yb = l'origine ; pas = la hauteur d'un carreau ; grad = ce que vaut un carreau ;
   u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; icones[i](c,x,y) sous la barre */
function diagSda13PE(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],ecrites=[],tv=44,z=1}=o;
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
function niveauSda13PE(c,x1,x2,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*u,y); c.stroke(); c.setLineDash([]); }
/* L'ÉCART : au-dessus de la barre basse (x = centre, lb = largeur), une boîte pointillée orange de yHaut à yBas, et une accolade à droite (z = apparition) */
function ecartSda13PE(c,x,lb,yHaut,yBas,z=1){ if(z<=0) return; const k=Math.min(1,z); c.save(); c.globalAlpha=k;
  c.fillStyle='rgba(255,146,43,.35)'; c.fillRect(x-lb/2,yHaut,lb,yBas-yHaut);
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([12,9]); c.strokeRect(x-lb/2,yHaut,lb,yBas-yHaut); c.setLineDash([]);
  const xa=x+lb/2+14, ym=(yHaut+yBas)/2; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xa,yHaut); c.quadraticCurveTo(xa+16,yHaut,xa+16,yHaut+14); c.lineTo(xa+16,ym-12); c.lineTo(xa+28,ym); c.lineTo(xa+16,ym+12); c.lineTo(xa+16,yBas-14); c.quadraticCurveTo(xa+16,yBas,xa,yBas); c.stroke();
  c.restore(); }
/* Le pointillé de lecture : du haut de la barre (x1, y) tout droit jusqu'à l'axe (x0), tracé de u = 0 à 1 */
function lectureSda13PE(c,x1,x0,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x0-x1)*u,y); c.stroke(); c.setLineDash([]);
  if(u>=1){ c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+26,y-14); c.lineTo(x0+26,y+14); c.closePath(); c.fill(); } }
/* Un bloc de barre libre (pour empiler) : x = le bord gauche, yBas, largeur lb, hauteur h */
function blocSda13PE(c,x,yBas,lb,h,coul,{lueur=0,txt='',t=34}={}){ if(h<=0) return;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-10,yBas-h-10,lb+20,h+20,12); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(x,yBas-h,lb,h,6); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,x+lb/2,yBas-h/2,t,'#212529'); }
/* SONIA, l'entraîneuse : survêtement violet, sifflet, tablette ; queue de cheval */
function soniaSda13PE(c,x,yBas,s=1,{T=0,montre=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5a3b';
  c.fillStyle='#5f3dc4'; c.beginPath(); c.roundRect(-46,-220,42,206,12); c.roundRect(4,-220,42,206,12); c.fill(); c.fillStyle='#fff'; c.fillRect(-30,-220,6,200); c.fillRect(24,-220,6,200);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-56,-36,54,36,10); c.roundRect(2,-36,54,36,10); c.fill();
  c.fillStyle='#7048e8'; c.beginPath(); c.roundRect(-62,-410,124,200,30); c.fill(); c.fillStyle='#fff'; c.fillRect(-4,-404,8,190);
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-20,-410); c.lineTo(0,-350); c.lineTo(20,-410); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-10,-356,20,12,4); c.fill();
  const a=montre*(.15+.1*Math.sin(T*3));
  c.strokeStyle='#7048e8'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-390); c.lineTo(-70,-300); c.stroke(); c.beginPath(); c.moveTo(56,-390); c.lineTo(70,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=20; c.beginPath(); c.moveTo(-70,-300); c.lineTo(-30,-270); c.stroke(); c.beginPath(); c.moveTo(70,-300); c.lineTo(30,-268); c.stroke();
  c.save(); c.translate(0,-280); c.rotate(-a); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-60,-46,120,84,10); c.fill(); c.fillStyle='#e7f5ff'; c.fillRect(-50,-38,100,68);
  [[-34,30],[-10,20],[14,10]].forEach(([bx,h],k)=>{ c.fillStyle=['#ff6b6b','#4dabf7','#69db7c'][k]; c.fillRect(bx,24-h*1.4,18,h*1.4); }); c.restore();
  c.fillStyle=PEAU; c.fillRect(-15,-444,30,34); c.beginPath(); c.arc(0,-480,46,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-500,48,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.ellipse(52,-470,14,40,.3,0,7); c.fill();
  c.beginPath(); c.arc(-16,-482,6,0,7); c.arc(16,-482,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-464,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un joueur (pied x, yBas ; maillot coul ; saut 0 → 1) */
function joueurSda13PE(c,x,yBas,s,coul,peau,saut=0){ c.save(); c.translate(x,yBas-saut*40); c.scale(s,s);
  c.fillStyle=peau; c.fillRect(-20,-110,16,100); c.fillRect(4,-110,16,100); c.fillStyle='#fff'; c.fillRect(-24,-14,24,14); c.fillRect(0,-14,24,14);
  c.fillStyle=coul; c.beginPath(); c.roundRect(-34,-140,68,40,8); c.fill(); c.beginPath(); c.roundRect(-32,-240,64,104,14); c.fill();
  c.strokeStyle=peau; c.lineWidth=14; c.lineCap='round'; const b=saut>0?-60:20; c.beginPath(); c.moveTo(-30,-226); c.lineTo(-50,-170+b); c.moveTo(30,-226); c.lineTo(50,-170+b); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-272,30,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-276,4,0,7); c.arc(9,-276,4,0,7); c.fill();
  c.restore(); }
/* Le gymnase : parquet, mur, panier de basket, ballon */
function gymnaseSda13PE(c,{T=0}={}){ c.fillStyle='#e9ecef'; c.fillRect(-170,-40,1396,520); c.fillStyle='#ced4da'; for(let k=0;k<12;k++) c.fillRect(-170+k*120,-40,6,440);
  c.fillStyle='#e8a868'; c.fillRect(-170,400,1396,400); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let k=0;k<30;k++){ c.beginPath(); c.moveTo(-170+k*50,400); c.lineTo(-170+k*50-80,800); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.ellipse(300,520,260,70,0,0,7); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(170,80,200,130,8); c.fill(); c.stroke(); c.strokeStyle='#e8590c'; c.strokeRect(225,130,90,62);
  c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.ellipse(270,214,50,12,0,0,7); c.stroke();
  c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=3; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(224+k*18,216); c.lineTo(236+k*12,276); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(260,210-0,20,0); c.fillStyle='#868e96'; c.fillRect(255,-40,30,120);
  const by=320-120*Math.abs(Math.sin(T*2.2)); c.fillStyle='#fd7e14'; c.beginPath(); c.arc(450,by,30,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(450,by,30,0,7); c.moveTo(420,by); c.lineTo(480,by); c.moveTo(450,by-30); c.lineTo(450,by+30); c.stroke(); }

FILMS['donnees-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.645,'01-lire':9.54,'02-ensemble':6.485,'03-equipe':6.525,'04-question':14.465,'04b-reponse':6.17,
    '05-question':13.405,'05b-reponse':5.87,'06-appris':8.465,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-lire':1.2,'02-ensemble':1.2,'03-equipe':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,li,en,eq,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSonia0=m0('Sonia'), tEntraine0=m0('entraîne'), tBasket0=m0('basket'), tDiagramme0=m0('diagramme'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-lire',w,n), tBarre1=m1('barre'), tAxe1=m1("l'axe"), tZoe1=m1('Zoé'), tHuit1=m1('huit'), tAdam1=m1('Adam'), tCinq1=m1('cinq'), tLou1=m1('Lou'), tTrois1=m1('trois');
  const m2=(w,n=1)=>mot('02-ensemble',w,n), tAdam2=m2('Adam'), tEns2=m2('ensemble'), tCinq2=m2('cinq'), tPlus2=m2('plus'), tTrois2=m2('trois'), tHuit2=m2('huit'), tAutant2=m2('Autant'), tZoe2=m2('Zoé');
  const m3=(w,n=1)=>mot('03-equipe',w,n), tEquipe3=m3("l'équipe"), tAdd3=m3("j'additionne"), tHuit3=m3('huit'), tPlus3=m3('plus'), tCinq3=m3('cinq'), tPlus3b=m3('plus',2), tTrois3=m3('trois'), tSeize3=m3('seize');
  const mq1=(w,n=1)=>mot('04-question',w,n), tNoraQ=mq1('Nora'), tSixQ=mq1('six'), tLouQ=mq1('Lou');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tSixR=mr1('Six'), tMoinsR=mr1('moins'), tTroisR=mr1('trois'), tTroisR2=mr1('trois',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tEquipeQ2=mq2("l'équipe");
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSeize5=mr2('Seize'), tPlus5=mr2('plus'), tSix5=mr2('six'), tVingtDeux5=mr2('vingt-deux');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLisA=mA('lis'), tEnsA=mA('ensemble'), tAddA=mA("j'additionne"), tPlusA=mA('plus'), tEcartA=mA("l'écart");
  const finTitre=tSonia0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const NOMS=['Zoé','Adam','Lou','Nora'], COULS=['#ff6b6b','#4dabf7','#69db7c','#cc5de8'];
  const DE={x0:170,yb:540,pas:50,grad:2,nc:5,vals:[8,5,3],couls:COULS,noms:NOMS.slice(0,3),lb:120,ecart:50,tn:40,tNom:42};
  const DQ={x0:110,yb:522,pas:50,grad:2,nc:5,vals:[8,5,3,6],couls:COULS,noms:NOMS,lb:64,ecart:28,tn:34,tNom:30};
  const diag=(c,D,o={})=>diagSda13PE(c,{...D,...o});
  const lire=(c,R,D,i,u)=>lectureSda13PE(c,R.bx(i)-D.lb/2,D.x0,R.yv(D.vals[i]),u);
  /* le confetti de la joie */
  const confettis=(c,T,t0)=>{ if(T<t0) return; for(let k=0;k<26;k++){ const p=((T-t0)*.5+k/26)%1; c.fillStyle=['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#cc5de8'][k%5]; c.fillRect(80+(k*53)%440,40+p*560,12,18); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,50*zoom(T,t,.4),coul,'left'); };
      L(tLisA,'je lis chaque barre',180,230);
      L(tEnsA,`ensemble${NBSP}:`,180,350); L(tAddA,`j'additionne`,472,350,CRAIE.jaune);   /* HD 09/12 : collé à « ensemble : » */
      L(tPlusA,`de plus${NBSP}:`,180,470); L(tEcartA,`je calcule l'écart`,420,470,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : avec Nora, toute l'équipe ? réponse : 16 + 6 = 22 ; l'équipe saute de joie */
      gymnaseSda13PE(c,{T}); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      diag(c,DQ,{lueurs:(!enR&&T>=tEquipeQ2)||enR?[1,1,1,enR&&T>=tSix5?1:(enR?0:1)]:[]});
      if(!enR&&T>=tEquipeQ2) etiquetteME(c,`toute l'équipe`,300,110,46,{z:zoom(T,tEquipeQ2,.45),coul:ROSE});
      if(enR){ let s=''; if(T>=tSeize5) s='16'; if(T>=tPlus5) s='16 +'; if(T>=tSix5) s='16 + 6'; if(T>=tVingtDeux5) s='16 + 6 = 22';
        if(s) etiquetteME(c,s,300,110,52,{z:zoom(T,tSeize5,.45),coul:T>=tVingtDeux5?VERT:BLEU,lueur:T>=tVingtDeux5?1:0});
        if(T>=tVingtDeux5){ etiquetteME(c,'22 paniers',300,612,48,{z:zoom(T,tVingtDeux5,.45),coul:VERT,lueur:1}); confettis(c,T,tVingtDeux5); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Nora 6 ; combien de plus que Lou ? réponse : 6 − 3 = 3 */
      gymnaseSda13PE(c,{T}); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const u4=entreE(T,tNoraQ-.1,tSixQ+.3);
      const R=diag(c,DQ,{u:[1,1,1,u4],lueurs:(enR||T>=tLouQ)?[0,0,1,1]:(T>=tNoraQ?[0,0,0,1]:[]),num:T>=tSixQ&&!enR?{3:1}:{}});
      if(!enR&&T>=tSixQ){ lire(c,R,DQ,3,entreE(T,tSixQ,tSixQ+.5)); }
      if(!enR&&T>=tLouQ) etiquetteME(c,`combien de plus${NBSP}?`,300,110,44,{z:zoom(T,tLouQ,.45),coul:ROSE});
      if(enR){ niveauSda13PE(c,R.bx(2)-DQ.lb/2,R.bx(3)+DQ.lb/2,R.yv(6),entreE(T,tSixR,tSixR+.5)); ecartSda13PE(c,R.bx(2),DQ.lb,R.yv(6),R.yv(3),zoom(T,tMoinsR,.4));
        let s=''; if(T>=tSixR) s='6'; if(T>=tMoinsR) s='6 −'; if(T>=tTroisR) s='6 − 3'; if(T>=tTroisR2) s='6 − 3 = 3';
        if(s) etiquetteME(c,s,300,110,52,{z:zoom(T,tSixR,.45),coul:T>=tTroisR2?VERT:BLEU,lueur:T>=tTroisR2?1:0});
        if(T>=tTroisR2) etiquetteME(c,'3 paniers de plus',300,612,42,{z:zoom(T,tTroisR2,.45),coul:VERT}); }
      tab.maj(); return; }

    if(T>=li){ /* 01 à 03 */
      gymnaseSda13PE(c,{T}); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-170,-40,1396,800);
      if(T<en){ /* je lis chaque barre jusqu'à l'axe */
        const lu=[T>=tZoe1?1:0,T>=tAdam1?1:0,T>=tLou1?1:0], num={}; if(T>=tHuit1) num[4]=1;
        const R=diag(c,DE,{lueurs:lu,num});
        [[tZoe1,tHuit1,0,'8'],[tAdam1,tCinq1,1,'5'],[tLou1,tTrois1,2,'3']].forEach(([a,b,i,v])=>{ if(T>=a) lire(c,R,DE,i,entreE(T,a,b+.1)); if(T>=b) rondNombreE(c,v,R.bx(i),R.yv(DE.vals[i])-44,32,{z:zoom(T,b,.45),coul:'#fff',fond:'rgba(201,42,42,.9)'}); });
        if(T>=tAxe1) etiquetteME(c,`jusqu'à l'axe`,890,150,46,{z:zoom(T,tAxe1,.45),coul:BLEU});
        tab.maj(); return; }
      if(T<eq){ /* Adam et Lou ensemble : la barre de Lou monte sur celle d'Adam : 5 + 3 = 8, autant que Zoé */
        const R=diag(c,DE,{u:[1,1,0],lueurs:[T>=tAutant2?1:0,T>=tAdam2?1:0,0]});
        const p=douxE(entreE(T,tEns2,tTrois2+.3)), xL=R.bx(2)+(R.bx(1)-R.bx(2))*p-DE.lb/2;
        blocSda13PE(c,xL,DE.yb-(DE.yb-R.yv(5))*p,DE.lb,DE.yb-R.yv(3),COULS[2],{lueur:T>=tAdam2?1:0});
        if(T>=tHuit2) niveauSda13PE(c,R.bx(0)-DE.lb/2,R.bx(1)+DE.lb/2,R.yv(8),entreE(T,tHuit2,tHuit2+.5));
        let s=''; if(T>=tCinq2) s='5'; if(T>=tPlus2) s='5 +'; if(T>=tTrois2) s='5 + 3'; if(T>=tHuit2) s='5 + 3 = 8';
        if(s) etiquetteME(c,s,890,150,50,{z:zoom(T,tCinq2,.45),coul:BLEU});
        if(T>=tAutant2) etiquetteME(c,'autant que Zoé',890,260,42,{z:zoom(T,tAutant2,.45),coul:VERT,lueur:1});
        tab.maj(); return; }
      /* toute l'équipe : une tour 8 + 5 + 3 = 16 */
      const R=diag(c,DE,{lueurs:T>=tAdd3?[1,1,1]:[]});
      const xT=820, lbT=110, k=DE.pas/DE.grad; let y=DE.yb;
      [[tHuit3,8,0],[tCinq3,5,1],[tTrois3,3,2]].forEach(([t,v,i])=>{ if(T<t) return; const z=Math.min(1,entreE(T,t-.1,t+.25)); blocSda13PE(c,xT,y,lbT,v*k*z,COULS[i],{txt:z>=1?String(v):'',t:34}); y-=v*k*z; });
      if(T>=tEquipe3) ecrire(c,`l'équipe`,xT+lbT/2,DE.yb+DE.tNom*.85,40,'#c2255c');
      let s=''; if(T>=tHuit3) s='8'; if(T>=tPlus3) s='8 +'; if(T>=tCinq3) s='8 + 5'; if(T>=tPlus3b) s='8 + 5 +'; if(T>=tTrois3) s='8 + 5 + 3'; if(T>=tSeize3) s='8 + 5 + 3 = 16';
      if(s) etiquetteME(c,s,600,90,46,{z:zoom(T,tHuit3,.45),coul:T>=tSeize3?VERT:BLEU,lueur:T>=tSeize3?1:0});
      tab.maj(); return; }

    /* l'accroche : le gymnase ; Sonia, sa tablette, son équipe ; puis le diagramme */
    gymnaseSda13PE(c,{T});
    [[560,'#ff6b6b','#e0ac69'],[640,'#4dabf7','#8d5a3b'],[720,'#69db7c','#f1c27d']].forEach(([x,col,pe],k)=>joueurSda13PE(c,x,640,1,col,pe,T>=tDefis0?Math.abs(Math.sin(T*4+k)):0));
    soniaSda13PE(c,900,650,.95,{T,montre:T>=tDiagramme0?1:0});
    if(T>=tSonia0&&T<tDiagramme0) etiquetteME(c,'Sonia',560,90,56,{z:zoom(T,tSonia0,.45),coul:BLEU});
    if(T>=tEntraine0&&T<tDiagramme0) etiquetteME(c,'entraîneuse',560,180,46,{z:zoom(T,tEntraine0,.45),coul:VERT});
    if(T>=tBasket0&&T<tDiagramme0) etiquetteME(c,'basket',120,330,48,{z:zoom(T,tBasket0,.45),coul:ORANGE});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(255,255,255,${.5*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(-170,-40,1396,800);
      const z=Math.min(1,zoom(T,tDiagramme0,.45)); c.save(); c.translate(450,320); c.scale(z,z); c.translate(-450,-320); diag(c,DE); c.restore(); }
    if(T>=tDefis0) etiquetteME(c,`des défis${NBSP}!`,890,140,50,{z:zoom(T,tDefis0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Nora a marqué'),qa('six paniers.'),qa('Combien de paniers'),qa(`de plus que Lou${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Avec Nora,'),qb('combien de paniers'),qb(`pour toute l'équipe${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6',tqa('A'),tqa('six',2)],['9',tqa('B'),tqa('neuf')],['3',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra(`Six moins trois${NBSP}:`),ra('Nora a marqué'),ra('trois paniers de plus'),ra('que Lou.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['22',tqb('A'),tqb('vingt-deux')],['6',tqb('B'),tqb('six')],['16',tqb('C'),tqb('seize')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Seize, plus les six'),rb(`paniers de Nora${NBSP}:`),rb(`vingt-deux paniers${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tAutant2+.8,`Défi<br>diagramme`);
  return { clips,FIN,titre:`Les paniers de l'entraîneuse`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,li,en,eq,q1,r1,q2,r2,ap,f],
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
