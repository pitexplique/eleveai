/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 07 : « Le chariot du cariste » (micro ce1_reperage_deplacement), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-deplacement-paysage.json.
   Malik, le cariste (casque, gilet), conduit son chariot élévateur sur le sol quadrillé de l'entrepôt. Le chariot avance CASE PAR CASE.
   Directions → ← ↑ ↓ (cartes flèches) ; 4 → puis 2 ↑ ; 3 → puis 1 ← : 3 − 1 = 2.
   Q1 : 4 →, 1 ←, 2 ↑ → case C. Q2 : le chemin dessiné 2 ↑ puis 3 → → A. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'entrepôt : mur gris, grandes étagères de cartons, sol de béton */
function entrepotRd7PE(c,{etageres=true,sol=640}={}){ c.fillStyle='#dee2e6'; c.fillRect(-170,-40,1396,800); c.fillStyle='#adb5bd'; c.fillRect(-170,sol,1396,200);
  if(!etageres) return; for(const x0 of [-120,560]){ c.fillStyle='#1864ab'; c.fillRect(x0,40,16,sol-40); c.fillRect(x0+600,40,16,sol-40);
    for(const y of [200,380,sol-20]){ c.fillStyle='#e8590c'; c.fillRect(x0,y,616,14);
      for(let k=0;k<5;k++){ const w=90+(k*37)%30, h=70+(k*23)%40; cartonRd7PE(c,x0+30+k*115,y,w,h); } } } }
/* Un carton fermé, avec son ruban adhésif */
function cartonRd7PE(c,x,yBas,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.fillRect(x-10,yBas-h-10,w+20,h+20); }
  c.fillStyle='#d9a066'; c.strokeStyle='#9c6b30'; c.lineWidth=3; c.fillRect(x,yBas-h,w,h); c.strokeRect(x,yBas-h,w,h); c.fillStyle='#f1d3a1'; c.fillRect(x+w*.4,yBas-h,w*.2,h); }
/* Le CHARIOT ÉLÉVATEUR vu de côté (tourné à droite), avec Malik (casque jaune) : (x, yBas) = le milieu du bas, s = la taille */
function chariotRd7PE(c,x,yBas,s,{lueur=0,carton=false}={}){ c.save(); c.translate(x,yBas); const k=s/200; c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,-100,150,0,7); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(70,-230,14,210); c.fillRect(92,-230,10,210); c.fillStyle='#343a40'; c.fillRect(84,-30,70,10); c.fillRect(84,-60,10,40);
  if(carton) cartonRd7PE(c,96,-32,60,50);
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(-90,-110,160,80,12); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(-60,-200,10,90); c.fillRect(40,-200,10,90); c.fillRect(-64,-206,118,10);
  c.fillStyle='#868e96'; c.fillRect(-100,-100,24,60);
  /* Malik : casque jaune, gilet orange */
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-30,-170,44,62,10); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-8,-186,18,0,7); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(-8,-192,20,Math.PI,2*Math.PI); c.fill();
  c.strokeStyle='#fd7e14'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(10,-150); c.lineTo(40,-125); c.stroke();
  c.fillStyle='#212529'; for(const dx of [-55,45]){ c.beginPath(); c.arc(dx,-28,28,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const dx of [-55,45]){ c.beginPath(); c.arc(dx,-28,10,0,7); c.fill(); }
  c.restore(); }
/* La position (i, j) d'un pion qui avance CASE PAR CASE : pas = [[instant, di, dj], …] ; chaque pas glisse en 0,28 s */
function pionRd7PE(T,i0,j0,pas){ let i=i0, j=j0; for(const [t,di,dj] of pas){ const u=douxE(entreE(T,t,t+.28)); i+=di*u; j+=dj*u; } return [i,j]; }
/* n pas dans la même direction, à partir de t, espacés de dt */
const pasRd7=(t,n,di,dj,dt=.36)=>Array.from({length:n},(_,k)=>[t+k*dt,di,dj]);
/* La case du quadrillage G où est le pion (i, j fractionnaires) : centre */
const caseRd7=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-j+.5)*G.s];

