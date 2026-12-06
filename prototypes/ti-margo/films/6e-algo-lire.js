/* ============================================================
   Série Algorithmique 6e — SHORT 04 : L'ASCENSEUR FOU. Outils : films/6e-commun.js + 6e-algo.js.
   Ti Margo part de l'étage 0. Le programme : monter de 3, monter de 3, descendre de 1. Il lit seulement la dernière
   ligne : « je vais descendre ! » (flèche vers le bas, « ? »). Hum… avant, la cabine est montée deux fois.
   Question (A : étage 5). Puis le programme est EXÉCUTÉ ligne par ligne (chaque bloc s'allume, la cabine monte, monte,
   descend ; l'étage atteint s'écrit sur le bloc : 3, 6, 5). Ouf : « Ding ! Étage 5 ». Commentaire : répéter 4 fois, monter de 2.
   Les blocs en GRAND en haut à gauche, la cage à droite (x 880), rien d'important sous y ≈ 600 entre x 290 et 760.
   ============================================================ */
const LS_CX=880, LS_YB=660, LS_N=9, LS_H=64;
const lsY=e=>LS_YB-e*LS_H-LS_H/2;
function lsCabine(T,e0,mv){ let e=e0,k=-1; mv.forEach(([a,b,d],i)=>{ if(T<a) return; const u=lisse01((T-a)/Math.max(.05,b-a)); e+=d*u; if(u<1) k=i; }); return {e,k}; }
function lsCage(c,e){ const r=Math.round(e); agAscenseur(c,LS_CX,LS_YB,LS_N,LS_H,e,{w:140,lum:Math.abs(e-r)<.02?r:-1}); }

