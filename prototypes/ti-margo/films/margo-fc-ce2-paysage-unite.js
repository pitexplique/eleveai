/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 30 : « Les quiches de la traiteuse » (micro ce2_fraction_unite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-unite-paysage.json.
   Agathe, traiteuse, coupe une grande quiche : la quiche entière = l'unité ; 4 parts égales = 4 quarts ; des parts pas égales ne sont pas des quarts.
   Q1 : une quiche en sixièmes ? A 6 parts égales, B 6 parts pas égales, C 5 parts égales → A.
   Q2 : quiche en huitièmes, 3 parts servies, 5 sur le plat ; combien de huitièmes pour la quiche entière ? A 3, B 8, C 5 → B (3 + 5 = 8).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc30P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc30PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Une part de quiche (secteur de a0 sur da) : (x, y) = la pointe, r = le rayon ; pâte dorée, appareil jaune, lardons et ciboulette */
function partQuicheFc30PE(c,x,y,r,a0,da,{lueur=0}={}){
  const sect=(rr)=>{ c.beginPath(); c.moveTo(x,y); c.arc(x,y,rr,a0,a0+da); c.closePath(); };
  if(lueur>0){ sect(r); c.strokeStyle=`rgba(255,212,59,${.95*lueur})`; c.lineWidth=r*.14; c.lineJoin='round'; c.stroke(); }
  sect(r); c.fillStyle='#c8862e'; c.fill();
  sect(r*.88); c.fillStyle='#ffe066'; c.fill();
  const n=Math.max(1,Math.round(da/(Math.PI/5)));
  for(let k=0;k<n;k++) for(const [rr,dd,col,s] of [[.35,.1,'#e8590c',.055],[.62,-.12,'#c92a2a',.05],[.5,.22,'#2f9e44',.035],[.75,.05,'#e8590c',.045]]){
    const a=a0+da*(k+.5)/n+dd*(da/n); c.fillStyle=col; c.beginPath(); c.arc(x+Math.cos(a)*r*rr,y+Math.sin(a)*r*rr,r*s,0,7); c.fill(); }
  sect(r); c.strokeStyle='#7a4a1d'; c.lineWidth=Math.max(4,r*.03); c.lineJoin='round'; c.stroke(); }
/* Une quiche entière partagée : angles = [degrés de chaque part] (égales ou pas) ; ecarte(i) → décalage de la part i ; lueur(i) ; cache(i) → part absente */
function quicheFc30PE(c,x,y,r,angles,{ecarte=()=>0,lueur=()=>0,cache=()=>false,z=1,depl=()=>null}={}){ if(z<=0) return; const R=r*Math.min(1.12,z);
  let a0=-Math.PI/2;
  angles.forEach((d,i)=>{ const da=d*Math.PI/180, am=a0+da/2, e=ecarte(i)*R*.12; let px=x+Math.cos(am)*e, py=y+Math.sin(am)*e;
    const D=depl(i); if(D){ px+=D[0]; py+=D[1]; }
    if(!cache(i)) partQuicheFc30PE(c,px,py,R,a0,da,{lueur:lueur(i)}); a0+=da; }); }
/* La quiche entière, pas encore coupée */
function quicheEntiereFc30PE(c,x,y,r,z=1){ if(z<=0) return; const R=r*Math.min(1.12,z);
  c.fillStyle='#c8862e'; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
  c.strokeStyle='#a5681f'; c.lineWidth=R*.05; for(let i=0;i<24;i++){ const a=i*Math.PI/12; c.beginPath(); c.arc(x+Math.cos(a)*R*.94,y+Math.sin(a)*R*.94,R*.04,0,7); c.stroke(); }
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(x,y,R*.88,0,7); c.fill();
  for(let i=0;i<22;i++){ const a=i*2.4, d=R*(.12+.68*((i*37)%10)/10); c.fillStyle=['#e8590c','#c92a2a','#2f9e44'][i%3]; c.beginPath(); c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,R*(i%3===2?.03:.045),0,7); c.fill(); }
  c.strokeStyle='#7a4a1d'; c.lineWidth=Math.max(4,R*.03); c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); }
