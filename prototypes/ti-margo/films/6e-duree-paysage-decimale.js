/* ============================================================
   Série Durées 6e — PAYSAGE 03 : « Les durées écrites avec une virgule » (duree_decimale), ceinture verte, 09/12/2026.
   Voix : manim/voix/6e-duree-temps-decimale.json (lot 0, validée le 17/11). Socle : films/6e-duree-paysage.js (filmDureeP).
   Léa, coach sportive : sa montre connectée écrit 1,25 h de vélo. Les cadrans coloriés : 0,5 h = la moitié (30 min),
   0,25 h = un QUART du cadran (15 min), 0,75 h = trois quarts (45 min) ; 0,1 h = un dixième (le cadran coupé en 10 : 6 min),
   0,3 h = 3 × 6 = 18 min. 1,25 h = 1 h + 0,25 h = 1 h 15 min.
   Q1 → C (0,75 h = 45 min) ; piège : 1,30 h n'est pas 1 h 30 (1 h 18 min) ; Q2 → B (2 h 30 = 2,5 h) ;
   défi : 1,4 h de natation = 1 h 24 min (et pas 1 h 40). Questions à x < 500.
   ============================================================ */
/* Léa, coach sportive : survêtement turquoise, sifflet, queue de cheval, un chronomètre dans la main */
function deLea(c,x,yBas,s,T,bras='bas'){ duPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'queue',haut:'#12b886',bas:'#343a40',chaussures:'#f8f9fa',bras,T,
  corps:c=>{ c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(-14,-250); c.lineTo(0,-200); c.lineTo(14,-250); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-196,10,7,0,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(-30,-135,6,125); c.fillRect(24,-135,6,125); },
  outil:(c,x,y)=>{ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x+22,y-10,24,0,7); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x+22,y-10,17,0,7); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(x+22,y-10); c.lineTo(x+30,y-22); c.stroke();
    c.fillStyle='#495057'; c.fillRect(x+17,y-42,10,9); } }); }
/* La montre connectée : centre (x, y), l'écran w × h ; le texte s en vert d'écran ; z = zoom */
function deMontre(c,s,x,y,w=300,h=190,z=1,sous=''){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w*.32,-h/2-70,w*.64,h+140,26); c.fill();
  c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,34); c.fill(); c.stroke();
  ecrire(c,s,0,sous?-16:4,Math.min(84,h*.42),'#8ce99a'); if(sous) ecrire(c,sous,0,h*.29,h*.22,'#a5d8ff'); c.restore(); }
/* Un vélo (cadre, deux roues) : centre (x, y), s = l'échelle (1 → 240 px de long) */
function deVelo(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#ced4da'; c.lineWidth=7;
  for(const wx of [-80,80]){ c.beginPath(); c.arc(wx,30,48,0,7); c.stroke(); }
  c.strokeStyle='#f03e3e'; c.lineWidth=9; c.lineJoin='round'; c.beginPath(); c.moveTo(-80,30); c.lineTo(-20,-30); c.lineTo(50,-30); c.lineTo(80,30); c.moveTo(-20,-30); c.lineTo(0,30); c.lineTo(50,-30); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.moveTo(-30,-48); c.lineTo(-6,-48); c.moveTo(50,-30); c.lineTo(56,-55); c.lineTo(76,-55); c.stroke(); c.restore(); }
