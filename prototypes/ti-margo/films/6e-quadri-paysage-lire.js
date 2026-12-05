/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 05 : « Lire les propriétés d'un quadrilatère » (lire), ceinture verte, 04/12/2026.
   Voix validée : manim/voix/6e-quadri-lire.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Sacha, ébéniste, lit le plan du dessus d'une table : le rectangle ABCD (A bas-gauche, B bas-droite, C haut-droite,
   D haut-gauche), codé : 4 angles droits, [AB] et [CD] 1 trait, [BC] et [DA] 2 traits. Proportions 120 × 50 (diagonale 130).
   Q1 → C (CD = 120 cm, même codage que AB) ; piège : 1 trait ≠ 2 traits ; Q2 → A (BD = 130 cm) ;
   défi : la baguette tout autour, 120 + 50 + 120 + 50 = 340 cm. Questions à x < 480.
   ============================================================ */
/* PROPRIÉTÉS (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question
   un peu plus petite (elle débordait en bas). Locaux à ce film : le socle 6e-quadri-paysage.js n'est pas touché. */
function ppTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function ppCss(){ if(document.getElementById('pp-css')) return; const s=document.createElement('style'); s.id='pp-css';
  s.textContent='body #carte .q{font-size:42px!important;padding-bottom:18px;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

const LP_BOIS='#c0803f', LP_JAUNE='#ffd43b';
const lpR=(cx,cy,w)=>qdRect(cx,cy,w,w*5/12);                 /* un rectangle aux proportions 120 × 50 */
/* La table vue de dessus : plateau bois sous la figure */
function lpTable(c,P,op=.35){ c.globalAlpha=op; c.fillStyle=LP_BOIS; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.globalAlpha=1; }
/* Sacha, ébéniste : tablier de cuir, chemise verte, un crayon sur l'oreille, un rabot à la main */
function lpSacha(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#e0a878',cheveux:'#6b4226',coiffure:'court',haut:'#2b8a3e',bas:'#495057',tablier:'#8b5a2b',bras,T,
  tete:c=>{ c.strokeStyle=LP_JAUNE; c.lineWidth=7; c.beginPath(); c.moveTo(24,-292); c.lineTo(58,-270); c.stroke(); },
  outil:(c,x,y)=>{ c.fillStyle='#a0642c'; c.beginPath(); c.roundRect(x-26,y-12,52,24,6); c.fill(); c.fillStyle='#ced4da'; c.fillRect(x-6,y-18,12,8); }}); }

