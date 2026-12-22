/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 49 : « La météo de la semaine » (notion « Le temps », micro gs_temps_jours), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 49). Voix : manim/voix/margo-gs-jours-paysage.json.
   Tout le film en PLEIN ÉCRAN. Le studio de télévision (00, 06) : Gabriel, présentateur météo, devant un grand écran où passent des nuages ;
   Ti Margo arrive, un micro à la main. Ensuite, le plateau : par terre, un RUBAN de sept cases de couleur (lundi rouge, mardi orange,
   mercredi jaune, jeudi vert, vendredi bleu, samedi violet, dimanche rose), AUCUN mot, aucun chiffre, aucune heure.
   Chaque case s'allume au mot qui dit son jour. Le temps de chaque jour est dessiné sur l'écran, dans un cadre de la couleur du jour, juste au-dessus de sa case.
   Ti Margo se tient SUR la case d'aujourd'hui. 02 : mardi (soleil) ; hier = lundi (nuages) ; demain = mercredi (vent).
   Q1 : Ti Margo sur jeudi ; mercredi soleil, jeudi nuages, vendredi pluie, samedi neige ; A soleil, B neige, C pluie → C (il avance d'une case, parapluie).
   Q2 : Ti Margo sur dimanche, au bout du ruban ; A la case rouge (lundi), B la violette (samedi), C la jaune (mercredi) → A :
   le ruban se courbe en boucle, ses deux bouts se rejoignent, Ti Margo passe du dimanche au lundi.
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['jours']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':14.915,'01-sept-jours':17.11,'02-hier-demain':14.645,'03-question':16.895,'03b-reponse':17.78,'04-question':18.795,'04b-reponse':16.51,'05-appris':10.72,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const RX0=34, RW=1130, CWJ=RW/7, RY=860, RD=120, EPJ=22, CXJ=RX0+RW/2, KJ=1/3, HJ=RD/2/KJ;
  const FY=222, FW=158, FH=190;   /* les cadres du temps, sur l'écran, au-dessus des cases */
  const JOURS=['rouge','orange','jaune','vert','bleu','violet','rose'];
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-sept-jours':1.4,'02-hier-demain':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tGab1=m0('Gabriel'), tPres=m0('présente'), tMeteo=m0('météo'), tBeau=m0('beau'), tPleu0=m0('pleuvoir'), tAuj0=m0("Aujourd'hui"), tJours0=m0('jours'), tLui=m0('lui');
  const m1=m('01-sept-jours'), tVoici=m1('Voici'), tSept=m1('sept'), NOMS=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'], J1=NOMS.map(w=>m1(w,1)), J2=NOMS.map(w=>m1(w,2)), tDis=m1('Dis-les');
  const m2=m('02-hier-demain'), tMar2=m2('mardi'), tSol2=m2('soleil'), tHier2=m2('Hier'), tAvant2=m2('avant'), tLun2=m2('lundi'), tNua2=m2('nuages'), tDem2=m2('Demain'), tApres2=m2('après'), tMer2=m2('mercredi'), tVent2=m2('vent');
  const mq=m('03-question'), tJeuQ=mq('jeudi'), tDemQ=mq('demain'), cq1=['soleil','neige','pluie'].map(w=>mq(w));
  const mr=m('03b-reponse'), tJeuR=mr('jeudi'), tDemR=mr('Demain'), tVenR=mr('vendredi'), tPleR=mr('pleuvoir'), tSolR=mr('soleil'), tHierR=mr('hier'), tMerR=mr('mercredi'), tNeiR=mr('neige'), tSamR=mr('samedi');
  const mq2=m('04-question'), tDimQ=mq2('dimanche'), cq2=['lundi','samedi','mercredi'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tApr4=ms('Après'), tComm=ms('commence'), tLun4=ms('lundi',1), tSam4=ms('Samedi'), tMer4=ms('mercredi',1), tAtt=ms('attendre'), tL5=ms('lundi',2), tMa5=ms('mardi'), tMe5=ms('mercredi',2), tRec=ms('recommence');
  const mA=m('05-appris'), tHierA=mA('Hier'), tDemA=mA('Demain'), tApresA=mA('après',2), tDimA=mA('dimanche'), tLunA=mA('lundi');
  const finTitre=tGab1-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR1=K.fin('03b-reponse')+.8, finR2=K.fin('04b-reponse')+.8;

  /* ---------- outils (suffixe JM) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const PEAU='#f2c39b', BPE='#9c5b34', VESTE='#1f3a68', VESTE_B='#0e1f3d';

  /* ---------- les dessins du temps : centrés en (0, 0), dans ± 64 px ---------- */
  function nuageJM(c,x,y,s,k='#ffffff',b='#868e96'){ const R=[[-34,8,26],[-8,-10,34],[24,-2,28],[44,12,18]]; c.save(); c.translate(x,y); c.scale(s,s);
    c.fillStyle=b; for(const [u,v,r] of R){ c.beginPath(); c.arc(u,v,r+4,0,7); c.fill(); } c.beginPath(); c.roundRect(-64,6,126,32,16); c.fill();
    c.fillStyle=k; for(const [u,v,r] of R){ c.beginPath(); c.arc(u,v,r,0,7); c.fill(); } c.beginPath(); c.roundRect(-60,10,118,24,12); c.fill(); c.restore(); }
  const PIC={
    soleil:(c,T)=>{ c.save(); c.rotate(T*.3); c.strokeStyle='#f59f00'; c.lineWidth=9; c.lineCap='round'; for(let i=0;i<12;i++){ const a=i*PI/6; c.beginPath(); c.moveTo(Math.cos(a)*48,Math.sin(a)*48); c.lineTo(Math.cos(a)*62,Math.sin(a)*62); c.stroke(); } c.restore();
      forme(c,'#ffd43b','#e67700',5,ell(0,0,38)); c.strokeStyle='#a85d00'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.arc(0,4,18,.35,PI-.35); c.stroke(); for(const g of [-1,1]) forme(c,'#a85d00',null,0,ell(g*13,-9,4,5.5)); },
    nuages:(c,T)=>{ nuageJM(c,18+3*Math.sin(T*.8),-18,.78,'#dee2e6','#868e96'); nuageJM(c,-8,14,.92,'#ffffff','#868e96'); },
    pluie:(c,T)=>{ nuageJM(c,0,-26,.95,'#adb5bd','#495057'); for(const [u,v] of [[-36,18],[-12,34],[12,18],[36,34],[-24,54],[24,54]]){ const yy=v+((T*60+u*3)%12); forme(c,'#4dabf7','#1864ab',3,d=>{ d.moveTo(u,yy-12); d.quadraticCurveTo(u+8,yy+2,u,yy+6); d.quadraticCurveTo(u-8,yy+2,u,yy-12); d.closePath(); }); } },
    neige:(c,T)=>{ nuageJM(c,0,-28,.95,'#f1f3f5','#868e96'); for(const [u,v,r] of [[-38,22,11],[-8,42,13],[24,22,11],[44,48,9],[-34,58,9],[10,64,8]]){ c.save(); c.translate(u,v); c.rotate(T*.6+u); c.lineCap='round'; for(const [k,w] of [['#1c7ed6',7],['#ffffff',3.5]]){ c.strokeStyle=k; c.lineWidth=w; for(let i=0;i<3;i++){ c.rotate(PI/3); c.beginPath(); c.moveTo(-r,0); c.lineTo(r,0); c.stroke(); } } c.restore(); } },
    vent:(c,T)=>{ c.lineCap='round'; for(const [y,l,w] of [[-30,96,8],[0,116,9],[30,84,8]]){ const o=8*Math.sin(T*3+y); for(const [k,lw] of [['#1864ab',w+5],['#a5d8ff',w-1]]){ c.strokeStyle=k; c.lineWidth=lw; c.beginPath(); c.moveTo(-60+o,y); c.lineTo(-60+o+l*.75,y); c.arc(-60+o+l*.75,y-14,14,PI/2,-PI*.9,true); c.stroke(); } }
      for(const [u,v,a] of [[40,-46,T*4],[52,40,-T*3.4]]){ c.save(); c.translate(u+4*Math.sin(T*5),v); c.rotate(a); forme(c,'#40c057','#1b6e2d',3,d=>{ d.moveTo(-14,0); d.quadraticCurveTo(0,-12,14,0); d.quadraticCurveTo(0,12,-14,0); d.closePath(); }); c.restore(); } }
  };
  /* un cadre de l'écran : (x, y) son milieu ; i = le jour (sa couleur) ; pic = le dessin ; z = sa taille ; l = sa lueur */
  function cadreJM(c,x,y,i,pic,T,{z=1,l=0,k=1}={}){ if(z<=.01) return; const [fo,bo]=COUL_GF[JOURS[i]]; c.save(); c.translate(Math.max(x,FW/2*z*k+34),y); c.scale(z*k,z*k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=44; forme(c,'#ffd43b',null,0,boite(-FW/2-12,-FH/2-12,FW+24,FH+24,26)); c.restore(); }
    forme(c,fo,bo,5,boite(-FW/2,-FH/2,FW,FH,20)); forme(c,'#e7f5ff',bo,4,boite(-FW/2+12,-FH/2+12,FW-24,FH-24,14));
    c.save(); c.beginPath(); c.roundRect(-FW/2+12,-FH/2+12,FW-24,FH-24,14); c.clip(); c.scale(1.04,1.04); PIC[pic](c,T); c.restore();
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); forme(c,null,'#ffd43b',8,boite(-FW/2,-FH/2,FW,FH,20)); c.restore(); } c.restore(); }
  const xJ=i=>RX0+(i+.5)*CWJ;

  /* ---------- le ruban : un point (s le long, 0 → 1 ; v en travers, -1 → 1) ; u = la boucle (0 droit → 1 fermé) ---------- */
  /* Le ruban est posé par terre (vu de biais : la profondeur est écrasée par KJ). Il se COURBE : un arc de cercle d'angle 2π·u, le milieu (jeudi) reste au fond,
     les deux bouts viennent vers nous et se rejoignent devant (dimanche à droite, lundi à gauche). Le bord avant (v = 1) devient le bord intérieur ; il grossit un peu (g). */
  function ptJM(s,v,u=0){ const sc=s-.5, g=1+.5*u*u*u-.16*Math.sin(PI*u), w=HJ*(1-.4*u), Y0=RY-230*u, F=2*PI*u; let X,Z,nx,nz;
    if(F<1e-3){ X=sc*RW; Z=0; nx=0; nz=-1; } else { const R=RW/F, a=sc*F; X=R*Math.sin(a); Z=-R*(1-Math.cos(a)); nx=-Math.sin(a); nz=-Math.cos(a); }
    return [CXJ+(X+v*w*nx)*g, Y0-(Z+v*w*nz)*g*KJ]; }
  function caseChemin(c,i,u,dy=0){ const n=12, P=[]; for(let k=0;k<=n;k++) P.push(ptJM((i+k/n)/7,1,u)); for(let k=n;k>=0;k--) P.push(ptJM((i+k/n)/7,-1,u)); c.beginPath(); P.forEach(([x,y],k)=>k?c.lineTo(x,y+dy):c.moveTo(x,y+dy)); c.closePath(); }
  /* coul[i] = 0 (gris pâle) → 1 (sa couleur) ; L[i] = sa lumière */
  function rubanJM(c,T,{u=0,L=[],coul=[1,1,1,1,1,1,1],z=1}={}){ if(z<=.01) return; c.save(); c.globalAlpha*=Math.min(1,z); c.lineJoin='round';
    const ordre=[0,1,2,3,4,5,6].map(i=>[i,ptJM((i+.5)/7,0,u)[1]+(L[i]>.01?.5:0)]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
    for(const i of ordre){ const [fo,bo]=COUL_GF[JOURS[i]], q=coul[i]??1, F=mix('#dee2e6',fo,q), B=mix('#868e96',bo,q), l=Math.min(1,L[i]||0);
      caseChemin(c,i,u,EPJ); c.fillStyle=B; c.fill(); c.strokeStyle=B; c.lineWidth=3; c.stroke();
      if(l>.01){ c.save(); c.globalAlpha*=l; c.shadowColor='#ffb700'; c.shadowBlur=46; caseChemin(c,i,u); c.strokeStyle='#ffd43b'; c.lineWidth=22; c.stroke(); c.restore(); }
      caseChemin(c,i,u); c.fillStyle=l>.01?mix(q>.5?fo:'#dee2e6','#fff3bf',.12*l):F; c.fill(); c.strokeStyle=B; c.lineWidth=5; c.stroke();
      if(l>.01){ c.save(); c.globalAlpha*=l; caseChemin(c,i,u); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.stroke(); c.restore(); } }
    c.restore(); }
  /* la flèche orange, par terre, sous le ruban : de la case a à la case b */
  function flecheJM(c,a,b,u,y=RY+RD/2+EPJ+34){ if(u<=.01) return; const x1=xJ(a)+(b>a?30:-30), x2=xJ(b)+(b>a?-24:24); c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=14; c.lineCap='round';
    const v=Math.min(1,u), xe=x1+(x2-x1)*v, xm=(x1+xe)/2; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo(xm,y+50*v,xe,y); c.stroke();
    const an=Math.atan2(y-(y+50*v),xe-xm); c.save(); c.translate(xe,y); c.rotate(an); c.beginPath(); c.moveTo(32,0); c.lineTo(-14,-22); c.lineTo(-14,22); c.closePath(); c.fill(); c.restore(); c.restore(); }

  /* ---------- le plateau : un mur bleu nuit, le grand écran de la météo (ciel), le sol brillant ---------- */
  function plateauJM(c,ecran=true){ let g=c.createLinearGradient(0,0,0,540); g.addColorStop(0,'#16213f'); g.addColorStop(1,'#26385f'); c.fillStyle=g; c.fillRect(0,0,1920,540);
    if(ecran){ forme(c,'#2b2f36','#0f1115',6,boite(10,26,1900,462,18)); g=c.createLinearGradient(0,40,0,474); g.addColorStop(0,'#339af0'); g.addColorStop(1,'#a5d8ff'); forme(c,g,null,0,boite(24,40,1872,434,10));
      c.globalAlpha=.55; nuageJM(c,1500,150,1.3); nuageJM(c,1760,330,1.0); nuageJM(c,1300,390,.8); c.globalAlpha=1; }
    g=c.createLinearGradient(0,520,0,1080); g.addColorStop(0,'#3b4a6b'); g.addColorStop(1,'#64779c'); c.fillStyle=g; c.fillRect(0,520,1920,560); forme(c,'#11182d',null,0,boite(0,512,1920,14,0));
    c.strokeStyle='rgba(255,255,255,.09)'; c.lineWidth=3; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*120,526); c.lineTo(960+k*300,1080); c.stroke(); } for(const y of [600,700,830,1000]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.07)'; c.beginPath(); c.ellipse(960,780,820,140,0,0,7); c.fill(); }
  const PLAT=decorGF(c=>plateauJM(c),true);

  /* ---------- le studio (00, 06) : projecteurs, grand écran sur son pied, sol ---------- */
  const EC=[330,96,960,520];   /* l'écran de l'accroche : x, y, w, h */
  function studioJM(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#141c36'); g.addColorStop(1,'#2a3c66'); c.fillStyle=g; c.fillRect(0,0,1920,700);
    c.fillStyle='rgba(255,255,255,.05)'; for(let x=40;x<1920;x+=180) c.fillRect(x,0,90,700);
    /* le rail et les projecteurs, leurs faisceaux */ forme(c,'#495057','#212529',4,boite(0,14,1920,20,4));
    for(const x of [240,800,1360,1760]){ c.save(); g=c.createLinearGradient(0,60,0,900); g.addColorStop(0,'rgba(255,244,200,.28)'); g.addColorStop(1,'rgba(255,244,200,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(x-26,84); c.lineTo(x+26,84); c.lineTo(x+190,940); c.lineTo(x-190,940); c.closePath(); c.fill(); c.restore();
      forme(c,null,'#212529',6,d=>{ d.moveTo(x,34); d.lineTo(x,52); }); forme(c,'#343a40','#0f1115',4,d=>{ d.moveTo(x-30,50); d.lineTo(x+30,50); d.lineTo(x+40,92); d.lineTo(x-40,92); d.closePath(); }); forme(c,'#fff3bf','#868e96',3,ell(x,92,36,9)); }
    /* le sol */ g=c.createLinearGradient(0,700,0,1080); g.addColorStop(0,'#3b4a6b'); g.addColorStop(1,'#6b7fa6'); c.fillStyle=g; c.fillRect(0,700,1920,380); forme(c,'#11182d',null,0,boite(0,692,1920,12,0));
    c.strokeStyle='rgba(255,255,255,.09)'; c.lineWidth=3; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*130,704); c.lineTo(960+k*300,1080); c.stroke(); }
    /* le pied de l'écran */ const [x,y,w,h]=EC; forme(c,'#343a40','#0f1115',5,boite(x+w/2-24,y+h,48,700-y-h+40,6)); forme(c,'#343a40','#0f1115',5,boite(x+w/2-160,724,320,24,10)); forme(c,'rgba(0,0,0,.25)',null,0,ell(x+w/2,752,200,16));
    forme(c,'#2b2f36','#0f1115',6,boite(x-16,y-16,w+32,h+32,18));
    /* la lampe rouge du direct (aucun mot) */ forme(c,'#c92a2a','#5c0b0b',4,ell(1700,140,26)); forme(c,'#ff8787',null,0,ell(1692,132,8)); }
  const STUDIO=decorGF(studioJM,true);
  /* ce que montre l'écran de l'accroche : le ciel, les nuages qui passent ; le soleil (beau), la pluie (pleuvoir), le ruban des jours */
  function ecranJM(c,T){ const [x,y,w,h]=EC; c.save(); c.beginPath(); c.roundRect(x,y,w,h,8); c.clip(); let g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#339af0'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(x,y,w,h);
    for(const [x0,yy,s,v] of [[0,150,1.3,38],[420,300,1.0,30],[760,200,1.15,34],[260,430,.9,26]]){ const xx=x-120+((x0+T*v)%(w+240)); nuageJM(c,xx,y+yy,s); }
    const zb=zoom(T,tBeau-.15,.35), lb=1-passe(T,tPleu0-.3,tPleu0+.1); if(zb>0&&lb>.01){ c.save(); c.globalAlpha=lb; c.translate(x+w*.3,y+h*.45); c.scale(1.9*zb,1.9*zb); PIC.soleil(c,T); c.restore(); }
    const zp=zoom(T,tPleu0-.15,.35), lp=1-passe(T,tJours0-.4,tJours0); if(zp>0&&lp>.01){ c.save(); c.globalAlpha=lp; c.translate(x+w*.7,y+h*.45); c.scale(1.9*zp,1.9*zp); PIC.pluie(c,T); c.restore(); }
    /* le ruban des jours, au mot « jours » */ const zr=passe(T,tJours0-.15,tJours0+.4); if(zr>.01){ const cw=w*.8/7; for(let i=0;i<7;i++){ const [fo,bo]=COUL_GF[JOURS[i]], zz=passe(T,tJours0-.15+i*.07,tJours0+.25+i*.07); if(zz<=.01) continue; c.save(); c.translate(x+w*.1+(i+.5)*cw,y+h*.78); c.scale(zz,zz); forme(c,bo,null,0,boite(-cw/2,-26+10,cw,52,6)); forme(c,fo,bo,4,boite(-cw/2,-26,cw,52,6)); c.restore(); } }
    c.restore(); }

  /* ---------- Gabriel, présentateur météo : pieds en (x, y), s l'échelle ; mains = [[x, y], [x, y]] (pixels) ; bouche = il parle ---------- */
  function gabrielJM(c,x,y,s,T,{mains=null,rit=0}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.5*Math.sin(T*2);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(0,0,0,.28)',null,0,ell(0,4,112,15));
    /* le pantalon gris, les chaussures noires */ for(const g of [-1,1]){ forme(c,'#495057','#212529',5,d=>{ d.moveTo(g*6,-250); d.lineTo(g*60,-250); d.lineTo(g*54,-30); d.lineTo(g*12,-30); d.closePath(); }); forme(c,'#212529','#000000',4,d=>{ d.moveTo(g*8,-40); d.lineTo(g*58,-40); d.quadraticCurveTo(g*78,-30,g*78,-4); d.lineTo(g*8,-4); d.closePath(); }); }
    /* la veste bleu marine, la chemise blanche, la cravate rouge */
    forme(c,VESTE,VESTE_B,5,d=>{ d.moveTo(-74,-440); d.quadraticCurveTo(-80,-454,-58,-456); d.lineTo(58,-456); d.quadraticCurveTo(80,-454,74,-440); d.lineTo(72,-226); d.lineTo(-72,-226); d.closePath(); });
    forme(c,'#ffffff','#adb5bd',3,d=>{ d.moveTo(-32,-456); d.lineTo(32,-456); d.lineTo(0,-330); d.closePath(); });
    forme(c,'#e03131','#7a1111',3,d=>{ d.moveTo(-10,-446); d.lineTo(10,-446); d.lineTo(6,-432); d.lineTo(14,-352); d.lineTo(0,-336); d.lineTo(-14,-352); d.lineTo(-6,-432); d.closePath(); });
    for(const g of [-1,1]) forme(c,null,VESTE_B,5,d=>{ d.moveTo(g*34,-456); d.lineTo(g*4,-318); d.lineTo(g*4,-230); });
    for(const v of [-300,-262]) forme(c,'#ffd43b','#a86f00',2,ell(10,v,6)); forme(c,'#ffffff',null,0,d=>{ d.moveTo(-60,-410); d.lineTo(-38,-410); d.lineTo(-40,-398); d.lineTo(-58,-398); d.closePath(); });
    const S=[[-64,-436],[64,-436]], H=mains?mains.map(loc):[[-86,-250],[88,-252+b]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*26, cy=Math.max(sy,hy)+46; c.lineCap='round';
      const u=.86, mx=(1-u)*(1-u)*sx+2*u*(1-u)*cx+u*u*hx, my=(1-u)*(1-u)*sy+2*u*(1-u)*cy+u*u*hy, q=[(1-u)*sx+u*cx,(1-u)*sy+u*cy];
      for(const [k,w] of [[VESTE_B,44],[VESTE,36]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(q[0],q[1],mx,my); c.stroke(); }
      forme(c,'#ffffff','#adb5bd',3,ell(mx+(hx-mx)*.25,my+(hy-my)*.25,15,15)); c.lineCap='butt'; });
    /* la tête : cheveux bruns courts, raie sur le côté */ c.save(); c.translate(0,b*.6); forme(c,PEAU,BPE,4,boite(-20,-480,40,34,8));
    for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*62,-512,11,15)); forme(c,PEAU,BPE,5,ell(0,-516,60,66));
    forme(c,'#4a2c17','#2b1708',3,d=>{ d.moveTo(-62,-512); d.quadraticCurveTo(-70,-590,-6,-592); d.quadraticCurveTo(64,-596,64,-512); d.quadraticCurveTo(56,-552,22,-560); d.quadraticCurveTo(-16,-546,-30,-566); d.quadraticCurveTo(-52,-546,-62,-512); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ell(g*23,-516,12,13)); forme(c,'#6b4423',null,0,ell(g*23+1,-514,7)); forme(c,'#111',null,0,ell(g*23+1,-514,3.6)); forme(c,'#fff',null,0,ell(g*23+4,-517,2.4)); c.strokeStyle='#2b1708'; c.lineWidth=5; c.beginPath(); c.moveTo(g*12,-536); c.lineTo(g*36,-538); c.stroke(); forme(c,'rgba(255,120,110,.32)',null,0,ell(g*40,-490,11,8)); }
    forme(c,'#d08a5c',null,0,ell(0,-497,8,6)); const ro=6+8*rit+4*Math.max(0,Math.sin(T*9))*rit; forme(c,'#ffffff',BPE,4,d=>{ d.ellipse(0,-478,22,ro,0,.1,PI-.1); d.closePath(); }); c.restore();
    H.forEach(([hx,hy])=>{ forme(c,PEAU,BPE,5,ell(hx,hy,21,19)); forme(c,PEAU,BPE,4,boite(hx-19,hy-25,13,28,7)); }); c.restore(); }
  /* Gabriel au studio : il montre l'écran de la main gauche (pour nous), de « présente » à « pleuvoir » ; il ouvre les bras à « avec lui » ; il salue à la fin */
  const GA={x:820,y:1004,s:1.04};
  function gabrielStudio(c,T){ const {x,y,s}=GA, mo=passe(T,tPres-.3,tPres+.3)*(1-passe(T,tAuj0-.3,tAuj0+.2)), ou=passe(T,tLui-.6,tLui), sa=T>=f?Math.sin(Math.min(1,(T-f)*3)*PI/2):0, w=Math.sin(T*10)*14*sa;
    const g0=[x-86*s,y-250*s], g1=[x-250*s,y-560*s], d0=[x+88*s,y-252*s], d1=[x+170*s,y-430*s], d2=[x+150*s,y-590*s+w];
    const hg=[mel(mel(g0[0],g1[0],mo),x-190*s,ou),mel(mel(g0[1],g1[1],mo),y-420*s,ou)], hd=sa>0?[mel(d0[0],d2[0],sa),mel(d0[1],d2[1],sa)]:[mel(d0[0],d1[0],ou),mel(d0[1],d1[1],ou)];
    gabrielJM(c,x,y,s,T,{mains:[hg,hd],rit:T<f?(T>tGab1+.4&&T<tAuj0?.2:.5):.8}); }

  /* ---------- le micro de Ti Margo (2D, derrière sa main 3D) : la main en (x, y) ---------- */
  function microJM(c,x,y,k){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; forme(c,'#343a40','#0f1115',4,boite(-11,-30,22,120,8)); forme(c,'#e03131','#7a1111',3,boite(-14,-46,28,22,6));
    forme(c,'#adb5bd','#495057',4,ell(0,-74,32)); c.strokeStyle='rgba(73,80,87,.6)'; c.lineWidth=2.5; for(const d of [-16,0,16]){ c.beginPath(); c.moveTo(d,-104); c.lineTo(d,-44); c.stroke(); c.beginPath(); c.moveTo(-30,-74+d); c.lineTo(30,-74+d); c.stroke(); } forme(c,'rgba(255,255,255,.55)',null,0,ell(-12,-86,8,11,.4)); c.restore(); }
  /* ---------- le parapluie (2D) : la main en (hx, hy), o = ouvert (0 → 1) ---------- */
  function parapluieJM(c,hx,hy,o,T){ c.save(); c.lineJoin='round'; c.lineCap='round'; const top=hy-140;
    c.strokeStyle='#5c3317'; c.lineWidth=12; c.beginPath(); c.moveTo(hx,hy+20); c.arc(hx+16,hy+20,16,PI,0,true); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(hx,hy+22); c.lineTo(hx,top-6); c.stroke();
    const W=mel(34,150,douxE(Math.min(1,o))), H=mel(150,92,douxE(Math.min(1,o))), y0=top+(1-o)*90;
    const dome=d=>{ d.moveTo(hx-W,y0); d.bezierCurveTo(hx-W,y0-H*1.25,hx+W,y0-H*1.25,hx+W,y0); for(let k=5;k>0;k--){ const a=hx-W+(k-.5)*2*W/5; d.quadraticCurveTo(a,y0-H*.22,hx-W+(k-1)*2*W/5,y0); } d.closePath(); };
    c.save(); forme(c,'#e03131','#7a1111',5,dome); c.beginPath(); dome(c); c.clip(); c.fillStyle='#ffd43b'; for(const k of [1,3]){ const a=hx-W+k*2*W/5; c.beginPath(); c.moveTo(hx,y0-H*.95); c.lineTo(a,y0+4); c.lineTo(a+2*W/5,y0+4); c.closePath(); c.fill(); } c.restore();
    forme(c,null,'#7a1111',5,dome); forme(c,'#343a40',null,0,ell(hx,y0-H*.96,6,10)); c.restore(); }

  /* ---------- Ti Margo : sa place ---------- */
  const ECH=115, TM={fin:{x:1520,sol:1004,ech:184,ry:-.12},appris:{x:250,sol:1000,ech:165,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const surCase=(i,u=0)=>{ const [x,y]=ptJM((i+.5)/7,0,u); return {x,sol:y,ech:ECH,ry:-.12}; };
  /* un saut d'une case à l'autre : de a à b, à partir de t0 */
  const saut=(T,t0,a,b,u=0)=>{ const v=passe(T,t0,t0+.55), A=surCase(a,u), B=surCase(b,u); return {...A,x:mel(A.x,B.x,v),sol:mel(A.sol,B.sol,v)}; };
  const tH1=tDemR+.05, tH2=tLun4-.6, U0=tApr4-.1, U1=tComm+.25, boucle=T=>passe(T,U0,U1);
  const plein=T=>{ if(T>=f) return TM.fin; if(T>=ap) return TM.appris;
    if(T>=q2){ if(T>=tH2) return saut(T,tH2,6,7,1); const p=surCase(6,boucle(T)); p.ry=mel(.5,-.12,passe(T,U0+.3,U1-.3)); return p; }   /* 7 = la place d'après dimanche, sur la boucle : c'est lundi */
    if(T>=q1) return saut(T,tH1,3,4); if(T>=s2) return surCase(1); if(T>=s1) return TM.cache;
    return {...TM.fin,x:mel(1800,1520,passe(T,0,1.15)),ry:mel(-.9,-.12,passe(T,.85,1.2))}; };
  const sautY=T=>{ for(const t0 of [tH1,tH2]) if(T>=t0&&T<t0+.55) return .75*Math.sin(PI*(T-t0)/.55); if(T>=s2&&T<s2+.4) return 1.4*(1-douxE(entreE(T,s2,s2+.4))); return 0; };

  /* ---------- 00 : le studio ---------- */
  function accroche(c,T){ STUDIO(c); ecranJM(c,T); gabrielStudio(c,T); const p=plein(T); microJM(c,p.x+.86*p.ech,p.sol-1.9*p.ech+6,p.ech/184*1.3); }
  function finJM(c,T){ STUDIO(c); ecranJM(c,0); gabrielStudio(c,T); }

  /* ---------- 01 : les sept jours ---------- */
  const lum=(T,t,d=.9)=>lumGF(T,t-.05,t+d,.2,.3);
  function gabrielPlateau(c,T,ou=0){ const x=1560, y=1010, s=.98; gabrielJM(c,x,y,s,T,{mains:[[mel(x-86*s,x-230*s,ou),mel(y-250*s,y-400*s,ou)],[x+88*s,y-252*s]],rit:.4}); }
  function septJours(c,T){ PLAT(c); const coul=J1.map(t=>passe(T,t-.1,t+.25)), L=[0,1,2,3,4,5,6].map(i=>Math.max(lum(T,J1[i]),lum(T,J2[i])));
    rubanJM(c,T,{coul,L,z:passe(T,tVoici-.1,tVoici+.4)}); gabrielPlateau(c,T,passe(T,tVoici-.2,tVoici+.3)*(1-passe(T,tDis-.3,tDis+.1))+passe(T,tDis+.6,tDis+1.1)); }

  /* ---------- 02 : hier, aujourd'hui, demain ---------- */
  function hierDemain(c,T){ PLAT(c);
    cadreJM(c,xJ(1),FY,1,'soleil',T,{z:zoom(T,tSol2-.15,.35),l:lum(T,tSol2,1.1)}); cadreJM(c,xJ(0),FY,0,'nuages',T,{z:zoom(T,tNua2-.15,.35),l:lum(T,tNua2,1.1)}); cadreJM(c,xJ(2),FY,2,'vent',T,{z:zoom(T,tVent2-.15,.35),l:lum(T,tVent2,1.1)});
    rubanJM(c,T,{L:[lumGF(T,tHier2-.05,1e9,.25),lumGF(T,tMar2-.05,1e9,.25),lumGF(T,tDem2-.05,1e9,.25),0,0,0,0]});
    flecheJM(c,1,0,passe(T,tAvant2-.15,tAvant2+.5)); flecheJM(c,1,2,passe(T,tApres2-.15,tApres2+.5)); gabrielPlateau(c,T,0); }

  /* ---------- Q1 : jeudi ; le temps de mercredi à samedi ---------- */
  const TEMPS1=[[2,'soleil'],[3,'nuages'],[4,'pluie'],[5,'neige']];
  const pastQ1=(c,T)=>K.pastilles(c,T,0,[2,5,4].map(i=>({type:'disque',x:xJ(i),y:FY-FH/2-44-55.7,t:0})),{dirs:[PI/2,PI/2,PI/2]});
  function question1(c,T){ PLAT(c); const lc=[2,5,4].map((i,k)=>[i,lum(T,cq1[k],1.05)]);
    TEMPS1.forEach(([i,p],k)=>cadreJM(c,xJ(i),FY,i,p,T,{z:zoom(T,q1+.25+k*.15,.35),l:(lc.find(a=>a[0]===i)||[0,0])[1]}));
    rubanJM(c,T,{L:[0,0,0,lumGF(T,tJeuQ-.05,1e9,.25),0,0,0]}); pastQ1(c,T); }
  function reponse1(c,T){ PLAT(c); const lv=lumGF(T,tVenR-.05,1e9,.25);
    TEMPS1.forEach(([i,p])=>cadreJM(c,xJ(i),FY,i,p,T,{l:i===4?Math.max(lv,lum(T,tPleR,1.4)):i===2?lum(T,tSolR,2.2):i===5?lum(T,tNeiR,1.6):0}));
    rubanJM(c,T,{L:[0,0,lum(T,tMerR,1.5),lumGF(T,tJeuR-.05,tH1+.3,.25),lv,lum(T,tSamR,1.2),0]}); flecheJM(c,3,4,passe(T,tDemR-.1,tDemR+.45));
    /* la pluie tombe du cadre de vendredi sur le parapluie */ const o=passe(T,tPleR-.5,tPleR+.1), p=plein(T), hx=p.x+.78*ECH, hy=p.sol-2.3*ECH;
    if(o>.01){ const y0=FY+FH/2+4, y1=hy-140-92*o+12; c.save(); c.strokeStyle='#4dabf7'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<9;k++){ const x=xJ(4)-58+k*15, v=((T*1.6+k*.37)%1); if(x<hx-140||x>hx+140) continue; const yy=y0+(y1-y0)*v; c.globalAlpha=o*Math.min(1,(1-v)*5); c.beginPath(); c.moveTo(x,yy); c.lineTo(x-3,yy+20); c.stroke(); } c.restore(); }
    if(T>=tPleR-.55) parapluieJM(c,hx,hy,passe(T,tPleR-.5,tPleR+.1),T);
    pastQ1(c,T); }

  /* ---------- Q2 : dimanche, au bout du ruban ; R2 : la boucle ---------- */
  const pastQ2=(c,T,u=0)=>K.pastilles(c,T,1,[0,5,2].map(i=>{ const s=(i+.5)/7, [xo,yo]=ptJM(s,-1,u), [xi,yi]=ptJM(s,1,u), L=Math.hypot(xo-xi,yo-yi)||1, dx=(xo-xi)/L, dy=(yo-yi)/L, px=Math.max(46,xo+dx*44), py=yo+dy*44+(dy>.3?EPJ:0); return {type:'disque',x:px,y:py-55.7,t:0}; }),{dirs:[PI/2,PI/2,PI/2]});
  function question2(c,T){ PLAT(c); const lc=[0,5,2].map((i,k)=>[i,lum(T,cq2[k],1.05)]), L=[0,1,2,3,4,5,6].map(i=>i===6?lumGF(T,tDimQ-.05,1e9,.25):(lc.find(a=>a[0]===i)||[0,0])[1]);
    rubanJM(c,T,{L}); pastQ2(c,T); }
  function reponse2(c,T){ PLAT(c); const u=boucle(T), on=lumGF(T,tLun4-.05,1e9,.25);
    const L=[Math.max(on,lum(T,tL5,1.4)),lum(T,tMa5,1.1),Math.max(lum(T,tMer4,1.8),lum(T,tMe5,1.4)),0,0,lum(T,tSam4,1.6),lumGF(T,q2,tH2+.3,.25)];
    rubanJM(c,T,{u,L:L.map((l,i)=>Math.max(l,lum(T,tRec-.1+i*.17,.3)))}); pastQ2(c,T,u); }

  /* ---------- 05 : ce que tu as appris ---------- */
  const PB=[640,120,1240,780], CA={w:300,h:120}, AX=[900,1260,1620], AY=[330,660];
  const D05=decorGF(c=>{ plateauJM(c,false); forme(c,'#fff9ef','#8a5530',10,boite(...PB,26)); },true);
  function grandeCase(c,x,y,i,{l=0,z=1}={}){ if(z<=.01) return; const [fo,bo]=COUL_GF[JOURS[i]], {w,h}=CA; c.save(); c.translate(x,y); c.scale(z,z);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=50; forme(c,null,'#ffd43b',24,boite(-w/2,-h/2,w,h,18)); c.restore(); }
    forme(c,bo,bo,3,boite(-w/2,-h/2+20,w,h,18)); forme(c,l>.01?mix(fo,'#fff3bf',.25*Math.min(1,l)):fo,bo,6,boite(-w/2,-h/2,w,h,18));
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); forme(c,null,'#ffd43b',10,boite(-w/2,-h/2,w,h,18)); c.restore(); } c.restore(); }
  function flecheA(c,x1,x2,y,u){ if(u<=.01) return; c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=14; c.lineCap='round';
    const v=Math.min(1,u), xe=x1+(x2-x1)*v, xm=(x1+xe)/2; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo(xm,y+60*v,xe,y); c.stroke(); const an=Math.atan2(y-(y+60*v),xe-xm); c.translate(xe,y); c.rotate(an); c.beginPath(); c.moveTo(32,0); c.lineTo(-14,-22); c.lineTo(-14,22); c.closePath(); c.fill(); c.restore(); }
  function appris(c,T){ D05(c); const yA=AY[0]+CA.h/2+48;
    grandeCase(c,AX[1],AY[0],1,{l:1}); grandeCase(c,AX[0],AY[0],0,{l:lumGF(T,tHierA-.05,1e9,.25)}); grandeCase(c,AX[2],AY[0],2,{l:lumGF(T,tDemA-.05,1e9,.25)});
    flecheA(c,AX[1]-60,AX[0]+60,yA,passe(T,tHierA-.1,tHierA+.5)); flecheA(c,AX[1]+60,AX[2]-60,yA,passe(T,tDemA-.1,tDemA+.5));
    grandeCase(c,1000,AY[1],6,{z:zoom(T,tDimA-.15,.35),l:lum(T,tDimA,1.0)}); flecheA(c,1000+175,1520-175,AY[1],passe(T,tApresA-.1,tDimA+.5)); grandeCase(c,1520,AY[1],0,{z:zoom(T,tLunA-.15,.35),l:lumGF(T,tLunA-.05,1e9,.25)}); }

  function dessiner(T){ const c=K.fond;
    if(T>=f) finJM(c,T); else if(T>=ap) appris(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) hierDemain(c,T); else if(T>=s1) septJours(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  function geste(P,T,g){ P.sautY=sautY(T);
    if(T<s1){ if(T<1.05) pasMarche(P,T); const p=plein(T); mainVersGF(P,p.x+.86*p.ech,p.sol-1.9*p.ech,p,'poing'); return true; }
    if(T>=tPleR-.55&&T<q2&&T>=r1){ const p=plein(T); mainVersGF(P,p.x+.78*ECH,p.sol-2.3*ECH,p,'poing'); P.regY=.35; return true; }
    if(T>=ap&&T<f){ g.pouce(); return true; } return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=[[2,'soleil'],[5,'neige'],[4,'pluie']].map(([i,p],k)=>puce('jmA'+k,d=>cadreJM(d,165,111,i,p,0,{k:1.08})));
  const C2=[0,5,2].map((i,k)=>puce('jmB'+k,d=>{ const [fo,bo]=COUL_GF[JOURS[i]]; forme(d,bo,bo,3,boite(40,74+22,250,96,16)); forme(d,fo,bo,6,boite(40,74,250,96,16)); }));
  document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:finR1,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : le ruban, le temps des jours, et « demain ? » sur la case d'après */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(.667,.667); c.translate(0,-110); plateauJM(c,true); c.translate(40,0);
      [[2,'soleil'],[3,'nuages'],[5,'neige']].forEach(([i,p])=>cadreJM(c,xJ(i),FY,i,p,0)); const xq=xJ(4), [fq,bq]=COUL_GF.bleu; forme(c,fq,bq,5,boite(xq-FW/2,FY-FH/2,FW,FH,20)); forme(c,'#e7f5ff',bq,4,boite(xq-FW/2+12,FY-FH/2+12,FW-24,FH-24,14)); demandeCT(c,xq,FY,52,1);
      rubanJM(c,0,{L:[0,0,0,1,0,0,0]}); c.restore(); }
  miniPaysageGS(outils,s1+.5,`Et demain${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'La météo de la semaine',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
