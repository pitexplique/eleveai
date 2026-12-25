/* ============================================================
   Série Ti Margo, CP masse — PAYSAGE 04 : « Les trois paniers de l'arboricultrice » (micro cp_masse_contenance_defi), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-masse-defi-paysage.json (Julie −6). Remplace la paysage Manim de cp_masse_contenance_defi.
   Chloé, l'arboricultrice (gilet de travail orange à bandes, sécateur à la ceinture), pèse trois paniers fermés de même taille :
   rouge contre bleu (le bleu descend), bleu contre jaune (le jaune descend) : 2 pesées, le jaune est le plus lourd.
   Les paniers se posent un par un et la balance (balanceCal) réagit comme une vraie. Questions : le plus léger → C (le rouge) ;
   pommes ou paille, même taille → B (les pommes sont plus lourdes). Un écureuil sur une branche. Questions à x < 512.
   Ceinture blanche. Dessins propres : suffixe Cpm4.
   ============================================================ */

/* Chloé, l'arboricultrice : gilet orange à bandes grises, chemise verte, pantalon de travail, sécateur rouge à la ceinture */
function chloeCpm4(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#5c4a32'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-36,-20,34,20,6); c.roundRect(2,-20,34,20,6); c.fill();
  const hg=[-58,-142], hd=[58,-142];
  c.strokeStyle='#2f9e44'; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  /* le gilet de travail : deux pans orange, bandes réfléchissantes */
  c.fillStyle='#fd7e14'; c.strokeStyle='#d9480f'; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(sx>0?6:-44,-250,38,146,10); c.fill(); c.stroke(); }
  c.fillStyle='#dee2e6'; for(const y of [-200,-160]){ c.fillRect(-44,y,38,9); c.fillRect(6,y,38,9); }
  /* la ceinture et le sécateur rouge pendu à droite (à l'écran) */
  c.fillStyle='#5c3d1e'; c.fillRect(-44,-112,88,10);
  c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(32,-104); c.lineTo(40,-70); c.moveTo(40,-104); c.lineTo(50,-72); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(34,-106); c.lineTo(36,-122); c.moveTo(40,-106); c.lineTo(44,-122); c.stroke(); c.lineCap='butt';
  /* la tête, la queue de cheval blonde */
  c.fillStyle='#e9b949'; c.beginPath(); c.ellipse(-36,-272,12,26,.4,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#e9b949'; c.beginPath(); c.arc(0,-298,36,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(-30,-292,9,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Un panier FERMÉ (couvercle, anse) de couleur coul : (x, yBas), w = la largeur ; tous ont la même taille */
function panierFermeCpm4(c,x,yBas,w,coul,bord,{lueur=0}={}){ const h=w*.78;
  if(lueur>0) lueurCP(c,x,yBas-h*.55,w*.82,lueur);
  c.strokeStyle=bord; c.lineWidth=Math.max(4,w*.05); c.beginPath(); c.arc(x,yBas-h,w*.3,Math.PI,0); c.stroke();
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-h*.82); c.lineTo(x+w/2,yBas-h*.82); c.lineTo(x+w*.42,yBas); c.lineTo(x-w*.42,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=2.5; for(let k=1;k<4;k++){ const y=yBas-h*.82+k*h*.82/4, dm=w*(.5-.08*k/4)-6; /* rayures coupées aux flancs évasés */ c.beginPath(); c.moveTo(x-dm,y); c.lineTo(x+dm,y); c.stroke(); }
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.54,yBas-h,w*1.08,h*.2,6); c.fill(); c.stroke();
  /* le couvercle bombé en osier clair, et son bouton : le panier est FERMÉ, on ne voit pas dedans */
  c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-h,w*.5,h*.2,0,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=2.5; for(const k of [-.25,0,.25]){ c.beginPath(); c.moveTo(x+w*k,yBas-h); c.lineTo(x+w*k*.6,yBas-h*1.17); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(x,yBas-h*1.2,Math.max(5,w*.05),0,7); c.fill(); }
const PANIERS_CPM4={rouge:['#e03131','#8f1d1d'],bleu:['#1c7ed6','#0b4c8c'],jaune:['#fcc419','#b07d00']};
const panierCpm4=(c,qui,x,yBas,w,lueur=0)=>panierFermeCpm4(c,x,yBas,w,PANIERS_CPM4[qui][0],PANIERS_CPM4[qui][1],{lueur});
/* Un panier OUVERT, plein : 'pommes' ou 'paille' ; (x, yBas), w */
function panierPleinCpm4(c,x,yBas,w,quoi,{lueur=0}={}){ const h=w*.62, yH=yBas-h;
  if(lueur>0) lueurCP(c,x,yBas-h*.6,w*.68,lueur); /* 25/12 : halo plus petit, loin de « plus lourd » */
  if(quoi==='pommes'){ for(const [dx,dy] of [[-.3,0],[0,0],[.3,0],[-.15,-.2],[.15,-.2],[0,-.36]]) pommeE(c,x+dx*w,yH-w*.06+dy*w,w*.14); }
  else { c.strokeStyle='#e9c46a'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<22;k++){ const a=-.9+k*.085, dx=(k/21-.5)*w*.8; c.beginPath(); c.moveTo(x+dx,yH+6); c.lineTo(x+dx+Math.sin(a)*w*.22,yH-Math.cos(a)*w*.26); c.stroke(); } c.lineCap='butt'; }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yH); c.lineTo(x+w/2,yH); c.lineTo(x+w*.42,yBas); c.lineTo(x-w*.42,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.6)'; c.lineWidth=2.5; for(let k=1;k<4;k++){ const y=yH+k*h/4; c.beginPath(); const dm=w*(.5-.08*k/4)-6; c.moveTo(x-dm,y); c.lineTo(x+dm,y); c.stroke(); } /* lattes coupées aux flancs */
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w/2-4,yH-6,w+8,12,5); c.fill(); }
/* Un pommier : le tronc (pied en yPied), la couronne ; branche = une branche à droite, à la hauteur yB (pour l'écureuil) */
function pommierCpm4(c,x,yPied,s=1,{branche=null}={}){ c.fillStyle='#8a5a2b'; c.fillRect(x-16*s,yPied-230*s,32*s,230*s);
  if(branche!==null){ c.strokeStyle='#8a5a2b'; c.lineWidth=16*s; c.lineCap='round'; c.beginPath(); c.moveTo(x,branche+20*s); c.lineTo(x+150*s,branche+4*s); c.stroke(); c.lineCap='butt'; }
  c.fillStyle='#51cf66'; for(const [dx,dy,r] of [[-70,-260,80],[70,-260,80],[0,-320,95],[0,-230,80]]){ c.beginPath(); c.arc(x+dx*s,yPied+dy*s,r*s,0,7); c.fill(); }
  c.fillStyle='#e03131'; for(const [dx,dy] of [[-90,-270],[-40,-330],[30,-360],[80,-290],[10,-260],[-30,-220],[60,-220]]){ c.beginPath(); c.arc(x+dx*s,yPied+dy*s,13*s,0,7); c.fill(); } }
