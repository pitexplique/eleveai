/* ============================================================
   Série Suites CM1 — SHORT 02 : « Mon copain se trompe ? » (micro cm1 suite règle), 29/11/2026.
   Voix : manim/voix/cm1-suite-regle-short.json (validée). Le copain dit : 10, 20, 40, 80… « On ajoute 10 ! »
   Ti Margo doute. A-t-il raison ? A (non, on multiplie par 2). Commentaire : 3, 9, 27… quelle règle ? Ceinture orange.
   ⭐ Choix longs : écrits plus petits (classe « long », style posé ci-dessous pour la carte du short).
   ============================================================ */
/* Le copain : (x, yB) = ses pieds ; s l'échelle ; parle (0 → 1) ouvre la bouche ; T fait bouger le bras qui pointe sa bulle */
function copainC1(c,x,yB,T=0,parle=0,z=1,s=1){ if(z<=0) return; const k=s*Math.min(1.12,z); c.save(); c.translate(x,yB); c.scale(k,k);
  /* jambes, baskets */
  c.fillStyle='#ffd8a8'; c.fillRect(-30,-90,22,78); c.fillRect(8,-90,22,78);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; for(const dx of [-22,22]){ c.beginPath(); c.ellipse(dx,-8,26,12,0,0,7); c.fill(); c.stroke(); }
  /* le short */
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-40,-130,80,54,10); c.fill();
  /* le tee-shirt */
  c.fillStyle='#f76707'; c.strokeStyle='#a33f00'; c.lineWidth=4; c.beginPath(); c.roundRect(-48,-236,96,116,22); c.fill(); c.stroke();
  ecrire(c,'★',0,-184,40,'#fff3bf');
  /* le bras gauche le long du corps, le bras droit levé qui montre la bulle */
  c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(-66,-224,22,92,11); c.fill();
  c.save(); c.translate(40,-222); c.rotate(-2.2+.08*Math.sin(T*3));
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-12,0,24,36,10); c.fill(); c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(-10,30,20,60,10); c.fill();
  c.beginPath(); c.arc(0,92,13,0,7); c.fill(); c.restore();
  /* la tête */
  c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.arc(0,-290,56,0,7); c.fill(); c.stroke();
  c.fillStyle='#343a40'; for(const [dx,dy,r] of [[-40,-322,22],[-14,-338,24],[16,-340,24],[42,-322,22],[-50,-296,14],[50,-298,14]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const dx of [-20,20]){ c.beginPath(); c.arc(dx,-292,6,0,7); c.fill(); }
  c.fillStyle='#ffa8a8'; for(const dx of [-34,34]){ c.beginPath(); c.arc(dx,-272,8,0,7); c.fill(); }
  const o=parle>0?6+6*Math.abs(Math.sin(T*14)):0;
  c.fillStyle='#c92a2a'; c.beginPath(); c.ellipse(0,-262,18,4+o,0,0,Math.PI); c.fill();
  c.restore(); }
/* La bulle de dialogue (x1, y1, x2, y2), sa pointe vers (px, py) ; u la fait paraître */
function bulleC1(c,x1,y1,x2,y2,px,py,u=1){ if(u<=0) return; const k=Math.min(1,u); c.save(); c.globalAlpha=k;
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5;
  c.beginPath(); c.roundRect(x1,y1,x2-x1,y2-y1,40); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x1+6,y1+70); c.lineTo(px,py); c.lineTo(x1+6,y1+125); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x1,y1+70); c.lineTo(px,py); c.lineTo(x1,y1+125); c.stroke();
  c.restore(); }

