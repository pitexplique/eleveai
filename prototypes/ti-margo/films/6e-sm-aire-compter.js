/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 11 : « Le poisson en mosaïque » (aire_compter), ceinture BLANCHE, 24/12/2026.
   Voix : manim/voix/6e-aire-compter-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo fait un poisson en mosaïque : 6 carreaux entiers et 4 triangles (des demi-carreaux) ; il compte 6 + 4 = 10… mais deux triangles font UN carreau.
   Question → A (4 demis = 2 entiers ; 6 + 2 = 8 carreaux). Ouf : le poisson ravi, des bulles. Commentaire : un papillon, 10 entiers et 8 demis.
   Cases de mosaïque : 'p' carreau plein, 'tl' 'tr' 'bl' 'br' demi-carreau (angle droit dans ce coin).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Une case de mosaïque : coin (x, y), côté u ; type 'p' (plein) ou demi 'tl' 'tr' 'bl' 'br' (angle droit dans ce coin) */
function smBCase(c,x,y,u,type='p',coul='#748ffc',bord='rgba(255,255,255,.75)'){ c.save(); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.lineJoin='round'; c.beginPath();
  const A=[x,y],B=[x+u,y],C=[x+u,y+u],D=[x,y+u], tri={tl:[A,B,D],tr:[A,B,C],br:[B,C,D],bl:[A,C,D]}[type]||[A,B,C,D];
  tri.forEach(([px,py],k)=>k?c.lineTo(px,py):c.moveTo(px,py)); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un quadrillage léger */
function smBGrillePlan(c,x0,y0,u,nc,nr,coul='rgba(248,249,250,.22)'){ c.save(); c.strokeStyle=coul; c.lineWidth=2;
  for(let i=0;i<=nc;i++){ c.beginPath(); c.moveTo(x0+i*u,y0); c.lineTo(x0+i*u,y0+nr*u); c.stroke(); }
  for(let j=0;j<=nr;j++){ c.beginPath(); c.moveTo(x0,y0+j*u); c.lineTo(x0+nc*u,y0+j*u); c.stroke(); } c.restore(); }

FILMS['aire-compter']=function(outils){
  const DUR={'00-accroche':11.71,'01-douter':5.59,'02-question':13.06,'02b-reponse':7.76,'03-ouf':5.66,'04-commentaire':9.86,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,dou,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(7)-.08, finR=mr(8)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  /* le poisson : 6 pleins (corps), 2 demis au nez, 2 demis à la queue */
  const U=100, X0=60, Y0=100;
  const PLEINS=[[1,1],[2,1],[3,1],[1,2],[2,2],[3,2]], DEMIS=[[4,1,'bl'],[4,2,'tl'],[0,1,'br'],[0,2,'tr']];
  /* les 2 carreaux refaits avec les paires de triangles, à droite */
  const PAIRES=[[710,300],[830,300]], CIBLE=[PAIRES[0],PAIRES[1],PAIRES[1],PAIRES[0]]; /* bl + tr, tl + br : chaque paire fait un carreau */
  const PAPILLON=[[4,0,'p'],[4,1,'p'],[4,2,'p'],[4,3,'p'],[2,1,'p'],[3,1,'p'],[3,2,'p'],[5,1,'p'],[6,1,'p'],[5,2,'p'],
    [1,1,'br'],[2,0,'br'],[2,2,'tr'],[3,3,'tr'],[7,1,'bl'],[6,0,'bl'],[6,2,'tl'],[5,3,'tl']];
  if(PAPILLON.filter(x=>x[2]==='p').length!==10||PAPILLON.length!==18) throw new Error('papillon : mauvais compte');
  const lisse=u=>u*u*(3-2*u);
  const poisson=(c,T,{nP=6,nD=4,ravi=false}={})=>{
    smBGrillePlan(c,X0,Y0,U,5,4);
    PLEINS.slice(0,nP).forEach(([i,j])=>smBCase(c,X0+i*U,Y0+j*U,U,'p','#ff922b'));
    DEMIS.slice(0,nD).forEach(([i,j,t])=>smBCase(c,X0+i*U,Y0+j*U,U,t,'#ffd43b'));
    if(nP>=6){ c.fillStyle='#fff'; c.beginPath(); c.arc(X0+3.55*U,Y0+1.4*U,15,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(X0+3.6*U,Y0+1.42*U,7,0,7); c.fill();
      c.strokeStyle='#7c2d12'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.arc(X0+3.75*U,Y0+1.7*U,ravi?16:10,ravi?.15*Math.PI:.3*Math.PI,ravi?.85*Math.PI:.7*Math.PI); c.stroke(); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un papillon, 10 entiers et 8 demis */
      const u=70, x0=213, y0=120;
      smBGrillePlan(c,x0,y0,u,9,4); PAPILLON.forEach(([i,j,t])=>smBCase(c,x0+i*u,y0+j*u,u,t,t==='p'?'#cc5de8':'#ffc9c9'));
      c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(x0+4.4*u,y0); c.quadraticCurveTo(x0+4.2*u,y0-40,x0+3.8*u,y0-52); c.moveTo(x0+4.6*u,y0); c.quadraticCurveTo(x0+4.8*u,y0-40,x0+5.2*u,y0-52); c.stroke();
      if(T>=m4(7)) etiqCraie(c,'10 entiers',528,470,52*alZ(T,m4(7)),'#e599f7');
      if(T>=m4(11)) etiqCraie(c,'8 demis',528,540,52*alZ(T,m4(11)),'#ffc9c9');
      if(T>=m4(16)) etiqCraie(c,'aire : ? carreaux',528,630,54*alZ(T,m4(16)),AL_BLANC);
      tab.maj(); return; }
    if(T>=ouf){ /* ouf : 8 carreaux, le poisson ravi, des bulles */
      poisson(c,T,{ravi:true});
      etiqCraie(c,'8 carreaux ✓',X0+2.5*U,610,62,OK);
      if(T>=m3(13)){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=4; for(let k=0;k<5;k++){ const v=((T-m3(13))*.5+k*.2)%1; c.beginPath(); c.arc(X0+5.2*U+Math.sin(T*3+k)*10,Y0+1.6*U-v*150,7+k*2,0,7); c.stroke(); } }
      tab.maj(); return; }
    if(T>=finTitre){
      const nP=T>=m0(9)?6:T>=m0(7)?Math.min(6,1+Math.floor((T-m0(7))/.12)):0, nD=T>=m0(12)?4:0;
      poisson(c,T,{nP,nD});
      if(T>=m0(7)) etiqCraie(c,'6 entiers',X0+2.5*U,Y0-40+10,46*alZ(T,m0(7)),'#ff922b');
      if(T>=m0(14)) etiqCraie(c,'4 demi-carreaux',X0+2.5*U,Y0+4*U+42,40*alZ(T,m0(14)),'#ffd43b');
      /* les paires : les 4 triangles (copies) glissent à droite et font 2 carreaux */
      const v=T>=finR?1:T>=m1(4)?lisse(borne01((T-m1(4))/Math.max(.5,m1(10)-m1(4)))):0;
      if(v>0) DEMIS.forEach(([i,j,t],k)=>{ const [cx,cy]=CIBLE[k], x=X0+i*U+(cx-(X0+i*U))*v, y=Y0+j*U+(cy-(Y0+j*U))*v; smBCase(c,x,y,U,t,'#ffd43b'); });
      if(T>=m1(10)&&T<q) etiqCraie(c,'1 paire = 1 carreau',805,460,48*alZ(T,m1(10)),OK);
      if(T<q){ if(T>=m0(15)) rsLigne(c,T,[{s:'6',t:m0(15)},{s:'+',t:m0(16)},{s:'4',t:m0(17)},{s:'=\u00a0',t:m0(18)},{s:'10 carreaux',t:m0(18),coul:T>=dou?RO:JA},{s:'?',t:T>=m1(0)?m1(0):1e9,coul:RO}],X0+2.5*U,Y0+4*U+110,52); }
      else rsLigne(c,T,[{s:'6',t:mr(8)},{s:'+',t:mr(9)},{s:'2',t:mr(10)},{s:'=\u00a0',t:mr(11)},{s:'8 carreaux',t:mr(11),coul:OK}],X0+2.5*U,Y0+4*U+110,58);
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Je fais un poisson'),a0('en mosaïque !')),
    ...suiteDe(dou,60,62,[a0('6 carreaux entiers,')],[a0('et 4 triangles,'),a0('des demi-carreaux.')],[a0('6 plus 4 :'),a0('10 carreaux !')]),
    ...suiteDe(q,60,62,[a1('Hum… je pose mes triangles'),a1('deux par deux…')],[a1('et chaque paire'),a1('fait un seul carreau !')])];
  qd('Question !');
  const phraseQ=[qd('Quelle est l’aire'),qd('de mon poisson,'),qd('en carreaux ?')];
  const tq=k=>mq(k)-q;
  const choix=[['8 carreaux',tq(9),tq(10)],['10 carreaux',tq(12),tq(13)],['6 carreaux',tq(15),tq(16)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('4'); const rep=[dr('4 demi-carreaux, c’est'),dr('2 carreaux entiers.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('6 plus 2 :'),dr('8 carreaux.')]),
    ...suiteDe(com,60,62,[a3('8 carreaux, et mon poisson'),a3('a l’air ravi.')],[a3('Il ne lui manque'),a3('que des bulles !')]),
    ...suiteDe(f,60,60,[a4('À toi : un papillon en mosaïque')],[a4('a 10 carreaux entiers'),a4('et 8 demi-carreaux.')],[a4('Quelle est son aire,'),a4('en carreaux ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['6 entiers + 4 demis'],['aire : ? carreaux','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Mon poisson\u00a0:<br>quelle aire\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le poisson en mosaïque',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dou,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 (comme les shorts A) : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][0]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dou){ T<m0(15)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(19)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
