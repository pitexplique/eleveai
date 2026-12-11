/* ============================================================
   Série Symétrie axiale 6e — PAYSAGE 07 : « Tracer le symétrique sur un quadrillage » (quadrillage), ceinture VERTE, 10/12/2026.
   Voix validée par Frédéric : manim/voix/6e-symetrie-quadrillage.json. Socle : films/6e-symetrie-paysage.js (filmQuadriP).
   Soline, carreleuse, pose une mosaïque retournée de l'autre côté d'une ligne rouge, l'axe d (la voix dit « rouge » :
   l'axe de CE film est rouge, pas rose). On compte les carreaux DEPUIS L'AXE, à angle droit avec l'axe :
   A à 3 carreaux → A′ à 3 ; B à 1 ; C à 4 ; on relie, on plie. Axe penché sur la diagonale des carreaux : A à 2 diagonales.
   Q1 → B (E à 5 carreaux à gauche → 5 à droite, même ligne) ; piège : A est à 2 carreaux de l'axe, on compte 3 carreaux
   DEPUIS A → A′ à 1 carreau de l'axe, trop près ; on recompte depuis l'axe (2 et 2). Q2 → C (en diagonale, à angle droit).
   Défi : un cœur, 9 carreaux bleus à gauche, 3 sur l'axe (l'axe passe au milieu des carreaux) → 9 + 9 + 3 = 21.
   ⛔ Les images des carreaux sont BLEUES (la voix dit « 21 carreaux bleus »), bordées d'orange (la couleur des images).
   Questions à x < 480.
   ============================================================ */
const SL_AXE='#ff4d4f';                               /* « une ligne rouge, l'axe d » */
const SL_U=60, SL_XA=528;                             /* un carreau = 60 px ; l'axe vertical des écrans de méthode */
const SL_Y=430;                                        /* la ligne de B */
/* Le triangle de la mosaïque, en carreaux depuis l'axe (x négatif = à gauche) : A à 3, B à 1, C à 4 */
const SL_TRI=[[-3,-4],[-1,0],[-4,3]];
const slPts=(xa,yr)=>SL_TRI.map(([i,j])=>[xa+i*SL_U,yr+j*SL_U]);

/* Une mosaïque : le polygone découpé en petits carreaux de deux tons, puis son bord */
function slMosaique(c,P,c1,c2,op=1,bord=c1){ if(op<=0) return; c.save(); c.globalAlpha=op; c.beginPath(); P.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.save(); c.clip();
  const xs=P.map(p=>p[0]), ys=P.map(p=>p[1]), x0=Math.min(...xs)-25, y0=Math.min(...ys)-25, x1=Math.max(...xs), y1=Math.max(...ys);
  for(let x=x0,i=0;x<x1;x+=25,i++) for(let y=y0,j=0;y<y1;y+=25,j++){ c.fillStyle=(i+j)%2?c1:c2; c.fillRect(x+2,y+2,21,21); }
  c.restore(); c.strokeStyle=bord; c.lineWidth=6; c.lineJoin='round'; c.stroke(); c.restore(); }
/* Soline, carreleuse : cheveux bouclés, tee-shirt jaune, tablier bleu, un carreau bleu à la main */
function slSoline(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'boucles',haut:'#fcc419',bas:'#495057',tablier:'#1971c2',bras,T,
  outil:(c,x,y)=>{ c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(x-4,y-40,34,34,4); c.fill(); c.stroke(); }}); }
