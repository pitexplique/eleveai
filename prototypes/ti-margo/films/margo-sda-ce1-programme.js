/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 14 : « Le robot ramasseur de balles » (micro ce1_algo_instruction), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-programme-short.json.
   Un court de tennis quadrillé ; le petit robot ramasseur, tourné vers le haut, en [2, 5] ; trois cartes : avance de 3 cases, pivote à gauche, avance de 2 cases.
   A [0, 2] (bonne), B [4, 2] (pivote du mauvais côté), C [2, 0] (avance tout droit) ; chemin NON dessiné avant la réponse.
   Commentaire : le programme ; « ? » (combien de cases en tout ?). Ceinture blanche. ⛔ Aucun nombre sur le quadrillage.
   Dessins locaux (suffixe Pg14) : courtPg14, robotPg14, robotEtatPg14, cartePg14, ballePg14.
   ============================================================ */
FILMS['programme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.58,'01-question':12.97,'01b-reponse':6.85,'02-commentaire':8.0,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tRobot=m0('robot'), tBalles=m0('balles'), tTennis=m0('tennis'), tHaut0=m0('haut');
  const mq=(w,n=1)=>mot('01-question',w,n), tC1=mq('trois'), tC2=mq('pivote'), tC3=mq('deux'), tQuelle=mq('Quelle'), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tTrois=mr('Trois'), tPivote=mr('pivote'), tDeux=mr('deux'), tBalle=mr('balle'), tA2=mr('A',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tCombien=mc('combien'), tTout=mc('tout'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  /* ---------- dessins ---------- */
  /* LE COURT DE TENNIS quadrillé : G = {x, y, s, cols, rows} ; surface bleue, lignes blanches, le filet en haut */
  function courtPg14(c,G,{z=1}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='#2f9e44'; c.fillRect(x-22,y-18,cols*s+44,rows*s+36);
    c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle='#4c6ef5'; c.fillRect(x,y,cols*s,rows*s);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.beginPath();
    for(let i=1;i<cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=1;j<rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=8; c.strokeRect(x,y,cols*s,rows*s);
    c.restore(); }
  const centre=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  function casePg14(c,G,i,j,coul,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+4,G.y+j*G.s+4,G.s-8,G.s-8); c.restore(); }
  /* une balle de tennis (jaune, sa couture blanche) */
  function ballePg14(c,x,y,r,{z=1,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.12,z); c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); c.scale(k,k);
    c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(4,r*.9,r*.8,r*.25,0,0,7); c.fill();
    c.fillStyle='#d8f5a2'; c.strokeStyle='#5c940d'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=r*.14; c.beginPath(); c.arc(-r*1.05,0,r*.8,-.9,.9); c.stroke(); c.beginPath(); c.arc(r*1.05,0,r*.8,Math.PI-.9,Math.PI+.9); c.stroke(); c.restore(); }
  /* LE ROBOT RAMASSEUR vu d'en haut, centré en (x, y), case de côté s ; ang = où il regarde (haut = -π/2) ; un panier sur le dos */
  function robotPg14(c,x,y,s,ang,{z=1,lueur=0,pleine=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), r=s*.36; c.save();
    if(lueur>0) lueurCP(c,x,y,s*.62,lueur);
    c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
    c.fillStyle='#343a40'; c.fillRect(-r*1.15,-r*.6,r*.32,r*1.2); c.fillRect(r*.83,-r*.6,r*.32,r*1.2);
    c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(0,-r*1.38); c.lineTo(r*.46,-r*.72); c.lineTo(-r*.46,-r*.72); c.closePath(); c.fill();
    c.fillStyle='#1c7ed6'; c.fillRect(-r*.55,-r*.62,r*1.1,r*.36);
    c.fillStyle='#fff'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*r*.27,-r*.44,r*.1,0,7); c.fill(); });
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,r*.22,r*.46,0,7); c.stroke();
    if(pleine>0){ c.globalAlpha=Math.min(1,pleine); c.fillStyle='#d8f5a2'; c.beginPath(); c.arc(0,r*.22,r*.3,0,7); c.fill(); c.globalAlpha=1; }
    c.restore(); }
  /* le programme joué : prog = [[instant, 'a' | 'd' | 'g'], …] ; renvoie {i, j, ang, vues} */
  function robotEtatPg14(T,[i0,j0],ang0,prog,d=.36){ let i=i0, j=j0, ang=ang0; const vues=[];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,vues}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,vues}; } }
    return {i,j,ang,vues}; }
  /* une carte d'instruction : 2 lignes (« | »), icône 'a' (avance), 'd' / 'g' (pivote à droite / à gauche) ; dos = retournée (« ? ») */
  function cartePg14(c,x,y,w,h,txt,{icone='a',dos=false,lueur=0,pale=0,z=1,taille=44}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save();
    c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2); if(pale>0) c.globalAlpha=1-.55*Math.min(1,pale);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-12,-12,w+24,h+24,20); c.fill(); }
    c.fillStyle=dos?'#1971c2':'#fff9db'; c.strokeStyle=dos?'#a5d8ff':'#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
    if(dos){ ecrire(c,'?',w/2,h/2,h*.6,'#fff'); c.restore(); return; }
    const ix=h*.42, iy=h/2, L=h*.26; c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=h*.08; c.lineCap='round';
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); } else { c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.2); c.quadraticCurveTo(ix,iy-L*.7,ix+(icone==='d'?L*.5:-L*.5),iy-L*.7); } c.stroke();
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); }
    else { const sx=icone==='d'?1:-1, px=ix+sx*L*.95; c.moveTo(px,iy-L*.7); c.lineTo(px-sx*L*.6,iy-L*1.15); c.lineTo(px-sx*L*.6,iy-L*.25); } c.closePath(); c.fill();
    const lignes=txt.split('|'); lignes.forEach((s,n)=>ecrire(c,s,h*.8,h/2+(n-(lignes.length-1)/2)*taille*1.1,taille,'#343a40','left'));
    c.restore(); }

  /* ---------- la scène ---------- */
  const G={x:293,y:150,s:94,cols:5,rows:6}, HAUT=-Math.PI/2, DEP=[2,5];
  const CA=[[24,12,`avance|de 3${NBSP}cases`,'a',tC1],[366,12,'pivote|à gauche','g',tC2],[708,12,`avance|de 2${NBSP}cases`,'a',tC3]], CW=324, CH=120;
  const BAL=[[0,2,'A',tAq],[4,2,'B',tBq],[2,0,'C',tCq]];
  const pas3=[tTrois,tTrois+.42,tTrois+.84];
  const prog=[[pas3[0],'a'],[pas3[1],'a'],[pas3[2],'a'],[tPivote,'g'],[tDeux,'a'],[tDeux+.42,'a']];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    if(T>=com){ /* à toi : le programme, et « ? » */
      CA.forEach(([x,y,txt,ic],k)=>cartePg14(c,x,130,CW,CH,txt,{icone:ic,z:zoom(T,com+.15+k*.15,.4)}));
      robotPg14(c,300,480,270,HAUT,{z:zoom(T,com+.6,.4)});
      if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,600,380,58,{z:zoom(T,tToi,.45),coul:'#c92a2a'});
      if(T>=tCombien) rondNombreE(c,'?',620,540,70,{z:zoom(T,tCombien,.5)});
      if(T>=tTout) etiquetteME(c,'en tout',840,540,52,{z:zoom(T,tTout,.45),coul:'#1864ab'});
      tab.maj(); return; }
    const enRep=T>=r;
    courtPg14(c,G,{z:zoom(T,tTennis-.3,.4)});
    /* les cartes : retournées pendant l'accroche, lues au mot pendant la question ; à la réponse, la carte jouée s'éclaire */
    const joue=[[pas3[0],tPivote],[tPivote,tDeux],[tDeux,tBalle]];
    CA.forEach(([x,y,txt,ic,tl],k)=>{ const [t0,t1]=joue[k], lu=enRep&&T>=t0&&T<t1?1:0;
      cartePg14(c,x,y,CW,CH,txt,{icone:ic,dos:T<tl,lueur:lu,z:zoom(T,tRobot+.3+k*.12,.4)}); });
    const e=enRep?robotEtatPg14(T,DEP,HAUT,prog):{i:DEP[0],j:DEP[1],ang:HAUT,vues:[]};
    if(enRep) e.vues.forEach(([i,j])=>casePg14(c,G,i,j,'#ffd43b',.5));
    /* les balles, puis leurs lettres à la question */
    BAL.forEach(([i,j,l,t],k)=>{ const [x,y]=centre(G,i,j); const bon=enRep&&T>=tA2&&k===0;
      if(bon) casePg14(c,G,i,j,'#8ce99a',1);
      const ram=k===0&&enRep?entreE(T,tBalle,tBalle+.5):0;
      ballePg14(c,x,y-10,34,{z:zoom(T,tBalles+k*.12,.5),a:1-ram});
      if(T>=q&&T>=t) rondNombreE(c,l,x,y+30,27,{z:zoom(T,t,.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
    /* le compte des cases, au mot, à côté du court */
    if(enRep&&T<tBalle){ const n3=pas3.filter(t=>T>=t).length, n2=[tDeux,tDeux+.42].filter(t=>T>=t).length;
      if(n3>0&&T<tDeux) rondNombreE(c,String(n3),G.x+G.s*G.cols+70,centre(G,0,5-n3)[1],42,{z:zoom(T,pas3[n3-1],.5)});
      if(n2>0) rondNombreE(c,String(n2),...centre(G,2-n2,1),40,{z:zoom(T,tDeux+(n2-1)*.42,.5)}); }
    const [xr,yr]=centre(G,e.i,e.j);
    robotPg14(c,xr,yr,G.s,e.ang,{z:zoom(T,tRobot-.15,.4),lueur:!enRep&&T>=tHaut0&&T<q?entreE(T,tHaut0,tHaut0+.4)*.7:0,pleine:enRep?entreE(T,tBalle+.2,tBalle+.6):0});
    if(!enRep&&T>=tHaut0&&T<q){ const [x,y]=centre(G,DEP[0],DEP[1]); flecheRD(c,x+62,y+20,x+62,y-70,{u:entreE(T,tHaut0,tHaut0+.4),coul:'#ffd43b',lw:10}); }
    if(T>=q&&!enRep&&T>=tQuelle) ecrire(c,'?',G.x+G.s*G.cols+80,G.y+G.s*3.5,110*zoom(T,tQuelle,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Quelle'); const phraseQ=[qd('Quelle balle'),qd(`ramasse-t-il${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep1=phraseE(`la balle A${NBSP}!`,[mr('la',2),tBalle,tA2]);

  const svg=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="40" y="20" width="200" height="220" fill="#4c6ef5" stroke="#fff" stroke-width="6"/>`+
    [1,2,3,4].map(i=>`<line x1="${40+i*40}" y1="20" x2="${40+i*40}" y2="240" stroke="rgba(255,255,255,.5)" stroke-width="2"/>`).join('')+
    [1,2,3,4].map(j=>`<line x1="40" y1="${20+j*44}" x2="240" y2="${20+j*44}" stroke="rgba(255,255,255,.5)" stroke-width="2"/>`).join('')+
    `<circle cx="60" cy="86" r="14" fill="#d8f5a2" stroke="#5c940d" stroke-width="2"/><circle cx="220" cy="86" r="14" fill="#d8f5a2" stroke="#5c940d" stroke-width="2"/>`+
    `<circle cx="140" cy="218" r="16" fill="#ffe066" stroke="#e67700" stroke-width="3"/><polygon points="140,194 148,206 132,206" fill="#e8590c"/>`+
    `<text x="292" y="150" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Quelle<br>balle${NBSP}?`,svg);
  return { clips,FIN,titre:'Le robot ramasseur de balles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tBalle?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
