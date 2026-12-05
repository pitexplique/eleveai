/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 09 : « Les familles de quadrilatères » (familles), ceinture BLEUE, 04/12/2026.
   Voix validée : manim/voix/6e-quadri-familles.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Malo, illustrateur de bandes dessinées, range ses cases en familles : rectangles, losanges, carrés.
   Le carré est un rectangle particulier ET un losange particulier ; l'inverse est faux.
   Q1 → B (un carré est toujours un rectangle) ; piège : un losange n'est pas toujours un carré ; Q2 → A (tout carré est
   un losange) ; défi : 3 cases carrées + 2 rectangles + 1 losange : 3 + 2 = 5 cases à 4 angles droits. Questions à x < 480.
   ============================================================ */
/* PROPRIÉTÉS (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question
   un peu plus petite (elle débordait en bas). Locaux à ce film : le socle 6e-quadri-paysage.js n'est pas touché. */
function ppTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function ppCss(){ if(document.getElementById('pp-css')) return; const s=document.createElement('style'); s.id='pp-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

const FM_PAGE='#f8f9fa', FM_CASE='#4dabf7', FM_R=QD_COTE, FM_L=QD_COTE2;
/* Une case de BD : la figure pleine bleu clair, contour noir épais */
function fmCase(c,P,op=.3,bord='#212529'){ c.globalAlpha=op; c.fillStyle=FM_CASE; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.globalAlpha=1;
  c.strokeStyle=bord; c.lineWidth=6; c.stroke(); }
function fmPage(c,x,y,w,h){ c.fillStyle=FM_PAGE; c.globalAlpha=.92; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,10); c.fill(); c.globalAlpha=1; }
function fmEllipse(c,x,y,rx,ry,coul,u=1){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+u*2*Math.PI); c.stroke(); }
function fmCroix(c,x,y,s=34,coul=QD_FAUX){ segCraie(c,x-s,y-s,x+s,y+s,1,coul,9); segCraie(c,x-s,y+s,x+s,y-s,1,coul,9); }
/* Malo, illustrateur : béret noir, pull violet, un crayon à la main */
function fmMalo(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#212529',coiffure:'court',haut:'#7048e8',bas:'#343a40',bras,T,
  tete:c=>{ c.fillStyle='#212529'; c.beginPath(); c.ellipse(4,-326,44,16,-.15,0,7); c.fill(); c.fillRect(0,-346,8,10); },
  outil:(c,x,y)=>{ c.strokeStyle='#fab005'; c.lineWidth=10; c.beginPath(); c.moveTo(x-6,y-26); c.lineTo(x+6,y+20); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x+7,y+24,4,0,7); c.fill(); }}); }

