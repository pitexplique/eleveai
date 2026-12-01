/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 27 : « Les drapeaux de la fête » (micro cp_algo_suite_logique), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-suite-rang-short.json.
   Une guirlande : vert, jaune ×4 (8 drapeaux), puis deux places vides. Le 10e ? → B (jaune).
   Commentaire : chat, chien, chat, chien… le 11e ? Ceinture blanche.
   Dessins locaux du paquet « algorithmique » (fille 1) : emojiRpE, drapeauAlE.
   ============================================================ */
FILMS['suite-rang']=function(outils){
  const DUR={'00-accroche':6.085,'01-question':11.71,'01b-reponse':7.64,'02-commentaire':9.605,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa=m0('Ma'), tGuir=m0('guirlande'), tCoul=[m0('vert'),m0('jaune'),m0('vert',2),m0('jaune',2)];
  const mq=(w,n=1)=>mot('01-question',w,n), tDixQ=mq('dixième');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tHuit=mr('huit'), tNeuf=mr('neuf'), tVert=mr('vert'), tDix=mr('Dix'), tJaune=mr('jaune');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tAn=[mc('chat'),mc('chien'),mc('chat',2),mc('chien',2)], tOnze=mc('onzième'), tDis=mc('Dis-le');
  const finTitre=tMa-.08;

  /* ---------- dessins du paquet « algorithmique » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* un petit drapeau triangulaire accroché au fil en (x, y) */
  function drapeauAlE(c,x,y,w,h,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,h*.4,w*.75,lueur);
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(w/2,0); c.lineTo(0,h); c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* ---------- la scène ---------- */
  const PAS=98, X0=69, YF=150,   /* 01/12 : fanions plus hauts (190), textes plus grands */ VERT='#40c057', JAUNE='#fcc419';
  const xk=k=>X0+k*PAS;
  function fil(c,n=10){ c.strokeStyle='#f1f3f5'; c.lineWidth=4; c.beginPath(); c.moveTo(25,YF-10); for(let k=0;k<n;k++) c.quadraticCurveTo(xk(k),YF+12,xk(k)+PAS/2,YF-8); c.stroke(); }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : chat, chien, chat, chien… */
      ['🐈','🐕','🐈','🐕'].forEach((e,k)=>emojiRpE(c,e,110+k*175,360,165,{z:zoom(T,tAn[k]-.15,.4)}));
      if(T>=tAn[3]+.3) ecrire(c,'…',745,360,90,CRAIE.blanc);
      if(T>=tOnze) ecrire(c,'11e ?',920,360,76*zoom(T,tOnze,.4),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    if(zoom(T,tMa,.4)>0) fil(c);
    for(let k=0;k<8;k++){ const t=k<4?tCoul[k]-.1:tCoul[3]+.25+(k-4)*.15;
      drapeauAlE(c,xk(k),YF,88,190,k%2?JAUNE:VERT,{z:zoom(T,t,.4),lueur:enRep&&T>=tHuit&&T<tNeuf?entreE(T,tHuit,tHuit+.4)*.7:0}); }
    /* les deux places vides, puis les 9e et 10e drapeaux */
    [8,9].forEach(k=>{ const t=k===8?tVert:tJaune;
      if(enRep&&T>=t) drapeauAlE(c,xk(k),YF,88,190,k===8?VERT:JAUNE,{z:zoom(T,t,.4),lueur:entreE(T,t,t+.4)});
      else if(T>=tCoul[3]+.6){ c.save(); c.setLineDash([8,7]); c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(xk(k)-44,YF); c.lineTo(xk(k)+44,YF); c.lineTo(xk(k),YF+190); c.closePath(); c.stroke(); c.restore(); } });
    if(T>=q&&T>=tDixQ&&!(enRep&&T>=tDix)) ecrire(c,'10e ?',xk(9)-30,YF+290,72*zoom(T,tDixQ,.4),CRAIE.jaune);
    if(enRep&&T>=tHuit){ c.strokeStyle=CRAIE.ok; c.lineWidth=5; c.beginPath(); c.moveTo(xk(0)-40,YF+215); c.lineTo(xk(0)-40,YF+240); c.lineTo(xk(7)+40,YF+240); c.lineTo(xk(7)+40,YF+215); c.stroke();
      ecrire(c,'8 drapeaux',(xk(0)+xk(7))/2,YF+310,68*zoom(T,tHuit,.4),CRAIE.ok); }
    if(enRep&&T>=tNeuf) ecrire(c,'9e',xk(8)-14,YF+240,52*zoom(T,tNeuf,.4),CRAIE.blanc);
    if(enRep&&T>=tDix) ecrire(c,'10e',xk(9)+6,YF+240,52*zoom(T,tDix,.4),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel est le dixième drapeau ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('10e : jaune',[tDix,tDix,tJaune]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M20 60 Q 165 80 310 60" stroke="#f1f3f5" stroke-width="3" fill="none"/>`+
    [0,1,2,3,4,5].map(k=>`<polygon points="${32+k*36},66 ${60+k*36},66 ${46+k*36},106" fill="${k%2?'#fcc419':'#40c057'}"/>`).join('')+
    `<text x="285" y="110" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Le 10e<br>drapeau ?',svg);
  return { clips,FIN,titre:'Les drapeaux de la fête',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['vert',tq('A'),tq('vert')],['jaune',tq('B'),tq('jaune')],['rouge',tq('C'),tq('rouge')]],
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
      else if(T<com){ T>=tJaune?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