/* Le verger : le ciel, les prés, l'herbe ; arbres = les pommiers au fond, l'écureuil sur sa branche */
function vergerCpm4(c,T,{arbres=false}={}){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#8ce99a'; c.fillRect(-170,560,1396,200); c.fillStyle='#69db7c'; c.fillRect(-170,690,1396,70);
  if(arbres){ pommierCpm4(c,375,560,.7); pommierCpm4(c,960,560,1,{branche:330}); ecureuilE(c,1100,334,.42,'#e8590c',-1,T); } }
const plateauCpm4=(x,yBas,s,penche,sg)=>{ const ang=penche*.16, L=290*s; return [x+sg*Math.cos(ang)*L,yBas-330*s-sg*Math.sin(ang)*L+120*s]; };
function flecheVCpm4(c,x,y,L,sens=1,coul='#e67700'){ const y2=y+sens*L; c.strokeStyle=coul; c.lineWidth=9; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y2-sens*18); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x-20,y2-sens*26); c.lineTo(x+20,y2-sens*26); c.lineTo(x,y2+sens*4); c.closePath(); c.fill(); }

/* La balance à 2 plateaux à FILS LONGS (même dessin que balanceCal, mêmes plateaux au même endroit) : le fléau monte de (fil − 120)·s,
   pour passer AU-DESSUS des objets posés au lieu de les traverser ; les fils pendent du bout du fléau jusqu'au plateau */
