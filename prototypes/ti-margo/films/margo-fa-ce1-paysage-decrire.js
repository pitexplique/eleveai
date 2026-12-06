/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 03 : « Les cerfs-volants de Noémie » (micro ce1_figure_decrire), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-decrire-paysage.json.
   Noémie, la fabricante de cerfs-volants (tablier en toile, mètre ruban autour du cou, ciseaux), coupe une toile ; des cerfs-volants pendent au plafond.
   Un côté = un trait droit ; un sommet = un coin, un POINT ; je fais le tour en comptant : 3 côtés, 3 sommets.
   Q1 : un cerf-volant en pointe de flèche (4 sommets, dont un coin rentrant) → A « 4 ». Q2 : « 4 côtés : 2 longs et 2 courts » → B « un rectangle ».
   Dessins communs : figureFA, rectPtsFA (margo-dessins-ce1-figures.js). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier : mur lilas pâle, poutre au plafond, rouleaux de toile, pot de baguettes de bois, établi */
function atelierFa3PE(c,{etabli=true,deco=true}={}){ c.fillStyle='#f3f0ff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#e9ecef'; c.fillRect(-170,640,1396,200);
  c.fillStyle='#8a5a2b'; c.fillRect(-170,0,1396,26); c.fillStyle='#5c3d1e'; c.fillRect(-170,26,1396,6);
  if(deco){ /* les rouleaux de toile, debout contre le mur */
    [['#ff8787',-40],['#ffd43b',20],['#74c0fc',80]].forEach(([col,x])=>{ c.fillStyle=col; c.beginPath(); c.roundRect(x,330,50,230,10); c.fill();
      c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x+8,336,10,218); c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(x+25,334,25,8,0,0,7); c.fill(); });
    /* le pot des baguettes de bois */
    c.strokeStyle='#d9a066'; c.lineWidth=8; c.lineCap='round'; for(const [dx,h] of [[-26,250],[-10,280],[6,240],[22,270]]){ c.beginPath(); c.moveTo(200+dx,540); c.lineTo(200+dx*1.6,540-h); c.stroke(); }
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(160,480,80,80,10); c.fill(); }
  if(etabli){ c.fillStyle='#b5835a'; c.fillRect(-170,560,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,590,1396,14); } }

/* UN CERF-VOLANT : la toile = figureFA (pts) ; baguettes (0 → 1) = deux baguettes de bois en croix (décor seulement) ; queue = ficelle à nœuds depuis le sommet iq */
function cerfFa3PE(c,pts,{coul='#ff8787',trait='#a51d1d',lw=9,z=1,u=1,baguettes=0,queue=-1,lueurCotes={},lueurSommets={},numCotes={},numSommets={},sommets=false,taille=44,ecart=46,T=0}={}){
  if(z<=0) return null;
  const R=figureFA(c,pts,{coul,trait,lw,z,u,lueurCotes,lueurSommets,numCotes,numSommets,sommets,taille,ecart});
  if(baguettes>0&&pts.length===4){ c.save(); c.globalAlpha=baguettes; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.lineCap='round';
    c.beginPath(); c.moveTo(...pts[0]); c.lineTo(...pts[2]); c.moveTo(...pts[1]); c.lineTo(...pts[3]); c.stroke(); c.restore(); }
  if(queue>=0&&z>=1){ const [x,y]=pts[queue]; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y);
    for(let k=1;k<=12;k++) c.lineTo(x+Math.sin(k*.8+T*2.5)*14,y+k*11); c.stroke();
    ['#ffd43b','#4dabf7','#ff6b6b'].forEach((col,k)=>{ const yy=y+30+k*40, xx=x+Math.sin((yy-y)/11*.8+T*2.5)*14; c.fillStyle=col;
      c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-14,yy-9); c.lineTo(xx-14,yy+9); c.closePath(); c.moveTo(xx,yy); c.lineTo(xx+14,yy-9); c.lineTo(xx+14,yy+9); c.closePath(); c.fill(); }); }
  return R; }

