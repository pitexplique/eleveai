/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 03 : « Les unités de longueur » (aire_longueur_unite), ceinture verte, 23/12/2026.
   Voix : manim/voix/6e-longueur-unites.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Yacine, traceur de stades (gilet orange, casquette, traceuse à peinture blanche) : le tableau km hm dam m dm cm mm, × 10 par colonne ;
   kilo 1 000, hecto 100, déca 10 ; déci, centi, milli (vraies fractions) ; 1 m = 10 dm = 100 cm = 1 000 mm.
   Q1 → B (1 hm) ; piège : déca ≠ déci ; Q2 → A (100 000 cm) ; défi : 10 000 ÷ 400 = 25 tours.
   ⛔ Barres JUSTES au piège (alVerifier) : 40 px/m (le décamètre 400 px), 400 px/m (le décimètre 40 px). Pendant une question, x < 512.
   Dessins propres à ce film : préfixe smA.
   ============================================================ */
const SMA_UNITES=['km','hm','dam','m','dm','cm','mm'];
/* Yacine, traceur de stades : gilet orange à bandes, casquette bleue, pantalon sombre */
function smAYacine(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#a0522d',cheveux:'#212529',coiffure:'court',haut:'#fd7e14',bas:'#343a40',chaussures:'#212529',bras,T,
  tete:c=>{ c.fillStyle='#e9ecef'; c.fillRect(-44,-196,88,10); c.fillRect(-44,-150,88,10);
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-306,37,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-4,-316,58,10,5); c.fill(); c.stroke(); }}); }
/* La traceuse : un chariot à deux roues, son bidon de peinture blanche, sa poignée ; (x, yBas) = le bas gauche, w de large ;
   la ligne blanche peinte derrière elle, de xLigne à x */
function smATraceuse(c,x,yBas,w,{xLigne=null}={}){ if(xLigne!=null){ c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.lineCap='butt'; c.beginPath(); c.moveTo(xLigne,yBas-4); c.lineTo(x+w*.5,yBas-4); c.stroke(); }
  const h=w*.5; c.fillStyle='#2f9e44'; c.strokeStyle='#14521f'; c.lineWidth=4; c.beginPath(); c.roundRect(x,yBas-h-w*.12,w,h*.7,10); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(x+w*.25,yBas-h-w*.12-h*.55,w*.42,h*.6,8); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas-h*.75); c.lineTo(x-w*.32,yBas-h*1.9); c.stroke();
  for(const f of [.2,.8]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*f,yBas-w*.12,w*.12,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+w*f,yBas-w*.12,w*.05,0,7); c.fill(); } }
/* Un stade vu de dessus : piste rouge (forme de stade), pelouse, couloirs blancs ; (cx, cy) le centre, w × h ; ldroite = surligner la ligne droite du bas */
function smAStade(c,cx,cy,w,h,{u=1,ldroite=0,tour=0}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); const r=h/2;
  c.fillStyle='#c0503a'; c.beginPath(); c.roundRect(cx-w/2,cy-h/2,w,h,r); c.fill();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; for(let k=0;k<4;k++){ const e=k*h*.045; c.beginPath(); c.roundRect(cx-w/2+e,cy-h/2+e,w-2*e,h-2*e,r-e); c.stroke(); }
  const ei=h*.2; c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(cx-w/2+ei,cy-h/2+ei,w-2*ei,h-2*ei,r-ei); c.fill();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(cx,cy-h/2+ei); c.lineTo(cx,cy+h/2-ei); c.stroke();
  if(ldroite>0){ c.strokeStyle='#ffd43b'; c.lineWidth=10; c.lineCap='round'; const xa=cx-w/2+r, xb=cx+w/2-r; c.beginPath(); c.moveTo(xa,cy+h/2-h*.02); c.lineTo(xa+(xb-xa)*Math.min(1,ldroite),cy+h/2-h*.02); c.stroke(); }
  if(tour>0){ c.strokeStyle='#ffd43b'; c.lineWidth=8; c.setLineDash([18,12]); c.beginPath(); c.roundRect(cx-w/2+h*.1,cy-h/2+h*.1,w-h*.2,h-h*.2,r-h*.1); c.globalAlpha=Math.min(1,u)*Math.min(1,tour); c.stroke(); c.setLineDash([]); }
  c.restore(); }
