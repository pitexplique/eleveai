/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 34 : « La balade à vélo » (micro ce2_fraction_add_sous), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-ajouter-fractions-short.json.
   Mon chemin est partagé en 10 parts égales (petits panneaux). Je roule 4/10, puis 3/10 : quelle part me reste-t-il ?
   A 3/10, B 7/10, C 1/10 → A. Réponse : « 4/10 + 3/10 = 7/10 » ; « 10/10 − 7/10 = 3/10 ». Commentaire : « 2/5 + 2/5 = ? ».
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe Fc34). Ceinture blanche.
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracFc34(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>`; }
/* Un panneau sombre OPAQUE */
function panneauFc34E(c,x,y,w,h,r=30){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r); c.fill(); }
/* La campagne : ciel, collines, champs */
function campagneFc34E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,520);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(200,330,420,120,0,Math.PI,0); c.fill(); c.beginPath(); c.ellipse(860,330,460,140,0,Math.PI,0); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-200,300,1456,700);
  c.fillStyle='rgba(43,138,62,.25)'; for(let x=-180;x<1250;x+=70) for(let y=420;y<760;y+=60) c.fillRect(x+((y/60)%2)*35,y,5,16); }
/* Le CHEMIN partagé en n parts égales, avec un petit panneau à chaque limite ; coul(i) → couleur de la part i (ou null) ; lueur(i) */
function cheminFc34E(c,x0,x1,y,h,n,coul,{lueur=()=>0,panneaux=1}={}){ const l=(x1-x0)/n;
  for(let i=0;i<n;i++){ const lu=lueur(i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${.7*lu})`; c.fillRect(x0+i*l,y-h/2-14,l,h+28); } }
  c.fillStyle='#e9d8a6'; c.fillRect(x0,y-h/2,x1-x0,h);
  for(let i=0;i<n;i++){ const k=coul(i); if(k){ c.fillStyle=k; c.fillRect(x0+i*l,y-h/2,l,h); } }
  c.strokeStyle='#7a4a1d'; c.lineWidth=5; c.strokeRect(x0,y-h/2,x1-x0,h);
  c.lineWidth=4; for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*l,y-h/2); c.lineTo(x0+i*l,y+h/2); c.stroke(); }
  /* les petits panneaux, plantés sous le chemin */
  for(let i=0;i<=n;i++){ if(panneaux<=i/n-1e-6) continue; const px=x0+i*l;
    c.fillStyle='#7a4a1d'; c.fillRect(px-4,y+h/2,8,46); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(px-16,y+h/2+40,32,22,5); c.fill();
    c.strokeStyle='#c92a2a'; c.lineWidth=4; c.stroke(); } }
/* Le vélo de Ti Margo (vert), roues sur le chemin : (x, y) = le bas */
function veloFc34E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(-34,-26,24,0,7); c.arc(34,-26,24,0,7); c.stroke();
  c.strokeStyle='#2f9e44'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-26); c.lineTo(-6,-26); c.lineTo(18,-62); c.lineTo(-18,-62); c.lineTo(-6,-26);
  c.moveTo(18,-62); c.lineTo(34,-26); c.moveTo(-18,-62); c.lineTo(-22,-72); c.moveTo(18,-62); c.lineTo(22,-78); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(-32,-74); c.lineTo(-12,-74); c.moveTo(14,-80); c.lineTo(32,-82); c.stroke(); c.restore(); }

