/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 03 : « Rectangle, losange, carré : ce qui les distingue » (quadrilatere_distinguer), ceinture verte, 04/12/2026.
   Voix validée par Frédéric le 04/12 : manim/voix/6e-quadri-distinguer.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Liam, vitrier, compare trois vitres. Le carré a, EN PLUS du rectangle, 4 côtés égaux ; EN PLUS du losange, 4 angles droits.
   Q1 → C (4 côtés égaux) ; piège : un losange n'est pas un carré raté ; Q2 → B (4 angles droits) ;
   défi : la vitre de 60 cm à 4 angles droits → rectangle, oui, mais le nom le plus précis est carré.
   ⛔⛔ Chaque vitre codée passe par qdVerifier ; le losange n'a AUCUN coin droit. Questions à x < 480.
   ============================================================ */
const DQ_VERRE='#a5d8ff', DQ_CADRE='#adb5bd';
/* Une vitre : verre bleuté, un reflet, le cadre gris ; puis les codages (vérifiés). u : apparition */
function dqVitre(c,P,{droits=[],cotes=[0,0,0,0],u=1,nom='',sommets=false}={}){
  if(u<=0) return; qdVerifier(P,droits,cotes,nom);
  c.save(); c.globalAlpha=u; polyCraie(c,P,DQ_VERRE,.32,8);
  const cx=P.reduce((s,p)=>s+p[0],0)/4, cy=P.reduce((s,p)=>s+p[1],0)/4, r=Math.min(...P.map(p=>Math.hypot(p[0]-cx,p[1]-cy)))*.45;
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(cx-r*.9,cy+r*.2); c.lineTo(cx-r*.2,cy-r*.9); c.moveTo(cx-r*.5,cy+r*.6); c.lineTo(cx+r*.1,cy-r*.3); c.stroke();
  c.restore(); if(u<1) return;
  qdCoins(c,P,droits); qdCotes(c,P,cotes);
  if(sommets) P.forEach(([x,y])=>{ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); }); }
/* Liam, vitrier : lunettes de protection, gilet gris, une ventouse à la main */
function dqLiam(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#7c4a1e',coiffure:'court',haut:'#495057',bas:'#1864ab',bras,T,
  tete:c=>{ c.fillStyle='rgba(165,216,255,.8)'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-296,60,22,8); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.fillStyle='#868e96'; c.fillRect(x-5,y-26,10,26); c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(x,y-30,24,10,0,0,7); c.fill(); }}); }

/* FIGURE (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question un peu plus
   petite (elle débordait en bas). Locaux à ce film, comme chez PROPRIÉTÉS (521ff6906) : le socle n'est pas touché. */
function fgBarre(c,T,tB,x,y,w){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function fgTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); c.font=`800 ${taille}px "Segoe UI"`;
  fgBarre(c,T,tB,x,y,c.measureText(s).width+24); }