/* Le tableau des unités : 7 colonnes de largeur cw (coin x0, y), titres au fil de la voix (t[i]) ; coul(i) = la couleur d'une colonne */
function smATableau(c,T,{x0,y,cw,h,taille,t,coul=null,u=1}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u);
  for(let i=0;i<7;i++){ if(t&&t[i]!=null&&T<t[i]) continue; const x=x0+i*cw, co=coul?coul(i):null, z=t&&t[i]!=null?Math.min(1.1,alZ(T,t[i])):1;
    c.fillStyle=i===3?'rgba(255,212,59,.18)':'rgba(255,255,255,.06)'; c.strokeStyle=co||AL_BLANC; c.lineWidth=co?6:4; c.beginPath(); c.roundRect(x+4,y,cw-8,h,10); c.fill(); c.stroke();
    ecrire(c,SMA_UNITES[i],x+cw/2,y+h/2+2,taille*z*(SMA_UNITES[i].length>2?.8:1),co||(i===3?AL_TOTAL:AL_BLANC)); }
  c.restore(); }
/* Les petits arcs « × 10 » entre les colonnes (de gauche à droite), sous le tableau */
function smAFois10(c,T,t0,x0,cw,y,taille=36){ for(let i=0;i<6;i++){ const ti=t0+i*.12; if(T<ti) continue; const xa=x0+i*cw+cw/2+18, xb=xa+cw-36, u=alAp(T,ti,.3);
    c.save(); c.globalAlpha=u; c.strokeStyle=AL_OK; c.lineWidth=5; c.beginPath(); c.moveTo(xa,y); c.quadraticCurveTo((xa+xb)/2,y+46,xb,y); c.stroke();
    c.fillStyle=AL_OK; c.beginPath(); c.moveTo(xb+4,y-4); c.lineTo(xb-14,y+2); c.lineTo(xb-4,y+16); c.closePath(); c.fill();
    ecrire(c,'× 10',(xa+xb)/2,y+40+taille*.6,taille,AL_OK); c.restore(); } }
/* Un merle (noir, bec et cercle de l'œil jaunes), posé au sol : pattes en (x, yBas) ; dir = 1 regarde à droite, −1 à gauche */
function smAMerle(c,x,yBas,s=1,dir=1){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#e8a33d'; c.lineWidth=4; c.beginPath(); c.moveTo(-6,-26); c.lineTo(-8,0); c.moveTo(8,-26); c.lineTo(10,0); c.moveTo(-20,0); c.lineTo(2,0); c.moveTo(-2,0); c.lineTo(22,0); c.stroke();
  c.fillStyle='#1a1a1a'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-28,-50); c.lineTo(-74,-36); c.lineTo(-70,-22); c.lineTo(-24,-36); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-48,38,26,-.15,0,7); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.beginPath(); c.ellipse(-8,-48,22,12,-.25,0,Math.PI); c.stroke();
  c.fillStyle='#1a1a1a'; c.strokeStyle='#868e96'; c.beginPath(); c.arc(30,-74,19,0,7); c.fill(); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=2; c.beginPath(); c.moveTo(46,-80); c.lineTo(68,-74); c.lineTo(46,-68); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(34,-79,6,0,7); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(35,-79,3,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(36,-80.5,1.3,0,7); c.fill();
  c.restore(); }
/* Un mot d'unité dont UNE lettre est en couleur (déca / déci) : centré en x */
function smAMotLettre(c,a,l,x,y,taille,coul){ c.font=`800 ${taille}px "Segoe UI"`; const wa=c.measureText(a).width, wl=c.measureText(l).width, x0=x-(wa+wl)/2;
  ecrire(c,a,x0,y,taille,AL_BLANC,'left'); ecrire(c,l,x0+wa,y,taille,coul,'left'); }

