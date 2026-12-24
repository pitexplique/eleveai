/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 09 : « Le périmètre d'une figure » (aire_perimetre_figure), ceinture verte, 24/12/2026.
   Voix : manim/voix/6e-perimetre-figure.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Rayan, ferronnier : des rambardes en métal, une terrasse en L, un chat qui marche sur les rambardes.
   Exposé : la même figure en L (3, 3, 5, 3, 8, 6 m) : faire le tour dans un seul sens en cochant, retrouver le côté sans nombre (8 − 3 = 5),
   les côtés codés pareil (les deux côtés de 3 m à droite).
   Q1 → B (3 + 3 + 2,5 + 2,5 + 4 = 15 m) ; piège : un côté sans nombre ne vaut pas 0 ;
   Q2 → A (10 − 4 = 6, 7 − 3 = 4 ; 10 + 3 + 6 + 4 + 4 + 7 = 34 m) ; défi : hexagone, 13,2 ÷ 6 = 2,2 m.
   ⛔ Longueurs JUSTES (alVerifier) : 60 px/m (figure en L), 50 px/m (balcon), 50 px/m (piège), 34 px/m (terrasse de Q2).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Rayan, ferronnier : tee-shirt gris, tablier de cuir, gants, marteau de forge à la main */
function smBRayan(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#a0673d',cheveux:'#212529',coiffure:'boucles',haut:'#5c7cfa',bas:'#343a40',tablier:'#7c4a1e',chaussures:'#212529',bras,T,
  outil:(c,x,y)=>{ c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2c0a'; c.lineWidth=3; c.beginPath(); c.roundRect(x-5,y-4,10,60,4); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.strokeStyle='#212529'; c.beginPath(); c.roundRect(x-26,y+50,52,20,4); c.fill(); c.stroke(); }}); }
/* Un chaton assis, vu de face, pattes posées sur yBas */
function smBChat(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const G='#f08c00', B='#7c4a03', q=Math.sin(T*2)*6;
  c.strokeStyle=B; c.lineWidth=16; c.beginPath(); c.moveTo(30,-12); c.quadraticCurveTo(78,-18+q,70,-62+q); c.stroke(); c.strokeStyle=G; c.lineWidth=10; c.stroke();
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(0,-42,38,44,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,-30,18,26,0,0,7); c.fill();
  c.fillStyle=G; for(const px of [-18,18]){ c.beginPath(); c.ellipse(px,-4,12,7,0,0,7); c.fill(); c.stroke(); }
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*12,-118); c.lineTo(sx*30,-142); c.lineTo(sx*34,-106); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(0,-104,32,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*17,-121); c.lineTo(sx*27,-134); c.lineTo(sx*29,-114); c.closePath(); c.fill(); }
  for(const ex of [-12,12]){ c.fillStyle='#94d82d'; c.beginPath(); c.ellipse(ex,-108,6,8,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex,-108,2,7,0,0,7); c.fill(); }
  c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-5,-96); c.lineTo(5,-96); c.lineTo(0,-90); c.closePath(); c.fill();
  c.strokeStyle=B; c.lineWidth=2; for(const sx of [-1,1]) for(const dy of [-3,4]){ c.beginPath(); c.moveTo(sx*10,-92); c.lineTo(sx*34,-92+dy); c.stroke(); }
  c.restore(); }
/* Une ligne brisée (le tour) tracée de u = 0 à 1 ; ferme = revient au départ */
function smBPoly(c,pts,u=1,coul=TOUR,lw=12,ferme=true,tirets=null){ if(u<=0) return; u=Math.min(1,u); const P=ferme?[...pts,pts[0]]:pts;
  let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash(tirets); c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<P.length&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.restore(); }
/* Part du tour déjà parcourue quand le côté i (0…n−1) est fini */
function smBPart(pts,i){ const P=[...pts,pts[0]]; let tot=0, av=0; for(let k=1;k<P.length;k++){ const l=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); tot+=l; if(k<=i+1) av+=l; } return av/tot; }
/* Une figure vue de dessus : dalles claires, rambarde en métal (trait gris, poteaux aux coins) */
function smBTerrasse(c,pts,a=1){ if(a<=0) return; c.save(); c.globalAlpha=a; c.fillStyle='rgba(233,196,106,.45)'; c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill();
  c.strokeStyle='#ced4da'; c.lineWidth=7; c.lineJoin='round'; c.stroke(); c.fillStyle='#868e96'; for(const [x,y] of pts){ c.beginPath(); c.arc(x,y,8,0,7); c.fill(); } c.restore(); }
