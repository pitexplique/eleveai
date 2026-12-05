/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 01 : « Nommer un quadrilatère » (quadrilatere_nommer_vocabulaire), ceinture verte, 04/12/2026.
   Voix validée par Frédéric le 04/12 : manim/voix/6e-quadri-vocabulaire.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Paul fabrique des cerfs-volants : la voile ABCD (A en bas, B à droite, C en haut, D à gauche), ses côtés, ses deux baguettes
   (les diagonales [AC] et [BD]). Q1 → B ([AC]) ; piège : « ACBD » traverse la voile ; Q2 → A ([CD]) ; défi : 4 ficelles, 2 baguettes.
   Aucun codage : le cerf-volant n'en a pas besoin (on ne parle que de noms). Questions à x < 480.
   ============================================================ */
/* La voile : centre x, haut, bas, demi-largeur, hauteur des pointes B et D */
const VQ_KITE=(cx,yh,yb,h,ym)=>[[cx,yb],[cx+h,ym],[cx,yh],[cx-h,ym]];
/* FIGURE (05/12, relecture) : la queue part vers la GAUCHE sous A, et le « A » se pose en bas à DROITE de la pointe
   (il était sur la pointe et sur la ficelle) ; les autres lettres restent sur la bissectrice extérieure */
function vqLettre(P,i){ if(i===0) return [P[0][0]+44,P[0][1]+30]; const [dx,dy]=qdDehors(P,i); return [P[i][0]+dx*40,P[i][1]+dy*40]; }
function vqNoms(c,P,taille=56){ for(let i=0;i<4;i++){ const [x,y]=vqLettre(P,i); ecrire(c,'ABCD'[i],x,y,taille,CRAIE.blanc); } }
const VQ_ROUGE='#ff6b6b', VQ_JAUNE='#ffd43b', VQ_BOIS='#b07a3f', VQ_FICELLE='#f1f3f5';
/* Le cerf-volant : 4 pans (rouge / jaune) en voile, la queue à nœuds sous A ; baguettes : 0 → 1 (tracées) */
function vqCerf(c,P,T,{voile=1,baguettes=0,queue=true,contour=QD_FIG,lw=7}={}){
  const O=[(P[0][0]+P[2][0])/2,P[1][1]];
  if(queue){ c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.moveTo(P[0][0],P[0][1]);
    for(let k=1;k<=6;k++) c.lineTo(P[0][0]-k*8+Math.sin(T*2.4+k)*16*k/3,P[0][1]+k*22); c.stroke();
    for(let k=2;k<=6;k+=2){ const x=P[0][0]-k*8+Math.sin(T*2.4+k)*16*k/3, y=P[0][1]+k*22; c.fillStyle=k%4?VQ_JAUNE:VQ_ROUGE;
      c.beginPath(); c.moveTo(x-14,y-8); c.lineTo(x+14,y+8); c.lineTo(x+14,y-8); c.lineTo(x-14,y+8); c.closePath(); c.fill(); } }
  if(voile>0){ c.globalAlpha=.55*voile; for(let i=0;i<4;i++){ c.fillStyle=i%2?VQ_JAUNE:VQ_ROUGE; c.beginPath(); c.moveTo(O[0],O[1]); c.lineTo(...P[i]); c.lineTo(...P[(i+1)%4]); c.closePath(); c.fill(); } c.globalAlpha=1; }
  if(baguettes>0){ const u=Math.min(1,baguettes*2), v=Math.max(0,baguettes*2-1);
    segCraie(c,P[0][0],P[0][1],P[2][0],P[2][1],u,VQ_BOIS,10); if(v>0) segCraie(c,P[3][0],P[3][1],P[1][0],P[1][1],v,VQ_BOIS,10); }
  qdTrace(c,P,1,contour,lw); }
/* Un côté mis en valeur (épais, coloré) */
const vqCote=(c,P,i,coul,lw=14)=>segCraie(c,P[i][0],P[i][1],P[(i+1)%4][0],P[(i+1)%4][1],1,coul,lw);
/* Paul, fabricant de cerfs-volants : casquette rouge, t-shirt jaune, salopette bleue, une bobine de ficelle à la main */
function vqPaul(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#a5673f',cheveux:'#212529',coiffure:'court',haut:'#fab005',bas:'#1c7ed6',tablier:'#1c7ed6',bras,T,
  tete:c=>{ c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-300,37,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-306,58,10); },
  outil:(c,x,y)=>{ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-18,y-14,36,28,6); c.fill(); c.fillStyle=VQ_FICELLE; c.fillRect(x-12,y-9,24,18); }}); }

