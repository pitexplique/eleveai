/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 01 : « La route de la cantonnière » (micro ce1_longueur_unites), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-unites-paysage.json.
   Inès, la cantonnière, entretient les routes : une fissure de 3 cm (un doigt ≈ 1 cm), un grand pas ≈ 1 m entre deux plots,
   la borne « 1 km = 1 000 m » jusqu'au village.
   Questions : la chenille → B (3 cm) ; à vélo jusqu'au village suivant → C (5 km).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp1='\u00a0';
/* Inès, la cantonnière : gilet orange à bandes, pantalon vert, casquette orange, queue de cheval ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function cantonniereLmp1E(c,x,yBas,s=1,{T=0,tend=0,miroir=false,poche=true}={}){ c.save(); c.translate(x,yBas); c.scale(miroir?-s:s,s); const PEAU='#e0ac69';
  c.fillStyle='#2b8a3e'; c.fillRect(-28,-140,24,130); c.fillRect(4,-140,24,130);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-36,-235); c.lineTo(-54,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(36,-235); c.lineTo(36+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-54,-146,11,0,7); c.arc(36+86*Math.sin(a),-235+86*Math.cos(a),11,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-40,-255,80,125,16); c.fill();
  c.fillStyle='#fd7e14'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-255,84,120,16); c.fill(); c.stroke();
  c.fillStyle='#dee2e6'; c.fillRect(-42,-200,84,12); c.fillRect(-42,-170,84,12);
  /* le mètre pliant jaune qui dépasse de la poche */
  if(poche){ c.fillStyle='#fcc419'; c.strokeStyle='#b08900'; c.lineWidth=2; c.fillRect(14,-160,14,40); c.strokeRect(14,-160,14,40); }
  c.fillStyle='#c2410c'; c.fillRect(8,-142,30,22);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.stroke();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(0,-296,37,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.ellipse(-40,-280,14,30,.3,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(0,-306,38,Math.PI,2*Math.PI); c.fill(); c.fillRect(-4,-312,62,12);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-276,12,.2,Math.PI-.2); c.stroke();
  c.restore(); }
