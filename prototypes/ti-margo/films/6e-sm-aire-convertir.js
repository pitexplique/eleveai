/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 12 : « Les autocollants du poster » (aire_convertir), ceinture JAUNE, 25/12/2026.
   Voix : manim/voix/6e-aire-convertir-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo couvre son poster de baleine (1 m²) d'autocollants de 1 cm² : « 1 m = 100 cm, donc 100 autocollants ! »…
   mais 100 autocollants ne font qu'une petite bande en haut du poster. Question → A (100 rangées de 100 : 10 000 autocollants).
   Ouf : fini pour les grandes vacances. Commentaire : le tapis du chien, 2 m², combien de dm² ?
   ⛔ Longueurs JUSTES (alVerifier) : 450 px/m (le poster de 1 m → 450 px ; un autocollant de 1 cm → 4,5 px : la bande de 100 fait 450 × 4,5 px),
   250 px/m (le tapis de 2 m × 1 m). Le gros autocollant est montré dans une LOUPE (agrandi).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smC12.
   ============================================================ */
/* Une baleine à bosse (de profil, tête à droite) : (x, y) le centre, L la longueur */
function smC12Baleine(c,x,y,L,T=0){ c.save(); c.translate(x,y); const s=L/600; c.scale(s,s); const K='#3b5b7a', F='#1d3247'; c.lineJoin='round'; c.lineCap='round'; c.strokeStyle=F; c.lineWidth=6;
  c.fillStyle=K; c.beginPath(); c.moveTo(-210,6); c.quadraticCurveTo(-262,-22,-300,-78); c.quadraticCurveTo(-316,-20,-268,14); c.quadraticCurveTo(-310,40,-292,88); c.quadraticCurveTo(-250,50,-206,30); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-232,10); c.quadraticCurveTo(-90,-96,90,-92); c.quadraticCurveTo(250,-84,298,-14); c.quadraticCurveTo(290,52,150,76); c.quadraticCurveTo(-60,92,-232,28); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-92,-72); c.quadraticCurveTo(-92,-104,-122,-108); c.quadraticCurveTo(-126,-76,-140,-58); c.fill(); c.stroke();
  c.fillStyle='#e7eef5'; c.beginPath(); c.moveTo(290,4); c.quadraticCurveTo(200,18,120,24); c.quadraticCurveTo(0,36,-70,74); c.quadraticCurveTo(60,90,150,76); c.quadraticCurveTo(280,56,290,4); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#9fb3c8'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(268-k*14,22+k*12); c.quadraticCurveTo(130,34+k*13,10-k*6,62+k*7); c.stroke(); }
  c.fillStyle='#f1f5f9'; c.strokeStyle=F; c.lineWidth=6; const b=Math.sin(T*2.2)*.12; c.save(); c.translate(96,34); c.rotate(.5+b); c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(-60,90,-96,158); c.quadraticCurveTo(-30,140,22,14); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle=F; for(const [p,q2] of [[170,-72],[200,-62],[228,-48],[252,-32],[190,-44],[222,-28]]){ c.beginPath(); c.arc(p,q2,6,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(168,-4,13,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(171,-3,7.5,0,7); c.fill(); c.restore(); }
/* Un chien assis de profil (tête à gauche), pattes sur yBas ; la queue remue */
function smC12Chien(c,x,yBas,s=1,coul='#c08550',T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=4;
  c.beginPath(); c.ellipse(30,-55,52,42,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-14,-60,26,60,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(52,-30,34,30,10); c.fill(); c.stroke();
  const q=Math.sin(T*3)*.25; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(78,-70); c.quadraticCurveTo(108,-96,104+Math.cos(q)*10,-120); c.stroke(); c.lineWidth=4;
  c.beginPath(); c.ellipse(-12,-112,34,30,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-40,-104,18,12,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-56,-106,6,0,7); c.fill(); c.beginPath(); c.arc(-18,-120,5,0,7); c.fill();
  c.fillStyle='#8c5a2b'; c.beginPath(); c.ellipse(6,-128,12,26,.5,0,7); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-26,-86); c.lineTo(10,-82); c.stroke(); c.restore(); }
/* Un autocollant (carré jaune, petite étoile) : coin (x, y), côté u */
function smC12Autocollant(c,x,y,u){ c.save(); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=Math.max(1,u*.06); c.beginPath(); c.roundRect(x,y,u,u,u*.12); c.fill(); c.stroke();
  if(u>20){ c.fillStyle='#e67700'; c.beginPath(); for(let k=0;k<10;k++){ const r=k%2?u*.14:u*.32, a=-Math.PI/2+k*Math.PI/5; const px=x+u/2+Math.cos(a)*r, py=y+u/2+Math.sin(a)*r; k?c.lineTo(px,py):c.moveTo(px,py); } c.closePath(); c.fill(); }
  c.restore(); }

FILMS['aire-convertir']=function(outils){
  const DUR={'00-accroche':13.825,'01-rater':5.335,'02-question':15.045,'02b-reponse':8.35,'03-ouf':5.035,'04-commentaire':9.055,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A et B) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(7)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, N=' ', SF='rgba(0,0,0,0)';
  const KP=450, PX=60, PY=90, PA=KP, U=KP/100, KT=250;
  alVerifier(KP,[[PA,1,'poster 1 m'],[U,.01,'autocollant 1 cm'],[100*U,1,'bande de 100 autocollants']],'poster'); alVerifier(KT,[[500,2,'tapis 2 m'],[250,1,'tapis 1 m']],'tapis');
  const lisse=u=>u*u*(3-2*u);
  /* le poster : la mer, la baleine ; puis les autocollants : nR rangées pleines, et n1 autocollants dans la rangée suivante */
  const poster=(c,T,nR=0,n1=0)=>{ c.save(); c.fillStyle='#74c0fc'; c.fillRect(PX,PY,PA,PA);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.lineCap='round'; for(const [wx,wy] of [[110,170],[330,140],[150,470],[380,500],[260,480]]){ c.beginPath(); c.moveTo(wx,wy); c.quadraticCurveTo(wx+18,wy-12,wx+36,wy); c.quadraticCurveTo(wx+54,wy+12,wx+72,wy); c.stroke(); }
    smC12Baleine(c,PX+PA/2,PY+PA/2+10,340,T);
    c.restore();
    for(let j=0;j<Math.min(100,nR+(n1>0?1:0));j++){ const n=j<nR?100:n1; for(let i=0;i<n;i++){ c.fillStyle=(i+j)%2?'#ffd43b':'#fcc419'; c.fillRect(PX+i*U,PY+j*U,U-.6,U-.6); } }
    c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.strokeRect(PX-5,PY-5,PA+10,PA+10); }; /* le cadre est DEHORS : il ne cache pas la 1re rangée */
  const loupe=(c,x,y,u,a)=>{ if(a<=0) return; c.save(); c.globalAlpha=a; smC12Autocollant(c,x-u/2,y-u/2,u);
    c.strokeStyle='#ced4da'; c.lineWidth=7; c.beginPath(); c.arc(x,y,u*.82,0,7); c.stroke();
    c.strokeStyle='#8a5a2b'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x+u*.6,y+u*.6); c.lineTo(x+u*1.05,y+u*1.05); c.stroke(); c.restore(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : le tapis du chien, 2 m² ; combien de dm² ? */
      const x0=278, y0=140, w=2*KT, h=KT;
      c.save(); c.globalAlpha=alAp(T,com,.4);
      c.strokeStyle='#f8f9fa'; c.lineWidth=3; for(let k=0;k<12;k++){ const yy=y0+12+k*(h-24)/11; c.beginPath(); c.moveTo(x0-12,yy); c.lineTo(x0,yy); c.moveTo(x0+w,yy); c.lineTo(x0+w+12,yy); c.stroke(); }
      c.fillStyle='#e03131'; c.fillRect(x0,y0,w,h); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.strokeRect(x0+14,y0+14,w-28,h-28);
      c.strokeStyle='rgba(255,236,153,.7)'; c.lineWidth=4; c.beginPath(); c.moveTo(x0+w/2,y0+40); c.lineTo(x0+w/2+60,y0+h/2); c.lineTo(x0+w/2,y0+h-40); c.lineTo(x0+w/2-60,y0+h/2); c.closePath(); c.stroke();
      smC12Chien(c,x0+w/2+10,y0+h-45,1.3,'#c08550',T); c.restore();
      if(T>=m4(8)) etiqCraie(c,'tapis : 2 m²',528,450,54*alZ(T,m4(8)),JA);
      if(T>=m4(13)) etiqCraie(c,'combien de dm² ?',528,555,50*alZ(T,m4(13)),AL_BLANC);
      tab.maj(); return; }
    if(T>=finTitre){
      const repOuf=T>=finR;
      /* les autocollants posés : la 1re rangée (« 100 autocollants ! »), puis les 100 rangées (réponse) */
      let nR=0, n1=0;
      if(repOuf){ const v=T>=mr(10)?1:lisse(borne01((T-mr(8))/Math.max(.5,mr(10)-mr(8)))); nR=1+Math.floor(99*v); }
      else if(T>=m0(26)){ n1=Math.min(100,Math.floor(100*borne01((T-m0(26))/.9))); if(n1>=100){ nR=1; n1=0; } }
      else if(T>=m0(14)) n1=1;
      poster(c,T,nR,n1);
      if(T>=m0(7)) etiqCraie(c,'1 m',PX+PA/2,46,40*alZ(T,m0(7)),JA,SF);
      if(!repOuf){
        if(T>=m0(7)) etiqCraie(c,'1 m²',790,140,60*alZ(T,m0(7)),'#a5d8ff',SF);
        loupe(c,690,265,70,alAp(T,m0(12),.5));
        if(T>=m0(14)){ etiqCraie(c,'1 cm²',880,265,50*alZ(T,m0(14)),JA,SF);
          if(T<m0(26)){ const p=.5+.5*Math.sin((T-m0(14))*6); c.save(); c.strokeStyle=`rgba(255,212,59,${.5+.5*p})`; c.lineWidth=3; c.beginPath(); c.arc(PX+U/2,PY+U/2,13+3*p,0,7); c.stroke(); c.restore(); } }
        rsLigne(c,T,[{s:'1 m',t:m0(17)},{s:'=',t:m0(19)},{s:'100 cm',t:m0(20),coul:JA}],790,385,48);
        if(T>=m0(26)) etiqCraie(c,'100 autocollants !',790,480,40*alZ(T,m0(26)),T>=m1(2)?RO:JA);
        if(T>=m1(8)){ const p=.5+.5*Math.sin((T-m1(8))*5), a=alAp(T,m1(8),.4); c.save(); c.globalAlpha=a; c.strokeStyle=RO; c.lineWidth=4+2*p; c.strokeRect(PX-11,PY-11,PA+22,U+22);
            c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(560,560); c.quadraticCurveTo(536,330,528,104); c.stroke();
            c.fillStyle=RO; c.beginPath(); c.moveTo(528,92); c.lineTo(518,114); c.lineTo(539,114); c.closePath(); c.fill(); c.restore();
          etiqCraie(c,'une petite bande !',795,580,38*alZ(T,m1(8)),RO); }
        tab.maj(); return; }
      /* la réponse : 100 rangées de 100 ; 100 × 100 = 10 000 */
      if(T>=mr(8)){ const a=alAp(T,mr(8),.4); c.save(); c.globalAlpha=a; c.strokeStyle=JA; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(36,PY+4); c.lineTo(36,PY+PA-4); c.stroke();
        c.fillStyle=JA; for(const [yy,d] of [[PY,1],[PY+PA,-1]]){ c.beginPath(); c.moveTo(36,yy); c.lineTo(27,yy+16*d); c.lineTo(45,yy+16*d); c.closePath(); c.fill(); } c.restore(); }
      etiqCraie(c,'1 rangée = 100',790,150,46*alZ(T,finR),JA);
      if(T>=mr(8)) etiqCraie(c,'100 rangées',790,250,46*alZ(T,mr(8)),JA);
      rsLigne(c,T,[{s:'100',t:mr(10)},{s:'×',t:mr(11)},{s:'100',t:mr(12)},{s:'=',t:mr(13)},{s:'10'+N+'000',t:mr(13),coul:OK}],790,370,48);
      if(T>=mr(13)) etiqCraie(c,T>=ouf?'10'+N+'000 autocollants ✓':'10'+N+'000 autocollants',790,460,38*alZ(T,mr(13)),OK);
      if(T>=ouf&&T>=m3(7)){ const a=alAp(T,m3(7),.5); c.save(); c.globalAlpha=a;
        c.fillStyle='#ffd43b'; c.beginPath(); c.arc(670,596,44,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.lineCap='round';
        for(let k=0;k<8;k++){ const an=k*Math.PI/4+T*.4; c.beginPath(); c.moveTo(670+Math.cos(an)*55,596+Math.sin(an)*55); c.lineTo(670+Math.cos(an)*72,596+Math.sin(an)*72); c.stroke(); }
        c.fillStyle='#e9c46a'; c.fillRect(780,676,250,14);
        c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(910,560); c.lineTo(910,678); c.stroke();
        c.fillStyle='#e8590c'; c.beginPath(); c.arc(910,600,88,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(910,512); c.lineTo(880,600); c.lineTo(940,600); c.closePath(); c.fill(); c.restore(); }
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Je couvre mon poster'),a0('de baleine,')),
    ...suiteDe(rat,60,62,[a0('1 mètre carré,'),a0('avec des autocollants')],[a0('de 1 centimètre carré.')],[a0('1 mètre, c’est'),a0('100 centimètres.')],[a0('Donc il me faut'),a0('100 autocollants !')]),
    ...suiteDe(q,60,62,[a1('Hum… après 100 autocollants,')],[a1('il n’y a qu’une petite bande'),a1('en haut du poster !')])];
  qd('Question !');
  const phraseQ=[qd('Combien d’autocollants faut-il'),qd('pour couvrir 1 m² ?')];
  const tq=k=>mq(k)-q;
  const choix=[['10'+N+'000 autocollants',tq(9),tq(10)],['100 autocollants',tq(13),tq(14)],['1'+N+'000 autocollants',tq(16),tq(17)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Une'); const rep=[dr('Une rangée'),dr('de 100 autocollants,')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('et 100 rangées.')],[dr('100 fois 100 :'),dr('10'+N+'000 autocollants.')]),
    ...suiteDe(com,60,62,[a3('10'+N+'000 autocollants…')],[a3('J’aurai fini'),a3('pour les grandes vacances !')]),
    ...suiteDe(f,60,60,[a4('À toi : le tapis de mon chien'),a4('mesure 2 mètres carrés.')],[a4('Combien de décimètres carrés ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['poster : 1 m²'],['autocollants : 1 cm²','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Mon poster de 1 m²\u00a0:<br>100 autocollants\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Les autocollants du poster',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:0,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 (comme les shorts A et B) : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][0]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<rat){ T<m0(26)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(15)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