FILMS['ajouter-fractions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.05,'01-question':17.625,'01b-reponse':13.73,'02-commentaire':6.535,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1em;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBalade0=m0('balade'), tVelo0=m0('vélo'), tChemin0=m0('chemin'), tDix0=m0('dix'), tEgales0=m0('égales');
  const mq=(w,k=1)=>mot('01-question',w,k), tQuatreQ=mq('quatre'), tDixiemesQ=mq('dixièmes'), tTroisQ=mq('trois'), tDixiemes2Q=mq('dixièmes',2), tResteQ=mq('reste-t-il');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tQuatreR=mr('Quatre'), tTroisR=mr('trois'), tSeptR=mr('sept'), tDixiemesR=mr('dixièmes'),
    tDixR=mr('Dix'), tSept2R=mr('sept',2), tTrois2R=mr('trois',2), tResteR=mr('reste'), tDixiemes2R=mr('dixièmes',2), tSept3R=mr('sept',3), tFaitR=mr('fait');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDeuxC=mc('deux'), tPlusC=mc('plus'), tDeux2C=mc('deux',2), tCinquiemes2C=mc('cinquièmes',2), tReponds=mc('Réponds');
  const finTitre=tBalade0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';
  const OR='#ffa94d', BLE='#74c0fc', X0=70, X1=990, YC=330, HC=86, L=(X1-X0)/10;
  const ORf='#f59f00', BLf='#4dabf7';

  /* une ligne « a/b ⊕ c/d = e/f » : morceaux = [[haut, bas, instant, couleur] ou [signe, instant]] */
  function ligne(c,T,y,morceaux,t=44,pas=128){ const x0=528-pas*(morceaux.length-1)/2;
    morceaux.forEach((m,k)=>{ const x=x0+k*pas; if(m.length===2){ if(T>=m[1]) ecrire(c,m[0],x,y+4,t*1.4,BL); }
      else if(T>=m[2]) fractionE(c,m[0],m[1],x,y,t,{coulNum:m[3],coulDen:JA,z:zoom(T,m[2],.4)}); }); }

  function dessiner(T){ const c=tab.c; tab.effacer(); campagneFc34E(c);
    if(T>=com){ /* à toi : 2/5 + 2/5 = ? */
      panneauFc34E(c,528,82,330,100,30); ecrire(c,`À toi${NBSP}!`,528,84,60,OR);
      if(T>=tDeuxC) panneauFc34E(c,528,400,760,260,40);
      ligne(c,T,400,[[2,5,tDeuxC,OR],['+',tPlusC],[2,5,tDeux2C,OR],['=',tCinquiemes2C],['?',null,tCinquiemes2C+.15,'#ffd43b']],66,150);
      tab.maj(); return; }

    const enR=T>=r;
    /* les parts roulées : 4 orange (quatre), 3 bleues (trois) */
    const coul=(i)=>i<4&&T>=tQuatreQ?ORf:(i>=4&&i<7&&T>=tTroisQ?BLf:null);
    const lueur=(i)=>enR&&T>=tResteR&&i>=7?.9:(enR&&T>=tSeptR&&T<tDixR&&i<7?.6:0);
    cheminFc34E(c,X0,X1,YC,HC,10,coul,{lueur,panneaux:T>=tDix0?Math.min(1,(T-tDix0)/.8):0});
    const pos=T>=tTroisQ?7:(T>=tQuatreQ?4:0), xv=X0+pos*L;
    if(T>=tVelo0) veloFc34E(c,Math.min(X1-40,Math.max(X0+40,xv)),YC-HC/2+4,1.1);
    if(T>=tEgales0&&T<q){ panneauFc34E(c,528,150,620,100,40); ecrire(c,`10${NBSP}parts égales`,528,152,58,JA); }
    if(T>=q){ if(T>=tQuatreQ) fractionE(c,4,T>=tDixiemesQ?10:null,X0+2*L,170,52,{coul:'#212529',coulNum:'#d9480f',z:zoom(T,tQuatreQ,.4)});
      if(T>=tTroisQ) fractionE(c,3,T>=tDixiemes2Q?10:null,X0+5.5*L,170,52,{coul:'#212529',coulNum:'#1864ab',z:zoom(T,tTroisQ,.4)});
      if(T>=tResteQ&&!enR) ecrire(c,'?',X0+8.5*L,175,90,'#c92a2a'); }
    if(enR){
      if(T>=tResteR) fractionE(c,3,10,X0+8.5*L,170,52,{coul:'#212529',coulNum:'#2b8a3e',z:zoom(T,tResteR,.4)});
      if(T>=tQuatreR){ panneauFc34E(c,528,584,1000,272,40);
        ligne(c,T,510,[[4,10,tQuatreR,OR],['+',tTroisR],[3,10,tTroisR,BLE],['=',tSeptR],[7,10,tDixiemesR,BL]]);
        if(T>=tDixR) ligne(c,T,654,[[10,10,tDixR,BL],['−',tSept2R],[7,10,tSept2R,BL],['=',tTrois2R],[3,10,tDixiemes2R,OK]]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Je roule quatre'),qd('dixièmes du chemin,'),qd('puis trois dixièmes.'),qd('Quelle part du chemin'),qd(`me reste-t-il${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('trois dixièmes',[tTrois2R,tDixiemes2R])];

  poserMiniature(outils,tResteQ+1.2,'Combien<br>me reste-t-il&nbsp;?',ardoiseMini([['4 + 3 = 7 dixièmes','#ffa94d'],['reste ?','#ff8787']]));
  return { clips,FIN,titre:'La balade à vélo',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracFc34(3,10),tq('A'),tq('trois',2)],[fracFc34(7,10),tq('B'),tq('sept')],[fracFc34(1,10),tq('C'),tq('un')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tSept3R?g.montre():g.fier(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
