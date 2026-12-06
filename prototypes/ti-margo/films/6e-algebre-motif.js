/* ============================================================
   Série Algèbre 6e — SHORT 03 : LES MAISONS EN ALLUMETTES. Outils : films/6e-commun.js + 6e-algebre.js.
   Ti Margo construit une rangée de maisons en allumettes : 1 maison = 6 allumettes, 2 maisons collées = 11.
   La nouvelle maison partage un mur : elle ajoute 5 allumettes (numérotées 1 à 5), pas 6.
   Question : A, 16 allumettes (6, puis 11, puis 16). Ouf : la 3e maison se construit, 16 pile.
   Commentaire : 4 maisons ? (la 4e en pointillé gris, sans la réponse).
   ⛔⛔ Le nombre d'allumettes DESSINÉES est exact (alNbAllumettes, contrôlé : « ALLUMETTES FAUSSES » dans la console).
   Rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
const MS_S=175, MS_X=60, MS_YB=620;   /* côté d'une maison, bas gauche de la rangée (le haut de l'ardoise : le tableau) */
/* Les 5 allumettes neuves de la maison i (pas la 1re) : où écrire leur numéro, hors des traits (sol, mur droit, haut, toit gauche, toit droit) */
function msNumeros(i){ const x0=MS_X+i*MS_S, s=MS_S, y=MS_YB;
  return [[x0+s/2,y-36],[x0+s+36,y-s/2],[x0+s/2,y-s+44],[x0+12,y-s-58],[x0+s-12,y-s-58]]; }
/* La rangée de n maisons, la dernière tracée à uDer (neuve en orange si neuve) ; vérifie le compte des allumettes */
function msRangee(c,n,uDer=1,neuve=false){ alMaisons(c,MS_X,MS_YB,n,MS_S,uDer,neuve?'#ffc078':null);
  const nb=n===1?6:6+5*(n-1); if(nb!==alNbAllumettes(n)) console.error('ALLUMETTES FAUSSES',n,nb); }
/* Une maison fantôme (pointillé gris) à la place i, avec un « ? » au milieu */
function msFantome(c,i,u=1){ if(u<=0) return; const x0=MS_X+i*MS_S, s=MS_S, y=MS_YB; c.save(); c.globalAlpha=Math.min(1,u); c.setLineDash([12,10]);
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+s,y); c.lineTo(x0+s,y-s); c.lineTo(x0,y-s); c.moveTo(x0,y-s); c.lineTo(x0+s/2,y-s*1.6); c.lineTo(x0+s,y-s); c.stroke();
  c.setLineDash([]); ecrire(c,'?',x0+s/2,y-s/2+4,80,AL_TOTAL); c.restore(); }
/* Le tableau en haut de l'ardoise : maisons | 1 2 3 4 ; allumettes | 6 11 16 ? (v[i] = [en-tête, valeur, taille de l'en-tête, taille de la valeur]) */
const MS_TX=40, MS_T0=300, MS_TC=150, MS_TY=28, MS_TH=92;
function msTableau(c,v,arcs=[0,0,0]){ c.strokeStyle='rgba(248,249,250,.85)'; c.lineWidth=4;
  c.strokeRect(MS_TX,MS_TY,MS_T0,MS_TH); c.strokeRect(MS_TX,MS_TY+MS_TH,MS_T0,MS_TH);
  ecrire(c,'maisons',MS_TX+MS_T0/2,MS_TY+MS_TH/2+2,48,AL_BLANC); ecrire(c,'allumettes',MS_TX+MS_T0/2,MS_TY+MS_TH*1.5+2,48,AL_TOTAL);
  for(let i=0;i<4;i++){ const x=MS_TX+MS_T0+i*MS_TC; c.strokeRect(x,MS_TY,MS_TC,MS_TH); c.strokeRect(x,MS_TY+MS_TH,MS_TC,MS_TH);
    const [h,val,zh,zv]=v[i]||[]; if(zh>0) ecrire(c,h,x+MS_TC/2,MS_TY+MS_TH/2+2,60*Math.min(1.15,zh),AL_BLANC);
    if(zv>0) ecrire(c,val,x+MS_TC/2,MS_TY+MS_TH*1.5+2,64*Math.min(1.15,zv),val==='?'?'#ffd43b':i===2?AL_OK:AL_TOTAL); }
  arcs.forEach((u,i)=>{ if(u<=0) return; const x1=MS_TX+MS_T0+i*MS_TC+MS_TC/2, x2=x1+MS_TC, m=(x1+x2)/2, y=MS_TY+2*MS_TH+8;
    c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=AL_ECART; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1+10,y); c.quadraticCurveTo(m,y+50,x2-10,y); c.stroke();
    c.beginPath(); c.moveTo(x2-10,y); c.lineTo(x2-28,y+6); c.moveTo(x2-10,y); c.lineTo(x2-20,y+16); c.stroke(); c.restore();
    ecrire(c,'+ 5',m,y+62,44*Math.min(1.15,u),AL_ECART); }); }

