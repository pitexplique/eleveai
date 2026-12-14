/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 69 : « Les losanges du marqueteur » (micro ce2_figure_losange), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-losange-paysage.json.
   Théo, marqueteur (tablier, loupe sur le front), colle des lamelles de bois clair et foncé en losanges sur le dessus d'une boîte.
   Losange : 4 côtés de même longueur (même petit trait) ; écrasé, il reste un losange : 2 angles pointus, 2 larges ; le carreau des cartes.
   Q1 : un losange a-t-il forcément des angles droits ? A oui les quatre, B oui deux seulement, C non pas forcément → C (l'équerre laisse un jour ; 4 angles droits : un carré).
   Q2 : quelle pièce est un losange ? A 4 côtés de 3 cm, B 2 côtés de 5 cm + 2 de 3 cm, C 3 côtés de 4 cm → A.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp69P.
   ============================================================ */

function traitsGp69P(c,A,B,n,{t=26,ecart=16,coul='#e03131',lw=8,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
function etiquette2Gp69P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Les sommets d'un losange de centre (cx, cy), de côté s, d'angle « al » degrés aux bouts de la diagonale horizontale ; dans l'ordre gauche, haut, droite, bas */
function losPtsGp69P(cx,cy,s,al){ const d1=s*Math.cos(al*Math.PI/360), d2=s*Math.sin(al*Math.PI/360); return [[cx-d1,cy],[cx,cy-d2],[cx+d1,cy],[cx,cy+d2]]; }
/* Le jour entre l'équerre (posée le long de S → P) et le côté S → Q, éclairé en jaune */
function jourGp69P(c,S,P,Q,u,r=120){ const a=Math.atan2(-(P[1]-S[1]),P[0]-S[0])*180/Math.PI, aq=Math.atan2(-(Q[1]-S[1]),Q[0]-S[0])*180/Math.PI;
  let d=aq-a; while(d>180) d-=360; while(d<-180) d+=360; const sens=d>0?1:-1;
  equerreFA(c,S[0],S[1],{a,sens,L1:200,L2:150,z:u,lueurCoin:1});
  const t1=-(a+90*sens)*Math.PI/180, t2=-aq*Math.PI/180; let e=t2-t1; while(e>Math.PI) e-=2*Math.PI; while(e<-Math.PI) e+=2*Math.PI;
  c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,u)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,t1,t1+e,e<0); c.closePath(); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.arc(S[0],S[1],r,t1,t1+e,e<0); c.stroke(); }
/* Un losange en bois (clair ou foncé) avec ses veines */
function losBoisGp69P(c,pts,{clair=true,lw=10,alpha=1,lueur={}}={}){ figureFA(c,pts,{coul:clair?'#f3d19c':'#8b5a2b',trait:'#5c3d1e',lw,alpha,lueurCotes:lueur});
  c.save(); c.globalAlpha=.35*alpha; c.strokeStyle=clair?'#c08a4a':'#5c3d1e'; c.lineWidth=3; const [gx,gy]=centreFA(pts);
  for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(gx-60,gy+k*14); c.quadraticCurveTo(gx,gy+k*14-10,gx+60,gy+k*14); c.stroke(); } c.restore(); }
/* L'atelier : mur, outils au mur, établi */
function atelierGp69PE(c,ratelier=true){ c.fillStyle='#f1e3c8'; c.fillRect(-100,0,1220,720);
  if(ratelier){ c.fillStyle='#8a5a2b'; c.fillRect(-60,90,360,14); } if(ratelier) for(let k=0;k<5;k++){ c.fillStyle='#495057'; c.fillRect(-30+k*70,104,10,80); c.fillStyle='#c08a4a'; c.fillRect(-36+k*70,184,22,46); }
  c.fillStyle='#b5835a'; c.fillRect(-100,560,1220,30); c.fillStyle='#8a5a2b'; c.fillRect(-100,590,1220,130); }
/* La boîte de Théo : le dessus couvert de losanges clairs et foncés (k = 0 → 1 : les lamelles se posent) */
function boiteGp69PE(c,x,y,w,k=1){ const h=w*.55; c.fillStyle='#5c3d1e'; c.fillRect(x,y+h,w,70); c.fillStyle='#8b5a2b'; c.fillRect(x,y,w,h);
  c.save(); c.beginPath(); c.rect(x+12,y+12,w-24,h-24); c.clip(); const s=w/7; let n=0;
  for(let j=0;j<4;j++) for(let i=0;i<9;i++){ if((n++)/36>k) continue; const cx=x+i*s*.86+(j%2)*s*.43, cy=y+12+j*s*.5;
    figureFA(c,losPtsGp69P(cx,cy,s*.5,60),{coul:(i+j)%2?'#f3d19c':'#8b5a2b',trait:'#5c3d1e',lw:3,ombre:false}); }
  c.restore(); }
