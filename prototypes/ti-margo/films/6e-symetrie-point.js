/* ============================================================
   Série Symétrie 6e — ÉPISODE 03 : LES DEUX TROUS. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo plie une feuille en deux et perce un trou à 2 cm du pli : « les deux trous seront à 2 cm ! ».
   Il déplie et mesure : ce n'est pas 2 cm. Chaque trou est à 2 cm du pli, de chaque côté : 4 cm (B).
   Le pli est pile au milieu : c'est l'axe de symétrie. Commentaire : un trou à 5 cm du pli ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La feuille à gauche (pli x = 330), le texte à droite (x ≈ 860) ; 1 cm = 60 px */
const PO_XP=335, PO_Y0=140, PO_Y1=590, PO_L=315, PO_CM=75, PO_YT=330, PO_XR=860;

function poFeuille(c,k=1){ /* la feuille : moitié droite fixe, moitié gauche repliée de k (1 à plat → −1 repliée) */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4;
  c.beginPath(); c.rect(PO_XP,PO_Y0,PO_L,PO_Y1-PO_Y0); c.fill(); c.stroke();
  const g=plieX([[PO_XP-PO_L,PO_Y0],[PO_XP,PO_Y0],[PO_XP,PO_Y1],[PO_XP-PO_L,PO_Y1]],PO_XP,k);
  c.fillStyle=k>0?'#f8f9fa':'#dee2e6'; c.beginPath(); g.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke(); }
function poPli(c,coul='#868e96',lw=4){ c.save(); c.setLineDash([16,12]); segCraie(c,PO_XP,PO_Y0-30,PO_XP,PO_Y1+30,1,coul,lw); c.restore(); }
function poTrou(c,x,y,z=1){ c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,22*z,0,7); c.fill(); c.strokeStyle='#ffa94d'; c.lineWidth=5; c.beginPath(); c.arc(x,y,30*z,0,7); c.stroke(); }
/* Une cote : un trait à petits bouts, de x1 à x2 à la hauteur y, et sa mesure au-dessus */
function poCote(c,x1,x2,y,txt,coul,dessus=true,taille=56){ c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x1,y-12); c.lineTo(x1,y+12); c.moveTo(x1,y); c.lineTo(x2,y); c.moveTo(x2,y-12); c.lineTo(x2,y+12); c.stroke();
  if(txt) etiqCraie(c,txt,(x1+x2)/2,dessus?y-44:y+46,taille,coul); }

