/* ============================================================
   Série Cercle 6e — ÉPISODE 01 : LA PIZZA GÉANTE. Outils : films/6e-commun.js + 6e-cercle.js.
   Ti Margo veut une pizza de 30 cm de diamètre… et écarte son compas de 30 cm : le cercle déborde de la feuille.
   Le compas s'écarte du RAYON, la moitié du diamètre : 30 ÷ 2 = 15 cm (A). Commentaire : rayon 7 cm, quel diamètre ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La feuille (une affiche de 40 cm × 40 cm, 1 cm = 12 px) à gauche, le texte à droite */
const VO_X=36, VO_Y=70, VO_S=14, VO_L=40*14, VO_CX=VO_X+VO_L/2, VO_CY=VO_Y+VO_L/2, VO_XR=860;
const VO_PAPIER='#fff9db', VO_TRAIT='#e8590c', VO_RAYON='#2f9e44', VO_POINTE='#1971c2';

/* La feuille, posée sur l'ardoise */
function voFeuille(c){ c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(VO_X+10,VO_Y+12,VO_L,VO_L);
  c.fillStyle=VO_PAPIER; c.fillRect(VO_X,VO_Y,VO_L,VO_L); c.strokeStyle='#ced4da'; c.lineWidth=3; c.strokeRect(VO_X,VO_Y,VO_L,VO_L); }
/* Un cercle tracé de u = 0 à 1 : orange sur la feuille, rouge dehors (il déborde) */
function voCercle(c,r,u,lw=9){ if(u<=0) return;
  c.save(); c.beginPath(); c.rect(VO_X,VO_Y,VO_L,VO_L); c.clip(); arcCraie(c,VO_CX,VO_CY,r,u,VO_TRAIT,lw); c.restore();
  c.save(); c.beginPath(); c.rect(0,0,1056,720); c.rect(VO_X,VO_Y,VO_L,VO_L); c.clip('evenodd'); arcCraie(c,VO_CX,VO_CY,r,u,CRAIE.faux,lw); c.restore(); }
/* La pizza : la croûte, la sauce, le fromage, le chorizo (z = 0 → 1 : elle grossit) */
function voPizza(c,r,z=1){ if(z<=0) return; const k=Math.min(1.12,z);
  c.save(); c.translate(VO_CX,VO_CY); c.scale(k,k);
  c.fillStyle='#d9480f'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,0,r*.86,0,7); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(0,0,r*.79,0,7); c.fill();
  for(let i=0;i<9;i++){ const a=i*2*Math.PI/9+.3, d=r*(i%3?.55:.3); c.fillStyle='#c92a2a'; c.beginPath(); c.arc(d*Math.cos(a),d*Math.sin(a),r*.1,0,7); c.fill(); }
  for(let i=0;i<5;i++){ const a=i*2*Math.PI/5+.9; c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(r*.42*Math.cos(a),r*.42*Math.sin(a),r*.08,r*.045,a,0,7); c.fill(); }
  c.restore(); }

