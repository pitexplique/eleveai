/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 04 : LE TAPIS SANS CODAGE. Outils : films/6e-commun.js + 6e-quadri.js.
   Un tapis qui a l'air d'un carré parfait : Ti Margo écrit « carré » sur l'étiquette. Hum… aucun codage : pas de petit
   carré dans les coins, pas de petits traits sur les côtés. Question : A, quadrilatère (à coup sûr, sans codage).
   Ouf : il corrige l'étiquette et sort l'équerre. Commentaire : 4 côtés égaux codés, aucun angle droit : son nom ?
   ⛔⛔ Le tapis n'a AUCUN codage (ni petit carré ni petit trait) tant que l'équerre n'est pas sortie.
   Rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
const DE_X=780;                                   /* l'étiquette et le texte à DROITE, le tapis à gauche */
const DE_P=qdCarre(290,330,290);                  /* le tapis : A bas-gauche, B, C, D */
const DE_ROUGE='#e8590c', DE_OR='#ffd43b';

/* Le tapis : franges à gauche et à droite, bordure, losange central ; AUCUN codage */
/* FIGURE (05/12) : jamais de bandeau de sous-titre VIDE. Une légende de suiteDe paraît 0,08 s avant son premier mot :
   elle commence maintenant AU premier mot, et la légende d'avant reste affichée jusque-là (outil commun non modifié). */
function qdSansVide(gs){ const t0=g=>{ const p=g.phrases[0]; return (p&&p[3]&&p[3][0]!=null)?p[3][0]:p?p[0]:g.de; };
  for(const g of gs){ const t=t0(g); if(t>g.de){ for(const h of gs) if(h!==g&&Math.abs(h.a-g.de)<1e-6) h.a=t; g.de=t; } } return gs; }
function deTapis(c,T,u=1){ if(u<=0) return; const [A,B,C,D]=DE_P; c.globalAlpha=u;
  c.strokeStyle='#f1f3f5'; c.lineWidth=3; for(let y=A[1]-10;y>=D[1]+10;y-=18){ const o=Math.sin(T*2+y)*3;
    c.beginPath(); c.moveTo(A[0],y); c.lineTo(A[0]-26,y+o); c.stroke(); c.beginPath(); c.moveTo(B[0],y); c.lineTo(B[0]+26,y+o); c.stroke(); }
  polyCraie(c,DE_P,DE_ROUGE,.35,7); polyCraie(c,qdCarre(290,330,230),DE_OR,.0,4);
  polyCraie(c,qdLosange(290,330,80,80),DE_OR,.35,4); c.globalAlpha=1; }
