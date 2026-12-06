/* ============================================================
   Série Algèbre 6e — PAYSAGE 02 : « Trouver des prix inconnus » (algebre_inconnues), ceinture verte, 06/12/2026.
   Voix : manim/voix/6e-algebre-inconnues.json. Socle : films/6e-algebre-paysage.js (filmAlgebreP).
   Marius, primeur : le vent a fait tomber ses étiquettes de prix. Ticket 1 : 1 ananas + 2 melons = 10 € ; l'ananas coûte 4 € :
   la barre de 10 a une part de 4 (l'ananas, retirée : elle s'efface) et une part de 6 (2 melons), partagée en 2 parts ÉGALES de 3.
   Tickets 2 et 3 : la partie commune (2 mangues) encadrée en vert, ce qui change (3 citrons, 6 €) en orange : 6 ÷ 3 = 2.
   Q1 → A (13 − 4 = 9 pour 3 melons) ; piège : un seul ticket, 4 et 3 ou 5 et 2 marchent ; Q2 → C (2 pommes de plus, 4 € de plus :
   2 € la pomme) ; défi : avocats et ananas ; correction 4 € l'ananas, 2 € l'avocat.
   ⛔⛔ La barre du ticket 1 a des longueurs JUSTES (alVerifier). Questions à x < 480.
   ============================================================ */
/* Marius, primeur : tablier vert, casquette, un ananas dans la main */
function inMarius(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#212529',coiffure:'court',haut:'#ffd8a8',bas:'#495057',tablier:'#2f9e44',chaussures:'#212529',bras,T,
  tete:c=>{ c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-300,37,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-6,-312,72,12,6); c.fill(); },
  outil:(c,x,y)=>alFruit(c,'ananas',x+16,y-34,.62)}); }
/* Une rangée de fruits : liste de [type, x] à la hauteur y, taille s ; alpha(i) pour en retirer un */
function inRangee(c,liste,y,s,alpha=()=>1){ liste.forEach(([t,x],i)=>alFruit(c,t,x,y,s,alpha(i))); }
/* Un cadre en pointillé arrondi (partie commune : vert ; ce qui change : orange), tracé de u = 0 à 1 (opacité) */
function inCadre(c,x1,x2,y,h,coul,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.setLineDash([16,10]); c.strokeStyle=coul; c.lineWidth=6;
  c.beginPath(); c.roundRect(x1,y-h/2,x2-x1,h,18); c.stroke(); c.restore(); }
/* Le petit ticket de caisse avec son nom (« Ticket 1 ») */
function inTicket(c,s,x,y,w=230,h=70,alpha=1){ if(alpha<=0) return; alTicket(c,x,y,w,h,alpha); c.save(); c.globalAlpha=alpha;
  if(s) ecrire(c,s,x+w/2,y+h/2-4,40,'#212529'); else { c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(x+20,y+20+i*18); c.lineTo(x+w-(i===2?80:20),y+20+i*18); c.stroke(); } } c.restore(); }

