/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 05 : « Problèmes de longueurs » (aire_longueur_probleme), ceinture verte, 23/12/2026.
   Voix : manim/voix/6e-longueur-probleme.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Lucie, couturière (chemisier rose, mètre ruban au cou, ciseaux) : un rouleau de 5 m, une robe 1,35 m ; 3 × 1,35 = 4,05 m ;
   reste 5 − 4,05 = 0,95 m = 95 cm ; on vérifie que c'est raisonnable.
   Q1 → A (4 × 0,6 = 2,4 m) ; piège : 2 m − 120 cm → 200 − 120 = 80 cm ; Q2 → C (300 − 225 = 75 cm) ; défi : 13 laisses, reste 1,6 m.
   ⛔ Longueurs JUSTES (alVerifier) : 180 px/m pour le rouleau, 300 px/m au piège, 1,5 px/cm en Q2. Pendant une question, AUCUN dessin
   à l'échelle qui donnerait la réponse. x < 512. Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* Lucie, couturière : chemisier rose, cheveux longs, mètre ruban jaune autour du cou, ciseaux à la main */
function smALucie(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#3b2a10',coiffure:'long',haut:'#e64980',bas:'#364fc7',chaussures:'#862e2e',bras,T,
  tete:c=>{ c.strokeStyle='#fcc419'; c.lineWidth=9; c.lineCap='butt'; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-26,-150); c.moveTo(30,-250); c.lineTo(26,-160); c.stroke();
    c.strokeStyle='#5c3d00'; c.lineWidth=1.5; for(let k=0;k<8;k++){ c.beginPath(); c.moveTo(-34,-240+k*11); c.lineTo(-28,-240+k*11); c.moveTo(26,-240+k*10); c.lineTo(32,-240+k*10); c.stroke(); } },
  outil:(c,x,y)=>{ c.strokeStyle='#adb5bd'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+34,y-38); c.moveTo(x+4,y-6); c.lineTo(x+42,y-22); c.stroke();
    c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.arc(x-8,y+8,8,0,7); c.arc(x+4,y+12,8,0,7); c.stroke(); }}); }
/* Un morceau de tissu à pois (vu à plat) : coin (x, y), w × h */
function smATissu(c,x,y,w,h,{coul='#4dabf7',pois='#d0ebff',alpha=1,u=1}={}){ if(u<=0||alpha<=0) return; const W=w*Math.min(1,u); c.save(); c.globalAlpha=alpha;
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.rect(x,y,W,h); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(x,y,W,h); c.clip(); c.fillStyle=pois; for(let i=0;i*22<W+22;i++) for(let j=0;j*22<h+22;j++){ c.beginPath(); c.arc(x+11+i*22+(j%2)*11,y+11+j*22,4,0,7); c.fill(); } c.restore(); c.restore(); }
/* Une robe sur son cintre : haut au centre (x, y), taille s */
function smARobe(c,x,y,s=1,coul='#f783ac'){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-18); c.lineTo(0,-30); c.arc(8,-30,8,Math.PI,0); c.stroke();
  c.beginPath(); c.moveTo(-50,0); c.lineTo(50,0); c.stroke(); c.fillStyle=coul; c.strokeStyle='#a61e4d'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-26,0); c.lineTo(26,0); c.lineTo(22,50); c.lineTo(60,150); c.lineTo(-60,150); c.lineTo(-22,50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff0f6'; c.fillRect(-22,46,44,8); c.restore(); }
/* Un sac en tissu (anses) : bas au centre (x, yBas), largeur w */
function smASacTissu(c,x,yBas,w,coul='#20c997'){ const h=w*.8; c.strokeStyle='#087f5b'; c.lineWidth=6; c.beginPath(); c.arc(x,yBas-h,w*.28,Math.PI,0); c.stroke();
  c.fillStyle=coul; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,10); c.fill(); c.stroke(); }
