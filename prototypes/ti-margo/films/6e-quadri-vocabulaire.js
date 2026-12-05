/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 01 : LE NOM DU CERF-VOLANT. Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo fabrique un cerf-volant ABCD (A en bas, B à droite, C en haut, D à gauche) et écrit « A C B D » sur la voile.
   Il suit les lettres du doigt : A, puis C… il traverse la voile, ce n'est pas le tour. Question : le bon nom (C : A B C D).
   Ouf : il efface, écrit A B C D, et le cerf-volant s'envole. Commentaire : combien de diagonales a un quadrilatère ?
   ⛔⛔ Aucun codage : on ne parle que de noms. Rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
const CV_X=770;                                         /* le texte à DROITE, le cerf-volant à gauche */
const CV_P=[[300,520],[470,270],[300,100],[130,270]];  /* A bas, B droite, C haut, D gauche */
const CV_ROUGE='#ff6b6b', CV_JAUNE='#ffd43b', CV_BOIS='#b07a3f';

/* Le cerf-volant : 4 pans rouge / jaune, deux baguettes de bois, la queue à nœuds sous A ; dy : il monte */
function cvCerf(c,T,op=1,u=1){ const P=CV_P, O=[P[0][0],P[1][1]];
  c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<=4;k++) c.lineTo(P[0][0]-k*9+Math.sin(T*2.4+k)*14*k/3,P[0][1]+k*18); c.stroke();
  for(let k=2;k<=4;k+=2){ const x=P[0][0]-k*9+Math.sin(T*2.4+k)*14*k/3, y=P[0][1]+k*18; c.fillStyle=k%4?CV_JAUNE:CV_ROUGE;
    c.beginPath(); c.moveTo(x-12,y-7); c.lineTo(x+12,y+7); c.lineTo(x+12,y-7); c.lineTo(x-12,y+7); c.closePath(); c.fill(); }
  c.globalAlpha=.5*op; for(let i=0;i<4;i++){ c.fillStyle=i%2?CV_JAUNE:CV_ROUGE; c.beginPath(); c.moveTo(...O); c.lineTo(...P[i]); c.lineTo(...P[(i+1)%4]); c.closePath(); c.fill(); }
  c.globalAlpha=op; segCraie(c,P[0][0],P[0][1],P[2][0],P[2][1],1,CV_BOIS,8); segCraie(c,P[3][0],P[3][1],P[1][0],P[1][1],1,CV_BOIS,8); c.globalAlpha=1;
  qdTrace(c,P,u,QD_FIG,7); }
/* Une lettre du sommet i, dehors sur la bissectrice extérieure ; FIGURE (05/12) : le « A » en bas à DROITE de la pointe,
   la queue part vers la gauche (le A était posé sur la pointe et sur la ficelle) */
function cvLettre(c,i,s,z=1,coul=CRAIE.blanc){ if(i===0){ ecrire(c,s,CV_P[0][0]+44,CV_P[0][1]+30,52*z,coul); return; }
  const [dx,dy]=qdDehors(CV_P,i); ecrire(c,s,CV_P[i][0]+dx*42,CV_P[i][1]+dy*42,52*z,coul); }
/* FIGURE (05/12) : jamais de bandeau de sous-titre VIDE. Une légende de suiteDe paraît 0,08 s avant son premier mot :
   elle commence maintenant AU premier mot, et la légende d'avant reste affichée jusque-là (outil commun non modifié). */
function qdSansVide(gs){ const t0=g=>{ const p=g.phrases[0]; return (p&&p[3]&&p[3][0]!=null)?p[3][0]:p?p[0]:g.de; };
  for(const g of gs){ const t=t0(g); if(t>g.de){ for(const h of gs) if(h!==g&&Math.abs(h.a-g.de)<1e-6) h.a=t; g.de=t; } } return gs; }
/* Le chemin des lettres (ordre de sommets) tracé jusqu'à l'instant T : ts[k] = arrivée au k-ième sommet */
function cvChemin(c,ordre,ts,T,coul,lw=12){ for(let k=0;k+1<ordre.length;k++){ if(T<ts[k]) break;
    const a=CV_P[ordre[k]], b=CV_P[ordre[k+1]], u=borne01((T-ts[k])/Math.max(.15,ts[k+1]-ts[k]));
    segCraie(c,a[0],a[1],b[0],b[1],u,coul,lw);
    if(u<1){ c.fillStyle=coul; c.beginPath(); c.arc(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,15,0,7); c.fill(); } } }