/* NOÉMIE, la fabricante de cerfs-volants, en buste derrière l'établi : cheveux bouclés, tablier en toile, mètre ruban, ciseaux */
function noemieFa3PE(c,x,yBas,s=1,{T=0,coupe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68e5a';
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-70,-240,140,240,30); c.fill();
  c.fillStyle='#4c6ef5'; c.beginPath(); c.roundRect(-52,-200,104,200,14); c.fill(); c.strokeStyle='#364fc7'; c.lineWidth=4; c.stroke();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-34,-120,68,40,6); c.fill();
  /* le mètre ruban jaune autour du cou */
  c.strokeStyle='#fab005'; c.lineWidth=12; c.lineCap='butt'; c.beginPath(); c.moveTo(-30,-240); c.lineTo(-26,-150); c.moveTo(30,-240); c.lineTo(26,-160); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=1.5; for(let k=0;k<8;k++){ c.beginPath(); c.moveTo(-32,-232+k*11); c.lineTo(-24,-232+k*11); c.stroke(); }
  /* les bras ; la main droite tient les ciseaux, qui s'ouvrent et se ferment */
  c.strokeStyle='#f76707'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-210); c.lineTo(-100,-120); c.lineTo(-80,-50); c.stroke(); c.beginPath(); c.moveTo(60,-210); c.lineTo(104,-130); c.lineTo(86,-60); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-50,19,0,7); c.arc(86,-60,19,0,7); c.fill();
  const o=coupe>0?.25+.2*Math.sin(T*10):.15; c.save(); c.translate(80,-40); c.rotate(.5);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
  for(const sg of [-1,1]){ c.save(); c.rotate(sg*o); c.beginPath(); c.moveTo(0,-5); c.lineTo(-90,-2); c.lineTo(0,5); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.arc(16,-12,10,0,7); c.stroke(); c.beginPath(); c.arc(16,12,10,0,7); c.stroke(); c.restore();
  /* la tête et les boucles */
  c.fillStyle=PEAU; c.fillRect(-14,-270,28,30); c.beginPath(); c.arc(0,-310,52,0,7); c.fill();
  c.fillStyle='#5c3d1e'; for(const [dx,dy,r] of [[-48,-330,22],[-30,-356,24],[0,-366,26],[30,-356,24],[48,-330,22],[-56,-300,18],[56,-300,18]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-19,-312,6,0,7); c.arc(19,-312,6,0,7); c.fill();
  c.strokeStyle='#8d5524'; c.lineWidth=4; c.beginPath(); c.arc(0,-292,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* LA CLIENTE, en buste : cheveux longs noirs, haut vert, boucles d'oreilles */
function clienteFa3PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-62,-350,124,190,40); c.fill();
  c.fillStyle='#12b886'; c.beginPath(); c.roundRect(-75,-220,150,220,34); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-250,28,34); c.beginPath(); c.arc(0,-290,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-305,52,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.beginPath(); c.arc(-14,-292,6,0,7); c.arc(18,-292,6,0,7); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.arc(2,-272,13,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-50,-270,7,0,7); c.arc(50,-270,7,0,7); c.fill();
  c.restore(); }
/* Le doigt de Ti Margo (vert), qui POINTE vers « ang » (radians, canvas), le bout en (x, y) */
function doigtFa3PE(c,x,y,ang,{s=1,z=1}={}){ if(z<=0) return; const k=s*Math.min(1.1,z); c.save(); c.translate(x,y); c.rotate(ang); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(-80,14,70,30,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-190,-28,70,56,14); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-136,-34,76,68,28); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-74,-13,74,26,13); c.fill(); c.stroke();
  c.fillStyle='#d3f9d8'; c.beginPath(); c.arc(-10,0,7,0,7); c.fill();
  c.restore(); }
/* Position du doigt sur un tour (pts) : il attend au sommet 0 puis glisse de sommet en sommet, arrivant au sommet i à l'instant ts[i] */
function surTourFa3PE(pts,T,ts,{dt=.32,boucle=false}={}){ const n=pts.length; let s=0;
  for(let i=0;i<ts.length-1;i++) if(T>=ts[i]) s=i+(T>=ts[i+1]?1:douxE(entreE(T,ts[i+1]-dt,ts[i+1])));
  const i=Math.floor(s)%n, fr=s-Math.floor(s), a=pts[i], b=pts[(i+1)%n]; return [a[0]+(b[0]-a[0])*fr,a[1]+(b[1]-a[1])*fr]; }

