/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 08 : « Le cadre à deux bords » (aire_perimetre_carre), ceinture JAUNE, 24/12/2026.
   Voix : manim/voix/6e-perimetre-carre-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo encadre la photo de son poisson rouge (carré de 15 cm) et achète 30 cm de baguette (2 × 15) : le haut et le bas seulement.
   Question → A (4 × 15 = 60 cm ; 225 = 15 × 15, une aire). Ouf : le cadre complet, le poisson fait des bulles. Commentaire : un nichoir de 18 cm.
   ⛔ Longueurs JUSTES : 16 px/cm (la photo 15 cm → 240 px, la baguette 30 cm → 480 px, le nichoir 18 cm → 288 px).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Un poisson rouge de profil, centre (x, y), tête à droite ; T fait onduler la queue */
function smBPoissonRouge(c,x,y,s=1,T=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const q=Math.sin(T*5)*.18;
  c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=3;
  c.save(); c.translate(-36,0); c.rotate(q); c.beginPath(); c.moveTo(0,0); c.lineTo(-34,-24); c.quadraticCurveTo(-24,0,-34,24); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.ellipse(0,0,44,28,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-8,-26); c.quadraticCurveTo(6,-46,22,-24); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(24,-6,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(26,-6,4,0,7); c.fill();
  c.strokeStyle='#c2410c'; c.beginPath(); c.arc(36,6,6,.2,1.6); c.stroke(); c.restore(); }
/* La photo du poisson rouge (sans cadre) : coin (x, y), côté a ; bulles = 0 → 1 (elles montent) */
function smBPhoto(c,x,y,a,T=0,bulles=0){ c.save(); c.fillStyle='#a5d8ff'; c.fillRect(x,y,a,a); c.beginPath(); c.rect(x,y,a,a); c.clip();
  c.fillStyle='#e9d8a6'; c.fillRect(x,y+a*.82,a,a*.18); c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.lineCap='round';
  for(const k of [.15,.25,.85]){ c.beginPath(); c.moveTo(x+a*k,y+a*.86); c.quadraticCurveTo(x+a*k+14*Math.sin(T*2+k*9),y+a*.62,x+a*k,y+a*.45); c.stroke(); }
  smBPoissonRouge(c,x+a*.52,y+a*.52,a/200,T);
  if(bulles>0){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=3; for(let k=0;k<5;k++){ const v=(bulles*1.6+k*.22)%1, bx=x+a*.78+Math.sin(T*3+k)*8, by=y+a*.45-v*a*.42; c.beginPath(); c.arc(bx,by,5+k*1.6,0,7); c.stroke(); } }
  c.restore(); }
/* Un morceau de baguette (bois), centré en (x, y), de longueur L, tourné de r */
function smBMorceau(c,x,y,L,h=24,r=0,coul='#d9a066'){ c.save(); c.translate(x,y); c.rotate(r); rsBois(c,-L/2,-h/2,L,h,{coul,veines:false}); c.restore(); }
/* Un nichoir vu de face : le corps carré (coin x, y ; côté a), le toit, le trou rond, une mésange posée sur le toit */
function smBNichoir(c,x,y,a,T=0){ rsBois(c,x,y,a,a,{coul:'#c08552'});
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(x-24,y+4); c.lineTo(x+a/2,y-a*.42); c.lineTo(x+a+24,y+4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#2b1a0a'; c.beginPath(); c.arc(x+a/2,y+a*.42,a*.12,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x+a/2,y+a*.62); c.lineTo(x+a/2,y+a*.74); c.stroke();
  /* la mésange, posée sur la pente droite du toit */
  const bx=x+a*.78, by=y-a*.2; c.save(); c.translate(bx,by); c.fillStyle='#ffd43b'; c.strokeStyle='#5c3d00'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,-18,22,16,-.2,0,7); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(-10,-20,14,9,-.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(14,-34,12,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(16,-34,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(18,-35,2.5,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(25,-34); c.lineTo(33,-31); c.lineTo(25,-29); c.closePath(); c.fill(); c.restore(); }

FILMS['perimetre-carre']=function(outils){
  const DUR={'00-accroche':13.4,'01-rater':6.035,'02-question':15.345,'02b-reponse':12.65,'03-ouf':7.31,'04-commentaire':10.615,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(13)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  const KC=20, a=15*KC, X0=528-a/2, Y0=118, CY=Y0+a/2, XB=528-a, YB=590;
  alVerifier(KC,[[a,15,'photo 15 cm'],[2*a,30,'baguette 30 cm'],[18*KC,18,'nichoir 18 cm']],'cadre');
  /* les 4 places des morceaux autour de la photo : haut, bas, gauche, droite */
  const PL=[[528,Y0,0],[528,Y0+a,0],[X0,CY,Math.PI/2],[X0+a,CY,Math.PI/2]];
  const lisse=u=>u*u*(3-2*u);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un nichoir carré de 18 cm ; le ruban fait le tour */
      const n=18*KC, x=528-n/2, y=190; smBNichoir(c,x,y,n,T);
      if(T>=m4(6)){ rsCote(c,x,x+n,y+n+42,'',{u:alAp(T,m4(6),.4),coul:JA}); etiqCraie(c,'18 cm',528,y+n+42,54*alZ(T,m4(6)),JA); /* fond sombre : la flèche est coupée autour du texte */ }
      if(T>=m4(13)){ c.save(); c.strokeStyle='#e64980'; c.lineWidth=9; c.setLineDash([16,10]); c.strokeRect(x-8,y-8,n+16,n+16); c.restore(); }
      if(T>=m4(13)){ etiqCraie(c,'le ruban :',885,360,50*alZ(T,m4(13)),AL_BLANC); etiqCraie(c,'? cm',885,430,56*alZ(T,m4(13)),'#e64980','rgba(0,0,0,0)'); }
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* la photo, la baguette de 30 cm ; le haut et le bas seulement */
      smBPhoto(c,X0,Y0,a,T);
      if(T>=m0(15)) etiqCraie(c,'15 cm',528,Y0-50,56*alZ(T,m0(15)),JA,'rgba(0,0,0,0)');
      const u=T>=rat?lisse(borne01((T-m1(3))/Math.max(.4,m1(7)-m1(3)))):0;
      if(T>=m0(17)){ const al=alAp(T,m0(17),.4); c.save(); c.globalAlpha=al;
        /* le morceau du haut contourne la photo (il monte à gauche, puis glisse à sa place) ; celui du bas monte tout droit sous la photo */
        const u1=lisse(Math.min(1,u*3)), u2=lisse(borne01(u*3-1)), u3=lisse(borne01(u*3-2)), XD=X0-a/2-30, xh=XB+a/2+(XD-(XB+a/2))*u1+(528-XD)*u3, yh=YB+(Y0-YB)*u2;
        smBMorceau(c,xh,yh,a-(T>=m0(22)?3:0)); smBMorceau(c,XB+1.5*a+(528-(XB+1.5*a))*u,YB+(Y0+a-YB)*u,a-(T>=m0(22)?3:0)); c.restore(); }
      if(T>=m0(18)&&u<.05) alProg(c,[[m0(18),'30 cm'],[m0(22),'30 cm = 2 × 15']],T,528,YB-70,56,JA);
      if(T>=m1(10)){ c.save(); c.strokeStyle=RO; c.lineWidth=7; c.setLineDash([12,10]); c.beginPath(); c.moveTo(X0,Y0+14); c.lineTo(X0,Y0+a-14); c.moveTo(X0+a,Y0+14); c.lineTo(X0+a,Y0+a-14); c.stroke(); c.restore();
        etiqCraie(c,'?',X0-60,CY,70*alZ(T,m1(10)),RO,'rgba(0,0,0,0)'); etiqCraie(c,'?',X0+a+60,CY,70*alZ(T,m1(10)),RO,'rgba(0,0,0,0)'); }
      if(T>=m1(15)) etiqCraie(c,'que 2 bords !',528,560,62*alZ(T,m1(15)),RO); }
    if(T>=finR&&T<com){ /* la réponse au tableau ; puis ouf : le cadre complet, le poisson fait des bulles */
      smBPhoto(c,X0,Y0,a,T,T>=m3(13)?(T-m3(13))/2.2:0);
      PL.forEach(([x,y,rr],i)=>smBMorceau(c,x,y,a+24,24,rr,i<2?'#d9a066':'#b5e48c'));
      if(T<ouf){ rsLigne(c,T,[{s:'4',t:mr(7)},{s:'×',t:mr(8)},{s:'15',t:mr(9)},{s:'=',t:mr(10)},{s:'60 cm',t:mr(10),coul:OK}],528,500,54);
        if(T>=mr(12)){ c.save(); c.globalAlpha=.45; c.fillStyle=RO; c.fillRect(X0+12,Y0+12,a-24,a-24); c.restore(); }
        rsLigne(c,T,[{s:'225',t:mr(12),coul:RO},{s:'=',t:mr(14),coul:RO},{s:'15',t:mr(15),coul:RO},{s:'×',t:mr(16),coul:RO},{s:'15',t:mr(17),coul:RO}],528,566,46);
        if(T>=mr(18)) etiqCraie(c,T>=mr(20)?'une aire, pas un tour !':'une aire',528,626,38*alZ(T,mr(18)),RO); }
      else { if(T>=m3(0)) etiqCraie(c,'60 cm ✓',528,500,70*alZ(T,m3(0)),OK);
        if(T>=m3(14)) etiqCraie(c,'des bulles de joie !',688,625,54*alZ(T,m3(14)),AL_BLANC); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,m0(6)-.05,330,58,a0('Salut ! Je fabrique'),a0('un cadre carré')),
    groupe(m0(6)-.05,finTitre,330,58,a0('pour la photo'),a0('de mon poisson rouge.')),
    ...suiteDe(rat,60,62,[a0('Le côté : 15 centimètres.')],[a0('J’achète 30 centimètres de baguette :'),a0('2 fois 15 !')]),
    ...suiteDe(q,60,62,[a1('Hum… j’ai fait le haut et le bas…'),a1('mais les côtés ?')],[a1('Mon cadre n’a que deux bords !')])];
  qd('Question !');
  const phraseQ=[qd('Quelle longueur'),qd('de baguette fallait-il ?')];
  const tq=k=>mq(k)-q;
  const choix=[['60 cm',tq(6),tq(7)],['30 cm',tq(9),tq(10)],['225 cm',tq(12),tq(13)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Un'); const rep=[dr('Un carré a 4 côtés :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('4 fois 15,'),dr('60 centimètres.')],[dr('Et 225, c’est 15 fois 15 :'),dr('une aire, pas un tour.')]),
    ...suiteDe(com,60,62,[a3('60 centimètres, et mon poisson rouge'),a3('a enfin un cadre complet.')],[a3('Il fait des bulles de joie !')]),
    ...suiteDe(f,60,60,[a4('À toi : un nichoir carré'),a4('a 18 centimètres de côté.')],[a4('Quelle longueur de ruban'),a4('faut-il pour en faire le tour ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['côté : 15 cm'],['baguette : ? cm','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Un cadre de 15 cm :<br>30 cm de baguette ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le cadre à deux bords',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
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
      else if(T<rat){ T<m0(17)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(20)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
