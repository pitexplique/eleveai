/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 25 : « Le robot danseur » (micro cp_algo_instruction), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-instructions-short.json.
   Le robot sur une scène quadrillée, tourné vers le haut ; trois cartes : avance d'1 case, tourne à gauche, avance d'1 case.
   A [3, 2] (à droite), B [1, 2] (bonne), C [1, 3] (sans avancer d'abord) ; chemin NON dessiné avant la réponse.
   Commentaire : deux cartes « tourne à droite ». Ceinture blanche. ⛔ Aucun nombre sur le quadrillage.
   Dessins locaux : quadrilRpE, caseRpE, emojiRpE, flecheRpE… (repérage) ; robotAlE, robotEtatAlE, carteAlE (algorithmique).
   ============================================================ */
FILMS['instructions']=function(outils){
  const DUR={'00-accroche':5.585,'01-question':12.19,'01b-reponse':7.505,'02-commentaire':8.63,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tRobot=m0('robot'), tDanse=m0('danse'), tTrois=m0('trois'), tCartes=m0('cartes');
  const mq=(w,n=1)=>mot('01-question',w,n), tC1=mq("d'une"), tC2=mq('tourne'), tC3=mq("d'une",2), tOu=mq('Où'), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tUne=mr('Une'), tTourne=mr('tourne'), tUne2=mr('une',2), tArrive=mr('arrive'), tB2=mr('B',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tRobotC=mc('robot'), tDeux=mc('deux'), tOuC=mc('où'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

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

  /* ---------- la scène ---------- */
  const G={x:216,y:188,s:125,cols:5,rows:4}, HAUT=-Math.PI/2;   /* 01/12 : agrandi */
  const CA=[[14,10,'avance|d\'1 case','a'],[368,10,'tourne|à gauche','g'],[722,10,'avance|d\'1 case','a']], CW=320, CH=150;
  const CQ=[[3,2,'A',tAq],[1,2,'B',tBq],[1,3,'C',tCq]];
  const prog=[[tUne,'a'],[tTourne,'g'],[tUne2,'a']];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : deux fois « tourne à droite » */
      carteAlE(c,90,40,380,140,'tourne|à droite',{icone:'d',taille:40,z:zoom(T,com+.2,.4)}); carteAlE(c,586,40,380,140,'tourne|à droite',{icone:'d',taille:40,z:zoom(T,com+.35,.4)});
      if(T>=tDeux) ecrire(c,'2 fois',528,240,56*zoom(T,tDeux,.4),CRAIE.jaune);
      const GC={x:428,y:320,s:200,cols:1,rows:1}; quadrilRpE(c,GC); robotAlE(c,528,420,200,HAUT,{z:zoom(T,tRobotC-.1,.4)});
      if(T>=tOuC) ecrire(c,'?',800,420,110*zoom(T,tOuC,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    quadrilRpE(c,G,{z:zoom(T,tMon,.4),fond:'#fff0f6',trait:'#c2255c'});
    /* les cartes : retournées pendant l'accroche, lues pendant la question */
    CA.forEach(([x,y,txt,ic],k)=>{ const tl=[tC1,tC2,tC3][k], tj=prog[k][0];
      const lu=enRep&&T>=tj&&T<tj+1.1?entreE(T,tj,tj+.3):0;
      carteAlE(c,x,y,CW,CH,txt,{icone:ic,dos:T<tl,lueur:lu,z:zoom(T,tCartes-.2+k*.12,.4),taille:40}); });
    if(T<q&&T>=tTrois) rondNombreE(c,'3',528,172,22,{z:zoom(T,tTrois,.5)});
    const e=enRep?robotEtatAlE(T,[2,3],HAUT,prog):{i:2,j:3,ang:HAUT,vues:[]};
    if(enRep) e.vues.forEach(([i,j])=>caseRpE(c,G,i,j,'#ffd43b',.55));
    CQ.forEach(([i,j,l,t],k)=>{ if(T<q||T<t) return; const bon=enRep&&T>=tB2&&k===1, pale=enRep&&T>=tB2&&k!==1;
      if(bon) caseRpE(c,G,i,j,'#8ce99a',1);
      const [x,y]=centreRp(G,i,j); rondNombreE(c,l,x,y,42,{z:zoom(T,t,.5)*(pale?.8:1),coul:bon?CRAIE.ok:CRAIE.jaune}); });
    const danse=enRep&&T>=tArrive?Math.sin((T-tArrive)*7)*.5*Math.max(0,1-(T-tArrive)/2):0;
    const [xr,yr]=centreRp(G,e.i,e.j); robotAlE(c,xr,yr,G.s,e.ang+danse,{z:zoom(T,tRobot-.15,.4)});
    if(T>=q&&!enRep&&T>=tOu) ecrire(c,'?',G.x+G.s*G.cols+70,G.y+G.s*2,100*zoom(T,tOu,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); qd.jusque('Où'); const phraseQ=[qd('Où arrive-t-il ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('Il arrive en B',[mr('Il'),tArrive,mr('en'),tB2]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="95" y="60" width="140" height="112" fill="#fff0f6" stroke="#c2255c" stroke-width="3"/>`+
    [1,2,3].map(i=>`<line x1="${95+i*35}" y1="60" x2="${95+i*35}" y2="172" stroke="#c2255c" stroke-width="3"/>`).join('')+[1,2].map(j=>`<line x1="95" y1="${60+j*37.3}" x2="235" y2="${60+j*37.3}" stroke="#c2255c" stroke-width="3"/>`).join('')+
    `<circle cx="165" cy="154" r="13" fill="#ced4da" stroke="#495057" stroke-width="2"/><polygon points="165,134 172,145 158,145" fill="#e8590c"/>`+
    `<text x="280" y="120" font-family="Segoe UI" font-weight="800" font-size="56" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où arrive<br>le robot ?',svg);
  return { clips,FIN,titre:'Le robot danseur',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tArrive?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