/* Une assiette blanche vue de dessus */
function assietteFc30PE(c,x,y,r){ c.fillStyle='#f1f3f5'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.stroke();
  c.strokeStyle='#dee2e6'; c.beginPath(); c.arc(x,y,r*.72,0,7); c.stroke(); }
/* Une lettre de choix dans un rond */
function lettreFc30PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,36,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,48,'#212529'); }
/* Un trait rouge qui barre (de (x0,y0) à (x1,y1)), u de 0 à 1 */
function barreFc30PE(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=12; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* AGATHE, la traiteuse : toque blanche, veste blanche à boutons, tablier gris, un couteau de cuisine */
function agatheFc30PE(c,x,yBas,s=1,{couteau=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-56,-430,112,240,26); c.fill(); c.stroke();
  c.fillStyle='#868e96'; for(const yy of [-400,-370,-340]){ c.beginPath(); c.arc(-14,yy,5,0,7); c.arc(14,yy,5,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-50,-320,100,190,12); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-320); c.lineTo(-30,-400); c.moveTo(40,-320); c.lineTo(30,-400); c.stroke();
  const a=Math.sin(couteau*Math.PI*2)*.15;
  c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-92,-300); c.moveTo(44,-405); c.lineTo(70,-285); c.stroke();
  c.save(); c.translate(-92,-296); c.rotate(-.5+a); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-10,-40,20,52,6); c.fill();
  c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-10,-40); c.lineTo(10,-40); c.lineTo(4,-150); c.lineTo(-10,-110); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-92,-298,17,0,7); c.arc(70,-280,17,0,7); c.fill();
  c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#5c3317'; c.beginPath(); c.arc(0,-500,45,Math.PI*.95,Math.PI*2.05); c.fill(); c.beginPath(); c.ellipse(-36,-470,12,30,.2,0,7); c.ellipse(36,-470,12,30,-.2,0,7); c.fill();
  /* la toque */
  c.fillStyle='#ffffff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-560,80,34,6); c.fill(); c.stroke();
  c.beginPath(); c.arc(-26,-580,28,0,7); c.arc(0,-596,32,0,7); c.arc(26,-580,28,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-38,-584,76,40,6); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-494,40,.2,Math.PI-.2); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-496,5,0,7); c.arc(14,-496,5,0,7); c.fill();
  c.strokeStyle='#7a2e0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La cuisine du traiteur : faïence, plan en inox, four, plats du buffet */
function cuisineFc30PE(c,{four=1}={}){ c.fillStyle='#e7f5ff'; c.fillRect(-120,-60,1300,820);
  c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=3; for(let x=-120;x<1180;x+=60){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,470); c.stroke(); } for(let y=-60;y<470;y+=60){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
  /* le four, à gauche */
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-60,120,230,330,14); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-40,190,190,200,10); c.fill();
  c.fillStyle=`rgba(255,146,43,${.55*four})`; c.beginPath(); c.roundRect(-28,202,166,176,8); c.fill();
  c.fillStyle='#ced4da'; c.fillRect(-40,150,190,16);
  /* le plan en inox */
  const g=c.createLinearGradient(0,470,0,720); g.addColorStop(0,'#dee2e6'); g.addColorStop(1,'#868e96'); c.fillStyle=g; c.fillRect(-120,470,1300,300);
  c.fillStyle='#f8f9fa'; c.fillRect(-120,462,1300,14);
  /* deux plats du buffet, au bord droit du plan */
  c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(745,640,95,30,0,0,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.stroke();
  for(let i=0;i<5;i++){ c.fillStyle=i%2?'#ff922b':'#69db7c'; c.beginPath(); c.arc(690+i*28,628,15,0,7); c.fill(); } }

