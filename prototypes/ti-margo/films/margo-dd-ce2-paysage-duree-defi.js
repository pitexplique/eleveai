/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 52 : « Le vernis du luthier » (micro ce2_duree_defi), 13/12/2026.
   Voix (« go » du 13/12, retouche Q2 « midi » 4064dd05e) : manim/voix/margo-dd-ce2-duree-defi-paysage.json.
   Antoine, luthier. Leçon : pour comparer, tout en minutes : 1 h 10 = 60 + 10 = 70 min ; 70 min < 75 min ; défi : je relis la question.
   Q1 : ponçage 1 h 20, collage 65 min, cordes 1 h 15 : le plus long ? → A (80 > 75 > 65). Q2 : 4 couches de 45 min à partir de 9 h : A 12 h 45, B 11 h 15, C 12 h → C
   (4 × 45 = 180 min = 3 h ; 9 h + 3 h = 12 h, midi ; 11 h 15 = 3 couches). Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd52P.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd52PE(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
  horlogeDO(c,x,y,r,{...o,vis:{...(o.vis||{}),m:0}}); const z=o.z??1; if(z<=0||v<=0) return;
  let nm=o.nm??null; if(o.h!=null) nm=((o.m||0)%60)/5; if(nm==null) return;
  const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineCap='round';
  const a=(nm%12)/12*2*Math.PI, L=r*.84*Math.min(1,v), lw=r*.045, lu=Math.min(1,(o.lueur&&o.lueur.m)||0);
  if(lu>0){ c.save(); c.globalAlpha=.55*lu; c.strokeStyle='#ffd43b'; c.lineWidth=lw*3; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
  c.strokeStyle='#f76707'; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.12,Math.cos(a)*r*.12); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill();
  const nb=o.nb||{}, nbr=o.nombres||'tous', n0=(Math.round(nm)%12)||12;
  /* le chiffre montré par la grande aiguille repasse DEVANT elle (sinon elle le cache) */
  if(nbr!=='aucun'&&Math.abs(nm-Math.round(nm))<.45&&!(nb[n0]>.05)&&(nbr==='tous'||n0%3===0)){ const t=(n0%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, tl=r*(nbr==='quarts'?.26:.2);
    c.fillStyle=o.fond||'#fffdf5'; c.beginPath(); c.arc(px,py,tl*.62,0,7); c.fill();
    c.fillStyle='#212529'; c.font=`800 ${Math.round(tl)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n0),px,py+r*.01); } for(const n in nb){ const l=Math.min(1,nb[n]||0); if(l<=.05) continue; const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72;
    c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill();
    c.fillStyle='#c92a2a'; c.font=`800 ${Math.round(r*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),px,py+r*.01); }
  c.restore(); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneDd52PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Une guitare (corps en 8, rosace, manche) ; vernis = 0..1 brillance */
function guitareDd52PE(c,x,y,s=1,rot=0,vernis=0){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s);
  c.fillStyle='#5c3d1e'; c.fillRect(-14,-330,28,220); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-22,-380,44,60,8); c.fill();
  c.fillStyle=vernis>0?`rgb(${226-20*vernis},${150-10*vernis},${70})`:'#e9b96e'; c.beginPath(); c.arc(0,-70,75,0,7); c.arc(0,40,100,0,7); c.fill();
  c.strokeStyle='#8a5a12'; c.lineWidth=5; c.beginPath(); c.arc(0,-70,75,0,7); c.stroke(); c.beginPath(); c.arc(0,40,100,0,7); c.stroke();
  c.fillStyle='#3b2412'; c.beginPath(); c.arc(0,-20,30,0,7); c.fill(); c.fillStyle='#5c3d1e'; c.fillRect(-40,80,80,16);
  c.strokeStyle='#dee2e6'; c.lineWidth=2; for(let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(i*6,-370); c.lineTo(i*6,88); c.stroke(); }
  if(vernis>0){ c.fillStyle=`rgba(255,255,255,${.35*vernis})`; c.beginPath(); c.ellipse(-40,20,18,50,.3,0,7); c.fill(); }
  c.restore(); }
