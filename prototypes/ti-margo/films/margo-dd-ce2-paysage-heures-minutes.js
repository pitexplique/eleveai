/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 49 : « Les nougats du confiseur » (micro ce2_duree_convertir), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-heures-minutes-paysage.json.
   Hugo, confiseur, surveille le temps du nougat. Leçon : un tour de la grande aiguille = 1 h = 60 min ; 1 min = 60 s ; demi-heure = 30 min ; quart d'heure = 15 min ;
   2 h = 60 + 60 = 120 min ; 1 h 15 = 60 + 15 = 75 min.
   Q1 : cuisson 1 h 30 : A 90 min, B 130 min, C 31 min → A (130 barré : 1 h n'est pas 100 min). Q2 : repos 2 h 20 : A 80, B 140, C 120 → B (120 + 20 = 140).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd49P.
   ============================================================ */

/* L'horloge du lot 4 : horlogeDO (petite aiguille bleue) + la grande aiguille ORANGE, longue ; les nombres qui brillent repassent devant */
function horlogeDd49PE(c,x,y,r,o={}){ const v=(o.vis&&o.vis.m!=null)?o.vis.m:1;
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
function ligneDd49PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle='#ff6b6b'; c.lineWidth=Math.max(6,taille*.1); c.lineCap='round'; c.beginPath(); c.moveTo(x-8,y+taille*.05); c.lineTo(x+w+8,y-taille*.05); c.stroke(); } }
    x+=w+esp*k; }); }
/* Le chaudron de cuivre sur son feu, la pâte blanche et la spatule (a = angle de la spatule) */
function chaudronDd49PE(c,x,y,s=1,a=0,feu=true){ c.save(); c.translate(x,y); c.scale(s,s);
  if(feu){ for(const [dx,h,coul] of [[-60,70,'#f76707'],[0,95,'#fab005'],[60,70,'#f76707'],[-28,60,'#ffd43b'],[30,60,'#ffd43b']]){ c.fillStyle=coul; c.beginPath(); c.moveTo(dx-26,150); c.quadraticCurveTo(dx-10,150-h*.6,dx,150-h); c.quadraticCurveTo(dx+10,150-h*.6,dx+26,150); c.fill(); }
    c.fillStyle='#495057'; c.fillRect(-150,150,300,24); }
  c.save(); c.translate(0,-30); c.rotate(a); c.fillStyle='#a0522d'; c.fillRect(-8,-200,16,200); c.beginPath(); c.ellipse(0,-6,20,36,0,0,7); c.fill(); c.restore();
  const g=c.createLinearGradient(-140,0,140,0); g.addColorStop(0,'#a0522d'); g.addColorStop(.45,'#f4a261'); g.addColorStop(1,'#8a4b1f');
  c.fillStyle=g; c.beginPath(); c.moveTo(-150,-40); c.quadraticCurveTo(-150,130,0,140); c.quadraticCurveTo(150,130,150,-40); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-40,150,30,0,0,7); c.fill(); c.strokeStyle='#8a4b1f'; c.lineWidth=10; c.stroke(); c.restore(); }
/* Une plaque de nougat qui refroidit : pâte blanche et amandes */
function nougatDd49PE(c,x,y,w,h){ c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-10,y-10,w+20,h+20,10); c.fill();
  c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill();
  c.fillStyle='#d4a373'; for(let i=0;i<Math.floor(w/40);i++) for(let j=0;j<Math.floor(h/36);j++){ c.beginPath(); c.ellipse(x+22+i*40+(j%2)*12,y+20+j*36,9,6,.5,0,7); c.fill(); } }
