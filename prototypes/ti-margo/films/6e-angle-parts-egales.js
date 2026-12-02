/* ============================================================
   « Comment obtenir une lumière blanche ? » (6e, angles, 02/12/2026) : le short en dessin animé (ceinture blanche).
   Jumeau de la paysage manim/scripts/6e/angle_parts_egales.py ; le disque de Newton de /simulateur-lumiere-blanche.
   Ti Margo peint son disque tout en rouge : il reste rouge. Ses amis apportent leurs couleurs ; toutes, à parts
   égales (équilibre) → lumière blanche (B). Commentaire : 6 parts sur 360°, combien pour chaque couleur ?
   Message de Frédéric, IMPLICITE : le mélange (toutes les couleurs, chacune sa part) fait la lumière blanche.
   Fin : recopie de finShortBi (films/6e-angle-relations.js).
   ============================================================ */
const LB_COUL=['#ff6b6b','#ff922b','#ffd43b','#51cf66','#4dabf7','#9775fa'], LB_NOMS=['rouge','orange','jaune','vert','bleu','violet'];
const LB_X=300, LB_Y=320, LB_R=205, LB_XR=790;

function lbInsecables(){ const re=/^(\d+([,.]\d+)?°?|[÷×+−=]) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+' '; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }
function finShortLb(){ lbInsecables(); const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
function majFinLb(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }

/* Le disque de Newton : parts = [[couleur, degrés], …] depuis le haut, sens horaire, tourné de rot degrés ;
   voile = la couleur que voient nos yeux quand il tourne vite (alpha 0 → 1) */
function lbDisque(c,parts,rot=0,voile=null,alpha=0,x=LB_X,y=LB_Y,r=LB_R){ let a=-90+rot;
  for(const [coul,deg] of parts){ const a1=a*Math.PI/180, a2=(a+deg)*Math.PI/180;
    c.fillStyle=coul; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a1,a2); c.closePath(); c.fill();
    if(deg<360){ c.strokeStyle='#1f2937'; c.lineWidth=4; c.stroke(); } a+=deg; }
  if(voile&&alpha>0){ c.save(); c.globalAlpha=Math.min(1,alpha); c.fillStyle=voile; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,14,0,7); c.fill(); }
/* Les traits de vitesse autour du disque qui tourne */
function lbVitesse(c,T,x=LB_X,y=LB_Y,r=LB_R){ c.strokeStyle='rgba(248,249,250,.75)'; c.lineWidth=8; c.lineCap='round';
  for(let k=0;k<3;k++){ const a=T*9+k*2.1; c.beginPath(); c.arc(x,y,r+26,a,a+.7); c.stroke(); } }
/* Le halo de la lumière blanche */
function lbHalo(c,u,x=LB_X,y=LB_Y,r=LB_R){ if(u<=0) return; c.save(); for(let k=3;k>=1;k--){ c.globalAlpha=.12*Math.min(1,u);
  c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r+k*24,0,7); c.fill(); } c.restore(); }
const lbSix=(n=6)=>LB_COUL.map((h,k)=>[k<n?h:'#495057',60]);

