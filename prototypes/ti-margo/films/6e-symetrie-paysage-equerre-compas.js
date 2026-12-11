/* ============================================================
   Série Symétrie axiale 6e — PAYSAGE 08 : « Tracer le symétrique sur papier blanc : l'équerre, puis le compas »
   (equerre-compas), ceinture BLEUE, 10/12/2026.
   Voix validée par Frédéric : manim/voix/6e-symetrie-equerre-compas.json. Socle : films/6e-symetrie-paysage.js (filmQuadriP).
   Elio, menuisier, trace l'image de la poignée A d'une porte de placard par rapport à la droite d, sans carreaux.
   Les écrans de méthode se font sur une FEUILLE BLANCHE posée sur l'ardoise (« sur papier blanc », pas de carreaux),
   avec un axe penché (sinon l'équerre ne servirait à rien) ; sur le papier, le code couleur en teintes foncées :
   figure bleue, image orange, axe rose, égalités vertes, faux rouge.
   Étape 1 : l'équerre, un côté de l'angle droit le long de d, on la glisse jusqu'à A, on trace la perpendiculaire, pied H.
   Étape 2 : le compas, pointe sur H, ouverture jusqu'à A, on tourne de l'autre côté : A′ ; HA = HA′ (codage).
   Q1 → A (l'équerre) ; piège : pointe sur A, l'arc reste du mauvais côté ; Q2 → B (3 reports, un par sommet) ;
   défi : porte de 50 cm, axe au milieu, poignée à 7 cm à gauche → A′ à 25 − 7 = 18 cm du bord droit.
   Questions à x < 480.
   ============================================================ */
const EL_FIG='#1971c2', EL_IMG='#e8590c', EL_AXE='#d6336c', EL_EGAL='#2f9e44', EL_FAUX='#e03131', EL_TRAIT='#495057', EL_ENCRE='#343a40';
const EL_PAPIER='#fdfbf3', EL_BOIS='#c8915a', EL_BOIS2='#b07a45';
/* Petites opérations sur les vecteurs de l'écran */
const elAdd=(p,v,k=1)=>[p[0]+v[0]*k,p[1]+v[1]*k];
const elAng=v=>Math.atan2(-v[1],v[0]);                 /* l'angle « écran anti-horaire » de compasCraie / arcCraie */
/* L'axe penché de la méthode : il passe par O, direction U (vers le haut, penché de 20°) ; N = la normale vers la droite */
const EL_O=[520,410], EL_U=[Math.sin(Math.PI/9),-Math.cos(Math.PI/9)], EL_N=[Math.cos(Math.PI/9),Math.sin(Math.PI/9)];
/* Un point repéré par (s le long de l'axe, t vers la droite) ; son pied H ; son image */
const elP=(s,t,O=EL_O)=>elAdd(elAdd(O,EL_U,s),EL_N,t);

/* La feuille blanche posée sur l'ardoise (légère ombre) */
function elPapier(c,x0,y0,x1,y1){ c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x0+8,y0+10,x1-x0,y1-y0);
  c.fillStyle=EL_PAPIER; c.fillRect(x0,y0,x1-x0,y1-y0); }
/* L'axe d sur le papier : un trait rose de s0 à s1 le long de EL_U (depuis O), tracé de u = 0 à 1 ; sa lettre près du BAS (en haut, elle touchait
   le titre de l'étape), ou du haut si haut = true (le triangle : en bas, elle touchait C′) */
function elAxe(c,s0=-320,s1=340,u=1,O=EL_O,lw=7,haut=false){ const a=elAdd(O,EL_U,s0), b=elAdd(O,EL_U,s1); segCraie(c,...a,...b,u,EL_AXE,lw);
  if(u>=1){ const p=elAdd(elAdd(O,EL_U,haut?s1-40:s0+50),EL_N,34); ecrire(c,'d',...p,46,EL_AXE); } }
