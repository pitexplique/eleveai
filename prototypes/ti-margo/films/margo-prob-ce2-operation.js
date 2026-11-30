/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 01 : « Les biscuits partagés » (micro ce2_probleme_choisir_operation), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-operation-short.json.
   30 biscuits (3 rangées de 10) pour 5 copains : quelle opération ? Bonne réponse B (une division) ; 30 ÷ 5 = 6.
   Commentaire : 4 bus de 20 élèves ; quelle opération ? Ceinture blanche.
   ============================================================ */

FILMS['operation']=function(outils){
  const DUR={'00-accroche':6.43,'01-question':14.92,'01b-reponse':8.68,'02-commentaire':10.195,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tTrente0=m0('Trente'), tBiscuits0=m0('biscuits'), tCinq0=m0('cinq'), tCopains=m0('copains'), tChacun0=m0('Chacun');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tPartage=mr('partage'), tDivision=mr('division'), tTrente=mr('Trente'), tDivise=mr('divisé'), tCinq=mr('cinq'), tSix=mr('six'), tChacun=mr('chacun');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatreC=mc('quatre'), tVingtC=mc('vingt'), tQuelle=mc('Quelle'), tDis=mc('Dis-le');
  const finTitre=tTrente0-.08;

  const KX=[140,334,528,722,916];
  const posTas=i=>[276+(i%10)*56,468+Math.floor(i/10)*52];
  const posAssiette=i=>{ const k=Math.floor(i/6), j=i%6; return [KX[k]-36+(j%3)*36,352+Math.floor(j/3)*26-14]; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 4 bus de 20 élèves */
      [[290,250],[766,250],[290,500],[766,500]].forEach(([x,y],k)=>{ const t=tQuatreC+k*.12; if(T<t) return; busE(c,x,y,400,'#fcc419',zoom(T,t,.4));
        if(T>=tVingtC) rondNombreE(c,'20',x,y-200,40,{z:zoom(T,tVingtC+k*.08,.5)}); });
      if(T>=tQuatreC) ecrire(c,'4 bus',528,292,56*Math.min(1,zoom(T,tQuatreC,.4)),CRAIE.jaune);
      if(T>=tQuelle) ecrire(c,'+   −   ×   ÷  ?',528,640,74*Math.min(1,zoom(T,tQuelle,.4)),CRAIE.blanc);
      tab.maj(); return; }

    /* la nappe, les 5 copains, les assiettes */
    c.fillStyle='#fff'; c.fillRect(40,300,976,140); c.fillStyle='rgba(224,49,49,.75)';
    for(let x=40;x<1016;x+=56) for(let y=300;y<440;y+=35) if(((x-40)/56+(y-300)/35)%2<1) c.fillRect(x,y,56,35);
    KX.forEach((x,k)=>{ const t=tCinq0+k*.1; if(T<t) return; enfantE(c,x,300,1.05,{k,T,lueur:T>=tCopains-.2&&T<tChacun0?.6:0}); });
    KX.forEach((x,k)=>{ if(T>=tCinq0+k*.1) assietteCraie(c,x,372,150); });
    const dep=T>=r&&T>=tPartage;
    for(let i=0;i<30;i++){ const t=tTrente0+i*.03; if(T<t) continue; let [x,y]=posTas(i);
      if(dep){ const u=douxE(entreE(T,tPartage+(i%6)*.05,tPartage+(i%6)*.05+.9)), [ax,ay]=posAssiette(i); x+=(ax-x)*u; y+=(ay-y)*u; }
      biscuitE(c,x,y,dep?Math.max(16,24-8*entreE(T,tPartage,tPartage+.9)):24,{z:T>=q?1:zoom(T,t,.35),lueur:T>=tBiscuits0&&T<tCinq0?.6:0}); }
    if(T>=tTrente0) rondNombreE(c,'30',170,520,46,{z:zoom(T,tTrente0,.5)});
    if(T>=tCinq0) rondNombreE(c,'5',80,130,40,{z:zoom(T,tCinq0,.5),coul:'#ffa8a8'});
    if(T>=tChacun0&&T<r) ecrire(c,'chacun : ?',528,658,64*Math.min(1,zoom(T,tChacun0,.4)),CRAIE.jaune);
    if(T>=r&&T>=tSix) KX.forEach((x,k)=>rondNombreE(c,'6',x+70,420,26,{z:zoom(T,tSix+k*.06,.5),coul:CRAIE.ok}));
    if(T>=r&&T>=tTrente){ bandeauE(c,528,630,520,110,entreE(T,tTrente-.2,tTrente+.1));
      formuleE(c,T,528,630,['30','÷','5','=','6'],[tTrente,tDivise,tCinq,tSix,tSix],86,[CRAIE.blanc,CRAIE.jaune,'#ffa8a8',CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle opération pour savoir combien chacun en a ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('30 ÷ 5 = 6',[tTrente,tDivise,tCinq,tSix,tSix]);

  poserMiniature(outils,q-.3,'Quelle<br>opération ?',ardoiseMini([['30 biscuits','#ffd43b'],['5 copains'],['chacun : ?']]));
  return { clips,FIN,titre:'Les biscuits partagés',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['une multiplication',tq('A'),tq('multiplication')],['une division',tq('B'),tq('division')],['une addition',tq('C'),tq('addition')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tSix?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