FILMS['inconnues']=function(outils){
  const DUR={'00-garde':6.16,'01-situation':12.675,'02-retirer':12.05,'03-partager':7.24,'04-comparer':19.615,'05-question':18.39,'05b-reponse':9.37,
    '06-piege':14.875,'07-question':20.245,'07b-reponse':12.805,'08-defi':16.56,'08b-correction':13.845,'09-finale':10.95,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* ⚠ Le tableau va de x −170 à 1226 : on dessine GRAND (x −120 → 1100) ; pendant une question, de −130 à 520.
     Ticket 1 : la barre de 10 € : k = 60 px par euro (ananas 4 → 240 ; 2 melons 6 → 360, soit 2 × 180) */
  const k=60, XB=20, YB=400, HB=100, WA=4*k, WM=6*k;
  alVerifier(k,[[WA,4,'ananas'],[WM,6,'2 melons'],[WM/2,3,'1 melon'],[WA+WM,10,'ticket 1']],'inconnues barre');
  const FA=XB+WA/2, FM1=XB+WA+WM/4, FM2=XB+WA+3*WM/4, YF=255, SF=1.75;
  /* Tickets 2 et 3 (fruits ×1,25, 120 px d'écart) */
  const T2=[['mangue',200],['mangue',320],['citron',440]], T3=[['mangue',200],['mangue',320],['citron',440],['citron',560],['citron',680],['citron',800]];

  const film=filmAlgebreP(outils,{ DUR, titre:'Des prix inconnus', ceinture:3,
    mini:'Les prix<br>inconnus', tMini:S=>S.e1+5,
    questions:[
      { choix:['9 euros','17 euros','3 euros'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Un ananas coûte 4 euros.'),d('1 ananas et 3 melons coûtent 13 euros.'),d('Combien coûtent les 3 melons ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('On retire l’ananas :'),d('13 − 4, 9 euros pour les 3 melons.')]; } },
      { choix:['4 euros','3 euros','2 euros'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Ticket 1 : 3 kiwis et 1 pomme, 5 euros.'),d('Ticket 2 : 3 kiwis et 3 pommes, 9 euros.'),d('Combien coûte une pomme ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); d('Les 3 kiwis sont sur les deux tickets.'); d('Ce qui change :'); return [d('2 pommes de plus, et 4 euros de plus.'),alPh(d,'4 ÷ 2, 2 euros la pomme.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const t1=K('09-finale',6), t2=K('09-finale',13), t3=K('09-finale',25), XT=330;
        /* l'ananas et le melon dès le titre (l'ardoise restait vide 2,5 s) ; on barre l'ananas au mot « retire » */
        alFruit(c,'ananas',40,200,1.3,T>=t1?1-.7*ap(T,t1+.6,.8):ap(T,S.ap+.1,.5)); alFruit(c,'melon',190,210,1.3,T>=t1?1:ap(T,S.ap+.1,.5));
        if(T>=t1){ if(T>=t1+.6) segCraie(c,-20,270,100,130,ap(T,t1+.6,.4),AL_FAUX,8);
          if(T>=K('09-finale',8)) ecrire(c,'on retire du total',XT,175,48*zz(T,K('09-finale',8)),AL_BLANC,'left'); if(T>=K('09-finale',12)) ecrire(c,'ce qu’on connaît déjà',XT,235,48*zz(T,K('09-finale',12)),AL_BLANC,'left'); }
        if(T>=t2){ const u=ap(T,t2,.5); c.globalAlpha=u; inRangee(c,[['mangue',20],['citron',130]],400,.95); inRangee(c,[['mangue',20],['citron',130],['citron',230]],520,.95); c.globalAlpha=1;
          inCadre(c,-35,75,460,230,AL_OK,u); if(T>=K('09-finale',19)) ecrire(c,'partie commune :',XT,420,48*zz(T,K('09-finale',19)),AL_OK,'left'); }
        if(T>=t3){ inCadre(c,190,275,520,95,AL_ECART,ap(T,t3,.4)); ecrire(c,'on regarde ce qui change',XT,500,48*zz(T,t3),AL_ECART,'left'); }
        return; }
      if(T>=S.co){ /* correction : 2 ananas de plus, 8 € de plus → 4 € l'ananas ; ticket A : 8 − 4 = 4 € pour 2 avocats → 2 € l'avocat */
        const t2a=K('08b-correction',1), t8=K('08b-correction',5), t4=K('08b-correction',13), tA=K('08b-correction',16), t4b=K('08b-correction',21), tAv=K('08b-correction',27);
        const RA=[['avocat',200],['avocat',320],['ananas',440]], RB=[['avocat',200],['avocat',320],['ananas',440],['ananas',560],['ananas',680]];
        ecrire(c,'Ticket A',30,170,46,AL_BLANC); inRangee(c,RA,170,1.1,i=>i===2&&T>=tA?1-.65*ap(T,tA+.3,.8):1); ecrire(c,'= 8 €',540,170,58,AL_TOTAL,'left');
        ecrire(c,'Ticket B',30,320,46,AL_BLANC); inRangee(c,RB,320,1.1); ecrire(c,'= 16 €',780,320,58,AL_TOTAL,'left');
        if(T>=t2a) inCadre(c,495,745,320,140,AL_ECART,ap(T,t2a,.4));
        /* les trois étiquettes sur la même ligne (le 4 € était plus haut que les 2 €) */
        if(T>=t4) alPrix(c,'4 €',440,66,38);
        if(T>=tAv){ [200,320].forEach(x=>alPrix(c,'2 €',x,66,38)); }
        alProg(c,[[K('08b-correction',2),'+ 2 ananas,'],[t8,'+ 2 ananas, + 8 €']],T,500,440,52,AL_ECART);
        alProg(c,[[K('08b-correction',9),'8'],[K('08b-correction',10),'8 ÷'],[K('08b-correction',12),'8 ÷ 2'],[t4,'8 ÷ 2 = 4 €'],[K('08b-correction',15),'8 ÷ 2 = 4 € l’ananas']],T,500,515,52,AL_BLANC);
        alProg(c,[[tA,'Ticket A :'],[K('08b-correction',18),'Ticket A : 8 −'],[K('08b-correction',20),'Ticket A : 8 − 4'],[t4b,'Ticket A : 8 − 4 = 4 €'],[K('08b-correction',24),'Ticket A : 8 − 4 = 4 € pour 2 avocats']],T,500,590,50,AL_BLANC);
        if(T>=K('08b-correction',29)) etiqCraie(c,'donc 2 € l’avocat',500,668,50*zz(T,K('08b-correction',29)),AL_OK);
        return; }
      if(T>=S.de){ /* le défi : ticket A, ticket B ; combien coûte un ananas ? un avocat ? */
        alBandeauDefi(c,T,S.de);
        const tA=K('08-defi',4), t8=K('08-defi',11), tB=K('08-defi',13), t16=K('08-defi',20), tqA=K('08-defi',25), tqV=K('08-defi',28);
        /* dès le début du défi (pas d'ardoise vide) : Marius tend ses deux tickets de caisse ; ils s'effacent quand le ticket A est lu */
        if(T<tA){ const u=Math.min(ap(T,S.de+.1,.4),1-ap(T,tA-.35,.3)); c.save(); c.globalAlpha=Math.max(0,u); inMarius(c,940,745,1.05,T,'montre'); c.restore(); inTicket(c,'',230,250,300,150,u); inTicket(c,'',560,300,300,150,u); }
        if(T>=tA){ ecrire(c,'Ticket A',30,215,46*zz(T,tA),AL_BLANC);
          if(T>=K('08-defi',6)) inRangee(c,[['avocat',200],['avocat',330]],215,1.25,()=>ap(T,K('08-defi',6),.4));
          if(T>=K('08-defi',9)) alFruit(c,'ananas',460,215,1.25,ap(T,K('08-defi',9),.4));
          if(T>=t8) ecrire(c,'= 8 €',560,215,60*zz(T,t8),AL_TOTAL,'left'); }
        if(T>=tB){ ecrire(c,'Ticket B',30,395,46*zz(T,tB),AL_BLANC);
          if(T>=K('08-defi',15)) inRangee(c,[['avocat',200],['avocat',330]],395,1.25,()=>ap(T,K('08-defi',15),.4));
          if(T>=K('08-defi',18)) inRangee(c,[['ananas',460],['ananas',590],['ananas',720]],395,1.25,()=>ap(T,K('08-defi',18),.4));
          if(T>=t16) ecrire(c,'= 16 €',820,395,60*zz(T,t16),AL_TOTAL,'left'); }
        if(T>=tqA) etiqCraie(c,'1 ananas : ? €',260,530,48*zz(T,tqA),'#ffd43b');
        if(T>=tqV) etiqCraie(c,'1 avocat : ? €',800,530,48*zz(T,tqV),'#ffd43b');
        return; }
      if(T>=S.q2){ /* question 2 : ticket 1 (3 kiwis + 1 pomme, 5 €), ticket 2 (3 kiwis + 3 pommes, 9 €) */
        const t1=K('07-question',2), tk1=K('07-question',3), tp1=K('07-question',6), t5=K('07-question',8), t2=K('07-question',11), tk2=K('07-question',12), tp2=K('07-question',15), t9=K('07-question',17);
        const KI=[['kiwi',-50],['kiwi',40],['kiwi',130]];
        if(T>=t1) ecrire(c,'Ticket 1',-85,150,44*zz(T,t1),AL_BLANC,'left');
        if(T>=tk1) inRangee(c,KI,225,1.05,()=>ap(T,tk1,.4));
        if(T>=tp1) alFruit(c,'pomme',240,225,1.05,ap(T,tp1,.4));
        if(T>=t5) ecrire(c,'= 5 €',310,225,54*zz(T,t5),AL_TOTAL,'left');
        if(T>=t2) ecrire(c,'Ticket 2',-85,320,44*zz(T,t2),AL_BLANC,'left');
        if(T>=tk2) inRangee(c,KI,395,1.05,()=>ap(T,tk2,.4));
        if(T>=tp2) inRangee(c,[['pomme',240],['pomme',340],['pomme',440]],395,1.05,()=>ap(T,tp2,.4));
        if(T>=t9) ecrire(c,'= 9 €',335,490,54*zz(T,t9),AL_TOTAL,'left');   /* 370 : touchait la carte en grossissant */
        if(T>=S.r2){ const tc=K('07b-reponse',3), tch=K('07b-reponse',10), t2p=K('07b-reponse',13), t4e=K('07b-reponse',18), t2e=K('07b-reponse',26);
          if(T>=tc){ inCadre(c,-95,175,225,110,AL_OK,ap(T,tc,.4)); inCadre(c,-95,175,395,110,AL_OK,ap(T,tc,.4)); }
          if(T>=tch) inCadre(c,290,490,395,110,AL_ECART,ap(T,tch,.4));
          alProg(c,[[t2p,'+ 2 pommes,'],[t4e,'+ 2 pommes, + 4 €']],T,220,550,48,AL_ECART);
          alProg(c,[[K('07b-reponse',22),'4'],[K('07b-reponse',23),'4 ÷'],[K('07b-reponse',25),'4 ÷ 2'],[t2e,'4 ÷ 2 = 2 €']],T,220,612,54,AL_BLANC);
          if(T>=K('07b-reponse',29)) etiqCraie(c,'1 pomme : 2 €',220,672,46*zz(T,K('07b-reponse',29)),AL_OK); }
        return; }
      if(T>=S.pi){ /* le piège : un seul ticket (1 ananas + 1 melon = 7 €) ne suffit pas : 4 et 3, 5 et 2 marchent aussi */
        alBandeauPiege(c,T,S.pi);
        const tT=K('06-piege',5), tF=S.pi+.3, t7=K('06-piege',12), tNo=K('06-piege',16), tC1=K('06-piege',17), tC2=K('06-piege',21), tOk=K('06-piege',25), tI=K('06-piege',30), tInf=K('06-piege',35);
        if(T>=tF){ alFruit(c,'ananas',60,250,1.6,ap(T,tF,.4)); alFruit(c,'melon',270,260,1.6,ap(T,tF+.2,.4)); }
        if(T>=t7) ecrire(c,'= 7 €',380,260,64*zz(T,t7),AL_TOTAL,'left');
        if(T>=tT) ecrire(c,'1 seul ticket',840,200,54*zz(T,tT),AL_BLANC);
        if(T>=tNo) ecrire(c,'ne suffit pas !',840,270,54*zz(T,tNo),AL_FAUX);
        const ligne=(y,a,b,t,tb)=>{ if(T<t) return; const z=zz(T,t); alFruit(c,'ananas',0,y,.85); ecrire(c,a,60,y,56*z,AL_BLANC,'left');
          ecrire(c,'et',190,y,50*z,AL_BLANC,'left'); if(T>=tb){ alFruit(c,'melon',300,y,.85); ecrire(c,b,370,y,56*zz(T,tb),AL_BLANC,'left'); }
          if(T>=tOk) ecrire(c,'✓',510,y,64*zz(T,tOk),AL_OK,'left'); };
        ligne(450,'4 €','3 €',tC1,K('06-piege',19)); ligne(590,'5 €','2 €',tC2,K('06-piege',23));
        if(T>=tI){ ecrire(c,'2 prix inconnus :',880,430,48*zz(T,tI),AL_TOTAL); }
        if(T>=K('06-piege',33)) ecrire(c,'il faut une',880,510,48*zz(T,K('06-piege',33)),AL_TOTAL);
        if(T>=tInf) ecrire(c,'2e information',880,580,52*zz(T,tInf),AL_TOTAL);
        return; }
      if(T>=S.q1){ /* question 1 : l'ananas à 4 € ; 1 ananas + 3 melons = 13 € */
        const tA=K('05-question',1), t4=K('05-question',4), tR=K('05-question',6), tM=K('05-question',9), t13=K('05-question',12);
        const tRet=K('05b-reponse',3), t9=K('05b-reponse',8), tM3=K('05b-reponse',12), t3=K('05b-reponse',18);
        if(T>=tA) alFruit(c,'ananas',-30,270,1.4,T>=tRet?1-.7*ap(T,tRet+.3,.8):ap(T,tA,.4));
        if(T>=t4) alPrix(c,'4 €',-30,105,44);
        if(T>=tM) inRangee(c,[['melon',125],['melon',270],['melon',415]],280,1.4,()=>ap(T,tM,.4));
        if(T>=t13) alAccolade(c,-80,480,365,{u:ap(T,t13,.4),txt:'13 €',taille:60});
        if(T>=S.r1){ alProg(c,[[K('05b-reponse',5),'13'],[K('05b-reponse',6),'13 −'],[K('05b-reponse',7),'13 − 4'],[t9,'13 − 4 = 9 €']],T,200,530,60,AL_BLANC);
          if(T>=tM3) ecrire(c,'3 melons : 9 €',200,605,48*zz(T,tM3),AL_OK);
          if(T>=t3) etiqCraie(c,'1 melon : 3 €',200,675,46*zz(T,t3),AL_OK); }
        return; }
      if(T>=S.e3){ /* comparer : ticket 2 et ticket 3 ; partie commune (2 mangues) ; ce qui change : 3 citrons, 6 € */
        const t2=K('04-comparer',0), tm2=K('04-comparer',1), tc2=K('04-comparer',5), t8=K('04-comparer',7), t3=K('04-comparer',9), tm3=K('04-comparer',11), tc3=K('04-comparer',14), t14=K('04-comparer',16);
        const tCom=K('04-comparer',19), tCh=K('04-comparer',29), t6=K('04-comparer',34), t2e=K('04-comparer',42);
        if(T>=t2) ecrire(c,'Ticket 2',20,190,46*zz(T,t2),AL_BLANC);
        if(T>=tm2) inRangee(c,T2.slice(0,2),190,1.25,()=>ap(T,tm2,.4));
        if(T>=tc2) alFruit(c,'citron',T2[2][1],190,1.25,ap(T,tc2,.4));
        if(T>=t8) ecrire(c,'= 8 €',530,190,60*zz(T,t8),AL_TOTAL,'left');
        if(T>=t3) ecrire(c,'Ticket 3',20,350,46*zz(T,t3),AL_BLANC);
        if(T>=tm3) inRangee(c,T3.slice(0,2),350,1.25,()=>ap(T,tm3,.4));
        if(T>=tc3) inRangee(c,T3.slice(2),350,1.25,()=>ap(T,tc3,.4));
        if(T>=t14) ecrire(c,'= 14 €',880,350,60*zz(T,t14),AL_TOTAL,'left');
        if(T>=tCom){ inCadre(c,140,380,190,120,AL_OK,ap(T,tCom,.4)); inCadre(c,140,380,350,120,AL_OK,ap(T,tCom,.4)); }
        if(T>=tCh){ inCadre(c,505,855,350,120,AL_ECART,ap(T,tCh,.4)); }
        alProg(c,[[tCh,'+ 3 citrons,'],[t6,'+ 3 citrons, + 6 €']],T,500,468,56,AL_ECART);
        alProg(c,[[K('04-comparer',38),'6'],[K('04-comparer',39),'6 ÷'],[K('04-comparer',41),'6 ÷ 3'],[t2e,'6 ÷ 3 = 2 €']],T,500,550,62,AL_BLANC);
        if(T>=K('04-comparer',45)) etiqCraie(c,'1 citron : 2 €',500,635,56*zz(T,K('04-comparer',45)),AL_OK);
        return; }
      /* ticket 1 : la barre de 10 € (ananas 4 + 2 melons 6), les fruits au-dessus de leur part */
      if(T>=S.e1){
        const tT=K('02-retirer',1), tAn=K('02-retirer',2), tMe=K('02-retirer',5), t10=K('02-retirer',7), t4=K('02-retirer',14), tR=K('02-retirer',18), t6=K('02-retirer',22);
        const enE2=T>=S.e2, t3=enE2?K('03-partager',9):1e9, t2p=enE2?K('03-partager',5):1e9, tUn=enE2?K('03-partager',14):1e9;
        const aA=enE2?0:(T<tR?1:1-ap(T,tR+.4,1));
        if(T>=tT) inTicket(c,'Ticket 1',760,80,280,84,ap(T,tT,.3));
        if(T>=tAn) alFruit(c,'ananas',FA,YF,SF,Math.min(ap(T,tAn,.4),aA));
        if(T>=tMe){ alFruit(c,'melon',FM1,YF+10,SF,ap(T,tMe,.4)); alFruit(c,'melon',FM2,YF+10,SF,ap(T,tMe+.2,.4)); }
        if(T>=t10){ const u=ap(T,t10,.6);
          if(aA>0) alEcart(c,XB,YB,WA,HB,{u,alpha:aA,txt:T>=t4?'4 €':'',taille:50});
          if(T<t2p) alBarre(c,XB+WA,YB,WM,HB,{u,txt:T>=t6||enE2?'6 €':'?',taille:54});
          else alParts(c,XB+WA,YB,WM,HB,2,{txts:T>=t3?['3 €','3 €']:['?','?'],taille:54,coul:AL_OK});
          if(!enE2&&T<t6) alAccolade(c,XB,XB+WA+WM,YB+HB+12,{u,txt:'10 €',taille:60});
          else alAccolade(c,XB+WA,XB+WA+WM,YB+HB+12,{u:enE2?1:ap(T,t6,.4),txt:'6 €',taille:60}); }
        if(T>=t4&&aA>0){ c.globalAlpha=aA; alPrix(c,'4 €',FA,YF-150,48); c.globalAlpha=1; }
        if(!enE2){ alProg(c,[[K('02-retirer',19),'10'],[K('02-retirer',20),'10 −'],[K('02-retirer',21),'10 − 4'],[t6,'10 − 4 = 6 €']],T,880,300,62,AL_BLANC);
          if(T>=K('02-retirer',26)) ecrire(c,'pour 2 melons',880,385,54*zz(T,K('02-retirer',26)),AL_OK); }
        else { alProg(c,[[K('03-partager',5),'6'],[K('03-partager',6),'6 ÷'],[K('03-partager',8),'6 ÷ 2'],[t3,'6 ÷ 2 = 3 €']],T,880,300,62,AL_BLANC);
          if(T>=t3) [FM1,FM2].forEach(x=>alPrix(c,'3 €',x,YF-105,46));
          if(T>=tUn) etiqCraie(c,'1 melon : 3 €',880,410,56*zz(T,tUn),AL_OK); }
        return; }
      if(T>=S.sit){ /* Marius au marché : l'étal, les fruits ; le vent emporte les étiquettes ; les tickets de caisse */
        inMarius(c,55,745,1.3,T,T>=K('01-situation',23)&&T<K('01-situation',28)?'leve':'bas');
        const tP=K('01-situation',4), tF=K('01-situation',8), tV=K('01-situation',15), tTo=K('01-situation',18), tTk=K('01-situation',28);
        if(T>=tP) ecrire(c,'primeur',560,80,56*zz(T,tP),'#ffd43b');
        if(T>=tF){ const u=ap(T,tF,.6); c.globalAlpha=u;
          c.fillStyle='#8c6239'; c.fillRect(300,500,800,30); c.fillRect(320,530,22,170); c.fillRect(1058,530,22,170);
          c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(290,500); for(let i=0;i<=10;i++){ c.lineTo(290+i*82,i%2?540:500); } c.lineTo(1110,500); c.fill();
          [['ananas',380],['melon',530],['mangue',680],['citron',830],['pomme',980]].forEach(([t,x])=>{ alFruit(c,t,x+50,415,1.1); alFruit(c,t,x,440,1.3); });
          c.globalAlpha=1;
          [380,530,680,830,980].forEach((x,i)=>{ const v=T>=tTo?ap(T,tTo+i*.12,1.6):0; if(v>=1) return;
            alPrix(c,'? €',x+20+v*260+Math.sin(T*6+i)*8*v,330-v*300-i*6*v,42,{alpha:1-v}); }); }
        if(T>=tV){ c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let i=0;i<3;i++){ const y=190+i*55, o=((T-tV)*300+i*120)%700;
          c.beginPath(); c.moveTo(300+o,y); c.quadraticCurveTo(360+o,y-30,420+o,y); c.stroke(); } }
        if(T>=tTk){ const u=ap(T,tTk,.5); inTicket(c,'',820,110,220,100,u); inTicket(c,'',870,230,220,100,u); }
        return; }
    } });
  return film;
};
