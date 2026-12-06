/* ============================================================
   Série Algorithmique 6e — SHORT 01 : CHAUSSETTES OU CHAUSSURES ? Outils : films/6e-commun.js + 6e-algo.js.
   Ti Margo se prépare pour le match. Son programme : 1 mettre les chaussures, 2 mettre les chaussettes. Il l'exécute :
   chaque bloc s'allume, le pied se chausse… et la chaussette ne passe pas par-dessus la chaussure. Question (A :
   chaussettes, puis chaussures). Ouf : les blocs échangés, le pied bien chaussé. Commentaire : 10 pas puis 15 pas.
   Le dessin à GAUCHE / au centre, rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
const SC_PEAU='#c68e5a', SC_CHAUSSETTE='#4dabf7', SC_CHAUSSURE='#e03131';
/* Le pied vu de côté (orteils à droite) : (x, y) = le talon au sol ; chaussette / chaussure : 0 → 1 (elles se posent) ;
   rate : la chaussette tirée PAR-DESSUS la chaussure (bosselée, de travers) */
function scPied(c,x,y,{chaussette=0,chaussure=0,rate=0}={}){
  c.fillStyle=SC_PEAU; c.strokeStyle='#8d5524'; c.lineWidth=3;
  c.beginPath(); c.roundRect(x-40,y-260,80,220,14); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(x-48,y-74,210,74,30); c.fill(); c.stroke();
  const ch=(op,dy=0)=>{ c.save(); c.globalAlpha=op; c.translate(0,dy); c.fillStyle=SC_CHAUSSETTE; c.strokeStyle='#1864ab'; c.lineWidth=4;
    c.beginPath(); c.roundRect(x-46,y-170,92,130,12); c.fill(); c.stroke(); if(chaussure<.5){ c.beginPath(); c.roundRect(x-54,y-80,224,82,32); c.fill(); c.stroke(); }
    c.fillStyle='#f8f9fa'; c.fillRect(x-46,y-160,92,14); c.fillRect(x-46,y-132,92,14); c.restore(); };
  const sh=op=>{ c.save(); c.globalAlpha=op; c.fillStyle=SC_CHAUSSURE; c.strokeStyle='#862e2e'; c.lineWidth=4;
    c.beginPath(); c.moveTo(x-62,y-4); c.lineTo(x-62,y-100); c.quadraticCurveTo(x-10,y-112,x+40,y-88); c.lineTo(x+120,y-70); c.quadraticCurveTo(x+185,y-58,x+182,y-4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-68,y-12,256,22,10); c.fill(); c.stroke();
    c.strokeStyle='#f8f9fa'; c.lineWidth=5; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x+30+k*24,y-92+k*7); c.lineTo(x+48+k*24,y-72+k*7); c.stroke(); } c.restore(); };
  if(chaussette>0) ch(borne01(chaussette),-30*(1-borne01(chaussette)));
  if(chaussure>0) sh(borne01(chaussure));
  if(rate>0){ /* la chaussette coincée sur la chaussure : bosselée, de travers, qui ne descend pas */
    c.save(); c.globalAlpha=.9*borne01(rate); c.translate(x+60,y-150); c.rotate(-.12); c.fillStyle=SC_CHAUSSETTE; c.strokeStyle='#1864ab'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-110,10); for(let k=0;k<=8;k++) c.lineTo(-110+k*30,-18+(k%2)*20); c.lineTo(130,60); c.quadraticCurveTo(10,95,-110,60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.fillRect(-90,20,200,12); c.restore(); } }

