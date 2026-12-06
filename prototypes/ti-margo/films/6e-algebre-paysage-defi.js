/* ============================================================
   Série Algèbre 6e — PAYSAGE 04 : « Défis : partager en parts, remonter un motif » (algebre_defi), ceinture BLEUE, 06/12/2026.
   Voix : manim/voix/6e-algebre-defi.json. Socle : films/6e-algebre-paysage.js (filmAlgebreP).
   Timothée, chocolatier : 60 chocolats en 3 boîtes ; boîte 2 = le double (2 parts), boîte 3 = le triple (3 parts) de la boîte 1 :
   6 parts égales, 60 ÷ 6 = 10 → 10, 20, 30 ; on vérifie. Vitrine : 4 chocolats à l'étape 1, + 3 à chaque étape (étages) :
   4, 7, 10, 13 → l'étape 4.
   Q1 → B (40, le triple : 1 + 3 = 4 parts) ; piège : le triple n'est pas 3 parts en tout ; Q2 → A (5, 9, 13, 17 : l'étape 4) ;
   défi : 90 chocolats, boîte 2 = le double, boîte 3 = 30 de plus que la boîte 1 ; correction : on retire 30, 4 parts, 60 ÷ 4 = 15 →
   15, 30, 45 ; 15 + 30 + 45 = 90.
   ⛔⛔ Longueurs JUSTES (alVerifier) ; le nombre de chocolats DESSINÉS est exact (« CHOCOLATS FAUX » dans la console).
   En 6e : aucune lettre, aucune équation. Questions à x < 480.
   ============================================================ */
/* Timothée, chocolatier : veste blanche, toque, tablier chocolat, un chocolat dans la main */
function dfTimothee(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#a0673d',cheveux:'#212529',coiffure:'court',haut:'#f8f9fa',bas:'#495057',tablier:'#8c5a2b',chaussures:'#212529',bras,T,
  tete:c=>{ c.fillStyle='#ffffff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-372,60,58,8); c.fill(); c.stroke();
    c.beginPath(); c.arc(-20,-372,20,0,7); c.arc(0,-384,24,0,7); c.arc(20,-372,20,0,7); c.fill(); c.beginPath(); c.roundRect(-34,-322,68,14,6); c.fill(); c.stroke(); },
  outil:(c,x,y)=>alChocolat(c,x+12,y-30,42)}); }
/* Une pile de chocolats (la vitrine) : étage du bas 4 chocolats, puis 3 par étage ; k = l'étape (1 → 4 chocolats, 2 → 7…) ;
   (x, yBas) = le milieu du bas ; le dernier étage en orange (ce qui s'ajoute) si neuf ; z = apparition */
function dfPile(c,x,yBas,k,{neuf=false,z=1,s=54}={}){ const p=s+6; let n=0;
  for(let e=0;e<k;e++){ const nb=e===0?4:3, y=yBas-p/2-e*p;
    for(let i=0;i<nb;i++){ alChocolat(c,x+(i-(nb-1)/2)*p,y,s,z,neuf&&e===k-1&&k>1?'#e8590c':'#8c5a2b'); n++; } }
  if(n!==4+3*(k-1)) console.error('CHOCOLATS FAUX',k,n); return n; }