/* Un coussin carré (bourré, coins pincés) : centre (x, y), côté w */
function smACoussin(c,x,y,w,coul='#ffd43b'){ c.fillStyle=coul; c.strokeStyle='#a16207'; c.lineWidth=4; const d=w/2;
  c.beginPath(); c.moveTo(x-d,y-d); c.quadraticCurveTo(x,y-d*.7,x+d,y-d); c.quadraticCurveTo(x+d*.7,y,x+d,y+d); c.quadraticCurveTo(x,y+d*.7,x-d,y+d); c.quadraticCurveTo(x-d*.7,y,x-d,y-d); c.fill(); c.stroke();
  c.fillStyle='#a16207'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
/* Un chien assis, calme (vu de profil, tourné vers la gauche) : pattes en (x, yBas), taille s (1 → ≈ 150 px de haut) */
function smAChien(c,x,yBas,s=1,coul='#c08550',T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=4;
  c.beginPath(); c.ellipse(30,-55,52,42,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-14,-60,26,60,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(52,-30,34,30,10); c.fill(); c.stroke();
  const q=Math.sin(T*3)*.25; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(78,-70); c.quadraticCurveTo(108,-96,104+Math.cos(q)*10,-120); c.stroke(); c.lineWidth=4;
  c.beginPath(); c.ellipse(-12,-112,34,30,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-40,-104,18,12,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-56,-106,6,0,7); c.fill(); c.beginPath(); c.arc(-18,-120,5,0,7); c.fill();
  c.fillStyle='#8c5a2b'; c.beginPath(); c.ellipse(6,-128,12,26,.5,0,7); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-26,-86); c.lineTo(10,-82); c.stroke(); c.restore(); }
/* Une laisse (sangle) enroulée : centre (x, y), couleur */
function smALaisse(c,x,y,coul='#e03131'){ c.strokeStyle=coul; c.lineWidth=9; for(let k=0;k<3;k++){ c.beginPath(); c.ellipse(x,y,40-k*8,24-k*5,0,0,7); c.stroke(); }
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x+34,y-9,22,18,4); c.fill(); }

/* rsLigne avec un peu plus d'air entre les morceaux, et un « pop » plus doux : le « = » ne touche jamais le résultat qui grossit */
function smALigne(c,T,items,x,y,taille,coul=AL_BLANC){
  c.font=`800 ${taille}px "Segoe UI"`; const g=taille*.42;
  const ws=items.map(it=>(c.font=`800 ${taille}px "Segoe UI"`,c.measureText(it.s).width));
  const W=ws.reduce((a,b)=>a+b,0)+g*(items.length-1); let xx=x-W/2;
  items.forEach((it,i)=>{ const w=ws[i], cx=xx+w/2; xx+=w+g; if(it.t!=null&&T<it.t) return;
    const z=it.t!=null?Math.min(1.06,alZ(T,it.t)):1; ecrire(c,it.s,cx,y,taille*z,it.coul||coul); });
  return W; }

