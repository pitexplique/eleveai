/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 11 : « L'aire par comptage » (aire_compter), ceinture verte, 24/12/2026.
   Voix : manim/voix/6e-aire-compter.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Gaëlle, carreleuse et mosaïste : des animaux en mosaïque au fond des piscines.
   L'unité (un petit carreau) ; compter par rangées (4 × 6 = 24) ; deux demi-carreaux font un entier.
   Q1 → C (8 + 4 demis = 8 + 2 = 10 carreaux) ; piège : le nombre dépend de l'unité (un grand carreau couvre 4 petits) ;
   Q2 → B (24 ÷ 4 = 6 grands carreaux) ; défi : la tortue, 14 + 6 demis = 17 carreaux = 17 dm².
   Les mosaïques sont faites de cases : 'p' carreau plein, 'tl' 'tr' 'bl' 'br' demi-carreau (angle droit dans ce coin).
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Gaëlle, carreleuse : tee-shirt turquoise, tablier gris, chignon, une truelle à la main */
function smBGaelle(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'chignon',haut:'#15aabf',bas:'#495057',tablier:'#adb5bd',chaussures:'#343a40',bras,T,
  outil:(c,x,y)=>{ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-5,y-4,10,26,4); c.fill();
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+20); c.lineTo(x+22,y+44); c.lineTo(x,y+66); c.lineTo(x-22,y+44); c.closePath(); c.fill(); c.stroke(); }}); }
/* Une case de mosaïque : coin (x, y), côté u ; type 'p' (plein) ou demi 'tl' 'tr' 'bl' 'br' (angle droit dans ce coin) */
function smBCase(c,x,y,u,type='p',coul='#748ffc',bord='rgba(255,255,255,.75)'){ c.save(); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=2.5; c.lineJoin='round'; c.beginPath();
  const A=[x,y],B=[x+u,y],C=[x+u,y+u],D=[x,y+u], tri={tl:[A,B,D],tr:[A,B,C],br:[B,C,D],bl:[A,C,D]}[type]||[A,B,C,D];
  tri.forEach(([px,py],k)=>k?c.lineTo(px,py):c.moveTo(px,py)); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une mosaïque : cases [col, rang, type, couleur?] posées depuis (x0, y0) ; a = opacité ; n = nombre de cases montrées */
function smBMosaique(c,x0,y0,u,cases,coul='#748ffc',coulDemi='#a5d8ff',a=1,n=1e9){ if(a<=0) return; c.save(); c.globalAlpha=a;
  cases.slice(0,n).forEach(([i,j,t,co])=>smBCase(c,x0+i*u,y0+j*u,u,t,co||(t==='p'?coul:coulDemi))); c.restore(); }
/* Un quadrillage léger (le support de la mosaïque) */
function smBGrillePlan(c,x0,y0,u,nc,nr,coul='rgba(248,249,250,.22)'){ c.save(); c.strokeStyle=coul; c.lineWidth=2;
  for(let i=0;i<=nc;i++){ c.beginPath(); c.moveTo(x0+i*u,y0); c.lineTo(x0+i*u,y0+nr*u); c.stroke(); }
  for(let j=0;j<=nr;j++){ c.beginPath(); c.moveTo(x0,y0+j*u); c.lineTo(x0+nc*u,y0+j*u); c.stroke(); } c.restore(); }

FILMS['aire-compter']=function(outils){
  const DUR={'00-garde':10.285,'01-situation':9.46,'02-unite':11.545,'03-rangees':8.315,'04-demi':9.24,'05-question':18.28,'05b-reponse':12.035,
    '06-piege':14.9,'07-question':22.885,'07b-reponse':13.785,'08-defi':15.655,'08b-correction':13.495,'09-finale':14.37,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N=' ';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  /* les mosaïques : le dauphin (situation), la nageoire (Q1 : 8 pleins + 4 demis), la tortue (défi : 14 pleins + 6 demis), le toit en biais (04) */
  const DAUPHIN=[[6,0,'br'],[3,1,'p'],[4,1,'p'],[5,1,'p'],[6,1,'p'],[7,1,'p'],[8,1,'p'],[9,1,'bl'],[2,2,'p'],[3,2,'p'],[4,2,'p'],[5,2,'p'],[6,2,'p'],[7,2,'p'],[8,2,'p'],[9,2,'p'],[10,2,'tl'],
    [4,3,'p','#dbe4ff'],[5,3,'p','#dbe4ff'],[6,3,'p','#dbe4ff'],[7,3,'p','#dbe4ff'],[8,3,'p','#dbe4ff'],[1,2,'p'],[0,1,'br'],[0,3,'tr']];
  const NAGEOIRE=[[3,1,'p'],[2,2,'p'],[3,2,'p'],[4,2,'p'],[1,3,'p'],[2,3,'p'],[3,3,'p'],[4,3,'p'],[3,0,'br'],[2,1,'br'],[1,2,'br'],[0,3,'br']];
  const TORTUE=[[2,0,'p'],[3,0,'p'],[1,1,'p'],[2,1,'p'],[3,1,'p'],[4,1,'p'],[0,2,'p'],[1,2,'p'],[2,2,'p'],[3,2,'p'],[4,2,'p'],[5,2,'p'],[1,3,'p'],[4,3,'p'],
    [1,0,'br'],[4,0,'bl'],[0,1,'br'],[5,1,'bl'],[0,3,'tr'],[5,3,'tl']];
  const TOIT=[[1,0,'br'],[2,0,'bl'],[0,1,'br'],[1,1,'p'],[2,1,'p'],[3,1,'bl'],[0,2,'p'],[1,2,'p'],[2,2,'p'],[3,2,'p']];
  { const comp=(L,t)=>L.filter(x=>(x[2]==='p')===t).length; if(comp(NAGEOIRE,true)!==8||comp(NAGEOIRE,false)!==4||comp(TORTUE,true)!==14||comp(TORTUE,false)!==6) throw new Error('mosaïques : mauvais compte'); }
  const MUR=[]; for(let j=0;j<4;j++) for(let i=0;i<6;i++) MUR.push([i,j,'p']);
  const tortueDecor=(c,x0,y0,u)=>{ c.save(); c.strokeStyle='#8ce99a'; c.fillStyle='rgba(140,233,154,.25)'; c.lineWidth=4;
    c.beginPath(); c.ellipse(x0+6.6*u,y0+2.2*u,.7*u,.55*u,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x0+6.85*u,y0+2*u,.09*u,0,7); c.fill(); c.restore(); };

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:36px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'L’aire par comptage', ceinture:3,
    mini:'Des demis\u00a0:<br>combien d’entiers\u00a0?', tMini:S=>S.e3+7.2,
    questions:[
      { choix:['12 carreaux','8 carreaux','10 carreaux'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('La nageoire d’un dauphin'),d('en mosaïque :'),d('8 carreaux entiers,'),d('et 4 demi-carreaux.'),d('Quelle est son aire,'),d('en carreaux ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('4 demis = 2 entiers ;',r(2),r(3),r(4),r(5),r(7),r(7)),ph('8 + 2 = 10 carreaux.',r(8),r(9),r(10),r(11),r(11),r(12))]; } },
      { choix:['12 grands','6 grands','96 grands'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Un mur est couvert'),d('par 24 petits carreaux.'),d('Gaëlle veut le couvrir'),d('avec de grands carreaux :'),d('un grand carreau'),d('couvre 4 petits.'),d('Combien de grands carreaux ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('24 ÷ 4 = 6 grands carreaux.',r(2),r(3),r(5),r(6),r(6),r(7),r(8))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* 24/12 (mère 6) : les cartes de la garde et de « Ce que tu as appris » décalées à droite (comme longueur-unites), la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':''; outils.$('titre').style.transform=T<S.sit?'translateY(-12px)':''; /* 24/12 (mère 7) : carte de la garde à 13 px de la fenêtre */
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(5),'l’aire'],[kf(9),'l’aire = un nombre d’unités']],T,528,180,54,TOUR);
        alProg(c,[[kf(15),'je compte'],[kf(17),'je compte par rangées']],T,528,280,50,JA);
        alProg(c,[[kf(19),'2 demis'],[kf(22),'2 demis = 1 entier']],T,528,380,50,OK);
        alProg(c,[[kf(27),'autre unité'],[kf(30),'autre unité : autre nombre']],T,528,480,50,'#ffa8a8');
        if(T>=kf(19)){ const u=60, x=470, y=560; smBCase(c,x,y,u,'bl','#a5d8ff'); smBCase(c,x+(1-ap(T,kf(22),.6))*30,y-(1-ap(T,kf(22),.6))*30,u,'tr','#ffd43b'); }
        return; }
      if(T>=S.co){ /* correction : 6 demis = 3 ; 14 + 3 = 17 ; 17 dm² */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), u=44, x0=110, y0=210;
        smBMosaique(c,x0,y0,u,TORTUE,'#40c057','#b2f2bb'); tortueDecor(c,x0,y0,u);
        rsLigne(c,T,[{s:'6 demis',t:kc(1)},{s:'=',t:kc(3)},{s:'3 carreaux',t:kc(4),coul:JA}],730,230,56);
        rsLigne(c,T,[{s:'14',t:kc(6)},{s:'+',t:kc(7)},{s:'3',t:kc(8)},{s:'=',t:kc(9)},{s:'17 carreaux',t:kc(9),coul:JA}],730,340,56);
        rsLigne(c,T,[{s:'1 carreau',t:kc(11)},{s:'=',t:kc(13)},{s:'1 dm²',t:kc(14)}],730,450,52);
        rsLigne(c,T,[{s:'la tortue :',t:kc(17)},{s:'17 dm²',t:kc(20),coul:OK}],528,580,66);
        return; }
      if(T>=S.de){ /* le défi : la tortue, 14 entiers et 6 demis ; 1 carreau = 1 dm² */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), u=60, x0=260, y0=190;
        c.fillStyle='#868e96'; c.fillRect(-40,540,1180,18); smBGaelle(c,150,540,.95,T,T>=kd(4)&&T<kd(16)?'montre':'bas');
        if(T>=kd(7)){ const a=ap(T,kd(7),.5); smBGrillePlan(c,x0,y0,u,6,4); smBMosaique(c,x0,y0,u,TORTUE,'#40c057','#b2f2bb',a); c.save(); c.globalAlpha=a; tortueDecor(c,x0,y0,u); c.restore(); }
        if(T>=kd(10)) etiqCraie(c,'14 entiers',890,220,44*zz(T,kd(10)),JA);
        if(T>=kd(14)) etiqCraie(c,'6 demis',890,285,44*zz(T,kd(14)),'#b2f2bb');
        if(T>=kd(19)) etiqCraie(c,'1 carreau = 1 dm²',890,410,42*zz(T,kd(19)),AL_BLANC);
        if(T>=kd(24)) etiqCraie(c,'aire : ? dm²',890,485,46*zz(T,kd(24)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : le mur de 24 petits carreaux ; un grand couvre 4 petits */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), u=58, x0=110, y0=140;
        smBMosaique(c,x0,y0,u,MUR,'#e9ecef');
        if(T>=kq(6)) etiqCraie(c,'24 petits carreaux',x0+3*u,y0+4*u+40,38*zz(T,kq(6)),JA);
        const enRep=T>=S.r2;
        if(!enRep){ smBGaelle(c,-6,700,.62,T,'bas');
          if(T>=kq(15)){ const g=2*u, gx=110, gy=466; smBCase(c,gx,gy,g,'p','#ffd43b','#e67700'); c.save(); c.strokeStyle='#e67700'; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(gx+u,gy); c.lineTo(gx+u,gy+g); c.moveTo(gx,gy+u); c.lineTo(gx+g,gy+u); c.stroke(); c.restore();
            if(T>=kq(21)) etiqCraie(c,'= 4 petits',350,gy+u,42*zz(T,kq(21)),'#ffd43b'); }
          if(T>=kq(23)) etiqCraie(c,'combien de grands ?',290,628,42*zz(T,kq(23)),AL_BLANC);
          return; }
        for(let k=0;k<6;k++){ const tk=kr(2)+(kr(6)-kr(2))*k/6; if(T<tk) continue; const i=k%3, j=Math.floor(k/3);
          c.save(); c.globalAlpha=ap(T,tk,.3); c.fillStyle='rgba(255,212,59,.35)'; c.fillRect(x0+i*2*u,y0+j*2*u,2*u,2*u); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.strokeRect(x0+i*2*u+3,y0+j*2*u+3,2*u-6,2*u-6); c.restore();
          if(T>=kr(6)) etiqCraie(c,String(k+1),x0+(i*2+1)*u,y0+(j*2+1)*u,40,'#e67700'); }
        rsLigne(c,T,[{s:'24',t:kr(2)},{s:'÷',t:kr(3)},{s:'4',t:kr(5)},{s:'=',t:kr(6)},{s:'6 grands',t:kr(6),coul:OK}],256,472,50);
        rsLigne(c,T,[{s:'A :',t:kr(9),coul:RO},{s:'÷ 2 ✗',t:kr(12),coul:RO}],256,542,42);
        if(T>=kr(18)) etiqCraie(c,'1 grand = 4 petits, pas 2',256,597,34*zz(T,kr(18)),RO);
        rsLigne(c,T,[{s:'C :',t:kr(23),coul:RO},{s:'× au lieu de ÷ ✗',t:kr(24),coul:RO}],256,662,40);
        return; }
      if(T>=S.pi){ /* le piège : le nombre dépend de l'unité ; un grand carreau couvre 4 petits ; même surface */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), u=50, xa=110, xb=600, y0=190;
        smBMosaique(c,xa,y0,u,MUR,'#e9ecef'); etiqCraie(c,'petits carreaux',xa+3*u,y0+4*u+44,40,AL_BLANC);
        if(T>=kp(8)){ const a=ap(T,kp(8),.5); c.save(); c.globalAlpha=a; for(let j=0;j<2;j++) for(let i=0;i<3;i++) smBCase(c,xb+i*2*u,y0+j*2*u,2*u,'p','#ffd43b','#e67700'); c.restore();
          etiqCraie(c,'grands carreaux',xb+3*u,y0+4*u+44,40*zz(T,kp(8)),'#ffd43b'); }
        if(T>=kp(11)&&T<kp(23)) etiqCraie(c,'côté × 2',xb+3*u,y0-40,40*zz(T,kp(11)),JA);
        if(T>=kp(17)){ c.save(); c.strokeStyle='#e67700'; c.lineWidth=3; c.setLineDash([6,5]); c.beginPath(); c.moveTo(xb+u,y0); c.lineTo(xb+u,y0+2*u); c.moveTo(xb,y0+u); c.lineTo(xb+2*u,y0+u); c.stroke(); c.restore();
          if(T>=kp(21)) etiqCraie(c,'1 grand = 4 petits',xb+3*u,y0+4*u+94,40*zz(T,kp(21)),JA); }
        if(T>=kp(23)) etiqCraie(c,'le nombre change',528,566,50*zz(T,kp(23)),RO);
        if(T>=kp(28)) etiqCraie(c,'mais pas la surface ✓',528,640,50*zz(T,kp(28)),OK);
        return; }
      if(T>=S.q1){ /* question 1 : la nageoire, 8 entiers et 4 demis */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), u=64, x0=110, y0=140;
        smBGrillePlan(c,x0,y0,u,5,4);
        const enRep=T>=S.r1, paire=enRep&&T>=kr(2);
        const N4=NAGEOIRE.map(x=>x[2]==='p'?x:[x[0],x[1],x[2],paire?(x[1]<2?'#ffd43b':'#ffa8a8'):null]);
        if(T>=kq(2)) smBMosaique(c,x0,y0,u,N4,'#748ffc','#a5d8ff',ap(T,kq(2),.5));
        if(!enRep){ smBGaelle(c,-6,700,.62,T,'bas');
          if(T>=kq(7)) etiqCraie(c,'8 entiers',250,432,40*zz(T,kq(7)),JA);
          if(T>=kq(11)) etiqCraie(c,'4 demis',250,494,40*zz(T,kq(11)),'#a5d8ff');
          if(T>=kq(16)) etiqCraie(c,'aire : ? carreaux',270,556,42*zz(T,kq(16)),AL_BLANC);
          return; }
        rsLigne(c,T,[{s:'4 demis',t:kr(2)},{s:'=',t:kr(4)},{s:'2 entiers',t:kr(5),coul:JA}],256,442,44);
        rsLigne(c,T,[{s:'8',t:kr(8)},{s:'+',t:kr(9)},{s:'2',t:kr(10)},{s:'=',t:kr(11)},{s:'10 carreaux',t:kr(11),coul:OK}],256,507,44);
        rsLigne(c,T,[{s:'A :',t:kr(13),coul:RO},{s:'demi = entier ✗',t:kr(16),coul:RO}],256,577,38);
        rsLigne(c,T,[{s:'B :',t:kr(20),coul:RO},{s:'sans les demis ✗',t:kr(22),coul:RO}],256,635,38);
        return; }
      if(T>=S.e3){ /* les demis : un carreau coupé par sa diagonale ; deux demis = un entier ; les bords en biais */
        const kd=i=>K('04-demi',i), u=150, x=160, y=220;
        if(T>=kd(2)){ smBGrillePlan(c,640,200,70,4,3); smBMosaique(c,640,200,70,TOIT,'#ff8787','#ffc9c9',ap(T,kd(2),.5)); etiqCraie(c,'bords en biais',780,450,44*zz(T,kd(2)),AL_BLANC); }
        if(T>=kd(5)){ const ec=T>=kd(16)?1-ap(T,kd(16),.8):ap(T,kd(12),.6), d=ec*36;
          smBCase(c,x-d,y+d,u,'bl','#a5d8ff'); smBCase(c,x+d,y-d,u,'tr','#ffd43b');
          if(T>=kd(7)&&T<kd(16)){ c.save(); c.strokeStyle=RO; c.lineWidth=5; c.setLineDash([12,8]); c.globalAlpha=ap(T,kd(7),.4); c.beginPath(); c.moveTo(x-10,y-10); c.lineTo(x+u+10,y+u+10); c.stroke(); c.restore(); }
          if(T>=kd(15)&&T<kd(16)) etiqCraie(c,'2 demi-carreaux',x+u/2,y+u+80,42*zz(T,kd(15)),JA); }
        if(T>=kd(16)) etiqCraie(c,'2 demis = 1 carreau entier',528,600,52*zz(T,kd(16)),OK);
        return; }
      if(T>=S.e1){ /* l'unité, le comptage (02) ; les rangées, 4 × 6 = 24 (03) */
        const ku=i=>K('02-unite',i), kr=i=>K('03-rangees',i), u=60, x0=420, y0=170, enR=T>=S.e2;
        c.save(); c.globalAlpha=T>=ku(3)?ap(T,ku(3),.5)*.5:0; c.fillStyle='#e9ecef'; c.fillRect(x0,y0,6*u,4*u); c.restore();
        c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y0,6*u,4*u);
        if(!enR&&T>=ku(3)&&T<ku(11)) etiqCraie(c,'la surface couverte',x0+3*u,y0+4*u+50,44*zz(T,ku(3)),AL_BLANC);
        if(!enR&&T>=ku(11)){ smBCase(c,170,y0+u,u,'p','#ffd43b','#e67700'); etiqCraie(c,'unité',200,y0+2*u+40,42*zz(T,ku(11)),'#ffd43b'); }
        const n=enR?24:T>=ku(17)?Math.floor(borne01((T-ku(17))/Math.max(.5,ku(23)-ku(17)))*24):0;
        for(let k=0;k<n;k++){ const i=k%6, j=Math.floor(k/6), coul=enR&&T>=kr(6)?(j%2?'#91a7ff':'#bac8ff'):'#ffd43b';
          smBCase(c,x0+i*u,y0+j*u,u,'p',coul,'#e67700'); if(!enR) ecrire(c,String(k+1),x0+(i+.5)*u,y0+(j+.5)*u,26,'#7c4a03'); }
        if(enR){ if(T>=kr(10)) etiqCraie(c,'6 carreaux',x0+3*u,y0-36,42*zz(T,kr(10)),JA);
          if(T>=kr(7)) etiqCraie(c,'4 rangées',x0-150,y0+2*u,42*zz(T,kr(7)),JA);
          rsLigne(c,T,[{s:'4',t:kr(12)},{s:'×',t:kr(13)},{s:'6',t:kr(14)},{s:'=',t:kr(15)},{s:N+'24 carreaux',t:kr(15),coul:OK}],x0+3*u,520,60); }
        return; }
      if(T>=S.sit-.35){ /* Gaëlle, carreleuse et mosaïste : des carreaux, un dauphin en mosaïque au fond d'une piscine */
        const ks=i=>K('01-situation',i);
        smBGaelle(c,110,690,1.25,T,T>=ks(3)&&T<ks(10)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'carreleuse et mosaïste',560,60,50*zz(T,ks(6)),JA);
        if(T>=ks(12)){ c.save(); c.globalAlpha=ap(T,ks(12),.4); for(let j=0;j<3;j++) for(let i=0;i<3;i++) smBCase(c,300+i*56,190+j*56,56,'p',(i+j)%2?'#e9ecef':'#ced4da','#868e96'); c.restore(); }
        if(T>=ks(17)){ const a=ap(T,ks(17),.5); c.save(); c.globalAlpha=a; c.fillStyle='#4dabf7'; c.fillRect(548,150,13*36,8*36); c.restore(); /* le quadrillage couvre tout le bleu : 13 × 8 carreaux */
          smBGrillePlan(c,548,150,36,13,8,'rgba(255,255,255,.25)'); smBMosaique(c,584,222,36,DAUPHIN,'#748ffc','#a5d8ff',a);
          c.save(); c.globalAlpha=a; c.fillStyle='#212529'; c.beginPath(); c.arc(584+9.2*36,222+1.75*36,5,0,7); c.fill(); c.restore(); }
        if(T>=ks(20)) etiqCraie(c,'au fond des piscines',810,530,46*zz(T,ks(20)),AL_BLANC);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL, comme les films A) : dans la fin, la main gauche redescend près du corps, à la hanche */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
