/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 03 : « La cour de 30 centimètres » (aire_longueur_unite), ceinture JAUNE, 23/12/2026.
   Voix : manim/voix/6e-longueur-unites-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Le prof dit : la cour mesure 3 décamètres. Ti Margo confond déca et déci : 1 dam = 10 cm, la cour fait 30 cm — sa règle de classe
   (1 m) serait plus longue que la cour. Question → C (10 m). Ouf : 3 dam = 30 m, une vraie cour de foot. Commentaire : un séquoia de 8 dam.
   ⛔ Longueurs JUSTES : 6 px/cm (la cour de 30 cm → 180 px, la règle de 1 m → 600 px) ; 30 px/m pour la vraie cour (30 m → 900 px).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* Une cour de foot vue de dessus : coin (x, y), w × h ; buts aux deux bouts ; ballon au centre */
function smACour(c,x,y,w,h,{ballon=true}={}){ c.fillStyle='#868e96'; c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(2,w*.006); c.beginPath(); c.roundRect(x,y,w,h,Math.min(14,w*.04)); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); c.beginPath(); c.arc(x+w/2,y+h/2,h*.16,0,7); c.stroke();
  for(const [gx,s] of [[x,1],[x+w,-1]]){ c.strokeRect(Math.min(gx,gx+s*w*.08),y+h*.35,w*.08,h*.3); c.fillStyle='#f8f9fa'; c.fillRect(gx-(s>0?w*.012:0),y+h*.4,w*.012,h*.2); }
  if(ballon){ const r=Math.max(5,h*.05); c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=Math.max(1.5,r*.18); c.beginPath(); c.arc(x+w*.42,y+h*.5,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*.42,y+h*.5,r*.38,0,7); c.fill(); } }
/* Une règle de classe (le grand mètre en bois), de x à x + w, épaisseur h : traits tous les 10 cm */
function smAMetre(c,x,y,w,h){ c.fillStyle='#f4d58d'; c.strokeStyle='#a17a2c'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='#3b2a10'; for(let k=1;k<10;k++){ c.lineWidth=k===5?4:2.5; c.beginPath(); c.moveTo(x+w*k/10,y); c.lineTo(x+w*k/10,y+h*(k===5?.6:.4)); c.stroke(); } }
/* Un immeuble vu de face : pied (x à x + w, yBas), hauteur h, n étages de deux fenêtres */
function smAImmeuble(c,x,yBas,w,h,n){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.rect(x,yBas-h,w,h); c.fill(); c.stroke();
  const eh=h/n; c.fillStyle='#74c0fc'; for(let k=0;k<n;k++) for(const f of [.18,.58]) c.fillRect(x+w*f,yBas-h+k*eh+eh*.25,w*.24,eh*.5); }
