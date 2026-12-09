/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 09 : « Les arbres du forestier » (micro ce1_donnees_lire_graphique), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-diagramme-paysage.json.
   Bruno, forestier (casque, gilet orange), et son équipe plantent des arbres : pin 15, chêne 10, hêtre 20 ; l'axe va de 5 en 5 (0, 5, 10, 15, 20).
   Lire : du haut de la barre jusqu'à l'axe, bien droit ; 3 carreaux valent 15, pas 3. Valeurs NON écrites sur les barres.
   Q1 : combien de chênes ? A 10, B 2, C 5 → A. Q2 : l'arbre planté le plus ? A le pin, B le chêne, C le hêtre → C. Questions et réponses à x < 512. Ceinture blanche.
   Dessins propres à l'épisode (suffixe Sda9P) : diagramme quadrillé, pointillé, étiquette barrée, arbres, Bruno.
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ : x0, yb = l'origine ; pas = la hauteur d'un carreau (px) ; grad = ce que vaut un carreau ; nc = le nombre de carreaux ;
   vals, couls, noms ; u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; compte[i] = carreaux numérotés dans la barre i (0 → n) */
function diagSda9PE(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],compte={},z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v/grad*pas;
  if(z<=0) return {bx,yv,xF};
  c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(x0-tn*1.9,yb-nc*pas-50,xF-x0+tn*1.9+20,nc*pas+50+tNom*1.6,18); c.fill();
  c.strokeStyle='#d0ebff'; c.lineWidth=3; for(let k=1;k<=nc;k++){ c.beginPath(); c.moveTo(x0,yb-k*pas); c.lineTo(xF,yb-k*pas); c.stroke(); }
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v/grad*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#e67700':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; for(let j=1;j*pas<h-2;j++){ c.beginPath(); c.moveTo(x+4,yb-j*pas); c.lineTo(x+lb-4,yb-j*pas); c.stroke(); }
    const cp=compte[i]||0; for(let j=0;j<Math.floor(cp);j++) ecrire(c,String(j+1),bx(i),yb-(j+.5)*pas,pas*.55,'#fff'); });
  c.strokeStyle='#343a40'; c.fillStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yb-nc*pas-30); c.stroke(); c.beginPath(); c.moveTo(x0,yb-nc*pas-44); c.lineTo(x0-11,yb-nc*pas-24); c.lineTo(x0+11,yb-nc*pas-24); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let k=0;k<=nc;k++){ const y=yb-k*pas, lu=num[k]||0; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0-12,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45+.4*Math.min(1,lu)})`; c.beginPath(); c.arc(x0-20-tn*.5,y,tn*.72,0,7); c.fill(); }
    ecrire(c,String(k*grad),x0-20,y,tn*(1+.25*Math.min(1,lu)),lu>0?'#c92a2a':'#212529','right'); }
  noms.forEach((nm,i)=>{ if(icones[i]) icones[i](c,bx(i),yb+tNom*.9); else ecrire(c,nm,bx(i),yb+tNom*.85,tNom,'#1864ab'); });
  c.restore(); return {bx,yv,xF}; }
/* Le pointillé de lecture : du haut de la barre (x1, y) tout droit jusqu'à l'axe (x0), tracé de u = 0 à 1 */
function lectureSda9PE(c,x1,x0,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x0-x1)*u,y); c.stroke(); c.setLineDash([]);
  if(u>=1){ c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+26,y-14); c.lineTo(x0+26,y+14); c.closePath(); c.fill(); } }
/* Une étiquette barrée (le piège) */
function barreSda9PE(c,txt,x,y,t,z){ if(z<=0) return; etiquetteME(c,txt,x,y,t,{z,coul:'#868e96'}); c.save(); c.font=`800 ${t*Math.min(1.15,z)}px "Segoe UI"`; const w=c.measureText(txt).width*.6;
  c.strokeStyle='#c92a2a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w,y+t*.35); c.lineTo(x+w,y-t*.35); c.stroke(); c.restore(); }
/* Un petit arbre (le pied en x, yBas ; h = la hauteur) : 'pin' (sapin), 'chene' (couronne ronde et large), 'hetre' (couronne ovale) */
function arbreSda9PE(c,x,yBas,h,sorte){ c.fillStyle='#8a5a2b'; c.fillRect(x-h*.06,yBas-h*.35,h*.12,h*.35);
  if(sorte==='pin'){ c.fillStyle='#2b8a3e'; for(let k=0;k<3;k++){ const yb=yBas-h*.25-k*h*.22, w=h*(.42-k*.1); c.beginPath(); c.moveTo(x-w,yb); c.lineTo(x+w,yb); c.lineTo(x,yb-h*.38); c.closePath(); c.fill(); } }
  else if(sorte==='chene'){ c.fillStyle='#5c940d'; for(const [dx,dy,r] of [[0,-.62,.3],[-.25,-.52,.22],[.25,-.52,.22],[0,-.82,.2]]){ c.beginPath(); c.arc(x+dx*h,yBas+dy*h,r*h,0,7); c.fill(); } }
  else { c.fillStyle='#37b24d'; c.beginPath(); c.ellipse(x,yBas-h*.66,h*.26,h*.38,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.15)'; c.beginPath(); c.ellipse(x-h*.08,yBas-h*.8,h*.08,h*.14,0,0,7); c.fill(); } }
/* BRUNO, le forestier : casque blanc, gilet orange à bandes, pantalon vert, bottes ; il tient une bêche plantée dans la terre */
function brunoSda9PE(c,x,yBas,s=1,{T=0,creuse=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68e5a';
  c.fillStyle='#2f5d3a'; c.beginPath(); c.roundRect(-46,-214,42,196,12); c.roundRect(4,-214,42,196,12); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-56,-60,54,60,10); c.roundRect(2,-60,54,60,10); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-64,-414,128,210,30); c.fill();
  c.fillStyle='#ff6b00'; c.beginPath(); c.roundRect(-64,-410,52,200,[26,0,0,10]); c.roundRect(12,-410,52,200,[0,26,10,0]); c.fill();
  c.fillStyle='#dee2e6'; c.fillRect(-64,-300,52,14); c.fillRect(12,-300,52,14); c.fillRect(-64,-260,52,14); c.fillRect(12,-260,52,14);
  /* la bêche, tenue des deux mains, qui s'enfonce */
  const d=8*Math.sin(T*4)*creuse; c.save(); c.translate(150,-30+d);
  c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-300); c.stroke(); c.beginPath(); c.moveTo(-26,-300); c.lineTo(26,-300); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-30,-10,60,70,[4,4,14,14]); c.fill(); c.restore();
  c.strokeStyle='#495057'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(56,-390); c.lineTo(110,-320); c.stroke(); c.beginPath(); c.moveTo(-56,-390); c.lineTo(20,-250); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(110,-320); c.lineTo(146,-300+d); c.stroke(); c.beginPath(); c.moveTo(20,-250); c.lineTo(144,-200+d); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(150,-300+d,15,0,7); c.arc(150,-200+d,15,0,7); c.fill();
  /* la tête, la barbe courte, le casque */
  c.fillStyle=PEAU; c.fillRect(-15,-444,30,34); c.beginPath(); c.arc(0,-480,48,0,7); c.fill();
  c.fillStyle='#4a2f1a'; c.beginPath(); c.arc(0,-466,46,.08*Math.PI,.92*Math.PI); c.fill(); c.fillStyle=PEAU; c.beginPath(); c.ellipse(0,-462,24,11,0,0,7); c.fill();
  c.strokeStyle='#7a3e1d'; c.lineWidth=4; c.beginPath(); c.arc(0,-464,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-488,6,0,7); c.arc(17,-488,6,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-508,52,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-64,-512,128,12,6); c.fill(); c.stroke(); c.fillStyle='#ff6b00'; c.fillRect(-8,-558,16,46);
  c.restore(); }
/* La forêt : ciel, rangées de sapins au loin, sol de terre et d'herbe, jeunes arbres plantés en rang */
function foretSda9PE(c,{lueurPlants=0}={}){ c.fillStyle='#e3fafc'; c.fillRect(-170,-40,1396,520);
  for(let k=0;k<26;k++){ const x=-160+k*56, h=150+(k*37)%90; c.fillStyle=k%2?'#2b8a3e':'#237032'; c.beginPath(); c.moveTo(x-40,420); c.lineTo(x+40,420); c.lineTo(x,420-h); c.closePath(); c.fill(); }
  c.fillStyle='#8c6a43'; c.fillRect(-170,420,1396,380); c.fillStyle='#74b816'; c.fillRect(-170,420,1396,26);
  for(const x of [60,180,300,420]){ if(lueurPlants>0){ c.fillStyle=`rgba(255,212,59,${.5*lueurPlants})`; c.beginPath(); c.arc(x,560,62,0,7); c.fill(); }
    c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(x,600,46,12,0,0,7); c.fill(); arbreSda9PE(c,x,600,110,['pin','chene','hetre','pin'][(x/120|0)%4]); } }

FILMS['diagramme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.57,'01-barres':6.26,'02-axe':8.785,'03-lire':8.94,'04-question':12.255,'04b-reponse':8.565,
    '05-question':12.835,'05b-reponse':6.105,'06-appris':9.535,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-barres':1.2,'02-axe':1.2,'03-lire':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ba,ax,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBruno0=m0('Bruno'), tForestier0=m0('forestier'), tPlante0=m0('planté'), tArbres0=m0('arbres'), tDiagramme0=m0('diagramme');
  const m1=(w,n=1)=>mot('01-barres',w,n), tBarre1=m1('barre'), tSorte1=m1('sorte'), tHaute1=m1('haute'), tDarbres1=m1("d'arbres");
  const m2=(w,n=1)=>mot('02-axe',w,n), tAxe2=m2("l'axe"), tCote2=m2('côté'), tEnCinq2=m2('cinq',2), tGrad2=[m2('Zéro'),m2('cinq',3),m2('dix'),m2('quinze'),m2('vingt')];
  const m3=(w,n=1)=>mot('03-lire',w,n), tPins3=m3('pins'), tHaut3=m3('haut'), tDroit3=m3('droit'), tQuinze3=m3('Quinze'), tTrois3=m3('trois'), tCarreau3=m3('carreau'), tCinq3=m3('cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tChenesQ=mq1('chênes');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tHaut4=mr1('haut'), tAxe4=mr1("l'axe"), tDix4=mr1('dix'), tCarreaux4=mr1('carreaux'), tCinq4=mr1('cinq'), tCinq4b=mr1('cinq',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tPlusQ2=mq2('plus');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tHaute5=mr2('haute'), tHetre5=mr2('hêtre'), tVingt5=mr2('vingt');
  const mA=(w,n=1)=>mot('06-appris',w,n), tRegardeA=mA('regarde'), tCombienA=mA('combien'), tHautA=mA('haut'), tAxeA=mA("l'axe",2), tHauteA=mA('haute'), tPlusA=mA('plus',2);
  const finTitre=tBruno0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const SORTES=['pin','chene','hetre'], NOMS=['pin','chêne','hêtre'], VALS=[15,10,20], COULS=['#2b8a3e','#82c91e','#40c057'];
  const ico=i=>(c,x,y)=>{ arbreSda9PE(c,x-74,y+22,52,SORTES[i]); ecrire(c,NOMS[i],x+22,y,36,'#1864ab'); };   /* HD 09/12 : l'arbre ne touche plus « chêne » */
  /* le diagramme des explications et celui des questions (x < 512) */
  const DE={x0:160,yb:500,pas:90,grad:5,nc:4,vals:VALS,couls:COULS,noms:NOMS,icones:[ico(0),ico(1),ico(2)],lb:130,ecart:56,tn:46,tNom:46};
  const DQ={x0:142,yb:516,pas:88,grad:5,nc:4,vals:VALS,couls:COULS,noms:NOMS,lb:84,ecart:28,tn:40,tNom:34};
  const diag=(c,D,o={})=>diagSda9PE(c,{...D,...o});
  const lire=(c,R,D,i,u)=>lectureSda9PE(c,R.bx(i)-D.lb/2,D.x0,R.yv(D.vals[i]),u);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,48*zoom(T,t,.4),coul,'left'); };
      L(tRegardeA,`je lis l'axe${NBSP}:`,180,225); L(tCombienA,`de combien en combien${NBSP}?`,180,310,CRAIE.jaune);
      L(tHautA,'du haut de la barre',180,420); L(tAxeA,`jusqu'à l'axe`,180,500,CRAIE.jaune);
      L(tHauteA,`la plus haute${NBSP}:`,180,600); L(tPlusA,'le plus',530,600,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : l'arbre planté le plus ; réponse : la barre la plus haute, le hêtre, 20 */
      foretSda9PE(c); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      const R=diag(c,DQ,{lueurs:enR&&T>=tHaute5?[0,0,1]:[],num:enR&&T>=tVingt5?{4:1}:{}});
      if(!enR&&T>=tPlusQ2) etiquetteME(c,'le plus',300,100,54,{z:zoom(T,tPlusQ2,.45),coul:ROSE});
      if(enR){ if(T>=tHaute5) etiquetteME(c,'la plus haute',300,100,50,{z:zoom(T,tHaute5,.45),coul:ROUGE});
        lire(c,R,DQ,2,entreE(T,tHetre5,tVingt5));
        if(T>=tVingt5) etiquetteME(c,'20 arbres',320,618,50,{z:zoom(T,tVingt5,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : combien de chênes ? réponse : du haut de la barre jusqu'à l'axe : 10 ; pas 2 : 5 + 5 */
      foretSda9PE(c); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const R=diag(c,DQ,{lueurs:enR||T>=tChenesQ?[0,1,0]:[],num:enR&&T>=tDix4?{2:1}:{},compte:enR&&T>=tCarreaux4-.4?{1:Math.min(2,1+(T-tCarreaux4+.4)/.2)}:{}});
      if(!enR&&T>=tChenesQ) rondNombreE(c,'?',R.bx(1),R.yv(10)-50,40,{z:zoom(T,tChenesQ,.5),coul:ORANGE});
      if(enR){ lire(c,R,DQ,1,entreE(T,tHaut4,tAxe4+.3));
        if(T>=tDix4) etiquetteME(c,'10 chênes',300,100,52,{z:zoom(T,tDix4,.45),coul:VERT,lueur:1});
        if(T>=tCarreaux4) barreSda9PE(c,'2 carreaux',200,618,42,zoom(T,tCarreaux4,.45));
        if(T>=tCinq4){ let s='5'; if(T>=tCinq4b) s='5 + 5'; etiquetteME(c,s,420,618,44,{z:zoom(T,tCinq4,.45),coul:BLEU}); } }
      tab.maj(); return; }

    if(T>=ba){ /* 01 à 03 : le diagramme en grand */
      foretSda9PE(c); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800);
      if(T<ax){ const u=[0,1,2].map(i=>entreE(T,tBarre1-.2+i*.35,tBarre1+.3+i*.35));
        diag(c,DE,{u,lueurs:T>=tHaute1?[0,0,1]:[]});
        if(T>=tSorte1){ etiquetteME(c,'une barre',890,150,46,{z:zoom(T,tSorte1,.45),coul:BLEU}); etiquetteME(c,'par arbre',890,230,46,{z:zoom(T,tSorte1,.45),coul:BLEU}); }
        if(T>=tHaute1) etiquetteME(c,'plus haute',890,370,46,{z:zoom(T,tHaute1,.45),coul:ROSE,lueur:1});
        if(T>=tDarbres1) etiquetteME(c,`plus d'arbres`,890,450,42,{z:zoom(T,tDarbres1,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      if(T<li){ const num={}; tGrad2.forEach((t,k)=>{ if(T>=t) num[k]=T<t+.6?1:.4; });
        if(T>=tAxe2&&T<tGrad2[0]){ c.fillStyle='rgba(255,212,59,.5)'; c.beginPath(); c.roundRect(DE.x0-110,DE.yb-DE.nc*DE.pas-60,130,DE.nc*DE.pas+90,20); c.fill(); }
        diag(c,DE,{num});
        if(T>=tCote2) etiquetteME(c,`l'axe`,890,150,52,{z:zoom(T,tCote2,.45),coul:BLEU});
        if(T>=tEnCinq2) etiquetteME(c,'de 5 en 5',890,250,52,{z:zoom(T,tEnCinq2,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      const R=diag(c,DE,{lueurs:T>=tPins3?[1,0,0]:[],num:T>=tQuinze3?{3:1}:{},compte:T>=tTrois3-.4?{0:Math.min(3,1+(T-tTrois3+.4)/.2)}:{}});
      lire(c,R,DE,0,entreE(T,tHaut3,tDroit3+.2));
      if(T>=tQuinze3) etiquetteME(c,'15 pins',890,150,52,{z:zoom(T,tQuinze3,.45),coul:VERT,lueur:1});
      if(T>=tTrois3) barreSda9PE(c,'3 carreaux',890,270,44,zoom(T,tTrois3,.45));
      if(T>=tCinq3) etiquetteME(c,'1 carreau = 5',890,390,38,{z:zoom(T,tCinq3,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }

    /* l'accroche : la forêt, les jeunes arbres plantés, Bruno et sa bêche ; puis le diagramme */
    foretSda9PE(c,{lueurPlants:T>=tArbres0&&T<tDiagramme0?1:0});
    c.fillStyle='#fff'; c.fillRect(470,360,10,150); c.fillStyle='#fffdf3'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(380,300,190,64,10); c.fill(); c.stroke();
    ecrire(c,'plantation',475,334,34,'#2b8a3e');
    brunoSda9PE(c,800,640,1,{T,creuse:T>=tPlante0&&T<tDiagramme0?1:0});
    if(T>=tBruno0) etiquetteME(c,'Bruno',560,110,56,{z:zoom(T,tBruno0,.45),coul:BLEU});
    if(T>=tForestier0) etiquetteME(c,'forestier',560,200,46,{z:zoom(T,tForestier0,.45),coul:VERT});
    if(T>=tArbres0) etiquetteME(c,'des arbres',240,460,48,{z:zoom(T,tArbres0,.45),coul:ROSE});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(255,255,255,${.5*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(-170,-40,1396,800);
      const z=Math.min(1,zoom(T,tDiagramme0,.45)); c.save(); c.translate(450,320); c.scale(z,z); c.translate(-450,-320); diag(c,DE); c.restore(); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de'),qa(`chênes l'équipe`),qa(`a-t-elle plantés${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quel arbre'),qb(`l'équipe a-t-elle`),qb(`planté le plus${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['10',tqa('A'),tqa('dix')],['2',tqa('B'),tqa('deux')],['5',tqa('C'),tqa('cinq')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Du haut de la barre'),ra(`jusqu'à l'axe${NBSP}: dix.`),ra(`Pas deux${NBSP}:`),ra('deux carreaux,'),ra(`c'est cinq plus cinq.`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le pin',tqb('A'),tqb('pin')],['le chêne',tqb('B'),tqb('chêne')],['le hêtre',tqb('C'),tqb('hêtre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('La barre la plus haute,'),rb(`c'est celle du hêtre${NBSP}:`),rb('vingt arbres.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCinq3+.6,`Lire un<br>diagramme`);
  return { clips,FIN,titre:'Les arbres du forestier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ba,ax,li,q1,r1,q2,r2,ap,f],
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
