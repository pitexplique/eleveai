/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 15 : « La fourmi et le sucre » (micro ce1_algo_deplacement), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-coder-short.json.
   Un carrelage quadrillé ; la fourmi en [1, 3] regarde vers la droite ; le sucre en [2, 1] (1 case à droite, puis 2 cases plus haut).
   Q : quel programme ? A « avance de 1, pivote à droite, avance de 2 », B « avance de 2, pivote à gauche, avance de 1 », C « avance de 1, pivote à gauche, avance de 2 » → C.
   Réponse : la fourmi joue C au mot. Commentaire : elle regarde vers le haut et pivote à gauche : vers où ? Ceinture blanche. Dessins locaux (suffixe Cd15).
   ============================================================ */
FILMS['coder']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.255,'01-question':19.23,'01b-reponse':8.485,'02-commentaire':9.985,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:40px!important;min-height:84px;line-height:1.08;margin:5px 2px!important;} #carte .q{font-size:46px!important;} body.repCd15 #carte .q{font-size:38px!important;line-height:1.05;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCette=m0('Cette'), tFourmi=m0('fourmi'), tDroite0=m0('droite'), tSucre0=m0('sucre');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tUne=mr('Une'), tPivote=mr('pivote'), tHaut=mr('haut'), tDeux=mr('deux'), tSucre=mr('sucre');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tHautC=mc('haut'), tPivC=mc('pivote'), tOu=mc('où'), tDis=mc('Dis-le');
  const finTitre=tCette-.08;

  /* ---------- dessins ---------- */
  /* LE CARRELAGE quadrillé : G = {x, y, s, cols, rows} ; carreaux crème, joints gris */
  function carrelageCd15(c,G,{z=1}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+8,y+8,cols*s,rows*s);
    for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){ c.fillStyle=(i+j)%2?'#fff4e6':'#ffe8cc'; c.fillRect(x+i*s,y+j*s,s,s); }
    c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath();
    for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
    c.restore(); }
  const centre=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  function caseCd15(c,G,i,j,coul,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+5,G.y+j*G.s+5,G.s-10,G.s-10); c.restore(); }
  /* LA FOURMI vue d'en haut, centrée en (x, y) ; ang = où elle regarde (droite = 0, haut = -π/2) ; T fait bouger les pattes */
  function fourmiCd15(c,x,y,s,ang,{z=1,T=0,marche=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z)*s/108; c.save();
    if(lueur>0) lueurCP(c,x,y,s*.6,lueur);
    c.translate(x,y); c.scale(k,k); c.rotate(ang);
    const p=marche?Math.sin(T*18)*8:0; c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round';
    [-1,1].forEach(sg=>{ [[-6,0],[4,1],[14,2]].forEach(([dx,n])=>{ const o=(n%2?p:-p);
      c.beginPath(); c.moveTo(dx,0); c.lineTo(dx-10+o,sg*24); c.lineTo(dx-20+o*1.4,sg*42); c.stroke(); }); });
    c.fillStyle='#5c2d0e'; c.beginPath(); c.ellipse(-30,0,24,17,0,0,7); c.fill();
    c.fillStyle='#7a3b12'; c.beginPath(); c.ellipse(4,0,14,10,0,0,7); c.fill();
    c.fillStyle='#5c2d0e'; c.beginPath(); c.arc(30,0,15,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=4; [-1,1].forEach(sg=>{ c.beginPath(); c.moveTo(40,sg*6); c.quadraticCurveTo(56,sg*12,62,sg*28); c.stroke(); });
    c.fillStyle='#fff'; [-1,1].forEach(sg=>{ c.beginPath(); c.arc(36,sg*7,5,0,7); c.fill(); });
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-34,-6,9,5,0,0,7); c.fill();
    c.restore(); }
  /* LE MORCEAU DE SUCRE (petit cube blanc en perspective), centré en (x, y) */
  function sucreCd15(c,x,y,s,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save();
    if(lueur>0) lueurCP(c,x,y,k*.9,lueur);
    c.translate(x,y); c.scale(k,k);
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(.06,.42,.5,.12,0,0,7); c.fill();
    c.lineWidth=.03; c.strokeStyle='#adb5bd';
    c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(-.4,-.15); c.lineTo(.2,-.15); c.lineTo(.2,.42); c.lineTo(-.4,.42); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-.4,-.15); c.lineTo(-.2,-.38); c.lineTo(.4,-.38); c.lineTo(.2,-.15); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#dee2e6'; c.beginPath(); c.moveTo(.2,-.15); c.lineTo(.4,-.38); c.lineTo(.4,.2); c.lineTo(.2,.42); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(173,181,189,.6)'; for(let n=0;n<6;n++){ c.beginPath(); c.arc(-.3+n*.09,(n%3)*.15,.02,0,7); c.fill(); }
    c.restore(); }
  function etatCd15(T,[i0,j0],ang0,prog,d=.4){ let i=i0, j=j0, ang=ang0; const vues=[];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,vues,bouge:1}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,vues,bouge:1}; } }
    return {i,j,ang,vues,bouge:0}; }

  /* ---------- la scène ---------- */
  const G={x:268,y:150,s:135,cols:4,rows:4}, DEP=[1,3], SUC=[2,1], DROITE=0, HAUT=-Math.PI/2, ORANGE='#e67700';
  const prog=[[tUne,'a'],[tPivote,'g'],[tDeux,'a'],[tDeux+.45,'a']];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    if(T>=com){ /* à toi : la fourmi regarde vers le haut et pivote à gauche */
      const GC={x:180,y:180,s:300,cols:1,rows:1}; carrelageCd15(c,GC,{z:zoom(T,com+.1,.4)});
      fourmiCd15(c,330,330,300,HAUT,{z:zoom(T,com+.2,.4)});
      if(T>=tHautC) flecheRD(c,560,520,560,220,{u:entreE(T,tHautC,tHautC+.4),coul:ORANGE,lw:12});
      if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,330,90,58,{z:zoom(T,tToi,.45),coul:'#c92a2a'});
      if(T>=tPivC) etiquetteME(c,'pivote à gauche',800,300,46,{z:zoom(T,tPivC,.45),coul:'#1864ab'});
      if(T>=tOu) rondNombreE(c,'?',800,450,72,{z:zoom(T,tOu,.5)});
      tab.maj(); return; }
    const enRep=T>=r;
    carrelageCd15(c,G,{z:zoom(T,tFourmi-.3,.4)});
    const e=enRep?etatCd15(T,DEP,DROITE,prog):{i:DEP[0],j:DEP[1],ang:DROITE,vues:[],bouge:0};
    if(enRep) e.vues.forEach(([i,j])=>caseCd15(c,G,i,j,'#ffd43b',.5));
    const gagne=enRep&&T>=tSucre;
    if(gagne) caseCd15(c,G,...SUC,'#8ce99a',1);
    const [xs,ys]=centre(G,...SUC); sucreCd15(c,xs,ys,115,{z:zoom(T,tSucre0-.1,.5),lueur:(!enRep&&T>=tSucre0&&T<q)||gagne?1:0});
    /* le compte des cases, au mot */
    if(enRep&&T>=tUne&&T<tDeux) rondNombreE(c,'1',...centre(G,2,2).map((v,n)=>n?v+20:v),40,{z:zoom(T,tUne,.5)});
    if(enRep&&T>=tDeux&&T<tSucre){ const n=[tDeux,tDeux+.45].filter(t=>T>=t).length; rondNombreE(c,String(n),G.x+G.s*G.cols+60,centre(G,0,3-n)[1],42,{z:zoom(T,tDeux+(n-1)*.45,.5)}); }
    const [xf,yf]=centre(G,e.i,e.j);
    fourmiCd15(c,xf,yf,G.s,e.ang,{z:zoom(T,tFourmi-.15,.4),T,marche:e.bouge});
    if(!enRep&&T>=tDroite0&&T<q) flecheRD(c,xf+70,yf,xf+190,yf,{u:entreE(T,tDroite0,tDroite0+.4),coul:ORANGE,lw:13});
    if(enRep&&T>=tHaut&&T<tDeux) flecheRD(c,xf+60,yf+40,xf+60,yf-60,{u:entreE(T,tHaut,tHaut+.4),coul:ORANGE,lw:10});
    if(T>=q&&!enRep&&T>=tQuel) ecrire(c,'?',G.x+G.s*G.cols+80,G.y+G.s*2,110*zoom(T,tQuel,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel programme'),qd(`l'amène au sucre${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  const rep=[rd('Une case, elle pivote'),rd('à gauche, elle regarde'),rd('vers le haut, deux cases.'),rd(`Le sucre${NBSP}!`)];

  const svg=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="20" y="20" width="220" height="220" fill="#ffe8cc" stroke="#adb5bd" stroke-width="4"/>`+
    `<line x1="130" y1="20" x2="130" y2="240" stroke="#adb5bd" stroke-width="4"/><line x1="20" y1="130" x2="240" y2="130" stroke="#adb5bd" stroke-width="4"/>`+
    `<rect x="150" y="45" width="56" height="56" fill="#fff" stroke="#adb5bd" stroke-width="3"/>`+
    `<ellipse cx="60" cy="185" rx="18" ry="12" fill="#5c2d0e"/><circle cx="84" cy="185" r="9" fill="#7a3b12"/><circle cx="102" cy="185" r="11" fill="#5c2d0e"/>`+
    `<text x="292" y="160" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Quel<br>programme${NBSP}?`,svg);
  return { clips,FIN,titre:'La fourmi et le sucre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`avance de 1,<br>pivote à droite,<br>avance de 2`,tq('A'),tq('deux')],[`avance de 2,<br>pivote à gauche,<br>avance de 1`,tq('B'),tq('un',2)],[`avance de 1,<br>pivote à gauche,<br>avance de 2`,tq('C'),tq('deux',3)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repCd15',T>=r&&T<com); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tSucre?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
