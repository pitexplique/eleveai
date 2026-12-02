/* ============================================================
   Série Médiatrice 6e — ÉPISODE 04 : LA ROUE CASSÉE. Outils : films/6e-commun.js + 6e-mediatrice.js.
   Ti Margo trace UNE médiatrice de corde et prend le milieu de sa droite pour le centre : le cercle ne colle pas.
   Il faut une deuxième médiatrice (A) : elles se croisent au centre, le cercle colle parfaitement.
   Commentaire : le centre est à 30 cm du bord ; quel diamètre ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La roue à gauche (centre caché C0, rayon PB_R), le texte à droite (x ≈ 860) */
const PB_CX=320, PB_CY=300, PB_R=230, PB_XR=860;
const pbPt=a=>[PB_CX+PB_R*Math.cos(a), PB_CY-PB_R*Math.sin(a)];
const PB_P1=pbPt(215*Math.PI/180), PB_P2=pbPt(275*Math.PI/180), PB_P3=pbPt(330*Math.PI/180);

/* Le morceau de roue : le pneu et la jante, de 195° à 350° */
function pbMorceau(c){ const a0=195*Math.PI/180, a1=350*Math.PI/180;
  c.lineCap='butt'; c.strokeStyle='#343a40'; c.lineWidth=30; c.beginPath(); c.arc(PB_CX,PB_CY,PB_R+15,-a0,-a1,true); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.arc(PB_CX,PB_CY,PB_R-4,-a0,-a1,true); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=4; for(const d of [215,255,295,335]){ const a=d*Math.PI/180; c.beginPath();
    c.moveTo(PB_CX+(PB_R-6)*Math.cos(a),PB_CY-(PB_R-6)*Math.sin(a)); c.lineTo(PB_CX+(PB_R-70)*Math.cos(a),PB_CY-(PB_R-70)*Math.sin(a)); c.stroke(); } c.lineCap='round'; }
/* La médiatrice de la corde [p q], tracée de u = 0 à 1 : du dehors de la roue vers le haut, de t0 à t1 (px depuis le milieu) */
function pbMed(c,p,q,u,coul=ME_MED,t0=-90,t1=330){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2; let vx=PB_CX-mx, vy=PB_CY-my; const n=Math.hypot(vx,vy); vx/=n; vy/=n;
  segCraie(c,mx+vx*t0,my+vy*t0,mx+vx*t1,my+vy*t1,u,coul,8); return [mx,my,vx,vy]; }
function pbCorde(c,p,q){ segCraie(c,p[0],p[1],q[0],q[1],1,ME_SEG,7); croixCraie(c,p[0],p[1],'',CRAIE.blanc); croixCraie(c,q[0],q[1],'',CRAIE.blanc); }

