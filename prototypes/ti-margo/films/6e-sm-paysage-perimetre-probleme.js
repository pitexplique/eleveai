/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 10 : « Problèmes de périmètre » (aire_perimetre_probleme), ceinture verte, 24/12/2026.
   Voix : manim/voix/6e-perimetre-probleme.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Marius, maraîcher : les lapins grignotent ses salades ; un grillage tout autour du potager.
   P = 2 × (L + l) : le rectangle de salades 4 × 2,5 → 2 × 6,5 = 13 m ; la vraie question (rouleaux, euros) ; les 3 étapes.
   Q1 → A (2 × 23,5 = 47 m) ; piège : 47 ÷ 10 = 4,7 → 5 rouleaux (4 rouleaux : il manque 7 m) ;
   Q2 → C (62 ÷ 25 = 2,48 → 3 rouleaux) ; défi : (47 − 1,5) × 2,40 = 109,20 €.
   ⛔ Longueurs JUSTES (alVerifier) : 90 px/m (rectangle de salades), 24 px/m (potager de Q1), 10 px/m (piège), 5,5 px/m (verger), 26 px/m (défi).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Marius, maraîcher : chemise à carreaux verte, salopette bleue, casquette, une cagette de salades */
function smBMarius(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#868e96',coiffure:'court',haut:'#2f9e44',bas:'#1c7ed6',tablier:'#1c7ed6',chaussures:'#5c3d1e',bras,T,
  tete:c=>{ c.fillStyle='#e8590c'; c.beginPath(); c.arc(0,-318,30,Math.PI,0); c.fill(); c.fillRect(-4,-322,46,8); },
  outil:(c,x,y)=>{ c.fillStyle='#d9a066'; c.strokeStyle='#7c4a03'; c.lineWidth=3; c.beginPath(); c.roundRect(x-30,y+4,60,30,4); c.fill(); c.stroke();
    c.fillStyle='#69db7c'; for(const dx of [-16,0,16]){ c.beginPath(); c.arc(x+dx,y+2,11,0,7); c.fill(); } }}); }