/* FIGURE (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question un peu plus
   petite (elle débordait en bas). Locaux à ce film, comme chez PROPRIÉTÉS (521ff6906) : le socle n'est pas touché. */
function fgBarre(c,T,tB,x,y,w){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function fgTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); c.font=`800 ${taille}px "Segoe UI"`;
  fgBarre(c,T,tB,x,y,c.measureText(s).width+24); }
function fgCss(){ if(document.getElementById('fg-css')) return; const s=document.createElement('style'); s.id='fg-css';
  s.textContent='body #carte .q{font-size:42px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

FILMS['vocabulaire']=function(outils){
  const DUR={'00-garde':6.08,'01-situation':12.145,'02-nommer':12.105,'03-cotes':12.465,'04-diagonales':8.835,'05-question':13.04,'05b-reponse':8.45,
    '06-piege':14.79,'07-question':13.565,'07b-reponse':9.62,'08-defi':14.16,'08b-correction':8.15,'09-finale':11.22,'10-abonne':6.1};
  const K=(cl,i)=>S0.k(cl,i); let S0=null;
  const BIG=VQ_KITE(330,110,660,185,300), SIT=VQ_KITE(440,110,660,170,300), PQ=VQ_KITE(250,170,640,150,330), PD=VQ_KITE(290,190,520,160,320), PP=VQ_KITE(330,190,660,175,370), PA=VQ_KITE(250,170,600,150,320);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  /* Le point qui tourne autour de la figure : il atteint le sommet i à l'instant ts[i] (puis revient à A en tf) */
  function tour(c,P,T,ts,tf){ if(T<ts[0]||T>tf+.6) return; const t=[...ts,tf]; let k=0; while(k<t.length-2&&T>=t[k+1]) k++;
    const u=borne01((T-t[k])/Math.max(.1,t[k+1]-t[k])), a=P[k%4], b=P[(k+1)%4], x=a[0]+(b[0]-a[0])*Math.min(1,u*1.6), y=a[1]+(b[1]-a[1])*Math.min(1,u*1.6);
    for(let j=0;j<k;j++) segCraie(c,P[j][0],P[j][1],P[j+1][0],P[j+1][1],1,VQ_JAUNE,12);
    segCraie(c,a[0],a[1],x,y,1,VQ_JAUNE,12); c.fillStyle=VQ_JAUNE; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); }

  const film=filmQuadriP(outils,{ DUR, titre:'Nommer un quadrilatère', ceinture:3,
    mini:'Comment<br>nommer ce<br>quadrilatère ?', tMini:S=>S.sit+6.5,
    questions:[
      { choix:['[AB]','[AC]','[CD]'], bonne:1, lettres:[2,3,3],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [qdPh(d,'Dans le quadrilatère ABCD,'),d('quel segment est une diagonale ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [qdPh(d,'[AC] relie deux sommets opposés :'),d("c'est une diagonale.")]; } },
      { choix:['[CD]','[BC]','[DA]'], bonne:0, lettres:[3,3,4],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [qdPh(d,'Dans le quadrilatère ABCD,'),d('quel côté est opposé'),qdPh(d,'au côté [AB] ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [qdPh(d,'[CD] ne touche pas [AB] :'),d("c'est le côté opposé.")]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',14)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; fgCss();
      const noms=(P,t=0,taille=56)=>{ if(T>=t) vqNoms(c,P,taille); };
      if(T>=S.ap){ /* ce que tu as appris */
        vqCerf(c,PA,T,{baguettes:T>=K('09-finale',21)?borne01((T-K('09-finale',21))/1):0}); noms(PA);
        tour(c,PA,T,[12,13,14,15].map(i=>K('09-finale',i)),K('09-finale',15)+.5);
        if(T>=K('09-finale',12)) meProg(c,[[K('09-finale',12),'A'],[K('09-finale',13),'AB'],[K('09-finale',14),'ABC'],[K('09-finale',15),'ABCD']],T,760,200,90,VQ_JAUNE);
        if(T>=K('09-finale',18)) ecrire(c,'4 côtés',760,330,72*zz(T,K('09-finale',18)),QD_FIG);
        if(T>=K('09-finale',21)) ecrire(c,'2 diagonales',760,450,72*zz(T,K('09-finale',21)),QD_DIAG);
        if(T>=K('09-finale',24)) ecrire(c,'entre sommets opposés',760,550,42*zz(T,K('09-finale',24)),CRAIE.blanc);
        return; }
      if(T>=S.co){ /* correction : 4 ficelles, 2 baguettes */
        vqCerf(c,BIG,T,{baguettes:1,voile:.6}); for(let i=0;i<4;i++) vqCote(c,BIG,i,VQ_FICELLE,9); noms(BIG);
        const t4=K('08b-correction',1), t2=K('08b-correction',6);
        if(T>=t4) for(let i=0;i<4;i++){ if(T<t4+i*.25) continue; const a=BIG[i], b=BIG[(i+1)%4]; etiqCraie(c,String(i+1),(a[0]+b[0])/2+(i<2?30:-30),(a[1]+b[1])/2,44,VQ_FICELLE); }
        if(T>=t4) ecrire(c,'4 côtés',XT,170,64*zz(T,t4),QD_FIG);
        if(T>=K('08b-correction',4)) ecrire(c,'→ 4 ficelles',XT,250,64*zz(T,K('08b-correction',4)),VQ_FICELLE);
        if(T>=t2) ecrire(c,'2 diagonales',XT,420,64*zz(T,t2),QD_DIAG);
        if(T>=K('08b-correction',9)) ecrire(c,'→ 2 baguettes',XT,500,64*zz(T,K('08b-correction',9)),VQ_BOIS);
        return; }
      if(T>=S.de){ /* le défi : Paul coud les ficelles et colle les baguettes ; combien ? */
        qdBandeauDefi(c,T,S.de);
        const tf=K('08-defi',7), tb=K('08-defi',17);
        vqCerf(c,PD,T,{baguettes:T>=tb?borne01((T-tb)/1.2):0,voile:.6,queue:false}); noms(PD);
        if(T>=tf) for(let i=0;i<4;i++){ const u=borne01((T-tf-i*.35)/.35); if(u>0) segCraie(c,PD[i][0],PD[i][1],PD[i][0]+(PD[(i+1)%4][0]-PD[i][0])*u,PD[i][1]+(PD[(i+1)%4][1]-PD[i][1])*u,1,VQ_FICELLE,9); }
        if(T>=K('08-defi',21)) ecrire(c,'Combien de ficelles ?',XT+20,250,46*zz(T,K('08-defi',21)),VQ_FICELLE);
        if(T>=K('08-defi',25)) ecrire(c,'Combien de baguettes ?',XT+20,370,46*zz(T,K('08-defi',25)),VQ_BOIS);
        return; }
      if(T>=S.q2){ /* question 2 : le côté opposé à [AB] (à gauche) */
        vqCerf(c,PQ,T,{queue:false,voile:.65}); noms(PQ);
        const tAB=K('07-question',14);
        if(T>=tAB) vqCote(c,PQ,0,VQ_JAUNE);
        if(T>=S.r2){ const tCD=K('07b-reponse',2), tBC=K('07b-reponse',13);
          if(T>=tCD) vqCote(c,PQ,2,CRAIE.ok,16);
          if(T>=tBC){ vqCote(c,PQ,1,'#adb5bd',10); vqCote(c,PQ,3,'#adb5bd',10); } }
        return; }
      if(T>=S.pi){ /* le piège : « ACBD » fait traverser la voile */
        qdBandeauPiege(c,T,S.pi);
        vqCerf(c,PP,T,{voile:.65}); noms(PP);
        const tl=[3,4,5,6].map(i=>K('06-piege',i)), ordre=[0,2,1,3];
        for(let j=1;j<4;j++){ if(T<tl[j]) break; const a=PP[ordre[j-1]], b=PP[ordre[j]]; segCraie(c,a[0],a[1],b[0],b[1],borne01((T-tl[j])/.35),VQ_ROUGE,9); }
        if(T>=tl[3]) segCraie(c,PP[3][0],PP[3][1],PP[0][0],PP[0][1],borne01((T-tl[3]-.3)/.35),VQ_ROUGE,9);
        const tAC=K('06-piege',13);
        if(T>=tAC){ const u=borne01((T-tAC)/.5); segCraie(c,PP[0][0],PP[0][1],PP[0][0],PP[0][1]+(PP[2][1]-PP[0][1])*u,1,VQ_ROUGE,16); }
        if(T>=tl[0]) meProg(c,[[tl[0],'A'],[tl[1],'AC'],[tl[2],'ACB'],[tl[3],'ACBD']],T,XT,200,96,T>=K('06-piege',7)?CRAIE.blanc:VQ_ROUGE);
        fgBarre(c,T,K('06-piege',7),XT,200,300);
        if(T>=K('06-piege',17)) ecrire(c,'traverse la voile',XT,330,50*zz(T,K('06-piege',17)),VQ_ROUGE);
        if(T>=K('06-piege',22)) ecrire(c,'[AC] : une diagonale',XT+50,410,44*zz(T,K('06-piege',22)),QD_DIAG);
        if(T>=K('06-piege',26)) { const z=zz(T,K('06-piege',26)); ecrire(c,'Deux lettres',XT,500,46*z,CRAIE.blanc); ecrire(c,'qui se suivent :',XT,560,46*z,CRAIE.blanc); }
        if(T>=K('06-piege',33)) ecrire(c,'deux sommets voisins',XT,640,52*zz(T,K('06-piege',33)),CRAIE.ok);
        return; }
      if(T>=S.q1){ /* question 1 : quel segment est une diagonale ? (à gauche, sans baguettes : la réponse ne se voit pas) */
        vqCerf(c,PQ,T,{queue:false,voile:.65}); noms(PQ);
        if(T>=S.r1){ const tAC=K('05b-reponse',2), tCo=K('05b-reponse',11);
          if(T>=tAC) qdDiag(c,PQ[0],PQ[2],borne01((T-tAC)/.6),CRAIE.ok,9);
          if(T>=tCo){ vqCote(c,PQ,0,QD_FIG,13); vqCote(c,PQ,2,QD_FIG,13); } }
        return; }
      if(T>=S.e3){ /* les deux baguettes en croix : les diagonales [AC] et [BD] */
        const tA=K('04-diagonales',9), tB=K('04-diagonales',13);
        vqCerf(c,BIG,T,{baguettes:0}); noms(BIG);
        if(T>=K('04-diagonales',2)){ segCraie(c,BIG[0][0],BIG[0][1],BIG[2][0],BIG[2][1],borne01((T-tA)/.6),VQ_BOIS,12); segCraie(c,BIG[3][0],BIG[3][1],BIG[1][0],BIG[1][1],borne01((T-tB)/.6),VQ_BOIS,12); }
        if(T>=K('04-diagonales',8)) ecrire(c,'sommets opposés',XT,150,52*zz(T,K('04-diagonales',8)),CRAIE.blanc);
        if(T>=K('04-diagonales',20)) ecrire(c,'2 diagonales',XT+40,300,56*zz(T,K('04-diagonales',20)),QD_DIAG);
        if(T>=K('04-diagonales',21)) ecrire(c,'[AC]',XT-90,410,70*zz(T,K('04-diagonales',21)),QD_DIAG);
        if(T>=K('04-diagonales',24)) ecrire(c,'[BD]',XT+90,410,70*zz(T,K('04-diagonales',24)),QD_DIAG);
        return; }
      if(T>=S.e2){ /* les 4 côtés ; consécutifs, opposés */
        vqCerf(c,BIG,T,{voile:.65}); noms(BIG);
        const ts=[3,5,7,10].map(i=>K('03-cotes',i)), tCons=K('03-cotes',12), tOpp=K('03-cotes',24);
        if(T<tCons) ts.forEach((t,i)=>{ if(T>=t) vqCote(c,BIG,i,QD_FIG,13); });
        else if(T<tOpp){ vqCote(c,BIG,0,CRAIE.ok,15); vqCote(c,BIG,1,CRAIE.ok,15);
          if(T>=K('03-cotes',20)){ c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(BIG[1][0],BIG[1][1],14+4*Math.sin(T*6),0,7); c.fill(); } }
        else { vqCote(c,BIG,0,QD_PARA,15); vqCote(c,BIG,2,QD_PARA,15); }
        ['[AB]','[BC]','[CD]','[DA]'].forEach((s,i)=>{ if(T>=ts[i]) ecrire(c,s,XT-110+(i%2)*220,110+Math.floor(i/2)*85,62*zz(T,ts[i]),QD_FIG); });
        if(T>=tCons) ecrire(c,'[AB] et [BC]',XT,330,52*zz(T,tCons),CRAIE.ok);
        if(T>=K('03-cotes',23)) ecrire(c,'consécutifs',XT,400,58*zz(T,K('03-cotes',23)),CRAIE.ok);
        if(T>=tOpp) ecrire(c,'[AB] et [CD]',XT,530,52*zz(T,tOpp),QD_PARA);
        if(T>=K('03-cotes',35)) ecrire(c,'opposés',XT,600,58*zz(T,K('03-cotes',35)),QD_PARA);
        return; }
      if(T>=S.e1){ /* on tourne autour sans sauter de sommet : ABCD ; BCDA marche aussi */
        vqCerf(c,BIG,T,{voile:.65}); noms(BIG);
        tour(c,BIG,T,[11,12,13,14].map(i=>K('02-nommer',i)),K('02-nommer',15));
        const tN=[18,19,20,21].map(i=>K('02-nommer',i)), tB=[26,27,28,29].map(i=>K('02-nommer',i));
        if(T>=K('02-nommer',5)) ecrire(c,'On tourne autour',XT,110,50*zz(T,K('02-nommer',5)),CRAIE.blanc);
        if(T>=tN[0]) meProg(c,[[tN[0],'A'],[tN[1],'AB'],[tN[2],'ABC'],[tN[3],'ABCD']],T,XT,240,110,VQ_JAUNE);
        if(T>=tB[0]) meProg(c,[[tB[0],'B'],[tB[1],'BC'],[tB[2],'BCD'],[tB[3],'BCDA']],T,XT,420,96,CRAIE.ok);
        if(T>=K('02-nommer',30)) ecrire(c,'marche aussi ✓',XT,530,54*zz(T,K('02-nommer',30)),CRAIE.ok);
        return; }
      if(T>=S.sit){ /* Paul et sa voile : 4 côtés, un quadrilatère, 4 sommets A, B, C, D */
        vqPaul(c,55,745,1.3,T,T>=K('01-situation',14)?'leve':'bas');
        const t0=K('01-situation',5), tc=K('01-situation',9), tq=K('01-situation',13), ts=K('01-situation',15);
        if(T>=t0){ vqCerf(c,SIT,T,{voile:.8*borne01((T-t0-1)/.6),contour:QD_FIG,lw:0.001}); qdTrace(c,SIT,borne01((T-t0)/1.2)); }
        if(T>=tc) for(let i=0;i<4;i++) if(T>=tc+i*.18&&T<tc+1.6) vqCote(c,SIT,i,CRAIE.ok,13);
        if(T>=tc) ecrire(c,'4 côtés',870,150,64*zz(T,tc),QD_FIG);
        if(T>=tq) ecrire(c,'un quadrilatère',870,260,46*zz(T,tq),VQ_JAUNE);
        if(T>=ts){ SIT.forEach(([x,y],i)=>{ if(T>=ts+i*.12){ c.fillStyle=CRAIE.blanc; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); } });
          ecrire(c,'4 sommets',870,380,54*zz(T,ts),CRAIE.blanc); }
        [18,19,20,22].forEach((w,i)=>{ const t=K('01-situation',w); if(T>=t){ const [x,y]=vqLettre(SIT,i); ecrire(c,'ABCD'[i],x,y,56*zz(T,t),CRAIE.blanc); } });
        if(T>=K('01-situation',18)) meProg(c,[[K('01-situation',18),'A'],[K('01-situation',19),'A, B'],[K('01-situation',20),'A, B, C'],[K('01-situation',22),'A, B, C, D']],T,870,480,58,CRAIE.blanc);
        return; }
    } });
  return film;
};