FILMS['sequence']=function(outils){
  const DUR={'00-accroche':7.365,'01-rater':4.225,'02-question':13.92,'02b-reponse':5.715,'03-ouf':4.95,'04-commentaire':10.185,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':3.3,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAg();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tProg=m0(6), tB1=m0(8), tB2=m0(12);
  const x1=rat+.05, x2=m1(2), xAie=m1(4);
  const tB=mr(1);
  const o1=m3(0), o2=m3(2), oRoute=m3(3);
  const c1=m4(2), c2=m4(7), cCombien=m4(11), tRep=m4(20);
  const finTitre=tProg-.08, finR=fin('02b-reponse')+.3;
  const PX=120, PW=840, PH=108, PT=50;   /* les blocs en GRAND en haut ; le pied à gauche, le texte à droite */
  const pied=(o)=>{ const c=tab.c; c.save(); c.translate(200,600); c.scale(1.15,1.15); scPied(c,0,0,o); c.restore(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : deux blocs, le lutin attend sur sa scène */
      const pos=agProgramme(c,PX,40,[{t:'avancer de 10 pas',id:1},{t:'avancer de 15 pas',id:2}],{w:PW,h:PH,taille:PT,op:id=>T>=[c1,c2][id-1]?1:0});
      if(T>=c1) agNumero(c,PX-50,pos[1].y+PH/2,1,zoom(T,c1,.4)); if(T>=c2) agNumero(c,PX-50,pos[2].y+PH/2,2,zoom(T,c2,.4));
      c.fillStyle='rgba(231,245,255,.16)'; c.fillRect(70,300,900,250); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.strokeRect(70,300,900,250);
      c.strokeStyle=CRAIE.blanc; c.beginPath(); c.moveTo(90,510); c.lineTo(950,510); c.stroke(); agLutin(c,190,456,90,56,T);   /* lutin agrandi (40 → 56), comme dans le short 03 */
      if(T>=cCombien) etiqCraie(c,'En tout : ? pas',640,410,64*zoom(T,cCombien,.4),CRAIE.jaune);
      tab.maj(); return; }
    const vieux=T<finR, ordre=vieux?['mettre les chaussures','mettre les chaussettes']:['mettre les chaussettes','mettre les chaussures'];
    /* l'exécution : chaque bloc s'allume quand Ti Margo le fait */
    const e1=vieux?x1:o1, e2=vieux?x2:o2, eFin=vieux?xAie+.6:oRoute;
    const op=id=>vieux?(T>=[tB1,tB2][id-1]?1:0):1;
    const pos=agProgramme(c,PX,40,ordre.map((t,i)=>({t,id:i+1})),{w:PW,h:PH,taille:PT,op,
      lum:id=>T<rat&&vieux?0:agLumiere(T,[e1,e2][id-1],[e2,eFin][id-1]),fait:id=>!vieux&&T>=[e2,eFin][id-1]});
    [1,2].forEach(n=>{ if(op(n)>0) agNumero(c,PX-50,pos[n].y+PH/2,n,vieux?zoom(T,[tB1,tB2][n-1],.4):1); });
    if(T<tProg){ tab.maj(); return; }
    if(vieux){ /* chaussures d'abord… puis la chaussette ne passe pas */
      pied({chaussure:T>=x1?borne01((T-x1)/.5):0,rate:T>=x2?borne01((T-x2)/.6):0});
      if(T>=xAie){ agCroix(c,330,440,80,AG_FAUX,borne01((T-xAie)/.5)); ecrire(c,'Ça ne',770,390,58*zoom(T,xAie,.4),AG_FAUX); ecrire(c,'passe pas !',770,465,58*zoom(T,xAie,.4),AG_FAUX); }
      tab.maj(); return; }
    /* ouf : chaussettes, puis chaussures */
    pied({chaussette:T>=o1?borne01((T-o1)/.5):0,chaussure:T>=o2?borne01((T-o2)/.5):0});
    if(T>=oRoute){ ecrire(c,'En route !',770,380,64*zoom(T,oRoute,.4),CRAIE.ok);
      /* un vrai ballon de foot (relecture HD 06/12 : le rond à point noir ne se lisait pas), il rebondit sous « En route ! » */
      const u=(T-oRoute), bx=770+Math.sin(u*4)*8, by=540-Math.abs(Math.sin(u*5))*40, R=58;
      c.save(); c.translate(bx,by); c.rotate(u*1.5); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(0,0,R,0,7); c.fill();
      c.save(); c.beginPath(); c.arc(0,0,R,0,7); c.clip(); c.fillStyle='#212529';
      const penta=(x,y,r,a0)=>{ c.beginPath(); for(let k=0;k<5;k++){ const a=a0+k*Math.PI*2/5; c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } c.closePath(); c.fill(); };
      penta(0,0,R*.34,-Math.PI/2); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*Math.PI*2/5+Math.PI/5; penta(Math.cos(a)*R*.92,Math.sin(a)*R*.92,R*.3,a); }
      c.strokeStyle='#212529'; c.lineWidth=3; for(let k=0;k<5;k++){ const a=-Math.PI/2+k*Math.PI*2/5; c.beginPath(); c.moveTo(Math.cos(a)*R*.34,Math.sin(a)*R*.34); c.lineTo(Math.cos(a)*R*.7,Math.sin(a)*R*.7); c.stroke(); }
      c.restore(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,0,R,0,7); c.stroke(); c.restore(); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je me prépare pour le match !')),
    ...suiteDe(rat,60,62,[a0('Mon programme :')],[a0('mettre les chaussures,'),a0('puis mettre les chaussettes.')]),
    ...suiteDe(q,60,62,[a1('Aïe… les chaussettes ne passent pas'),a1('par-dessus les chaussures !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Quel ordre est le bon ?')];
  const tq=k=>mq(k)-q;
  const choix=[['chaussettes, puis chaussures',tq(6),tq(9)],['chaussures, puis chaussettes',tq(10),tq(13)],['l’ordre ne compte pas',tq(14),tq(18)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Dans'); const rep=[dr('Dans un programme,'),dr('l’ordre des instructions compte.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Chaussettes, puis chaussures…')],[a3('En route pour le match !')]),
    ...suiteDe(f,60,60,[a4('À toi : avancer de 10 pas,'),a4('puis avancer de 15 pas.')],[a4('De combien de pas le lutin'),a4('avance-t-il en tout ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="40" width="60" height="110" rx="10" fill="#4dabf7" stroke="#1864ab" stroke-width="5"/><rect x="34" y="120" width="130" height="50" rx="22" fill="#4dabf7" stroke="#1864ab" stroke-width="5"/>`+
    `<path d="M40 215 L40 160 Q75 152 110 168 L160 178 Q200 186 198 215 Z" fill="#e03131" stroke="#862e2e" stroke-width="5"/>`+
    `<text x="265" y="160" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Chaussettes<br>ou chaussures ?'+PARI,mini);
  agSansVide(groupes);
  return { clips,FIN,titre:'Le programme du match',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAg(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(T<rat) g.montre();
      else if(T<q){ T<xAie?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<oRoute?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
