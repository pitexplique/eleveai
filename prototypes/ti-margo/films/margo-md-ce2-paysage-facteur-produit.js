/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 17 : « Les biscuits de la biscuitière » (micro ce2_multiplication_vocabulaire), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-facteur-produit-paysage.json.
   Chloé, biscuitière : une plaque de 5 rangées de 6. 5 × 6 = 30 : 5 et 6 les facteurs, 30 le produit ; 30 est un multiple de 6, et de 5 ;
   terme et somme pour l'addition, facteur et produit pour la multiplication.
   Q1 : 4 × 9 = 36, comment s'appelle 36 ? A un facteur, B le produit, C un terme → B. Q2 : des boîtes de 4 biscuits : quel multiple de 4 ? A 28, B 30, C 18 → A
   (4 × 7 = 28 : sept boîtes pleines ; avec 30 ou 18, il reste 2 biscuits).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md17P).
   ============================================================ */

/* Les centres d'une formule mot à mot, et la formule */
function centresMd17PE(c,x0,toks,taille,ecart=0){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-(L+ecart)/2; return w.map((v,k)=>{ if(k===w.length-1) x+=ecart; const cx=x+v/2; x+=v; return cx; }); }
function formuleMd17PE(c,T,x0,y,toks,ts,taille=90,cols=null,ecart=0){ const X=centresMd17PE(c,x0,toks,taille,ecart);
  toks.forEach((s,k)=>{ if(T<ts[k]) return; const fin=k===toks.length-1; ecrire(c,s,X[k],y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un biscuit rond : (x, y), r */
function biscuitMd17PE(c,x,y,r){ c.fillStyle='#e0a458'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#b07030'; c.lineWidth=Math.max(2,r*.1); c.stroke();
  c.fillStyle='#6b3e1f'; for(const [a,b] of [[-.35,-.3],[.3,-.1],[-.1,.35],[.35,.4]]){ c.beginPath(); c.arc(x+a*r,y+b*r,r*.12,0,7); c.fill(); } }
/* Une plaque de biscuits : (x, y) coin haut gauche, cols × rows, pas p ; opts(i, j) → false = pas encore là */
function plaqueMd17PE(c,x,y,cols,rows,p,{opts=()=>true,lueur=0}={}){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,cols*p+16,rows*p+16,10); c.fill(); c.stroke();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.fillRect(x,y,cols*p+16,rows*p+16); }
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) if(opts(i,j)) biscuitMd17PE(c,x+8+p*(i+.5),y+8+p*(j+.5),p*.4); }
/* Une boîte de 4 biscuits (2 × 2) : (x, y) le centre, w ; n biscuits dedans */
function boiteBiscuitsMd17PE(c,x,y,w,n=4,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w/2,w,w,10); c.fill(); c.stroke();
  for(let i=0;i<n;i++) biscuitMd17PE(c,(i%2-.5)*w*.44,(Math.floor(i/2)-.5)*w*.44,w*.19);
  c.restore(); }
