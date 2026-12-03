/* ============================================================
   Série Symétrie 6e — ÉPISODE 04 : LE FANION. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo construit l'image d'UN seul coin de son fanion en triangle, puis recopie le reste « à l'œil ».
   Il plie pour vérifier : ça ne se superpose pas. Il faut 3 points, un par sommet (B), puis on relie.
   Trois points images, il relie, il plie : pile dessus. Commentaire : une figure à 5 sommets ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. L'axe à x = 330, le fanion à gauche, son image à droite, le texte à droite (x ≈ 860) */
const FI_XA=330, FI_Y0=120, FI_Y1=610, FI_XR=860;
const FI_TRI=[[95,175],[290,290],[150,500]];                 /* le fanion : A, B, C */
const FI_IMG=FI_TRI.map(p=>symX(p,FI_XA));                     /* son image exacte */
const FI_FAUX=[FI_IMG[0],[455,385],[640,470]];                 /* l'image « à l'œil » : seul A' est juste */

function fiPerp(c,p,u=1){ const q=symX(p,FI_XA); c.save(); c.setLineDash([12,10]); segCraie(c,p[0],p[1],p[0]+(q[0]-p[0])*u,p[1],1,'#dee2e6',4); c.restore(); }
function fiPoint(c,p,coul,z=1){ c.fillStyle=coul; c.beginPath(); c.arc(p[0],p[1],13*z,0,7); c.fill(); }
function fiMat(c,k=1){ /* le mât du fanion (bois), replié avec le fanion */ const x=FI_XA+(80-FI_XA)*k; segCraie(c,x,150,x,600,1,'#c08457',10); }

