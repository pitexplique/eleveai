/* ============================================================
   « 6e fin » lot 6 — SHORT 01 : LES PIZZAS DU FOOT (fraction_quotient), ceinture blanche, 09/12/2026.
   Outils : films/6e-commun.js + 6e-algebre.js + 6e-restes.js. Voix : manim/voix/6e-fraction-quotient-short.json.
   3 pizzas pour 4 copains : Ti Margo calcule 4/3 de pizza chacun… plus qu'une pizza entière ! Faux.
   Question → B (3/4 de pizza). Réponse : chaque pizza en 4 parts, chaque copain prend une part de chaque pizza (sa couleur) :
   3/4 chacun ; 4 × 3/4 = 3 pizzas, pas une miette. Commentaire : 5 litres de jus pour 8 joueurs.
   ⛔ Fractions en vraie fraction (rsFrac) ; jamais « 4 sur 3 » écrit dans les sous-titres. Ti Margo couvre le bas gauche
   de l'ardoise (x 150 → 500, y > 600) : rien d'important là.
   ============================================================ */
FILMS['fraction-quotient']=function(outils){
  const DUR={'00-accroche':9.4,'01-douter':9.835,'02-question':15.51,'02b-reponse':9.09,'03-ouf':7.685,'04-commentaire':9.45,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,reg,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl(); rsCssFrac();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(12)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK;
  const COP=['#ff6b6b','#4dabf7','#69db7c','#da77f2'];   /* un copain = une couleur */
  const PX=[130,360,590], PY=150, PR=92;

  /* Une bouteille de 1 litre de jus (orange) : centre bas (x, yBas) */
  function bouteille(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='rgba(255,255,255,.18)'; c.strokeStyle='#e9ecef'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-26,0); c.lineTo(-26,-92); c.quadraticCurveTo(-26,-112,-10,-122); c.lineTo(-10,-140); c.lineTo(10,-140); c.lineTo(10,-122); c.quadraticCurveTo(26,-112,26,-92); c.lineTo(26,0); c.closePath(); c.fill();
    c.save(); c.clip(); c.fillStyle='#ff922b'; c.fillRect(-30,-100,60,100); c.restore(); c.stroke();
    c.fillStyle='#e03131'; c.fillRect(-12,-152,24,14); ecrire(c,'1 L',0,-48,26,'#fff'); c.restore(); }
  function copains(c,T,x0,yBas,s,t0,{couleurs=true}={}){ for(let i=0;i<4;i++){ const ti=t0+i*.18; if(T<ti) continue; c.globalAlpha=alAp(T,ti,.3);
    rsJoueur(c,x0+i*88,yBas,s,{maillot:couleurs?COP[i]:'#868e96',peau:['#c68e5a','#8d5524','#f1c27d','#a0522d'][i]}); c.globalAlpha=1; } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : 5 litres de jus, 8 joueurs */
      for(let i=0;i<5;i++){ const ti=com+.3+i*.15; if(T>=ti){ c.globalAlpha=alAp(T,ti,.3); bouteille(c,90+i*82,250,1.15); c.globalAlpha=1; } }
      if(T>=m4(4)) ecrire(c,'5 litres de jus',255,315,48*alZ(T,m4(4)),'#ffa94d');
      for(let i=0;i<8;i++){ const ti=m4(9)+i*.1; if(T>=ti){ c.globalAlpha=alAp(T,ti,.3); rsJoueur(c,600+(i%4)*110,i<4?150:280,.95,{maillot:i%2?'#1c7ed6':'#e03131'}); c.globalAlpha=1; } }
      if(T>=m4(9)) ecrire(c,'8 joueurs',765,330,48*alZ(T,m4(9)),AL_BLANC);
      if(T>=m4(11)) etiqCraie(c,'chacun : ? de litre',528,450,58*alZ(T,m4(11)),JA);
      tab.maj(); return; }
    const enRep=T>=finR, cols=k=>enRep?[0,1,2,3].map(i=>{ const ti=finR+.15+k*.5+i*.1; return T>=ti?COP[i]:null; }):[];
    if(T>=finTitre&&(T<q||T>=finR)){ /* les 3 pizzas (coupées en 4 à la réponse) */
      PX.forEach((x,k)=>{ const tk=finTitre+k*.2; if(T>=tk) rsPizza(c,x,PY,PR,enRep?4:1,{parts:cols(k),coupe:enRep?alAp(T,finR,.4):0,alpha:alAp(T,tk,.4)}); });
      if(T>=m0(7)) ecrire(c,'3 pizzas',360,275,54*alZ(T,m0(7)),'#ffa94d');
      copains(c,T,722,228,1.15,m0(10)-.5,{couleurs:enRep});
      if(T>=m0(10)) ecrire(c,'4 copains',854,275,54*alZ(T,m0(10)),AL_BLANC); }
    if(T>=finTitre&&T<q){ /* le calcul de Ti Margo : 4/3 de pizza chacun… plus qu'une pizza entière */
      const W=rsLigne(c,T,[{s:'chacun :',t:m0(14)},{f:[4,3],t:m0(16),coul:T>=m1(1)?AL_FAUX:AL_BLANC},{s:'de pizza',t:m0(20)}],528,385,66);
      if(T>=m1(14)) alBarreTrait(c,T,m1(14),528,385,W+30);
      if(T>=m1(5)) ecrire(c,'plus qu’une pizza entière !',528,490,56*alZ(T,m1(5)),AL_FAUX);
      if(T>=m1(14)) ecrire(c,'personne n’a une pizza entière',528,568,52*alZ(T,m1(14)),JA); }
    if(T>=finR&&T<ouf){ /* réponse : une part de chaque pizza pour chaque copain → 3/4 */
      rsLigne(c,T,[{f:[3,4],t:mr(7),coulN:JA},{s:'de pizza chacun',t:mr(12)}],528,390,72,OK);
      if(T>=mr(13)) etiqCraie(c,'ce qu’on partage va en haut',528,530,50*alZ(T,mr(13)),JA); }
    if(T>=ouf&&T<com){ /* ouf : 3 quarts chacun, 4 × 3/4 = 3 pizzas */
      rsLigne(c,T,[{f:[3,4],t:mr(7),coulN:JA},{s:'de pizza chacun',t:mr(12)}],528,390,72,OK);
      rsLigne(c,T,[{s:'4',t:m3(6)},{s:'×',t:m3(7)},{f:[3,4],t:m3(8)},{s:'=',t:m3(10)},{s:'3 pizzas',t:m3(10),coul:OK}],528,500,58);
      if(T>=m3(12)) ecrire(c,'✓ pas une miette !',528,585,48*alZ(T,m3(12)),OK); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Après le match de foot,'),a0('on partage 3 pizzas entre 4 copains.')),
    ...suiteDe(reg,60,62,[a0('Je calcule :'),a0('chacun aura…')])];
  a1('Hum…'); a1.saute(3);
  groupes.push(...suiteDe(q,60,62,[a1('C’est plus qu’une pizza entière.')],[a1('Avec 3 pizzas pour 4,'),a1('personne n’a une pizza entière !')]));
  qd('Question !');
  const phraseQ=[qd('Quelle part de pizza'),qd('a chaque copain ?')];
  const tq=k=>mq(k)-q;
  const choix=[[rsFracH(4,3)+' de pizza',tq(8),tq(9)],[rsFracH(3,4)+' de pizza',tq(14),tq(15)],[rsFracH(3,7)+' de pizza',tq(20),tq(21)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('3'); const rep=[alPh(dr,'3 pizzas ÷ 4 :')];
  dr.jusque('Ce');
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Ce qu’on partage va en haut.')]),
    ...suiteDe(com,60,62,[a3('3 quarts de pizza chacun…')],[a3('et 4 fois 3 quarts, 3 pizzas.')],[a3('Il ne reste pas une miette !')]),
    ...suiteDe(f,60,60,[a4('À toi : on partage 5 litres de jus')],[a4('entre 8 joueurs.')],[a4('Quelle fraction de litre pour chacun ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['3 pizzas','#ffa94d'],['4 copains']]);
  poserMiniature(outils,acc+1,'Chacun :<br>'+rsFracH(4,3)+' de pizza ?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Les pizzas du foot',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,reg,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<reg){ T<m0(16)?g.montre():g.fier(); }
      else if(T<q){ T<m1(5)?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<m3(12)?g.montre():g.fier(); }
      else if(T<f){ T<m4(17)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