FILMS['parts-egales']=function(outils){
  const DUR={'00-accroche':9.07,'01-rate':3.93,'02-amis':7.74,'03-question':15.68,'03b-reponse':11.27,'04-phrase':5.99,'05-commentaire':10.19,'06-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-rate':.4,'02-amis':.6,'03-question':3.3,'03b-reponse':.8,'04-phrase':.9,'05-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,ami,q,r,phr,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['06-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortLb();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rate',k), m2=k=>marque('02-amis',k), mq=k=>marque('03-question',k),
        mr=k=>marque('03b-reponse',k), m4=k=>marque('04-phrase',k), m5=k=>marque('05-commentaire',k), m6=k=>marque('06-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tPeins=m0(6), tRouge=m0(11), tTourne=m0(18);
  const tToujours=m1(0), tPas=m1(2);
  const tChacun=m2(3), tCoul=[m2(7),m2(8),m2(9),m2(10),m2(11)];
  const tB=mr(1), rEq=mr(13), rTourne=mr(16), rBlanche=mr(17), rWou=mr(19);
  const pToutes=m4(3), pEnsemble=m4(8), pBlanche=m4(12);
  const c6=m5(2), c360=m5(9), cCombien=m5(13), cRep=m5(19);
  const finTitre=tPeins-.08, finR=mr(14)-.08;
  const u=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));
  /* l'angle du disque qui tourne : il accélère depuis t0 */
  const rotDe=(T,t0)=>T<t0?0:Math.pow(T-t0,1.6)*520;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 6 parts égales, un tour de 360°, chaque part ? */
      lbDisque(c,lbSix());
      if(T>=cCombien){ const z=zoom(T,cCombien,.4); ecrire(c,'?',LB_X+LB_R*.55*Math.cos(-60*Math.PI/180),LB_Y+LB_R*.55*Math.sin(-60*Math.PI/180),90*z,'#fff'); }
      if(T>=c6){ ecrire(c,'6 parts',LB_XR,140,72*zoom(T,c6,.4),CRAIE.blanc); ecrire(c,'égales',LB_XR,225,72*zoom(T,c6,.4),CRAIE.blanc); }
      if(T>=c360) ecrire(c,'1 tour : 360°',LB_XR,380,56*zoom(T,c360,.4),CRAIE.jaune);
      if(T>=cCombien) ecrire(c,'1 part : ?',LB_XR,530,66*zoom(T,cCombien,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=phr){ /* la phrase : le disque blanc, l'arc-en-ciel derrière */
      for(let k=0;k<6;k++){ c.strokeStyle=LB_COUL[k]; c.lineWidth=13; c.beginPath(); c.arc(LB_X,LB_Y+150,270-k*14,Math.PI,2*Math.PI); c.stroke(); }
      lbHalo(c,1,LB_X,LB_Y+150,150); lbDisque(c,lbSix(),0,'#fff',1,LB_X,LB_Y+150,150);
      if(T>=pToutes){ const z=zoom(T,pToutes,.4); ecrire(c,'Toutes',LB_XR,130,62*z,CRAIE.blanc); ecrire(c,'les couleurs',LB_XR,210,62*z,CRAIE.blanc); }
      if(T>=pEnsemble) ecrire(c,'ensemble :',LB_XR,340,62*zoom(T,pEnsemble,.4),CRAIE.ok);
      if(T>=pBlanche){ const z=zoom(T,pBlanche,.4); ecrire(c,'la lumière',LB_XR,460,62*z,CRAIE.jaune); ecrire(c,'blanche',LB_XR,540,62*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T>=finR){ /* toutes, en équilibre : le disque tourne… lumière blanche ! */
      const w=u(T,rTourne+.2,1.3); lbHalo(c,u(T,rBlanche,.6)); lbDisque(c,lbSix(),rotDe(T,rTourne),'#fff',w);
      if(T>=rTourne&&w<1) lbVitesse(c,T);
      ecrire(c,'Toutes,',LB_XR,130,64,CRAIE.blanc); ecrire(c,'à parts égales :',LB_XR,215,50,CRAIE.blanc);
      ecrire(c,'équilibre',LB_XR,320,74,CRAIE.ok);
      if(T>=rBlanche){ const z=zoom(T,rBlanche,.4); ecrire(c,'Lumière',LB_XR,450,76*z,'#fff'); ecrire(c,'blanche !',LB_XR,540,76*z,'#fff'); }
      if(T>=rWou) coche(c,LB_XR-60,640,.45);
      tab.maj(); return; }
    if(T>=ami){ /* les amis : six parts, chacune sa couleur */
      let n=1; tCoul.forEach(t=>{ if(T>=t) n++; });
      if(T<tChacun) lbDisque(c,[[LB_COUL[0],360]]); else lbDisque(c,lbSix(n));
      ecrire(c,'rouge',LB_XR,90,54,LB_COUL[0]);
      tCoul.forEach((t,k)=>{ if(T>=t) ecrire(c,LB_NOMS[k+1],LB_XR,90+(k+1)*100,54*zoom(T,t,.4),LB_COUL[k+1]); });
      tab.maj(); return; }
    /* le disque tout rouge, qui tourne… et reste rouge */
    if(T>=tPeins){ const z=Math.min(1,zoom(T,tPeins,.4)); lbDisque(c,[[LB_COUL[0],360]],rotDe(T,tTourne),null,0,LB_X,LB_Y,LB_R*z);
      if(T>=tTourne) lbVitesse(c,T); }
    if(T>=tRouge){ ecrire(c,'Tout',LB_XR,150,66,CRAIE.blanc); ecrire(c,'rouge',LB_XR,245,80*zoom(T,tRouge,.4),LB_COUL[0]); }
    if(T>=tToujours) ecrire(c,'Toujours rouge !',LB_XR,400,48*zoom(T,tToujours,.4),LB_COUL[0]);
    if(T>=tPas){ ecrire(c,'Pas de',LB_XR,520,62*zoom(T,tPas,.4),CRAIE.faux); ecrire(c,'blanc.',LB_XR,605,62*zoom(T,tPas,.4),CRAIE.faux); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rate'), a2=dit('02-amis'), a4=dit('04-phrase'), a5=dit('05-commentaire'),
        qd=dit('03-question'), dr=dit('03b-reponse'), ar=dit('03b-reponse');
  const t0=a0('Comment obtenir une lumière blanche ?');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,t0),
    ...suiteDe(rat,60,62,[a0('Je peins mon disque tout en rouge,')],[a0('ma couleur préférée.')],[a0('Je le fais tourner…')]),
    ...suiteDe(ami,60,62,[a1('Toujours rouge !')],[a1('Pas de lumière blanche.')]),
    ...suiteDe(q,60,62,[a2('Mes amis arrivent.')],[a2('Chacun apporte sa couleur :')],[a2('orange, jaune, vert,'),a2('bleu, violet.')]),
    ...suiteDe(phr,60,62,[ar.jusque('Le')('Le disque tourne…')],[ar('lumière blanche !'),ar('Wouhou !')]),
    ...suiteDe(com,60,62,[a4('À La Réunion,'),a4('toutes les couleurs se mélangent :')],[a4('ensemble, elles font'),a4('la lumière blanche.')]),
    ...suiteDe(f,60,60,[a5('À toi :'),PH(m5,'6 parts égales sur un tour de 360 degrés.',[2,3,4,5,6,7,8,9,11])],
      [a5.jusque('Combien')('Combien de degrés'),a5('pour chaque couleur ?')],[a5('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Comment obtenir le blanc ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Toutes'); const rep=[dr('Toutes les couleurs, chacune'),dr('avec la même part :'),dr('elles sont en équilibre.')];
  const tq=k=>mq(k)-q;
  const choix=[['Je tourne plus vite.',tq(5),tq(9)],['Toutes les couleurs, chacune une part égale.',tq(10),tq(18)],['Toutes les couleurs sauf une.',tq(19),tq(24)]];

  const sect=(k,coul)=>{ const a1=(-90+60*k)*Math.PI/180, a2=(-90+60*(k+1))*Math.PI/180;
    return `<path d="M120 125 L${120+95*Math.cos(a1)} ${125+95*Math.sin(a1)} A95 95 0 0 1 ${120+95*Math.cos(a2)} ${125+95*Math.sin(a2)} Z" fill="${coul}" stroke="#1f2937" stroke-width="3"/>`; };
  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    LB_COUL.map((h,k)=>sect(k,h)).join('')+`<circle cx="120" cy="125" r="95" fill="none" stroke="#f8f9fa" stroke-width="5"/>`+
    `<text x="268" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Six couleurs…<br>et la lumière<br>blanche ?',mini);
  return { clips,FIN,titre:'La lumière blanche',ceinture:0,finTitre,groupes,finClip:'06-abonne',
    cuts:[finTitre,rat,ami,q,r,finR,phr,com,f],
    question:{ qc:'03-question',rc:'03b-reponse',finR,cpt:fin('03-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinLb(T,m6(6),m6(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<rat){ T<tTourne?g.montre():g.fier(); }
      else if(T<ami){ T<tPas?g.reflechit():g.oups(); }
      else if(T<q){ T<tChacun?g.ouvre():g.montre(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<phr){ T<rWou?g.montre():g.fier(); }
      else if(T<com) g.ouvre();
      else if(T<f){ T<cRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