FILMS['unite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.99,'01-unite':5.24,'02-parts':7.08,'03-tout':7.55,'04-question':12.095,'04b-reponse':12.325,
    '05-question':16.01,'05b-reponse':13.43,'06-appris':9.93,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-unite':1.0,'02-parts':1.0,'03-tout':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,un,pa,to,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAgathe0=m0('Agathe'), tTraiteuse0=m0('traiteuse'), tPlats0=m0('plats'), tCoupe0=m0('coupe'), tQuiche0=m0('quiche');
  const m1=(w,k=1)=>mot('01-unite',w,k), tQuiche1=m1('quiche'), tUnite1=m1("l'unité"), tTout1=m1('tout'), tUne1=m1('Une');
  const m2=(w,k=1)=>mot('02-parts',w,k), tCoupe2=m2('coupe'), tQuatre2=m2('quatre'), tParts2=m2('parts'), tEgales2=m2('égales'), tToutes2=m2('toutes'), tTaille2=m2('taille'),
    tChaque2=m2('Chaque'), tUn2=m2('un'), tQuart2=m2('quart');
  const m3=(w,k=1)=>mot('03-tout',w,k), tQuatre3=m3('Quatre'), tQuarts3=m3('quarts'), tCest3=m3("c'est"), tMais3=m3('Mais'), tPas3=m3('pas'), tQuarts3b=m3('quarts',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tSixiemesQ=mq1('sixièmes'), tLaquelleQ=mq1('Laquelle');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tSixR=mr1('Six'), tEgalesR=mr1('égales'), tSixiemeR=mr1('sixième'), tBR=mr1('B',1), tPasR=mr1('pas'),
    tCR=mr1('C'), tCinqR=mr1('cinq'), tCinquiemesR=mr1('cinquièmes');
  const mq2=(w,k=1)=>mot('05-question',w,k), tQuicheQ2=mq2('quiche'), tHuitiemesQ2=mq2('huitièmes'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tToutesR2=mr2('toutes'), tTroisR2=mr2('trois'), tPlusR2=mr2('plus'), tCinqR2=mr2('cinq'), tHuitR2=mr2('huit'),
    tHuit2R2=mr2('huit',2), tHuitiemesR2=mr2('huitièmes'), tServiesR2=mr2('servies'), tResteesR2=mr2('restées');
  const mA=(w,k=1)=>mot('06-appris',w,k), tUniteA=mA("L'unité"), tToutA=mA('tout'), tPartageA=mA('partage'), tEgalesA=mA('égales'), tQuatreA=mA('quatre'), tUnA=mA('un');
  const finTitre=tAgathe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';
  const Q4=[90,90,90,90], Q6=[60,60,60,60,60,60], Q6i=[150,20,95,25,50,20], Q5=[72,72,72,72,72], Q8=[45,45,45,45,45,45,45,45];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc30PE(c,T,500,200,[["l'unité",tUniteA,J],['=',tToutA,B],['le tout',tToutA,B]],76);
      ligneFc30PE(c,T,500,340,[['des parts',tPartageA,B],['ÉGALES',tEgalesA,OK]],76);
      ligneFc30PE(c,T,500,480,[[`4${NBSP}quarts`,tQuatreA,J],['=',tUnA,B],['1',tUnA,OK]],76);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=to){ /* 03 : 4 quarts = 1 quiche ; des parts pas égales, ce ne sont pas des quarts */
      ligneFc30PE(c,T,300,90,[[`4${NBSP}quarts`,tQuatre3,J],['=',tCest3,B],[`1${NBSP}quiche`,tCest3,OK]],84,580);
      quicheFc30PE(c,300,400,215,Q4,{ecarte:()=>1-douxE(entreE(T,to,to+.8)),lueur:()=>T>=tCest3?.8:0});
      if(T>=tMais3){ const z=zoom(T,tMais3,.4); quicheFc30PE(c,800,400,170,[180,60,60,60],{z});
        barreFc30PE(c,650,250,950,550,(T-tPas3)/.4); }
      if(T>=tQuarts3b) etiquetteME(c,'pas des quarts',800,662,54,{z:zoom(T,tQuarts3b,.45),coul:'#c92a2a'});
      tab.maj(); return; }
    if(T>=pa){ /* 02 : 4 parts égales ; un quart */
      const cx=330, cy=400, R=225;
      const coupe=entreE(T,tCoupe2,tQuatre2+.3);
      if(T<tQuatre2-.05){ quicheEntiereFc30PE(c,cx,cy,R);
        c.strokeStyle='#495057'; c.lineWidth=7; c.setLineDash([16,12]);
        const u1=Math.min(1,coupe*2), u2=Math.max(0,coupe*2-1);
        if(u1>0){ c.beginPath(); c.moveTo(cx,cy-R); c.lineTo(cx,cy-R+2*R*u1); c.stroke(); }
        if(u2>0){ c.beginPath(); c.moveTo(cx-R,cy); c.lineTo(cx-R+2*R*u2,cy); c.stroke(); }
        c.setLineDash([]); }
      else quicheFc30PE(c,cx,cy,R,Q4,{ecarte:()=>.6,lueur:(i)=>i===0&&T>=tChaque2?1:0});
      /* « toutes de la même taille » : le contour d'une part tourne et se pose sur chacune */
      if(T>=tToutes2&&T<tChaque2){ const v=Math.min(3,(T-tToutes2)/((tTaille2+.5-tToutes2)/3)), a0=-Math.PI/2+v*Math.PI/2, e=R*.072;
        const am=a0+Math.PI/4, px=cx+Math.cos(am)*e, py=cy+Math.sin(am)*e;
        c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([18,10]); c.beginPath(); c.moveTo(px,py); c.arc(px,py,R,a0,a0+Math.PI/2); c.closePath(); c.stroke(); c.setLineDash([]); }
      if(T>=tQuatre2) etiquetteME(c,'4 parts égales',330,70,60,{z:zoom(T,tQuatre2,.45),coul:BLEU});
      if(T>=tUn2){ etiquetteME(c,'1 quart',800,230,62,{z:zoom(T,tUn2,.45),coul:ROSE,lueur:1});
        fractionE(c,1,4,800,440,96,{coul:J,z:zoom(T,tQuart2,.4)}); }
      tab.maj(); return; }
    if(T>=un){ /* 01 : la quiche entière = l'unité */
      quicheEntiereFc30PE(c,330,410,235,zoom(T,un,.4));
      ligneFc30PE(c,T,500,80,[[`1${NBSP}quiche`,tQuiche1,J],['=',tUnite1,B],["l'unité",tUnite1,OK]],86);
      if(T>=tTout1) etiquetteME(c,'le tout',800,410,64,{z:zoom(T,tTout1,.45),coul:VERT,lueur:T>=tUne1?1:0});
      tab.maj(); return; }
    /* l'accroche : la cuisine, Agathe et la grande quiche */
    cuisineFc30PE(c,{four:T<tQuiche0?1:.4});
    if(T>=tQuiche0){ const u=douxE(entreE(T,tQuiche0-.3,tQuiche0+.6)); quicheEntiereFc30PE(c,60+(440-60)*u,300+(330-300)*u,160); }
    agatheFc30PE(c,880,700,.95,{couteau:T>=tCoupe0?T*1.4:0});
    if(T>=tAgathe0) etiquetteME(c,'Agathe',620,80,62,{z:zoom(T,tAgathe0,.45),coul:BLEU});
    if(T>=tTraiteuse0) etiquetteME(c,'traiteuse',620,180,58,{z:zoom(T,tTraiteuse0,.45),coul:ORANGE});
    tab.maj();
  }
  /* Q1 : trois quiches l'une sous l'autre à gauche, A (6 égales), B (6 pas égales), C (5 égales) ; les réponses à droite de chacune */
  function question1(c,T){ const enR=T>=r1, Y=[190,397,604], r=93, x=enR?165:192;
    const lu=(k)=>enR&&((k===0&&T>=tSixR&&T<tBR)||(k===1&&T>=tBR&&T<tCR)||(k===2&&T>=tCR));
    [[Q6,'A'],[Q6i,'B'],[Q5,'C']].forEach(([ang,L],k)=>{ if(T>=mq1(L)||enR){ quicheFc30PE(c,x,Y[k],r,ang,{z:enR?1:zoom(T,mq1(L),.4),lueur:()=>lu(k)?.9:0}); lettreFc30PE(c,L,enR?18:54,Y[k],{lueur:lu(k)}); } });
    if(!enR){ if(T>=tSixiemesQ) etiquetteME(c,'en sixièmes ?',270,42,46,{z:zoom(T,tSixiemesQ,.45),coul:ROSE,lueur:1}); return; }
    const zz=(t)=>Math.min(1.06,zoom(T,t,.4));
    if(T>=tSixR){ ecrire(c,'6 parts',352,Y[0]-26,42*zz(tSixR),OK); ecrire(c,'égales',352,Y[0]+26,42*zz(tEgalesR),OK); }
    if(T>=tSixiemeR) fractionE(c,1,6,468,Y[0],44,{coul:J,z:zoom(T,tSixiemeR,.4)});
    if(T>=tPasR){ ecrire(c,'pas',352,Y[1]-26,42*zz(tPasR),RG); ecrire(c,'égales',352,Y[1]+26,42*zz(tPasR),RG); }
    if(T>=tCinqR) ecrire(c,'5 parts',352,Y[2],42*zz(tCinqR),RG);
    if(T>=tCinquiemesR) fractionE(c,1,5,468,Y[2],44,{coul:J,z:zoom(T,tCinquiemesR,.4)});
  }
  /* Q2 : la quiche en huitièmes, 3 parts dans les assiettes, 5 sur le plat ; réponse : 3 + 5 = 8 */
  const PL=[[108,588],[270,588],[432,588]];
  function question2(c,T){ const enR=T>=r2, cx=270, cy=215, R=165;
    const ret=enR?douxE(entreE(T,tToutesR2-.2,tToutesR2+.7)):0;
    /* les 3 parts servies (n° 0, 1, 2) quittent le plat pour les assiettes */
    const sortie=enR?1-ret:douxE(entreE(T,tHuitiemesQ2+.2,tHuitiemesQ2+1.2));
    const vers=(i)=>{ const am=-Math.PI/2+(i+.5)*Math.PI/4, [px,py]=PL[i]; const tx=px-Math.cos(am)*R*.55-cx, ty=py-Math.sin(am)*R*.55-cy; return [tx*sortie,ty*sortie]; };
    if(sortie>0) PL.forEach(([px,py])=>assietteFc30PE(c,px,py,80));
    if(T>=tQuicheQ2||enR) quicheFc30PE(c,cx,cy,R,Q8,{z:enR?1:zoom(T,tQuicheQ2,.4),ecarte:()=>.35,depl:(i)=>i<3?vers(i):null,
      lueur:(i)=>enR&&T>=tHuit2R2&&T<tServiesR2?.9:(T>=tServiesR2&&i<3?.9:(T>=tResteesR2&&i>=3?.9:0))});
    if(!enR){ if(T>=tCombienQ2) etiquetteME(c,'? huitièmes',270,437,52,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1}); return; }
    ligneFc30PE(c,T,270,470,[['3',tTroisR2,J],['+',tPlusR2,B],['5',tCinqR2,'#74c0fc'],['=',tHuitR2,B],['8',tHuitR2,OK]],92,470);
    ligneFc30PE(c,T,270,580,[[`8${NBSP}huitièmes`,tHuit2R2,OK]],74,470);
    ligneFc30PE(c,T,270,665,[['=',tHuitiemesR2+.3,B],[`1${NBSP}quiche`,tHuitiemesR2+.3,B]],74,470);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Un client veut'),qa('une quiche coupée'),qa('en sixièmes.'),qa('Laquelle Agathe'),qa(`doit-elle lui donner${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Cette quiche est'),qb('coupée en huitièmes.'),qb('Combien de huitièmes'),qb('faut-il pour faire'),qb(`la quiche entière${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la quiche A',tqa('A'),tqa('A')],['la quiche B',tqa('B'),tqa('B')],['la quiche C',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE(`6${NBSP}parts égales`,[tSixR,tEgalesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois')],['8',tqb('B'),tqb('huit')],['5',tqb('C'),tqb('cinq')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE(`8${NBSP}huitièmes`,[tHuit2R2,tHuitiemesR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuart2+.8,"L'unité<br>et les quarts");
  return { clips,FIN,titre:'Les quiches de la traiteuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,un,pa,to,q1,r1,q2,r2,ap,f],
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
