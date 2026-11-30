/* ============================================================
   Série Cercle 6e — ÉPISODE 02 : L'ARROSEUR. Outils : films/6e-commun.js + 6e-cercle.js.
   L'arroseur mouille tout jusqu'à 3 m ; Ti Margo se met à 3 m pile en pensant rester au sec.
   À 3 m pile, on est SUR le cercle, le bord de la zone arrosée : mouillé (A). Commentaire : jet de 5 m,
   un caillou à 4 m, une fleur à 6 m : lequel est mouillé ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le champ vu de dessus à gauche (600 × 600), le texte à droite */
const EN_X=36, EN_Y=60, EN_L=600, EN_CX=EN_X+EN_L/2, EN_CY=EN_Y+EN_L/2, EN_XR=860;
const EN_EAU='#74c0fc';

function enChamp(c){ c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(EN_X,EN_Y,EN_L,EN_L,20); c.fill();
  c.strokeStyle='#74b816'; c.lineWidth=4; for(let k=1;k<9;k++){ const y=EN_Y+k*EN_L/9; c.beginPath(); c.moveTo(EN_X+14,y); c.lineTo(EN_X+EN_L-14,y); c.stroke(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.roundRect(EN_X,EN_Y,EN_L,EN_L,20); c.stroke(); }
/* L'arroseur vu de dessus : un rond gris, la buse jaune */
function enArroseur(c,a=0){ c.fillStyle='#495057'; c.beginPath(); c.arc(EN_CX,EN_CY,22,0,7); c.fill();
  c.strokeStyle='#ffd43b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(EN_CX-26*Math.cos(a),EN_CY+26*Math.sin(a)); c.lineTo(EN_CX+26*Math.cos(a),EN_CY-26*Math.sin(a)); c.stroke(); }
/* Le jet : des gouttes le long d'un rayon, jusqu'à r */
function enJet(c,r,a){ c.fillStyle=EN_EAU; for(let k=1;k<=9;k++){ const d=r*k/9; c.beginPath(); c.arc(EN_CX+d*Math.cos(a),EN_CY-d*Math.sin(a),5+k*.9,0,7); c.fill(); } }
/* La zone arrosée, balayée de 0 à u (0 → 1 tour) */
function enZone(c,r,u){ if(u<=0) return; c.fillStyle='rgba(116,192,252,.42)'; c.beginPath(); c.moveTo(EN_CX,EN_CY);
  c.arc(EN_CX,EN_CY,r,0,-Math.min(1,u)*Math.PI*2,true); c.closePath(); c.fill(); }
/* Ti Margo vu de dessus, en petit : une tête verte, deux yeux ; mouille = 0 → 1 : des gouttes sur lui */
function enMargo(c,x,y,mouille=0){ c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(x+s*12,y-8,10,0,7); c.fill(); c.fillStyle='#1c1c1c'; c.beginPath(); c.arc(x+s*12,y-6,5,0,7); c.fill(); }
  if(mouille>0){ c.fillStyle=EN_EAU; for(let k=0;k<6;k++){ const a=k*1.05+.3, d=40+8*Math.sin(k*2.1); if(k/6<mouille){ c.beginPath(); c.arc(x+d*Math.cos(a),y-d*Math.sin(a),8,0,7); c.fill(); } } } }
function enObjet(c,x,y,quoi){ if(quoi==='caillou'){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,30,22,.3,0,7); c.fill(); c.stroke(); }
  else { for(let k=0;k<5;k++){ const a=k*2*Math.PI/5; c.fillStyle='#f783ac'; c.beginPath(); c.arc(x+16*Math.cos(a),y+16*Math.sin(a),13,0,7); c.fill(); }
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); } }

