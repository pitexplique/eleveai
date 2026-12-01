/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 05 : « La canne à sucre » (micro cp_longueur_m_cm), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-metre-cm-short.json. (La seule touche réunionnaise de la série.)
   Une canne coupée, couchée, deux mètres rubans posés le long. Bonne réponse A (2 m = 200 cm).
   Commentaire : un lit et un timbre, en mètres ou en centimètres ? Ceinture blanche.
   Dessins locaux du paquet « longueurs » (fille 1) : metreLgE, canneLgE, emojiLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['metre-cm']=function(outils){
  const DUR={'00-accroche':6,'01-question':14.855,'01b-reponse':8.71,'02-commentaire':9.39,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tJai=m0("J'ai"), tCanne=m0('canne'), tDeux0=m0('deux'), tMetres0=m0('mètres');
  const mq=(w,n=1)=>mot('01-question',w,n), tDeuxQ=mq('Deux'), tCombien=mq('combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tUn=mr('Un'), tCent1=mr('cent'), tDeuxR=mr('Deux'), tCent2=mr('cent',2), tCent3=mr('cent',3), tDeuxCents=mr('deux',2), tCm=mr('centimètres',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tLit=mc('lit'), tMetresC=mc('mètres'), tCentiC=mc('centimètres'), tTimbre=mc('timbre'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* un mètre ruban déroulé : de xa (le 0) à xb (le 100), centré sur y ; un petit trait par centimètre, un grand tous les dix */
  function metreLgE(c,xa,xb,y,{z=1,h=40,coul='#ffd43b',u=1,nombres=null}={}){ if(z<=0||u<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, L=(xb-xa)*Math.min(1,u);
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(xa,y-h/2,L,h); c.fill(); c.stroke();
    c.strokeStyle='#212529'; for(let i=0;i<=100;i++){ const x=xa+(xb-xa)*i/100; if(x>xa+L+.5) break; c.lineWidth=i%10===0?3:1.5; c.beginPath(); c.moveTo(x,y-h/2); c.lineTo(x,y-h/2+(i%10===0?h*.5:i%5===0?h*.32:h*.2)); c.stroke(); }
    if(nombres) for(let i=10;i<=100;i+=10){ const v=nombres(i); if(v<=0) continue; ecrire(c,String(i),xa+(xb-xa)*i/100-(i===100?h*.5:0),y+h*.2,h*.34*Math.min(1.2,v),'#212529'); }
    c.fillStyle='#868e96'; c.fillRect(xa-8,y-h/2-4,10,h+8); c.restore(); }
  /* une canne à sucre couchée : de xa à xb (les feuilles en plus, à droite), centrée sur y */
  function canneLgE(c,xa,xb,y,{z=1,h=34}={}){ if(z<=0) return; const k=Math.min(1.05,z), cx=(xa+xb)/2, n=9;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    c.fillStyle='#2f9e44'; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(xb-6,y); c.quadraticCurveTo(xb+40,y-50+i*30,xb+70,y-60+i*38); c.quadraticCurveTo(xb+30,y-30+i*25,xb-6,y+4); c.fill(); }
    for(let i=0;i<n;i++){ const x0=xa+(xb-xa)*i/n, x1=xa+(xb-xa)*(i+1)/n;
      c.fillStyle=i%2?'#c0a43b':'#d4b84a'; c.strokeStyle='#7a5c0a'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,6); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(x0+6,y-h/2+5,x1-x0-12,h*.2); }
    c.restore(); }
  function emojiLgE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }

  const XA=90, XM=520, XB=950;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un lit, un timbre */
      emojiLgE(c,'🛏️',290,300,330,{z:zoom(T,tLit-.2,.4)});
      if(T>=tTimbre-.2){ const z=zoom(T,tTimbre-.2,.4); c.save(); c.translate(780,300); c.scale(1.5*Math.min(1.1,z),1.5*Math.min(1.1,z));   /* 01/12 : lit et timbre agrandis */
        c.fillStyle='#fff'; c.beginPath(); for(let i=0;i<=8;i++){ c.arc(-60+i*15,-75,5,0,7); c.arc(-60+i*15,75,5,0,7); } for(let i=0;i<=10;i++){ c.arc(-60,-75+i*15,5,0,7); c.arc(60,-75+i*15,5,0,7); }
        c.fill(); c.fillRect(-60,-75,120,150); c.fillStyle='#4dabf7'; c.fillRect(-46,-60,92,120); c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-10,26,0,7); c.fill(); c.restore(); }
      if(T>=tMetresC) ecrire(c,'m ?',300,560,90*zoom(T,tMetresC,.5),CRAIE.jaune);
      if(T>=tCentiC) ecrire(c,'cm ?',300,660,80*zoom(T,tCentiC,.5),CRAIE.jaune);
      if(T>=tTimbre){ ecrire(c,'m ?',780,560,90*zoom(T,tTimbre,.5),CRAIE.jaune); ecrire(c,'cm ?',780,660,80*zoom(T,tTimbre,.5),CRAIE.jaune); }   /* sur deux lignes, comme le lit */
      tab.maj(); return; }
    const enR=T>=r;
    c.fillStyle='#8a5a2b'; c.fillRect(0,360,1056,360); c.fillStyle='#2f9e44'; for(let k=0;k<22;k++){ const x=(k*53)%1056; c.fillRect(x,330-((k*37)%60),10,40+((k*37)%60)); }
    canneLgE(c,XA,XB,280,{z:zoom(T,tCanne-.2,.4),h:58});
    if(T>=tCanne+.4){ metreLgE(c,XA,XM,405,{h:58,u:entreE(T,tCanne+.4,tCanne+1.1)}); metreLgE(c,XM,XB,405,{h:58,u:entreE(T,tCanne+1,tCanne+1.7),coul:'#ffe066'}); }
    if(T<q&&T>=tDeux0) ecrire(c,'2 m',520,560,110*zoom(T,tDeux0,.5),CRAIE.ok);
    if(T>=q&&!enR&&T>=tDeuxQ) ecrire(c,'2 m = ?',520,560,100*zoom(T,tDeuxQ,.5),CRAIE.jaune);
    if(enR){
      if(T>=tUn) ecrire(c,'1 m',305,488,70*zoom(T,tUn,.5),CRAIE.blanc); if(T>=tCent1) ecrire(c,'100 cm',305,558,74*zoom(T,tCent1,.5),CRAIE.jaune);
      if(T>=tDeuxR) ecrire(c,'1 m',735,488,70*zoom(T,tDeuxR,.5),CRAIE.blanc); if(T>=tCent3) ecrire(c,'100 cm',735,558,74*zoom(T,tCent3,.5),CRAIE.jaune);
      if(T>=tDeuxCents) ecrire(c,'2 m = 200 cm',520,660,92*zoom(T,tDeuxCents,.4),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[phraseE("2 mètres, c'est combien de centimètres ?",[tDeuxQ,mq('mètres'),mq("c'est"),tCombien,mq('de'),mq('centimètres'),mq('centimètres')])];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('200 cm',[tDeuxCents,tCm]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="50" width="270" height="26" rx="6" fill="#d4b84a" stroke="#7a5c0a" stroke-width="3"/>`+
    `<rect x="30" y="92" width="135" height="20" fill="#ffd43b"/><rect x="165" y="92" width="135" height="20" fill="#ffe066"/>`+
    `<text x="165" y="170" font-family="Segoe UI" font-weight="800" font-size="46" fill="#ffd43b" text-anchor="middle">2 m = ?</text></svg>`;
  poserMiniature(outils,q-.3,'2 m, c’est<br>combien de cm ?',svg);
  return { clips,FIN,titre:'La canne à sucre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['200 cm',tq('A'),tq('cents')],['2 cm',tq('B'),tq('centimètres',3)],['20 cm',tq('C'),tq('vingt')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) (T>=tMetres0?g.fier():g.montre());
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tDeuxCents?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