function fgCss(){ if(document.getElementById('fg-css')) return; const s=document.createElement('style'); s.id='fg-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

FILMS['distinguer']=function(outils){
  const DUR={'00-garde':4.61,'01-situation':10.815,'02-rectangle-carre':10.56,'03-losange-carre':10.425,'04-tableau':11.135,'05-question':14.985,'05b-reponse':8.91,
    '06-piege':11.715,'07-question':15.105,'07b-reponse':9.005,'08-defi':16.85,'08b-correction':10.195,'09-finale':12.4,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0, ap=(T,t,d=.5)=>T>=t?borne01((T-t)/d):0;
  const TOUS=[0,1,2,3], EG=[1,1,1,1];
  const SR=qdRect(340,185,260,150), SL=qdLosange(660,225,110,165), SC=qdCarre(480,525,190);
  const R1=qdRect(240,300,340,200), C1=qdCarre(730,300,250);
  const L2=qdLosange(250,320,140,225), C2=qdCarre(730,320,250);
  const QR=qdRect(140,300,230,140), QC=qdCarre(405,300,170);   /* FIGURE (05/12) : carré écarté de 20 px du rectangle */
  const QL=qdLosange(140,300,95,160), QC2=qdCarre(385,300,170);
  const PL=qdLosange(300,410,150,240);
  const DV=qdCarre(270,340,280);
  const AC1=qdCarre(140,245,145), AC2=qdCarre(140,455,145);   /* FIGURE (05/12) : icônes agrandies (120 → 145), codage moins serré */
  /* Le tableau de Liam : colonnes rectangle, losange, carré */
  const TX=[490,700,910], TY={tete:150,nom:250,r1:380,r2:520};
  const tR=qdRect(TX[0],TY.tete,110,70), tL=qdLosange(TX[1],TY.tete,46,66), tC=qdCarre(TX[2],TY.tete,80);

  const film=filmQuadriP(outils,{ DUR, titre:'Ce qui les distingue', ceinture:3,
    mini:'Ce qui les<br>distingue ?', tMini:S=>S.sit+10.4,
    questions:[
      { choix:['<span class="moyen" style="font-size:.72em">4 angles droits</span>','<span class="moyen" style="font-size:.72em">4 sommets</span>','<span class="moyen" style="font-size:.72em">4 côtés égaux</span>'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d("Qu'est-ce qu'un carré a, et qu'un rectangle n'a pas forcément ?")]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); d('Tous les deux ont 4 angles droits et 4 sommets.'); return [d('Seul le carré a forcément 4 côtés égaux.')]; } },
      { choix:['<span class="moyen" style="font-size:.72em">4 côtés égaux</span>','<span class="moyen" style="font-size:.72em">4 angles droits</span>','<span class="moyen" style="font-size:.72em">2 diagonales</span>'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d("Qu'est-ce qu'un carré a, et qu'un losange n'a pas forcément ?")]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); d('Le losange a déjà 4 côtés égaux.'); return [d("Ce qu'il n'a pas forcément,"),d('ce sont les 4 angles droits.')]; } } ],
    dessiner(c,T,S){ S0=S; fgCss();
      if(T>=S.ap){ /* ce que tu as appris */
        const t1=K('09-finale',5), t2=K('09-finale',14), t3=K('09-finale',21);
        /* FIGURE (05/12) : « carré = » centré sur son bloc de 2 lignes (y = 255 entre 220 et 290 ; 445 entre 410 et 480),
           les 2 lignes du bloc calées à gauche (x = 500) */
        const XB=500;
        if(T>=t1){ dqVitre(c,AC1,{droits:TOUS,cotes:EG,u:ap(T,t1),nom:'appris 1'}); ecrire(c,'carré =',360,255,54*zz(T,t1),QD_FIG); }
        if(T>=K('09-finale',9)) ecrire(c,'rectangle',XB,220,50*zz(T,K('09-finale',9)),CRAIE.blanc,'left');
        if(T>=K('09-finale',11)) ecrire(c,'+ 4 côtés égaux',XB,290,50*zz(T,K('09-finale',11)),QD_COTE,'left');
        if(T>=t2) ecrire(c,'carré =',360,445,54*zz(T,t2),QD_FIG);
        if(T>=t2) dqVitre(c,AC2,{droits:TOUS,cotes:EG,u:ap(T,t2),nom:'appris 2'});
        if(T>=K('09-finale',16)) ecrire(c,'losange',XB,410,50*zz(T,K('09-finale',16)),CRAIE.blanc,'left');
        if(T>=K('09-finale',18)) ecrire(c,'+ 4 angles droits',XB,480,50*zz(T,K('09-finale',18)),QD_DROIT,'left');
        if(T>=t3) etiqCraie(c,'On cherche la propriété EN PLUS',528,630,46*zz(T,t3),'#ffd43b');
        return; }
      if(T>=S.co){ /* correction : oui, rectangle ; mais 4 côtés égaux → carré */
        const tc=K('08b-correction',11);
        dqVitre(c,DV,{droits:TOUS,cotes:T>=tc?EG:[0,0,0,0],nom:'correction vitre'});
        for(let i=0;i<4;i++) qdLongueur(c,DV,i,'60 cm',40);
        if(T>=K('08b-correction',1)) ecrire(c,'Oui : rectangle ✓',XT+30,200,54*zz(T,K('08b-correction',1)),CRAIE.ok);
        if(T>=K('08b-correction',9)) ecrire(c,'Mais 4 côtés égaux',XT+30,320,48*zz(T,K('08b-correction',9)),QD_COTE);
        if(T>=K('08b-correction',15)) ecrire(c,'nom le plus précis :',XT+30,440,46*zz(T,K('08b-correction',15)),CRAIE.blanc);
        if(T>=K('08b-correction',21)) etiqCraie(c,'carré',XT+30,540,84*zz(T,K('08b-correction',21)),'#ffd43b');
        return; }
      if(T>=S.de){ /* le défi : la vitre à 4 angles droits, 4 côtés de 60 cm ; Liam dit « rectangle » */
        qdBandeauDefi(c,T,S.de);
        const t0=K('08-defi',4), ta=K('08-defi',7), tl=K('08-defi',15);
        dqVitre(c,DV,{droits:T>=ta?TOUS:[],u:ap(T,t0),nom:'défi vitre'});
        if(T>=tl) for(let i=0;i<4;i++) if(T>=tl+i*.2) qdLongueur(c,DV,i,'60 cm',40);
        if(T>=K('08-defi',17)){ const z=zz(T,K('08-defi',17)); etiqCraie(c,'Liam dit : « rectangle »',XT+20,200,44*z,CRAIE.blanc,'#1c3d5a'); }
        if(T>=K('08-defi',22)) ecrire(c,'A-t-il raison ?',XT+20,320,50*zz(T,K('08-defi',22)),'#ffd43b');
        if(T>=K('08-defi',26)){ const z=zz(T,K('08-defi',26)); ecrire(c,'Un nom',XT+20,420,50*z,'#ffd43b'); ecrire(c,'plus précis ?',XT+20,485,50*z,'#ffd43b'); }
        return; }
      if(T>=S.q2){ /* question 2 : le losange et le carré ; réponse : les angles droits du carré */
        dqVitre(c,QL,{cotes:EG,nom:'Q2 losange'}); dqVitre(c,QC2,{cotes:EG,droits:TOUS,nom:'Q2 carré'});   /* FIGURE (05/12) : le carré est TOUJOURS codé en entier */
        ecrire(c,'losange',140,500,46,CRAIE.blanc); ecrire(c,'carré',385,500,46,CRAIE.blanc);
        if(T>=S.r2){ const td=K('07b-reponse',6), ta=K('07b-reponse',17);
          if(T>=td&&T<ta){ const a=.5+.5*Math.sin((T-td)*6); c.globalAlpha=a; for(let i=0;i<4;i++){ segCraie(c,...QL[i],...QL[(i+1)%4],1,QD_COTE,12); } c.globalAlpha=1; }
          if(T>=ta) etiqCraie(c,'+ 4 angles droits',270,610,48*zz(T,ta),CRAIE.ok); }
        return; }
      if(T>=S.pi){ /* le piège : le losange n'est pas un carré raté */
        qdBandeauPiege(c,T,S.pi);
        const t0=K('06-piege',3), tc=K('06-piege',14), tm=K('06-piege',20);
        dqVitre(c,PL,{cotes:T>=tc?EG:[0,0,0,0],u:ap(T,t0),nom:'piège losange'});
        if(T>=K('06-piege',5)) fgTexteBarre(c,T,K('06-piege',9),'un carré mal dessiné',XT,220,46,CRAIE.blanc);
        if(T>=tc){ ecrire(c,'vraiment',XT,340,50*zz(T,tc),QD_COTE); ecrire(c,'4 côtés égaux ✓',XT,405,50*zz(T,tc),QD_COTE); }
        if(T>=tc&&T<tc+1.6){ const a=.5+.5*Math.sin((T-tc)*6); c.globalAlpha=a; for(let i=0;i<4;i++) segCraie(c,...PL[i],...PL[(i+1)%4],1,QD_COTE,12); c.globalAlpha=1; }
        if(T>=tm){ const z=zz(T,tm); ecrire(c,'Il lui manque',XT,530,48*z,QD_FAUX); ecrire(c,'les angles droits',XT,595,48*z,QD_FAUX); }
        return; }
      if(T>=S.q1){ /* question 1 : le rectangle et le carré ; réponse : 4 sommets, 4 angles droits, puis les côtés égaux du carré */
        const r=T>=S.r1, ts=r?K('05b-reponse',10):1e9, te=r?K('05b-reponse',17):1e9;
        dqVitre(c,QR,{droits:TOUS,nom:'Q1 rectangle',sommets:T>=ts&&T<te}); dqVitre(c,QC,{droits:TOUS,cotes:EG,nom:'Q1 carré',sommets:T>=ts&&T<te});   /* FIGURE (05/12) : le carré est TOUJOURS codé en entier */
        ecrire(c,'rectangle',140,500,46,CRAIE.blanc); ecrire(c,'carré',405,500,46,CRAIE.blanc);
        if(T>=te) etiqCraie(c,'+ 4 côtés égaux',270,610,48*zz(T,te),CRAIE.ok);
        return; }
      if(T>=S.e3){ /* le tableau de Liam */
        const t0=K('04-tableau',3), ta=K('04-tableau',4), tc=K('04-tableau',12), t2=K('04-tableau',21);
        const u=ap(T,t0,.8);
        c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath();
        c.moveTo(60,310); c.lineTo(60+(1000-60)*u,310); c.moveTo(60,450); c.lineTo(60+(1000-60)*u,450);
        [380,595,805].forEach(x=>{ c.moveTo(x,90); c.lineTo(x,90+(600-90)*u); }); c.stroke();
        dqVitre(c,tR,{u,nom:'tab R'}); dqVitre(c,tL,{u,nom:'tab L'}); dqVitre(c,tC,{u,nom:'tab C'});
        if(u>=1){ ['rectangle','losange','carré'].forEach((s,i)=>ecrire(c,s,TX[i],TY.nom,40,CRAIE.blanc)); }
        if(T>=ta) ecrire(c,'4 angles droits',220,TY.r1,40*zz(T,ta),QD_DROIT);
        if(T>=tc) ecrire(c,'4 côtés égaux',220,TY.r2,40*zz(T,tc),QD_COTE);
        const ok=(x,y,t)=>{ if(T>=t) ecrire(c,'✓',x,y,80*zz(T,t),CRAIE.ok); };
        ok(TX[0],TY.r1,K('04-tableau',8)); ok(TX[2],TY.r1,K('04-tableau',11)); ok(TX[1],TY.r2,K('04-tableau',16)); ok(TX[2],TY.r2,K('04-tableau',19));
        if(T>=t2){ c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(TX[2]-100,95,200,505,20); c.stroke();
          ecrire(c,'les deux !',TX[2],660,46*zz(T,t2),'#ffd43b'); }
        return; }
      if(T>=S.e2){ /* le losange et le carré : 4 côtés égaux tous les deux ; le carré a, en plus, 4 angles droits */
        const tc=K('03-losange-carre',9), ta=K('03-losange-carre',18), tp=K('03-losange-carre',22);
        dqVitre(c,L2,{cotes:T>=tc?EG:[0,0,0,0],nom:'e2 losange'}); dqVitre(c,C2,{cotes:EG,droits:TOUS,nom:'e2 carré'});   /* FIGURE (05/12) : le carré est TOUJOURS codé en entier */
        ecrire(c,'losange',250,595,46,CRAIE.blanc); ecrire(c,'carré',730,505,46,CRAIE.blanc);
        if(T>=tc) ecrire(c,'4 côtés égaux',528,40,44*zz(T,tc),QD_COTE);
        if(T>=ta) etiqCraie(c,'+ 4 angles droits',730,600,46*zz(T,ta),CRAIE.ok);
        if(T>=tp) ecrire(c,'pas forcément',250,670,42*zz(T,tp),'#ced4da');
        return; }
      if(T>=S.e1){ /* le rectangle et le carré : 4 angles droits tous les deux ; le carré a, en plus, 4 côtés égaux */
        const ta=K('02-rectangle-carre',9), tc=K('02-rectangle-carre',18), tp=K('02-rectangle-carre',23);
        dqVitre(c,R1,{droits:T>=ta?TOUS:[],nom:'e1 rectangle'}); dqVitre(c,C1,{droits:TOUS,cotes:EG,nom:'e1 carré'});   /* FIGURE (05/12) : le carré est TOUJOURS codé en entier */
        ecrire(c,'rectangle',240,470,46,CRAIE.blanc); ecrire(c,'carré',730,485,46,CRAIE.blanc);
        if(T>=ta) ecrire(c,'4 angles droits',528,90,44*zz(T,ta),QD_DROIT);
        if(T>=tc){ etiqCraie(c,'+ 4 côtés égaux',730,580,46*zz(T,tc),CRAIE.ok);
          if(T<tc+1.6){ const a=.5+.5*Math.sin((T-tc)*6); c.globalAlpha=a; for(let i=0;i<4;i++) segCraie(c,...C1[i],...C1[(i+1)%4],1,QD_COTE,12); c.globalAlpha=1; } }
        if(T>=tp) ecrire(c,'pas forcément',240,560,42*zz(T,tp),'#ced4da');
        return; }
      if(T>=S.sit){ /* Liam et ses trois vitres ; FIGURE (05/12) : « losange » écarté du coin du carré (700, 425) */
        dqLiam(c,55,745,1.3,T,T>=K('01-situation',11)&&T<K('01-situation',23)+.8?'leve':'bas');
        if(T>=K('01-situation',4)) ecrire(c,'vitrier',930,120,56*zz(T,K('01-situation',4)),'#ffd43b');
        if(T>=K('01-situation',15)) ecrire(c,'3 vitres',930,240,52*zz(T,K('01-situation',15)),CRAIE.blanc);
        [[18,SR,'rectangle',340,305],[20,SL,'losange',700,425],[23,SC,'carré',480,665]].forEach(([w,P,s,x,y])=>{ const t=K('01-situation',w);
          if(T>=t){ dqVitre(c,P,{u:ap(T,t),nom:'sit '+s}); ecrire(c,s,x,y,42*zz(T,t),CRAIE.blanc); } });
        return; }
    } });
  return film;
};