FILMS['vocabulaire']=function(outils){
  const DUR={'00-accroche':9.54,'01-suivre':8.225,'02-question':12.3,'02b-reponse':6.43,'03-ouf':5.4,'04-commentaire':6.435,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-suivre':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,sui,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-suivre',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tCerf=m0(3), tL=[m0(7),m0(8),m0(9),m0(11)], tEcris=m0(12), tNom=[m0(18),m0(19),m0(20),m0(21)];
  const sA=m1(7), sC=m1(9), sTrav=m1(11), sPas=m1(14);
  const tB=mr(1), rTour=[mr(9),mr(10),mr(11),mr(12)];
  const oEff=m3(0), oNom=[m3(2),m3(3),m3(4),m3(5)], oHop=m3(7);
  const cCombien=m4(2), tRep=m4(8);
  const finTitre=tCerf-.08, finR=rTour[0]-.08;
  const nomProg=(ts,s)=>ts.map((t,k)=>[t,s.slice(0,2*k+1)]);   /* « A », « A C », « A C B »… */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un quadrilatère quelconque, ses diagonales à compter (non tracées : pas la réponse) */
      /* FIGURE (05/12) : la question remonte de 25 px, la figure descend de 15 px (le « D » touchait sa 2e ligne ;
         pas plus bas : la tête de Ti Margo couvre le bas de l'ardoise) */
      const Q=[[330,575],[760,535],[700,295],[380,265]]; polyCraie(c,Q,QD_FIG,.3,7); qdNoms(c,Q,'ABCD',48);
      etiqCraie(c,'?',545,425,90,CRAIE.jaune);
      if(T>=cCombien){ ecrire(c,'Combien de diagonales',528,70,56*zoom(T,cCombien,.4),CRAIE.blanc); ecrire(c,'a un quadrilatère ?',528,142,56,CRAIE.blanc); }
      tab.maj(); return; }
    let dy=0; if(T>=oHop){ const u=borne01((T-oHop)/1.6); dy=-26*u*u; }
    c.save(); c.translate(T>=oHop?Math.sin((T-oHop)*3)*10:0,dy);
    if(T>=tCerf) cvCerf(c,T,borne01((T-tCerf)/.8),borne01((T-tCerf)/1.2));
    tL.forEach((t,i)=>{ if(T>=t) cvLettre(c,i,'ABCD'[i],T<ouf?zoom(T,t,.35):1); });
    c.restore();
    if(T<sui){ /* il nomme les coins, puis écrit le nom A C B D */
      if(T>=tEcris){ ecrire(c,'Son nom :',CV_X,230,58,CRAIE.blanc); meProg(c,nomProg(tNom,'A C B D'),T,CV_X,330,76,CRAIE.jaune); }
      else if(T>=tL[0]){ ecrire(c,'Les coins :',CV_X,230,58,CRAIE.blanc); meProg(c,tL.map((t,k)=>[t,'A B C D'.slice(0,2*k+1)]),T,CV_X,330,70,CRAIE.blanc); }
      else if(T>=tCerf){ ecrire(c,'Mon',CV_X,250,62,CRAIE.blanc); ecrire(c,'cerf-volant !',CV_X,330,62,CRAIE.blanc); }
      tab.maj(); return; }
    if(T<q){ /* il suit les lettres du doigt : A, puis C… il traverse la voile */
      ecrire(c,'A C B D',CV_X,170,70,CRAIE.jaune);
      cvChemin(c,[0,2],[sA,sC],T,CV_ROUGE,12);
      if(T>=sTrav){ ecrire(c,'Je traverse',CV_X,300,58*zoom(T,sTrav,.4),CRAIE.faux); ecrire(c,'la voile !',CV_X,370,58,CRAIE.faux); }
      if(T>=sPas){ ecrire(c,'Ce n’est pas',CV_X,470,54*zoom(T,sPas,.4),CRAIE.faux); ecrire(c,'le tour.',CV_X,535,54,CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : on tourne autour, sans sauter de coin */
      if(T>=finR){ cvChemin(c,[0,1,2,3,0],[...rTour,rTour[3]+.5],T,CRAIE.ok,10);
        ecrire(c,'On tourne',CV_X,230,58*zoom(T,finR,.4),CRAIE.ok); ecrire(c,'autour :',CV_X,300,58,CRAIE.ok);
        meProg(c,nomProg(rTour,'A B C D'),T,CV_X,400,76,CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : il efface A C B D, écrit A B C D… et hop ! */
    if(T<oNom[0]){ const u=borne01((T-oEff)/.8); c.globalAlpha=1-u; ecrire(c,'A C B D',CV_X,230,76,CRAIE.faux); c.globalAlpha=1; }
    meProg(c,nomProg(oNom,'A B C D'),T,CV_X,230,76,CRAIE.ok);
    if(T>=oHop){ ecrire(c,'Il s’envole !',CV_X,360,62*zoom(T,oHop,.4),CRAIE.jaune); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-suivre'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je fabrique')),
    ...suiteDe(sui,60,62,[a0('un cerf-volant !')],[a0('Ses coins s’appellent'),a0('A, B, C et D.')],[a0('J’écris son nom sur la voile :'),a0('A C B D.')]),
    ...suiteDe(q,60,62,[a1('Je suis les lettres avec mon doigt…')],[a1('A, puis C :'),a1('je traverse la voile !')],[a1('Ce n’est pas le tour.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Quel nom est correct'),qd('pour mon cerf-volant ?')];
  const tq=k=>mq(k)-q;
  const choix=[['A C B D',tq(8),tq(12)],['A B D C',tq(13),tq(17)],['A B C D',tq(18),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('On'); const rep=[dr('On tourne autour'),dr('sans sauter de coin :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('A, B, C, D.')]),
    ...suiteDe(com,60,62,[a3('J’efface, j’écris A B C D…')],[a3('Et hop, il s’envole !')]),
    ...suiteDe(f,60,60,[a4('À toi : combien de diagonales'),a4('a un quadrilatère ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<polygon points="120,225 185,125 120,25 55,125" fill="#ff6b6b" fill-opacity=".5" stroke="#74c0fc" stroke-width="6"/>`+
    `<line x1="120" y1="225" x2="120" y2="25" stroke="#b07a3f" stroke-width="5"/><line x1="55" y1="125" x2="185" y2="125" stroke="#b07a3f" stroke-width="5"/>`+
    `<text x="262" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'A C B D…<br>le bon nom ?'+PARI,mini);
  qdSansVide(groupes);
  return { clips,FIN,titre:'Le nom du cerf-volant',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,sui,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinQd(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<sui){ T<tEcris?g.montre():g.fier(); }
      else if(T<q){ T<sTrav?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oHop?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
