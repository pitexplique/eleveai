/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 10 : « Le filet des fraises » (aire_perimetre_probleme), ceinture JAUNE, 24/12/2026.
   Voix : manim/voix/6e-perimetre-probleme-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Les merles mangent les fraises de Ti Margo : un filet autour du carré de 3 m (4 × 3 = 12 m), rouleaux de 5 m ; 12 ÷ 5 = 2 et un bout → il en prend 2.
   2 rouleaux = 10 m : il manque 2 m, un merle entre par le trou. Question → B (3 rouleaux). Commentaire : un enclos à poules 9 m × 7 m, rouleaux de 10 m.
   ⛔ Longueurs JUSTES : 100 px/m (le carré de fraises 3 m → 300 px ; le filet de 10 m couvre 1000 px des 1200 px du tour), 55 px/m (l'enclos).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smB.
   ============================================================ */
/* Un merle de profil, pattes sur yBas, bec du côté dir (1 = droite) ; picore = la tête plonge */
function smBMerle(c,x,yBas,s=1,dir=1,T=0,picore=false){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineJoin='round'; c.lineCap='round';
  const p=picore?Math.max(0,Math.sin(T*6))*14:0;
  c.strokeStyle='#e8590c'; c.lineWidth=3; for(const px of [-6,6]){ c.beginPath(); c.moveTo(px,-18); c.lineTo(px,0); c.lineTo(px+7,0); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(-26,-34); c.lineTo(-58,-46); c.lineTo(-54,-30); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(-4,-34,30,19,-.15,0,7); c.fill();
  c.beginPath(); c.arc(24,-50+p,14,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(35,-54+p); c.lineTo(52,-49+p); c.lineTo(35,-45+p); c.closePath(); c.fill();
  c.strokeStyle='#fab005'; c.lineWidth=2.5; c.beginPath(); c.arc(28,-53+p,5,0,7); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(29,-53+p,2,0,7); c.fill();
  c.restore(); }
/* Une fraise : centre (x, y), taille r */
function smBFraise(c,x,y,r=14){ c.save(); c.fillStyle='#e03131'; c.strokeStyle='#a51111'; c.lineWidth=2; c.beginPath(); c.moveTo(x-r,y-r*.4); c.quadraticCurveTo(x,y-r*1.1,x+r,y-r*.4); c.quadraticCurveTo(x+r*.8,y+r*.7,x,y+r*1.2); c.quadraticCurveTo(x-r*.8,y+r*.7,x-r,y-r*.4); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; for(const [dx,dy] of [[-.4,0],[.3,-.05],[0,.45],[-.15,.85],[.35,.5]]){ c.beginPath(); c.arc(x+dx*r,y+dy*r,1.8,0,7); c.fill(); }
  c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(x-r*.7,y-r*.6); c.lineTo(x,y-r*.9); c.lineTo(x+r*.7,y-r*.6); c.lineTo(x,y-r*.3); c.closePath(); c.fill(); c.restore(); }
/* Le carré de fraises vu de dessus : coin (x, y), côté a */
function smBCarreFraises(c,x,y,a){ c.save(); c.fillStyle='#8a5a2b'; c.fillRect(x,y,a,a); c.fillStyle='#69db7c';
  for(let i=0;i<3;i++) for(let j=0;j<3;j++){ const cx=x+a*(i+.5)/3, cy=y+a*(j+.5)/3; c.beginPath(); c.arc(cx,cy,a*.12,0,7); c.fill(); }
  c.restore(); for(let i=0;i<3;i++) for(let j=0;j<3;j++) smBFraise(c,x+a*(i+.5)/3+10,y+a*(j+.5)/3+12,10); }
/* Un rouleau de filet (de côté) : centre (x, y), hauteur h */
function smBRouleau(c,x,y,h=70){ const w=h*.75; c.save(); c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,4); c.fill(); c.stroke();
  c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=2; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.clip();
  for(let k=-h;k<w+h;k+=12){ c.beginPath(); c.moveTo(x-w/2+k,y-h/2); c.lineTo(x-w/2+k-h,y+h/2); c.moveTo(x-w/2+k-h,y-h/2); c.lineTo(x-w/2+k,y+h/2); c.stroke(); }
  c.restore(); c.save(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(x+w/2,y,8,h/2,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une ligne brisée tracée de u = 0 à 1 (fermée) */
function smBPoly(c,pts,u=1,coul=TOUR,lw=12,ferme=true,tirets=null){ if(u<=0) return; u=Math.min(1,u); const P=ferme?[...pts,pts[0]]:pts;
  let tot=0; for(let k=1;k<P.length;k++) tot+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]); let reste=tot*u;
  c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(tirets) c.setLineDash(tirets); c.beginPath(); c.moveTo(P[0][0],P[0][1]);
  for(let k=1;k<P.length&&reste>0;k++){ const [ax,ay]=P[k-1],[bx,by]=P[k], l=Math.hypot(bx-ax,by-ay), v=Math.min(1,reste/l); c.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v); reste-=l; }
  c.stroke(); c.restore(); }
/* Une poule de profil, pattes sur yBas, bec du côté dir */
function smBPoule(c,x,yBas,s=1,dir=1){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#e8590c'; c.lineWidth=3; for(const px of [-8,8]){ c.beginPath(); c.moveTo(px,-20); c.lineTo(px,0); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.ellipse(-4,-42,34,26,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-34,-50); c.lineTo(-50,-74); c.lineTo(-30,-62); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(26,-66,15,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(22,-82,6,0,7); c.arc(30,-81,6,0,7); c.fill(); c.beginPath(); c.ellipse(36,-56,4,7,0,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(39,-68); c.lineTo(52,-64); c.lineTo(39,-60); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(30,-69,2.5,0,7); c.fill(); c.restore(); }

FILMS['perimetre-probleme']=function(outils){
  const DUR={'00-accroche':20.205,'01-rater':7.18,'02-question':12.54,'02b-reponse':10.1,'03-ouf':7.005,'04-commentaire':12.395,'05-abonne':6.1};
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
  const finTitre=m0(6)-.08, finR=mr(13)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  const KF=100, a=3*KF, X0=380, Y0=100, KE=55;
  alVerifier(KF,[[a,3,'carré 3 m'],[4*a*10/12,10,'filet 10 m'],[2*KF,2,'trou 2 m']],'fraises'); alVerifier(KE,[[495,9,'enclos 9 m'],[385,7,'enclos 7 m']],'enclos');
  /* le tour, en partant du coin en haut à gauche, dans le sens des aiguilles d'une montre : haut, droite, bas, gauche (le trou reste en haut à gauche) */
  const TOURF=[[X0,Y0],[X0+a,Y0],[X0+a,Y0+a],[X0,Y0+a]];
  const lisse=u=>u*u*(3-2*u);
  const filet=(c,u)=>smBPoly(c,TOURF,u,'#f8f9fa',10,true,[5,6]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un enclos à poules 9 m × 7 m ; rouleaux de 10 m */
      const x0=230, y0=100, w=9*KE, h=7*KE;
      c.fillStyle='#94d82d'; c.fillRect(x0,y0,w,h); c.strokeStyle='#ced4da'; c.lineWidth=7; c.setLineDash([6,6]); c.strokeRect(x0,y0,w,h); c.setLineDash([]);
      smBPoule(c,x0+150,y0+220,1.2,1); smBPoule(c,x0+340,y0+290,1.1,-1);
      if(T>=m4(7)) etiqCraie(c,'9 m',x0+w/2,y0-40,54*alZ(T,m4(7)),JA,'rgba(0,0,0,0)');
      if(T>=m4(10)) etiqCraie(c,'7 m',x0+w+82,y0+h/2,54*alZ(T,m4(10)),JA,'rgba(0,0,0,0)');
      if(T>=m4(16)){ smBRouleau(c,x0+w+70,y0+h+65,74); etiqCraie(c,'rouleaux de 10 m',x0+w/2,y0+h+65,50*alZ(T,m4(18)),AL_BLANC); }
      if(T>=m4(22)) etiqCraie(c,'combien de rouleaux ?',528,646,54*alZ(T,m4(22)),AL_BLANC);
      tab.maj(); return; }
    if(T>=finTitre){
      smBCarreFraises(c,X0,Y0,a);
      if(T>=m0(17)) etiqCraie(c,'3 m',X0+a/2,Y0-44,54*alZ(T,m0(17)),JA,'rgba(0,0,0,0)');
      if(T<finR&&T>=m0(10)&&T<m0(44)) smBPoly(c,TOURF,lisse(borne01((T-m0(10))/1.2)),TOUR,8);
      /* les merles : d'abord sur les fraises ; dès que le filet est posé, dehors ; au « trou », l'un entre par le haut à gauche */
      const pose=T>=m0(44);
      if(!pose){ if(T>=m0(1)){ /* deux merles plus petits, le corps entre deux fraises, le bec juste au-dessus d'une fraise (sans la cacher), la queue dans le cadre */
        smBMerle(c,X0+118,Y0+176,.9,1,T,true); smBMerle(c,X0+203,Y0+272,.8,-1,T+.7,true); } }
      else { const v=T>=m1(9)&&T<finR?lisse(borne01((T-m1(9))/2)):0;
        const mx=230+(X0-96-230)*v, my=420+(Y0+150-420)*v-Math.sin(v*Math.PI)*40; /* il s'arrête juste à gauche du trou, le bec contre le pointillé, sans toucher les plants */
        smBMerle(c,mx,my,1.5,1,T,v>=1); smBMerle(c,X0+a+100,Y0+a+40,1.5,-1,T); } /* 24/12 (mère 6) : bec à ≥ 15 px du filet */
      /* le filet : 2 rouleaux = 10 m sur 12 (de « j'en prends 2 » à la réponse), puis 3 rouleaux : le tour fermé */
      const nb=T>=finR?3:pose?2:0;
      if(nb===2) filet(c,lisse(borne01((T-m0(44))/1))*10/12);
      if(nb===3){ filet(c,10/12+borne01((T-finR)/.8)*2/12); }
      /* le trou */
      if(nb===2&&T>=m1(6)){ c.save(); c.strokeStyle=RO; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.moveTo(X0,Y0+a-KF); c.lineTo(X0,Y0); c.stroke(); c.restore();
        etiqCraie(c,'il manque 2 m',200,60,48*alZ(T,m1(6)),RO); }
      /* les rouleaux de 5 m */
      if(T>=m0(31)){ const n=T>=finR?3:2; for(let k=0;k<n;k++){ c.save(); c.globalAlpha=k<2?alAp(T,m0(31),.4):alAp(T,finR,.4); smBRouleau(c,790+k*80,220,80); c.restore(); }
        etiqCraie(c,'5 m',870,300,50*alZ(T,m0(33)),JA,'rgba(0,0,0,0)'); }
      if(T<ouf){
        rsLigne(c,T,[{s:'4',t:m0(21)},{s:'×',t:m0(22)},{s:'3',t:m0(23)},{s:'=',t:m0(24)},{s:'12 m',t:m0(24),coul:JA}],528,480,60);
        if(T<rat) rsLigne(c,T,[{s:'12',t:m0(35)},{s:'÷',t:m0(36)},{s:'5',t:m0(38)},{s:'=',t:m0(43)},{s:'2',t:m0(43),coul:JA},{s:'et un bout',t:m0(43),coul:JA}],528,570,52);
        else if(T<finR) rsLigne(c,T,[{s:'2 rouleaux',t:m1(1)},{s:'=',t:m1(3)},{s:'10 m',t:m1(3),coul:RO}],528,570,54);
        else rsLigne(c,T,[{s:'3 rouleaux',t:mr(19),coul:OK},{s:'✓',t:mr(19),coul:OK}],528,570,60); }
      else { if(T>=m3(3)) etiqCraie(c,'le tour est fermé ✓',528,490,56*alZ(T,m3(3)),OK,'rgba(0,0,0,0)'); /* 24/12 (mère 6) : sans fond, 10 px plus bas : il ne cache plus les pieds du merle */
        if(T>=m3(10)) etiqCraie(c,'les fraises sont pour moi !',528,570,52*alZ(T,m3(10)),AL_BLANC); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Les merles'),a0('mangent mes fraises !')),
    ...suiteDe(rat,60,62,[a0('Je pose un filet autour'),a0('de mon carré de fraises,')],[a0('de 3 mètres de côté :'),a0('4 fois 3, 12 mètres.')],[a0('Le filet se vend'),a0('en rouleaux de 5 mètres.')],[a0('12 divisé par 5 :'),a0('2, et un petit bout.')],[a0('J’en prends 2 !')]),
    ...suiteDe(q,60,62,[a1('Hum… 2 rouleaux, 10 mètres.')],[a1('Il manque 2 mètres…'),a1('et les merles entrent par le trou !')])];
  qd('Question !');
  const phraseQ=[qd('Combien de rouleaux'),qd('fallait-il ?')];
  const tq=k=>mq(k)-q;
  const choix=[['2 rouleaux',tq(5),tq(6)],['3 rouleaux',tq(8),tq(9)],['12 rouleaux',tq(11),tq(12)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Il'); const rep=[dr('Il faut 12 mètres.'),dr('2 rouleaux, 10 mètres :'),dr('c’est trop peu.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Je prends un rouleau de plus :'),dr('3 rouleaux.')]),
    ...suiteDe(com,60,62,[a3('Avec 3 rouleaux,'),a3('le tour est fermé.')],[a3('Désolé, les merles :'),a3('les fraises sont pour moi !')]),
    ...suiteDe(f,60,60,[a4('À toi : un enclos à poules'),a4('mesure 9 mètres sur 7.')],[a4('Le grillage se vend'),a4('en rouleaux de 10 mètres.')],[a4('Combien de rouleaux faut-il ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['tour : 12 m'],['rouleaux de 5 m : ?','#ffd43b']],296,226);
  poserMiniature(outils,acc+1,'Un filet de 12 m :<br>2 rouleaux de 5 m ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le filet des fraises',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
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
      else if(T<rat){ T<m0(44)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(24)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
