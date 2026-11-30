/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 01 : « Les écharpes de l'hiver » (micro cp_longueur_lexique), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-longueur-mots-short.json.
   Deux écharpes au porte-manteau, puis posées l'une sous l'autre, alignées à gauche. Bonne réponse A (la rouge).
   Commentaire : l'école et deux maisons (une tout près, une sur la colline). Ceinture blanche.
   Dessins locaux du paquet « longueurs » (fille 1) : echarpeLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['longueur-mots']=function(outils){
  const DUR={'00-accroche':5.715,'01-question':12.605,'01b-reponse':6.425,'02-commentaire':9.815,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tIl=m0('Il'), tFroid=m0('froid'), tEcharpe=m0("l'écharpe");
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDepasse=mr('dépasse'), tLongue=mr('longue'), tChaud=mr('chaud');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tMaison=mc('maison'), tEcole=mc("l'école"), tBas=mc('bas'), tColline=mc('colline'), tDis=mc('Dis-le');
  const finTitre=tIl-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* une écharpe : de xa à xb (franges comprises), centrée sur y ; vertical = elle pend de (x, y) vers le bas */
  function echarpeLgE(c,xa,xb,y,coul,{z=1,h=56,raie='#fff',lueur=0}={}){ if(z<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, fr=h*.45;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(xa-14,y-h/2-14,xb-xa+28,h+28,18); c.fill(); }
    c.strokeStyle=coul; c.lineWidth=4; for(const [x0,s] of [[xa,1],[xb,-1]]) for(let i=0;i<5;i++){ const yy=y-h*.38+i*h*.19; c.beginPath(); c.moveTo(x0+s*fr,yy); c.lineTo(x0,yy+s*3); c.stroke(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(xa+fr,y-h/2,xb-xa-2*fr,h,8); c.fill(); c.stroke();
    c.fillStyle=raie; c.globalAlpha=.8; for(let x=xa+fr+h*.6;x<xb-fr-h*.3;x+=h*1.4) c.fillRect(x,y-h/2+3,h*.32,h-6); c.globalAlpha=1;
    c.restore(); }
  function echarpePendE(c,x,y,L,coul,{z=1,w=54}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(Math.PI/2); echarpeLgE(c,0,L,0,coul,{h:w}); c.restore(); }
  /* un trait pointillé vertical (le départ commun, ou le bout d'un objet) */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  function emojiLgE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }

  const ROUGE='#e03131', BLEU='#1c7ed6';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : quelle maison est près de l'école ? */
      c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(900,640,330,330,0,Math.PI,0); c.fill();
      c.fillStyle='#8ce99a'; c.fillRect(0,600,1056,120);
      emojiLgE(c,'🏫',230,450,300,{z:zoom(T,tEcole-.3,.4)});
      if(T>=tBas) lueurCP(c,490,500,105,entreE(T,tBas,tBas+.3)*(T<tColline?1:0)); if(T>=tColline) lueurCP(c,880,300,80,entreE(T,tColline,tColline+.3)*(T<tColline+1.2?1:0));
      emojiLgE(c,'🏠',490,500,200,{z:zoom(T,tMaison-.2,.4)}); emojiLgE(c,'🏠',880,300,130,{z:zoom(T,tMaison-.2,.4)});
      if(T>=tEcole+.4) ecrire(c,'?',620,140,120*zoom(T,tEcole+.4,.5),CRAIE.jaune);
      tab.maj(); return; }
    const u=T<q?0:douxE(entreE(T,q+.1,q+1.1));   /* du porte-manteau à la table */
    if(u<1){ c.save(); c.globalAlpha=1-u;
      c.fillStyle='#8a5a2b'; c.fillRect(250,90,560,30); [380,680].forEach(x=>{ c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(x,130,16,0,7); c.fill(); });
      echarpePendE(c,380,125,480,ROUGE,{w:84,z:zoom(T,tFroid,.4)}); echarpePendE(c,680,125,210,BLEU,{w:84,z:zoom(T,tFroid+.25,.4)});
      c.restore(); }
    if(u>0){ c.save(); c.globalAlpha=u; const X0=110, enR=T>=r;
      repereLgE(c,X0,150,520,1,CRAIE.blanc);
      echarpeLgE(c,X0,X0+800,240,ROUGE,{h:90,lueur:enR&&T>=tDepasse?entreE(T,tDepasse,tDepasse+.3):0});
      echarpeLgE(c,X0,X0+360,420,BLEU,{h:90});
      if(enR&&T>=tDepasse){ repereLgE(c,X0+360,170,490,entreE(T,tDepasse,tDepasse+.4),CRAIE.jaune); }
      if(enR&&T>=tLongue) ecrire(c,'la plus longue',X0+590,600,72*zoom(T,tLongue,.4),CRAIE.ok);
      if(!enR&&T>=tQuelle) ecrire(c,'?',760,420,130*zoom(T,tQuelle,.5),CRAIE.jaune);
      c.restore(); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle écharpe est la plus longue ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('La rouge dépasse',[mr('La'),mr('rouge'),tDepasse]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="52" width="270" height="34" rx="6" fill="#e03131"/><rect x="30" y="122" width="120" height="34" rx="6" fill="#1c7ed6"/>`+
    `<line x1="30" y1="35" x2="30" y2="175" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/>`+
    `<text x="250" y="160" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'La plus<br>longue ?',svg);
  return { clips,FIN,titre:"Les écharpes de l'hiver",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['la rouge',tq('A'),tq('rouge')],['la bleue',tq('B'),tq('bleue')],['elles sont pareilles',tq('C'),tq('pareilles')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) (T>=tEcharpe?g.montre():g.oups());
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tChaud?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
