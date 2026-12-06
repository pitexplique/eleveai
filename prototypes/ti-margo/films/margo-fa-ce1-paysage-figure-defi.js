/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 10 : « Les dalles de la marbrière » (micro ce1_figure_defi), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-figure-defi-paysage.json.
   Maëlle, la marbrière (lunettes de protection, casque anti-bruit, tablier, gants), découpe une dalle de pierre à la meuleuse ;
   des dalles de toutes les formes sont posées contre le mur. Le DÉFI qui mélange le lot :
   je vérifie chaque indice sur chaque figure ; carré et rectangle : 4 angles droits (codes), carré 4 côtés égaux, rectangle 2 longs, 2 courts ;
   figures cachées : 4 petits carrés + le grand = 5.
   Q1 : « J'ai 3 côtés et un angle droit » : A le carré, B le triangle rectangle, C le cercle → B.
   Q2 (choix de la mère du 06/12) : « J'ai 4 côtés égaux et 4 angles droits » : dalles A carré, B rectangle, C triangle rectangle → A ;
   codes ✓ puis côtés égaux ✓ sur A, ✗ sur B (« 2 longs, 2 courts ») et C (« 3 côtés »). Plus de « un carré est un rectangle spécial ».
   Dessins communs : figureFA, rectPtsFA, triRectPtsFA, cercleFA, codeFA, equerreFA, marqueFA. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier de pierre : le mur en gros blocs gris clair, le sol de béton */
function atelierFa10PE(c){ c.fillStyle='#dee2e6'; c.fillRect(-170,-40,1396,580);
  c.strokeStyle='rgba(134,142,150,.45)'; c.lineWidth=3;
  for(let r=0;r<8;r++){ const y=-40+r*80; c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke();
    for(let x=-170+(r%2)*90;x<1226;x+=180){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+80); c.stroke(); } }
  c.fillStyle='#adb5bd'; c.fillRect(-170,540,1396,16); c.fillStyle='#ced4da'; c.fillRect(-170,556,1396,260);
  c.fillStyle='rgba(255,255,255,.5)'; for(let k=0;k<26;k++){ c.beginPath(); c.arc(-150+k*55,590+(k*37)%90,3,0,7); c.fill(); } }
/* La pierre (marbre) : remplit le chemin courant d'une couleur claire avec des veines ; à appeler après c.beginPath()… */
function veinesFa10PE(c,x0,y0,w,h,coul='rgba(73,80,87,.28)'){ c.strokeStyle=coul; c.lineWidth=3;
  for(let k=0;k<3;k++){ const y=y0+h*(.2+.3*k); c.beginPath(); c.moveTo(x0-10,y); c.bezierCurveTo(x0+w*.3,y-h*.15,x0+w*.6,y+h*.2,x0+w+10,y-h*.05); c.stroke(); } }
/* UNE DALLE de pierre : la figure (pts) en pierre veinée, bord foncé ; o = options de figureFA (lueurCotes, numCotes, alpha…) */
function dalleFa10PE(c,pts,{coul='#f1f3f5',trait='#495057',lw=8,veine='rgba(73,80,87,.28)',alpha=1,z=1,...o}={}){ if(z<=0) return;
  const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]), x0=Math.min(...xs), y0=Math.min(...ys), w=Math.max(...xs)-x0, h=Math.max(...ys)-y0;
  const [gx,gy]=centreFA(pts), k=Math.min(1.08,z);
  c.save(); c.translate(gx,gy); c.scale(k,k); c.translate(-gx,-gy); c.globalAlpha=alpha;
  figureFA(c,pts,{coul,trait,lw:0.01,ombre:true,alpha});
  c.save(); c.beginPath(); c.moveTo(...pts[0]); for(const p of pts.slice(1)) c.lineTo(...p); c.closePath(); c.clip(); veinesFa10PE(c,x0,y0,w,h,veine); c.restore();
  c.restore();
  figureFA(c,pts,{coul:null,trait,lw,z,alpha,...o}); }