FILMS['familles']=function(outils){
  const DUR={'00-garde':6.085,'01-situation':12.195,'02-carre-rectangle':9.08,'03-carre-losange':9.265,'04-familles':9.485,'05-question':13.89,'05b-reponse':5.86,
    '06-piege':9.305,'07-question':14.665,'07b-reponse':8.33,'08-defi':15.715,'08b-correction':10.35,'09-finale':10.4,'10-abonne':6.1};
  const K=(cl,i)=>S0.k(cl,i); let S0=null;
  const CA=qdCarre(300,420,260), QC=qdCarre(250,400,250), PL=qdLosange(290,420,230,150);
  /* la page du défi : 3 carrées, 2 rectangles (pas carrés), 1 losange (pas carré) */
  const DQ=[qdCarre(200,250,130),qdCarre(380,250,130),qdCarre(560,250,130)], DR=[qdRect(810,250,240,120),qdRect(290,440,250,120)], DL=qdLosange(620,440,120,80);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  qdVerifier(CA,[0,1,2,3],[1,1,1,1],'familles carré'); qdVerifier(PL,[],[1,1,1,1],'familles losange');

  const film=filmQuadriP(outils,{ DUR, titre:'Les familles de quadrilatères', ceinture:4,
    mini:'Un carré,<br>combien de<br>familles ?', tMini:S=>S.e3+4,
    questions:[
      { choix:['non, jamais','oui, toujours','seulement s’il est grand'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Un carré est-il un rectangle ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('Un carré'),d('a 4 angles droits'+QD_NBSP+':'),d('c’est toujours'),d('un rectangle.')]; } },
      { choix:['tout carré est un losange','tout losange est un carré','tout rectangle est un carré'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Laquelle de ces phrases est vraie ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [d('Un carré a 4 côtés égaux :'),d('c’est un losange.'),d('Les deux autres phrases sont fausses.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',13)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; ppCss();
      if(T>=S.ap){ /* ce que tu as appris */
        fmEllipse(c,170,430,130,110,FM_R); fmEllipse(c,290,430,130,110,FM_L); fmCase(c,qdCarre(230,430,70));
        ecrire(c,'Rectangles',140,290,38,FM_R); ecrire(c,'Losanges',320,572,38,FM_L);
        const L=[[5,'Un carré est à la fois',CRAIE.blanc,190],[11,'un rectangle',CRAIE.ok,250],[11,'et un losange',CRAIE.ok,305],[16,'Mais un rectangle',CRAIE.blanc,410],
          [16,'ou un losange',CRAIE.blanc,465],[22,'n’est pas toujours',QD_FAUX,550],[22,'un carré',QD_FAUX,605]];
        L.forEach(([w,s,col,y])=>{ const t=K('09-finale',w); if(T>=t) ecrire(c,s,745,y,44*zz(T,t),col); });
        return; }
      const page=(ok,tq,tr,tl)=>{ fmPage(c,528,345,1000,380);
        DQ.forEach((P,i)=>{ if(T>=tq+i*.2){ fmCase(c,P); if(ok) qdCoins(c,P,[0,1,2,3],24,CRAIE.ok); } });
        DR.forEach((P,i)=>{ if(T>=tr+i*.2){ fmCase(c,P); if(ok) qdCoins(c,P,[0,1,2,3],24,CRAIE.ok); } });
        if(T>=tl) fmCase(c,DL); };
      if(T>=S.co){ /* correction : 3 + 2 = 5 cases */
        page(T>=K('08b-correction',7),-1,-1,-1);
        const t3=K('08b-correction',10), t2=K('08b-correction',12), t5=K('08b-correction',13);
        /* « 3 + 2 = 5 cases » sur UNE ligne centrée, une seule espace entre « 2 » et « = » (relecture 05/12 : il y avait un grand trou) */
        c.font='800 64px "Segoe UI"'; const wG=c.measureText('3 + 2 ').width, x0=528-c.measureText('3 + 2 = 5 cases').width/2;
        if(T>=t3) ecrire(c,T>=t2?'3 + 2':'3 +',x0,620,64,CRAIE.blanc,'left');
        if(T>=t5) ecrire(c,'= 5 cases',x0+wG,620,64*zz(T,t5),CRAIE.ok,'left');
        if(T>=K('08b-correction',16)) fmCroix(c,DL[0][0]+0,DL[1][1]);
        return; }
      if(T>=S.de){ /* le défi : la page de BD, combien de cases à 4 angles droits ? */
        qdBandeauDefi(c,T,S.de); c.save(); c.translate(528,155); c.scale(.88,.88); c.translate(-528,-155); /* page réduite : la question respire */
        page(false,K('08-defi',9),K('08-defi',12),K('08-defi',21)); c.restore();
        if(T>=K('08-defi',29)) ecrire(c,'Combien ont 4 angles droits ?',528,560,48*zz(T,K('08-defi',29)),CRAIE.jaune);
        return; }
      if(T>=S.q2){ /* question 2 : le carré, ses côtés et ses angles (à gauche) */
        fmCase(c,QC); qdCotes(c,QC,[1,1,1,1]); qdCoins(c,QC,[0,1,2,3],24);
        if(T>=S.r2&&T>=K('07b-reponse',10)) ecrire(c,'un losange',250,610,52*zz(T,K('07b-reponse',10)),CRAIE.ok);
        return; }
      if(T>=S.pi){ /* le piège : un losange n'est pas toujours un carré */
        qdBandeauPiege(c,T,S.pi); fmCase(c,PL); qdCotes(c,PL,[1,1,1,1]);
        if(T>=K('06-piege',17)) qdEquerre(c,PL[0][0],PL[0][1],1,-1,-1,-1,120);
        if(T>=K('06-piege',3)) ppTexteBarre(c,T,K('06-piege',5),'losange = carré',XT,220,54,CRAIE.blanc);
        if(T>=K('06-piege',12)) ecrire(c,'4 côtés égaux',XT,350,52*zz(T,K('06-piege',12)),QD_COTE);
        if(T>=K('06-piege',15)) ecrire(c,'mais pas forcément',XT,440,48*zz(T,K('06-piege',15)),CRAIE.blanc);
        if(T>=K('06-piege',17)) ecrire(c,'d’angle droit',XT,505,48*zz(T,K('06-piege',17)),QD_FAUX);
        return; }
      if(T>=S.q1){ /* question 1 : le carré (à gauche) */
        fmCase(c,QC); qdCotes(c,QC,[1,1,1,1]); qdCoins(c,QC,[0,1,2,3],24);
        if(T>=S.r1&&T>=K('05b-reponse',11)) ecrire(c,'un rectangle',250,610,52*zz(T,K('05b-reponse',11)),CRAIE.ok);
        return; }
      if(T>=S.e3){ /* les deux familles qui se chevauchent ; l'inverse est faux */
        const tR=K('04-familles',8), tL=K('04-familles',13), tF=K('04-familles',17), tr=K('04-familles',21);
        fmEllipse(c,400,390,300,215,FM_R,borne01((T-S.e3)/.8)); ecrire(c,'Rectangles',230,150,44,FM_R);
        if(T>=tL-.4){ fmEllipse(c,656,390,300,215,FM_L,borne01((T-tL+.4)/.8)); ecrire(c,'Losanges',830,150,44,FM_L); }
        const q=qdCarre(528,390,120); fmCase(c,q); qdCotes(c,q,[1,1,1,1]); qdCoins(c,q,[0,1,2,3],24);
        if(T>=tr){ const r=qdRect(250,390,170,90); fmCase(c,r); qdCoins(c,r,[0,1,2,3],16); }
        if(T>=tR&&T<tF) ecrire(c,'dans les deux familles',528,670,46*zz(T,tR),CRAIE.ok);
        if(T>=tF) ecrire(c,'L’inverse est faux',528,670,50*zz(T,tF),QD_FAUX);
        return; }
      const ecran=(cl,tA,mot,tP,eti,coul)=>{ fmCase(c,CA);
        if(cl==='03-carre-losange'||T>=K(cl,17)) qdCotes(c,CA,[1,1,1,1]);
        if(cl==='02-carre-rectangle'||T>=K(cl,18)) qdCoins(c,CA,[0,1,2,3],30);
        if(T>=tA) ecrire(c,mot,XT,200,54*zz(T,tA),CRAIE.blanc);
        if(T>=tP) ecrire(c,'→ '+eti,XT,320,62*zz(T,tP),coul);
        if(T>=tP+1) ecrire(c,eti+' particulier',XT,440,46*zz(T,tP+1),coul); };
      if(T>=S.e2){ ecran('03-carre-losange',K('03-carre-losange',4),'4 côtés égaux',K('03-carre-losange',13),'losange',FM_L); return; }
      if(T>=S.e1){ ecran('02-carre-rectangle',K('02-carre-rectangle',3),'4 angles droits',K('02-carre-rectangle',12),'rectangle',FM_R); return; }
      if(T>=S.sit){ /* Malo et sa planche de BD */
        fmMalo(c,55,745,1.3,T,T>=K('01-situation',13)?'leve':'bas');
        const tp=K('01-situation',6); if(T>=tp){ c.globalAlpha=borne01((T-tp)/.6); fmPage(c,690,320,560,400);
          [qdCarre(520,220,120),qdRect(730,220,240,120),qdLosange(560,410,110,75),qdCarre(800,410,120)].forEach(P=>fmCase(c,P)); c.globalAlpha=1; }
        if(T>=K('01-situation',11)) ecrire(c,'4 côtés',690,585,48*zz(T,K('01-situation',11)),CRAIE.blanc);
        if(T>=K('01-situation',19)) meProg(c,[[K('01-situation',19),'rectangles'],[K('01-situation',21),'rectangles, losanges'],[K('01-situation',24),'rectangles, losanges, carrés']],T,690,660,42,CRAIE.jaune);
        return; }
    } });
  return film;
};