/* Le chronomètre de cuisine : 60 graduations, la trotteuse rouge (s en secondes) */
function chronoDd49PE(c,x,y,r,s=0,lu=0){ c.fillStyle='#e03131'; c.fillRect(x-24,y-r-46,48,40); c.beginPath(); c.arc(x,y-r-50,22,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*1.1,0,7); c.fill(); c.fillStyle='#fffdf5'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  for(let j=0;j<60;j++){ const a=j/60*2*Math.PI, l=j%5?r*.06:r*.13; c.strokeStyle='#343a40'; c.lineWidth=j%5?2:5; c.beginPath(); c.moveTo(x+Math.sin(a)*(r*.95-l),y-Math.cos(a)*(r*.95-l)); c.lineTo(x+Math.sin(a)*r*.95,y-Math.cos(a)*r*.95); c.stroke(); }
  c.font=`800 ${Math.round(r*.17)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#212529';
  for(const n of [0,15,30,45]){ const a=n/60*2*Math.PI; c.fillText(n?String(n):'60',x+Math.sin(a)*r*.68,y-Math.cos(a)*r*.68); }
  if(lu>0){ c.fillStyle='rgba(255,107,107,.25)'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.9,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.min(1,s/60)); c.closePath(); c.fill(); }
  const a=s/60*2*Math.PI; c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(a)*r*.85,y-Math.cos(a)*r*.85); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y,12,0,7); c.fill(); }
/* HUGO, le confiseur : veste blanche, toque, pantalon à carreaux */
function hugoDd49PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-240,36,206,8); c.roundRect(4,-240,36,206,8); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=3; for(let yy=-230;yy<-40;yy+=24){ c.beginPath(); c.moveTo(-40,yy); c.lineTo(40,yy); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-58,-430,116,220,26); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=3; c.stroke();
  c.fillStyle='#adb5bd'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(-16,-390+i*50,6,0,7); c.arc(16,-390+i*50,6,0,7); c.fill(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-82,-300); c.moveTo(46,-405); c.lineTo(84,-310); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-82,-294,16,0,7); c.arc(84,-304,16,0,7); c.fill();
  c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(-40,-560,80,40); c.beginPath(); c.arc(-24,-566,28,0,7); c.arc(24,-566,28,0,7); c.arc(0,-580,30,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-492,5,0,7); c.arc(14,-492,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['heures-minutes']=function(outils){
  const NBSP='\u00a0', H=(a,b)=>b==null?`${a}${NBSP}h`:`${a}${NBSP}h${NBSP}${b}`, MIN=n=>`${n}${NBSP}min`;
  const DUR={'00-accroche':9.035,'01-heure':7.425,'02-minute':9.28,'03-calcul':10.075,'04-question':16.305,'04b-reponse':13.055,
    '05-question':16.065,'05b-reponse':11.635,'06-appris':11.655,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-heure':1.2,'02-minute':1.2,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,c1,c2,c3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:42px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tHugo0=m0('Hugo'), tConfiseur0=m0('confiseur'), tNougat0=m0('nougat'), tTemps0=m0('temps');
  const m1=(w,k=1)=>mot('01-heure',w,k), tTour1=m1('tour'), tHeure1=m1('heure'), tHeure1b=m1('heure',2), t60_1=m1('soixante');
  const m2=(w,k=1)=>mot('02-minute',w,k), tMinute2=m2('minute'), t60_2=m2('soixante'), tSec2=m2('secondes'), tDemi2=m2('demi-heure'), t30_2=m2('trente'), tQuart2=m2('quart'), t15_2=m2('quinze');
  const m3=(w,k=1)=>mot('03-calcul',w,k), tDeux3=m3('Deux'), t60_3=m3('soixante'), tPlus3=m3('plus'), t60_3b=m3('soixante',2), t120_3=m3('cent'), tUne3=m3('Une'), t15_3=m3('quinze'),
    t60_3c=m3('soixante',3), tPlus3b=m3('plus',2), t15_3b=m3('quinze',2), t75_3=m3('soixante-quinze');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCuitQ=mq1('cuit'), t30Q=mq1('trente'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tUneR=mr1('Une'), t60R=mr1('soixante'), tPlusR=mr1('plus'), t30R=mr1('trente'), t90R=mr1('quatre-vingt-dix'), t130R=mr1('Cent'),
    t100R=mr1('cent',2), tNonR=mr1('non'), t60Rb=mr1('soixante',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tReposeQ2=mq2('repose'), t20Q2=mq2('vingt'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tDeuxR2=mr2('Deux'), t120R2=mr2('cent'), tPlusR2=mr2('Plus'), t20R2=mr2('vingt',2), t140R2=mr2('cent',2), t120R2b=mr2('Cent',3),
    tOublieR2=mr2('oublie'), t80R2=mr2('quatre-vingts'), tHeureR2=mr2('heure');
  const mA=(w,k=1)=>mot('06-appris',w,k), tHeureA=mA('heure'), t60A=mA('soixante'), tMinuteA=mA('minute'), t60Ab=mA('soixante',2), t60Ac=mA('soixante',3), tAjouteA=mA('ajoute');
  const finTitre=tHugo0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';
  const zz=(T,t)=>zoom(T,t,.45), U=(T,a,b)=>entreE(T,a,b);
  const boite=(c,cx,y,w,h)=>{ c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(cx-w/2,y-h/2,w,h,26); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDd49PE(c,T,400,140,[[H(1),tHeureA,J],['=',t60A,B],[MIN(60),t60A,J]],84,760);
      ligneDd49PE(c,T,400,270,[['1 min',tMinuteA,BL],['=',t60Ab,B],[`60${NBSP}s`,t60Ab,BL]],84,760);
      ligneDd49PE(c,T,400,400,[['60 par heure',t60Ac,OR]],66,760);
      ligneDd49PE(c,T,400,500,[['puis on ajoute les minutes',tAjouteA,B]],56,760);
      ligneDd49PE(c,T,400,620,[[H(1,30),tAjouteA+.9,J],['=',tAjouteA+.9,B],[MIN(90),tAjouteA+.9,J]],70,760);
      chaudronDd49PE(c,900,420,.75,.2*Math.sin(T*2));
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=c3){ /* 03 : 2 h = 120 min ; 1 h 15 = 75 min */
      ligneDd49PE(c,T,500,200,[[H(2),tDeux3,J],['=',t60_3,B],['60',t60_3,OR],['+',tPlus3,B],['60',t60_3b,OR],['=',t120_3,B],[MIN(120),t120_3,OK]],84,1000);
      ligneDd49PE(c,T,500,460,[[H(1,15),tUne3,J],['=',t60_3c,B],['60',t60_3c,OR],['+',tPlus3b,B],['15',t15_3b,OR],['=',t75_3,B],[MIN(75),t75_3,OK]],84,1000);
      tab.maj(); return; }
    if(T>=c2){ /* 02 : 1 min = 60 s ; demi-heure ; quart d'heure */
      chronoDd49PE(c,270,400,220,60*douxE(U(T,tMinute2-.2,tSec2+.3)),1);
      ligneDd49PE(c,T,800,110,[['1 min',tMinute2,BL],['=',t60_2,B],[`60${NBSP}s`,t60_2,BL]],76,500);
      if(T>=tDemi2){ ligneDd49PE(c,T,800,265,[['une demi-heure',tDemi2,B]],58,500); ligneDd49PE(c,T,800,345,[['=',t30_2,B],[MIN(30),t30_2,OR]],72,500); }
      if(T>=tQuart2){ ligneDd49PE(c,T,800,495,[["un quart d'heure",tQuart2,B]],58,500); ligneDd49PE(c,T,800,575,[['=',t15_2,B],[MIN(15),t15_2,OR]],72,500); }
      tab.maj(); return; }
    if(T>=c1){ /* 01 : un tour de la grande aiguille = 1 h = 60 min */
      const mm=60*douxE(U(T,tTour1-.4,tHeure1+.2));
      horlogeDd49PE(c,290,375,285,{nh:0,nm:(mm%60)/5+(mm>=59.9?12:0),vis:{h:0},lueur:{m:1},secteur:mm>0?{de:0,a:mm,coul:'rgba(255,169,77,.35)'}:null});
      if(T>=tTour1) ligneDd49PE(c,T,820,160,[['1 tour',tTour1,OR]],76,460);
      if(T>=tHeure1) ligneDd49PE(c,T,820,270,[['=',tHeure1,B],[H(1),tHeure1,J]],84,460);
      if(T>=t60_1){ boite(c,820,450,420,140); ligneDd49PE(c,T,820,452,[[H(1),t60_1,'#fff'],['=',t60_1,'#fff'],[MIN(60),t60_1,'#fff']],80,390); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, le chaudron, les plaques de nougat, Hugo */
    c.fillStyle='#fff3bf'; c.fillRect(-120,10,1240,700); c.fillStyle='#e9ecef'; c.fillRect(-120,560,1240,160);
    chaudronDd49PE(c,230,380,1.2,.25*Math.sin(T*2.5));
    nougatDd49PE(c,470,590,180,70); nougatDd49PE(c,470,480,180,70);
    hugoDd49PE(c,860,720,.88);
    if(T>=tHugo0) etiquetteME(c,'Hugo',860,70,60,{z:zz(T,tHugo0),coul:BLEU});
    if(T>=tConfiseur0) etiquetteME(c,'confiseur',860,160,54,{z:zz(T,tConfiseur0),coul:ORANGE});
    if(T>=tNougat0) etiquetteME(c,'le nougat',560,400,52,{z:zz(T,tNougat0),coul:'#212529'});
    if(T>=tTemps0) etiquetteME(c,'le temps',230,80,56,{z:zz(T,tTemps0),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 : cuisson 1 h 30 ; réponse A */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){ if(T>=tCuitQ){ boite(c,215,80,420,110); ligneDd49PE(c,T,215,82,[['cuisson',tCuitQ,'#fff'],[H(1,30),t30Q,'#ffe066']],62,390); }
      chaudronDd49PE(c,215,420,1.15,.25*Math.sin(T*2.5));
      if(T>=tCombienQ) etiquetteME(c,'? min',215,660,56,{z:zz(T,tCombienQ),coul:'#c2255c',lueur:1}); return; }
    ligneDd49PE(c,T,215,90,[[H(1,30),r1,J]],80,560);
    ligneDd49PE(c,T,215,200,[['=',t60R,B],['60',t60R,OR],['+',tPlusR,B],['30',t30R,OR]],80,560);
    if(T>=t90R){ boite(c,215,320,380,120); ligneDd49PE(c,T,215,322,[['=',t90R,'#fff'],[MIN(90),t90R,'#fff']],80,350); }
    if(T>=t130R) ligneDd49PE(c,T,215,460,[[MIN(130),t130R,RG,t130R+.6]],70,560);
    if(T>=t100R) ligneDd49PE(c,T,215,555,[[`${H(1)} n'est pas ${MIN(100)}`,t100R,B]],54,560);
    if(T>=t60Rb) ligneDd49PE(c,T,215,645,[[H(1),t60Rb,J],['=',t60Rb,B],[MIN(60),t60Rb,J]],62,560);
  }
  /* Q2 : repos 2 h 20 ; réponse B */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){ if(T>=tReposeQ2){ boite(c,215,80,400,110); ligneDd49PE(c,T,215,82,[['repos',tReposeQ2,'#fff'],[H(2,20),t20Q2,'#ffe066']],62,370); }
      c.fillStyle='#a0522d'; c.fillRect(-60,530,560,26); c.fillRect(-40,556,24,150); c.fillRect(460,556,24,150);
      nougatDd49PE(c,-40,420,240,95); nougatDd49PE(c,240,420,240,95); nougatDd49PE(c,100,300,240,95);
      if(T>=tCombienQ2) etiquetteME(c,'? min',215,215,56,{z:zz(T,tCombienQ2),coul:'#c2255c',lueur:1}); return; }
    ligneDd49PE(c,T,215,80,[[H(2,20),r2,J]],70,560);
    ligneDd49PE(c,T,215,180,[[H(2),tDeuxR2,J],['=',t120R2,B],[MIN(120),t120R2,OR]],68,560);
    ligneDd49PE(c,T,215,280,[['120',tPlusR2,OR],['+',tPlusR2,B],['20',t20R2,OR]],72,560);
    if(T>=t140R2){ boite(c,215,385,380,110); ligneDd49PE(c,T,215,387,[['=',t140R2,'#fff'],[MIN(140),t140R2,'#fff']],76,350); }
    if(T>=t120R2b) ligneDd49PE(c,T,215,500,[[MIN(120),t120R2b,RG,t120R2b+.5]],62,560);
    if(T>=tOublieR2) ligneDd49PE(c,T,215,580,[['les 20 min oubliées',tOublieR2,B]],52,560);
    if(T>=t80R2) ligneDd49PE(c,T,215,660,[[MIN(80),t80R2,RG,t80R2+.5],['→',tHeureR2,B],['1 h oubliée',tHeureR2,B]],54,560);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Le nougat cuit'),qa('une heure trente.'),qa(`Combien de minutes${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Le nougat repose'),qb('deux heures vingt.'),qb(`Combien de minutes${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[MIN(90),tqa('A'),tqa('minutes',2)],[MIN(130),tqa('B'),tqa('minutes',3)],[MIN(31),tqa('C'),tqa('minutes',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE(MIN(90),[t90R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[MIN(80),tqb('A'),tqb('minutes',2)],[MIN(140),tqb('B'),tqb('minutes',3)],[MIN(120),tqb('C'),tqb('minutes',4)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE(MIN(140),[t140R2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t75_3+.8,`Heures<br>et minutes`);
  return { clips,FIN,titre:'Les nougats du confiseur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
