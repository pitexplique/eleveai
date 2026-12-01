/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 10 : « La souris et le fromage » (micro cp_reperage_deplacement), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-deplacement-short.json.
   Un quadrillage NU : la souris, le fromage 5 cases plus à droite sur la même ligne. Bonne réponse A (5 cases vers la droite).
   Commentaire : le chien et son os (2 vers la droite, 3 vers le haut), chemin NON dessiné. Ceinture blanche.
   ⛔ Aucun nombre sur le quadrillage : le compteur est AU-DESSUS, hors des cases.
   Dessins locaux du paquet « repérage » (fille 1) : quadrilRpE, caseRpE, emojiRpE, cheminRpE, flecheRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['deplacement']=function(outils){
  const DUR={'00-accroche':5.845,'01-question':14.9,'01b-reponse':7.495,'02-commentaire':7.405,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w), tMa=m0('Ma'), tSouris=m0('souris'), tFromage=m0('fromage'), tLigne=m0('ligne');
  const mq=(w,n=1)=>mot('01-question',w,n);
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tCompte=[mr('Un'),mr('deux'),mr('trois'),mr('quatre'),mr('cinq')], tDroite=mr('droite'), tMiam=mr('Miam');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tChien=mc('chien'), tOs=mc('os'), tDis=mc('Dis-le');
  const finTitre=tMa-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  /* LE QUADRILLAGE NU : G = {x, y, s, cols, rows} (coin haut-gauche, côté d'une case). Aucun nombre, aucune lettre sur les bords. */
  function quadrilRpE(c,G,{z=1,fond='#d3f9d8',trait='#2b8a3e'}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle=fond; c.fillRect(x,y,cols*s,rows*s);
    c.strokeStyle=trait; c.lineWidth=4; c.beginPath();
    for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
    c.restore(); }
  const centreRp=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  /* une case teintée (i = colonne depuis la gauche, j = ligne depuis le haut) */
  function caseRpE(c,G,i,j,coul,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+3,G.y+j*G.s+3,G.s-6,G.s-6); c.restore(); }
  /* un animal ou un objet (emoji), centré en (x, y) ; miroir = tourné vers la droite */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* une flèche de (x1, y1) à (x2, y2), tracée jusqu'à u */
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  /* un trajet case par case : depart [i, j], pas = [[instant, di, dj], …] ; renvoie la position (fractionnaire) et les cases déjà atteintes */
  function cheminRpE(T,depart,pas,d=.38){ let [i,j]=depart; const vues=[];
    for(const [t,di,dj] of pas){ if(T<t) break; const u=douxE(entreE(T,t,t+d)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,vues}; }
    return {i,j,vues}; }

  /* ---------- la scène ---------- */
  const G={x:150,y:118,s:106,cols:8,rows:5};
  const pasSouris=tCompte.map(t=>[t-.05,1,0]);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le chien et son os */
      quadrilRpE(c,G); const [xc,yc]=centreRp(G,2,4), [xo,yo]=centreRp(G,4,1);
      emojiRpE(c,'🐕',xc,yc,150,{z:zoom(T,tChien-.2,.4),miroir:true}); emojiRpE(c,'🦴',xo,yo,145,{z:zoom(T,tOs-.15,.4)});
      if(T>=tOs+.3) ecrire(c,'?',603,60,100*zoom(T,tOs+.3,.5),CRAIE.jaune);
      tab.maj(); return; }
    quadrilRpE(c,G,{z:zoom(T,tMa,.4)});
    const enRep=T>=r;
    if(T>=tLigne&&!enRep) for(let i=0;i<G.cols;i++) caseRpE(c,G,i,2,'#ffe066',.45*entreE(T,tLigne,tLigne+.4));
    const ch=enRep?cheminRpE(T,[1,2],pasSouris):{i:1,j:2,vues:[]};
    ch.vues.forEach(([i,j])=>caseRpE(c,G,i,j,'#ffd43b',.8));
    const mange=enRep&&T>=tMiam?entreE(T,tMiam,tMiam+.5):0;
    const [xf,yf]=centreRp(G,6,2); emojiRpE(c,'🧀',xf,yf,150,{z:zoom(T,tFromage-.15,.4)*(1-mange),a:1-mange});
    if(enRep&&ch.vues.length){ const [x1,y1]=centreRp(G,1,2), [x2,y2]=centreRp(G,ch.i,2); flecheRpE(c,x1,y1+34,x2,y2+34,1,'#e8590c',8); }
    const [xs,ys]=centreRp(G,ch.i,ch.j); emojiRpE(c,'🐭',xs,ys,150,{z:zoom(T,tSouris-.15,.4)});
    if(mange>0) for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,xf+Math.cos(a)*70*mange,yf+Math.sin(a)*60*mange,12,'#ffd43b'); }
    /* le compteur, AU-DESSUS du quadrillage */
    if(enRep&&ch.vues.length&&T<tMiam+.3){ const n=ch.vues.length, [xn]=centreRp(G,ch.vues[n-1][0],0); rondNombreE(c,String(n),xn,58,40,{z:zoom(T,tCompte[n-1],.5),coul:CRAIE.jaune}); }
    if(enRep&&T>=tDroite&&T<tMiam+.3) flecheRpE(c,G.x+10,58,G.x+G.s*1.1,58,entreE(T,tDroite,tDroite+.3),'#ff922b',10);
    if(T>=q&&!enRep&&T>=mq('Quel')) ecrire(c,'?',603,60,100*zoom(T,mq('Quel'),.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel chemin pour aller au fromage ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('5 cases vers la droite',[tCompte[4],tCompte[4],mr('vers'),mr('la'),tDroite]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="25" y="60" width="280" height="80" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="3"/>`+
    Array.from({length:6},(_,i)=>`<line x1="${25+i*46.7}" y1="60" x2="${25+i*46.7}" y2="140" stroke="#2b8a3e" stroke-width="3"/>`).join('')+
    `<line x1="25" y1="100" x2="305" y2="100" stroke="#2b8a3e" stroke-width="3"/>`+
    `<text x="48" y="128" font-size="34" text-anchor="middle" font-family="Segoe UI Emoji">🐭</text><text x="282" y="128" font-size="34" text-anchor="middle" font-family="Segoe UI Emoji">🧀</text>`+
    `<text x="165" y="48" font-family="Segoe UI" font-weight="800" font-size="40" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Quel<br>chemin ?',svg);
  return { clips,FIN,titre:'La souris et le fromage',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['5 cases vers la droite',tq('A'),tq('droite')],['5 cases vers le haut',tq('B'),tq('haut')],['4 cases vers la droite',tq('C'),tq('droite',2)]],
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
      else if(T<com){ T>=tMiam?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