FILMS['ensemble']=function(outils){
  const DUR={'00-accroche':8.26,'01-attendre':2.73,'02-question':20.18,'02b-reponse':9.16,'03-ouf':5.16,'04-commentaire':11.63,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-attendre':.9,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,att,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCercle();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#carte .choix{font-size:48px!important;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-attendre',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const t3=m0(4), tJe=m0(6), tMoi3=m0(10), tSec=m0(16);
  const tTourne=m1(2), tArrive=m1(4);
  const tA=mr(1), rOn=mr(6), rCercle=mr(10), rBord=mr(12), rJet=mr(17);
  const oMouille=m3(1), o4=m3(9);
  const c5=m4(5), cCaillou=m4(8), c4=m4(11), cFleur=m4(14), c6=m4(16), cLequel=m4(18), tRep=m4(21);
  const finTitre=tJe-.08, finR=rOn-.08;
  const S=90, R=3*S, AM=.55;   /* 1 m = 90 px ; Ti Margo à 3 m, dans la direction AM */
  const xM=EN_CX+R*Math.cos(AM), yM=EN_CY-R*Math.sin(AM);
  /* le jet tourne : un tour pendant « Le jet tourne… il arrive… », il touche Ti Margo à la fin */
  const tour0=tTourne, tour1=tArrive+.9, angJet=T=>AM+2*Math.PI*Math.max(0,Math.min(1,(T-tour0)/(tour1-tour0)))-2*Math.PI;

  function cote(c,x1,y1,x2,y2,txt,coul,z=1){ segCraie(c,x1,y1,x2,y2,1,coul,6); ecrire(c,txt,(x1+x2)/2-26,(y1+y2)/2-30,46*z,coul); }

  function dessiner(T){ const c=tab.c; tab.effacer(); enChamp(c);
    if(T>=com){ /* le défi : jet de 5 m (1 m = 56 px), un caillou à 4 m, une fleur à 6 m */
      const s=56, r5=5*s; enArroseur(c,.3);
      if(T>=c5){ enZone(c,r5,(T-c5)/.8); arcCraie(c,EN_CX,EN_CY,r5,(T-c5)/.8,CE_BORD,8); ecrire(c,'Jet : 5 m',EN_XR,120,76,EN_EAU); }
      const xc=EN_CX-4*s*.8, yc=EN_CY+4*s*.6, xf=EN_CX+6*s*.72, yf=EN_CY-6*s*.69;
      if(T>=cCaillou) enObjet(c,xc,yc,'caillou');
      if(T>=c4){ segCraie(c,EN_CX,EN_CY,xc,yc,1,'#fff',4); ecrire(c,'Caillou :',EN_XR,230,62,CRAIE.blanc); ecrire(c,'4 m',EN_XR,300,70,CRAIE.blanc); }
      if(T>=cFleur) enObjet(c,xf,yf,'fleur');
      if(T>=c6){ segCraie(c,EN_CX,EN_CY,xf,yf,1,'#fff',4); ecrire(c,'Fleur :',EN_XR,385,62,CRAIE.blanc); ecrire(c,'6 m',EN_XR,455,70,CRAIE.blanc); }
      if(T>=cLequel){ const z=zoom(T,cLequel,.4); ecrire(c,'Lequel ?',EN_XR,570,76*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* l'accroche, puis le jet qui tourne */
      const a=T>=tour0?angJet(T):AM+.9; enArroseur(c,a);
      if(T>=tour0) enZone(c,R,(T-tour0)/(tour1-tour0));
      enJet(c,R,a);
      if(T>=tMoi3){ enMargo(c,xM,yM,T>=tour1?1:0); segCraie(c,EN_CX,EN_CY,xM,yM,1,'rgba(255,255,255,.7)',4); }
      ecrire(c,'Jet : 3 m',EN_XR,120,76,EN_EAU);
      if(T>=tMoi3) ecrire(c,'Moi : 3 m',EN_XR,240,76*zoom(T,tMoi3,.4),'#8ce99a');
      if(T>=tSec) ecrire(c,'Au sec ?',EN_XR,380,84*zoom(T,tSec,.4),CRAIE.jaune);
      if(T>=tour1) ecrire(c,'Splash !',EN_XR,530,88*zoom(T,tour1,.5),EN_EAU);
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 3 m pile, c'est SUR le cercle, le bord de la zone arrosée */
      enZone(c,R,1); enArroseur(c,AM); arcCraie(c,EN_CX,EN_CY,R,T>=rCercle?(T-rCercle)/.7:0,CE_BORD,12);
      enMargo(c,xM,yM,1); segCraie(c,EN_CX,EN_CY,xM,yM,1,'#fff',4);
      ecrire(c,'3 m pile :',EN_XR,120,76,'#8ce99a');
      if(T>=rCercle) ecrire(c,'sur le',EN_XR,225,72*zoom(T,rCercle,.4),CE_BORD); ecrire(c,'cercle',EN_XR,300,72*zoom(T,rCercle,.4),CE_BORD);
      if(T>=rBord) ecrire(c,'le bord',EN_XR,400,72*zoom(T,rBord,.4),CE_BORD);
      if(T>=rJet){ enJet(c,R,AM); ecrire(c,'Mouillé !',EN_XR,530,80*zoom(T,rJet,.4),EN_EAU); }
      tab.maj(); return; }
    /* ouf : tout mouillé ; la prochaine fois, à 4 m (dehors) */
    enZone(c,R,1); arcCraie(c,EN_CX,EN_CY,R,1,CE_BORD,10); enArroseur(c,AM);
    if(T<o4){ enMargo(c,xM,yM,1); ecrire(c,'Tout',EN_XR,200,80,EN_EAU); ecrire(c,'mouillé…',EN_XR,290,80,EN_EAU); }
    else { const k=Math.min(1,(T-o4)/.5), d=R+S*k; enMargo(c,EN_CX+d*Math.cos(AM),EN_CY-d*Math.sin(AM),0);
      ecrire(c,'4 m :',EN_XR,200,80,'#8ce99a'); ecrire(c,'au sec !',EN_XR,300,80*zoom(T,o4,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-attendre'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  qd('Question !');
  const phraseQ=[qd('Ti Margo est à 3 mètres'),qd('exactement de l’arroseur,'),qd('qui arrose jusqu’à 3 mètres.'),qd('Est-il mouillé ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('À 3 mètres pile,')];
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('L’arroseur mouille tout'),a0('jusqu’à 3 mètres.')),
    ...suiteDe(att,60,62,[a0('Je me mets à 3 mètres pile.')],[a0('Je reste au sec, non ?')]),
    ...suiteDe(q,60,62,[a1('Le jet tourne…'),a1('il arrive…')]),
    ...suiteDe(ouf,60,62,[dr('on est sur le cercle,'),dr('le bord de la zone arrosée.')],[dr('Le jet arrive jusque-là !')]),
    ...suiteDe(com,60,62,[a3('Tout mouillé…')],[a3('La prochaine fois,'),a3('je me mets à 4 mètres !')]),
    ...suiteDe(f,60,60,[a4('À toi : l’arroseur'),a4('porte à 5 mètres.')],[a4('Un caillou est à 4 mètres,'),a4('une fleur à 6 mètres.')],
      [a4('Lequel est mouillé ?')],[a4('Réponds en commentaire !')])
  ];
  const tq=k=>mq(k)-q;
  const choix=[['oui, il est sur le cercle',tq(17),tq(18)],['non, il est dehors',tq(24),tq(25)],['non, il faut être au centre',tq(29),tq(30)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="30" width="190" height="190" rx="10" fill="#5c940d"/><circle cx="125" cy="125" r="70" fill="rgba(116,192,252,.45)"/>`+
    `<circle cx="125" cy="125" r="9" fill="#495057"/><circle cx="183" cy="86" r="14" fill="#40c057" stroke="#2b8a3e" stroke-width="3"/>`+
    `<text x="272" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'À 3 m pile :<br>mouillé ou pas ?'+PARI,mini);
  return { clips,FIN,titre:'L’arroseur',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,att,q,r,finR,ouf,com,f],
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
      else if(T<att){ T<tSec?g.fier():g.reflechit(); }
      else if(T<q){ T<tour1?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<o4?g.oups():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
