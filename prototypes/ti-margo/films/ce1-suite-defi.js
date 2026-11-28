/* ============================================================
   Série Suites CE1 — SHORT 04 : « L'intrus de la suite » (micro ce1_suite_defi). Outils : ce1-commun.js + ce1-suite.js.
   Voix : manim/voix/ce1-suite-defi-short.json (validée le 28/11). 10, 20, 30, 45, 50 : un intrus s'est caché.
   B (45) : de 10 en 10, après 30 vient 40. Commentaire : 5, 10, 20, 40… et après ? Ceinture jaune. Compte à rebours 8 s.
   ============================================================ */
FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.77,'01-question':11.76,'01b-reponse':7.2,'02-commentaire':8.49,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tIntrus:m('00-accroche','intrus'), tN:[m('00-accroche','dix'),m('00-accroche','vingt'),m('00-accroche','trente'),m('00-accroche','quarante-cinq'),m('00-accroche','cinquante')], tVois:m('00-accroche','vois'),
      tQuel:m('01-question','Quel'), tNombre:m('01-question','nombre'), tEst:m('01-question','est'), tFaux:m('01-question','faux'),
      rDix:m('01b-reponse','dix',1), r30:m('01b-reponse','trente'), r40:m('01b-reponse','quarante'), rPas:m('01b-reponse','Pas'),
      tC:[m('02-commentaire','cinq'),m('02-commentaire','dix'),m('02-commentaire','vingt'),m('02-commentaire','quarante')], tCAp:m('02-commentaire','après'), tRep:m('02-commentaire','Réponds') };
    return K; };
  const XS=[130,329,528,727,926], Y=330;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* à toi : 5, 10, 20, 40… et après ? */
      rangN(c,T,XS,400,175,['5','10','20','40','?'],[...k.tC,k.tCAp]);
      if(T>=k.tRep) for(const [x,y] of [[200,620],[528,640],[860,620]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      return; }
    const calme=T>=S.q&&T<S.r;
    rangN(c,T,XS,Y,175,['10','20','30','45','50'],k.tN,i=>({lueur:calme||T>=S.r?0:pulseS(T,k.tN[i],k.tN[i]+.8),coul:i===3&&T>=k.r40?'#c92a2a':'#343a40'}));
    /* la loupe : elle arrive sur « intrus », glisse le long des cartes à « Tu le vois ? », puis s'arrête (calme pendant la question) */
    if(T>=k.tIntrus&&T<S.r){ const u=entreE(T,k.tVois,k.tVois+2.2), xl=528+400*Math.sin(2*Math.PI*u);
      aGrandS(c,xl,140,zoom(T,k.tIntrus,.5),()=>loupeS(c,xl,140,52)); }
    if(T>=S.r){ /* la réponse : de 10 en 10 ; après 30 vient 40 ; 45 est barré */
      sautsN(c,T,XS,Y-82,'+10',[k.rDix,k.rDix+.2],CRAIE.ok,40,42);
      if(T>=k.r40){ const u=entreE(T,k.r40,k.r40+.4); c.strokeStyle=CRAIE.faux; c.lineWidth=12; c.lineCap='round';
        c.beginPath(); c.moveTo(XS[3]-70,Y-55); c.lineTo(XS[3]-70+140*u,Y-55+110*u); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(XS[3]+70,Y-55); c.lineTo(XS[3]-70,Y+55); c.stroke(); }
        caseN(c,'40',XS[3],Y+250,175,zoom(T,k.r40,.5),{coul:VERT_C,lueur:pulseS(T,k.r40)});
        c.strokeStyle=CRAIE.ok; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.moveTo(XS[2],Y+75); c.lineTo(XS[2],Y+250); c.stroke(); c.setLineDash([]);
        flecheS(c,560,Y+250,120,1,CRAIE.ok,entreE(T,k.r40,k.r40+.4));
        if(T>=k.r40+.2) ecrire(c,'+10',560,Y+195,50*zoom(T,k.r40+.2,.5),CRAIE.ok); }
      if(T>=k.rPas) cercle(c,XS[3],Y,112,CRAIE.faux,entreE(T,k.rPas,k.rPas+.4)); }
  }
  return filmShortCE1(outils,{ DUR, titre:"L'intrus de la suite", ceinture:1, dessiner,
    choix:['20','45','50'], bonne:1,
    phrase:S=>{ const k=temps(S); return [phraseE('Quel nombre est faux ?',[k.tQuel,k.tNombre,k.tEst,k.tFaux,k.tFaux])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('30 + 10 = 40',[k.r30,k.r30,k.r30,k.r40,k.r40])]; },
    mini:S=>{ const k=temps(S); return [k.tN[4]+.6,'10, 20, 30, 45, 50<br>un intrus ?'+PARI,[['30 45 50','#ffd43b'],['?','#8ce99a']]]; } });
};