/* Un bout de rambarde forgée vue de face : de x0 à x1, barre du haut en yh, du bas en yb */
function smBRambarde(c,x0,x1,yh,yb){ c.save(); c.strokeStyle='#adb5bd'; c.lineCap='round'; c.lineWidth=12; c.beginPath(); c.moveTo(x0,yh); c.lineTo(x1,yh); c.moveTo(x0,yb); c.lineTo(x1,yb); c.stroke();
  c.lineWidth=6; const n=Math.round((x1-x0)/36); for(let k=0;k<=n;k++){ const x=x0+(x1-x0)*k/n; c.beginPath(); c.moveTo(x,yh); c.lineTo(x,yb); c.stroke(); }
  c.lineWidth=4; for(let k=0;k<n;k+=2){ const x=x0+(x1-x0)*(k+.5)/n, ym=(yh+yb)/2; c.beginPath(); c.arc(x,ym-14,9,Math.PI*.5,Math.PI*2.2); c.stroke(); c.beginPath(); c.arc(x,ym+14,9,-Math.PI*.5,Math.PI*1.2,true); c.stroke(); }
  c.restore(); }
/* Petits traits de codage au milieu du segment (n traits) */
function smBCode(c,[ax,ay],[bx,by],n=1,coul='#ffd43b',a=1){ if(a<=0) return; const mx=(ax+bx)/2, my=(ay+by)/2, l=Math.hypot(bx-ax,by-ay), ux=(bx-ax)/l, uy=(by-ay)/l;
  c.save(); c.globalAlpha=a; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round';
  for(let k=0;k<n;k++){ const d=(k-(n-1)/2)*12, px=mx+ux*d, py=my+uy*d; c.beginPath(); c.moveTo(px-uy*16,py+ux*16); c.lineTo(px+uy*16,py-ux*16); c.stroke(); } c.restore(); }
/* Un hexagone régulier (pointes à gauche et à droite), centre (cx, cy), côté r */
function smBHexa(cx,cy,r){ const p=[]; for(let k=0;k<6;k++){ const a=Math.PI/3*k+Math.PI; p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]); } return p; }