FILMS['defi']=function(outils){
  const DUR={'00-garde':6.47,'01-situation':11.685,'02-parts':17.14,'03-calcul':16.545,'04-remonter':16.235,'05-question':20.325,'05b-reponse':10.18,
    '06-piege':10.865,'07-question':18.005,'07b-reponse':5.915,'08-defi':17.6,'08b-correction':26.55,'09-finale':14.155,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* Méthode (écrans 02-03) : une part = 150 px (10 chocolats → 15 px par chocolat) ; boîtes à y 260 / 385 / 510 */
  const kM=15, PM=10*kM, XM=200, HM=95, YM=[260,385,510];
  /* Q1 : 1 part = 90 px (10 chocolats → k 9) ; piège : 1 part = 120 px ; défi : k 10 (part 15 → 150, écart 30 → 300) */
  const k1=9, P1=10*k1, PP=120, kD=10, PD=15*kD, ED=30*kD, XD=200, HD=90, YD=[110,235,360];
  alVerifier(kM,[[PM,10,'boîte 1'],[2*PM,20,'boîte 2'],[3*PM,30,'boîte 3']],'defi méthode');
  alVerifier(k1,[[P1,10,'Q1 1re'],[3*P1,30,'Q1 2de']],'defi Q1');
  alVerifier(kD,[[PD,15,'défi boîte 1'],[2*PD,30,'défi boîte 2'],[PD+ED,45,'défi boîte 3'],[ED,30,'défi écart']],'defi correction');
  /* Une flèche courbe « + n » d'une case à l'autre (au-dessus si dir = −1) */
  function arc(c,x1,x2,y,dir,txt,u=1,coul=AL_ECART,taille=40){ if(u<=0) return; const m=(x1+x2)/2, h=34*dir; c.save(); c.globalAlpha=Math.min(1,u);
    c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1+8,y); c.quadraticCurveTo(m,y+h*1.6,x2-8,y); c.stroke();
    const a=Math.atan2(-h*1.6,(x2-8)-m); c.beginPath(); c.moveTo(x2-8,y); c.lineTo(x2-8-14*Math.cos(a-.5),y-14*Math.sin(a-.5)); c.moveTo(x2-8,y); c.lineTo(x2-8-14*Math.cos(a+.5),y-14*Math.sin(a+.5)); c.stroke();
    c.restore(); if(txt) ecrire(c,txt,m,y+h*1.6+dir*26,taille,coul); }
  /* Une case de nombre (bord craie arrondi) */
  function caseN(c,x,y,w,h,txt,taille,coul,bord='rgba(248,249,250,.85)',pointille=false){ c.save(); if(pointille) c.setLineDash([10,8]); c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.stroke(); c.restore();
    if(txt) ecrire(c,txt,x,y+2,taille,coul); }

  const film=filmAlgebreP(outils,{ DUR, titre:'Défis : parts et motifs', ceinture:4,
    mini:'Le double,<br>le triple…', tMini:S=>S.e1+9,
    questions:[
      { choix:['en 3 parts','en 4 parts','en 2 parts'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Deux boîtes contiennent 40 chocolats.'),d('La seconde a le triple'),d('de la première.'),d('En combien de parts égales coupe-t-on 40 ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('1 part pour la première,'),d('3 pour la seconde : 4 parts.')]; } },
      { choix:['l’étape 4','l’étape 3','l’étape 5'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Un motif : 5 à l’étape 1,'),d('puis 4 de plus'),d('à chaque étape.'),d('Quelle étape vaut 17 ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [d('5, 9, 13, 17 :'),d('on a compté 4 étapes.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const t1=K('09-finale',6), t2=K('09-finale',11), t3=K('09-finale',14), t4=K('09-finale',20), XT=330;
        const tD=S.ap+.1;   /* le 1er dessin dès le titre (ardoise vide ≈ 2,5 s) */
        if(T>=tD){ alBarre(c,20,150,60,50,{u:ap(T,tD,.4)}); alParts(c,20,215,120,50,2,{u:ap(T,tD+.3,.4),coul:AL_ECART});
          if(T>=K('09-finale',8)) ecrire(c,'le double : 2 parts',XT,205,48*zz(T,K('09-finale',8)),AL_BLANC,'left'); }
        if(T>=t2){ alBarre(c,20,300,60,50,{u:ap(T,t2,.4)}); alParts(c,20,365,180,50,3,{u:ap(T,t2+.3,.4),coul:AL_ECART});
          if(T>=K('09-finale',12)) ecrire(c,'le triple : 3 parts',XT,355,48*zz(T,K('09-finale',12)),AL_BLANC,'left'); }
        if(T>=t3){ const p=.5+.5*Math.sin((T-t3)*6); c.save(); c.globalAlpha=.4+.4*p; c.strokeStyle=AL_TOTAL; c.lineWidth=6; c.strokeRect(12,142,76,66); c.strokeRect(12,292,76,66); c.restore();
          ecrire(c,'sans oublier la part de départ !',XT,445,42*zz(T,t3),AL_TOTAL,'left'); }   /* 48 : sortait à droite de 114 px en grossissant */
        if(T>=t4){ alProg(c,[[t4,'4 →'],[t4+.4,'4 → 7 →'],[t4+.8,'4 → 7 → 10 →'],[t4+1.2,'4 → 7 → 10 → 13 ✓']],T,XT+(c.font='800 48px "Segoe UI"',c.measureText('4 → 7 → 10 → 13 ✓').width/2),522,48,AL_OK);   /* aligné sur la colonne de texte */   /* (140, 600) en 38 : trop petit */
          if(T>=K('09-finale',24)) ecrire(c,'on avance étape par étape',XT,592,48*zz(T,K('09-finale',24)),AL_BLANC,'left');
          if(T>=K('09-finale',29)) ecrire(c,'jusqu’au nombre cherché',XT,652,48*zz(T,K('09-finale',29)),AL_BLANC,'left'); }
        return; }
      if(T>=S.co){ /* correction : on retire les 30 en plus, 4 parts égales, 60 ÷ 4 = 15 → 15, 30, 45 ; on vérifie */
        const tR=K('08b-correction',2), t60=K('08b-correction',10), t4p=K('08b-correction',13), t15=K('08b-correction',25), tB1=K('08b-correction',26);
        const tb=[K('08b-correction',28),K('08b-correction',31),K('08b-correction',34)], tB3=K('08b-correction',32), tV=K('08b-correction',35);
        const fl=T>=tR&&T<tR+1.2?.5+.5*Math.sin((T-tR)*12):1, aE=T>=tB3?ap(T,tB3,.5):(T<tR+1.2?fl:1-ap(T,tR+1.2,1.2));
        const coulP=T>=t4p&&T<tB1?AL_OK:AL_BAR, txt=T>=t15?'15':'?';
        const puls=i=>{ const t=K('08b-correction',[16,18,20][i]); return T>=t&&T<t+.8?1+.06*Math.sin((T-t)*Math.PI/.8):1; };
        ['boîte 1','boîte 2','boîte 3'].forEach((s,i)=>ecrire(c,s,XD-110,YD[i]+HD/2,44*puls(i),AL_BLANC));
        alParts(c,XD,YD[0],PD,HD,1,{txts:[txt],coul:coulP,taille:52});
        alParts(c,XD,YD[1],2*PD,HD,2,{txts:[txt,txt],coul:coulP,taille:52});
        alParts(c,XD,YD[2],PD,HD,1,{txts:[txt],coul:coulP,taille:52});
        alEcart(c,XD+PD,YD[2],ED,HD,{alpha:aE,txt:'30',taille:50});
        alAccoladeV(c,XD+PD+ED+22,YD[0],YD[2]+HD,{u:1-ap(T,tB1,.4),txt:T>=t60?'60':'90',taille:60});
        ['15 chocolats','30 chocolats','45 chocolats'].forEach((s,i)=>{ if(T>=tb[i]) ecrire(c,s,XD+PD+ED+60,YD[i]+HD/2,48*zz(T,tb[i]),AL_TOTAL,'left'); });
        if(T<tB1){ alProg(c,[[K('08b-correction',7),'90'],[K('08b-correction',8),'90 −'],[K('08b-correction',9),'90 − 30'],[t60,'90 − 30 = 60']],T,528,525,56,AL_BLANC);
          alProg(c,[[t4p,'4 parts :'],[K('08b-correction',16),'4 parts : 1'],[K('08b-correction',17),'4 parts : 1 +'],[K('08b-correction',18),'4 parts : 1 + 2'],[K('08b-correction',19),'4 parts : 1 + 2 +'],[K('08b-correction',20),'4 parts : 1 + 2 + 1']],T,528,597,56,AL_OK);
          alProg(c,[[K('08b-correction',21),'60'],[K('08b-correction',22),'60 ÷'],[K('08b-correction',24),'60 ÷ 4'],[t15,'60 ÷ 4 = 15']],T,528,668,56,AL_BLANC); }
        else alProg(c,[[tV,'15 +'],[K('08b-correction',38),'15 + 30 +'],[K('08b-correction',40),'15 + 30 + 45'],[K('08b-correction',41),'15 + 30 + 45 = 90 ✓']],T,528,600,64,AL_OK);
        return; }
      if(T>=S.de){ /* le défi : 90 chocolats, 3 boîtes ; boîte 2 = le double de la boîte 1 ; boîte 3 = 30 de plus (les boîtes dès le début) */
        alBandeauDefi(c,T,S.de);
        const t90=K('08-defi',6), t2=K('08-defi',12), t3=K('08-defi',22), tq=K('08-defi',33);
        [200,528,856].forEach((x,i)=>{ const u=ap(T,S.de+.3+i*.2,.5); alBoite(c,x,330,200,170,{alpha:u,etiq:'boîte '+(i+1)+(T>=tq?' : ?':''),taille:32}); });
        alProg(c,[[t90,'90 chocolats'],[K('08-defi',8),'90 chocolats dans'],[K('08-defi',9),'90 chocolats dans 3 boîtes']],T,528,400,52,AL_TOTAL);
        alProg(c,[[t2,'boîte 2 :'],[K('08-defi',16),'boîte 2 : le double'],[K('08-defi',20),'boîte 2 : le double de la boîte 1']],T,528,470,48,AL_BLANC);
        alProg(c,[[t3,'boîte 3 :'],[K('08-defi',25),'boîte 3 : 30 de plus'],[K('08-defi',32),'boîte 3 : 30 de plus que la boîte 1']],T,528,535,48,AL_ECART);
        return; }
      if(T>=S.q2){ /* question 2 : 5 à l'étape 1, + 4 à chaque étape ; quelle étape vaut 17 ? */
        const XS=[-25,115,255,395], Y=300, W=110, H=100;
        const t5=K('07-question',3), t1=K('07-question',6), t4=K('07-question',8), t17=K('07-question',17);
        const tv=[K('07b-reponse',2),K('07b-reponse',3),K('07b-reponse',4),K('07b-reponse',5)], tE=K('07b-reponse',9);
        const enR=T>=S.r2;
        [5,9,13,17].forEach((n,i)=>{ const t=i?tv[i]:t5; if(!(i===0||enR)||T<t) return; const z=zz(T,t);
          caseN(c,XS[i],Y,W,H,String(n),60*z,i===3?AL_OK:AL_TOTAL,i===3?AL_OK:undefined);
          if(i>0||enR) ecrire(c,'étape '+(i+1),XS[i],Y+H/2+34,32,AL_BLANC);   /* « étape 1 » s'écrivait deux fois avant la réponse */
          if(i>0) arc(c,XS[i-1],XS[i],Y-H/2-8,-1,'+ 4',ap(T,t,.3)); });
        if(!enR&&T>=t1) ecrire(c,'étape 1',XS[0],Y+H/2+34,30*zz(T,t1),AL_BLANC);   /* 32 : à 11 px du bord gauche en grossissant */
        if(!enR&&T>=t4){ caseN(c,XS[1],Y,W,H,'?',60,'#ffd43b','rgba(248,249,250,.6)',true); arc(c,XS[0],XS[1],Y-H/2-8,-1,'+ 4',ap(T,t4,.4)); ecrire(c,'+ 4 à chaque étape',215,Y+145,44*zz(T,t4),AL_ECART); }   /* (190, Y+120) : touchait « étape 1 » */
        if(!enR&&T>=t17) etiqCraie(c,'17 : quelle étape ?',240,540,50*zz(T,t17),'#ffd43b');   /* (190, 54) : sortait à gauche en grossissant */
        if(enR&&T>=tE) etiqCraie(c,'on a compté 4 étapes',200,520,42*zz(T,tE),AL_OK);   /* 48 : sortait à gauche de 19 px en grossissant ; x 250 : sous la carte Réponse */
        return; }
      if(T>=S.pi){ /* le piège : le triple, ce n'est pas 3 parts en tout ; la première boîte compte aussi : 1 + 3 = 4 parts */
        alBandeauPiege(c,T,S.pi);
        const t3=K('06-piege',8), tNo=K('06-piege',11), tP=K('06-piege',13), tA=K('06-piege',16), t1=K('06-piege',17), t3b=K('06-piege',20), t4=K('06-piege',22);
        const t3P=S.pi+.3;   /* les 3 parts dès le bandeau (ardoise vide ≈ 3 s) */
        if(T>=t3P) alParts(c,200,200,3*PP,90,3,{u:ap(T,t3P,.5),coul:AL_FAUX,txts:['1 part','1 part','1 part'],taille:30});   /* 36 : « 1 part » collé aux séparations */
        if(T>=t3){
          alTexteBarre(c,T,tNo+.3,'3 parts en tout ?',870,245,52,AL_FAUX); }
        if(T>=tP){ ecrire(c,'première',90,425,40,AL_BLANC); alParts(c,200,380,PP,90,1,{u:ap(T,tP,.4),txts:['1 part'],taille:30}); }   /* la part restait vide ≈ 1 s */
        if(T>=t3b){ ecrire(c,'seconde',90,545,40,AL_BLANC); alParts(c,200,500,3*PP,90,3,{u:ap(T,t3b,.5),txts:['1 part','1 part','1 part'],taille:30}); }
        if(T>=t4) alAccoladeV(c,200+3*PP+22,380,590,{u:ap(T,t4,.4),txt:'4 parts',taille:56,coul:AL_OK});
        if(T>=tA) etiqCraie(c,'la première boîte compte aussi !',528,670,50*zz(T,tA),AL_TOTAL);   /* 690 : touchait le bas en grossissant */
        return; }
      if(T>=S.q1){ /* question 1 : deux boîtes, 40 chocolats, la seconde = le triple de la première ; en combien de parts ? */
        const t40=K('05-question',4), tP=K('05-question',7), tT=K('05-question',10), tq=K('05-question',20);
        const t1=K('05b-reponse',2), t3=K('05b-reponse',7), t4=K('05b-reponse',11), t10=K('05b-reponse',17), tPr=K('05b-reponse',19);
        const enR=T>=S.r1;
        alBoite(c,30,300,150,150,{etiq:'1re',taille:34,alpha:ap(T,K('05-question',2),.5)}); alBoite(c,290,300,260,200,{etiq:'2de',taille:38,alpha:ap(T,K('05-question',2),.5)});
        if(!enR){ if(T>=t40) etiqCraie(c,'40 chocolats',200,385,52*zz(T,t40),AL_TOTAL);
          if(T>=tP) ecrire(c,'2de : le triple de la 1re',200,465,40*zz(T,tT),AL_ECART);   /* 44 : à 2 px du bord gauche en grossissant */
          if(T>=tq) etiqCraie(c,'40 en ? parts égales',200,555,44*zz(T,tq),'#ffd43b'); }   /* 50 : touchait le bord gauche en grossissant */
        else { ecrire(c,'1re',-45,410,40,AL_BLANC); ecrire(c,'2de',-45,515,40,AL_BLANC);
          if(T>=t1) alParts(c,10,370,P1,80,1,{u:ap(T,t1,.4),txts:[T>=t10?'10':'1'],taille:44});
          if(T>=t3) alParts(c,10,475,3*P1,80,3,{u:ap(T,t3,.5),txts:T>=t10?['10','10','10']:['1','1','1'],taille:44});
          if(T>=t4) alAccoladeV(c,10+3*P1+20,370,555,{u:ap(T,t4,.4),txt:'40',txt2:'4 parts',taille:52});
          alProg(c,[[K('05b-reponse',13),'40'],[K('05b-reponse',14),'40 ÷'],[K('05b-reponse',16),'40 ÷ 4'],[t10,'40 ÷ 4 = 10']],T,200,600,56,AL_BLANC);
          if(T>=tPr) etiqCraie(c,'10 dans la première',200,662,46*zz(T,tPr),AL_OK); }
        return; }
      if(T>=S.e3){ /* remonter le motif : 4 chocolats à l'étape 1, puis 3 de plus ; quelle étape en demande 13 ? 4, 7, 10, 13 → l'étape 4 */
        const X=[60,330,600,870], YB=560;
        const t4c=K('04-remonter',7), t3=K('04-remonter',13), tQ=K('04-remonter',19), tc=[26,27,28,29].map(i=>K('04-remonter',i)), tC=K('04-remonter',30), tE4=K('04-remonter',32);
        alProg(c,[[t4c,'4 chocolats'],[K('04-remonter',11),'4 chocolats à l’étape 1']],T,528,80,52,AL_BLANC);
        alProg(c,[[t3,'+ 3'],[K('04-remonter',18),'+ 3 à chaque étape']],T,528,150,52,AL_ECART);
        if(T>=S.e3+.3) dfPile(c,X[0],YB,1,{z:zz(T,S.e3+.3)});
        for(let k=2;k<=4;k++){ const t=tc[k-1]; if(T>=t) dfPile(c,X[k-1],YB,k,{neuf:true,z:zz(T,t)}); }
        [4,7,10,13].forEach((n,i)=>{ const t=i?tc[i]:Math.max(t4c,0); if(T<t) return; const tn=i?t:tc[0];
          if(T>=tn) ecrire(c,String(n),X[i],YB+50,56*zz(T,tn),i===3&&T>=tE4?AL_OK:AL_TOTAL);
          ecrire(c,'étape '+(i+1),X[i],YB+110,40,AL_BLANC);
          if(i>0) ecrire(c,'+ 3',(X[i-1]+X[i])/2,YB+50,40*zz(T,t),AL_ECART); });
        if(T>=tQ&&T<tC) etiqCraie(c,'quelle étape pour 13 ?',528,240,52*zz(T,tQ),'#ffd43b');
        if(T>=tC) etiqCraie(c,'c’est l’étape 4 !',528,240,56*zz(T,tC),AL_OK);
        if(T>=tE4){ c.strokeStyle=AL_OK; c.lineWidth=6; c.beginPath(); c.roundRect(X[3]-135,YB-262,270,402,18); c.stroke(); }
        return; }
      if(T>=S.e1){ /* les parts : boîte 1 = 1 part, boîte 2 = 2 parts (le double), boîte 3 = 3 parts (le triple) ; 6 parts égales ; puis 60 ÷ 6 = 10 */
        const enE2=T>=S.e2;
        const tb=[21,25,29].map(i=>K('02-parts',i)), tp=[23,27,31].map(i=>K('02-parts',i)), tT=K('02-parts',33), t6=K('02-parts',35);
        const t10=enE2?K('03-calcul',4):1e9, tU=enE2?K('03-calcul',8):1e9, tB1=enE2?K('03-calcul',10):1e9, tot=enE2?[12,15,18].map(i=>K('03-calcul',i)):[1e9,1e9,1e9], tV=enE2?K('03-calcul',21):1e9;
        if(!enE2&&T<tb[0]){ const u=1-ap(T,tb[0]-.5,.4); [300,600,900].forEach((x,i)=>alBoite(c,x,640,i?(i===1?230:290):170,i?(i===1?220:260):170,{alpha:Math.min(u,ap(T,S.e1+.2+i*.2,.4)),etiq:'boîte '+(i+1),taille:32})); }
        if(!enE2){ alProg(c,[[K('02-parts',1),'boîte 2 :'],[K('02-parts',5),'boîte 2 : le double'],[K('02-parts',9),'boîte 2 : le double de la boîte 1']],T,528,80,50,AL_BLANC);
          alProg(c,[[K('02-parts',11),'boîte 3 :'],[K('02-parts',14),'boîte 3 : le triple'],[K('02-parts',18),'boîte 3 : le triple de la boîte 1']],T,528,150,50,AL_BLANC); }
        else alProg(c,[[K('03-calcul',0),'60'],[K('03-calcul',1),'60 ÷'],[K('03-calcul',3),'60 ÷ 6'],[t10,'60 ÷ 6 = 10']],T,528,120,64,AL_BLANC);
        for(let i=0;i<3;i++){ if(!enE2&&T<tb[i]) continue; ecrire(c,'boîte '+(i+1),XM-110,YM[i]+HM/2,44*(enE2?1:zz(T,tb[i])),AL_BLANC);
          if(enE2||T>=tp[i]){ const n=i+1, tx=T>=tU?'10':'1 part'; alParts(c,XM,YM[i],n*PM,HM,n,{u:enE2?1:ap(T,tp[i],.5),txts:Array(n).fill(tx),taille:T>=tU?52:38}); }
          if(T>=tot[i]) ecrire(c,(10*(i+1))+' chocolats',XM+3*PM+60,YM[i]+HM/2,48*zz(T,tot[i]),AL_TOTAL,'left'); }
        const uA=enE2?1-ap(T,tB1-.5,.4):(T>=tT?ap(T,tT,.4):0);
        if(uA>0) alAccoladeV(c,XM+3*PM+22,YM[0],YM[2]+HM,{u:uA,txt:T>=t6||enE2?'6 parts':'',txt2:enE2?'60 chocolats':(T>=K('02-parts',37)?'égales':''),taille:56});
        if(enE2) alProg(c,[[tV,'10 +'],[K('03-calcul',23),'10 + 20 +'],[K('03-calcul',25),'10 + 20 + 30'],[K('03-calcul',26),'10 + 20 + 30 = 60 ✓']],T,528,668,58,AL_OK);
        return; }
      if(T>=S.sit){ /* Timothée, chocolatier : 60 chocolats (6 rangées de 10), 3 boîtes */
        dfTimothee(c,55,745,1.3,T,T>=K('01-situation',15)&&T<K('01-situation',22)?'montre':'bas');
        const tC=K('01-situation',4), tCh=K('01-situation',8), tB=K('01-situation',14), t60=K('01-situation',18), t3=K('01-situation',21);
        if(T>=tC) ecrire(c,'chocolatier',600,60,56*zz(T,tC),'#ffd43b');
        if(T>=tCh){ let n=0; for(let r=0;r<6;r++) for(let i=0;i<10;i++){ const t=tCh+r*.12+i*.025; if(T>=t){ alChocolat(c,355+i*46,140+r*46,38,zz(T,t)); n++; } }
          if(T>=tCh+1.2&&n!==60) console.error('CHOCOLATS FAUX','plateau',n); }
        if(T>=t60) etiqCraie(c,'60 chocolats',972,255,44*zz(T,t60),AL_TOTAL);   /* (990, 52) : sortait à droite de 39 px en grossissant */
        if(T>=tB) [380,600,820].forEach((x,i)=>alBoite(c,x,700,170,150,{alpha:ap(T,tB+i*.15,.4),etiq:'boîte '+(i+1),taille:30}));
        if(T>=t3) ecrire(c,'3 boîtes',600,478,52*zz(T,t3),AL_TOTAL);   /* (1040, 630) : sortait à droite en grossissant, collé à la boîte 3 ; au-dessus des boîtes */
        return; }
    } });
  return film;
};
