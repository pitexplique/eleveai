/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 57 : « Les selles de la sellière » (micro ce2_donnees_produire), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-produire-diagramme-paysage.json.
   Lou, sellière : tableau janvier 4, février 6, mars 3 ; axes, mois en bas, nombres sur le côté, 1 carreau = 1 selle ; barre de janvier jusqu'à 4 ; titre « Mes selles finies ».
   Q1 : 1 carreau = 2 selles, février 6 → ? A 6 carreaux, B 2 carreaux, C 3 carreaux → C (2, 4, 6 ; 6 ÷ 2 = 3 ; 6 carreaux = l'échelle oubliée).
   Q2 : diagramme sans rien sous les barres, que faut-il ajouter ? A la couleur, B le nom des mois, C une barre de plus → B (les mois, puis le titre).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd57P.
   ============================================================ */

/* Un diagramme en barres : x0 = bord gauche, yb = la ligne du bas, u = un carreau ; barres = [[étiquette, n, colonne, couleur]] (2 carreaux de large ; n fractionnaire pendant la montée)
   axes = 0 → 1 (tracé), grille = 0/1, nombres = 0 → 1 (les nombres du côté apparaissent), labs = 0 → 1 (les étiquettes apparaissent une à une), vides = des « ? » sous les barres */
function diagrammeDd57PE(c,o){ const {x0,yb,u,nc,nl,barres,lueur={},z=1,tEt=50,axes=1,grille=1,nombres=0,labs=1,vides=false,vide=null,pas=1}=o; const W=nc*u, H=nl*u, G=nombres>0?54:0;
  const bx=i=>x0+barres[i][2]*u, top=n=>yb-n*u, R={bx,top,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x0+W/2,yb-H/2); c.scale(k,k); c.translate(-x0-W/2,-yb+H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x0-22-G+8,yb-H-30+8,W+44+G,H+30+tEt*1.5,16); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x0-22-G,yb-H-30,W+44+G,H+30+tEt*1.5,16); c.fill();
  if(grille){ c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=0;k<=nc;k++){ c.beginPath(); c.moveTo(x0+k*u,yb-H); c.lineTo(x0+k*u,yb); c.stroke(); } for(let k=0;k<=nl;k++){ c.beginPath(); c.moveTo(x0,yb-k*u); c.lineTo(x0+W,yb-k*u); c.stroke(); } }
  if(vide!=null){ const x=bx(vide); c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([14,10]); c.strokeRect(x,yb-H,2*u,H); c.setLineDash([]); }
  barres.forEach(([lab,n,col,coul],i)=>{ const x=bx(i), l=lueur[i]||0;
    if(n>0){ if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.fillRect(x-8,top(n)-8,2*u+16,n*u+8); }
      c.fillStyle=coul; c.fillRect(x,top(n),2*u,n*u); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x,top(k)); c.lineTo(x+2*u,top(k)); c.stroke(); }
      c.strokeStyle=l>0?'#e8590c':'rgba(0,0,0,.5)'; c.lineWidth=l>0?6:3; c.strokeRect(x,top(n),2*u,n*u); }
    const a=Math.max(0,Math.min(1,labs*barres.length-i)); c.textAlign='center'; c.textBaseline='middle';
    if(vides){ c.font=`800 ${tEt}px "Segoe UI"`; c.fillStyle='#e03131'; c.fillText('?',x+u,yb+tEt*.75); }
    else if(lab&&a>0){ c.globalAlpha*=a; c.font=`800 ${tEt}px "Segoe UI"`; const w=c.measureText(lab).width, t=w>3.3*u-6?tEt*(3.3*u-6)/w:tEt; c.font=`800 ${t}px "Segoe UI"`;
      c.fillStyle=l>0?'#d9480f':'#212529'; c.fillText(lab,x+u,yb+tEt*.75); c.globalAlpha/=a; } });
  if(nombres>0){ c.font=`800 ${Math.min(36,u*.62)}px "Segoe UI"`; c.fillStyle='#1864ab'; c.textAlign='right'; c.textBaseline='middle';
    for(let k=0;k<=nl;k++){ if(k/(nl+1)<nombres) c.fillText(String(k*pas),x0-12,yb-k*u); } }
  if(axes>0){ c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; const p=Math.min(1,axes); c.beginPath(); c.moveTo(x0,yb-(H+10)*p); c.lineTo(x0,yb); c.lineTo(x0+(W+10)*p,yb); c.stroke(); }
  c.restore(); return R; }