/* Des vagues de piscine sous (x, y), sur la largeur w */
function deVagues(c,x,y,w,T=0){ c.strokeStyle='#4dabf7'; c.lineWidth=6; for(let r=0;r<3;r++){ c.beginPath();
  for(let i=0;i<=40;i++){ const xx=x+i*w/40, yy=y+r*34+Math.sin(i*.6+T*3+r)*8; i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } }

FILMS['decimale']=function(outils){
  duFusionnerDecimaux();   /* ⚠ les numéros de mots ci-dessous se comptent APRÈS cette fusion */
  const DUR={'00-garde':7.315,'01-situation':15.66,'02-demi-et-quarts':18.2,'03-dixiemes':16.54,'04-retour-a-lea':14.605,'05-question':18.19,'05b-reponse':8.875,
    '06-piege':20.39,'07-question':18.16,'07b-reponse':9.495,'08-defi':11.14,'08b-correction':20.69,'09-finale':23.4,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* un cadran sans aiguilles qui montre une part de l'heure (de 0 à m minutes), coupé en n parts */
  const part=(c,T,x,y,r,m,t,coul,n=0,z=1)=>duHorloge(c,x,y,r,0,0,{z,secteur:[0,m,coul,ap(T,t,.8)],aiguilles:false,parts:n,chiffres:r>=120,min:r>=120});

  const film=filmDureeP(outils,{ DUR, titre:'Les durées avec une virgule', ceinture:3,
    mini:'1,25 h,<br>c’est combien ?', tMini:S=>S.e1+6,
    questions:[
      { choix:['75 min','30 min','45 min'], bonne:2,
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [duPh(d,'La séance de yoga dure 0,75 h.'),d('Combien de minutes ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); return [duPh(d,'0,75 h,'),d('ce sont trois quarts d’heure.'),duPh(d,'3 × 15 : 45 min.')]; } },
      { choix:['2,30 h','2,5 h','2,25 h'], bonne:1,
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [duPh(d,'Léa court 2 h 30 min.'),d('Comment l’écrire avec une virgule ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('30 min, c’est'),duPh(d,'une demi-heure :'),duPh(d,'0,5 h.'),duPh(d,'Donc 2 h 30, c’est 2,5 h.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : les trois cadrans, le dixième, le piège */
        const k9=i=>K('09-finale',i), t1=S.ap+.1;
        [[30,'0,5 h = 30 min',k9(5)],[15,'0,25 h = 15 min',k9(10)],[45,'0,75 h = 45 min',k9(16)]].forEach(([m,s,t],i)=>{ const tt=i?t:t1, x=130+i*392;
          part(c,T,x,220,125,m,tt,[DU_H,DU_OK,DU_BOND][i],0,1); if(T>=t) ecrire(c,s,x,i==1?440:390,42*zz(T,t),DU_BLANC); });
        if(T>=k9(20)) ecrire(c,'les autres : × 60',528,465,58*zz(T,k9(20)),DU_DUREE);
        if(T>=k9(27)) etiqCraie(c,'0,1 h = 6 min',528,560,62*zz(T,k9(27)),DU_OK);
        if(T>=k9(32)) alTexteBarre(c,T,k9(34),'1,30 h = 1 h 30',528,655,58,DU_BLANC);
        return; }
      if(T>=S.co){ /* correction : 1,4 h = 1 h + 0,4 h ; 0,4 h = 4 × 6 = 24 min → 1 h 24 min, pas 1 h 40 */
        duBandeauDefi(c,T,S.co,'Correction');
        const k8=i=>K('08b-correction',i), t04=k8(9), t24=k8(21), tF=k8(26), tP=k8(31);
        part(c,T,80,340,160,60,S.co+.2,DU_H,0,ap(T,S.co+.2,.4)); ecrire(c,'1 h',80,560,58*ap(T,S.co+.2,.4),DU_H);
        if(T>=k8(7)){ part(c,T,420,340,160,24,k8(15),DU_OK,10,1); ecrire(c,'0,4 h',420,560,58*zz(T,k8(7)),DU_OK); }
        alProg(c,[[k8(1),'1,4 h'],[k8(3),'1,4 h = 1 h + 0,4 h']],T,880,180,50,DU_BLANC);
        alProg(c,[[t04,'0,1 h'],[k8(12),'0,1 h = 6 min']],T,880,265,50,DU_DUREE);
        alProg(c,[[k8(15),'0,4 h'],[k8(18),'0,4 h = 4 × 6'],[t24,'0,4 h = 4 × 6 = 24 min']],T,880,350,46,DU_OK);
        if(T>=tF) etiqCraie(c,'1 h 24 min',880,465,70*zz(T,tF),DU_OK);
        if(T>=tP) alTexteBarre(c,T,tP+.3,'1 h 40',880,575,60,DU_FAUX);
        return; }
      if(T>=S.de){ /* le défi : 1,4 h de natation */
        duBandeauDefi(c,T,S.de);
        const t14=K('08-defi',9), tC=K('08-defi',13);
        deVagues(c,-70,530,600,T);
        deMontre(c,T>=t14?'1,4 h':'',230,290,400,210,ap(T,S.de+.2,.5),T>=t14?'natation':'');
        if(T>=tC) etiqCraie(c,'? h ? min',800,300,80*zz(T,tC),DU_DUREE);
        return; }
      if(T>=S.q2){ /* question 2 : 2 h 30 min → avec une virgule ; deux heures pleines, une demi */
        const t2=K('07-question',3), t30=K('07-question',5), tV=K('07-question',7), tD=K('07b-reponse',6), t05=K('07b-reponse',7), t25=K('07b-reponse',14);
        if(T>=t2){ part(c,T,0,220,97,60,t2,DU_H,0,zz(T,t2)); part(c,T,210,220,97,60,t2+.3,DU_H,0,zz(T,t2+.3)); ecrire(c,'1 h',0,370,50,DU_H); ecrire(c,'1 h',210,370,50,DU_H); }
        if(T>=t30){ part(c,T,420,220,97,30,t30,DU_OK,0,zz(T,t30)); ecrire(c,T>=t05?'0,5 h':'30 min',420,370,50*zz(T,T>=t05?t05:t30),DU_OK); }
        if(T<S.r2){ if(T>=tV) etiqCraie(c,'2 h 30 min = ? h',220,500,56*zz(T,tV),DU_DUREE); return; }
        if(T>=tD) ecrire(c,'30 min = une demi-heure',225,460,36*zz(T,tD),DU_BLANC);
        if(T>=t05) ecrire(c,'= 0,5 h',210,535,58*zz(T,t05),DU_OK);
        if(T>=t25) etiqCraie(c,'2 h 30 = 2,5 h',210,630,66*zz(T,t25),DU_OK);
        return; }
      if(T>=S.pi){ /* le piège : 1,30 h n'est pas 1 h 30 ; 0,3 h = 3 × 6 = 18 min → 1 h 18 min */
        duBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i), tP=kp(7), tV=kp(11), t03=kp(22), t18=kp(28), tF=kp(31);
        if(T>=kp(3)) alTexteBarre(c,T,tP+.2,'1,30 h = 1 h 30',800,170,64,DU_BLANC);
        if(T>=tV){ ecrire(c,'après la virgule :',780,270,54*zz(T,tV),DU_DUREE); ecrire(c,'des dixièmes d’heure',780,340,54*zz(T,kp(17)),DU_DUREE); }
        if(T>=kp(19)) ecrire(c,'pas des minutes !',800,415,54*zz(T,kp(19)),DU_FAUX);
        part(c,T,170,370,200,T>=t03?18:0,t03,DU_OK,10,ap(T,S.pi+.3,.5));
        if(T>=t03) alProg(c,[[t03,'0,3 h'],[kp(25),'0,3 h = 3 × 6'],[t18,'0,3 h = 3 × 6 = 18 min']],T,190,650,48,DU_OK);
        if(T>=tF) etiqCraie(c,'1,30 h = 1 h 18 min',800,535,60*zz(T,tF),DU_OK);
        return; }
      if(T>=S.q1){ /* question 1 : 0,75 h de yoga = trois quarts d'heure = 3 × 15 = 45 min */
        const t75=K('05-question',6), tM=K('05-question',8), tQ=K('05b-reponse',6), t45=K('05b-reponse',12);
        part(c,T,210,300,195,T>=S.r1?45:0,tQ-.4,DU_BOND,T>=S.r1?4:0,ap(T,S.q1+.1,.5));
        if(T>=t75) etiqCraie(c,'yoga : 0,75 h',210,62,58*zz(T,t75),DU_BLANC);
        if(T<S.r1){ if(T>=tM) etiqCraie(c,'? min',210,580,72*zz(T,tM),DU_DUREE); return; }
        if(T>=tQ) ecrire(c,'3 quarts d’heure',210,560,56*zz(T,tQ),DU_BOND);
        alProg(c,[[K('05b-reponse',9),'3 × 15'],[t45,'3 × 15 = 45 min']],T,210,645,62,DU_OK);
        return; }
      if(T>=S.e3){ /* retour à Léa : 1,25 h = 1 h + 0,25 h = 1 h 15 min */
        const k4=i=>K('04-retour-a-lea',i), t1=k4(6), t025=k4(11), t15=k4(14), tF=k4(19);
        deMontre(c,'1,25 h',910,185,340,170,zz(T,S.e3),'vélo');
        part(c,T,100,360,170,60,t1,DU_H,0,T>=t1?zz(T,t1):0); if(T>=t1) ecrire(c,'1 h',100,590,58*zz(T,t1),DU_H);
        if(T>=k4(9)){ part(c,T,450,360,170,15,t025,DU_OK,4,zz(T,k4(9))); ecrire(c,T>=t15?'15 min':'0,25 h',450,590,58*zz(T,T>=t15?t15:k4(9)),DU_OK); ecrire(c,'+',275,360,80,DU_BLANC); }
        alProg(c,[[k4(3),'1,25 h'],[t1,'1,25 h = 1 h + 0,25 h']],T,905,400,44,DU_BLANC);
        if(T>=tF) etiqCraie(c,'Léa : 1 h 15 min',840,520,58*zz(T,tF),DU_OK);
        return; }
      if(T>=S.e2){ /* les dixièmes : on multiplie par 60 ; 0,1 h = 60 ÷ 10 = 6 min ; 0,3 h = 3 × 6 = 18 min */
        const k3=i=>K('03-dixiemes',i), t01=k3(7), t6=k3(17), t03=k3(20), t18=k3(26);
        ecrire(c,'Les autres : on multiplie par 60',528,70,60*zz(T,S.e2),DU_DUREE);
        part(c,T,170,400,215,T>=t03?18:T>=t01?6:0,T>=t03?t03:t01,T>=t03?DU_OK:DU_BOND,10,zz(T,S.e2));
        alProg(c,[[t01,'0,1 h'],[k3(11),'0,1 h = un dixième']],T,780,210,54,DU_BOND);
        alProg(c,[[k3(13),'60 ÷'],[k3(16),'60 ÷ 10'],[t6,'60 ÷ 10 = 6 min']],T,780,300,60,DU_BOND);
        alProg(c,[[t03,'0,3 h'],[k3(23),'0,3 h = 3 × 6'],[t18,'0,3 h = 3 × 6 = 18 min']],T,780,430,52,DU_OK);
        if(T>=t18) etiqCraie(c,'0,1 h = 6 min',780,570,66*zz(T,t18),DU_DUREE);
        return; }
      if(T>=S.e1){ /* les durées à connaître : la demie, le quart, les trois quarts */
        const k2=i=>K('02-demi-et-quarts',i);
        ecrire(c,'Les durées à connaître',528,60,60*zz(T,S.e1),DU_DUREE);
        [[30,'0,5 h',k2(4),k2(9),DU_H,2],[15,'0,25 h',k2(11),k2(17),DU_OK,4],[45,'0,75 h',k2(19),k2(26),DU_BOND,4]].forEach(([m,s,t,tm,coul,n],i)=>{ const x=140+i*385;
          if(T<t&&i) return; part(c,T,x,345,170,m,t+.2,coul,n,i?zz(T,t):1);
          if(T>=t) ecrire(c,s,x,135,64*zz(T,t),coul); if(T>=tm) etiqCraie(c,m+' min',x,590,68*zz(T,tm),coul); });
        return; }
      if(T>=S.sit){ /* Léa, sa montre connectée : 1,25 h de vélo */
        const tC=K('01-situation',4), tM=K('01-situation',7), t125=K('01-situation',19), tQ=K('01-situation',23);
        deLea(c,0,745,1.7,T,T>=tC&&T<tC+2?'leve':'bas');
        if(T>=tC) ecrire(c,'coach sportive',560,60,64*zz(T,tC),DU_DUREE);
        deVelo(c,450,580,1.45);
        if(T>=tM) deMontre(c,T>=t125?'1,25 h':'',880,290,380,210,zz(T,tM),T>=t125?'vélo':'');
        if(T>=tQ) etiqCraie(c,'? h ? min',880,610,70*zz(T,tQ),DU_DUREE);
        return; }
    } });
  return film;
};