/* Une dalle RONDE (disque de pierre) */
function disqueFa10PE(c,x,y,r,{coul='#e9ecef',trait='#495057',lw=8,alpha=1,z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.globalAlpha=alpha;
  cercleFA(c,x,y,r,{coul,trait,lw,z,lueur});
  const k=Math.min(1.08,z); c.save(); c.beginPath(); c.arc(x,y,r*k-4,0,7); c.clip(); veinesFa10PE(c,x-r,y-r,2*r,2*r); c.restore(); c.restore(); }
/* Les dalles debout contre le mur (vues de face) : un carré, un rectangle, un triangle, un disque */
function dallesMurFa10PE(c,T,lueur=0){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-30,220,500,350,30); c.fill(); }
  dalleFa10PE(c,rectPtsFA(-10,300,210,240,-4),{coul:'#f8f9fa',lw:6});
  dalleFa10PE(c,[[180,545],[420,545],[300,330]],{coul:'#fff4e6',lw:6,veine:'rgba(166,112,63,.3)'});
  disqueFa10PE(c,90,455,78,{coul:'#e7f5ff',lw:6});
  dalleFa10PE(c,rectPtsFA(330,400,130,145,3),{coul:'#f3f0ff',lw:6,veine:'rgba(95,61,196,.25)'}); void T; }
/* L'établi de pierre (plateau à yT) et la dalle posée dessus, vue un peu d'en haut ; coupe = longueur déjà coupée (px) ; lueur */
function etabliFa10PE(c,x0,x1,yT,yBas,{coupe=0,lueur=0}={}){ c.fillStyle='#495057'; c.fillRect(x0+20,yT+24,26,yBas-yT-24); c.fillRect(x1-46,yT+24,26,yBas-yT-24);
  c.fillStyle='#343a40'; c.fillRect(x0,yT,x1-x0,26);
  /* la dalle : dessus (parallélogramme) + épaisseur */
  const a=[x0+30,yT-14], b=[x1-40,yT-14], d=[x0+70,yT-74], e=[x1,yT-74];
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x0+10,yT-100,x1-x0+10,110,20); c.fill(); }
  c.fillStyle='#ced4da'; c.fillRect(a[0],yT-14,b[0]-a[0],14);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...e); c.lineTo(...d); c.closePath(); c.fill();
  c.save(); c.clip(); veinesFa10PE(c,a[0],d[1],e[0]-a[0],60); c.restore();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...e); c.lineTo(...d); c.closePath(); c.stroke();
  /* le trait de coupe, au crayon puis la fente */
  const cx=x0+(x1-x0)*.62; c.setLineDash([10,8]); c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-30,yT-14); c.lineTo(cx+10,yT-74); c.stroke(); c.setLineDash([]);
  if(coupe>0){ c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(cx-30,yT-14); c.lineTo(cx-30+40*coupe,yT-14-60*coupe); c.stroke(); }
  return [cx-30+40*coupe,yT-14-60*coupe]; }
/* La MEULEUSE (corps vert, poignée, disque) ; le disque en (x, y) ; T = la poussière */
function meuleuseFa10PE(c,x,y,T,{marche=true}={}){ c.save(); c.translate(x,y);
  if(marche){ c.fillStyle='rgba(222,226,230,.8)'; for(let k=0;k<9;k++){ const t=(T*1.6+k/9)%1, a=-.4-k*.25; c.globalAlpha=1-t; c.beginPath(); c.arc(-Math.cos(a)*60*t-10,-Math.sin(a)*70*t-20*t,6+8*t,0,7); c.fill(); } c.globalAlpha=1;
    c.fillStyle='#ffd43b'; for(let k=0;k<5;k++){ const t=(T*2.3+k/5)%1; c.beginPath(); c.arc(-30-50*t,10+16*t*k/5,3,0,7); c.fill(); } }
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,0,38,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(0,0,10,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(10,-60,130,44,18); c.fill(); c.fillStyle='#212529'; c.fillRect(120,-56,40,36);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-6,-46,40,22,8); c.fill(); c.fillRect(40,-104,16,50);
  c.restore(); }
/* MAËLLE, la marbrière, debout, tournée vers la gauche : queue de cheval, LUNETTES de protection, CASQUE ANTI-BRUIT rouge, chemise, tablier, gants ;
   ses deux mains tiennent la meuleuse (mains = [x, y] de la poignée) */
