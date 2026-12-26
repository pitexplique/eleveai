/* ============================================================
   Série Ti Margo, CP masse — PAYSAGE 03 : « La salle d'attente de la vétérinaire » (micro cp_masse_contenance_estimer), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-masse-estimer-paysage.json (Julie −6). Remplace la paysage Manim de cp_masse_contenance_estimer.
   Sofia, la vétérinaire (blouse verte, stéthoscope), range un hamster, un lapin, un chien du plus léger au plus lourd :
   je compare deux par deux sur la balance (balanceCal), puis je range. Questions : chat > lapin > hamster, le plus lourd → A (le chat) ;
   souris, tortue, poney sans balance → B (souris, tortue, poney). Pendant la question 2, les animaux ne sont PAS dans l'ordre
   d'un choix. Questions à x < 512. Ceinture blanche. Dessins propres : suffixe Cpm3.
   ============================================================ */

/* Sofia, la vétérinaire : blouse et pantalon verts, stéthoscope autour du cou, chignon ; (x, yBas) = les pieds */
function sofiaCpm3(c,x,yBas,s=1,{montre=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0ac69', VERT='#20c997', VERT_F='#0ca678';
  c.fillStyle=VERT_F; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill(); c.stroke();
  const hg=[-58,-142], hd=[58+70*montre,-142-70*montre];
  c.strokeStyle=VERT; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=VERT; c.strokeStyle=VERT_F; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.moveTo(-14,-252); c.lineTo(0,-226); c.lineTo(14,-252); c.closePath(); c.fill();
  c.fillStyle=VERT_F; c.fillRect(14,-200,22,24);
  /* le stéthoscope : le tube gris autour du cou, le disque argenté sur la poitrine */
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-22,-250); c.quadraticCurveTo(-30,-200,-14,-176); c.moveTo(22,-250); c.quadraticCurveTo(26,-214,-6,-190); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(-12,-172,10,0,7); c.fill(); c.stroke();
  /* la tête, le chignon */
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-326,20,0,7); c.fill(); c.beginPath(); c.arc(0,-292,38,Math.PI*.95,Math.PI*2.05); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-284,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-300,34,Math.PI*1.05,Math.PI*1.95); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-282,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Les animaux, de profil : (x, yBas) = le sol sous l'animal ; dir = 1 la tête à droite */
function hamsterCpm3(c,x,yBas,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,0,-40,80,lueur);
  c.fillStyle='#e8a35a'; c.strokeStyle='#a0611b'; c.lineWidth=3;
  for(const ex of [-4,22]){ c.beginPath(); c.arc(ex,-76,11,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#ffa8a8'; for(const ex of [-4,22]){ c.beginPath(); c.arc(ex,-76,5,0,7); c.fill(); }
  c.fillStyle='#e8a35a'; c.beginPath(); c.ellipse(0,-38,52,38,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(18,-28,28,22,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(32,-52,4.5,0,7); c.fill();
  c.fillStyle='#f783ac'; c.beginPath(); c.arc(52,-40,5,0,7); c.fill();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(-22,-2,11,5,0,0,7); c.ellipse(24,-2,11,5,0,0,7); c.fill();
  c.restore(); }
function lapinCpm3(c,x,yBas,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,0,-90,120,lueur);
  c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=3;
  for(const [ex,a] of [[24,-.12],[46,.22]]){ c.save(); c.translate(ex,-150); c.rotate(a); c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(0,0,11,40,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,2,5,30,0,0,7); c.fill(); c.restore(); }
  c.fillStyle='#ffffff'; c.beginPath(); c.arc(-56,-42,15,0,7); c.fill(); c.stroke();
  c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(-8,-50,50,46,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(36,-96,31,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(46,-102,4.5,0,7); c.fill();
  c.fillStyle='#f783ac'; c.beginPath(); c.arc(65,-92,5,0,7); c.fill();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(22,-6,28,8,0,0,7); c.fill();
  c.restore(); }
function chienCpm3(c,x,yBas,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,10,-100,150,lueur);
  const BRUN='#b5651d', BRUN_F='#7a3e0e';
  c.strokeStyle=BRUN; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-74,-104); c.quadraticCurveTo(-108,-120,-104,-160); c.stroke(); c.lineCap='butt';
  c.fillStyle=BRUN; c.strokeStyle=BRUN_F; c.lineWidth=3;
  for(const lx of [-58,-36,34,56]){ c.beginPath(); c.roundRect(lx-9,-80,18,80,6); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(0,-92,82,36,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(62,-116,26,34,.5,0,7); c.fill();
  c.beginPath(); c.arc(84,-140,34,0,7); c.fill(); c.stroke();
  c.fillStyle='#e8b27a'; c.beginPath(); c.ellipse(114,-128,24,16,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(134,-132,7,0,7); c.fill(); c.beginPath(); c.arc(92,-150,5,0,7); c.fill();
  c.fillStyle=BRUN_F; c.beginPath(); c.ellipse(68,-134,12,28,.35,0,7); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.moveTo(50,-126); c.lineTo(66,-100); c.stroke();
  c.restore(); }
function sourisCpm3(c,x,yBas,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,0,-30,70,lueur);
  c.strokeStyle='#f783ac'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(-36,-18); c.bezierCurveTo(-70,-40,-84,0,-96,-14); c.stroke(); c.lineCap='butt';
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(-2,-24,42,24,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(26,-52,16,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(26,-52,8,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(38,-28,22,16,-.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(44,-34,3.5,0,7); c.fill();
  c.fillStyle='#f783ac'; c.beginPath(); c.arc(60,-26,5,0,7); c.fill();
  c.restore(); }
function tortueCpm3(c,x,yBas,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,10,-40,110,lueur);
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=3;
  for(const lx of [-48,44]){ c.beginPath(); c.ellipse(lx,-10,15,12,0,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(86,-32,26,18,-.15,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(96,-38,4,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-22,74,58,0,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8ce99a'; for(const [hx,hy] of [[-34,-38],[0,-52],[34,-38],[-14,-22],[18,-22]]){ c.beginPath(); for(let k=0;k<6;k++){ const a=k/6*2*Math.PI; c.lineTo(hx+Math.cos(a)*13,hy+Math.sin(a)*11); } c.closePath(); c.fill(); }
  c.fillStyle='#2b8a3e'; c.fillRect(-74,-24,148,10);
  c.restore(); }
function poneyCpm3(c,x,yBas,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,-10,-140,128,lueur);
  const ROBE='#a0522d', ROBE_F='#5c2d0e', CRIN='#3b2412';
  c.strokeStyle=CRIN; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-96,-150); c.quadraticCurveTo(-130,-110,-118,-60); c.stroke(); c.lineCap='butt';
  c.fillStyle=ROBE; c.strokeStyle=ROBE_F; c.lineWidth=3;
  for(const lx of [-72,-48,48,72]){ c.beginPath(); c.roundRect(lx-11,-118,22,110,6); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.fillRect(lx-12,-14,24,14); c.fillStyle=ROBE; }
  c.beginPath(); c.ellipse(0,-140,104,48,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(56,-170); c.lineTo(90,-246); c.lineTo(126,-230); c.lineTo(100,-130); c.closePath(); c.fill();
  c.save(); c.translate(130,-240); c.rotate(.55); c.beginPath(); c.ellipse(0,0,44,26,0,0,7); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.moveTo(100,-262); c.lineTo(104,-290); c.lineTo(116,-264); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=CRIN; c.beginPath(); c.moveTo(52,-176); c.quadraticCurveTo(70,-240,98,-266); c.lineTo(104,-252); c.quadraticCurveTo(84,-220,70,-168); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(124,-252,5,0,7); c.fill(); c.beginPath(); c.arc(156,-222,4,0,7); c.fill();
  c.restore(); }
/* Un panier d'osier ouvert, sans anse : (x, yBas), w × h ; l'animal est dessiné AVANT, il dépasse du bord */
function panierCpm3(c,x,yBas,w,h){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath();
  c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.42,yBas); c.lineTo(x-w*.42,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.6)'; c.lineWidth=2.5; for(let k=1;k<4;k++){ const y=yBas-h+k*h/4; c.beginPath(); c.moveTo(x-w*(.5-.08*k/4),y); c.lineTo(x+w*(.5-.08*k/4),y); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w/2-4,yBas-h-8,w+8,12,5); c.fill(); }
/* Un animal dans son panier : qui = 'hamster' | 'lapin' | 'chien' ; (x, yBas) = le fond du panier */
function dansPanierCpm3(c,qui,x,yBas,k=1,lueur=0){
  if(qui==='hamster'){ if(lueur>0) lueurCP(c,x,yBas-60*k,90*k,lueur); hamsterCpm3(c,x,yBas-40*k,1.05*k); panierCpm3(c,x,yBas,140*k,62*k); }
  if(qui==='lapin'){ if(lueur>0) lueurCP(c,x,yBas-90*k,110*k,lueur); lapinCpm3(c,x-6*k,yBas-46*k,.92*k); panierCpm3(c,x,yBas,160*k,74*k); }
  if(qui==='chien'){ if(lueur>0) lueurCP(c,x,yBas-100*k,140*k,lueur); chienCpm3(c,x-12*k,yBas-34*k,.72*k); panierCpm3(c,x,yBas,220*k,90*k); /* 25/12 (6e fille) : chien .82 → .72, loin des fils */ } }
/* Une carte dessinée : (x, y) = le centre ; w × h ; l'animal posé sur le bas de la carte, son nom dessous */
function carteAnimalCpm3(c,x,y,w,h,dessin,{lueur=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(-w/2-7,-h/2-7,w+14,h+14,22); c.fill(); }
  c.fillStyle='#ffffff'; c.strokeStyle=lueur>0?'#e67700':'#495057'; c.lineWidth=lueur>0?7:4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,18); c.fill(); c.stroke();
  dessin(c,0,h/2-18); c.restore(); }
/* Une flèche horizontale « du plus léger au plus lourd » : de x1 à x2 en y */
function flecheHCpm3(c,x1,x2,y,coul='#e67700',u=1){ if(u<=0) return; const xx=x1+(x2-x1)*u; c.strokeStyle=coul; c.lineWidth=10; c.beginPath(); c.moveTo(x1,y); c.lineTo(xx-20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xx-30,y-24); c.lineTo(xx-30,y+24); c.lineTo(xx+6,y); c.closePath(); c.fill(); }
function ligneCpm3(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), esp=taille*.42, tot=ws.reduce((a,b)=>a+b,0)+esp*(parts.length-1); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=Math.min(1.12,zoom(T,t,.35)); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]+esp; }); }
/* La salle d'attente : mur menthe, plinthe, carrelage ; fenetre = la fenêtre sur les prés */
function cabinetCpm3(c,T,{fenetre=false}={}){ c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#c3fae8'; c.fillRect(-170,560,1396,130); c.fillStyle='#96f2d7'; c.fillRect(-170,556,1396,8);
  c.fillStyle='#dee2e6'; c.fillRect(-170,690,1396,70); c.strokeStyle='#ced4da'; c.lineWidth=3; for(let x=-170;x<1230;x+=90){ c.beginPath(); c.moveTo(x,690); c.lineTo(x,760); c.stroke(); }
  if(fenetre){ const x=400,y=150,w=260,h=200; c.fillStyle='#868e96'; c.fillRect(x-12,y-12,w+24,h+24); c.fillStyle='#a5d8ff'; c.fillRect(x,y,w,h);
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(x+w*.3,y+h,w*.6,h*.35,0,Math.PI,2*Math.PI); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(x+w*.85,y+h,w*.5,h*.28,0,Math.PI,2*Math.PI); c.fill(); c.restore();
    c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); } }
/* La cour : le ciel, une barrière en bois, l'herbe */
function courCpm3(c){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,800); c.fillStyle='#b2f2bb'; c.fillRect(-170,470,1396,290);
  c.fillStyle='#c08552'; for(let x=-150;x<1230;x+=70) c.fillRect(x,400,16,90); c.fillRect(-170,420,1396,12); c.fillRect(-170,456,1396,12);
  c.fillStyle='#8ce99a'; c.fillRect(-170,690,1396,70); }
const plateauCpm3=(x,yBas,s,penche,sg)=>{ const ang=penche*.16, L=290*s; return [x+sg*Math.cos(ang)*L,yBas-330*s-sg*Math.sin(ang)*L+120*s]; };

/* La balance à 2 plateaux à FILS LONGS (même dessin que balanceCal, mêmes plateaux au même endroit) : le fléau monte de (fil − 120)·s,
   pour passer AU-DESSUS des objets posés au lieu de les traverser ; les fils pendent du bout du fléau jusqu'au plateau */
function balFilsCpm3(c,x,yBas,s=1,{penche=0,gauche=null,droite=null,lueur=0,fil=250,ecart=132}={}){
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

FILMS['estimer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':16.685,'01-deux':5.39,'02-deux':2.915,'03-rang':5.685,'04-question':18.07,'04b-reponse':7.865,
    '05-question':21.425,'05b-reponse':11.835,'06-appris':7.525,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-deux':1.2,'02-deux':1.2,'03-rang':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,d1,d2,rg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:84px;} #carte .q{font-size:44px!important;line-height:1.06;margin-bottom:22px!important;} html.cpm3Q2 #carte .choix{font-size:35px!important;white-space:nowrap;} html.cpm3R #carte .q{font-size:42px!important;line-height:1.04;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSofia0=m0('Sofia'), tHam0=m0('hamster'), tLap0=m0('lapin'), tChien0=m0('chien'), tLeger0=m0('léger'), tLourd0=m0('lourd');
  const m1=(w,n=1)=>mot('01-deux',w,n), tComp1=m1('compare'), tHam1=m1('hamster'), tLeger1=m1('léger'), tLap1=m1('lapin');
  const m2=(w,n=1)=>mot('02-deux',w,n), tLap2=m2('lapin'), tLeger2=m2('léger'), tChien2=m2('chien');
  const m3=(w,n=1)=>mot('03-rang',w,n), tLeger3=m3('léger'), tLourd3=m3('lourd'), tHam3=m3('hamster'), tLap3=m3('lapin'), tChien3=m3('chien');
  const mq1=(w,n=1)=>mot('04-question',w,n), tChatQ1=mq1('chat'), tLapQ1=mq1('lapin'), tHamQ1=mq1('hamster'), tTroisQ1=mq1('trois');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tBat1=mr1('bat'), tBatB1=mr1('bat',2), tLourd1r=mr1('lourd');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSourisQ2=mq2('souris'), tTortueQ2=mq2('tortue'), tPoneyQ2=mq2('poney'), tLourdQ2=mq2('lourd');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSouris2r=mr2('souris'), tTortue2r=mr2('tortue'), tPoney2r=mr2('poney'), tLourd2r=mr2('lourd'), tTrois2r=mr2('trois');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCompA=mA('compare'), tDeuxA=mA('deux',2), tRangeA=mA('range'), tLegerA=mA('léger'), tLourdA=mA('lourd');
  const finTitre=tSofia0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  const BX=600, BY=690, BS=1;

  /* la balance des méthodes : à gauche le plus léger (en haut) */
  function balanceDeux(c,T,g,d,t0,tG,tD,tLeger){ const p=-douxE(entreE(T,t0,t0+.8));
    const [gx,gy]=plateauCpm3(BX,BY,BS,p,-1), [dx,dy]=plateauCpm3(BX,BY,BS,p,1);
    balFilsCpm3(c,BX,BY,BS,{penche:p,fil:380,ecart:150,gauche:(c,x,y)=>dansPanierCpm3(c,g,x,y,.85),droite:(c,x,y)=>dansPanierCpm3(c,d,x,y,.85)}); /* fils plus longs, animaux un peu plus petits : chaque animal reste dans le triangle des fils */
    if(T>=tG) etiquetteME(c,g,gx,gy+120,50,{z:zoom(T,tG,.45),coul:BLEU});
    if(T>=tD) etiquetteME(c,d,dx,dy+120,50,{z:zoom(T,tD,.45),coul:ROSE});
    if(T>=tLeger) etiquetteME(c,'plus léger',gx-200,62,56,{z:zoom(T,tLeger,.45),coul:BLEU});
    sofiaCpm3(c,40,690,1.5); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : deux balances, puis le rang des trois */
      if(T>=tCompA-.2) balFilsCpm3(c,250,430,.42,{fil:470,ecart:210,penche:-1,gauche:(c,x,y)=>dansPanierCpm3(c,'hamster',x,y,.44),droite:(c,x,y)=>dansPanierCpm3(c,'lapin',x,y,.44)}); /* 25/12 (6e fille) : fils écartés, animaux .44 : le chien et son panier dans le triangle des fils */
      if(T>=tDeuxA-.2) balFilsCpm3(c,770,430,.42,{fil:520,ecart:230,penche:-1,gauche:(c,x,y)=>dansPanierCpm3(c,'lapin',x,y,.44),droite:(c,x,y)=>dansPanierCpm3(c,'chien',x,y,.52)}); /* le chien (.52) plus grand que le lapin (.44) */
      if(T>=tRangeA){ hamsterCpm3(c,280,680,1); lapinCpm3(c,520,680,.8); chienCpm3(c,780,680,.8); }
      if(T>=tLegerA){ flecheHCpm3(c,265,790,482,ORANGE,entreE(T,tLegerA,tLourdA)); etiquetteME(c,'plus léger',125,482,46,{z:zoom(T,tLegerA,.45),coul:BLEU}); }
      if(T>=tLourdA) etiquetteME(c,'plus lourd',955,482,46,{z:zoom(T,tLourdA,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : dans la cour, sans balance ; PAS dans l'ordre d'un choix (tortue, poney, souris) */
      courCpm3(c); sofiaCpm3(c,-35,690,.8); const enR=T>=r2;
      if(!enR){ if(T>=tTortueQ2-.2) tortueCpm3(c,82,690,.62); /* 25/12 : la souris nettement plus petite, le poney nettement plus grand */
        if(T>=tPoneyQ2-.2) poneyCpm3(c,285,690,.8);
        if(T>=tSourisQ2-.2) sourisCpm3(c,470,690,.5,{dir:-1});
        if(T>=tLourdQ2) rondNombreE(c,'?',230,110,54,{z:zoom(T,tLourdQ2,.5),coul:ORANGE}); }
      else { /* ils se rangent : la souris, la tortue, le poney */
        if(T>=tSouris2r) sourisCpm3(c,88,690,.5,{lueur:T<tTortue2r?1:0});
        if(T>=tTortue2r) tortueCpm3(c,196,690,.62,{lueur:T<tPoney2r?1:0});
        if(T>=tPoney2r) poneyCpm3(c,367,690,.8,{lueur:1}); /* 26/12 (7e fille, EST12) : poney et étiquette loin de la carte Réponse */
        if(T>=tLourd2r) etiquetteME(c,'le plus lourd',353,250,42,{z:zoom(T,tLourd2r,.45),coul:ROSE});
        if(T>=tTrois2r){ flecheHCpm3(c,60,470,330,ORANGE,entreE(T,tTrois2r,tTrois2r+.6)); etiquetteME(c,'plus léger',60,250,38,{z:zoom(T,tTrois2r,.45),coul:BLEU}); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois cartes, le chat, le lapin, le hamster */
      cabinetCpm3(c,T); sofiaCpm3(c,-25,690,.85); const enR=T>=r1;
      const lu=enR&&T>=tA1?1:0;
      if(T>=tChatQ1-.1) carteAnimalCpm3(c,146,520,132,180,(c,x,y)=>chatE(c,x-5,y,.45) /* 26/12 : chat .45 recentré, à 10 px des bords de sa carte */,{lueur:lu,z:zoom(T,tChatQ1,.45)});
      if(T>=tLapQ1-.1) carteAnimalCpm3(c,290,520,132,180,(c,x,y)=>lapinCpm3(c,x,y,.46),{z:zoom(T,tLapQ1,.45)});
      if(T>=tHamQ1-.1) carteAnimalCpm3(c,434,520,132,180,(c,x,y)=>hamsterCpm3(c,x,y,.5),{z:zoom(T,tHamQ1,.45)});
      if(!enR){ if(T>=tTroisQ1) rondNombreE(c,'?',272,250,54,{z:zoom(T,tTroisQ1,.5),coul:ORANGE}); }
      else { if(T>=tBat1) etiquetteME(c,'bat',218,345,42,{z:zoom(T,tBat1,.45),coul:ORANGE});
        if(T>=tBatB1) etiquetteME(c,'bat',362,345,42,{z:zoom(T,tBatB1,.45),coul:ORANGE});
        if(T>=tLourd1r) etiquetteME(c,'le plus lourd',160,250,42,{z:zoom(T,tLourd1r,.45),coul:ROSE}); }
      tab.maj(); return; }

    if(T>=rg){ /* le rang : du plus léger au plus lourd */
      cabinetCpm3(c,T);
      if(T>=tLeger3){ etiquetteME(c,'plus léger',190,130,54,{z:zoom(T,tLeger3,.45),coul:BLEU}); flecheHCpm3(c,120,960,230,ORANGE,entreE(T,tLeger3,tLourd3)); }
      if(T>=tLourd3) etiquetteME(c,'plus lourd',880,130,54,{z:zoom(T,tLourd3,.45),coul:ROSE});
      if(T>=tHam3-.1) hamsterCpm3(c,230,690,1.4);
      if(T>=tLap3-.1) lapinCpm3(c,520,690,1.25);
      if(T>=tChien3-.1) chienCpm3(c,830,690,1.3);
      tab.maj(); return; }

    if(T>=d2){ cabinetCpm3(c,T); balanceDeux(c,T,'lapin','chien',d2-.6,tLap2,tChien2,tLeger2); tab.maj(); return; }
    if(T>=d1){ cabinetCpm3(c,T); balanceDeux(c,T,'hamster','lapin',d1,tHam1,tLap1,tLeger1); tab.maj(); return; }

    /* la salle d'attente : Sofia, trois paniers posés au sol */
    cabinetCpm3(c,T,{fenetre:true});
    sofiaCpm3(c,150,690,1.8);
    if(T>=tHam0-.1) dansPanierCpm3(c,'hamster',500,690,1.1);
    if(T>=tLap0-.1) dansPanierCpm3(c,'lapin',720,690,1.1);
    if(T>=tChien0-.1) dansPanierCpm3(c,'chien',970,690,1.1);
    ligneCpm3(c,[['du plus léger',tLeger0,BLEU],['au plus lourd',tLourd0,ROSE]],740,80,48,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Le chat est plus lourd'),qa('que le lapin.'),qa('Le lapin est plus lourd'),qa('que le hamster.'),qa('Qui est le plus lourd'),qa('des trois\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Sans balance,'),qb('range-les'),qb('du plus léger'),qb('au plus lourd\u00a0:'),qb('une souris,'),qb('une tortue,'),qb('un poney.')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse B\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le chat',tqa('A'),tqa('chat',2)],['le lapin',tqa('B'),tqa('lapin',3)],['le hamster',tqa('C'),tqa('hamster',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A\u00a0!']],
      reponse:[ra('Le chat bat le lapin,'),ra('et le lapin bat le hamster.'),ra('Le chat est le plus lourd.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['poney, tortue, souris',tqb('A'),tqb('poney',2)],['souris, tortue, poney',tqb('B'),tqb('souris',3)],['tortue, souris, poney',tqb('C'),tqb('tortue',4)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B\u00a0!']],
      reponse:[rb('La souris est toute petite.'),rb('La tortue est plus lourde.'),rb('Et le poney est'),rb('le plus lourd des trois.'),rb('A, c\'est l\'ordre'),rb('à l\'envers\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-rang')-.3,'Du plus léger<br>au plus lourd');
  return { clips,FIN,titre:'La salle d\'attente de la vétérinaire',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,d1,d2,rg,q1,r1,q2,r2,ap,f],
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
      document.documentElement.classList.toggle('cpm3Q2',T>=q2&&T<ap); document.documentElement.classList.toggle('cpm3R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
