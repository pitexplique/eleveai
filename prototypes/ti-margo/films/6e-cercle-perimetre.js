/* ============================================================
   Série Cercle 6e — ÉPISODE 05 : LA BANDE DE CHOCOLAT. Outils : films/6e-commun.js + 6e-cercle.js.
   Ti Margo entoure un gâteau de 20 cm de diamètre… avec 2 × 20 = 40 cm de chocolat : il manque un gros morceau.
   P = π × d : 3,14 × 20 = 62,8 cm (C). Commentaire : rayon 5 cm, quelle longueur de bande ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le gâteau à gauche (1 cm = 10 px), le texte à droite (x = 860) */
const PE_CX=330, PE_CY=380, PE_R=200, PE_XR=860, PE_CHOCO='#5c3317', PE_FAUX='rgba(255,107,107,.9)';

/* Le gâteau vu de dessus : le biscuit, le glaçage rose, les fraises */
function peGateau(c,x,y,R,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle='#a16207'; c.beginPath(); c.arc(0,0,R,0,7); c.fill();
  c.fillStyle='#fbcfe8'; c.beginPath(); c.arc(0,0,R*.88,0,7); c.fill();
  for(let i=0;i<7;i++){ const a=i*2*Math.PI/7+.3; c.fillStyle='#e11d48'; c.beginPath(); c.arc(R*.6*Math.cos(a),R*.6*Math.sin(a),R*.1,0,7); c.fill(); }
  c.fillStyle='#e11d48'; c.beginPath(); c.arc(0,0,R*.14,0,7); c.fill(); c.restore(); }
/* La bande de chocolat autour, partie du haut, dans le sens des aiguilles : u = part du tour (0 → 1) */
function peBande(c,x,y,R,u,coul=PE_CHOCO,lw=20){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.arc(x,y,R,-Math.PI/2,-Math.PI/2+u*2*Math.PI); c.stroke(); }

