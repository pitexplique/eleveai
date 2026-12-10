/* ============================================================
   Série Symétrie 6e — ÉPISODE 07 : LE PAPILLON SUR LE QUADRILLAGE. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo dessine un papillon sur son cahier à carreaux. Aile gauche finie ; pour l'aile droite, il compte
   3 carreaux DEPUIS LE POINT A : il tombe sur l'axe, l'aile est tordue. Il plie : ça ne se superpose pas.
   On compte depuis l'axe, de l'autre côté, sur la même ligne (A). Il plie : pile dessus, le papillon s'envole.
   Commentaire : un point à 7 carreaux de l'axe, à combien de carreaux est son image ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le cahier à gauche (carreaux de 50 px, axe sur la ligne x = 340), le texte à droite (x ≈ 860) */
const QD_X0=40, QD_Y0=110, QD_NC=12, QD_NR=11, QD_S=50, QD_XA=340, QD_XR=862;
const QD_BLEU='#1971c2', QD_ORANGE='#e8590c', QD_ROSE='#e64980', QD_VERT='#2b8a3e', QD_ROUGE='#e03131';
const QD_AILE=[[340,260],[240,160],[90,210],[190,360],[90,510],[240,560],[340,460]];   /* l'aile gauche ; A = le 4e point */
const QD_A=QD_AILE[3], QD_AP=symX(QD_A,QD_XA);                                        /* A (190, 360) et A' (490, 360) */
const QD_IMG=QD_AILE.map(p=>symX(p,QD_XA));                                           /* l'aile droite juste */
const QD_FAUX=QD_IMG.map((p,i)=>i===3?[QD_XA,QD_A[1]]:p);                             /* A' compté depuis A : il tombe sur l'axe */

/* La page du cahier : papier blanc, carreaux bleu pâle (s : côté d'un carreau) */
function qdCahier(c,x0=QD_X0,y0=QD_Y0,nc=QD_NC,nr=QD_NR,s=QD_S){ c.fillStyle='#f8f9fa'; c.fillRect(x0-14,y0-14,nc*s+28,nr*s+28);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; c.beginPath();
  for(let i=0;i<=nc;i++){ c.moveTo(x0+i*s,y0); c.lineTo(x0+i*s,y0+nr*s); }
  for(let j=0;j<=nr;j++){ c.moveTo(x0,y0+j*s); c.lineTo(x0+nc*s,y0+j*s); } c.stroke(); }
/* L'axe rose sur le cahier, et la lettre d */
function qdAxe(c,x=QD_XA,y0=QD_Y0-10,y1=QD_Y0+QD_NR*QD_S+10,u=1){ axeCraie(c,x,y0,y1,u,false,QD_ROSE,7); if(u>=1){ c.font='italic 800 44px "Segoe UI"'; c.fillStyle=QD_ROSE; c.textAlign='center'; c.textBaseline='middle'; c.fillText('d',x+26,y0+30); } }
/* Une aile (points), remplie ; op : opacité du remplissage */
function qdAile(c,pts,coul,bord,op=.55){ c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath();
  c.globalAlpha=op; c.fillStyle=coul; c.fill(); c.globalAlpha=1; c.strokeStyle=bord; c.lineWidth=6; c.lineJoin='round'; c.stroke(); }
/* Le corps du papillon (sur l'axe : il est sa propre image) et ses antennes ; dy : envol */
function qdCorps(c,dy=0){ c.fillStyle='#5c3d2e'; c.beginPath(); c.ellipse(QD_XA,365+dy,12,125,0,0,7); c.fill();
  c.strokeStyle='#5c3d2e'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(QD_XA-6,245+dy); c.quadraticCurveTo(QD_XA-30,190+dy,QD_XA-55,175+dy);
  c.moveTo(QD_XA+6,245+dy); c.quadraticCurveTo(QD_XA+30,190+dy,QD_XA+55,175+dy); c.stroke(); }