FILMS['lire']=function(outils){
  const DUR={'00-garde':7.175,'01-situation':11.84,'02-angles':4.445,'03-cotes':12.875,'04-paralleles':10.72,'05-question':18.615,'05b-reponse':7.69,
    '06-piege':11.37,'07-question':22.39,'07b-reponse':8.76,'08-defi':15.64,'08b-correction':9.835,'09-finale':15.285,'10-abonne':6.1};
  const K=(cl,i)=>S0.k(cl,i); let S0=null;
  const SIT=lpR(640,330,420), BIG=lpR(528,400,600), PQ=lpR(250,380,400), PP=lpR(260,420,380), PD=lpR(528,330,560), PC=lpR(250,360,400), PA=lpR(200,420,300);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0, COT=[1,2,1,2];
  qdVerifier(BIG,[0,1,2,3],COT,'lire rectangle');
  /* Le rectangle codé : coins (liste), côtés (liste d'indices codés) */
  function rect(c,P,{coins=[0,1,2,3],cotes=[0,1,2,3],noms=true,table=true,taille=52}={}){
    if(table) lpTable(c,P); qdTrace(c,P,1,QD_FIG,7); qdCoins(c,P,coins,P===BIG?34:26);
    qdCotes(c,P,COT.map((n,i)=>cotes.includes(i)?n:0)); if(noms) qdNoms(c,P,'ABCD',taille); }
  const cote=(c,P,i,coul,lw=14)=>segCraie(c,P[i][0],P[i][1],P[(i+1)%4][0],P[(i+1)%4][1],1,coul,lw);

  const film=filmQuadriP(outils,{ DUR, titre:'Lire les propriétés', ceinture:3,
    mini:'Que disent<br>les codages ?', tMini:S=>S.e2+5,
    questions:[
      { choix:['60 cm','240 cm','120 cm'], bonne:2, lettres:[2,2,2],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [qdPh(d,'Sur le plan, AB mesure'),d('120 centimètres.'),qdPh(d,'Combien mesure CD ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); return [qdPh(d,'AB et CD ont le même codage :'),d('ils ont la même longueur,'),d('120 centimètres.')]; } },
      { choix:['130 cm','65 cm','260 cm'], bonne:0, lettres:[3,3,3],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [qdPh(d,'Dans le rectangle ABCD,'),qdPh(d,'la diagonale AC mesure'),d('130 centimètres.'),d('Combien mesure l’autre diagonale,'),qdPh(d,'BD ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [d('Dans un rectangle,'),d('les deux diagonales'),d('ont la même longueur'+QD_NBSP+':'),qdPh(d,'BD mesure aussi'),d('130 centimètres.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',19)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; ppCss();
      if(T>=S.ap){ /* ce que tu as appris */
        rect(c,PA,{}); qdDiag(c,PA[0],PA[2],1,QD_DIAG,5); qdDiag(c,PA[1],PA[3],1,QD_DIAG,5);
        const L=[[6,'petit carré → angle droit',CRAIE.blanc,200],[12,'mêmes traits → côtés égaux',QD_COTE,280],[19,'Un rectangle a :',LP_JAUNE,380],
          [22,'4 angles droits',CRAIE.blanc,445],[25,'côtés opposés égaux',QD_COTE,505],[29,'et parallèles',QD_PARA,560],[32,'diagonales de même longueur',QD_DIAG,630]];
        L.forEach(([w,s,col,y])=>{ const t=K('09-finale',w); if(T>=t) ecrire(c,s,720,y,40*zz(T,t),col); });
        return; }
      if(T>=S.co){ /* correction : 120 + 50 + 120 + 50 = 340 */
        rect(c,PC,{noms:false}); const tl=[6,9,11,14].map(i=>K('08b-correction',i)), lab=['120 cm','50 cm','120 cm','50 cm'];
        if(T>=K('08b-correction',2)){ cote(c,PC,0,QD_COTE,12); cote(c,PC,2,QD_COTE,12); }
        tl.forEach((t,i)=>{ if(T>=t){ cote(c,PC,i,LP_JAUNE,12); qdLongueur(c,PC,i,lab[i],40,LP_JAUNE,38); } });
        if(T>=tl[0]) meProg(c,[[tl[0],'120 +'],[tl[1],'120 + 50 +'],[tl[2],'120 + 50 + 120 +'],[tl[3],'120 + 50 + 120 + 50']],T,800,250,44,CRAIE.blanc);
        if(T>=K('08b-correction',15)) ecrire(c,'= 340 cm',800,380,72*zz(T,K('08b-correction',15)),CRAIE.ok);
        return; }
      if(T>=S.de){ /* le défi : la baguette tout autour du dessus de table */
        qdBandeauDefi(c,T,S.de); rect(c,PD,{noms:false});
        if(T>=K('08-defi',10)) qdLongueur(c,PD,0,'120 cm',44,CRAIE.blanc,40);
        if(T>=K('08-defi',14)) qdLongueur(c,PD,1,'50 cm',44,CRAIE.blanc,40);
        const tb=K('08-defi',19); if(T>=tb) qdTrace(c,PD,borne01((T-tb)/1.4),LP_BOIS,14);
        if(T>=K('08-defi',22)) ecrire(c,'Quelle longueur de baguette ?',528,565,44*zz(T,K('08-defi',22)),LP_JAUNE);
        return; }
      if(T>=S.q2){ /* question 2 : la diagonale AC mesure 130, et BD ? (à gauche) */
        rect(c,PQ,{taille:46}); const tAC=K('07-question',10), tBD=K('07-question',20);
        if(T>=tAC){ qdDiag(c,PQ[0],PQ[2],borne01((T-tAC)/.5),QD_DIAG,7); ecrire(c,'AC = 130 cm',250,540,40,QD_DIAG); }
        if(T>=tBD){ qdDiag(c,PQ[1],PQ[3],borne01((T-tBD)/.5),LP_JAUNE,7); if(T<S.r2) ecrire(c,'BD = ?',250,600,40,LP_JAUNE); }
        if(T>=S.r2&&T>=K('07b-reponse',16)) ecrire(c,'BD = 130 cm',250,600,40*zz(T,K('07b-reponse',16)),CRAIE.ok);
        else if(T>=S.r2) ecrire(c,'BD = ?',250,600,40,LP_JAUNE);
        return; }
      if(T>=S.pi){ /* le piège : un trait d'un côté, deux traits de l'autre */
        qdBandeauPiege(c,T,S.pi); rect(c,PP,{cotes:[0,1]});
        if(T>=K('06-piege',3)) cote(c,PP,0,QD_COTE,12);
        if(T>=K('06-piege',7)) cote(c,PP,1,LP_JAUNE,12);
        if(T>=K('06-piege',7)) ecrire(c,'1 trait ≠ 2 traits',XT,220,54*zz(T,K('06-piege',7)),CRAIE.blanc);
        if(T>=K('06-piege',14)) ecrire(c,'pas le même codage',XT,300,48*zz(T,K('06-piege',14)),QD_FAUX);
        if(T>=K('06-piege',17)) ppTexteBarre(c,T,K('06-piege',22),'4 côtés égaux',XT,430,56,CRAIE.blanc);
        if(T>=K('06-piege',25)) ecrire(c,'pas forcément !',XT,530,52*zz(T,K('06-piege',25)),CRAIE.ok);
        return; }
      if(T>=S.q1){ /* question 1 : AB = 120 cm, combien mesure CD ? (à gauche) */
        rect(c,PQ,{taille:46});
        if(T>=K('05-question',7)){ cote(c,PQ,0,QD_COTE,12); qdLongueur(c,PQ,0,'120 cm',38,QD_COTE,40); }
        if(T>=K('05-question',12)){ cote(c,PQ,2,LP_JAUNE,12); if(!(T>=S.r1&&T>=K('05b-reponse',16))) qdLongueur(c,PQ,2,'?',46,LP_JAUNE,40); }
        if(T>=S.r1&&T>=K('05b-reponse',16)) qdLongueur(c,PQ,2,'120 cm',38,CRAIE.ok,40);
        return; }
      if(T>=S.e3){ /* les côtés opposés parallèles ; les diagonales de même longueur */
        rect(c,BIG,{cotes:[]}); const t1=K('04-paralleles',6), t2=K('04-paralleles',11), tAC=K('04-paralleles',20), tBD=K('04-paralleles',23);
        /* les chevrons d'une même paire vont dans le MÊME sens (relecture 05/12) : [DC] de D vers C comme [AB] de A vers B, [AD] de A vers D comme [BC] de B vers C */
        const ch=(i,n)=>{ let [x1,y1]=BIG[i], [x2,y2]=BIG[(i+1)%4]; if(i>=2) [x1,y1,x2,y2]=[x2,y2,x1,y1]; qdChevrons(c,x1,y1,x2,y2,n,QD_PARA); };
        if(T>=t1){ ch(0,1); ch(2,1); } if(T>=t2){ ch(1,2); ch(3,2); }
        if(T>=K('04-paralleles',5)) ecrire(c,'côtés opposés parallèles',528,110,50*zz(T,K('04-paralleles',5)),QD_PARA);
        if(T>=tAC) qdDiag(c,BIG[0],BIG[2],borne01((T-tAC)/.5),QD_DIAG,7);
        if(T>=tBD) qdDiag(c,BIG[1],BIG[3],borne01((T-tBD)/.5),QD_DIAG,7);
        if(T>=K('04-paralleles',25)) ecrire(c,'diagonales de même longueur',528,650,48*zz(T,K('04-paralleles',25)),QD_DIAG);
        return; }
      if(T>=S.e2){ /* les codages des côtés : 1 trait sur AB et CD, 2 traits sur BC et DA */
        const ts=[[3,0],[7,2],[17,1],[21,3]].map(([w,i])=>[K('03-cotes',w),i]);
        rect(c,BIG,{cotes:ts.filter(([t])=>T>=t).map(([,i])=>i)});
        ts.forEach(([t,i])=>{ if(T>=t&&T<t+1.5) cote(c,BIG,i,COT[i]===2?LP_JAUNE:QD_COTE,14); });
        if(T>=K('03-cotes',13)) ecrire(c,'[AB] = [CD]',300,110,50*zz(T,K('03-cotes',13)),QD_COTE);
        if(T>=K('03-cotes',23)) ecrire(c,'[BC] = [DA]',760,110,50*zz(T,K('03-cotes',23)),LP_JAUNE);
        if(T>=K('03-cotes',29)) ecrire(c,'côtés opposés : même longueur',528,650,46*zz(T,K('03-cotes',29)),CRAIE.blanc);
        return; }
      if(T>=S.e1){ /* les petits carrés : 4 angles droits */
        const t0=K('02-angles',2); lpTable(c,BIG); qdTrace(c,BIG,1,QD_FIG,7); qdNoms(c,BIG,'ABCD',52);
        const n=T<t0?0:Math.min(4,1+Math.floor((T-t0)/.45)); qdCoins(c,BIG,[0,1,2,3].slice(0,n),34);
        if(T>=K('02-angles',8)) ecrire(c,'4 angles droits',528,650,56*zz(T,K('02-angles',8)),CRAIE.blanc);
        return; }
      if(T>=S.sit){ /* Sacha et le plan du dessus de la table */
        lpSacha(c,55,745,1.3,T,T>=K('01-situation',19)?'leve':'bas');
        const tp=K('01-situation',13), tr=K('01-situation',21), tn=[22,23,24,25].map(i=>K('01-situation',i)), tc=K('01-situation',28);
        if(T>=tp){ c.globalAlpha=borne01((T-tp)/.6); lpTable(c,SIT); c.globalAlpha=1; qdTrace(c,SIT,borne01((T-tp)/1.2)); }
        if(T>=tc){ qdCoins(c,SIT,[0,1,2,3],26); qdCotes(c,SIT,COT); }
        tn.forEach((t,i)=>{ if(T>=t){ const [dx,dy]=qdDehors(SIT,i); ecrire(c,'ABCD'[i],SIT[i][0]+dx*40,SIT[i][1]+dy*40,52*zz(T,t),CRAIE.blanc); } });
        if(T>=tp) ecrire(c,'le plan du dessus',640,120,50*zz(T,tp),CRAIE.blanc);
        if(T>=tr) ecrire(c,'un rectangle',640,540,54*zz(T,tr),LP_JAUNE);
        if(T>=tc) ecrire(c,'avec des codages',640,620,50*zz(T,tc),QD_COTE);
        return; }
    } });
  return film;
};
