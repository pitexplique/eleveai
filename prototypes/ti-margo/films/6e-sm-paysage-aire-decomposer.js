/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 14 : « Décomposer une figure » (aire_decomposer), ceinture verte, 25/12/2026.
   Voix : manim/voix/6e-aire-decomposer.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Fatou, peintre en bâtiment : avant d'acheter la peinture, elle calcule l'aire à peindre ; portes, fenêtres, toits pointus ; un pigeon la regarde.
   Méthode : la figure en L coupée en deux rectangles (j'additionne) ; le mur moins la fenêtre (j'enlève) ;
   le triangle rectangle de 4 m sur 3 = la moitié du rectangle : 4 × 3 = 12, 12 ÷ 2 = 6 m².
   Q1 → A (mur 5 × 3 = 15, porte 1 × 2 = 2, 15 − 2 = 13 m²) ; piège : un trou s'enlève, le triangle ÷ 2 ;
   Q2 → B (pignon : 6 × 3 = 18, toit 6 × 2 ÷ 2 = 6, 18 + 6 = 24 m²) ; défi : 8 × 2,5 = 20, 2 × 1,5 = 3, 20 − 3 = 17 m².
   ⛔ Longueurs JUSTES (alVerifier) : 80 px/m (triangle 4 × 3, mur de Q1, mur de la correction), 60 px/m (pignon de Q2),
   100 px/m (mur du défi). Pendant une question, x < 512. Dessins propres à ce film : préfixe smC14.
   ============================================================ */
/* Fatou, peintre en bâtiment : salopette blanche tachée de peinture, foulard orange ; un rouleau à peindre
   (bras 'bas' : rouleau vers le bas, à côté de la jambe ; bras 'montre' : rouleau levé vers la droite, loin du visage) */
function smC14Fatou(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#7a4a2a',cheveux:'#1a1a1a',coiffure:'court',haut:'#f1f3f5',bas:'#e9ecef',tablier:'#f8f9fa',chaussures:'#495057',bras,T,
  tete:c=>{ /* les taches de peinture sur la salopette */
    for(const [px,py,r,co] of [[-18,-182,7,'#4dabf7'],[14,-150,6,'#ffa94d'],[-6,-96,8,'#69db7c'],[20,-70,5,'#f783ac'],[-22,-60,5,'#ffa94d']]){ c.fillStyle=co; c.beginPath(); c.arc(px,py,r,0,7); c.fill(); }
    /* le foulard noué (au-dessus des yeux) */
    c.fillStyle='#f76707'; c.strokeStyle='#a33a00'; c.lineWidth=3; c.beginPath(); c.moveTo(-38,-302); c.quadraticCurveTo(-40,-342,0,-346); c.quadraticCurveTo(40,-342,38,-302); c.quadraticCurveTo(0,-312,-38,-302); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; for(const [px,py] of [[-20,-322],[2,-332],[22,-320],[-6,-314]]){ c.beginPath(); c.arc(px,py,3.5,0,7); c.fill(); }
    c.fillStyle='#f76707'; c.beginPath(); c.ellipse(30,-344,13,9,.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(44,-336,11,7,-.3,0,7); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.lineCap='round'; c.lineJoin='round';
    if(bras==='montre'){ c.strokeStyle='#e8590c'; c.lineWidth=9; c.beginPath(); c.moveTo(x,y+6); c.lineTo(x+22,y-46); c.stroke();
      c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(x+22,y-46); c.lineTo(x+22,y-66); c.lineTo(x+38,y-66); c.stroke();
      c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath(); c.roundRect(x+14,y-90,62,26,8); c.fill(); c.stroke(); }
    else { c.strokeStyle='#e8590c'; c.lineWidth=9; c.beginPath(); c.moveTo(x,y-4); c.lineTo(x+4,y+48); c.stroke();
      c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(x+4,y+48); c.lineTo(x+4,y+62); c.lineTo(x+24,y+62); c.stroke();
      c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath(); c.roundRect(x+2,y+64,58,24,8); c.fill(); c.stroke(); } }}); }