FILMS['figure']=function(outils){
  const DUR={'00-accroche':8.9,'01-tester':4.73,'02-question':15.95,'02b-reponse':8.27,'03-ouf':5.18,'04-commentaire':9.29,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tester':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tester',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tDessine=m0(1), tFanion=m0(6), tPlace=m0(10), tCoin=m0(14), tRecopie=m0(17), tOeil=m0(21);
  const tPlie=m1(1), tCa=m1(4), tPas=m1(8);
  const tB=mr(1), rChaque=mr(6), rRelie=mr(10), rOeil=mr(12);
  const o3=m3(0), oRelie=m3(4), oPlie=m3(6), oPile=m3(7);
  const c5=m4(8), cPts=m4(12), tRep=m4(16);
  const finTitre=tDessine-.08, finR=rChaque-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : une figure à 5 sommets */
      const xa=430, pent=[[120,190],[330,140],[400,330],[260,520],[90,420]];
      axeCraie(c,xa,FI_Y0,FI_Y1,1,false,SY_AXE,6); polyCraie(c,pent,SY_FIG,.4,6);
      if(T>=c5){ const z=zoom(T,c5,.35); pent.forEach(p=>fiPoint(c,p,CRAIE.jaune,z)); }
      if(T>=c5){ ecrire(c,'Figure à',FI_XR,170,58,CRAIE.gris); ecrire(c,'5 sommets',FI_XR,255,60*zoom(T,c5,.4),SY_FIG); }
      if(T>=cPts){ const z=zoom(T,cPts,.4); ecrire(c,'Combien de',FI_XR,410,52,CRAIE.jaune); ecrire(c,'points',FI_XR,485,56*z,CRAIE.jaune); ecrire(c,'images ?',FI_XR,560,56*z,CRAIE.jaune);
        etiqCraie(c,'?',xa+130,330,100,SY_IMG); }
      tab.maj(); return; }
    if(T<q){ /* il dessine, place A', recopie le reste à l'œil, puis plie pour vérifier */
      let k=1; if(T>=tPlie) k=1-2*borne01((T-tPlie)/.9);
      axeCraie(c,FI_XA,FI_Y0,FI_Y1,1,true,SY_AXE,6);
      if(T>=tPlace){ fiPerp(c,FI_TRI[0],Math.min(1,borne01((T-tPlace)/.5))); }
      if(T>=tCoin) fiPoint(c,FI_IMG[0],SY_IMG,zoom(T,tCoin,.3));
      if(T>=tRecopie){ const u=borne01((T-tRecopie)/1.0); polyCraie(c,FI_FAUX.map((p,i)=>i?[FI_IMG[0][0]+(p[0]-FI_IMG[0][0])*u,FI_IMG[0][1]+(p[1]-FI_IMG[0][1])*u]:p),SY_IMG,.35,6); }
      if(T>=tDessine){ fiMat(c,k); polyCraie(c,plieX(FI_TRI,FI_XA,k),SY_FIG,k>0?.5:.35,6); }
      if(T>=tFanion){ ecrire(c,'Mon fanion',FI_XR,150,54,SY_FIG); }
      if(T>=tPlace&&T<tPlie){ ecrire(c,'L’image',FI_XR,260,54,CRAIE.blanc); ecrire(c,'d’un coin…',FI_XR,335,58*zoom(T,tPlace,.4),SY_IMG); }
      if(T>=tOeil&&T<tPlie){ ecrire(c,'le reste',FI_XR,450,54,CRAIE.blanc); ecrire(c,'à l’œil !',FI_XR,530,64*zoom(T,tOeil,.4),CRAIE.jaune); }
      if(T>=tPlie){ ecrire(c,'Je plie…',FI_XR,290,62,CRAIE.blanc); }
      if(T>=tPas){ ecrire(c,'Ça ne se',FI_XR,420,56,CRAIE.faux); ecrire(c,'superpose',FI_XR,500,56*zoom(T,tPas,.4),CRAIE.faux); ecrire(c,'pas !',FI_XR,580,60*zoom(T,tPas,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : l'image de chaque sommet, puis on relie */
      axeCraie(c,FI_XA,FI_Y0,FI_Y1,1,true,SY_AXE,6); fiMat(c); polyCraie(c,FI_TRI,SY_FIG,.5,6);
      if(T>=rChaque){ const u=borne01((T-rChaque)/.6); FI_TRI.forEach(p=>fiPerp(c,p,u)); if(u>=1) FI_IMG.forEach(p=>fiPoint(c,p,SY_IMG,zoom(T,rChaque+.6,.3))); }
      if(T>=rRelie){ polyCraie(c,FI_IMG,SY_IMG,.35*borne01((T-rRelie)/.5),6); FI_IMG.forEach(p=>fiPoint(c,p,SY_IMG)); }
      if(T>=rChaque){ ecrire(c,'3 points :',FI_XR,190,66*zoom(T,rChaque,.4),SY_IMG); ecrire(c,'un par',FI_XR,265,52,CRAIE.blanc); ecrire(c,'sommet',FI_XR,330,52,CRAIE.blanc); }
      if(T>=rRelie){ ecrire(c,'puis on relie',FI_XR,430,50*zoom(T,rRelie,.4),CRAIE.ok); }
      if(T>=rOeil){ ecrire(c,'À l’œil : non !',FI_XR,540,48*zoom(T,rOeil,.4),CRAIE.faux); }
      tab.maj(); return; }
    /* ouf : trois points images, il relie, il plie : pile dessus */
    let k=1; if(T>=oPlie) k=1-2*borne01((T-oPlie)/.9);
    axeCraie(c,FI_XA,FI_Y0,FI_Y1,1,true,SY_AXE,6);
    FI_TRI.forEach(p=>fiPerp(c,p,1));
    if(T>=o3) FI_IMG.forEach(p=>fiPoint(c,p,SY_IMG,T<oRelie?zoom(T,o3,.35):1));
    if(T>=oRelie) polyCraie(c,FI_IMG,SY_IMG,.35*borne01((T-oRelie)/.4),6);
    fiMat(c,k); polyCraie(c,plieX(FI_TRI,FI_XA,k),SY_FIG,k>0?.5:.4,6);
    if(T>=o3){ ecrire(c,'3 points',FI_XR,180,66*zoom(T,o3,.4),SY_IMG); ecrire(c,'images',FI_XR,260,60,SY_IMG); }
    if(T>=oRelie) ecrire(c,'je relie…',FI_XR,370,56*zoom(T,oRelie,.4),CRAIE.blanc);
    if(T>=oPile){ ecrire(c,'Pile',FI_XR,480,66,CRAIE.ok); ecrire(c,'dessus !',FI_XR,560,66*zoom(T,oPile,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tester'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je dessine')),
    ...suiteDe(tes,60,62,[a0('le symétrique de mon fanion'),a0('en triangle.')],[a0('J’ai placé l’image d’un seul coin…'),a0('et je recopie le reste à l’œil !')]),
    ...suiteDe(q,60,62,[a1('Je plie pour vérifier…')],[a1('Ça ne se superpose pas !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour le symétrique d’un triangle,'),qd('combien de points'),qd('faut-il construire ?')];
  const tq=k=>mq(k)-q;
  const choix=[['1 point',tq(11),tq(13)],['3 points, un par sommet',tq(14),tq(19)],['2 points',tq(20),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('On'); const rep=[dr('On construit l’image'),dr('de chaque sommet,')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('puis on relie.')],[dr('À l’œil, ça ne marche pas.')]),
    ...suiteDe(com,60,62,[a3('Trois points images, je relie…')],[a3('Je plie : pile dessus !')]),
    ...suiteDe(f,60,60,[a4('À toi : pour le symétrique'),a4('d’une figure à 5 sommets,')],[a4('combien de points images'),a4('faut-il construire ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="135" y1="28" x2="135" y2="222" stroke="#f783ac" stroke-width="5" stroke-dasharray="14 9"/>`+
    `<polygon points="38,60 118,105 62,190" fill="#74c0fc" fill-opacity=".55" stroke="#74c0fc" stroke-width="6"/>`+
    `<circle cx="232" cy="60" r="9" fill="#ffa94d"/>`+
    `<text x="222" y="185" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Un seul coin…<br>et le reste à l’œil ?'+PARI,mini);
  return { clips,FIN,titre:'Le fanion',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tRecopie?g.montre():g.fier(); }
      else if(T<q){ T<tCa?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPile?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
