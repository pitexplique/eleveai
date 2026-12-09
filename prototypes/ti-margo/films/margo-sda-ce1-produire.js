/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 12 : « Le sport préféré » (micro ce1_donnees_produire), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-produire-short.json.
   Mes bâtons : foot 6, judo 4, natation 3 ; mon diagramme (axe 0 à 6) : la barre du judo n'est pas encore dessinée.
   Jusqu'où monte la barre du judo ? A à 2, B à 5, C à 4 → C. Réponse : les bâtons se comptent 1, 2, 3, 4 ; la barre monte jusqu'à 4.
   Commentaire : ton sport préféré ? Dessins propres à l'épisode (suffixe Sda12). Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ (valeurs écrites au-dessus des barres si ecrites[i]) : x0, yb = l'origine ; pas = la hauteur d'un carreau ; grad = ce que vaut un carreau ;
   u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; icones[i](c,x,y) sous la barre */
function diagSda12E(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],ecrites=[],tv=44,z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v/grad*pas;
  if(z<=0) return {bx,yv,xF};
  c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(x0-tn*1.9,yb-nc*pas-50,xF-x0+tn*1.9+20,nc*pas+50+tNom*2.1,18); c.fill();
  c.strokeStyle='#d0ebff'; c.lineWidth=3; for(let k=1;k<=nc;k++){ c.beginPath(); c.moveTo(x0,yb-k*pas); c.lineTo(xF,yb-k*pas); c.stroke(); }
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v/grad*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#e67700':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    if(ecrites[i]&&k>=1) ecrire(c,String(v),bx(i),yb-h-tv*.62,tv*(lu>0?1.15:1),lu>0?'#c92a2a':'#212529'); });
  c.strokeStyle='#343a40'; c.fillStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yb-nc*pas-30); c.stroke(); c.beginPath(); c.moveTo(x0,yb-nc*pas-44); c.lineTo(x0-11,yb-nc*pas-24); c.lineTo(x0+11,yb-nc*pas-24); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let k=0;k<=nc;k++){ const y=yb-k*pas, lu=num[k]||0; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0-12,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45+.4*Math.min(1,lu)})`; c.beginPath(); c.arc(x0-20-tn*.5,y,tn*.72,0,7); c.fill(); }
    ecrire(c,String(k*grad),x0-20,y,tn*(1+.25*Math.min(1,lu)),lu>0?'#c92a2a':'#212529','right'); }
  noms.forEach((nm,i)=>{ if(icones[i]) icones[i](c,bx(i),yb+tNom*.9); else ecrire(c,nm,bx(i),yb+tNom*.85,tNom,'#1864ab'); });
  c.restore(); return {bx,yv,xF}; }
/* Les bâtons d'une enquête : x, y = le pied du 1er bâton ; n bâtons (u = combien sont tracés, décimal) ; par paquets de 5 (le 5e barre les 4 autres) ;
   h = la hauteur ; e = l'écart ; compte = combien sont numérotés au-dessus */
function batonsSda12E(c,x,y,n,{u=n,h=70,e=22,coul='#343a40',compte=0,paquets=true}={}){ const xs=[]; let xx=x;
  for(let k=0;k<n;k++){ const dans5=paquets&&k%5===4; if(!dans5){ xs.push([xx,0]); xx+=e; } else xs.push([xx,1]); if(dans5) xx+=e*1.6; }
  c.save(); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round';
  xs.forEach(([bx,diag],k)=>{ const v=Math.min(1,u-k); if(v<=0) return;
    if(!diag){ c.beginPath(); c.moveTo(bx,y); c.lineTo(bx,y-h*v); c.stroke(); }
    else { const x0=bx-4*e-6; c.beginPath(); c.moveTo(x0,y-h*.15); c.lineTo(x0+(4*e+12)*v,y-h*.15-h*.7*v); c.stroke(); } });
  for(let k=0;k<Math.min(compte,xs.length);k++) if(!xs[k][1]) ecrire(c,String(k+1),xs[k][0],y-h-26,40,'#c92a2a');
  c.restore(); return xx; }
/* Les petits dessins des sports : un ballon, une ceinture de judo, une vague */
function sportSda12E(c,x,y,r,s){ c.save(); c.translate(x,y);
  if(s==='foot'){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='#212529';
    c.beginPath(); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*1.2566; c.lineTo(Math.cos(a)*r*.38,Math.sin(a)*r*.38); } c.closePath(); c.fill(); }
  else if(s==='judo'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(-r,-r*.8); c.lineTo(0,-r*.1); c.lineTo(r,-r*.8); c.lineTo(r,r); c.lineTo(-r,r); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fab005'; c.fillRect(-r,r*.1,2*r,r*.3); c.fillRect(-r*.2,r*.3,r*.16,r*.6); c.fillRect(r*.06,r*.3,r*.16,r*.6); }
  else { c.strokeStyle='#1c7ed6'; c.lineWidth=r*.22; c.lineCap='round'; for(const dy of [-r*.35,r*.3]){ c.beginPath(); for(let k=0;k<=20;k++){ const xx=-r+k*r/10; c.lineTo(xx,dy+Math.sin(k*.9)*r*.18); } c.stroke(); } }
  c.restore(); }
/* La cour de récré : mur, arbre, marelle, banc */
function courSda12E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#ffc9c9'; c.fillRect(0,120,1056,200); c.fillStyle='#e9ecef'; c.fillRect(0,320,1056,400);
  c.fillStyle='#8a5a2b'; c.fillRect(860,170,30,170); c.fillStyle='#40c057'; c.beginPath(); c.arc(875,160,90,0,7); c.fill();
  c.strokeStyle='#f06595'; c.lineWidth=5; [[150,560],[230,560],[190,490],[190,420]].forEach(([x,y])=>c.strokeRect(x,y,80,64)); ecrire(c,'1',190,592,34,'#f06595'); }

FILMS['produire']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.03,'01-question':14.495,'01b-reponse':6.555,'02-commentaire':6.66,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCopains0=m0('copains'), tSport0=m0('sport'), tDiagramme0=m0('diagramme');
  const mq=(w,n=1)=>mot('01-question',w,n), tBatonsQ=mq('bâtons'), tJudoQ=mq('judo'), tBarreQ=mq('barre');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tUn=mr('Un'), tDeux=mr('deux'), tTrois=mr('trois'), tQuatre=mr('quatre'), tBarreR=mr('barre'), tQuatreR2=mr('quatre',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSportC=mc('sport'), tDis=mc('Dis-le');
  const finTitre=tCopains0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const SP=['foot','judo','natation'], VALS=[6,4,3], COULS=['#69db7c','#ffd43b','#74c0fc'];
  /* les bâtons : une ligne par sport, à gauche */
  function carnet(c,{lL={},compte=0,z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle='#fffdf3'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(24,160,522,520,20); c.fill(); c.stroke();
    SP.forEach((s,k)=>{ const y=255+k*165, l=lL[k]||0;
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*l})`; c.beginPath(); c.roundRect(38,y-74,494,148,14); c.fill(); }
      sportSda12E(c,68,y,30,s); ecrire(c,s,108,y,k===2?50:56,'#1864ab','left');
      batonsSda12E(c,345,y+50,VALS[k],{h:100,e:30,compte:k===1?compte:0,paquets:k!==1}); });
    c.restore(); }
  const icoS=i=>(c,x,y)=>{ sportSda12E(c,x,y+6,28,SP[i]); };
  const D={x0:650,yb:590,pas:75,grad:1,nc:6,vals:VALS,couls:COULS,icones:[0,1,2].map(icoS),noms:SP,lb:84,ecart:28,tn:50,tNom:48};
  const diag=(c,o={})=>diagSda12E(c,{...D,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : ton sport préféré ? le diagramme fini */
      courSda12E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      carnet(c); diag(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,52,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tSportC) etiquetteME(c,`ton sport préféré${NBSP}?`,690,52,54,{z:zoom(T,tSportC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question ; la réponse : 1, 2, 3, 4 bâtons ; la barre du judo monte jusqu'à 4 */
      const enR=T>=r; courSda12E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      let compte=0; if(enR) [tUn,tDeux,tTrois,tQuatre].forEach((t,k)=>{ if(T>=t) compte=k+1; });
      carnet(c,{lL:T>=tJudoQ?{1:1}:{},compte});
      const uJ=enR?entreE(T,tBarreR,tQuatreR2+.2):0;
      const R=diag(c,{u:[1,uJ,1],lueurs:(enR&&T>=tBarreR)||(!enR&&T>=tBarreQ)?[0,1,0]:[],num:enR&&T>=tQuatreR2?{4:1}:{}});
      if(!enR&&T>=tBarreQ) rondNombreE(c,'?',R.bx(1),R.yv(2),56,{z:zoom(T,tBarreQ,.5),coul:ORANGE});
      if(enR&&T>=tQuatre) etiquetteME(c,'4 bâtons',285,52,56,{z:zoom(T,tQuatre,.45),coul:VERT,lueur:1});
      if(enR&&T>=tQuatreR2) etiquetteME(c,`jusqu'à 4`,R.bx(1),52,56,{z:zoom(T,tQuatreR2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : la cour ; mes bâtons ; mon diagramme commencé (pas encore de barre pour le judo) */
    courSda12E(c);
    if(T>=tSport0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tSport0,tSport0+.3))})`; c.fillRect(0,0,1056,720); carnet(c,{z:zoom(T,tSport0-.1,.45)}); }
    if(T>=tSport0) etiquetteME(c,'le sport préféré',285,52,56,{z:zoom(T,tSport0,.45),coul:ROSE});
    if(T>=tDiagramme0) diag(c,{u:[1,0,1],z:zoom(T,tDiagramme0-.2,.45)});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Compte les bâtons'),qd('du judo.'),qd(`Jusqu'où doit monter`),qd(`sa barre${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  const rep=[rd('Un, deux, trois,'),rd(`quatre bâtons${NBSP}:`),rd('la barre monte'),rd(`jusqu'à quatre.`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fff"/>`+
    [1,2,3,4,5,6].map(k=>`<line x1="60" y1="${260-k*36}" x2="310" y2="${260-k*36}" stroke="#d0ebff" stroke-width="3"/>`).join('')+
    `<rect x="80" y="44" width="56" height="216" fill="#69db7c"/><rect x="236" y="152" width="56" height="108" fill="#74c0fc"/>`+
    `<text x="186" y="220" font-family="Segoe UI" font-weight="900" font-size="64" fill="#e8590c" text-anchor="middle">?</text>`+
    `<line x1="60" y1="260" x2="60" y2="20" stroke="#343a40" stroke-width="5"/><line x1="60" y1="260" x2="310" y2="260" stroke="#343a40" stroke-width="5"/></svg>`;
  poserMiniature(outils,q-.3,'Jusqu’où<br>monte la barre&nbsp;?',miniC);
  return { clips,FIN,titre:'Le sport préféré',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['à 2',tq('A'),tq('deux')],['à 5',tq('B'),tq('cinq')],['à 4',tq('C'),tq('quatre')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tQuatreR2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