/* L'axe rouge vertical et sa lettre d (en BAS, à droite de l'axe : en haut, elle gênait les nombres comptés) */
function slAxe(c,x,y0,y1,u=1,nom=true){ axeCraie(c,x,y0,y1,u,false,SL_AXE,8); if(nom&&u>=1) ecrire(c,'d',x+30,y1-26,46,SL_AXE); }
/* Un carreau de la mosaïque du défi : (col, rang) → centre ; l'axe passe au milieu de la colonne 0 */
const SL_DU=70, slCase=(i,j)=>[SL_XA+i*SL_DU,185+j*SL_DU];
function slCarreau(c,i,j,{img=false,z=1,lueur=0}={}){ if(z<=0) return; const [x,y]=slCase(i,j), s=(SL_DU-8)*z;
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(x-s/2,y-s/2,s,s,6); c.fill();
  c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.roundRect(x-s/2+6,y-s/2+6,s*.4,s*.25,4); c.fill();
  if(img){ c.strokeStyle=SY_IMG; c.lineWidth=5; c.beginPath(); c.roundRect(x-s/2,y-s/2,s,s,6); c.stroke(); }
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${lueur})`; c.lineWidth=7; c.beginPath(); c.roundRect(x-s/2-5,y-s/2-5,s+10,s+10,9); c.stroke(); } }
/* Le cœur : 9 carreaux à gauche de l'axe (2 + 4 + 2 + 1), 3 sur l'axe (rangs 1 à 3) */
const SL_GAUCHE=[[-2,0],[-3,0],[-1,1],[-2,1],[-3,1],[-4,1],[-1,2],[-2,2],[-1,3]], SL_AXE3=[[0,1],[0,2],[0,3]];

FILMS['quadrillage']=function(outils){
  const DUR={'00-garde':6.2,'01-situation':14.62,'02-compter':9.51,'03-sommets':19.495,'04-axe-penche':14.73,'05-question':20.25,'05b-reponse':6.225,
    '06-piege':11.295,'07-question':20.71,'07b-reponse':8.055,'08-defi':15.05,'08b-correction':12.915,'09-finale':13.9,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0, ap=(T,t,d=.5)=>T>=t?borne01((T-t)/d):0;
  const R=[1,0], Lf=[-1,0], HAUT=[0,-1], BAS=[0,1], r2=Math.SQRT1_2;
  if(SL_GAUCHE.length!==9||SL_AXE3.length!==3) throw new Error('quadrillage : le défi doit avoir 9 + 3 carreaux');

  /* Les écrans de méthode : quadrillage 48 → 1008 × 70 → 730 (130 → 730 sous le bandeau du piège), axe x = 528 */
  const grilleM=(c,y0=70)=>syGrille(c,48,y0,1008,730,SL_U);
  const TRI=slPts(SL_XA,SL_Y), IMG=TRI.map(p=>symX(p,SL_XA));
  [[TRI,[3,1,4]]].forEach(([P,n])=>P.forEach((p,k)=>{ if(Math.abs(SL_XA-p[0])!==n[k]*SL_U) throw new Error('quadrillage : sommet '+k); }));
  const [PA,PB,PC]=TRI, [QA,QB,QC]=IMG;
  /* Les lettres : A à gauche, B sous B, C à gauche ; les images à droite, B′ sous B′ */
  const nomsTri=(c,T,ts=[0,0,0])=>{ if(T>=ts[0]) ecrire(c,'A',PA[0]-42,PA[1]+4,50,SY_FIG); if(T>=ts[1]) ecrire(c,'B',PB[0]-6,PB[1]+50,50,SY_FIG); if(T>=ts[2]) ecrire(c,'C',PC[0]-42,PC[1]+4,50,SY_FIG); };
  const nomImg=(c,k)=>{ const p=IMG[k]; if(k===1) ecrire(c,'B′',p[0]+10,p[1]+50,50,SY_IMG); else ecrire(c,['A′','','C′'][k],p[0]+48,p[1]+4,50,SY_IMG); };

  const film=filmQuadriP(outils,{ DUR, titre:'Tracer le symétrique sur un quadrillage', ceinture:3,
    mini:'Le symétrique<br>sur un<br>quadrillage', tMini:S=>S.k('03-sommets',30),
    questions:[
      { choix:['<span class="long">5 carreaux à gauche,<br>plus haut</span>','<span class="long">5 carreaux à droite,<br>même ligne</span>','<span class="long">10 carreaux à droite</span>'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Le point E est à 5 carreaux'),d('à gauche de l’axe.'),syPh(d,'Où est E′ ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('Même ligne,'),d('même nombre de carreaux,'),d('de l’autre côté de l’axe.')]; } },
      { choix:['tout droit, sur la ligne','tout droit, vers le bas','<span class="long">en diagonale,<br>à angle droit</span>'], bonne:2, lettres:[1,1,1],
        /* carte allégée (relecture 10/12 : « Mets pause » sortait de la carte) : « Pour placer l'image d'un point » est dit, pas écrit */
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); const a=d('L’axe suit la diagonale des carreaux.'); d.saute(5); return [a,d('Comment avance-t-on ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [d('On avance toujours à angle droit avec l’axe.'),d('Ici, en diagonale des carreaux.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',14)?g.ouvre():g.montre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; syCss();
      if(T>=S.ap){ /* ce que tu as appris : un point, l'axe, 3 et 3 ; puis les trois phrases */
        syGrille(c,-140,200,460,560,60); axeCraie(c,160,200,560,1,false,SL_AXE,8);
        const t1=K('09-finale',9), t2=K('09-finale',19), t3=K('09-finale',24), t4=K('09-finale',29);
        const cf={dec:34,cote:BAS,taille:42,lw:9}; syPoint(c,-20,380,'A',SY_FIG,0,-50);
        if(T>=t1) syCompte(c,T,t1,[-20,380],R,3,60,cf);
        if(T>=t2){ syCompte(c,T,t2,[160,380],R,3,60,cf); if(T>=t2+.9) syPoint(c,340,380,'A′',SY_IMG,0,-50); }
        if(T>=t3) angleDroitCraie(c,160,380,1,0,0,-1,28,CRAIE.blanc);
        if(T>=t1) ecrire(c,'On compte depuis l’axe',780,220,48*zz(T,t1),SY_EGAL);
        if(T>=t2) ecrire(c,'Autant de l’autre côté,',780,330,48*zz(T,t2),SY_IMG);
        if(T>=t3) ecrire(c,'à angle droit avec l’axe',780,405,48*zz(T,t3),CRAIE.blanc);
        if(T>=t4){ ecrire(c,'Chaque sommet,',790,520,52*zz(T,t4),CRAIE.jaune); ecrire(c,'puis on relie',790,595,52*zz(T,t4),CRAIE.jaune); }
        return; }
      if(T>=S.co){ /* correction : les 9 images (bleues, bord orange), les 3 de l'axe brillent, 9 + 9 + 3 = 21 */
        syGrille(c,143,150,913,430,SL_DU,'#a5d8ff',.22); axeCraie(c,SL_XA,150,430,1,false,SL_AXE,6);
        const ti=K('08b-correction',7), ta=K('08b-correction',12);
        SL_GAUCHE.forEach(([i,j])=>slCarreau(c,i,j));
        SL_GAUCHE.forEach(([i,j],k)=>slCarreau(c,-i,j,{img:true,z:zz(T,ti+k*.08)}));
        SL_AXE3.forEach(([i,j])=>slCarreau(c,i,j,{lueur:T>=ta&&T<K('08b-correction',20)?.6+.4*Math.sin(T*6):0}));
        ecrire(c,'9',95,265,70,SY_FIG); if(T>=ti) ecrire(c,'9',961,265,70*zz(T,ti),SY_IMG);
        if(T>=ta) ecrire(c,'3',SL_XA,475,64*zz(T,ta),CRAIE.jaune);
        const e=K('08b-correction',20), f=K('08b-correction',22), g3=K('08b-correction',24), h=K('08b-correction',25);
        if(T>=e) meProg(c,[[e,'9 +'],[f,'9 + 9 +'],[g3,'9 + 9 + 3'],[h,'9 + 9 + 3 = 21']],T,528,598,72,CRAIE.blanc);
        if(T>=h) ecrire(c,'21 carreaux bleus ✓',528,676,50*zz(T,h),SY_EGAL);
        return; }
      if(T>=S.de){ /* le défi : le cœur de Soline, 9 à gauche, 3 sur l'axe ; l'autre moitié est à trouver */
        qdBandeauDefi(c,T,S.de);
        syGrille(c,143,150,913,430,SL_DU,'#a5d8ff',.22); axeCraie(c,SL_XA,150,430,1,false,SL_AXE,6); ecrire(c,'d',SL_XA+28,170,42,SL_AXE);
        const t9=K('08-defi',11), t3=K('08-defi',16), tq=K('08-defi',19);
        SL_GAUCHE.forEach(([i,j],k)=>slCarreau(c,i,j,{z:T>=t9?zz(T,t9+k*.07):(T>=S.de+.5?1:0)}));
        if(T>=t9) ecrire(c,'9',95,265,70*zz(T,t9),SY_FIG);
        SL_AXE3.forEach(([i,j],k)=>slCarreau(c,i,j,{z:zz(T,t3+k*.1)}));
        if(T>=t3) ecrire(c,'3',SL_XA,475,64*zz(T,t3),CRAIE.jaune);
        if(T>=tq) ecrire(c,'Combien en tout ?',528,545,54*zz(T,tq),CRAIE.jaune);
        return; }
      if(T>=S.q2){ /* question 2 : l'axe sur la diagonale des carreaux (à gauche) ; la réponse : 2 diagonales, angle droit */
        syGrille(c,-140,160,460,560,50); const H=[160,360], D=[r2,r2], dg={dec:30,cote:[-r2,r2],taille:36,lw:8};
        segCraie(c,-40,560,360,160,1,SL_AXE,7); ecrire(c,'d',384,176,42,SL_AXE);
        syPoint(c,60,260,'A',SY_FIG,-34,-30);
        const tr=T>=S.r2?K('07b-reponse',1):1e9;
        if(T>=tr){ syCompte(c,T,tr,[60,260],D,2,50*Math.SQRT2,dg);
          syCompte(c,T,tr+.7,H,D,2,50*Math.SQRT2,dg);
          if(T>=tr+1.4) syPoint(c,260,460,'A′',SY_IMG,44,20);
          if(T>=K('07b-reponse',6)) angleDroitCraie(c,...H,1,-1,-1,-1,24,CRAIE.blanc); }
        else if(T>=K('07-question',7)) ecrire(c,'?',330,330,72,CRAIE.jaune);
        return; }
      if(T>=S.pi){ /* le piège : A à 2 carreaux ; 3 carreaux comptés DEPUIS A → trop près ; on recompte depuis l'axe */
        qdBandeauPiege(c,T,S.pi); grilleM(c,130); slAxe(c,SL_XA,130,730);
        const A=[SL_XA-2*SL_U,370]; syPoint(c,...A,'A',SY_FIG,-44,-4);
        const tf=K('06-piege',7), tF=K('06-piege',13), tx=K('06-piege',16), tb=K('06-piege',20), tv=K('06-piege',23);
        if(T>=tf&&T<tb) syCompte(c,T,tf,A,R,3,SL_U,{coul:SY_FAUX,cote:HAUT,dec:34,pas:.28});
        /* après la recompte depuis l'axe, le faux A′ s'efface EN ENTIER (sinon sa croix passe sous les chiffres « 1 2 » de droite) */
        if(T>=tF&&T<tb+.5){ const F=[SL_XA+SL_U,370]; c.save(); if(T>=tb) c.globalAlpha=Math.max(0,1-ap(T,tb,.5));
          croixCraie(c,...F,'',SY_FAUX,0,0,12); ecrire(c,'A′ ?',F[0]+10,F[1]+90,46,SY_FAUX); syFaux(c,T,tx,F[0],F[1],38); c.restore(); }
        if(T>=tx&&T<tb) ecrire(c,'trop près !',820,290,52*zz(T,tx),SY_FAUX);
        if(T>=K('06-piege',9)) syTexteBarre(c,T,tx,'depuis A',250,620,52,CRAIE.blanc);
        if(T>=tb){ syCompte(c,T,tb,A,R,2,SL_U,{cote:BAS,pas:.3}); syCompte(c,T,tb+.7,[SL_XA,370],R,2,SL_U,{cote:BAS,pas:.3});
          if(T>=tb+1.3) syPoint(c,SL_XA+2*SL_U,370,'A′',SY_IMG,48,-4); }
        if(T>=tv) ecrire(c,'depuis l’axe ✓',800,620,52*zz(T,tv),SY_EGAL);
        return; }
      if(T>=S.q1){ /* question 1 : E à 5 carreaux à gauche de l'axe (à gauche de l'ardoise) */
        syGrille(c,-140,200,460,550,50); axeCraie(c,160,200,550,1,false,SL_AXE,7); ecrire(c,'d',184,224,42,SL_AXE);
        const E=[-90,400], cq={dec:32,cote:BAS,taille:36,lw:8,pas:.18}; syPoint(c,...E,'E',SY_FIG,0,-46);
        if(T>=K('05-question',6)) syCompte(c,T,K('05-question',6),E,R,5,50,cq);
        const tr=T>=S.r1?K('05b-reponse',1):1e9;
        if(T>=tr){ syCompte(c,T,tr,[160,400],R,5,50,cq); if(T>=tr+1) syPoint(c,410,400,'E′',SY_IMG,0,-46); }
        else if(T>=K('05-question',12)) ecrire(c,'?',320,300,72,CRAIE.jaune);
        return; }
      if(T>=S.e3){ /* l'axe penché, sur la diagonale des carreaux : on avance en diagonale, à angle droit avec l'axe */
        grilleM(c); const H=[528,370], A=[408,250], D=[r2,r2], t0=S.e3, dg={dec:32,cote:[-r2,r2]};
        segCraie(c,168,730,828,70,ap(T,t0+.2,.8),SL_AXE,8); if(T>=t0+1) ecrire(c,'d',852,90,46,SL_AXE);
        const tg=K('04-axe-penche',7); if(T>=tg&&T<K('04-axe-penche',10)) ecrire(c,'la diagonale des carreaux',790,640,42*zz(T,tg),SL_AXE);
        syPoint(c,...A,'A',SY_FIG,-40,-30);
        const tl=K('04-axe-penche',14), tx=K('04-axe-penche',13), td=K('04-axe-penche',16), tc=K('04-axe-penche',27), ti=K('04-axe-penche',34);
        if(T>=tl-.4&&T<td){ syFleche(c,A[0]+20,A[1],A[0]+320,A[1],CRAIE.blanc,6,ap(T,tl-.4,.5)); syFaux(c,T,tl+.2,A[0]+190,A[1],30); }
        if(T>=tx&&T<td) syTexteBarre(c,T,tl+.2,'les lignes',830,430,50,CRAIE.blanc);
        if(T>=td&&T<tc){ /* les diagonales des carreaux, à angle droit avec l'axe */
          for(let k=-2;k<2;k++){ const a=[H[0]+k*SL_U,H[1]+k*SL_U]; segCraie(c,...a,a[0]+SL_U,a[1]+SL_U,ap(T,td+(k+2)*.15,.3),SY_EGAL,6); }
          ecrire(c,'les diagonales',830,560,46*zz(T,td),SY_EGAL); }
        if(T>=K('04-axe-penche',22)) angleDroitCraie(c,...H,1,-1,-1,-1,26,CRAIE.blanc);
        if(T>=K('04-axe-penche',23)&&T<tc) ecrire(c,'angle droit',830,640,46*zz(T,K('04-axe-penche',23)),CRAIE.blanc);
        if(T>=tc){ syCompte(c,T,tc,A,D,2,SL_U*Math.SQRT2,{...dg,pas:.3});
          ecrire(c,'2 diagonales',830,640,46*zz(T,tc),SY_EGAL); }
        if(T>=ti){ syCompte(c,T,ti,H,D,2,SL_U*Math.SQRT2,{...dg,pas:.3}); if(T>=ti+.7) syPoint(c,648,490,'A′',SY_IMG,48,-4); }
        return; }
      if(T>=S.e2){ /* chaque sommet : B à 1, C à 4 ; on relie A′B′C′ ; on plie, ça se superpose */
        grilleM(c); slAxe(c,SL_XA,70,730);
        const k=i=>K('03-sommets',i), tv=k(34), tp=k(37), tS=k(48), tB=k(9), tB2=k(13), tC=k(19), tC2=k(21);
        const fini=T>=tv;
        slMosaique(c,TRI,'#74c0fc','#1c7ed6'); nomsTri(c,T);
        if(!fini){ /* les comptes faits et en cours */
          segCraie(c,...PA,SL_XA,PA[1],1,SY_EGAL,6); segCraie(c,SL_XA,PA[1],...QA,1,SY_EGAL,6);
          if(T>=tB) syCompte(c,T,tB,PB,R,1,SL_U,{cote:HAUT}); if(T>=tB2) syCompte(c,T,tB2,[SL_XA,PB[1]],R,1,SL_U,{cote:HAUT});
          if(T>=tC) syCompte(c,T,tC,PC,R,4,SL_U,{cote:BAS,pas:.2}); if(T>=tC2) syCompte(c,T,tC2,[SL_XA,PC[1]],R,4,SL_U,{cote:BAS,pas:.2}); }
        const pts=[[0,0],[1,tB2+.35],[2,tC2+.9]]; pts.forEach(([i,t])=>{ if(T>=t&&T<tp){ croixCraie(c,...IMG[i],'',SY_IMG,0,0,12); nomImg(c,i); } });
        /* relier A′B′, B′C′, C′A′ au fil de la voix */
        const tr=[k(29),k(32),k(33)];
        if(T<tp){ if(T>=tr[0]) segCraie(c,...QA,...QB,ap(T,tr[0],.4),SY_IMG,7); if(T>=tr[1]) segCraie(c,...QB,...QC,ap(T,tr[1],.4),SY_IMG,7);
          if(T>=tr[2]) segCraie(c,...QC,...QA,ap(T,tr[2],.4),SY_IMG,7); if(T>=tr[2]+.5) slMosaique(c,IMG,'#ffa94d','#e8590c',ap(T,tr[2]+.5,.5),SY_IMG); }
        else { /* le pliage le long de l'axe : l'image se rabat sur la figure */
          const kp=1-2*borne01((T-tp)/Math.max(.8,tS-tp-.3)); slMosaique(c,plieX(IMG,SL_XA,kp),'#ffa94d','#e8590c',.75,SY_IMG);
          ecrire(c,'On plie',860,140,52*zz(T,tp),CRAIE.blanc); }
        if(T>=tS) ecrire(c,'superposés ✓',860,210,52*zz(T,tS),SY_EGAL);
        return; }
      if(T>=S.e1){ /* A est à 3 carreaux de l'axe ; on en compte 3 de l'autre côté, sur la même ligne : A′ */
        grilleM(c); slAxe(c,SL_XA,70,730); slMosaique(c,TRI,'#74c0fc','#1c7ed6'); nomsTri(c,T);
        const t1=K('02-compter',5), t2=K('02-compter',11), tl=K('02-compter',18), tA=K('02-compter',24);
        const lueur=T>=K('02-compter',2)&&T<t1+1; if(lueur){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=6; c.beginPath(); c.arc(...PA,24+4*Math.sin(T*8),0,7); c.stroke(); }
        if(T>=t1) syCompte(c,T,t1,PA,R,3,SL_U,{cote:HAUT});
        if(T>=t2) syCompte(c,T,t2,[SL_XA,PA[1]],R,3,SL_U,{cote:HAUT});
        if(T>=tl){ c.save(); c.setLineDash([12,12]); segCraie(c,68,PA[1],988,PA[1],ap(T,tl,.6),'rgba(255,255,255,.55)',3); c.restore();
          ecrire(c,'même ligne',880,PA[1]+50,40*zz(T,tl),CRAIE.blanc); }
        if(T>=tA){ croixCraie(c,...QA,'',SY_IMG,0,0,13*Math.min(1.3,zz(T,tA))); nomImg(c,0); }
        return; }
      if(T>=S.sit){ /* Soline, sa mosaïque à gauche de la ligne rouge ; la même, retournée, à droite */
        slSoline(c,40,745,1.25,T,T>=K('01-situation',14)&&T<K('01-situation',25)?'montre':'bas');
        const xa=688, P=slPts(xa,430), tg=K('01-situation',8), tm=K('01-situation',15), td=K('01-situation',21), tr=K('01-situation',30);
        if(T>=tg) syGrille(c,268,70,1048,730,SL_U,'#a5d8ff',.28*ap(T,tg,.6));
        if(T>=tm) slMosaique(c,P,'#74c0fc','#1c7ed6',ap(T,tm,.6));
        if(T>=td){ axeCraie(c,xa,70,730,ap(T,td,.7),false,SL_AXE,8); if(T>=K('01-situation',24)) ecrire(c,'d',xa+30,704,50,SL_AXE); }
        if(T>=tr){ const Q=P.map(p=>symX(p,xa)); c.save(); c.setLineDash([16,12]); c.globalAlpha=ap(T,tr,.6);
          c.beginPath(); Q.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.strokeStyle=SY_IMG; c.lineWidth=5; c.stroke(); c.restore();
          ecrire(c,'?',830,400,80*zz(T,tr),CRAIE.jaune); }
        return; }
    } });
  return film;
};
