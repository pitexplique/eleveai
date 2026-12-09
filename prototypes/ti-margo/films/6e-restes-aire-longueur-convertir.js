/* ============================================================
   « 6e fin » lot 6 — SHORT 03 : LA CABANE MINUSCULE (aire_longueur_convertir), ceinture blanche, 09/12/2026. SHORT SEUL
   (la paysage « diagonale » de cette micro existe déjà). Outils : films/6e-commun.js + 6e-algebre.js + 6e-restes.js.
   Voix : manim/voix/6e-aire-longueur-convertir-short.json.
   Ti Margo veut une planche de 2,5 m pour sa cabane, convertit 2,5 m = 25 cm (faux) : la planche est grande comme sa main,
   la cabane minuscule. Question → C (250 cm). Réponse : 1 m = 100 cm ; tableau m | dm | cm ; 2,5 × 100 = 250 cm.
   ⛔ Longueurs JUSTES : 1,6 px par cm (250 cm → 400 px, 25 cm → 40 px). Ti Margo couvre le bas gauche (x 150 → 500, y > 600).
   ============================================================ */
FILMS['aire-longueur-convertir']=function(outils){
  const DUR={'00-accroche':13.515,'01-rater':5.505,'02-question':16.97,'02b-reponse':9.38,'03-ouf':7.13,'04-commentaire':9.18,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(7)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX;
  const KC=2.6, W250=250*KC, W25=25*KC;
  alVerifier(KC,[[W250,250,'planche 250 cm'],[W25,25,'planche 25 cm']],'cabane');

  /* L'arbre (à droite) : tronc de x 925 à 985, feuillage en haut */
  function arbre(c,a=1){ c.save(); c.globalAlpha=a; c.fillStyle='#8c6239'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.roundRect(925,120,60,560,10); c.fill(); c.stroke();
    c.fillStyle='#2f9e44'; for(const [x,y,rr] of [[955,90,105],[880,140,70],[1020,150,70],[960,30,80]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); } c.restore(); }
  /* Une cabane posée sur un plancher de largeur w (le bord droit contre le tronc, x 925), plancher à yP ; copains : petits bonshommes dedans */
  function cabane(c,w,yP,{copains=0}={}){ const x0=925-w, h=w*.45; rsBois(c,x0,yP,w,Math.max(8,w*.06),{veines:w>100});
    c.fillStyle='#d9a066'; c.strokeStyle='#7c4a03'; c.lineWidth=Math.max(2,w*.012); c.beginPath(); c.rect(x0+w*.06,yP-h,w*.88,h); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x0,yP-h); c.lineTo(x0+w/2,yP-h-w*.28); c.lineTo(x0+w,yP-h); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#1f3b2c'; c.fillRect(x0+w*.4,yP-h*.75,w*.2,h*.75);
    for(let i=0;i<copains;i++) rsJoueur(c,x0+w*(.2+i*.3),yP-2,w>300?1.25:.75,{maillot:['#1c7ed6','#fab005','#e03131'][i],peau:['#c68e5a','#8d5524','#f1c27d'][i]}); }
  /* Une main ouverte (repère : la planche de 25 cm est grande comme elle) : centre (x, y), largeur ≈ 40 px × s */
  function main(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f1c27d'; c.strokeStyle='#a0522d'; c.lineWidth=2.5;
    c.beginPath(); c.roundRect(-20,-10,40,38,10); c.fill(); c.stroke();
    for(const [dx,h] of [[-16,26],[-6,32],[4,30],[14,24]]){ c.beginPath(); c.roundRect(dx-4,-10-h,9,h+6,4.5); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(26,12,6,14,-.7,0,7); c.fill(); c.stroke(); c.restore(); }
  /* Le tableau de conversion m | dm | cm, avec 2 , 5 | 0 */
  function tableau(c,T,x,y,t0,t2,t5,t0b){ const w=170, h=90; const col=['m','dm','cm'];
    c.strokeStyle=AL_BLANC; c.lineWidth=4; for(let i=0;i<3;i++){ c.strokeRect(x+i*w,y,w,h); c.strokeRect(x+i*w,y+h,w,h); ecrire(c,col[i],x+i*w+w/2,y+h/2,54,AL_BAR_T); }
    if(T>=t2) ecrire(c,'2',x+w/2,y+h*1.5,68,AL_BLANC); if(T>=t2) ecrire(c,',',x+w-12,y+h*1.5+14,68,AL_ECART);
    if(T>=t5) ecrire(c,'5',x+w*1.5,y+h*1.5,68,AL_BLANC); if(T>=t0b) ecrire(c,'0',x+w*2.5,y+h*1.5,68*Math.min(1.1,alZ(T,t0b)),OK); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : une corde d'escalade de 3,2 m */
      c.strokeStyle='#fab005'; c.lineWidth=12; c.lineCap='round'; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(260,300,150-i*16,95-i*10,0,0,7); c.stroke(); }
      c.strokeStyle='#e03131'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.ellipse(260,300,150,95,0,0,7); c.stroke(); c.setLineDash([]);
      if(T>=m4(6)) etiqCraie(c,'3,2 m',720,250,76*alZ(T,m4(6)),JA);
      if(T>=m4(8)) etiqCraie(c,'= ? cm',720,380,76*alZ(T,m4(8)),OK);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* l'arbre, la planche qu'il faut (2,5 m), la conversion fausse, la planche minuscule */
      arbre(c,alAp(T,finTitre,.5));
      const enRater=T>=reg, X0=925-W250;
      c.strokeStyle=JA; c.lineWidth=5; c.setLineDash([16,12]); c.strokeRect(X0,200,W250,46); c.setLineDash([]);
      if(T>=m0(13)) etiqCraie(c,'il faut 2,5 m',X0+W250/2,150,58*alZ(T,m0(13)),JA);
      if(T>=m0(15)) ecrire(c,'je convertis :',470,410,58*alZ(T,m0(15)),AL_BLANC);
      const W=rsLigne(c,T,[{s:'2,5 m',t:m0(17)},{s:'=',t:m0(19)},{s:'25 cm',t:m0(20),coul:enRater?RO:AL_BLANC}],470,500,74);
      if(T>=m1(8)) alBarreTrait(c,T,m1(8),470,500,W+30);
      if(T>=m0(23)){ rsBois(c,X0,275,W25,42,{veines:false}); }
      if(enRater){ main(c,X0-75,300,1.5);
        if(T>=m1(4)) etiqCraie(c,'25 cm = une main !',640,295,50*alZ(T,m1(4)),RO);
        if(T>=m1(9)){ cabane(c,W25*1.4,660); etiqCraie(c,'minuscule !',640,615,56*alZ(T,m1(9)),RO); } } }
    if(T>=finR&&T<ouf){ /* réponse : 1 m = 100 cm ; tableau ; 2,5 × 100 = 250 cm ; les deux planches à la même échelle */
      ecrire(c,'1 m = 100 cm',528,60,60,JA);
      tableau(c,T,273,110,finR,finR,finR,mr(9));
      rsLigne(c,T,[{s:'2,5',t:mr(7)},{s:'×',t:mr(8)},{s:'100',t:mr(9)},{s:'=',t:mr(10)},{s:'250 cm',t:mr(10),coul:OK}],528,375,72);
      if(T>=mr(10)){ rsBois(c,110,450,W250,44,{coul:'#e9c48a'}); ecrire(c,'250 cm',110+W250+105,472,52,OK);
        rsBois(c,110,540,W25,44,{veines:false}); ecrire(c,'25 cm',110+W25+90,562,52,RO); } }
    if(T>=ouf&&T<com){ /* ouf : la grande cabane, avec les copains */
      arbre(c); cabane(c,W250,580,{copains:T>=m3(12)?3:0});
      if(T>=ouf) etiqCraie(c,'250 cm',925-W250/2,640,56,OK);
      if(T>=m3(8)) etiqCraie(c,'✓ assez grande !',320,55,50*alZ(T,m3(8)),OK); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je construis une cabane'),a0('dans un arbre !')),
    ...suiteDe(reg,60,62,[a0('Il me faut une planche'),a0('de 2,5 mètres.')],[a0('Je convertis : 2,5 mètres,'),a0('c’est 25 centimètres.')],[a0('Je scie !')]),
    ...suiteDe(q,60,62,[a1('Hum… ma planche est'),a1('grande comme ma main.')],[a1('Ma cabane est minuscule !')])];
  qd('Question !');
  const phraseQ=[qd('Combien de centimètres'),qd('dans 2,5 mètres ?')];
  const tq=k=>mq(k)-q;
  const choix=[['25 centimètres',tq(7),tq(8)],['2 500 centimètres',tq(10),tq(11)],['250 centimètres',tq(14),tq(15)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('1'); const rep=[dr('1 mètre,'),dr('c’est 100 centimètres.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('2,5 × 100 :'),dr('250 centimètres.')]),
    ...suiteDe(com,60,62,[a3('Une planche de 250 centimètres…')],[a3('Ma cabane est assez grande'),a3('pour moi et mes copains !')]),
    ...suiteDe(f,60,60,[a4('À toi : une corde d’escalade'),a4('mesure 3,2 mètres.')],[a4('Combien de centimètres ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['2,5 m'],['= ? cm','#ffd43b']]);
  poserMiniature(outils,acc+1,'2,5 m…<br>25 cm ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'La cabane minuscule',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg){ T<m0(22)?g.montre():g.fier(); }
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
