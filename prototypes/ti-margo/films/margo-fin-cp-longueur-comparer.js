/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 02 : « Les baguettes du tambour » (micro cp_longueur_comparer), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-longueur-comparer-short.json.
   Deux baguettes décalées : la marron a l'air plus longue. Bonne réponse B (je dois les aligner) : elles sont pareilles.
   Commentaire : trois serpents de pâte à modeler alignés à gauche (rouge moyen, bleu long, vert court). Ceinture blanche.
   Dessins locaux du paquet « longueurs » (fille 1) : baguetteLgE, serpentLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['longueur-comparer']=function(outils){
  const DUR={'00-accroche':6.35,'01-question':13.825,'01b-reponse':6.26,'02-commentaire':7.36,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); { const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css); } carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tMes=m0('Mes'), tBaguettes=m0('baguettes'), tMarron=m0('marron'), tLongue0=m0('longue');
  const mq=(w,n=1)=>mot('01-question',w,n), tComment=mq('Comment');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tAligne=mr("J'aligne"), tVoila=mr('voilà'), tPareilles=mr('pareilles');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tSerpents=mc('serpents'), tDis=mc('Dis-le');
  const finTitre=tMes-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* une baguette de tambour : le manche en xa, la boule en xb, centrée sur y */
  function baguetteLgE(c,xa,xb,y,coul,{z=1,h=30,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, R=h*.7;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=4;
    c.beginPath(); c.moveTo(xa,y-h/2); c.lineTo(xb-R*1.6,y-h*.28); c.lineTo(xb-R*1.6,y+h*.28); c.lineTo(xa,y+h/2); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(xb-R,y,R,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(xa+8,y-h/2+5,xb-xa-R*3,h*.18); c.restore(); }
  /* un serpent (jouet ou pâte à modeler), bien droit : la queue en xa, la tête en xb, centré sur y */
  function serpentLgE(c,xa,xb,y,coul,{z=1,h=50,fonce='rgba(0,0,0,.25)',lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, R=h*.62;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    if(lueur>0) { c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(xa-14,y-R-14,xb-xa+28,2*R+28,R); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
    c.beginPath(); c.moveTo(xa,y); c.quadraticCurveTo(xa+h*1.2,y-h/2,xa+h*2.2,y-h/2); c.lineTo(xb-R,y-h/2); c.lineTo(xb-R,y+h/2); c.lineTo(xa+h*2.2,y+h/2); c.quadraticCurveTo(xa+h*1.2,y+h/2,xa,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=fonce; for(let x=xa+h*2.4;x<xb-R*1.8;x+=h*1.1){ c.beginPath(); c.ellipse(x,y,h*.22,h*.42,0,0,7); c.fill(); }
    c.fillStyle=coul; c.beginPath(); c.ellipse(xb-R,y,R,R*.92,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(xb-R*.85,y-R*.38,R*.26,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(xb-R*.75,y-R*.36,R*.13,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(xb-R*.75,y+R*.1,R*.38,.2,1.4); c.stroke();
    c.restore(); }
  /* un trait pointillé vertical (le départ commun, ou le bout d'un objet) */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  /* le tambour, vu de côté : (x, yBas) = le milieu du bas */
  function tambourLgE(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.06,z), h=w*.62; c.save(); c.translate(x,yBas); c.scale(k,k);
    c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
    c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); for(let i=0;i<5;i++){ const x0=-w/2+i*w/4; c.moveTo(x0,-h+10); c.lineTo(x0+w/8,-10); c.moveTo(x0+w/4,-h+10); c.lineTo(x0+w/8,-10); } c.stroke();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-h,w/2,w*.13,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,0,w/2,w*.13,0,0,Math.PI); c.stroke(); c.restore(); }

  const MARRON='#a0522d', BLANC='#f1f3f5';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois serpents de pâte à modeler, alignés à gauche */
      repereLgE(c,110,150,600,1,CRAIE.blanc);
      serpentLgE(c,110,620,230,'#ff6b6b',{z:zoom(T,tSerpents-.3,.4),h:70});
      serpentLgE(c,110,900,380,'#4dabf7',{z:zoom(T,tSerpents-.15,.4),h:70});
      serpentLgE(c,110,400,530,'#69db7c',{z:zoom(T,tSerpents,.4),h:70});
      if(T>=tSerpents+.4) ecrire(c,'?',960,560,120*zoom(T,tSerpents+.4,.5),CRAIE.jaune);
      tab.maj(); return; }
    tambourLgE(c,180,270,280,{z:zoom(T,tMes,.4)});
    const enR=T>=r, L=560;
    const u=enR?douxE(entreE(T,tAligne,tAligne+1)):0;
    const xm=420+(330-420)*u, xb=330;     /* la marron part plus loin, à droite ; puis elle glisse au même départ */
    if(enR&&T>=tAligne) repereLgE(c,330,330,640,entreE(T,tAligne,tAligne+.4),CRAIE.blanc);
    baguetteLgE(c,xm,xm+L,410,MARRON,{z:zoom(T,tBaguettes,.4),h:68});
    baguetteLgE(c,xb,xb+L,560,BLANC,{z:zoom(T,tBaguettes+.2,.4),h:68});
    if(enR&&T>=tVoila) repereLgE(c,330+L,330,640,entreE(T,tVoila,tVoila+.4),CRAIE.ok);
    if(enR&&T>=tPareilles) ecrire(c,'pareilles',600,140,90*zoom(T,tPareilles,.4),CRAIE.ok);
    if(!enR&&T>=tMarron&&T<q) ecrire(c,'?',960,300,110*zoom(T,tLongue0,.5),CRAIE.jaune);
    if(T>=q&&!enR&&T>=tComment) ecrire(c,'?',960,300,110*zoom(T,tComment,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Comment savoir laquelle est la plus longue ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE("J'aligne d'abord",[tAligne,mr("d'abord")]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="90" y="62" width="190" height="14" rx="5" fill="#a0522d"/><circle cx="282" cy="69" r="12" fill="#a0522d"/>`+
    `<rect x="40" y="124" width="190" height="14" rx="5" fill="#f1f3f5"/><circle cx="232" cy="131" r="12" fill="#f1f3f5"/>`+
    `<text x="290" y="170" font-family="Segoe UI" font-weight="800" font-size="50" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Laquelle est<br>la plus longue ?',svg);
  return { clips,FIN,titre:'Les baguettes du tambour',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[["c'est la marron",tq('A'),tq('marron')],['je dois les aligner',tq('B'),tq('aligner')],["c'est la blanche",tq('C'),tq('blanche')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) (T>=tMarron?g.reflechit():g.montre());
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tPareilles?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