/* Un séquoia géant : pied du tronc en (x, yBas), haut à yHaut */
function smASequoia(c,x,yBas,yHaut){ const H=yBas-yHaut; c.fillStyle='#8c3b1e'; c.strokeStyle='#4a1d0c'; c.lineWidth=4;
  c.beginPath(); c.moveTo(x-46,yBas); c.lineTo(x-20,yHaut+H*.15); c.lineTo(x+20,yHaut+H*.15); c.lineTo(x+46,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#2b8a3e'; c.strokeStyle='#14521f'; for(let k=0;k<5;k++){ const yy=yHaut+H*(.05+k*.15), w=70+k*34; c.beginPath(); c.moveTo(x,yy-H*.08); c.lineTo(x+w,yy+H*.1); c.lineTo(x-w,yy+H*.1); c.closePath(); c.fill(); c.stroke(); } }

FILMS['longueur-unites']=function(outils){
  const DUR={'00-accroche':14.635,'01-rater':6.12,'02-question':13.335,'02b-reponse':9.265,'03-ouf':6.495,'04-commentaire':8.335,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici) : le bureau et la plante étaient coupés par les bords ; réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);   /* plante petite, posée au pied du mur, à droite de la queue (relecture : la queue passait devant) */
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(9)-.08, finR=mr(10)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, OR=AL_ECART, BL=AL_BAR_T;
  const KP=6, KG=30;
  alVerifier(KP,[[180,30,'cour de 30 cm'],[600,100,'règle de 1 m']],'cour petite'); alVerifier(KG,[[900,30,'cour de 30 m']],'cour vraie');

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un séquoia géant de 8 décamètres */
      /* à l'échelle : 80 m de haut (630 px) ; l'immeuble de 8 étages (≈ 24 m) fait 189 px */
      /* repère lisible, à la même échelle (7,9 px/m) : un immeuble de 8 étages (24 m → 189 px) au pied du séquoia */
      smASequoia(c,720,700,70); smAImmeuble(c,925,700,80,189,8);
      etiqCraie(c,'8 étages',965,472,34,AL_BLANC);
      if(T>=m4(6)) etiqCraie(c,'8 dam',320,250,84*alZ(T,m4(6)),JA);
      if(T>=m4(10)) etiqCraie(c,'= ? m',320,380,84*alZ(T,m4(10)),OK);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* déca = déci ? 1 dam = 10 cm ; la cour de 30 cm, plus courte que la règle de classe */
      const enRater=T>=rat;
      etiqCraie(c,'la cour : 3 dam',528,70,62*alZ(T,finTitre),JA);
      /* ⛔ avant la question, rien n'est barré ni rougi : « 1 dam = 10 cm » est le choix A (seul le doute de Ti Margo se voit) */
      rsLigne(c,T,[{s:'déca',t:m0(9),coul:OR},{s:'=',t:m0(12),coul:AL_BLANC},{s:'déci',t:m0(10),coul:BL},{s:'?',t:m0(12),coul:AL_BLANC}],528,190,84);
      rsLigne(c,T,[{s:'1 dam',t:m0(13)},{s:'=',t:m0(15)},{s:'10 cm',t:m0(16),coul:AL_BLANC}],528,310,84);
      if(T>=m0(21)){ const x=780, y=410; smACour(c,x,y,30*KP,20*KP); etiqCraie(c,'30 cm',x+15*KP,y-30,52*alZ(T,m0(21)),AL_BLANC); }
      if(enRater&&T>=m1(2)){ smAMetre(c,420,560,100*KP,40); etiqCraie(c,'ma règle : 1 m',720,650,52*alZ(T,m1(2)),JA); }
      if(enRater&&T>=m1(16)) etiqCraie(c,'du foot là-dessus ?',420,450,50*alZ(T,m1(16)),RO); }
    if(T>=finR&&T<com){ if(T<ouf){ /* la réponse au tableau : déca = 10, 1 dam = 10 m ; déci : 1 dm = 10 cm */
        rsLigne(c,T,[{s:'déca',t:finR,coul:OR},{s:'= 10',t:finR,coul:OR}],528,90,80);
        rsLigne(c,T,[{s:'1 dam',t:finR},{s:'=',t:finR},{s:'10 m',t:finR,coul:OK},{s:'✓',t:finR,coul:OK}],528,210,84);
        rsLigne(c,T,[{s:'1 dm',t:mr(12),coul:BL},{s:'=',t:mr(14)},{s:'10 cm',t:mr(15),coul:BL}],528,360,84);
        if(T>=mr(12)) etiqCraie(c,'déca ≠ déci',528,490,70*alZ(T,mr(12)),JA); }
      else { /* ouf : 3 dam = 30 m ; une vraie cour de foot, à l'échelle */
        rsLigne(c,T,[{s:'3 dam',t:m3(0)},{s:'=',t:m3(2)},{s:'30 m',t:m3(2),coul:OK}],528,70,80);
        if(T>=m3(2)){ smACour(c,78,150,30*KG,14*KG); /* joueurs à l'échelle : 1,6 m × 30 px/m = 48 px (rsJoueur : 121 px à s = 1) */
          for(const [x,y,mc] of [[300,440,'#e03131'],[730,420,'#1c7ed6'],[560,530,'#fab005']]) rsJoueur(c,x,y,48/121,{maillot:mc}); }
        if(T>=m3(4)) etiqCraie(c,'une vraie cour de foot !',528,200,52*alZ(T,m3(4)),OK);
        if(T>=m3(9)) etiqCraie(c,'Ouf !',800,650,76*alZ(T,m3(9)),OK); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Salut !'),a0('Mon prof dit :'),a0('la cour mesure 3 décamètres.')),
    ...suiteDe(rat,60,62,[a0('Déca, déci, c’est pareil !')],[a0('1 décamètre,'),a0('c’est 10 centimètres.')],[a0('La cour mesure 30 centimètres !')]),
    ...suiteDe(q,60,62,[a1('Hum… ma règle de classe serait'),a1('plus longue que la cour ?')],[a1('Et on y joue au foot !')])];
  qd('Question !');
  const phraseQ=[qd('1 décamètre,'),qd('c’est combien ?')];
  const tq=k=>mq(k)-q;
  const choix=[['10 cm',tq(5),tq(6)],['1 cm',tq(8),tq(9)],['10 m',tq(11),tq(12)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Déca'); const rep=[dr('Déca, c’est 10 :'),dr('1 décamètre égale 10 mètres.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('C’est le décimètre'),dr('qui fait 10 centimètres.')]),
    ...suiteDe(com,60,62,[a3('3 décamètres : 30 mètres.')],[a3('Une vraie cour de foot.'),a3('Ouf !')]),
    ...suiteDe(f,60,60,[a4('À toi : un séquoia géant'),a4('mesure 8 décamètres.')],[a4('Combien de mètres ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['1 dam'],['= ? ','#ffd43b']],290,240); /* plus étroite : du jour avec la tête de Ti Margo */
  poserMiniature(outils,acc+1,'Déca, déci\u00a0:<br>c’est pareil\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'La cour de 30 cm',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) — la propriété CSS scale compense */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][2]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<rat){ T<m0(18)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(11)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