function encreDd57P(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
function ecrireDd57P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd57PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un tableau simple (opaque) : lc = largeurs des colonnes, lh = hauteurs des lignes ; la 1re ligne (en-tête) bleu pâle */
function tableauDd57PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  c.restore(); return R; }
/* Une selle de cheval posée sur son chevalet de bois (x, y = le sol ; s ≈ 1 → 240 px de large) */
function selleDd57PE(c,x,y,s=1,coul='#a0522d'){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-90,0); c.lineTo(-60,-120); c.lineTo(60,-120); c.lineTo(90,0); c.moveTo(-60,-120); c.lineTo(-70,0); c.moveTo(60,-120); c.lineTo(70,0); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#5c2e0e'; c.lineWidth=5; c.beginPath(); c.moveTo(-120,-120); c.quadraticCurveTo(-110,-170,-70,-176); c.quadraticCurveTo(0,-150,70,-180); c.quadraticCurveTo(96,-200,104,-226);
  c.quadraticCurveTo(126,-214,120,-170); c.quadraticCurveTo(130,-130,120,-110); c.quadraticCurveTo(0,-96,-120,-110); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-20,-150,60,10,-.1,0,7); c.fill();
  c.strokeStyle='#5c2e0e'; c.lineWidth=3; c.setLineDash([6,6]); c.beginPath(); c.moveTo(-108,-122); c.quadraticCurveTo(0,-108,112,-122); c.stroke(); c.setLineDash([]);
  c.strokeStyle='#5c2e0e'; c.lineWidth=6; c.beginPath(); c.moveTo(-10,-110); c.lineTo(-10,-50); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.roundRect(-30,-52,40,30,8); c.stroke();
  c.restore(); }
/* L'atelier de sellerie : murs de bois sombre, peaux de cuir pendues, établi */
function atelierDd57PE(c){ c.fillStyle='#8d6e52'; c.fillRect(-100,0,1220,720); c.strokeStyle='#6f5440'; c.lineWidth=4; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(-100+i*95,0); c.lineTo(-100+i*95,560); c.stroke(); }
  c.fillStyle='#5c4033'; c.fillRect(-100,560,1220,160);
  c.fillStyle='#495057'; c.fillRect(-80,70,620,10);
  for(const [x,coul] of [[-30,'#c87f4a'],[140,'#a0522d'],[310,'#d9a066'],[470,'#8b4513']]){ c.fillStyle=coul; c.beginPath(); c.moveTo(x-50,80); c.quadraticCurveTo(x-70,170,x-40,250); c.quadraticCurveTo(x,280,x+40,250); c.quadraticCurveTo(x+70,170,x+50,80); c.closePath(); c.fill(); }
  c.fillStyle='#6b4423'; c.fillRect(-80,420,520,26); c.fillRect(-60,446,22,120); c.fillRect(400,446,22,120);
  c.strokeStyle='#adb5bd'; c.lineWidth=5; for(const x of [0,60,120]){ c.beginPath(); c.moveTo(x,416); c.lineTo(x+40,400); c.stroke(); }
  selleDd57PE(c,120,700,.85); selleDd57PE(c,380,700,.85,'#c87f4a'); }
