/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 32 : « La couverture du tricoteur » (micro ce2_fraction_representer), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-colorier-fraction-paysage.json.
   Bastien, tricoteur : 3/4 de la couverture en bleu. D'abord partager en 4 parts égales (le bas), puis colorier 3 parts (le haut) ; un carré en 4 petits carrés, 3 bleus : 3/4 aussi.
   Q1 : 3/5 en bleu ; A 5 égales 2 bleues, B 5 égales 3 bleues, C 5 pas égales 3 bleues → B (A = 2/5 ; C pas égales).
   Q2 : 7/10 en bleu, 4 carrés déjà bleus ; combien encore ? A 6, B 7, C 3 → C (4 + 3 = 7 ; 6 = les blancs).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc32P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc32PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Des mailles de tricot (petits V) sur un rectangle */
function maillesFc32PE(c,x0,y0,w,h,coul){ c.save(); c.beginPath(); c.rect(x0,y0,w,h); c.clip(); c.strokeStyle=coul; c.lineWidth=2.5;
  for(let y=y0+8;y<y0+h;y+=18) for(let x=x0+6;x<x0+w;x+=16){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+5,y+9); c.lineTo(x+10,y); c.stroke(); } c.restore(); }
/* Une COUVERTURE en n bandes verticales : (x, y) le centre, w × h ; parts = proportions (égales ou pas) ; bleu(i) → 0..1 ; lueur(i) ; coupes 0..1 = traits qui se tracent ; numeros = [[i, texte]] */
function couvertureFc32PE(c,x,y,w,h,parts,bleu,{z=1,lueur=()=>0,coupes=1,numeros=[]}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=w*k, H=h*k, x0=x-W/2, y0=y-H/2;
  const S=parts.reduce((a,b)=>a+b,0), L=parts.map(p=>p/S*W); let s=0;
  L.forEach((l,i)=>{ const lu=lueur(i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${.6*lu})`; c.fillRect(x0+s-8,y0-14,l+16,H+28); } s+=l; }); s=0;
  L.forEach((l,i)=>{ c.fillStyle='#f8f9fa'; c.fillRect(x0+s,y0,l,H); const b=bleu(i); if(b>0){ c.globalAlpha=Math.min(1,b); c.fillStyle='#4dabf7'; c.fillRect(x0+s,y0,l,H); c.globalAlpha=1; }
    maillesFc32PE(c,x0+s,y0,l,H,b>.5?'rgba(24,100,171,.45)':'rgba(134,142,150,.35)'); s+=l; });
  c.strokeStyle='#343a40'; c.lineWidth=5; s=0;
  L.slice(0,-1).forEach(l=>{ s+=l; if(coupes>0){ c.beginPath(); c.moveTo(x0+s,y0); c.lineTo(x0+s,y0+H*Math.min(1,coupes)); c.stroke(); } });
  c.lineWidth=7; c.strokeRect(x0,y0,W,H);
  s=0; L.forEach((l,i)=>{ const n=numeros.find(m=>m[0]===i); if(n) ecrire(c,n[1],x0+s+l/2,y,Math.min(80,l*.6),'#ffffff'); s+=l; }); }
/* Une couverture en grille de carrés : cols × rangs ; bleu(i) → 0..1 (ligne par ligne) */
function grilleFc32PE(c,x,y,w,h,cols,rangs,bleu,{z=1,lueur=()=>0}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=w*k, H=h*k, cw=W/cols, ch=H/rangs, x0=x-W/2, y0=y-H/2;
  for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ const n=j*cols+i, cx=x0+i*cw, cy=y0+j*ch, lu=lueur(n);
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.7*lu})`; c.fillRect(cx-6,cy-6,cw+12,ch+12); } }
  for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ const n=j*cols+i, cx=x0+i*cw, cy=y0+j*ch, b=bleu(n);
    c.fillStyle='#f8f9fa'; c.fillRect(cx,cy,cw,ch); if(b>0){ c.globalAlpha=Math.min(1,b); c.fillStyle='#4dabf7'; c.fillRect(cx,cy,cw,ch); c.globalAlpha=1; }
    maillesFc32PE(c,cx,cy,cw,ch,b>.5?'rgba(24,100,171,.45)':'rgba(134,142,150,.35)'); }
  c.strokeStyle='#343a40'; c.lineWidth=5; for(let i=1;i<cols;i++){ c.beginPath(); c.moveTo(x0+i*cw,y0); c.lineTo(x0+i*cw,y0+H); c.stroke(); }
  for(let j=1;j<rangs;j++){ c.beginPath(); c.moveTo(x0,y0+j*ch); c.lineTo(x0+W,y0+j*ch); c.stroke(); }
  c.lineWidth=7; c.strokeRect(x0,y0,W,H); }
