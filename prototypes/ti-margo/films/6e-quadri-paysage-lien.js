/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 06 : « Propriétés et nature » (lien), ceinture verte, 04/12/2026.
   Voix validée : manim/voix/6e-quadri-lien.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Eva, cartographe, ne voit pas les champs : elle reçoit leurs propriétés par message et écrit leur nom sur la carte.
   4 angles droits → rectangle ; 4 côtés égaux → losange ; les deux → carré.
   Q1 → A (rectangle) ; piège : 4 côtés égaux ne suffisent pas pour dire carré ; Q2 → B (carré) ;
   défi : clôture d'un champ en losange de côté 150 m, 4 × 150 = 600 m. Questions à x < 480.
   ⛔⛔ Le dessin ne contredit jamais la réponse : le rectangle n'est pas carré, le losange n'a pas d'angle droit.
   ============================================================ */
/* PROPRIÉTÉS (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question
   un peu plus petite (elle débordait en bas). Locaux à ce film : le socle 6e-quadri-paysage.js n'est pas touché. */
function ppTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function ppCss(){ if(document.getElementById('pp-css')) return; const s=document.createElement('style'); s.id='pp-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

const LK_PAPIER='#fff3bf', LK_ENCRE='#5c3d1e', LK_CHAMP='#69db7c', LK_CLOT='#b07a3f';
/* Le message reçu : une fiche papier, une à trois lignes */
function lkMessage(c,x,y,lignes,z=1,w=500){ const h=(64+54*lignes.length)*z; c.fillStyle=LK_PAPIER; c.globalAlpha=.95; c.beginPath(); c.roundRect(x-w*z/2,y-h/2,w*z,h,14); c.fill(); c.globalAlpha=1;
  c.strokeStyle='#c0803f'; c.lineWidth=4; c.stroke(); ecrire(c,'Message',x,y-h/2+34*z,36*z,'#a0642c');
  lignes.forEach((s,i)=>ecrire(c,s,x,y-h/2+(90+54*i)*z,46*z,LK_ENCRE)); }
/* Un champ : la figure pleine en vert, le contour en craie */
function lkChamp(c,P,op=.35){ c.globalAlpha=op; c.fillStyle=LK_CHAMP; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.globalAlpha=1; qdTrace(c,P,1,QD_FIG,7); }
/* Eva, cartographe : cheveux longs, veste orange, une carte roulée à la main */
function lkEva(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'long',haut:'#f76707',bas:'#364fc7',bras,T,
  outil:(c,x,y)=>{ c.fillStyle=LK_PAPIER; c.beginPath(); c.roundRect(x-12,y-30,24,60,8); c.fill(); c.strokeStyle='#c0803f'; c.lineWidth=3; c.stroke(); }}); }

