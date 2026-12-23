/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 04 : « Comparer des longueurs » (aire_longueur_comparer), ceinture verte, 23/12/2026.
   Voix : manim/voix/6e-longueur-comparer.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Clara, entraîneuse d'athlétisme (survêtement violet, sifflet, chronomètre) : concours de saut en longueur, chaque juge a noté dans
   une unité ; tout en cm (470, 465, 408) ; en m avec le même nombre de décimales (4,70 > 4,65).
   Q1 → A (Lou, 135 cm) ; piège : 4,65 < 4,70 ; Q2 → B (75 cm, 790 mm, 0,8 m) ; défi : 200 < 205 < 210 < 215.
   ⛔ Barres JUSTES (alVerifier) : 2 px/cm pour les sauts, 3 px/cm en Q1, 5 px/cm en Q2. Pendant une question, AUCUN dessin
   à l'échelle (il donnerait la réponse) : les élastiques sont enroulés. x < 512. Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* Clara, entraîneuse : survêtement violet à bandes blanches, chignon, sifflet au cou, chronomètre à la main */
function smAClara(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#a0522d',coiffure:'chignon',haut:'#7048e8',bas:'#5f3dc4',chaussures:'#f8f9fa',bras,T,
  tete:c=>{ c.fillStyle='#f8f9fa'; c.fillRect(-44,-200,88,7); c.fillRect(-26,-135,6,125); c.fillRect(20,-135,6,125);
    c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.moveTo(-14,-250); c.lineTo(0,-212); c.lineTo(14,-250); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-8,-216,16,10,3); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(x+14,y-22,20,0,7); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.fillRect(x+10,y-50,8,8); c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(x+14,y-22); c.lineTo(x+14+Math.cos(T*3)*14,y-22+Math.sin(T*3)*14); c.stroke(); }}); }
/* Le sautoir : la piste d'élan rouge, la planche blanche, le bac à sable ; (x, yBas) le bas gauche, w de long */
function smASautoir(c,x,yBas,w){ const h=70; c.fillStyle='#c0503a'; c.fillRect(x,yBas-h,w*.45,h); c.fillStyle='#f8f9fa'; c.fillRect(x+w*.45,yBas-h,14,h);
  c.fillStyle='#e9d8a6'; c.strokeStyle='#a17a2c'; c.lineWidth=4; c.beginPath(); c.roundRect(x+w*.45+14,yBas-h-10,w*.55-14,h+10,10); c.fill(); c.stroke();
  c.fillStyle='rgba(161,122,44,.5)'; for(const k of [.62,.7,.8]){ c.beginPath(); c.ellipse(x+w*k,yBas-h/2,14,8,0,0,7); c.fill(); } }
/* Une carte de juge (planchette blanche) avec un texte */
function smACarte(c,s,x,y,taille=48,coul='#1f3b2c'){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+40, h=taille*1.5;
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,10); c.fill(); c.stroke(); ecrire(c,s,x,y+2,taille,coul); return w; }
/* Un nombre décimal aligné sur sa virgule (x = la virgule) ; dec en couleur ; ajout = les chiffres ajoutés (en vert) */
function smADecimal(c,ent,dec,x,y,taille,coul=AL_BLANC,{ajout='',coulA=AL_OK,z=1}={}){ if(z<=0) return; const t=taille*z;
  ecrire(c,ent,x-t*.08,y,t,coul,'right'); ecrire(c,',',x,y+t*.12,t,coul); c.font=`800 ${t}px "Segoe UI"`; const wd=c.measureText(dec).width;
  ecrire(c,dec,x+t*.16,y,t,coul,'left'); if(ajout) ecrire(c,ajout,x+t*.16+wd,y,t,coulA,'left'); }