/* Une lettre de choix dans un rond */
function lettreFc32PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,32,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,44,'#212529'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreFc32PE(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=10; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* L'étiquette de la commande : (x, y) le centre, une fraction empilée et « en bleu » */
function commandeFc32PE(c,T,x,y,n,d,tN,tD,tTxt,{w=440,suite='en bleu'}={}){ if(T<tN) return; const k=Math.min(1.05,zoom(T,tN,.4));
  c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2*k,y-70,w*k,140,18); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(x-w/2*k+24,y-48,8,0,7); c.fill();
  fractionE(c,n,T>=tD?d:null,x-90,y,50,{coul:'#212529',coulNum:'#1864ab',coulDen:'#212529'});
  if(T>=tTxt) ecrire(c,suite,x+60,y+2,54,'#1864ab'); }
/* BASTIEN, le tricoteur : pull à torsades vert, barbe, deux aiguilles et une pelote */
function bastienFc32PE(c,x,yBas,s=1,{tricote=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#5c3317'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-58,-430,116,230,28); c.fill();
  c.strokeStyle='#237032'; c.lineWidth=5; for(const xx of [-28,0,28]){ c.beginPath(); for(let y=-420;y<-210;y+=22){ c.moveTo(xx-8,y); c.lineTo(xx+8,y+11); c.lineTo(xx-8,y+22); } c.stroke(); }
  const a=Math.sin(tricote*Math.PI*2)*.18;
  c.strokeStyle='#2b8a3e'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-400); c.lineTo(-80,-300); c.lineTo(-30,-280); c.moveTo(46,-400); c.lineTo(70,-300); c.lineTo(20,-285); c.stroke();
  /* les aiguilles et le tricot */
  c.save(); c.translate(-5,-300); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-40,-4,80,46,6); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-70,-30+a*40); c.lineTo(10,10); c.moveTo(70,-30-a*40); c.lineTo(-10,10); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-30,-280,16,0,7); c.arc(20,-285,16,0,7); c.fill();
  /* la pelote, à ses pieds */
  c.fillStyle='#4dabf7'; c.beginPath(); c.arc(90,-30,30,0,7); c.fill(); c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.arc(90,-30,20,.5,3); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(0,-506,44,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.beginPath(); c.arc(0,-484,40,.1,Math.PI-.1); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(0,-490,22,10,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-502,5,0,7); c.arc(14,-502,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-490,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier : mur chaud, étagère de pelotes, grande table */
function atelierFc32PE(c){ c.fillStyle='#ffe8cc'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#a5681f'; c.fillRect(-100,110,620,16);
  for(let i=0;i<8;i++){ c.fillStyle=['#4dabf7','#f8f9fa','#ff8787','#4dabf7','#ffd43b','#f8f9fa','#69db7c','#4dabf7'][i]; c.beginPath(); c.arc(-60+i*76,80,30,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=3; c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-100,430,820,40); c.fillRect(-80,470,30,250); c.fillRect(670,470,30,250); }

FILMS['colorier-fraction']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.28,'01-partager':6.845,'02-colorier':9.01,'03-autre-forme':6.8,'04-question':13.015,'04b-reponse':12.81,
    '05-question':18.365,'05b-reponse':13.975,'06-appris':9.465,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-partager':1.0,'02-colorier':1.0,'03-autre-forme':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pt,co,af,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:56px!important;min-height:84px;} #carte .q{font-size:44px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBastien0=m0('Bastien'), tTricoteur0=m0('tricoteur'), tTricote0=m0('tricote'), tTrois0=m0('trois'), tQuarts0=m0('quarts'), tBleu0=m0('bleu'), tBlanc0=m0('blanc');
  const m1=(w,k=1)=>mot('01-partager',w,k), tPartage1=m1('partage'), tQuatre1=m1('quatre'), tEgales1=m1('égales'), tBas1=m1('bas');
  const m2=(w,k=1)=>mot('02-colorier',w,k), tColorie2=m2('colorie'), tHaut2=m2('haut'), tUne2=m2('Une'), tDeux2=m2('deux'), tTrois2=m2('trois',2), tTrois2b=m2('trois',3), tBleus2=m2('bleus');
  const m3=(w,k=1)=>mot('03-autre-forme',w,k), tCarre3=m3('carré'), tQuatre3=m3('quatre'), tColorier3=m3('colorier'), tEncore3=m3('encore'), tQuarts3=m3('quarts');
  const mq1=(w,k=1)=>mot('04-question',w,k), tTroisQ=mq1('trois'), tCinquiemesQ=mq1('cinquièmes'), tBleuQ=mq1('bleu');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tCinqR=mr1('Cinq'), tEgalesR=mr1('égales'), tTroisR=mr1('trois'), tBleuesR=mr1('bleues'), tAR=mr1('A'), tDeuxR=mr1('deux',2), tCinquiemesR=mr1('cinquièmes'),
    tCR=mr1('C'), tPasR=mr1('pas');
  const mq2=(w,k=1)=>mot('05-question',w,k), tSeptQ=mq2('sept'), tDixiemesQ=mq2('dixièmes'), tBleuQ2=mq2('bleu'), tQuatreQ=mq2('quatre'), tCombienQ=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tSept1R=mr2('Sept'), tSept2R=mr2('sept',2), tDixR=mr2('dix'), tQuatreR=mr2('quatre'), tQuatre2R=mr2('quatre',2), tPlusR=mr2('plus'),
    tTroisR2=mr2('trois'), tSept3R=mr2('sept',3), tTrois2R2=mr2('trois',2), tSixR=mr2('Six'), tBlancsR=mr2('blancs');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPartageA=mA('partage'), tEgalesA=mA('égales'), tBasA=mA('bas'), tColorieA=mA('colorie'), tHautA=mA('haut');
  const finTitre=tBastien0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLc='#74c0fc';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc32PE(c,T,500,150,[['1.',tPartageA,J],['partager en parts égales',tPartageA,B]],70);
      if(T>=tBasA) ecrire(c,'le nombre du bas',500,250,60,J);
      ligneFc32PE(c,T,500,400,[['2.',tColorieA,OK],['colorier',tColorieA,B]],70);
      if(T>=tHautA) ecrire(c,'le nombre du haut',500,500,60,OK);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=af){ /* 03 : un carré en 4 petits carrés, 3 bleus : 3/4 aussi */
      grilleFc32PE(c,330,390,440,440,2,2,(i)=>i<3?entreE(T,tColorier3+i*.25,tColorier3+i*.25+.3):0,{z:zoom(T,af,.4),lueur:(i)=>T>=tEncore3&&i<3?.8:0});
      if(T>=tQuatre3) etiquetteME(c,'4 petits carrés',330,90,58,{z:zoom(T,tQuatre3,.45),coul:BLEU});
      if(T>=tEncore3){ fractionE(c,3,4,830,360,110,{coulNum:BLc,coulDen:J,z:zoom(T,tEncore3,.4)}); etiquetteME(c,'aussi',830,600,60,{z:zoom(T,tQuarts3,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }
    if(T>=co){ /* 02 : colorier 3 parts : le haut ; 1, 2, 3 */
      const tc=[tUne2,tDeux2,tTrois2];
      couvertureFc32PE(c,330,400,560,400,[1,1,1,1],(i)=>i<3?entreE(T,tc[i]-.15,tc[i]+.15):0,{numeros:tc.map((t,i)=>T>=t?[i,String(i+1)]:null).filter(Boolean),lueur:(i)=>T>=tTrois2b&&i<3?.8:0});
      fractionE(c,T>=tColorie2?3:null,4,850,380,110,{coulNum:BLc,coulDen:J,lueur:T>=tHaut2&&T<tUne2?1:0});
      if(T>=tTrois2b) etiquetteME(c,'en bleu',850,640,60,{z:zoom(T,tTrois2b,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }
    if(T>=pt){ /* 01 : partager en 4 parts égales : le bas */
      couvertureFc32PE(c,330,400,560,400,[1,1,1,1],()=>0,{coupes:entreE(T,tPartage1,tQuatre1+.3),z:zoom(T,pt,.4)});
      if(T>=tQuatre1) etiquetteME(c,'4 parts égales',330,110,62,{z:zoom(T,tQuatre1,.45),coul:BLEU});
      fractionE(c,null,4,850,380,110,{coulDen:J,lueur:T>=tBas1?1:0});
      if(T>=tBas1) etiquetteME(c,'le bas',850,600,60,{z:zoom(T,tBas1,.45),coul:ORANGE});
      tab.maj(); return; }
    /* l'accroche : l'atelier, Bastien et sa couverture ; « 3/4 en bleu » */
    atelierFc32PE(c);
    couvertureFc32PE(c,300,255,480,200,[1],()=>0,{coupes:0});
    /* les deux piles de carrés de laine, bleus et blancs */
    for(let i=0;i<5;i++){ c.fillStyle=i%2?'#339af0':'#4dabf7'; c.fillRect(90,418-i*12,150,12); c.fillStyle=i%2?'#e9ecef':'#f8f9fa'; c.fillRect(360,418-i*12,150,12); }
    bastienFc32PE(c,880,700,1.1,{tricote:T>=tTricote0?T*1.3:0});
    if(T>=tBastien0&&T<tTrois0) etiquetteME(c,'Bastien',640,600,62,{z:zoom(T,tBastien0,.45),coul:BLEU});
    if(T>=tTricoteur0&&T<tTrois0) etiquetteME(c,'tricoteur',300,600,58,{z:zoom(T,tTricoteur0,.45),coul:ORANGE});
    commandeFc32PE(c,T,330,600,3,4,tTrois0,tQuarts0,tBleu0,{w:440});
    tab.maj();
  }
  /* Q1 : la commande 3/5 en bleu ; trois dessins de couverture A, B, C */
  function question1(c,T){ const enR=T>=r1, Y=[228,403,578], X=enR?235:300, W=360, H=140;
    if(!enR) commandeFc32PE(c,T,256,75,3,5,tTroisQ,tCinquiemesQ,tBleuQ,{w:460});
    else { c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(26,8,460,140,18); c.fill(); c.stroke();
      fractionE(c,3,5,420,78,48,{coul:'#212529',coulNum:'#1864ab',coulDen:'#212529'});
      if(T>=tCinqR) ecrire(c,'5 parts égales',190,48,44,'#212529'); if(T>=tTroisR) ecrire(c,'3 bleues',190,106,46,'#1864ab'); }
    const D=[[[1,1,1,1,1],2,'A'],[[1,1,1,1,1],3,'B'],[[1.8,.6,1.4,.5,.7],3,'C']];
    D.forEach(([parts,b,L],k)=>{ if(T<mq1(L)&&!enR) return;
      const lu=enR&&((k===1&&T>=tB1&&T<tAR)||(k===0&&T>=tAR&&T<tCR)||(k===2&&T>=tCR));
      couvertureFc32PE(c,X,Y[k],W,H,parts,(i)=>i<b?1:0,{z:enR?1:zoom(T,mq1(L),.4),lueur:()=>lu?.75:0});
      lettreFc32PE(c,L,enR?8:70,Y[k],{lueur:lu}); });
    if(enR&&T>=tDeuxR) fractionE(c,2,T>=tCinquiemesR?5:null,468,Y[0],48,{coul:RG,z:zoom(T,tDeuxR,.4)});
    if(enR&&T>=tPasR) ecrire(c,'pas égales',X,686,48*Math.min(1.05,zoom(T,tPasR,.4)),RG);
  }
  /* Q2 : 10 carrés, 7/10 en bleu, 4 déjà bleus ; réponse : 4 + 3 = 7 ; « 6 » = les blancs */
  function question2(c,T){ const enR=T>=r2;
    commandeFc32PE(c,T,256,100,7,10,tSeptQ,tDixiemesQ,tBleuQ2,{w:460});
    const nb=(i)=>{ if(i<4) return T>=tQuatreQ||enR?1:0; if(i<7&&enR) return entreE(T,tTroisR2+(i-4)*.2,tTroisR2+(i-4)*.2+.25); return 0; };
    if(T>=mq2('Ici')||enR) grilleFc32PE(c,270,320,450,220,5,2,nb,{z:enR?1:zoom(T,mq2('Ici'),.4),lueur:(i)=>enR&&T>=tSixR&&i>=4?.8:(T>=tQuatreQ&&!enR&&i<4?.6:0)});
    if(!enR){ if(T>=tCombienQ) etiquetteME(c,'encore ? carrés bleus',226,540,50,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); return; }
    ligneFc32PE(c,T,256,520,[['4',tQuatre2R,BLc],['+',tPlusR,B],['3',tTroisR2,OK],['=',tSept3R,B],['7',tSept3R,BLc]],88,480);
    if(T>=tSixR){ const X=ligneFc32PE(c,T,256,650,[['6',tSixR,RG],[' les carrés blancs',tBlancsR,RG]],58,500); barreFc32PE(c,X[0][0]-6,650,X[0][1]+6,650,(T-tSixR)/.4); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Sur une autre'),qa('couverture, la cliente'),qa('veut trois cinquièmes'),qa('en bleu. Quel dessin'),qa(`est juste${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Ici, la cliente veut'),qb('sept dixièmes en bleu.'),qb('Bastien a déjà tricoté'),qb('quatre carrés bleus.'),qb('Combien doit-il encore'),qb(`en tricoter${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le dessin A',tqa('A'),tqa('A')],['le dessin B',tqa('B'),tqa('B')],['le dessin C',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('5 parts égales,',[tCinqR,mr1('parts'),tEgalesR]),phraseE('3 bleues',[tTroisR,tBleuesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6',tqb('A'),tqb('six')],['7',tqb('B'),tqb('sept',2)],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('4 + 3 = 7',[tQuatre2R,tPlusR,tTroisR2,tSept3R,tSept3R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTrois2b+.8,'Colorier<br>une fraction');
  return { clips,FIN,titre:'La couverture du tricoteur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pt,co,af,q1,r1,q2,r2,ap,f],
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
