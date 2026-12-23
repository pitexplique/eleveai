/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 57 : « La danse de la chorégraphe » (notion « Les motifs », micro gs_motif_meme_regle), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 57). Voix : manim/voix/margo-gs-motif-meme-regle-paysage.json.
   Tout le film en PLEIN ÉCRAN. Ilona est chorégraphe : sa salle de danse, le grand miroir, la barre, un collier pendu au mur.
   Les GESTES sont de petits dessins de Ti Margo, toujours les mêmes (dans la scène ET dans la carte) :
     saute = en l'air au-dessus du trait de sol, traits de mouvement, ombre ; tourne = une flèche orange qui fait le tour de lui ;
     lève les bras = les deux bras tout droits en l'air ; se baisse = accroupi, mains sur les genoux, flèche orange vers le bas.
   01-02 : un grand tableau de liège ; le collier rouge, bleue, bleue (deux fois) épinglé en haut ; sous chaque perle, SON geste, sur une carte blanche épinglée.
   Q1 (Ti Margo à gauche, debout sur le parquet) : collier jaune, jaune, verte (deux fois) ; cartes A grise saute, tourne, tourne ; B rose saute, tourne ;
       C orange saute, saute, tourne (toujours deux fois le motif) → C. À la réponse, Ti Margo danse vraiment saute, saute, tourne.
   Q2 : Ti Margo danse lève les bras, se baisse, se baisse (deux fois) ; les cartes de sa danse s'épinglent au mot ; trois colliers sur trois coussins posés
       sur des étagères : A jaune rouge, bleue, bleue ; B vert rouge, bleue ; C violet rouge, rouge, bleue → A. Puis Ilona et Ti Margo dansent.
   Une couleur ET une forme par sorte de perle (comme au film 53) : rouge ronde, bleue olive, jaune étoile, verte cube.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans les dessins.
   ============================================================ */