function balFilsCpm4(c,x,yBas,s=1,{penche=0,gauche=null,droite=null,lueur=0,fil=210,ecart=110}={}){
  const H=(330+fil-120)*s, L=290*s, ang=penche*.16, yAxe=yBas-H;
  if(lueur>0) lueurCP(c,x,yAxe+40*s,360*s,lueur);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-110*s,yBas-26*s,220*s,26*s,10*s); c.fill();
  c.fillStyle='#a0522d'; c.fillRect(x-12*s,yAxe,24*s,H-20*s);
  const bx=Math.cos(ang)*L, by=Math.sin(ang)*L, pl=[];
  [[-1,gauche],[1,droite]].forEach(([sg,f])=>{ const px=x+sg*bx, py=yAxe-sg*by, yP=py+fil*s; pl.push([px,py,yP,f]);
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(px,py); c.lineTo(px-ecart*s,yP); c.moveTo(px,py); c.lineTo(px+ecart*s,yP); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(px,yP+6*s,Math.max(135,ecart+8)*s,22*s,0,0,7); c.fill(); c.stroke(); });
  c.strokeStyle='#5c3d1e'; c.lineWidth=14*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-bx,yAxe+by); c.lineTo(x+bx,yAxe-by); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,yAxe,18*s,0,7); c.fill();
  for(const [px,py,yP,f] of pl){ c.fillStyle='#495057'; c.beginPath(); c.arc(px,py,7*s+2,0,7); c.fill(); if(f) f(c,px,yP); } }

