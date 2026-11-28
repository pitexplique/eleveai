/* ============================================================
   Série Suites CE1 — SHORT 02 : « Le saut de la grenouille » (micro ce1_suite_pas). Outils : ce1-commun.js + ce1-suite.js.
   Voix : manim/voix/ce1-suite-pas-short.json (validée le 28/11). Nénuphars 15, 20, 25, 30 : la grenouille saute de combien ?
   A (5). Commentaire : 200, 300, 400… quel est le pas ? Ceinture blanche. Compte à rebours 8 s.
   ============================================================ */
FILMS['pas']=function(outils){
  const DUR={'00-accroche':9.93,'01-question':11.88,'01b-reponse':6.65,'02-commentaire':7.65,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tGren:m('00-accroche','grenouille'), tNenu:m('00-accroche','nénuphar'), tN:[m('00-accroche','quinze'),m('00-accroche','vingt'),m('00-accroche','vingt-cinq'),m('00-accroche','trente')],
      tHop:[m('00-accroche','Hop',1),m('00-accroche','hop',2),m('00-accroche','hop',3)],
      tSaute:m('01-question','saute'), tDe:m('01-question','de'), tComb:m('01-question','combien'),
      rDe:m('01b-reponse','De'), r15:m('01b-reponse','quinze'), rA:m('01b-reponse','à'), r20:m('01b-reponse','vingt'), rCinq:m('01b-reponse','cinq',1), rCinq2:m('01b-reponse','cinq',2),
      tC:[m('02-commentaire','deux'),m('02-commentaire','trois'),m('02-commentaire','quatre')], tPas:m('02-commentaire','pas'), tRep:m('02-commentaire','Réponds') };
    return K; };
  const XS=[150,390,630,870], YP=480;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* à toi : 200, 300, 400 : quel est le pas ? */
      const xs=[230,528,826];
      rangN(c,T,xs,400,210,['200','300','400'],k.tC);
      sautsN(c,T,xs,310,'?',[k.tPas,k.tPas+.15],CRAIE.jaune,56,62);
      if(T>=k.tRep) for(const [x,y] of [[200,620],[528,640],[860,620]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      return; }
    const calme=T>=S.q&&T<S.r;
    mareS(c,300,370,calme?0:T);
    XS.forEach((x,i)=>{ if(T<k.tNenu+i*.12) return; const lu=T>=S.r?(i<2?pulseS(T,k.r15,k.rCinq+1):0):(calme?0:pulseS(T,k.tN[i],k.tN[i]+.8));
      nenupharS(c,x,YP,100,'',{z:zoom(T,k.tNenu+i*.12,.4),lueur:lu});
      if(T>=k.tN[i]) piluleS(c,['15','20','25','30'][i],x,YP+100,T,k.tN[i],lu>0?CRAIE.ok:CRAIE.blanc,64); });
    /* les sauts déjà faits : arcs au-dessus de la mare */
    for(let i=1;i<4;i++){ const t0=k.tN[i]-.55; if(T>=t0) arcS(c,XS[i-1]+20,XS[i]-20,YP-40,'',entreE(T,t0,k.tN[i]),CRAIE.jaune,150);
      if(T>=k.tComb&&T<k.rCinq) ecrire(c,'?',(XS[i-1]+XS[i])/2,YP-230,64*zoom(T,k.tComb,.5),CRAIE.jaune);
      const tl=i===1?k.rCinq:k.rCinq2; if(T>=tl) ecrire(c,'+5',(XS[i-1]+XS[i])/2,YP-230,64*zoom(T,tl,.5),CRAIE.ok); }
    /* la grenouille : sur le 1er nénuphar, puis un saut vers chaque nombre dit ; « hop, hop, hop » sur place */
    if(T<k.tGren) return;
    let pos=[XS[0],YP-10], saut=0;
    for(let i=1;i<4;i++){ const t1=k.tN[i], t0=t1-.55; if(T>=t1) pos=[XS[i],YP-10]; else if(T>=t0){ pos=sautE([XS[i-1],YP-10],[XS[i],YP-10],entreE(T,t0,t1),150); saut=1; break; } else break; }
    if(!calme) for(const t of k.tHop) if(T>=t&&T<t+.45){ pos=[pos[0],pos[1]-70*Math.sin(Math.PI*(T-t)/.45)]; saut=1; }
    aGrandS(c,pos[0],pos[1],zoom(T,k.tGren,.5),()=>grenouilleS(c,pos[0],pos[1],1.45,saut,T));
  }
  return filmShortCE1(outils,{ DUR, titre:'Le saut de la grenouille', ceinture:0, dessiner,
    choix:['5','10','30'], bonne:0,
    phrase:S=>{ const k=temps(S); return [phraseE('Saute de combien ?',[k.tSaute,k.tDe,k.tComb,k.tComb])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('De 15 à 20 : +5',[k.rDe,k.r15,k.rA,k.r20,k.r20,k.rCinq])]; },
    mini:S=>{ const k=temps(S); return [k.tN[3]+.6,'15, 20, 25, 30<br>de combien ?'+PARI,[['15 20 25','#ffd43b'],['+ ?','#8ce99a']]]; } });
};
