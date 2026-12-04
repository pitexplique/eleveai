/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 08 : LE CARRÉ À MAIN LEVÉE. Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo trace un carré de 4 centimètres : un côté à la règle, le reste à main levée… coins tordus, pas un
   carré (A : l'équerre trace les angles droits, la règle reporte 4 centimètres). Il recommence : un vrai carré.
   Commentaire : le périmètre d'un carré de 4 centimètres de côté.
   ⛔⛔ Le dessin ne contredit jamais la réponse : le tracé à main levée n'est VISIBLEMENT pas un carré.
   ============================================================ */
const CN_X=528;
const CN_S=qdCarre(528,400,300);                /* A(378,550) B(678,550) C(678,250) D(378,250) */
const CN_M=[[678,550],[692,405],[708,268],[545,252],[392,234],[366,390],[378,550]];   /* le tracé à main levée, de B à A */

function cnMainLevee(c,u){ const n=CN_M.length-1, k=Math.min(n,u*n);
  for(let i=0;i<Math.ceil(k);i++){ const [x1,y1]=CN_M[i], [x2,y2]=CN_M[i+1]; segCraie(c,x1,y1,x2,y2,Math.min(1,k-i),QD_FIG,7); } }
function cnCroix(c,x,y,coul=CRAIE.faux){ const s=17; segCraie(c,x-s,y-s,x+s,y+s,1,coul,7); segCraie(c,x-s,y+s,x+s,y-s,1,coul,7); }

FILMS['construire']=function(outils){
  const DUR={'00-accroche':8.45,'01-rater':4.71,'02-question':15.38,'02b-reponse':8.65,'03-ouf':5.64,'04-commentaire':8.61,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-rater':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  qdVerifier(CN_S,[0,1,2,3],[1,1,1,1],'construire carré');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const t4=m0(5), tRegle=m0(11), tMain=m0(16), tVite=m0(20);
  const rCoins=m1(2), rTordus=m1(5), rPas=m1(8);
  const tB=mr(1), rPuis=mr(7);
  const oEq=m3(0), oRegle=m3(1), o4=m3(2), oVrai=m3(5);
  const c4=m4(8), cPer=m4(13), tRep=m4(14);
  const finTitre=m0(2)-.08, finR=rPuis-.08;
  const [ax,ay]=CN_S[0], [bx,by]=CN_S[1], [dx,dy]=CN_S[3];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un carré de 4 cm, son périmètre ? */
      const D=qdCarre(528,410,280); qdFigure(c,D,{noms:'',droits:[0,1,2,3],cotes:[1,1,1,1],op:.3,nom:'construire défi'});
      if(T>=c4) qdLongueur(c,D,0,'4 cm',48,CRAIE.blanc,40);
      if(T>=cPer) ecrire(c,'Périmètre ?',CN_X,110,60*zoom(T,cPer,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<q){ /* un côté à la règle, le reste à main levée */
      if(T>=t4&&T<tVite) ecrire(c,'Carré de 4 cm',CN_X,110,58,CRAIE.blanc);
      if(T>=tRegle){ const u=borne01((T-tRegle)/.8); if(T<tMain) qdRegle(c,bx,by,ax,ay,20,40); segCraie(c,ax,ay,bx,by,u,QD_FIG,7); }
      if(T>=tMain) cnMainLevee(c,borne01((T-tMain)/1.3));
      if(T>=tVite&&T<tes) ecrire(c,'Plus vite !',CN_X,110,58,CRAIE.jaune);
      if(T>=rCoins){ cnCroix(c,CN_M[2][0]-50,CN_M[2][1]+50); cnCroix(c,CN_M[4][0]+50,CN_M[4][1]+50); }
      if(T>=rPas) ecrire(c,'Pas un carré !',CN_X,110,60*zoom(T,rPas,.4),CRAIE.faux);
      else if(T>=rTordus) ecrire(c,'Tout tordus…',CN_X,110,58,CRAIE.faux);
      tab.maj(); return; }
    if(T<ouf){ /* après la réponse : l'équerre au coin A, puis la règle */
      if(T>=finR){ segCraie(c,ax,ay,bx,by,1,QD_FIG,7); segCraie(c,ax,ay,dx,dy,borne01((T-finR)/.8),QD_FIG,7);
        qdEquerre(c,ax,ay,bx-ax,by-ay,dx-ax,dy-ay,160); qdCoins(c,CN_S,[0],32);
        ecrire(c,'L’équerre d’abord',CN_X,110,56*zoom(T,finR,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : équerre, règle, 4 cm partout : un vrai carré */
    qdTrace(c,CN_S,borne01((T-ouf)/1.6));
    if(T>=oEq&&T>=ouf+1.6) qdCoins(c,CN_S,[0,1,2,3],32);
    if(T>=o4){ qdCotes(c,CN_S,[1,1,1,1]); qdLongueur(c,CN_S,0,'4 cm',46,CRAIE.blanc,40); qdLongueur(c,CN_S,1,'4 cm',46,CRAIE.blanc,40); }
    if(T>=oVrai) ecrire(c,'Un vrai carré !',CN_X,110,60*zoom(T,oVrai,.4),CRAIE.ok);
    else if(T>=oRegle) ecrire(c,'Équerre, règle…',CN_X,110,58,CRAIE.blanc);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je trace')),
    ...suiteDe(tes,60,62,[a0('un carré de 4 centimètres !')],[a0('Un côté à la règle…'),a0('puis le reste à main levée,')],[a0('ça ira plus vite.')]),
    ...suiteDe(q,60,62,[a1('Oh… mes coins sont tout tordus.')],[a1('Ce n’est pas un carré !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour tracer les angles droits'),qd('du carré, quel outil'),qd('faut-il prendre ?')];
  const tq=k=>mq(k)-q;
  const choix=[['l’équerre',tq(13),tq(14)],['le compas',tq(15),tq(17)],['rien, à vue d’œil',tq(18),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('L’équerre'); const rep=[dr('L’équerre trace'),dr('les angles droits.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Puis la règle reporte'),dr('4 centimètres sur chaque côté.')]),
    ...suiteDe(com,60,62,[a3('Équerre, règle,'),a3('4 centimètres partout…')],[a3('Un vrai carré !')]),
    ...suiteDe(f,60,60,[a4('À toi : un carré a des côtés'),a4('de 4 centimètres.')],[a4('Quel est son périmètre ?'),a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<polyline points="40,215 190,215 198,140 206,48 120,40 32,34 26,130 40,215" fill="none" stroke="#74c0fc" stroke-width="6"/>`+
    `<text x="268" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Un carré<br>à main levée ?'+PARI,mini);
  return { clips,FIN,titre:'Le carré à main levée',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinQd(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tVite?g.montre():g.fier(); }
      else if(T<q){ T<rTordus?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oVrai?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