/* LOU, la sellière : longs cheveux, tablier de cuir épais, une alêne à la main */
function louDd57PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-46,-40,42,40,8); c.roundRect(4,-40,42,40,8); c.fill();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-240,34,204,8); c.roundRect(6,-240,34,204,8); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-58,-430,116,230,26); c.fill();
  c.fillStyle='#7f4f24'; c.beginPath(); c.roundRect(-52,-380,104,290,12); c.fill(); c.strokeStyle='#5c3a1a'; c.lineWidth=4; c.stroke();
  c.strokeStyle='#5c3a1a'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-380); c.lineTo(-30,-430); c.moveTo(40,-380); c.lineTo(30,-430); c.stroke();
  c.fillStyle='#5c3a1a'; c.beginPath(); c.roundRect(-34,-280,68,50,8); c.fill();
  c.strokeStyle='#e9ecef'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-84,-300); c.moveTo(46,-405); c.lineTo(88,-330); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-296,16,0,7); c.arc(90,-326,16,0,7); c.fill();
  c.fillStyle='#c48a4a'; c.beginPath(); c.roundRect(82,-354,18,40,6); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(91,-356); c.lineTo(91,-400); c.stroke();
  c.fillStyle='#4a2c14'; c.beginPath(); c.roundRect(-48,-520,96,150,40); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#4a2c14'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['produire-diagramme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.88,'01-tableau':6.295,'02-axes':9.87,'03-barre':6.98,'04-question':16.945,'04b-reponse':9.75,
    '05-question':16.26,'05b-reponse':10.315,'06-appris':6.705,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-axes':1.2,'03-barre':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ta,ax,ba,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLou0=m0('Lou'), tSelliere0=m0('sellière'), tMain0=m0('main'), tChevaux0=m0('chevaux'), tDiagramme0=m0('diagramme');
  const m1=(w,k=1)=>mot('01-tableau',w,k), tTableau1=m1('tableau'), tQuatre1=m1('quatre'), tSix1=m1('six'), tTrois1=m1('trois');
  const m2=(w,k=1)=>mot('02-axes',w,k), tTrace2=m2('trace'), tAxes2=m2('axes'), tBas2=m2('bas'), tMois2=m2('mois'), tCote2=m2('côté'), tNombres2=m2('nombres'), tCarreau2=m2('carreau'), tSelle2=m2('selle');
  const m3=(w,k=1)=>mot('03-barre',w,k), tJanvier3=m3('janvier'), tMonte3=m3('monte'), tQuatre3=m3('quatre'), tTitre3=m3('titre'), tCompte3=m3('compte');
  const mq1=(w,k=1)=>mot('04-question',w,k), tEchelleQ=mq1("d'échelle"), tCarreauQ=mq1('carreau'), tDeuxQ=mq1('deux'), tFevrierQ=mq1('février');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDeuxR=mr1('Deux'), tQuatreR=mr1('quatre'), tSixR=mr1('six'), tTroisR=mr1('trois'), tSellesR=mr1('selles'), tSixR2=mr1('Six',2), tOublierR=mr1('oublier');
  const mq2=(w,k=1)=>mot('05-question',w,k), tRienQ=mq2('rien'), tSousQ=mq2('sous'), tAjouterQ=mq2('ajouter');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tSansR=mr2('Sans'), tEtiquetteR=mr2('étiquette'), tBarreR=mr2('barre'), tNomR=mr2('nom'), tMoisR=mr2('mois'), tTitreR=mr2('titre'), tLireR=mr2('lire');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTitreA=mA('titre'), tEtiquetteA=mA('étiquette'), tEchelleA=mA('échelle');
  const finTitre=tLou0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const MOIS=[['janvier','4'],['février','6'],['mars','3']], CUIR='#c87f4a';
  /* leçon : tableau à gauche (x 0 → 330), diagramme à droite (x 530 → 1025, y 215 → 600) */
  const TL={x:-50,y:200,lc:[220,170],lh:[84,96,96,96]};
  const DL={x0:500,yb:600,u:56,nc:10.5,nl:7,tEt:46};
  const barresL=(n1=0,n2=0,n3=0,u=1)=>[['janvier',n1/u,0.5,CUIR],['février',n2/u,4.25,CUIR],['mars',n3/u,8,CUIR]].map(([l,n,col,co])=>[l,n,col,co]);
  function tableau(c,T,{z=1,lL={},quand=[-1,-1,-1]}={}){ return tableauDd57PE(c,{...TL,z,lueurL:lL,cell:(c,ri,k,x,y)=>{
    if(ri===0){ encreDd57P(c,k?'selles':'mois',x,y,48,'#1864ab'); return; }
    if(T<quand[ri-1]) return; const [m,n]=MOIS[ri-1]; encreDd57P(c,k?n:m,x,y,k?72:52,'#212529'); }}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tTitreA) ecrireDd57P(c,'① un titre',500,230,74,J,960);
      if(T>=tEtiquetteA) ecrireDd57P(c,'② des étiquettes sous les barres',500,380,64,B,1000);
      if(T>=tEchelleA) ecrireDd57P(c,'③ une échelle : 1 carreau = ?',500,530,64,OR,1000);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ta){ /* 01 à 03 : le tableau, les axes, la barre de janvier, le titre */
      const lL={}; if(T<ax){ [[tQuatre1,1],[tSix1,2],[tTrois1,3]].forEach(([t,ri])=>{ if(T>=t-.2&&T<t+1.2) lL[ri]=1; }); }
      if(T>=ba&&T>=tJanvier3) lL[1]=1;
      tableau(c,T,{lL,quand:T<ax?[tQuatre1-.3,tSix1-.3,tTrois1-.3]:[-1,-1,-1]});
      let n1=0; if(T>=tMonte3) n1=4*Math.min(1,entreE(T,tMonte3,tQuatre3+.1));
      const axes=T<ax?0:Math.min(1,entreE(T,tTrace2,tAxes2+.4)), labs=T<ax?0:Math.min(1,entreE(T,tMois2-.3,tMois2+.6)), nb=T<ax?0:Math.min(1,entreE(T,tNombres2-.2,tNombres2+.8));
      const R=diagrammeDd57PE(c,{...DL,barres:barresL(n1),axes,labs,nombres:nb,lueur:T>=tQuatre3?{0:1}:{}});
      if(T>=ax&&T>=tBas2&&T<tCote2) etiquetteME(c,'en bas : les mois',800,112,48,{z:zoom(T,tBas2,.45),coul:BLEU});
      if(T>=ax&&T>=tCote2&&T<tCarreau2) etiquetteME(c,'sur le côté : les nombres',800,112,48,{z:zoom(T,tCote2,.45),coul:BLEU});
      if(T>=ax&&T>=tCarreau2) etiquetteME(c,'1 carreau = 1 selle',160,654,50,{z:zoom(T,tCarreau2,.45),coul:ROUGE,lueur:T<ba?1:0});
      if(T>=ba&&T>=tQuatre3) rondNombreE(c,'4',R.bx(0)+DL.u,R.top(4)-58,38,{z:zoom(T,tQuatre3,.5),coul:ORANGE});
      if(T>=ba&&T>=tTitre3) etiquetteME(c,'Mes selles finies',800,110,52,{z:zoom(T,tTitre3,.45),coul:VERT,lueur:T<tCompte3+1?1:0});
      tab.maj(); return; }
    /* l'accroche : l'atelier, les selles, Lou */
    atelierDd57PE(c);
    louDd57PE(c,840,700,.95);
    if(T>=tLou0) etiquetteME(c,'Lou',840,86,62,{z:zoom(T,tLou0,.45),coul:BLEU});
    if(T>=tSelliere0) etiquetteME(c,'sellière',250,330,60,{z:zoom(T,tSelliere0,.45),coul:ORANGE});
    if(T>=tChevaux0&&T<tDiagramme0) etiquetteME(c,'des selles cousues main',250,427,46, /* HD p57 : décollée de « sellière » */{z:zoom(T,tChevaux0,.45),coul:VERT});
    if(T>=tDiagramme0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'un diagramme',400,360,66,{z:zoom(T,tDiagramme0,.45),coul:BLEU}); }
    tab.maj();
  }
  /* Q1 : 1 carreau = 2 selles, février 6 → 3 carreaux (2, 4, 6) ; 6 carreaux = l'échelle oubliée */
  const DQ={x0:-40,yb:470,u:56,nc:4,nl:6,tEt:48}; /* -ql p57d : diagramme descendu, l'échelle ne touche plus ni l'ardoise ni le cadre */
  function question1(c,T){ const enR=T>=r1;
    let n=0; if(enR){ [tDeuxR,tQuatreR,tSixR].forEach((t,k)=>{ if(T>=t) n=Math.max(n,k+Math.min(1,entreE(T,t,t+.35))); }); }
    const R=diagrammeDd57PE(c,{...DQ,barres:[['février',n,1,CUIR]],vide:enR?null:0,lueur:enR&&T>=tTroisR?{0:1}:{}});
    if(T>=tCarreauQ||enR) etiquetteME(c,'1 carreau = 2 selles',215,52,46,{z:enR?1:zoom(T,tCarreauQ,.45),coul:ROUGE,lueur:!enR&&T<tFevrierQ?1:0});
    if(T>=tFevrierQ||enR) etiquetteME(c,`février${NBSP}: 6`,368,200,50,{z:enR?1:zoom(T,tFevrierQ,.45),coul:BLEU});
    if(!enR){ if(T>=tFevrierQ) rondNombreE(c,'?',R.bx(0)+DQ.u,R.top(6)+56,36,{z:zoom(T,tFevrierQ,.5),coul:ORANGE});
      selleDd57PE(c,370,560,.95); return; }
    selleDd57PE(c,390,420,.68);
    [[tDeuxR,1,'2'],[tQuatreR,2,'4'],[tSixR,3,'6']].forEach(([t,k,s])=>{ if(T>=t+.3) encreDd57P(c,s,R.bx(0)+DQ.u,R.top(k)+DQ.u/2,Math.min(1.1,zoom(T,t+.3,.4))*44,'#fff'); });
    ligneDd57PE(c,T,215,592,[['6',tTroisR,B],['÷',tTroisR,B],['2',tTroisR,OR],['=',tTroisR,B],['3',tTroisR,OK],['carreaux',tTroisR+.25,OK]],62,540);
    if(T>=tSixR2) ecrireDd57P(c,`✗ 6 carreaux${NBSP}: l'échelle oubliée`,215,668,46,RG,550);
  }
  /* Q2 : trois barres sans rien dessous → le nom des mois, puis le titre */
  const DQ2={x0:-40,yb:450,u:48,nc:11,nl:7,tEt:44};
  function question2(c,T){ const enR=T>=r2;
    const labs=enR?Math.min(1,entreE(T,tNomR-.1,tMoisR+.5)):0;
    diagrammeDd57PE(c,{...DQ2,barres:[['janvier',4,.5,CUIR],['février',6,4.5,CUIR],['mars',3,8.5,CUIR]].map(([l,n,col,co])=>[l,n,col,co]),labs,vides:!enR||T<tNomR-.1,lueur:enR&&T<tNomR&&T>=tBarreR-.3?{0:.6,1:.6,2:.6}:{}});
    if(!enR){ selleDd57PE(c,452,700,.5); /* -ql p57e : la selle à droite, hors de l'étiquette */
      if(T>=tSousQ) etiquetteME(c,`rien dessous${NBSP}?`,168,602,48,{z:zoom(T,tSousQ,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tTitreR) etiquetteME(c,'Mes selles finies',215,40,44,{z:zoom(T,tTitreR,.45),coul:VERT,lueur:1});
    if(T>=tSansR&&T<tNomR) ecrireDd57P(c,`sans étiquette${NBSP}: ?`,215,575,54,RG,540);
    if(T>=tNomR) ecrireDd57P(c,'✓ le nom des mois',215,575,56,OK,540);
    if(T>=tTitreR) ecrireDd57P(c,'✓ le titre',215,652,56,OK,540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Lou change d'échelle${NBSP}:`),qa('un carreau vaut'),qa('deux selles.'),qa('Combien de carreaux pour'),qa(`la barre de février${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb("Ce diagramme n'a rien"),qb('sous ses barres.'),qb('Que faut-il ajouter'),qb(`pour le lire${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6 carreaux',tqa('A'),tqa('six')],['2 carreaux',tqa('B'),tqa('deux',2)],['3 carreaux',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('2, 4, 6 : 3 carreaux',[tDeuxR,tQuatreR,tSixR,tSixR,tTroisR,tTroisR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la couleur',tqb('A'),tqb('couleur')],['le nom des mois',tqb('B'),tqb('nom')],['une barre<br>de plus',tqb('C'),tqb('barre')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('le nom des mois',[tNomR,tNomR,tMoisR,tMoisR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCompte3+.6,`Produire un<br>diagramme`);
  return { clips,FIN,titre:'Les selles de la sellière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ta,ax,ba,q1,r1,q2,r2,ap,f],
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
