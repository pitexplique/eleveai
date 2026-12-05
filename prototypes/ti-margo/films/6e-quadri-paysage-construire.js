/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 08 : « Construire un rectangle » (construire), ceinture verte, 04/12/2026.
   Voix validée : manim/voix/6e-quadri-construire.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Lou, maraîchère, veut une planche de potager de 6 m sur 2 m ; elle la dessine d'abord sur son cahier (6 cm × 2 cm) :
   étape 1 le côté AB, étape 2 deux angles droits à l'équerre, étape 3 reporter 2 cm (D, C), étape 4 fermer [CD] et vérifier.
   Q1 → C (un angle droit en B) ; piège : pas de dernier côté à vue d'œil ; Q2 → B (4 côtés égaux) ;
   défi : planche carrée de 3 m, bordure 4 × 3 = 12 m. Questions à x < 480.
   ============================================================ */
/* PROPRIÉTÉS (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question
   un peu plus petite (elle débordait en bas). Locaux à ce film : le socle 6e-quadri-paysage.js n'est pas touché. */
function ppTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function ppCss(){ if(document.getElementById('pp-css')) return; const s=document.createElement('style'); s.id='pp-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

const CS_TERRE='#8b5a2b', CS_POUSSE='#69db7c', CS_BOIS='#b07a3f', CS_GRILLE='#a5d8ff';
const CS_U=35;                                         /* un carreau du cahier = 0,5 cm ; 1 cm = 70 px */
const CS_A=[208,550], CS_B=[628,550], CS_C=[628,410], CS_D=[208,410];
/* Le cahier quadrillé sur l'ardoise */
function csGrille(c,x0=68,y0=130,x1=1000,y1=670){ c.globalAlpha=.18; c.strokeStyle=CS_GRILLE; c.lineWidth=2;
  for(let x=x0;x<=x1;x+=CS_U){ c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); } for(let y=y0+0;y<=y1;y+=CS_U){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); } c.globalAlpha=1; }
/* Une planche de potager (terre + pousses) */
function csPlanche(c,P){ c.fillStyle=CS_TERRE; c.globalAlpha=.6; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.globalAlpha=1;
  const xs=P.map(p=>p[0]), ys=P.map(p=>p[1]), x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
  c.fillStyle=CS_POUSSE; for(let x=x0+30;x<x1-10;x+=50) for(let y=y0+30;y<y1-10;y+=50){ c.beginPath(); c.ellipse(x-6,y,7,13,-.5,0,7); c.ellipse(x+6,y,7,13,.5,0,7); c.fill(); } }
/* Lou, maraîchère : chapeau de paille, salopette verte, une carotte à la main */
function csLou(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#a0522d',coiffure:'long',haut:'#f8f9fa',bas:'#2b8a3e',tablier:'#2b8a3e',bras,T,
  tete:c=>{ c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(0,-318,70,14,0,0,7); c.fill(); c.beginPath(); c.arc(0,-322,36,Math.PI,2*Math.PI); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(x-8,y-16); c.lineTo(x+8,y-16); c.lineTo(x,y+26); c.closePath(); c.fill(); c.fillStyle='#2b8a3e'; c.fillRect(x-6,y-28,12,12); }}); }
/* Une équerre posée au sommet (x, y) : un bras vers (ux, uy), l'autre vers (vx, vy) */
const csEq=(c,[x,y],u,v,s=150)=>qdEquerre(c,x,y,u[0],u[1],v[0],v[1],s);