FILMS['lien']=function(outils){
  const DUR={'00-garde':5.695,'01-situation':13.665,'02-rectangle':5.845,'03-losange':6.515,'04-carre':9.6,'05-question':15.04,'05b-reponse':4.51,
    '06-piege':11.08,'07-question':17.14,'07b-reponse':4.88,'08-defi':14.155,'08b-correction':8.11,'09-finale':11.24,'10-abonne':6.1};
  const K=(cl,i)=>S0.k(cl,i); let S0=null;
  const RE=qdRect(330,430,440,250), LO=qdLosange(330,430,240,150), CA=qdCarre(330,430,300);
  const QR=qdRect(250,400,380,220), QC=qdCarre(250,400,280), PL=qdLosange(290,420,230,150), DL=qdLosange(528,330,240,150), CL=qdLosange(300,350,230,150);
  const FR=qdRect(230,200,200,110), FL=qdLosange(230,410,120,80), FC=qdCarre(230,610,130);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  qdVerifier(RE,[0,1,2,3],[],'lien rectangle'); qdVerifier(LO,[],[1,1,1,1],'lien losange'); qdVerifier(CA,[0,1,2,3],[1,1,1,1],'lien carré');

  const film=filmQuadriP(outils,{ DUR, titre:'Propriétés et nature', ceinture:3,
    mini:'4 angles droits…<br>quel nom ?', tMini:S=>S.e1+3,
    questions:[
      { choix:['un rectangle','un losange','on ne peut pas savoir'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Un champ a 4 angles droits.'),d('Quel est son nom ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('4 angles droits suffisent :'),d('c’est un rectangle.')]; } },
      { choix:['un losange','un carré','un rectangle'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Un champ a 4 côtés de 200 mètres'),d('et 4 angles droits.'),d('Quel est son nom le plus précis ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('4 côtés égaux et 4 angles droits :'),d('c’est un carré.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',22)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; ppCss();
      if(T>=S.ap){ /* ce que tu as appris : trois messages, trois noms */
        const L=[[FR,5,'4 angles droits → rectangle',[0,1,2,3],[0,0,0,0],200],[FL,9,'4 côtés égaux → losange',[],[1,1,1,1],410],[FC,13,'les deux → carré',[0,1,2,3],[1,1,1,1],610]];
        L.forEach(([P,w,s,dr,co,y])=>{ const t=K('09-finale',w); if(T<t) return; lkChamp(c,P); qdCoins(c,P,dr,20); qdCotes(c,P,co); ecrire(c,s,700,y,46*zz(T,t),CRAIE.blanc); });
        return; }
      if(T>=S.co){ /* correction : 4 côtés égaux, 4 × 150 = 600 m */
        lkChamp(c,CL); qdCotes(c,CL,[1,1,1,1]); qdLongueur(c,CL,0,'150 m',40,CRAIE.blanc,40);
        if(T>=K('08b-correction',4)) for(let i=0;i<4;i++) segCraie(c,CL[i][0],CL[i][1],CL[(i+1)%4][0],CL[(i+1)%4][1],1,LK_CLOT,10);
        if(T>=K('08b-correction',4)) ecrire(c,'4 côtés égaux',XT,200,54*zz(T,K('08b-correction',4)),QD_COTE);
        if(T>=K('08b-correction',7)) ecrire(c,'4 × 150',XT,330,66*zz(T,K('08b-correction',7)),CRAIE.blanc);
        if(T>=K('08b-correction',11)) ecrire(c,'= 600 m',XT,440,76*zz(T,K('08b-correction',11)),CRAIE.ok);
        return; }
      if(T>=S.de){ /* le défi : la clôture tout autour du champ en losange */
        qdBandeauDefi(c,T,S.de); lkChamp(c,DL); qdCotes(c,DL,[1,1,1,1]);
        if(T>=K('08-defi',12)) qdLongueur(c,DL,0,'150 m',44,CRAIE.blanc,40);
        const tc=K('08-defi',18); if(T>=tc) qdTrace(c,DL,borne01((T-tc)/1.4),LK_CLOT,12);
        if(T>=K('08-defi',21)) ecrire(c,'Combien de mètres de clôture ?',528,545,42*zz(T,K('08-defi',21)),LK_PAPIER);
        return; }
      if(T>=S.q2){ /* question 2 : 4 côtés de 200 m et 4 angles droits (à gauche) */
        lkChamp(c,QC); if(T>=K('07-question',4)){ qdCotes(c,QC,[1,1,1,1]); qdLongueur(c,QC,0,'200 m',38,CRAIE.blanc,40); }
        if(T>=K('07-question',11)) qdCoins(c,QC,[0,1,2,3],26);
        if(T>=S.r2&&T>=K('07b-reponse',11)) ecrire(c,'un carré',250,640,52*zz(T,K('07b-reponse',11)),CRAIE.ok);
        return; }
      if(T>=S.pi){ /* le piège : 4 côtés égaux ne suffisent pas pour dire « carré » */
        qdBandeauPiege(c,T,S.pi); lkChamp(c,PL); qdCotes(c,PL,[1,1,1,1]);
        if(T>=K('06-piege',3)) ecrire(c,'4 côtés égaux',XT,200,54*zz(T,K('06-piege',3)),QD_COTE);
        if(T>=K('06-piege',3)) ppTexteBarre(c,T,K('06-piege',6),'→ carré',XT,290,56,CRAIE.blanc);
        if(T>=K('06-piege',12)) ecrire(c,'Pour un carré :',XT,410,50*zz(T,K('06-piege',12)),CRAIE.blanc);
        if(T>=K('06-piege',19)) ecrire(c,'4 côtés égaux',XT,490,48*zz(T,K('06-piege',19)),QD_COTE);
        if(T>=K('06-piege',23)) ecrire(c,'et 4 angles droits',XT,565,48*zz(T,K('06-piege',23)),CRAIE.ok);
        return; }
      if(T>=S.q1){ /* question 1 : 4 angles droits (à gauche, aucun codage de côté) */
        lkChamp(c,QR); if(T>=K('05-question',4)) qdCoins(c,QR,[0,1,2,3],26);
        if(T>=S.r1&&T>=K('05b-reponse',8)) ecrire(c,'un rectangle',250,600,52*zz(T,K('05b-reponse',8)),CRAIE.ok);
        return; }
      const ecran=(P,tm,lignes,tn,nom,dr,co)=>{ lkMessage(c,XT,170,lignes,zz(T,tm)||0.001);
        if(T>=tm+.6){ lkChamp(c,P); qdCoins(c,P,dr,30); qdCotes(c,P,co); }
        if(T>=tn) ecrire(c,nom,XT,420,72*zz(T,tn),LK_PAPIER); };
      if(T>=S.e3){ /* message : 4 angles droits et 4 côtés de même longueur → carré */
        if(T>=K('04-carre',0)) ecran(CA,K('04-carre',0),['4 angles droits','et 4 côtés égaux'],K('04-carre',12),'carré',[0,1,2,3],[1,1,1,1]);
        if(T>=K('04-carre',18)) ecrire(c,'rectangle + losange',XT,540,50*zz(T,K('04-carre',18)),CRAIE.ok);
        return; }
      if(T>=S.e2){ /* message : 4 côtés de même longueur → losange */
        if(T>=K('03-losange',0)) ecran(LO,K('03-losange',0),['4 côtés de même','longueur'],K('03-losange',10),'losange',[],[1,1,1,1]);
        return; }
      if(T>=S.e1){ /* message : 4 angles droits → rectangle */
        if(T>=K('02-rectangle',0)) ecran(RE,K('02-rectangle',0),['4 angles droits'],K('02-rectangle',8),'rectangle',[0,1,2,3],[0,0,0,0]);
        return; }
      if(T>=S.sit){ /* Eva, la carte des champs cachés, le message */
        lkEva(c,55,745,1.3,T,T>=K('01-situation',22)?'leve':'bas');
        const tc=K('01-situation',8), tch=K('01-situation',14), tm=K('01-situation',21), tn=K('01-situation',26);
        if(T>=tc){ c.globalAlpha=borne01((T-tc)/.6); c.fillStyle=LK_PAPIER; c.beginPath(); c.roundRect(380,150,620,360,20); c.fill(); c.globalAlpha=1;
          c.strokeStyle='#c0803f'; c.lineWidth=6; c.stroke(); }
        if(T>=tch) [[490,260],[690,330],[880,250]].forEach(([x,y],i)=>{ if(T<tch+i*.25) return; c.globalAlpha=.55; c.fillStyle=LK_CHAMP; c.beginPath(); c.ellipse(x,y,80,60,0,0,7); c.fill(); c.globalAlpha=1;
          ecrire(c,'?',x,y,64,LK_ENCRE); });
        if(T>=tm) ecrire(c,'Message : leurs propriétés',690,590,50*zz(T,tm),LK_PAPIER);
        if(T>=tn) ecrire(c,'→ leur nom',690,665,50*zz(T,tn),CRAIE.ok);
        return; }
    } });
  return film;
};
