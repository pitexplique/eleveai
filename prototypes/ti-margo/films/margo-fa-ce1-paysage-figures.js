/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 01 : « Les vitraux d'Anna » (micro ce1_figure_reconnaitre), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-figures-paysage.json.
   Anna, la vitrailliste (lunettes de protection, tablier de cuir, gants), assemble des morceaux de verre de couleur.
   Les quatre figures (cercle, carré, rectangle, triangle) ; on compte les côtés ; carré : 4 côtés pareils, rectangle : 2 longs, 2 courts.
   Q1 : un morceau de verre tout penché (un rectangle) → C. Q2 : combien de triangles dans le vitrail (dont un la pointe en bas) ? 4 → B.
   Dessins communs : figureFA, rectPtsFA, cercleFA (margo-dessins-ce1-figures.js). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier : mur crème, grande fenêtre et rayons de soleil, étagère de plaques de verre, établi en bois */
function atelierFa1PE(c,{plaques=1,lueurPlaques=0,etabli=true}={}){ c.fillStyle='#fff9db'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#e9ecef'; c.fillRect(-170,640,1396,200);
  /* la fenêtre et le soleil */
  c.fillStyle='#d0ebff'; c.fillRect(700,40,380,300); c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.strokeRect(700,40,380,300);
  c.beginPath(); c.moveTo(890,40); c.lineTo(890,340); c.moveTo(700,190); c.lineTo(1080,190); c.stroke();
  c.fillStyle='rgba(255,236,153,.35)'; c.beginPath(); c.moveTo(700,340); c.lineTo(1080,340); c.lineTo(900,700); c.lineTo(420,700); c.closePath(); c.fill();
  /* l'étagère des plaques de verre (penchées contre le mur) */
  if(plaques>0){ c.fillStyle='#8a5a2b'; c.fillRect(-20,330,310,16);
    ['#ff8787','#74c0fc','#8ce99a'].forEach((col,k)=>{ const x=10+k*92;
      if(lueurPlaques>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurPlaques)})`; c.fillRect(x-8,120,92,218); }
      c.save(); c.globalAlpha=.75; c.fillStyle=col; c.beginPath(); c.moveTo(x,330); c.lineTo(x+70,330); c.lineTo(x+86,130); c.lineTo(x+16,130); c.closePath(); c.fill(); c.restore();
      c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4; c.beginPath(); c.moveTo(x+24,300); c.lineTo(x+36,160); c.stroke(); }); }
  if(etabli){ c.fillStyle='#b5835a'; c.fillRect(-170,560,1396,30); c.fillStyle='#8a5a2b'; c.fillRect(-170,590,1396,14); } }

/* LE VITRAIL d'Anna (cadre de 460 × 500, coin haut gauche en (x, y), échelle k) :
   en haut un triangle, le cercle rouge, un triangle ; au milieu un carré, un triangle LA POINTE EN BAS, un carré ; en bas un triangle.
   lueurs:{nom:u} éclaire un morceau ; nums:{nom:[texte,u]} écrit un numéro dessus ; clignote = le triangle la pointe en bas */
const VITRAIL_FA1={
  t1:{pts:[[30,180],[150,180],[90,40]],coul:'#ffd43b'}, rond:{c:[230,110,72],coul:'#ff6b6b'}, t2:{pts:[[310,180],[430,180],[370,40]],coul:'#ffa94d'},
  s1:{pts:[[30,220],[160,220],[160,350],[30,350]],coul:'#4dabf7'}, t3:{pts:[[170,220],[290,220],[230,350]],coul:'#69db7c'},
  s2:{pts:[[300,220],[430,220],[430,350],[300,350]],coul:'#4dabf7'}, t4:{pts:[[130,480],[330,480],[230,370]],coul:'#b197fc'} };
function vitrailFa1PE(c,x,y,k,{z=1,lueurs={},nums={},clignote=0}={}){ if(z<=0) return; const kk=k*Math.min(1.06,z);
  c.save(); c.translate(x+230*k,y+250*k); c.scale(kk,kk); c.translate(-230,-250);
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(10,12,460,500);
  c.fillStyle='#e3fafc'; c.fillRect(0,0,460,500); c.strokeStyle='#5c3d1e'; c.lineWidth=18; c.strokeRect(0,0,460,500);
  for(const [nom,P] of Object.entries(VITRAIL_FA1)){ const l=Math.min(1,lueurs[nom]||0);
    if(P.c){ const [cx,cy,r]=P.c; if(l>0){ c.fillStyle=`rgba(255,212,59,${.8*l})`; c.beginPath(); c.arc(cx,cy,r+18,0,7); c.fill(); }
      cercleFA(c,cx,cy,r,{coul:P.coul,trait:'#343a40',lw:10}); continue; }
    const lc={}; if(l>0) P.pts.forEach((_,i)=>lc[i]=l);
    figureFA(c,P.pts,{coul:P.coul,trait:'#343a40',lw:10,ombre:false,lueurCotes:lc});
    if(nom==='t3'&&clignote>0){ const a=.5+.5*Math.sin(clignote*14); c.fillStyle=`rgba(255,255,255,${.55*a})`; c.beginPath(); P.pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); } }
  for(const [nom,[txt,u]] of Object.entries(nums)){ if(!(u>0)) continue; const P=VITRAIL_FA1[nom], [gx,gy]=centreFA(P.pts);
    rondNombreE(c,txt,gx,gy+(nom==='t3'?-36:12),nom==='t3'?26:34,{z:u,coul:'#c2255c',fond:'rgba(255,255,255,.95)'}); }
  c.restore(); }

/* ANNA, la vitrailliste, en buste derrière l'établi : cheveux noirs en chignon, lunettes de protection, tablier de cuir */
function annaFa1PE(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a0673c';
  c.fillStyle='#0ca678'; c.beginPath(); c.roundRect(-70,-240,140,240,30); c.fill();
  c.fillStyle='#8b5e34'; c.beginPath(); c.roundRect(-52,-200,104,200,14); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.stroke();
  c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-200); c.lineTo(-30,-250); c.moveTo(40,-200); c.lineTo(30,-250); c.stroke();
  /* les bras : gants de cuir */
  const lv=Math.sin(T*2)*6*bras; c.strokeStyle='#0ca678'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-210); c.lineTo(-100,-120+lv); c.lineTo(-70,-60); c.stroke(); c.beginPath(); c.moveTo(60,-210); c.lineTo(100,-120-lv); c.lineTo(70,-60); c.stroke();
  c.fillStyle='#d9480f'; c.beginPath(); c.arc(-70,-60,20,0,7); c.arc(70,-60,20,0,7); c.fill();
  /* la tête */
  c.fillStyle=PEAU; c.fillRect(-14,-270,28,30); c.beginPath(); c.arc(0,-310,52,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-330,54,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.arc(0,-378,26,0,7); c.fill();
  /* les lunettes de protection */
  c.fillStyle='rgba(165,216,255,.6)'; c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.roundRect(-46,-330,92,36,14); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-46,-314); c.lineTo(-54,-316); c.moveTo(46,-314); c.lineTo(54,-316); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-20,-312,6,0,7); c.arc(20,-312,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-284,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* UNE SEULE étiquette sur deux lignes (comme etiquetteME : fond crème, bord gris), centrée en (x, y) */
function etiquette2Fa1PE(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Un gant de cuir qui tient le verre (main ronde + pouce) en (x, y), tourné de a radians */
function gantFa1PE(c,x,y,a){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#d9480f'; c.strokeStyle='#a33706'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-30,-34,60,68,22); c.fill(); c.stroke(); c.beginPath(); c.ellipse(26,-30,14,24,.6,0,7); c.fill(); c.stroke();
  c.fillStyle='#0ca678'; c.fillRect(-26,30,52,40); c.restore(); }

FILMS['figures']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.62,'01-quatre':9.965,'02-cotes':11.8,'03-carre-rectangle':6.55,'04-question':15.235,'04b-reponse':11.8,
    '05-question':12.935,'05b-reponse':9.39,'06-appris':11.195,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-quatre':1.2,'02-cotes':1.4,'03-carre-rectangle':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,qu,co,cr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme au lot 5) : les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAnna0=m0('Anna'), tMorceaux0=m0('morceaux'), tVitraux0=m0('vitraux'), tMorceau0=m0('morceau'), tForme0=m0('forme');
  const m1=(w,n=1)=>mot('01-quatre',w,n), tFig1=m1('figures'), tCercle1=m1('cercle'), tCarre1=m1('carré'), tRect1=m1('rectangle'), tTri1=m1('triangle');
  const m2=(w,n=1)=>mot('02-cotes',w,n), tCompte2=m2('compte'), tTri2=m2('triangle'), tTrois2=m2('trois'), tCarre2=m2('carré'), tRect2=m2('rectangle'), tQuatre2=m2('quatre'),
    tCercle2=m2('cercle'), tAucun2=m2('aucun');
  const m3=(w,n=1)=>mot('03-carre-rectangle',w,n), tQuatre3=m3('quatre'), tPareils3=m3('pareils'), tRect3=m3('rectangle'), tDeux3=m3('deux'), tLongs3=m3('longs'), tDeuxB3=m3('deux',2), tCourts3=m3('courts');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTientQ1=mq1('tient'), tPencheQ1=mq1('penché'), tQuelleQ1=mq1('Quelle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tUn1=mr1('un'), tDeux1=mr1('deux'), tTrois1=mr1('trois'), tQuatre1=mr1('quatre'),
    tLongs1=mr1('Deux'), tCourts1=mr1('deux',2), tRect1r=mr1('rectangle'), tPenche1=mr1('Penché');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCombienQ2=mq2('Combien'), tVitrailQ2=mq2('vitrail');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tUnR2=mr2('Un'), tDeuxR2=mr2('deux'), tTroisR2=mr2('trois'), tQuatreR2=mr2('quatre'), tPointe2=mr2('pointe'), tReste2=mr2('reste');
  const mA=(w,n=1)=>mot('06-appris',w,n), tTroisA=mA('Trois'), tQuatreA=mA('Quatre'), tToutA=mA('Tout'), tFigureA=mA('figure');
  const finTitre=tAnna0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  /* les quatre figures (01 et 02) : cercle rouge, carré bleu, rectangle vert, triangle jaune */
  const CAR=rectPtsFA(275,195,190,190), REC=rectPtsFA(520,215,260,150), TRI=[[840,390],[1030,390],[935,190]];
  const quatre=(c,T,{lc={},lr={},lt={},lo=0,z=[1,1,1,1]}={})=>{
    if(z[0]>0){ if(lo>0){ c.fillStyle=`rgba(255,212,59,${.8*Math.min(1,lo)})`; c.beginPath(); c.arc(125,290,112,0,7); c.fill(); } cercleFA(c,125,290,95,{coul:'#ff6b6b',trait:'#a51d1d',lw:9,z:z[0]}); }
    figureFA(c,CAR,{coul:'#4dabf7',trait:'#1864ab',lw:9,z:z[1],lueurCotes:lc});
    figureFA(c,REC,{coul:'#69db7c',trait:'#2b8a3e',lw:9,z:z[2],lueurCotes:lr});
    figureFA(c,TRI,{coul:'#ffd43b',trait:'#e67700',lw:9,z:z[3],lueurCotes:lt}); };
  const unAUn=(T,t,n,dt=.22)=>{ const o={}; for(let i=0;i<n;i++){ const ti=t+i*dt; if(T>=ti) o[i]=Math.min(1,entreE(T,ti,ti+.2)); } return o; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tTroisA,'3 côtés : un triangle',190,CRAIE.blanc],[tQuatreA,'4 côtés : un carré ou un rectangle',300,CRAIE.r1],
        [tToutA,'tout rond : un cercle',410,CRAIE.jaune],[tFigureA,'penchée, une figure garde son nom',520,CRAIE.ok]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(32,y,12,0,7); c.fill(); ecrire(c,s.replace(' :',NBSP+':'),60,y,54*zoom(T,t,.4),co,'left'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le vitrail fini, combien de triangles ? */
      atelierFa1PE(c,{plaques:0,etabli:false}); const enR=T>=r2;
      const tt=[['t1',tUnR2,'1'],['t2',tDeuxR2,'2'],['t3',tTroisR2,'3'],['t4',tQuatreR2,'4']], lu={}, nu={};
      if(enR) tt.forEach(([n,t,s])=>{ if(T>=t){ lu[n]=T<tPointe2?Math.min(1,entreE(T,t,t+.2)):.5; nu[n]=[s,zoom(T,t,.5)]; } });
      if(enR&&T>=tPointe2) lu.t3=1;
      vitrailFa1PE(c,40,140,.95,{lueurs:lu,nums:nu,clignote:enR&&T>=tPointe2&&T<tReste2+.6?T:0});
      if(!enR&&T>=tCombienQ2) rondNombreE(c,'?',490,95,38,{z:zoom(T,tCombienQ2,.5),coul:ORANGE});
      if(enR&&T>=tPointe2) etiquetteME(c,'la pointe en bas',258,95,40,{z:zoom(T,tPointe2,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Anna tient un morceau de verre tout penché (un rectangle) */
      atelierFa1PE(c,{plaques:0,etabli:false}); const enR=T>=r1;
      const P=rectPtsFA(270-165,390-90,330,180,25);
      const nc={}, lc={}; if(enR){ [[0,tUn1],[1,tDeux1],[2,tTrois1],[3,tQuatre1]].forEach(([i,t])=>{ if(T>=t){ nc[i]=zoom(T,t,.5); if(T<tLongs1) lc[i]=Math.min(1,entreE(T,t,t+.2)); } });
        if(T>=tLongs1&&T<tCourts1){ lc[0]=1; lc[2]=1; } if(T>=tCourts1&&T<tRect1r){ lc[1]=1; lc[3]=1; } }
      figureFA(c,P,{coul:'#8ce99a',trait:'#2b8a3e',lw:10,alpha:.92,lueurCotes:lc,numCotes:nc,ecart:52,taille:50,z:zoom(T,tTientQ1-.2,.4)});
      if(T>=tTientQ1-.2){ const m1=[(P[1][0]+P[2][0])/2,(P[1][1]+P[2][1])/2], m3=[(P[3][0]+P[0][0])/2,(P[3][1]+P[0][1])/2], a=-25*Math.PI/180;
        if(!enR||T<tUn1){ gantFa1PE(c,m3[0]-6,m3[1]+4,a); gantFa1PE(c,m1[0]+6,m1[1]-4,a+Math.PI); } }
      if(!enR&&T>=tPencheQ1){ c.strokeStyle=ORANGE; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.moveTo(90,560); c.lineTo(460,560); c.stroke(); c.setLineDash([]);
        etiquetteME(c,'tout penché',270,620,42,{z:zoom(T,tPencheQ1,.45),coul:ORANGE}); }
      if(!enR&&T>=tQuelleQ1) rondNombreE(c,'?',480,110,38,{z:zoom(T,tQuelleQ1,.5),coul:ORANGE});
      if(enR&&T>=tLongs1) etiquetteME(c,'2 longs',150,115,44,{z:zoom(T,tLongs1,.45),coul:BLEU});
      if(enR&&T>=tCourts1) etiquetteME(c,'2 courts',380,115,44,{z:zoom(T,tCourts1,.45),coul:BLEU});
      if(enR&&T>=tRect1r) etiquetteME(c,'un rectangle',270,620,48,{z:zoom(T,tRect1r,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=cr){ /* le carré et le rectangle côte à côte */
      atelierFa1PE(c,{plaques:0,etabli:false});
      const C2=rectPtsFA(80,170,300,300), R2=rectPtsFA(520,200,460,240);
      figureFA(c,C2,{coul:'#4dabf7',trait:'#1864ab',lw:10,lueurCotes:unAUn(T,tQuatre3,4,.18)});
      const lr={}; if(T>=tLongs3-.15){ lr[0]=1; lr[2]=1; } if(T>=tCourts3-.15){ lr[1]=1; lr[3]=1; }
      figureFA(c,R2,{coul:'#69db7c',trait:'#2b8a3e',lw:10,lueurCotes:T<tCourts3-.15?lr:{1:1,3:1}});
      if(T>=tPareils3) etiquetteME(c,'4 côtés pareils',230,560,46,{z:zoom(T,tPareils3,.45),coul:BLEU});
      if(T>=tLongs3) etiquetteME(c,'2 longs',650,560,46,{z:zoom(T,tLongs3,.45),coul:BLEU});
      if(T>=tCourts3) etiquetteME(c,'2 courts',870,560,46,{z:zoom(T,tCourts3,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=qu){ /* les quatre figures, leur nom ; puis on compte les côtés */
      atelierFa1PE(c,{plaques:0,etabli:false});
      const cotes=T>=co;
      const z=cotes?[1,1,1,1]:[zoom(T,tCercle1-.2,.4),zoom(T,tCarre1-.2,.4),zoom(T,tRect1-.2,.4),zoom(T,tTri1-.2,.4)];
      if(!cotes&&T<tCercle1-.2&&T>=tFig1) rondNombreE(c,'4',520,290,60,{z:zoom(T,tFig1,.5),coul:ROSE});
      quatre(c,T,{z,lt:cotes?unAUn(T,tTri2+.1,3):{},lc:cotes?unAUn(T,tCarre2,4,.12):{},lr:cotes?unAUn(T,tRect2,4,.12):{},lo:cotes&&T>=tCercle2?1:0});
      const noms=[[tCercle1,'cercle',125],[tCarre1,'carré',370],[tRect1,'rectangle',650],[tTri1,'triangle',935]];
      noms.forEach(([t,s,x])=>{ if(T>=t) ecrire(c,s,x,450,48*(cotes?1:zoom(T,t,.4)),'#212529'); });
      if(cotes){ if(T>=tTrois2) etiquetteME(c,'3 côtés',935,525,42,{z:zoom(T,tTrois2,.45),coul:BLEU});
        if(T>=tQuatre2){ etiquetteME(c,'4 côtés',370,525,42,{z:zoom(T,tQuatre2,.45),coul:BLEU}); etiquetteME(c,'4 côtés',650,525,42,{z:zoom(T,tQuatre2,.45),coul:BLEU}); }
        if(T>=tAucun2) etiquette2Fa1PE(c,'aucun','côté droit',130,545,34,{z:zoom(T,tAucun2,.45),coul:ROSE}); }
      tab.maj(); return; }

    /* l'accroche : l'atelier, Anna, le vitrail sur l'établi */
    atelierFa1PE(c,{lueurPlaques:T>=tMorceaux0&&T<tVitraux0?1:0});
    if(T>=tAnna0-.3) annaFa1PE(c,880,560,1.3,{T,bras:1});
    const lu={}; if(T>=tForme0) for(const n of Object.keys(VITRAIL_FA1)) lu[n]=.8;
    vitrailFa1PE(c,290,185,.75,{z:zoom(T,tVitraux0-.2,.4),lueurs:lu});
    if(T>=tAnna0) etiquetteME(c,'Anna',700,420,44,{z:zoom(T,tAnna0,.45),coul:BLEU});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Anna tient un morceau'),qa('de verre tout penché.'),qa(`Quelle figure est-ce${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Combien de triangles'),qb(`vois-tu dans le vitrail${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un carré',tqa('A'),tqa('carré')],['un triangle',tqa('B'),tqa('triangle')],['un rectangle',tqa('C'),tqa('rectangle')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra(`Je compte${NBSP}:`),ra('un, deux,'),ra('trois, quatre côtés.'),ra('Deux longs,'),ra(`deux courts${NBSP}:`),ra("c'est un rectangle."),ra('Penché, il garde'),ra(`son nom${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['4',tqb('B'),tqb('quatre')],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Un, deux, trois,'),rb('quatre triangles.'),rb('Même la pointe en bas,'),rb('un triangle reste'),rb('un triangle.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTri1+.6,'Cercle, carré,<br>rectangle, triangle');
  return { clips,FIN,titre:"Les vitraux d'Anna",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,qu,co,cr,q1,r1,q2,r2,ap,f],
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