FILMS['perimetre']=function(outils){
  const DUR={'00-accroche':9.94,'01-entourer':3.90,'02-question':20.95,'02b-reponse':12.39,'03-ouf':8.36,'04-commentaire':9.71,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-entourer':.6,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,ent,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCercle();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-entourer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  /* une phrase écrite dont chaque mot prend la marque donnée (« × » et les nombres à virgule, que voixDe ne connaît pas) */
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const t20=m0(4), tJe=m0(8), tBande=m0(11), t2=m0(18), tFois=m0(19), t20b=m0(20), t40=m0(21);
  const tEnt=m1(0), tManque=m1(2), tGros=m1(4);
  const tC=mr(1), rP=mr(2), r314=mr(7), rFois=mr(9), r20=mr(11), r628=mr(12), rCm=mr(14), r3f=mr(20), r2f=mr(25);
  const o628=m3(0), oParfait=m3(7), oTrop=m3(12);
  const cGateau=m4(3), c5=m4(8), cBande=m4(13), tRep=m4(18);
  const finTitre=tJe-.08, finR=r314-.08;

  function colDiam(c,y=130){ ecrire(c,'Diamètre :',PE_XR,y,64,CRAIE.gris); ecrire(c,'20 cm',PE_XR,y+95,96,CE_DIAM); }
  function diam(c,u=1){ segCraie(c,PE_CX-PE_R,PE_CY,PE_CX+PE_R,PE_CY,u,CE_DIAM,10); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un gâteau de rayon 5 cm (1 cm = 30 px) */
      const R=150;
      if(T>=cGateau) peGateau(c,PE_CX,PE_CY,R,zoom(T,cGateau,.4));
      if(T>=c5){ segCraie(c,PE_CX,PE_CY,PE_CX+R,PE_CY,(T-c5)/.4,CE_RAYON,11); centreCraie(c,PE_CX,PE_CY,'');
        ecrire(c,'5 cm',PE_CX+R+100,PE_CY,58*zoom(T,c5,.4),CE_RAYON); /* hors du gâteau (lisible), au bout du rayon */
        ecrire(c,'Rayon :',PE_XR,130,64,CE_RAYON); ecrire(c,'5 cm',PE_XR,220,90,CE_RAYON); }
      if(T>=cBande){ const z=zoom(T,cBande,.4); peBande(c,PE_CX,PE_CY,R+14,1,'rgba(92,51,23,.55)',18);
        ecrire(c,'Bande :',PE_XR,350,64*z,CRAIE.jaune); ecrire(c,'?',PE_XR,480,160*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<ent){ /* le gâteau, son diamètre, puis le calcul de Ti Margo : 2 × 20 = 40 cm */
      peGateau(c,PE_CX,PE_CY,PE_R,zoom(T,acc+.3,.5));
      if(T>=t20){ diam(c,(T-t20)/.5); colDiam(c); }
      if(T>=tBande){ ecrire(c,'Bande :',PE_XR,360,64,CRAIE.gris); }
      ceProg(c,[[t2,'2'],[tFois,'2 ×'],[t20b,'2 × 20']],T,PE_XR,460,84,CRAIE.faux);
      if(T>=t40) ecrire(c,'= 40 cm',PE_XR,570,84*zoom(T,t40,.4),CRAIE.faux);
      tab.maj(); return; }
    if(T<q){ /* « J'entoure… » : 40 cm ne font que 40 / 62,8 du tour */
      const u=.637*Math.max(0,Math.min(1,(T-tEnt)/(tManque-.1-tEnt)));
      peGateau(c,PE_CX,PE_CY,PE_R); diam(c); peBande(c,PE_CX,PE_CY,PE_R+16,u);
      if(T>=tManque){ c.save(); c.setLineDash([18,14]); peBande(c,PE_CX,PE_CY,PE_R+16,1,PE_FAUX,8); c.restore(); peBande(c,PE_CX,PE_CY,PE_R+16,.637); }
      colDiam(c); ecrire(c,'Bande :',PE_XR,360,64,CRAIE.gris); ecrire(c,'40 cm',PE_XR,460,96,CRAIE.faux);
      if(T>=tGros) ecrire(c,'Il en manque !',PE_XR,590,62*zoom(T,tGros,.5),CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : P = π × d, 3,14 × 20 = 62,8 cm ; un peu plus de 3 fois le diamètre */
      peGateau(c,PE_CX,PE_CY,PE_R); diam(c);
      ceProg(c,[[r314,'3,14'],[rFois,'3,14 ×'],[r20,'3,14 × 20']],T,PE_XR,120,72,CRAIE.ok);
      ceProg(c,[[r628,'= 62,8'],[rCm,'= 62,8 cm']],T,PE_XR,215,72,CRAIE.ok);
      const u=Math.max(0,Math.min(1,(T-r20)/(rCm+.4-r20))); peBande(c,PE_CX,PE_CY,PE_R+16,u);
      if(T>=r3f){ const z=zoom(T,r3f,.4); /* le diamètre reporté 3 fois, et un petit bout : 3 × 20 = 60, + 2,8 */
        ecrire(c,'≈ 3 fois',PE_XR,340,76*z,CRAIE.jaune); ecrire(c,'le diamètre',PE_XR,425,64*z,CE_DIAM); }
      if(T>=r2f) ecrire(c,'pas 2 fois !',PE_XR,540,66*zoom(T,r2f,.4),CRAIE.faux);
      tab.maj(); return; }
    /* ouf : la bande fait le tour, et le morceau de 40 cm reste */
    peGateau(c,PE_CX,PE_CY,PE_R); peBande(c,PE_CX,PE_CY,PE_R+16,1);
    ecrire(c,'Bande :',PE_XR,120,60,CRAIE.gris); ecrire(c,'62,8 cm',PE_XR,210,90,CRAIE.ok);
    if(T>=oParfait){ coche(c,PE_XR-70,370,.6); }
    if(T>=oTrop){ const z=zoom(T,oTrop,.4); c.fillStyle=PE_CHOCO; c.save(); c.translate(PE_XR,560); c.rotate(-.12); c.scale(z,z); c.fillRect(-150,-14,300,28); c.restore(); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-entourer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), a2=dit('02b-reponse'), qd=dit('02-question'), dr=dit('02b-reponse');
  a3.jusque('Le'); a2.jusque('Un');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon gâteau rond fait'),a0('20 centimètres de diamètre.')),
    ...suiteDe(ent,60,62,[a0('Je coupe une bande de chocolat'),a0('pour faire le tour :')],[PH(m0,'2 × 20 = 40 centimètres.',[18,19,20,21,21,22])]),
    ...suiteDe(q,60,62,[a1('J’entoure…')],[a1('Il manque un gros morceau !')]),
    ...suiteDe(ouf,60,62,[PH(mr,'3,14 × 20 = 62,8 centimètres.',[7,9,11,12,12,14])],[a2('Un peu plus de 3 fois'),a2('le diamètre, pas 2 fois !')]),
    ...suiteDe(com,60,62,[PH(m3,'62,8 centimètres…',[0,3])],[a3('Le tour est parfait.')],[a3('Et le morceau en trop,'),a3('je peux le manger ?')]),
    ...suiteDe(f,60,60,[a4('À toi : un gâteau a'),a4('un rayon de 5 centimètres.')],[a4('Quelle longueur de bande'),a4('faut-il pour son tour ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Quelle longueur de bande'),qd('faut-il pour faire le tour ?'),PH(mq,'Prends π = 3,14.',[10,11,12,14])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep=[PH(mr,'P = π × d :',[2,3,4,5,6])];
  const tq=k=>mq(k)-q;
  const choix=[['40 cm',tq(18),tq(19)],['23,14 cm',tq(21),tq(24)],['62,8 cm',tq(26),tq(29)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<circle cx="115" cy="125" r="70" fill="#a16207"/><circle cx="115" cy="125" r="61" fill="#fbcfe8"/>`+
    `<path d="M115 47 A78 78 0 1 1 41 150" fill="none" stroke="${PE_CHOCO}" stroke-width="12"/>`+
    `<path d="M41 150 A78 78 0 0 1 115 47" fill="none" stroke="#ff6b6b" stroke-width="5" stroke-dasharray="10 8"/>`+
    `<text x="268" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Gâteau de 20 cm :<br>quelle bande ?'+PARI,mini);
  return { clips,FIN,titre:'La bande de chocolat',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,ent,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCercle(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<ent) g.fier();
      else if(T<q){ T<tManque?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oParfait?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