/* Un chat roux, assis, calme, posé au sol : (x, yBas) ; la queue enroulée devant les pattes ; dir = 1 regarde à droite */
function smAChat(c,x,yBas,s=1,dir=1){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const R='#f08c00', B='#7a3e00'; c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4;
  c.beginPath(); c.ellipse(-4,-46,36,46,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#c25e00'; c.lineWidth=5; for(const [a,b] of [[-30,-60],[-34,-40],[-30,-20]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+16,b+4); c.stroke(); }
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4; for(const px of [8,24]){ c.beginPath(); c.roundRect(px,-44,14,44,7); c.fill(); c.stroke(); }
  c.lineWidth=17; c.strokeStyle=B; c.beginPath(); c.moveTo(-34,-8); c.quadraticCurveTo(0,12,44,-6); c.stroke(); c.lineWidth=10; c.strokeStyle=R; c.stroke();
  c.fillStyle=R; c.strokeStyle=B; c.lineWidth=4; for(const [a,b,d] of [[0,-118,18],[26,-122,40]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+8,b-26); c.lineTo(d,b+2); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(20,-100,28,0,7); c.fill(); c.stroke();
  for(const ex of [11,29]){ c.fillStyle='#94d82d'; c.beginPath(); c.ellipse(ex,-104,5,7,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex,-104,1.8,6,0,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(16,-93); c.lineTo(24,-93); c.lineTo(20,-88); c.closePath(); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=2; for(const [a,b] of [[-6,-94],[-6,-86],[46,-94],[46,-86]]){ c.beginPath(); c.moveTo(20+(a<20?-8:8),-89); c.lineTo(a,b); c.stroke(); }
  c.restore(); }
/* Un élastique d'entraînement enroulé (pas à l'échelle) : centre (x, y), couleur */
function smAElastique(c,x,y,coul){ c.strokeStyle=coul; c.lineWidth=10; for(let k=0;k<3;k++){ c.beginPath(); c.ellipse(x,y,46-k*9,30-k*6,.2,0,7); c.stroke(); }
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x+40,y-8,26,16,5); c.fill(); }

FILMS['longueur-comparer']=function(outils){
  const DUR={'00-garde':8.57,'01-situation':12.55,'02-convertir':23.155,'03-ranger':14.345,'04-virgule':19.84,'05-question':18.35,'05b-reponse':18.82,
    '06-piege':17.9,'07-question':37.305,'07b-reponse':19.465,'08-defi':16.035,'08b-correction':28.76,'09-finale':14.59,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, OR=AL_ECART, N='\u00a0';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const KS=2, K1=3, K2=5;
  alVerifier(KS,[[940,470,'Léo'],[930,465,'Inès'],[816,408,'Sam']],'clara sauts'); alVerifier(K1,[[405,135,'Lou'],[390,130,'Zoé'],[384,128,'Max']],'clara Q1');
  alVerifier(K2,[[375,75,'75 cm'],[395,79,'790 mm'],[400,80,'0,8 m']],'clara Q2');
  const COUL={leo:'#4dabf7',ines:'#f783ac',sam:'#ffd43b'};

  const film=filmAlgebreP(outils,{ DUR, titre:'Comparer des longueurs', ceinture:3,
    mini:'Le plus loin\u00a0:<br>4,65\u00a0m ou 4,7\u00a0m\u00a0?', tMini:S=>S.e2+9,
    questions:[
      { choix:['Lou','Zoé','Max'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Au saut en hauteur :'),d('Lou passe 1,35 mètre,'),d('Zoé 1 300 millimètres,'),d('et Max 128 centimètres.'),d('Qui saute le plus haut ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('En cm :',r(2),r(3)),ph('Lou 135, Zoé 130,',r(4),r(5),r(6),r(7)),ph('Max 128.',r(8),r(9))]; } },
      { choix:['0,8 m ; 75 cm ; 790 mm','75 cm ; 790 mm ; 0,8 m','790 mm ; 0,8 m ; 75 cm'].map(s=>`<span class="long">${s.replace(/ (?=[a-z;])/g,N)}</span>`), bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const q=i=>K('07-question',i);
          return [ph('Clara range trois élastiques',q(1),q(2),q(3),q(4)),ph('d’entraînement,',q(5)),ph('du plus court au plus long :',q(6),q(7),q(8),q(9),q(10),q(11),q(11)),
            ph('0,8 m, 75 cm, 790 mm.',q(12),q(13),q(14),q(14),q(16),q(16)),ph('Quel est le bon ordre ?',q(18),q(19),q(20),q(21),q(22),q(22))]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('En cm : 80, 79 et 75.',r(2),r(3),r(3),r(7),r(11),r(12),r(13)),ph('75, puis 79, puis 80.',r(20),r(21),r(22),r(23),r(24))]; } } ],
    dessiner(c,T,S){ S0=S;
      /* la carte « Ce que tu as appris » : décalée à droite, la fenêtre du décor reste libre */
      outils.legende.style.transform=T>=S.ap?'translateX(150px)':'';
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(11),'1. j’écris tout'],[kf(16),'1. j’écris tout dans la même unité']],T,528,180,58,JA);
        alProg(c,[[kf(19),'2. je compare'],[kf(21),'2. je compare les nombres']],T,528,285,58,OK);
        alProg(c,[[kf(25),'3. avec des virgules :']],T,528,390,58,BL);
        alProg(c,[[kf(29),'même nombre'],[kf(32),'même nombre de chiffres']],T,528,480,58,BL);
        alProg(c,[[kf(33),'après la virgule']],T,528,560,58,BL);
        if(T>=kf(35)){ smADecimal(c,'4','7',420,650,72,AL_BLANC,{ajout:'0'}); smADecimal(c,'4','65',700,650,72); }
        return; }
      if(T>=S.co){ /* correction : tout en cm ; l'ordre 200 < 205 < 210 < 215 */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        if(T>=kc(1)) ecrire(c,'tout en cm',528,140,50*zz(T,kc(1)),JA);
        const lig=(y,a,ta,b,tb)=>rsLigne(c,T,[{s:a,t:ta},{s:'=',t:tb},{s:b,t:tb,coul:OK}],528,y,66);
        lig(215,'2,05 m',kc(4),'205 cm',kc(6)); lig(293,'215 cm',kc(7),'215 cm',kc(9)); lig(371,`2${N}100 mm`,kc(10),'210 cm',kc(13));
        rsLigne(c,T,[{s:'0,002 km',t:kc(15)},{s:'=',t:kc(17)},{s:'2 m',t:kc(18)},{s:'=',t:kc(20)},{s:'200 cm',t:kc(20),coul:OK}],528,449,66);
        if(T>=kc(21)){ const L=[['0,002 km',kc(22)],['2,05 m',kc(24)],[`2${N}100 mm`,kc(26)],['215 cm',kc(29)]], TL=58, G=50; c.font=`800 ${TL}px "Segoe UI"`;
          const ws=L.map(([s])=>c.measureText(s).width+34), tot=ws.reduce((a,b)=>a+b,0)+3*G; let x=528-tot/2;
          L.forEach(([s,t],i)=>{ const w=ws[i]; if(T>=t) etiqCraie(c,s,x+w/2,565,TL*Math.min(1.05,zz(T,t)),OK); x+=w; if(i<3){ if(T>=L[i+1][1]) ecrire(c,'<',x+G/2,565,66,JA); x+=G; } });
          ecrire(c,'du plus court au plus long',528,655,50*zz(T,kc(21)),AL_BLANC); }
        return; }
      if(T>=S.de){ /* le défi : quatre sauts, quatre unités */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i);
        /* l'herbe au bord de la piste : le chat y est assis, Clara revient avec son chronomètre */
        c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-99,470,1254,40,12); c.fill();
        smASautoir(c,-60,580,1180); smAChat(c,-20,500,1.0,1); smAClara(c,1060,500,.55,T,'bas');
        if(T>=kd(8)) etiqCraie(c,'du plus court au plus long',528,150,54*zz(T,kd(8)),JA);
        { const L=[['2,05 m',kd(14)],['215 cm',kd(16)],[`2${N}100 mm`,kd(18)],['0,002 km',kd(22)]], G=50; c.font='800 50px "Segoe UI"';
          const W=L.map(([s])=>c.measureText(s).width+40), tot=W.reduce((a,b)=>a+b,0)+G*3; let x=528-tot/2; /* écarts égaux entre les cartes */
          L.forEach(([s,t],i)=>{ const xc=x+W[i]/2; x+=W[i]+G; if(T>=t) smACarte(c,s,xc,280,50*Math.min(1.1,zz(T,t))); }); }
        return; }
      if(T>=S.q2){ /* question 2 : trois élastiques enroulés (pas à l'échelle) ; réponse : déroulés, à l'échelle 5 px/cm */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i);
        if(T<S.r2){ smAClara(c,20,705,1.05,T,'montre');
          for(const [x,y,co,s,t] of [[240,150,'#e03131','0,8 m',kq(12)],[240,290,'#fab005','75 cm',kq(14)],[240,430,'#1c7ed6','790 mm',kq(16)]]){
            if(T>=kq(4)) smAElastique(c,x,y,co); if(T>=t) etiqCraie(c,s,400,y,52*zz(T,t),AL_BLANC); }
          return; }
        const rows=[['0,8 m','80 cm',kr(4),kr(7),80,'#e03131'],['790 mm','79 cm',kr(8),kr(11),79,'#1c7ed6'],['75 cm','75 cm',kr(12),kr(12),75,'#fab005']];
        rows.forEach(([a,b,ta,tb,v,co],i)=>{ const y=90+i*120; if(T>=ta) ecrire(c,a,-80,y,44,AL_BLANC,'left');
          if(T>=tb){ alBarre(c,60,y+28,K2*v,40,{coul:co,u:ap(T,tb,.5)}); if(T>=tb+.5) ecrire(c,b,60+K2*v-70,y+48,32,AL_BLANC); } });
        if(T>=kr(14)) etiqCraie(c,'du plus court',206,450,46*Math.min(1.1,zz(T,kr(14))),JA);
        if(T>=kr(17)) etiqCraie(c,'au plus long :',206,515,46*Math.min(1.1,zz(T,kr(17))),JA);
        rsLigne(c,T,[{s:'75',t:kr(20),coul:OK},{s:'<',t:kr(21)},{s:'79',t:kr(22),coul:OK},{s:'<',t:kr(23)},{s:'80',t:kr(24),coul:OK}],206,615,72);
        return; }
      if(T>=S.pi){ /* le piège : 4,65 n'est pas plus grand que 4,7 ; 4,70 : 70 centièmes > 65 centièmes */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        rsLigne(c,T,[{s:'4,65',t:kp(3)},{s:'>',t:kp(6),coul:RO},{s:'4,7',t:kp(9)},{s:'?',t:kp(9)},{s:'✗',t:kp(9),coul:RO}],528,190,90);
        rsLigne(c,T,[{s:'même si',t:kp(10)},{s:'65',t:kp(12)},{s:'>',t:kp(14)},{s:'7',t:kp(17)}],528,320,70,AL_ECART);
        if(T>=kp(19)){ smADecimal(c,'4','7',400,450,90,AL_BLANC,{ajout:'0',z:Math.min(1.1,zz(T,kp(19)))}); smADecimal(c,'4','65',720,450,90); }
        rsLigne(c,T,[{s:'70 centièmes',t:kp(20),coul:OK},{s:'>',t:kp(23)},{s:'65 centièmes',t:kp(25)}],528,600,66);
        return; }
      if(T>=S.q1){ /* question 1 : le saut en hauteur ; réponse : tout en cm, barres à l'échelle 3 px/cm */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i);
        if(T<S.r1){ smAClara(c,20,705,.9,T,'montre');
          c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(200,600,300,100,12); c.fill(); c.strokeStyle='#0b3d7a'; c.lineWidth=4; c.stroke();
          c.fillStyle='#adb5bd'; c.fillRect(210,420,12,180); c.fillRect(470,420,12,180); c.fillStyle='#fab005'; c.fillRect(216,440,260,10);
          if(T>=kq(4)) etiqCraie(c,'saut en hauteur',295,370,46*zz(T,kq(4)),AL_BLANC);
          for(const [nom,v,tn,tv,y,co] of [['Lou','1,35 m',kq(5),kq(7),80,COUL.leo],['Zoé',`1${N}300 mm`,kq(9),kq(10),170,COUL.ines],['Max','128 cm',kq(14),kq(15),260,COUL.sam]]){
            if(T>=tn) ecrire(c,nom,20,y,52,co,'left'); if(T>=tv) etiqCraie(c,v,330,y,52*zz(T,tv),AL_BLANC); }
          return; }
        if(T>=kr(2)) ecrire(c,'en cm',206,40,48,JA);
        for(const [nom,v,tn,y,co] of [['Lou',135,kr(5),130,COUL.leo],['Zoé',130,kr(7),230,COUL.ines],['Max',128,kr(9),330,COUL.sam]]){
          if(T>=tn){ ecrire(c,nom,-66,y,42,co,'left'); alBarre(c,62,y-32,K1*v,64,{coul:co,u:ap(T,tn,.5)}); if(T>=tn+.5) ecrire(c,String(v),62+K1*v-50,y,40,AL_BLANC); } }
        if(T>=kr(10)) etiqCraie(c,'Lou : le plus haut !',206,430,44*zz(T,kr(10)),OK);
        if(T>=kr(21)) rsLigne(c,T,[{s:`Zoé : 1${N}300`,t:kr(21),coul:OR},{s:'mm,',t:kr(27),coul:OR},{s:'pas des cm',t:kr(27),coul:OR}],206,530,40);
        if(T>=kr(29)) rsLigne(c,T,[{s:'Max : 128',t:kr(29),coul:AL_BLANC},{s:'cm',t:kr(33),coul:AL_BLANC}],206,620,40);
        return; }
      if(T>=S.e3){ /* en mètres, avec le même nombre de chiffres après la virgule : 4,70 > 4,65 */
        const kv=i=>K('04-virgule',i);
        if(T>=kv(6)) ecrire(c,'tout en mètres',528,70,52*zz(T,kv(6)),JA);
        for(const [nom,e,d,t,y,co] of [['Léo','4','7',kv(7),190,COUL.leo],['Inès','4','65',kv(8),300,COUL.ines],['Sam','4','08',kv(9),410,COUL.sam]]){
          if(T>=t){ ecrire(c,nom,250,y,56,co,'right'); smADecimal(c,e,d,520,y,90,AL_BLANC,{ajout:nom==='Léo'&&T>=kv(11)?'0':'',z:Math.min(1.1,zz(T,t))}); const aj=nom==='Léo'&&T>=kv(11)?'0':''; c.font='800 90px "Segoe UI"'; ecrire(c,'m',520+90*.16+c.measureText(d+aj).width+24,y+6,64,AL_BLANC,'left'); } }
        if(T>=kv(12)) etiqCraie(c,'même nombre de chiffres après la virgule',528,525,46*zz(T,kv(12)),OK);
        rsLigne(c,T,[{s:'4,70',t:kv(23),coul:COUL.leo},{s:'>',t:kv(25)},{s:'4,65',t:kv(28),coul:COUL.ines}],528,640,80);
        return; }
      if(T>=S.e2){ /* ranger : 470, 465, 408 à l'échelle (2 px/cm) ; Léo gagne, puis Inès, puis Sam */
        const kr=i=>K('03-ranger',i);
        for(const [nom,v,t,y,co,rang,tr] of [['Léo',470,kr(3),130,COUL.leo,'1',kr(12)],['Inès',465,kr(4),260,COUL.ines,'2',kr(15)],['Sam',408,kr(6),390,COUL.sam,'3',kr(17)]]){
          if(T<t) continue; alBarre(c,60,y-40,KS*v,80,{coul:co,u:ap(T,t,.6)});
          if(T>=t+.6){ ecrire(c,nom,90,y,46,AL_BLANC,'left'); ecrire(c,v+' cm',60+KS*v-110,y,46,AL_BLANC); }
          if(T>=tr) etiqCraie(c,rang==='1'?'1er':rang+'e',330,y,44*zz(T,tr),rang==='1'?JA:AL_BLANC); }
        rsLigne(c,T,[{s:'470',t:kr(11),coul:OK},{s:'>',t:kr(15)},{s:'465',t:kr(15)},{s:'>',t:kr(17)},{s:'408',t:kr(17)}],528,560,84);
        if(T>=kr(12)) etiqCraie(c,'Léo gagne !',528,665,54*zz(T,kr(12)),JA);
        return; }
      if(T>=S.e1){ /* convertir : tout en centimètres */
        const kc=i=>K('02-convertir',i);
        if(T>=kc(12)) etiqCraie(c,'tout en cm',830,60,54*zz(T,kc(12)),JA);
        for(const [nom,a,ta,b,tb,y,co] of [['Léo','4,7 m',kc(1),'470 cm',kc(18),180,COUL.leo],['Inès','465 cm',kc(4),'465 cm',kc(5),340,COUL.ines],['Sam',`4${N}080 mm`,kc(7),'408 cm',kc(25),500,COUL.sam]]){
          const tn=nom==='Léo'?kc(0):nom==='Inès'?kc(3):kc(6); if(T>=tn) ecrire(c,nom,110,y,58,co);
          if(T>=ta) smACarte(c,a,410,y,52*Math.min(1.1,zz(T,ta)));
          if(T>=tb){ smAFlecheC(c,560,680,y,ap(T,tb,.4)); etiqCraie(c,b,830,y,56*zz(T,tb),OK); } }
        return; }
      if(T>=S.sit-.35){ /* Clara au bord du sautoir ; un sauteur ; les trois juges et leurs unités */
        const ks=i=>K('01-situation',i);
        smASautoir(c,330,705,800); smAChat(c,-40,705,1.1,1);
        smAClara(c,110,705,1.25,T,T>=ks(10)&&T<ks(16)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'entraîneuse d’athlétisme',640,70,52*zz(T,ks(6)),JA);
        if(T>=ks(13)){ etiqCraie(c,'saut en longueur',730,170,50*zz(T,ks(13)),AL_BLANC); const u=ap(T,ks(13),1.6), xj=640+u*260, yj=600-Math.sin(u*Math.PI)*140;
          rsJoueur(c,xj,yj,1.2,{maillot:COUL.leo,bras:1}); }
        if(T>=ks(17)) for(const [s,x,t] of [['m',520,ks(18)],['cm',760,ks(20)],['mm',1000,ks(24)]]) if(T>=t) smACarte(c,'en '+s,x,320,48*Math.min(1.1,zz(T,t)));
        return; }
    } });
  /* la carte de la question 2 tient en 5 lignes : texte un peu plus petit (les deux questions) */
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:38px!important;line-height:1.12;}'; document.head.append(css); }
  /* 23/12 (défaut de socle réglé EN LOCAL) : dans la fin (« Entraîne-toi… »), la main gauche, levée au repos, sortait par le bord gauche de l'écran ;
     ici elle redescend près du corps, à la hanche (la main droite garde son geste, loin du cadre blanc) */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
/* Une petite flèche « devient » (de x1 à x2) */
function smAFlecheC(c,x1,x2,y,u=1){ if(u<=0) return; const x=x1+(x2-x1)*Math.min(1,u); c.strokeStyle=AL_TOTAL; c.fillStyle=AL_TOTAL; c.lineWidth=7; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x,y); c.stroke(); c.beginPath(); c.moveTo(x+8,y); c.lineTo(x-16,y-16); c.lineTo(x-16,y+16); c.closePath(); c.fill(); }
