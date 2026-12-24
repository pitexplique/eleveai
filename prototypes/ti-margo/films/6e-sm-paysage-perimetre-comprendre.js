/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 07 : « Comprendre le périmètre » (aire_perimetre_comprendre), ceinture verte, 24/12/2026.
   Voix : manim/voix/6e-perimetre-comprendre.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Ophélie, éleveuse de chèvres : la clôture = le tour du pré (30 + 20 + 30 + 20 = 100 m), le périmètre se dit en m (le m² : l'herbe),
   l'escalier qu'on pousse vers l'extérieur garde le tour du grand rectangle.
   Q1 → C (24 m) ; piège : un coin découpé, l'aire diminue, le tour reste ; Q2 → A (6 + 4 + 6 + 4 = 20 m) ;
   défi : rectangle 5 × 3, encoche de 1 m : 16 − 1 + 3 = 18 m.
   ⛔ Figures JUSTES (alVerifier) : 16 px/m (pré 30 × 20), 50 px/m (Q2, 6 × 4), 100 px/m (défi 5 × 3), 70 px/m (correction).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Une chèvre blanche vue de profil, pieds sur yBas, tête du côté dir (1 = droite) ; T fait brouter (la tête descend un peu) */
function smBChevre(c,x,yBas,s=1,dir=1,T=0,broute=false){ c.save(); c.translate(x,yBas-38*s); c.scale(dir*s,s); c.lineJoin='round';
  const b=broute?Math.max(0,Math.sin(T*2.2))*14:0;
  c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round';
  for(const px of [-26,-12,14,28]){ c.beginPath(); c.moveTo(px,8); c.lineTo(px,38); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,44,22,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-42,-6); c.lineTo(-54,-20); c.stroke();
  c.save(); c.translate(0,b); c.beginPath(); c.ellipse(46,-20,18,13,-.4,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=5; for(const dx of [0,8]){ c.beginPath(); c.arc(40+dx,-38,10,Math.PI*1.1,Math.PI*1.8); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(50,-23,3.5,0,7); c.fill();
  c.fillStyle='#dee2e6'; c.beginPath(); c.moveTo(50,-9); c.lineTo(58,-9); c.lineTo(54,4); c.fill(); c.restore();
  c.restore(); }
/* Ophélie, éleveuse de chèvres : chapeau de paille, salopette en jean, seau de grain à la main */
function smBOphelie(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#8a5a2b',coiffure:'long',haut:'#e8590c',bas:'#364fc7',tablier:'#4263eb',chaussures:'#5c3d1e',bras,T,
  tete:c=>{ c.fillStyle='#f4d58d'; c.strokeStyle='#a17a2c'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-314,62,13,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-32,-350,64,38,[16,16,4,4]); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-32,-324,64,8); },
  outil:(c,x,y)=>{ c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(x,y+14,16,Math.PI,0); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(x-20,y+16); c.lineTo(x+20,y+16); c.lineTo(x+15,y+52); c.lineTo(x-15,y+52); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f4d58d'; c.beginPath(); c.ellipse(x,y+18,17,5,0,0,7); c.fill(); }}); }
/* Une ligne brisée (le tour) tracée de u = 0 à 1 ; ferme = revient au départ */
function smBPoly(c,pts,u=1,coul=TOUR,lw=12,ferme=true,tirets=null){ if(u<=0) return; u=Math.min(1,u); const P=ferme?[...pts,pts[0]]:pts;
  let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash(tirets); c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<P.length&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.restore(); }
/* L'herbe : un polygone vert (avec quelques touffes) */
function smBHerbe(c,pts,alpha=1,coul='#2b8a3e'){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.fillStyle=coul; c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill();
  c.clip(); c.strokeStyle='rgba(140,233,154,.55)'; c.lineWidth=3; const xs=pts.map(p=>p[0]), ys=pts.map(p=>p[1]);
  for(let x=Math.min(...xs)+18;x<Math.max(...xs);x+=46) for(let y=Math.min(...ys)+22;y<Math.max(...ys);y+=40){ const dx=((x*7+y*3)%17)-8; c.beginPath(); c.moveTo(x+dx-6,y+8); c.lineTo(x+dx,y-4); c.lineTo(x+dx+6,y+8); c.stroke(); }
  c.restore(); }
/* Des piquets de clôture (bois) aux sommets d'un tour */
function smBPiquets(c,pts,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f12'; c.lineWidth=2;
  for(const [x,y] of pts){ c.beginPath(); c.roundRect(x-7,y-7,14,14,3); c.fill(); c.stroke(); } c.restore(); }
/* Un rectangle (x0, y0, x1, y1) dont le coin haut-droit est un ESCALIER de n marches de côté s ; u = 0 → 1 : les morceaux de l'escalier
   sont poussés vers l'extérieur (les traits horizontaux montent au bord du haut, les verticaux vont au bord de droite).
   Renvoie les points du contour non poussé (pour l'herbe). */
function smBEscalier(c,x0,y0,x1,y1,s,n,u=0,{coul=TOUR,lw=12,coulPousse=AL_TOTAL,trace=true}={}){
  const pts=[[x0,y0],[x1-n*s,y0]]; for(let i=1;i<=n;i++){ pts.push([x1-(n-i+1)*s,y0+i*s]); pts.push([x1-(n-i)*s,y0+i*s]); } pts.push([x1,y1]); pts.push([x0,y1]);
  if(!trace) return pts;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x1-n*s,y0); c.lineTo(x0,y0); c.lineTo(x0,y1); c.lineTo(x1,y1); c.lineTo(x1,y0+n*s); c.stroke();
  const co=u>0&&u<1?coulPousse:coul; c.strokeStyle=co;
  /* 24/12 : en deux temps (les traits horizontaux montent, puis les verticaux glissent à droite), raccourcis pendant le trajet : aucun morceau n'en croise un autre */
  const ls=v=>v*v*(3-2*v), uH=ls(borne01(u*2)), uV=ls(borne01(u*2-1)), gH=18*Math.sin(Math.PI*uH), gV=18*Math.sin(Math.PI*uV);
  for(let i=1;i<=n;i++){ const xv=x1-(n-i+1)*s, xv2=xv+(x1-xv)*uV, yh=y0+i*s, yh2=yh+(y0-yh)*uH;
    c.beginPath(); c.moveTo(xv2,y0+(i-1)*s+gV); c.lineTo(xv2,y0+i*s-gV); c.stroke();
    c.beginPath(); c.moveTo(xv+gH,yh2); c.lineTo(xv+s-gH,yh2); c.stroke(); }
  c.restore(); return pts; }
/* Un abreuvoir (bac bleu) : centre bas (x, yBas), largeur w */
function smBAbreuvoir(c,x,yBas,w){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-w*.42); c.lineTo(x+w/2,yBas-w*.42); c.lineTo(x+w*.42,yBas); c.lineTo(x-w*.42,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(x,yBas-w*.42,w*.46,w*.08,0,0,7); c.fill(); }
/* Un cube (le volume) en perspective : coin bas gauche (x, yBas), côté a */
function smBCube(c,x,yBas,a,coul='#74c0fc'){ const d=a*.35; c.lineWidth=4; c.strokeStyle='#1864ab'; c.lineJoin='round';
  c.fillStyle=coul; c.beginPath(); c.rect(x,yBas-a,a,a); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(x,yBas-a); c.lineTo(x+d,yBas-a-d); c.lineTo(x+a+d,yBas-a-d); c.lineTo(x+a,yBas-a); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(x+a,yBas-a); c.lineTo(x+a+d,yBas-a-d); c.lineTo(x+a+d,yBas-d); c.lineTo(x+a,yBas); c.closePath(); c.fill(); c.stroke(); }

FILMS['perimetre-comprendre']=function(outils){
  const DUR={'00-garde':10.08,'01-situation':10.49,'02-tour':13.655,'03-unite':11.605,'04-escalier':14.235,'05-question':15.305,'05b-reponse':12.32,
    '06-piege':12.265,'07-question':21.3,'07b-reponse':14.53,'08-defi':16.54,'08b-correction':18.2,'09-finale':16.295,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const k1=18, k2=50, k3=100, k4=70;
  alVerifier(k1,[[540,30,'pré 30 m'],[360,20,'pré 20 m']],'ophélie tour'); alVerifier(k2,[[300,6,'Q2 6 m'],[200,4,'Q2 4 m'],[50,1,'Q2 marche 1 m']],'ophélie Q2');
  alVerifier(k3,[[500,5,'défi 5 m'],[300,3,'défi 3 m'],[100,1,'encoche 1 m']],'ophélie défi'); alVerifier(k4,[[350,5,'corr 5 m'],[210,3,'corr 3 m'],[70,1,'corr 1 m']],'ophélie correction');
  const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
  /* l'encoche carrée au milieu du grand côté du haut : de a à a + e, profondeur e */
  const encoche=(x0,y0,x1,y1,a,e)=>[[x0,y0],[a,y0],[a,y0+e],[a+e,y0+e],[a+e,y0],[x1,y0],[x1,y1],[x0,y1]];

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:38px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Le périmètre, c’est le tour', ceinture:3,
    mini:'Le tour d’un pré :<br>en m ou en m² ?', tMini:S=>S.e1+3,
    questions:[
      { choix:['24'+N+'m²','24'+N+'m³','24'+N+'m'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Quelle écriture peut être'),d('le périmètre d’un pré ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Un périmètre est',r(2),r(3),r(4)),ph('une longueur : 24 m.',r(5),r(6),r(6),r(7),r(8))]; } },
      { choix:['20'+N+'m','moins de 20'+N+'m','plus de 20'+N+'m'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Un enclos en escalier'),d('tient pile dans un rectangle'),d('de 6 m sur 4.'),d('Ses marches rentrent'),d('vers l’intérieur.'),d('Quel est son périmètre ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('Je pousse les marches :',r(2),r(3),r(4),r(5),r(5)),ph('6 + 4 + 6 + 4 = 20 m.',r(12),r(13),r(14),r(15),r(16),r(17),r(18),r(19),r(19),r(20))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6) : les cartes de la garde et de « Ce que tu as appris » décalées à droite (comme longueur-unites), la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':''; /* 24/12 (mère 7) : carte de la garde à 13 px de la fenêtre */
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(6),'✓ le périmètre'],[kf(11),'✓ le périmètre : la longueur du tour']],T,528,190,48,TOUR);
        alProg(c,[[kf(15),'✓ en m'],[kf(18),'✓ en m ou en cm']],T,528,290,52,JA);
        alProg(c,[[kf(22),'✗ jamais en m²']],T,528,390,52,RO);
        alProg(c,[[kf(26),'✓ je découpe :'],[kf(33),'✓ je découpe : pareil'],[kf(36),'✓ je découpe : pareil, ou plus grand !']],T,528,490,48,OK);
        if(T>=kf(26)){ const u=ap(T,kf(26),.5); c.save(); c.globalAlpha=u; smBHerbe(c,smBEscalier(c,360,560,700,680,40,2,0,{trace:false})); smBEscalier(c,360,560,700,680,40,2,0,{lw:9}); c.restore(); }
        return; }
      if(T>=S.co){ /* correction : 5 + 3 + 5 + 3 = 16 m ; − 1 m ; + 3 m ; 16 − 1 + 3 = 18 m */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), x0=353, y0=185, x1=x0+5*k4, y1=y0+3*k4, a=x0+2*k4, e=k4;
        const pts=encoche(x0,y0,x1,y1,a,e); smBHerbe(c,pts,.9); smBPoly(c,pts,1,TOUR,10);
        if(T>=kc(13)){ smBPoly(c,[[a,y0],[a+e,y0]],ap(T,kc(13),.4),RO,8,false,[10,9]); etiqCraie(c,'− 1 m',a+e/2,y0-40,40*zz(T,kc(13)),RO); }
        if(T>=kc(22)){ smBPoly(c,[[a,y0],[a,y0+e]],1,OK,12,false); smBPoly(c,[[a+e,y0],[a+e,y0+e]],1,OK,12,false); }
        if(T>=kc(25)) smBPoly(c,[[a,y0+e],[a+e,y0+e]],ap(T,kc(25),.3),OK,12,false);
        if(T>=kc(20)) etiqCraie(c,'+ 3 m',a+e/2,y0+e+54,42*zz(T,kc(20)),OK); /* sous l’encoche, dans le pré */
        rsLigne(c,T,[{s:'5',t:kc(2)},{s:'+',t:kc(3)},{s:'3',t:kc(4)},{s:'+',t:kc(5)},{s:'5',t:kc(6)},{s:'+',t:kc(7)},{s:'3',t:kc(8)},{s:'=',t:kc(9)},{s:'16 m',t:kc(9),coul:JA}],528,462,62);
        rsLigne(c,T,[{s:'16',t:kc(26)},{s:'−',t:kc(27)},{s:'1',t:kc(28),coul:RO},{s:'+',t:kc(29)},{s:'3',t:kc(30),coul:OK},{s:'=',t:kc(31)},{s:'18 m',t:kc(31),coul:OK}],528,560,70);
        if(T>=kc(35)) etiqCraie(c,'Ici, le tour grandit !',528,662,54*zz(T,kc(35)),OK);
        return; }
      if(T>=S.de){ /* le défi : l'enclos 5 × 3 et l'encoche de 1 m pour l'abreuvoir */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), x0=280, y0=165, x1=x0+5*k3, y1=y0+3*k3, a=x0+2*k3, e=k3;
        smBOphelie(c,105,600,1,T,T>=kd(12)&&T<kd(27)?'montre':'bas');
        const creuse=T>=kd(15);
        const pts=creuse?encoche(x0,y0,x1,y1,a,e):rect(x0,y0,x1,y1);
        smBHerbe(c,pts,ap(T,kd(4),.5)); smBPoly(c,pts,ap(T,kd(4),.8),TOUR,10);
        if(T>=kd(4)){ smBChevre(c,x0+120,y1-30,1.1,1,T,true); smBChevre(c,x1-120,y1-110,1.1,-1,T+1.3,true); }
        if(T>=kd(8)) rsCote(c,x0,x1,y1+34,'',{u:ap(T,kd(8),.4),coul:JA});
        if(T>=kd(8)) etiqCraie(c,'5 m',(x0+x1)/2,y1+34,44*zz(T,kd(8)),JA); /* fond sombre : la flèche est coupée autour du texte */
        if(T>=kd(11)){ c.save(); c.strokeStyle=JA; c.lineWidth=5; c.beginPath(); c.moveTo(x1+38,y0); c.lineTo(x1+38,y1); c.stroke(); c.restore(); etiqCraie(c,'3 m',x1+86,(y0+y1)/2,44*zz(T,kd(11)),JA,'rgba(0,0,0,0)'); }
        if(creuse&&T>=kd(18)) etiqCraie(c,'1 m',a+e/2,y0-32,40*zz(T,kd(18)),AL_BLANC,'rgba(0,0,0,0)');
        if(T>=kd(26)) smBAbreuvoir(c,a+e/2,y0+e-14,76);
        if(T>=kd(31)) etiqCraie(c,'tour : ? m',970,y0+30,48*zz(T,kd(31)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : l'enclos en escalier dans le rectangle 6 × 4 ; réponse : on pousse les marches */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), x0=40, y0=210, x1=x0+6*k2, y1=y0+4*k2, s=k2;
        const u=T>=S.r2?borne01((T-kr(3))/Math.max(.3,kr(7)-kr(3))):0;
        if(T>=kq(5)){ c.save(); c.strokeStyle='rgba(248,249,250,.55)'; c.lineWidth=3; c.setLineDash([10,9]); c.strokeRect(x0,y0,x1-x0,y1-y0); c.restore(); }
        const pts=smBEscalier(c,x0,y0,x1,y1,s,2,0,{trace:false}); smBHerbe(c,pts,1); smBEscalier(c,x0,y0,x1,y1,s,2,u,{lw:10});
        smBChevre(c,x0+105,y1-28,.72,1,T,true);
        if(T>=kq(11)) etiqCraie(c,'6 m',(x0+x1)/2,y0-44,44*zz(T,kq(11)),JA,'rgba(0,0,0,0)');
        if(T>=kq(14)) etiqCraie(c,'4 m',x1+74,(y0+y1)/2+50,44*zz(T,kq(14)),JA,'rgba(0,0,0,0)');
        if(T<S.r2){ c.fillStyle='#5c940d'; c.fillRect(380,646,130,16); smBOphelie(c,448,650,.68,T,'bas');
          if(T>=kq(16)) etiqCraie(c,'marches dedans',190,500,42*zz(T,kq(16)),AL_BLANC);
          return; }
        if(u>=1) smBPoly(c,rect(x0,y0,x1,y1),ap(T,kr(11),.3),TOUR,10);
        if(T>=kr(11)) etiqCraie(c,'le rectangle !',190,505,42*zz(T,kr(11)),TOUR);
        rsLigne(c,T,[{s:'6',t:kr(12)},{s:'+',t:kr(13)},{s:'4',t:kr(14)},{s:'+',t:kr(15)},{s:'6',t:kr(16)},{s:'+',t:kr(17)},{s:'4',t:kr(18)},{s:'=',t:kr(19)},{s:'20 m',t:kr(19),coul:OK}],235,590,50);
        if(T>=kr(23)) etiqCraie(c,T>=kr(26)?'moins d’herbe, autant de clôture !':'moins d’herbe,',T>=kr(26)?245:150,672,36*zz(T,kr(23)),JA);
        return; }
      if(T>=S.pi){ /* le piège : je découpe un coin ; l'aire diminue, le périmètre reste le même */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), x0=110, y0=200, x1=510, y1=500, s=110;
        const coupe=T>=kp(5), uo=coupe?borne01((T-kp(5))/.8):0;
        const pts=coupe?smBEscalier(c,x0,y0,x1,y1,s,1,0,{trace:false}):rect(x0,y0,x1,y1);
        smBHerbe(c,pts,1);
        if(coupe&&uo<1){ c.save(); c.globalAlpha=1-uo; c.fillStyle='#c92a2a'; c.fillRect(x1-s+uo*60,y0-uo*60,s,s); c.restore(); }
        const up=T>=kp(16)?borne01((T-kp(17))/1.2):0;
        if(coupe) smBEscalier(c,x0,y0,x1,y1,s,1,up,{lw:10}); else smBPoly(c,rect(x0,y0,x1,y1),1,TOUR,10);
        if(T>=kp(16)){ c.save(); c.strokeStyle='rgba(248,249,250,.6)'; c.lineWidth=3; c.setLineDash([10,9]); c.strokeRect(x0,y0,x1-x0,y1-y0); c.restore(); }
        if(T>=kp(8)) etiqCraie(c,'l’aire diminue',800,250,50*zz(T,kp(8)),RO);
        if(T>=kp(13)) etiqCraie(c,'le périmètre ?',800,370,50*zz(T,kp(13)),TOUR);
        if(T>=kp(14)) etiqCraie(c,'pas forcément !',800,470,50*zz(T,kp(14)),JA);
        if(T>=kp(19)) etiqCraie(c,'il reste le même ✓',800,580,50*zz(T,kp(19)),OK);
        return; }
      if(T>=S.q1){ /* question 1 : le pré et sa clôture ; réponse : m (le tour), m² (l'herbe), m³ (le volume) */
        const kr=i=>K('05b-reponse',i);
        const x0=70, y0=120, x1=470, y1=400;
        if(T<S.r1){
          smBHerbe(c,rect(x0,y0,x1,y1),1); smBPoly(c,rect(x0,y0,x1,y1),1,TOUR,10); smBPiquets(c,rect(x0,y0,x1,y1));
          smBChevre(c,x0+120,y1-40,1.1,1,T,true); smBChevre(c,x1-110,y0+120,1.1,-1,T+1,true);
          smBOphelie(c,-10,690,.75,T,'bas');
          etiqCraie(c,'le tour du pré ?',300,480,48,TOUR);
          return; }
        /* la réponse : la clôture (m), l'herbe (m²), l'abreuvoir plein (m³) */
        smBHerbe(c,rect(x0,y0,x1,y1),1); if(T>=kr(10)&&T<kr(16)){ c.save(); c.globalAlpha=.45+.2*Math.sin(T*5); c.fillStyle='#8ce99a'; c.fillRect(x0+8,y0+8,x1-x0-16,y1-y0-16); c.restore(); }
        smBPoly(c,rect(x0,y0,x1,y1),1,T>=kr(7)&&T<kr(9)?JA:TOUR,T>=kr(7)&&T<kr(9)?16:10);
        if(T>=kr(7)) etiqCraie(c,'24 m : le tour ✓',270,470,46*zz(T,kr(7)),OK);
        if(T>=kr(10)) etiqCraie(c,T>=kr(15)?'m² : l’aire (l’herbe)':'m² : une surface',270,560,42*zz(T,kr(10)),RO);
        if(T>=kr(18)){ smBCube(c,20,685,56); etiqCraie(c,T>=kr(21)?'m³ : un volume':'m³',290,650,42*zz(T,kr(18)),BL); }
        return; }
      if(T>=S.e3){ /* l'escalier : je pousse chaque morceau vers l'extérieur → le tour du grand rectangle */
        const kz=i=>K('04-escalier',i), x0=230, y0=180, x1=830, y1=560, s=80, n=3;
        const back=0; /* 24/12 : on ne remet plus les morceaux (lu comme une boucle) ; l'ancien escalier reste en pointillés */
        const u=T>=kz(9)?borne01((T-kz(9))/Math.max(.3,kz(16)-kz(9)))*(1-back):0;
        const pts=smBEscalier(c,x0,y0,x1,y1,s,n,0,{trace:false}); smBHerbe(c,pts,ap(T,S.e3,.4));
        if(T>=kz(19)&&back<1){ c.save(); c.globalAlpha=1-back; smBPoly(c,rect(x0,y0,x1,y1),1,TOUR,12); c.restore(); }
        if(T>=kz(24)){ c.save(); c.globalAlpha=ap(T,kz(24),.5); c.strokeStyle='rgba(248,249,250,.75)'; c.lineWidth=4; c.setLineDash([12,10]); c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.stroke(); c.restore(); }
        smBEscalier(c,x0,y0,x1,y1,s,n,u,{lw:12});
        smBChevre(c,x0+160,y1-55,1.3,1,T,true); smBChevre(c,x0+340,y1-150,1.3,-1,T+1.1,true);
        if(T>=kz(6)) etiqCraie(c,'un coin en escalier',330,110,52*zz(T,kz(6)),JA);
        if(T>=kz(16)){ /* 24/12 (mère 6) : ancré par son bord gauche, à 30 px de « un coin en escalier » : il grossit vers la droite sans le recouvrir */
          c.font='800 52px "Segoe UI"'; const g=330+(c.measureText('un coin en escalier').width+24)/2+30;
          const tz=46*zz(T,kz(16)); c.font=`800 ${tz}px "Segoe UI"`;
          etiqCraie(c,'vers l’extérieur ↗',g+(c.measureText('vers l’extérieur ↗').width+24)/2,110,tz,JA); }
        if(T>=kz(23)&&T<kz(24)) etiqCraie(c,'un rectangle !',530,640,52*zz(T,kz(23)),TOUR);
        if(T>=kz(27)) etiqCraie(c,'même périmètre que le grand rectangle',528,640,46*zz(T,kz(27)),OK);
        return; }
      if(T>=S.e2){ /* l'unité : le tour en m, cm, km ; le m², c'est l'herbe (l'aire) */
        const ku=i=>K('03-unite',i), x0=60, y0=280, x1=600, y1=660;
        if(T>=ku(4)) etiqCraie(c,'le périmètre : une longueur',528,75,60*zz(T,ku(4)),TOUR);
        if(T>=ku(9)) etiqCraie(c,'m',300,185,72*zz(T,ku(9)),TOUR);
        if(T>=ku(11)) etiqCraie(c,'cm',528,185,72*zz(T,ku(11)),TOUR);
        if(T>=ku(13)) etiqCraie(c,'km',756,185,72*zz(T,ku(13)),TOUR);
        smBHerbe(c,rect(x0,y0,x1,y1),T>=ku(20)?1:.35); smBPoly(c,rect(x0,y0,x1,y1),ap(T,S.e2+.2,1),TOUR,12); smBPiquets(c,rect(x0,y0,x1,y1),ap(T,S.e2+.2,1));
        if(T>=ku(20)){ c.save(); c.globalAlpha=.5+.25*Math.sin(T*4); c.fillStyle='#8ce99a'; c.fillRect(x0+8,y0+8,x1-x0-16,y1-y0-16); c.restore(); }
        if(T>=ku(25)){ smBChevre(c,x0+140,y1-55,1.3,1,T,true); smBChevre(c,x0+380,y0+150,1.3,-1,T+1.2,true); }
        if(T>=ku(16)) etiqCraie(c,'m² : l’aire',850,390,62*zz(T,ku(16)),OK);
        if(T>=ku(21)) etiqCraie(c,'la surface d’herbe',850,500,50*zz(T,ku(21)),OK);
        return; }
      if(T>=S.e1){ /* le tour du pré 30 × 20 : 30 + 20 + 30 + 20 = 100 m */
        const kt=i=>K('02-tour',i), x0=258, y0=170, x1=x0+30*k1, y1=y0+20*k1;
        smBHerbe(c,rect(x0,y0,x1,y1),1); smBChevre(c,x0+150,y1-45,1.3,1,T,true); smBChevre(c,x1-130,y0+150,1.3,-1,T+.9,true);
        if(T>=kt(3)) etiqCraie(c,'longueur de clôture = périmètre',528,52,46*zz(T,kt(3)),TOUR);
        const ut=T>=kt(11)?borne01((T-kt(11))/Math.max(.4,kt(17)-kt(11))):0;
        smBPoly(c,rect(x0,y0,x1,y1),ut,TOUR,12);
        const cote=[[kt(25),kt(27),[[x0,y0],[x1,y0]]],[kt(27),kt(29),[[x1,y0],[x1,y1]]],[kt(29),kt(31),[[x1,y1],[x0,y1]]],[kt(31),kt(32),[[x0,y1],[x0,y0]]]];
        for(const [a,b,p] of cote) if(T>=a&&T<b) smBPoly(c,p,1,JA,18,false);
        if(T>=kt(21)) etiqCraie(c,'30 m',(x0+x1)/2,y0-42,46*zz(T,kt(21)),JA,'rgba(0,0,0,0)');
        if(T>=kt(24)) etiqCraie(c,'20 m',x1+70,(y0+y1)/2,46*zz(T,kt(24)),JA,'rgba(0,0,0,0)');
        if(T>=kt(29)) etiqCraie(c,'30 m',(x0+x1)/2,y1+42,46*zz(T,kt(29)),JA,'rgba(0,0,0,0)');
        if(T>=kt(31)) etiqCraie(c,'20 m',x0-84,(y0+y1)/2,46*zz(T,kt(31)),JA,'rgba(0,0,0,0)');
        rsLigne(c,T,[{s:'30',t:kt(25)},{s:'+',t:kt(26)},{s:'20',t:kt(27)},{s:'+',t:kt(28)},{s:'30',t:kt(29)},{s:'+',t:kt(30)},{s:'20',t:kt(31)},{s:'=',t:kt(32)},{s:'100 m',t:kt(32),coul:OK}],528,665,66);
        return; }
      if(T>=S.sit-.35){ /* Ophélie, ses chèvres qui s'échappent, la clôture tout autour du pré */
        const ks=i=>K('01-situation',i), x0=300, y0=210, x1=880, y1=620;
        c.fillStyle='#74b816'; c.fillRect(-80,120,1300,620); smBHerbe(c,rect(x0,y0,x1,y1),1);
        smBOphelie(c,120,690,1.25,T,T>=ks(3)&&T<ks(13)?'montre':'bas');
        if(T>=ks(5)) etiqCraie(c,'éleveuse de chèvres',590,70,52*zz(T,ks(5)),JA);
        smBChevre(c,450,430,1.4,1,T,true); smBChevre(c,640,575,1.4,-1,T+1.1,true);
        /* la chèvre qui s'échappe : elle sort à droite (elle marche), puis revient avant que la clôture se ferme */
        const sort=T>=ks(12)?borne01((T-ks(12))/1.1):0, rev=T>=ks(14)?borne01((T-ks(14))/1.4):0, xs=770+270*sort-270*rev;
        smBChevre(c,xs,340,1.4,rev>0?-1:1,T+.5,false);
        if(T>=ks(12)&&T<ks(19)) etiqCraie(c,'elles s’échappent !',590,150,44*zz(T,ks(12)),RO);
        const uc=T>=ks(19)?borne01((T-ks(19))/Math.max(.5,ks(23)-ks(19))):0;
        smBPoly(c,rect(x0,y0,x1,y1),uc,TOUR,12); smBPiquets(c,rect(x0,y0,x1,y1),uc);
        if(T>=ks(19)) etiqCraie(c,'la clôture',590,150,48*zz(T,ks(19)),TOUR);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