FILMS['deplacement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.475,'01-fleches':7.665,'02-chemin':8.375,'03-contraires':10.67,'04-question':15.305,'04b-reponse':10.05,
    '05-question':17.585,'05b-reponse':9.56,'06-appris':7.25,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fleches':1.2,'02-chemin':1.4,'03-contraires':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,fl,ch,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMalik0=m0('Malik'), tChariot0=m0('chariot'), tCartons0=m0('cartons'), tSol0=m0('sol'), tQuad0=m0('quadrillé');
  const m1=(w,n=1)=>mot('01-fleches',w,n), tDir1=m1('directions'), tD1=m1('droite'), tG1=m1('gauche'), tH1=m1('haut'), tB1=m1('bas');
  const m2=(w,n=1)=>mot('02-chemin',w,n), tAvance2=m2('avance'), tQuatre2=m2('quatre'), tPuis2=m2('Puis'), tDeux2=m2('deux'), tArrive2=m2('arrive'), tPile2=m2('pile');
  const m3=(w,n=1)=>mot('03-contraires',w,n), tTrois3=m3('trois'), tUne3=m3('une'), tGauche3=m3('gauche'), tDefait3=m3('défait'), tTroisB3=m3('trois',2), tMoins3=m3('moins'),
    tUn3=m3('un'), tDeux3=m3('deux'), tDepart3=m3('départ');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ1=mq1('quatre'), tReculeQ1=mq1('recule'), tMonteQ1=mq1('monte'), tDeuxQ1=mq1('deux'), tOuQ1=mq1('Où'),
    tAQ1=apres('04-question','A',tOuQ1), tBQ1=apres('04-question','B',tOuQ1), tCQ1=apres('04-question','C',tOuQ1);
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQuatre1r=mr1('Quatre'), tUne1r=mr1('une'), tTrois1r=mr1('trois'), tDeux1r=mr1('deux'), tArrive1r=mr1('arrive'), tCC1r=mr1('C',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tCheminQ2=mq2('chemin');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tHaut2r=mr2('haut'), tUn2r=mr2('un'), tDeux2r=mr2('deux'), tDroite2r=mr2('droite'), tUnB2r=mr2('un',2), tDeuxB2r=mr2('deux',2), tTrois2r=mr2('trois'), tOrdre2r=mr2("L'ordre");
  const mA=(w,n=1)=>mot('06-appris',w,n), tCompteA=mA('compte'), tDirA=mA('direction'), tEtapeA=mA('étape'), tOrdreA=mA("l'ordre");
  const finTitre=tMalik0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const SOL={fond:'#ced4da',trait:'#868e96',lettres:false,nombres:false};
  const cartes=(c,liste,x,y,s,gap=14)=>{ liste.forEach(([t,d,nb],k)=>{ if(T_>=t) carteFlecheRD(c,x+k*(s+gap+(nb!=null?s*.7:0)),y,s,d,{z:zoom(T_,t,.4),nb}); }); };
  let T_=0;

  function dessiner(T){ const c=tab.c; tab.effacer(); T_=T;
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tCompteA,'je compte les cases',200,CRAIE.blanc],[tDirA,'je dis la direction',310,CRAIE.r1],[tEtapeA,"étape par étape, dans l'ordre",420,CRAIE.ok]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(110,y,12,0,7); c.fill(); ecrire(c,s,140,y,58*zoom(T,t,.4),co,'left'); });
      if(T>=tDirA) ['d','g','h','b'].forEach((d,k)=>carteFlecheRD(c,330+k*130,580,100,d,{z:zoom(T,tDirA+k*.15,.4)}));
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : quel est le chemin dessiné ? */
      entrepotRd7PE(c,{etageres:false,sol:900}); const enR=T>=r2, G={x:38,y:180,s:95,cols:5,rows:4};
      const etapes=[[0,2,tUn2r],[0,3,tDeux2r],[1,3,tUnB2r],[2,3,tDeuxB2r],[3,3,tTrois2r]];
      quadrillageRD(c,G,{...SOL,cases:Object.fromEntries(etapes.map(([i,j,t])=>['ABCDE'[i]+j,{coul:'#ffd43b',u:enR&&T>=t?entreE(T,t,t+.3):0}]))});
      const p=(i,j)=>caseRd7(G,i,j);
      flecheRD(c,...p(0,1),p(0,3)[0],p(0,3)[1]+8,{coul:'#e8590c',lw:9,u:entreE(T,tCheminQ2,tCheminQ2+.6)});
      if(T>=tCheminQ2+.6) flecheRD(c,p(0,3)[0]-4,p(0,3)[1],...p(3,3),{coul:'#e8590c',lw:9,u:entreE(T,tCheminQ2+.6,tCheminQ2+1.2)});
      chariotRd7PE(c,...p(0,1).map((v,k)=>k?v+G.s*.42:v),G.s*.85);
      if(enR) etapes.forEach(([i,j,t],k)=>{ if(T>=t){ const [x,y]=p(i,j); ecrire(c,String(k<2?k+1:k-1),k<2?x-G.s*.3-12:x+G.s*.3,k<2?y+(k===1?G.s*.1:G.s*.05):y-G.s*.28,(k<2?36:32)*zoom(T,t,.4),ROSE); /* 04/12 : les nombres de la montée à gauche de la flèche verticale */ } });
      if(!enR&&T>=tCheminQ2) rondNombreE(c,'?',470,122,38,{z:zoom(T,tCheminQ2,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 4 →, 1 ←, 2 ↑ ; le chemin n'est pas dessiné */
      entrepotRd7PE(c,{etageres:false,sol:900}); const enR=T>=r1, G={x:35,y:225,s:95,cols:5,rows:4};
      quadrillageRD(c,G,{...SOL});
      const PL=[['A',4,3,tAQ1],['B',3,2,tBQ1],['C',3,3,tCQ1]];
      PL.forEach(([l,i,j,t])=>{ const [x,y]=caseRd7(G,i,j); if(T>=t) rondNombreE(c,l,x+G.s*.24,y-G.s*.24,24,{z:zoom(T,t,.5),coul:enR&&l==='C'&&T>=tCC1r?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); });
      cartes(c,[[tQuatreQ1,'d',4],[tReculeQ1,'g',1],[tMonteQ1,'h',2]],70,155,66,22);
      const pas=enR?[...pasRd7(tQuatre1r,4,1,0,.25),[tUne1r,-1,0],...pasRd7(tDeux1r,2,0,1,.3)]:[];
      const [i,j]=pionRd7PE(T,0,1,pas), [x,y]=caseRd7(G,i,j);
      chariotRd7PE(c,x,y+G.s*.42,G.s*.85,{lueur:enR&&T>=tArrive1r?1:0});
      if(enR&&T>=tTrois1r) etiquetteME(c,'il reste 3',150,300,40,{z:zoom(T,tTrois1r,.45),coul:BLEU});
      if(!enR&&T>=tOuQ1) rondNombreE(c,'?',475,150,36,{z:zoom(T,tOuQ1,.5),coul:ORANGE});
      tab.maj(); return; }

    const G={x:75,y:110,s:120,cols:7,rows:3};
    if(T>=fl&&T<ch){ /* les quatre directions */
      entrepotRd7PE(c,{etageres:false});
      [[tD1,'d','la droite'],[tG1,'g','la gauche'],[tH1,'h','le haut'],[tB1,'b','le bas']].forEach(([t,d,s],k)=>{ const x=180+k*232, t0=k===0?Math.min(t-.2,fl+.2):t-.2; if(T<t0) return;
        carteFlecheRD(c,x,280,170,d,{z:zoom(T,t0,.4),lueur:T>=t&&T<t+.8?1:0}); if(T>=t){ ecrire(c,'vers',x,440,44*zoom(T,t,.4),'#495057'); ecrire(c,s,x,495,44*zoom(T,t,.4),BLEU); } });
      tab.maj(); return; }

    if(T>=ch){ /* le chemin, puis les sens contraires */
      entrepotRd7PE(c,{etageres:false});
      const contr=T>=co;
      const G2=contr?{x:75,y:200,s:120,cols:7,rows:2}:G; quadrillageRD(c,G2,{...SOL,cases:contr&&T>=tDepart3?{A1:{coul:'#d0ebff',u:1}}:{}});
      if(!contr){ const [px,py]=caseRd7(G,4,3); cartonRd7PE(c,px-34,py+30,68,40); cartonRd7PE(c,px-28,py-10,56,36);
        const pas=[...pasRd7(tQuatre2,4,1,0,.34),...pasRd7(tDeux2,2,0,1,.34)];
        const [i,j]=pionRd7PE(T,0,1,pas), [x,y]=caseRd7(G,i,j);
        chariotRd7PE(c,x,y+G.s*.42,G.s*.85,{lueur:T>=tPile2?1:0});
        cartes(c,[...pasRd7(tQuatre2,4,0,0,.34).map(([t])=>[t,'d']),...pasRd7(tDeux2,2,0,0,.34).map(([t])=>[t,'h'])],250,565,72,10); }
      else { const pas=[...pasRd7(tTrois3,3,1,0,.32),[tUne3,-1,0]];
        const [i,j]=pionRd7PE(T,0,1,pas), [x,y]=caseRd7(G2,i,j);
        if(T>=tDepart3) ecrire(c,'départ',caseRd7(G2,0,1)[0],G2.y+G2.rows*G2.s+30,40*zoom(T,tDepart3,.4),'#1864ab');
        chariotRd7PE(c,x,y+G2.s*.42,G2.s*.85);
        cartes(c,[...pasRd7(tTrois3,3,0,0,.32).map(([t])=>[t,'d']),[tUne3,'g']],330,130,72,10);
        if(T>=tTroisB3){ c.font='800 66px "Segoe UI"'; [[tTroisB3,'3'],[tMoins3,'−'],[tUn3,'1'],[tDeux3,'='],[tDeux3,'2']].reduce((x,[t,s])=>{ const w=c.measureText(s).width;
          if(T>=t) ecrire(c,s,x+w/2,560,66*zoom(T,t,.4),s==='2'?ROSE:'#212529'); return x+w+22; },410); } }
      tab.maj(); return; }

    /* l'accroche : l'entrepôt, Malik sur son chariot */
    entrepotRd7PE(c);
    if(T>=tQuad0-.3){ c.save(); c.globalAlpha=Math.min(1,entreE(T,tQuad0-.3,tQuad0+.3)); quadrillageRD(c,{x:-170,y:600,s:100,cols:14,rows:1},{...SOL,fond:'#ced4da'}); c.restore(); }
    chariotRd7PE(c,300+120*douxE(entreE(T,tChariot0,tCartons0)),680,330,{carton:T>=tCartons0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Malik avance de quatre cases'),qa('vers la droite,'),qa("recule d'une case"),qa('vers la gauche,'),qa('puis monte de deux cases'),qa('vers le haut.'),qa('Où arrive-t-il ?')];
  /* 04/12 : chiffres à l'écran (même nombre de mots, mêmes temps) pour que la carte ne déborde pas */
  phrase1[0][2]='Malik avance de 4 cases'; phrase1[4][2]='puis monte de 2 cases';
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Quel est le chemin dessiné ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['',tAQ1-q1,tAQ1-q1],['',tBQ1-q1,tBQ1-q1],['',tCQ1-q1,tCQ1-q1]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Quatre vers la droite,'),ra('une vers la gauche :'),ra('il reste trois.'),ra('Puis deux vers le haut.'),ra('Il arrive en C.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`2${NBSP}↑ puis 3${NBSP}→`,tqb('A'),tqb('droite')],[`3${NBSP}↑ puis 2${NBSP}→`,tqb('B'),tqb('droite',2)],[`2${NBSP}→ puis 3${NBSP}↑`,tqb('C'),tqb('haut',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb("D'abord vers le haut :"),rb('un, deux.'),rb('Puis vers la droite :'),rb('un, deux, trois.'),rb("L'ordre compte !")],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tPile2+.4,'Case<br>par case');
  return { clips,FIN,titre:'Le chariot du cariste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,fl,ch,co,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