/* La brouette verte : (x, yBas) = le bas de la roue */
function brouetteLmp1E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-40); c.lineTo(-190,-90); c.moveTo(-120,-50); c.lineTo(-130,0); c.stroke(); c.lineCap='butt';
  c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(-170,-130); c.lineTo(30,-130); c.lineTo(-10,-50); c.lineTo(-130,-50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-70,-130,90,14,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(-30,-32,32,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(-30,-32,12,0,7); c.fill(); c.restore(); }
/* La campagne : ciel, herbe, la route grise (yR0 → yR1) avec sa ligne blanche */
function campagneLmp1E(c,yR0=420,yR1=620){ c.fillStyle='#d0ebff'; c.fillRect(-170,0,1396,720);
  c.fillStyle='#8ce99a'; c.fillRect(-170,300,1396,420); c.fillStyle='#69db7c'; c.fillRect(-170,300,1396,16);
  c.fillStyle='#868e96'; c.fillRect(-170,yR0,1396,yR1-yR0); c.fillStyle='#f8f9fa'; for(let x=-160;x<1226;x+=150) c.fillRect(x,(yR0+yR1)/2-6,80,12);
  c.fillStyle='#51cf66'; for(let x=-150;x<1226;x+=70){ c.beginPath(); c.moveTo(x,yR0); c.lineTo(x+10,yR0-24); c.lineTo(x+20,yR0); c.fill(); } }
/* Une borne blanche à tête rouge : (x, yBas), h = sa hauteur, txt écrit dessus */
function borneLmp1E(c,x,yBas,h,txt='',{z=1,lueur=0,taille=null}={}){ if(z<=0) return; const k=Math.min(1.12,z), w=h*.62; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-h/2,w*.9,h*.62,0,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=Math.max(3,h*.02); c.beginPath(); c.moveTo(-w/2,0); c.lineTo(-w/2,-h*.7); c.arc(0,-h*.7,w/2,Math.PI,0); c.lineTo(w/2,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-w/2,-h*.7); c.arc(0,-h*.7,w/2,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  if(txt){ c.fillStyle='#212529'; c.font=`800 ${Math.round(taille||h*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,0,-h*.38); }
  c.restore(); }
/* Un petit village au loin : des maisons aux toits rouges, (x, yBas), s = la taille */
function villageLmp1E(c,x,yBas,s=1,lueur=0){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(x,yBas-30*s,130*s,70*s,0,0,7); c.fill(); }
  for(const [u,h,coul] of [[-80,50,'#fff3bf'],[-20,70,'#ffe8cc'],[45,56,'#f8f9fa'],[95,44,'#fff3bf']]){ const X=x+u*s, W=48*s, H=h*s;
    c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=2; c.fillRect(X-W/2,yBas-H,W,H); c.strokeRect(X-W/2,yBas-H,W,H);
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(X-W/2-6*s,yBas-H); c.lineTo(X,yBas-H-26*s); c.lineTo(X+W/2+6*s,yBas-H); c.closePath(); c.fill();
    c.fillStyle='#495057'; c.fillRect(X-6*s,yBas-16*s,12*s,16*s); }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x-20*s,yBas-120*s); c.lineTo(x-12*s,yBas-70*s); c.lineTo(x-28*s,yBas-70*s); c.fill(); }
/* Un doigt tendu vers le bas, vu de face : (x, yBout) = le bout, w = sa largeur, h = sa longueur */
function doigtLmp1E(c,x,yBout,w,h,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBout); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-h-12,w+24,h+24,w/2+12); c.fill(); }
  c.fillStyle='#f1c27d'; c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,[8,8,w/2,w/2]); c.fill(); c.stroke();
  c.fillStyle='#ffe3e3'; c.strokeStyle='#d6a28a'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.3,-w*.85,w*.6,w*.62,w*.2); c.fill(); c.stroke();
  c.strokeStyle='rgba(160,82,45,.5)'; c.lineWidth=3; for(const v of [.45,.7]){ c.beginPath(); c.moveTo(-w*.25,-h*v); c.lineTo(w*.25,-h*v); c.stroke(); } c.restore(); }
/* Un plot orange (cône de chantier) : (x, yBas), h */
function plotLmp1E(c,x,yBas,h=120,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#343a40'; c.fillRect(-h*.42,-h*.1,h*.84,h*.1);
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-h*.32,-h*.1); c.lineTo(-h*.08,-h); c.lineTo(h*.08,-h); c.lineTo(h*.32,-h*.1); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-h*.24,-h*.36); c.lineTo(-h*.16,-h*.6); c.lineTo(h*.16,-h*.6); c.lineTo(h*.24,-h*.36); c.closePath(); c.fill(); c.restore(); }
/* Un grand pas : arc pointillé de xa à xb, avec les empreintes */
function pasLmp1E(c,xa,xb,y,u=1,h=140,coul='#e8590c'){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=8; c.setLineDash([16,12]); c.beginPath();
  const n=40, m=Math.round(n*Math.min(1,u)); for(let k=0;k<=m;k++){ const v=k/n, x=xa+(xb-xa)*v, yy=y-h*Math.sin(Math.PI*v); k?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); c.restore();
  for(const x of u>=1?[xa,xb]:[xa]){ c.fillStyle='#495057'; c.beginPath(); c.ellipse(x,y+24,16,24,0,0,7); c.fill(); } }
/* Une chenille verte (n anneaux, r = rayon d'un anneau), de gauche à droite à partir de x */
function chenilleLmp1E(c,x,y,r,n=6,{T=0,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-r*1.6,y-r*2,2*r*n+r*1.4,r*3.6,r*1.8); c.fill(); }
  for(let k=0;k<n;k++){ const xx=x+k*r*1.7, yy=y-Math.abs(Math.sin(T*3+k*.8))*r*.25;
    c.fillStyle=k%2?'#51cf66':'#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.arc(xx,yy,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#2b8a3e'; c.fillRect(xx-r*.15,yy+r*.8,r*.3,r*.45); }
  const xt=x+(n-1)*r*1.7+r*.4, yt=y-r*.3; c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.arc(xt,yt,r*1.15,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(xt+r*.4,yt-r*.25,r*.2,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.moveTo(xt,yt-r); c.lineTo(xt-r*.3,yt-r*1.8); c.moveTo(xt+r*.4,yt-r); c.lineTo(xt+r*.6,yt-r*1.8); c.stroke(); }
/* Une feuille verte, (x, y) = le centre, w × h */
function feuilleLmp1E(c,x,y,w,h){ c.fillStyle='#94d82d'; c.strokeStyle='#5c940d'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,y);
  c.quadraticCurveTo(x,y-h,x+w/2,y); c.quadraticCurveTo(x,y+h,x-w/2,y); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w/2-30,y+10); c.lineTo(x+w/2-20,y); c.stroke(); }
/* Inès sur son vélo : (x, yBas) = le sol */
function veloLmp1E(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const R=48;
  c.strokeStyle='#212529'; c.lineWidth=7; for(const u of [-70,70]){ c.beginPath(); c.arc(u,-R,R,0,7); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(const u of [-70,70]) for(let k=0;k<4;k++){ const a=k*Math.PI/4+T*2; c.beginPath(); c.moveTo(u-R*Math.cos(a),-R-R*Math.sin(a)); c.lineTo(u+R*Math.cos(a),-R+R*Math.sin(a)); c.stroke(); }
  c.strokeStyle='#1971c2'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-70,-R); c.lineTo(-10,-R); c.lineTo(40,-125); c.lineTo(-30,-125); c.lineTo(-10,-R); c.moveTo(40,-125); c.lineTo(70,-R); c.moveTo(40,-125); c.lineTo(48,-150); c.stroke();
  c.strokeStyle='#2b8a3e'; c.lineWidth=16; c.beginPath(); c.moveTo(-24,-140); c.lineTo(-4,-90); c.lineTo(-14,-R); c.stroke();
  c.strokeStyle='#2f9e44'; c.lineWidth=14; c.beginPath(); c.moveTo(-14,-215); c.lineTo(46,-152); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-46,-250,56,112,14); c.fill(); c.fillStyle='#dee2e6'; c.fillRect(-46,-200,56,9);
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(-14,-276,27,0,7); c.fill(); c.fillStyle='#fd7e14'; c.beginPath(); c.arc(-14,-284,28,Math.PI,2*Math.PI); c.fill(); c.fillRect(-14,-288,44,9);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(-44,-270,10,22,.3,0,7); c.fill(); c.restore(); }

FILMS['unites']=function(outils){
  const DUR={'00-accroche':10.515,'01-cm':7.82,'02-m':6.935,'03-km':8.24,'04-question':13.49,'04b-reponse':8.74,
    '05-question':16.095,'05b-reponse':9.29,'06-appris':9.175,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-cm':1.2,'02-m':1.2,'03-km':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cm,mm,km,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tInes0=m0('Inès'), tRoutes0=m0('routes'), tMesure0=m0('mesure');
  const m1=(w,n=1)=>mot('01-cm',w,n), tCms1=m1('centimètres'), tCm1=m1('centimètre'), tDoigt1=m1('doigt');
  const m2=(w,n=1)=>mot('02-m',w,n), tMs2=m2('mètres'), tM2=m2('mètre'), tGrand2=m2('grand'), tPas2=m2('pas');
  const m3=(w,n=1)=>mot('03-km',w,n), tVillage3=m3('village'), tKms3=m3('kilomètres'), tKm3=m3('kilomètre'), tMille3=m3('mille');
  const mq1=(w,n=1)=>mot('04-question',w,n), tChenQ1=mq1('chenille');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tPetit1=mr1('petit'), tTrois1=mr1('trois'), tCms1r=mr1('centimètres'), tPorte1=mr1('porte');
  const mq2=(w,n=1)=>mot('05-question',w,n), tVeloQ2=mq2('vélo'), tVillageQ2=mq2('village');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tLoin2=mr2('loin'), tKms2=mr2('kilomètres');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCmA=mA('centimètre'), tMA=mA('mètre'), tKmA=mA('kilomètre');
  const finTitre=Math.max(tJe0-.08,3); /* le titre et la ceinture restent au moins 3 s */
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const lueurDe=(T,t)=>T>=t?Math.min(1,(T-t)/.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois repères */
      c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
      const L=[[tCmA,150,`1${NBp1}cm`],[tMA,360,`1${NBp1}m`],[tKmA,612,`1${NBp1}km`]];
      L.forEach(([t,y,s],i)=>{ if(T<t) return; const z=zz(T,t);
        if(i===0) doigtLmp1E(c,360,y+105,104,215,{z});
        if(i===1){ pasLmp1E(c,110,610,y+50,1,165); }
        if(i===2){ c.fillStyle='#868e96'; c.fillRect(60,y-20,500,84); c.fillStyle='#f8f9fa'; for(let x=75;x<540;x+=95) c.fillRect(x,y+16,48,14); villageLmp1E(c,575,y-24,1); }
        etiquetteME(c,s,900,y+12,104,{z}); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : à vélo jusqu'au village suivant */
      c.fillStyle='#d0ebff'; c.fillRect(-170,0,1396,720); c.fillStyle='#8ce99a'; c.fillRect(-170,200,1396,520);
      const lu=T>=r2&&T>=tKms2;
      c.fillStyle=lu?'#ffd43b':'#868e96'; c.beginPath(); c.moveTo(20,720); c.lineTo(400,720); c.bezierCurveTo(330,520,140,420,330,215); c.lineTo(300,215); c.bezierCurveTo(60,400,250,560,20,720); c.fill();
      if(lu){ c.fillStyle='#868e96'; c.beginPath(); c.moveTo(60,720); c.lineTo(360,720); c.bezierCurveTo(300,540,160,430,322,222); c.lineTo(308,222); c.bezierCurveTo(90,410,260,560,60,720); c.fill(); }
      villageLmp1E(c,330,210,1.1,T>=tVillageQ2&&T<r2?1:0);
      veloLmp1E(c,190,700,1.3,T>=tVeloQ2&&T<r2?T:0);
      if(T>=r2&&T>=tKms2) borneLmp1E(c,432,650,270,`5${NBp1}km`,{z:zz(T,tKms2),taille:52});
      if(T>=r2&&T>=tLoin2&&T<tKms2) etiquetteME(c,'loin\u00a0!',120,110,54,{z:zz(T,tLoin2),coul:'#c92a2a'});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la chenille sur sa feuille */
      c.fillStyle='#ebfbee'; c.fillRect(-170,0,1396,720);
      feuilleLmp1E(c,240,250,470,320);
      const lu=T>=r1&&T>=tPetit1, R=28;
      chenilleLmp1E(c,240-2.5*R*1.7-R*.3,268,R,6,{T,lueur:lu?1:0});
      if(T>=r1&&T>=tTrois1){ [0,1,2].forEach(i=>doigtLmp1E(c,145+i*95,590,88,180,{z:zz(T,tTrois1+i*.12)})); }
      if(T>=r1&&T>=tCms1r){ bandeauE(c,240,660,300,96,1); ecrire(c,`3${NBp1}cm`,240,662,70*zz(T,tCms1r),CRAIE.ok); }
      if(T>=q1&&T<r1&&T>=tChenQ1) rondNombreE(c,'?',420,90,46,{z:zz(T,tChenQ1),coul:'#e8590c'});
      tab.maj(); return; }

    if(T>=km){ /* le kilomètre : la borne, le village au loin */
      c.fillStyle='#d0ebff'; c.fillRect(-170,0,1396,720); c.fillStyle='#8ce99a'; c.fillRect(-170,260,1396,460);
      c.fillStyle='#868e96'; c.beginPath(); c.moveTo(380,720); c.lineTo(1080,720); c.lineTo(790,262); c.lineTo(760,262); c.closePath(); c.fill();
      c.fillStyle='#f8f9fa'; for(let k=0;k<6;k++){ const v=k/6, y=700-v*430, w=24*(1-v*.8); c.fillRect(730+(775-730)*v*1.0-w/2+ (1-v)*0, y-30*(1-v), w, 30*(1-v)); }
      villageLmp1E(c,780,262,1,T>=tVillage3&&T<tKm3?1:0);
      borneLmp1E(c,190,640,380,T>=tKm3?`1${NBp1}km`:'',{lueur:T>=tKm3?lueurDe(T,tKm3):0,taille:66});
      if(T>=tKms3&&T<tKm3) etiquetteME(c,'km',190,150,70,{z:zz(T,tKms3)});
      /* 4e relecture : pastille descendue (son haut était à 13 px du cadre en bois) */
      if(T>=tKm3){ bandeauE(c,600,86,640,104,1);
        /* 3e relecture : texte recentré dans la pastille (il était à 12 px du bord gauche, 80 du droit) */
        ecrire(c,`1${NBp1}km`,420,90,74,CRAIE.blanc);
        if(T>=tMille3) ecrire(c,`=${NBp1}1${NBp1}000${NBp1}m`,512,90,74,CRAIE.ok,'left'); }
      tab.maj(); return; }

    if(T>=mm){ /* le mètre : deux plots, un grand pas */
      campagneLmp1E(c,420,640);
      plotLmp1E(c,200,580,180,{z:zz(T,mm+.2)});
      if(T>=tMs2) plotLmp1E(c,680,580,180,{z:zz(T,tMs2)});
      pasLmp1E(c,200,680,420,T>=tGrand2?entreE(T,tGrand2,tPas2+.3):0,190);
      cantonniereLmp1E(c,930,705,1.4,{T,tend:T>=tM2?1:0});
      if(T>=tM2){ bandeauE(c,470,110,300,120,1); ecrire(c,`1${NBp1}m`,470,114,92*zz(T,tM2),CRAIE.ok); }
      if(T>=tPas2) etiquetteME(c,'un grand pas',440,660,58,{z:zz(T,tPas2),fond:'#fff4e6'});
      tab.maj(); return; }

    if(T>=cm){ /* le centimètre : une fissure de 3 cm, un doigt ≈ 1 cm */
      c.fillStyle='#868e96'; c.fillRect(-170,0,1396,720); c.fillStyle='rgba(255,255,255,.08)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc((k*233)%1300-150,(k*97)%720,6+(k%4)*3,0,7); c.fill(); }
      const X0=140, P=130, YH=440, YF=372;
      c.strokeStyle='#212529'; c.lineWidth=9; c.lineJoin='round'; c.beginPath(); c.moveTo(X0,YF);
      for(let k=1;k<=12;k++) c.lineTo(X0+k*P*3/12,YF+(k%2?-10:10)); c.stroke(); c.lineJoin='miter';
      repereME(c,X0,YF-30,YH,entreE(T,cm+.3,cm+1)); repereME(c,X0+3*P,YF-30,YH,entreE(T,cm+.3,cm+1));
      const unCm=T>=tCm1;
      regleME(c,X0,YH,P,{n:6,fond:'#fcc419',cases:T>=tCms1?[[0,3,entreE(T,tCms1,tCms1+.6)]].concat(unCm?[[5,6,1]]:[]):[]});
      if(T>=tCms1) etiquetteME(c,`3${NBp1}cm`,X0+1.5*P,250,66,{z:zz(T,tCms1)});
      if(unCm) doigtLmp1E(c,X0+5.5*P,YH-4,P*.92,270,{z:zz(T,tCm1),lueur:lueurDe(T,tDoigt1)});
      if(unCm){ bandeauE(c,X0+5.5*P,95,280,110,1); ecrire(c,`1${NBp1}cm`,X0+5.5*P,99,80*zz(T,tCm1),CRAIE.ok); }
      tab.maj(); return; }

    /* la route : Inès pousse sa brouette, la borne au bord */
    campagneLmp1E(c,420,620);
    borneLmp1E(c,1030,460,220);
    const v=douxE(entreE(T,finTitre,tRoutes0+.6));
    brouetteLmp1E(c,600-120*(1-v),660,1.5);
    /* elle tient son mètre pliant déplié (tourné vers la gauche), graduations lisibles */
    const tient=T>=tMesure0;
    if(tient) regleME(c,141,276,80,{n:6,fond:'#fcc419',z:zz(T,tMesure0)});
    cantonniereLmp1E(c,820-120*(1-v),705,1.5,{T,tend:tient?1.3:0,miroir:true,poche:!tient});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Combien mesure'),qa(`cette chenille${NBp1}?`)];   /* 4e relecture : coupure « Combien mesure / cette chenille ? » */
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBp1}!`)];
  qb('Question !'); const phrase2=[qb("Inès va à vélo jusqu'au village suivant."),qb(`Quelle longueur${NBp1}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBp1}!`)];
  ra(`Réponse B${NBp1}!`); const rep1=[ra('Une chenille,'),ra(`c'est petit${NBp1}:`),ra('trois centimètres.'),ra('Trois mètres,'),ra("c'est plus haut"),ra(`qu'une porte${NBp1}!`)];
  rb(`Réponse C${NBp1}!`); const rep2=[rb("D'un village"),rb(`à l'autre, c'est loin${NBp1}:`),rb('cinq kilomètres.'),rb('Cinq mètres,'),rb("c'est seulement"),rb(`cinq grands pas${NBp1}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`3${NBp1}km`,tqa('A'),tqa('kilomètres')],[`3${NBp1}cm`,tqa('B'),tqa('centimètres')],[`3${NBp1}m`,tqa('C'),tqa('mètres')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      /* ⚠ « va à vélo » : ce « à » compte pour A ; le choix A est le 2e « A » */
      choix:[[`5${NBp1}cm`,tqb('A',2),tqb('centimètres')],[`5${NBp1}m`,tqb('B'),tqb('mètres')],[`5${NBp1}km`,tqb('C'),tqb('kilomètres')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-km')-.4,'cm, m<br>ou km ?');
  return { clips,FIN,titre:'La route de la cantonnière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cm,mm,km,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e et 3e relectures : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tMille3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
