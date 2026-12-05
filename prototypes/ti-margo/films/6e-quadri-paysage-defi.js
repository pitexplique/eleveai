/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 04 : « Défis : reconnaître un quadrilatère » (quadrilatere_defi), ceinture BLEUE, 04/12/2026.
   Voix validée par Frédéric le 04/12 : manim/voix/6e-quadri-defi.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Ambre, joaillière, écrit le nom de chaque pierre sur une étiquette : elle compte les angles droits codés, compare les codages
   des côtés, donne le nom le plus précis ; sans codage, elle écrit seulement « quadrilatère ».
   Q1 → B (carré) ; piège : l'air d'un carré, sans codage ; Q2 → C (quadrilatère : 2 angles droits codés, le trapèze rectangle
   a VISIBLEMENT 2 coins non droits) ; défi : 2 carrés, 1 rectangle, 2 losanges.
   ⛔⛔ Chaque pierre codée passe par qdVerifier ; une pierre « sans codage » n'a AUCUN codage. Questions à x < 480.
   ============================================================ */
const AQ_PIERRES={eme:'#20c997',rub:'#f03e3e',sap:'#4c6ef5',ame:'#be4bdb',top:'#fab005'};
/* Une pierre taillée : remplie, facettes du centre aux sommets, un éclat ; puis les codages (vérifiés) */
function aqPierre(c,P,coul,{droits=[],cotes=[0,0,0,0],u=1,nom='',T=0}={}){
  if(u<=0) return; qdVerifier(P,droits,cotes,nom);
  const cx=P.reduce((s,p)=>s+p[0],0)/4, cy=P.reduce((s,p)=>s+p[1],0)/4;
  c.save(); c.globalAlpha=u; polyCraie(c,P,coul,.55,7);
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; c.beginPath();
  const Q=P.map(([x,y])=>[cx+(x-cx)*.45,cy+(y-cy)*.45]);
  Q.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); P.forEach(([x,y],k)=>{ c.moveTo(x,y); c.lineTo(...Q[k]); }); c.stroke();
  const e=.6+.4*Math.sin(T*3); c.fillStyle=`rgba(255,255,255,${.8*e})`; c.beginPath(); const sx=Q[3][0]*.6+cx*.4, sy=Q[3][1]*.6+cy*.4;
  c.moveTo(sx,sy-14); c.lineTo(sx+4,sy-4); c.lineTo(sx+14,sy); c.lineTo(sx+4,sy+4); c.lineTo(sx,sy+14); c.lineTo(sx-4,sy+4); c.lineTo(sx-14,sy); c.lineTo(sx-4,sy-4); c.closePath(); c.fill();
  c.restore(); if(u<1) return; qdCoins(c,P,droits); qdCotes(c,P,cotes); }
/* Une étiquette de bijoutier : un ticket blanc percé, attaché par un fil ; z : zoom d'apparition */
function aqEtiq(c,txt,x,y,taille=44,z=1,coul='#212529'){ if(z<=0) return; c.font=`800 ${taille*z}px "Segoe UI"`; const w=c.measureText(txt).width+56*z, h=taille*1.45*z;
  c.fillStyle='#fff8e1'; c.strokeStyle='#a16207'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2+18*z,y-h/2); c.lineTo(x+w/2,y-h/2); c.lineTo(x+w/2,y+h/2); c.lineTo(x-w/2+18*z,y+h/2); c.lineTo(x-w/2,y); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1f3b2c'; c.beginPath(); c.arc(x-w/2+20*z,y,6*z,0,7); c.fill(); ecrire(c,txt,x+10*z,y,taille*z,coul); }
/* Ambre, joaillière : cheveux longs, blouse violette, une loupe à la main */
function aqAmbre(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#5c2d0e',coiffure:'long',haut:'#9c36b5',bas:'#343a40',bras,T,
  outil:(c,x,y)=>{ c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(x,y); c.lineTo(x+16,y-20); c.stroke();
    c.fillStyle='rgba(165,216,255,.6)'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.arc(x+28,y-36,20,0,7); c.fill(); c.stroke(); }}); }

/* FIGURE (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question un peu plus
   petite (elle débordait en bas). Locaux à ce film, comme chez PROPRIÉTÉS (521ff6906) : le socle n'est pas touché. */
function fgBarre(c,T,tB,x,y,w){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function fgTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); c.font=`800 ${taille}px "Segoe UI"`;
  fgBarre(c,T,tB,x,y,c.measureText(s).width+24); }