FILMS['motif']=function(outils){
  const DUR={'00-accroche':8.705,'01-compter':7.17,'02-question':17.87,'02b-reponse':5.195,'03-ouf':4.69,'04-commentaire':5.845,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-compter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-compter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(6)-.08, tB=mr(1), finR=ouf-.3;
  const XC=830;   /* la colonne de droite (à droite des maisons) */
  const z=(t)=>T=>T>=t?alZ(T,t):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    /* le tableau du haut : ce qui est dit s'y écrit */
    const h1=z(m0(6))(T), v1=z(m0(8))(T), h2=z(m0(10))(T), v2=z(m0(13))(T), a1=T>=reg?z(m1(11))(T):0;
    const h3=T>=finR?(T>=m3(3)?z(m3(3))(T):0):0, v3=T>=finR?(T>=m3(8)?z(m3(8))(T):0):0, a2=v3;
    const h4=T>=com?z(m4(5))(T):0;
    if(T>=com){ /* le défi en commentaire : 3 maisons (16), la 4e en pointillé : combien ? */
      msTableau(c,[['1','6',1,1],['2','11',1,1],['3','16',1,1],['4','?',h4,h4]],[1,1,0]);
      msRangee(c,3); msFantome(c,3,alAp(T,m4(5),.4));
      tab.maj(); return; }
    if(T>=finR){ /* ouf : la 3e maison se construit, 5 allumettes neuves ; 16 pile */
      msTableau(c,[['1','6',1,1],['2','11',1,1],['3','16',h3,v3]],[1,a2,0]);
      msRangee(c,3,alAp(T,ouf+.1,1.4),true);
      if(T>=m3(8)) ecrire(c,'16 allumettes',XC-25,400,48*alZ(T,m3(8)),AL_OK);   /* 60 : sortait de l'ardoise en grossissant */
      if(T>=m3(10)) ecrire(c,'pile !',XC-25,470,56*alZ(T,m3(10)),AL_OK);
      tab.maj(); return; }
    if(T<q){ /* l'accroche : 1 maison (6), 2 maisons collées (11) ; puis la maison neuve n'ajoute que 5 allumettes */
      msTableau(c,[['1','6',h1,v1],['2','11',h2,v2]],[a1,0,0]);
      if(T<m0(10)) msRangee(c,1,alAp(T,finTitre+.1,1.1));
      else msRangee(c,2,alAp(T,m0(10),1.1),true);
      if(T>=reg){ /* le mur partagé brille, puis les 5 allumettes neuves sont numérotées */
        if(T>=m1(3)){ const a=.35+.3*Math.sin((T-m1(3))*6); c.save(); c.globalAlpha=a; segCraie(c,MS_X+MS_S,MS_YB,MS_X+MS_S,MS_YB-MS_S,1,AL_TOTAL,30); c.restore(); }
        if(T>=m1(5)) ecrire(c,'mur partagé',XC-10,400,52*alZ(T,m1(5)),AL_TOTAL);   /* 56 : à 7 px du bord en grossissant */
        msNumeros(1).forEach(([x,y],k)=>{ const t=m1(9)+k*.22; if(T>=t) etiqCraie(c,String(k+1),x,y,38*alZ(T,t),AL_ECART); });
        if(T>=m1(11)) ecrire(c,'+ 5 allumettes',XC-10,480,48*alZ(T,m1(11)),AL_ECART);   /* 54 : coupé au bord droit en grossissant */
        if(T>=m1(13)) ecrire(c,'pas 6 !',XC,560,60*alZ(T,m1(13)),AL_FAUX); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-compter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je construis des maisons'),a0('en allumettes !')),
    ...suiteDe(reg,60,62,[a0('1 maison : 6 allumettes.')],[a0('2 maisons collées :'),a0('11 allumettes.')]),
    ...suiteDe(q,60,62,[a1('La nouvelle maison partage'),a1('un mur avec sa voisine.')],[a1('Elle ajoute 5 allumettes,'),a1('pas 6.')])
  ];
  qd('Question !');
  const phraseQ=[qd('1 maison : 6 allumettes,'),qd('puis 5 de plus par maison.'),qd('Combien pour 3 maisons ?')];
  const tq=k=>mq(k)-q;
  const choix=[['16 allumettes',tq(15),tq(16)],['18 allumettes',tq(18),tq(19)],['15 allumettes',tq(21),tq(22)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('6'); const rep=[dr('6, puis 11,'),dr('puis 16 allumettes.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Ma rangée de 3 maisons'),a3('tient debout…')],[a3('avec 16 allumettes pile !')]),
    ...suiteDe(f,60,60,[a4('À toi : combien d’allumettes'),a4('pour 4 maisons ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<g stroke="#7c4a03" stroke-width="11" stroke-linecap="round"><path d="M40 200 H200 M40 200 V130 M120 200 V130 M200 200 V130 M40 130 H200 M40 130 L80 80 L120 130 L160 80 L200 130"/></g>`+
    `<g stroke="#ffe8cc" stroke-width="6" stroke-linecap="round"><path d="M40 200 H200 M40 200 V130 M120 200 V130 M200 200 V130 M40 130 H200 M40 130 L80 80 L120 130 L160 80 L200 130"/></g>`+
    `<text x="268" y="170" font-family="Segoe UI" font-weight="800" font-size="96" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'1 maison : 6…<br>3 maisons ?'+PARI,mini);
  alSansVide(groupes);
  return { clips,FIN,titre:'Maisons en allumettes',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(T<reg) g.montre();
      else if(T<q){ T<m1(9)?g.montre():g.ouvre(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<m3(8)?g.montre():g.fier(); }
      else if(T<f) g.montre();
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