FILMS['defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':15.82,'01-pesee1':8.435,'02-pesee2':8.415,'03-rang':8.055,'04-question':12.16,'04b-reponse':8.49,
    '05-question':19.685,'05b-reponse':7.64,'06-appris':7.25,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pesee1':1.2,'02-pesee2':1.2,'03-rang':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,p1,p2,rg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.08;margin-bottom:22px!important;} html.cpm4Q2 #carte .choix{font-size:33px!important;line-height:1.05;min-height:86px;} html.cpm4Q2 #carte .q{font-size:37px!important;line-height:1.03;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tChloe0=m0('Chloé'), tTrois0=m0('trois'), tRouge0=m0('rouge'), tBleu0=m0('bleu'), tJaune0=m0('jaune'), tLourd0=m0('lourd');
  const m1=(w,n=1)=>mot('01-pesee1',w,n), tPesee1=m1('pesée'), tRouge1=m1('rouge'), tBleu1=m1('bleu'), tDesc1=m1('descend'), tLourd1=m1('lourd');
  const m2=(w,n=1)=>mot('02-pesee2',w,n), tPesee2=m2('pesée'), tBleu2=m2('bleu'), tJaune2=m2('jaune'), tDesc2=m2('descend'), tLourd2=m2('lourd');
  const m3=(w,n=1)=>mot('03-rang',w,n), tJaune3=m3('jaune'), tBleu3=m3('bleu'), tRouge3=m3('rouge'), tLourd3=m3('lourd'), tDeux3=m3('2');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPanQ1=mq1('panier'), tLegerQ1=mq1('léger');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tPerd1=mr1('perd'), tPerdB1=mr1('perd',2), tLeger1r=mr1('léger');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTailleQ2=mq2('taille'), tPommesQ2=mq2('pommes'), tPailleQ2=mq2('paille'), tPareilQ2=mq2('pareil');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tTaille2r=mr2('taille'), tMasse2r=mr2('masse'), tLourdes2r=mr2('lourdes');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDeuxA=mA('2'), tRangeA=mA('range'), tLourdA=mA('lourd'), tTailleA=mA('taille'), tMasseA=mA('masse');
  const finTitre=tChloe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  const pose2=(T,t1,p1,t2,p2)=>T<t1?0:T<t2?p1*douxE(entreE(T,t1,t1+.6)):p1+(p2-p1)*douxE(entreE(T,t2,t2+.8));
  const BX=600, BY=690, BS=1, PW=140; /* 25/12 (6e fille) : paniers 140, fils 300 / 140 : les fils passent hors des paniers */

  /* une pesée des méthodes : g à gauche, d à droite ; d est le plus lourd */
  function pesee(c,T,g,d,tG,tD,tPesee,txt,tDesc,tLourd){
    vergerCpm4(c,T); chloeCpm4(c,40,690,1.5);
    const p=pose2(T,tG,1,tD,-1), [dx,dy]=plateauCpm4(BX,BY,BS,p,1);
    balFilsCpm4(c,BX,BY,BS,{penche:p,fil:300,ecart:140,gauche:T>=tG-.1?((c,x,y)=>panierCpm4(c,g,x,y,PW)):null,droite:T>=tD-.1?((c,x,y)=>panierCpm4(c,d,x,y,PW)):null});
    if(T>=tPesee) etiquetteME(c,txt,BX,80,62,{z:zoom(T,tPesee,.45),coul:FONCE});
    if(T>=tDesc) flecheVCpm4(c,dx+48,dy-330,80,1,ORANGE); /* à côté du bout du fléau, pas dessus */
    if(T>=tLourd) etiquetteME(c,'plus lourd',dx,dy+112,52,{z:zoom(T,tLourd,.45),coul:ROSE}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : deux petites balances, le rang ; la taille ne dit pas la masse */
      if(T>=tDeuxA-.2){ balFilsCpm4(c,225,420,.42,{fil:480,ecart:160,penche:-1,gauche:(c,x,y)=>panierCpm4(c,'rouge',x,y,64),droite:(c,x,y)=>panierCpm4(c,'bleu',x,y,64)}); /* 25/12 (6e fille) : fils hors des paniers */
        balFilsCpm4(c,630,420,.42,{fil:480,ecart:160,penche:-1,gauche:(c,x,y)=>panierCpm4(c,'bleu',x,y,64),droite:(c,x,y)=>panierCpm4(c,'jaune',x,y,64)});
        etiquetteME(c,'2 pesées',985,330,46,{z:zoom(T,tDeuxA,.45),coul:ORANGE}); }
      if(T>=tRangeA){ panierCpm4(c,'jaune',170,640,110,T>=tLourdA?1:0); panierCpm4(c,'bleu',330,640,110); panierCpm4(c,'rouge',490,640,110); }
      if(T>=tTailleA) ecrire(c,'la taille ne dit',830,540,50*zoom(T,tTailleA,.4),'#8ce99a');
      if(T>=tMasseA) ecrire(c,'pas la masse',830,610,50*zoom(T,tMasseA,.4),'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : deux paniers ouverts de la même taille, pommes et paille */
      vergerCpm4(c,T); chloeCpm4(c,-25,690,.85); const enR=T>=r2;
      if(!enR){ if(T>=tPommesQ2-.2) panierPleinCpm4(c,160,690,160,'pommes');
        if(T>=tPailleQ2-.2) panierPleinCpm4(c,375,690,160,'paille');
        if(T>=tPareilQ2) rondNombreE(c,'?',270,130,54,{z:zoom(T,tPareilQ2,.5),coul:ORANGE}); }
      else { const p=douxE(entreE(T,r2+.2,r2+1));
        balFilsCpm4(c,300,690,.45,{fil:500,ecart:175,penche:p,gauche:(c,x,y)=>panierPleinCpm4(c,x,y,80,'pommes',{lueur:T>=tB2?1:0}),droite:(c,x,y)=>panierPleinCpm4(c,x,y,80,'paille')}); /* 25/12 (6e fille) : caisses 80, fils 500 / 175 : les fils passent hors des pommes et de la paille */ /* fils longs : le crochet loin des pommes et de la paille */
        if(T>=tTaille2r) etiquetteME(c,'même taille',270,82,44,{z:zoom(T,tTaille2r,.45),coul:BLEU});
        if(T>=tMasse2r) etiquetteME(c,'pas même masse',270,186,44,{z:zoom(T,tMasse2r,.45),coul:ROSE});
        if(T>=tLourdes2r) etiquetteME(c,'plus lourd',150,674,28,{z:zoom(T,tLourdes2r,.45),coul:ROSE}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : les trois paniers fermés, dans l'ordre où on les a vus */
      vergerCpm4(c,T); chloeCpm4(c,-25,690,.85); const enR=T>=r1;
      if(T>=tPanQ1-.2){ panierCpm4(c,'jaune',140,690,116); panierCpm4(c,'bleu',275,690,116); panierCpm4(c,'rouge',440,690,116,enR&&T>=tC1?1:0); /* l'ordre du rang : jaune, bleu, rouge */ }
      if(!enR){ if(T>=tLegerQ1) rondNombreE(c,'?',280,200,54,{z:zoom(T,tLegerQ1,.5),coul:ORANGE}); }
      else { if(T>=tPerd1) etiquetteME(c,'perd',440,515,38,{z:zoom(T,tPerd1,.45),coul:ORANGE});
        if(T>=tPerdB1) etiquetteME(c,'perd',275,515,38,{z:zoom(T,tPerdB1,.45),coul:ORANGE});
        if(T>=tLeger1r) etiquetteME(c,'le plus léger',380,410,34,{z:zoom(T,tLeger1r,.45),coul:BLEU}); }
      tab.maj(); return; }

    if(T>=rg){ /* le rang : jaune, bleu, rouge ; le jaune est le plus lourd ; 2 pesées */
      vergerCpm4(c,T); chloeCpm4(c,40,690,1.5);
      if(T>=tJaune3-.1) panierCpm4(c,'jaune',330,690,200,T>=tLourd3?1:0);
      if(T>=tBleu3-.1) panierCpm4(c,'bleu',600,690,200);
      if(T>=tRouge3-.1) panierCpm4(c,'rouge',870,690,200);
      if(T>=tLourd3) etiquetteME(c,'le plus lourd',330,395,46,{z:zoom(T,tLourd3,.45),coul:ROSE});
      if(T>=tDeux3) etiquetteME(c,'2 pesées',780,180,66,{z:zoom(T,tDeux3,.45),coul:ORANGE,lueur:1});
      tab.maj(); return; }

    if(T>=p2){ const c2=tab.c; pesee(c2,T,'bleu','jaune',tBleu2,tJaune2,tPesee2,'2e pesée',tDesc2,tLourd2); tab.maj(); return; }
    if(T>=p1){ const c2=tab.c; pesee(c2,T,'rouge','bleu',tRouge1,tBleu1,tPesee1,'1re pesée',tDesc1,tLourd1); tab.maj(); return; }

    /* le verger : les pommiers, l'écureuil, la balance sur une caisse, les trois paniers */
    vergerCpm4(c,T,{arbres:true});
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(535,580,180,110,6); c.fill(); c.stroke();
    balFilsCpm4(c,625,580,.42,{penche:0});
    chloeCpm4(c,150,690,1.8);
    if(T>=tRouge0) etiquetteME(c,'3 paniers',870,80,56,{z:zoom(T,tRouge0,.45),coul:FONCE});
    if(T>=tRouge0-.1) panierCpm4(c,'rouge',795,690,108); /* 25/12 : paniers plus petits et écartés, loin du tronc */
    if(T>=tBleu0-.1) panierCpm4(c,'bleu',930,690,108);
    if(T>=tJaune0-.1) panierCpm4(c,'jaune',1065,690,108);
    if(T>=tLourd0) rondNombreE(c,'?',760,200,54,{z:zoom(T,tLourd0,.5),coul:ORANGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Quel panier'),qa('est le plus léger\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Deux paniers'),qb('de la même taille\u00a0:'),qb('un plein de pommes,'),qb('un plein de paille.'),qb('Pèsent-ils pareil\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse B\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le jaune',tqa('A'),tqa('jaune')],['le bleu',tqa('B'),tqa('bleu')],['le rouge',tqa('C'),tqa('rouge')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C\u00a0!']],
      reponse:[ra('Le rouge perd'),ra('contre le bleu,'),ra('et le bleu perd'),ra('contre le jaune.'),ra('Le rouge est le plus léger.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['oui, même taille',tqb('A'),tqb('oui')],['non, les pommes sont plus lourdes',tqb('B'),tqb('non')],['non, la paille est plus lourde',tqb('C'),tqb('non',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B\u00a0!']],
      reponse:[rb('Même taille,'),rb('mais pas même masse.'),rb('Les pommes sont'),rb('bien plus lourdes'),rb('que la paille.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-pesee2')-.3,'Le défi<br>des 3 paniers');
  return { clips,FIN,titre:'Les trois paniers de l\'arboricultrice',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,p1,p2,rg,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.25; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpm4Q2',T>=q2&&T<ap);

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