FILMS['perimetre-figure']=function(outils){
  const DUR={'00-garde':11.65,'01-situation':12.285,'02-tour':10.325,'03-sans-nombre':16.045,'04-codage':8.385,'05-question':22.865,'05b-reponse':17.165,
    '06-piege':10.15,'07-question':26.815,'07b-reponse':26.82,'08-defi':15.65,'08b-correction':13.73,'09-finale':14.24,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const kL=66, kB=54, kP=50, kQ=34;
  alVerifier(kL,[[528,8,'L bas 8 m'],[198,3,'L haut 3 m'],[330,5,'L milieu 5 m'],[396,6,'L gauche 6 m']],'rayan L');
  alVerifier(kB,[[216,4,'balcon 4 m'],[162,3,'balcon 3 m'],[135,2.5,'balcon 2,5 m']],'rayan Q1');
  alVerifier(kP,[[400,8,'piège 8 m'],[150,3,'piège 3 m']],'rayan piège');
  alVerifier(kQ,[[340,10,'terrasse 10 m'],[238,7,'terrasse 7 m'],[136,4,'terrasse 4 m'],[102,3,'terrasse 3 m']],'rayan Q2');
  /* la figure en L de l'exposé : haut 3, droite 3, milieu 5, droite 3, bas 8, gauche 6 (sens des aiguilles d'une montre) */
  const LX=264, LY=100, L=(x,y,k=kL,x0=LX,y0=LY)=>[x0+x*k,y0+y*k];
  const ptsL=[L(0,0),L(3,0),L(3,3),L(8,3),L(8,6),L(0,6)];
  const etiqL=[['3 m',LX+1.5*kL,LY-40],['3 m',LX+3*kL+82,LY+1.5*kL],['5 m',LX+5.5*kL,LY+3*kL-40],['3 m',LX+8*kL+82,LY+4.5*kL],['8 m',LX+4*kL,LY+6*kL+42],['6 m',LX-62,LY+3*kL]];
  const cocheL=[[LX+1.5*kL,LY+42],[LX+3*kL-44,LY+1.5*kL],[LX+5.5*kL,LY+3*kL+42],[LX+8*kL-44,LY+4.5*kL],[LX+4*kL,LY+6*kL-42],[LX+44,LY+3*kL]];
  const coche=(c,x,y,a)=>{ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.strokeStyle=OK; c.lineWidth=7; c.lineCap='round'; c.lineJoin='round';
    c.beginPath(); c.moveTo(x-14,y); c.lineTo(x-4,y+11); c.lineTo(x+16,y-13); c.stroke(); c.restore(); };

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:32px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Le périmètre d’une figure', ceinture:3,
    mini:'Un côté sans nombre :<br>combien ?', tMini:S=>S.e2+14.6,
    questions:[
      { choix:['11'+N+'m','15'+N+'m','12,5'+N+'m'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=(txt,...ix)=>ph(txt,...ix.map(i=>K('05-question',i))); /* « 3 mètres, 3 mètres » : deux instants seulement, on écrit les lignes à la main */
          return [q('Une rambarde',1,2),q('pour un balcon',3,4,5),q('à 5 côtés : 3 m, 3 m,',6,7,8,8,9,9,10,10),q('2,5 m, 2,5 m et 4 m.',11,12,13,14,15,16,17),q('Quelle longueur',18,19),q('de rambarde ?',20,21,21)]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('3 + 3 + 2,5 + 2,5 + 4',r(2),r(3),r(4),r(6),r(7),r(8),r(9),r(11),r(12)),ph('= 15 m.',r(13),r(13),r(14))]; } },
      { choix:['34'+N+'m','24'+N+'m','70'+N+'m'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('La terrasse en L :'),d('en bas, 10 m.'),d('À gauche, 7 m.'),d('En haut, 4 m.'),d('À droite, 3 m.'),d('Deux côtés'),d('n’ont pas de nombre.'),d('Quel est le périmètre ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('10 − 4 = 6 et 7 − 3 = 4 ;',r(8),r(9),r(10),r(11),r(11),r(13),r(18),r(19),r(20),r(21),r(21),r(21)),ph('le tour fait 34 m.',r(23),r(24),r(25),r(36),r(37))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6) : les cartes de la garde et de « Ce que tu as appris » décalées à droite (comme longueur-unites), la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':''; /* 24/12 (mère 7) : carte de la garde à 13 px de la fenêtre */
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(8),'le tour'],[kf(12),'le tour, un seul sens'],[kf(16),'le tour, un seul sens : je coche']],T,528,190,56,TOUR);
        alProg(c,[[kf(19),'un côté sans nombre'],[kf(24),'un côté sans nombre : je le retrouve']],T,528,300,50,JA);
        alProg(c,[[kf(31),'côtés codés pareil'],[kf(36),'côtés codés pareil = même longueur']],T,528,410,50,OK);
        if(T>=kf(8)){ const k=24, p=[[0,0],[3,0],[3,3],[8,3],[8,6],[0,6]].map(([x,y])=>[432+x*k,500+y*k]);
          smBTerrasse(c,p,ap(T,kf(8),.5)); smBPoly(c,p,ap(T,kf(9),1.2),TOUR,7);
          smBCode(c,p[1],p[2],2,JA,ap(T,kf(31),.4)); smBCode(c,p[3],p[4],2,JA,ap(T,kf(31),.4)); }
        return; }
      if(T>=S.co){ /* correction : 13,2 ÷ 6 = 2,2 m ; 6 × 2,2 = 13,2 */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), H=smBHexa(290,370,130);
        smBTerrasse(c,H); smBPoly(c,H,1,TOUR,9); for(let k=0;k<6;k++) smBCode(c,H[k],H[(k+1)%6],1,JA);
        if(T>=kc(10)) etiqCraie(c,'2,2 m',290,370-113-60,44*zz(T,kc(10)),OK,'rgba(0,0,0,0)');
        rsLigne(c,T,[{s:'13,2',t:kc(6)},{s:'÷',t:kc(7)},{s:'6',t:kc(9)},{s:'=',t:kc(10)},{s:'2,2 m',t:kc(10),coul:OK}],760,280,60);
        rsLigne(c,T,[{s:'6',t:kc(12)},{s:'×',t:kc(14)},{s:'2,2',t:kc(15)},{s:'=',t:kc(16)},{s:'13,2',t:kc(16)},{s:'✓',t:kc(17),coul:OK}],760,400,60);
        if(T>=kc(17)) etiqCraie(c,'c’est juste !',760,510,54*zz(T,kc(17)),OK);
        return; }
      if(T>=S.de){ /* le défi : le kiosque hexagonal, 13,2 m de rambarde ; un côté ? */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), H=smBHexa(560,345,140);
        c.fillStyle='#868e96'; c.fillRect(-40,540,1180,18); smBRayan(c,150,540,.95,T,T>=kd(4)&&T<kd(16)?'montre':'bas');
        if(T>=kd(5)) smBTerrasse(c,H,ap(T,kd(5),.5));
        if(T>=kd(17)) smBPoly(c,H,ap(T,kd(17),1),TOUR,9);
        if(T>=kd(11)) for(let k=0;k<6;k++) smBCode(c,H[k],H[(k+1)%6],1,JA,ap(T,kd(13),.4));
        if(T>=kd(5)){ c.save(); c.globalAlpha=ap(T,kd(5),.5); smBChat(c,606,345-121,.55,T); c.restore(); }
        if(T>=kd(11)) etiqCraie(c,'6 côtés égaux',905,250,44*zz(T,kd(11)),JA);
        if(T>=kd(19)) etiqCraie(c,'13,2 m en tout',905,345,46*zz(T,kd(19)),TOUR);
        if(T>=kd(25)) etiqCraie(c,'un côté : ? m',905,440,46*zz(T,kd(25)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : la terrasse en L (10, 7, 4, 3 m) ; deux côtés sans nombre */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), x0=80, y0=120, q=(x,y)=>[x0+x*kQ,y0+y*kQ];
        const P=[q(0,0),q(4,0),q(4,4),q(10,4),q(10,7),q(0,7)];
        smBTerrasse(c,P); smBChat(c,x0+9.1*kQ,y0+4*kQ-3,.55,T);
        const enRep=T>=S.r2;
        if(T>=kq(7)) etiqCraie(c,'10 m',x0+5*kQ,y0+7*kQ+34,40*zz(T,kq(7)),JA,'rgba(0,0,0,0)');
        if(T>=kq(11)) etiqCraie(c,'7 m',x0-58,y0+3.5*kQ,40*zz(T,kq(11)),JA,'rgba(0,0,0,0)');
        if(T>=kq(15)) etiqCraie(c,'4 m',x0+2*kQ,y0-38,40*zz(T,kq(15)),JA,'rgba(0,0,0,0)');
        if(T>=kq(19)) etiqCraie(c,'3 m',x0+10*kQ+58,y0+5.5*kQ,40*zz(T,kq(19)),JA,'rgba(0,0,0,0)');
        const t6=enRep?kr(11):1e9, t4=enRep?kr(21):1e9;
        /* « ? » puis « 6 m » au-dessus du milieu du côté horizontal intérieur ; « ? » puis « 4 m » contre le côté vertical intérieur, à mi-hauteur (haut) */
        if(T>=kq(21)){ etiqCraie(c,T>=t6?'6 m':'?',x0+7*kQ,y0+4*kQ-34,40*zz(T,T>=t6?t6:kq(21)),T>=t6?OK:RO,'rgba(0,0,0,0)');
          etiqCraie(c,T>=t4?'4 m':'?',x0+4*kQ+(T>=t4?48:30),y0+1.1*kQ,40*zz(T,T>=t4?t4:kq(21)),T>=t4?OK:RO,'rgba(0,0,0,0)'); }
        if(!enRep){ smBRayan(c,-6,700,.62,T,'bas');
          if(T>=kq(29)) etiqCraie(c,'le tour : ? m',300,500,44*zz(T,kq(29)),AL_BLANC);
          return; }
        /* le tour, dans l'ordre dit : 10 (bas), 3 (droite), 6, 4, 4 (haut), 7 (gauche) */
        const ordre=[P[5],P[4],P[3],P[2],P[1],P[0]];
        smBPoly(c,ordre,borne01((T-kr(25))/Math.max(.5,kr(35)-kr(25))),TOUR,9);
        rsLigne(c,T,[{s:'10 − 4 = 6',t:kr(11)},{s:N},{s:'7 − 3 = 4',t:kr(21)}],256,456,36);
        rsLigne(c,T,[{s:'10',t:kr(25)},{s:'+',t:kr(26)},{s:'3',t:kr(27)},{s:'+',t:kr(28)},{s:'6',t:kr(29)},{s:'+',t:kr(30)},{s:'4',t:kr(31)},{s:'+',t:kr(32)},{s:'4',t:kr(33)},{s:'+',t:kr(34)},{s:'7',t:kr(35)}],256,512,36);
        rsLigne(c,T,[{s:'=',t:kr(36)},{s:'34 m',t:kr(36),coul:OK}],256,568,42);
        rsLigne(c,T,[{s:'B :',t:kr(38),coul:RO},{s:'sans les 2 cachés ✗',t:kr(42),coul:RO}],256,624,34);
        rsLigne(c,T,[{s:'C :',t:kr(45),coul:RO},{s:'10 × 7, une aire ✗',t:kr(50),coul:RO}],256,676,34);
        return; }
      if(T>=S.pi){ /* le piège : un côté sans nombre ne vaut pas 0 */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), x0=120, y0=190, q=(x,y)=>[x0+x*kP,y0+y*kP];
        const P=[q(0,0),q(3,0),q(3,3),q(8,3),q(8,6),q(0,6)];
        smBTerrasse(c,P); etiqCraie(c,'3 m',x0+1.5*kP,y0-32,40,JA,'rgba(0,0,0,0)'); etiqCraie(c,'8 m',x0+4*kP,y0+6*kP+34,40,JA,'rgba(0,0,0,0)');
        if(T>=kp(3)) smBPoly(c,[P[2],P[3]],ap(T,kp(3),.5),RO,10,false,[14,10]);
        const ok=T>=kp(17);
        if(T>=kp(5)&&!ok) etiqCraie(c,'?',x0+5.5*kP,y0+3*kP-34,46*zz(T,kp(5)),RO,'rgba(0,0,0,0)');
        if(T>=kp(13)&&!ok){ etiqCraie(c,'0 m',820,300,64*zz(T,kp(13)),RO,'rgba(0,0,0,0)'); ecrire(c,'✗',935,300,70,RO); }
        if(ok){ etiqCraie(c,'5 m',x0+5.5*kP,y0+3*kP-34,46*zz(T,kp(17)),OK,'rgba(0,0,0,0)'); rsLigne(c,T,[{s:'8',t:kp(17)},{s:'−',t:kp(17)},{s:'3',t:kp(17)},{s:'=',t:kp(17)},{s:'5 m',t:kp(17),coul:OK},{s:'✓',t:kp(17),coul:OK}],830,300,60); }
        if(T>=kp(18)) etiqCraie(c,'sinon : tour trop court !',830,450,46*zz(T,kp(18)),RO);
        return; }
      if(T>=S.q1){ /* question 1 : le balcon à 5 côtés (4 ; 3 et 3 ; 2,5 et 2,5) */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), cx=250, yb=330, P=[[cx-2*kB,yb],[cx-2*kB,yb-3*kB],[cx,yb-3*kB-1.5*kB],[cx+2*kB,yb-3*kB],[cx+2*kB,yb]];
        if(T>=kq(2)) smBTerrasse(c,P,ap(T,kq(2),.5));
        if(T>=kq(9)) etiqCraie(c,'3 m',cx-2*kB-64,yb-1.5*kB,40*zz(T,kq(9)),JA,'rgba(0,0,0,0)');
        if(T>=kq(10)) etiqCraie(c,'3 m',cx+2*kB+64,yb-1.5*kB,40*zz(T,kq(10)),JA,'rgba(0,0,0,0)');
        if(T>=kq(11)) etiqCraie(c,'2,5 m',cx-1.5*kB-58,yb-3.75*kB-34,40*zz(T,kq(11)),JA,'rgba(0,0,0,0)');
        if(T>=kq(13)) etiqCraie(c,'2,5 m',cx+1.5*kB+58,yb-3.75*kB-34,40*zz(T,kq(13)),JA,'rgba(0,0,0,0)');
        if(T>=kq(16)) etiqCraie(c,'4 m',cx,yb+40,40*zz(T,kq(16)),JA,'rgba(0,0,0,0)');
        if(T<S.r1){ smBRayan(c,-6,700,.62,T,'bas');
          if(T>=kq(19)) etiqCraie(c,'la rambarde : ? m',290,500,36*zz(T,kq(19)),AL_BLANC);
          return; }
        /* le tour dans l'ordre dit : 3, 3, 2,5, 2,5, 4 */
        const ordre=[P[0],P[1],P[2],P[3],P[4]], tr=[kr(2),kr(4),kr(7),kr(9),kr(12)];
        for(let i=0;i<5;i++) if(T>=tr[i]) smBPoly(c,[...ordre,ordre[0]].slice(i,i+2),ap(T,tr[i],.4),TOUR,10,false);
        rsLigne(c,T,[{s:'3',t:kr(2)},{s:'+',t:kr(3)},{s:'3',t:kr(4)},{s:'=',t:kr(5)},{s:'6',t:kr(5)}],256,430,40);
        rsLigne(c,T,[{s:'6',t:kr(6)},{s:'+',t:kr(6)},{s:'2,5',t:kr(7)},{s:'+',t:kr(8)},{s:'2,5',t:kr(9)},{s:'=',t:kr(10)},{s:'11',t:kr(10)}],256,492,40);
        rsLigne(c,T,[{s:'11',t:kr(11)},{s:'+',t:kr(11)},{s:'4',t:kr(12)},{s:'=',t:kr(13)},{s:'15 m',t:kr(13),coul:OK}],256,556,42);
        rsLigne(c,T,[{s:'A :',t:kr(15),coul:RO},{s:'sans le 4 m ✗',t:kr(20),coul:RO}],256,616,34);
        rsLigne(c,T,[{s:'C :',t:kr(22),coul:RO},{s:'sans un 2,5 m ✗',t:kr(27),coul:RO}],256,672,34);
        return; }
      if(T>=S.e1){ /* la même figure en L : 02 le tour (coin, un seul sens, cocher) ; 03 le côté sans nombre ; 04 le codage */
        smBTerrasse(c,ptsL);
        const enTour=T<S.e2, enSans=T>=S.e2&&T<S.e3, enCode=T>=S.e3;
        const kt=i=>K('02-tour',i), kn=i=>K('03-sans-nombre',i), kc=i=>K('04-codage',i);
        /* les nombres : le côté du milieu (5 m) est « sans nombre » pendant 03 jusqu'à « 5 mètres » ; au 04, le 2ᵉ « 3 m » codé s'efface */
        for(let i=0;i<6;i++){ const [s,x,y]=etiqL[i];
          if(enSans&&i===2){ if(T>=kn(44)) etiqCraie(c,'5 m',x,y,46*zz(T,kn(44)),OK,'rgba(0,0,0,0)'); else if(T>=kn(2)) etiqCraie(c,'?',x,y,50*zz(T,kn(2)),RO,'rgba(0,0,0,0)'); continue; }
          if(enCode&&i===3&&T>=kc(15)){ const a=1-ap(T,kc(15),.5); if(a>0){ c.save(); c.globalAlpha=a; etiqCraie(c,s,x,y,40,JA,'rgba(0,0,0,0)'); c.restore(); } continue; }
          if(enTour&&i===2) continue; /* 24/12 : le côté du milieu n'a pas de nombre tant qu'on ne l'a pas trouvé (03) */
          etiqCraie(c,s,x,y,40,JA,'rgba(0,0,0,0)'); }
        if(enTour){
          if(T>=kt(7)){ c.fillStyle=OK; c.beginPath(); c.arc(ptsL[0][0],ptsL[0][1],14,0,7); c.fill(); etiqCraie(c,'départ',ptsL[0][0]-84,ptsL[0][1]-44,38*zz(T,kt(7)),OK); }
          const u=T>=kt(9)?borne01((T-kt(9))/Math.max(.5,kt(22)-kt(9))):0;
          smBPoly(c,ptsL,u,TOUR,10);
          if(T>=kt(9)&&T<kt(16)) etiqCraie(c,'→ un seul sens',LX+5.8*kL,LY+20,40*zz(T,kt(9)),TOUR);
          for(let i=0;i<6;i++) if(T>=kt(16)&&u>=smBPart(ptsL,i)-.001) coche(c,cocheL[i][0],cocheL[i][1],1);
          if(T>=kt(24)) etiqCraie(c,'au départ : j’additionne !',528,640,48*zz(T,kt(24)),OK);
          return; }
        if(enSans){
          if(T>=kn(2)) smBPoly(c,[ptsL[2],ptsL[3]],ap(T,kn(2),.4),T>=kn(44)?OK:RO,10,false,T>=kn(44)?null:[14,10]);
          if(T>=kn(13)){ c.save(); c.globalAlpha=ap(T,kn(13),.4); c.strokeStyle=AL_BLANC; c.lineWidth=4; c.setLineDash([12,9]);
            for(const y of [LY-80,LY+6*kL+96]){ c.beginPath(); c.moveTo(LX,y); c.lineTo(LX+8*kL,y); c.stroke(); for(const x of [LX,LX+8*kL]){ c.beginPath(); c.moveTo(x,y-14); c.lineTo(x,y+14); c.stroke(); } }
            c.beginPath(); c.moveTo(LX+3*kL,LY-94); c.lineTo(LX+3*kL,LY-66); c.stroke(); c.restore(); }
          if(T>=kn(18)) etiqCraie(c,'même longueur en haut et en bas',528,LY+6*kL+146,40*zz(T,kn(18)),AL_BLANC);
          rsLigne(c,T,[{s:'8',t:kn(41)},{s:'−',t:kn(42)},{s:'3',t:kn(43)},{s:'=',t:kn(44)},{s:'5 m',t:kn(44),coul:OK}],900,200,58);
          return; }
        /* codage : les deux côtés de 3 m à droite */
        if(T>=kc(3)){ smBCode(c,ptsL[1],ptsL[2],2,JA,ap(T,kc(3),.3)); smBCode(c,ptsL[3],ptsL[4],2,JA,ap(T,kc(3),.3)); }
        if(T>=kc(9)){ c.save(); c.globalAlpha=.9; smBPoly(c,[ptsL[1],ptsL[2]],ap(T,kc(9),.4),TOUR,10,false); smBPoly(c,[ptsL[3],ptsL[4]],ap(T,kc(9),.4),TOUR,10,false); c.restore(); }
        if(T>=kc(7)) etiqCraie(c,'traits pareils : même longueur',528,606,42*zz(T,kc(7)),JA);
        if(T>=kc(15)) etiqCraie(c,'un seul nombre suffit',528,668,42*zz(T,kc(15)),OK);
        return; }
      if(T>=S.sit-.35){ /* Rayan, ferronnier : une rambarde forgée, la terrasse en L, le chat */
        const ks=i=>K('01-situation',i);
        smBRayan(c,110,690,1.25,T,T>=ks(3)&&T<ks(10)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'ferronnier',560,60,54*zz(T,ks(6)),JA);
        if(T>=ks(10)){ c.save(); c.globalAlpha=ap(T,ks(10),.4); smBRambarde(c,330,640,200,360); c.restore(); etiqCraie(c,'rambarde',485,420,42*zz(T,ks(10)),AL_BLANC); }
        if(T>=ks(17)){ const P=[[730,150],[850,150],[850,300],[1010,300],[1010,420],[730,420]]; smBTerrasse(c,P,ap(T,ks(17),.4)); etiqCraie(c,'terrasse en L',870,480,42*zz(T,ks(17)),AL_BLANC); }
        if(T>=ks(24)){ c.save(); c.globalAlpha=ap(T,ks(24),.4); smBChat(c,520,194,.8,T); c.restore(); }
        if(T>=ks(26)) etiqCraie(c,'il adore les rambardes !',660,600,48*zz(T,ks(26)),OK);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