/* Un pigeon gris (de profil, bec à droite si dir = 1), pattes sur yBas ; la tête hoche doucement */
function smC14Pigeon(c,x,yBas,s=1,dir=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#f783ac'; c.lineWidth=4; c.beginPath(); c.moveTo(-6,-24); c.lineTo(-8,0); c.moveTo(8,-24); c.lineTo(10,0); c.moveTo(-20,0); c.lineTo(2,0); c.moveTo(-2,0); c.lineTo(22,0); c.stroke();
  c.fillStyle='#495057'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(-30,-50); c.lineTo(-76,-40); c.lineTo(-72,-26); c.lineTo(-26,-34); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(0,-48,40,26,-.12,0,7); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,-54); c.lineTo(6,-54); c.moveTo(-14,-44); c.lineTo(8,-44); c.stroke();
  const h=1.5*Math.sin(T*3);
  c.fillStyle='#5c940d'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.ellipse(24,-66+h*.5,15,13,.3,0,7); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(32+h,-82+h,17,0,7); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.moveTo(47+h,-86+h); c.lineTo(62+h,-80+h); c.lineTo(47+h,-76+h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(48+h,-86+h,3,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(36+h,-86+h,5.5,0,7); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(37+h,-86+h,3,0,7); c.fill();
  c.restore(); }
/* Un seau de peinture (couvercle posé à côté), coulure de couleur ; (x, yBas) = le milieu du bas */
function smC14Seau(c,x,yBas,s=1,coul='#ffa94d'){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,-90); c.lineTo(40,-90); c.lineTo(34,0); c.lineTo(-34,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.ellipse(0,-90,40,10,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-24,-88); c.quadraticCurveTo(-26,-60,-20,-54); c.quadraticCurveTo(-14,-60,-14,-86); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-26,-58,52,30,5); c.fill(); c.fillStyle=coul; c.beginPath(); c.arc(0,-43,9,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-90,38,Math.PI*1.1,Math.PI*1.9); c.stroke();
  c.restore(); }
