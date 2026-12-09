/* ============================================================
   Série Durées 6e — PAYSAGE 01 : « Calculer un horaire ou une durée » (duree_calculer), ceinture verte, 09/12/2026.
   Voix : manim/voix/6e-duree-temps-calculer.json (lot 0, validée le 17/11). Socle : films/6e-duree-paysage.js (filmDureeP).
   Enzo, pilote de rallye : départ 8 h 50, arrivée 11 h 25. 1re méthode : les bonds de l'heure ronde sur la frise
   (+ 10 min, + 2 h, + 25 min = 2 h 35 min). 2e méthode : la soustraction posée h | min ; 25 − 50 impossible → on casse 1 h :
   11 h 25 devient 10 h 85 (la retenue de 60 se voit) ; 85 − 50 = 35, 10 − 8 = 2.
   Q1 → B (14 h 45 + 50 min = 15 h 35) ; piège : 1 h n'est pas 100 min (2 h 75 barré) ;
   Q2 → C (13 h 10 − 9 h 35 = 3 h 35 min) ; défi : 16 h 35 + 2 h 48 min ; correction posée : 83 min = 1 h 23, 19 h 23.
   Questions à x < 500 (la carte est à droite).
   ============================================================ */
/* Enzo, pilote de rallye : combinaison rouge à bandes blanches, le casque intégral dans la main */
function caEnzo(c,x,yBas,s,T,bras='bas'){ duPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#3b2412',coiffure:'court',haut:'#e03131',bas:'#e03131',chaussures:'#212529',bras,T,
  corps:c=>{ c.fillStyle='#f8f9fa'; c.fillRect(-44,-200,88,12); c.fillRect(-28,-120,24,10); c.fillRect(4,-120,24,10);
    c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(10,-240,26,18,4); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x+30,y-8,34,Math.PI,0); c.lineTo(x+64,y+18); c.lineTo(x-4,y+18); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x+18,y-16,44,20,8); c.fill(); c.fillStyle='#e03131'; c.fillRect(x-2,y+4,66,6); } }); }
