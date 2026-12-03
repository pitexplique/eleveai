/* ============================================================
   Série Symétrie 6e — ÉPISODE 02 : LA SERVIETTE EN DIAGONALE. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo plie sa serviette rectangulaire le long de sa diagonale : raté, deux coins dépassent.
   La diagonale d'un rectangle (pas carré) n'est pas un axe (A). Il plie par le milieu : pile poil.
   Commentaire : combien d'axes de symétrie a un triangle équilatéral ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La serviette à gauche (centre 320, 380), le texte à droite (x ≈ 860) */
const AX_CX=330, AX_CY=300, AX_W=540, AX_H=260, AX_XR=860;
const AX_TISSU='#4dabf7', AX_VERSO='#a5d8ff';

/* Les 4 coins : A en bas à gauche, B en bas à droite, C en haut à droite, D en haut à gauche */
const AX_A=[AX_CX-AX_W/2,AX_CY+AX_H/2], AX_B=[AX_CX+AX_W/2,AX_CY+AX_H/2], AX_C=[AX_CX+AX_W/2,AX_CY-AX_H/2], AX_D=[AX_CX-AX_W/2,AX_CY-AX_H/2];
/* Le pliage le long de la droite (p, q) vu de face : k = 1 (à plat) → −1 (replié) */
function axPlie(pts,p,q,k){ const ux=q[0]-p[0], uy=q[1]-p[1], n=Math.hypot(ux,uy), vx=ux/n, vy=uy/n;
  return pts.map(([x,y])=>{ const dx=x-p[0], dy=y-p[1], s=dx*vx+dy*vy, hx=p[0]+s*vx, hy=p[1]+s*vy; return [hx+k*(x-hx),hy+k*(y-hy)]; }); }
/* Une serviette (polygone) : le tissu et deux bandes blanches près des bords courts (symétriques par le milieu) */
function axTissu(c,pts,coul,op=1){ c.save(); c.globalAlpha=op; polyCraie(c,pts,coul,1,6); c.restore(); }
function axBandes(c,u=1){ c.save(); c.globalAlpha=u; c.fillStyle='#f8f9fa'; for(const x of [AX_A[0]+40,AX_B[0]-62]) c.fillRect(x,AX_D[1]+3,22,AX_H-6); c.restore(); }
function axTriangle(c,x,y,a,coul='#ffd43b'){ const h=a*Math.sqrt(3)/2; polyCraie(c,[[x-a/2,y+h/3],[x+a/2,y+h/3],[x,y-2*h/3]],coul,.6,7); }

