/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 07 : « Le cœur en ficelle » (aire_perimetre_comprendre), ceinture BLANCHE, 24/12/2026.
   Voix : manim/voix/6e-perimetre-comprendre-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo fait un cœur avec 30 cm de ficelle, la tend en carré et croit qu'il faut plus de ficelle. Question → B (30 cm).
   Ouf : la même ficelle fait une étoile, toujours 30 cm de tour. Commentaire : la ficelle de 36 cm du chaton, en carré.
   ⛔ Ficelle JUSTE : 32 px/cm (30 cm → 960 px de tour, le carré a 240 px de côté) ; 20 px/cm pour la ficelle du chaton (36 cm → 720 px).
   Le cœur, le carré et l'étoile sont la MÊME ligne (mêmes 240 points, même longueur), qui se déforme.
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Une ligne fermée → n points également espacés le long du tour (en partant du premier point) */
function smBEchant(pts,n){ const P=[...pts,pts[0]], L=[0]; for(let k=1;k<P.length;k++) L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));
  const tot=L[L.length-1], res=[]; let j=1; for(let i=0;i<n;i++){ const d=tot*i/n; while(L[j]<d) j++; const v=(d-L[j-1])/Math.max(1e-9,L[j]-L[j-1]);
    res.push([P[j-1][0]+(P[j][0]-P[j-1][0])*v,P[j-1][1]+(P[j][1]-P[j-1][1])*v]); } return res; }
const smBTour=pts=>{ let s=0; for(let k=0;k<pts.length;k++){ const a=pts[k], b=pts[(k+1)%pts.length]; s+=Math.hypot(b[0]-a[0],b[1]-a[1]); } return s; };
/* Mise à l'échelle : la forme (centrée en 0) prend le tour L, puis le centre (cx, cy) */
function smBALongueur(pts,L,cx,cy){ const k=L/smBTour(pts); return pts.map(([x,y])=>[cx+x*k,cy+y*k]); }
/* Les trois formes, en partant du haut, dans le sens des aiguilles d'une montre */
function smBCoeur(L,cx,cy,n=240){ const raw=[]; for(let i=0;i<800;i++){ const t=i/800*2*Math.PI; raw.push([16*Math.sin(t)**3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))-2]); }
  return smBEchant(smBALongueur(raw,L,cx,cy),n); }
function smBCarre(L,cx,cy,n=240){ const a=L/8; return smBEchant([[cx,cy-a],[cx+a,cy-a],[cx+a,cy+a],[cx-a,cy+a],[cx-a,cy-a]],n); }
function smBEtoile(L,cx,cy,n=240){ const raw=[]; for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, r=i%2?.45:1; raw.push([Math.cos(a)*r,Math.sin(a)*r]); }
  return smBEchant(smBALongueur(raw,L,cx,cy),n); }
/* Une ficelle OUVERTE : droite (de x1 à x2, à la hauteur y), ou le tour d'un carré depuis son coin haut gauche ; n + 1 points (pour se déformer l'une en l'autre) */
function smBDroite(x1,x2,y,n=240){ const res=[]; for(let i=0;i<=n;i++) res.push([x1+(x2-x1)*i/n,y]); return res; }
function smBCarreOuvert(L,cx,cy,n=240){ const a=L/4, x0=cx-a/2, y0=cy-a/2, res=[];
  for(let i=0;i<=n;i++){ const d=L*i/n, k=Math.min(3,Math.floor(d/a)), v=d-k*a;
    res.push(k===0?[x0+v,y0]:k===1?[x0+a,y0+v]:k===2?[x0+a-v,y0+a]:[x0,y0+a-v]); } return res; }
const smBLong=pts=>{ let s=0; for(let k=1;k<pts.length;k++) s+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]); return s; };
const smBMelange=(A,B,u)=>A.map(([x,y],i)=>[x+(B[i][0]-x)*u,y+(B[i][1]-y)*u]);
/* La ficelle : une ligne fermée rose, avec son fil plus clair */
function smBFicelle(c,pts,{coul='#e64980',lw=11,alpha=1,tirets=null,ouvert=false}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.lineJoin='round'; c.lineCap='round'; if(tirets) c.setLineDash(tirets);
  c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); if(!ouvert) c.closePath(); c.stroke();
  if(!tirets){ c.strokeStyle='rgba(255,222,235,.6)'; c.lineWidth=Math.max(2,lw*.25); c.stroke(); } c.restore(); }