/* Un lapin assis de profil, pattes sur yBas, tête du côté dir (1 = droite) */
function smBLapin(c,x,yBas,s=1,dir=1,T=0){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineJoin='round';
  const G='#ced4da', B='#495057', o=Math.sin(T*3)*.06;
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=3;
  c.beginPath(); c.ellipse(-6,-34,40,32,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-46,-38,11,0,7); c.fill(); c.stroke();
  c.fillStyle=G; c.beginPath(); c.ellipse(-14,-4,20,7,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(24,-6,9,7,0,0,7); c.fill(); c.stroke();
  for(const [ex,a] of [[24,-.25+o],[36,.05-o]]){ c.save(); c.translate(ex,-82); c.rotate(a); c.fillStyle=G; c.beginPath(); c.ellipse(0,-30,9,32,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-30,4.5,24,0,0,7); c.fill(); c.restore(); }
  c.fillStyle=G; c.beginPath(); c.arc(32,-70,22,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(40,-74,3.5,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.arc(53,-66,3.5,0,7); c.fill();
  c.restore(); }
/* Une salade vue de face : centre (x, y), rayon r */
function smBSalade(c,x,y,r=26){ c.save(); c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=3;
  for(const [dx,dy,k] of [[-.55,.2,.7],[.55,.2,.7],[0,-.1,.85]]){ c.beginPath(); c.arc(x+dx*r,y+dy*r,r*k,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#b2f2bb'; c.beginPath(); c.arc(x,y+r*.1,r*.4,0,7); c.fill(); c.restore(); }
/* Un rouleau de grillage (de côté) : centre (x, y), hauteur h */
function smBRouleau(c,x,y,h=70){ const w=h*.75; c.save(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,4); c.fill(); c.stroke();
  c.strokeStyle='rgba(73,80,87,.7)'; c.lineWidth=2; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.clip();
  for(let k=-h;k<w+h;k+=12){ c.beginPath(); c.moveTo(x-w/2+k,y-h/2); c.lineTo(x-w/2+k-h,y+h/2); c.moveTo(x-w/2+k-h,y-h/2); c.lineTo(x-w/2+k,y+h/2); c.stroke(); }
  c.restore(); c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(x+w/2,y,8,h/2,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une bande de grillage (vue de face) de x0 à x1, centrée sur y, hauteur h ; coul = couleur des poteaux */
function smBGrille(c,x0,x1,y,h=30,coul='#ced4da'){ if(x1<=x0) return; c.save(); c.beginPath(); c.rect(x0,y-h/2,x1-x0,h); c.clip();
  c.strokeStyle='rgba(206,212,218,.85)'; c.lineWidth=2; for(let k=-h;k<x1-x0+h;k+=12){ c.beginPath(); c.moveTo(x0+k,y-h/2); c.lineTo(x0+k-h,y+h/2); c.moveTo(x0+k-h,y-h/2); c.lineTo(x0+k,y+h/2); c.stroke(); } c.restore();
  c.save(); c.strokeStyle=coul; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x1,y-h/2); c.moveTo(x0,y+h/2); c.lineTo(x1,y+h/2); c.stroke(); c.restore(); }
/* Une ligne brisée (le tour) tracée de u = 0 à 1 ; ferme = revient au départ */
function smBPoly(c,pts,u=1,coul=TOUR,lw=12,ferme=true,tirets=null){ if(u<=0) return; u=Math.min(1,u); const P=ferme?[...pts,pts[0]]:pts;
  let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash(tirets); c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<P.length&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.restore(); }
/* Un potager vu de dessus : terre, rangs de salades ; coin (x, y), largeur w, hauteur h ;
   les salades restent dans une marge intérieure m (≥ 10 px du trait du cadre ou du grillage) */
function smBPotager(c,x,y,w,h,r=16,m=18){ c.save(); c.fillStyle='#8a5a2b'; c.fillRect(x,y,w,h); c.fillStyle='rgba(0,0,0,.12)';
  const xi=x+m, yi=y+m, wi=w-2*m, hi=h-2*m;
  const nl=Math.max(1,Math.floor(hi/(3*r))); for(let i=0;i<nl;i++){ const yy=yi+hi*(i+.5)/nl; c.fillRect(xi,yy-r-2,wi,4); const nc=Math.max(1,Math.floor(wi/(2.7*r))); for(let j=0;j<nc;j++) smBSalade(c,xi+wi*(j+.5)/nc,yy,r); }
  c.restore(); }
/* Un petit arbre fruitier : pied (x, yBas), hauteur h */
function smBArbre(c,x,yBas,h=90){ c.save(); c.fillStyle='#8a5a2b'; c.fillRect(x-6,yBas-h*.45,12,h*.45); c.fillStyle='#40c057'; c.beginPath(); c.arc(x,yBas-h*.65,h*.35,0,7); c.fill();
  c.fillStyle='#fa5252'; for(const [dx,dy] of [[-.15,-.7],[.18,-.6],[0,-.82],[-.05,-.52]]){ c.beginPath(); c.arc(x+dx*h,yBas+dy*h,h*.05,0,7); c.fill(); } c.restore(); }
/* Une pièce d'un euro : centre (x, y), rayon r */
function smBEuro(c,x,y,r=30){ c.save(); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#e67700'; c.font=`900 ${r*1.1}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('€',x,y+2); c.restore(); }

FILMS['perimetre-probleme']=function(outils){
  const DUR={'00-garde':11.71,'01-situation':12.26,'02-formule':17.61,'03-vraie-question':10.735,'04-etapes':8.3,'05-question':19.62,'05b-reponse':18.745,
    '06-piege':21.275,'07-question':21.995,'07b-reponse':18.05,'08-defi':19.53,'08b-correction':17.475,'09-finale':13.37,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const kH=90, kQ=24, kP=10, kV=5.5, kD=26;
  alVerifier(kH,[[360,4,'herbes 4 m'],[225,2.5,'herbes 2,5 m']],'marius herbes');
  alVerifier(kQ,[[336,14,'potager 14 m'],[228,9.5,'potager 9,5 m']],'marius Q1');
  alVerifier(kP,[[470,47,'tour 47 m'],[100,10,'rouleau 10 m'],[70,7,'manque 7 m']],'marius piège');
  alVerifier(kV,[[341,62,'verger 62 m'],[137.5,25,'rouleau 25 m'],[66,12,'manque 12 m']],'marius Q2');
  alVerifier(kD,[[364,14,'défi 14 m'],[247,9.5,'défi 9,5 m'],[39,1.5,'portail 1,5 m']],'marius défi');

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Problèmes de périmètre', ceinture:3,
    mini:'Le grillage du potager :<br>combien de rouleaux ?', tMini:S=>S.pi+15.8,
    questions:[
      { choix:['47'+N+'m','133'+N+'m²','23,5'+N+'m'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Le potager mesure'),d('14 m sur 9,5 m.'),d('Quel est son périmètre ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('14 + 9,5 = 23,5 ;',r(2),r(3),r(4),r(5),r(5),r(5)),ph('23,5 × 2 = 47 m.',r(6),r(6),r(7),r(8),r(8),r(9))]; } },
      { choix:['2 rouleaux','2,48 rouleaux','3 rouleaux'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Marius protège aussi'),d('son verger : 62 m de tour.'),d('Cette fois,'),d('les rouleaux font 25 m.'),d('Combien de'),d('rouleaux faut-il ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('62 ÷ 25 = 2,48 :',r(2),r(3),r(5),r(5),r(6),r(6)),ph('il faut 3 rouleaux.',r(16),r(17),r(22),r(23))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6) : les cartes de la garde et de « Ce que tu as appris » décalées à droite (comme longueur-unites), la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':''; /* 24/12 (mère 7) : carte de la garde à 13 px de la fenêtre */
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(8),'le périmètre'],[kf(13),'le périmètre : une étape']],T,528,190,56,TOUR);
        alProg(c,[[kf(15),'je réponds'],[kf(19),'je réponds à la vraie question']],T,528,300,52,JA);
        alProg(c,[[kf(23),'des rouleaux'],[kf(29),'des rouleaux : j’arrondis au-dessus']],T,528,410,52,OK);
        for(let k=0;k<5;k++) if(T>=(k<4?kf(23):kf(29))){ c.save(); c.globalAlpha=k<4?ap(T,kf(23),.4):ap(T,kf(29),.4); smBRouleau(c,360+k*84,560,78); c.restore(); }
        if(T>=kf(29)) etiqCraie(c,'+ 1',696,488,44*zz(T,kf(29)),OK,'rgba(0,0,0,0)'); /* 24/12 (mère 6) : sans fond, il ne masque plus le haut du 5e rouleau */
        return; }
      if(T>=S.co){ /* correction : 47 − 1,5 = 45,5 m ; 45,5 × 2,40 = 109,20 € */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        /* 24/12 (mère 6) : étiquettes calées à droite sur x = 380, calculs calés à gauche sur x = 410 */
        const cd=t=>{ c.font='800 46px "Segoe UI"'; return 380-(c.measureText(t).width+24)/2; };
        if(T>=kc(1)) etiqCraie(c,'le grillage',cd('le grillage'),230,46*zz(T,kc(1)),TOUR);
        rsLigne(c,T,[{s:'47',t:kc(3)},{s:'−',t:kc(4)},{s:'1,5',t:kc(5)},{s:'=',t:kc(6)},{s:'45,5 m',t:kc(6),coul:JA}],410,230,62,AL_BLANC,{align:'left'});
        if(T>=kc(9)) etiqCraie(c,'le prix',cd('le prix'),360,46*zz(T,kc(9)),'#ffd43b');
        rsLigne(c,T,[{s:'45,5',t:kc(10)},{s:'×',t:kc(11)},{s:'2,40',t:kc(12)},{s:'=',t:kc(13)},{s:'109,20 €',t:kc(13),coul:OK}],410,360,62,AL_BLANC,{align:'left'});
        if(T>=kc(15)){ const u=borne01((T-kc(15))/2.2); etiqCraie(c,'les lapins vont brouter ailleurs !',528,462,46*zz(T,kc(15)),AL_BLANC);
          c.save(); c.globalAlpha=ap(T,kc(15),.4); c.fillStyle='#5c940d'; c.fillRect(-40,640,1180,14); c.restore(); /* un sol sous les lapins */
          for(const [x0,d] of [[700,0],[860,.4]]){ const v=borne01(u*1.3-d*.5), x=x0+v*140, hop=Math.abs(Math.sin(v*Math.PI*3))*26; c.save(); c.globalAlpha=1-borne01((v-.6)/.35); smBLapin(c,x,640-hop,.7,1,T+d); c.restore(); } } /* ils s'effacent avant le bord */
        return; }
      if(T>=S.de){ /* le défi : potager de 47 m, un portail de 1,5 m ; 2,40 € le mètre */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), x0=330, y0=165, w=14*kD, h=9.5*kD, xm=x0+w/2, g=1.5*kD;
        c.fillStyle='#5c940d'; c.fillRect(-40,540,1180,18); smBMarius(c,150,540,.95,T,T>=kd(10)&&T<kd(19)?'montre':'bas');
        if(T>=kd(4)){ c.save(); c.globalAlpha=ap(T,kd(4),.5); smBPotager(c,x0,y0,w,h,15);
          smBPoly(c,[[xm-g/2,y0+h],[x0,y0+h],[x0,y0],[x0+w,y0],[x0+w,y0+h],[xm+g/2,y0+h]],1,'#ced4da',8,false); c.restore(); }
        if(T>=kd(13)){ c.save(); c.strokeStyle='#d9a066'; c.lineWidth=8; c.lineCap='round'; const a=ap(T,kd(13),.6)*.9; c.beginPath(); c.moveTo(xm-g/2,y0+h); c.lineTo(xm-g/2+Math.cos(a)*g,y0+h+Math.sin(a)*g); c.stroke(); c.restore();
          etiqCraie(c,'portail : 1,5 m',xm,y0+h+80,40*zz(T,kd(15)),RO); }
        if(T>=kd(4)) smBLapin(c,800,540,.65,-1,T);
        if(T>=kd(8)) etiqCraie(c,'tour : 47 m',915,230,46*zz(T,kd(8)),TOUR);
        if(T>=kd(27)) etiqCraie(c,'2,40 € le mètre',915,330,46*zz(T,kd(27)),JA);
        if(T>=kd(31)) etiqCraie(c,'prix : ? €',940,430,48*zz(T,kd(31)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : le verger, 62 m de tour ; rouleaux de 25 m */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), x0=70, y=220, L=62*kV, R=25*kV;
        c.fillStyle='#5c940d'; c.fillRect(x0,y-50,L,8); for(let k=0;k<4;k++) smBArbre(c,x0+40+k*90,y-46,80);
        smBGrille(c,x0,x0+L,y,30);
        if(T>=kq(6)) etiqCraie(c,'62 m de tour',x0+L/2,y+46,36*zz(T,kq(6)),TOUR);
        const enRep=T>=S.r2;
        if(!enRep){ smBMarius(c,-6,700,.62,T,'bas');
          if(T>=kq(15)){ smBRouleau(c,70,340,60); etiqCraie(c,'un rouleau : 25 m',300,340,38*zz(T,kq(15)),JA); }
          if(T>=kq(17)) etiqCraie(c,'combien de rouleaux ?',280,440,42*zz(T,kq(17)),AL_BLANC);
          return; }
        const nb=T>=kr(22)?3:T>=kr(7)?2:0;
        for(let k=0;k<nb;k++){ c.save(); c.globalAlpha=ap(T,k<2?kr(7):kr(22),.4); c.fillStyle=k<2?'#69db7c':'#40c057'; c.fillRect(x0+k*R+3,y+88,R-6,16); c.restore(); }
        if(T>=kr(13)&&T<kr(22)){ c.save(); c.strokeStyle=RO; c.lineWidth=5; c.setLineDash([10,8]); c.strokeRect(x0+2*R,y+84,L-2*R,24); c.restore(); }
        if(T>=kr(14)) etiqCraie(c,'12 m',x0+2*R+(L-2*R)/2,y+138,36*zz(T,kr(14)),RO,'rgba(0,0,0,0)');
        rsLigne(c,T,[{s:'62',t:kr(2)},{s:'÷',t:kr(3)},{s:'25',t:kr(5)},{s:'=',t:kr(6)},{s:'2,48',t:kr(6),coul:JA}],256,422,44);
        rsLigne(c,T,[{s:'2 × 25 = 50 m',t:kr(10)},{s:': il manque 12 m',t:kr(14),coul:RO}],256,484,34);
        rsLigne(c,T,[{s:'3 rouleaux',t:kr(22),coul:OK},{s:N+'✓',t:kr(23),coul:OK}],256,550,50);
        rsLigne(c,T,[{s:'A :',t:kr(24),coul:RO},{s:'en dessous ✗',t:kr(27),coul:RO}],256,622,38);
        rsLigne(c,T,[{s:'B :',t:kr(29),coul:RO},{s:'ne s’achète pas ✗',t:kr(31),coul:RO}],256,680,38);
        return; }
      if(T>=S.pi){ /* le piège : 47 ÷ 10 = 4,7 ; 4 rouleaux, il manque 7 m ; 5 rouleaux */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), x0=90, y=230, L=47*kP, R=10*kP;
        smBGrille(c,x0,x0+L,y,30); etiqCraie(c,'47 m',x0+L/2,y-46,46,TOUR,'rgba(0,0,0,0)');
        if(T>=kp(8)){ smBRouleau(c,690,230,70); etiqCraie(c,'10 m',800,230,46*zz(T,kp(10)),JA,'rgba(0,0,0,0)'); }
        rsLigne(c,T,[{s:'47',t:kp(12)},{s:'÷',t:kp(13)},{s:'10',t:kp(15)},{s:'=',t:kp(16)},{s:'4,7',t:kp(16),coul:JA}],860,330,56);
        if(T>=kp(21)){ const w=rsLigne(c,T,[{s:'pas'+N,t:kp(20)},{s:'4,7 rouleaux',t:kp(21),coul:RO}],860,420,48); ecrire(c,'✗',860+w/2+36,420,56,RO); }
        const nb=T>=kp(36)?5:T>=kp(25)?4:0;
        for(let k=0;k<nb;k++){ c.save(); c.globalAlpha=ap(T,k<4?kp(25):kp(36),.4); c.fillStyle=k<4?'#69db7c':'#40c057'; c.fillRect(x0+k*R+3,y+60,R-6,18); c.restore(); }
        if(T>=kp(28)&&T<kp(36)){ c.save(); c.strokeStyle=RO; c.lineWidth=5; c.setLineDash([10,8]); c.strokeRect(x0+4*R,y+56,L-4*R,26); c.restore(); }
        if(T>=kp(25)&&T<kp(36)) etiqCraie(c,'4 rouleaux = 40 m',260,y+130,40*zz(T,kp(25)),AL_BLANC); /* 24/12 (mère 6) : la voix dit « 4 rouleaux » */
        if(T>=kp(29)&&T<kp(36)) etiqCraie(c,'il manque 7 m',260,y+195,40*zz(T,kp(29)),RO);
        if(T>=kp(32)&&T<kp(36)+.4){ const v=borne01((T-kp(32))/1.4); c.save(); c.globalAlpha=Math.min(borne01((T-kp(32))/.3),1-borne01((T-kp(36))/.4)); /* 24/12 (mère 7) : il apparaît en fondu de 0,3 s */ smBLapin(c,x0+4*R+30+v*16,y+210-Math.abs(Math.sin(v*Math.PI*2))*8,.7,-1,T); c.restore(); } /* 24/12 (mère 6) : il s'efface en 0,4 s quand le trou se ferme */ /* oreilles à ≥ 10 px sous le pointillé du trou (24/12, mère 7 : sauts de 8 px, ≈ 14 px au plus haut) */
        if(T>=kp(36)) etiqCraie(c,'5 rouleaux ✓',860,520,54*zz(T,kp(36)),OK);
        if(T>=kp(38)) etiqCraie(c,'j’arrondis au-dessus',840,610,48*zz(T,kp(38)),OK);
        return; }
      if(T>=S.q1){ /* question 1 : le potager 14 m × 9,5 m ; réponse : 2 × (14 + 9,5) = 47 m */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), x0=150, y0=130, w=14*kQ, h=9.5*kQ;
        smBPotager(c,x0,y0,w,h,14);
        if(T>=kq(4)) etiqCraie(c,'14 m',x0+w/2,y0-34,42*zz(T,kq(4)),JA,'rgba(0,0,0,0)');
        if(T>=kq(7)) etiqCraie(c,'9,5 m',x0-80,y0+h/2,42*zz(T,kq(7)),JA,'rgba(0,0,0,0)');
        if(T<S.r1){ smBMarius(c,-6,700,.62,T,'bas');
          if(T>=kq(12)) etiqCraie(c,'le grillage : ? m',290,430,44*zz(T,kq(12)),AL_BLANC);
          return; }
        const P=[[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]];
        smBPoly(c,[P[0],P[1],P[2]],ap(T,kr(2),1),TOUR,10,false); if(T>=kr(6)) smBPoly(c,[P[2],P[3],P[0]],ap(T,kr(6),1),TOUR,10,false);
        rsLigne(c,T,[{s:'14',t:kr(2)},{s:'+',t:kr(3)},{s:'9,5',t:kr(4)},{s:'=',t:kr(5)},{s:'23,5',t:kr(5)}],256,440,46);
        rsLigne(c,T,[{s:'23,5',t:kr(6)},{s:'×',t:kr(6)},{s:'2',t:kr(7)},{s:'=',t:kr(8)},{s:'47 m',t:kr(8),coul:OK}],256,510,46);
        rsLigne(c,T,[{s:'C :',t:kr(10),coul:RO},{s:'sans le × 2 ✗',t:kr(13),coul:RO}],256,590,38);
        rsLigne(c,T,[{s:'B :',t:kr(14),coul:RO},{s:'14 × 9,5 : l’aire ✗',t:kr(20),coul:RO}],256,650,38);
        return; }
      if(T>=S.e3){ /* les étapes : 1 le tour, 2 les rouleaux, 3 le prix */
        const kt=i=>K('04-etapes',i);
        if(T>=kt(3)) etiqCraie(c,'les étapes',528,70,54*zz(T,kt(3)),AL_BLANC);
        if(T>=kt(4)){ smBPoly(c,[[170,170],[290,170],[290,250],[170,250]],ap(T,kt(4),.6),TOUR,8); c.save(); c.globalAlpha=ap(T,kt(4),.3); ecrire(c,'1.',340,210,54,TOUR); c.restore(); rsLigne(c,T,[{s:'le tour',t:kt(6)}],420,210,52,AL_BLANC,{align:'left'}); }
        if(T>=kt(7)){ smBRouleau(c,230,350,80); c.save(); c.globalAlpha=ap(T,kt(7),.3); ecrire(c,'2.',340,350,54,JA); c.restore(); rsLigne(c,T,[{s:'le nombre de rouleaux',t:kt(9)}],420,350,52,AL_BLANC,{align:'left'}); }
        if(T>=kt(12)){ smBEuro(c,230,490,40); c.save(); c.globalAlpha=ap(T,kt(12),.3); ecrire(c,'3.',340,490,54,OK); c.restore(); rsLigne(c,T,[{s:'le prix',t:kt(14)}],420,490,52,AL_BLANC,{align:'left'}); }
        return; }
      if(T>=S.e2){ /* la vraie question : combien de rouleaux, combien d'euros ; le périmètre n'est qu'une étape */
        const kv=i=>K('03-vraie-question',i);
        smBMarius(c,105,690,1.1,T,T>=kv(7)&&T<kv(18)?'montre':'bas');
        if(T>=kv(6)){ const a=T>=kv(9)?.45:1; c.save(); c.globalAlpha=a; etiqCraie(c,'le périmètre ?',700,110,50*zz(T,kv(6)),TOUR); c.restore(); }
        if(T>=kv(11)){ smBRouleau(c,440,240,80); etiqCraie(c,'combien de rouleaux ?',790,240,48*zz(T,kv(9)),JA); }
        if(T>=kv(14)){ smBEuro(c,440,380,38); etiqCraie(c,'combien d’euros ?',760,380,48*zz(T,kv(14)),JA); }
        if(T>=kv(18)) etiqCraie(c,'le périmètre : une étape',700,540,52*zz(T,kv(18)),OK);
        return; }
      if(T>=S.e1){ /* la formule P = 2 × (L + l) ; le rectangle de salades 4 m sur 2,5 m : 2 × 6,5 = 13 m */
        const kf=i=>K('02-formule',i), x0=90, y0=250, w=4*kH, h=2.5*kH;
        rsLigne(c,T,[{s:'P',t:kf(3)},{s:'=',t:kf(4)},{s:'2 ×',t:kf(5)},{s:'(L',t:kf(7)},{s:'+',t:kf(8)},{s:'l)',t:kf(9)}],528,90,64,JA);
        if(T>=kf(10)&&T<kf(13)) etiqCraie(c,'d’abord : (L + l)',528,180,48*zz(T,kf(10)),OK);
        if(T>=kf(13)){ c.save(); c.globalAlpha=ap(T,kf(13),.5); smBPotager(c,x0,y0,w,h,16); c.fillStyle='rgba(105,219,124,.25)'; c.fillRect(x0,y0,w,h); c.restore(); }
        if(T>=kf(18)) etiqCraie(c,'4 m',x0+w/2,y0-36,44*zz(T,kf(18)),JA,'rgba(0,0,0,0)');
        if(T>=kf(21)) etiqCraie(c,'2,5 m',x0+w+88,y0+h/2,44*zz(T,kf(21)),JA,'rgba(0,0,0,0)');
        const P=[[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]];
        if(T>=kf(22)) smBPoly(c,[P[0],P[1],P[2]],ap(T,kf(22),1.2),TOUR,10,false);
        if(T>=kf(26)) smBPoly(c,[P[2],P[3],P[0]],ap(T,kf(26),1.2),TOUR,10,false);
        rsLigne(c,T,[{s:'4',t:kf(22)},{s:'+',t:kf(23)},{s:'2,5',t:kf(24)},{s:'=',t:kf(25)},{s:'6,5',t:kf(25),coul:JA}],850,300,58);
        rsLigne(c,T,[{s:'6,5',t:kf(26)},{s:'×',t:kf(26)},{s:'2',t:kf(27)},{s:'=',t:kf(28)},{s:'13 m',t:kf(28),coul:OK}],850,420,58);
        return; }
      if(T>=S.sit-.35){ /* Marius, maraîcher : les salades, le lapin qui grignote, le grillage */
        const ks=i=>K('01-situation',i);
        smBMarius(c,110,690,1.25,T,T>=ks(3)&&T<ks(10)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'maraîcher',560,60,54*zz(T,ks(6)),JA);
        if(T>=ks(10)){ c.save(); c.globalAlpha=ap(T,ks(10),.4); c.fillStyle='#8a5a2b'; c.fillRect(330,560,700,60); for(let k=0;k<7;k++) smBSalade(c,380+k*100,548,28); /* une salade entre deux poteaux */ c.restore(); }
        if(T>=ks(13)){ const v=T>=ks(17)?borne01((T-ks(17))/Math.max(.6,ks(20)-ks(17)-.1)):0, x=640+v*640, hop=Math.sin(v*Math.PI)*70; smBLapin(c,x,560-hop,1,v>0?1:-1,T); }
        if(T>=ks(14)&&T<ks(20)) etiqCraie(c,'miam !',640,360,48*zz(T,ks(14)),'#ff8787');
        if(T>=ks(20)){ c.save(); c.globalAlpha=ap(T,ks(20),.5); smBGrille(c,330,1030,500,120); c.fillStyle='#ced4da'; for(let x=330;x<=1030;x+=100) c.fillRect(x-4,425,8,135); c.restore();
          for(let k=0;k<7;k++) smBSalade(c,380+k*100,548,28); } /* le grillage descend jusqu'à la terre, DERRIÈRE les salades (redessinées devant) */
        if(T>=ks(21)) etiqCraie(c,'un grillage tout autour',690,300,50*zz(T,ks(21)),AL_BLANC);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