/* Un point du papier : une croix et sa lettre (v : décalage de la lettre) */
function elCroix(c,p,nom,coul,v=[0,-46],t=12,taille=48){ croixCraie(c,...p,'',coul,0,0,t); if(nom) ecrire(c,nom,p[0]+v[0],p[1]+v[1],taille,coul); }
/* Un trait en pointillé (la perpendiculaire), tracé de u = 0 à 1 */
function elPointille(c,a,b,u=1,coul=EL_TRAIT,lw=4){ if(u<=0) return; c.save(); c.setLineDash([14,10]); segCraie(c,...a,...b,u,coul,lw); c.restore(); }
/* Une équerre en plastique : l'angle droit en V, un côté le long de a (longueur la), l'autre le long de b (longueur lb) */
function elEquerre(c,V,a,b,la=200,lb=300){ const P=elAdd(V,a,la), Q=elAdd(V,b,lb);
  c.save(); c.globalAlpha=.8; c.fillStyle='#a5d8ff'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.moveTo(...V); c.lineTo(...P); c.lineTo(...Q); c.closePath(); c.fill(); c.stroke();
  const h=[elAdd(elAdd(V,a,la*.22),b,lb*.16),elAdd(elAdd(V,a,la*.55),b,lb*.16),elAdd(elAdd(V,a,la*.22),b,lb*.5)];
  c.globalAlpha=1; c.fillStyle=EL_PAPIER; c.beginPath(); c.moveTo(...h[0]); c.lineTo(...h[1]); c.lineTo(...h[2]); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#1864ab'; c.lineWidth=2; for(let k=1;k<10;k++){ const p=elAdd(V,b,lb*k/10); const q=elAdd(p,a,k%5?10:18); c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }
  c.restore(); }
/* Le petit carré de l'angle droit en H (entre les directions a et b), sur le papier */
const elDroit=(c,H,a,b,s=26)=>angleDroitCraie(c,...H,...a,...b,s,EL_ENCRE);
/* Un compas : pointe en P, mine dans la direction d'angle a (écran anti-horaire), ouverture e */
const elCompas=(c,P,e,a)=>compasCraie(c,...P,Math.max(1,e),a,Math.max(150,e*.8));
/* Elio, menuisier : cheveux courts, chemise à carreaux rouge, tablier de cuir, un crayon de menuisier à la main */
function elElio(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#6f4518',coiffure:'court',haut:'#c92a2a',bas:'#364fc7',tablier:'#8d5524',bras,T,
  tete:c=>{ c.fillStyle='#ffd43b'; c.save(); c.translate(36,-306); c.rotate(-.5); c.fillRect(-4,-22,8,40); c.restore(); },
  outil:(c,x,y)=>{ c.save(); c.translate(x,y); c.rotate(-.6); c.fillStyle='#fab005'; c.fillRect(-6,-46,12,44); c.fillStyle='#343a40'; c.fillRect(-6,-56,12,10); c.restore(); }}); }
/* Une porte de placard en bois (x0, y0, largeur w, hauteur h) */
function elPorte(c,x0,y0,w,h){ c.fillStyle=EL_BOIS; c.fillRect(x0,y0,w,h); c.strokeStyle=EL_BOIS2; c.lineWidth=3;
  for(let k=1;k<9;k++){ const x=x0+w*k/9; c.beginPath(); c.moveTo(x,y0); c.bezierCurveTo(x+12,y0+h*.3,x-12,y0+h*.6,x+6,y0+h); c.stroke(); }
  c.strokeStyle='#7a4b22'; c.lineWidth=7; c.strokeRect(x0,y0,w,h); }