FILMS['construire']=function(outils){
  const DUR={'00-garde':5.91,'01-situation':15.805,'02-premier-cote':10.545,'03-fermer':12.01,'04-completer':9.75,'05-question':16.715,'05b-reponse':7.81,
    '06-piege':11.39,'07-question':17.89,'07b-reponse':6.065,'08-defi':13.78,'08b-correction':7.935,'09-finale':12.585,'10-abonne':6.1};
  const K=(cl,i)=>S0.k(cl,i); let S0=null;
  const R=[CS_A,CS_B,CS_C,CS_D], PQ=qdRect(250,420,360,130), PP=qdRect(270,420,400,170), Q2=qdRect(250,400,380,200), PD=qdCarre(528,330,260), PC=qdCarre(300,350,250), PA=qdRect(250,420,330,110);
  const XT=850, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  qdVerifier(R,[0,1,2,3],[],'construire rectangle'); qdVerifier(PD,[0,1,2,3],[1,1,1,1],'construire défi');
  const noms=(c,P,s,T,ts)=>[...s].forEach((n,i)=>{ if(n===' '||T<ts[i]) return; const [dx,dy]=qdDehors(P,i); ecrire(c,n,P[i][0]+dx*40,P[i][1]+dy*40,50,CRAIE.blanc); });
  /* A et B du grand rectangle, à l'étape 1 (la règle dessous, de A − 20 à B + 20) : posés à GAUCHE de A et à DROITE de B,
     hors de la règle (relecture 05/12 : ils touchaient ses bouts) ; même place aux étapes 2 à 4 (pas de saut) */
  const nomsAB=(c,T,ts)=>{ if(T>=ts[0]) ecrire(c,'A',CS_A[0]-62,CS_A[1]+6,50,CRAIE.blanc); if(T>=ts[1]) ecrire(c,'B',CS_B[0]+62,CS_B[1]+6,50,CRAIE.blanc); };

  const film=filmQuadriP(outils,{ DUR, titre:'Construire un rectangle', ceinture:3,
    mini:'Construire<br>un rectangle<br>sans rater ?', tMini:S=>S.e1+6,
    questions:[
      { choix:['un cercle','un côté de 6'+QD_NBSP+'cm','un angle droit'], bonne:2, lettres:[3,3,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [qdPh(d,'Lou a tracé AB'),d('et l’angle droit en A.'),d('Que trace-t-elle en B ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); return [d('Un rectangle a 4 angles droits :'),d('en B aussi, on trace un angle droit'),d('avec l’équerre.')]; } },
      { choix:['un angle droit de plus','4 côtés égaux','une diagonale'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Un rectangle a 4 angles droits codés.'),d('Que faut-il en plus'),d('pour que ce soit un carré ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('Un carré, c’est un rectangle'),d('dont les 4 côtés sont égaux.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',22)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; ppCss();
      if(T>=S.ap){ /* ce que tu as appris : les 4 étapes */
        csGrille(c,68,200,470,620); qdTrace(c,PA,1,QD_FIG,7); qdCoins(c,PA,[0,1,2,3],24);
        const L=[[5,'Construire un rectangle :',CRAIE.blanc,170],[9,'1. un côté',CRAIE.blanc,250],[11,'2. deux angles droits',CRAIE.ok,320],
          [16,'3. reporter la largeur',QD_COTE,390],[20,'4. fermer',CRAIE.blanc,460],[23,'Vérifier les angles !',CS_POUSSE,560]];
        L.forEach(([w,s,col,y])=>{ const t=K('09-finale',w); if(T>=t) ecrire(c,s,740,y,46*zz(T,t),col); });
        return; }
      if(T>=S.co){ /* correction : 4 × 3 = 12 m */
        csPlanche(c,PC); qdTrace(c,PC,1,CS_BOIS,12); qdCotes(c,PC,[1,1,1,1]); qdCoins(c,PC,[0,1,2,3],26); qdLongueur(c,PC,0,'3 m',44,CRAIE.blanc,42);
        if(T>=K('08b-correction',4)) ecrire(c,'4 côtés égaux',XT-60,200,54*zz(T,K('08b-correction',4)),QD_COTE);
        if(T>=K('08b-correction',7)) ecrire(c,'4 × 3',XT-60,330,70*zz(T,K('08b-correction',7)),CRAIE.blanc);
        if(T>=K('08b-correction',10)) ecrire(c,'= 12 m',XT-60,440,76*zz(T,K('08b-correction',10)),CRAIE.ok);
        return; }
      if(T>=S.de){ /* le défi : la bordure en bois autour de la planche carrée */
        qdBandeauDefi(c,T,S.de); csPlanche(c,PD); qdTrace(c,PD,1,QD_FIG,6); qdCotes(c,PD,[1,1,1,1]); qdCoins(c,PD,[0,1,2,3],26);
        if(T>=K('08-defi',11)) qdLongueur(c,PD,0,'3 m',44,CRAIE.blanc,40);
        const tb=K('08-defi',18); if(T>=tb) qdTrace(c,PD,borne01((T-tb)/1.4),CS_BOIS,14);
        if(T>=K('08-defi',21)) ecrire(c,'Combien de mètres de bordure ?',528,565,42*zz(T,K('08-defi',21)),CRAIE.jaune);
        return; }
      if(T>=S.q2){ /* question 2 : un rectangle aux 4 angles droits codés (à gauche) */
        csGrille(c,40,240,470,580); qdTrace(c,Q2,1,QD_FIG,7); if(T>=K('07-question',4)) qdCoins(c,Q2,[0,1,2,3],26);
        if(T>=S.r2&&T>=K('07b-reponse',9)) ecrire(c,'+ 4 côtés égaux',250,600,46*zz(T,K('07b-reponse',9)),CRAIE.ok);
        return; }
      if(T>=S.pi){ /* le piège : pas de dernier côté à vue d'œil */
        qdBandeauPiege(c,T,S.pi); csGrille(c,40,220,520,620);
        const [a,b,cc,d]=PP; segCraie(c,...a,...b,1,QD_FIG,7); segCraie(c,...b,...cc,1,QD_FIG,7); segCraie(c,...a,...d,1,QD_FIG,7);
        if(T<K('06-piege',14)){ segCraie(c,cc[0],cc[1],(cc[0]+d[0])/2,cc[1]-22,1,QD_FAUX,7); segCraie(c,(cc[0]+d[0])/2,cc[1]-22,d[0],d[1]+18,1,QD_FAUX,7); }
        else { segCraie(c,...cc,...d,borne01((T-K('06-piege',14))/.6),QD_FIG,7); qdRegle(c,...cc,...d,22,40); }
        if(T>=K('06-piege',22)) qdCoins(c,PP,[0,1,2,3],26);
        if(T>=K('06-piege',5)) ppTexteBarre(c,T,K('06-piege',9),'à vue d’œil',XT-40,220,56,CRAIE.blanc);
        if(T>=K('06-piege',14)) ecrire(c,'la règle : la longueur',XT-40,360,46*zz(T,K('06-piege',14)),QD_COTE);
        if(T>=K('06-piege',22)) ecrire(c,'l’équerre : les angles',XT-40,450,46*zz(T,K('06-piege',22)),CRAIE.ok);
        return; }
      if(T>=S.q1){ /* question 1 : AB et l'angle droit en A ; et en B ? (à gauche) */
        csGrille(c,40,240,470,580); const [a,b,,d]=PQ;
        segCraie(c,...a,...b,1,QD_FIG,7); noms(c,PQ,'AB  ',T,[0,0]);
        if(T>=K('05-question',7)){ segCraie(c,...a,...d,1,QD_FIG,7); qdCoins(c,PQ,[0],24); }
        const tr=T>=S.r1?K('05b-reponse',12):1e9;
        if(T>=tr){ segCraie(c,...b,...PQ[2],borne01((T-tr)/.5),CRAIE.ok,7); qdCoins(c,PQ,[1],24,CRAIE.ok); }
        else if(T>=K('05-question',14)) ecrire(c,'?',b[0]+10,b[1]-70,64,CRAIE.jaune);
        return; }
      if(T>=S.e3){ /* compléter en carré : rectangle + 4 côtés égaux ; losange + angles droits */
        const r=qdRect(170,260,200,100), l=qdLosange(170,500,110,70), q1=qdCarre(470,260,130), q2=qdCarre(470,500,130);
        if(T>=K('04-completer',4)){ qdTrace(c,r,1,QD_FIG,6); qdCoins(c,r,[0,1,2,3],18); ecrire(c,'→',320,260,60,CRAIE.blanc); }
        if(T>=K('04-completer',11)){ qdTrace(c,q1,1,CRAIE.ok,6); qdCoins(c,q1,[0,1,2,3],18); qdCotes(c,q1,[1,1,1,1]); ecrire(c,'4 côtés égaux',XT-40,260,48*zz(T,K('04-completer',11)),QD_COTE); }
        if(T>=K('04-completer',16)){ qdTrace(c,l,1,QD_FIG,6); qdCotes(c,l,[1,1,1,1]); ecrire(c,'→',320,500,60,CRAIE.blanc); }
        if(T>=K('04-completer',23)){ qdTrace(c,q2,1,CRAIE.ok,6); qdCoins(c,q2,[0,1,2,3],18); qdCotes(c,q2,[1,1,1,1]); ecrire(c,'angles droits',XT-40,500,48*zz(T,K('04-completer',23)),CRAIE.ok); }
        if(T>=K('04-completer',1)) ecrire(c,'Compléter en carré',528,120,52*zz(T,K('04-completer',1)),CRAIE.blanc);
        return; }
      if(T>=S.e2){ /* étape 3 : reporter 2 cm (D et C) ; étape 4 : fermer, vérifier */
        csGrille(c); segCraie(c,...CS_A,...CS_B,1,QD_FIG,7); qdCoins(c,R,[0,1],28);
        segCraie(c,CS_A[0],CS_A[1],CS_A[0],CS_A[1]-220,1,'#adb5bd',4); segCraie(c,CS_B[0],CS_B[1],CS_B[0],CS_B[1]-220,1,'#adb5bd',4);
        const t2=K('03-fermer',9), tD=K('03-fermer',13), tC=K('03-fermer',15), t4=K('03-fermer',19), tv=K('03-fermer',24);
        if(T>=t2){ segCraie(c,...CS_A,...CS_D,1,QD_FIG,7); segCraie(c,...CS_B,...CS_C,1,QD_FIG,7); qdLongueur(c,R,1,'2 cm',40,QD_COTE,40); }
        nomsAB(c,T,[0,0]); noms(c,R,'  CD',T,[0,0,tC,tD]);
        if(T>=t4) segCraie(c,...CS_C,...CS_D,borne01((T-t4)/.6),QD_FIG,7);
        if(T>=tv) qdCoins(c,R,[0,1,2,3],28);
        if(T>=K('03-fermer',0)) ecrire(c,T<K('03-fermer',16)?'Étape 3':'Étape 4',XT,180,58,CRAIE.jaune);
        if(T>=t2&&T<K('03-fermer',16)) ecrire(c,'reporter 2 cm',XT,260,46,QD_COTE);
        if(T>=t4) ecrire(c,'fermer [CD]',XT,260,46,CRAIE.blanc);
        if(T>=K('03-fermer',27)) ecrire(c,'4 angles droits',830,675,46*zz(T,K('03-fermer',27)),CRAIE.ok);
        return; }
      if(T>=S.e1){ /* étape 1 : [AB] de 6 cm ; étape 2 : deux angles droits à l'équerre */
        csGrille(c); const t1=K('02-premier-cote',3), tA=K('02-premier-cote',21), tB=K('02-premier-cote',26), t2=K('02-premier-cote',11);
        if(T>=t1){ segCraie(c,...CS_A,...CS_B,borne01((T-t1)/.8),QD_FIG,7); if(T<t2) qdRegle(c,...CS_B,...CS_A,20,40); nomsAB(c,T,[t1,t1]); }
        if(T>=K('02-premier-cote',9)) qdLongueur(c,R,0,'6 cm',40,CRAIE.blanc,T<t2?160:64);
        if(T>=K('02-premier-cote',14)&&T<tB){ csEq(c,CS_A,[1,0],[0,-1]); }
        if(T>=tA){ segCraie(c,CS_A[0],CS_A[1],CS_A[0],CS_A[1]-220,borne01((T-tA)/.5),'#adb5bd',4); qdCoins(c,R,[0],28); }
        if(T>=tB){ csEq(c,CS_B,[0,-1],[-1,0]); segCraie(c,CS_B[0],CS_B[1],CS_B[0],CS_B[1]-220,borne01((T-tB)/.5),'#adb5bd',4); qdCoins(c,R,[1],28); }
        ecrire(c,T<t2?'Étape 1':'Étape 2',XT,180,58,CRAIE.jaune);
        if(T>=t2) ecrire(c,'l’équerre',XT,260,46,CRAIE.ok);
        return; }
      if(T>=S.sit){ /* Lou, sa planche de potager 6 m × 2 m, son cahier */
        csLou(c,55,745,1.3,T,T>=K('01-situation',22)?'leve':'bas');
        const tp=K('01-situation',12), P=qdRect(690,280,480,160);
        if(T>=tp){ c.globalAlpha=borne01((T-tp)/.6); csPlanche(c,P); c.globalAlpha=1; }
        if(T>=K('01-situation',17)) qdLongueur(c,P,0,'6 m',44,CRAIE.blanc,40);
        if(T>=K('01-situation',20)) qdLongueur(c,P,1,'2 m',44,CRAIE.blanc,40);
        if(T>=K('01-situation',28)){ c.fillStyle='#f8f9fa'; c.globalAlpha=.9; c.fillRect(500,470,380,200); c.globalAlpha=1; csGrille(c,505,475,875,665);
          const Q=qdRect(690,575,210,70); qdTrace(c,Q,1,'#1c7ed6',5); }
        if(T>=K('01-situation',29)) ecrire(c,'6 cm sur 2 cm',690,500,40*zz(T,K('01-situation',29)),'#1c7ed6');
        return; }
    } });
  return film;
};