/* Un chaton gris assis (vu de face, un peu de profil), pieds sur yBas ; la queue s'enroule à droite */
function smBChaton(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  const G='#adb5bd', B='#495057', q=Math.sin(T*2)*6;
  c.strokeStyle=B; c.lineWidth=16; c.beginPath(); c.moveTo(30,-12); c.quadraticCurveTo(78,-18+q,70,-62+q); c.stroke(); c.strokeStyle=G; c.lineWidth=10; c.stroke();
  c.fillStyle=G; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(0,-42,38,44,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(0,-30,18,26,0,0,7); c.fill();
  c.fillStyle=G; for(const px of [-18,18]){ c.beginPath(); c.ellipse(px,-4,12,7,0,0,7); c.fill(); c.stroke(); }
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*12,-118); c.lineTo(sx*30,-142); c.lineTo(sx*34,-106); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(0,-104,32,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*17,-121); c.lineTo(sx*27,-134); c.lineTo(sx*29,-114); c.closePath(); c.fill(); }
  for(const ex of [-12,12]){ c.fillStyle='#94d82d'; c.beginPath(); c.ellipse(ex,-108,6,8,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(ex,-108,2,7,0,0,7); c.fill(); }
  c.fillStyle='#e64980'; c.beginPath(); c.moveTo(-5,-96); c.lineTo(5,-96); c.lineTo(0,-90); c.closePath(); c.fill();
  c.strokeStyle=B; c.lineWidth=2; for(const sx of [-1,1]) for(const dy of [-3,4]){ c.beginPath(); c.moveTo(sx*10,-92); c.lineTo(sx*34,-92+dy); c.stroke(); }
  c.restore(); }
/* Une pelote de ficelle rose : centre (x, y), rayon r */
function smBPelote(c,x,y,r){ c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.clip(); c.strokeStyle='rgba(166,30,77,.55)'; c.lineWidth=3; for(const a of [-.6,0,.6,1.2]){ c.beginPath(); c.ellipse(x,y,r*1.05,r*.42,a,0,7); c.stroke(); } c.restore(); }
/* Une paire de ciseaux barrée (« rien coupé ») : centre (x, y) */
function smBCiseaux(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#adb5bd'; c.lineWidth=9; c.lineCap='round';
  c.beginPath(); c.moveTo(-6,-6); c.lineTo(40,-34); c.moveTo(-6,6); c.lineTo(40,34); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=7; for(const sy of [-1,1]){ c.beginPath(); c.arc(-22,sy*14,13,0,7); c.stroke(); } c.restore(); }