FILMS['decrire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.575,'01-cote':3.735,'02-sommet':6.98,'03-tour':8.125,'04-question':11.915,'04b-reponse':7.41,
    '05-question':16.945,'05b-reponse':9.605,'06-appris':8.76,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-cote':1.1,'02-sommet':1.2,'03-tour':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,co,so,to,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme au lot 5 et à l'épisode 01) : les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tNoemie0=m0('Noémie'), tCerfs0=m0('cerfs-volants'), tClients0=m0('clients'), tForme0=m0('forme');
  const m1=(w,n=1)=>mot('01-cote',w,n), tCote1=m1('côté'), tDroits1=m1('droits');
  const m2=(w,n=1)=>mot('02-sommet',w,n), tSommet2=m2('sommet'), tCoin2=m2('coin'), tDeux2=m2('deux'), tPoint2=m2('point'), tTrait2=m2('trait');
  const m3=(w,n=1)=>mot('03-tour',w,n), tJe3=m3('je'), tTour3=m3('tour'), tComptant3=m3('comptant'), tTrois3=m3('trois'), tCotes3=m3('côtés'), tEt3=m3('et'), tTroisB3=m3('trois',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tJe1=mr1('Je'), tUn1=mr1('un'), tDeux1=mr1('deux'), tTrois1=mr1('trois'), tQuatre1=mr1('quatre'), tQuatreB1=mr1('Quatre',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tCliente2=mq2('cliente'), tQuatreQ2=mq2('quatre'), tLongsQ2=mq2('longs'), tCourtsQ2=mq2('courts'), tQuelleQ2=mq2('Quelle');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tQuatreR2=mr2('Quatre'), tLongsR2=mr2('longs'), tCourtsR2=mr2('courts'), tRectR2=mr2('rectangle'),
    tCarreR2=mr2('carré'), tQuatreBR2=mr2('quatre',2), tPareilsR2=mr2('pareils');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCotesA=mA('côtés'), tSommetsA=mA('sommets'), tTourA=mA('tour');
  const finTitre=tNoemie0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  /* le grand cerf-volant en triangle (01 → 03) : A en bas à gauche, B en bas à droite, C en haut ; côté 0 = AB, 1 = BC, 2 = CA */
  const TRI=[[270,590],[710,590],[490,172]], [TGX,TGY]=centreFA(TRI);
  /* Q1 : le cerf-volant en pointe de flèche (pointe en haut, ailes, coin rentrant en bas) */
  const FLE=[[265,160],[450,528],[265,428],[80,528]], [FGX,FGY]=centreFA(FLE);
  const unAUn=(T,t,n,dt=.22)=>{ const o={}; for(let i=0;i<n;i++){ const ti=t+i*dt; if(T>=ti) o[i]=Math.min(1,entreE(T,ti,ti+.2)); } return o; };
  const grand=(c,T,o={})=>cerfFa3PE(c,TRI,{coul:'#ff8787',trait:'#a51d1d',lw:11,taille:48,ecart:54,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tCotesA,`côté${NBSP}: un trait droit`,200,CRAIE.blanc],[tSommetsA,`sommet${NBSP}: un coin`,320,CRAIE.r1],
        [tTourA,'je fais le tour en comptant',440,CRAIE.jaune]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill(); ecrire(c,s,60,y,56*zoom(T,t,.4),co,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la cliente et sa bulle ; réponse : le rectangle, puis le carré */
      atelierFa3PE(c,{etabli:false,deco:false}); const enR=T>=r2;
      if(!enR){
        if(T>=tCliente2-.3) clienteFa3PE(c,105,665,1.3);
        if(T>=tQuatreQ2-.2){ const z=Math.min(1.03,zoom(T,tQuatreQ2-.2,.4)); bulleE(c,345,200,370,236,185,300,'',40,z);
          if(T>=tQuatreQ2) ecrire(c,`4 côtés${NBSP}:`,345,140,42*zoom(T,tQuatreQ2,.2),'#212529');
          if(T>=tLongsQ2) ecrire(c,'2 longs',345,200,42*zoom(T,tLongsQ2,.2),BLEU);
          if(T>=tCourtsQ2) ecrire(c,'et 2 courts',345,260,42*zoom(T,tCourtsQ2,.2),ORANGE); }
        if(T>=tQuelleQ2) rondNombreE(c,'?',345,430,50,{z:zoom(T,tQuelleQ2,.5),coul:ORANGE});
        tab.maj(); return; }
      const RE=rectPtsFA(80,120,170,300), lr={};
      if(T>=tQuatreR2&&T<tLongsR2-.15) Object.assign(lr,unAUn(T,tQuatreR2,4,.1));
      if(T>=tLongsR2-.15&&T<tCourtsR2-.15){ lr[1]=1; lr[3]=1; } if(T>=tCourtsR2-.15&&T<tRectR2+.6){ lr[0]=1; lr[2]=1; }
      cerfFa3PE(c,RE,{coul:'#8ce99a',trait:VERT,lw:10,u:douxE(entreE(T,tB2,tB2+.9)),lueurCotes:lr});
      if(T>=tLongsR2) etiquetteME(c,'2 longs',165,480,40,{z:zoom(T,tLongsR2,.45),coul:BLEU});
      if(T>=tCourtsR2) etiquetteME(c,'2 courts',165,538,40,{z:zoom(T,tCourtsR2,.45),coul:ORANGE});
      if(T>=tRectR2) etiquetteME(c,'un rectangle',170,598,40,{z:zoom(T,tRectR2,.45),coul:ROSE});
      if(T>=tCarreR2-.2){ const CA=rectPtsFA(305,190,170,170);
        cerfFa3PE(c,CA,{coul:'#74c0fc',trait:'#1864ab',lw:10,z:zoom(T,tCarreR2-.2,.4),lueurCotes:unAUn(T,tQuatreBR2,4,.14)});
        etiquetteME(c,'le carré',390,140,40,{z:zoom(T,tCarreR2,.45),coul:'#1864ab'});
        if(T>=tPareilsR2){ etiquetteME(c,'4 côtés',390,420,40,{z:zoom(T,tPareilsR2,.45),coul:BLEU}); etiquetteME(c,'pareils',390,478,40,{z:zoom(T,tPareilsR2,.45),coul:BLEU}); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le cerf-volant en pointe de flèche ; réponse : le doigt fait le tour, 1, 2, 3, 4 */
      atelierFa3PE(c,{etabli:false,deco:false}); const enR=T>=r1;
      const ts=[tUn1,tDeux1,tTrois1,tQuatre1], lu={}, nu={};
      if(enR) ts.forEach((t,i)=>{ if(T>=t){ lu[i]=T<tQuatreB1?Math.min(1,entreE(T,t,t+.2)):.5; nu[i]=zoom(T,t,.5); } });
      cerfFa3PE(c,FLE,{coul:'#ffd43b',trait:'#e67700',lw:10,lueurSommets:lu,numSommets:nu,sommets:enR&&T>=tUn1,taille:46,ecart:50,z:zoom(T,q1+.2,.4)});
      if(!enR&&T>=tCombienQ1) rondNombreE(c,'?',470,110,40,{z:zoom(T,tCombienQ1,.5),coul:ORANGE});
      if(enR&&T>=tJe1&&T<tQuatreB1){ const p=surTourFa3PE(FLE,T,ts); doigtFa3PE(c,p[0],p[1],Math.atan2(p[1]-FGY,p[0]-FGX),{s:.85,z:zoom(T,tJe1,.4)}); }
      if(enR&&T>=tQuatreB1) etiquetteME(c,'4 sommets',265,618,46,{z:zoom(T,tQuatreB1,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=co){ /* le grand cerf-volant en triangle : un côté, un sommet, puis le tour */
      atelierFa3PE(c,{etabli:false,deco:false});
      const lc={}, ls={}, nc={}, ns={};
      if(T<so){ if(T>=tCote1-.1) lc[1]=Math.min(1,entreE(T,tCote1-.1,tCote1+.15)); }
      else if(T<to){ if(T>=tCoin2) ls[2]=Math.min(1,entreE(T,tCoin2,tCoin2+.2));
        if(T>=tDeux2&&T<tPoint2-.2){ lc[1]=Math.min(1,entreE(T,tDeux2,tDeux2+.25)); lc[2]=lc[1]; } }
      else { /* le tour : le doigt part de A, et chaque côté reçoit son numéro quand le doigt l'a parcouru */
        const ts=[tJe3+.3,tJe3+.3+(tComptant3+.5-tJe3-.3)/3,tJe3+.3+2*(tComptant3+.5-tJe3-.3)/3,tComptant3+.5];
        const fini=T>=tEt3-.35;
        for(let i=0;i<3;i++) if(T>=ts[i+1]-.12&&!fini){ lc[i]=1; nc[i]=zoom(T,ts[i+1]-.12,.45); }
        if(fini) [0,1,2].forEach(i=>{ const t=tCotes3+.25+i*.14; if(T>=t){ ls[i]=Math.min(1,entreE(T,t,t+.2)); ns[i]=zoom(T,t,.45); } });
        if(T>=tJe3&&T<ts[3]+.4){ const p=surTourFa3PE(TRI,T,ts,{dt:ts[1]-ts[0]-.05}); doigtFa3PE(c,p[0],p[1],Math.atan2(p[1]-TGY,p[0]-TGX),{s:.95,z:zoom(T,tJe3,.4)}); } }
      grand(c,T,{lueurCotes:lc,lueurSommets:ls,numCotes:nc,numSommets:ns,sommets:T>=so&&(T<to||T>=tEt3-.35)});
      if(T<so){
        if(T>=tCote1) etiquetteME(c,'un côté',870,250,48,{z:zoom(T,tCote1,.45),coul:BLEU});
        if(T>=tDroits1) etiquetteME(c,'un trait droit',870,322,44,{z:zoom(T,tDroits1,.45),coul:BLEU}); }
      else if(T<to){
        if(T>=tSommet2) etiquetteME(c,'un sommet',800,110,48,{z:zoom(T,tSommet2,.45),coul:ROSE});
        if(T>=tCoin2) etiquetteME(c,'un coin',800,182,44,{z:zoom(T,tCoin2,.45),coul:ROSE});
        if(T>=tPoint2){ const p=1+.5*Math.max(0,Math.sin(entreE(T,tPoint2,tPoint2+.6)*Math.PI)); c.fillStyle='#c92a2a'; c.beginPath(); c.arc(TRI[2][0],TRI[2][1],13*p,0,7); c.fill();
          etiquetteME(c,'un point',252,120,46,{z:zoom(T,tPoint2,.45),coul:'#c92a2a'}); }
        if(T>=tTrait2){ etiquetteME(c,'pas un trait',252,195,42,{z:zoom(T,tTrait2,.45),coul:'#495057'}); marqueFA(c,50,195,false,{s:44,u:entreE(T,tTrait2,tTrait2+.4)}); } }
      else {
        if(T>=tCotes3) etiquetteME(c,'3 côtés',880,300,48,{z:zoom(T,tCotes3,.45),coul:BLEU});
        if(T>=tTroisB3) etiquetteME(c,'3 sommets',880,380,48,{z:zoom(T,tTroisB3,.45),coul:ROSE}); }
      tab.maj(); return; }

    /* l'accroche : l'atelier, les cerfs-volants au plafond, Noémie coupe une toile */
    atelierFa3PE(c);
    const zk=zoom(T,tCerfs0-.2,.4), lf=T>=tForme0?.8:0, lall=n=>{ const o={}; for(let i=0;i<n;i++) o[i]=lf; return o; };
    if(zk>0){ c.strokeStyle='#495057'; c.lineWidth=2; for(const [x,y] of [[270,80],[470,110],[650,70]]){ c.beginPath(); c.moveTo(x,32); c.lineTo(x,y); c.stroke(); } }
    cerfFa3PE(c,[[270,80],[365,260],[270,330],[175,260]],{coul:'#74c0fc',trait:'#1864ab',lw:7,z:zk,baguettes:1,queue:2,T,lueurCotes:lall(4)});
    cerfFa3PE(c,[[390,110],[550,110],[470,330]],{coul:'#ffa94d',trait:'#d9480f',lw:7,z:zk,queue:2,T,lueurCotes:lall(3)});
    cerfFa3PE(c,rectPtsFA(590,70,120,190),{coul:'#8ce99a',trait:'#2b8a3e',lw:7,z:zk,baguettes:1,queue:2,T,lueurCotes:lall(4)});
    /* la toile posée sur l'établi */
    c.fillStyle='#faa2c1'; c.beginPath(); c.moveTo(330,565); c.lineTo(700,565); c.lineTo(720,590); c.lineTo(310,590); c.closePath(); c.fill();
    c.strokeStyle='#c2255c'; c.lineWidth=3; c.setLineDash([10,8]); c.beginPath(); c.moveTo(380,577); c.lineTo(660,577); c.stroke(); c.setLineDash([]);
    if(T>=tNoemie0-.3) noemieFa3PE(c,830,560,1.2,{T,coupe:T>=tClients0?0:1});
    if(T>=tNoemie0) etiquetteME(c,'Noémie',830,612,44,{z:zoom(T,tNoemie0,.45),coul:BLEU});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de sommets'),qa(`a ce cerf-volant${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Une cliente veut'),qb('un cerf-volant'),qb(`avec quatre côtés${NBSP}:`),qb('deux longs'),qb('et deux courts.'),qb(`Quelle figure${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4',tqa('A'),tqa('quatre')],['2',tqa('B'),tqa('deux')],['3',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra(`Je fais le tour${NBSP}:`),ra('un, deux, trois,'),ra('quatre coins.'),ra('Quatre sommets.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['un carré',tqb('A'),tqb('carré')],['un rectangle',tqb('B'),tqb('rectangle')],['un triangle',tqb('C'),tqb('triangle')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Quatre côtés,'),rb('deux longs'),rb(`et deux courts${NBSP}:`),rb("c'est un rectangle."),rb('Le carré, lui,'),rb('a quatre côtés'),rb('pareils.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTroisB3+.7,'Côtés<br>et sommets');
  return { clips,FIN,titre:'Les cerfs-volants de Noémie',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,co,so,to,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