/* CHLOÉ, la biscuitière : toque blanche, tablier, gros gants ; elle tient la plaque devant elle (à gauche) */
function chloeMd17PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-210,36,210,8); c.roundRect(4,-210,36,210,8); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-54,-430,108,240,26); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=3; c.stroke();
  c.fillStyle='#e64980'; c.beginPath(); c.roundRect(-44,-370,88,220,12); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-110,-330); c.moveTo(40,-400); c.lineTo(-20,-320); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.ellipse(-118,-326,26,20,0,0,7); c.ellipse(-30,-318,26,20,0,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#d9480f'; c.beginPath(); c.arc(0,-500,44,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-570,80,52,6); c.fill(); c.stroke();
  for(const dx of [-26,0,26]){ c.beginPath(); c.arc(dx,-575,22,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La biscuiterie : carrelage, four, plan de travail */
function biscuiterieMd17PE(c,T=0){ c.fillStyle='#fff4e6'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='rgba(0,0,0,.07)'; c.lineWidth=2; for(let k=0;k<14;k++){ c.beginPath(); c.moveTo(-120+k*100,-60); c.lineTo(-120+k*100,520); c.stroke(); c.beginPath(); c.moveTo(-120,-60+k*60); c.lineTo(1180,-60+k*60); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(980,150,240,400); c.fillStyle='#212529'; c.fillRect(1000,230,200,180);
  const l=.7+.3*Math.sin(T*5); c.fillStyle=`rgba(255,146,43,${l})`; c.fillRect(1015,245,170,150);
  c.fillStyle='#c08550'; c.fillRect(-120,520,1300,40); c.fillStyle='#a9713a'; c.fillRect(-120,560,1300,200); }
/* Une flèche de légende */
function flecheMd17PE(c,x0,y0,x1,y1,coul,u=1){ if(u<=0) return; const xe=x0+(x1-x0)*u, ye=y0+(y1-y0)*u; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(xe,ye); c.stroke(); if(u>=1){ const a=Math.atan2(y1-y0,x1-x0); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1-22*Math.cos(a-.4),y1-22*Math.sin(a-.4)); c.lineTo(x1-22*Math.cos(a+.4),y1-22*Math.sin(a+.4)); c.closePath(); c.fill(); } }

FILMS['facteur-produit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.18,'01-facteurs':11.16,'02-multiple':7.28,'03-terme':8.09,'04-question':15.685,'04b-reponse':9.225,
    '05-question':15.71,'05b-reponse':9.65,'06-appris':9.41,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-facteurs':1.2,'02-multiple':1.2,'03-terme':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,fa,mu,te,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:58px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tChloe0=m0('Chloé'), tBisc0=m0('biscuitière'), tPlaques0=m0('plaques'), tCinq0=m0('Cinq'), tSix0=m0('six');
  const m1=(w,k=1)=>mot('01-facteurs',w,k), tCinq1=m1('Cinq'), tFois1=m1('fois'), tSix1=m1('six'), t30a=m1('trente'), tFacteurs1=m1('facteurs'), tMult1=m1('multiplie'), tProduit1=m1('produit'), tResultat1=m1('résultat');
  const m2=(w,k=1)=>mot('02-multiple',w,k), t30b=m2('Trente'), tTable2=m2('table'), tMult2=m2('multiple'), tSix2b=m2('six',2), tCinq2=m2('cinq');
  const m3=(w,k=1)=>mot('03-terme',w,k), tTerme3=m3('terme'), tSomme3=m3('somme'), tAdd3=m3("l'addition"), tMult3=m3('multiplication'), tFacteur3=m3('facteur'), tProduit3=m3('produit');
  const mq1=(w,k=1)=>mot('04-question',w,k), tQuatreQ=mq1('Quatre'), tFoisQ=mq1('fois'), tNeufQ=mq1('neuf'), t36Q=mq1('trente-six'), t36Q2=mq1('trente-six',2), tAppelle=mq1("s'appelle");
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), t36R=mr1('Trente-six'), tProduitR=mr1('produit'), tQuatreR=mr1('Quatre'), tFacteursR=mr1('facteurs');
  const mq2=(w,k=1)=>mot('05-question',w,k), tBoitesQ=mq2('boîtes'), tQuatreQ2=mq2('quatre'), tMultQ=mq2('multiple'), tQuatreQ3=mq2('quatre',2);
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tQuatreR2=mr2('Quatre'), tFoisR2=mr2('fois'), tSeptR=mr2('sept'), t28=mr2('vingt-huit'), tSeptR2=mr2('sept',2), tPleines=mr2('pleines'), t30R=mr2('trente'), t18R=mr2('dix-huit'), tReste=mr2('reste'), tDeuxR=mr2('deux');
  const mA=(w,k=1)=>mot('06-appris',w,k), tFacteursA=mA('facteurs'), tProduitA=mA('produit'), tMultA=mA('multiple');
  const finTitre=tChloe0-.08;
  const BL='#74c0fc', VE='#8ce99a';

  function lecon(c,T){
    if(T<mu){ /* 5 × 6 = 30 : facteurs, produit */
      const toks=['5','×','6','=','30'], X=centresMd17PE(c,528,toks,124);
      plaqueMd17PE(c,402,470,6,5,40);
      formuleMd17PE(c,T,528,190,toks,[tCinq1,tFois1,tSix1,t30a,t30a],124,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tFacteurs1){ const xm=(X[0]+X[2])/2, u=entreE(T,tFacteurs1,tFacteurs1+.5);
        c.fillStyle='rgba(116,192,252,.22)'; for(const k of [0,2]){ c.beginPath(); c.arc(X[k],190,78,0,7); c.fill(); }
        etiquetteME(c,'facteurs',xm-40,380,58,{z:zoom(T,tFacteurs1,.45),coul:'#1864ab',lueur:T<tProduit1?1:0}); flecheMd17PE(c,xm-110,340,X[0],270,BL,u); flecheMd17PE(c,xm+30,340,X[2],270,BL,u); }
      if(T>=tProduit1){ c.fillStyle='rgba(140,233,154,.22)'; c.beginPath(); c.arc(X[4],190,92,0,7); c.fill();
        etiquetteME(c,'produit',X[4]+40,380,58,{z:zoom(T,tProduit1,.45),coul:'#2b8a3e',lueur:1}); flecheMd17PE(c,X[4]+20,340,X[4],285,VE,entreE(T,tProduit1,tProduit1+.5)); }
      return; }
    if(T<te){ /* 30 = 5 × 6 : un multiple de 6, et de 5 */
      formuleMd17PE(c,T,528,150,['30','=','5','×','6'],[t30b,t30b,t30b,t30b,t30b],110,[CRAIE.ok,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      if(T>=tTable2&&T<tMult2) etiquetteME(c,'dans la table de 6',528,330,58,{z:zoom(T,tTable2,.45),coul:'#e67700'});
      if(T>=tMult2) ecrire(c,T>=tSix2b?'30 est un multiple de 6':'30 est un multiple',528,340,72*zoom(T,tMult2,.4),VE);
      if(T>=tCinq2) ecrire(c,'et de 5',528,490,72*zoom(T,tCinq2,.4),VE);
      return; }
    /* addition : terme, somme ; multiplication : facteur, produit */
    const panneau=(x,coulT,titre,tT,mots)=>{ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x-235,140,470,470,26); c.fill();
      if(T>=tT) ecrire(c,titre,x,215,64*zoom(T,tT,.4),coulT);
      mots.forEach(([t,s],k)=>{ if(T>=t) ecrire(c,s,x,370+k*130,70*zoom(T,t,.4),CRAIE.blanc); }); };
    if(T>=tTerme3) panneau(270,'#ffa94d','addition',tAdd3,[[tTerme3,'terme'],[tSomme3,'somme']]);
    if(T>=tMult3) panneau(790,BL,'multiplication',tMult3,[[tFacteur3,'facteur'],[tProduit3,'produit']]);
  }

  /* Q1 : une plaque de 4 rangées de 9 ; 4 × 9 = 36 */
  function question1(c,T){ const enR=T>=r1, toks=['4','×','9','=','36'], X=centresMd17PE(c,235,toks,80,26);
    plaqueMd17PE(c,30,60,9,4,48,{opts:(i,j)=>enR||T>=tQuatreQ+j*.12});
    formuleMd17PE(c,T,235,370,toks,enR?[0,0,0,0,0]:[tQuatreQ,tFoisQ,tNeufQ,t36Q,t36Q],80,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,enR?CRAIE.ok:CRAIE.blanc],26);
    if(!enR){ if(T>=t36Q2) cercle(c,X[4],370,70,CRAIE.jaune,entreE(T,t36Q2,t36Q2+.4)); if(T>=tAppelle) ecrire(c,'?',X[4],500,110*(.92+.08*Math.sin(T*4))*zoom(T,tAppelle,.5),CRAIE.jaune); return; }
    c.fillStyle='rgba(140,233,154,.22)'; c.beginPath(); c.arc(X[4],370,68,0,7); c.fill(); cercle(c,X[4],370,70,CRAIE.ok,1);
    if(T>=tProduitR){ etiquetteME(c,'le produit',360,640,54,{z:zoom(T,tProduitR,.45),coul:'#2b8a3e',lueur:1}); flecheMd17PE(c,X[4],600,X[4],450,VE,entreE(T,tProduitR,tProduitR+.5)); }
    if(T>=tFacteursR){ const xm=(X[0]+X[2])/2, u=entreE(T,tFacteursR,tFacteursR+.5); etiquetteME(c,'facteurs',xm,520,54,{z:zoom(T,tFacteursR,.45),coul:'#1864ab'});
      flecheMd17PE(c,xm-60,480,X[0],420,BL,u); flecheMd17PE(c,xm+60,480,X[2],420,BL,u); }
  }
  /* Q2 : des boîtes de 4 ; réponse : 7 boîtes pleines */
  const B7=[[70,135],[190,135],[310,135],[430,135],[130,255],[250,255],[370,255]];
  function question2(c,T){ const enR=T>=r2;
    if(!enR){ [[100,250],[257,250],[414,250]].forEach(([x,y],k)=>{ const t=tBoitesQ+k*.2; if(T>=t) boiteBiscuitsMd17PE(c,x,y,140,4,{z:zoom(T,t,.4)}); });
      if(T>=tQuatreQ2) etiquetteME(c,'4 biscuits',257,420,58,{z:zoom(T,tQuatreQ2,.45),coul:'#a61e4d'});
      if(T>=tMultQ) etiquetteME(c,T>=tQuatreQ3?`un multiple de 4${NBSP}?`:'un multiple',257,550,52,{z:zoom(T,tMultQ,.45),coul:'#c2255c',lueur:1});
      return; }
    B7.forEach(([x,y],k)=>{ const t=tSeptR2+k*.08; if(T>=t) boiteBiscuitsMd17PE(c,x,y,104,4,{z:zoom(T,t,.4)}); });
    if(T>=tQuatreR2) formuleMd17PE(c,T,257,385,['4','×','7','=','28'],[tQuatreR2,tFoisR2,tSeptR,t28,t28],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tPleines&&T<t30R) etiquetteME(c,'7 boîtes pleines',257,500,54,{z:zoom(T,tPleines,.45),coul:'#2b8a3e',lueur:1});
    if(T>=t30R) etiquetteME(c,T>=tDeuxR?`30${NBSP}: il reste 2`:'30',257,500,52,{z:zoom(T,t30R,.45),coul:'#c92a2a'});
    if(T>=t18R) etiquetteME(c,T>=tDeuxR?`18${NBSP}: il reste 2`:'18',257,610,52,{z:zoom(T,t18R,.45),coul:'#c92a2a'});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tFacteursA){ ecrire(c,`facteurs${NBSP}:`,0,175,60*zoom(T,tFacteursA,.4),BL,'left'); ecrire(c,`les nombres qu'on multiplie`,60,250,62,CRAIE.blanc,'left'); }
      if(T>=tProduitA) ecrire(c,`produit${NBSP}: le résultat`,0,380,60*zoom(T,tProduitA,.4),VE,'left');
      if(T>=tMultA){ ecrire(c,`multiple de 4${NBSP}:`,0,505,60*zoom(T,tMultA,.4),CRAIE.jaune,'left'); ecrire(c,'dans la table de 4',60,580,62,CRAIE.blanc,'left'); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=fa){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : la biscuiterie, Chloé sort la plaque (5 rangées de 6) */
    biscuiterieMd17PE(c,T);
    chloeMd17PE(c,820,700,.95);
    if(T>=tPlaques0) plaqueMd17PE(c,120,300,6,5,62,{opts:(i,j)=>T>=tPlaques0+j*.15,lueur:T>=tCinq0&&T<tSix0+.8?.6:0});
    if(T>=tChloe0&&T<tCinq0) etiquetteME(c,'Chloé',300,90,62,{z:zoom(T,tChloe0,.45),coul:'#1c7ed6'});
    if(T>=tBisc0&&T<tCinq0) etiquetteME(c,'biscuitière',580,190,56,{z:zoom(T,tBisc0,.45),coul:'#e67700'});
    if(T>=tCinq0) etiquetteME(c,T>=tSix0?'5 rangées de 6 biscuits':'5 rangées',360,200,56,{z:zoom(T,tCinq0,.45),coul:'#1864ab'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Comment'); const phrase1=[qa(`Comment s'appelle`),phraseE(`36${NBSP}?`,[t36Q2])]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb('Quel nombre est'),phraseE(`un multiple de 4${NBSP}?`,[tMultQ-.15,tMultQ,tMultQ+.3,tQuatreQ3])]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un facteur',tqa('A'),tqa('facteur')],['le produit',tqa('B'),tqa('produit')],['un terme',tqa('C'),tqa('terme')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('36 : le produit'.replace(' :',NBSP+':'),[t36R,tProduitR,tProduitR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['28',tqb('A'),tqb('vingt-huit')],['30',tqb('B'),tqb('trente')],['18',tqb('C'),tqb('dix-huit')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('4 × 7 = 28',[tQuatreR2,tFoisR2,tSeptR,t28,t28])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tProduit1+.8,'Facteurs<br>et produit');
  return { clips,FIN,titre:'Les biscuits de la biscuitière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,fa,mu,te,q1,r1,q2,r2,ap,f],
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