FILMS['motif-meme-regle']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.975,'01-traduire':19.91,'02-meme':9.71,'03-question':21.5,'03b-reponse':20.005,'04-question':25.955,'04b-reponse':18.315,'05-appris':10.375,'06-fin':3.14};
  /* ---------- les places (lues par les décors : déclarées avant le kit) ---------- */
  const SOL=840, SOLQ=930;                                   /* le bas du mur : salle (accroche, fin), questions */
  const XS=[585,693,801,949,1057,1165];                      /* les six colonnes des questions */
  const X1=[330,560,790,1130,1360,1590], Y1P=290, Y1C=700;   /* 01-02 : perles, cartes */
  const BQ=[460,24,800,SOLQ-70];                             /* le tableau de liège des questions : x, y, w, h */
  const YQ1=[120,338,563,788], HQ1=170;                      /* Q1 : le collier, puis les cartes A, B, C */
  const YQ2=[118,335,570,805], HQ2=170, ETQ=[420,655,890];   /* Q2 : la danse, puis les coussins A, B, C ; le dessus des étagères */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-traduire':1.4,'02-meme':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':3.2,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tIlo=m0('Ilona'), tIlo2=m0('Ilona',2), tChor=m0('chorégraphe'), tInv=m0('invente'), tDanses=m0('danses'), tRegd0=m0('regarde'), tCol0=m0('collier'), tAuj=m0("Aujourd'hui"), tDanse0=m0('danse',2), tCol0b=m0('collier',2);
  const m1=m('01-traduire'), P1=[m1('rouge'),m1('bleue'),m1('bleue',2),m1('rouge',2),m1('bleue',3),m1('bleue',4)], tPour1=m1('Pour'), tLaR=m1('rouge',3), tSaute1=m1('saute'), tLaB=m1('bleue',5), tTourne1=m1('tourne'), tAlors=m1('Alors'),
    G1=[m1('saute',2),m1('tourne',2),m1('tourne',3),m1('saute',3),m1('tourne',4),m1('tourne',5)];
  const m2=m('02-meme'), tPerles2=m2('perles'), tGestes2=m2('gestes'), tRegle2=m2('règle'), tUn2=m2('Un'), tDeux2=m2('deux'), tPar2=m2('pareils'), tRec2=m2('recommence');
  const mq=m('03-question'), W1=[mq('jaune'),mq('jaune',2),mq('verte'),mq('jaune',3),mq('jaune',4),mq('verte',2)], tQuel1=mq('Quelle'), tEss=mq('essayer'), cq1=[mq('grise'),mq('rose'),mq('orange')];
  const mr=m('03b-reponse'), JR=[mr('jaune'),mr('jaune',2),mr('verte')], S3=[mr('saute'),mr('saute',2),mr('tourne')], tPareils=mr('pareils'), tAutre=mr('autre'), tRegleR=mr('règle'),
    tGrise=mr('grise'), tSautG=mr('saut'), tTours=mr('tours'), tRoseR=mr('rose'), tSautR=mr('saut',2), tTourR=mr('tour'), tManque=mr('manque');
  const mq2=m('04-question'), tRegd2=mq2('regarde'), G2=[mq2('lève'),mq2('baisse'),mq2('baisse',2),mq2('lève',2),mq2('baisse',3),mq2('baisse',4)], tQuel2=mq2('Quel'), tCol2=mq2('collier'), cq2=[mq2('jaune'),mq2('vert'),mq2('violet')];
  const ms=m('04b-reponse'), tLeveR=ms('lève'), tRougeR=ms('rouge'), B4=[ms('baisse'),ms('baisse',2)], BL4=[ms('bleue'),ms('bleue',2)], tRegle4=ms('règle'), tVert4=ms('vert'), tBleue3=ms('bleue',3), tViolet4=ms('violet'), tRouges=ms('rouges'), tAllez=ms('Allez');
  const mA=m('05-appris'), tPerA=mA('perles'), tGesA=mA('gestes'), tJouA=mA('jouets'), tRegA=mA('règle'), tChA=mA('changent'), tResA=mA('reste');
  const finTitre=tIlo-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, tFinQ=tAllez-.3;
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const zl=(T,t,d=.35)=>T<t?0:zoom(T,t,d);

  /* ---------- les perles : une couleur et une forme par sorte ; (x, y) = le centre ---------- */
  const PERLE={rouge:['#f03e3e','#8f1111','ronde'],verte:['#40c057','#1b6e2d','cube'],bleue:['#3b8ef0','#0b4a8f','olive'],jaune:['#ffd43b','#a86f00','etoile']};
  const RP=62, BORD={ronde:1,olive:1.12,cube:.86,etoile:.74};
  function contourMR(c,forme,R){ c.beginPath();
    if(forme==='ronde') c.arc(0,0,R,0,2*PI); else if(forme==='olive') c.ellipse(0,0,R*1.12,R*.8,0,0,2*PI); else if(forme==='cube') c.roundRect(-R*.86,-R*.86,R*1.72,R*1.72,R*.24);
    else { for(let k=0;k<10;k++){ const a=-PI/2+k*PI/5, r=k%2?R*.52:R*1.1; k?c.lineTo(Math.cos(a)*r,Math.sin(a)*r+R*.08):c.moveTo(Math.cos(a)*r,Math.sin(a)*r+R*.08); } c.closePath(); } }
  function perleMR(c,k,x,y,{s=1,a=0,l=0,pale=0,alpha=1,ombre=true,trous=true}={}){ if(alpha<=0) return; const [f,b,forme]=PERLE[k], R=RP*s; c.save(); c.translate(x,y); c.globalAlpha*=alpha;
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=44; c.strokeStyle='#ffd43b'; c.lineWidth=20*s; c.lineJoin='round'; c.rotate(a); contourMR(c,forme,R*1.12); c.stroke(); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha*=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.85)'; c.lineWidth=18*s; c.lineJoin='round'; c.rotate(a); contourMR(c,forme,R*1.12); c.stroke(); c.restore(); }
    c.rotate(a); c.lineJoin='round';
    if(ombre){ c.save(); c.translate(6*s,9*s); c.fillStyle='rgba(50,35,20,.25)'; contourMR(c,forme,R); c.fill(); c.restore(); }
    c.fillStyle=f; contourMR(c,forme,R); c.fill();
    c.fillStyle='rgba(255,255,255,.55)';
    if(forme==='ronde'){ c.beginPath(); c.ellipse(-R*.36,-R*.38,R*.3,R*.18,-.7,0,2*PI); c.fill(); }
    else if(forme==='olive'){ c.beginPath(); c.ellipse(-R*.4,-R*.36,R*.34,R*.13,-.25,0,2*PI); c.fill(); }
    else if(forme==='cube'){ c.fillStyle='rgba(255,255,255,.32)'; c.beginPath(); c.roundRect(-R*.86,-R*.86,R*1.72,R*.5,[R*.24,R*.24,0,0]); c.fill(); c.strokeStyle='rgba(27,110,45,.55)'; c.lineWidth=4*s; c.beginPath(); c.roundRect(-R*.5,-R*.5,R,R,R*.12); c.stroke(); }
    else { c.beginPath(); c.ellipse(-R*.16,-R*.3,R*.16,R*.1,-.6,0,2*PI); c.fill(); }
    c.strokeStyle=b; c.lineWidth=6*s; contourMR(c,forme,R); c.stroke();
    if(trous){ const e=R*BORD[forme]; c.fillStyle=b; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*(e-5*s),forme==='etoile'?R*.08:0,4.5*s,8*s,0,0,2*PI); c.fill(); } }
    c.restore(); }
  /* le fil tendu, de x0 à x1, épinglé aux deux bouts (punaises rouges) */
  function punaiseMR(c,x,y,r=11){ c.save(); c.fillStyle='rgba(40,20,10,.3)'; c.beginPath(); c.arc(x+3,y+4,r,0,7); c.fill(); c.fillStyle='#e03131'; c.strokeStyle='#7a1010'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.3,0,7); c.fill(); c.restore(); }
  function filMR(c,x0,x1,y,{pin=11}={}){ c.save(); c.lineCap='round'; for(const [k,w] of [['#3b2a1e',10],['#9a7452',4]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); } c.restore(); punaiseMR(c,x0,y,pin); punaiseMR(c,x1,y,pin); }
  /* une lumière dorée autour d'un morceau */
  function cadreMR(c,x0,y0,x1,y1,l,r=34){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=28; for(const [k,w] of [['#e8590c',15],['#ffe34d',8]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,r); c.stroke(); c.shadowBlur=0; } c.restore(); }

  /* ---------- LES GESTES : un petit Ti Margo dessiné ; (x, y) = le milieu du trait de sol ; s = 1 → environ 235 de haut ---------- */
  const VE='#86c540', VEF='#2f6b1f';
  const POSES={
    debout:{dy:0,hanche:[12,-50],genou:[15,-25],pied:[17,0],corps:[-82,30,38],epaule:-106,coude:[38,-86],main:[42,-62],tete:-136},
    saute:{dy:-44,hanche:[12,-50],genou:[30,-36],pied:[18,-14],corps:[-82,30,38],epaule:-106,coude:[46,-124],main:[56,-150],tete:-136},
    tourne:{dy:0,hanche:[12,-50],genou:[15,-25],pied:[17,0],corps:[-82,30,38],epaule:-106,coude:[46,-100],main:[62,-94],tete:-136},
    leve:{dy:0,hanche:[12,-50],genou:[15,-25],pied:[17,0],corps:[-82,30,38],epaule:-106,coude:[32,-144],main:[36,-184],tete:-136},
    baisse:{dy:0,hanche:[14,-28],genou:[40,-34],pied:[22,0],corps:[-58,31,31],epaule:-80,coude:[46,-58],main:[40,-36],tete:-108}};
  function membreMR(c,pts,w){ c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,ww] of [[VEF,w+6],[VE,w]]){ c.strokeStyle=k; c.lineWidth=ww; c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); } c.restore(); }
  function flecheOrMR(c,x0,y0,x1,y1){ /* une petite tête de flèche orange en (x1, y1), venant de (x0, y0) */ const a=Math.atan2(y1-y0,x1-x0); c.save(); c.translate(x1,y1); c.rotate(a); c.fillStyle='#ff922b'; c.strokeStyle='#a84300'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(14,0); c.lineTo(-12,-14); c.lineTo(-6,0); c.lineTo(-12,14); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function margoPicMR(c,g,x,y,s=1){ const P=POSES[g], dy=P.dy; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* le sol (et, pour le saut, l'ombre et les traits de mouvement) */
    if(g==='saute'){ c.fillStyle='rgba(60,40,20,.28)'; c.beginPath(); c.ellipse(0,-1,30,6,0,0,7); c.fill(); }
    c.strokeStyle='#7a5a3a'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,2); c.lineTo(60,2); c.stroke();
    if(g==='saute'){ c.strokeStyle='#6c757d'; c.lineWidth=5; for(const u of [-20,0,20]){ c.beginPath(); c.moveTo(u,-48); c.lineTo(u,-16); c.stroke(); } }
    c.translate(0,dy);
    const [hx,hy]=P.hanche, [kx,ky]=P.genou, [px,py]=P.pied, [cy,rx,ry]=P.corps, ey=P.epaule, ht=P.tete;
    /* la queue, derrière : elle part du bas du dos et s'enroule */
    const qy=hy+2; c.save(); for(const [k,w] of [[VEF,17],[VE,11]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(8,qy); c.quadraticCurveTo(58,qy-6,62,qy+24); c.arc(49,qy+24,13,0,PI*1.55,false); c.stroke(); } c.restore();
    /* la flèche du tour, derrière (la moitié du haut) */
    if(g==='tourne'){ c.save(); c.globalAlpha=.9; for(const [k,w] of [['#a84300',15],['#ff922b',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.ellipse(0,-80,62,18,0,PI*1.02,PI*1.98); c.stroke(); } c.restore(); }
    /* les jambes, les pieds */
    for(const sg of [-1,1]){ membreMR(c,[[sg*hx,hy],[sg*kx,ky],[sg*px,py]],12); c.fillStyle=VE; c.strokeStyle=VEF; c.lineWidth=3; c.beginPath(); c.ellipse(sg*(px+3),py-2,12,6,0,0,7); c.fill(); c.stroke(); }
    /* le corps, le ventre jaune, les bretelles bleues du sac */
    c.fillStyle=VE; c.strokeStyle=VEF; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,cy,rx,ry,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe66d'; c.beginPath(); c.ellipse(0,cy+4,rx*.56,ry*.78,0,0,7); c.fill(); c.strokeStyle='rgba(168,111,0,.5)'; c.lineWidth=2; for(const v of [-.3,0,.3]){ c.beginPath(); c.moveTo(-rx*.4,cy+4+v*ry); c.lineTo(rx*.4,cy+4+v*ry); c.stroke(); }
    c.strokeStyle='#1d5fa8'; c.lineWidth=6; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*rx*.72,ey+4); c.lineTo(sg*rx*.95,cy+ry*.5); c.stroke(); }
    /* les bras, les mains */
    for(const sg of [-1,1]){ const [ex,eyy]=P.coude, [mx,my]=P.main; membreMR(c,[[sg*(rx-6),ey],[sg*ex,eyy],[sg*mx,my]],10); c.fillStyle=VE; c.strokeStyle=VEF; c.lineWidth=3; c.beginPath(); c.arc(sg*mx,my,8,0,7); c.fill(); c.stroke(); }
    /* la tête : les gros yeux en haut, la grande bouche */
    c.fillStyle=VE; c.strokeStyle=VEF; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,ht,37,27,0,0,7); c.fill(); c.stroke();
    for(const sg of [-1,1]){ c.fillStyle=VE; c.beginPath(); c.arc(sg*17,ht-22,15,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*17,ht-21,10.5,0,7); c.fill(); c.fillStyle='#1f5fa0'; c.beginPath(); c.arc(sg*15.5,ht-20,6,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(sg*15.5,ht-20,3.4,0,7); c.fill(); }
    c.fillStyle='#5a1414'; c.beginPath(); c.moveTo(-22,ht+2); c.quadraticCurveTo(0,ht+30,22,ht+2); c.quadraticCurveTo(0,ht+9,-22,ht+2); c.closePath(); c.fill(); c.fillStyle='#f07a7a'; c.beginPath(); c.ellipse(0,ht+14,9,4.5,0,0,7); c.fill();
    /* la flèche du tour, devant (la moitié du bas), et sa pointe */
    if(g==='tourne'){ for(const [k,w] of [['#a84300',15],['#ff922b',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.ellipse(0,-80,62,18,0,PI*.97,PI*.12,true); c.stroke(); }
      const a=PI*.12, x1=62*Math.cos(a), y1=-80+18*Math.sin(a); flecheOrMR(c,x1-12,y1+9,x1+2,y1-5); }
    /* se baisser : une flèche orange vers le bas, au-dessus de la tête */
    if(g==='baisse'){ for(const [k,w] of [['#a84300',15],['#ff922b',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(0,-202); c.lineTo(0,-170); c.stroke(); } flecheOrMR(c,0,-190,0,-160); }
    c.restore(); }
  /* une case blanche (ou teintée) qui porte un geste ; l = lumière dorée, pale = « pas la même règle » */
  function caseMR(c,g,x,y,w,h,{s=.6,fond='#fff',l=0,pale=0,bord='rgba(0,0,0,.18)',pin=false,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-w/2-9,-h/2-9,w+18,h+18,18); c.fill(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=26; c.strokeStyle='rgba(116,143,252,.9)'; c.lineWidth=12; c.beginPath(); c.roundRect(-w/2-6,-h/2-6,w+12,h+12,16); c.stroke(); c.restore(); }
    c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill(); c.stroke();
    margoPicMR(c,g,0,h/2-12*s/.6,s); if(pin) punaiseMR(c,0,-h/2+4,9); c.restore(); }

  /* ---------- la salle de danse (accroche, danse finale, fin) ---------- */
  const murSalle=(c,bas)=>{ const g=c.createLinearGradient(0,0,0,bas); g.addColorStop(0,'#f3ecfb'); g.addColorStop(1,'#e7dcf3'); c.fillStyle=g; c.fillRect(0,0,1920,bas);
    const h=c.createLinearGradient(0,bas,0,1080); h.addColorStop(0,'#c98d55'); h.addColorStop(1,'#e2ac72'); c.fillStyle=h; c.fillRect(0,bas,1920,1080-bas);
    c.strokeStyle='rgba(110,65,25,.3)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*130,bas); c.lineTo(960+k*240,1080); c.stroke(); }
    c.fillStyle='#fffaf0'; c.fillRect(0,bas-22,1920,22); c.fillStyle='rgba(120,80,40,.35)'; c.fillRect(0,bas-24,1920,4); };
  const SALLE=decorGF(c=>{ murSalle(c,SOL);
    /* le grand miroir, la barre devant */ const mx=800, my=110, mw=1040, mh=SOL-150; c.fillStyle='#b9a6cf'; c.beginPath(); c.roundRect(mx-14,my-14,mw+28,mh+28,10); c.fill();
    const v=c.createLinearGradient(mx,my,mx+mw,my+mh); v.addColorStop(0,'#eaf6ff'); v.addColorStop(1,'#bfdcf2'); c.fillStyle=v; c.fillRect(mx,my,mw,mh);
    c.save(); c.beginPath(); c.rect(mx,my,mw,mh); c.clip(); c.fillStyle='rgba(255,255,255,.55)'; for(const [d,w] of [[60,70],[170,26],[560,90],[690,30]]){ c.beginPath(); c.moveTo(mx+d,my+mh); c.lineTo(mx+d+w,my+mh); c.lineTo(mx+d+w+260,my); c.lineTo(mx+d+260,my); c.closePath(); c.fill(); } c.restore();
    c.strokeStyle='#b9a6cf'; c.lineWidth=8; for(const u of [1/3,2/3]){ c.beginPath(); c.moveTo(mx+mw*u,my); c.lineTo(mx+mw*u,my+mh); c.stroke(); }
    c.lineCap='round'; for(const [k,w] of [['#6b3f1a',26],['#c8915a',16]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(mx-40,560); c.lineTo(mx+mw+40,560); c.stroke(); }
    for(const x of [mx+40,mx+mw/2,mx+mw-40]){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x-9,560,18,60,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-22,612,44,14,4); c.fill(); c.stroke(); }
    /* une plante dans son pot, posée au sol à gauche */ c.fillStyle='#e8590c'; c.strokeStyle='#8f3300'; c.lineWidth=5; c.beginPath(); c.moveTo(48,SOL+60); c.lineTo(168,SOL+60); c.lineTo(156,SOL+150); c.lineTo(60,SOL+150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; for(const [u,v,a] of [[-30,-70,-.5],[0,-100,0],[30,-70,.5],[-10,-40,-.9],[20,-40,.9]]){ c.save(); c.translate(108+u,SOL+60+v); c.rotate(a); c.beginPath(); c.ellipse(0,0,18,48,0,0,7); c.fill(); c.stroke(); c.restore(); } },true);
  /* le collier pendu au mur entre deux clous */
  const KL=['rouge','bleue','bleue','rouge','bleue','bleue'];
  function pendMR(c,x0,x1,y,creux,ks,s,l=0){ const p=u=>[mel(x0,x1,u),y+creux*4*u*(1-u)]; c.save(); c.strokeStyle='#3b2a1e'; c.lineWidth=5; c.beginPath(); for(let i=0;i<=30;i++) i?c.lineTo(...p(i/30)):c.moveTo(...p(0)); c.stroke();
    for(const x of [x0,x1]){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); c.stroke(); } c.restore();
    ks.forEach((k,i)=>{ const u=(i+1)/(ks.length+1), [x,yy]=p(u), a=Math.atan2(creux*4*(1-2*u),x1-x0); perleMR(c,k,x,yy,{s,a,l,ombre:false,trous:false}); }); }

  /* ---------- Ilona, la chorégraphe : (x, y) = ses pieds ; dy = le saut ; ag, ad = les bras (0 = le long du corps, PI = tout droit en l'air) ;
     tour = l'angle du tour sur elle-même (de dos quand cos < 0) ; jambe = le genou droit levé ---------- */
  const PEAU='#c98a5e', PEAUF='#7a4a28', HAUT='#e64980', HAUTF='#9c1c4e';
  function ilonaMR(c,T,{x,y,s,dy=0,ag=.22,ad=.22,tour=0,l=0,parle=false,jambe=0,salut=0}){ const co=Math.cos(tour), dos=co<0, kx=.45+.55*Math.abs(co);
    c.save(); c.fillStyle='rgba(60,30,60,.22)'; c.beginPath(); c.ellipse(x,y+4,95*s*(1+dy/900),15*s,0,0,7); c.fill(); c.restore();
    c.save(); c.translate(x,y+dy); c.scale(s*kx,s); c.lineJoin='round'; c.lineCap='round'; const hoche=2.5*Math.sin(T*1.6);
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(0,-240,40,0,-240,300); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(-320,-560,640,640); c.restore(); }
    /* les jambes (collant noir), les chaussons roses ; jambe : le genou droit monte */
    const jambeMR=(sg,lev)=>{ const hp=[sg*18,-196], kn=[sg*(20+44*lev),-108-60*lev], ft=[sg*(22+6*lev),-14-80*lev]; for(const [k,w] of [['#141618',40],['#343a40',32]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...hp); c.lineTo(...kn); c.lineTo(...ft); c.stroke(); }
      c.fillStyle='#ffc9de'; c.strokeStyle='#c2255c'; c.lineWidth=4; c.beginPath(); c.ellipse(ft[0]+sg*6,ft[1]+2,24,12,0,0,7); c.fill(); c.stroke(); };
    jambeMR(-1,0); jambeMR(1,jambe);
    /* le justaucorps rose foncé, une petite jupe */
    c.fillStyle=HAUT; c.strokeStyle=HAUTF; c.lineWidth=5; c.beginPath(); c.moveTo(-22,-322); c.quadraticCurveTo(-46,-320,-48,-296); c.lineTo(-40,-200); c.lineTo(40,-200); c.lineTo(48,-296); c.quadraticCurveTo(46,-320,22,-322); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffa8cf'; c.strokeStyle=HAUTF; c.lineWidth=4; c.beginPath(); c.moveTo(-42,-214); c.lineTo(42,-214); c.lineTo(64,-160); c.quadraticCurveTo(0,-148,-64,-160); c.closePath(); c.fill(); c.stroke();
    /* les bras : manches cernées, mains */
    const bras=(sg,a)=>{ const ex=sg*40, ey=-312, L1=78, L2=74, a2=a+.18*(a<1.4?1:-1), cx=ex+sg*Math.sin(a)*L1, cy=ey+Math.cos(a)*L1, hx=cx+sg*Math.sin(a2)*L2, hy=cy+Math.cos(a2)*L2;
      for(const [k,w] of [[HAUTF,30],[HAUT,22]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.lineTo(cx,cy); c.lineTo(hx,hy); c.stroke(); }
      c.fillStyle=PEAU; c.strokeStyle=PEAUF; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,15,0,7); c.fill(); c.stroke(); };
    const sw=salut*Math.sin(T*9)*.25; bras(-1,ag); bras(1,ad+sw);
    /* le cou, la tête */ c.fillStyle=PEAU; c.fillRect(-12,-344,24,26);
    const hy=v=>v+hoche;
    if(dos){ c.fillStyle='#2b1a12'; c.beginPath(); c.arc(0,hy(-384),44,0,7); c.fill(); c.beginPath(); c.arc(0,hy(-440),26,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.ellipse(0,hy(-418),16,6,0,0,7); c.stroke(); }
    else { c.fillStyle=PEAU; c.strokeStyle=PEAUF; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*43,hy(-382),8,11,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,hy(-384),42,0,7); c.fill(); c.stroke();
      /* les cheveux tirés, le chignon, son chouchou jaune */ c.fillStyle='#2b1a12'; c.beginPath(); c.arc(0,hy(-440),26,0,7); c.fill(); c.beginPath(); c.moveTo(-44,hy(-382)); c.quadraticCurveTo(-48,hy(-432),0,hy(-430)); c.quadraticCurveTo(48,hy(-432),44,hy(-382)); c.quadraticCurveTo(24,hy(-410),0,hy(-410)); c.quadraticCurveTo(-24,hy(-410),-44,hy(-382)); c.closePath(); c.fill();
      c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.ellipse(0,hy(-418),16,6,0,0,7); c.stroke();
      c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*16,hy(-384),6.5,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*16+2,hy(-386),2.3,0,7); c.fill(); }
      c.strokeStyle='#2b1a12'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*26,hy(-400)); c.lineTo(g*8,hy(-403)); c.stroke(); }
      c.fillStyle='rgba(255,100,90,.38)'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*27,hy(-366),8,0,7); c.fill(); }
      if(parle){ const o=5+8*Math.abs(Math.sin(T*8)); c.fillStyle='#7a1f1f'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-12,hy(-362)); c.quadraticCurveTo(0,hy(-359),12,hy(-362)); c.quadraticCurveTo(10,hy(-362)+o*1.3,0,hy(-360)+o*1.3); c.quadraticCurveTo(-10,hy(-362)+o*1.3,-12,hy(-362)); c.closePath(); c.fill(); c.stroke(); }
      else { c.strokeStyle='#212529'; c.lineWidth=4.5; c.beginPath(); c.arc(0,hy(-370),14,.3,PI-.3); c.stroke(); } }
    c.restore(); }
  /* la danse d'Ilona : un saut ou un tour au rythme donné */
  const sautIL=(T,t)=>{ const u=entreE(T,t-.28,t+.5); return u>0&&u<1?-90*Math.sin(PI*u):0; };
  const tourIL=(T,t)=>2*PI*douxE(entreE(T,t-.2,t+.65));
  const IX=520, IS=1.5;
  function salle(c,T,{fin=false,danse=false}={}){ SALLE(c); const lc=Math.max(lumGF(T,tCol0-.1,tAuj-.3),lumGF(T,tCol0b-.1,tCol0b+1.2)); pendMR(c,180,720,96,40,KL,.6,lc);
    let o={x:IX,y:1010,s:IS,l:fin?0:lumGF(T,tIlo-.1,tChor+.9)};
    if(fin){ o={...o,salut:passe(T,f+.05,f+.4),ad:mel(.22,2.7,passe(T,f+.05,f+.4))}; }
    else if(danse){ const t0=tFinQ+.3, ts=[t0,t0+.8,t0+2.5,t0+3.3], tt=[t0+1.6,t0+4.1]; let dy=0; for(const t of ts) dy+=sautIL(T,t); let tr=0; for(const t of tt) tr+=tourIL(T,t);
      const v=Math.sin((T-t0)*6.1); o={...o,dy,tour:tr,ag:2.3+.4*v,ad:2.3-.4*v,jambe:dy<-20?.6:0}; }
    else { /* l'accroche : elle parle, invente une danse (un tour, bras en l'air), montre le collier */
      const inv=passe(T,tInv-.1,tInv+.3)*(1-passe(T,tDanses+1.2,tDanses+1.6)), mon=passe(T,tRegd0-.1,tRegd0+.4)*(1-passe(T,tCol0+1.4,tCol0+1.8)), fete=passe(T,tDanse0-.3,tDanse0+.1);
      o={...o,parle:T>=tIlo-.2&&T<tDanses+.6,tour:tourIL(T,tDanses+.2),ag:mel(mel(.22,2.6,Math.max(inv,fete)),2.62,mon),ad:mel(.22,2.6,Math.max(inv,fete)),jambe:inv*.8,dy:sautIL(T,tDanse0+.1)}; }
    ilonaMR(c,T,o); }

  /* ---------- 01 et 02 : le grand tableau de liège ---------- */
  const liege=(c,x,y,w,h)=>{ c.save(); c.shadowColor='rgba(50,25,5,.45)'; c.shadowBlur=22; c.fillStyle='#8a5a33'; c.beginPath(); c.roundRect(x-16,y-16,w+32,h+32,22); c.fill(); c.restore();
    c.fillStyle='#d9a96e'; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.fillStyle='rgba(120,70,30,.22)'; for(let k=0;k<Math.round(w*h/2600);k++){ const u=(k*733)%997/997, v=(k*389)%991/991; c.beginPath(); c.arc(x+8+u*(w-16),y+8+v*(h-16),2+(k%3),0,7); c.fill(); } };
  const PLANCHE=decorGF(c=>{ murSalle(c,1080); liege(c,40,36,1840,1008); },true);
  const R1=RP*1.25, CW1=200, CH1=290;
  function cadres1(c,lp,lc){ for(const g of [0,1]){ const a=X1[g*3], b=X1[g*3+2]; cadreMR(c,a-R1-30,Y1P-R1-34,b+R1+30,Y1P+R1+34,lp[g],44); cadreMR(c,a-CW1/2-18,Y1C-CH1/2-18,b+CW1/2+18,Y1C+CH1/2+18,lc[g],30); } }
  function rangee1(c,T,{lp=()=>0,lc=()=>0,zc=()=>1}){ filMR(c,140,1780,Y1P,{pin:13}); KL.forEach((k,i)=>perleMR(c,k,X1[i],Y1P,{s:1.25,l:lp(i)}));
    KL.forEach((k,i)=>caseMR(c,k==='rouge'?'saute':'tourne',X1[i],Y1C,CW1,CH1,{s:.98,l:lc(i),pin:true,z:zc(i)})); }
  function traduire(c,T){ PLANCHE(c); const g1=lumGF(T,P1[2]+.25,tPour1-.2,.4)*.85, g2=lumGF(T,P1[5]+.25,tPour1-.2,.4)*.85; cadres1(c,[g1,g2],[0,0]);
    rangee1(c,T,{lp:i=>Math.max(lumGF(T,P1[i],P1[i]+.9),KL[i]==='rouge'?lumGF(T,tLaR,tSaute1+1.1):lumGF(T,tLaB,tTourne1+1.1),lumGF(T,G1[i],G1[i]+.9)),
      lc:i=>Math.max(KL[i]==='rouge'?lumGF(T,tSaute1,tSaute1+1.1):lumGF(T,tTourne1,tTourne1+1.1),lumGF(T,G1[i],G1[i]+.9)),
      zc:i=>KL[i]==='rouge'?zl(T,tSaute1-.15):zl(T,tTourne1-.15+[0,0,.1,0,.2,.3][i])}); }
  function meme(c,T){ PLANCHE(c); const lg=lumGF(T,tRegle2-.1,1e9,.4)*.85; cadres1(c,[lg,lg],[lg,lg]);
    const col=i=>Math.max(i%3===0?lumGF(T,tUn2,tUn2+.9):lumGF(T,tDeux2,tPar2+.9),i>=3?lumGF(T,tRec2,tRec2+1.1):0);
    rangee1(c,T,{lp:i=>Math.max(lumGF(T,tPerles2-.1,tPerles2+1.1),col(i)),lc:i=>Math.max(lumGF(T,tGestes2-.1,tGestes2+1.1),col(i))}); }

  /* ---------- le mur des questions : le tableau de liège à droite de Ti Margo, le parquet ---------- */
  const MURQ=decorGF(c=>{ murSalle(c,SOLQ); liege(c,...BQ); },true);
  /* Q1 : les cartes de danse (grise, rose, orange), épinglées ; chaque carte porte DEUX fois son motif */
  const CARTES=[['#ced4da','#6c757d'],['#ffa8cf','#c2255c'],['#ffa94d','#c45a00']];
  const M1=[['saute','tourne','tourne','saute','tourne','tourne'],['saute','tourne','saute','tourne'],['saute','saute','tourne','saute','saute','tourne']];
  const colsM=n=>n===6?XS:[XS[0],XS[1],XS[3],XS[4]];
  const CX0=515, CX1=1240, CWQ=100, CHQ=148;
  function carteQ1(c,i,y,{l=0,pale=0,dx=0,lc=()=>0,pin=true}={}){ const [f,b]=CARTES[i]; c.save(); c.translate(dx,0);
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.beginPath(); c.roundRect(CX0-8,y-HQ1/2-8,CX1-CX0+16,HQ1+16,24); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.9)'; c.lineWidth=14; c.beginPath(); c.roundRect(CX0-7,y-HQ1/2-7,CX1-CX0+14,HQ1+14,22); c.stroke(); c.restore(); }
    c.save(); c.fillStyle='rgba(50,25,5,.25)'; c.beginPath(); c.roundRect(CX0+5,y-HQ1/2+7,CX1-CX0,HQ1,18); c.fill(); c.restore();
    c.fillStyle=f; c.strokeStyle=b; c.lineWidth=5; c.beginPath(); c.roundRect(CX0,y-HQ1/2,CX1-CX0,HQ1,18); c.fill(); c.stroke();
    const xs=colsM(M1[i].length); M1[i].forEach((g,j)=>caseMR(c,g,xs[j],y,CWQ,CHQ,{s:.58,fond:'rgba(255,255,255,.62)',bord:'rgba(0,0,0,.12)',l:lc(j)}));
    if(pin){ punaiseMR(c,CX0+20,y-HQ1/2+16,9); punaiseMR(c,CX1-20,y-HQ1/2+16,9); } c.restore(); }
  const KQ1=['jaune','jaune','verte','jaune','jaune','verte'], SQ=.72, RQ=RP*SQ;
  function collierQ1(c,lp=()=>0){ filMR(c,CX0,CX1,YQ1[0],{pin:11}); KQ1.forEach((k,i)=>perleMR(c,k,XS[i],YQ1[0],{s:SQ,l:lp(i)})); }
  const cadrePQ=(c,y,g,l)=>cadreMR(c,XS[g*3]-RQ-22,y-RQ-24,XS[g*3+2]+RQ+22,y+RQ+24,l,30);
  const cadreCQ=(c,y,g,l)=>cadreMR(c,XS[g*3]-CWQ/2-12,y-CHQ/2-12,XS[g*3+2]+CWQ/2+12,y+CHQ/2+12,l,22);
  const disques1=[1,2,3].map(j=>({type:'disque',x:CX0+2,y:YQ1[j],t:4})), DIRS={dirs:[PI,PI,PI]};
  function question1(c,T){ MURQ(c); collierQ1(c,i=>lumGF(T,W1[i],W1[i]+.9)); for(let i=0;i<3;i++) carteQ1(c,i,YQ1[i+1],{l:lumGF(T,cq1[i],cq1[i]+1.1)*.7}); K.pastilles(c,T,0,disques1,DIRS); }
  function reponse1(c,T){ MURQ(c); const lr=lumGF(T,tRegleR-.1,1e9,.4)*.85;
    const lcol=i=>{ const j=i%3; return Math.max(i<3?Math.max(lumGF(T,JR[i],JR[i]+.9),lumGF(T,S3[i],S3[i]+.9)):0,j<2?lumGF(T,tPareils-.1,tPareils+1.1):lumGF(T,tAutre-.1,tAutre+1.1)); };
    for(const g of [0,1]){ cadrePQ(c,YQ1[0],g,lr); cadreCQ(c,YQ1[3],g,lr); }
    collierQ1(c,i=>lcol(i));
    carteQ1(c,0,YQ1[1],{dx:secoue(T,tTours+.35),pale:lumGF(T,tGrise-.1,tTours+1.3),lc:j=>M1[0][j]==='saute'?lumGF(T,tSautG,tSautG+1):lumGF(T,tTours,tTours+1.1)});
    carteQ1(c,1,YQ1[2],{dx:secoue(T,tManque),pale:lumGF(T,tRoseR-.1,tManque+1.3),lc:j=>M1[1][j]==='saute'?lumGF(T,tSautR,tSautR+1):lumGF(T,tTourR,tTourR+1)});
    carteQ1(c,2,YQ1[3],{lc:i=>lcol(i)});
    K.pastilles(c,T,0,disques1,DIRS); }

  /* Q2 : la danse de Ti Margo (cartes blanches épinglées), trois coussins posés sur trois étagères, un collier sur chacun */
  const MURQ2=decorGF(c=>{ murSalle(c,SOLQ); liege(c,BQ[0],BQ[1],BQ[2],186);
    for(const y of ETQ){ c.fillStyle='rgba(60,30,10,.18)'; c.fillRect(488,y+16,772,10); c.fillStyle='#c8915a'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(478,y,792,20,4); c.fill(); c.stroke();
      if(y<SOLQ-60) for(const x of [560,1190]){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x-6,y+20); c.lineTo(x+6,y+20); c.lineTo(x+6,y+70); c.lineTo(x-6,y+58); c.closePath(); c.fill(); c.stroke(); } }
    /* l'étagère du bas : un petit banc posé au sol */ for(const x of [510,1240]){ c.fillStyle='#a9744f'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.rect(x-14,ETQ[2]+20,28,SOLQ+30-ETQ[2]-20); c.fill(); c.stroke(); } },true);
  const COUSSINS=[['#ffd43b','#a86f00','#ffe98a'],['#69db7c','#2b8a3e','#b2f2bb'],['#b197fc','#5f3dc4','#d0bfff']];
  const M2=[['rouge','bleue','bleue','rouge','bleue','bleue'],['rouge','bleue','rouge','bleue'],['rouge','rouge','bleue','rouge','rouge','bleue']], DANSE2=['leve','baisse','baisse','leve','baisse','baisse'];
  const SQ2=.66, RQ2=RP*SQ2, CXC=506;
  /* un coussin vu de face, debout sur son étagère (le bas posé sur y), un collier épinglé dessus */
  function coussinMR(c,i,x0,x1,yb,h,{l=0,pale=0,dx=0,lp=()=>0,z=1,xs=null,sp=SQ2}={}){ if(z<=0) return; const [f,b,cl]=COUSSINS[i], xm=(x0+x1)/2, ym=yb-h/2; c.save(); c.translate(xm+dx,yb); c.scale(z,z); c.translate(-xm,-yb);
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.beginPath(); c.roundRect(x0-8,yb-h-8,x1-x0+16,h+16,48); c.stroke(); c.restore(); }
    if(pale>.02){ c.save(); c.globalAlpha=Math.min(1,pale)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.9)'; c.lineWidth=14; c.beginPath(); c.roundRect(x0-7,yb-h-7,x1-x0+14,h+14,46); c.stroke(); c.restore(); }
    c.fillStyle=f; c.strokeStyle=b; c.lineWidth=6; c.beginPath(); c.moveTo(x0+40,yb-h); c.quadraticCurveTo(xm,yb-h-14,x1-40,yb-h); c.quadraticCurveTo(x1+8,yb-h,x1,yb-h/2); c.quadraticCurveTo(x1+8,yb,x1-40,yb); c.quadraticCurveTo(xm,yb+8,x0+40,yb); c.quadraticCurveTo(x0-8,yb,x0,yb-h/2); c.quadraticCurveTo(x0-8,yb-h,x0+40,yb-h); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=cl; c.globalAlpha=.55; c.beginPath(); c.ellipse(xm,yb-h*.72,(x1-x0)*.38,h*.12,0,0,7); c.fill(); c.globalAlpha=1;
    c.strokeStyle=b; c.lineWidth=3; c.setLineDash([10,9]); c.beginPath(); c.roundRect(x0+16,yb-h+14,x1-x0-32,h-28,32); c.stroke(); c.setLineDash([]);
    for(const [k,w] of [[b,12],[f,7]]){ c.strokeStyle=k; c.lineWidth=w; c.lineCap='round'; for(const x of [x0+6,x1-6]){ c.beginPath(); c.moveTo(x,yb-h+30); c.lineTo(x,yb-30); c.stroke(); } }
    const xx=xs||colsM(M2[i].length); filMR(c,x0+14,x1-14,ym,{pin:9}); M2[i].forEach((k,j)=>perleMR(c,k,xx[j],ym,{s:sp,l:lp(j)}));
    c.restore(); }
  const disques2=[1,2,3].map(j=>({type:'disque',x:CX0+2,y:YQ2[j],t:4}));
  function danseQ2(c,T,{lc=()=>0,zc=()=>1}={}){ DANSE2.forEach((g,j)=>caseMR(c,g,XS[j],YQ2[0],CWQ,CHQ+16,{s:.6,l:lc(j),pin:true,z:zc(j)})); }
  const zCou=(T,i)=>zl(T,tCol2-.15+i*.18);
  function question2(c,T){ MURQ2(c); danseQ2(c,T,{lc:j=>lumGF(T,G2[j],G2[j]+.9),zc:j=>zl(T,G2[j]-.2)});
    for(let i=0;i<3;i++) coussinMR(c,i,CXC,CX1+10,ETQ[i],HQ2,{l:lumGF(T,cq2[i],cq2[i]+1.1)*.7,z:zCou(T,i)}); if(T>=tCol2) K.pastilles(c,T,1,disques2,DIRS); }
  function reponse2(c,T){ MURQ2(c); const lr=lumGF(T,tRegle4-.1,1e9,.4)*.85;
    const ld=j=>j%3===0?lumGF(T,tLeveR,tLeveR+1.6):lumGF(T,B4[j%3-1],B4[j%3-1]+1.1), lpA=j=>j%3===0?lumGF(T,tRougeR,tRougeR+1.1):lumGF(T,BL4[j%3-1],BL4[j%3-1]+1);
    for(const g of [0,1]){ cadreMR(c,XS[g*3]-CWQ/2-12,YQ2[0]-91,XS[g*3+2]+CWQ/2+12,YQ2[0]+91,lr,22); cadreMR(c,XS[g*3]-RQ2-20,YQ2[1]-RQ2-22,XS[g*3+2]+RQ2+20,YQ2[1]+RQ2+22,lr,28); }
    danseQ2(c,T,{lc:j=>j<3?ld(j):0});
    coussinMR(c,0,CXC,CX1+10,ETQ[0],HQ2,{lp:j=>j<3?lpA(j):0});
    coussinMR(c,1,CXC,CX1+10,ETQ[1],HQ2,{dx:secoue(T,tBleue3+.3),pale:lumGF(T,tVert4-.1,tBleue3+1.2),lp:j=>M2[1][j]==='bleue'?lumGF(T,tBleue3,tBleue3+1.1):0});
    coussinMR(c,2,CXC,CX1+10,ETQ[2],HQ2,{dx:secoue(T,tRouges+.3),pale:lumGF(T,tViolet4-.1,tRouges+1.2),lp:j=>[0,1,3,4].includes(j)?lumGF(T,tRouges,tRouges+1.1):0});
    K.pastilles(c,T,1,disques2,DIRS); }

  /* ---------- 05 : trois tableaux, une idée chacun : des perles, des gestes, des jouets ---------- */
  const P5=j=>[606,46+j*330,1264,318], X5=[803,958,1113,1363,1518,1673];
  const FOND5=decorGF(c=>{ murSalle(c,SOL); c.fillStyle='#b9793f'; c.strokeStyle='#6b3f1a'; c.lineWidth=6; c.beginPath(); c.roundRect(589,33,1298,1014,18); c.fill(); c.stroke();
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j); c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=18; c.fillStyle='#f4ede2'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.restore(); c.strokeStyle='#8a5a33'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); }
    /* la petite étagère des jouets */ const [x,y,w,h]=P5(2); c.fillStyle='#c8915a'; c.strokeStyle='#6b3f1a'; c.lineWidth=5; c.beginPath(); c.roundRect(x+40,y+h-62,w-80,18,4); c.fill(); c.stroke(); },true);
  /* un ballon rouge et blanc ; un cube en bois bleu ; (x, yb) = le point posé */
  function ballonMR(c,x,yb,r,l=0){ const y=yb-r; c.save(); if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=18; c.beginPath(); c.arc(x,y,r+8,0,7); c.stroke(); c.restore(); }
    c.fillStyle='rgba(50,35,20,.25)'; c.beginPath(); c.ellipse(x+4,yb,r*.8,8,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
    c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip(); c.fillStyle='#f03e3e'; for(const a of [0,2*PI/3,4*PI/3]){ c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a-.5,a+.5); c.closePath(); c.fill(); } c.restore();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r*.2,0,7); c.fill(); c.strokeStyle='#8f1111'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x-r*.4,y-r*.45,r*.22,r*.12,-.7,0,7); c.fill(); c.restore(); }
  function cubeMR(c,x,yb,a,l=0){ c.save(); if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=18; c.beginPath(); c.roundRect(x-a/2-8,yb-a-8,a+16,a+16,14); c.stroke(); c.restore(); }
    c.fillStyle='rgba(50,35,20,.25)'; c.fillRect(x-a/2+6,yb-6,a,8); c.fillStyle='#3b8ef0'; c.strokeStyle='#0b4a8f'; c.lineWidth=5; c.beginPath(); c.roundRect(x-a/2,yb-a,a,a,10); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-a/2+12,yb-a+12,a-24,a-24,6); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,yb-a/2,a*.14,0,7); c.fill(); c.restore(); }
  const JOUETS=['ballon','cube','cube','ballon','cube','cube'];
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tPerA-.1,tGesA-.2),lumGF(T,tGesA-.1,tJouA-.2),lumGF(T,tJouA-.1,tRegA-.4)], lr=lumGF(T,tRegA-.1,1e9,.4)*.85;
    const pulse=j=>lumGF(T,tChA-.1+j*.45,tChA+.45+j*.45,.2,.3);
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), yc=y+h/2, lv=Math.max(vifs[j],pulse(j)); if(lv>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=12*lv; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); }
      for(const g of [0,1]){ const a=X5[g*3], b=X5[g*3+2]; if(j===0) cadreMR(c,a-70,yc-74,b+70,yc+74,lr,36); else if(j===1) cadreMR(c,a-76,y+16,b+76,y+h-16,lr,30); else cadreMR(c,a-72,y+50,b+72,y+h-34,lr,30); }
      if(j===0){ filMR(c,X5[0]-110,X5[5]+110,yc,{pin:11}); KL.forEach((k,i)=>perleMR(c,k,X5[i],yc,{s:.92})); }
      else if(j===1) KL.forEach((k,i)=>caseMR(c,k==='rouge'?'saute':'tourne',X5[i],yc,140,266,{s:.82}));
      else JOUETS.forEach((k,i)=>k==='ballon'?ballonMR(c,X5[i],y+h-62,62):cubeMR(c,X5[i],y+h-62,108)); } }

  /* ---------- Ti Margo ---------- */
  const TMQ={x:185,sol:1022,ech:112,ry:.32}, TMS={x:1260,sol:1015,ech:185,ry:-.15}, CACHE={x:-1500,sol:1012,ech:182,ry:0}, APP={x:236,sol:1005,ech:158,ry:.12};
  const HOP0=.15, HOP1=1.55;
  const entree=T=>({...TMS,x:mel(1430,TMS.x,passe(T,HOP0,HOP1)),ry:mel(-1.0,TMS.ry,passe(T,HOP1-.1,HOP1+.4))});
  /* pendant un tour, au mur des questions, Ti Margo fait un petit pas vers la droite : de dos, sa queue ne touche jamais le bord gauche */
  let TOURS_Q=null;
  const tmq=T=>{ if(!TOURS_Q) TOURS_Q=[...DANSE_R1,...DANSE_Q2,...DANSE_R2].filter(([,k])=>k==='tourne').map(([t])=>t); let e=0; for(const t of TOURS_Q) e=Math.max(e,Math.sin(PI*entreE(T,t-.5,t+.9))); return e?{...TMQ,x:TMQ.x+65*e,ech:TMQ.ech*(1-.18*e)}:TMQ; };
  const plein=T=>T>=f||T>=tFinQ&&T<ap?TMS:T>=ap?APP:T>=q1?tmq(T):T>=s1?CACHE:entree(T);
  function dessiner(T){ const c=K.fond;
    if(T>=f||(T>=tFinQ&&T<ap)) salle(c,T,{fin:T>=f,danse:T<ap}); else if(T>=ap) appris(c,T);
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) meme(c,T); else if(T>=s1) traduire(c,T); else salle(c,T); }
  /* ses gestes en 3D, au mot dit : [instant, geste] ; chacun dure au plus 1 s, et laisse 0,3 s avant le suivant */
  const DANSE_R1=S3.map((t,i)=>[t,i<2?'saute':'tourne']), DANSE_Q2=G2.map((t,i)=>[t,DANSE2[i]]), DANSE_R2=[[tLeveR,'leve'],[B4[0],'baisse'],[B4[1],'baisse']];
  const t0D=tFinQ+.3, DANSE_FIN=[[t0D,'saute'],[t0D+.8,'saute'],[t0D+1.6,'tourne'],[t0D+2.5,'saute'],[t0D+3.3,'saute'],[t0D+4.1,'tourne']];
  /* pendant qu'on cherche : les poings sur les hanches, la tête qui penche un peu (jamais une main près du visage) */
  function attendTM(P,T){ P.md.set(.62,1.5,.3); P.mg.set(-.62,1.5,.3); P.cd.set(.85,1.68,.3); P.cg.set(-.85,1.68,.3); P.gesteD='poing'; P.jaw=.12; P.tetZ=.1*Math.sin(T*1.3); }
  function actif(T,L){ for(let i=L.length-1;i>=0;i--){ const [t,k]=L[i], n=L[i+1]?L[i+1][0]:1e9; if(T>=t-.3&&T<Math.min(n-.3,t+1.05)) return [k,t]; } return null; }
  function poseTM(P,T,k,t){ if(k==='saute'){ const u=entreE(T,t-.3,t+.55), air=Math.sin(PI*Math.max(0,Math.min(1,(u-.18)/.7))), acc=u<.18?Math.sin(PI*u/.18):u>.88?Math.sin(PI*(1-u)/.12)*.6:0;
        P.sautY=air*.72; P.hanche-=acc*.2; P.ecrase=air>0?-.05*air:acc*.06; P.md.set(.96,2.3+air*.9,.3); P.mg.set(-.96,2.3+air*.9,.3); P.gesteD='ouverte'; P.jaw=.3+air*.4; P.pg.y=air*.14; P.pd.y=air*.14; P.qEnroule=1-air*.4; }
    else if(k==='tourne'){ scene.ry+=2*PI*douxE(entreE(T,t-.22,t+.6)); const b=T<tFinQ?.72:1; P.md.set(1.25*b,2.05+(1-b)*.8,.2); P.mg.set(-1.25*b,2.05+(1-b)*.8,.2); P.cd.set(.9*b,1.95,.1); P.cg.set(-.9*b,1.95,.1); P.gesteD='ouverte'; P.jaw=.55; }
    else if(k==='leve'){ P.md.set(.9,3.5,.12); P.mg.set(-.9,3.5,.12); P.cd.set(1.05,2.55,.06); P.cg.set(-1.05,2.55,.06); P.gesteD='ouverte'; P.jaw=.62; P.tetX=-.08; }
    else { /* se baisser : il descend au mot, puis se relève (deux « baisse » = deux vraies baisses) */ const e=Math.sin(PI*entreE(T,t-.3,t+.55));
      P.hanche-=.54*e; P.tx=.3*e; P.ecrase=.05*e; P.md.set(.6,mel(1.5,1.12,e),mel(.3,.55,e)); P.mg.set(-.6,mel(1.5,1.12,e),mel(.3,.55,e)); P.cd.set(.82,mel(1.65,1.4,e),.3); P.cg.set(-.82,mel(1.65,1.4,e),.3); P.gesteD='poing'; P.jaw=.4; P.tetX=-.05*e; } }

  /* ---------- la carte : les mêmes dessins, peints une fois (deux rangées : le motif, puis le motif encore) ---------- */
  const CW=400, CHh=222, css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=CW*R; u.height=CHh*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d);
    css.textContent+=`.${id}{display:block;width:${CW}px;height:${CHh}px;background:url(${u.toDataURL('image/png')}) center/${CW}px ${CHh}px no-repeat;}`; return `<i class="${id}"></i>`; };
  const carteCh=i=>d=>{ const [f,b]=CARTES[i], n=M1[i].length/2, sp=n===3?118:150, x0=200-(n-1)*sp/2; d.fillStyle=f; d.strokeStyle=b; d.lineWidth=5; d.beginPath(); d.roundRect(6,4,388,214,20); d.fill(); d.stroke();
    for(let r=0;r<2;r++) for(let j=0;j<n;j++) caseMR(d,M1[i][r*n+j],x0+j*sp,58+r*106,104,98,{s:.37,fond:'rgba(255,255,255,.62)',bord:'rgba(0,0,0,.12)'}); };
  const coussinCh=i=>d=>{ const xs=colsM(M2[i].length).map(x=>200+(x-875)*.48); coussinMR(d,i,14,386,190,156,{xs,sp:.34}); };
  const C1=[0,1,2].map(i=>puce('mrA'+i,carteCh(i))), C2=[0,1,2].map(i=>puce('mrB'+i,coussinCh(i)));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:q2,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:tFinQ,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : le collier rouge, bleue, bleue (deux fois) et, sous chaque perle, son geste ; rien ne donne une réponse */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); liege(c,0,0,1000,560);
    const xm=[105,245,385,615,755,895]; filMR(c,40,960,120,{pin:12}); KL.forEach((k,i)=>perleMR(c,k,xm[i],120,{s:.92})); KL.forEach((k,i)=>caseMR(c,k==='rouge'?'saute':'tourne',xm[i],370,128,262,{s:.9,pin:true})); }
  miniPaysageGS(outils,s2-.6,`La même règle${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'La danse de la chorégraphe',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tFinQ,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tFinQ]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=f) return false; if(T>=ap){ g.pouce(); return true; }
        if(T>=tFinQ){ const a=actif(T,DANSE_FIN); if(a) poseTM(P,T,...a); else ACTIONS.danse.f(T-t0D,P); return true; }
        if(T>=q2){ const a=actif(T,T<r2?DANSE_Q2:DANSE_R2); if(a){ poseTM(P,T,...a); return true; } if(T<r2){ if(T<G2[0]-.3) g.ouvre(); else attendTM(P,T); } else g.fier(); return true; }
        if(T>=r1){ const a=actif(T,DANSE_R1); if(a){ poseTM(P,T,...a); return true; } g.ouvre(); return true; }
        if(T>=q1){ attendTM(P,T); return true; }
        if(T<HOP1+.1){ marcher(T*1.3,P); P.sautY=Math.abs(Math.sin(T*PI*2.6))*.28; return true; }
        if(T<HOP1+1.6){ g.salut(T-HOP1-.1,1.5); return true; }
        { const a=actif(T,[[tDanse0+.1,'saute']]); if(a){ poseTM(P,T,...a); return true; } }
        return false; }}) };
};