/* Un point du quadrillage : un rond et sa lettre */
function qdPoint(c,p,nom,coul,z=1,dx=0,dy=-42){ c.fillStyle=coul; c.beginPath(); c.arc(p[0],p[1],12*z,0,7); c.fill();
  if(nom&&z>0) { c.font='800 46px "Segoe UI"'; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,p[0]+dx,p[1]+dy); } }
/* On compte n carreaux à partir de x0 (vers la droite si sens = 1), sur la ligne y ; u : avancée 0 → 1 (un carreau à la fois) */
function qdCompte(c,x0,y,n,u,coul,sens=1,s=QD_S){ const k=Math.min(n,Math.floor(u*n+1e-6)); if(u<=0) return;
  const xf=x0+sens*s*Math.min(n,u*n); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(xf,y); c.stroke();
  c.font='800 34px "Segoe UI"'; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle';
  for(let i=1;i<=k;i++) c.fillText(String(i),x0+sens*s*(i-.5),y-26); }

FILMS['quadrillage']=function(outils){
  const DUR={'00-accroche':10.05,'01-tester':7.38,'02-question':18.43,'02b-reponse':6.2,'03-ouf':7.87,'04-commentaire':9.26,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tester':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tester',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tDessine=m0(1), tCahier=m0(6), tAile=m0(9), tDroite=m0(13), tCompte=m0(17), tDepuisA=m0(20), tA=m0(23);
  const tPlie=m1(1), tPas=m1(8), tTordu=m1(10);
  const tRepA=mr(1), rOn=mr(2), rAxe=mr(4), rCote=mr(7), rLigne=mr(9);
  const o3=m3(0), oPlie=m3(5), oPile=m3(9), oEnvole=m3(11);
  const c7=m4(6), cImage=m4(11), tRep=m4(20);
  const finTitre=tDessine-.08, finR=rOn-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un point à 7 carreaux de l'axe (carreaux de 40 px) */
      const s=40, x0=30, y0=130, xa=x0+8*s, P=[xa-7*s,y0+6*s];
      qdCahier(c,x0,y0,15,12,s); qdAxe(c,xa,y0-10,y0+12*s+10);
      qdPoint(c,P,'',QD_BLEU);
      if(T>=c7) qdCompte(c,xa,P[1],7,borne01((T-c7)/1.1),QD_VERT,-1,s);
      if(T>=cImage) etiqCraie(c,'?',xa+5*s,P[1]-4,96,QD_ORANGE,'#f8f9fa');
      if(T>=c7){ ecrire(c,'Point à',QD_XR,170,56,CRAIE.gris); ecrire(c,'7 carreaux',QD_XR,250,64*zoom(T,c7,.4),SY_EGAL); ecrire(c,'de l’axe',QD_XR,330,56,CRAIE.gris); }
      if(T>=cImage){ const z=zoom(T,cImage,.4); ecrire(c,'Jusqu’à',QD_XR,460,52,CRAIE.jaune); ecrire(c,'son image ?',QD_XR,540,58*z,CRAIE.jaune); }
      tab.maj(); return; }
    qdCahier(c);
    if(T<q){ /* il dessine l'aile gauche, compte 3 carreaux depuis A, puis plie pour vérifier */
      let k=1; if(T>=tPlie) k=1-2*borne01((T-tPlie)/.9);
      qdAxe(c,QD_XA,QD_Y0-10,QD_Y0+QD_NR*QD_S+10,borne01((T-tDessine)/.6));
      if(T>=tA+.25) qdAile(c,QD_FAUX,SY_IMG,QD_ORANGE,.5*borne01((T-tA-.25)/.5));
      if(T>=tAile){ qdAile(c,plieX(QD_AILE,QD_XA,k),SY_FIG,QD_BLEU,k>0?.6*borne01((T-tAile)/.5):.45); }
      if(T>=tDessine) qdCorps(c);
      if(T>=tAile&&k>0) qdPoint(c,QD_A,'A',QD_BLEU,1,-38,0);
      if(T>=tCompte&&T<tPlie) qdCompte(c,QD_A[0],QD_A[1],3,borne01((T-tCompte)/1.0),QD_ROUGE,1);
      if(T>=tA&&T<tPlie) qdPoint(c,[QD_XA,QD_A[1]],'A’',QD_ROUGE,zoom(T,tA,.35),46,0);
      if(T>=tPas){ const z=zoom(T,tPas,.4); cercle(c,QD_AP[0],QD_AP[1],46*z,QD_ROUGE); cercle(c,QD_XA,QD_A[1],40*z,QD_ROUGE); }
      if(T>=tCahier&&T<tPlie){ ecrire(c,'Mon papillon',QD_XR,150,54,CRAIE.blanc); }
      if(T>=tDroite&&T<tPlie){ ecrire(c,'Aile droite :',QD_XR,250,52,SY_IMG); }
      if(T>=tCompte&&T<tPlie){ ecrire(c,'3 carreaux',QD_XR,345,62*zoom(T,tCompte,.4),CRAIE.jaune); }
      if(T>=tDepuisA&&T<tPlie){ ecrire(c,'depuis A',QD_XR,435,62*zoom(T,tDepuisA,.4),CRAIE.faux); }
      if(T>=tPlie){ ecrire(c,'Je plie…',QD_XR,200,62,CRAIE.blanc); }
      if(T>=tPas){ ecrire(c,'Ça ne se',QD_XR,330,56,CRAIE.faux); ecrire(c,'superpose',QD_XR,405,56*zoom(T,tPas,.4),CRAIE.faux); ecrire(c,'pas !',QD_XR,480,60*zoom(T,tPas,.4),CRAIE.faux); }
      if(T>=tTordu){ ecrire(c,'Tout tordu !',QD_XR,600,56*zoom(T,tTordu,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 3 carreaux depuis l'axe, de l'autre côté, sur la même ligne */
      qdAxe(c); qdAile(c,QD_AILE,SY_FIG,QD_BLEU,.6); qdCorps(c);
      if(T>=rLigne){ c.save(); c.setLineDash([14,10]); segCraie(c,QD_A[0],QD_A[1],QD_A[0]+(QD_AP[0]-QD_A[0])*borne01((T-rLigne)/.5),QD_A[1],1,'#495057',4); c.restore(); }
      qdPoint(c,QD_A,'A',QD_BLEU,1,-38,0);
      if(T>=rAxe) qdCompte(c,QD_XA,QD_A[1],3,borne01((T-rAxe)/1.0),QD_VERT,1);
      if(T>=rCote) qdPoint(c,QD_AP,'A’',QD_ORANGE,zoom(T,rCote,.35),48,0);
      if(T>=rAxe){ ecrire(c,'3 carreaux',QD_XR,170,58,CRAIE.blanc); ecrire(c,'depuis l’axe',QD_XR,250,50*zoom(T,rAxe,.4),SY_EGAL); }
      if(T>=rCote){ ecrire(c,'de l’autre',QD_XR,370,52,SY_IMG); ecrire(c,'côté',QD_XR,440,56*zoom(T,rCote,.4),SY_IMG); }
      if(T>=rLigne){ ecrire(c,'même ligne',QD_XR,570,54*zoom(T,rLigne,.4),CRAIE.blanc); }
      tab.maj(); return; }
    /* ouf : l'aile droite juste, il plie, pile dessus, le papillon s'envole */
    let k=1; if(T>=oPlie&&T<oEnvole) k=1-2*borne01((T-oPlie)/.9);
    let dy=0, b=1; if(T>=oEnvole){ const u=T-oEnvole; dy=-Math.min(60,u*40); b=.72+.28*Math.cos(u*9); }
    c.save(); c.translate(0,dy); qdAxe(c);
    if(T<oEnvole) { qdAile(c,QD_IMG,SY_IMG,QD_ORANGE,.5); qdAile(c,plieX(QD_AILE,QD_XA,k),SY_FIG,QD_BLEU,k>0?.6:.45); }
    else { qdAile(c,plieX(QD_IMG,QD_XA,b),SY_IMG,QD_ORANGE,.5); qdAile(c,plieX(QD_AILE,QD_XA,b),SY_FIG,QD_BLEU,.6); }
    qdCorps(c); c.restore();
    if(T<oPlie){ qdCompte(c,QD_XA,QD_A[1],3,1,QD_VERT,1); qdPoint(c,QD_A,'A',QD_BLEU,1,-38,0); qdPoint(c,QD_AP,'A’',QD_ORANGE,1,48,0); }
    if(T>=o3){ ecrire(c,'3 carreaux',QD_XR,170,58,CRAIE.blanc); ecrire(c,'depuis l’axe',QD_XR,250,50*zoom(T,o3,.4),SY_EGAL); }
    if(T>=oPlie) ecrire(c,'Je plie…',QD_XR,380,58*zoom(T,oPlie,.4),CRAIE.blanc);
    if(T>=oPile){ ecrire(c,'Pile',QD_XR,490,66,CRAIE.ok); ecrire(c,'dessus !',QD_XR,570,66*zoom(T,oPile,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tester'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je dessine')),
    ...suiteDe(tes,60,62,[a0('un papillon'),a0('sur mon cahier à carreaux.')],[a0('L’aile gauche est finie.')],[a0('Pour l’aile droite,'),a0('je compte 3 carreaux'),a0('depuis le point A !')]),
    ...suiteDe(q,60,62,[a1('Je plie pour vérifier…')],[a1('Les ailes ne se superposent pas !')],[a1('Mon papillon est tout tordu.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Le point A est à 3 carreaux de l’axe.'),qd('Depuis où compte-t-on'),qd('les 3 carreaux pour placer A’ ?')];
  const tq=k=>mq(k)-q;
  const choix=[['depuis l’axe',tq(20),tq(22)],['depuis le point A',tq(23),tq(27)],['depuis le bord du cahier',tq(28),tq(33)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('On');
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('On compte depuis l’axe,')],[dr('de l’autre côté,'),dr('sur la même ligne.')]),
    ...suiteDe(com,60,62,[a3('3 carreaux depuis l’axe…')],[a3('Je plie : les ailes se superposent.')],[a3('Mon papillon s’envole !')]),
    ...suiteDe(f,60,60,[a4('À toi : un point est'),a4('à 7 carreaux de l’axe.')],[a4('À combien de carreaux de ce point'),a4('est son image ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#f8f9fa" stroke="#8a5a2b" stroke-width="12"/>`+
    Array.from({length:12},(_,i)=>`<line x1="${30+i*25}" y1="20" x2="${30+i*25}" y2="230" stroke="#a5d8ff" stroke-width="2"/>`).join('')+
    Array.from({length:9},(_,j)=>`<line x1="18" y1="${30+j*25}" x2="312" y2="${30+j*25}" stroke="#a5d8ff" stroke-width="2"/>`).join('')+
    `<line x1="155" y1="18" x2="155" y2="232" stroke="#e64980" stroke-width="6"/>`+
    `<polygon points="155,80 105,30 30,55 80,130 30,205 105,230 155,180" fill="#74c0fc" fill-opacity=".7" stroke="#1971c2" stroke-width="5"/>`+
    `<ellipse cx="155" cy="130" rx="9" ry="62" fill="#5c3d2e"/>`+
    `<text x="240" y="162" font-family="Segoe UI" font-weight="800" font-size="110" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'3 carreaux…<br>depuis où ?'+PARI,mini);
  return { clips,FIN,titre:'Le papillon',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tRepA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tRepA,'A !']],reponse:[],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tCompte?g.montre():g.fier(); }
      else if(T<q){ T<tPas?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tRepA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPile?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