/* THÉO, le marqueteur, en buste derrière l'établi : tablier vert, loupe sur le front */
function theoGp69PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#e67700'; c.beginPath(); c.roundRect(-72,-250,144,250,30); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-54,-210,108,210,14); c.fill(); c.fillStyle='#237032'; c.fillRect(-30,-150,60,40);
  const lv=Math.sin(T*2.2)*6; c.strokeStyle='#e67700'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-220); c.lineTo(-110,-120+lv); c.lineTo(-150,-60); c.stroke(); c.beginPath(); c.moveTo(60,-220); c.lineTo(100,-130); c.lineTo(80,-60); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-152,-58,18,0,7); c.arc(80,-58,18,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-14,-282,28,34); c.beginPath(); c.arc(0,-320,52,0,7); c.fill();
  c.fillStyle='#7a4a1e'; c.beginPath(); c.arc(0,-334,54,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(-52,-350); c.lineTo(52,-350); c.stroke();
  c.fillStyle='rgba(165,216,255,.7)'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(-10,-362,24,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-318,6,0,7); c.arc(18,-318,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-298,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une carte à jouer avec un grand carreau rouge */
function carteCarreauGp69PE(c,x,y,w,lueur=0){ const h=w*1.45; c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,22); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,22); c.fill(); c.stroke();
  const P=[[x+w/2,y+h*.18],[x+w*.84,y+h/2],[x+w/2,y+h*.82],[x+w*.16,y+h/2]];
  if(lueur>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=30; c.lineJoin='round'; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke(); c.restore(); }
  figureFA(c,P,{coul:'#e03131',trait:'#a51d1d',lw:6,ombre:false});
  c.fillStyle='#e03131'; c.font=`900 ${w*.2}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('8',x+w*.14,y+h*.08); c.fillText('8',x+w*.86,y+h*.92); return P; }

FILMS['losange']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.75,'01-def':3.575,'02-angles':9.635,'03-carreau':4.885,'04-question':14.9,'04b-reponse':12.455,
    '05-question':18.28,'05b-reponse':14.045,'06-appris':9.795,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-def':1.2,'02-angles':1.2,'03-carreau':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,an,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:50px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTheo0=m0('Théo'), tMarq0=m0('marqueteur'), tLamelles0=m0('lamelles'), tMeubles0=m0('meubles'), tLosanges0=m0('losanges');
  const m1=(w,k=1)=>mot('01-def',w,k), tLosange1=m1('losange'), tQuatre1=m1('quatre'), tLongueur1=m1('longueur');
  const m2=(w,k=1)=>mot('02-angles',w,k), tEcrase2=m2("l'écrase"), tGardent2=m2('gardent'), tToujours2=m2('toujours'), tPointus2=m2('pointus'), tLarges2=m2('larges');
  const m3=(w,k=1)=>mot('03-carreau',w,k), tCarreau3=m3('carreau'), tLosange3=m3('losange'), tPointe3=m3('pointe');
  const mq1=(w,k=1)=>mot('04-question',w,k), tForcementQ1=mq1('forcément'), tDroitsQ1=mq1('droits');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tSeulement1=mr1('seulement'), tEgaux1=mr1('égaux'), tPointus1=mr1('pointus'), tQuand1=mr1('quand'), tCarre1=mr1('carré');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPieceQ2=mq2('pièce');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tEgaux2=mr2('égaux'), tLosange2=mr2('losange'), tB2=mr2('B'), tLongueurs2=mr2('longueurs'), tC2=mr2('C'), tTriangle2=mr2('triangle');
  const mA=(w,k=1)=>mot('06-appris',w,k), tEgauxA=mA('égaux'), tPointusA=mA('pointus'), tCarreA=mA('carré');
  const finTitre=tTheo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  const etq=(c,pts,u=1,t=30)=>{ for(let i=0;i<4;i++) traitsGp69P(c,pts[i],pts[(i+1)%4],1,{u,t}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tEgauxA) ecrire(c,`losange${NBSP}: 4 côtés égaux`,500,250,70,OR);
      if(T>=tPointusA) ecrire(c,'angles pointus ou larges',500,400,70,BL);
      if(T>=tCarreA) ecrire(c,`4 angles droits en plus${NBSP}: un carré`,500,550,58,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ca){ /* 03 : le carreau des cartes */
      atelierGp69PE(c); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-100,0,1220,720);
      carteCarreauGp69PE(c,330,80,300,T>=tCarreau3?.6+.4*Math.sin(T*5):0);
      if(T>=tLosange3) etiquetteME(c,`le carreau${NBSP}: un losange`,480,620,58,{z:zoom(T,tLosange3,.45),coul:ROUGE,lueur:1});
      if(T>=tPointe3) etiquetteME(c,'sur la pointe',870,300,52,{z:zoom(T,tPointe3,.45),coul:BLEU});
      tab.maj(); return; }
    if(T>=de){ /* 01 et 02 : le losange de bois clair ; il s'écrase en gardant ses côtés */
      atelierGp69PE(c); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-100,0,1220,720);
      const al=T>=tEcrase2?70-30*douxE(entreE(T,tEcrase2,tGardent2+.6)):70;
      const P=losPtsGp69P(500,330,360,al);
      losBoisGp69P(c,P,{lw:12,lueur:T>=tQuatre1&&T<an?{0:1,1:1,2:1,3:1}:{}});
      etq(c,P,T>=tQuatre1?entreE(T,tQuatre1,tQuatre1+.4):0);
      if(T>=tPointus2){ angleFA(c,P[0],0,Math.atan2(-(P[1][1]-P[0][1]),P[1][0]-P[0][0])*180/Math.PI,{L:1,lw:1,arc:1,r:90,sommet:false,coul:'rgba(0,0,0,0)',coulArc:'#e03131'});
        angleFA(c,P[0],0,-Math.atan2(-(P[1][1]-P[0][1]),P[1][0]-P[0][0])*180/Math.PI,{L:1,lw:1,arc:1,r:90,sommet:false,coul:'rgba(0,0,0,0)',coulArc:'#e03131'});
        angleFA(c,P[2],180,180-Math.atan2(-(P[1][1]-P[0][1]),P[1][0]-P[0][0])*180/Math.PI,{L:1,lw:1,arc:1,r:90,sommet:false,coul:'rgba(0,0,0,0)',coulArc:'#e03131'});
        angleFA(c,P[2],180,180+Math.atan2(-(P[1][1]-P[0][1]),P[1][0]-P[0][0])*180/Math.PI,{L:1,lw:1,arc:1,r:90,sommet:false,coul:'rgba(0,0,0,0)',coulArc:'#e03131'}); }
      if(T>=tLarges2){ for(const [S,b] of [[P[1],-90],[P[3],90]]){ const a1=Math.atan2(-(P[0][1]-S[1]),P[0][0]-S[0])*180/Math.PI, a2=Math.atan2(-(P[2][1]-S[1]),P[2][0]-S[0])*180/Math.PI;
        angleFA(c,S,a1,a2,{L:1,lw:1,arc:1,r:60,sommet:false,coul:'rgba(0,0,0,0)',coulArc:'#1c7ed6'}); } }
      if(T<an&&T>=tLongueur1) etiquetteME(c,'4 côtés de même longueur',500,640,58,{z:zoom(T,tLongueur1,.45),coul:BLEU,lueur:1});
      if(T>=an&&T>=tToujours2&&T<tPointus2) etiquetteME(c,'toujours un losange',500,640,58,{z:zoom(T,tToujours2,.45),coul:VERT});
      if(T>=tPointus2) etiquetteME(c,'2 angles pointus',230,640,52,{z:zoom(T,tPointus2,.45),coul:ROUGE});
      if(T>=tLarges2) etiquetteME(c,'2 angles larges',770,640,52,{z:zoom(T,tLarges2,.45),coul:BLEU});
      tab.maj(); return; }
    /* l'accroche : l'atelier, Théo, la boîte dont le dessus se couvre de losanges */
    atelierGp69PE(c);
    boiteGp69PE(c,30,360,500,T>=tLamelles0?entreE(T,tLamelles0,tLosanges0+.6):.1);
    theoGp69PE(c,840,590,1.15,{T});
    if(T>=tTheo0) etiquetteME(c,'Théo',840,70,62,{z:zoom(T,tTheo0,.45),coul:BLEU});
    if(T>=tMarq0) etiquetteME(c,'marqueteur',280,280,58,{z:zoom(T,tMarq0,.45),coul:ORANGE});
    if(T>=tLamelles0&&T<tLosanges0) etiquetteME(c,'des lamelles de bois',350,60,52,{z:zoom(T,tLamelles0,.45),coul:VERT});
    if(T>=tLosanges0) etiquetteME(c,'des losanges',420,60,58,{z:zoom(T,tLosanges0,.45),coul:ROUGE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : un losange pointu de la boîte ; l'équerre laisse un jour ; puis un losange à 4 angles droits : un carré */
  function question1(c,T){ const enR=T>=r1;
    atelierGp69PE(c); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-100,0,1220,720);
    if(enR&&T>=tQuand1){ const P=losPtsGp69P(200,320,260,90); losBoisGp69P(c,P,{lw:12}); etq(c,P);
      for(let i=0;i<4;i++) codeFA(c,P[i],P[(i+3)%4],P[(i+1)%4],{t:36,lw:6,u:entreE(T,tQuand1+.3,tQuand1+1)});
      if(T>=tCarre1) etiquetteME(c,`c'est un carré`,200,650,54,{z:zoom(T,tCarre1,.45),coul:VERT,lueur:1}); return; }
    const P=losPtsGp69P(200,330,290,50); losBoisGp69P(c,P,{lw:12,clair:false}); etq(c,P);
    if(!enR){ if(T>=tDroitsQ1) etiquetteME(c,`des angles droits${NBSP}?`,200,630,52,{z:zoom(T,tDroitsQ1,.45),coul:ROSE,lueur:1}); return; }
    jourGp69P(c,P[3],P[0],P[2],zoom(T,r1+.3,.4),110);
    if(T>=tSeulement1) etiquette2Gp69P(c,`losange${NBSP}: 4 côtés`,`égaux, c'est tout`,200,620,46,{z:zoom(T,tSeulement1,.45),coul:BLEU});
  }
  /* Q2 (x < 512) : trois pièces ; A 4 côtés de 3 cm, B 5 cm et 3 cm, C 3 côtés de 4 cm */
  const PX=40, PA=losPtsGp69P(125,112,3*PX,60);
  const PB=(()=>{ const x=10, y=360, a=5*PX, b=3*PX, d=b*Math.cos(Math.PI/3), h=b*Math.sin(Math.PI/3); return [[x+d,y-h/2],[x+d+a,y-h/2],[x+a,y+h/2],[x,y+h/2]]; })();
  const PC=(()=>{ const s=4*PX, x=40, y=650; return [[x,y],[x+s,y],[x+s/2,y-s*Math.sin(Math.PI/3)]]; })();
  function question2(c,T){ const enR=T>=r2;
    atelierGp69PE(c,false); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-100,0,1220,720);
    const okA=enR&&T>=tA2&&T<tB2;
    losBoisGp69P(c,PA,{lw:9,lueur:okA&&T>=tEgaux2?{0:1,1:1,2:1,3:1}:{}}); if(enR&&T>=tEgaux2) etq(c,PA,1,15);
    figureFA(c,PB,{coul:'#f3d19c',trait:'#5c3d1e',lw:9,lueurCotes:enR&&T>=tLongueurs2&&T<tC2?{0:1,2:1}:{}});
    figureFA(c,PC,{coul:'#8b5a2b',trait:'#5c3d1e',lw:9});
    [['A',-25,112],['B',-25,360],['C',-15,590]].forEach(([s,x,y])=>{ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke(); ecrire(c,s,x,y+2,48,'#212529'); });
    if(T>=tPieceQ2||enR){
      if(!(enR&&T>=tLosange2)) etiquette2Gp69P(c,'4 côtés',`de 3${NBSP}cm`,372,112,35,{coul:BLEU});
      else etiquette2Gp69P(c,'4 côtés égaux','un losange ✓',372,112,35,{coul:VERT,lueur:1});
      if(!(enR&&T>=tLongueurs2)) etiquette2Gp69P(c,`5${NBSP}cm, 5${NBSP}cm,`,`3${NBSP}cm, 3${NBSP}cm`,390,360,36,{coul:BLEU});
      else etiquette2Gp69P(c,'✗ 2 longueurs','différentes',400,390,32,{coul:ROUGE}); /* HD p69 : décollée de l'angle de B, sans toucher le panneau */
      if(!(enR&&T>=tTriangle2)) etiquette2Gp69P(c,'3 côtés',`de 4${NBSP}cm`,370,580,38,{coul:BLEU});
      else etiquette2Gp69P(c,`✗ 3 côtés${NBSP}:`,'un triangle',370,580,38,{coul:ROUGE}); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Un losange'),qa('a-t-il forcément'),qa(`des angles droits${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quelle pièce'),qb(`est un losange${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['oui, les quatre',tqa('A'),tqa('quatre')],['oui, deux<br>seulement',tqa('B'),tqa('seulement')],['non, pas<br>forcément',tqa('C'),tqa('forcément',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('quatre côtés égaux',[mr1('quatre'),mr1('côtés'),tEgaux1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`4 côtés de 3${NBSP}cm`,tqb('A'),tqb('centimètres')],[`2 côtés de 5${NBSP}cm,<br>2 côtés de 3${NBSP}cm`,tqb('B'),tqb('centimètres',3)],[`3 côtés de 4${NBSP}cm`,tqb('C'),tqb('centimètres',4)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE("c'est un losange",[mr2("c'est"),mr2('un'),tLosange2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tLongueur1+.6,'Le losange');
  return { clips,FIN,titre:'Les losanges du marqueteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,an,ca,q1,r1,q2,r2,ap,f],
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