FILMS['perimetre-comprendre']=function(outils){
  const DUR={'00-accroche':12.605,'01-douter':5.78,'02-question':15.045,'02b-reponse':10.71,'03-ouf':6.875,'04-commentaire':10.48,'05-abonne':6.1};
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
  const finTitre=m0(8)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  const KF=40, LF=30*KF, KC=18, LC=36*KC, CX=600, CY=330;
  const COEUR=smBCoeur(LF,CX,CY), CARRE=smBCarre(LF,CX,CY), ETOILE=smBEtoile(LF,CX,CY), GRAND=smBCarre(LF*1.5,CX,CY);
  alVerifier(KF,[[smBTour(COEUR),30,'cœur 30 cm'],[smBTour(CARRE),30,'carré 30 cm'],[smBTour(ETOILE),30,'étoile 30 cm'],[LF/4,7.5,'côté 7,5 cm']],'ficelle');  /* 40 px/cm : le tour 1 200 px, le carré 300 px de côté */
  const D36=smBDroite(380,380+LC,470), C36=smBCarreOuvert(LC,700,300);
  alVerifier(KC,[[smBLong(D36),36,'ficelle du chaton 36 cm'],[smBLong(C36),36,'carré du chaton 36 cm'],[LC/4,9,'côté 9 cm']],'chaton');  /* 18 px/cm : 36 cm → 648 px */
  const cote=(c,txt,y,coul=JA,t=null,T=0)=>etiqCraie(c,txt,CX,y,62*(t==null?1:alZ(T,t)),coul);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : la ficelle de 36 cm du chaton, tendue en carré */
      smBChaton(c,105,560,1.9,T); smBPelote(c,330,478,48);
      const u=T>=m4(13)?borne01((T-m4(12))/.9):0, pts=smBMelange(D36,C36,u);
      if(T>=m4(4)) smBFicelle(c,pts,{alpha:alAp(T,m4(4),.4),ouvert:true});
      if(T>=m4(6)&&u<.05) etiqCraie(c,'36 cm',380+LC/2,390,62*alZ(T,m4(6)),JA,'rgba(0,0,0,0)');
      if(u>=1) etiqCraie(c,'tour : 36 cm',720,465,58,JA);
      if(T>=m4(17)) etiqCraie(c,'un côté : ? cm',740,560,60*alZ(T,m4(17)),AL_BLANC);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* le cœur, puis le carré ; Ti Margo croit qu'un carré demande plus de ficelle */
      const u=T>=m0(11)?borne01((T-m0(12))/Math.max(.4,m0(16)-m0(12))):0;
      smBFicelle(c,smBMelange(COEUR,CARRE,u));
      if(T>=m0(9)&&T<m0(17)) etiqCraie(c,'30 cm de ficelle',CX,560,62*alZ(T,m0(9)),JA);
      if(T>=m0(17)&&T<dou){ smBFicelle(c,GRAND,{coul:'#f8f9fa',lw:5,alpha:alAp(T,m0(20),.4),tirets:[14,12]});
        if(T>=m0(20)) etiqCraie(c,'plus grand ?',CX,55,58*alZ(T,m0(20)),AL_BLANC);
        if(T>=m0(25)) etiqCraie(c,'plus de ficelle !',700,622,54*alZ(T,m0(25)),RO); }
      if(T>=dou){ if(T>=m1(4)){ smBCiseaux(c,880,460,1); etiqCraie(c,'rien coupé',880,545,48*alZ(T,m1(4)),RO); }
        if(T>=m1(6)) etiqCraie(c,'rien ajouté',400,545,48*alZ(T,m1(6)),RO);
        if(T>=m1(9)) etiqCraie(c,'la même ficelle !',CX,110,60*alZ(T,m1(9)),JA); } }
    if(T>=finR&&T<com){ /* la réponse au tableau : même ficelle, même longueur ; puis ouf : l'étoile, toujours 30 cm */
      if(T<ouf){ const xC=300, xQ=820, dC=smBCoeur(LF*.8,xC,CY), dQ=smBCarre(LF*.8,xQ,CY);
        smBFicelle(c,dC,{lw:10}); smBFicelle(c,dQ,{lw:10});
        if(T>=mr(9)) ecrire(c,'=',560,CY,110*alZ(T,mr(9)),AL_BLANC);
        if(T>=mr(11)){ etiqCraie(c,'30 cm',xC,545,60*alZ(T,mr(11)),OK,'rgba(0,0,0,0)'); etiqCraie(c,'30 cm',xQ,545,60*alZ(T,mr(11)),OK,'rgba(0,0,0,0)'); }
        if(T>=mr(15)) etiqCraie(c,'le cœur',xC,115,52*alZ(T,mr(15)),AL_BLANC);
        if(T>=mr(19)) etiqCraie(c,'le carré',xQ,115,52*alZ(T,mr(19)),AL_BLANC); }
      else { const u=borne01((T-m3(3))/Math.max(.4,m3(7)-m3(3)));
        smBFicelle(c,smBMelange(CARRE,ETOILE,u));
        if(T>=m3(10)) etiqCraie(c,'30 cm de tour ✓',CX,560,62*alZ(T,m3(10)),OK); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Je fais un cœur'),a0('avec une ficelle')),
    ...suiteDe(dou,60,62,[a0('de 30 centimètres.')],[a0('Maintenant, je la tends'),a0('en carré.')],[a0('Un carré, c’est plus grand :'),a0('il me faut plus de ficelle !')]),
    ...suiteDe(q,60,62,[a1('Hum… je n’ai rien coupé,'),a1('rien ajouté.')],[a1('C’est la même ficelle !')])];
  qd('Question !');
  const phraseQ=[qd('Quel est le périmètre'),qd('du carré ?')];
  const tq=k=>mq(k)-q;
  const choix=[['plus de 30 cm',tq(7),tq(8)],['30 cm',tq(12),tq(13)],['moins de 30 cm',tq(15),tq(16)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Le'); const rep=[dr('Le tour, c’est la ficelle.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Même ficelle, même longueur :'),dr('30 centimètres,')],[dr('pour le cœur'),dr('comme pour le carré.')]),
    ...suiteDe(com,60,62,[a3('Avec ma ficelle,'),a3('je fais même une étoile.')],[a3('Et toujours'),a3('30 centimètres de tour !')]),
    ...suiteDe(f,60,60,[a4('À toi : avec la ficelle'),a4('de 36 centimètres du chaton,')],[a4('je fais un carré.'),a4('Combien mesure un côté ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['cœur : 30 cm'],['carré : ? cm','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'En carré, il faut<br>plus de ficelle ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le cœur en ficelle',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dou,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 (comme les shorts A) : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][1]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dou){ T<m0(17)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(18)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
