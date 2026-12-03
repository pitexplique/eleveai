/* ============================================================
   Série Cercle circonscrit 6e — ÉPISODE 02 : LE COMPAS À VUE D'ŒIL. Outils : films/6e-commun.js + 6e-circonscrit.js.
   Ti Margo pique le compas au milieu de [AB], « à vue d'œil » : le cercle passe par A et par B, et rate C (bien loin).
   Question : où piquer ? (A : au point commun des médiatrices.) Deux médiatrices, le croisement, le compas écarté
   jusqu'à A : le cercle passe par A, B et C. Commentaire : rayon 5 cm, combien mesure le diamètre ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La figure à gauche, le texte à droite (x ≈ 850) */
const CO_P=[[130,470],[520,470],[400,110]], CO_XR=850;
const CO_M=[(CO_P[0][0]+CO_P[1][0])/2,CO_P[0][1]], CO_RM=(CO_P[1][0]-CO_P[0][0])/2;
const CO_O=ciCentre(...CO_P), CO_R=Math.hypot(CO_P[0][0]-CO_O[0],CO_P[0][1]-CO_O[1]);
const coAng=([px,py],[cx,cy])=>Math.atan2(-(py-cy),px-cx);   /* l'angle écran (anti-horaire) de p vu depuis c */

function coTriangle(c,lw=7){ c.strokeStyle=CI_SEG; c.lineWidth=lw; c.lineJoin='round'; c.beginPath(); c.moveTo(...CO_P[0]); c.lineTo(...CO_P[1]); c.lineTo(...CO_P[2]); c.closePath(); c.stroke();
  croixCraie(c,...CO_P[0],'A',CRAIE.blanc,-40,30); croixCraie(c,...CO_P[1],'B',CRAIE.blanc,40,30); croixCraie(c,...CO_P[2],'C',CRAIE.blanc,44,-10); }

