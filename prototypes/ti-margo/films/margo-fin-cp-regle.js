/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 04 : « La chenille sur la règle » (micro cp_longueur_regle), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-regle-short.json.
   Une chenille couchée sur la règle, la tête au 0, la queue au 9. Bonne réponse C (9 cm).
   Commentaire : un pinceau du 0 au 6 (pas de réponse écrite). Ceinture blanche.
   Dessins locaux du paquet « longueurs » (fille 1) : regleLgE, chenilleLgE, pinceauLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['regle']=function(outils){
  const DUR={'00-accroche':6.455,'01-question':13.65,'01b-reponse':6.795,'02-commentaire':6.77,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tUne=m0('Une'), tChenille=m0('chenille'), tRegle=m0('règle'), tZero0=m0('zéro');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tZeroR=mr('zéro'), tNeufR=mr('neuf'), tNeuf2=mr('neuf',2), tCmR=mr('centimètres');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tPinceau=mc('pinceau'), tDis=mc('Dis-le');
  const finTitre=tUne-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* LA RÈGLE : x0 = le trait du 0, yH = le bord du haut (celui qui mesure), pas = 1 cm en pixels, n cm.
     Une marge avant le 0 : le 0 n'est pas le bord. lueurs = {k: 0→1} fait briller le nombre k ; nombres(k) = son zoom. */
  function regleLgE(c,x0,yH,pas,{n=10,z=1,lueurs={},nombres=null,bord=0}={}){ if(z<=0) return;
    const h=pas*1.45, m=pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+2*m,h,12); c.fill();
    c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+2*m,h,12); c.fill(); c.stroke();
    if(bord>0){ c.strokeStyle=`rgba(224,49,49,${Math.min(1,bord)})`; c.lineWidth=9; c.beginPath(); c.moveTo(x0-m,yH-6); c.lineTo(x0-m,yH+h+6); c.stroke(); }
    c.strokeStyle='#343a40'; c.lineCap='butt';
    for(let i=0;i<=n*10;i++){ const x=x0+i*pas/10, L=i%10===0?pas*.5:(i%5===0?pas*.33:pas*.2);
      c.lineWidth=i%10===0?4:(i%5===0?3:2); c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
    for(let i=0;i<=n;i++){ const vis=nombres?nombres(i):1; if(vis<=0) continue; const x=x0+i*pas, y=yH+pas*.98, l=Math.min(1,lueurs[i]||0);
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,pas*.42,0,7); c.fill(); }
      c.save(); c.translate(x,y); const s=Math.min(1.2,vis)*(1+.22*l); c.scale(s,s);
      c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.5)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
    c.restore(); }
  /* un trait pointillé du bout de l'objet jusqu'au trait de la règle */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  /* la chenille : la tête touche xa (à gauche), la queue touche xb ; couchée sur yBas */
  function chenilleLgE(c,xa,xb,yBas,T,{z=1}={}){ if(z<=0) return; const r=Math.min(50,(xb-xa)/11), n=Math.max(4,Math.round((xb-xa-2*r)/(r*1.25))+1);
    const k=Math.min(1.08,z), cx=(xa+xb)/2; c.save(); c.translate(cx,yBas); c.scale(k,k); c.translate(-cx,-yBas);
    for(let i=n-1;i>=0;i--){ const x=xb-r-(xb-xa-2*r)*i/(n-1), y=yBas-r-Math.abs(Math.sin(i*.9+T*1.2))*4;
      c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(x-r*.3,yBas-3,r*.18,0,7); c.arc(x+r*.3,yBas-3,r*.18,0,7); c.fill();
      c.fillStyle=i===n-1?'#40c057':(i%2?'#69db7c':'#51cf66'); c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
      if(i===n-1){ /* la tête, à gauche */
        c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(x-r*.3,y-r*.8); c.quadraticCurveTo(x-r*.6,y-r*1.7,x-r*.9,y-r*1.75);
        c.moveTo(x+r*.2,y-r*.85); c.quadraticCurveTo(x+r*.2,y-r*1.8,x-r*.05,y-r*1.95); c.stroke();
        c.fillStyle='#fcc419'; c.beginPath(); c.arc(x-r*.9,y-r*1.75,r*.16,0,7); c.arc(x-r*.05,y-r*1.95,r*.16,0,7); c.fill();
        c.fillStyle='#fff'; c.beginPath(); c.arc(x-r*.42,y-r*.2,r*.26,0,7); c.arc(x+r*.12,y-r*.25,r*.26,0,7); c.fill();
        c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.48,y-r*.18,r*.13,0,7); c.arc(x+r*.06,y-r*.23,r*.13,0,7); c.fill();
        c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x-r*.2,y+r*.25,r*.28,.3,2.6); c.stroke();
        c.fillStyle='rgba(250,162,193,.7)'; c.beginPath(); c.arc(x+r*.45,y+r*.2,r*.15,0,7); c.fill(); } }
    c.restore(); }
  /* le pinceau : le manche à gauche (xa), les poils à droite (xb) */
  function pinceauLgE(c,xa,xb,yBas,{z=1,h=34}={}){ if(z<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#212529';
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(xa,y-h*.32,L*.62,h*.64,h*.32); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(xa+L*.62,y-h*.4,L*.12,h*.8); c.fill(); c.stroke();
    c.fillStyle='#a0522d'; c.beginPath(); c.moveTo(xa+L*.74,y-h*.42); c.quadraticCurveTo(xa+L*.92,y-h*.5,xb,y); c.quadraticCurveTo(xa+L*.92,y+h*.5,xa+L*.74,y+h*.42); c.closePath(); c.fill(); c.stroke();
    c.restore(); }

  /* ---------- la scène ---------- */
  const X0=88, PAS=88, YH=400, X=i=>X0+i*PAS;
  function dessiner(T){ const c=tab.c; tab.effacer();
    c.fillStyle='#6b4423'; c.fillRect(0,575,1056,145); c.fillStyle='#8a5a2b'; c.fillRect(0,575,1056,14);
    if(T>=com){ /* à toi : le pinceau, du 0 au 6 */
      regleLgE(c,X0,YH,PAS); pinceauLgE(c,X(0),X(6),YH-2,{z:zoom(T,tPinceau-.25,.4),h:60});
      if(T>=tPinceau) ecrire(c,'?',850,230,150*zoom(T,tPinceau,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    const l0=enRep?(T>=tZeroR&&T<tNeufR?entreE(T,tZeroR,tZeroR+.3):0):(T>=tZero0&&T<q?entreE(T,tZero0,tZero0+.3):0);
    const l9=enRep&&T>=tNeufR?entreE(T,tNeufR,tNeufR+.3):0;
    regleLgE(c,X0,YH,PAS,{z:zoom(T,tUne,.4),lueurs:{0:l0,9:l9}});
    chenilleLgE(c,X(0),X(9),YH-2,T,{z:zoom(T,tChenille,.4)});
    if(enRep&&T>=tZeroR) repereLgE(c,X(0),YH-70,YH+20,entreE(T,tZeroR,tZeroR+.4),CRAIE.ok);
    if(enRep&&T>=tNeufR) repereLgE(c,X(9),YH-70,YH+20,entreE(T,tNeufR,tNeufR+.4),CRAIE.ok);
    if(enRep&&T>=tNeuf2) ecrire(c,'9 cm',528,640,120*zoom(T,tNeuf2,.5),CRAIE.ok);
    if(T>=q&&!enRep&&T>=tCombien) ecrire(c,'?',960,230,140*zoom(T,tCombien,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien mesure la chenille ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('9 cm',[tNeuf2,tCmR]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="22" y="112" width="286" height="58" rx="8" fill="#ffe8a3" stroke="#b08900" stroke-width="3"/>`+
    Array.from({length:11},(_,i)=>`<line x1="${38+i*25.4}" y1="112" x2="${38+i*25.4}" y2="128" stroke="#343a40" stroke-width="3"/><text x="${38+i*25.4}" y="155" font-family="Segoe UI" font-weight="800" font-size="20" fill="#212529" text-anchor="middle">${i}</text>`).join('')+
    Array.from({length:8},(_,i)=>`<circle cx="${50+i*29.4}" cy="96" r="14" fill="${i?'#69db7c':'#40c057'}" stroke="#2b8a3e" stroke-width="3"/>`).join('')+
    `<text x="295" y="60" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>mesure-t-elle ?',svg);
  return { clips,FIN,titre:'La chenille sur la règle',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['10 cm',tq('A'),tq('centimètres')],['8 cm',tq('B'),tq('centimètres',2)],['9 cm',tq('C'),tq('centimètres',3)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tNeuf2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