/* Un mur (crépi) : coin (x, y), w × h */
function smC14Mur(c,x,y,w,h,coul='#ffe8cc',bord='#e8590c'){ c.save(); c.fillStyle=coul; c.fillRect(x,y,w,h);
  c.beginPath(); c.rect(x,y,w,h); c.clip(); c.strokeStyle='rgba(0,0,0,.07)'; c.lineWidth=2; for(let yy=y+18;yy<y+h;yy+=22){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
  c.restore(); c.strokeStyle=bord; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* Une fenêtre : vitres bleues, croisillon blanc */
function smC14Fenetre(c,x,y,w,h){ c.save(); c.fillStyle='#a5d8ff'; c.fillRect(x,y,w,h); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(x+w*.12,y+h*.9); c.lineTo(x+w*.42,y+h*.1); c.lineTo(x+w*.55,y+h*.1); c.lineTo(x+w*.25,y+h*.9); c.closePath(); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(3,w*.06); c.strokeRect(x,y,w,h); c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.moveTo(x,y+h/2); c.lineTo(x+w,y+h/2); c.stroke(); c.restore(); }
/* Une porte en bois, poignée dorée */
function smC14Porte(c,x,y,w,h){ c.save(); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.strokeRect(x+w*.18,y+h*.1,w*.64,h*.32); c.strokeRect(x+w*.18,y+h*.52,w*.64,h*.36);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w*.8,y+h*.55,Math.max(4,w*.06),0,7); c.fill(); c.restore(); }
/* Un toit en triangle (tuiles) : base de x à x + w au niveau y, sommet à (xs, y − h) */
function smC14Toit(c,x,y,w,h,xs=x+w/2){ c.save(); c.beginPath(); c.moveTo(x,y); c.lineTo(xs,y-h); c.lineTo(x+w,y); c.closePath(); c.fillStyle='#c92a2a'; c.fill();
  c.clip(); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; for(let yy=y-16;yy>y-h;yy-=18){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
  c.restore(); c.save(); c.strokeStyle='#7a1414'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(xs,y-h); c.lineTo(x+w,y); c.closePath(); c.stroke(); c.restore(); }
/* Des hachures (ce qu'on enlève) : rectangle (x, y, w, h), u (0 → 1) = la part tracée */
function smC14Hachures(c,x,y,w,h,coul='#ff8787',u=1){ if(u<=0) return; c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle='rgba(255,135,135,.25)'; c.fillRect(x,y,w,h);
  c.strokeStyle=coul; c.lineWidth=5; const n=Math.ceil((w+h)/22); for(let k=0;k<n*u;k++){ const d=k*22; c.beginPath(); c.moveTo(x+d,y); c.lineTo(x+d-h,y+h); c.stroke(); }
  c.restore(); c.save(); c.strokeStyle=coul; c.lineWidth=5; c.globalAlpha=Math.min(1,u*2); c.strokeRect(x,y,w,h); c.restore(); }

FILMS['aire-decomposer']=function(outils){
  const DUR={'00-garde':10.205,'01-situation':15.84,'02-ajouter':7.545,'03-enlever':8.315,'04-triangle':12.345,'05-question':20.115,'05b-reponse':15.485,
    '06-piege':11.7,'07-question':25.06,'07b-reponse':18.01,'08-defi':13.225,'08b-correction':17.035,'09-finale':16.14,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ', SF='rgba(0,0,0,0)';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const kT=80, kQ=80, kP=60, kD=100, kC=80;
  alVerifier(kT,[[320,4,'triangle 4 m'],[240,3,'triangle 3 m']],'fatou triangle');
  alVerifier(kQ,[[400,5,'mur 5 m'],[240,3,'mur 3 m'],[80,1,'porte 1 m'],[160,2,'porte 2 m']],'fatou question 1');
  alVerifier(kP,[[360,6,'pignon 6 m'],[180,3,'pignon 3 m'],[120,2,'toit 2 m']],'fatou pignon');
  alVerifier(kD,[[800,8,'mur 8 m'],[250,2.5,'mur 2,5 m'],[150,1.5,'fenêtre 1,5 m'],[100,1,'fenêtre 1 m']],'fatou défi');
  alVerifier(kC,[[640,8,'mur 8 m'],[200,2.5,'mur 2,5 m'],[120,1.5,'fenêtre 1,5 m'],[80,1,'fenêtre 1 m']],'fatou correction');
  if(8*2.5-2*1.5!==17||5*3-1*2!==13||6*3+6*2/2!==24) throw new Error('aires fausses');
  const sol=(c,x0,x1,y)=>{ c.fillStyle='#8a5a2b'; c.fillRect(x0,y,x1-x0,12); };
  const fondu=(c,a,f)=>{ if(a<=0) return; c.save(); c.globalAlpha=a; f(); c.restore(); };
  const tirets=(c,pts,coul='#f8f9fa',lw=4,ferme=false)=>{ c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.setLineDash([12,9]); c.beginPath(); pts.forEach(([a,b],k)=>k?c.lineTo(a,b):c.moveTo(a,b)); if(ferme) c.closePath(); c.stroke(); c.restore(); };
  const contour=(c,x,y,w,h,coul,lw=6)=>{ c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.strokeRect(x,y,w,h); c.restore(); };
  const angleDroit=(c,x,y,d=22,sx=1,sy=-1)=>{ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(x+sx*d,y); c.lineTo(x+sx*d,y+sy*d); c.lineTo(x,y+sy*d); c.stroke(); c.restore(); };

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Décomposer une figure', ceinture:3,
    mini:'Mur et porte\u00a0:<br>quelle aire\u00a0?', tMini:S=>S.q1+12,
    questions:[
      { choix:['13'+N+'m²','15'+N+'m²','17'+N+'m²'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('05-question',i); return [ph('Mur : 5 m × 3 m.',q(2),q(2),q(4),q(5),q(6),q(7),q(7)),ph('Porte : 1 m × 2 m.',q(11),q(11),q(13),q(14),q(15),q(16),q(16)),ph('Quelle aire à peindre ?',q(17),q(18),q(20),q(21),q(21))]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Mur 15, porte 2 :',r(3),r(7),r(9),r(12),r(12)),ph('15 − 2 = 13 m².',r(15),r(16),r(17),r(18),r(18),r(20))]; } },
      { choix:['30'+N+'m²','24'+N+'m²','18'+N+'m²'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('07-question',i); return [ph('Pignon : 6 m × 3 m,',q(2),q(4),q(8),q(9),q(10),q(11),q(11)),ph('toit : moitié de 6 m × 2 m.',q(15),q(15),q(22),q(25),q(26),q(27),q(28),q(29),q(29)),ph('Aire du pignon ?',q(32),q(33),q(34),q(34))]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('Toit : 6 × 2 ÷ 2 = 6 ;',r(9),r(9),r(10),r(11),r(12),r(14),r(16),r(17),r(17),r(17)),ph('18 + 6 = 24 m².',r(20),r(21),r(22),r(23),r(23),r(25))]; } } ],
    dessiner(c,T,S){ S0=S;
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':'';
      if(T>=S.ap){ /* ce que tu as appris : découper et additionner ; le grand rectangle moins ce qui manque ; triangle = rectangle ÷ 2 */
        const kf=i=>K('09-finale',i);
        fondu(c,ap(T,kf(10),.5),()=>{ c.fillStyle='rgba(165,216,255,.35)'; c.fillRect(60,150,70,100); c.fillStyle='rgba(255,192,120,.4)'; c.fillRect(130,200,70,50);
          c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(60,150); c.lineTo(130,150); c.lineTo(130,200); c.lineTo(200,200); c.lineTo(200,250); c.lineTo(60,250); c.closePath(); c.stroke();
          tirets(c,[[130,200],[130,250]],'#f8f9fa',3); });
        fondu(c,ap(T,kf(18),.5),()=>{ smC14Mur(c,60,305,140,90); smC14Fenetre(c,105,328,50,42); smC14Hachures(c,105,328,50,42,RO,1); });
        fondu(c,ap(T,kf(29),.5),()=>{ tirets(c,[[60,450],[200,450],[200,550]],'#f8f9fa',3); c.fillStyle='rgba(140,233,154,.35)'; c.strokeStyle=OK; c.lineWidth=4; c.beginPath(); c.moveTo(60,550); c.lineTo(200,550); c.lineTo(60,450); c.closePath(); c.fill(); c.stroke(); angleDroit(c,60,550,16); });
        alProg(c,[[kf(10),'je découpe'],[kf(12),'je découpe en morceaux'],[kf(15),'je découpe, et j’additionne']],T,650,200,46,AL_BLANC);
        alProg(c,[[kf(18),'je prends'],[kf(21),'je prends le grand rectangle'],[kf(23),'grand rectangle − ce qui manque']],T,650,350,46,JA);
        alProg(c,[[kf(29),'triangle rectangle'],[kf(33),'triangle rectangle = moitié'],[kf(35),'triangle rectangle = rectangle ÷ 2']],T,650,500,46,OK);
        return; }
      if(T>=S.co){ /* correction : 8 × 2,5 = 20 ; 1,5 × 1 = 1,5 ; deux fenêtres : 3 ; 20 − 3 = 17 m² */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), x0=40, y0=150, w=8*kC, h=2.5*kC, fw=1.5*kC, fh=1*kC, F=[[x0+1.5*kC,y0+.6*kC],[x0+5*kC,y0+.6*kC]];
        sol(c,20,1000,y0+h); smC14Mur(c,x0,y0,w,h,'#dee2e6','#868e96');
        if(T>=kc(25)){ const u=ap(T,kc(25),1.2); c.save(); c.beginPath(); c.rect(x0,y0,w*u,h); c.clip(); smC14Mur(c,x0,y0,w,h,'#ffc078','#e8590c'); c.restore(); }
        for(const [fx,fy] of F) smC14Fenetre(c,fx,fy,fw,fh);
        if(T>=kc(1)&&T<kc(10)) fondu(c,ap(T,kc(1),.4),()=>contour(c,x0-8,y0-8,w+16,h+16,JA,5));
        if(T>=kc(10)&&T<kc(17)) fondu(c,ap(T,kc(10),.4),()=>contour(c,F[0][0]-8,F[0][1]-8,fw+16,fh+16,JA,5));
        if(T>=kc(17)) for(const [fx,fy] of F) smC14Hachures(c,fx,fy,fw,fh,RO,ap(T,kc(17),.6));
        sol(c,860,1000,y0+h); smC14Fatou(c,900,y0+h,.4,T,'bas');
        rsLigne(c,T,[{s:'mur :',t:kc(1)},{s:'8',t:kc(3)},{s:'×',t:kc(4)},{s:'2,5',t:kc(5)},{s:'=',t:kc(6)},{s:'20 m²',t:kc(6),coul:JA}],528,410,42);
        rsLigne(c,T,[{s:'1 fenêtre :',t:kc(10)},{s:'1,5',t:kc(11)},{s:'×',t:kc(12)},{s:'1',t:kc(13)},{s:'=',t:kc(14)},{s:'1,5 m²',t:kc(14),coul:RO}],528,472,40);
        rsLigne(c,T,[{s:'2 fenêtres :',t:kc(17)},{s:'3 m²',t:kc(19),coul:RO}],528,534,40);
        rsLigne(c,T,[{s:'20',t:kc(22)},{s:'−',t:kc(23)},{s:'3',t:kc(24)},{s:'=',t:kc(25)},{s:'17 m²',t:kc(25),coul:OK}],528,604,52);
        if(T>=kc(28)) etiqCraie(c,'à peindre ✓',528,672,44*zz(T,kc(28)),OK);
        return; }
      if(T>=S.de){ /* le défi : mur de 8 m sur 2,5 m, deux fenêtres de 1,5 m sur 1 m */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), x0=230, y0=132, w=8*kD, h=2.5*kD, fw=1.5*kD, fh=1*kD;
        sol(c,-60,200,520); smC14Fatou(c,100,520,.8,T,'bas');
        fondu(c,ap(T,kd(5),.5),()=>{ sol(c,x0-15,x0+w+15,y0+h); smC14Mur(c,x0,y0,w,h); });
        if(T>=kd(7)) etiqCraie(c,'8 m',x0+w/2,y0+h+47,40*Math.min(1.12,zz(T,kd(7))),JA,SF);
        if(T>=kd(10)) etiqCraie(c,'2,5 m',x0+w+66,y0+h/2,34*Math.min(1.12,zz(T,kd(10))),JA,SF);
        fondu(c,ap(T,kd(14),.5),()=>{ smC14Fenetre(c,x0+1.5*kD,y0+.6*kD,fw,fh); smC14Fenetre(c,x0+5*kD,y0+.6*kD,fw,fh); });
        rsLigne(c,T,[{s:'2 fenêtres :',t:kd(13)},{s:'1,5 m',t:kd(16)},{s:'×',t:kd(18)},{s:'1 m',t:kd(19)}],640,494,40,JA);
        if(T>=kd(22)) etiqCraie(c,'quelle aire à peindre ?',640,553,36*Math.min(1.12,zz(T,kd(22))),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : le pignon, rectangle 6 × 3 et toit = moitié d'un rectangle 6 × 2 */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), x0=80, yw=230, w=6*kP, h=3*kP, ht=2*kP, enRep=T>=S.r2;
        fondu(c,ap(T,kq(2),.5),()=>sol(c,-60,500,yw+h));
        fondu(c,ap(T,kq(6),.5),()=>{ smC14Mur(c,x0,yw,w,h); smC14Porte(c,x0+w/2-25,yw+h-90,50,90); smC14Fenetre(c,x0+40,yw+50,60,50); smC14Fenetre(c,x0+w-100,yw+50,60,50); });
        fondu(c,ap(T,kq(17),.5),()=>smC14Toit(c,x0,yw,w,ht));
        if(T>=kq(24)) fondu(c,ap(T,kq(24),.5),()=>tirets(c,[[x0,yw],[x0,yw-ht],[x0+w,yw-ht],[x0+w,yw]],'#f8f9fa',4));
        fondu(c,ap(T,kq(2),.5),()=>smC14Pigeon(c,10,yw+h,.6,1,T));
        if(!enRep&&T>=kq(8)) etiqCraie(c,'6 m',x0+w/2,yw+h+44,38*zz(T,kq(8)),JA,SF);
        if(T>=kq(11)) etiqCraie(c,'3 m',25,yw+70,36*zz(T,kq(11)),JA,SF);
        if(T>=kq(29)) etiqCraie(c,'2 m',25,yw-ht/2,36*zz(T,kq(29)),JA,SF);
        smC14Fatou(c,-40,700,.62,T,'bas');
        if(!enRep){
          if(T>=kq(11)) etiqCraie(c,'rectangle : 6 m × 3 m',256,528,36*zz(T,kq(11)),AL_BLANC);
          if(T>=kq(29)) etiqCraie(c,'toit : moitié de 6 m × 2 m',256,592,34*zz(T,kq(29)),JA);
          if(T>=kq(34)) etiqCraie(c,'aire du pignon ?',256,656,40*zz(T,kq(34)),AL_BLANC);
          return; }
        if(T>=kr(3)) fondu(c,ap(T,kr(3),.4),()=>contour(c,x0-6,yw+6,w+12,h-6,JA,5));
        if(T>=kr(9)) fondu(c,ap(T,kr(9),.4),()=>{ c.fillStyle='rgba(140,233,154,.35)'; c.beginPath(); c.moveTo(x0,yw); c.lineTo(x0+w/2,yw-ht); c.lineTo(x0+w,yw); c.closePath(); c.fill(); });
        rsLigne(c,T,[{s:'rectangle :',t:kr(3)},{s:'6',t:kr(4)},{s:'×',t:kr(5)},{s:'3',t:kr(6)},{s:'=',t:kr(7)},{s:'18',t:kr(7),coul:JA}],256,456,32);
        rsLigne(c,T,[{s:'toit :',t:kr(9)},{s:'6',t:kr(10)},{s:'×',t:kr(11)},{s:'2',t:kr(12)},{s:'= 12,',t:kr(13)},{s:'÷ 2',t:kr(14)},{s:'= 6',t:kr(17),coul:JA}],256,516,32);
        rsLigne(c,T,[{s:'18',t:kr(20)},{s:'+',t:kr(21)},{s:'6',t:kr(22)},{s:'=',t:kr(23)},{s:'24 m²',t:kr(23),coul:OK}],256,574,36);
        if(T>=kr(26)) etiqCraie(c,'A : oublie ÷ 2 ✗',256,632,28*zz(T,kr(26)),RO,SF);
        if(T>=kr(32)) etiqCraie(c,'C : oublie le toit ✗',256,688,28*zz(T,kr(32)),RO,SF);
        return; }
      if(T>=S.pi){ /* le piège : un trou s'enlève ; un triangle rectangle = la moitié du rectangle, ÷ 2 */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        fondu(c,ap(T,kp(4),.5),()=>{ smC14Mur(c,80,170,320,210); smC14Fenetre(c,190,230,100,90); });
        if(T>=kp(5)) smC14Hachures(c,190,230,100,90,RO,ap(T,kp(5),.6));
        if(T>=kp(5)) etiqCraie(c,'trou : − ✓',240,440,44*zz(T,kp(5)),OK);
        if(T>=kp(8)) etiqCraie(c,'trou : + ✗',240,515,44*zz(T,kp(8)),RO);
        fondu(c,ap(T,kp(12),.5),()=>{ c.fillStyle='rgba(140,233,154,.3)'; c.strokeStyle=OK; c.lineWidth=5; c.beginPath(); c.moveTo(640,380); c.lineTo(940,380); c.lineTo(640,180); c.closePath(); c.fill(); c.stroke(); angleDroit(c,640,380); });
        if(T>=kp(16)) fondu(c,ap(T,kp(16),.5),()=>tirets(c,[[640,180],[940,180],[940,380]],'#f8f9fa',4));
        if(T>=kp(16)) etiqCraie(c,'la moitié du rectangle',790,440,38*zz(T,kp(16)),AL_BLANC);
        if(T>=kp(23)) etiqCraie(c,'÷ 2 !',790,522,60*zz(T,kp(23)),JA);
        return; }
      if(T>=S.q1){ /* question 1 : mur 5 × 3, porte 1 × 2 ; réponse 15 − 2 = 13 m² */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), x0=70, y0=120, w=5*kQ, h=3*kQ, pw=1*kQ, phh=2*kQ, px=300, py=y0+h-phh, enRep=T>=S.r1;
        fondu(c,ap(T,kq(2),.5),()=>{ sol(c,50,490,y0+h); smC14Mur(c,x0,y0,w,h); });
        fondu(c,ap(T,kq(11),.5),()=>smC14Porte(c,px,py,pw,phh));
        fondu(c,ap(T,kq(2),.5),()=>smC14Pigeon(c,135,y0,.6,1,T));
        if(T>=kq(4)) etiqCraie(c,'5 m',x0+w/2+40,y0-32,38*zz(T,kq(4)),JA,SF);
        if(T>=kq(7)) etiqCraie(c,'3 m',15,y0+h/2,36*zz(T,kq(7)),JA,SF);
        smC14Fatou(c,-40,700,.62,T,'bas');
        if(!enRep){
          if(T>=kq(7)) etiqCraie(c,'mur : 5 m × 3 m',270,430,40*zz(T,kq(7)),AL_BLANC);
          if(T>=kq(16)) etiqCraie(c,'porte : 1 m × 2 m',270,500,40*zz(T,kq(16)),JA);
          if(T>=kq(21)) etiqCraie(c,'quelle aire à peindre ?',256,580,40*zz(T,kq(21)),AL_BLANC);
          return; }
        if(T>=kr(3)&&T<kr(9)) fondu(c,ap(T,kr(3),.4),()=>contour(c,x0-7,y0-7,w+14,h+14,JA,5));
        if(T>=kr(9)&&T<kr(14)) fondu(c,ap(T,kr(9),.4),()=>contour(c,px-6,py-6,pw+12,phh+6,JA,5));
        if(T>=kr(14)) smC14Hachures(c,px,py,pw,phh,RO,ap(T,kr(14),.6));
        rsLigne(c,T,[{s:'mur :',t:kr(3)},{s:'5',t:kr(4)},{s:'×',t:kr(5)},{s:'3',t:kr(6)},{s:'=',t:kr(7)},{s:'15',t:kr(7),coul:JA}],256,418,36);
        rsLigne(c,T,[{s:'porte :',t:kr(9)},{s:'1',t:kr(10)},{s:'×',t:kr(11)},{s:'2',t:kr(12)},{s:'=',t:kr(12)+.45},{s:'2',t:kr(12)+.45,coul:RO}],256,478,36);
        rsLigne(c,T,[{s:'15',t:kr(15)},{s:'−',t:kr(16)},{s:'2',t:kr(17)},{s:'=',t:kr(18)},{s:'13 m²',t:kr(18),coul:OK}],256,542,40);
        if(T>=kr(21)) etiqCraie(c,'B : oublie la porte ✗',256,604,32*zz(T,kr(21)),RO,SF);
        if(T>=kr(25)) etiqCraie(c,'C : 15 + 2 = 17 ✗',256,666,32*zz(T,kr(25)),RO,SF);
        return; }
      if(T>=S.e3){ /* le triangle rectangle de 4 m sur 3 : la moitié du rectangle ; 4 × 3 = 12 ; 12 ÷ 2 = 6 m² */
        const kt=i=>K('04-triangle',i), x0=140, y0=230, w=4*kT, h=3*kT;
        fondu(c,ap(T,kt(1),.5),()=>{ c.fillStyle='rgba(140,233,154,.3)'; c.strokeStyle=OK; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y0+h); c.lineTo(x0+w,y0+h); c.lineTo(x0,y0); c.closePath(); c.fill(); c.stroke(); });
        if(T>=kt(2)) fondu(c,ap(T,kt(2),.4),()=>angleDroit(c,x0,y0+h));
        if(T>=kt(5)) fondu(c,ap(T,kt(5),.5),()=>tirets(c,[[x0,y0],[x0+w,y0],[x0+w,y0+h]],'#f8f9fa',4));
        if(T>=kt(15)) fondu(c,ap(T,kt(15),.4),()=>{ c.fillStyle='rgba(255,212,59,.14)'; c.fillRect(x0,y0,w,h); });
        if(T>=kt(5)) etiqCraie(c,'la moitié d’un rectangle',x0+w/2,150,40*zz(T,kt(5)),JA);
        if(T>=kt(11)) etiqCraie(c,'4 m',x0+w/2,y0+h+36,38*zz(T,kt(11)),JA,SF);
        if(T>=kt(14)) etiqCraie(c,'3 m',x0-60,y0+h/2,38*zz(T,kt(14)),JA,SF);
        rsLigne(c,T,[{s:'4',t:kt(15)},{s:'×',t:kt(16)},{s:'3',t:kt(17)},{s:'=',t:kt(18)},{s:'12',t:kt(18),coul:JA}],820,300,56);
        rsLigne(c,T,[{s:'12',t:kt(19)},{s:'÷',t:kt(19)},{s:'2',t:kt(21)},{s:'=',t:kt(22)},{s:'6 m²',t:kt(22),coul:OK}],820,400,56);
        if(T>=kt(22)) etiqCraie(c,'triangle : 6 m² ✓',820,500,44*zz(T,kt(22)),OK);
        return; }
      if(T>=S.e2){ /* un mur avec une fenêtre : le grand rectangle, puis j'enlève la fenêtre */
        const ke=i=>K('03-enlever',i), x0=110, y0=190, w=500, h=350, fx=280, fy=280, fw=160, fh=140;
        fondu(c,ap(T,ke(1),.5),()=>{ sol(c,x0-15,x0+w+15,y0+h); smC14Mur(c,x0,y0,w,h); });
        fondu(c,ap(T,ke(4),.5),()=>smC14Fenetre(c,fx,fy,fw,fh));
        if(T>=ke(9)) fondu(c,ap(T,ke(9),.4),()=>contour(c,x0-8,y0-8,w+16,h+16,JA,6));
        if(T>=ke(11)) smC14Hachures(c,fx,fy,fw,fh,RO,ap(T,ke(11),.7));
        if(T>=ke(9)) etiqCraie(c,'grand rectangle',890,300,46*zz(T,ke(9)),JA);
        if(T>=ke(13)) etiqCraie(c,'− fenêtre',890,385,46*zz(T,ke(13)),RO);
        if(T>=ke(16)) etiqCraie(c,'on ne peint pas les vitres !',890,480,34*zz(T,ke(16)),AL_BLANC);
        return; }
      if(T>=S.e1){ /* une figure en L : deux rectangles ; aire 1 + aire 2 */
        const ka=i=>K('02-ajouter',i), xa=120, ya=170, xb=420, yb=330, xc=640, yc=560;
        fondu(c,ap(T,ka(3),.5),()=>{ if(T>=ka(9)){ const u=ap(T,ka(9),.5); c.fillStyle=`rgba(165,216,255,${.5*u})`; c.fillRect(xa,ya,xb-xa,yc-ya); c.fillStyle=`rgba(255,192,120,${.55*u})`; c.fillRect(xb,yb,xc-xb,yc-yb); }
          else { c.fillStyle='rgba(248,249,250,.12)'; c.beginPath(); c.moveTo(xa,ya); c.lineTo(xb,ya); c.lineTo(xb,yb); c.lineTo(xc,yb); c.lineTo(xc,yc); c.lineTo(xa,yc); c.closePath(); c.fill(); }
          c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(xa,ya); c.lineTo(xb,ya); c.lineTo(xb,yb); c.lineTo(xc,yb); c.lineTo(xc,yc); c.lineTo(xa,yc); c.closePath(); c.stroke(); });
        if(T>=ka(6)){ const u=ap(T,ka(6),.6); tirets(c,[[xb,yb],[xb,yb+(yc-yb)*u]],JA,5); }
        if(T>=ka(12)) etiqCraie(c,'aire 1',(xa+xb)/2,(ya+yc)/2,42*zz(T,ka(12)),'#a5d8ff',SF);
        if(T>=ka(14)) etiqCraie(c,'aire 2',(xb+xc)/2,(yb+yc)/2,42*zz(T,ka(14)),'#ffc078',SF);
        if(T>=ka(9)) etiqCraie(c,'2 rectangles',890,280,46*zz(T,ka(9)),JA);
        rsLigne(c,T,[{s:'aire 1',t:ka(14),coul:'#a5d8ff'},{s:'+',t:ka(16)},{s:'aire 2',t:ka(16),coul:'#ffc078'}],890,380,48);
        return; }
      if(T>=S.sit-.35){ /* Fatou, peintre en bâtiment : l'aire à peindre ; portes, fenêtres, toits pointus ; le pigeon */
        const ks=i=>K('01-situation',i), mx=620, my=400, mw=440, mh=290, D=[790,530,100,160], FE=[[660,450,100,90],[920,450,100,90]];
        sol(c,-90,1150,690);
        smC14Fatou(c,40,690,1.2,T,T>=ks(3)&&T<ks(30)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'peintre en bâtiment',400,60,50*zz(T,ks(6)),JA);
        fondu(c,ap(T,ks(12),.5),()=>smC14Seau(c,320,690,.9));
        fondu(c,ap(T,ks(14),.5),()=>{ smC14Toit(c,mx-20,my,mw+40,170); smC14Mur(c,mx,my,mw,mh); smC14Porte(c,...D); for(const f of FE) smC14Fenetre(c,...f); });
        if(T>=ks(15)) etiqCraie(c,'l’aire à peindre',400,160,44*zz(T,ks(15)),AL_BLANC);
        if(T>=ks(15)&&T<ks(23)) fondu(c,ap(T,ks(15),.4),()=>contour(c,mx-8,my-8,mw+16,mh+8,JA,6));
        if(T>=ks(23)&&T<ks(30)) fondu(c,ap(T,ks(23),.4),()=>contour(c,D[0]-7,D[1]-7,D[2]+14,D[3]+7,RO,6));
        if(T>=ks(25)&&T<ks(30)) fondu(c,ap(T,ks(25),.4),()=>{ for(const [fx,fy,fw,fh] of FE) contour(c,fx-7,fy-7,fw+14,fh+14,RO,6); });
        if(T>=ks(28)&&T<ks(31)) fondu(c,ap(T,ks(28),.4)*(T<ks(30)?1:1-ap(T,ks(30),.6)),()=>{ c.strokeStyle=RO; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.moveTo(mx-34,my+6); c.lineTo(mx+mw/2,my-184); c.lineTo(mx+mw+34,my+6); c.stroke(); });
        fondu(c,ap(T,ks(32),.6),()=>smC14Pigeon(c,mx+mw/2,my-170,.85,-1,T));
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A et B) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
