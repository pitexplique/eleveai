/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 07 : « Le ballon caché » (micro cp_reperage_vocabulaire), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-sur-sous-short.json.
   Un jardin : un arbre, un banc, un buisson ; un bout du ballon dépasse derrière le buisson. Bonne réponse B (derrière le buisson).
   Commentaire : l'oiseau sur la branche, le chat au pied de l'arbre. Ceinture blanche.
   Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, flecheRpE, arbreRpE, bancRpE, buissonRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['sur-sous']=function(outils){
  const DUR={'00-accroche':6.165,'01-question':12.185,'01b-reponse':6.82,'02-commentaire':9.87,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w), tJai=m0("J'ai"), tBallon=m0('ballon'), tJardin=m0('jardin'), tVois=m0('vois');
  const mq=(w,n=1)=>mot('01-question',w,n), tOu=mq('Où'), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCache=mr('cache'), tDerriere=mr('derrière'), tTrouve=mr('Trouvé');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tOiseau=mc("l'oiseau"), tSur=mc('sur'), tChat=mc('chat'), tOuC=mc('où'), tDis=mc('Dis-le');
  const finTitre=tJai-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  /* un animal ou un objet (emoji), centré en (x, y) ; miroir = tourné vers la droite */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* une flèche de (x1, y1) à (x2, y2), tracée jusqu'à u */
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  /* un arbre : tronc posé en (x, yBas), houppier de rayon R ; branche = une branche horizontale à droite (pour l'oiseau) */
  function arbreRpE(c,x,yBas,R,{z=1,branche=false,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.06,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,-R*1.9,R*1.3,lueur);
    c.fillStyle='#8a5a2b'; c.fillRect(-R*.16,-R*1.5,R*.32,R*1.5);
    if(branche){ c.strokeStyle='#8a5a2b'; c.lineWidth=R*.1; c.lineCap='round'; c.beginPath(); c.moveTo(0,-R*1.25); c.lineTo(R*1.15,-R*1.32); c.stroke(); }
    [[0,-2.2,1],[-.6,-1.85,.72],[.6,-1.85,.72],[0,-1.7,.75]].forEach(([dx,dy,s],i)=>{ c.fillStyle=i===0?'#40c057':'#2f9e44'; c.beginPath(); c.arc(dx*R,dy*R,R*s*.75,0,7); c.fill(); });
    c.restore(); }
  /* un banc de jardin : pieds posés en yBas, assise de largeur w */
  function bancRpE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.06,z), h=w*.42; c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,-h*.7,w*.6,lueur);
    c.fillStyle='#6b3e1e'; c.fillRect(-w*.42,-h*.55,w*.07,h*.55); c.fillRect(w*.35,-h*.55,w*.07,h*.55);
    c.fillStyle='#c77d3a'; c.fillRect(-w/2,-h*.62,w,h*.12); c.fillRect(-w/2,-h,w,h*.1); c.fillRect(-w/2,-h*.82,w,h*.1);
    c.fillStyle='#6b3e1e'; c.fillRect(-w*.42,-h,w*.05,h*.4); c.fillRect(w*.37,-h,w*.05,h*.4); c.restore(); }
  /* un buisson : posé en (x, yBas), largeur w */
  function buissonRpE(c,x,yBas,w,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.06,z), R=w*.24; c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0) lueurCP(c,0,-R,w*.65,lueur);
    [[-1.2,-.7,1],[1.2,-.7,1],[-.5,-1.3,1.1],[.55,-1.3,1.1],[0,-.8,1.2]].forEach(([dx,dy,s],i)=>{ c.fillStyle=i%2?'#2b8a3e':'#37b24d'; c.beginPath(); c.arc(dx*R,dy*R,R*s,0,7); c.fill(); });
    c.fillStyle='#2b8a3e'; c.fillRect(-w*.48,-R*.6,w*.96,R*.6); c.restore(); }

  /* ---------- la scène ---------- */
  const SOL=600, XA=180, XB=520, XU=860;          /* l'arbre, le banc, le buisson */
  function jardin(c,T,zA=1,{lueurB=0}={}){
    c.fillStyle='#74b816'; c.fillRect(30,SOL-6,996,120); c.fillStyle='#94d82d'; c.fillRect(30,SOL-6,996,10);
    arbreRpE(c,XA,SOL,170,{z:zA}); bancRpE(c,XB,SOL,290,{z:zA});
    /* le ballon, derrière le buisson : il est dessiné AVANT le buisson */
    const sort=T>=tTrouve&&T<com?douxE(entreE(T,tTrouve,tTrouve+.6)):0;
    emojiRpE(c,'⚽',XU+75,SOL-215-sort*160,150,{z:zoom(T,tBallon-.15,.4)*zA});
    buissonRpE(c,XU,SOL,360,{z:zA,lueur:lueurB});
    if(sort>0) for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,XU+70+Math.cos(a)*85*sort,SOL-348+Math.sin(a)*75*sort,12,'#ffd43b'); }
  }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : l'oiseau sur la branche, le chat au pied de l'arbre */
      c.fillStyle='#74b816'; c.fillRect(30,SOL-6,996,120); c.fillStyle='#94d82d'; c.fillRect(30,SOL-6,996,10);
      arbreRpE(c,430,SOL,200,{branche:true});
      emojiRpE(c,'🐦',430+200*.95,SOL-200*1.32-60,170,{z:zoom(T,tOiseau-.15,.4),miroir:true});
      if(T>=tSur) ecrire(c,'sur',860,190,84*zoom(T,tSur,.4),CRAIE.blanc);
      emojiRpE(c,'🐈',270,SOL-95,230,{z:zoom(T,tChat-.15,.4)});
      if(T>=tOuC) ecrire(c,'?',110,330,120*zoom(T,tOuC,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    jardin(c,T,zoom(T,tJai,.4),{lueurB:enRep&&T>=tDerriere?entreE(T,tDerriere,tDerriere+.4):0});
    if(T>=q&&!enRep){
      if(T>=tOu) ecrire(c,'?',528,80,100*zoom(T,tOu,.5),CRAIE.jaune);
      [[XB,SOL-150,'A',tAq],[XU-60,SOL-250,'B',tBq],[XA,SOL-90,'C',tCq]].forEach(([x,y,l,t])=>{ if(T>=t) rondNombreE(c,l,x,y,46,{z:zoom(T,t,.5)}); }); }
    if(enRep&&T>=tDerriere) ecrire(c,'derrière',528,80,76*zoom(T,tDerriere,.4),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où est mon ballon ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('derrière le buisson',[tDerriere,mr('le',3),mr('buisson',2)]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="18" y="150" width="294" height="32" fill="#74b816"/>`+
    `<text x="200" y="118" font-size="40" text-anchor="middle" font-family="Segoe UI Emoji">⚽</text>`+
    `<circle cx="160" cy="140" r="32" fill="#37b24d"/><circle cx="210" cy="132" r="36" fill="#2b8a3e"/><circle cx="255" cy="142" r="30" fill="#37b24d"/><rect x="128" y="140" width="160" height="14" fill="#2b8a3e"/>`+
    `<text x="70" y="80" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où est<br>mon ballon ?',svg);
  return { clips,FIN,titre:'Le ballon caché',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['sur le banc',tq('A'),tq('banc')],['derrière le buisson',tq('B'),tq('buisson')],["sous l'arbre",tq('C'),tq("l'arbre")]],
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
      else if(T<com){ T>=tTrouve?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