/* La voiture de rallye vue de côté : (x, yBas) = le milieu du bas, s = l'échelle (1 → 300 px de long) ; n = le numéro */
function caVoiture(c,x,yBas,s=1,n='7'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#1971c2'; c.strokeStyle='#0b3d6b'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,-30); c.lineTo(-150,-70); c.lineTo(-95,-78);
  c.lineTo(-55,-125); c.lineTo(45,-125); c.lineTo(90,-80); c.lineTo(150,-70); c.lineTo(150,-30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(-45,-115); c.lineTo(-10,-115); c.lineTo(-10,-82); c.lineTo(-80,-82); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(2,-115); c.lineTo(40,-115); c.lineTo(72,-82); c.lineTo(2,-82); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.fillRect(-150,-62,300,10); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(-5,-52,24,0,7); c.fill(); ecrire(c,n,-5,-50,32,'#212529');
  for(const wx of [-92,92]){ c.fillStyle='#212529'; c.beginPath(); c.arc(wx,-26,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,-26,13,0,7); c.fill(); }
  c.restore(); }
/* Un drapeau à damier (arrivée) ou vert (départ) : le pied en (x, yBas), haut de h */
function caDrapeau(c,x,yBas,h,damier=true){ c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke();
  const w=84, hh=56, y=yBas-h; if(!damier){ c.fillStyle='#2f9e44'; c.fillRect(x,y,w,hh); return; }
  for(let i=0;i<6;i++) for(let j=0;j<4;j++){ c.fillStyle=(i+j)%2?'#212529':'#f8f9fa'; c.fillRect(x+i*w/6,y+j*hh/4,w/6,hh/4); } }

FILMS['calculer']=function(outils){
  const DUR={'00-garde':7.475,'01-situation':13.77,'02-heure-ronde':17.475,'03-calcul-pose':13.795,'04-retenue-de-60':17.5,'05-question':20.815,'05b-reponse':11.51,
    '06-piege':16.51,'07-question':20.115,'07b-reponse':13.62,'08-defi':12.59,'08b-correction':23.22,'09-finale':17.945,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* La frise de la 1re méthode : 8 h 50 → 9 h → 11 h → 11 h 25 */
  const FY=470, J=[40,300,760,990];

  const film=filmDureeP(outils,{ DUR, titre:'Calculer une durée', ceinture:3,
    mini:'De 8 h 50<br>à 11 h 25 ?', tMini:S=>S.e1+6,
    questions:[
      { choix:['15 h 45','15 h 35','14 h 95'], bonne:1,
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [duPh(d,'Une épreuve spéciale part à 14 h 45.'),duPh(d,'Elle dure 50 min.'),d('À quelle heure finit-elle ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [duPh(d,'45 + 50 : 95 min,'),duPh(d,'c’est 1 h 35.'),duPh(d,'14 h + 1 h 35 : 15 h 35.')]; } },
      { choix:['3 h 75 min','4 h 25 min','3 h 35 min'], bonne:2,
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); const p1=duPh(d,'Enzo part à 9 h 35'); d.saute(-1); return [p1,duPh(d,'et arrive à 13 h 10.'),d('Combien de temps'),d('a-t-il roulé ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [duPh(d,'On casse 1 h :'),duPh(d,'13 h 10 devient 12 h 70.'),duPh(d,'70 − 35 : 35 min.'),duPh(d,'12 − 9 : 3 h.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : l'heure ronde, poser h | min, les retenues par 60 */
        const t1=S.ap+.1, t2=K('09-finale',17), t3=K('09-finale',26), t4=K('09-finale',32), t5=K('09-finale',35);
        duFrise(c,T,{x1:60,x2:1000,y:215,u:ap(T,t1,.6),taille:44,tailleB:40,jalons:[{x:120,txt:'8 h 50',t:t1},{x:330,txt:'9 h',t:t1+.3},{x:780,txt:'11 h',t:t1+.6},{x:940,txt:'11 h 25',t:t1+.9}],
          bonds:[{a:120,b:330,h:45,t:t1+.4,txt:'',d:.5},{a:330,b:780,h:70,t:t1+.8,txt:'',d:.6},{a:780,b:940,h:45,t:t1+1.2,txt:'',d:.5}]});
        if(T>=K('09-finale',10)) ecrire(c,'on passe par l’heure ronde',528,340,50*zz(T,K('09-finale',10)),DU_BOND);
        if(T>=t2) ecrire(c,'on pose : h sous h, min sous min',528,420,50*zz(T,t2),DU_BLANC);
        if(T>=t3) ecrire(c,'les retenues se font par 60',528,500,50*zz(T,t3),DU_OK);
        if(T>=t4) ecrire(c,'jamais par 100 !',528,572,48*zz(T,t4),DU_FAUX);
        if(T>=t5) etiqCraie(c,'1 h = 60 min',528,648,56*zz(T,t5),DU_DUREE);
        return; }
      if(T>=S.co){ /* correction : l'addition posée, 83 min = 1 h 23, on retient 1 h → 19 h 23 */
        duBandeauDefi(c,T,S.co,'Correction');
        const tP=K('08b-correction',1), t83=K('08b-correction',9), t1h=K('08b-correction',14), t23=K('08b-correction',19), tR=K('08b-correction',22), t19=K('08b-correction',35), tF=K('08b-correction',39);
        const X=290, Y=300;
        duPose(c,T,X,Y,{taille:82,pas:130,entete:S.co+.2,lignes:[{h:16,m:35,t:S.co+.2},{s:'+',h:2,m:48,t:S.co+.5}],trait:tP,
          res:{h:19,m:T>=t23?23:83,th:t19,tm:T>=t23?t23:t83,coul:T>=t23?DU_OK:DU_BLANC}});
        if(T>=tR){ const z=zz(T,tR); ecrire(c,'+ 1',X-1.5*82-56,Y-8,40*z,DU_RET); }
        const XR=860;
        alProg(c,[[K('08b-correction',6),'35 +'],[K('08b-correction',8),'35 + 48'],[t83,'35 + 48 = 83 min']],T,XR,180,54,DU_BLANC);
        alProg(c,[[K('08b-correction',11),'83 min'],[t1h,'83 min = 1 h 23']],T,XR,265,54,DU_DUREE);
        if(T>=t23) ecrire(c,'on garde 23',XR,350,52*zz(T,t23),DU_OK);
        if(T>=tR) ecrire(c,'on retient 1 h',XR,425,52*zz(T,tR),DU_RET);
        alProg(c,[[K('08b-correction',27),'16 +'],[K('08b-correction',29),'16 + 2'],[K('08b-correction',30),'16 + 2 + 1'],[t19,'16 + 2 + 1 = 19']],T,XR,510,54,DU_BLANC);
        if(T>=tF) etiqCraie(c,'Enzo arrive à 19 h 23',830,620,46*zz(T,tF),DU_OK);
        return; }
      if(T>=S.de){ /* le défi : une étape part à 16 h 35, Enzo met 2 h 48 min */
        duBandeauDefi(c,T,S.de);
        const t16=K('08-defi',8), t2=K('08-defi',13), tq=K('08-defi',17);
        duHorloge(c,170,300,165,16,35,{z:ap(T,S.de+.2,.5)});
        caVoiture(c,1030,548,.7);
        if(T>=t16) ecrire(c,'départ : 16 h 35',740,200,62*zz(T,t16),DU_BLANC);
        if(T>=t2) etiqCraie(c,'+ 2 h 48 min',740,310,64*zz(T,t2),DU_BOND);
        if(T>=tq) etiqCraie(c,'arrivée : ?',740,430,64*zz(T,tq),DU_DUREE);
        return; }
      if(T>=S.q2){ /* question 2 : 9 h 35 → 13 h 10 ; réponse posée, on casse 1 h */
        const t9=K('07-question',4), t13=K('07-question',10), tC=K('07-question',13);
        if(T<S.r2){
          if(T>=t9){ duHorloge(c,60,190,120,9,35,{z:zz(T,t9)}); ecrire(c,'départ',60,350,42*zz(T,t9),DU_BLANC); ecrire(c,'9 h 35',60,410,56*zz(T,t9),DU_BLANC); }
          if(T>=t13){ duHorloge(c,370,190,120,13,10,{z:zz(T,t13)}); ecrire(c,'arrivée',370,350,42*zz(T,t13),DU_BLANC); ecrire(c,'13 h 10',370,410,56*zz(T,t13),DU_BLANC); }
          if(T>=tC) etiqCraie(c,'durée ?',215,540,66*zz(T,tC),DU_DUREE);
          return; }
        const tCa=K('07b-reponse',2), tDev=K('07b-reponse',9), t35=K('07b-reponse',16), t3=K('07b-reponse',21);
        duPose(c,T,250,280,{taille:72,pas:122,entete:S.r2,lignes:[{h:13,m:10,hB:[tDev+.2,'12'],mB:[tDev+.8,'70']},{s:'−',h:9,m:35}],trait:S.r2+.3,
          res:{h:3,m:35,th:t3,tm:t35}});
        if(T>=tCa) etiqCraie(c,'on casse 1 h = 60 min',205,640,40*zz(T,tCa),DU_RET);
        return; }
      if(T>=S.pi){ /* le piège : 1 h n'est pas 100 min ; avec 100, on trouverait 2 h 75 : faux */
        duBandeauPiege(c,T,S.pi);
        const t100=K('06-piege',3), tPas=K('06-piege',7), tAv=K('06-piege',13), t275=K('06-piege',21), tF=K('06-piege',24), tOk=K('06-piege',26);
        if(T>=t100) alTexteBarre(c,T,tPas+.2,'1 h = 100 min',860,180,58,DU_BLANC);
        duPose(c,T,300,320,{taille:76,pas:128,entete:S.pi+.1,lignes:[{h:11,m:25,t:S.pi+.1,hB:[tAv+.3,'10'],mB:[tAv+.9,'125']},{s:'−',h:8,m:50,t:S.pi+.2}],trait:S.pi+.4,
          res:{h:2,m:75,th:t275,tm:t275+.3,coul:DU_FAUX}});
        if(T>=tAv) ecrire(c,'avec 100 min :',860,290,52*zz(T,tAv),DU_FAUX);
        if(T>=tF) etiqCraie(c,'2 h 75 ? ✗ faux !',860,385,56*zz(T,tF),DU_FAUX);
        if(T>=tOk){ ecrire(c,'on casse toujours',860,500,52*zz(T,tOk),DU_BLANC); if(T>=K('06-piege',29)) etiqCraie(c,'1 h = 60 min',860,590,64*zz(T,K('06-piege',29)),DU_OK); }
        return; }
      if(T>=S.q1){ /* question 1 : départ 14 h 45, + 50 min ; l'horloge avance jusqu'à 15 h 35 */
        const t14=K('05-question',6), t50=K('05-question',11), tR=K('05b-reponse',11);
        const m=45+50*(T>=S.r1?lisse(borne01((T-tR)/2)):0);
        duHorloge(c,210,215,165,14,m,{z:ap(T,S.q1+.1,.5)});
        if(T<S.r1){ if(T>=t14) ecrire(c,'départ : 14 h 45',210,450,56*zz(T,t14),DU_BLANC);
          if(T>=t50) etiqCraie(c,'+ 50 min',210,540,62*zz(T,t50),DU_BOND);
          if(T>=K('05-question',13)) etiqCraie(c,'fin : ?',210,640,60*zz(T,K('05-question',13)),DU_DUREE);
          return; }
        alProg(c,[[K('05b-reponse',2),'45 +'],[K('05b-reponse',4),'45 + 50'],[K('05b-reponse',5),'45 + 50 = 95 min']],T,210,450,54,DU_BLANC);
        alProg(c,[[K('05b-reponse',5)+.6,'95 min'],[K('05b-reponse',8),'95 min = 1 h 35']],T,210,535,54,DU_DUREE);
        alProg(c,[[tR,'14 h +'],[K('05b-reponse',14),'14 h + 1 h 35'],[K('05b-reponse',17),'14 h + 1 h 35 = 15 h 35']],T,210,625,48,DU_OK);
        return; }
      if(T>=S.e3){ /* la retenue de 60 : on casse 1 h → 10 h 85 ; 85 − 50 = 35 ; 10 − 8 = 2 */
        const tC=K('04-retenue-de-60',2), tDev=K('04-retenue-de-60',11), t35=K('04-retenue-de-60',18), t2=K('04-retenue-de-60',23), tOn=K('04-retenue-de-60',27);
        duPose(c,T,330,320,{taille:92,pas:145,entete:S.e2,lignes:[{h:11,m:25,hB:[K('04-retenue-de-60',12),'10'],mB:[K('04-retenue-de-60',14),'85']},{s:'−',h:8,m:50}],trait:S.e2,
          res:{h:2,m:35,th:t2,tm:t35}});
        if(T>=tC) etiqCraie(c,'1 h = 60 min',890,130,62*zz(T,tC),DU_RET);
        if(T>=K('04-retenue-de-60',12)) ecrire(c,'25 + 60 = 85',890,240,58*zz(T,K('04-retenue-de-60',14)),DU_RET);
        alProg(c,[[K('04-retenue-de-60',15),'85 −'],[K('04-retenue-de-60',17),'85 − 50'],[t35,'85 − 50 = 35']],T,890,340,58,DU_BLANC);
        alProg(c,[[K('04-retenue-de-60',20),'10 −'],[K('04-retenue-de-60',22),'10 − 8'],[t2,'10 − 8 = 2']],T,890,430,58,DU_BLANC);
        if(T>=tOn) etiqCraie(c,'2 h 35 min ✓',870,580,60*zz(T,tOn),DU_OK);
        return; }
      if(T>=S.e2){ /* 2e méthode : la soustraction posée ; 25 − 50, impossible */
        const tE=K('03-calcul-pose',6), t11=K('03-calcul-pose',12), t8=K('03-calcul-pose',16), tM=K('03-calcul-pose',20), tI=K('03-calcul-pose',24);
        ecrire(c,'2e méthode : on pose',528,55,58*zz(T,S.e2),DU_DUREE);
        duPose(c,T,330,320,{taille:92,pas:145,entete:tE,lignes:[{h:11,m:25,t:Math.min(t11,S.e2+.4)},{s:'−',h:8,m:50,t:Math.min(t8,S.e2+.7)}],trait:S.e2+1});
        if(T>=tM){ ecrire(c,'25 − 50 ?',900,300,68*zz(T,tM),DU_M); c.strokeStyle=DU_FAUX; c.lineWidth=7; c.beginPath(); c.ellipse(330+92*1,320,68,60,0,0,7); c.stroke(); }
        if(T>=tI) etiqCraie(c,'impossible !',900,410,64*zz(T,tI),DU_FAUX);
        return; }
      if(T>=S.e1){ /* 1re méthode : les bonds de l'heure ronde sur la frise */
        const k=i=>K('02-heure-ronde',i);
        ecrire(c,'1re méthode : l’heure ronde',528,55,58*zz(T,S.e1),DU_DUREE);
        duFrise(c,T,{x1:-60,x2:1150,y:FY,u:ap(T,S.e1+.2,.8),taille:64,tailleB:60,
          jalons:[{x:J[0],txt:'8 h 50',t:S.e1+.5},{x:J[1],txt:'9 h',t:k(12)},{x:J[2],txt:'11 h',t:k(20)},{x:J[3],txt:'11 h 25',t:S.e1+.8}],
          bonds:[{a:J[0],b:J[1],h:75,t:k(7)+.2,tt:k(14),txt:'+ 10 min'},{a:J[1],b:J[2],h:140,t:k(16)+.2,tt:k(22),txt:'+ 2 h'},{a:J[2],b:J[3],h:75,t:k(24)+.2,tt:k(31),txt:'+ 25 min'}]});
        alProg(c,[[k(33),'10 min + 2 h + 25 min'],[k(35),'10 min + 2 h + 25 min = 2 h 35 min']],T,528,660,60,DU_OK);
        return; }
      if(T>=S.sit){ /* Enzo, sa voiture ; départ 8 h 50, arrivée 11 h 25 */
        const tP=K('01-situation',4), t8=K('01-situation',11), t11=K('01-situation',20), tC=K('01-situation',23);
        caEnzo(c,-10,745,1.25,T,T>=tP&&T<tP+2?'leve':'bas');
        if(T>=tP) ecrire(c,'pilote de rallye',620,60,56*zz(T,tP),DU_DUREE);
        const xv=T<t8?440:440+420*lisse(borne01((T-t8-.6)/(t11-t8)));
        caDrapeau(c,300,690,170,false); caDrapeau(c,1000,690,170,true);
        caVoiture(c,xv,705,1.15);
        if(T>=t8){ duHorloge(c,390,260,140,8,50,{z:zz(T,t8)}); ecrire(c,'départ : 8 h 50',390,450,52*zz(T,t8),DU_BLANC); }
        if(T>=t11){ duHorloge(c,900,260,140,11,25,{z:zz(T,t11)}); ecrire(c,'arrivée : 11 h 25',900,450,48*zz(T,t11),DU_BLANC); }
        if(T>=tC) etiqCraie(c,'durée ?',645,260,52*zz(T,tC),DU_DUREE);
        return; }
    } });
  return film;
};