/* L'étiquette du marchand : une ficelle vers le coin C, le nom écrit (barré si barre) */
function deEtiquette(c,s,{z=1,coul='#212529',barre=0,s2=''}={}){ const x=DE_X, y=250, w=420, h=92;
  c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.moveTo(DE_P[2][0],DE_P[2][1]); c.quadraticCurveTo(560,150,x-w/2,y); c.stroke();
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.strokeStyle='#a16207'; c.lineWidth=4; c.stroke();
  if(s){ c.font=`800 ${56*z}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y+2);
    if(barre>0){ const W=c.measureText(s).width; segCraie(c,x-W/2-8,y+12,x-W/2-8+(W+16)*barre,y-8,1,'#e03131',7); } }
  if(s2){ c.font=`800 46px "Segoe UI"`; c.fillStyle='#1c7ed6'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s2,x,y+92); } }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':5.9,'01-regarder':6.915,'02-question':16.315,'02b-reponse':7.12,'03-ouf':6.79,'04-commentaire':9.155,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-regarder':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  qdVerifier(DE_P,[0,1,2,3],[1,1,1,1],'defi tapis (vrai carré, codage non montré)');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-regarder',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tParfait=m0(6), tEcris=m0(8);
  const hAucun=m1(1), hCoins=m1(5), hTraits=m1(12);
  const tB=mr(1), rSans=mr(2), rSeul=mr(10), r4=mr(15);
  const oCorr=m3(1), oQuad=m3(3), oEq=m3(7);
  const cFig=m4(3), cCodes=m4(8), cAucun=m4(10), cNom=m4(13), tRep=m4(17);
  const finTitre=m0(4)-.08, finR=rSeul-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 4 côtés égaux codés, aucun angle droit (un losange, sans son nom) */
      const L=qdLosange(528,420,240,140); qdFigure(c,L,{noms:'',cotes:T>=cCodes?[1,1,1,1]:[0,0,0,0],op:.3,nom:'defi défi'});
      if(T>=cFig) ecrire(c,'4 côtés égaux codés,',528,95,54*zoom(T,cFig,.4),CRAIE.blanc);
      if(T>=cAucun) ecrire(c,'aucun angle droit :',528,160,54*zoom(T,cAucun,.4),CRAIE.blanc);
      /* FIGURE (05/12) : « Son nom ? » plus petit (46), il ne couvre plus les côtés du losange */
      etiqCraie(c,T>=cNom?'Son nom ?':'?',528,420,T>=cNom?46:90,CRAIE.jaune);
      tab.maj(); return; }
    deTapis(c,T,borne01((T-finTitre)/.6));
    if(T<reg){ /* il écrit « carré » sur l'étiquette */
      if(T>=tEcris) deEtiquette(c,'carré',{z:zoom(T,tEcris,.4)});
      else if(T>=tParfait){ ecrire(c,'Un carré',DE_X,250,60*zoom(T,tParfait,.4),CRAIE.jaune); ecrire(c,'parfait ?',DE_X,325,60,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<oCorr) deEtiquette(c,'carré');
    if(T<q){ /* aucun codage : on cherche les petits carrés, les petits traits… rien */
      if(T>=hCoins) DE_P.forEach(([x,y])=>cercle(c,x+(290-x)*.1,y+(330-y)*.1,40,CRAIE.faux,borne01((T-hCoins)/.3)));
      if(T>=hTraits) DE_P.forEach(([x,y],i)=>{ const [x2,y2]=DE_P[(i+1)%4]; cercle(c,(x+x2)/2,(y+y2)/2,34,CRAIE.faux,borne01((T-hTraits)/.3)); });
      if(T>=hAucun){ ecrire(c,'Aucun',DE_X,430,60*zoom(T,hAucun,.4),CRAIE.faux); ecrire(c,'codage !',DE_X,500,60,CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : sans codage, on sait seulement qu'il a 4 côtés */
      if(T>=finR){ const ts=[rSeul,rSeul+.5,rSeul+1,r4];
        DE_P.forEach(([x,y],i)=>{ if(T<ts[i]) return; const [x2,y2]=DE_P[(i+1)%4]; segCraie(c,x,y,x2,y2,borne01((T-ts[i])/.35),CRAIE.ok,11); });
        ecrire(c,'Seulement',DE_X,430,56*zoom(T,finR,.4),CRAIE.ok); if(T>=r4) ecrire(c,'4 côtés',DE_X,500,60*zoom(T,r4,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : il corrige l'étiquette, puis sort l'équerre sur le coin A */
    if(T<oQuad) deEtiquette(c,'carré',{barre:borne01((T-oCorr)/.5)});
    else deEtiquette(c,'quadrilatère',{z:zoom(T,oQuad,.4)*.95,coul:'#2b8a3e'});
    if(T>=oEq){ const u=borne01((T-oEq)/.8), [ax,ay]=DE_P[0]; qdEquerre(c,ax,ay+90*(1-u),1,0,0,-1,150);   /* FIGURE (05/12) : elle monte tout droit sur le coin A (elle glissait sur les franges) */
      ecrire(c,'Je vérifie',DE_X,430,56*zoom(T,oEq,.4),CRAIE.blanc); ecrire(c,'les coins !',DE_X,500,56,CRAIE.blanc); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-regarder'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Ce tapis a l’air')),
    ...suiteDe(reg,60,62,[a0('d’un carré parfait !')],[a0('J’écris carré sur son étiquette.')]),
    ...suiteDe(q,60,62,[a1('Hum… Aucun codage :')],[a1('pas de petit carré dans les coins,')],[a1('pas de petits traits sur les côtés.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Aucun codage sur la figure.'),qd('Quel nom peut-on écrire,'),qd('à coup sûr ?')];
  const tq=k=>mq(k)-q;
  const choix=[['quadrilatère',tq(13),tq(14)],['carré',tq(15),tq(16)],['rectangle',tq(17),tq(18)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Sans'); const rep=[dr('Sans codage,'),dr('on ne devine pas à l’œil :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('on sait seulement qu’il a 4 côtés.')]),
    ...suiteDe(com,60,62,[a3('Je corrige l’étiquette :'),a3('quadrilatère.')],[a3('Et je sors l’équerre'),a3('pour vérifier les coins !')]),
    ...suiteDe(f,60,60,[a4('À toi : une figure a 4 côtés égaux codés,'),a4('et aucun angle droit.')],[a4('Quel est son nom ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="40" width="170" height="170" fill="#e8590c" fill-opacity=".35" stroke="#e8590c" stroke-width="6"/>`+
    `<polygon points="125,80 170,125 125,170 80,125" fill="#ffd43b" fill-opacity=".35" stroke="#ffd43b" stroke-width="4"/>`+
    `<text x="272" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Sans codage…<br>un carré ?'+PARI,mini);
  qdSansVide(groupes);
  return { clips,FIN,titre:'Le tapis sans codage',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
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
      else if(T<reg){ T<tEcris?g.montre():g.fier(); }
      else if(T<q){ T<hAucun?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oEq?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