function maelleFa10PE(c,x,yBas,{mains=null,s=1}={}){ const PEAU='#e0ac69';
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-50,-230,44,222,14); c.roundRect(6,-230,44,222,14); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-64,-26,60,28,10); c.roundRect(2,-26,60,28,10); c.fill();
  c.fillStyle='#4c6ef5'; c.beginPath(); c.roundRect(-72,-440,144,236,38); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-58,-392,116,302,14); c.fill(); c.fillStyle='#343a40'; c.fillRect(-38,-262,76,40);
  c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(-48,-390); c.lineTo(-30,-434); c.moveTo(48,-390); c.lineTo(30,-434); c.stroke();
  /* la tête : queue de cheval, lunettes, casque anti-bruit */
  c.fillStyle='#7a3e10'; c.beginPath(); c.ellipse(52,-500,22,50,-.5,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-15,-470,30,36); c.beginPath(); c.arc(-4,-506,48,0,7); c.fill();
  c.fillStyle='#7a3e10'; c.beginPath(); c.arc(-2,-516,50,Math.PI*1.05,Math.PI*1.98); c.fill();
  c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.roundRect(-50,-528,76,30,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-513,5,0,7); c.arc(4,-513,5,0,7); c.fill();
  c.strokeStyle='#8a4a14'; c.lineWidth=4; c.beginPath(); c.arc(-12,-482,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.strokeStyle='#c92a2a'; c.lineWidth=10; c.beginPath(); c.arc(-4,-512,56,Math.PI*1.1,Math.PI*1.9); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(22,-528,26,44,10); c.fill(); c.strokeStyle='#a51111'; c.lineWidth=3; c.stroke();
  c.restore();
  /* les deux bras vers la poignée de la meuleuse, gants gris */
  if(mains){ const [hx,hy]=mains;
    for(const [sx,sy,dy] of [[x-58*s,yBas-410*s,40],[x+40*s,yBas-405*s,70]]){ const mx=(sx+hx)/2, my=(sy+hy)/2+dy;
      c.strokeStyle='#4c6ef5'; c.lineWidth=28*s; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(sx,sy); c.lineTo(mx,my); c.stroke();
      c.strokeStyle=PEAU; c.lineWidth=22*s; c.beginPath(); c.moveTo(mx,my); c.lineTo(hx+(sx>x?40:0),hy); c.stroke();
      c.fillStyle='#868e96'; c.beginPath(); c.arc(hx+(sx>x?40:0),hy,17*s,0,7); c.fill(); } } }
/* Le fond calme des explications et des questions : un grand plateau de pierre claire */
function fondFa10PE(c){ c.fillStyle='#868e96'; c.fillRect(-170,-40,1396,840);
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(-30,10,1120,680); c.fillStyle='#f1f3f5'; c.fillRect(-40,0,1120,680);
  veinesFa10PE(c,-40,0,1120,680,'rgba(134,142,150,.25)'); }
/* La LOUPE (pour vérifier) : verre en (x, y), rayon r */
function loupeFa10PE(c,x,y,r=60){ c.save(); c.strokeStyle='#8a5a2b'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(x+r*.7,y+r*.7); c.lineTo(x+r*1.7,y+r*1.7); c.stroke();
  c.fillStyle='rgba(208,235,255,.35)'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=10; c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r*.7,Math.PI*1.1,Math.PI*1.45); c.stroke(); c.restore(); }

