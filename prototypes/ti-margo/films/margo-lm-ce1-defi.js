/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 09 : « La guirlande de la fête » (micro ce1_longueur_defi), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-defi-short.json.
   Une guirlande de 2 m ; j'en accroche 150 cm au-dessus de la porte : combien m'en reste-t-il ?
   Bonne réponse B (50 cm) : 2 m = 200 cm ; 200 − 150 = 50. Le bout qui pend est dessiné à la bonne proportion (50 pour 150).
   Commentaire : combien de morceaux de 50 cm dans 1 m ? Ceinture blanche.
   ============================================================ */

/* Une guirlande de fanions le long d'un chemin de points [[x,y],…] (pas = écart des fanions) ; lueur 0→1 */
function guirlandeLm9E(c,pts,{pas=62,lueur=0,coulFil='#495057'}={}){ if(pts.length<2) return;
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.55*lueur})`; c.lineWidth=60; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); c.lineCap='butt'; }
  c.strokeStyle=coulFil; c.lineWidth=6; c.beginPath(); pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke();
  const COUL=['#e03131','#fab005','#37b24d','#1c7ed6','#ae3ec9'];
  let reste=pas/2, k=0;
  for(let i=1;i<pts.length;i++){ const [x0,y0]=pts[i-1], [x1,y1]=pts[i], L=Math.hypot(x1-x0,y1-y0); if(L<=0) continue; const ux=(x1-x0)/L, uy=(y1-y0)/L;
    let d=reste; while(d<=L){ const x=x0+ux*d, y=y0+uy*d, vert=Math.abs(uy)>.8;
      c.fillStyle=COUL[k%5]; c.beginPath();
      if(vert){ c.moveTo(x,y-22); c.lineTo(x,y+22); c.lineTo(x+48,y); } else { c.moveTo(x-24,y); c.lineTo(x+24,y); c.lineTo(x,y+50); }
      c.closePath(); c.fill(); k++; d+=pas; }
    reste=d-L; } }
/* La porte en bois, son cadre et sa poignée : (x, yBas), w, h */
function porteLm9E(c,x,yBas,w,h){ c.fillStyle='#f1f3f5'; c.fillRect(x-w/2-16,yBas-h-16,w+32,h+16);
  c.fillStyle='#a0522d'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.fillRect(x-w/2,yBas-h,w,h); c.strokeRect(x-w/2,yBas-h,w,h);
  c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.strokeRect(x-w/2+22,yBas-h+24,w-44,h*.38); c.strokeRect(x-w/2+22,yBas-h*.52,w-44,h*.42);
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x+w/2-26,yBas-h*.5,9,0,7); c.fill(); }
/* Une bande (de papier) : (x0, y) = le bord gauche au milieu, L = longueur, h = épaisseur */
function bandeLm9E(c,x0,y,L,h,{coul='#ffd8a8',bord='#d9480f',z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y-h/2,L,h,8); c.fill(); c.stroke(); c.restore(); }

/* Une ligne de calcul : items = [[texte, t, coul]] posés à la suite, centrés en x */
function ligneLm9E(c,T,items,x,y,taille,coul='#212529'){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=items.map(([s])=>c.measureText(s).width), gap=taille*.3, tot=ws.reduce((a,b)=>a+b,0)+gap*(items.length-1); let xx=x-tot/2;
  items.forEach(([s,t,co],k)=>{ if(T>=t) ecrire(c,s,xx+ws[k]/2,y,taille*zoom(T,t,.4),co||coul); xx+=ws[k]+gap; }); }

FILMS['defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.375,'01-question':14.41,'01b-reponse':9.075,'02-commentaire':8.485,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;} #carte .q{font-size:44px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tGuir0=m0('guirlande'), tDeux0=m0('deux'), tAccr0=m0('accroche'), tCent0=m0('cent'), tPorte0=m0('porte');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien'), tResteQ=mq('reste-t-il');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDeuxR=mr('Deux'), tDeuxR2=mr('deux',2), tCentsR=mr('cents'), tDeuxR3=mr('Deux',3), tMoinsR=mr('moins'), tCentR=mr('cent'), tCinqR=mr('cinquante',2), tCmR=mr('centimètres',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tMorcC=mc('morceaux'), tCinqC=mc('cinquante'), tUnC=mc('un'), tMetreC=mc('mètre'), tDis=mc('Dis-le');
  const finTitre=tGuir0-.3;

  /* la guirlande : 150 cm accrochés de X1 à X2 (460 px), 50 cm qui pendent (153 px) */
  const X1=60, X2=600, YG=250, PEND=180;
  const accroche=[[X1,YG-20],[X1+135,YG+12],[330,YG+24],[X2-135,YG+12],[X2,YG-20]];
  const pend=[[X2,YG-20],[X2,YG-20+PEND]];
  const ORANGE='#e67700';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien de morceaux de 50 cm dans 1 m ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,70,72*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tUnC){ bandeLm9E(c,88,330,880,110,{z:zoom(T,tUnC,.45)}); etiquetteME(c,`1${NBSP}m`,528,204,62,{z:zoom(T,tMetreC,.45),coul:'#d9480f'}); }
      if(T>=tCinqC){ bandeLm9E(c,88,510,440,110,{coul:'#c3fae8',bord:'#0ca678',z:zoom(T,tCinqC,.45)}); etiquetteME(c,`50${NBSP}cm`,308,510,56,{z:zoom(T,tCinqC,.45),coul:'#087f5b',fond:'#ffffff'}); }
      if(T>=tUnC+.4) rondNombreE(c,'?',780,500,62,{z:zoom(T,tUnC+.4,.5),coul:ORANGE});
      tab.maj(); return; }

    /* le mur, la porte, le sol */
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#d8b48a'; c.fillRect(0,640,1056,80);
    porteLm9E(c,330,640,250,380);
    const enR=T>=r;
    if(T>=tGuir0){ const u=Math.min(1,zoom(T,tGuir0,.45)); c.save(); c.globalAlpha=u;
      guirlandeLm9E(c,accroche); guirlandeLm9E(c,pend,{lueur:T>=q?(enR?(T>=tCinqR?1:.4):.8):0}); c.restore(); }
    if(T>=tCent0) etiquetteME(c,`150${NBSP}cm`,330,150,58,{z:zoom(T,tCent0,.45),coul:'#1c7ed6'});
    if(!enR){
      if(T>=tDeux0) etiquetteME(c,`2${NBSP}m`,800,110,66,{z:zoom(T,tDeux0,.45),coul:'#d9480f'});
      if(T>=tResteQ) rondNombreE(c,'?',720,330,62,{z:zoom(T,tResteQ,.5),coul:ORANGE}); }
    else {
      ligneLm9E(c,T,[[`2${NBSP}m`,tDeuxR,'#d9480f'],['=',tDeuxR2],[`200${NBSP}cm`,tDeuxR2,'#d9480f']],832,100,56);
      ligneLm9E(c,T,[['200',tDeuxR3],['−',tMoinsR],['150',tCentR,'#1c7ed6'],['=',tCinqR],['50',tCinqR,'#2b8a3e']],846,210,48); /* à droite du bout qui pend (fanions jusqu'à x 648) */
      if(T>=tCmR) etiquetteME(c,`50${NBSP}cm`,832,340,62,{z:zoom(T,tCmR,.45),coul:'#2b8a3e',lueur:1}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question\u00a0!'); const phraseQ=[qd('Combien de guirlande'),qd('me reste-t-il\u00a0?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd('et choisis\u00a0!')];
  const rd=dit('01b-reponse'); rd('Réponse B\u00a0!');
  const rep=[rd('Deux mètres, c\'est'),rd('deux cents centimètres.'),rd('Deux cents moins'),rd('cent cinquante\u00a0:'),rd('cinquante centimètres.')];

  const miniG=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#fff9db" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="70" y="110" width="110" height="130" fill="#a0522d" stroke="#5c3d1e" stroke-width="4"/>`+
    `<path d="M30 70 Q125 105 220 70 L220 125" fill="none" stroke="#495057" stroke-width="3"/>`+
    [[45,76,'#e03131'],[80,88,'#fab005'],[115,93,'#37b24d'],[150,90,'#1c7ed6'],[185,82,'#ae3ec9']].map(([x,y,co])=>`<path d="M${x-9} ${y} L${x+9} ${y} L${x} ${y+20} Z" fill="${co}"/>`).join('')+
    `<path d="M220 88 L220 104 L238 96 Z" fill="#e03131"/><path d="M220 110 L220 126 L238 118 Z" fill="#fab005"/>`+
    `<text x="275" y="125" font-size="60" font-weight="800" text-anchor="middle" fill="#e67700" font-family="Segoe UI">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>en reste-t-il ?',miniG);
  return { clips,FIN,titre:'La guirlande de la fête',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`150${NBSP}cm`,tq('A'),tq('cent')],[`50${NBSP}cm`,tq('B'),tq('cinquante',2)],[`1${NBSP}m`,tq('C'),tq('un')]],
      tete:[[r+.1,'Réponse '],[tB,'B\u00a0!']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 3e relecture : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tCmR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
