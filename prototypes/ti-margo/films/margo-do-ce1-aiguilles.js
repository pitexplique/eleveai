/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 02 : « L'horloge en carton » (micro ce1_duree_positionner_aiguilles), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-aiguilles-short.json.
   La maîtresse dit : montre-moi 4 h 30. Trois horloges en carton : A 4 h pile, B 4 h 30 (petite entre le 4 et le 5), C aiguilles échangées.
   Bonne réponse B. Commentaire : pour 11 h, où mets-tu la grande aiguille ? Ceinture blanche.
   ============================================================ */

/* La classe : mur jaune pâle, le tableau vert, le bas du mur en bois */
function classeDo2E(c,{tableau=true}={}){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,600,1056,120);
  c.fillStyle='#d4a72c'; c.fillRect(0,600,1056,10);
  if(tableau){ c.fillStyle='#8a5a2b'; c.fillRect(40,50,560,330); c.fillStyle='#1f3b2c'; c.fillRect(56,66,528,298); c.fillStyle='#8a5a2b'; c.fillRect(40,380,560,16); } }
/* Une horloge en carton : carton beige, aiguilles en papier, une attache parisienne au centre */
const cartonDo2E=o=>({coque:'#c8a165',fond:'#f3e5c8',traits:false,...o});
/* La petite horloge des cartes (svg) : aiguilles en « nombres du cadran » */
function svgHorlogeDo2(nh,nm,s=78){ const P=(n,l)=>{ const t=(n%12)/12*2*Math.PI; return [(40+Math.sin(t)*l).toFixed(1),(40-Math.cos(t)*l).toFixed(1)]; };
  const [hx,hy]=P(nh,17), [mx,my]=P(nm,29);
  return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" style="vertical-align:middle"><circle cx="40" cy="40" r="38" fill="#c8a165"/><circle cx="40" cy="40" r="33" fill="#f3e5c8" stroke="#495057" stroke-width="2"/>`+
    [12,3,6,9].map(n=>{ const [x,y]=P(n,25); return `<text x="${x}" y="${(+y+4.5).toFixed(1)}" font-family="Segoe UI" font-weight="800" font-size="12" fill="#212529" text-anchor="middle">${n}</text>`; }).join('')+
    `<line x1="40" y1="40" x2="${mx}" y2="${my}" stroke="#e03131" stroke-width="3.5" stroke-linecap="round"/><line x1="40" y1="40" x2="${hx}" y2="${hy}" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="40" r="4" fill="#343a40"/></svg>`; }

FILMS['aiguilles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.93,'01-question':8.975,'01b-reponse':9.19,'02-commentaire':7.68,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:118px;} #carte .choix svg{width:112px;height:112px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tFab0=m0('fabriqué'), tCarton0=m0('carton'), tMaitre0=m0('maîtresse'), tTrente0=m0('trente');
  const mq=(w,n=1)=>mot('01-question',w,n), tTrenteQ=mq('trente'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tGrR=mr('grande'), tSixR=mr('six'), tPetR=mr('petite'), tQuatreR=mr('quatre'), tCinqR=mr('cinq'), tAR=mr('A'), tPileR=mr('pile');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tOnzeC=mc('onze'), tOuC=mc('où'), tGrC=mc('grande'), tDis=mc('Dis-le');
  const finTitre=tFab0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', FONCE='#212529';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;
  const TROIS=[{nh:4,nm:12},{h:4,m:30},{nh:6,nm:4}];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 11 h, une horloge sans aiguilles */
      classeDo2E(c,{tableau:false});
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,180,70,68*zoom(T,tToiC,.4),ROSE);
      if(T>=tOnzeC) etiquetteME(c,H(11),880,90,80,{z:zoom(T,tOnzeC,.45),coul:ROSE});
      horlogeDO(c,528,380,280,cartonDo2E({nh:0,nm:0,vis:{h:0,m:0},traits:true}));
      if(T>=tOuC) rondNombreE(c,'?',528,380,70,{z:zoom(T,tOuC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* trois horloges en carton, A B C */
      classeDo2E(c,{tableau:false}); const enR=T>=r;
      TROIS.forEach((o,k)=>{ const x=180+k*348, t=[tAQ,tBQ,tCQ][k]; const bon=k===1&&enR&&T>=tB, faux=k===0&&enR&&T>=tAR;
        if(bon||faux){ c.fillStyle=bon?'rgba(255,212,59,.6)':'rgba(255,169,77,.35)'; c.beginPath(); c.arc(x,330,180,0,7); c.fill(); }
        const lu=k===1&&enR?{m:T>=tGrR&&T<tPetR?1:0,h:T>=tPetR?1:0}:{};
        const nb=k===1&&enR?{6:T>=tSixR&&T<tPetR?1:0,4:T>=tQuatreR&&T<tAR?1:0,5:T>=tCinqR&&T<tAR?1:0}:{};
        horlogeDO(c,x,330,150,cartonDo2E({...o,lueur:lu,nb}));
        if(T>=t-.1) ecrire(c,['A','B','C'][k],x,560,84*(T>=t?zoom(T,t,.4):1),FONCE); });
      if(!enR&&T>=tTrenteQ) etiquetteME(c,H(4,30),528,660,64,{z:zoom(T,tTrenteQ,.45),coul:ROSE});
      if(enR&&T>=tB) etiquetteME(c,H(4,30),528,660,64,{coul:ROSE,lueur:1});
      if(enR&&T>=tPileR) etiquetteME(c,`${H(4)} pile`,180,660,56,{z:zoom(T,tPileR,.45),coul:ORANGE});
      tab.maj(); return; }

    /* la classe : au tableau « 4 h 30 », mon horloge en carton */
    classeDo2E(c);
    if(T>=tTrente0) ecrire(c,H(4,30),320,215,130*zoom(T,tTrente0,.4),CRAIE.blanc);
    if(T>=tCarton0-.3) horlogeDO(c,820,330,190,cartonDo2E({nh:12,nm:12,z:zoom(T,tCarton0-.3,.5),nombres:'tous'}));
    if(T>=tMaitre0) rondNombreE(c,'?',820,610,52,{z:zoom(T,tMaitre0,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle horloge montre'),qd('quatre heures trente ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('La grande aiguille'),rd('sur le six,'),rd('et la petite entre'),rd('le quatre et le cinq.'),rd('La A montre'),rd('quatre heures pile !')];

  const miniC=`<svg width="330" height="330" viewBox="0 0 80 80">${svgHorlogeDo2(4.5,6).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;
  poserMiniature(outils,q-.3,'Montre<br>4&nbsp;h&nbsp;30&nbsp;!',miniC);
  return { clips,FIN,titre:'L\'horloge en carton',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[svgHorlogeDo2(4,12),tq('A'),tq('A')],[svgHorlogeDo2(4.5,6),tq('B'),tq('B')],[svgHorlogeDo2(6,4),tq('C'),tq('C')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tB?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