FILMS['lire']=function(outils){
  const DUR={'00-accroche':12.605,'01-douter':3.815,'02-question':19.38,'02b-reponse':7.76,'03-ouf':6.045,'04-commentaire':11.47,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':3.3,'02b-reponse':2.9,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,dout,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAg();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tB=mr(1), tb=[m0(7),m0(11),m0(15)], tDer=m0(22), tDesc=m0(26);
  const dAvant=m1(2), dMonte=m1(6);
  const oDing=m3(0), o5=m3(1);
  const c0=m4(2), c1=m4(6), c2=m4(9), cQuel=m4(13), tCom=m4(19);
  const finTitre=m0(5)-.08, finR=fin('02b-reponse')+.3;
  const mv=[[finR+.15,finR+.75,3],[finR+.9,finR+1.5,3],[finR+1.65,finR+2.25,-1]];   /* l'exécution, ligne par ligne, avant « Ding ! » */
  const PX=40, PW=640, PH=100;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : répéter 4 fois, monter de 2 ; quel étage ? */
      lsCage(c,0);
      agProgramme(c,PX,30,[{t:'départ : étage 0',k:'evt',id:0},{t:'répéter 4 fois',k:'ctrl',id:'r',corps:[{t:'monter de 2 étages',id:'m'}]}],
        {w:PW,h:PH,taille:46,op:id=>T>=({0:c0,r:c1,m:c2})[id]?1:0});
      if(T>=cQuel) etiqCraie(c,'Quel étage ?',340,500,64*zoom(T,cQuel,.4),CRAIE.jaune);
      tab.maj(); return; }
    const vieux=T<finR, cb=lsCabine(T,0,vieux?[]:mv);
    lsCage(c,cb.e);
    const pos=agProgramme(c,PX,30,[{t:'départ : étage 0',k:'evt',id:0},{t:'monter de 3 étages',id:1},{t:'monter de 3 étages',id:2},{t:'descendre de 1 étage',id:3}],
      {w:PW,h:PH,taille:46,op:id=>!vieux||!id||T>=tb[id-1]?1:0,lum:id=>!vieux&&id?agLumiere(T,mv[id-1][0]-.05,mv[id-1][1]):0});
    if(vieux){ /* Ti Margo ne lit que la dernière ligne… */
      if(T>=tDer&&T<dout){ const b=pos[3]; c.strokeStyle=CRAIE.jaune; c.lineWidth=8; c.strokeRect(b.x-10,b.y-8,b.w+20,b.h+16); }
      if(T>=tDesc&&T<dout){ flecheCraie(c,LS_CX+105,lsY(0)-24,LS_CX+105,lsY(0)+44,borne01((T-tDesc)/.5),'#ffa94d',9,24); etiqCraie(c,'?',LS_CX+105,lsY(0)-70,56*zoom(T,tDesc,.4),'#ffa94d');   /* (LS_CX+150, lsY(0)+6) : à 8 px du bord droit en grossissant ; posé au-dessus de la flèche */ etiqCraie(c,'Je descends ?',340,520,60*zoom(T,tDesc,.4),'#ffa94d'); }
      if(T>=dAvant){ [1,2].forEach(n=>{ const b=pos[n]; c.strokeStyle=CRAIE.ok; c.lineWidth=7; c.strokeRect(b.x-8,b.y-6,b.w+16,b.h+12); }); }
      if(T>=dMonte){ const u=borne01((T-dMonte)/.6); flecheCraie(c,LS_CX+105,lsY(0),LS_CX+105,lsY(3),u,CRAIE.jaune,8,22);
        if(u>=1) flecheCraie(c,LS_CX+105,lsY(3),LS_CX+105,lsY(6),borne01((T-dMonte-.6)/.6),CRAIE.jaune,8,22);
        etiqCraie(c,'montée 2 fois !',340,510,58*zoom(T,dMonte,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* l'exécution, ligne par ligne : l'étage atteint s'écrit sur le bloc */
    [3,6,5].forEach((v,i)=>{ if(T>=mv[i][1]) etiqCraie(c,String(v),PX+PW-50,pos[i+1].y+PH/2,48*Math.min(1.1,zoom(T,mv[i][1],.4)),i===2?CRAIE.ok:CRAIE.jaune); });
    if(cb.k>=0){ const [a0,b0,d]=mv[cb.k], st=[0,3,6][cb.k]; flecheCraie(c,LS_CX+105,lsY(st),LS_CX+105,lsY(st+d),borne01((T-a0)/(b0-a0)),d>0?CRAIE.jaune:'#ffa94d',8,22); }
    if(T>=oDing) etiqCraie(c,'Ding !',340,500,76*zoom(T,oDing,.4),CRAIE.jaune);
    if(T>=o5){ agCoche(c,LS_CX+105,lsY(5),20,CRAIE.ok); etiqCraie(c,'étage 5',340,585,58*zoom(T,o5,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je pars de l’étage 0.')),
    ...suiteDe(dout,60,62,[a0('Le programme :'),a0('monter de 3 étages,')],[a0('monter de 3 étages,'),a0('descendre de 1 étage.')],[a0('Je lis la dernière ligne :'),a0('je vais descendre !')]),
    ...suiteDe(q,60,62,[a1('Hum… mais avant,'),a1('la cabine est montée deux fois !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Départ : étage 0.'),qd('Monter de 3, monter de 3,'),qd('descendre de 1.'),qd('Où s’arrête la cabine ?')];
  const tq=k=>mq(k)-q;
  const choix=[['à l’étage 5',tq(17),tq(21)],['à l’étage 1',tq(21),tq(25)],['à l’étage 7',tq(25),tq(29)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('3'); const rep=[dr('3, puis 6, puis 5.'),dr('On suit toutes les lignes,'),dr('dans l’ordre.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Ding ! Étage 5.')],[a3('Exactement ce que j’avais prévu !')]),
    ...suiteDe(f,60,60,[a4('À toi : départ à l’étage 0.')],[a4('Répéter 4 fois :'),a4('monter de 2 étages.')],[a4('À quel étage arrive la cabine ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="30" width="110" height="196" fill="#343a40"/><rect x="52" y="160" width="86" height="56" rx="8" fill="#adb5bd" stroke="#f8f9fa" stroke-width="4"/>`+
    `<path d="M175 200 V110" stroke="#ffd43b" stroke-width="9"/><polygon points="175,92 190,116 160,116" fill="#ffd43b"/><path d="M205 110 V190" stroke="#ffa94d" stroke-width="9"/><polygon points="205,208 220,184 190,184" fill="#ffa94d"/>`+
    `<text x="275" y="160" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Monter, descendre…<br>quel étage ?'+PARI,mini);
  agSansVide(groupes);
  return { clips,FIN,titre:'L’ascenseur fou',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dout,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAg(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dout){ T<tDer?g.montre():g.fier(); }
      else if(T<q){ T<dMonte?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<oDing?g.montre():g.fier(); }
      else if(T<f){ T<tCom?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
