/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 06 : « La course des escargots » (micro cp_longueur_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-longueur-defi-short.json.
   Deux escargots partis du 0 sur une règle géante : le jaune au 7, le rose au 4. Bonne réponse C (3 cm d'avance).
   Commentaire : tracer un trait de 10 cm, on part de quel nombre ? Ceinture blanche.
   Dessins locaux du paquet « longueurs » (fille 1) : regleLgE, escargotLgE, repereLgE, crayonLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['longueur-defi']=function(outils){
  const DUR={'00-accroche':5.625,'01-question':17.26,'01b-reponse':7.265,'02-commentaire':10.455,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tCourse=m0('Course'), tEsc=m0("d'escargots"), tZero0=m0('zéro');
  const mq=(w,n=1)=>mot('01-question',w,n), tSeptQ=mq('sept'), tQuatreQ=mq('quatre'), tCombien=mq('combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tQuatreR=mr('quatre'), tSeptR=mr('sept'), tTroisR=mr('trois'), tTrois2=mr('trois',2), tCmR=mr('centimètres');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tRegleC=mc('règle'), tDix=mc('dix'), tQuel=mc('quel'), tDis=mc('Dis-le');
  const finTitre=tCourse-.08;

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
  /* un escargot tourné vers la droite : le bout de sa tête en xNez, posé sur yBas */
  function escargotLgE(c,xNez,yBas,s,coul,{z=1,T=0}={}){ if(z<=0) return; const k=s*Math.min(1.08,z); c.save(); c.translate(xNez,yBas); c.scale(k,k);
    c.fillStyle='#ffe3b3'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,0); c.quadraticCurveTo(-150,-18,-110,-20); c.lineTo(-30,-22);
    c.quadraticCurveTo(-4,-30,-2,-12); c.quadraticCurveTo(0,0,-10,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-22,-24); c.lineTo(-30,-62); c.moveTo(-10,-22); c.lineTo(-8,-60); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-64,6,0,7); c.arc(-8,-62,6,0,7); c.fill();
    c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.beginPath(); c.arc(-88,-58,48,0,7); c.fill(); c.stroke();
    c.lineWidth=5; c.beginPath(); for(let a=0;a<4*Math.PI;a+=.2){ const rr=4+a*3.2; const x=-88+Math.cos(a+T*.5)*rr, y=-58+Math.sin(a+T*.5)*rr; a===0?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
    c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-16,-12,6,.2,2.6); c.stroke(); c.restore(); }
  /* le crayon : la gomme à gauche (xa), la mine à droite (xb), couché sur yBas */
  function crayonLgE(c,xa,xb,yBas,{z=1,h=40,coul='#fcc419',a=1}={}){ if(z<=0||a<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#212529'; c.lineJoin='round';
    const g=Math.min(h*.9,L*.12), b=g*.5, p=Math.min(h*1.3,L*.18);
    c.fillStyle='#faa2c1'; c.beginPath(); c.roundRect(xa,y-h/2,g+6,h,[h*.3,0,0,h*.3]); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(xa+g,y-h/2,b,h); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.rect(xa+g+b,y-h/2,L-g-b-p,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(xa+g+b,y); c.lineTo(xb-p,y); c.stroke(); c.strokeStyle='#212529';
    c.fillStyle='#f4d6a0'; c.beginPath(); c.moveTo(xb-p,y-h/2); c.lineTo(xb,y); c.lineTo(xb-p,y+h/2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(xb-p*.35,y-h*.175); c.lineTo(xb,y); c.lineTo(xb-p*.35,y+h*.175); c.closePath(); c.fill();
    c.restore(); }

  const X0=88, PAS=88, YH=470, X=i=>X0+i*PAS;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un trait de 10 cm */
      regleLgE(c,X0,YH,PAS,{z:zoom(T,tRegleC-.2,.4)});
      crayonLgE(c,X(1),X(6),300,{z:zoom(T,tRegleC,.4),h:46,coul:'#7950f2'});
      if(T>=tDix) ecrire(c,'10 cm',800,280,96*zoom(T,tDix,.5),CRAIE.ok);
      if(T>=tQuel) ecrire(c,'?',X(0),390,100*zoom(T,tQuel,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enR=T>=r;
    const l={}; if(T>=tZero0&&T<q) l[0]=entreE(T,tZero0,tZero0+.3);
    if(T>=q&&!enR){ if(T>=tSeptQ) l[7]=entreE(T,tSeptQ,tSeptQ+.3); if(T>=tQuatreQ) l[4]=entreE(T,tQuatreQ,tQuatreQ+.3); }
    if(enR){ if(T>=tQuatreR) l[4]=1; if(T>=tSeptR) l[7]=1; }
    regleLgE(c,X0,YH,PAS,{z:zoom(T,tCourse,.4),lueurs:l});
    if(T>=tZero0) repereLgE(c,X(0),120,YH,entreE(T,tZero0,tZero0+.4),CRAIE.blanc);
    if(enR&&T>=tTroisR){ c.fillStyle='rgba(255,212,59,.45)'; c.fillRect(X(4),YH-6,(X(7)-X(4))*entreE(T,tTroisR-.3,tTroisR+.2),PAS*.5+6); }
    if(T>=tEsc){ const u=entreE(T,tEsc-.2,tEsc+.2); c.save(); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.beginPath(); c.moveTo(X(0)-40,302); c.lineTo(X(0)-40+(X(10)-X(0)+80)*u,302); c.stroke(); c.restore(); }  /* la piste du jaune : il ne flotte pas */
    escargotLgE(c,X(7),300,1.45,'#fcc419',{z:zoom(T,tEsc-.2,.4),T});
    escargotLgE(c,X(4),YH-4,1.45,'#f783ac',{z:zoom(T,tEsc,.4),T});
    if(T>=tEsc){ repereLgE(c,X(7),305,YH,1,'#fcc419'); }
    if(enR&&T>=tTroisR) ecrire(c,'7 − 4 = 3',528,650,84*zoom(T,tTroisR,.4),CRAIE.jaune);
    if(enR&&T>=tTrois2) ecrire(c,'3 cm',880,140,100*zoom(T,tTrois2,.5),CRAIE.ok);
    if(T>=q&&!enR&&T>=tCombien) ecrire(c,'?',880,140,120*zoom(T,tCombien,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[phraseE("Le jaune a combien d'avance ?",[mq('Le',3),mq('jaune',2),mq('a'),tCombien,mq("d'avance"),mq("d'avance")])];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE("3 cm d'avance",[tTrois2,tCmR,mr("d'avance")]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="22" y="128" width="286" height="50" rx="8" fill="#ffe8a3" stroke="#b08900" stroke-width="3"/>`+
    Array.from({length:11},(_,i)=>`<line x1="${38+i*25.4}" y1="128" x2="${38+i*25.4}" y2="142" stroke="#343a40" stroke-width="3"/><text x="${38+i*25.4}" y="166" font-family="Segoe UI" font-weight="800" font-size="18" fill="#212529" text-anchor="middle">${i}</text>`).join('')+
    `<circle cx="196" cy="70" r="22" fill="#fcc419" stroke="#5c3d1e" stroke-width="3"/><circle cx="120" cy="104" r="20" fill="#f783ac" stroke="#5c3d1e" stroke-width="3"/>`+
    `<text x="282" y="80" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>d’avance ?',svg);
  return { clips,FIN,titre:'La course des escargots',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['11 cm',tq('A'),tq('centimètres')],['4 cm',tq('B'),tq('centimètres',2)],['3 cm',tq('C'),tq('centimètres',3)]],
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
      else if(T<com){ T>=tTrois2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