FILMS['probleme']=function(outils){
  const DUR={'00-accroche':9.14,'01-chercher':4.92,'02-question':17.93,'02b-reponse':9.57,'03-ouf':7.58,'04-commentaire':8.79,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-chercher':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,che,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortMed();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-chercher',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tRoue=m0(4), tTrace=m0(7), tCentre=m0(12), tMilieu=m0(16);
  const cPose=m1(1), cColle=m1(8);
  const tA=mr(1), rMais=mr(8), rUne=mr(14), rPile=mr(19);
  const oDeux=m3(2), oCroisent=m3(4), oCercle=m3(8);
  const c30=m4(6), cDiam=m4(13), tRep=m4(17);
  const finTitre=tTrace-.08, finR=rMais-.08;

  /* le faux centre : le milieu de SA droite (de −90 à 330 px depuis le milieu de la corde : son milieu est à 120 px) */
  const [m1x,m1y,v1x,v1y]=[(PB_P1[0]+PB_P2[0])/2,(PB_P1[1]+PB_P2[1])/2,0,0];
  const d1=Math.hypot(PB_CX-m1x,PB_CY-m1y), u1=[(PB_CX-m1x)/d1,(PB_CY-m1y)/d1];
  const FX=m1x+u1[0]*120, FY=m1y+u1[1]*120, FR=Math.hypot(FX-PB_P1[0],FY-PB_P1[1]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : la roue entière, son centre, « 30 cm » jusqu'au bord, diamètre ? */
      c.strokeStyle='#343a40'; c.lineWidth=30; c.beginPath(); c.arc(PB_CX,PB_CY+40,PB_R+15,0,7); c.stroke();
      centreCraie0(c,PB_CX,PB_CY+40);
      if(T>=c30){ segCraie(c,PB_CX,PB_CY+40,PB_CX+PB_R,PB_CY+40,(T-c30)/.4,ME_MIL,9); etiqCraie(c,'30 cm',PB_CX+PB_R/2,PB_CY-10,52,ME_MIL);
        ecrire(c,'Centre → bord :',PB_XR,140,42,CRAIE.gris); ecrire(c,'30 cm',PB_XR,225,88*zoom(T,c30,.4),ME_MIL); }
      if(T>=cDiam){ const z=zoom(T,cDiam,.4); ecrire(c,'Diamètre :',PB_XR,380,60,CRAIE.jaune); ecrire(c,'?',PB_XR,490,150*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T>=tRoue||T>=finTitre) pbMorceau(c);
    if(T<q){ /* une corde, sa médiatrice, le « milieu de ma droite » pris pour le centre, le cercle qui ne colle pas */
      if(T>=tTrace){ pbCorde(c,PB_P1,PB_P2); pbMed(c,PB_P1,PB_P2,(T-tTrace-.2)/.8); }
      if(T>=tMilieu){ croixCraie(c,FX,FY,'',CRAIE.faux); ecrire(c,'« le centre » ?',PB_XR,150,54*zoom(T,tMilieu,.4),CRAIE.faux); }
      if(T>=cPose){ const u=borne01((T-cPose-.3)/1.2); arcCraie(c,FX,FY,FR,Math.PI*1.1,Math.PI*1.1+u*2*Math.PI,1,CRAIE.faux,7);
        if(u<1) compasCraie(c,FX,FY,FR,Math.PI*1.1+u*2*Math.PI,110); }
      if(T>=cColle){ ecrire(c,'Ça ne colle',PB_XR,380,60*zoom(T,cColle,.4),CRAIE.faux); ecrire(c,'pas du tout !',PB_XR,455,60,CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : le centre est sur la médiatrice, mais où ? une deuxième la croise pile au centre */
      pbCorde(c,PB_P1,PB_P2); pbMed(c,PB_P1,PB_P2,1);
      if(T<rUne){ for(const t of [60,190,300]){ croixCraie(c,m1x+u1[0]*t,m1y+u1[1]*t,'',CRAIE.jaune); ecrire(c,'?',m1x+u1[0]*t+40,m1y+u1[1]*t,48,CRAIE.jaune); } }
      ecrire(c,'Une médiatrice :',PB_XR,130,44,ME_MED); ecrire(c,'mais où ?',PB_XR,205,60,CRAIE.jaune);
      if(T>=rUne){ pbCorde(c,PB_P2,PB_P3); pbMed(c,PB_P2,PB_P3,(T-rUne)/.8,'#b197fc'); ecrire(c,'Une deuxième',PB_XR,320,48,'#b197fc'); ecrire(c,'médiatrice',PB_XR,385,48,'#b197fc'); }
      /* la phrase en entier, comme la voix : « Une deuxième médiatrice la croise pile au centre » */
      if(T>=rPile){ croixCraie(c,PB_CX,PB_CY,'',CE_CENTRE0); const z=zoom(T,rPile,.4); ecrire(c,'la croise',PB_XR,480,52*z,CE_CENTRE0); ecrire(c,'au centre !',PB_XR,555,62*z,CE_CENTRE0); }
      tab.maj(); return; }
    /* ouf : deux cordes, deux médiatrices, elles se croisent ici : le cercle colle */
    pbCorde(c,PB_P1,PB_P2); pbMed(c,PB_P1,PB_P2,1); pbCorde(c,PB_P2,PB_P3); pbMed(c,PB_P2,PB_P3,1,'#b197fc');
    if(T>=oCroisent){ croixCraie(c,PB_CX,PB_CY,'',CE_CENTRE0); ecrire(c,'Elles se',PB_XR,140,60,CRAIE.blanc); ecrire(c,'croisent ici',PB_XR,215,54,CE_CENTRE0); }
    if(T>=oCroisent+.3){ const u=borne01((T-oCroisent-.3)/1.3); arcCraie(c,PB_CX,PB_CY,PB_R,Math.PI*.6,Math.PI*.6+u*2*Math.PI,1,'#ff922b',8);
      if(u<1) compasCraie(c,PB_CX,PB_CY,PB_R,Math.PI*.6+u*2*Math.PI,90); }
    if(T>=oCercle){ coche(c,PB_XR-40,370,.55); ecrire(c,'Ça colle !',PB_XR,520,70*zoom(T,oCercle,.4),CRAIE.ok); }
    tab.maj();
  }
  const CE_CENTRE0='#ffd43b';
  function centreCraie0(c,x,y){ c.fillStyle=CE_CENTRE0; c.beginPath(); c.arc(x,y,11,0,7); c.fill(); }

  const a0=dit('00-accroche'), a1=dit('01-chercher'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('J’ai trouvé une vieille'),a0('roue cassée.')),
    ...suiteDe(che,60,62,[a0('Je trace la médiatrice d’une corde.')],[a0('Le centre, c’est le milieu'),a0('de ma droite !')]),
    ...suiteDe(q,60,62,[a1('Je pose le compas là…')],[a1('Le cercle ne colle pas du tout !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Avec une seule médiatrice'),qd('de corde, peut-on trouver le centre ?')];
  const tq=k=>mq(k)-q;
  const choix=[['non, il faut une deuxième médiatrice',tq(12),tq(17)],['oui, au milieu de la droite',tq(19),tq(24)],['oui, sur la corde',tq(26),tq(29)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Le centre est sur la médiatrice,')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('mais on ne sait pas où.')],[dr('Une deuxième médiatrice'),dr('la croise pile au centre.')]),
    ...suiteDe(com,60,62,[a3('Deux cordes, deux médiatrices…')],[a3('Elles se croisent ici.')],[a3('Le cercle colle parfaitement !')]),
    ...suiteDe(f,60,60,[a4('À toi : le centre est à 30 centimètres'),a4('du bord de la roue.')],[a4('Quel est son diamètre ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M 40 150 A 95 95 0 0 0 225 150" fill="none" stroke="#343a40" stroke-width="16"/>`+
    `<line x1="132" y1="230" x2="132" y2="40" stroke="#f783ac" stroke-width="6"/>`+
    `<text x="270" y="150" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Une médiatrice<br>suffit-elle ?'+PARI,mini);
  return { clips,FIN,titre:'La roue cassée',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,che,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinMed(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<che) g.fier();
      else if(T<q){ T<cColle?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oCercle?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