/* Une poignée de porte (bouton rond) */
function elPoignee(c,p,coul='#495057'){ c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.arc(p[0]+4,p[1]+5,17,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.arc(...p,17,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(p[0]-5,p[1]-6,6,0,7); c.fill(); }
/* Une cote horizontale (double flèche + texte au-dessus) de x0 à x1 à la hauteur y */
function elCote(c,x0,x1,y,txt,coul=EL_ENCRE,taille=40,dy=-30){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  for(const [x,s] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+16*s,y-9); c.lineTo(x+16*s,y+9); c.closePath(); c.fill(); }
  if(txt) etiqCraie(c,txt,(x0+x1)/2,y+dy,taille,coul,'rgba(255,248,235,.92)'); }

FILMS['equerre-compas']=function(outils){
  const DUR={'00-garde':6.185,'01-situation':13.69,'02-equerre':15.25,'03-compas':20.91,'04-figure':8.73,'05-question':15.645,'05b-reponse':9.35,
    '06-piege':12.355,'07-question':16.91,'07b-reponse':8.745,'08-defi':19.065,'08b-correction':14.65,'09-finale':12.525,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0, ap=(T,t,d=.5)=>T>=t?borne01((T-t)/d):0, lerp=(a,b,u)=>a+(b-a)*u;
  const mN=[-EL_N[0],-EL_N[1]], mU=[-EL_U[0],-EL_U[1]];
  const D=300, H=elP(0,0), A=elP(0,-D), A2=elP(0,D);           /* la poignée A, son pied H, son image A′ */
  const aA=elAng(mN), aA2=elAng(EL_N);                          /* les directions de H vers A et vers A′ */
  /* La figure de l'étape 04 : un triangle à gauche de l'axe, en (s, t) */
  const TRI=[[200,-160],[-40,-320],[-250,-100]], P=TRI.map(([s,t])=>elP(s,t)), Q=TRI.map(([s,t])=>elP(s,-t)), PH=TRI.map(([s])=>elP(s,0));
  /* Contrôle : chaque image est bien à la même distance de l'axe, sur la perpendiculaire */
  P.forEach((p,k)=>{ const v=[Q[k][0]-p[0],Q[k][1]-p[1]]; if(Math.abs(v[0]*EL_U[0]+v[1]*EL_U[1])>1e-6) throw new Error('equerre-compas : image '+k+' pas sur la perpendiculaire'); });
  /* La petite feuille des questions (à gauche, x < 480) : axe penché passant par Oq */
  const DQ=200, Oq=[190,400], Hq=Oq, Aq=elAdd(Oq,EL_N,-DQ), Aq2=elAdd(Oq,EL_N,DQ);
  const papierQ=c=>elPapier(c,-160,130,470,660);
  const papierM=c=>elPapier(c,-60,60,1110,720);

  const film=filmQuadriP(outils,{ DUR, titre:'Le symétrique à l’équerre et au compas', ceinture:4,
    mini:'L’équerre,<br>puis<br>le compas', tMini:S=>S.k('03-compas',12),
    questions:[
      { choix:['l’équerre','le compas','le rapporteur'], bonne:0, lettres:[2,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Pour tracer la perpendiculaire à l’axe'),d('qui passe par A,'),d('quel outil prend-on ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('L’angle droit de l’équerre trace la perpendiculaire.'),d('Le compas sert ensuite à reporter la distance.')]; } },
      { choix:['1 seul','<span class="moyen">3, un par sommet</span>','aucun'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Pour tracer le symétrique d’un triangle'),d('sur papier blanc,'),d('combien de reports au compas fait-on ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('Un sommet, une perpendiculaire,'),d('un report au compas.'),d('3 sommets, 3 reports.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',19)?g.ouvre():g.montre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; syCss();
      if(T>=S.ap){ /* ce que tu as appris : la construction complète, puis les deux phrases */
        const O=[160,400], R0=190, Hf=O, Af=elAdd(O,EL_N,-R0), Af2=elAdd(O,EL_N,R0);
        elPapier(c,-160,130,470,670); elAxe(c,-260,250,1,O,6); elCroix(c,Af,'A',EL_FIG,[-34,-38]);
        const t1=K('09-finale',8), t2=K('09-finale',17), t3=K('09-finale',22);
        if(T>=t1){ elPointille(c,elAdd(Af,EL_N,-40),elAdd(Af2,EL_N,50),ap(T,t1,.6)); if(T>=t1+.6) elDroit(c,Hf,EL_U,EL_N,22); }
        if(T>=t2){ ecrire(c,'H',Hf[0]-36,Hf[1]+42,44,EL_ENCRE); arcCraie(c,...Hf,R0,aA2-.4,aA2+.4,ap(T,t3,.8),EL_IMG,5);
          if(T<t3+1.2) elCompas(c,Hf,R0,lerp(aA2-.4,aA2+.4,ap(T,t3,.8))); }
        if(T>=t3+.8){ elCroix(c,Af2,'A′',EL_IMG,[40,26]); codageCraie(c,...Hf,...Af,2,EL_EGAL); codageCraie(c,...Hf,...Af2,2,EL_EGAL); }
        if(T>=t1){ ecrire(c,'L’équerre :',790,200,52*zz(T,t1),CRAIE.jaune); ecrire(c,'la perpendiculaire',790,270,52*zz(T,t1),CRAIE.blanc); }
        if(T>=t2){ ecrire(c,'Le compas,',790,400,52*zz(T,t2),CRAIE.jaune); ecrire(c,'pointe sur l’axe :',790,470,52*zz(T,t2),CRAIE.blanc); }
        if(T>=t3) ecrire(c,'il reporte la distance',780,560,48*zz(T,t3),SY_EGAL);
        return; }
      const X0=168, W=720, Y0=130, HT=450, CM=W/50, XA=X0+W/2, YP=360, PA=[XA-7*CM,YP], PA2=[XA+7*CM,YP];
      if(T>=S.co){ /* correction : 25 cm de chaque côté ; A′ à 7 cm à droite ; 25 − 7 = 18 cm */
        elPorte(c,X0,Y0,W,HT); axeCraie(c,XA,Y0,Y0+HT,1,true,EL_AXE,6); elPoignee(c,PA); ecrire(c,'A',PA[0],PA[1]-44,48,EL_ENCRE);
        const k=i=>K('08b-correction',i), t25=k(5), tA=k(10), t7=k(14), tm=k(20), t18=k(23);
        if(T>=t25){ elCote(c,X0,XA,195,'25 cm'); elCote(c,XA,X0+W,195,'25 cm'); }
        elCote(c,PA[0],XA,YP+60,'7 cm',EL_ENCRE,40,38);
        if(T>=tA){ elPoignee(c,PA2,'#e8590c'); ecrire(c,'A′',PA2[0],PA2[1]-44,48,EL_IMG); }
        if(T>=t7) elCote(c,XA,PA2[0],YP+135,'7 cm',EL_IMG,40,38);
        if(T>=t18) elCote(c,PA2[0],X0+W,YP+150,'18 cm',EL_EGAL,44,-34);
        if(T>=tm) meProg(c,[[tm,'25 − 7'],[k(22),'25 − 7 = 18 cm']],T,528,650,64,CRAIE.blanc);
        if(T>=t18+.8) ecrire(c,'✓',830,650,64*zz(T,t18+.8),SY_EGAL);
        return; }
      if(T>=S.de){ /* le défi : la porte de 50 cm, l'axe au milieu, la poignée à 7 cm à gauche ; A′ à ? cm du bord droit */
        qdBandeauDefi(c,T,S.de); elPorte(c,X0,Y0,W,HT);
        const k=i=>K('08-defi',i), t50=k(8), td=k(12), tA=k(17), t7=k(22), tq=k(28);
        if(T>=t50) elCote(c,X0,X0+W,195,'50 cm',EL_ENCRE,40,-2);
        if(T>=td){ axeCraie(c,XA,Y0,Y0+HT,ap(T,td,.6),true,EL_AXE,6); if(T>=td+.6) ecrire(c,'d',XA+26,Y0+HT-30,42,EL_AXE); }
        if(T>=tA){ elPoignee(c,PA); ecrire(c,'A',PA[0],PA[1]-44,48,EL_ENCRE); }
        if(T>=t7) elCote(c,PA[0],XA,YP+60,'7 cm',EL_ENCRE,40,38);
        if(T>=tq){ ecrire(c,'bord droit',X0+W+138,Y0+HT-60,40*zz(T,tq),CRAIE.jaune); segCraie(c,X0+W+6,Y0,X0+W+6,Y0+HT,1,CRAIE.jaune,6);
          ecrire(c,'A′ : ? cm',X0+W+138,YP,50*zz(T,tq),CRAIE.jaune); }
        return; }
      if(T>=S.q2){ /* question 2 : un triangle à gauche de l'axe ; la réponse : 3 perpendiculaires, 3 arcs, 3 images */
        papierQ(c); elAxe(c,-260,260,1,Oq,6,true);
        const tr=T>=S.r2?K('07b-reponse',1):1e9, T3=[[140,-100],[-25,-195],[-190,-65]], Pq=T3.map(([s,t])=>elAdd(elAdd(Oq,EL_U,s),EL_N,t)), Qq=T3.map(([s,t])=>elAdd(elAdd(Oq,EL_U,s),EL_N,-t)), Hq3=T3.map(([s])=>elAdd(Oq,EL_U,s));
        polyCraie(c,Pq,EL_FIG,.25,5); ['A','B','C'].forEach((n,i)=>ecrire(c,n,Pq[i][0]-34,Pq[i][1]-24,44,EL_FIG));
        if(T>=tr){ Pq.forEach((p,i)=>{ const t=tr+.5+i*.6; if(T<t) return; const q=Qq[i], a=elAng(EL_N), r=-T3[i][1];
            elPointille(c,p,elAdd(q,EL_N,30),1,EL_TRAIT,3); arcCraie(c,...Hq3[i],r,a-.35,a+.35,ap(T,t,.4),EL_IMG,4);
            if(T>=t+.4){ elCroix(c,q,'',EL_IMG,[0,0],9); /* le 3 (C′, en bas) va SOUS la croix, hors du triangle image */ ecrire(c,String(i+1),q[0]+(i===2?-28:30),q[1]+(i===2?34:-26),36,EL_EGAL); } });
          if(T>=tr+2.4) polyCraie(c,Qq,EL_IMG,.2,4); }
        else if(T>=K('07-question',12)) ecrire(c,'?',360,280,72,EL_ENCRE);
        return; }
      if(T>=S.pi){ /* le piège : la pointe sur A → l'arc reste du mauvais côté ; on pique sur H */
        qdBandeauPiege(c,T,S.pi); elPapier(c,-60,120,1110,720);
        const k=i=>K('06-piege',i), tA=k(5), tar=k(12), tx=k(15), tH=k(20), O=[560,430], DP=240, Hp=O, Ap=elAdd(O,EL_N,-DP), Ap2=elAdd(O,EL_N,DP), Fx=elAdd(O,EL_N,-2*DP);
        elAxe(c,-300,270,1,O,6);
        elPointille(c,elAdd(Fx,EL_N,-40),elAdd(Ap2,EL_N,90),1); elDroit(c,Hp,EL_U,EL_N,24); ecrire(c,'H',Hp[0]-36,Hp[1]+40,44,EL_ENCRE);
        elCroix(c,Ap,'A',EL_FIG,[0,-48]);
        if(T>=tA){ /* la pointe sur A : l'arc, ouverture AH, tombe à gauche */
          c.save(); if(T>=tH) c.globalAlpha=.3; const af=elAng(mN);
          arcCraie(c,...Ap,DP,af-.4,af+.4,ap(T,tar,.7),EL_FAUX,5);
          if(T<tH) elCompas(c,Ap,DP,T<tar?elAng(EL_N):lerp(af-.4,af+.4,ap(T,tar,.7)));
          if(T>=tar+.7){ syFaux(c,T,tx,...Fx,30); ecrire(c,'mauvais côté',Fx[0]+40,Fx[1]+150,44,EL_FAUX); }
          c.restore(); }
        if(T>=k(8)) syTexteBarre(c,T,tx,'pointe sur A',880,615,48,EL_ENCRE);
        if(T>=tH){ const ac=elAng(EL_N); arcCraie(c,...Hp,DP,ac-.4,ac+.4,ap(T,tH+.3,.7),EL_IMG,5);
          if(T<tH+1.6) elCompas(c,Hp,DP,T<tH+.3?elAng(mN):lerp(ac-.4,ac+.4,ap(T,tH+.3,.7)));
          if(T>=tH+1) elCroix(c,Ap2,'A′',EL_IMG,[44,30]);
          ecrire(c,'pointe sur H ✓',880,685,48*zz(T,tH),EL_EGAL); }
        return; }
      if(T>=S.q1){ /* question 1 : l'axe penché, le point A ; la réponse : l'équerre, puis le compas */
        papierQ(c); elAxe(c,-260,260,1,Oq,6); elCroix(c,Aq,'A',EL_FIG,[-36,-34]);
        const tr=T>=S.r1?K('05b-reponse',2):1e9, tc=T>=S.r1?K('05b-reponse',9):1e9;
        if(T>=tr){ if(T<tc) elEquerre(c,Hq,mU,mN,160,280); elPointille(c,elAdd(Aq,EL_N,-30),elAdd(Aq2,EL_N,40),ap(T,tr+.3,.6)); if(T>=tr+.9) elDroit(c,Hq,EL_U,EL_N,20); }
        if(T>=tc){ const a=elAng(EL_N); arcCraie(c,...Hq,DQ,a-.4,a+.4,ap(T,tc+.2,.6),EL_IMG,5); if(T<tc+1.6) elCompas(c,Hq,DQ,lerp(a-.4,a+.4,ap(T,tc+.2,.6)));
          if(T>=tc+.8) elCroix(c,Aq2,'A′',EL_IMG,[40,26]); }
        else if(T<tr&&T>=K('05-question',11)) ecrire(c,'?',360,260,72,EL_ENCRE);
        return; }
      if(T>=S.e1) papierM(c);
      if(T>=S.e3){ /* un triangle : les deux étapes pour chaque sommet, puis on relie à la règle */
        elAxe(c,-320,340,1,EL_O,7,true);
        polyCraie(c,P,EL_FIG,.25,6); ['A','B','C'].forEach((n,i)=>ecrire(c,n,P[i][0]-40,P[i][1]-18,48,EL_FIG));
        const k=i=>K('04-figure',i), t0=k(4), tr=[k(14),k(16),k(19)], tR=k(21);
        P.forEach((p,i)=>{ const t=t0+i*.7; if(T<t) return; const r=-TRI[i][1];
          elPointille(c,p,elAdd(Q[i],EL_N,30),ap(T,t,.35),EL_TRAIT,3); if(T>=t+.35) arcCraie(c,...PH[i],r,aA2-.3,aA2+.3,ap(T,t+.35,.3),EL_IMG,4);
          if(T>=t+.65){ elCroix(c,Q[i],['A′','B′','C′'][i],EL_IMG,[46,8]); } });
        if(T>=tr[0]) segCraie(c,...Q[0],...Q[1],ap(T,tr[0],.4),EL_IMG,6);
        if(T>=tr[1]) segCraie(c,...Q[1],...Q[2],ap(T,tr[1],.4),EL_IMG,6);
        if(T>=tr[2]) segCraie(c,...Q[2],...Q[0],ap(T,tr[2],.4),EL_IMG,6);
        if(T>=tR&&T<tR+2) qdRegle(c,...Q[2],...Q[0],-14,40);
        if(T>=tr[2]+.5) polyCraie(c,Q,EL_IMG,.18,1);
        if(T>=k(2)) ecrire(c,'Chaque sommet',890,110,46*zz(T,k(2)),EL_ENCRE);
        return; }
      if(T>=S.e2){ /* étape 2 : le compas, pointe sur H, ouverture jusqu'à A, de l'autre côté : A′ ; HA = HA′ */
        elAxe(c); elPointille(c,elAdd(A,EL_N,-50),elAdd(A2,EL_N,90)); elDroit(c,H,EL_U,EL_N);
        elCroix(c,A,'A',EL_FIG,[-40,-30]); ecrire(c,'H',H[0]-40,H[1]+44,48,EL_ENCRE);
        const k=i=>K('03-compas',i), tp=k(5), to=k(10), tt=k(15), tc=k(22), tA=k(27), tg=k(36);
        ecrire(c,'Étape 2 : le compas',890,110,44,EL_ENCRE);
        if(T>=tc) arcCraie(c,...H,D,aA2+.4,aA2-.4,ap(T,tc,1),EL_IMG,5);
        if(T>=tp&&T<tA+.8){ const e=T<to?12:lerp(12,D,ap(T,to,1.2)), a=T<tt?aA:T<tc?lerp(aA,aA2+.4,ap(T,tt,1.6)):lerp(aA2+.4,aA2-.4,ap(T,tc,1));
          elCompas(c,H,e,a); }
        if(T>=tA) elCroix(c,A2,'A′',EL_IMG,[48,10]);
        if(T>=tg){ segCraie(c,...H,...A,1,EL_EGAL,6); segCraie(c,...H,...A2,1,EL_EGAL,6); codageCraie(c,...H,...A,2,EL_EGAL); codageCraie(c,...H,...A2,2,EL_EGAL);
          ecrire(c,'HA = HA′',190,560,60*zz(T,tg),EL_EGAL); }
        if(T>=k(44)) ecrire(c,'Pas besoin de mesurer',815,665,40*zz(T,k(44)),EL_ENCRE);
        return; }
      if(T>=S.e1){ /* étape 1 : l'équerre le long de d, on la glisse jusqu'à A, on trace la perpendiculaire, pied H */
        elAxe(c); elCroix(c,A,'A',EL_FIG,[-40,-30]);
        const k=i=>K('02-equerre',i), tq=k(3), tg=k(15), tt=k(22), tH=k(32);
        ecrire(c,'Étape 1 : l’équerre',890,110,44,EL_ENCRE);
        if(T>=tt) elPointille(c,elAdd(A,EL_N,-50),elAdd(A2,EL_N,90),ap(T,tt,1.2));
        if(T>=tq&&T<tH+.6){ const s=T<tg?180:lerp(180,0,ap(T,tg,1.6)); elEquerre(c,elP(s,0),mU,mN,240,400); }
        if(T>=tH){ elDroit(c,H,EL_U,EL_N); ecrire(c,'H',H[0]-40,H[1]+44,48*Math.min(1.2,zz(T,tH)),EL_ENCRE); }
        if(T>=k(25)) ecrire(c,'la perpendiculaire',850,665,44*zz(T,k(25)),EL_TRAIT);
        return; }
      if(T>=S.sit){ /* Elio, sa porte de placard en bois ; pas de carreaux ; la poignée A, la droite d */
        elElio(c,40,745,1.25,T,T>=K('01-situation',19)?'montre':'bas');
        const k=i=>K('01-situation',i), tp=k(8), tc=k(16), tA=k(25), td=k(31), x0=390, w=560, y0=110, h=580, xa=x0+w/2, pa=[xa-150,400];
        if(T>=tp){ c.globalAlpha=ap(T,tp,.6); elPorte(c,x0,y0,w,h); c.globalAlpha=1; }
        if(T>=tc&&T<tA){ c.save(); c.globalAlpha=.9; syGrille(c,x0+60,y0+120,x0+200,y0+260,35,'#fff',.7); c.restore(); syFaux(c,T,tc+.4,x0+130,y0+190,60);
          etiqCraie(c,'pas de carreaux',x0+w/2+90,y0+190,44*Math.min(1.15,zz(T,tc)),'#fff','#5c3a1e'); }
        if(T>=tA){ elPoignee(c,pa); ecrire(c,'A',pa[0]-44,pa[1],50*Math.min(1.2,zz(T,tA)),'#212529'); }
        if(T>=td){ axeCraie(c,xa,y0+20,y0+h-20,ap(T,td,.6),false,EL_AXE,7); if(T>=td+.6) ecrire(c,'d',xa+26,y0+h-50,46,EL_AXE);
          if(T>=td+.6) etiqCraie(c,'?',xa+150,400,64*Math.min(1.15,zz(T,td+.6)),'#ffd43b','#5c3a1e'); }
        return; }
    } });
  return film;
};