FILMS['longueur-probleme']=function(outils){
  const DUR={'00-garde':10.605,'01-situation':13.82,'02-multiplier':15.09,'03-reste':12.91,'04-raisonnable':8.08,'05-question':20.64,'05b-reponse':15.345,
    '06-piege':18.03,'07-question':23.035,'07b-reponse':22.03,'08-defi':18.845,'08b-correction':20.17,'09-finale':14.305,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T;
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const KR=180, KP=300, KQ=1.5, WR=5*KR, WROBE=1.35*KR;
  alVerifier(KR,[[WR,5,'rouleau'],[WROBE,1.35,'robe'],[3*WROBE,4.05,'3 robes'],[WR-3*WROBE,.95,'reste'],[4*.6*KR,2.4,'4 coussins']],'lucie rouleau');
  alVerifier(KP,[[600,2,'ruban'],[360,1.2,'120 cm'],[240,.8,'80 cm']],'lucie piège'); alVerifier(KQ,[[450,300,'galon'],[337.5,225,'5 morceaux'],[112.5,75,'reste']],'lucie Q2');
  const CR=['#f783ac','#da77f2','#4dabf7'];
  /* le rouleau de 5 m déroulé, de x à x + 900, avec ses robes découpées (n) et le reste */
  const rouleau=(c,T,x,y,h,{n=0,tn=[],grise=false,u=1}={})=>{ smATissu(c,x,y,WR,h,{coul:grise?'#495057':'#4dabf7',pois:grise?'#868e96':'#d0ebff',u});
    for(let i=0;i<n;i++){ const t=tn[i]; if(t!=null&&T<t) continue; smATissu(c,x+i*WROBE,y,WROBE,h,{coul:CR[i],pois:'#fff0f6',alpha:t!=null?ap(T,t,.3):1}); } };

  const film=filmAlgebreP(outils,{ DUR, titre:'Problèmes de longueurs', ceinture:3,
    mini:'3 robes dans 5\u00a0m\u00a0:<br>quel reste\u00a0?', tMini:S=>S.e2+9.6,
    questions:[
      { choix:['2,4 m','4,6 m','24 m'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Lucie coud 4 coussins.'),d('Chacun demande 0,6 mètre de tissu.'),d('Combien de tissu en tout ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('4 × 0,6 = 2,4 m.',r(2),r(2),r(4),r(5),r(5),r(6))]; } },
      { choix:['2,55 m','225 cm','75 cm'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Lucie a 3 mètres'),d('de galon doré.'),d('Elle coupe 5 morceaux'),d('de 45 centimètres.'),d('Combien de galon'),d('reste‑t‑il ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('300 − 225 = 75 cm.',r(16),r(16),r(18),r(19),r(19),r(20))]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : convertir, enchaîner les étapes, vérifier */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(6),'1. je convertis'],[kf(11),'1. je convertis dans la même unité']],T,528,200,58,JA);
        alProg(c,[[kf(13),'2. j’enchaîne les étapes :']],T,528,320,58,BL);
        smALigne(c,T,[{s:'×',t:kf(16),coul:OK},{s:'+',t:kf(17),coul:OK},{s:'−',t:kf(18),coul:OK}],528,420,90);
        alProg(c,[[kf(21),'3. je vérifie :'],[kf(26),'3. je vérifie : c’est raisonnable ?']],T,528,560,58,AL_ECART);
        return; }
      if(T>=S.co){ /* correction : 13 × 1,8 = 23,4 m ; 14 × 1,8 = 25,2 m, trop ; reste 1,6 m */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        smALigne(c,T,[{s:'13 × 1,8',t:kc(4)},{s:'=',t:kc(7)},{s:'23,4 m',t:kc(7),coul:OK},{s:'✓',t:kc(8),coul:OK}],528,200,76);
        smALigne(c,T,[{s:'14 × 1,8',t:kc(9)},{s:'=',t:kc(11)},{s:'25,2 m',t:kc(11),coul:RO},{s:'trop !',t:kc(14),coul:RO}],528,320,76);
        if(T>=kc(15)) etiqCraie(c,'13 laisses',528,435,62*zz(T,kc(15)),JA);
        smALigne(c,T,[{s:'25',t:kc(20)},{s:'−',t:kc(21)},{s:'23,4',t:kc(22)},{s:'=',t:kc(23)},{s:'1,6 m',t:kc(23),coul:OK}],528,560,80);
        return; }
      if(T>=S.de){ /* le défi : des laisses pour un refuge de chiens */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i);
        /* Lucie revient, petite, à gauche ; le sol du refuge ; deux grands chiens calmes */
        c.fillStyle='#8c6239'; c.fillRect(-95,560,625,12);
        smALucie(c,-30,560,.8,T,'bas');
        if(T>=kd(10)){ smAChien(c,160,560,1.15,'#c08550',T); smAChien(c,380,560,1.05,'#495057',T); etiqCraie(c,'le refuge',270,285,50*zz(T,kd(10)),AL_BLANC); }
        if(T>=kd(14)) smALaisse(c,615,300,'#e03131');
        if(T>=kd(16)) etiqCraie(c,'1 laisse : 1,8 m',915,300,52*zz(T,kd(16)),JA);
        if(T>=kd(22)){ c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=4; c.beginPath(); c.ellipse(615,430,46,46,0,0,7); c.fill(); c.stroke(); c.fillStyle='#862e2e'; c.beginPath(); c.arc(615,430,14,0,7); c.fill(); }
        if(T>=kd(24)) etiqCraie(c,'le rouleau : 25 m',915,430,52*zz(T,kd(24)),JA);
        if(T>=kd(28)) etiqCraie(c,'? laisses',665,535,50*zz(T,kd(28)),OK);
        if(T>=kd(33)) etiqCraie(c,'? m restent',950,535,50*zz(T,kd(33)),OK);
        return; }
      if(T>=S.q2){ /* question 2 : 3 m de galon doré, 5 morceaux de 45 cm ; réponse : 300 − 225 = 75 cm, à l'échelle 1,5 px/cm */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i);
        if(T<S.r2){ smALucie(c,30,705,1.0,T,'montre');
          if(T>=kq(6)){ c.strokeStyle='#fcc419'; c.lineWidth=12; for(let k=0;k<4;k++){ c.beginPath(); c.ellipse(330,250,80-k*16,56-k*11,0,0,7); c.stroke(); } }
          if(T>=kq(3)) etiqCraie(c,'galon : 3 m',300,110,54*zz(T,kq(3)),JA);
          if(T>=kq(10)) for(let i=0;i<5;i++){ const ti=kq(10)+i*.12; if(T>=ti){ c.strokeStyle='#fcc419'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(230+i*48,400); c.lineTo(250+i*48,460); c.stroke(); } }
          if(T>=kq(10)) etiqCraie(c,'5 morceaux',330,520,44*zz(T,kq(10)),AL_BLANC);
          if(T>=kq(13)) etiqCraie(c,'de 45 cm',330,575,44*zz(T,kq(13)),AL_BLANC);
          if(T>=kq(18)) etiqCraie(c,'? cm restent',330,665,50*zz(T,kq(18)),OK);
          return; }
        smALigne(c,T,[{s:'3 m',t:kr(4)},{s:'=',t:kr(6)},{s:'300 cm',t:kr(6),coul:JA}],206,80,58);
        smALigne(c,T,[{s:'5 ×',t:kr(10)},{s:'45',t:kr(12)},{s:'=',t:kr(13)},{s:'225',t:kr(13),coul:AL_ECART}],206,170,58);
        smALigne(c,T,[{s:'300 −',t:kr(16)},{s:'225',t:kr(18)},{s:'=',t:kr(19)},{s:'75 cm',t:kr(19),coul:OK}],206,260,58);
        if(T>=kr(4)){ const x=-60, y=320; alBarre(c,x,y,300*KQ,50,{coul:'#fcc419',u:ap(T,kr(4),.5)});
          if(T>=kr(13)) for(let i=0;i<5;i++) alEcart(c,x+i*45*KQ,y,45*KQ,50,{alpha:1});
          if(T>=kr(19)) ecrire(c,'75',x+225*KQ+75*KQ/2,y+25,34,OK); }
        if(T>=kr(21)) smALigne(c,T,[{s:'A :',t:kr(21),coul:RO},{s:'un seul morceau',t:kr(22),coul:RO},{s:'✗',t:kr(25),coul:RO}],206,470,46);
        if(T>=kr(26)) etiqCraie(c,'B : ce qui est coupé ✗',206,560,44*zz(T,kr(26)),RO);
        if(T>=kr(32)) etiqCraie(c,'pas ce qui reste',206,640,44*zz(T,kr(32)),RO);
        return; }
      if(T>=S.pi){ /* le piège : 2 m − 120 cm : on convertit d'abord ; 200 − 120 = 80 cm */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), x=228, y=160;
        if(T>=kp(4)){ smATissu(c,x,y,2*KP,60,{coul:'#be4bdb',pois:'#f3d9fa',u:ap(T,kp(4),.6)}); }
        if(T>=kp(6)){ rsCote(c,x,x+2*KP,y-28,'',{dir:-1}); etiqCraie(c,'2 m',x-80,y+30,50,JA); }
        if(T>=kp(11)){ c.strokeStyle=RO; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.moveTo(x+1.2*KP,y-20); c.lineTo(x+1.2*KP,y+80); c.stroke(); c.setLineDash([]);
          rsCote(c,x,x+1.2*KP,y+110,'120 cm',{dir:1,ecart:40,taille:46,coul:AL_ECART}); }
        if(T>=kp(17)){ const W=smALigne(c,T,[{s:'2 − 120',t:kp(17),coul:RO}],270,385,70); alBarreTrait(c,T,kp(17)+.3,270,385,W+30); }
        if(T>=kp(21)) etiqCraie(c,'je convertis d’abord',790,385,50*zz(T,kp(21)),JA);
        smALigne(c,T,[{s:'2 m',t:kp(23)},{s:'=',t:kp(25)},{s:'200 cm',t:kp(25),coul:JA}],528,490,72);
        smALigne(c,T,[{s:'200 − 120',t:kp(27)},{s:'=',t:kp(30)},{s:'80 cm',t:kp(30),coul:OK}],528,620,80);
        if(T>=kp(30)) rsCote(c,x+1.2*KP,x+2*KP,y+110,'80 cm',{dir:1,ecart:40,taille:46,coul:OK,u:ap(T,kp(30),.4)});
        return; }
      if(T>=S.q1){ /* question 1 : 4 coussins, 0,6 m chacun ; réponse : 4 × 0,6 = 2,4 m, à l'échelle 180 px/m */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i);
        if(T<S.r1){ smALucie(c,30,705,1.0,T,'montre');
          for(let i=0;i<4;i++){ const ti=kq(3)+i*.12; if(T>=ti) smACoussin(c,285+(i%2)*145,300+Math.floor(i/2)*150,120,['#ffd43b','#ff922b','#69db7c','#74c0fc'][i]); }
          if(T>=kq(3)) etiqCraie(c,'4 coussins',357,120,54*zz(T,kq(3)),JA);
          if(T>=kq(7)) etiqCraie(c,'chacun : 0,6 m',335,560,44*zz(T,kq(7)),AL_BLANC);
          if(T>=kq(13)) etiqCraie(c,'en tout : ? m',335,650,48*zz(T,kq(13)),OK);
          return; }
        for(let i=0;i<4;i++) smATissu(c,-60+i*.6*KR,120,.6*KR,60,{coul:['#ffd43b','#ff922b','#69db7c','#74c0fc'][i],pois:'#fff9db',alpha:ap(T,kr(2)+i*.1,.3)});
        if(T>=kr(5)) rsCote(c,-60,-60+2.4*KR,220,'2,4 m',{dir:1,ecart:40,taille:46,coul:OK,u:ap(T,kr(5),.4)});
        smALigne(c,T,[{s:'4 ×',t:kr(2)},{s:'0,6',t:kr(4)},{s:'=',t:kr(5)},{s:'2,4 m',t:kr(5),coul:OK}],206,370,72);
        if(T>=kr(7)) smALigne(c,T,[{s:'B :',t:kr(7),coul:RO},{s:'4 + 0,6 ✗',t:kr(8),coul:RO}],206,480,54);
        if(T>=kr(15)) smALigne(c,T,[{s:'C :',t:kr(15),coul:RO},{s:'24 m ✗',t:kr(19),coul:RO}],206,575,54);
        if(T>=kr(27)) etiqCraie(c,'une piscine !',206,660,46*zz(T,kr(27)),RO);
        return; }
      if(T>=S.e3){ /* vérifier : le reste est plus petit que le rouleau, et plus petit qu'une robe */
        const kv=i=>K('04-raisonnable',i), x=80;
        if(T>=kv(4)) ecrire(c,'je vérifie',528,80,56*zz(T,kv(4)),JA);
        smATissu(c,x,170,WR,50,{coul:'#4dabf7',pois:'#d0ebff'}); ecrire(c,'rouleau',x,140,40,AL_BLANC,'left');
        smATissu(c,x,300,WROBE,50,{coul:CR[0],pois:'#fff0f6'}); smATissu(c,x,430,WR-3*WROBE,50,{coul:'#20c997',pois:'#c3fae8'});
        if(T>=kv(6)) ecrire(c,'reste',x,400,40,'#20c997','left');
        if(T>=kv(12)) etiqCraie(c,'reste < rouleau ✓',760,330,48*zz(T,kv(12)),OK);
        if(T>=kv(17)) etiqCraie(c,'reste < 1 robe ✓',760,455,48*zz(T,kv(17)),OK);
        if(T>=kv(14)) ecrire(c,'1 robe',x,270,40,CR[0],'left');
        if(T>=kv(19)) etiqCraie(c,'C’est raisonnable !',528,610,62*zz(T,kv(19)),JA);
        return; }
      if(T>=S.e2){ /* le reste : 5 − 4,05 = 0,95 m = 95 cm ; assez pour un petit sac */
        const kr=i=>K('03-reste',i), x=80;
        rouleau(c,T,x,110,70,{n:3,grise:false}); smATissu(c,x,110,3*WROBE,70,{coul:'#495057',pois:'#868e96',alpha:ap(T,kr(4),.5)});
        if(T>=kr(4)){ c.strokeStyle='#20c997'; c.lineWidth=7; c.strokeRect(x+3*WROBE,110,WR-3*WROBE,70); }
        smALigne(c,T,[{s:'5',t:kr(5)},{s:'−',t:kr(6)},{s:'4,05',t:kr(7)},{s:'=',t:kr(8)},{s:'0,95 m',t:kr(8),coul:OK}],528,320,84);
        smALigne(c,T,[{s:'0,95 m',t:kr(10)},{s:'=',t:kr(10)},{s:'95 cm',t:kr(11),coul:OK}],528,450,76);
        if(T>=kr(13)){ smASacTissu(c,760,680,120); etiqCraie(c,'assez pour un petit sac',360,600,50*zz(T,kr(13)),'#20c997'); }
        return; }
      if(T>=S.e1){ /* 3 robes : 1,35 + 1,35 + 1,35 = 3 × 1,35 = 4,05 m, à l'échelle sur le rouleau */
        const km=i=>K('02-multiplier',i), x=80;
        rouleau(c,T,x,110,70,{n:3,tn:[km(3),km(5),km(7)]});
        rsCote(c,x,x+WR,80,'',{coul:AL_BLANC}); ecrire(c,'5 m',x+WR/2,48,44,AL_BLANC);
        for(let i=0;i<3;i++) if(T>=[km(3),km(5),km(7)][i]) ecrire(c,'1,35',x+i*WROBE+WROBE/2,145,36,'#212529');
        smALigne(c,T,[{s:'1,35',t:km(3)},{s:'+',t:km(4)},{s:'1,35',t:km(5)},{s:'+',t:km(6)},{s:'1,35',t:km(7)}],528,310,76);
        smALigne(c,T,[{s:'3 ×',t:km(11)},{s:'1,35',t:km(13)},{s:'=',t:km(14)},{s:'4,05 m',t:km(14),coul:OK}],528,430,84);
        if(T>=km(14)) rsCote(c,x,x+3*WROBE,215,'4,05 m',{dir:1,ecart:0,taille:0,coul:OK,u:ap(T,km(14),.4)});
        if(T>=km(18)) etiqCraie(c,'✓ assez de tissu !',528,560,58*zz(T,km(18)),OK);
        return; }
      if(T>=S.sit-.35){ /* Lucie dans son atelier : une robe, un sac, une laisse et son chien ; le rouleau de 5 m */
        const ks=i=>K('01-situation',i);
        smALucie(c,70,705,1.25,T,T>=ks(19)&&T<ks(24)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'couturière',110,180,52*zz(T,ks(6)),JA);
        if(T>=ks(10)) smARobe(c,380,140,1.1);
        if(T>=ks(12)) smASacTissu(c,620,330,130);
        if(T>=ks(16)){ smAChien(c,860,330,1.1,'#c08550',T); smALaisse(c,1030,280); }
        c.fillStyle='#8c6239'; c.fillRect(200,640,920,20); c.fillRect(220,660,20,60); c.fillRect(1080,660,20,60);
        if(T>=ks(20)) smATissu(c,210,580,WR,56,{coul:'#4dabf7',pois:'#d0ebff',u:ap(T,ks(20),.8)});
        /* « 5 m » au mot « 5 mètres » : la cote du rouleau entier, en haut ; la robe : une cote rose juste au-dessus du seul morceau rose */
        if(T>=ks(24)){ rsCote(c,210,210+WR,450,'',{coul:JA,u:ap(T,ks(24),.3)}); etiqCraie(c,'5 m',210+WR/2,410,48*zz(T,ks(24)),JA); }
        if(T>=ks(28)){ smATissu(c,210,580,WROBE,56,{coul:CR[0],pois:'#fff0f6',alpha:ap(T,ks(28),.4)}); rsCote(c,210,210+WROBE,545,'',{coul:CR[0],u:ap(T,ks(28),.3)}); }
        if(T>=ks(30)) etiqCraie(c,'1 robe : 1,35 m',372,503,42*zz(T,ks(30)),CR[0]);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL) : dans la fin (« Entraîne-toi… »), la main gauche, levée au repos, sortait par le bord gauche de l'écran ;
     ici elle redescend près du corps, à la hanche (la main droite garde son geste, loin du cadre blanc) */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