FILMS['axe']=function(outils){
  const DUR={'00-accroche':7.84,'01-plier':3.37,'02-question':18.18,'02b-reponse':8.68,'03-ouf':6.39,'04-commentaire':7.16,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-plier':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#cA,#cB,#cC{min-height:178px!important;box-sizing:border-box;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-plier',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tServ=m0(3), tDiag=m0(9), tPile=m0(15);
  const tRate=m1(0), tCoins=m1(2);
  const tA=mr(1), rMil=mr(7), rDiag=mr(15);
  const oPlie=m3(1), oPile=m3(5), oBien=m3(7);
  const cTri=m4(8), tRep=m4(10);
  const finTitre=tServ-.08, finR=rMil-.08;
  const borne=(T,t0,d=.8)=>1-2*borne01((T-t0)/d);
  const COINS=[AX_A,AX_B,AX_C,AX_D], HAUT=[AX_A,AX_C,AX_D], BAS=[AX_A,AX_B,AX_C];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un triangle équilatéral */
      axTriangle(c,AX_CX,AX_CY+40,380);
      ecrire(c,'Triangle',AX_XR,150,58,CRAIE.gris); ecrire(c,'équilatéral',AX_XR,225,58,CRAIE.blanc);
      if(T>=cTri){ const z=zoom(T,cTri,.4); ecrire(c,'Combien',AX_XR,380,58*z,CRAIE.jaune); ecrire(c,'d’axes ?',AX_XR,455,62*z,CRAIE.jaune); ecrire(c,'?',AX_CX+240,170,96*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* la serviette ; le pliage en diagonale : deux coins dépassent */
      if(T>=tServ){ const u=borne01((T-tServ+.1)/.5);
        if(T<tRate){ axTissu(c,COINS,AX_TISSU,u); axBandes(c,u); }
        const k=T>=tRate?borne(T,tRate,.8):1;
        if(T>=tRate){ axTissu(c,BAS,AX_TISSU); axTissu(c,axPlie(HAUT,AX_A,AX_C,k),k>0?AX_TISSU:AX_VERSO,.92); }
        if(T>=tDiag){ c.save(); c.setLineDash([22,14]); segCraie(c,AX_A[0],AX_A[1],AX_A[0]+(AX_C[0]-AX_A[0])*borne01((T-tDiag)/.5),AX_A[1]+(AX_C[1]-AX_A[1])*borne01((T-tDiag)/.5),1,SY_FAUX,7); c.restore(); }
        if(T>=tCoins){ const z=zoom(T,tCoins,.4), [d2]=axPlie([AX_D],AX_A,AX_C,-1);
          c.strokeStyle=CRAIE.faux; c.lineWidth=7; for(const [px,py] of [d2,AX_B]){ c.beginPath(); c.arc(px,py,36*z,0,7); c.stroke(); } } }
      if(T>=tServ){ ecrire(c,'Pliée en',AX_XR,150,58,CRAIE.gris); }
      if(T>=tDiag) ecrire(c,'diagonale',AX_XR,230,64*zoom(T,tDiag,.4),SY_FAUX);
      if(T>=tPile&&T<tRate) ecrire(c,'Pile ?',AX_XR,400,64*zoom(T,tPile,.4),CRAIE.jaune);
      if(T>=tCoins){ ecrire(c,'2 coins',AX_XR,400,62,CRAIE.faux); ecrire(c,'dépassent !',AX_XR,480,58*zoom(T,tCoins,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : les 2 droites des milieux, pas les diagonales */
      axTissu(c,COINS,AX_TISSU); axBandes(c);
      c.save(); c.setLineDash([16,12]); segCraie(c,AX_A[0],AX_A[1],AX_C[0],AX_C[1],1,SY_FAUX,5); segCraie(c,AX_B[0],AX_B[1],AX_D[0],AX_D[1],1,SY_FAUX,5); c.restore();
      if(T>=rMil){ const u=borne01((T-rMil)/.5); axeCraie(c,AX_CX,AX_D[1]-40,AX_A[1]+40,u,false);
        c.save(); c.setLineDash([]); segCraie(c,AX_A[0]-40,AX_CY,AX_A[0]-40+(AX_W+80)*u,AX_CY,1,SY_AXE,7); c.restore();
        ecrire(c,'2 axes',AX_XR,170,72*zoom(T,rMil,.4),SY_AXE); coche(c,AX_XR-40,260,.45); }
      if(T>=rDiag){ ecrire(c,'Diagonales',AX_XR,400,56,SY_FAUX); ecrire(c,'✗',AX_XR,500,100*zoom(T,rDiag,.4),SY_FAUX); }
      tab.maj(); return; }
    /* ouf : plié par le milieu, pile poil */
    const k=T>=oPlie?borne(T,oPlie,.9):1, G=[AX_A,[AX_CX,AX_A[1]],[AX_CX,AX_D[1]],AX_D], Dr=[[AX_CX,AX_A[1]],AX_B,AX_C,[AX_CX,AX_D[1]]];
    axTissu(c,Dr,AX_TISSU); c.save(); c.globalAlpha=1; c.fillStyle='#f8f9fa'; c.fillRect(AX_B[0]-62,AX_D[1]+3,22,AX_H-6); c.restore();
    const g=plieX(G,AX_CX,k); axTissu(c,g,k>0?AX_TISSU:AX_VERSO,.92);
    { const bx=AX_A[0]+40; const b=plieX([[bx,AX_D[1]+3],[bx+22,AX_D[1]+3],[bx+22,AX_A[1]-3],[bx,AX_A[1]-3]],AX_CX,k); c.fillStyle='#f8f9fa'; c.globalAlpha=k>0?1:.7; c.beginPath(); b.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.fill(); c.globalAlpha=1; }
    if(T>=oPlie) axeCraie(c,AX_CX,AX_D[1]-40,AX_A[1]+40,1,true);
    if(T>=oPlie) ecrire(c,'Par le',AX_XR,150,58,CRAIE.gris), ecrire(c,'milieu',AX_XR,230,66,SY_AXE);
    if(T>=oPile){ ecrire(c,'Pile poil !',AX_XR,400,66*zoom(T,oPile,.4),CRAIE.ok); coche(c,AX_XR-40,490,.45); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-plier'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je plie ma serviette rectangulaire')),
    ...suiteDe(tes,60,62,[a0('le long de sa diagonale.')],[a0('Les deux moitiés vont tomber'),a0('pile l’une sur l’autre !')]),
    ...suiteDe(q,60,62,[a1('Raté !')],[a1('Deux coins dépassent.')])
  ];
  qd('Question !');
  const phraseQ=[qd('La diagonale d’un rectangle'),qd('qui n’est pas un carré'),qd('est-elle un axe de symétrie ?')];
  const tq=k=>mq(k)-q;
  const choix=[['non, les moitiés ne se superposent pas',tq(15),tq(22)],['oui, toujours',tq(23),tq(25)],['oui, si on plie fort',tq(26),tq(31)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Pour'); const rep=[dr('Pour un rectangle, seules'),dr('les 2 droites des milieux sont des axes.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Les diagonales, non.')]),
    ...suiteDe(com,60,62,[a3('Je plie par le milieu…')],[a3('Pile poil !')],[a3('Ma serviette est bien pliée.')]),
    ...suiteDe(f,60,60,[a4('À toi : combien d’axes de symétrie'),a4('a un triangle équilatéral ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="70" width="220" height="125" fill="#4dabf7" stroke="#f8f9fa" stroke-width="5"/><rect x="58" y="72" width="10" height="121" fill="#f8f9fa"/><rect x="232" y="72" width="10" height="121" fill="#f8f9fa"/>`+
    `<line x1="40" y1="195" x2="260" y2="70" stroke="#ff8787" stroke-width="6" stroke-dasharray="14 9"/>`+
    `<text x="290" y="70" font-family="Segoe UI" font-weight="800" font-size="80" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'La diagonale :<br>un axe ?'+PARI,mini);
  return { clips,FIN,titre:'La serviette pliée',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tPile?g.montre():g.fier(); }
      else if(T<q){ T<tCoins?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPile?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
