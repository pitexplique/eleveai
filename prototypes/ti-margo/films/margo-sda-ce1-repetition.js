/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 16 : « La grenouille du ruisseau » (micro ce1_algo_repetition), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-repetition-short.json.
   Un ruisseau, une rangée de 6 cailloux ; la grenouille sur la berge ; le programme en bloc encadré : « répète 3 fois : saute de 2 cailloux ».
   Q : de combien de cailloux avance-t-elle ? A 5, B 6, C 3 → B. Réponse : 3 sauts de 2 au mot (« deux plus deux plus deux »), « 2 + 2 + 2 = 6 ».
   Commentaire : « répète 4 fois : saute de 2 cailloux » ; « ? ». Ceinture blanche. Dessins locaux (suffixe Rp16).
   ============================================================ */
FILMS['repetition']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.66,'01-question':12.56,'01b-reponse':8.365,'02-commentaire':9.635,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa=m0('Ma'), tGren=m0('grenouille'), tRuis=m0('ruisseau'), tProg0=m0('programme'), tRepete0=m0('répète'), tTrois0=m0('trois'), tSaute0=m0('saute');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDeuxR=mr('deux'), tFoisR=mr('fois'), tSauts=[mr('deux',2),mr('deux',3),mr('deux',4)], tPlus=[mr('plus'),mr('plus',2)], tSix=mr('six'), tPlouf=mr('Plouf'), tArr=mr('arrivée');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tRepC=mc('répète'), tQuatreC=mc('quatre'), tSauteC=mc('saute'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tMa-.08;

  /* ---------- dessins ---------- */
  /* le ruisseau : l'eau entre deux berges d'herbe, de y0 à y1 */
  function ruisseauRp16(c,y0,y1,T){ c.fillStyle='#8ce99a'; c.fillRect(0,0,1056,y0); c.fillRect(0,y1,1056,720-y1);
    c.fillStyle='#4dabf7'; c.fillRect(0,y0,1056,y1-y0); c.fillStyle='#74c0fc'; c.fillRect(0,y0,1056,18);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.lineCap='round';
    for(let k=0;k<12;k++){ const x=((k*173+T*40)%1150)-50, y=y0+40+(k*53)%(y1-y0-60); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-8,x+40,y); c.stroke(); }
    c.fillStyle='#2f9e44'; for(let k=0;k<14;k++){ const x=20+k*78; c.beginPath(); c.moveTo(x,y0); c.lineTo(x+6,y0-24); c.lineTo(x+12,y0); c.fill(); c.beginPath(); c.moveTo(x+30,y1+30); c.lineTo(x+36,y1+6); c.lineTo(x+42,y1+30); c.fill(); } }
  /* un caillou (galet gris) centré en (x, y) */
  function caillouRp16(c,x,y,w,{lueur=0}={}){ if(lueur>0) lueurCP(c,x,y,w*.75,lueur);
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x+5,y+12,w*.5,w*.22,0,0,7); c.fill();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,w*.5,w*.26,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-w*.15,y-w*.08,w*.15,w*.06,-.2,0,7); c.fill(); }
  /* LA GRENOUILLE vue de côté, assise, les pattes en (x, y) ; s = taille ; saut = 0..1 (pattes tendues) */
  function grenouilleRp16(c,x,y,s,{z=1,saut=0}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s/100; c.save(); c.translate(x,y); c.scale(k,k);
    c.fillStyle='#2f9e44'; c.strokeStyle='#2b8a3e'; c.lineWidth=3;
    if(saut>0){ c.beginPath(); c.ellipse(-46,-6,40,9,.4,0,7); c.fill(); }
    else { c.beginPath(); c.ellipse(-30,-16,30,20,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-26,-3,34,8,0,0,7); c.fill(); }
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(0,-34,46,30,-.25,0,7); c.fill(); c.stroke();
    c.fillStyle='#d3f9d8'; c.beginPath(); c.ellipse(16,-22,26,14,-.2,0,7); c.fill();
    c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(26,-2,12,6,0,0,7); c.fill();
    c.fillStyle='#51cf66'; c.beginPath(); c.arc(26,-64,15,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(28,-66,10,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(31,-66,5,0,7); c.fill();
    c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.arc(32,-40,12,.1*Math.PI,.6*Math.PI); c.stroke();
    c.fillStyle='#2b8a3e'; for(const [a,b] of [[-14,-44],[-2,-52],[-20,-30]]){ c.beginPath(); c.arc(a,b,4,0,7); c.fill(); }
    c.restore(); }
  /* LE BLOC « répète » : un cadre orange, l'en-tête, et dedans la carte « saute de 2 cailloux » */
  function blocRp16(c,x,y,w,h,n,{z=1,zCarte=1,lueur=0,lueurCarte=0,nTxt=1}={}){ if(z<=0) return; const k=Math.min(1.06,z); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-12,-12,w+24,h+24,26); c.fill(); }
    c.fillStyle='#fff4e6'; c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.roundRect(0,0,w,h,20); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(0,0,w,76,[20,20,0,0]); c.fill();
    /* la flèche qui tourne (répétition) */
    c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.arc(44,35,18,.3,5.6); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(62,22); c.lineTo(70,40); c.lineTo(52,38); c.closePath(); c.fill();
    ecrire(c,nTxt?`répète ${n} fois${NBSP}:`:'répète',84,38,52,'#fff','left');
    if(zCarte>0){ c.save(); const kc=Math.min(1.08,zCarte); c.translate(w/2,(h+70)/2); c.scale(kc,kc);
      if(lueurCarte>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,lueurCarte)})`; c.beginPath(); c.roundRect(-w/2+20,-52,w-40,104,18); c.fill(); }
      c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2+30,-42,w-60,84,14); c.fill(); c.stroke();
      c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(-w/2+56,14); c.quadraticCurveTo(-w/2+82,-38,-w/2+108,14); c.stroke();
      c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(-w/2+108,20); c.lineTo(-w/2+98,2); c.lineTo(-w/2+116,4); c.closePath(); c.fill();
      ecrire(c,`saute de 2${NBSP}cailloux`,-w/2+136,2,54,'#343a40','left'); c.restore(); }
    c.restore(); }

  /* ---------- la scène ---------- */
  const Y0=320, Y1=600, YC=470, XB=80, PAS=136, X0=230;   /* la berge de départ en XB ; les cailloux en X0 + k × PAS */
  const xc=k=>k===0?XB:X0+(k-1)*PAS;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    if(T>=com){ /* à toi : répète 4 fois */
      ruisseauRp16(c,Y0,Y1,T);
      for(let k=1;k<=6;k++) caillouRp16(c,xc(k),YC,124);
      grenouilleRp16(c,XB,YC+10,140);
      blocRp16(c,40,14,700,250,4,{z:zoom(T,tRepC,.4),zCarte:zoom(T,tSauteC,.4)});
      if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,900,80,52,{z:zoom(T,tToi,.45),coul:'#c92a2a'});
      if(T>=tCombienC) rondNombreE(c,'?',900,205,62,{z:zoom(T,tCombienC,.5)});
      tab.maj(); return; }
    const enRep=T>=r;
    ruisseauRp16(c,Y0,Y1,T);
    for(let k=1;k<=6;k++){ const fini=enRep&&T>=tSix&&k===6; caillouRp16(c,xc(k),YC,124,{lueur:fini?1:0}); }
    /* le bloc du programme ; à la réponse, il s'éclaire à « trois fois », la carte à chaque saut */
    const lc=enRep?tSauts.some(t=>T>=t&&T<t+.5)?1:0:0;
    blocRp16(c,150,14,700,250,3,{z:zoom(T,tRepete0,.4),nTxt:T>=tTrois0,zCarte:zoom(T,tSaute0,.4),lueur:enRep&&T>=tDeuxR&&T<tSauts[0]?1:0,lueurCarte:lc});
    /* la grenouille : 3 sauts de 2 cailloux, au mot */
    let pos=0, saut=0, xg=XB, yg=YC+10;
    if(enRep){ tSauts.forEach((t,n)=>{ if(T>=t) pos=n; });
      const n=tSauts.filter(t=>T>=t).length;
      if(n>0){ const t=tSauts[n-1], u=douxE(entreE(T,t,t+.45)), a=xc((n-1)*2), b=xc(n*2);
        xg=a+(b-a)*u; yg=YC+10-Math.sin(u*Math.PI)*150; saut=u<1?1:0;
        /* l'arc de chaque saut déjà fait, et son « 2 » */
        for(let m=0;m<n;m++){ const a2=xc(m*2), b2=xc(m*2+2), um=m<n-1?1:u;
          c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath();
          for(let s=0;s<=um;s+=.05){ const x=a2+(b2-a2)*s, y=YC-40-Math.sin(s*Math.PI)*120; s===0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); c.restore();
          if(um>=.5) rondNombreE(c,'2',(a2+b2)/2,YC-170,32,{z:zoom(T,tSauts[m]+.2,.5)}); } } }
    grenouilleRp16(c,xg,yg,140,{z:zoom(T,tGren-.15,.4),saut});
    if(enRep&&T>=tPlouf) for(let n=0;n<8;n++){ const a=n*.8+T*2, d=50+((T-tPlouf)*80)%40; etincelle(c,xg+Math.cos(a)*d,yg-40+Math.sin(a)*d*.6,9,'#ffd43b'); }
    /* « 2 + 2 + 2 = 6 », au mot */
    if(enRep){ const parts=[['2',tSauts[0],330],['+',tPlus[0],400],['2',tSauts[1],470],['+',tPlus[1],540],['2',tSauts[2],610],['=',tSix,680],['6',tSix,750]];
      parts.forEach(([s,t,x])=>{ if(T>=t) ecrire(c,s,x,655,76*zoom(T,t,.45),s==='6'?'#2b8a3e':'#212529'); });
      if(T>=tSix) etiquetteME(c,'cailloux',900,655,44,{z:zoom(T,tSix,.45),coul:'#2b8a3e'}); }
    if(T>=q&&!enRep&&T>=tCombien) rondNombreE(c,'?',930,130,62,{z:zoom(T,tCombien,.5)});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('De combien de cailloux'),qd(`avance-t-elle en tout${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd(`Deux, trois fois${NBSP}:`),rd('deux plus deux'),rd('plus deux,'),rd('six cailloux.')];

  const svg=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="0" y="120" width="330" height="90" fill="#4dabf7"/>`+
    [60,130,200,270].map(x=>`<ellipse cx="${x}" cy="165" rx="28" ry="14" fill="#adb5bd" stroke="#495057" stroke-width="3"/>`).join('')+
    `<path d="M60,140 Q95,70 130,140" fill="none" stroke="#ffd43b" stroke-width="6" stroke-dasharray="10 8"/><path d="M130,140 Q165,70 200,140" fill="none" stroke="#ffd43b" stroke-width="6" stroke-dasharray="10 8"/>`+
    `<ellipse cx="60" cy="140" rx="24" ry="17" fill="#51cf66" stroke="#2b8a3e" stroke-width="3"/><circle cx="72" cy="124" r="8" fill="#fff"/>`+
    `<text x="270" y="90" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien<br>de cailloux${NBSP}?`,svg);
  return { clips,FIN,titre:'La grenouille du ruisseau',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['5',tq('A'),tq('cinq')],['6',tq('B'),tq('six')],['3',tq('C'),tq('trois')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
