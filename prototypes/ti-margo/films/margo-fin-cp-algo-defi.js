/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 28 : « Le code secret » (micro cp_algo_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-algo-defi-short.json.
   Un quadrillage NU, un coffre fermé à côté ; le code secret ↑ → → ↑ sur un papier. A [2, 1], B [3, 2], C [3, 1] (bonne) ;
   la clé est cachée, le chemin NON dessiné avant la réponse. Commentaire : le code → → ↓. Ceinture blanche.
   Dessins locaux : quadrilRpE, caseRpE, emojiRpE, flecheRpE, cheminRpE… (repérage) ; codeAlE (algorithmique).
   ============================================================ */
FILMS['algo-defi']=function(outils){
  const DUR={'00-accroche':6.605,'01-question':8.23,'01b-reponse':8.79,'02-commentaire':10.03,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tUn=m0('Un'), tCle0=m0('clé'), tCode0=[m0('haut'),m0('droite'),m0('droite',2),m0('haut',2)];
  const mq=(w,n=1)=>mot('01-question',w,n), tOu=mq('Où'), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tPas=[mr('Haut'),mr('droite'),mr('droite',2),mr('haut',2)], tCle=mr('clé'), tC2=mr('C',2), tOuvre=mr("s'ouvre");
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCodeC=[mc('droite'),mc('droite',2),mc('bas')], tCombien=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tUn-.08;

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
  /* une petite flèche dans une case (le code du chemin) */
  function flecheCaseRpE(c,G,i,j,dir,u=1,coul='#e8590c'){ if(u<=0) return; const [x,y]=centreRp(G,i,j), d=G.s*.3, [dx,dy]={d:[1,0],g:[-1,0],h:[0,-1],b:[0,1]}[dir];
    flecheRpE(c,x-dx*d,y-dy*d,x+dx*d,y+dy*d,u,coul,8); }

  /* ---------- dessins du paquet « algorithmique » ---------- */
  /* LE ROBOT vu d'en haut, centré en (x, y), dans une case de côté s ; ang = où il regarde (haut = -π/2, droite = 0, bas = π/2, gauche = π) */
  function robotAlE(c,x,y,s,ang,{z=1,lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.1,z), r=s*.36; c.save(); c.globalAlpha=Math.min(1,a);
    if(lueur>0) lueurCP(c,x,y,s*.6,lueur);
    c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
    c.fillStyle='#343a40'; c.fillRect(-r*1.12,-r*.55,r*.3,r*1.1); c.fillRect(r*.82,-r*.55,r*.3,r*1.1);
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(0,-r*1.35); c.lineTo(r*.45,-r*.72); c.lineTo(-r*.45,-r*.72); c.closePath(); c.fill();
    c.fillStyle='#1c7ed6'; c.fillRect(-r*.55,-r*.6,r*1.1,r*.38);
    c.fillStyle='#fff'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*r*.27,-r*.41,r*.1,0,7); c.fill(); });
    c.restore(); }
  /* le programme du robot : prog = [[instant, 'a' | 'd' | 'g'], …] (a = avance d'une case, d / g = tourne à droite / à gauche) ;
     renvoie {i, j, ang, vues} à l'instant T (position fractionnaire pendant un mouvement) */
  function robotEtatAlE(T,[i0,j0],ang0,prog,d=.38){ let i=i0, j=j0, ang=ang0; const vues=[];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,vues}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,vues}; } }
    return {i,j,ang,vues}; }
  /* une carte d'instruction : txt (une ou deux lignes séparées par « | »), icône 'a' (flèche droite devant), 'd' (virage à droite), 'g' (virage à gauche) ;
     dos = la carte est retournée (bleue, un « ? ») */
  function carteAlE(c,x,y,w,h,txt,{icone='a',dos=false,lueur=0,z=1,taille=30,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.08,z); c.save(); c.globalAlpha=Math.min(1,a);
    c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-10,-10,w+20,h+20,18); c.fill(); }
    c.fillStyle=dos?'#1971c2':'#fff9db'; c.strokeStyle=dos?'#a5d8ff':'#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
    if(dos){ ecrire(c,'?',w/2,h/2,h*.6,'#fff'); c.restore(); return; }
    const ix=h*.5, iy=h/2, L=h*.28; c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=h*.08; c.lineCap='round';
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); } else { c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.2); c.quadraticCurveTo(ix,iy-L*.7,ix+(icone==='d'?L*.5:-L*.5),iy-L*.7); } c.stroke();
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); }
    else { const sx=icone==='d'?1:-1, px=ix+sx*L*.95; c.moveTo(px,iy-L*.7); c.lineTo(px-sx*L*.6,iy-L*1.15); c.lineTo(px-sx*L*.6,iy-L*.25); } c.closePath(); c.fill();
    const lignes=txt.split('|'); lignes.forEach((s,n)=>ecrire(c,s,h*.92,h/2+(n-(lignes.length-1)/2)*taille*1.1,taille,'#343a40','left'));
    c.restore(); }
  /* un CODE de flèches : dirs = 'ddh…' (d = droite, g = gauche, h = haut, b = bas), à partir de (x, y), une flèche tous les pas ;
     u(k) = apparition de la flèche k (0 → 1), l(k) = lueur de la flèche k */
  function codeAlE(c,x,y,dirs,pas,{u=()=>1,l=()=>0,coul='#ff922b',lw=10}={}){ [...dirs].forEach((d,k)=>{ const v=u(k); if(v<=0) return;
    const cx=x+k*pas+pas/2, h=pas*.36, [dx,dy]={d:[1,0],g:[-1,0],h:[0,-1],b:[0,1]}[d];
    const lu=l(k); if(lu>0) lueurCP(c,cx,y,pas*.5,lu);
    flecheRpE(c,cx-dx*h,y-dy*h,cx+dx*h,y+dy*h,v,coul,lw); }); }
  /* un arrosoir (vu de côté), centré en (x, y) */
  function arrosoirAlE(c,x,y,s,{z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.strokeStyle='#2b8a3e'; c.lineWidth=s*.09; c.lineCap='round'; c.beginPath(); c.moveTo(s*.25,-s*.05); c.lineTo(s*.62,-s*.38); c.stroke();
    c.beginPath(); c.arc(-s*.12,-s*.3,s*.2,Math.PI*1.05,Math.PI*1.95); c.stroke();
    c.fillStyle='#40c057'; c.beginPath(); c.roundRect(-s*.38,-s*.25,s*.62,s*.55,s*.08); c.fill();
    c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(s*.64,-s*.4,s*.08,s*.12,-.8,0,7); c.fill(); c.restore(); }

  /* ---------- la scène ---------- */
  const G={x:40,y:178,s:132,cols:5,rows:4};   /* 01/12 : agrandi */
  const CQ=[[2,1,'A',tAq],[3,2,'B',tBq],[3,1,'C',tCq]];
  const pas=[[tPas[0],0,-1],[tPas[1],1,0],[tPas[2],1,0],[tPas[3],0,-1]];
  /* le papier du code secret */
  function papier(c,x,y,w,h){ c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.stroke(); }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le code → → ↓ */
      papier(c,280,60,500,130); codeAlE(c,330,125,'ddb',130,{u:k=>entreE(T,tCodeC[k],tCodeC[k]+.25),coul:'#e8590c',lw:12});
      const GC={x:250,y:270,s:130,cols:4,rows:3}; quadrilRpE(c,GC); const [xp,yp]=centreRp(GC,0,0); emojiRpE(c,'🔵',xp,yp,104);
      if(T>=tCombien) ecrire(c,'?',900,465,110*zoom(T,tCombien,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    quadrilRpE(c,G,{z:zoom(T,tUn,.4)});
    /* le papier du code, en haut */
    papier(c,200,30,520,130);
    codeAlE(c,240,95,'hddh',110,{u:k=>entreE(T,tCode0[k],tCode0[k]+.25),l:k=>enRep&&T>=tPas[k]&&T<tCle?.7:0,coul:'#e8590c',lw:12});
    /* le coffre, à droite du quadrillage */
    const ouvre=enRep&&T>=tOuvre?entreE(T,tOuvre,tOuvre+.5):0;
    emojiRpE(c,'🧰',G.x+G.s*G.cols+130,G.y+G.s*3,170,{z:zoom(T,tUn+.2,.4)*(1-ouvre)});
    if(ouvre>0){ emojiRpE(c,'💰',G.x+G.s*G.cols+130,G.y+G.s*3,180,{z:ouvre}); for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,G.x+G.s*G.cols+130+Math.cos(a)*90*ouvre,G.y+G.s*3+Math.sin(a)*80*ouvre,12,'#ffd43b'); } }
    const ch=enRep?cheminRpE(T,[1,3],pas):{i:1,j:3,vues:[]};
    ch.vues.forEach(([i,j])=>caseRpE(c,G,i,j,'#ffd43b',.6));
    CQ.forEach(([i,j,l,t],k)=>{ if(T<q||T<t) return; const bon=enRep&&T>=tC2&&k===2, pale=enRep&&T>=tC2&&k!==2;
      if(bon) caseRpE(c,G,i,j,'#8ce99a',1);
      const [x,y]=centreRp(G,i,j); rondNombreE(c,l,x,y,46,{z:zoom(T,t,.5)*(pale?.8:1),coul:bon?CRAIE.ok:CRAIE.jaune}); });
    if(enRep&&T>=tCle){ const [x,y]=centreRp(G,3,1); emojiRpE(c,'🔑',x+34,y+34,100,{z:zoom(T,tCle,.5)}); }
    const [xp,yp]=centreRp(G,ch.i,ch.j); emojiRpE(c,'🔵',xp,yp,106,{z:zoom(T,tUn+.4,.4)});
    if(T>=q&&!enRep&&T>=tOu) ecrire(c,'?',G.x+G.s*G.cols+130,G.y+G.s,100*zoom(T,tOu,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où mène le code secret ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('La clé est en C',[mr('La'),tCle,mr('est'),mr('en'),tC2]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="40" width="250" height="70" rx="8" fill="#fff9db" stroke="#e67700" stroke-width="3"/>`+
    `<path d="M70 95 L70 62" stroke="#e8590c" stroke-width="7" stroke-linecap="round"/><polygon points="70,50 60,68 80,68" fill="#e8590c"/>`+
    [0,1].map(k=>`<path d="M${110+k*55} 75 L${143+k*55} 75" stroke="#e8590c" stroke-width="7" stroke-linecap="round"/><polygon points="${155+k*55},75 ${137+k*55},65 ${137+k*55},85" fill="#e8590c"/>`).join('')+
    `<path d="M240 95 L240 62" stroke="#e8590c" stroke-width="7" stroke-linecap="round"/><polygon points="240,50 230,68 250,68" fill="#e8590c"/>`+
    `<text x="165" y="170" font-size="48" text-anchor="middle" font-family="Segoe UI Emoji">🧰</text></svg>`;
  poserMiniature(outils,q-.3,'Le code<br>secret',svg);
  return { clips,FIN,titre:'Le code secret',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tOuvre?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
