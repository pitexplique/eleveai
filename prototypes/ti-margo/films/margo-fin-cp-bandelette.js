/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 03 : « Les trombones » (micro cp_longueur_mesurer_unite), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-bandelette-short.json.
   Un livre et 7 trombones bout à bout le long du livre. Bonne réponse B (7).
   Commentaire : la gomme (2 trombones) et la trousse (5 trombones) : laquelle est la plus longue ? Ceinture blanche.
   Dessins locaux du paquet « longueurs » (fille 1) : tromboneLgE, livreLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['bandelette']=function(outils){
  const DUR={'00-accroche':5.305,'01-question':11.725,'01b-reponse':9.205,'02-commentaire':10.35,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tJe=m0('Je'), tLivre=m0('livre'), tTrombones=m0('trombones'), tBout=m0('bout');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCompte=['Un','deux','trois','quatre','cinq','six','sept'].map(w=>mr(w)), tSept2=mr('sept',2), tTromb=mr('trombones');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tGomme=mc('gomme'), tDeuxC=mc('deux'), tTrousse=mc('trousse'), tCinqC=mc('cinq'), tLaquelle=mc('Laquelle'), tDis=mc('Dis-le');
  const finTitre=tJe-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* un trombone couché : de xa à xb, centré sur y (h = sa hauteur) */
  function tromboneLgE(c,xa,xb,y,{z=1,h=56,coul='#adb5bd',lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), cx=(xa+xb)/2, L=xb-xa, R=h/2, p=R*.8, q2=R*.55;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(xa-6,y-R-8,L+12,h+16,R); c.fill(); }
    c.strokeStyle=coul; c.lineWidth=Math.max(4,h*.14); c.lineCap='round'; c.lineJoin='round';
    c.beginPath(); c.moveTo(xb-p,y-R); c.lineTo(xa+R,y-R); c.arc(xa+R,y,R,-Math.PI/2,Math.PI/2,true); c.lineTo(xb-p,y+R);
    c.arc(xb-p,y+R-p,p,Math.PI/2,-Math.PI/2,true); c.lineTo(xa+L*.25,y+R-2*p); c.arc(xa+L*.25,y+R-2*p+q2,q2,-Math.PI/2,Math.PI/2,true); c.lineTo(xa+L*.72,y+R-2*p+2*q2); c.stroke();
    c.restore(); }
  /* un livre posé à plat, vu d'en haut : de xa à xb, de y0 à y1 */
  function livreLgE(c,xa,xb,y0,y1,{z=1,coul='#1c7ed6'}={}){ if(z<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2, cy=(y0+y1)/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='#fffdf7'; c.fillRect(xa+6,y0+6,xb-xa,y1-y0); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y0,xb-xa,y1-y0,8); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(xa,y0,28,y1-y0);
    c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(cx-150,cy-36,300,72,12); c.fill(); c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(cx-110,cy-8,220,14);
    c.restore(); }
  /* un trait pointillé vertical (le départ commun, ou le bout d'un objet) */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }

  const X0=100, LT=122;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la gomme (2) et la trousse (5) */
      const zg=zoom(T,tGomme-.2,.4), zt=zoom(T,tTrousse-.2,.4);
      if(zg>0){ c.fillStyle='#4dabf7'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(X0,120,2*LT,90,14); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(X0+2*LT*.55,124,2*LT*.42,82);
        for(let i=0;i<2;i++) tromboneLgE(c,X0+i*LT,X0+(i+1)*LT,250); }
      if(T>=tDeuxC) ecrire(c,'2',X0+2*LT+90,215,100*zoom(T,tDeuxC,.5),CRAIE.jaune);
      if(zt>0){ c.fillStyle='#e64980'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(X0,370,5*LT,110,30); c.fill(); c.stroke();
        c.strokeStyle='#fcc419'; c.lineWidth=6; c.beginPath(); c.moveTo(X0+30,388); c.lineTo(X0+5*LT-30,388); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(X0+5*LT-40,388,12,0,7); c.fill();
        for(let i=0;i<5;i++) tromboneLgE(c,X0+i*LT,X0+(i+1)*LT,520); }
      if(T>=tCinqC) ecrire(c,'5',X0+5*LT+90,470,100*zoom(T,tCinqC,.5),CRAIE.jaune);
      if(T>=tLaquelle) ecrire(c,'?',960,140,120*zoom(T,tLaquelle,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enR=T>=r;
    livreLgE(c,X0,X0+7*LT,150,390,{z:zoom(T,tLivre-.2,.4)});
    if(T>=tTrombones){ repereLgE(c,X0,130,500,1,CRAIE.blanc); repereLgE(c,X0+7*LT,130,500,1,CRAIE.blanc); }
    for(let i=0;i<7;i++){ const t=tTrombones+i*.12; if(T<t) continue;
      const lu=enR&&T>=tCompte[i]; tromboneLgE(c,X0+i*LT,X0+(i+1)*LT,460,{z:zoom(T,t,.4),coul:lu?'#ffd43b':'#adb5bd',lueur:lu&&T<tCompte[i]+.6?1:0});
      if(lu) ecrire(c,String(i+1),X0+(i+.5)*LT,540,64*zoom(T,tCompte[i],.5),CRAIE.jaune); }
    if(enR&&T>=tSept2) ecrire(c,'7 trombones',528,640,84*zoom(T,tSept2,.4),CRAIE.ok);
    if(T>=q&&!enR&&T>=tCombien) ecrire(c,'?',528,600,110*zoom(T,tCombien,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de trombones pour la longueur du livre ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('7 trombones',[tSept2,tTromb]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="34" width="245" height="80" rx="6" fill="#1c7ed6" stroke="#212529" stroke-width="3"/>`+
    Array.from({length:7},(_,i)=>`<rect x="${32+i*35}" y="128" width="31" height="16" rx="8" fill="none" stroke="#ced4da" stroke-width="4"/>`).join('')+
    `<text x="298" y="170" font-family="Segoe UI" font-weight="800" font-size="50" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de trombones ?',svg);
  return { clips,FIN,titre:'Les trombones',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['6',tq('A'),tq('six')],['7',tq('B'),tq('sept')],['8',tq('C'),tq('huit')]],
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
      else if(T<com){ T>=tSept2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