FILMS['construire']=function(outils){
  const DUR={'00-accroche':8.82,'01-tracer':5.11,'02-question':16.25,'02b-reponse':9.61,'03-ouf':8.33,'04-commentaire':10.16,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-tracer':.8,'02-question':3.3,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tra,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tracer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tPique=m0(14), tVue=m0(24);
  const tTourne=m1(1), tParA=m1(5), tParB=m1(8), tRate=m1(11);
  const tB=mr(1), rCentre=mr(14), rCirc=mr(19);
  const oDeux=m3(0), oPique=m3(3), oEcarte=m3(6), oCercle=m3(9), oA=m3(13), oB=m3(14), oC=m3(16), oParfait=m3(17);
  const c5=m4(8), cCombien=m4(10), tRep=m4(14);
  const finTitre=m0(13)-.08, finR=rCentre-.08;
  const aA=coAng(CO_P[0],CO_M), aO=coAng(CO_P[0],CO_O);
  const med1=(c,u)=>ciMed(c,CO_P[0],CO_P[1],u,CI_MED,CO_O,100,90),
        med2=(c,u)=>ciMed(c,CO_P[1],CO_P[2],u,CI_MED2,CO_O,90,110);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : le rayon 5 cm, le diamètre ? */
      cercleCraie(c,...CO_O,CO_R,1,CI_CERC,8); croixCraie(c,...CO_O,'',CRAIE.blanc); ecrire(c,'O',CO_O[0]+40,CO_O[1]-30,50,CRAIE.blanc);
      const hx=CO_O[0]+CO_R*Math.cos(2.4), hy=CO_O[1]-CO_R*Math.sin(2.4);
      if(T>=c5){ segCraie(c,...CO_O,hx,hy,1,CI_MIL,8); etiqCraie(c,'5 cm',(CO_O[0]+hx)/2-10,(CO_O[1]+hy)/2-46,46,CI_MIL); ecrire(c,'Rayon :',CO_XR,140,58,CI_MIL); ecrire(c,'5 cm',CO_XR,215,72*zoom(T,c5,.4),CI_MIL); }
      if(T>=cCombien){ const x1=CO_O[0]-CO_R*Math.cos(-.35), y1=CO_O[1]+CO_R*Math.sin(-.35), x2=CO_O[0]+CO_R*Math.cos(-.35), y2=CO_O[1]-CO_R*Math.sin(-.35);
        c.setLineDash([16,12]); segCraie(c,x1,y1,x2,y2,1,'#da77f2',7); c.setLineDash([]); etiqCraie(c,'?',(x1+x2)/2+70,(y1+y2)/2+50,60,CRAIE.jaune);
        ecrire(c,'Diamètre :',CO_XR,350,58,'#da77f2'); ecrire(c,'?',CO_XR,450,130*zoom(T,cCombien,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* l'erreur : le compas au milieu de [AB], à vue d'œil ; le cercle rate C */
      coTriangle(c);
      if(T>=tPique){ croixCraie(c,...CO_M,'',CRAIE.faux); ecrire(c,'Au milieu',CO_XR,120,56,CRAIE.faux); ecrire(c,'de [AB]',CO_XR,185,56,CRAIE.faux); }
      if(T>=tVue) ecrire(c,'à vue d’œil',CO_XR,260,52,CRAIE.faux);
      const u=borne01((T-tTourne)/1.4);
      if(T>=tTourne){ arcCraie(c,...CO_M,CO_RM,aA,aA-2*Math.PI,u,CI_CERC,8); }
      if(T>=tPique&&T<tTourne+1.6){ const a=T<tTourne?aA:aA-2*Math.PI*u; compasCraie(c,...CO_M,CO_RM,a,110); }
      if(T>=tParA){ coche(c,CO_P[0][0]-60,CO_P[0][1]+90,.4); ecrire(c,'A ✓',CO_XR,360,56,CRAIE.ok); }
      if(T>=tParB){ coche(c,CO_P[1][0]-10,CO_P[1][1]+90,.4); ecrire(c,'B ✓',CO_XR,430,56,CRAIE.ok); }
      if(T>=tRate){ cercle(c,...CO_P[2],44,CRAIE.faux,(T-tRate)/.4); ecrire(c,'C raté !',CO_XR,530,66*zoom(T,tRate,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : le centre = le point commun des médiatrices */
      coTriangle(c); med1(c,1); med2(c,1); croixCraie(c,...CO_O,'',CRAIE.blanc); ecrire(c,'O',CO_O[0]+40,CO_O[1]-30,50,CRAIE.blanc);
      ecrire(c,'Le centre',CO_XR,150,62,CRAIE.blanc);
      if(T>=rCirc-.3){ ecrire(c,'du cercle',CO_XR,230,58,CI_CERC); ecrire(c,'circonscrit',CO_XR,300,58*zoom(T,rCirc-.3,.4),CI_CERC); }
      tab.maj(); return; }
    /* ouf : deux médiatrices, piquer au croisement, écarter jusqu'à A, tracer */
    coTriangle(c);
    med1(c,(T-oDeux-.1)/.6); med2(c,(T-oDeux-.6)/.6);
    if(T>=oDeux) ecrire(c,'2 médiatrices',CO_XR,110,54,CI_MED);
    if(T>=oPique){ croixCraie(c,...CO_O,'',CRAIE.blanc); ecrire(c,'O',CO_O[0]+40,CO_O[1]-30,50,CRAIE.blanc); ecrire(c,'Piquer en O',CO_XR,190,54,CRAIE.blanc); }
    if(T>=oPique&&T<oCercle){ const e=CO_R*lisse(borne01((T-oEcarte)/.8)); compasCraie(c,...CO_O,Math.max(e,6),aO,110); }
    if(T>=oEcarte) ecrire(c,'Écarter jusqu’à A',CO_XR,270,50,CI_MIL);
    if(T>=oCercle) cercleCraie(c,...CO_O,CO_R,(T-oCercle)/1.0,CI_CERC,8,aO);
    if(T>=oA) coche(c,CO_P[0][0]-60,CO_P[0][1]+90,.4);
    if(T>=oB) coche(c,CO_P[1][0]-10,CO_P[1][1]+90,.4);
    if(T>=oC) coche(c,CO_P[2][0]+40,CO_P[2][1]+40,.4);
    if(T>=oParfait) ecrire(c,'Parfait !',CO_XR,430,72*zoom(T,oParfait,.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tracer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je trace un cercle qui passe'),a0('par les trois coins de mon triangle !')),
    ...suiteDe(tra,60,62,[a0('Je pique le compas au milieu'),PH(m0,'du côté [AB], à vue d’œil.',[19,20,21,23,24,25])]),
    ...suiteDe(q,60,62,[a1('Je tourne…')],[a1('Il passe par A et par B,'),a1('mais il rate C !')])];
  qd('Question !');
  const phraseQ=[qd('Où faut-il piquer le compas pour'),qd('passer par les trois sommets ?')];
  const tq=k=>mq(k)-q;
  const choix=[['au point commun<br>des médiatrices',tq(12),tq(17)],['au hasard<br>dans le triangle',tq(18),tq(23)],['sur un sommet',tq(24),tq(27)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Le point commun des médiatrices'),dr('est à égale distance'),dr('des trois sommets.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('C’est le centre du'),dr('cercle circonscrit.')]),
    ...suiteDe(com,60,62,[a3('Deux médiatrices,'),a3('je pique au croisement,')],[a3('j’écarte jusqu’à A…')],[a3('Le cercle passe par A, B et C.'),a3('Parfait !')]),
    ...suiteDe(f,60,58,[a4('À toi : le rayon du cercle'),a4('circonscrit mesure 5 centimètres.')],[a4('Combien mesure son diamètre ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<polygon points="40,190 200,190 160,50" fill="none" stroke="#ffd43b" stroke-width="6"/>`+
    `<circle cx="120" cy="190" r="80" fill="none" stroke="#ff922b" stroke-width="6" stroke-dasharray="14 10"/>`+
    `<text x="272" y="165" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Où piquer<br>le compas ?'+PARI,mini);
  return { clips,FIN,titre:'Le compas à vue d’œil',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tra,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tra) g.fier();
      else if(T<q){ T<tRate?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oParfait?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