FILMS['vocabulaire']=function(outils){
  const DUR={'00-accroche':8.14,'01-tracer':4.66,'02-question':17.65,'02b-reponse':9.06,'03-ouf':5.99,'04-commentaire':9.04,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tracer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tra,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCercle();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tracer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  /* une phrase écrite dont chaque mot prend la marque donnée (pour « ÷ », que voixDe ne connaît pas) */
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tDiam=m0(9), tEcarte=m0(10), tCompas=m0(12), t30=m0(14);
  const tTourne=m1(1), tOh=m1(2), tDeborde=m1(6);
  const tA=mr(1), r30=mr(11), rDiv=mr(12), r2=mr(14), r15=mr(15), r15c=mr(16);
  const oPizza=m3(3), oTient=m3(7);
  const cCercle=m4(3), c7=m4(8), cDiam=m4(13), tRep=m4(14);
  const finTitre=tEcarte-.08, finR=r30-.08;

  /* la colonne de droite : « Diamètre : 30 cm » (déjà dit) */
  function colDiam(c){ ecrire(c,'Diamètre :',VO_XR,130,64,CRAIE.gris); ecrire(c,'30 cm',VO_XR,225,96,CE_DIAM); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un cercle de rayon 7 cm (1 cm = 20 px) */
      const R=196; voFeuille(c);
      if(T>=cCercle){ arcCraie(c,VO_CX,VO_CY,R,(T-cCercle)/.6,VO_TRAIT,12); centreCraie(c,VO_CX,VO_CY,'O','#f08c00'); }
      if(T>=c7){ segCraie(c,VO_CX,VO_CY,VO_CX+R,VO_CY,(T-c7)/.4,VO_RAYON,11); ecrire(c,'7 cm',VO_CX+R/2,VO_CY-44,62*zoom(T,c7,.4),VO_RAYON); }
      if(T>=c7){ ecrire(c,'Rayon :',VO_XR,130,64,CE_RAYON); ecrire(c,'7 cm',VO_XR,220,90,CE_RAYON); }
      if(T>=cDiam){ const z=zoom(T,cDiam,.4); ecrire(c,'Diamètre :',VO_XR,350,64*z,CRAIE.jaune); ecrire(c,'?',VO_XR,480,160*z,CRAIE.jaune); }
      tab.maj(); return; }
    voFeuille(c);
    if(T<tra){ /* la feuille, le diamètre voulu, puis le compas qui s'ouvre de 30 cm */
      colDiam(c);
      if(T>=tCompas){ const e=420*Math.min(1,Math.max(.15,(T-tCompas)/(t30+.3-tCompas)));
        centreCraie(c,VO_CX,VO_CY,'','#f08c00'); compasCraie(c,VO_CX,VO_CY,e,0,190); }
      if(T>=t30){ ecrire(c,'Compas :',VO_XR,360,64,CRAIE.gris); ecrire(c,'30 cm',VO_XR,455,96*zoom(T,t30,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<q){ /* « Je tourne… » : le cercle de rayon 30 cm déborde de la feuille */
      const u=Math.max(0,Math.min(1,(T-tTourne)/(tDeborde-tTourne)));
      voCercle(c,420,u,13); centreCraie(c,VO_CX,VO_CY,'','#f08c00'); compasCraie(c,VO_CX,VO_CY,420,u*2*Math.PI,190);
      /* la colonne de droite reste lisible : un pan d'ardoise par-dessus le cercle qui déborde */
      c.fillStyle=tab.fond; c.beginPath(); c.roundRect(656,40,388,640,24); c.fill();
      colDiam(c); ecrire(c,'Compas :',VO_XR,360,64,CRAIE.gris); ecrire(c,'30 cm',VO_XR,455,96,CRAIE.faux);
      if(T>=tDeborde) ecrire(c,'Ça déborde !',VO_XR-10,585,58*zoom(T,tDeborde,.5),CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 30 ÷ 2 = 15 cm, puis le compas écarté de 15 cm trace le bon cercle */
      ceProg(c,[[r30,'30'],[rDiv,'30 ÷'],[r2,'30 ÷ 2'],[r15,'30 ÷ 2 = 15'],[r15c,'30 ÷ 2 = 15 cm']],T,VO_XR-20,170,58,CRAIE.ok);
      if(T>=r15c+.3) ecrire(c,'le rayon !',VO_XR,280,72,CE_RAYON);
      const u=Math.max(0,Math.min(1,(T-r15c)/(ouf-.2-r15c)));
      centreCraie(c,VO_CX,VO_CY,'','#f08c00');
      if(T>=r15){ segCraie(c,VO_CX,VO_CY,VO_CX+210,VO_CY,1,VO_RAYON,11); ecrire(c,'15 cm',VO_CX+105,VO_CY+50,62,VO_RAYON); } /* sous le rayon : au-dessus, les branches du compas le barraient */
      voCercle(c,210,u,13); if(T>=r15c&&T<ouf-.15) compasCraie(c,VO_CX,VO_CY,210,u*2*Math.PI,180);
      tab.maj(); return; }
    /* ouf : la pizza parfaite tient sur la feuille */
    voFeuille(c); voPizza(c,210,zoom(T,oPizza,.3)); if(T<oPizza) voCercle(c,210,1,13);
    ecrire(c,'Rayon :',VO_XR,110,60,CE_RAYON); ecrire(c,'15 cm',VO_XR,195,84,CE_RAYON);
    if(T>=oTient){ coche(c,VO_XR-70,360,.6); ecrire(c,'Elle tient !',VO_XR,520,70*zoom(T,oTient,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tracer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je dessine une pizza géante'),a0('de 30 centimètres de diamètre.')),
    ...suiteDe(tra,60,62,[a0('J’écarte mon compas'),a0('de 30 centimètres !')]),
    ...suiteDe(q,60,62,[a1('Je tourne…')],[a1('Oh là là, elle déborde'),a1('de la feuille !')]),
    ...suiteDe(ouf,60,62,[PH(mr,'30 ÷ 2 = 15 centimètres.',[11,12,14,14,15,16])]),
    ...suiteDe(com,60,62,[a3('15 centimètres…')],[a3('Une pizza parfaite,'),a3('et elle tient sur la feuille !')]),
    ...suiteDe(f,60,60,[a4('À toi : un cercle a'),a4('un rayon de 7 centimètres.')],[a4('Combien mesure son diamètre ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour un cercle de 30 centimètres'),qd('de diamètre, de combien'),qd('écarter le compas ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Le'); const rep=[dr('Le compas s’écarte du rayon,'),dr('la moitié du diamètre.')];
  const tq=k=>mq(k)-q;
  const choix=[['15 cm',tq(14),tq(15)],['30 cm',tq(17),tq(18)],['60 cm',tq(20),tq(21)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="40" width="170" height="170" fill="${VO_PAPIER}"/><circle cx="125" cy="125" r="62" fill="none" stroke="${VO_TRAIT}" stroke-width="7"/>`+
    `<line x1="125" y1="125" x2="187" y2="125" stroke="${VO_RAYON}" stroke-width="6"/><circle cx="125" cy="125" r="6" fill="#f08c00"/>`+
    `<text x="268" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Cercle de 30 cm :<br>compas à combien ?'+PARI,mini);
  return { clips,FIN,titre:'La pizza géante',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tra,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCercle(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tra) g.fier();
      else if(T<q){ T<tOh?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oTient?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
