/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 17 : « Le robot et le coquillage » (micro ce1_algo_defi), 09/12/2026.
   Voix (« go » de Frédéric le 09/12) : manim/voix/margo-sda-ce1-algo-defi-short.json.
   La plage quadrillée ; le petit robot en [1, 4] regarde vers le haut ; le coquillage 3 cases devant lui, en [1, 1].
   Q : quel programme ? A « répète 3 fois : avance d'1 case », B « avance d'1 case, avance d'1 case », C « avance de 3 cases, avance d'1 case » → A.
   Réponse : le robot joue A, « 1 + 1 + 1 = 3 » ; B s'arrête à 2 cases (trop tôt), C va à 4 cases (trop loin), marqués en pointillés.
   Commentaire : un programme encore plus court, avec une seule instruction. Ceinture blanche. Dessins locaux (suffixe Ad17).
   ============================================================ */
FILMS['algo-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.355,'01-question':18.12,'01b-reponse':8.175,'02-commentaire':8.96,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:44px!important;min-height:84px;line-height:1.12;} #carte .q{font-size:46px!important;} body.repAd17 #carte .q{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tRobot=m0('robot'), tCoq0=m0('coquillage'), tTrois0=m0('trois'), tDevant0=m0('devant');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tUne=mr('Une'), tFois=mr('fois'), tTroisC=mr('trois',2), tCases=mr('cases'), tBr=mr('B'), tTot=mr('tôt'), tCr=mr('C'), tLoin=mr('loin');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tCourt=mc('court'), tSeule=mc('seule'), tInstr=mc('instruction'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  /* ---------- dessins ---------- */
  /* LA PLAGE quadrillée : G = {x, y, s, cols, rows} ; le sable, la mer au-dessus */
  function plageAd17(c,G,T,{z=1}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
    c.fillStyle='#4dabf7'; c.fillRect(0,0,1056,120); c.fillStyle='#a5d8ff'; for(let n=0;n<6;n++){ const xx=((n*210+T*30)%1200)-80; c.beginPath(); c.ellipse(xx,112,90,14,0,0,7); c.fill(); }
    c.fillStyle='#ffe8a3'; c.fillRect(0,120,1056,600);
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle='#fff3bf'; c.fillRect(x,y,cols*s,rows*s);
    c.strokeStyle='#d9a55b'; c.lineWidth=4; c.beginPath();
    for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
    c.restore(); }
  const centre=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  function caseAd17(c,G,i,j,coul,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+4,G.y+j*G.s+4,G.s-8,G.s-8); c.restore(); }
  /* LE COQUILLAGE (une coquille Saint-Jacques rose), centré en (x, y) */
  function coquillageAd17(c,x,y,s,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s/100; c.save();
    if(lueur>0) lueurCP(c,x,y,s*.7,lueur);
    c.translate(x,y); c.scale(k,k);
    c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(4,36,40,9,0,0,7); c.fill();
    c.fillStyle='#ffa8a8'; c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(0,34); c.lineTo(-40,-4); c.quadraticCurveTo(0,-56,40,-4); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); for(let n=-3;n<=3;n++){ c.moveTo(0,34); c.lineTo(n*12,-28+Math.abs(n)*4); } c.stroke();
    c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(-12,28,24,12,4); c.fill(); c.stroke();
    c.restore(); }
  /* LE ROBOT vu d'en haut (même modèle qu'au 14), centré en (x, y) */
  function robotAd17(c,x,y,s,ang,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), r=s*.36; c.save();
    if(lueur>0) lueurCP(c,x,y,s*.62,lueur);
    c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
    c.fillStyle='#343a40'; c.fillRect(-r*1.15,-r*.6,r*.32,r*1.2); c.fillRect(r*.83,-r*.6,r*.32,r*1.2);
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(0,-r*1.38); c.lineTo(r*.46,-r*.72); c.lineTo(-r*.46,-r*.72); c.closePath(); c.fill();
    c.fillStyle='#1c7ed6'; c.fillRect(-r*.55,-r*.62,r*1.1,r*.36);
    c.fillStyle='#fff'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*r*.27,-r*.44,r*.1,0,7); c.fill(); });
    c.restore(); }
  /* une case « fantôme » en pointillés, avec sa lettre (le programme B ou C) */
  function fantomeAd17(c,G,i,j,l,mot2,{z=1}={}){ if(z<=0) return; const [x,y]=centre(G,i,j); c.save();
    c.setLineDash([12,9]); c.strokeStyle='#c92a2a'; c.lineWidth=6; c.strokeRect(G.x+i*G.s+8,G.y+j*G.s+8,G.s-16,G.s-16); c.restore();
    rondNombreE(c,l,x,y,34,{z,coul:'#ff8787'}); etiquetteME(c,mot2,G.x+G.s*G.cols+150,y,44,{z,coul:'#c92a2a'}); }

  /* ---------- la scène ---------- */
  const G={x:350,y:132,s:116,cols:3,rows:5}, DEP=[1,4], COQ=[1,1], HAUT=-Math.PI/2;
  const pas=[tUne,tUne+.45,tUne+.9];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    if(T>=com){ /* à toi : encore plus court, une seule instruction */
      const GC={x:350,y:132,s:116,cols:3,rows:5}; plageAd17(c,GC,T);
      coquillageAd17(c,...centre(GC,...COQ),124); robotAd17(c,...centre(GC,...DEP),GC.s,HAUT);
      if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,180,200,56,{z:zoom(T,tToi,.45),coul:'#c92a2a'});
      if(T>=tCourt) etiquetteME(c,'plus court',860,250,58,{z:zoom(T,tCourt,.45),coul:'#1864ab'});
      if(T>=tSeule){ etiquetteME(c,'1 seule',880,370,50,{z:zoom(T,tSeule,.45),coul:'#e8590c'}); etiquetteME(c,'instruction',880,450,44,{z:zoom(T,tSeule,.45),coul:'#e8590c'}); }
      if(T>=tInstr) rondNombreE(c,'?',880,580,64,{z:zoom(T,tInstr,.5)});
      tab.maj(); return; }
    const enRep=T>=r;
    plageAd17(c,G,T,{z:zoom(T,tRobot-.3,.4)});
    const n=enRep?pas.filter(t=>T>=t).length:0;
    let jr=DEP[1]; if(enRep){ jr=DEP[1]; pas.forEach(t=>{ jr-=douxE(entreE(T,t,t+.4)); }); }
    for(let m=1;m<=n;m++) caseAd17(c,G,1,DEP[1]-m,'#ffd43b',.5);
    const gagne=enRep&&T>=tCases;
    if(gagne) caseAd17(c,G,...COQ,'#8ce99a',1);
    coquillageAd17(c,...centre(G,...COQ),124,{z:zoom(T,tCoq0-.1,.5),lueur:(!enRep&&T>=tCoq0&&T<q)||gagne?1:0});
    if(!enRep&&T>=tTrois0&&T<q) rondNombreE(c,'3',G.x-60,centre(G,0,2.5)[1],40,{z:zoom(T,tTrois0,.5)});
    if(!enRep&&T>=tTrois0&&T<q){ c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.moveTo(G.x-20,G.y+G.s); c.lineTo(G.x-34,G.y+G.s); c.lineTo(G.x-34,G.y+G.s*4); c.lineTo(G.x-20,G.y+G.s*4); c.stroke(); }
    /* les programmes B et C, à côté : où ils s'arrêtent */
    if(enRep&&T>=tBr) fantomeAd17(c,G,1,2,'B','trop tôt',{z:zoom(T,tBr,.5)});
    if(enRep&&T>=tCr) fantomeAd17(c,G,1,0,'C','trop loin',{z:zoom(T,tCr,.5)});
    /* « 1 + 1 + 1 = 3 » */
    if(enRep&&T>=tUne){ const parts=[['1',pas[0],'60'],['+',pas[1],'115'],['1',pas[1],'170'],['+',pas[2],'225'],['1',pas[2],'280'],['=',tTroisC,'60'],['3',tTroisC,'130']];
      parts.forEach(([s,t,x],k)=>{ if(T>=t) ecrire(c,s,+x,k<5?250:340,70*zoom(T,t,.45),s==='3'?'#2b8a3e':'#212529','center'); });
      if(T>=tTroisC) etiquetteME(c,'cases',230,340,40,{z:zoom(T,tCases,.45),coul:'#2b8a3e'}); }
    const [xr,yr]=centre(G,1,jr);
    robotAd17(c,xr,yr,G.s,HAUT,{z:zoom(T,tRobot-.15,.4),lueur:!enRep&&T>=tDevant0&&T<q?entreE(T,tDevant0,tDevant0+.4)*.7:0});
    if(T>=q&&!enRep&&T>=tQuel) ecrire(c,'?',G.x+G.s*G.cols+110,G.y+G.s*2.5,110*zoom(T,tQuel,.5),CRAIE.jaune);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quel programme'),qd(`l'amène au coquillage${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd(`Une case, trois fois${NBSP}:`),rd('trois cases.'),rd(`B s'arrête trop tôt,`),rd('C va trop loin.')];

  const svg=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="0" y="0" width="330" height="40" fill="#4dabf7"/><rect x="0" y="40" width="330" height="210" fill="#ffe8a3"/>`+
    `<rect x="80" y="50" width="70" height="190" fill="#fff3bf" stroke="#d9a55b" stroke-width="3"/>`+[1,2,3,4].map(j=>`<line x1="80" y1="${50+j*38}" x2="150" y2="${50+j*38}" stroke="#d9a55b" stroke-width="3"/>`).join('')+
    `<path d="M115,122 L95,102 Q115,76 135,102 Z" fill="#ffa8a8" stroke="#e03131" stroke-width="2"/>`+
    `<circle cx="115" cy="221" r="14" fill="#ced4da" stroke="#495057" stroke-width="2"/><polygon points="115,199 122,210 108,210" fill="#e8590c"/>`+
    `<text x="250" y="170" font-family="Segoe UI" font-weight="900" font-size="100" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Quel<br>programme${NBSP}?`,svg);
  return { clips,FIN,titre:'Le robot et le coquillage',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`répète 3 fois${NBSP}:<br>avance d'1 case`,tq('A'),tq('case')],[`avance d'1 case,<br>avance d'1 case`,tq('B'),tq('case',3)],[`avance de 3 cases,<br>avance d'1 case`,tq('C'),tq('case',4)]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repAd17',T>=r&&T<com); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCases?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
