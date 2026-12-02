/* ============================================================
   Série Médiatrice 6e — ÉPISODE 05 : LE GOÛTER DES TROIS COPAINS. Outils : films/6e-commun.js + 6e-mediatrice.js.
   Ti Margo pose le goûter au milieu de deux copains : 4 m, 4 m… et 10 m pour le troisième, qui râle.
   Deux médiatrices, et leur croisement (B) : à égale distance des trois. Ils arrivent tous en même temps.
   Commentaire : le goûter est à 7 m du premier copain ; et des deux autres ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La plage à gauche, le texte à droite (x ≈ 860) */
const DF_C=[[110,520],[470,520],[330,150]], DF_XR=860;
const DF_COUL=['#ff8787','#74c0fc','#ffd43b'];
function dfCentre(){ const [[ax,ay],[bx,by],[cx,cy]]=DF_C, d=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by));
  return [((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/d, ((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/d]; }
const DF_O=dfCentre(), DF_M=[(DF_C[0][0]+DF_C[1][0])/2,DF_C[0][1]];

function dfPlage(c){ c.fillStyle='#e9c46a'; c.beginPath(); c.roundRect(14,40,620,640,20); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(14,40,620,70,20); c.fill(); }
/* Un copain vu de dessus : la tête, les épaules (pieds en x, y) */
function dfCopain(c,[x,y],coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle=coul; c.beginPath(); c.ellipse(0,8,34,20,0,0,7); c.fill(); c.fillStyle='#e0ac69'; c.beginPath(); c.arc(0,-14,20,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,-20,16,Math.PI,0); c.fill(); c.restore(); }
/* Le goûter : un panier */
function dfPanier(c,x,y){ c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(x-34,y-18,68,36,8); c.fill(); c.strokeStyle='#7a3e1d'; c.lineWidth=5;
  c.beginPath(); c.arc(x,y-18,24,Math.PI,0); c.stroke(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(x-12,y-22,8,0,7); c.arc(x+12,y-22,8,0,7); c.fill(); }
function dfTiret(c,[x,y],[px,py],coul){ c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(x,y); c.lineTo(px,py); c.stroke(); c.setLineDash([]); }
/* La médiatrice de [p q] qui passe par le croisement, prolongée : tracée de u = 0 à 1 */
function dfMed(c,p,q,u,coul){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2; let vx=-(q[1]-p[1]), vy=q[0]-p[0]; const n=Math.hypot(vx,vy); vx/=n; vy/=n;
  if((DF_O[0]-mx)*vx+(DF_O[1]-my)*vy<0){ vx=-vx; vy=-vy; } const t1=Math.hypot(DF_O[0]-mx,DF_O[1]-my)+120;
  segCraie(c,mx-vx*80,my-vy*80,mx+vx*t1,my+vy*t1,u,coul,8); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.37,'01-mesurer':7.47,'02-question':18.14,'02b-reponse':10.21,'03-ouf':7.51,'04-commentaire':9.00,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-mesurer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,mes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortMed();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-mesurer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tCopains=m0(1), tGouter=m0(10), tMets=m0(19);
  const t4a=m1(4), t4b=m1(9), t10=m1(15), tRale=m1(17);
  const tB=mr(1), rChaque=mr(2), rAu=mr(9), rTrois=mr(20);
  const oGouter=m3(1), oArrivent=m3(5), oMoi=m3(11);
  const c7=m4(6), cCombien=m4(12), tRep=m4(17);
  const finTitre=m0(6)-.08, finR=rAu-.08;

  function copains(c,T){ dfPlage(c); DF_C.forEach((p,k)=>dfCopain(c,p,DF_COUL[k],zoom(T,tCopains+k*.25,.3))); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : le goûter au croisement, 7 m du premier, ? pour les autres */
      copains(c,99); dfPanier(c,DF_O[0],DF_O[1]);
      if(T>=c7){ dfTiret(c,DF_O,DF_C[0],DF_COUL[0]); etiqCraie(c,'7 m',(DF_O[0]+DF_C[0][0])/2-42,(DF_O[1]+DF_C[0][1])/2-50,50,DF_COUL[0]); /* 02/12 : étiquettes à côté des tirets */
        ecrire(c,'1er : 7 m',DF_XR,150,70*zoom(T,c7,.4),DF_COUL[0]); }
      if(T>=cCombien){ dfTiret(c,DF_O,DF_C[1],DF_COUL[1]); dfTiret(c,DF_O,DF_C[2],DF_COUL[2]); const z=zoom(T,cCombien,.4);
        etiqCraie(c,'?',(DF_O[0]+DF_C[1][0])/2+34,(DF_O[1]+DF_C[1][1])/2-42,60,CRAIE.jaune); etiqCraie(c,'?',(DF_O[0]+DF_C[2][0])/2+55,(DF_O[1]+DF_C[2][1])/2,60,CRAIE.jaune);
        ecrire(c,'Les autres :',DF_XR,320,56,CRAIE.jaune); ecrire(c,'?',DF_XR,430,140*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* le goûter au milieu de deux copains : 4 m, 4 m… et 10 m */
      copains(c,T);
      if(T>=tMets){ dfPanier(c,DF_M[0],DF_M[1]); }
      if(T>=t4a){ dfTiret(c,DF_M,DF_C[0],DF_COUL[0]); etiqCraie(c,'4 m',(DF_M[0]+DF_C[0][0])/2,DF_M[1]+60,48,DF_COUL[0]); ecrire(c,'1er : 4 m',DF_XR,130,62,DF_COUL[0]); }
      if(T>=t4b){ dfTiret(c,DF_M,DF_C[1],DF_COUL[1]); etiqCraie(c,'4 m',(DF_M[0]+DF_C[1][0])/2,DF_M[1]+60,48,DF_COUL[1]); ecrire(c,'2e : 4 m',DF_XR,230,62,DF_COUL[1]); }
      if(T>=t10){ dfTiret(c,DF_M,DF_C[2],DF_COUL[2]); etiqCraie(c,'10 m',(DF_M[0]+DF_C[2][0])/2+100,(DF_M[1]+DF_C[2][1])/2,50,DF_COUL[2]); ecrire(c,'3e : 10 m',DF_XR,330,62*zoom(T,t10,.4),CRAIE.faux); }
      if(T>=tRale) ecrire(c,'Il râle !',DF_XR,490,72*zoom(T,tRale,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : deux médiatrices, leur croisement */
      copains(c,99);
      dfMed(c,DF_C[0],DF_C[1],(T-finR)/.7,ME_MED); dfMed(c,DF_C[1],DF_C[2],(T-finR-.7)/.7,'#b197fc');
      ecrire(c,'Deux',DF_XR,130,60,ME_MED); ecrire(c,'médiatrices',DF_XR,200,58,ME_MED);
      if(T>=rTrois-.6){ croixCraie(c,DF_O[0],DF_O[1],'',CRAIE.blanc); ecrire(c,'leur',DF_XR,320,54,CRAIE.blanc); ecrire(c,'croisement',DF_XR,385,54,CRAIE.blanc); }
      tab.maj(); return; }
    /* ouf : le goûter au croisement, les trois arrivent en même temps */
    copains(c,99); dfMed(c,DF_C[0],DF_C[1],1,ME_MED); dfMed(c,DF_C[1],DF_C[2],1,'#b197fc');
    if(T>=oGouter){ dfPanier(c,DF_O[0],DF_O[1]); DF_C.forEach((p,k)=>{ dfTiret(c,DF_O,p,DF_COUL[k]); codageCraie(c,DF_O[0],DF_O[1],p[0],p[1],2,CRAIE.blanc); });
      ecrire(c,'Même',DF_XR,130,60,CRAIE.ok); ecrire(c,'distance',DF_XR,200,60,CRAIE.ok); ecrire(c,'des trois',DF_XR,270,60,CRAIE.ok); coche(c,DF_XR-40,370,.55); }
    if(T>=oMoi) ecrire(c,'Plus rien !',DF_XR,520,62*zoom(T,oMoi,.4),CRAIE.jaune);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-mesurer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Trois copains'),a0('sont sur la plage.')),
    ...suiteDe(mes,60,62,[a0('Je veux poser le goûter'),a0('à la même distance des trois.')],[a0('Je le mets au milieu'),a0('de deux copains !')]),
    ...suiteDe(q,60,62,[a1('Le premier est à 4 mètres,'),a1('le deuxième à 4 mètres…')],[a1('et le troisième à 10 mètres.'),a1('Il râle !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour être à égale distance des'),qd('trois copains, que faut-il tracer ?')];
  const tq=k=>mq(k)-q;
  const choix=[['le milieu de deux copains',tq(13),tq(17)],['deux médiatrices, et leur croisement',tq(19),tq(24)],['un cercle autour d’un copain',tq(26),tq(30)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Chaque médiatrice garde l’égalité'),dr('entre deux copains.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Au croisement de deux médiatrices,')],[dr('on est à égale distance des trois.')]),
    ...suiteDe(com,60,62,[a3('Le goûter au croisement…')],[a3('Ils arrivent tous en même temps.')],[a3('Et moi, il ne me reste plus rien !')]),
    ...suiteDe(f,60,60,[a4('À toi : le goûter est à 7 mètres'),a4('du premier copain.')],[a4('À combien est-il'),a4('des deux autres ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="24" y="24" width="210" height="202" rx="10" fill="#e9c46a"/><circle cx="55" cy="195" r="15" fill="#ff8787"/><circle cx="200" cy="195" r="15" fill="#74c0fc"/><circle cx="140" cy="55" r="15" fill="#ffd43b"/>`+
    `<rect x="110" y="120" width="40" height="24" rx="5" fill="#a0522d"/>`+
    `<text x="282" y="160" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Le goûter à égale<br>distance des trois ?'+PARI,mini);
  return { clips,FIN,titre:'Le goûter des copains',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,mes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinMed(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<mes) g.fier();
      else if(T<q){ T<tRale?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oMoi?g.montre():g.oups(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