FILMS['point']=function(outils){
  const DUR={'00-accroche':9.6,'01-mesurer':5.17,'02-question':17.84,'02b-reponse':8.94,'03-ouf':5.22,'04-commentaire':9.12,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-mesurer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-mesurer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tPlie=m0(1), tPerce=m0(8), t2cm=m0(12), tDeplie=m0(16), tSeront=m0(24);
  const tOuvre=m1(1), tMesure=m1(4), tPas=m1(5);
  const tB=mr(1), rChaque=mr(2), rCote=mr(11), rPlus=mr(13), r4=mr(16);
  const oPile=m3(3), oAxe=m3(10);
  const c5=m4(7), cDist=m4(11), tRep=m4(17);
  const finTitre=tPlie-.08, finR=rChaque-.08;
  const XT=PO_XP+2*PO_CM, XT2=PO_XP-2*PO_CM;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un trou à 5 cm du pli (feuille pliée) */
      const cm=50, xt=PO_XP-80+5*cm; c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.rect(PO_XP-80,PO_Y0,300,PO_Y1-PO_Y0); c.fill(); c.stroke();
      c.save(); c.setLineDash([16,12]); segCraie(c,PO_XP-80,PO_Y0-30,PO_XP-80,PO_Y1+30,1,'#868e96',4); c.restore();
      poTrou(c,xt,PO_YT); if(T>=c5) poCote(c,PO_XP-80,xt,PO_YT+110,'5 cm',SY_EGAL,false);
      if(T>=c5){ ecrire(c,'Trou à',PO_XR,170,58,CRAIE.gris); ecrire(c,'5 cm',PO_XR,255,84*zoom(T,c5,.4),SY_EGAL); ecrire(c,'du pli',PO_XR,335,58,CRAIE.gris); }
      if(T>=cDist){ const z=zoom(T,cDist,.4); ecrire(c,'Entre les',PO_XR,470,56,CRAIE.jaune); ecrire(c,'2 trous ?',PO_XR,550,62*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* plier, percer, déplier, mesurer */
      let k=1; if(T>=tPlie) k=1-2*borne01((T-tPlie)/.8); if(T>=tOuvre) k=-1+2*borne01((T-tOuvre)/.8);
      poFeuille(c,k); poPli(c);
      if(T>=tPerce){ const z=zoom(T,tPerce,.3); poTrou(c,XT,PO_YT,z); if(T>=tOuvre&&k>0) poTrou(c,PO_XP+(XT2-PO_XP)*k,PO_YT,1); }
      if(T>=t2cm&&T<tOuvre) poCote(c,PO_XP,XT,PO_YT+110,'2 cm',SY_EGAL,false);
      if(T>=tMesure){ const u=borne01((T-tMesure)/.6); poCote(c,XT2,XT2+(XT-XT2)*u,PO_YT+120,T>=tPas?'?':'',CRAIE.jaune,false,64); }
      if(T>=tPlie){ ecrire(c,'Trou à',PO_XR,150,56,CRAIE.gris); }
      if(T>=t2cm) ecrire(c,'2 cm du pli',PO_XR,225,58*zoom(T,t2cm,.4),SY_EGAL);
      if(T>=tSeront&&T<tPas){ ecrire(c,'Entre les trous :',PO_XR,380,46,CRAIE.blanc); ecrire(c,'2 cm ?',PO_XR,460,64*zoom(T,tSeront,.4),CRAIE.jaune); }
      if(T>=tPas){ ecrire(c,'Entre les trous :',PO_XR,380,46,CRAIE.blanc); ecrire(c,'pas 2 cm !',PO_XR,460,62*zoom(T,tPas,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 2 cm de chaque côté du pli, 2 + 2 = 4 cm */
      poFeuille(c,1); poPli(c); poTrou(c,XT,PO_YT); poTrou(c,XT2,PO_YT);
      if(T>=rChaque){ poCote(c,PO_XP,XT,PO_YT+110,'2 cm',SY_EGAL,false,40); }
      if(T>=rCote){ poCote(c,XT2,PO_XP,PO_YT+110,'2 cm',SY_EGAL,false,40); }
      if(T>=r4){ poCote(c,XT2,XT,PO_YT-90,'4 cm',CRAIE.ok,true,58); }
      if(T>=rPlus){ ecrire(c,'2 + 2',PO_XR,200,80*zoom(T,rPlus,.4),CRAIE.blanc); }
      if(T>=r4){ ecrire(c,'= 4 cm',PO_XR,320,84*zoom(T,r4,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : le pli est au milieu des deux trous : l'axe de symétrie */
    poFeuille(c,1); poPli(c,T>=oAxe?SY_AXE:'#868e96',T>=oAxe?7:4); poTrou(c,XT,PO_YT); poTrou(c,XT2,PO_YT);
    if(T>=oPile){ segCraie(c,XT2,PO_YT,XT,PO_YT,1,ME_SEG,6); codageCraie(c,XT2,PO_YT,PO_XP,PO_YT,2,SY_EGAL); codageCraie(c,PO_XP,PO_YT,XT,PO_YT,2,SY_EGAL);
      ecrire(c,'Pile au',PO_XR,170,60,CRAIE.blanc); ecrire(c,'milieu',PO_XR,250,66*zoom(T,oPile,.4),SY_EGAL); }
    if(T>=oAxe){ ecrire(c,'Axe de',PO_XR,400,62,SY_AXE); ecrire(c,'symétrie !',PO_XR,480,62*zoom(T,oAxe,.4),SY_AXE); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-mesurer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je plie une feuille en deux')),
    ...suiteDe(tes,60,62,[a0('et je perce un trou'),a0('à 2 centimètres du pli.')],[a0('Quand je déplie, les deux trous'),a0('seront à 2 centimètres l’un de l’autre !')]),
    ...suiteDe(q,60,62,[a1('Je déplie… et je mesure.')],[a1('Ce n’est pas 2 centimètres !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Un trou est à 2 centimètres du pli.'),qd('Quelle distance sépare'),qd('les deux trous quand on déplie ?')];
  const tq=k=>mq(k)-q;
  const choix=[['2 centimètres',tq(18),tq(20)],['4 centimètres',tq(21),tq(23)],['1 centimètre',tq(24),tq(26)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Chaque'); const rep=[dr('Chaque trou est à 2 centimètres du pli,'),dr('de chaque côté.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('2 plus 2, 4 centimètres.')]),
    ...suiteDe(com,60,62,[a3('Le pli est pile au milieu'),a3('des deux trous.')],[a3('C’est l’axe de symétrie !')]),
    ...suiteDe(f,60,60,[a4('À toi : un trou est percé'),a4('à 5 centimètres du pli.')],[a4('Quelle distance sépare'),a4('les deux trous ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="40" width="200" height="170" fill="#f8f9fa"/><line x1="140" y1="30" x2="140" y2="220" stroke="#868e96" stroke-width="4" stroke-dasharray="12 8"/>`+
    `<circle cx="90" cy="110" r="12" fill="#212529"/><circle cx="190" cy="110" r="12" fill="#212529"/>`+
    `<text x="285" y="140" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'À 2 cm du pli…<br>entre les trous ?'+PARI,mini);
  return { clips,FIN,titre:'Les deux trous',ceinture:0,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<tes){ T<tSeront?g.montre():g.fier(); }
      else if(T<q){ T<tPas?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oAxe?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