FILMS['figure-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.36,'01-indices':5.085,'02-carre-rectangle':10.5,'03-caches':10.075,'04-question':16.155,'04b-reponse':7.985,
    '05-question':12.065,'05b-reponse':11.65,'06-appris':11.28,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-indices':1.2,'02-carre-rectangle':1.2,'03-caches':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ind,cr,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme aux épisodes 01 à 09) : zone visible ≈ x −10..1040, y 100..640 */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:42px!important;line-height:1.05;} body.repFa10P #carte .q{margin-bottom:36px;} body.repFa10P2 #carte .q{font-size:40px!important;} #carte .ligne{display:block;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaelle0=m0('Maëlle'), tMarb0=m0('marbrière'), tDecoupe0=m0('découpe'), tDalles0=m0('dalles'), tFormes0=m0('formes'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-indices',w,n), tDevinette1=m1('devinette'), tVerifie1=m1('vérifie'), tSur1=m1('sur'), tFigure1=m1('figure');
  const m2=(w,n=1)=>mot('02-carre-rectangle',w,n), tQuatre2=m2('quatre'), tDroits2=m2('droits'), tCarre2b=m2('carré',2), tQuatre2b=m2('quatre',2), tCotes2=m2('côtés'), tEgaux2=m2('égaux'),
    tRect2b=m2('rectangle',2), tDeux2b=m2('deux',2), tLongs2=m2('longs'), tDeux2c=m2('deux',3), tCourts2=m2('courts');
  const m3=(w,n=1)=>mot('03-caches',w,n), tCachees3=m3('cachées'), tQuatre3=m3('quatre'), tPetits3=m3('petits'), tGrand3=m3('grand'), tQuatre3b=m3('Quatre',2), tPlus3=m3('plus'), tUn3=m3('un'), tCinq3=m3('cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDevQ1=mq1('Devinette'), tAQ1=mq1('A'), tBQ1=mq1('B'), tCQ1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tTrois1=mr1('Trois'), tCotes1=mr1('côtés'), tTri1=mr1('triangle'), tAvec1=mr1('Avec'), tAngle1=mr1('angle'), tDroit1=mr1('droit'), tRect1=mr1('rectangle');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDevQ2=mq2('Devinette'), tAQ2=mq2('A'), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQuatre2r=mr2('Quatre'), tDroits2r=mr2('droits'), tQuatre2r2=mr2('quatre',2), tEgaux2r=mr2('égaux'), tCarre2r=mr2('carré'),
    tDalleB2=mr2('dalle'), tDeux2r=mr2('deux'), tLongs2r=mr2('longs'), tCourts2r=mr2('courts'), tDalleC2=mr2('dalle',2), tTrois2r=mr2('trois');
  const mA=(w,n=1)=>mot('06-appris',w,n), tVerifieA=mA('vérifie'), tCarreA=mA('carré'), tQuatreA=mA('quatre'), tQuatreA2=mA('quatre',2), tCompteA=mA('compte'), tPuisA=mA('puis');
  const finTitre=tMaelle0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a', VERT='#2b8a3e';
  const coin=(pts,i)=>[pts[i],pts[(i+pts.length-1)%pts.length],pts[(i+1)%pts.length]];
  /* les codes d'une figure : un par coin, aux instants ts, avec une lueur juste après */
  const codes=(c,pts,ts,T,t=40,idx=null)=>ts.forEach((ti,j)=>{ const i=idx?idx[j]:j; if(T>=ti-.05){ const [S,P,Q]=coin(pts,i); codeFA(c,S,P,Q,{t,lw:6,u:entreE(T,ti-.05,ti+.35),lueur:T<ti+.7?1:0}); } });
  const etal=(t0,t1,n)=>Array.from({length:n},(_,k)=>t0+(t1-t0)*k/Math.max(1,n-1));
  const lu=(T,t,d=.25)=>T>=t?Math.min(1,entreE(T,t,t+d)):0;
  /* une ligne « texte + ✓/✗ » dans la bande du haut (questions) */
  const ligneOk=(c,T,t,txt,x,y,ok,coul,taille=40,s=46,d=44)=>{ if(T<t) return; const w=etiquetteME(c,txt,x,y,taille,{z:zoom(T,t,.45),coul}); marqueFA(c,x+w+d,y,ok,{s,lw:s*.22,u:entreE(T,t+.2,t+.6)}); };

  /* les dessins des questions (06/12, relecture HD) : DEUX EN HAUT, UN EN BAS, grands (~200), dans la partie visible du tableau (x 15..515, y 100..640) ;
     la lettre de chaque choix est DANS sa figure (les numéros des côtés restent dehors, rien dessous) ; les étiquettes de la réponse dans la place libre */
  const Q1A=rectPtsFA(20,112,195,195), Q1B=triRectPtsFA(290,312,215,200,0), Q1C=[118,500,100];
  const Q2A=rectPtsFA(66,150,180,180), Q2B=rectPtsFA(22,425,205,115), Q2C=triRectPtsFA(308,590,200,180,0);
  const L1P={A:[117.5,209.5,30],B:[364,242,28],C:[118,500,30]}, L2P={A:[156,240,30],B:[72,482.5,28],C:[363.5,534.5,28]};
  /* une étiquette sur DEUX lignes (même cadre que etiquetteME) ; renvoie la demi-largeur */
  const etiq2=(c,lignes,x,y,taille,{z=1,coul='#212529'}={})=>{ if(z<=0) return 0; const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
    const w=Math.max(...lignes.map(s=>c.measureText(s).width))+t*.8, lh=t*1.15, h=lignes.length*lh+t*.45;
    c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
    c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((s,i)=>c.fillText(s,x,y+(i-(lignes.length-1)/2)*lh+t*.04)); c.restore(); return w/2; };
  const lettre=(c,l,P,z,coul,alpha=1)=>{ c.save(); c.globalAlpha=alpha; rondNombreE(c,l,P[0],P[1],P[2],{z,coul,fond:'rgba(255,255,255,.95)'}); c.restore(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const ic=(t,y,k)=>{ if(T<t) return; const z=zoom(T,t,.4); c.save(); c.translate(90,y); c.scale(z,z);
        if(k===0){ c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.arc(-8,-8,30,0,7); c.stroke(); c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(14,14); c.lineTo(40,40); c.stroke(); }
        if(k===1){ const p=rectPtsFA(-45,-45,90,90); figureFA(c,p,{coul:null,trait:CRAIE.blanc,lw:5,ombre:false}); for(let i=0;i<4;i++){ const [S,P,Q]=coin(p,i); codeFA(c,S,P,Q,{t:18,lw:3}); } }
        if(k===2){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.strokeRect(-45,-45,90,90); c.beginPath(); c.moveTo(0,-45); c.lineTo(0,45); c.moveTo(-45,0); c.lineTo(45,0); c.stroke(); }
        c.restore(); };
      ic(tVerifieA,240,0); ic(tCarreA,405,1); ic(tCompteA,570,2);
      if(T>=tVerifieA) ecrire(c,'je vérifie chaque indice',190,240,52*zoom(T,tVerifieA,.4),CRAIE.blanc,'left');
      if(T>=tCarreA) ecrire(c,`carré${NBSP}:`,190,345,52*zoom(T,tCarreA,.4),CRAIE.blanc,'left');
      if(T>=tQuatreA) ecrire(c,'4 côtés égaux,',190,410,52*zoom(T,tQuatreA,.4),CRAIE.jaune,'left');
      if(T>=tQuatreA2) ecrire(c,'4 angles droits',190,470,52*zoom(T,tQuatreA2,.4),CRAIE.jaune,'left');
      if(T>=tCompteA) ecrire(c,'je compte les petites figures,',190,570,48*zoom(T,tCompteA,.4),CRAIE.blanc,'left');
      if(T>=tPuisA) ecrire(c,'puis les grandes',190,630,52*zoom(T,tPuisA,.4),CRAIE.jaune,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois dalles A carré (en haut à gauche), B rectangle (en bas à gauche), C triangle rectangle (en bas à droite) ;
         « 4 côtés égaux et 4 angles droits » → A ; ses deux indices ✓ en haut à droite, à côté de A */
      fondFa10PE(c); const enR=T>=r2, pale=t=>enR?1-.55*entreE(T,t,t+.4):1;
      const lcA={}, ncA={}; if(enR) etal(tQuatre2r2,tEgaux2r,4).forEach((t,i)=>{ if(T>=t){ lcA[i]=lu(T,t); ncA[i]=lu(T,t); } });
      if(enR||T>=tAQ2) dalleFa10PE(c,Q2A,{coul:'#e7f5ff',veine:'rgba(24,100,171,.22)',z:enR?1:zoom(T,tAQ2,.45),lueurCotes:lcA,numCotes:ncA,taille:30,ecart:28});
      const lcB={}; if(enR){ if(T>=tLongs2r){ lcB[0]=lu(T,tLongs2r); lcB[2]=lu(T,tLongs2r); } if(T>=tCourts2r){ lcB[1]=lu(T,tCourts2r); lcB[3]=lu(T,tCourts2r); } }
      const aB=T>=tDalleB2?1:pale(tA2), aC=T>=tDalleC2?1:pale(tA2);
      if(enR||T>=tBQ2) dalleFa10PE(c,Q2B,{coul:'#fff4e6',veine:'rgba(166,112,63,.28)',z:enR?1:zoom(T,tBQ2,.45),lueurCotes:lcB,alpha:aB});
      const lcC={}, ncC={}; if(enR) etal(tTrois2r,tTrois2r+.5,3).forEach((t,i)=>{ if(T>=t){ lcC[i]=lu(T,t); ncC[i]=lu(T,t); } });
      const {0:nc0C,...ncC12}=ncC;  /* le « 1 » de la base est posé à part, plus bas (relecture HD2 : il touchait le halo jaune) */
      if(enR||T>=tCQ2) dalleFa10PE(c,Q2C,{coul:'#f3f0ff',veine:'rgba(95,61,196,.22)',z:enR?1:zoom(T,tCQ2,.45),lueurCotes:lcC,numCotes:ncC12,taille:30,ecart:28,alpha:aC});
      if(nc0C>0){ const s=Math.min(1.15,nc0C); c.save(); c.globalAlpha=aC; c.translate(421,631); c.scale(s,s); c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle';
        c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(0,0,30*.72,0,7); c.fill(); c.fillStyle=FA_ROUGE; c.fillText('1',0,30*.04); c.restore(); }
      if(enR) codes(c,Q2A,etal(tQuatre2r,tDroits2r,4),T,30);
      [['A',tAQ2,1],['B',tBQ2,aB],['C',tCQ2,aC]].forEach(([l,t,a])=>{ if(enR||T>=t) lettre(c,l,L2P[l],enR?1:zoom(T,t,.5),enR&&l==='A'?VERT:'#e8590c',a); });
      if(!enR){ if(T>=tDevQ2) rondNombreE(c,'?',390,240,42,{z:zoom(T,tDevQ2,.5),coul:ORANGE}); tab.maj(); return; }
      /* la réponse : sur A, un code dans chaque coin (4 angles droits ✓), puis les côtés comptés (4 côtés égaux ✓) ; B ✗ (2 longs, 2 courts) ; C ✗ (3 côtés) */
      if(T>=tDroits2r){ etiq2(c,['4 angles','droits'],380,175,30,{z:zoom(T,tDroits2r,.45),coul:ROSE}); marqueFA(c,482,175,true,{s:40,lw:9,u:entreE(T,tDroits2r+.2,tDroits2r+.6)}); }
      if(T>=tEgaux2r){ etiq2(c,['4 côtés','égaux'],380,295,30,{z:zoom(T,tEgaux2r,.45),coul:BLEU}); marqueFA(c,482,295,true,{s:40,lw:9,u:entreE(T,tEgaux2r+.2,tEgaux2r+.6)}); }
      if(T>=tDeux2r) etiq2(c,['2 longs,','2 courts'],124.5,592,30,{z:zoom(T,tDeux2r,.45),coul:'#d9480f'});
      if(T>=tCourts2r+.2) marqueFA(c,176,482.5,false,{s:40,lw:9,u:entreE(T,tCourts2r+.2,tCourts2r+.6)});
      if(T>=tTrois2r) etiquetteME(c,'3 côtés',450,428,30,{z:zoom(T,tTrois2r,.45),coul:'#5f3dc4'});
      if(T>=tTrois2r+.5) marqueFA(c,485,502,false,{s:36,lw:8,u:entreE(T,tTrois2r+.5,tTrois2r+.9)});
      void tCarre2r; tab.maj(); return; }

    if(T>=q1){ /* question 1 : « 3 côtés et un angle droit » ; A le carré (en haut à gauche), B le triangle rectangle (en haut à droite), C le cercle (en bas à gauche) → B ;
         les indices ✓ en bas à droite, sous B */
      fondFa10PE(c); const enR=T>=r1, pale=enR?1-.55*entreE(T,tB1,tB1+.4):1;
      if(enR||T>=tAQ1) dalleFa10PE(c,Q1A,{coul:'#e7f5ff',veine:'rgba(24,100,171,.22)',z:enR?1:zoom(T,tAQ1,.45),alpha:pale});
      const lcB={}, ncB={}; if(enR) etal(tTrois1,tCotes1+.3,3).forEach((t,i)=>{ if(T>=t){ lcB[i]=T<tAvec1?lu(T,t):0; ncB[i]=lu(T,t); } });
      if(enR||T>=tBQ1) dalleFa10PE(c,Q1B,{coul:'#fff4e6',veine:'rgba(166,112,63,.28)',z:enR?1:zoom(T,tBQ1,.45),lueurCotes:lcB,numCotes:ncB,taille:30,ecart:28});
      if(enR||T>=tCQ1) disqueFa10PE(c,...Q1C,{coul:'#f3f0ff',z:enR?1:zoom(T,tCQ1,.45),alpha:pale});
      [['A',tAQ1],['B',tBQ1],['C',tCQ1]].forEach(([l,t])=>{ if(enR||T>=t) lettre(c,l,L1P[l],enR?1:zoom(T,t,.5),enR&&l==='B'?VERT:'#e8590c',enR&&l!=='B'?pale:1); });
      if(!enR){ if(T>=tDevQ1) rondNombreE(c,'?',385,500,42,{z:zoom(T,tDevQ1,.5),coul:ORANGE}); tab.maj(); return; }
      /* la réponse : 3 côtés (comptés) → un triangle ; l'équerre dans le coin, le code → un angle droit */
      ligneOk(c,T,tCotes1,'3 côtés',360,415,true,'#d9480f',32,42,42);
      if(T>=tTri1&&T<tAvec1) etiquetteME(c,'un triangle',399,490,32,{z:zoom(T,tTri1,.45),coul:'#495057'});
      const S=Q1B[0];
      if(T>=tAngle1){ const al=T<tRect1?1:1-.6*entreE(T,tRect1,tRect1+.4); equerreFA(c,S[0],S[1],{a:90,sens:-1,L1:205,L2:225,z:zoom(T,tAngle1,.4),lueurCoin:T<tRect1?1:0,alpha:al}); }
      if(T>=tDroit1) codeFA(c,S,Q1B[1],Q1B[2],{t:38,lw:6,u:entreE(T,tDroit1,tDroit1+.4),lueur:T<tRect1?1:0});
      if(T>=tAngle1) lettre(c,'B',L1P.B,1,VERT);  /* la lettre B reste lisible par-dessus l'équerre */
      ligneOk(c,T,tDroit1,'un angle droit',366,490,true,ROSE,28,38,34);
      if(T>=tRect1) etiq2(c,['le triangle','rectangle'],399,585,32,{z:zoom(T,tRect1,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=ca){ /* les figures cachées : un carré coupé en 4 petits carrés ; 4 petits + le grand = 5 */
      fondFa10PE(c); const X=260, Y=190, L=390, h=L/2;
      dalleFa10PE(c,rectPtsFA(X,Y,L,L),{coul:'#fff9db',veine:'rgba(230,119,0,.2)',lw:10,z:zoom(T,ca+.1,.45),lueurCotes:T>=tGrand3&&T<tQuatre3b+.2?{0:1,1:1,2:1,3:1}:{}});
      if(T>=ca+.1){ c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(X+h,Y); c.lineTo(X+h,Y+L); c.moveTo(X,Y+h); c.lineTo(X+L,Y+h); c.stroke(); }
      const petits=[[X,Y],[X+h,Y],[X+h,Y+h],[X,Y+h]];
      etal(tQuatre3,tCarres3()-.05,4).forEach((t,k)=>{ if(T>=t&&T<tGrand3){ const v=lu(T,t,.3); c.fillStyle=`rgba(255,212,59,${.6*v})`; c.fillRect(petits[k][0]+8,petits[k][1]+8,h-16,h-16); } });
      if(T>=tCachees3) etiquetteME(c,'des figures cachées',455,140,44,{z:zoom(T,tCachees3,.45),coul:ROUGE});
      if(T>=tQuatre3) etiquetteME(c,'4 petits',125,300,44,{z:zoom(T,tQuatre3,.45),coul:ORANGE});
      if(T>=tGrand3) etiquetteME(c,'le grand',125,430,44,{z:zoom(T,tGrand3,.45),coul:'#d9480f'});
      const eq=[['4',tQuatre3b,0],['+',tPlus3,1],['1',tUn3,2],['=',tCinq3,3],['5',tCinq3,4]];
      eq.forEach(([s,t,k])=>{ if(T>=t) ecrire(c,s,760+k*62,400,(k===4?84:72)*zoom(T,t,.4),k===4?'#2b8a3e':'#212529'); });
      if(T>=tCinq3+.3) etiquetteME(c,'5 carrés',884,490,44,{z:zoom(T,tCinq3+.3,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=cr){ /* le carré et le rectangle : 4 angles droits (codes) ; carré 4 côtés égaux ; rectangle 2 longs, 2 courts */
      fondFa10PE(c); const PC=rectPtsFA(80,240,270,270), PR=rectPtsFA(470,270,460,230);
      const ncC={}, lcC={}; etal(tQuatre2b,tEgaux2,4).forEach((t,i)=>{ if(T>=t&&T<tRect2b){ lcC[i]=lu(T,t); ncC[i]=lu(T,t); } else if(T>=tRect2b) ncC[i]=1; });
      dalleFa10PE(c,PC,{coul:'#e7f5ff',veine:'rgba(24,100,171,.22)',lw:9,z:zoom(T,cr+.1,.45),lueurCotes:lcC,numCotes:ncC,taille:34,ecart:36});
      const lcR={}; if(T>=tLongs2&&T<tCourts2){ lcR[0]=lu(T,tLongs2); lcR[2]=lu(T,tLongs2); } if(T>=tCourts2){ lcR[1]=lu(T,tCourts2); lcR[3]=lu(T,tCourts2); }
      dalleFa10PE(c,PR,{coul:'#fff4e6',veine:'rgba(166,112,63,.28)',lw:9,z:zoom(T,cr+.25,.45),lueurCotes:lcR});
      codes(c,PC,etal(tQuatre2,tDroits2,4),T,44); codes(c,PR,etal(tQuatre2+.1,tDroits2+.15,4),T,44);
      if(T>=tQuatre2) etiquetteME(c,'4 angles droits',520,150,48,{z:zoom(T,tQuatre2,.45),coul:ROSE});
      if(T>=tCotes2) etiquetteME(c,'4 côtés égaux',215,600,42,{z:zoom(T,tCotes2,.45),coul:BLEU});
      if(T>=tDeux2b) etiquetteME(c,T>=tDeux2c?'2 longs, 2 courts':'2 longs,',700,580,42,{z:zoom(T,tDeux2b,.45),coul:'#d9480f'});
      void tCarre2b; tab.maj(); return; }

    if(T>=ind){ /* une devinette : je vérifie chaque indice, sur chaque figure (la loupe passe sur chaque dalle) */
      fondFa10PE(c); const F=[[rectPtsFA(110,370,200,200),'#e7f5ff'],[rectPtsFA(390,395,290,150),'#fff4e6'],[[[760,570],[970,570],[860,375]],'#f3f0ff']];
      const tl=etal(tSur1,tFigure1+.9,3);
      F.forEach(([p,co],k)=>dalleFa10PE(c,p,{coul:co,lw:8,z:zoom(T,ind+.15+k*.12,.45),lueurCotes:T>=tl[k]&&T<tl[k]+.9?Object.fromEntries(p.map((_,i)=>[i,1])):{}}));
      if(T>=tDevinette1) etiquetteME(c,'Devinette',520,165,58,{z:zoom(T,tDevinette1,.45),coul:ORANGE});
      if(T>=tVerifie1) etiquetteME(c,'je vérifie chaque indice',520,265,46,{z:zoom(T,tVerifie1,.45),coul:BLEU});
      if(T>=tSur1){ const v=entreE(T,tSur1,tl[2]), X=[210,535,865], k=Math.min(1.999,v*2), i=Math.floor(k), x=X[i]+(X[i+1]-X[i])*(k-i);
        loupeFa10PE(c,x-30,450,62); }
      tab.maj(); return; }

    /* l'accroche : l'atelier de pierre, les dalles de toutes les formes contre le mur ; Maëlle découpe une dalle à la meuleuse */
    atelierFa10PE(c);
    dallesMurFa10PE(c,T,T>=tFormes0&&T<tDefis0?1:0);
    const cut=etabliFa10PE(c,470,790,450,620,{coupe:entreE(T,tDecoupe0,tDefis0)});
    meuleuseFa10PE(c,cut[0]+12,cut[1]-30,T,{marche:T>=tDecoupe0-.4&&T<tDefis0});
    maelleFa10PE(c,905,620,{mains:[cut[0]+110,cut[1]-70],s:.82});
    if(T>=tMaelle0) etiquetteME(c,'Maëlle',735,150,50,{z:zoom(T,tMaelle0,.45),coul:BLEU});
    if(T>=tMarb0) etiquetteME(c,'marbrière',735,222,42,{z:zoom(T,tMarb0,.45),coul:'#495057'});
    if(T>=tDalles0&&T<tDefis0) etiquetteME(c,'des dalles de pierre',230,175,42,{z:zoom(T,tDalles0,.45),coul:'#495057'});
    if(T>=tDefis0) etiquetteME(c,`des défis pour toi${NBSP}!`,240,175,44,{z:zoom(T,tDefis0,.45),coul:ROUGE});
    tab.maj();
  }
  function tCarres3(){ return mot('03-caches','carrés'); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Devinette${NBSP}:`),qa(`j'ai trois côtés`),qa('et un angle droit.'),qa(`Qui suis-je${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb(`Devinette${NBSP}:`),qb(`j'ai quatre côtés égaux`),qb('et quatre angles droits.'),qb(`Quelle dalle suis-je${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le carré',tqa('A'),tqa('carré')],['le triangle<br>rectangle',tqa('B'),tqa('rectangle')],['le cercle',tqa('C'),tqa('cercle')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra(`Trois côtés${NBSP}:`),ra('un triangle.'),ra(`Avec un angle droit${NBSP}:`),ra('un triangle rectangle.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la dalle A',tqb('A'),tqb('A')],['la dalle B',tqb('B'),tqb('B')],['la dalle C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Quatre angles droits,'),rb(`et quatre côtés égaux${NBSP}:`),rb(`c'est le carré.`),rb('La dalle B a deux'),rb('côtés longs'),rb('et deux courts.'),rb(`La dalle C n'a`),rb('que trois côtés.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  const sv=`<svg width="400" height="230" viewBox="0 0 400 230" style="vertical-align:middle"><rect width="400" height="230" rx="16" fill="#f1f3f5"/>`+
    `<rect x="22" y="50" width="120" height="120" fill="#e7f5ff" stroke="#495057" stroke-width="8"/>`+
    `<path d="M22,74 h24 v-24" fill="#ffc9c9" stroke="#e03131" stroke-width="4"/>`+
    `<polygon points="180,180 300,180 180,50" fill="#fff4e6" stroke="#495057" stroke-width="8" stroke-linejoin="round"/>`+
    `<text x="350" y="160" font-family="Segoe UI" font-weight="900" font-size="120" fill="#e67700" text-anchor="middle">?</text></svg>`;
  miniPaysageE(outils,fin('03-caches')-.3,`Défi${NBSP}: les figures<br>${sv}`);
  return { clips,FIN,titre:'Les dalles de la marbrière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ind,cr,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repFa10P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); document.body?.classList?.toggle('repFa10P2',T>=r2&&T<ap); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.12;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
