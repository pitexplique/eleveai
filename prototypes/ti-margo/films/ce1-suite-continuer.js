/* ============================================================
   Série Suites CE1 — SHORT 01 : « Le robot bloqué » (micro ce1_suite_continuer). Outils : ce1-commun.js + ce1-suite.js (+ cp-suite.js, cp-entier.js).
   Voix : manim/voix/ce1-suite-continuer-short.json (validée le 28/11). Le robot compte jusqu'à 1000 : 997, 998, 999… il bloque !
   B (1000). Commentaire : 502, 501, 500… et après ? Ceinture blanche. Compte à rebours 8 s.
   ============================================================ */
FILMS['continuer']=function(outils){
  const DUR={'00-accroche':11.9,'01-question':16.14,'01b-reponse':7.5,'02-commentaire':7.88,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tRobot:m('00-accroche','robot'), tMille:m('00-accroche','mille'), tN:[m('00-accroche','Neuf',1),m('00-accroche','neuf',2),m('00-accroche','neuf',3)], tBloque:m('00-accroche','bloque'),
      tApres:m('01-question','après'), t999q:m('01-question','neuf',1),
      t999r:m('01b-reponse','neuf'), t1000r:m('01b-reponse','mille'), tDanse:m('01b-reponse','danse'),
      tC:[m('02-commentaire','cinq',1),m('02-commentaire','cinq',2),m('02-commentaire','cinq',3)], tCAp:m('02-commentaire','après'), tRep:m('02-commentaire','Réponds') };
    return K; };
  const XS=[340,535,730,925];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* à toi : 502, 501, 500… et après ? */
      const xs=[180,400,620,840];
      rangN(c,T,xs,400,190,['502','501','500','?'],[...k.tC,k.tCAp]);
      sautsN(c,T,xs,315,'−1',[k.tC[1],k.tC[2],k.tCAp],CRAIE.ret,46,46);
      if(T>=k.tRep) for(const [x,y] of [[200,620],[528,640],[860,620]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      return; }
    const calme=T>=S.q&&T<S.r, rep=T>=k.t1000r;
    if(T>=k.tMille) piluleS(c,"jusqu'à 1000",660,110,T,k.tMille,CRAIE.jaune,56);
    if(T>=k.tRobot){ const ecran=rep?'1000':(T>=k.tBloque?'?':(T>=k.tN[2]?'999':(T>=k.tN[1]?'998':(T>=k.tN[0]?'997':''))));
      aGrandS(c,135,690,zoom(T,k.tRobot,.5),()=>robotS(c,135,690,1.08,{ecran,T,bloque:!calme&&!rep&&T>=k.tBloque?1:0,danse:rep&&T>=k.tDanse?1:0,coulEcran:ecran==='?'?CRAIE.faux:CRAIE.ok})); }
    rangN(c,T,XS,430,165,['997','998','999',rep?null:(T>=k.tBloque?'?':null)],[...k.tN,k.tBloque],i=>({lueur:calme?0:pulseS(T,k.tN[i],k.tN[i]+.8)}));
    if(rep) caseN(c,'1000',XS[3],430,165,zoom(T,k.t1000r,.5),{coul:VERT_C,lueur:pulseS(T,k.t1000r)});
    sautsN(c,T,XS,355,'+1',[k.tN[1]-.3,k.tN[2]-.3,rep?k.t1000r-.2:null]);
    if(rep&&T>=k.tDanse) for(const [x,y] of [[300,200],[925,250],[60,330]]) etincelle(c,x,y,16+7*Math.sin(T*6+x));
  }
  return filmShortCE1(outils,{ DUR, titre:'Le robot bloqué', ceinture:0, dessiner,
    choix:['990','1000','910'], bonne:1,
    phrase:S=>{ const k=temps(S); return [phraseE('Après 999 ?',[k.tApres,k.t999q,k.t999q])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('999 + 1 = 1000',[k.t999r,k.t999r,k.t999r,k.t1000r,k.t1000r])]; },
    mini:S=>{ const k=temps(S); return [k.tBloque+.3,'997, 998, 999…<br>et après ?'+PARI,[['998 999','#ffd43b'],['?','#8ce99a']]]; } });
};