FILMS['regle']=function(outils){
  const DUR={'00-accroche':10.785,'01-question':13.81,'01b-reponse':6.985,'02-commentaire':7.56,'03-abonne':6.1};
  const css=document.createElement('style'); css.textContent='#carte .choix .long{display:inline-block;font-size:.78em;line-height:1.05;white-space:nowrap;}'; document.head.append(css);
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tCop:m('00-accroche','copain'), tDit:m('00-accroche','dit'),
      tn:[m('00-accroche','dix'),m('00-accroche','vingt'),m('00-accroche','quarante'),m('00-accroche','quatre-vingts')],
      tOn:m('00-accroche','On'), tAj:m('00-accroche','ajoute'), tDix:m('00-accroche','dix',2), tHmm:m('00-accroche','Hmm'), tSur:m('00-accroche','Tu'),
      qA:m('01-question','A-t-il'), qRai:m('01-question','raison'),
      rDe:m('01b-reponse','De'), r20:m('01b-reponse','vingt'), rA:m('01b-reponse','à',2), r40:m('01b-reponse','quarante'), rPas:m('01b-reponse','pas'), rDix:m('01b-reponse','dix'),
      rDbl:m('01b-reponse','double'), rA2:m('01b-reponse','à',3), rCh:m('01b-reponse','chaque'), rFois:m('01b-reponse','fois'),
      cn:[m('02-commentaire','trois'),m('02-commentaire','neuf'),m('02-commentaire','vingt-sept')], cQ:m('02-commentaire','Quelle'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XS=[138,398,658,918], YC=580, N=[10,20,40,80];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : 3, 9, 27… quelle règle ? */
      const xs=[190,528,866], y=420;
      ['3','9','27'].forEach((s,i)=>{ if(T>=k.cn[i]) carteN(c,s,xs[i],y,200,130,zoom(T,k.cn[i],.5)); });
      for(let i=0;i<2;i++) if(T>=k.cQ) flecheN(c,xs[i]+110,xs[i+1]-110,y,'?',entreE(T,k.cQ+i*.2,k.cQ+i*.2+.4),CRAIE.jaune,56);
      if(T>=k.cQ) ecrire(c,'Quelle règle ?',528,190,84*zoom(T,k.cQ,.5),CRAIE.jaune);
      if(T>=k.cRep) for(const [x,y2] of [[120,190],[940,190],[528,620]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    /* le copain et sa bulle « On ajoute 10 ! » */
    const parle=T>=k.tDit&&T<k.tHmm-.3?1:0;
    if(T>=k.tCop) copainC1(c,140,470,T,parle,zoom(T,k.tCop,.5),1.25);
    if(T>=k.tOn){ bulleC1(c,330,50,1020,250,222,135,entreE(T,k.tOn,k.tOn+.3));
      ecrire(c,'On ajoute 10 !',675,150,86*zoom(T,k.tOn,.5),'#343a40');
      /* à la réponse, la bulle est barrée d'une croix rouge */
      if(T>=k.rPas){ const u=entreE(T,k.rPas,k.rPas+.5); c.strokeStyle=CRAIE.faux; c.lineWidth=12; c.lineCap='round';
        c.beginPath(); c.moveTo(400,80); c.lineTo(400+550*u,80+150*u); c.stroke();
        if(u>=1){ const v=entreE(T,k.rPas+.5,k.rPas+.9); c.beginPath(); c.moveTo(950,80); c.lineTo(950-550*v,80+150*v); c.stroke(); } } }
    /* Ti Margo doute : un grand « ? » jaune près de la bulle */
    if(T>=k.tHmm&&T<S.r) ecrire(c,'?',990,330,96*zoom(T,k.tHmm,.5)*(1+.06*Math.sin(T*3)),CRAIE.jaune);
    /* les cartes : 10, 20, 40, 80 */
    k.tn.forEach((t,i)=>{ const lu=T>=k.r20&&T<k.rDbl&&(i===1||i===2)?pulseS(T,i===1?k.r20:k.r40):pulseS(T,t,t+.8);
      if(T>=t) carteN(c,String(N[i]),XS[i],YC,150,100,zoom(T,t,.5),{lueur:lu}); });
    for(let i=0;i<3;i++){ const x1=XS[i]+88, x2=XS[i+1]-88;
      if(T>=k.tSur&&T<k.rDbl) flecheN(c,x1,x2,YC,'?',entreE(T,k.tSur+i*.15,k.tSur+i*.15+.4),CRAIE.gris,52);
      if(T>=k.rDbl) flecheN(c,x1,x2,YC,'×'+NBSP+'2',entreE(T,k.rDbl+i*.2,k.rDbl+i*.2+.4),CRAIE.ok,48); }
    /* « de 20 à 40, on n'ajoute pas 10 » : + 10 barré au-dessus des deux cartes */
    if(T>=k.rDix&&T<S.com) barreS(c,'+'+NBSP+'10',528,430,64,entreE(T,k.rDix+.1,k.rDix+.5));
    if(T>=k.rFois) for(const [x,y] of [[260,670],[800,670],[528,670]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'Mon copain a raison ?', ceinture:2, dessiner,
    choix:['<span class="long">non, on multiplie par 2</span>','<span class="long">oui, on ajoute 10</span>','<span class="long">non, on ajoute 20</span>'], bonne:0,
    geste:(g,T,S)=>{ const k=temps(S); if(T>=k.tHmm&&T<S.q){ g.reflechit(); return true; } return false; },
    phrase:S=>{ const k=temps(S); return [phraseE(`A-t-il raison${NBSP}?`,[k.qA,k.qRai])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('De 20 à 40 : pas + 10',[k.rDe,k.r20,k.rA,k.r40,k.r40,k.rPas,k.rDix,k.rDix]),
      phraseE(`×${NBSP}2 à chaque fois`,[k.rDbl,k.rA2,k.rCh,k.rFois])]; },
    mini:S=>{ const k=temps(S); return [k.tDix+.6,'10, 20, 40, 80…<br>on ajoute 10 ?'+PARI,[['10 20 40 80','#ffd43b'],['?','#8ce99a']]]; } });
};