FILMS['longueur-unites']=function(outils){
  const DUR={'00-garde':12.43,'01-situation':15.025,'02-tableau':12.69,'03-grands':13.435,'04-petits':14.5,'05-question':16.4,'05b-reponse':12.45,
    '06-piege':16.87,'07-question':17.345,'07b-reponse':14.5,'08-defi':12.655,'08b-correction':14.195,'09-finale':16.91,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N='\u00a0';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const PG=40, PD=400; alVerifier(PG,[[400,10,'décamètre'],[40,1,'mètre (gauche)']],'yacine piège déca'); alVerifier(PD,[[400,1,'mètre (droite)'],[40,.1,'décimètre']],'yacine piège déci');
  const X0=38, CW=140;

  const film=filmAlgebreP(outils,{ DUR, titre:'Les unités de longueur', ceinture:3,
    mini:'Combien de cm<br>dans 1\u00a0km\u00a0?', tMini:S=>S.e1+12,
    /* la garde : « 7 unités » et « × 10 » écrits au mot (l'ardoise est cachée pendant le titre : légende sous la ceinture) */
    groupes:S=>{ S0=S; const g=i=>K('00-garde',i); return [groupe(g(15)-.05,S.finTitre,330,60,[g(15),g(19),'7 unités, chacune × 10',[g(15),g(15),g(17),g(19),g(19)]])]; },
    questions:[
      { choix:['1 kilomètre','1 hectomètre','1 décamètre'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); const p1=d(`Yacine trace la ligne droite du 100${N}mètres.`); d.saute(-1); return [p1,d(`100${N}mètres, c’est…`)]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Hecto, c’est 100 :',r(2),r(3),r(4),r(4)),ph('1 hm = 100 m.',r(5),r(5),r(7),r(8),r(8))]; } },
      { choix:['100 000 cm','1 000 cm','10 000 cm'].map(s=>s.replace(/ (?=\d)/g,N)), bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Une course sur route fait 1 kilomètre.'),d('Combien de centimètres ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph(`1 km = 1${N}000 m,`,r(2),r(2),r(4),r(5),r(5)),ph(`1${N}000 × 100 = 100${N}000 cm.`,r(13),r(13),r(15),r(16),r(16),r(16))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* les cartes de la garde et de « Ce que tu as appris » : décalées à droite, la fenêtre du décor reste libre */
      outils.legende.style.transform=(T<S.sit||T>=S.ap)?'translateX(150px)':'';
      if(T>=S.ap){ /* ce que tu as appris : le tableau, × 10 vers la droite, 1 km = 1 000 m, 1 m = 100 cm */
        const kf=i=>K('09-finale',i);
        smATableau(c,T,{x0:X0,y:150,cw:CW,h:100,taille:60,t:[kf(5),kf(6),kf(7),kf(8),kf(9),kf(10),kf(11)]});
        if(T>=kf(18)) smAFois10(c,T,kf(18),X0,CW,262,46);
        rsLigne(c,T,[{s:'1 km',t:kf(20)},{s:'=',t:kf(22)},{s:`1${N}000 m`,t:kf(22),coul:OK}],528,470,80);
        rsLigne(c,T,[{s:'1 m',t:kf(24)},{s:'=',t:kf(26)},{s:'100 cm',t:kf(26),coul:OK}],528,600,80);
        return; }
      if(T>=S.co){ /* correction : 10 km = 10 000 m ; 10 000 ÷ 400 = 25 tours ; 25 × 400 = 10 000 */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        rsLigne(c,T,[{s:'10 km',t:kc(1)},{s:'=',t:kc(3)},{s:`10${N}000 m`,t:kc(4),coul:JA}],528,210,84);
        rsLigne(c,T,[{s:`10${N}000`,t:kc(7)},{s:'÷',t:kc(9)},{s:'400',t:kc(11)},{s:'=',t:kc(12)},{s:'25 tours',t:kc(12),coul:OK}],528,370,80);
        rsLigne(c,T,[{s:'25',t:kc(14)},{s:'×',t:kc(16)},{s:'400',t:kc(17)},{s:'=',t:kc(18)},{s:`10${N}000`,t:kc(18)},{s:'✓ juste !',t:kc(20),coul:OK}],528,530,72);
        return; }
      if(T>=S.de){ /* le défi : 10 km sur la piste de 400 m : combien de tours ? */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i);
        smAStade(c,300,370,560,320,{u:ap(T,kd(11),.5),tour:T>=kd(15)?ap(T,kd(15),.6):0});
        if(T>=kd(15)) etiqCraie(c,'1 tour : 400 m',300,370,48*zz(T,kd(15)),JA);
        if(T>=kd(13)) rsJoueur(c,300,560,1.3,{maillot:'#1c7ed6',peau:'#8d5524'});
        if(T>=kd(7)) etiqCraie(c,'la course : 10 km',820,230,56*zz(T,kd(7)),JA);
        if(T>=kd(19)) etiqCraie(c,'combien de tours ?',820,355,52*zz(T,kd(19)),OK);
        /* la pelouse : deux merles, et Yacine revient, gilet orange et traceuse à peinture */
        c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(640,538,515,32,12); c.fill(); smAMerle(c,720,548,.95,1); smAMerle(c,845,548,.95,-1);
        smATraceuse(c,1030,550,80); smAYacine(c,965,550,.55,T,'bas');
        return; }
      if(T>=S.q2){ /* question 2 : une course sur route de 1 km ; Yacine trace l'arrivée */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i);
        if(T<S.r2){ c.fillStyle='#495057'; c.fillRect(-99,560,611,165); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.setLineDash([40,30]); c.beginPath(); c.moveTo(-99,642); c.lineTo(512,642); c.stroke(); c.setLineDash([]);
          c.fillStyle='#f8f9fa'; c.fillRect(296,560,16,165);
          rsJoueur(c,100,700,1.5,{maillot:'#e03131',peau:'#f1c27d'}); rsJoueur(c,190,660,1.3,{maillot:'#fab005',peau:'#8d5524'});
          smAYacine(c,420,705,.95,T,'bas');
          if(T>=kq(6)) etiqCraie(c,'la course : 1 km',206,120,56*zz(T,kq(6)),JA);
          if(T>=kq(10)) etiqCraie(c,'en cm : ?',206,230,56*zz(T,kq(10)),OK);
          return; }
        rsLigne(c,T,[{s:'1 km',t:kr(2)},{s:'=',t:kr(4)},{s:`1${N}000 m`,t:kr(5),coul:JA}],206,90,60);
        rsLigne(c,T,[{s:'1 m',t:kr(9)},{s:'=',t:kr(10)},{s:'100 cm',t:kr(11),coul:JA}],206,190,60);
        rsLigne(c,T,[{s:`1${N}000`,t:kr(13)},{s:'×',t:kr(13)},{s:'100',t:kr(15)}],206,300,64);
        rsLigne(c,T,[{s:'=',t:kr(16)},{s:`100${N}000 cm`,t:kr(16),coul:OK}],206,390,66);
        if(T>=kr(19)) rsLigne(c,T,[{s:'B :',t:kr(19),coul:RO},{s:'s’arrête aux mètres',t:kr(20),coul:RO}],206,520,44);
        if(T>=kr(23)) rsLigne(c,T,[{s:'C :',t:kr(23),coul:RO},{s:'oublie une colonne',t:kr(24),coul:RO}],206,620,44);
        return; }
      if(T>=S.pi){ /* le piège : déca (10 m, plus grand) et déci (10 cm, plus petit) */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        if(T>=kp(3)) smAMotLettre(c,'déc','a',270,175,96*Math.min(1.1,zz(T,kp(3))),AL_ECART);
        if(T>=kp(5)) smAMotLettre(c,'déc','i',790,175,96*Math.min(1.1,zz(T,kp(5))),BL);
        rsLigne(c,T,[{s:'1 dam',t:kp(9),coul:AL_ECART},{s:'=',t:kp(10)},{s:'10 m',t:kp(10)}],270,290,64);
        if(T>=kp(12)){ alBarre(c,70,370,PG*1,40,{coul:AL_BLANC,u:ap(T,kp(12),.3)}); if(T>=kp(16)) ecrire(c,'1 m',70+PG+20,392,40,AL_BLANC,'left');
          alBarre(c,70,435,PG*10,40,{coul:AL_ECART,u:ap(T,kp(12),.6),txt:'1 dam',taille:40,txtCoul:AL_BLANC}); if(T>=kp(13)) ecrire(c,'plus grand',270,525,54*Math.min(1.1,zz(T,kp(13))),AL_ECART); }
        rsLigne(c,T,[{s:'1 dm',t:kp(18),coul:BL},{s:'=',t:kp(20)},{s:'10 cm',t:kp(23)}],790,290,64);
        if(T>=kp(19)){ alBarre(c,590,370,PD*1,40,{coul:AL_BLANC,u:ap(T,kp(19),.6),txt:T>=kp(22)?'1 m':'',taille:40,txtCoul:AL_BLANC});
          if(T>=kp(20)){ alBarre(c,590,435,PD*.1,40,{coul:BL,u:ap(T,kp(20),.3)}); ecrire(c,'1 dm',590+PD*.1+20,457,40,BL,'left');
            ecrire(c,'= 1/10 de m',590+PD*.1+135,457,40*Math.min(1.1,zz(T,kp(20))),BL,'left'); }
          if(T>=kp(26)) ecrire(c,'plus petit',790,525,54*Math.min(1.1,zz(T,kp(26))),BL); }
        if(T>=kp(27)) etiqCraie(c,'une seule lettre change tout !',528,640,56*zz(T,kp(27)),JA);
        return; }
      if(T>=S.q1){ /* question 1 : Yacine trace la ligne droite du 100 mètres */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i);
        if(T<S.r1){ c.fillStyle='#c0503a'; c.fillRect(-99,560,611,165); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; for(const y of [600,650]){ c.beginPath(); c.moveTo(-99,y); c.lineTo(512,y); c.stroke(); }
          smATraceuse(c,190,712,120,{xLigne:-99}); smAYacine(c,60,712,1.0,T,'bas');
          if(T>=kq(7)) rsCote(c,-60,480,330,'100 m',{u:ap(T,kq(7),.4),dir:-1,ecart:40,taille:54,coul:JA});
          if(T>=kq(9)) etiqCraie(c,'100 m = 1 … ?',206,150,56*zz(T,kq(9)),OK);
          return; }
        rsLigne(c,T,[{s:'hecto',t:kr(2),coul:JA},{s:'=',t:kr(3)},{s:'100',t:kr(4),coul:JA}],206,100,64);
        rsLigne(c,T,[{s:'1 hm',t:kr(5)},{s:'=',t:kr(7)},{s:'100 m',t:kr(8),coul:OK},{s:'✓',t:kr(8),coul:OK}],206,220,64);
        if(T>=kr(10)) rsLigne(c,T,[{s:'A : 1 km',t:kr(10),coul:RO},{s:'=',t:kr(12)},{s:`1${N}000 m`,t:kr(13),coul:RO}],206,380,54);
        if(T>=kr(15)) rsLigne(c,T,[{s:'C : 1 dam',t:kr(15),coul:RO},{s:'=',t:kr(17)},{s:'10 m',t:kr(19),coul:RO}],206,500,54);
        return; }
      if(T>=S.e3){ /* déci, centi, milli : un dixième, un centième, un millième ; 1 m = 10 dm = 100 cm = 1 000 mm */
        const kp=i=>K('04-petits',i);
        smATableau(c,T,{x0:X0,y:40,cw:CW,h:100,taille:58,t:null,coul:i=>(i===4&&T>=kp(5))||(i===5&&T>=kp(8))||(i===6&&T>=kp(11))?BL:(i===3&&T>=kp(4)&&T<kp(5)?JA:null)});
        const xc=i=>X0+i*CW+CW/2;
        if(T>=kp(5)) ecrire(c,'déci',xc(4),190,44*zz(T,kp(5)),BL);
        if(T>=kp(7)) rsFrac(c,1,10,xc(4),285,46,AL_BLANC,{z:Math.min(1.1,zz(T,kp(7)))});
        if(T>=kp(8)) ecrire(c,'centi',xc(5),190,44*zz(T,kp(8)),BL);
        if(T>=kp(10)) rsFrac(c,1,100,xc(5),285,46,AL_BLANC,{z:Math.min(1.1,zz(T,kp(10)))});
        if(T>=kp(11)) ecrire(c,'milli',xc(6),190,44*zz(T,kp(11)),BL);
        if(T>=kp(13)) rsFrac(c,1,'1 000'.replace(' ',N),xc(6),285,46,AL_BLANC,{z:Math.min(1.1,zz(T,kp(13)))});
        rsLigne(c,T,[{s:'1 m',t:kp(14)},{s:'=',t:kp(16)},{s:'10 dm',t:kp(17),coul:BL}],528,450,76);
        rsLigne(c,T,[{s:'=',t:kp(19)},{s:'100 cm',t:kp(19),coul:BL},{s:'=',t:kp(22)},{s:`1${N}000 mm`,t:kp(22),coul:BL}],528,580,76);
        return; }
      if(T>=S.e2){ /* kilo 1 000, hecto 100, déca 10 ; 1 km = 1 000 m ; 1 dam = 10 m */
        const kg=i=>K('03-grands',i);
        smATableau(c,T,{x0:X0,y:40,cw:CW,h:100,taille:58,t:null,coul:i=>(i===0&&T>=kg(3))||(i===1&&T>=kg(5))||(i===2&&T>=kg(7))?JA:null});
        const xc=i=>X0+i*CW+CW/2;
        for(const [i,tn,nom,tv,v] of [[0,kg(3),'kilo',kg(4),`1${N}000`],[1,kg(5),'hecto',kg(6),'100'],[2,kg(7),'déca',kg(8),'10']]){
          if(T>=tn) ecrire(c,nom,xc(i),190,44*zz(T,tn),JA); if(T>=tv) ecrire(c,v,xc(i),270,56*zz(T,tv),AL_BLANC); }
        rsLigne(c,T,[{s:'1 km',t:kg(9)},{s:'=',t:kg(11)},{s:`1${N}000 m`,t:kg(12),coul:OK}],528,430,80);
        rsLigne(c,T,[{s:'1 dam',t:kg(14)},{s:'=',t:kg(16)},{s:'10 m',t:kg(17),coul:OK}],528,570,80);
        return; }
      if(T>=S.e1){ /* le tableau : km hm dam m dm cm mm ; vers la droite, × 10 */
        const kt=i=>K('02-tableau',i);
        if(T>=kt(2)) ecrire(c,'le tableau des unités',528,90,56*zz(T,kt(2)),JA);
        smATableau(c,T,{x0:X0,y:180,cw:CW,h:120,taille:66,t:[kt(3),kt(4),kt(5),kt(6),kt(7),kt(8),kt(9)]});
        if(T>=kt(10)) smAFleche(c,60,1000,420,ap(T,kt(10),1.2),JA,7);
        if(T>=kt(13)) etiqCraie(c,'vers la droite',528,420,50*zz(T,kt(13)),JA);
        if(T>=kt(17)) smAFois10(c,T,kt(17),X0,CW,500,50);
        return; }
      if(T>=S.sit-.35){ /* Yacine, sa traceuse, le stade : la ligne droite du 100 m, la piste de 400 m, le saut en longueur */
        const ks=i=>K('01-situation',i);
        smATraceuse(c,230,712,130,{xLigne:-99});
        smAYacine(c,110,712,1.25,T,T>=ks(12)&&T<ks(29)?'montre':'bas');
        if(T>=ks(5)) etiqCraie(c,'traceur de stades',800,60,54*zz(T,ks(5)),JA);
        smAStade(c,800,330,600,330,{u:ap(T,ks(10),.5),ldroite:T>=ks(13)?ap(T,ks(13),.8):0,tour:T>=ks(19)?ap(T,ks(19),.6):0});
        if(T>=ks(16)) etiqCraie(c,'100 m',800,555,50*zz(T,ks(16)),JA);
        if(T>=ks(21)) etiqCraie(c,'400 m',800,330,50*zz(T,ks(21)),JA);
        if(T>=ks(24)){ const u=ap(T,ks(24),.4); c.save(); c.globalAlpha=u; c.fillStyle='#e9d8a6'; c.strokeStyle='#a17a2c'; c.lineWidth=4; c.beginPath(); c.roundRect(960,520,140,80,8); c.fill(); c.stroke();
          c.strokeStyle='#f8f9fa'; c.lineWidth=4; for(const x of [985,1015,1045,1075]){ c.beginPath(); c.moveTo(x,526); c.lineTo(x,594); c.stroke(); } c.restore(); }
        smAMerle(c,430,712,.95,1); smAMerle(c,565,712,.95,1);
        if(T>=ks(32)) etiqCraie(c,'juste au cm près',860,660,44*Math.min(1.15,zz(T,ks(32))),OK);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL) : dans la fin (« Entraîne-toi… »), la main gauche, levée au repos, sortait par le bord gauche de l'écran ;
     ici elle redescend près du corps, à la hanche (la main droite garde son geste, loin du cadre blanc) */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
/* Une flèche de craie horizontale de x1 vers x2 (tracée de u = 0 à 1), pointe au bout */
function smAFleche(c,x1,x2,y,u=1,coul=AL_TOTAL,lw=8){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, s=Math.sign(x2-x1);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x,y); c.stroke();
  c.beginPath(); c.moveTo(x+s*8,y); c.lineTo(x-s*24,y-18); c.lineTo(x-s*24,y+18); c.closePath(); c.fill(); }
