/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 34 : « Les panneaux de la route » (notion « Les formes », micro gs_forme_classer), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-classer-paysage.json.
   Kenza est agente des routes. Le bord de la route (plein écran) : au début les panneaux sont mélangés, à la fin les caisses sont dans le camion.
   Sur l'ardoise : le sol vu d'en haut, des caisses ouvertes, les panneaux posés à plat dedans.
   Vrais codes français, sans mot ni chiffre : danger = triangle bordé de rouge ; ordre = disque ; renseignement = carré bleu ; cédez le passage = triangle, un sommet en bas.
   Q1 : le cédez le passage ? A jaune (triangles), B bleue (disques), C verte (carrés) → A.
   Q2 : une seule caisse bien rangée ? A rose (disques + un carré), B orange (rectangles + un triangle), C violette (trois triangles) → C.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire ; 3 seulement quand la voix le dit.
   ============================================================ */
FILMS['forme-classer']=function(outils){
  const PI=Math.PI;
  const DUR={'00-accroche':15.555,'01-formes':13.795,'02-couleur':17.91,'03-question':15.67,'03b-reponse':13.1,'04-question':19.39,'04b-reponse':19.525,'05-appris':8.635,'06-fin':3.14};
  /* ---------- les panneaux (suffixe KZ) : type, fond, bord, dessin ; le dessin est en centièmes de la taille, le même au tableau et sur la carte ---------- */
  const RG='#d9152b', BL='#1c5fc4', BB='#0b3270', NR='#20242a', VT='#1f8a48';
  const PIETON=[['M0 -15 V4 M0 3 L-9 20 M0 3 L9 20 M0 -11 L-11 1 M0 -11 L11 -1',null,NR,6.5],['M-5.5 -22 a5.5 5.5 0 1 0 11 0 a5.5 5.5 0 1 0 -11 0',NR]];
  const DOS=['M-27 17 V11 C-19 11 -19 -4 -12 -4 C-5 -4 -5 11 0 11 C5 11 5 -4 12 -4 C19 -4 19 11 27 11 V17 Z',NR];
  const FLECHE='M-6.5 32 V-6 H-21 L0 -33 L21 -6 H6.5 V32 Z', LISEREC=[['M-42 -42 H42 V42 H-42 Z',null,'#fff',3]], LISERED=[['M-42 0 a42 42 0 1 0 84 0 a42 42 0 1 0 -84 0',null,'#fff',3]];
  const FLD='M-34 -5 H12 V-17 L35 0 L12 17 V5 H-34 Z', FLG='M34 -5 H-12 V-17 L-35 0 L-12 17 V5 H34 Z';
  const PAN_KZ={
    virage:{type:'triangle',f:'#fff',b:RG,p:[['M-8 19 V9 C-8 -2 6 1 6 -9',null,NR,8],['M-6 -7 H18 L6 -23 Z',NR]]},
    travaux:{type:'triangle',f:'#ffd43b',b:RG,p:[DOS]},
    pietonT:{type:'triangle',f:'#fff',b:RG,p:PIETON}, cedez:{type:'triangle',f:'#fff',b:RG,p:[]},
    pietonD:{type:'disque',f:'#fff',b:RG,p:PIETON},
    interdit:{type:'disque',f:RG,b:'#9c0b1c',p:[['M-32 -8.5 H32 V8.5 H-32 Z','#fff']]},
    toutdroit:{type:'disque',f:BL,b:BB,p:[...LISERED,[FLECHE,'#fff']]},
    sens:{type:'carre',f:BL,b:BB,p:[...LISEREC,[FLECHE,'#fff']]},
    impasse:{type:'carre',f:BL,b:BB,p:[...LISEREC,['M-7 33 V-10 H7 V33 Z','#fff'],['M-23 -27 H23 V-10 H-23 Z',RG,'#fff',2.5]]},
    route:{type:'rectangle',f:BL,b:BB,p:[[FLD,'#fff']]}, vert:{type:'rectangle',f:VT,b:'#0c4a24',p:[[FLG,'#fff']]},
    barriere:{type:'rectangle',f:'#fff',b:RG,p:[-60,-24,12,48].map(x=>[`M${x} 40 L${x+28} -40 H${x+46} L${x+18} 40 Z`,RG])} };
  const rvb=h=>{ h=h.length===4?'#'+[...h.slice(1)].map(x=>x+x).join(''):h; return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)); }, hexa=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
  const mele=(a,b,u)=>{ const A=rvb(a), B=rvb(b); return hexa(A.map((v,i)=>v+(B[i]-v)*u)); };
  /* la couleur s'éteint : du gris, plus ou moins clair */
  const grise=(h,g)=>{ if(g<=0) return h; const [r,v,b]=rvb(h), l=60+(.3*r+.59*v+.11*b)*.76; return mele(h,hexa([l,l,l]),g); };
  const F_KZ=(n,x,y,t,a=0)=>({n,type:PAN_KZ[n].type,x,y,t,a,...(PAN_KZ[n].type==='rectangle'?{r:1.7}:{})}), epKZ=F=>PAN_KZ[F.n].b===RG?F.t*.098:F.t*.075;
  /* un panneau ; g = 1 : tout gris, sans dessin ; l'or des côtés passe sur le bord */
  function panneau(c,F,{cotes=[],tour=0,lueur=0,g=0}={}){ const K0=PAN_KZ[F.n], ep=epKZ(F);
    formeGF(c,F,{coul:grise(K0.f,g),bord:grise(K0.b,g),ep,lueur,decor:g>=1?null:d=>{ d.save(); d.globalAlpha*=1-g; d.scale(F.t/100,F.t/100); d.lineCap='round'; d.lineJoin='round'; for(const [p,f0,s0,w] of K0.p){ const P=new Path2D(p); if(f0){ d.fillStyle=f0; d.fill(P); } if(s0){ d.strokeStyle=s0; d.lineWidth=w; d.stroke(P); } } d.restore(); }});
    if(tour>0||cotes.some(v=>v>0)) formeGF(c,F,{coul:'transparent',bord:'transparent',ep:Math.max(9,ep*.62),cotes,tour}); }
  const panneauSvg=F=>{ const K0=PAN_KZ[F.n]; return formeSvgGF(F,{coul:K0.f,bord:K0.b,ep:epKZ(F),decor:`<g transform="scale(${F.t/100})" stroke-linecap="round" stroke-linejoin="round">${K0.p.map(([p,f0,s0,w])=>`<path d="${p}" fill="${f0||'none'}"${s0?` stroke="${s0}" stroke-width="${w}"`:''}/>`).join('')}</g>`}); };

  /* ---------- les caisses ouvertes, vues d'en haut : (x, y) = le milieu ; dedans, les panneaux sont donnés autour du milieu ---------- */
  const LC=388, HC=304, MUR=14, BOIS='#c98f55';
  const caisseCoul=k=>{ const f0=(COUL_GF[k]||[k])[0], b=(COUL_GF[k]||[0,'#5c3317'])[1]; return [f0,b,mele(f0,'#ffffff',.74)]; };
  function caisse(c,x,y,k,{w=LC,h=HC,lueur=0}={}){ const [f0,b,p]=caisseCoul(k), a=x-w/2, d=y-h/2; c.save(); c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(a+7,d+9,w,h); if(lueur>.02){ c.save(); c.globalAlpha*=lueur; c.shadowColor='#ffb700'; c.shadowBlur=36; c.fillStyle='#ffe34d'; for(let i=0;i<2;i++) c.fillRect(a-9,d-9,w+18,h+18); c.restore(); }
    c.lineJoin='miter'; c.fillStyle=f0; c.strokeStyle=b; c.lineWidth=5; c.fillRect(a,d,w,h); c.fillStyle=p; c.fillRect(a+MUR,d+MUR,w-2*MUR,h-2*MUR); c.fillStyle='rgba(0,0,0,.09)'; c.fillRect(a+MUR,d+MUR,w-2*MUR,9); c.fillRect(a+MUR,d+MUR,9,h-2*MUR);
    c.strokeRect(a+2,d+2,w-4,h-4); c.lineWidth=4; c.strokeRect(a+MUR,d+MUR,w-2*MUR,h-2*MUR); c.beginPath(); for(const [u,v,p1,q1] of [[a,d,1,1],[a+w,d,-1,1],[a,d+h,1,-1],[a+w,d+h,-1,-1]]){ c.moveTo(u+3*p1,v+3*q1); c.lineTo(u+MUR*p1,v+MUR*q1); } c.stroke(); c.restore(); }
  const caisseSvg=(k,L)=>{ const [f0,b,p]=caisseCoul(k), w=LC, h=HC, u=MUR; return `<svg width="330" height="222" viewBox="-165 -111 330 222" style="display:block;overflow:visible"><g transform="scale(.715)"><rect x="${-w/2+2}" y="${-h/2+2}" width="${w-4}" height="${h-4}" fill="${f0}" stroke="${b}" stroke-width="5"/><rect x="${-w/2+u}" y="${-h/2+u}" width="${w-2*u}" height="${h-2*u}" fill="${p}" stroke="${b}" stroke-width="4"/>${L.map(panneauSvg).join('')}</g></svg>`; };
  const dans=(F,x,y)=>({...F,x:F.x+x,y:F.y+y});

  /* les places des quatre cases de l'ardoise (la carte couvre x > 745) */
  const X1=100, X2=534, Y1=206, Y2=553;
  const CEDEZ=F_KZ('cedez',X1,178,262,PI), POSE=F_KZ('cedez',X2,Y1-32,136,PI);
  const Q1C=[['jaune',X2,Y1,[F_KZ('virage',-88,40,136),F_KZ('travaux',88,40,136)]],['bleu',X1,Y2,[F_KZ('interdit',-86,0,146),F_KZ('toutdroit',86,0,146)]],['vert',X2,Y2,[F_KZ('sens',-86,0,132),F_KZ('impasse',86,0,132)]]];
  const Q2C=[['rose',X1,Y1,[F_KZ('pietonD',-88,-66,108),F_KZ('toutdroit',84,-66,108),F_KZ('sens',-88,68,100),F_KZ('interdit',84,68,108)]],
    ['orange',X2,Y1,[F_KZ('pietonT',-88,-49,116),F_KZ('route',86,-62,146),F_KZ('barriere',-86,70,146),F_KZ('vert',86,70,146)]],
    ['violet',X1,Y2,[F_KZ('virage',-70,42,168),F_KZ('travaux',112,90,88),F_KZ('pietonT',82,-46,116,.42)]]];
  /* la pastille se pose sur le coin en haut à droite de sa caisse */
  const coin=([,x,y])=>({type:'disque',t:.01,x:x+LC/2-27-55.7,y:y-HC/2+2}), PAST={dirs:[0,0,0]};

  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-formes':1.4,'02-couleur':1.6,'03-question':10.4,'03b-reponse':2,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tKenza=m0('Kenza',2), tMel=m0('mélangés'), tFormes=m0('formes');
  const m1=m('01-formes'), D1=[m1('triangle'),m1('disque'),m1('carré')], F1=[m1('Un',2)-.3,m1('Et')-.3,1e9];
  const m2=m('02-couleur'), tRouge=m2('rouge'), tEns=m2('ensemble'), tNon=m2('Non'), tForme=m2('forme'), tCoul=m2('couleur'), tTrois=m2('trois'), tAvT=m2('avec'), tTri=m2('triangles'), tLa=m2('Celui-là'), tSom=m2('sommet'), tAvD=m2('avec',2), tDis=m2('disques');
  const mq=m('03-question'), tCe=mq('panneau'), nq1=['jaune','bleue','verte'].map(w=>mq(w));
  const mr=m('03b-reponse'), t3=mr('trois'), tTriR=mr('triangle'), tSomR=mr('sommet'), tVa=mr('va'), tTris=mr('triangles'), tRoute=mr('Et')-.15, tLaisse=mr('laisse');
  const mq2=m('04-question'), tLaq=mq2('Laquelle'), nq2=['rose','orange','violette'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tVio=ms('violette'), tQue=ms('triangles'), tGr=ms('grand'), tPe=ms('petit'), tPen=ms('penché'), tRose=ms('rose'), tCar=ms('carré'), tDisR=ms('disques'), tOra=ms("l'orange"), tTriO=ms('triangle'), tRect=ms('rectangles'), tTout=ms('Tout')-.2;
  const mA=m('05-appris'), tRang=mA('ranger'), tFoA=mA('formes'), tJe=mA('je'), tCoA=mA('couleur'), tReg=mA('regarde',2);
  const finTitre=m0('Kenza')-.1, CAD=[-105,0,1267,720];

  /* ---------- le bord de la route, en plein écran ---------- */
  const SOLP=1012;
  /* poser une forme debout : son point le plus bas touche le sol */
  const debout=(F,sol=SOLP)=>{ const [,ym,,h]=boiteGF({...F,x:0,y:0}); return {...F,y:sol-epKZ(F)*.5-(ym+h/2)}; };
  const TAS=[['virage',790,146,.07],['interdit',944,134,0],['sens',1096,124,-.08],['toutdroit',1246,134,0],['travaux',1400,146,-.07]].map(([n,x,t,a])=>debout(F_KZ(n,x,0,t,a)));
  function arbreKZ(c,x,y,s){ c.fillStyle='#7a4a26'; c.fillRect(x-9*s,y-60*s,18*s,62*s); c.fillStyle='#3f9b4a'; for(const [dx,dy,r] of [[-34,-86,38],[34,-86,38],[0,-128,46],[0,-82,42]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } c.fillStyle='rgba(255,255,255,.16)'; c.beginPath(); c.arc(x-12*s,y-140*s,22*s,0,7); c.fill(); }
  function routeKZ(c){ let g=c.createLinearGradient(0,0,0,600); g.addColorStop(0,'#7cc8fb'); g.addColorStop(1,'#e2f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,620);
    c.fillStyle='#fff'; for(const [x,y,s] of [[190,130,1.1],[1770,150,.9],[1000,360,.7]]){ for(const [dx,dy,r] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    c.fillStyle='#a9dba0'; c.beginPath(); c.moveTo(0,520); c.quadraticCurveTo(320,400,700,510); c.quadraticCurveTo(1100,410,1420,500); c.quadraticCurveTo(1700,420,1920,500); c.lineTo(1920,660); c.lineTo(0,660); c.closePath(); c.fill();
    c.fillStyle='#7cc46d'; c.fillRect(0,590,1920,80); for(const [x,s] of [[60,1.15],[545,.95],[1470,.8],[1880,1.2]]) arbreKZ(c,x,622,s);
    g=c.createLinearGradient(0,650,0,850); g.addColorStop(0,'#6d757e'); g.addColorStop(1,'#59616a'); c.fillStyle=g; c.fillRect(0,650,1920,200); c.fillStyle='#fff'; c.fillRect(0,662,1920,9); c.fillRect(0,828,1920,10); for(let x=-40;x<1920;x+=190) c.fillRect(x,742,110,10);
    g=c.createLinearGradient(0,850,0,1080); g.addColorStop(0,'#8ed07a'); g.addColorStop(1,'#5fae52'); c.fillStyle=g; c.fillRect(0,850,1920,230); c.strokeStyle='#4c9643'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<46;k++){ const x=(k*173)%1920, y=872+(k*61)%195; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-15); c.moveTo(x+5,y); c.lineTo(x+8,y-18); c.stroke(); }
    /* le petit muret de béton : les panneaux sont posés contre lui */
    c.fillStyle='rgba(30,60,20,.25)'; c.fillRect(706,1000,794,18); c.fillStyle='#d5d9dd'; c.strokeStyle='#7d868e'; c.lineWidth=5; c.beginPath(); c.moveTo(726,884); c.lineTo(1476,884); c.lineTo(1492,1008); c.lineTo(710,1008); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#eef0f2'; c.fillRect(729,887,745,15); }
  function camionKZ(c,T,charge){ const v=Math.sin(T*26)*1.1; c.save(); c.lineJoin='round'; c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(1040,810,430,18,0,0,7); c.fill(); c.translate(0,v);
    if(charge) /* les trois caisses rangées, la forme dessinée devant */ [['jaune','triangle',762,['virage','travaux']],['bleu','disque',930,['interdit','toutdroit']],['vert','carre',1098,['sens','impasse']]].forEach(([k,ty,x,N])=>{ const [f0,b0]=caisseCoul(k);
        N.forEach((n,i)=>panneau(c,debout(F_KZ(n,x-37+74*i,0,ty==='triangle'?66:58),524))); c.fillStyle=f0; c.strokeStyle=b0; c.lineWidth=5; c.beginPath(); c.rect(x-76,506,152,132); c.fill(); c.stroke(); formeGF(c,{type:ty,x,y:ty==='triangle'?584:571,t:ty==='triangle'?78:64},{coul:'#ffffff',bord:b0,ep:6}); });
    c.fillStyle='#3a4149'; c.fillRect(660,700,740,34);                                     /* le châssis */
    c.fillStyle='#ff7a1a'; c.strokeStyle='#8f3b00'; c.lineWidth=6; c.beginPath(); c.rect(650,632,540,80); c.fill(); c.stroke(); c.fillStyle='#e8590c'; for(let x=740;x<1150;x+=112) c.fillRect(x,635,7,54);
    for(let x=656;x<1184;x+=66){ c.fillStyle='#fff'; c.fillRect(x,690,33,16); c.fillStyle=RG; c.fillRect(x+33,690,Math.min(33,1187-x-33),16); }
    c.fillStyle='#ff7a1a'; c.beginPath(); c.moveTo(1204,452); c.lineTo(1340,452); c.lineTo(1398,580); c.lineTo(1436,596); c.lineTo(1436,732); c.lineTo(1204,732); c.closePath(); c.fill(); c.stroke();  /* la cabine */
    c.fillStyle='#bfe6ff'; c.lineWidth=5; c.beginPath(); c.moveTo(1232,480); c.lineTo(1324,480); c.lineTo(1366,578); c.lineTo(1232,578); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(1250,574); c.lineTo(1296,484); c.lineTo(1314,484); c.lineTo(1268,574); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(1218,592); c.lineTo(1218,716); c.moveTo(1376,592); c.lineTo(1376,716); c.stroke(); c.fillStyle='#343a40'; c.fillRect(1236,612,34,10); c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(1410,628,26,34,6); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(1384,712,66,28,6); c.fill();
    /* le gyrophare */ const e=.5+.5*Math.sin(T*6); c.fillStyle='#343a40'; c.fillRect(1240,440,56,12); c.save(); c.shadowColor='#ffa200'; c.shadowBlur=50*e; c.fillStyle=mele('#e67700','#ffe066',e); c.beginPath(); c.roundRect(1247,410,42,32,[16,16,2,2]); c.fill(); c.restore(); c.strokeStyle='#8f3b00'; c.lineWidth=4; c.beginPath(); c.roundRect(1247,410,42,32,[16,16,2,2]); c.stroke(); c.restore();
    for(const x of [770,900,1312]){ c.fillStyle='#23272b'; c.beginPath(); c.arc(x,746,62,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,746,30,0,7); c.fill(); c.fillStyle='#495057'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(x+Math.cos(k*1.257)*18,746+Math.sin(k*1.257)*18,4.5,0,7); c.fill(); } } }
  /* Kenza : casque blanc, gilet jaune à bandes, manches bleues, gants ; b0, b1 = ses deux bras */
  const KX=1745, KY=1020, KS=1.74;
  function kenza(c,b0,b1){ const x=KX, y=KY, s=KS, main=(g,b)=>b>1?[g*(70+(b-1.25)*50),-298]:[g*(62+30*b),-190-70*b]; c.save(); c.fillStyle='rgba(20,50,15,.28)'; c.beginPath(); c.ellipse(x,y,100*s,15*s,0,0,7); c.fill(); c.restore(); /* sans les bras de base : les manches sont redessinées */ c.save(); c.beginPath(); c.rect(x-80*s,y-400*s,160*s,106*s); c.rect(x-42*s,y-296*s,84*s,300*s); c.clip(); personneGS(c,x,y,s,{haut:'#2b4a9b',tablier:false,cheveux:'#2b1a10',peau:'#b9794a'}); c.restore(); c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=3;
    c.fillStyle='#ffe100'; c.strokeStyle='#8a7400'; c.beginPath(); c.moveTo(-43,-291); c.lineTo(43,-291); c.lineTo(57,-108); c.lineTo(-57,-108); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#2b4a9b'; c.beginPath(); c.moveTo(-15,-291); c.lineTo(15,-291); c.lineTo(0,-252); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-252); c.lineTo(0,-108); c.stroke();
    c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=2; for(const v of [-206,-160]){ const w=43+14*(v+291)/183; c.beginPath(); c.rect(-w,v,2*w,17); c.fill(); c.stroke(); }
    /* le casque */ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3.5; c.beginPath(); c.arc(0,-356,49,PI,2*PI); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-60,-362,120,13,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-10,-404); c.lineTo(-10,-362); c.moveTo(10,-404); c.lineTo(10,-362); c.stroke();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15,-335,7,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15+2.5,-337.5,2.5,0,7); c.fill(); }
    c.lineCap='round'; for(const [g,b] of [[-1,b0],[1,b1]]){ const [u,v]=main(g,b); for(const [k,l] of [['#16275a',25],['#3a5fc0',19]]){ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); c.moveTo(g*38,-274); c.lineTo(u,v); c.stroke(); } c.fillStyle=PEAU_GF.gant[0]; c.strokeStyle='#8f4d00'; c.lineWidth=3; c.beginPath(); c.arc(u,v,18,0,7); c.fill(); c.stroke(); } c.restore(); }
  const ROUTE=decorGF(routeKZ,true);
  function sceneRoute(T,fin){ const c=K.fond; ROUTE(c); camionKZ(c,T,fin); const b=1, px=KX-92*KS;
    /* le panneau planté, que Kenza tient par son poteau */ c.fillStyle='rgba(20,50,15,.3)'; c.beginPath(); c.ellipse(px,SOLP,34,8,0,0,7); c.fill(); c.fillStyle='#adb5bd'; c.strokeStyle='#5c636a'; c.lineWidth=4; c.beginPath(); c.rect(px-8,330,16,SOLP-330); c.fill(); c.stroke();
    panneau(c,F_KZ(fin?'cedez':'pietonT',px,fin?290:328,136,fin?PI:0),{lueur:fin?0:lumGF(T,tKenza+.5,tKenza+2.2)});
    kenza(c,b,fin?1.25+.18*Math.sin(T*7):.15);
    if(!fin) TAS.forEach((F,i)=>{ const ordre={triangle:0,disque:1,carre:2}[F.type], t=tFormes-.95+ordre*.5; panneau(c,F,{lueur:Math.max(lumGF(T,tMel-1+i*.22,tMel-.55+i*.22),lumGF(T,t,t+.45))}); }); }

  /* ---------- 01 : trois panneaux plantés au bord de la route (vus de face) ---------- */
  const TROIS=[F_KZ('virage',122,322,330),F_KZ('interdit',530,272,286),F_KZ('sens',934,272,266)];
  const BORD=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,430); g.addColorStop(0,'#a9dcff'); g.addColorStop(1,'#eef9ff'); c.fillStyle=g; c.fillRect(-106,0,1268,430); c.fillStyle='#b9e2ae'; c.beginPath(); c.moveTo(-106,400); c.quadraticCurveTo(180,330,460,396); c.quadraticCurveTo(800,320,1162,390); c.lineTo(1162,480); c.lineTo(-106,480); c.closePath(); c.fill();
    c.fillStyle='#656d76'; c.fillRect(-106,470,1268,126); c.fillStyle='#fff'; c.fillRect(-106,478,1268,6); c.fillRect(-106,582,1268,6); for(let x=-90;x<1162;x+=130) c.fillRect(x,530,74,7); c.fillStyle='#7fca6c'; c.fillRect(-106,596,1268,124); c.strokeStyle='#4c9643'; c.lineWidth=3; for(let k=0;k<30;k++){ const x=-100+(k*173)%1256, y=622+(k*41)%90; c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y-11); c.moveTo(x+4,y); c.lineTo(x+7,y-13); c.stroke(); } });
  function voitureCote(c,x,y,k,T){ c.save(); c.translate(x,y); c.lineJoin='round'; c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0,2,104,8,0,0,7); c.fill(); const [f0,b0]=COUL_GF[k]; c.fillStyle=f0; c.strokeStyle=b0; c.lineWidth=5; c.beginPath(); c.moveTo(-100,-18); c.lineTo(-100,-46); c.lineTo(-62,-54); c.lineTo(-38,-88); c.lineTo(34,-88); c.lineTo(62,-54); c.lineTo(100,-44); c.lineTo(100,-18); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d8f0ff'; c.beginPath(); c.moveTo(-48,-55); c.lineTo(-31,-80); c.lineTo(-6,-80); c.lineTo(-6,-55); c.closePath(); c.moveTo(4,-55); c.lineTo(4,-80); c.lineTo(28,-80); c.lineTo(48,-55); c.closePath(); c.fill(); c.stroke(); for(const g of [-58,58]){ c.fillStyle='#23272b'; c.beginPath(); c.arc(g,-14,20,0,7); c.fill(); c.fillStyle='#dee2e6'; c.beginPath(); c.arc(g,-14,9,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(g-9*Math.cos(T*9),-14-9*Math.sin(T*9)); c.lineTo(g+9*Math.cos(T*9),-14+9*Math.sin(T*9)); c.stroke(); } c.restore(); }
  function scene1(c,T){ BORD(c); voitureCote(c,-260+(T-s1)*112,574,'jaune',T);
    TROIS.forEach((F,i)=>{ const l=lumGF(T,D1[i],F1[i],.25), P0={...F,t:F.t*(1+.06*l)}; c.fillStyle='rgba(20,50,15,.28)'; c.beginPath(); c.ellipse(F.x,664,44,9,0,0,7); c.fill(); c.fillStyle='#b4bbc2'; c.strokeStyle='#5c636a'; c.lineWidth=4; c.beginPath(); c.rect(F.x-11,F.y,22,664-F.y); c.fill(); c.stroke();
      panneau(c,P0,{lueur:l,tour:l}); }); }

  /* ---------- le sol, vu d'en haut ---------- */
  const peindreSol=c=>{ c.fillStyle='#8f979f'; c.fillRect(-106,0,1268,720); for(let k=0;k<900;k++){ const x=-106+(k*389.7)%1268, y=(k*217.3)%720; c.fillStyle=k%2?'rgba(255,255,255,.16)':'rgba(30,36,44,.15)'; c.beginPath(); c.arc(x,y,1.5+k%4*.7,0,7); c.fill(); } };
  const SOL=decorGF(peindreSol);

  /* 02 : la couleur s'éteint, les formes restent, chacun va dans sa caisse */
  const XG=228, XD=828, YH=158, YB=531;
  function scene2(c,T){ SOL(c); const g=douxE(entreE(T,tCoul-.55,tCoul+.5)), pres=douxE(entreE(T,tEns-.9,tEns-.05))*(1-douxE(entreE(T,tNon-.05,tNon+.65)));
    const u=douxE(entreE(T,tAvT+.05,tTri+.15)), v=douxE(entreE(T,tAvD+.05,tDis+.15)), W=560, H=338;
    const A0=F_KZ('pietonT',XG+pres*158,YH+30,236), B0=F_KZ('pietonD',XD-pres*158,YH,214), A1={...A0,x:XG+128,y:YB+29,t:200}, B1={...B0,x:XD+128,y:YB,t:200};
    caisse(c,XG,YB,BOIS,{w:W,h:H,lueur:lumGF(T,tTri,tLa-.4)}); caisse(c,XD,YB,BOIS,{w:W,h:H,lueur:lumGF(T,tDis)});
    panneau(c,F_KZ('travaux',XG-128,YB+29,200),{g,cotes:cotesGF(3,[0,1,2],lumGF(T,tTri,tLa-.4))}); panneau(c,F_KZ('toutdroit',XD-128,YB,200),{g,tour:lumGF(T,tDis)});
    const FA=melangeGF(A0,A1,u), FB=melangeGF(B0,B1,v), fo=lumGF(T,tForme,tForme+.75), r=lumGF(T,tRouge-.35,tEns-1.2);
    panneau(c,FA,{g,lueur:Math.max(r,fo),cotes:cotesGF(3,[0,1,2],Math.max(lumGF(T,tTrois,tAvT-.1),lumGF(T,tTri,tLa-.4)))}); panneau(c,FB,{g,lueur:Math.max(r,fo),tour:lumGF(T,tDis)}); lumiereTourGF(c,FB,entreE(T,tLa+.1,tSom+.55));
    if(T>=tTrois&&T<tAvT-.05) bulleNbGS(c,FA.x,FA.y,3,{r:44,z:zoom(T,tTrois,.3)});
    /* le doigt vient d'en haut : il pousse les panneaux */
    const pousse=(F,a,b)=>{ if(T<a-.45||T>b+.5) return; const e=1-douxE(entreE(T,a-.45,a))+douxE(entreE(T,b,b+.5)); doigtGF(c,F.x,F.y-14-460*e,.95,-PI/2,{cadre:CAD}); }; pousse(FA,tAvT+.05,tTri+.15); pousse(FB,tAvD+.05,tDis+.15); }

  /* ---------- les questions ---------- */
  function caisses(c,T,L,lum=()=>0,option=()=>({})){ L.forEach(([k,x,y,P0],i)=>{ caisse(c,x,y,k,{lueur:lum(i)}); P0.forEach((F,j)=>{ const {z=1,...o}=option(i,j); panneau(c,{...dans(F,x,y),t:F.t*z},o); }); }); }
  function question1(c,T){ SOL(c); caisses(c,T,Q1C,i=>lumGF(T,nq1[i],nq1[i]+1.1)); const e=douxE(entreE(T,tCe-1.25,tCe-.1)), F={...CEDEZ,y:CEDEZ.y-430*(1-e)}; if(T>=tCe-1.25){ panneau(c,F,{lueur:lumGF(T,tCe,tCe+1)}); if(T<tCe+1) doigtGF(c,F.x,F.y-30-300*douxE(entreE(T,tCe+.35,tCe+1)),1,-PI/2,{cadre:CAD}); }
    K.pastilles(c,T,0,Q1C.map(coin),PAST); }
  /* « laisse passer les autres » : un carrefour vu d'en haut */
  function voitureHaut(c,x,y,a,k,frein=0){ const [f0,b0]=COUL_GF[k]; c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-84,-40,178,90,24); c.fill(); c.fillStyle='#23272b'; for(const u of [-56,46]) for(const g of [-1,1]) c.fillRect(u-17,g*46-7,36,14); c.fillStyle=f0; c.strokeStyle=b0; c.lineWidth=5; c.beginPath(); c.roundRect(-90,-45,180,90,[20,30,30,20]); c.fill(); c.stroke();
    c.fillStyle='#d8f0ff'; c.lineWidth=4; c.beginPath(); c.moveTo(24,-32); c.lineTo(48,-37); c.lineTo(48,37); c.lineTo(24,32); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.rect(-64,-31,17,62); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(-40,-32,56,64); c.fillStyle='#fff3bf'; for(const g of [-1,1]){ c.beginPath(); c.roundRect(78,g*30-8,12,16,4); c.fill(); }
    c.save(); if(frein>0){ c.shadowColor='#ff2020'; c.shadowBlur=30*frein; } c.fillStyle=frein>.5?'#ff3b3b':'#a01212'; for(const g of [-1,1]){ c.beginPath(); c.roundRect(-91,g*30-9,12,18,4); c.fill(); } c.restore(); c.restore(); }
  const CARREF=decorGF(c=>{ c.fillStyle='#86cd72'; c.fillRect(-106,0,1268,720); c.fillStyle='#6fb85d'; for(let k=0;k<60;k++){ c.beginPath(); c.arc(-100+(k*211)%1256,(k*97)%720,6+k%3*3,0,7); c.fill(); } c.fillStyle='#656d76'; c.fillRect(-106,150,1268,250); c.fillRect(310,390,260,330);
    c.fillStyle='#fff'; c.fillRect(-106,158,1268,7); c.fillRect(-106,385,416,7); c.fillRect(570,385,592,7); c.fillRect(316,392,7,330); c.fillRect(557,392,7,330); for(let x=-90;x<1162;x+=120) c.fillRect(x,271,70,8); for(let y=450;y<720;y+=90) c.fillRect(436,y,8,52); for(let x=450;x<552;x+=36) c.fillRect(x,398,24,14);
    for(const [x,y,s] of [[30,570,1],[190,640,.75],[160,60,.8],[760,58,.85],[1080,66,.8],[1080,600,.95]]){ c.fillStyle='rgba(20,60,20,.3)'; c.beginPath(); c.arc(x+8,y+10,62*s,0,7); c.fill(); c.fillStyle='#3f9b4a'; for(let k=0;k<7;k++){ c.beginPath(); c.arc(x+Math.cos(k*.9)*34*s,y+Math.sin(k*.9)*34*s,32*s,0,7); c.fill(); } c.fillStyle='#57b562'; c.beginPath(); c.arc(x-8*s,y-8*s,32*s,0,7); c.fill(); } });
  function carrefour(c,T){ CARREF(c); const e=douxE(entreE(T,tRoute-.4,tRoute+1.45)), B=entreE(T,tLaisse-.55,tLaisse+1.7), d=1000*Math.pow(entreE(T,tLaisse+1.2,q2+.2),1.6);
    let x=500, y=880-370*e, a=-PI/2; if(d>0){ const R=66, v=510-(332+R); if(d<v) y=510-d; else if(d<v+R*PI/2){ const p=(d-v)/R; x=500+R*(1-Math.cos(p)); y=332+R-R*Math.sin(p); a=-PI/2+p; } else { x=500+R+d-v-R*PI/2; y=332; a=0; } }
    voitureHaut(c,-250+1650*B,332,0,'bleu'); voitureHaut(c,x,y,a,'rouge',lumGF(T,tRoute+.6,tLaisse+1.15));
    /* le panneau, au bord de la petite route */ c.fillStyle='rgba(20,50,15,.3)'; c.beginPath(); c.ellipse(720,694,38,9,0,0,7); c.fill(); c.fillStyle='#b4bbc2'; c.strokeStyle='#5c636a'; c.lineWidth=4; c.beginPath(); c.rect(711,500,18,194); c.fill(); c.stroke(); panneau(c,F_KZ('cedez',720,500,196,PI),{lueur:lumGF(T,tRoute+.35,tLaisse-.2)}); }
  /* le panneau passe au-dessus des deux autres, puis se pose entre eux : il ne traverse rien */
  const glisseA=u=>{ const a=Math.min(1,u/.68), b=Math.max(0,(u-.68)/.32), h=Math.min(1,a*1.3), M=melangeGF(CEDEZ,POSE,a); return {...M,y:CEDEZ.y+(50-CEDEZ.y)*h+(POSE.y-50)*b}; };
  function reponse1(c,T){ if(T>=tRoute){ carrefour(c,T); return; } SOL(c); const u=douxE(entreE(T,tVa-.15,tTris-.05)), F=glisseA(u), tous=lumGF(T,tTris), l=Math.max(lumGF(T,t3,tSomR-.15),tous);
    caisses(c,T,Q1C,i=>i===0?tous:0,i=>i===0?{cotes:cotesGF(3,[0,1,2],tous)}:{}); panneau(c,F,{cotes:cotesGF(3,[0,1,2],l),lueur:lumGF(T,tTriR,tSomR-.2)});
    if(T>=t3&&T<tSomR-.15) bulleNbGS(c,F.x,F.y,3,{r:46,z:zoom(T,t3,.3)});
    /* le sommet en bas */ const so=lumGF(T,tSomR,tVa-.15); if(so>0){ const [x,y]=sommetsGF(F)[0], b=1+.14*Math.sin((T-tSomR)*7); c.save(); c.shadowColor='#ff8800'; c.shadowBlur=30; c.fillStyle='#ffe34d'; c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.arc(x,y,25*so*b,0,7); c.fill(); c.stroke(); c.restore(); }
    if(T>=tVa-.5&&T<tTris+.4){ const e=1-douxE(entreE(T,tVa-.5,tVa))+douxE(entreE(T,tTris-.1,tTris+.4)); doigtGF(c,F.x,F.y-14-460*e,1,-PI/2,{cadre:CAD}); } K.pastilles(c,T,0,Q1C.map(coin),PAST); }
  function question2(c,T){ SOL(c); caisses(c,T,Q2C,i=>lumGF(T,nq2[i],nq2[i]+1.1)); demandeCT(c,X2,Y2,96,zoom(T,tLaq,.4)); K.pastilles(c,T,1,Q2C.map(coin),PAST); }
  function reponse2(c,T){ SOL(c); const un=(t,b)=>lumGF(T,t,b), saute=(t,b)=>T>t&&T<b?Math.abs(Math.sin((T-t)*6)):0;
    const tousV=un(tQue,tGr-.25), V=[un(tGr,tPe-.15),un(tPe,tPen-.35),un(tPen,tRose-.6)], ca=un(tCar,tDisR-.25), tr=un(tTriO,tRect-.2), nD=un(tDisR,tOra-.5), nR=un(tRect);
    caisses(c,T,Q2C,i=>i===2?un(tVio,tQue+.4):i===0?un(tRose,tCar-.1):un(tOra,tTriO-.15),(i,j)=>{
      if(i===2) return {cotes:cotesGF(3,[0,1,2],Math.max(tousV,V[j])),lueur:V[j],z:1+(j?.05:.02)*V[j]};
      if(i===0) return j===2?{cotes:cotesGF(4,[0,1,2,3],ca),z:1+.13*saute(tCar,tDisR-.3)}:{tour:nD};
      return j===0?{cotes:cotesGF(3,[0,1,2],tr),z:1+.11*saute(tTriO,tRect-.25)}:{cotes:cotesGF(4,[0,1,2,3],nR)}; });
    K.pastilles(c,T,1,Q2C.map(coin),PAST); }

  /* ---------- 05 : trois idées, trois dessins, dans l'ordre de la voix ---------- */
  const PAN=[-86,331,748], PL=394;
  const FOND5=decorGF(c=>{ peindreSol(c); for(const x of PAN){ c.fillStyle='#fff8e1'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x,56,PL,608,26); c.fill(); c.stroke(); } });
  function scene5(c,T){ FOND5(c); [lumGF(T,tRang,tJe-.15),lumGF(T,tJe,tReg-.3),lumGF(T,tReg)].forEach((l,i)=>{ if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=14*l; c.beginPath(); c.roundRect(PAN[i],56,PL,608,26); c.stroke(); c.restore(); } });
    const x=i=>PAN[i]+PL/2, l=lumGF(T,tFoA,tJe-.15); caisse(c,x(0),360,BOIS,{w:346,h:540}); for(const [n,dx,dy,t,a] of [['virage',-54,-128,176,0],['cedez',50,12,176,PI],['travaux',-54,176,160,0]]) panneau(c,F_KZ(n,x(0)+dx,360+dy,t,a),{cotes:cotesGF(3,[0,1,2],l)});
    panneau(c,F_KZ('virage',x(1),404,290),{g:douxE(entreE(T,tCoA-.45,tCoA+.45))});
    panneau(c,F_KZ('pietonT',x(2),404,290),{cotes:[0,1,2].map(i=>lumGF(T,tReg+.1+i*.4))}); }

  const plein=T=>T<s1||(T>=tTout&&T<ap)||T>=f?{x:330,sol:1010,ech:186,ry:.12}:null;
  function dessiner(T){ if(plein(T)){ sceneRoute(T,T>=s1); return; } const c=tab.c; tab.effacer();
    if(T>=ap) scene5(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) scene2(c,T); else scene1(c,T);
    tab.maj(); }

  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:tRoute,choix:Q1C.map(([k,,,L],i)=>[caisseSvg(k,L),nq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:tTout,choix:Q2C.map(([k,,,L],i)=>[caisseSvg(k,L),nq2[i]])})];
  const mv=(n,x,y,t,a)=>panneauSvg(F_KZ(n,x,y,t,a));
  miniPaysageGS(outils,s1+.5,`Range par formes<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="36" fill="#dfe5ea"/>${mv('virage',170,205,262,0)}${mv('interdit',492,150,222)}${mv('sens',826,146,206,.12)}${mv('toutdroit',300,424,206)}${mv('cedez',664,372,256,PI)}${mv('impasse',884,428,160,-.1)}</svg></div>`);
  return { clips,FIN,titre:'Les panneaux de la route',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,tRoute,q2,r2,tTout,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tTout]],f,plein}) };
};