function fgCss(){ if(document.getElementById('fg-css')) return; const s=document.createElement('style'); s.id='fg-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

FILMS['defi']=function(outils){
  const DUR={'00-garde':7.51,'01-situation':12.36,'02-methode':10.04,'03-tableau':10.385,'04-sans-codage':9.22,'05-question':16.66,'05b-reponse':6.82,
    '06-piege':9.92,'07-question':16.32,'07b-reponse':8.85,'08-defi':22.65,'08b-correction':9.025,'09-finale':11.48,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0, ap=(T,t,d=.5)=>T>=t?borne01((T-t)/d):0;
  const TOUS=[0,1,2,3], EG=[1,1,1,1], RIEN=[0,0,0,0];
  const SIT=[[330,520],[600,470],[560,180],[300,230]];
  const MET=qdRect(310,370,460,290);
  const TR=qdRect(180,200,250,140), TL=qdLosange(528,200,95,140), TC=qdCarre(876,200,180);
  const SC=qdRect(300,370,440,280);
  const Q1C=qdCarre(255,300,320);
  const PC=qdCarre(320,400,300);
  const Q2T=[[60,450],[440,450],[320,100],[60,100]];   /* FIGURE (05/12) : remonté de 50 px (place pour 3 lignes et l'étiquette) */
  /* FIGURE (05/12) : pierres espacées (les codages des deux carrés et du rectangle se touchaient) */
  const DP=[qdCarre(110,230,140),qdCarre(330,230,140),qdRect(590,230,230,130),qdLosange(200,460,75,110),qdLosange(420,460,75,110)];
  const DC=[AQ_PIERRES.rub,AQ_PIERRES.rub,AQ_PIERRES.eme,AQ_PIERRES.sap,AQ_PIERRES.sap];
  const DCOD=[{droits:TOUS,cotes:EG},{droits:TOUS,cotes:EG},{droits:TOUS,cotes:[1,2,1,2]},{cotes:EG},{cotes:EG}];

  const film=filmQuadriP(outils,{ DUR, titre:'Défis : quel quadrilatère ?', ceinture:4,
    mini:'Quel nom sur<br>l’étiquette ?', tMini:S=>S.e2+10,
    questions:[
      { choix:['losange','carré','rectangle'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Une pierre a 4 côtés égaux'),d('et 4 angles droits codés.'),d('Quel est son nom le plus précis ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); d("C'est aussi un losange et un rectangle,"); return [d('mais le nom le plus précis est carré.')]; } },
      { choix:['rectangle','carré','quadrilatère'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Une pierre a 2 angles droits codés,'),d("et rien d'autre."),d('Que peut écrire Ambre ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); d('Pour un rectangle, il faut 4 angles droits.'); return [d('Avec 2 seulement,'),d('on écrit quadrilatère.')]; } } ],
    dessiner(c,T,S){ S0=S; fgCss();
      if(T>=S.ap){ /* ce que tu as appris : la méthode en 3 temps + sans codage ; FIGURE (05/12) : ① ② ③ calés à gauche (x = 230) */
        const t1=K('09-finale',5), t2=K('09-finale',10), t3=K('09-finale',14), t4=K('09-finale',22);
        if(T>=t1){ aqPierre(c,qdCarre(130,215,100),AQ_PIERRES.rub,{droits:TOUS,u:ap(T,t1),nom:'appris 1',T}); ecrire(c,'① On compte les angles droits',230,215,48*zz(T,t1),QD_DROIT,'left'); }
        if(T>=t2){ aqPierre(c,qdLosange(130,345,48,66),AQ_PIERRES.sap,{cotes:EG,u:ap(T,t2),nom:'appris 2',T}); ecrire(c,'② On compare les côtés',230,345,48*zz(T,t2),QD_COTE,'left'); }
        if(T>=t3){ aqEtiq(c,'carré',130,470,40,zz(T,t3)); ecrire(c,'③ Le nom le plus précis',230,470,48*zz(T,t3),'#ffd43b','left'); }
        if(T>=t4){ const z=zz(T,t4); ecrire(c,'Sans codage :',380,620,48*z,CRAIE.blanc); aqEtiq(c,'quadrilatère',720,620,44,z); }
        return; }
      if(T>=S.co){ /* correction : les 5 étiquettes, puis le compte */
        DP.forEach((P,i)=>aqPierre(c,P,DC[i],{...DCOD[i],nom:'correction '+i,T}));
        const tc=K('08b-correction',1), tr=K('08b-correction',3), tl=K('08b-correction',5);
        [[tc,'2 carrés',190],[tr,'1 rectangle',310],[tl,'2 losanges',430]].forEach(([t,s,y])=>{ if(T>=t) aqEtiq(c,s,905,y,48,zz(T,t)); });
        if(T>=K('08b-correction',7)) meProg(c,[[K('08b-correction',7),'2 +'],[K('08b-correction',9),'2 + 1 +'],[K('08b-correction',11),'2 + 1 + 2'],[K('08b-correction',12),'2 + 1 + 2 = 5 ✓']],T,800,620,60,CRAIE.ok);
        return; }
      if(T>=S.de){ /* le défi : les 5 pierres arrivent avec leurs codages */
        qdBandeauDefi(c,T,S.de);
        /* FIGURE (05/12) : les 5 pierres paraissent DÈS le début du défi (l'ardoise restait vide ~4 s) */
        [[0,S.de+.3],[1,S.de+.5],[2,S.de+.7],[3,S.de+.9],[4,S.de+1.1]].forEach(([i,t])=>{ if(T>=t) aqPierre(c,DP[i],DC[i],{...DCOD[i],u:ap(T,t),nom:'défi '+i,T}); });
        if(T>=K('08-defi',42)) aqEtiq(c,'carré ?',905,190,48,zz(T,K('08-defi',42)));
        if(T>=K('08-defi',43)) aqEtiq(c,'rectangle ?',905,310,48,zz(T,K('08-defi',43)));
        if(T>=K('08-defi',45)) aqEtiq(c,'losange ?',905,430,48,zz(T,K('08-defi',45)));
        return; }
      if(T>=S.q2){ /* question 2 : 2 angles droits codés et rien d'autre (2 coins visiblement NON droits) */
        aqPierre(c,Q2T,AQ_PIERRES.top,{droits:[0,3],nom:'Q2 trapèze',T});
        if(T>=S.r2){ const tr=K('07b-reponse',4), t2=K('07b-reponse',11), tq=K('07b-reponse',15);
          /* FIGURE (05/12) : « 4 angles droits » en toutes lettres (le □ était minuscule), l'étiquette remontée du bord bas */
          if(T>=tr){ const z=zz(T,tr); ecrire(c,'rectangle : il faut',250,495,40*z,CRAIE.blanc); ecrire(c,'4 angles droits',250,542,40*z,CRAIE.blanc); }
          if(T>=t2){ ecrire(c,'ici : 2 seulement',250,592,40*zz(T,t2),QD_FAUX); }
          if(T>=tq) aqEtiq(c,'quadrilatère',250,655,48,zz(T,tq)); }
        return; }
      if(T>=S.pi){ /* le piège : l'air d'un carré, aucun codage */
        qdBandeauPiege(c,T,S.pi);
        aqPierre(c,PC,AQ_PIERRES.ame,{u:ap(T,K('06-piege',3)),nom:'piège sans codage',T});
        if(T>=K('06-piege',7)) fgTexteBarre(c,T,K('06-piege',10),'« C’est un carré »',XT,220,50,CRAIE.blanc);
        if(T>=K('06-piege',12)) ecrire(c,'pas forcément !',XT,320,52*zz(T,K('06-piege',12)),'#ffd43b');
        if(T>=K('06-piege',15)){ const z=zz(T,K('06-piege',15)); ecrire(c,'Sans codage,',XT,450,50*z,CRAIE.blanc); ecrire(c,'on ne devine pas',XT,515,50*z,CRAIE.blanc); ecrire(c,'à l’œil.',XT,580,50*z,CRAIE.blanc); }
        if(T>=K('06-piege',15)) PC.forEach(([x,y],i)=>{ const [dx,dy]=qdDehors(PC,i); ecrire(c,'?',x+dx*38,y+dy*38,46,'#ffd43b'); });
        return; }
      if(T>=S.q1){ /* question 1 : 4 côtés égaux ET 4 angles droits codés */
        aqPierre(c,Q1C,AQ_PIERRES.rub,{droits:TOUS,cotes:EG,nom:'Q1 carré',T});
        if(T>=S.r1){ const tl=K('05b-reponse',5), tr=K('05b-reponse',8), tc=K('05b-reponse',16);
          if(T>=tl) ecrire(c,'aussi losange ✓',255,520,42*zz(T,tl),CRAIE.blanc);
          if(T>=tr) ecrire(c,'et rectangle ✓',255,575,42*zz(T,tr),CRAIE.blanc);
          if(T>=tc) aqEtiq(c,'carré',255,665,60,zz(T,tc)); }
        return; }
      if(T>=S.e3){ /* sans codage : l'air d'un rectangle, mais rien n'est codé → quadrilatère */
        aqPierre(c,SC,AQ_PIERRES.eme,{nom:'sans codage',T});
        if(T>=K('04-sans-codage',6)) SC.forEach(([x,y],i)=>{ const [dx,dy]=qdDehors(SC,i); ecrire(c,'?',x+dx*38,y+dy*38,46*zz(T,K('04-sans-codage',6)),'#ffd43b'); });
        if(T>=K('04-sans-codage',9)) ecrire(c,'rien n’est codé',XT+40,170,52*zz(T,K('04-sans-codage',9)),'#ffd43b');
        if(T>=K('04-sans-codage',16)){ aqEtiq(c,'rectangle',XT+40,320,48,zz(T,K('04-sans-codage',16))); fgBarre(c,T,K('04-sans-codage',17)+.2,XT+40,320,300); }
        if(T>=K('04-sans-codage',20)) aqEtiq(c,'quadrilatère',XT+40,480,52,zz(T,K('04-sans-codage',20)));
        return; }
      if(T>=S.e2){ /* le tableau : rectangle, losange, carré */
        const t1=K('03-tableau',0), t2=K('03-tableau',8), t3=K('03-tableau',15);
        if(T>=t1){ aqPierre(c,TR,AQ_PIERRES.eme,{droits:TOUS,cotes:[1,2,1,2],u:ap(T,t1),nom:'tab rect',T}); ecrire(c,'4 angles droits',180,390,40*zz(T,t1),QD_DROIT); }
        if(T>=K('03-tableau',3)){ const z=zz(T,K('03-tableau',3)); ecrire(c,'côtés pas',180,440,36*z,QD_COTE); ecrire(c,'tous égaux',180,482,36*z,QD_COTE); }
        if(T>=K('03-tableau',7)) aqEtiq(c,'rectangle',180,580,46,zz(T,K('03-tableau',7)));
        if(T>=t2){ aqPierre(c,TL,AQ_PIERRES.sap,{cotes:EG,u:ap(T,t2),nom:'tab los',T}); ecrire(c,'4 côtés égaux',528,390,40*zz(T,t2),QD_COTE); }
        if(T>=K('03-tableau',11)) ecrire(c,'sans angle droit',528,440,36*zz(T,K('03-tableau',11)),QD_DROIT);
        if(T>=K('03-tableau',14)) aqEtiq(c,'losange',528,580,46,zz(T,K('03-tableau',14)));
        if(T>=t3){ aqPierre(c,TC,AQ_PIERRES.rub,{droits:TOUS,cotes:EG,u:ap(T,t3),nom:'tab carré',T}); ecrire(c,'les deux',876,390,44*zz(T,t3),'#ffd43b'); }
        if(T>=K('03-tableau',17)) aqEtiq(c,'carré',876,580,46,zz(T,K('03-tableau',17)));
        return; }
      if(T>=S.e1){ /* la méthode : ① compter les angles droits codés, ② comparer les codages des côtés */
        const t1=K('02-methode',5), tc=K('02-methode',9), t2=K('02-methode',12), tq=K('02-methode',17);
        const n=T<tc?0:Math.min(4,1+Math.floor((T-tc)/.35));
        aqPierre(c,MET,AQ_PIERRES.eme,{droits:[0,1,2,3].slice(0,n),cotes:T>=tq?[1,2,1,2]:RIEN,nom:'méthode',T});
        if(T>=t1) ecrire(c,'① compter',XT+40,150,54*zz(T,t1),QD_DROIT);
        if(T>=tc) ecrire(c,`les angles droits : ${n}`,XT+40,220,42*zz(T,tc),QD_DROIT);
        if(T>=t2) ecrire(c,'② comparer',XT+40,380,54*zz(T,t2),QD_COTE);
        if(T>=tq) ecrire(c,'les codages des côtés',XT+40,450,40*zz(T,tq),QD_COTE);
        return; }
      if(T>=S.sit){ /* Ambre, sa pierre à 4 côtés, son étiquette */
        aqAmbre(c,55,745,1.3,T,T>=K('01-situation',13)&&T<K('01-situation',21)?'leve':'bas');
        const tp=K('01-situation',8), t4=K('01-situation',19), te=K('01-situation',27);
        if(T>=tp) aqPierre(c,SIT,AQ_PIERRES.ame,{u:ap(T,tp),nom:'sit',T});
        if(T>=t4&&T<t4+1.8) for(let i=0;i<4;i++) if(T>=t4+i*.18) segCraie(c,...SIT[i],...SIT[(i+1)%4],1,CRAIE.ok,12);
        if(T>=K('01-situation',4)) ecrire(c,'joaillière',900,120,54*zz(T,K('01-situation',4)),'#ffd43b');
        if(T>=t4) ecrire(c,'4 côtés',900,260,56*zz(T,t4),QD_FIG);
        if(T>=te){ segCraie(c,SIT[1][0],SIT[1][1],720,560,1,'#a16207',3); aqEtiq(c,'nom ?',800,580,50,zz(T,te)); }
        return; }
    } });
  return film;
};
