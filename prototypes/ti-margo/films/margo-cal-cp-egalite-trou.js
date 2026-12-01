/* ============================================================
   Série Ti Margo, calcul CP — SHORT 06 : « Les pattes de la coccinelle » (micro cp_add_sous_ligne), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-egalite-trou-short.json.
   Une coccinelle a 6 pattes, j'en ai dessiné 4 : 4 + … = 6. Bonne réponse A (2) ; 4 + 2 = 6.
   Commentaire : 3 + … = 10 (un cadre de dix, 3 jetons rouges). Ceinture blanche.
   ============================================================ */
FILMS['egalite-trou']=function(outils){
  const DUR={'00-accroche':6.13,'01-question':11.365,'01b-reponse':6.215,'02-commentaire':6.725,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tUne=m0('Une'), tCocci=m0('coccinelle'), tSix0=m0('six'), tDessine=m0('dessiné'), tQuatre0=m0('quatre');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tQuatre=mr('Quatre'), tPlus=mr('plus'), tDeux=mr('deux'), tEgale=mr('égale'), tSix=mr('six'), tManque=mr('manque'), tDeux2=mr('deux',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tPlusC=mc('plus'), tQuoiC=mc('quoi'), tEgaleC=mc('égale'), tDixC=mc('dix'), tDis=mc('Dis-le');
  const finTitre=tUne-.08;

  /* une ligne de calcul avec une case à trou : items = [texte, instant] ou {trou:true, t, txt, tTxt} */
  function ligneTrou(c,T,x,y,taille,items){ const w=items.map(it=>it.trou?taille*1.25:(it[0].length>1?taille*(.42+.5*it[0].length):taille*.9));
    let x0=x-w.reduce((a,b)=>a+b,0)/2;
    items.forEach((it,k)=>{ const cx=x0+w[k]/2; x0+=w[k];
      if(it.trou){ if(T<it.t) return; trouCal(c,cx,y,w[k]*.92,taille*1.08,{T,txt:T>=it.tTxt?it.txt:'',z:zoom(T,it.t,.4),coul:CRAIE.ok,taille:taille}); return; }
      if(T<it[1]) return; ecrire(c,it[0],cx,y,taille*zoom(T,it[1],.4),it[2]||CRAIE.blanc); }); }

  /* la coccinelle, vue de dessus : (cx, cy) = le centre du dos ; pattes = 6 progressions (0 → 1) */
  const CX=490, CY=455, RX=185, RY=158;
  const PATTES=[[-1,-60],[-1,10],[-1,80],[1,-60],[1,10],[1,80]];
  function patte(c,[sg,dy],u,lueur){ if(u<=0) return;
    const a=[CX+sg*RX*.8,CY+dy], b=[CX+sg*(RX+70),CY+dy-40], d=[CX+sg*(RX+120),CY+dy+25];
    if(lueur>0){ c.strokeStyle=`rgba(140,233,154,${.55*lueur})`; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.stroke(); }
    c.strokeStyle='#f8f9fa'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(...a);
    const u1=Math.min(1,u*2), u2=Math.max(0,u*2-1);
    c.lineTo(a[0]+(b[0]-a[0])*u1,a[1]+(b[1]-a[1])*u1); if(u2>0) c.lineTo(b[0]+(d[0]-b[0])*u2,b[1]+(d[1]-b[1])*u2); c.stroke(); c.lineCap='butt'; }
  function coccinelle(c,T,z,pattes,lueurs){ if(z<=0) return;
    PATTES.forEach((p,k)=>patte(c,p,pattes[k],lueurs[k]));
    c.save(); c.translate(CX,CY); const k=Math.min(1.1,z); c.scale(k,k);
    c.fillStyle='#212529'; c.beginPath(); c.arc(0,-RY-10,72,0,7); c.fill();
    c.fillStyle='#fff'; [-30,30].forEach(dx=>{ c.beginPath(); c.arc(dx,-RY-30,17,0,7); c.fill(); });
    c.fillStyle='#212529'; [-30,30].forEach(dx=>{ c.beginPath(); c.arc(dx+3,-RY-28,8,0,7); c.fill(); });
    c.strokeStyle='#212529'; c.lineWidth=6; [-1,1].forEach(sg=>{ c.beginPath(); c.moveTo(sg*25,-RY-70); c.quadraticCurveTo(sg*45,-RY-120,sg*70,-RY-118); c.stroke();
      c.fillStyle='#212529'; c.beginPath(); c.arc(sg*72,-RY-118,9,0,7); c.fill(); });
    c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.ellipse(0,0,RX,RY,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0,-RY); c.lineTo(0,RY); c.stroke();
    c.fillStyle='#212529'; [[-80,-55],[80,-55],[-95,30],[95,30],[-50,90],[50,90]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,24,0,7); c.fill(); });
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-70,-90,40,16,-.5,0,7); c.fill();
    c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 3 + … = 10 : un cadre de dix, 3 jetons rouges */
      ligneTrou(c,T,528,110,110,[['3',tTroisC],['+',tPlusC,CRAIE.jaune],{trou:true,t:tQuoiC,txt:'',tTxt:1e9},['=',tEgaleC],['10',tDixC]]);
      cadreDixE(c,153,300,150,3,zoom(T,tTroisC,.4));
      if(T>=tDixC) ecrire(c,'?',528,660,100*zoom(T,tDixC,.5),CRAIE.jaune);
      tab.maj(); return; }

    const enRep=T>=r;
    const pattes=PATTES.map((p,k)=>{ if(k<4) return T>=r?1:entreE(T,tDessine-.2+k*.35,tDessine+.15+k*.35); return enRep?entreE(T,tDeux-.1+(k-4)*.4,tDeux+.4+(k-4)*.4):0; });
    const lueurs=PATTES.map((p,k)=>k>=4&&enRep&&T>=tManque-.3?.9:0);
    coccinelle(c,T,T>=r?1:zoom(T,tCocci,.4),pattes,lueurs);
    /* les numéros des pattes : 1 à 4, puis 5 et 6 */
    PATTES.forEach(([sg,dy],k)=>{ const t=k<4?tDessine+.15+k*.35:tDeux+.4+(k-4)*.4; if((k>=4&&!enRep)||T<t) return;
      rondNombreE(c,String(k+1),CX+sg*(RX+152),CY+dy+40,38,{z:zoom(T,t,.5),coul:k>=4?CRAIE.ok:CRAIE.jaune}); });
    if(T>=tSix0){ ecrire(c,'6 pattes',880,235,72*zoom(T,tSix0,.4),CRAIE.jaune); }
    if(T>=tQuatre0) ligneTrou(c,T,528,100,104,enRep
      ?[['4',tQuatre0],['+',tQuatre0,CRAIE.jaune],{trou:true,t:tQuatre0,txt:'2',tTxt:tDeux},['=',tQuatre0],['6',tQuatre0]]
      :[['4',tQuatre0],['+',tQuatre0+.15,CRAIE.jaune],{trou:true,t:tQuatre0+.3,txt:'',tTxt:1e9},['=',tQuatre0+.45],['6',tQuatre0+.6]]);
    if(T>=q&&!enRep&&T>=tQCombien) ecrire(c,'?',975,520,150*zoom(T,tQCombien,.5),CRAIE.jaune);
    if(enRep&&T>=tSix) coche(c,880,560,.6);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de pattes manquent ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 + 2 = 6',[tQuatre,tPlus,tDeux,tEgale,tSix]);

  poserMiniature(outils,q-.3,'Combien<br>de pattes ?',ardoiseMini([['4 + … = 6','#ffd43b']]));
  return { clips,FIN,titre:'Les pattes de la coccinelle',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2',tq('A'),tq('deux')],['10',tq('B'),tq('dix')],['4',tq('C'),tq('quatre')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tManque?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
