/* ============================================================
   Série Ti Margo, CP durée — PAYSAGE 03 : « La journée de la garde forestière » (micro cp_duree_jour_semaine), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-duree-jour-semaine-paysage.json (Julie −6). Remplace la paysage Manim de cp_duree_jour_semaine.
   Léonie, la garde forestière (chemise kaki, chapeau, jumelles autour du cou), sa cabane, une biche, une chouette.
   La frise des quatre moments (le matin, midi, l'après-midi, le soir) ; une heure revient 2 fois par jour (8 heures du matin,
   8 heures du soir) : je regarde le ciel et ce qu'on fait. Questions : midi, Léonie sous un arbre → C (elle déjeune) ;
   9 heures, la lune, la chouette chasse → B (le soir). Questions à x < 512. Ceinture blanche. Suffixe Cpd3.
   ============================================================ */

/* Léonie debout : chemise kaki, pantalon vert, chapeau de garde, jumelles sur la poitrine (sous le menton, loin du visage) ;
   montre = le bras droit tendu vers l'avant, à hauteur d'épaule ; sac = un sac à dos (tournée) */
function leonieCpd3(c,x,yBas,s=1,{dir=1,montre=false,sac=false}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s);
  const PEAU='#e0ac69', KAKI='#a9a05a', BORD='#6b6430';
  if(sac){ c.fillStyle='#c92a2a'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.roundRect(-74,-236,40,100,12); c.fill(); c.stroke(); }
  c.fillStyle='#4b5320'; c.fillRect(-28,-135,24,110); c.fillRect(4,-135,24,110);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-34,-40,32,40,[6,6,4,4]); c.roundRect(2,-40,36,40,[6,6,4,4]); c.fill();
  const hg=[-58,-142], hd=montre?[112,-214]:[58,-142];
  c.strokeStyle=KAKI; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=KAKI; c.strokeStyle=BORD; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#8a8250'; c.fillRect(-34,-224,22,16); c.fillRect(12,-224,22,16);
  /* les jumelles, pendues à leur cordon */
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-20,-250); c.lineTo(-10,-200); c.moveTo(20,-250); c.lineTo(10,-200); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-20,-202,17,28,5); c.roundRect(3,-202,17,28,5); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#3b2412'; c.beginPath(); c.ellipse(-26,-276,10,20,.2,0,7); c.ellipse(26,-276,10,20,-.2,0,7); c.fill();
  /* le chapeau de garde */
  c.fillStyle='#8d5524'; c.beginPath(); c.ellipse(0,-314,56,10,0,0,7); c.fill();
  c.beginPath(); c.roundRect(-28,-348,56,36,[14,14,2,2]); c.fill(); c.fillStyle='#5c3d1e'; c.fillRect(-28,-322,56,7);
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Léonie assise par terre, dos à un arbre (local tournée vers la droite) ; mange = son sandwich tenu à deux mains, devant la poitrine */
function leonieAssiseCpd3(c,x,yBas,s=1,{dir=1,mange=false}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s);
  const PEAU='#e0ac69', KAKI='#a9a05a', BORD='#6b6430';
  /* deux jambes allongées, bien séparées, et deux bottes pointées vers le haut */
  c.strokeStyle='#2f3414'; c.lineWidth=2.5;
  c.fillStyle='#5a6328'; c.beginPath(); c.roundRect(-10,-54,132,22,11); c.fill(); c.stroke();
  c.fillStyle='#4b5320'; c.beginPath(); c.roundRect(-10,-28,132,22,11); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(116,-80,24,50,[8,8,4,4]); c.roundRect(116,-54,24,52,[8,8,4,4]); c.fill();
  c.fillStyle='#3b2412'; c.fillRect(138,-80,6,48); c.fillRect(138,-54,6,52);
  c.fillStyle=KAKI; c.strokeStyle=BORD; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-196,80,150,16); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-18,-194); c.lineTo(-9,-150); c.moveTo(18,-194); c.lineTo(9,-150); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-18,-152,16,26,5); c.roundRect(2,-152,16,26,5); c.fill();
  const h1=mange?[52,-96]:[92,-56], h2=mange?[64,-90]:[104,-52];
  c.strokeStyle=KAKI; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(26,-176); c.lineTo(h1[0],h1[1]); c.stroke(); c.lineCap='butt';
  if(mange){ c.fillStyle='#e9b872'; c.strokeStyle='#a0692e'; c.lineWidth=3; c.beginPath(); c.roundRect(48,-118,58,30,9); c.fill(); c.stroke();
    c.fillStyle='#8ce99a'; c.fillRect(50,-106,54,5); c.fillStyle='#ff8787'; c.fillRect(50,-100,54,4); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(h1[0],h1[1],11,0,7); c.arc(h2[0],h2[1],11,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-230,32,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(4+sx*11,-228,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(4,-217,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#3b2412'; c.beginPath(); c.ellipse(-24,-220,9,18,.2,0,7); c.ellipse(32,-220,9,18,-.2,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.ellipse(0,-254,52,9,0,0,7); c.fill(); c.beginPath(); c.roundRect(-26,-286,52,34,[13,13,2,2]); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(-26,-262,52,6);
  c.restore(); }
/* Une biche qui marche (local tournée vers la droite) */
function bicheCpd3(c,x,yBas,s=1,{dir=1,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s);
  const B='#c0803f', a=.25*Math.sin(T*5);
  c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.lineCap='round';
  for(const [px,sg] of [[-48,1],[-34,-1],[38,-1],[52,1]]){ c.beginPath(); c.moveTo(px,-96); c.lineTo(px+sg*a*40,0); c.stroke(); }
  c.lineCap='butt'; c.fillStyle=B; c.beginPath(); c.ellipse(0,-112,72,32,0,0,7); c.fill();
  c.beginPath(); c.moveTo(44,-130); c.lineTo(68,-196); c.lineTo(90,-186); c.lineTo(70,-112); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(92,-196,28,16,.15,0,7); c.fill();
  c.beginPath(); c.ellipse(70,-222,7,16,-.4,0,7); c.ellipse(84,-224,7,16,.2,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-72,-124,10,8,0,0,7); c.fill();
  for(const [px,py] of [[-20,-124],[4,-128],[-36,-108],[22,-112]]){ c.beginPath(); c.arc(px,py,4,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(98,-200,4,0,7); c.arc(118,-192,4,0,7); c.fill();
  c.restore(); }
/* La chouette : ouvre = les yeux (0 fermés → 1 ouverts) ; vol = les ailes ouvertes qui battent */
function chouetteCpd3(c,x,y,s=1,{ouvre=1,vol=false,T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  const P='#8d6e63', V='#d7ccc8';
  if(vol){ const b=.35*Math.sin(T*9); c.fillStyle='#6d4c41';
    for(const sg of [-1,1]){ c.save(); c.scale(sg,1); c.rotate(-b); c.beginPath(); c.moveTo(30,-10); c.quadraticCurveTo(80,-60,106,-20); c.quadraticCurveTo(80,0,30,20); c.closePath(); c.fill(); c.restore(); } }
  c.fillStyle=P; c.beginPath(); c.ellipse(0,0,42,56,0,0,7); c.fill();
  c.beginPath(); c.moveTo(-34,-38); c.lineTo(-30,-70); c.lineTo(-12,-48); c.closePath(); c.moveTo(34,-38); c.lineTo(30,-70); c.lineTo(12,-48); c.closePath(); c.fill();
  c.fillStyle=V; c.beginPath(); c.ellipse(0,16,26,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-16,-24,15,0,7); c.arc(16,-24,15,0,7); c.fill();
  if(ouvre>.5){ c.fillStyle='#f59f00'; c.beginPath(); c.arc(-16,-24,9,0,7); c.arc(16,-24,9,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-24,5,0,7); c.arc(16,-24,5,0,7); c.fill(); }
  else { c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-16,-26,8,.15*Math.PI,.85*Math.PI); c.moveTo(24,-24); c.arc(16,-26,8,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle='#f59f00'; c.beginPath(); c.moveTo(-6,-10); c.lineTo(6,-10); c.lineTo(0,2); c.closePath(); c.fill();
  if(!vol){ c.fillStyle='#f59f00'; c.fillRect(-16,52,8,10); c.fillRect(8,52,8,10); }
  c.restore(); }
/* Le ciel d'un moment dans un rectangle : 0 le matin (soleil bas, rose), 1 midi (soleil en haut), 2 l'après-midi, 3 le soir (lune, étoiles) */
function cielCpd3(c,x0,y0,w,h,k,T=0){ const g=c.createLinearGradient(0,y0,0,y0+h);
  if(k===0){ g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#ffc9a8'); } else if(k===3){ g.addColorStop(0,'#0b1d3a'); g.addColorStop(1,'#25436f'); }
  else { g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); }
  c.fillStyle=g; c.fillRect(x0,y0,w,h); }
function soleilCpd3(c,x,y,r){ c.strokeStyle='#fab005'; c.lineWidth=Math.max(3,r*.12); c.lineCap='round';
  for(let k=0;k<10;k++){ const a=k/10*2*Math.PI; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25); c.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6); c.stroke(); }
  c.lineCap='butt'; c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
function luneCpd3(c,x,y,r,fond){ /* un vrai croissant : le disque clair, privé du disque qui le creuse (rien n'est peint sur le ciel) */
  c.save(); c.beginPath(); c.rect(x-2*r,y-2*r,4*r,4*r); c.arc(x+r*.45,y-r*.2,r*.85,0,7); c.clip('evenodd');
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }
function etoilesCpd3(c,pts,T=0){ for(const [x,y,k] of pts){ c.fillStyle=`rgba(255,243,191,${.6+.4*Math.sin(T*3+k)})`; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); } }
/* Un sapin (h de haut) et un arbre feuillu (le tronc, puis la couronne de centre (x, cy) et de rayon r) */
function sapinCpd3(c,x,yBas,h,coul='#2b8a3e'){ c.fillStyle='#7f4f24'; c.fillRect(x-h*.04,yBas-h*.14,h*.08,h*.14); c.fillStyle=coul;
  for(let i=0;i<3;i++){ const w=h*.46*(1-i*.22), yb=yBas-h*.12-i*h*.26; c.beginPath(); c.moveTo(x-w/2,yb); c.lineTo(x+w/2,yb); c.lineTo(x,yb-h*.42); c.closePath(); c.fill(); } }
function arbreCpd3(c,x,yBas,cy,r){ c.fillStyle='#7f4f24'; c.fillRect(x-22,cy,44,yBas-cy); c.fillStyle='#37b24d';
  for(const [dx,dy,k] of [[0,0,1],[-r*.55,r*.2,.7],[r*.55,r*.2,.7],[0,-r*.45,.7]]){ c.beginPath(); c.arc(x+dx,cy+dy,r*k,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x+r*.3,cy+r*.25,r*.4,0,7); c.fill(); }
/* La cabane en bois de la garde forestière : (x, yBas) le milieu du bas ; w de large */
function cabaneCpd3(c,x,yBas,w){ const h=w*.62, x0=x-w/2, y0=yBas-h;
  c.fillStyle='#a47148'; c.fillRect(x0,y0,w,h); c.strokeStyle='#7f4f24'; c.lineWidth=3;
  for(let y=y0+h/6;y<yBas;y+=h/6){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke(); }
  c.fillStyle='#862e2e'; c.beginPath(); c.moveTo(x0-24,y0+4); c.lineTo(x,y0-w*.36); c.lineTo(x0+w+24,y0+4); c.closePath(); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(x-w*.14,yBas-h*.62,w*.28,h*.62);
  c.fillStyle='#fff3bf'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.rect(x0+w*.08,y0+h*.22,w*.2,w*.18); c.fill(); c.stroke(); }
/* La forêt : le ciel (k = le moment), les collines, les sapins du fond, le sol */
function foretCpd3(c,k=1,T=0){ cielCpd3(c,-170,-40,1396,580,k,T);
  if(k===3){ etoilesCpd3(c,[[60,60,0],[220,110,1],[520,50,2],[700,130,3],[880,70,4],[1050,140,5]],T); }
  c.fillStyle=k===3?'#1f4d36':'#69db7c'; c.beginPath(); c.ellipse(150,520,520,130,0,Math.PI,0); c.ellipse(900,520,560,150,0,Math.PI,0); c.fill();
  c.fillStyle=k===3?'#163d2b':'#8ce99a'; c.fillRect(-170,500,1396,260); }
/* Une case de la frise des moments : (cx, y0) le milieu du haut, w × h ; lueur = elle s'éclaire */
const MOMENTS_CPD3=['le matin','midi','l\'après-midi','le soir'];
function caseCpd3(c,cx,y0,w,h,k,{z=1,lueur=0,txt=null,taille=null,T=0}={}){ if(z<=0) return; const kk=Math.min(1.1,z);
  c.save(); c.translate(cx,y0+h/2); c.scale(kk,kk); c.translate(-cx,-(y0+h/2)); const x0=cx-w/2, hc=h*.72;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x0-12,y0-12,w+24,h+24,26); c.fill(); }
  c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,18); c.clip();
  cielCpd3(c,x0,y0,w,hc,k,T); c.fillStyle=k===3?'#1f4d36':'#69db7c'; c.fillRect(x0,y0+hc*.8,w,hc*.2);
  const r=Math.min(w,hc)*.14;
  if(k===0) soleilCpd3(c,cx-w*.22,y0+hc*.72,r);
  else if(k===1) soleilCpd3(c,cx,y0+hc*.3,r);
  else if(k===2) soleilCpd3(c,cx+w*.24,y0+hc*.48,r);
  else { luneCpd3(c,cx+w*.18,y0+hc*.32,r,'#14294b'); etoilesCpd3(c,[[cx-w*.3,y0+hc*.25,0],[cx-w*.08,y0+hc*.5,2],[cx-w*.22,y0+hc*.62,4]],T); }
  c.fillStyle='#fff'; c.fillRect(x0,y0+hc,w,h-hc);
  c.restore();
  c.strokeStyle=lueur>.5?'#f08c00':'#495057'; c.lineWidth=lueur>.5?7:4; c.beginPath(); c.roundRect(x0,y0,w,h,18); c.stroke();
  let t=taille||Math.round(h*.16); c.font=`800 ${t}px "Segoe UI"`; const tx=txt||MOMENTS_CPD3[k], mw=c.measureText(tx).width; if(mw>w-48){ t=Math.floor(t*(w-48)/mw); c.font=`800 ${t}px "Segoe UI"`; } c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(txt||MOMENTS_CPD3[k],cx,y0+hc+(h-hc)/2+2);
  c.restore(); }
/* Un panneau (ciel du moment k) avec son sol : pour comparer deux moments côte à côte */
function panneauCpd3(c,x0,y0,w,h,k,T,dessin){ c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,24); c.clip();
  cielCpd3(c,x0,y0,w,h,k,T); c.fillStyle=k===3?'#163d2b':'#8ce99a'; c.fillRect(x0,y0+h*.78,w,h*.22);
  if(dessin) dessin(c); c.restore();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y0,w,h,24); c.stroke(); }

FILMS['jour-semaine']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.395,'01-moments':12.49,'02-deux-fois':7.045,'03-indice':11.725,'04-question':17.165,'04b-reponse':6.735,
    '05-question':17.25,'05b-reponse':9.295,'06-appris':9.875,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moments':1.4,'02-deux-fois':1.4,'03-indice':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,de,ind,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:39px!important;min-height:80px;white-space:nowrap;} #carte .q{font-size:44px!important;line-height:1.06;} html.cpd3R #carte .q{font-size:41px!important;line-height:1.03;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLeonie0=m0('Léonie'), tForet0=m0('forêt'), tAnimal0=m0('animal');
  const m1=(w,n=1)=>mot('01-moments',w,n), tMoments1=m1('moments'), tMatin1=m1('matin'), tLeve1=m1('lève'), tMidi1=m1('midi'), tDej1=m1('déjeune'), tAprem1=m1('l\'après-midi'), tGoute1=m1('goûte'), tSoir1=m1('soir'), tDine1=m1('dîne'), tCouche1=m1('couche');
  const m2=(w,n=1)=>mot('02-deux-fois',w,n), tDeux2=m2('2'), tMatin2=m2('matin'), tSoir2=m2('soir'), tHuitM2=m2('8'), tHuitS2=m2('8',3);
  const m3=(w,n=1)=>mot('03-indice',w,n), tCiel3=m3('ciel'), tFait3=m3('fait'), tMatin3=m3('matin'), tTournee3=m3('tournée'), tSoir3=m3('soir'), tChouette3=m3('chouette'), tReveil3=m3('réveille');
  const mq1=(w,n=1)=>mot('04-question',w,n), tMidiQ1=mq1('midi'), tAssoitQ1=mq1('s\'assoit'), tFaitQ1=mq1('fait-elle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tMidi1r=mr1('midi'), tMange1r=mr1('mange');
  const mq2=(w,n=1)=>mot('05-question',w,n), tNeufQ2=mq2('9'), tLuneQ2=mq2('lune'), tChasseQ2=mq2('chasse'), tEstceQ2=mq2('est-ce');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSoir2r=mr2('soir'), tCiel2r=mr2('ciel');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMatinA=mA('matin'), tMidiA=mA('midi'), tApremA=mA('l\'après-midi'), tSoirA=mA('soir'), tRevientA=mA('revient'), tFaitA=mA('fait');
  const finTitre=tLeonie0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', FONCE='#212529', ROSE='#c2255c';
  const lu=(T,t,d=.5)=>T>=t?Math.min(1,(T-t)/d):0;
  /* la frise en grand : 4 cases de 270 × 320, au-dessus de leurs étiquettes */
  const FX=[78,373,668,963], FW=270, FY=150, FH=320;
  /* la petite frise des réponses (en haut, x < 512) */
  const PX=[-15,129,273,417], PW=128, PY=14, PH=120;
  const voile=(c,a=.55)=>{ c.fillStyle=`rgba(255,255,255,${a})`; c.fillRect(-170,-40,1396,800); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : la frise des quatre moments, une heure revient 2 fois */
      foretCpd3(c,1,T); voile(c,.6);
      const tt=[tMatinA,tMidiA,tApremA,tSoirA];
      for(let k=0;k<4;k++) caseCpd3(c,FX[k],FY+20,FW,FH-40,k,{z:1,lueur:lu(T,tt[k])*(T<(tt[k+1]||tRevientA)?1:.3),T});
      if(T>=tRevientA) etiquetteME(c,'une heure revient 2 fois par jour',520,520,44,{z:zoom(T,tRevientA,.45),coul:ROSE});
      if(T>=tFaitA) etiquetteME(c,'je regarde ce qu\'on fait',520,625,44,{z:zoom(T,tFaitA,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 9 heures, la nuit ; la lune brille, la chouette chasse */
      const enR=T>=r2; foretCpd3(c,3,T);
      /* 25/12 (6e fille) : le tronc de l'arbre mort qui porte la branche de la chouette (elle flottait seule dans le ciel), derrière le sapin */
      c.fillStyle='#4a3020'; c.beginPath(); c.roundRect(-16,226,22,470,6); c.fill(); c.beginPath(); c.moveTo(-8,236); c.lineTo(-34,196); c.lineTo(-26,192); c.lineTo(0,230); c.closePath(); c.fill();
      sapinCpd3(c,0,690,330,'#1f4d36');
      luneCpd3(c,475,200,32,'#132c52');
      c.fillStyle='#5c3d1e'; c.fillRect(366,520,18,175); c.fillRect(345,684,60,10);
      horlogeDO(c,375,430,95,{h:9}); /* l'horloge loin de Léonie */
      leonieCpd3(c,172,690,.75);
      /* la branche morte où la chouette est perchée, puis elle s'envole pour chasser */
      c.fillStyle='#4a3020'; c.beginPath(); c.roundRect(-20,258,170,12,6); c.fill();
      { const vole=T>=tChasseQ2-.3||enR, dv=vole?Math.min(1,(T-(tChasseQ2-.3))/.8):0;
        /* elle chasse : elle tourne lentement au-dessus de la branche ; à la réponse (frise en haut), elle s'est reposée sur sa branche */
        if(enR) chouetteCpd3(c,105,216,.75,{ouvre:1,T});
        else chouetteCpd3(c,105+22*dv*Math.sin((T-tChasseQ2)*.9),216-40*dv+6*dv*Math.sin((T-tChasseQ2)*1.7),.75,{vol:vole,ouvre:1,T}); }
      if(!enR){ if(T>=tEstceQ2) rondNombreE(c,'?',375,250,44,{z:zoom(T,tEstceQ2,.5),coul:ORANGE}); }
      else { for(let k=0;k<4;k++) caseCpd3(c,PX[k],PY,PW,PH,k,{lueur:k===3?lu(T,tB2):0,taille:25,T});
        if(T>=tSoir2r) etiquetteME(c,'9'+NBSP+'heures du soir',370,285,34,{z:zoom(T,tSoir2r,.45),coul:BLEU}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : midi, Léonie s'assoit sous un arbre ; que fait-elle ? */
      const enR=T>=r1; foretCpd3(c,1,T);
      if(!enR){ soleilCpd3(c,90,170,40); if(T>=tMidiQ1) etiquetteME(c,'midi',90,280,44,{z:zoom(T,tMidiQ1,.45),coul:FONCE}); }
      arbreCpd3(c,340,690,300,130);
      /* le sac de Léonie, posé à côté d'elle */
      c.fillStyle='#c92a2a'; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.roundRect(28,620,58,70,14); c.fill(); c.stroke();
      if(enR&&T>=tMange1r){ /* le pique-nique est ouvert : le rabat levé, l'ouverture sombre */
        c.fillStyle='#5c1a1a'; c.beginPath(); c.ellipse(57,624,24,7,0,0,7); c.fill();
        c.save(); c.translate(86,622); c.rotate(-.55); c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.beginPath(); c.roundRect(-4,-30,14,34,6); c.fill(); c.stroke(); c.restore(); }
      leonieAssiseCpd3(c,262,690,.95,{dir:-1,mange:enR&&T>=tMange1r});
      if(!enR){ if(T>=tFaitQ1) rondNombreE(c,'?',90,400,46,{z:zoom(T,tFaitQ1,.5),coul:ORANGE}); }
      else for(let k=0;k<4;k++) caseCpd3(c,PX[k],PY,PW,PH,k,{lueur:k===1?lu(T,tMidi1r):0,taille:25,T});
      tab.maj(); return; }

    if(T>=ind){ /* l'indice : le ciel et ce qu'on fait ; Léonie part en tournée le matin, la chouette se réveille le soir */
      foretCpd3(c,1,T); voile(c,.5);
      if(T>=tCiel3) etiquetteME(c,'je regarde le ciel et ce qu\'on fait',520,62,40,{z:zoom(T,tCiel3,.45),coul:FONCE});
      panneauCpd3(c,-60,120,560,440,0,T,c=>{ soleilCpd3(c,40,400,40); sapinCpd3(c,430,520,240); const u=douxE(entreE(T,tTournee3-.4,tTournee3+2.2));
        leonieCpd3(c,180+120*u,530,.85,{sac:true}); });
      panneauCpd3(c,540,120,560,440,3,T,c=>{ luneCpd3(c,650,210,40,'#122a4c'); etoilesCpd3(c,[[760,170,0],[1020,200,2],[900,150,4]],T);
        c.fillStyle='#5c3d1e'; c.fillRect(1010,120,30,440); c.fillRect(760,378,280,22);
        chouetteCpd3(c,860,318,1.05,{ouvre:T>=tReveil3?1:0,T}); });
      if(T>=tMatin3) etiquetteME(c,'8'+NBSP+'heures du matin',220,630,42,{z:zoom(T,tMatin3,.45),coul:ORANGE});
      if(T>=tSoir3) etiquetteME(c,'8'+NBSP+'heures du soir',820,630,42,{z:zoom(T,tSoir3,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=de){ /* une heure revient 2 fois : deux horloges sur 8 heures, sous le soleil et sous la lune */
      foretCpd3(c,1,T); voile(c,.5);
      if(T>=tDeux2) etiquetteME(c,'2 fois par jour',520,62,46,{z:zoom(T,tDeux2,.45),coul:ROSE});
      panneauCpd3(c,-60,120,560,440,0,T,c=>{ soleilCpd3(c,10,190,38); horlogeDO(c,250,345,140,{h:8,lueur:{h:lu(T,tHuitM2)}}); });
      if(T>=tHuitS2-.3) panneauCpd3(c,540,120,560,440,3,T,c=>{ luneCpd3(c,610,180,34,'#102545'); etoilesCpd3(c,[[1060,170,0],[1050,480,2],[610,480,4]],T);
        horlogeDO(c,840,345,140,{h:8,lueur:{h:lu(T,tHuitS2)}}); });
      if(T>=tMatin2) etiquetteME(c,'8'+NBSP+'heures du matin',220,630,42,{z:zoom(T,tMatin2,.45),coul:ORANGE});
      if(T>=tSoir2) etiquetteME(c,'8'+NBSP+'heures du soir',820,630,42,{z:zoom(T,tSoir2,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=mo){ /* la frise : le matin on se lève, à midi on déjeune, l'après-midi on goûte, le soir on dîne et on se couche */
      foretCpd3(c,1,T); voile(c,.6);
      if(T>=tMoments1) etiquetteME(c,'la journée a des moments',520,70,44,{z:zoom(T,tMoments1,.45),coul:FONCE});
      const tt=[tMatin1,tMidi1,tAprem1,tSoir1], ta=[[['on se lève',tLeve1]],[['on déjeune',tDej1]],[['on goûte',tGoute1]],[['on dîne',tDine1],['on se couche',tCouche1]]];
      for(let k=0;k<4;k++){ if(T<tt[k]-.2) continue;
        caseCpd3(c,FX[k],FY,FW,FH,k,{z:zoom(T,tt[k],.45),lueur:lu(T,tt[k])*(T<(tt[k+1]||fin('01-moments'))?1:0),T});
        ta[k].forEach(([s,t],j)=>{ if(T>=t) etiquetteME(c,s,FX[k],545+j*86,40,{z:zoom(T,t,.45),coul:FONCE}); }); }
      tab.maj(); return; }

    /* la forêt : la cabane, Léonie et ses jumelles, une biche qui passe entre les arbres */
    foretCpd3(c,1,T);
    sapinCpd3(c,400,520,300); sapinCpd3(c,525,515,260,'#2f9e44'); sapinCpd3(c,1140,520,320);
    cabaneCpd3(c,745,560,300);
    { const u=entreE(T,tForet0-.6,fin('00-accroche')+.8); bicheCpd3(c,1080-60*u,610,.85,{dir:-1,T}) /* elle s'arrête loin du mur de la cabane */; }
    leonieCpd3(c,150,690,1.6,{montre:T>=tAnimal0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Il est midi.'),qa('Léonie s\'assoit'),qa('sous un arbre.'),qa('Que fait-elle\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Il est 9 heures.'),qb('La lune brille,'),qb('la chouette chasse.'),qb('Quel moment'),qb('de la journée est-ce\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse B\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['elle se couche',tqa('A'),tqa('couche')],['son petit-déjeuner',tqa('B'),tqa('petit-déjeuner')],['elle déjeune',tqa('C'),tqa('déjeune')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C\u00a0!']],
      reponse:[ra('À midi, on déjeune.'),ra('Léonie mange'),ra('son pique-nique.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le matin',tqb('A'),tqb('matin')],['le soir',tqb('B'),tqb('soir')],['midi',tqb('C'),tqb('midi')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B\u00a0!']],
      reponse:[rb('La lune brille\u00a0:'),rb('il est 9 heures du soir.'),rb('Le nombre seul'),rb('ne suffit pas\u00a0:'),rb('je regarde le ciel\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-deux-fois')-.3,'Matin<br>ou soir&nbsp;?');
  return { clips,FIN,titre:'La journée de la garde forestière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,de,ind,q1,r1,q2,r2,ap,f],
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
      document.documentElement.classList.toggle('cpd3R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
