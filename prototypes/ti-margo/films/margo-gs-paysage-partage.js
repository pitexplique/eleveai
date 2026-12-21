/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 30 : « Les chiots de la vétérinaire » (notion « Partager et grouper », micro gs_pb_partage),
   20/12/2026. Voix (validées le 16/12) : manim/voix/margo-gs-partage-paysage.json.
   Maud est vétérinaire ; un chiot marron (collier bleu), un chiot blanc (collier rose). On donne un par un, un tour complet à la fois.
   Q1 : huit biscuits en os pour deux chiots ? A 4, B 8, C 3 → A. Q2 : sept petits poissons pour trois chatons, combien en reste-t-il ? A 2, B 1, C 3 → B.
   Le reste est seul dans la main de Maud. Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Pendant une question : caméra proche, tout à gauche de la carte (x de -95 à 720).
   ============================================================ */
FILMS['partage']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.92,'01-distribuer':20.305,'02-pareil':10.37,'03-question':21.28,'03b-reponse':21.07,'04-reste':17.63,'05-question':22.105,'05b-reponse':20.2,'06-appris':11.395,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-distribuer':1.2,'02-pareil':1.2,'03-question':10.4,'03b-reponse':1.4,'04-reste':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,s4,q2,r2,ap,f]=K.t;
  const toi=(mm,n)=>[...Array(n)].map((_,k)=>mm('toi',k+1));

  const m0=m('00-accroche'), tMaud=m0('Maud',2), tSoigne=m0('soigne'), tMieux=m0('mieux'), tJouets=m0('jouets'), tBisc0=m0('biscuits');
  const m1=m('01-distribuer'), tSix=m1('six'), tAutant1=m1('autant'), tDonne1=m1('donne'), TOI1=toi(m1,6), tTrois1=m1('trois');
  const m2=m('02-pareil'), tQuatre2=m2('quatre'), tBlanc2=m2('blanc'), tDeux2=m2('deux'), tJuste=m2('juste'), tPartager=m2('Partager'), tMeme=m2('même');
  const mq1=m('03-question'), tHuitQ=mq1('huit'), tChiotsQ=mq1('chiots'), tAutantQ=mq1('autant'), tCombien1=mq1('Combien');
  const mr1=m('03b-reponse'), TOIR1=toi(mr1,8), tQuatreR=mr1('quatre'), tHuitR=mr1('Huit'), tTroisR=mr1('trois'), tDeuxR=mr1('deux');
  const m4=m('04-reste'), tCinq=m4('cinq'), TOI4=toi(m4,4), tOh=m4('Oh'), tReste4=m4('reste'), tUn4=m4('un',5), tSeul=m4('seul'), tArrete=m4("m'arrête"), tUn4b=m4('un',7);
  const mq2=m('05-question'), tTroisQ2=mq2('trois'), tChatons=mq2('chatons'), tSeptQ=mq2('sept'), tCombien2=mq2('Combien');
  const mr2=m('05b-reponse'), TOIR2=toi(mr2,6), tReste2=mr2('reste'), tUnR2=mr2('un',7), tTroisR2=mr2('trois'), tDeuxR2=mr2('Deux'), tChacunR2=mr2('chacun');
  const mA=m('06-appris'), tPourA=mA('Pour'), tDonneA=mA('donne'), tChacunA=mA('chacun'), tEtA=mA('Et'), tArreteA=mA("m'arrête");
  const finTitre=tMaud-.2;

  /* ---------- dessins locaux (suffixe PT) ---------- */
  const POIL={marron:['#a8652c','#6b3b1f','#f1c79a','#1c7ed6'],blanc:['#f8f9fa','#ced4da','#fff','#e64980']};
  /* un chiot assis, de face ; (x, yBas) = sous ses pattes ; boude = tête basse ; regard = les yeux vers la droite (1) ou la gauche (-1) */
  function chiotPT(c,x,yBas,s,coul,{boude=0,content=0,T=0,regard=0,lueur=0,dir=1}={}){ const [P,O,V,COL]=POIL[coul];
    haloCT(c,x,yBas-118*s,112*s,138*s,lueur); c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round';
    const q=content?Math.sin(T*14)*16:Math.sin(T*2.4)*4; c.strokeStyle='#495057'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(44,-34); c.quadraticCurveTo(98,-50,92+q,boude?-40:-108); c.stroke(); c.strokeStyle=P; c.lineWidth=13; c.stroke(); c.lineCap='butt';
    c.fillStyle=P; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-78,64,76,0,0,7); c.fill(); c.stroke();
    c.fillStyle=V; c.beginPath(); c.ellipse(0,-64,34,50,0,0,7); c.fill();
    c.fillStyle=P; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*30,-12,25,15,0,0,7); c.fill(); c.stroke(); }
    c.fillStyle=COL; c.beginPath(); c.roundRect(-44,-156,88,17,8); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-136,9,0,7); c.fill(); c.stroke();
    c.save(); c.translate(0,boude?-178:-196); if(boude) c.rotate(-.1);
    c.fillStyle=P; c.beginPath(); c.arc(0,0,60,0,7); c.fill(); c.stroke();
    if(coul==='blanc'){ c.fillStyle='#d9b38c'; c.beginPath(); c.ellipse(23,-14,21,19,0,0,7); c.fill(); }
    c.fillStyle=O; for(const g of [-1,1]){ c.save(); c.translate(g*54,-30); c.rotate(g*(boude?.42:.2)); c.beginPath(); c.ellipse(0,34,21,44,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle=V; c.beginPath(); c.ellipse(0,24,33,24,0,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.stroke();
    const dx=regard*5*dir;
    if(boude){ c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*22,-8,9,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.beginPath(); c.moveTo(g*12,-30); c.lineTo(g*32,-24); c.stroke(); } }
    else for(const g of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(g*22+dx,-12,9,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*22+dx+3,-15,3,0,7); c.fill(); }
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,12,13,9,0,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(0,20); c.lineTo(0,29); c.stroke();
    if(boude){ c.beginPath(); c.arc(0,44,12,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
    else { c.beginPath(); c.arc(-9,29,9,.2,Math.PI-.4); c.arc(9,29,9,.4,Math.PI-.2); c.stroke(); if(content){ c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(0,42,9,11,0,0,7); c.fill(); } }
    c.restore(); c.lineCap='butt'; c.restore(); }
  /* un chaton assis, de face */
  const PCHAT={roux:['#f59f00','#d9480f','#ffe8cc'],gris:['#adb5bd','#495057','#f1f3f5'],noir:['#495057','#212529','#f8f9fa']};
  function chatonPT(c,x,yBas,s,coul,{content=0,T=0,lueur=0,regard=0}={}){ const [P,O,V]=PCHAT[coul];
    haloCT(c,x,yBas-100*s,92*s,118*s,lueur); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
    const q=Math.sin(T*(content?9:2))*(content?12:5); c.strokeStyle='#495057'; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-24); c.quadraticCurveTo(-96,-30,-84+q,-110); c.stroke(); c.strokeStyle=P; c.lineWidth=10; c.stroke(); c.lineCap='butt';
    c.fillStyle=P; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-62,50,62,0,0,7); c.fill(); c.stroke(); c.fillStyle=V; c.beginPath(); c.ellipse(0,-52,26,40,0,0,7); c.fill();
    if(coul!=='gris'){ c.strokeStyle=O; c.lineWidth=5; for(const g of [-1,1]) for(const y of [-92,-72]){ c.beginPath(); c.moveTo(g*48,y); c.lineTo(g*34,y+6); c.stroke(); } c.strokeStyle='#495057'; c.lineWidth=4; }
    c.fillStyle=P; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*22,-10,20,12,0,0,7); c.fill(); c.stroke(); }
    c.save(); c.translate(0,-152);
    c.fillStyle=P; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*18,-36); c.lineTo(g*42,-66); c.lineTo(g*46,-14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(g*24,-34); c.lineTo(g*40,-54); c.lineTo(g*41,-24); c.closePath(); c.fill(); c.fillStyle=P; }
    c.beginPath(); c.ellipse(0,0,50,44,0,0,7); c.fill(); c.stroke(); c.fillStyle=V; c.beginPath(); c.ellipse(0,18,22,16,0,0,7); c.fill();
    const dx=regard*4; for(const g of [-1,1]){ c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(g*19,-6,10,11,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(g*19+dx,-6,4,8,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*19+dx+2,-9,2,0,7); c.fill(); }
    c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(-7,10); c.lineTo(7,10); c.lineTo(0,17); c.closePath(); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.arc(-6,20,6,.3,Math.PI-.3); c.arc(6,20,6,.3,Math.PI-.3); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=2.5; for(const g of [-1,1]) for(const a of [-.12,.12]){ c.beginPath(); c.moveTo(g*22,16); c.lineTo(g*60,16+a*90); c.stroke(); }
    c.restore(); c.lineCap='butt'; c.restore(); }
  /* un biscuit en os ; (x, y) = le milieu */
  function osPT(c,x,y,L=64,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); if(lueur>0){ /* le halo suit l'os, à peine plus grand que lui */ const w=L*.52*k+6, h=L*.31*k+6; c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w,y-h,2*w,2*h,h*.8); c.fill(); } c.save(); c.translate(x,y); c.scale(k*L/64,k*L/64);
    c.fillStyle='#f3d9a4'; c.strokeStyle='#a0622d'; c.lineWidth=4; c.beginPath(); for(const [a,b] of [[-24,-9],[-24,9],[24,-9],[24,9]]){ c.moveTo(a+11,b); c.arc(a,b,11,0,7); } c.fill(); c.stroke();
    c.beginPath(); c.rect(-25,-9,50,18); c.fill(); c.beginPath(); c.moveTo(-17,-9); c.lineTo(17,-9); c.moveTo(-17,9); c.lineTo(17,9); c.stroke(); c.restore(); }
  /* une balle rouge à bande blanche */
  function ballePT(c,x,y,r=28,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k; haloCT(c,x,y,r+9,r+9,lueur*1.4);
    c.fillStyle='#fa5252'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.arc(x,y,r-2,0,7); c.clip(); c.strokeStyle='#fff'; c.lineWidth=r*.3; c.beginPath(); c.arc(x-r*1.5,y+r*.3,r*1.6,-.7,.55); c.stroke(); c.restore();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x+r*.35,y-r*.4,r*.18,0,7); c.fill(); }
  /* un petit biscuit en poisson (tête à gauche) */
  function poissonPT(c,x,y,L=66,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z); haloCT(c,x,y,L*.68,L*.46,lueur*1.3); c.save(); c.translate(x,y); c.scale(k*L/66,k*L/66);
    c.fillStyle='#e8a15c'; c.strokeStyle='#a0522d'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(18,0); c.lineTo(34,-15); c.lineTo(34,15); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-32,0); c.quadraticCurveTo(-4,-26,22,0); c.quadraticCurveTo(-4,26,-32,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(160,82,45,.6)'; c.lineWidth=3; for(const a of [0,9]){ c.beginPath(); c.arc(-4+a,0,9,-1,1); c.stroke(); } c.fillStyle='#212529'; c.beginPath(); c.arc(-19,-4,3.6,0,7); c.fill(); c.restore(); }
  /* le cabinet : murs clairs, frise, sol carrelé */
  function cabinetPT(c,{sol=470}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#c3fae8'; for(let x=-160;x<1220;x+=120) c.fillRect(x,-200,60,sol+200);
    c.fillStyle='#96f2d7'; c.fillRect(-200,sol-80,1456,80); c.fillStyle='#f1f3f5'; c.fillRect(-200,sol,1456,800); c.strokeStyle='#dee2e6'; c.lineWidth=4; for(let x=-200;x<1300;x+=110){ c.beginPath(); c.moveTo(x,sol); c.lineTo(x+(x-480)*.35,760); c.stroke(); } for(const y of [sol+60,sol+150]){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1300,y); c.stroke(); } }
  /* l'étagère, de x0 à x1, le dessus en y */
  function etagerePT(c,x0,x1,y){ c.fillStyle='#c08550'; c.strokeStyle='#7c4a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,20,5); c.fill(); c.stroke(); for(const x of [x0+40,x1-40]){ c.beginPath(); c.moveTo(x-12,y+20); c.lineTo(x+12,y+20); c.lineTo(x,y+60); c.closePath(); c.fill(); c.stroke(); } }
  function coussinPT(c,x,y,w,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,w/2,w*.13,0,0,7); c.fill(); c.stroke(); }
  /* Maud : blouse blanche, stéthoscope ; bras levés (0 → 1) ; renvoie le bout du bras gauche (vers la gauche) */
  function maudPT(c,x,yBas,s,bras=0){ personneGS(c,x,yBas,s,{haut:'#fff',tablier:false,cheveux:'#212529',peau:'#f1c27d',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#74c0fc'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(-14,-290); c.lineTo(0,-262); c.lineTo(14,-290); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(-22,-292); c.quadraticCurveTo(-30,-230,0,-214); c.moveTo(22,-292); c.quadraticCurveTo(30,-240,6,-222); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(2,-206,12,0,7); c.fill(); c.stroke();
    c.restore(); return [x-(62+30*bras)*s,yBas+(-190-70*bras)*s]; }
  /* une main ouverte levée qui tient un objet : (x, yBas) = le bas de la manche ; renvoie où dessiner l'objet */
  const mainTientPT=(c,x,yBas,s,manche='#fff')=>{ mainLeveeE(c,x,yBas,s,5,manche); return [x,yBas-72*s]; };
  /* le bocal en verre, posé sur l'étagère (y = le dessus de l'étagère) : à dessiner APRÈS ce qui est dedans */
  function bocalPT(c,x,y){ c.fillStyle='rgba(208,235,255,.45)'; c.strokeStyle='#74c0fc'; c.lineWidth=5; c.beginPath(); c.roundRect(x-44,y-96,88,96,14); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(x-48,y-112,96,20,6); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x-32,y-84,8,60); }
  /* le meuble à deux étagères, au milieu, devant Maud : x0 → x1, dessus des étagères en YH et YL */
  const MX0=430, MX1=720, YH=372, YL=476;
  function meublePT(c){ c.fillStyle='#c08550'; c.strokeStyle='#7c4a1e'; c.lineWidth=4; for(const x of [MX0,MX1-20]){ c.beginPath(); c.roundRect(x,YH-6,20,650-YH+6,4); c.fill(); c.stroke(); } for(const y of [YH,YL]){ c.beginPath(); c.roundRect(MX0-14,y,MX1-MX0+28,18,5); c.fill(); c.stroke(); } }
  /* les places sur le meuble : 3 en haut puis le reste en bas (ou 4 et 4) */
  const placeMeuble=(n,h)=>{ if(n<=6) return i=>i<2?[(MX0+MX1)/2+(i?110:-110),YH-h]:[(MX0+MX1)/2+(i-2-(n-3)/2)*(n===6?70:88),YL-h]; const haut=n>6?4:3, e=n>6?70:96; return i=>{ const bas=i>=haut, k=bas?i-haut:i, m=bas?n-haut:haut; return [(MX0+MX1)/2+(k-(m-1)/2)*e,(bas?YL:YH)-h]; }; };
  /* une rangée devant un animal : j = la place */
  const rang=(X,y,e)=>j=>[X+(j-1.5)*e,y];

  /* F = tout le tableau : les chiots de chaque côté du meuble ; Q1, Q2 = la caméra proche (x de -95 à 720, y jusqu'à 690) */
  const XB=-22, YCH=560, SCH=1.35, YR=650, YE=176, XF=[225,925], DIRF=[1,-1], XQ=[110,500], XK=[10,215,420], CHAT=['roux','gris','noir'], YQ=600, SQ=1.02, YRQ=658;
  const stockF=(n,xc,e=80,h=20)=>i=>[xc+((n-1-i)-(n-1)/2)*e,YE-h];
  /* donner un par un : l'objet i part de stock(i), arrive à place(r, j) au mot « toi » numéro i ; R = le nombre d'animaux */
  const posDon=(T,i,TOI,R,stock,place,lev=110,ret=0)=>{ /* ret : il descend d'abord devant l'étagère, puis va de côté (il ne passe pas sur le suivant) */ let [x,y]=stock(i); if(i>=TOI.length) return [x,y]; const u=douxE(entreE(T,TOI[i]-.75,TOI[i]-.05)), [x1,y1]=place(i%R,Math.floor(i/R)); return [x+(x1-x)*(ret?douxE(Math.max(0,(u-ret)/(1-ret))):u),y+(y1-y)*u-Math.sin(Math.PI*u)*lev]; };
  /* donner pendant une question (caméra proche) : l'objet descend de l'étagère, passe dans l'espace libre à côté de l'animal (jamais sur un visage), puis glisse devant lui */
  const surLigne=(P,u)=>{ const d=[]; let L=0; for(let k=1;k<P.length;k++){ d.push(Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1])); L+=d[k-1]; } let r=douxE(u)*L; for(let k=0;k<d.length;k++){ if(r<=d[k]||k===d.length-1){ const v=d[k]?Math.min(1,r/d[k]):1; return [P[k][0]+(P[k+1][0]-P[k][0])*v,P[k][1]+(P[k+1][1]-P[k][1])*v]; } r-=d[k]; } };
  const donner=(T,i,TOI,R,stock,place,voie)=>{ const [x,y]=stock(i); if(i>=TOI.length) return [x,y]; const r=i%R, [x1,y1]=place(r,Math.floor(i/R)), v=voie(r); return surLigne([[x,y],[x,248],[v,300],[v,y1],[x1,y1]],entreE(T,TOI[i]-.85,TOI[i]-.05)); };
  const chiotsF=(c,T,o={})=>{ for(let r=0;r<2;r++){ coussinPT(c,XF[r],YCH-4,270,'#ffd8a8'); chiotPT(c,XF[r],YCH,SCH,['marron','blanc'][r],{T,dir:DIRF[r],...(o[r]||{})}); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ cabinetPT(c); /* trois dessins : on donne un par un ; autant chacun ; le reste seul dans une main */
      const P=[[0,ap-.2],[363,tChacunA-.3],[726,tEtA-.2]];
      P.forEach(([x0,t],k)=>{ if(T<t) return; const l=k===0&&T>=tDonneA-.2&&T<tChacunA+.4||k===2&&T>=tArreteA-.2; if(l){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.roundRect(x0-13,57,356,626,36); c.fill(); }
        c.fillStyle='#fff'; c.strokeStyle='#38d9a9'; c.lineWidth=8; c.beginPath(); c.roundRect(x0,70,330,600,28); c.fill(); c.save(); c.clip(); c.fillStyle='#e9ecef'; c.fillRect(x0,470,330,200); c.restore(); c.beginPath(); c.roundRect(x0,70,330,600,28); c.stroke(); });
      const carteChiots=(x0,yBas,o)=>{ chiotPT(c,x0+68,yBas,.68,'marron',{T,...o}); chiotPT(c,x0+262,yBas,.68,'blanc',{T,dir:-1,...o}); };
      { /* Maud entière, au fond, donne un par un : l'os passe devant sa blouse, descend entre les chiots, puis glisse devant le sien */
        const x0=P[0][0], T1=[0,1].map(k=>tDonneA+.3+k*.9), xM=x0+165, yM=500, [mx,my]=maudPT(c,xM,yM,.9,1), ox=mx, oy=my-14;
        carteChiots(x0,585,{});
        const via=[[ox,oy],[xM,oy+90],[xM,628]], pas=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
        for(let i=0;i<3;i++){ const u=i<2?entreE(T,T1[i]-.8,T1[i]):0, but=[x0+(i?262:68),628]; if(i>0&&T<T1[i-1]-.25) continue;
          const [x,y]=u<.25?pas(via[0],via[1],douxE(u/.25)):u<.7?pas(via[1],via[2],(u-.25)/.45):pas(via[2],but,douxE((u-.7)/.3)); osPT(c,x,y,64); } }
      if(T>=P[1][1]){ const x0=P[1][0], l=T>=tChacunA&&T<tEtA?.8:0; carteChiots(x0,540,{content:1});
        for(let r=0;r<2;r++) for(let j=0;j<3;j++) ballePT(c,x0+(r?262:68)+(j<2?(j?30:-30):0),j<2?636:582,17,{lueur:l}); }
      if(T>=P[2][1]){ /* Maud s'arrête : le biscuit de trop reste seul dans sa main */ const x0=P[2][0], [mx,my]=maudPT(c,x0+196,648,1.2,.75); osPT(c,mx-8,my-20,88,{lueur:T>=tArreteA?.9:0}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, st=stockF(7,334,84,16), pl=(r,j)=>[XK[r]+(j-.5)*100,YRQ]; cabinetPT(c); etagerePT(c,-70,664,YE);
      const tAll=Math.max(q2+.3,tSeptQ-1.4); for(let r=0;r<3;r++){ coussinPT(c,XK[r],YQ-4,180,'#ffd8a8'); chatonPT(c,XK[r],YQ,1.02,CHAT[r],{T,content:enR&&T>=tDeuxR2?1:0,lueur:!enR?(T>=tTroisQ2+r*.25&&T<tChatons+1.4?.8:0):(T>=tTroisR2&&T<tDeuxR2-.2?.7:0),regard:enR&&T>=tReste2?1:0}); }
      const lev=enR&&T>=tReste2-.9&&T<tChacunR2+.4, [ax,ay]=maudPT(c,646,678,.88,lev?.75:0); let hx=ax, hy=ay-16;
      for(let i=0;i<7;i++){ const t=tAll+i*.12; if(T<t) continue; let [x,y]=enR?donner(T,i,TOIR2,3,st,pl,r=>[92,297,500][r]):st(i);
        if(i===6&&enR){ const u=douxE(entreE(T,tReste2-.9,tReste2-.1)), v=douxE(entreE(T,tChacunR2+.2,tChacunR2+1.1)); x+=(hx-x)*u; y+=(hy-y)*u-Math.sin(Math.PI*u)*80; x+=(XB-x)*v; y+=(YE-34-y)*v-Math.sin(Math.PI*v)*140; }
        const l=enR?(i===6&&T>=tReste2-.1&&T<tDeuxR2-.2?.9:i<6&&T>=tDeuxR2&&T<tChacunR2?.8:0):0; poissonPT(c,x,y,64,{z:enR?1:zoom(T,t,.4),lueur:l}); }
      bocalPT(c,XB,YE);
      if(!enR&&T>=tSeptQ) bulleNbGS(c,334,68,7,{r:46,z:Math.min(1.06,zoom(T,tSeptQ,.4))}); if(!enR&&T>=tCombien2) demandeCT(c,686,80,50,Math.min(1.06,zoom(T,tCombien2,.4)));
      if(enR&&T>=tUnR2&&T<tDeuxR2-.2) bulleNbGS(c,536,312,1,{r:46,z:zoom(T,tUnR2,.4),lueur:1});
      if(enR&&T>=tDeuxR2&&T<tChacunR2) for(let r=0;r<3;r++) bulleNbGS(c,XK[r],292,2,{r:44,z:zoom(T,tDeuxR2,.4)});
      tab.maj(); return; }
    if(T>=q1&&T<s4){ const enR=T>=r1, st=stockF(8,270,80), pl=(r,j)=>rang(XQ[r],YRQ,88)(j); cabinetPT(c); etagerePT(c,-70,650,YE);
      for(let r=0;r<2;r++){ coussinPT(c,XQ[r],YQ-4,214,'#ffd8a8'); chiotPT(c,XQ[r],YQ,SQ,['marron','blanc'][r],{T,dir:r?-1:1,content:enR&&T>=tQuatreR?1:0,lueur:!enR&&T>=tChiotsQ-.2&&T<tAutantQ+1?.6:0}); }
      const tAll=Math.max(q1+.3,tHuitQ-1.4);
      for(let i=0;i<8;i++){ const t=tAll+i*.12; if(T<t) continue; const [x,y]=enR?donner(T,i,TOIR1,2,st,(r,j)=>pl(r,r?3-j:j),r=>r?322:296):st(i), j=Math.floor(i/2);
        const l=!enR?0:T>=tDeuxR?(j===3?1:0):T>=tTroisR?(j<3?.7:0):T>=tHuitR?.7:0; osPT(c,x,y,58,{z:enR?1:zoom(T,t,.4),lueur:l}); }
      if(!enR&&T>=tHuitQ) bulleNbGS(c,270,66,8,{r:45,z:Math.min(1.06,zoom(T,tHuitQ,.4))}); if(!enR&&T>=tCombien1) demandeCT(c,656,84,52,Math.min(1.06,zoom(T,tCombien1,.4)));
      if(enR&&T>=tQuatreR){ const n=T>=tTroisR?3:4, tz=T>=tTroisR?tTroisR:tQuatreR; if(T<tHuitR||T>=tTroisR) for(let r=0;r<2;r++) bulleNbGS(c,XQ[r],260,n,{r:47,z:zoom(T,tz,.4)}); }
      if(enR&&T>=tHuitR&&T<tTroisR) bulleNbGS(c,290,86,8,{r:52,z:Math.min(1.06,zoom(T,tHuitR,.4)),lueur:1});
      if(enR&&T>=tDeuxR) bulleNbGS(c,290,86,2,{r:52,z:Math.min(1.06,zoom(T,tDeuxR,.4)),lueur:1});
      tab.maj(); return; }
    /* tout le tableau : Maud derrière le meuble, un chiot de chaque côté */
    cabinetPT(c);
    if(T>=s4){ const st0=placeMeuble(5,20), st=i=>st0([2,1,3,4,0][i]), pl=(r,j)=>[XF[r]+(j-.5)*124,YR], lev=T>=tReste4-.9, voit=T>=tOh;
      let [hx,hy]=maudPT(c,575,650,1.15,lev?1.2:0); hy-=22; meublePT(c);
      chiotsF(c,T,{0:{regard:T>=tReste4-.4?1:0,content:!voit&&T>=TOI4[0]},1:{regard:T>=tReste4-.4?-1:0,content:!voit&&T>=TOI4[1]}});
      for(let i=0;i<5;i++){ const t=s4+.3+i*.12; if(T<t) continue; let [x,y]=posDon(T,i,TOI4,2,st,pl,90);
        if(i===4){ const u=douxE(entreE(T,tReste4-.9,tReste4-.1)); x+=(hx-x)*u; y+=(hy-y)*u-Math.sin(Math.PI*u)*80; }
        osPT(c,x,y,64+28*Math.max(0,Math.min(1,i===4?douxE(entreE(T,tReste4-.9,tReste4-.1)):(y-480)/150)),{z:zoom(T,t,.4),lueur:i===4&&T>=tOh-.1?.9:0}); }
      if(T>=tCinq&&T<TOI4[0]-.8) bulleNbGS(c,575,74,5,{r:50,z:zoom(T,tCinq,.4)});
      if(T>=tUn4) bulleNbGS(c,hx-40,hy-120,1,{r:48,z:zoom(T,T>=tUn4b?tUn4b:tUn4,.4),lueur:T<tSeul||T>=tUn4b?1:0});
      tab.maj(); return; }
    maudPT(c,575,650,1.15,T<s1&&T>=tSoigne&&T<tMieux?.35:0); meublePT(c);
    const lumC=()=>T>=s1&&T<s2&&T>=tAutant1-.2&&T<tAutant1+1.2?.6:T>=s2&&T>=tMeme-.2?.7:0;
    if(T<s1){ /* l'accroche : les chiots guéris, une balle et un biscuit sur le meuble */
      chiotsF(c,T,{0:{content:T>=tMieux-.3?1:0},1:{content:T>=tMieux-.3?1:0}});
      if(T>=tJouets-.1) ballePT(c,520,YH-30,30,{z:zoom(T,tJouets-.1,.4)}); if(T>=tBisc0-.1) osPT(c,630,YH-20,70,{z:zoom(T,tBisc0-.1,.4)});
      tab.maj(); return; }
    const st0=placeMeuble(6,28), st=i=>st0([0,1,2,5,3,4][i]), pl=(r,j)=>[XF[r]+(j-1)*80,YR];
    if(T<s2){ chiotsF(c,T,{0:{content:T>=TOI1[0],lueur:lumC()},1:{content:T>=TOI1[1],lueur:lumC()}});
      for(let i=0;i<6;i++){ const [x,y]=posDon(T,i,TOI1,2,st,pl,100); ballePT(c,x,y,27,{lueur:T>=tTrois1-.1?.6:0}); }
      if(T>=tSix&&T<TOI1[0]-.8) bulleNbGS(c,575,96,6,{r:55,z:Math.min(1.06,zoom(T,tSix,.4))});
      if(T>=tTrois1) for(let r=0;r<2;r++) bulleNbGS(c,XF[r],140,3,{r:54,z:Math.min(1.06,zoom(T,tTrois1,.4))});
      tab.maj(); return; }
    /* 02 : quatre pour le marron, deux pour le blanc qui boude ; puis une balle repasse au blanc */
    { const va=douxE(entreE(T,s2+.1,s2+.8)), re=douxE(entreE(T,tPartager,tMeme-.1)), boude=T>=tBlanc2-.3&&T<tMeme;
      chiotsF(c,T,{0:{content:1,lueur:lumC()},1:{content:T>=tMeme,boude,lueur:lumC()}});
      const w=va*(1-re), XM0=j=>XF[0]+(j-1-.5*w)*80, XB1=j=>XF[1]+(j-.5*w)*80; /* c'est la balle de gauche du chiot blanc qui roule par terre : elle ne passe sur personne */
      for(let j=0;j<3;j++) ballePT(c,XM0(j),YR,27,{lueur:lumC()}); for(let j=0;j<2;j++) ballePT(c,XB1(j),YR,27,{lueur:lumC()});
      /* la balle qui voyage : de la place de gauche du blanc à la 4e du marron, puis retour, en roulant par terre */
      const ax=XF[1]-80, bx=XM0(3), x=ax+(bx-ax)*w, y=YR;
      ballePT(c,x,y,27,{lueur:lumC()});
      if(T>=tQuatre2&&T<tPartager) bulleNbGS(c,XF[0],140,4,{r:54,z:Math.min(1.06,zoom(T,tQuatre2,.4))}); if(T>=tDeux2&&T<tPartager) bulleNbGS(c,XF[1],140,2,{r:54,z:Math.min(1.06,zoom(T,tDeux2,.4))});
      if(T>=tJuste-.1&&T<tPartager) croixE(c,575,88,96,entreE(T,tJuste-.1,tJuste+.5));
      tab.maj(); }
  }

  const E=`…${NBSP}?`;
  const poisSvg=n=>`<svg width="${n*56+74}" height="80" viewBox="0 0 ${n*56+74} 80" style="vertical-align:middle">${[...Array(n)].map((_,k)=>`<g transform="translate(${32+k*56} 40)"><path d="M14 0 L26 -11 L26 11 Z" fill="#e8a15c" stroke="#a0522d" stroke-width="3" stroke-linejoin="round"/><path d="M-24 0 Q-3 -19 16 0 Q-3 19 -24 0 Z" fill="#e8a15c" stroke="#a0522d" stroke-width="3"/><circle cx="-13" cy="-3" r="2.8" fill="#212529"/></g>`).join('')}<text x="${n*56+50}" y="60" font-family="Segoe UI" font-weight="900" font-size="56" fill="#212529" text-anchor="middle">${n}</text></svg>`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`🦴 🐶🐶 ${E}`,[tHuitQ,tChiotsQ,tCombien1]),pause:phraseCT('👉',[mq1('doigt')]),
      choix:[[mainsSvgGS(4),mq1('quatre')],[mainsSvgGS(8),mq1('huit',2)],[mainsSvgGS(3),mq1('trois')]],reponse:phraseCT(`🐶${NBSP}4`,[tQuatreR])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:1,phrase:phraseCT(`POISSON 🐱🐱🐱${NBSP}?`,[tSeptQ,tChatons]),pause:phraseCT('👉',[mq2('doigt')]),
      choix:[[poisSvg(2),mq2('deux')],[poisSvg(1),mq2('un',3)],[poisSvg(3),mq2('trois',2)]],reponse:phraseCT(`POISSON${NBSP}1`,[tUnR2])})];
  const chiotSvg=(x,y,s,P,O,V,COL,tache)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#495057" stroke-width="4" stroke-linejoin="round"><path d="M44 -34 Q98 -50 92 -108" fill="none" stroke="#495057" stroke-width="20" stroke-linecap="round"/><path d="M44 -34 Q98 -50 92 -108" fill="none" stroke="${P}" stroke-width="13" stroke-linecap="round"/><ellipse cx="0" cy="-78" rx="64" ry="76" fill="${P}"/><ellipse cx="0" cy="-64" rx="34" ry="50" fill="${V}" stroke="none"/><ellipse cx="-30" cy="-12" rx="25" ry="15" fill="${P}"/><ellipse cx="30" cy="-12" rx="25" ry="15" fill="${P}"/><rect x="-44" y="-156" width="88" height="17" rx="8" fill="${COL}"/><circle cx="0" cy="-196" r="60" fill="${P}"/>${tache?'<ellipse cx="23" cy="-210" rx="21" ry="19" fill="#d9b38c" stroke="none"/>':''}<ellipse cx="-54" cy="-192" rx="21" ry="44" fill="${O}" transform="rotate(-11 -54 -226)"/><ellipse cx="54" cy="-192" rx="21" ry="44" fill="${O}" transform="rotate(11 54 -226)"/><ellipse cx="0" cy="-172" rx="33" ry="24" fill="${V}"/><circle cx="-22" cy="-208" r="9" fill="#212529" stroke="none"/><circle cx="22" cy="-208" r="9" fill="#212529" stroke="none"/><circle cx="-19" cy="-211" r="3" fill="#fff" stroke="none"/><circle cx="25" cy="-211" r="3" fill="#fff" stroke="none"/><ellipse cx="0" cy="-184" rx="13" ry="9" fill="#212529" stroke="none"/><path d="M-18 -167 Q-9 -158 0 -167 Q9 -158 18 -167" fill="none" stroke="#212529"/></g>`;
  const balleSvg=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="30" fill="#fa5252" stroke="#a61e4d" stroke-width="5"/><path d="M${x-26} ${y-14} Q${x-4} ${y} ${x-12} ${y+27}" fill="none" stroke="#fff" stroke-width="9"/></g>`;
  miniPaysageGS(outils,s2-.8,`Partager${NBSP}pareil${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="430" viewBox="0 0 1000 430"><rect width="1000" height="430" rx="36" fill="#e6fcf5"/><path d="M0 330 H1000 V394 Q1000 430 964 430 H36 Q0 430 0 394 Z" fill="#f1f3f5"/>${chiotSvg(250,320,1.2,'#a8652c','#6b3b1f','#f1c79a','#1c7ed6',0)}${chiotSvg(750,320,1.2,'#f8f9fa','#ced4da','#fff','#e64980',1)}${[160,250,340,660,750,840].map(x=>balleSvg(x,388)).join('')}</svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const POIS_ICONE=`<svg width="66" height="44" viewBox="0 0 66 44" style="vertical-align:-6px"><g transform="translate(36 22)"><path d="M14 0 L26 -11 L26 11 Z" fill="#e8a15c" stroke="#a0522d" stroke-width="3" stroke-linejoin="round"/><path d="M-24 0 Q-3 -19 16 0 Q-3 19 -24 0 Z" fill="#e8a15c" stroke="#a0522d" stroke-width="3"/><circle cx="-13" cy="-3" r="2.8" fill="#212529"/></g></svg>`;
  const jouer=(P,T,cam)=>{ joue(P,T,cam); /* l'icône de la question 2 : le poisson orange dessiné, pas l'emoji */ for(const sp of document.querySelectorAll('.mot')) if(sp.textContent.startsWith('POISSON')) sp.innerHTML=POIS_ICONE+sp.textContent.slice(7); if(T>=q1&&T<ap&&(T<s4||T>=q2)&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les chiots de la vétérinaire',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,q1,r1,s4,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