/* Un violon accroché au mur */
function violonDd52PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#3b2412'; c.fillRect(-7,-150,14,90);
  c.fillStyle='#a0522d'; c.beginPath(); c.ellipse(0,-40,40,34,0,0,7); c.ellipse(0,30,50,44,0,0,7); c.fill(); c.fillStyle='#3b2412'; c.fillRect(-4,-30,8,70); c.restore(); }
/* ANTOINE, le luthier : chemise, tablier de cuir, pinceau à la main */
function antoineDd52PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-240,36,206,8); c.roundRect(4,-240,36,206,8); c.fill();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-56,-430,112,210,26); c.fill();
  c.fillStyle='#8a5a12'; c.beginPath(); c.roundRect(-48,-380,96,250,14); c.fill(); c.fillStyle='#6b4423'; c.fillRect(-30,-290,60,40);
  c.strokeStyle='#74c0fc'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-44,-405); c.lineTo(-80,-300); c.moveTo(44,-405); c.lineTo(86,-350); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,16,0,7); c.arc(90,-346,16,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=7; c.beginPath(); c.moveTo(96,-350); c.lineTo(140,-400); c.stroke(); c.fillStyle='#f59f00'; c.beginPath(); c.ellipse(146,-408,10,16,.7,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,-506,42,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une étiquette de bois (l'établi) : le nom du travail, en clair */
function etiquetteBoisDd52PE(c,cx,y,w,h,on=0){ c.fillStyle=on>0?'#ffe066':'#e9c46a'; c.strokeStyle='#8a5a12'; c.lineWidth=5; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,16); c.fill(); c.stroke();
  c.fillStyle='#8a5a12'; c.beginPath(); c.arc(cx-w/2+22,y,8,0,7); c.fill(); }

FILMS['duree-defi']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':8.24,'01-minutes':8.8,'02-comparer':4.74,'03-defi':5.24,'04-question':16.49,'04b-reponse':14.595,
    '05-question':22.925,'05b-reponse':13.97,'06-appris':7.755,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-minutes':1.2,'02-comparer':1.2,'03-defi':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,c3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:80px;} #carte .q{font-size:37px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAnt0=m0('Antoine'), tLuth0=m0('luthier'), tGuit0=m0('guitares'), tViol0=m0('violons'), tDuree0=m0('durée');
  const m1=(w,k=1)=>mot('01-minutes',w,k), tComp1=m1('comparer'), tMin1=m1('minutes'), tUne1=m1('Une'), tDix1=m1('dix'), t60_1=m1('soixante'), tPlus1=m1('plus'), tDix1b=m1('dix',2), t70_1=m1('soixante-dix');
  const m2=(w,k=1)=>mot('02-comparer',w,k), t70_2=m2('Soixante-dix'), tMoins2=m2('moins'), t75_2=m2('soixante-quinze');
  const m3=(w,k=1)=>mot('03-defi',w,k), tDefi3=m3('défi'), tRelit3=m3('relit'), tTout3=m3('tout'), tUnite3=m3('unité');
  const mq1=(w,k=1)=>mot('04-question',w,k), tPoncQ=mq1('ponçage'), t120Q=mq1('vingt'), tCollQ=mq1('collage'), t65Q=mq1('soixante-cinq'), tCordQ=mq1('cordes'), t115Q=mq1('quinze');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), t80R=mr1('quatre-vingts'), t75R=mr1('soixante-quinze'), t65R=mr1('soixante-cinq'), tCourtR=mr1('court'), t65Rb=mr1('soixante-cinq',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tQuatreQ2=mq2('quatre'), tVernisQ2=mq2('vernis'), t45Q2=mq2('quarante-cinq'), tNeufQ2=mq2('neuf'), tQuandQ2=mq2('Quand');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tQuatreR2=mr2('Quatre'), tFoisR2=mr2('fois'), t45R2=mr2('quarante-cinq'), t180R2=mr2('cent'), tTroisR2=mr2('trois'), tNeufR2=mr2('Neuf'),
    tPlusR2=mr2('plus'), tTroisR2b=mr2('trois',2), tMidiR2=mr2('midi'), t12R2=mr2('douze'), tOnzeR2=mr2('Onze'), tTroisR2c=mr2('trois',3), tSeulR2=mr2('seulement');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCompA=mA('comparer'), tMinA=mA('minutes'), tDefiA=mA('défi'), tRelitA=mA('relit'), tBoutA=mA('bout');
  const finTitre=tAnt0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const boite=(c,cx,y,w,h)=>{ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,26); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDd52PE(c,T,500,140,[['pour comparer',tCompA,B],['→ tout en minutes',tMinA,OR]],64,960);
      ligneDd52PE(c,T,500,290,[[H(1,20),tMinA+.5,J],['=',tMinA+.5,B],[MIN(80),tMinA+.5,J]],84,960);
      if(T>=tDefiA) etiquetteME(c,`Défi${NBSP}!`,500,430,60,{z:zz(T,tDefiA),coul:'#c92a2a'});
      ligneDd52PE(c,T,500,570,[['je relis la question',tRelitA,BL],["jusqu'au bout",tBoutA,B]],62,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=c3){ /* 03 : le défi */
      if(T>=tDefi3) etiquetteME(c,`Défi${NBSP}!`,500,120,72,{z:zz(T,tDefi3),coul:'#c92a2a'});
      ligneDd52PE(c,T,500,320,[['je relis la question',tRelit3,BL]],80,960);
      ligneDd52PE(c,T,500,500,[['tout en minutes',tTout3,OR]],80,960);
      tab.maj(); return; }
    if(T>=c1){ /* 01 et 02 : 1 h 10 = 70 min < 75 min */
      etiquetteME(c,H(1,10),280,110,72,{z:zz(T,c1+.1),coul:BLEU,lueur:T>=tUne1&&T<t70_1?1:0});
      etiquetteME(c,MIN(75),720,110,72,{z:zz(T,c1+.3),coul:ORANGE,lueur:T>=t75_2?1:0});
      if(T>=tComp1) ligneDd52PE(c,T,500,250,[['tout en minutes',tMin1,B]],60,960);
      ligneDd52PE(c,T,500,400,[[H(1,10),tUne1,BL],['=',t60_1,B],['60',t60_1,J],['+',tPlus1,B],['10',tDix1b,J],['=',t70_1,B],[MIN(70),t70_1,OK]],84,1000);
      if(T>=c2) ligneDd52PE(c,T,500,580,[[MIN(70),t70_2,OK],['<',tMoins2,B],[MIN(75),t75_2,OR]],100,1000);
      tab.maj(); return; }
    /* l'accroche : l'atelier, les violons au mur, la guitare, Antoine */
    c.fillStyle='#f3d9a4'; c.fillRect(-120,10,1240,700); c.fillStyle='#e0b96a'; for(let x=-120;x<1120;x+=110) c.fillRect(x,10,5,520);
    c.fillStyle='#8a5a12'; c.fillRect(-120,530,1240,40); c.fillStyle='#a0522d'; c.fillRect(-120,570,1240,150);
    for(let i=0;i<3;i++) violonDd52PE(c,40+i*130,250,1.1);
    guitareDd52PE(c,470,430,.85,-1.25,T>=tLuth0?U(T,tLuth0,tLuth0+5):0);
    antoineDd52PE(c,860,720,.88);
    if(T>=tAnt0) etiquetteME(c,'Antoine',860,70,60,{z:zz(T,tAnt0),coul:BLEU});
    if(T>=tLuth0) etiquetteME(c,'luthier',860,160,54,{z:zz(T,tLuth0),coul:ORANGE});
    if(T>=tViol0) etiquetteME(c,'les violons',170,410,52,{z:zz(T,tViol0),coul:'#212529'});
    if(T>=tDuree0) etiquetteME(c,'chaque étape a sa durée',420,650,46,{z:zz(T,tDuree0),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 : ponçage 1 h 20, collage 65 min, cordes 1 h 15 ; réponse A */
  function question1(c,T){ const enR=T>=r1;
    const rangs=[['A','ponçage',[[H(1,20),tPoncQ+.6,J],['=',t80R,B],[MIN(80),t80R,OK]],80,tPoncQ],
      ['B','collage',[[MIN(65),t65Q,J]],250,tCollQ],
      ['C','cordes',[[H(1,15),t115Q,J],['=',t75R,B],[MIN(75),t75R,OK]],420,tCordQ]];
    for(const [l,nom,parts,y,t] of rangs){ if(T<t&&!enR) continue;
      const on=enR&&((l==='A'&&T>=tA1)||(l==='B'&&T>=t65R&&T<tCourtR+1));
      etiquetteBoisDd52PE(c,215,y,360,70,on?1:0); ecrire(c,`${l} · ${nom}`,230,y+2,46,'#3b2412');
      ligneDd52PE(c,T,215,y+85,enR?parts:[parts[0]],66,560); }
    if(enR&&T>=t65Rb) ligneDd52PE(c,T,215,640,[['80',t65Rb,OK],['>',t65Rb,B],['75',t65Rb,OK],['>',t65Rb,B],['65',t65Rb,RG]],70,560);
    if(enR&&T>=tCourtR&&T<t65Rb) ligneDd52PE(c,T,215,640,[['65 min',tCourtR,RG],['le plus court',tCourtR,B]],54,560);
  }
  /* Q2 : 4 couches de 45 min à partir de 9 h ; réponse C : 12 h, midi */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){ if(T>=tQuatreQ2) ligneDd52PE(c,T,215,70,[['4 couches',tQuatreQ2,B],['de vernis',tVernisQ2,B]],56,560);
      if(T>=t45Q2) ligneDd52PE(c,T,215,150,[[MIN(45),t45Q2,OR],['chacune',t45Q2+.4,B]],56,560);
      if(T>=tNeufQ2) ligneDd52PE(c,T,215,230,[['début',tNeufQ2,B],[H(9),tNeufQ2,BL]],56,560);
      guitareDd52PE(c,262,400,.78,-1.45,U(T,tVernisQ2,tVernisQ2+6)); /* guitare agrandie, entière dans le tableau ; pastilles 1-4 en ligne dessous, « fin ? » sous la 4 (correction HD) */
      for(let i=0;i<4;i++) if(T>=tQuatreQ2+i*.3){ const px=70+i*95; c.fillStyle='#f59f00'; c.beginPath(); c.arc(px,540,32,0,7); c.fill(); ecrire(c,String(i+1),px,542,40,'#3b2412'); }
      if(T>=tQuandQ2) etiquetteME(c,'fin ?',355,635,50,{z:zz(T,tQuandQ2),coul:'#c2255c',lueur:1}); return; }
    ligneDd52PE(c,T,215,75,[['4',tQuatreR2,J],['×',tFoisR2,B],['45',t45R2,OR],['=',t180R2,B],[MIN(180),t180R2,OK]],64,560);
    if(T>=tTroisR2) ligneDd52PE(c,T,215,170,[[MIN(180),tTroisR2,OK],['=',tTroisR2,B],[H(3),tTroisR2,J]],66,560);
    if(T>=tNeufR2) ligneDd52PE(c,T,215,270,[[H(9),tNeufR2,BL],['+',tPlusR2,B],[H(3),tTroisR2b,J],['=',tMidiR2,B],[H(12),t12R2,OK]],66,560);
    if(T>=tMidiR2){ boite(c,215,375,260,96); ligneDd52PE(c,T,215,377,[['midi',tMidiR2,'#fff']],70,230); }
    if(T>=tOnzeR2) ligneDd52PE(c,T,215,500,[[H(11,15),tOnzeR2,RG,tTroisR2c]],64,560);
    if(T>=tTroisR2c) ligneDd52PE(c,T,215,590,[['3 couches',tTroisR2c,B],['seulement',tSeulR2,B]],56,560);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Quel travail dure'),qa(`le plus longtemps${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Antoine passe quatre'),qb("couches de vernis, l'une"),qb("après l'autre. Chacune"),qb('sèche quarante-cinq'),qb('minutes. Il commence à'),qb('neuf heures. Quand la'),qb(`dernière est-elle sèche${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`ponçage ${H(1,20)}`,tqa('A'),tqa('vingt')],[`collage ${MIN(65)}`,tqa('B'),tqa('minutes')],[`cordes ${H(1,15)}`,tqa('C'),tqa('quinze')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE(`${H(1,20)} = ${MIN(80)}`,[t80R,t80R,t80R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(12,45),tqb('A'),tqb('quarante-cinq',2)],[H(11,15),tqb('B'),tqb('quinze')],[H(12),tqb('C'),tqb('heures',4)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`${H(12)}, midi`,[tMidiR2,tMidiR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t75_2+.8,`Défi<br>des durées`);
  return { clips,FIN,titre:'Le vernis du luthier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,c1,c2,c3,q1,r1,q2,r2,ap,f],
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
