/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 09 : « Les papillons du jardin » (micro ce1_donnees_lire_graphique), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-diagramme-short.json.
   Mon diagramme des papillons : lundi 6, mardi 4, mercredi 8 (valeurs non écrites) ; l'axe va de 2 en 2 : 0, 2, 4, 6, 8.
   Combien mercredi ? A 4, B 8, C 6 → B. Réponse : pointillé du haut de la barre jusqu'à l'axe : 8 ; « 4 carreaux » barré, chaque carreau vaut 2.
   Commentaire : combien mardi ? Dessins propres à l'épisode (suffixe Sda9). Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres QUADRILLÉ : x0, yb = l'origine ; pas = la hauteur d'un carreau (px) ; grad = ce que vaut un carreau ; nc = le nombre de carreaux ;
   vals, couls, noms ; u[i] = la barre i monte (0 → 1) ; lueurs[i] ; num[k] éclaire la graduation k ; compte[i] = carreaux numérotés dans la barre i (0 → n) */
function diagSda9E(c,o){ const {x0,yb,pas,grad,nc,vals,couls,noms=[],lb,ecart,u=[],lueurs=[],num={},tn=46,tNom=44,icones=[],compte={},z=1}=o;
  const n=vals.length, xF=x0+ecart+n*(lb+ecart), bx=i=>x0+ecart+i*(lb+ecart)+lb/2, yv=v=>yb-v/grad*pas;
  if(z<=0) return {bx,yv,xF};
  c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(x0-tn*1.9,yb-nc*pas-50,xF-x0+tn*1.9+20,nc*pas+50+tNom*1.6,18); c.fill();
  c.strokeStyle='#d0ebff'; c.lineWidth=3; for(let k=1;k<=nc;k++){ c.beginPath(); c.moveTo(x0,yb-k*pas); c.lineTo(xF,yb-k*pas); c.stroke(); }
  vals.forEach((v,i)=>{ const k=u[i]??1; if(k<=0) return; const h=v/grad*pas*Math.min(1,k), x=bx(i)-lb/2, lu=lueurs[i]||0;
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.5*lu})`; c.beginPath(); c.roundRect(x-12,yb-h-12,lb+24,h+12,14); c.fill(); }
    c.fillStyle=couls[i]; c.strokeStyle=lu>0?'#e67700':'rgba(0,0,0,.45)'; c.lineWidth=lu>0?6:4; c.beginPath(); c.roundRect(x,yb-h,lb,h,[8,8,0,0]); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; for(let j=1;j*pas<h-2;j++){ c.beginPath(); c.moveTo(x+4,yb-j*pas); c.lineTo(x+lb-4,yb-j*pas); c.stroke(); }
    const cp=compte[i]||0; for(let j=0;j<Math.floor(cp);j++) ecrire(c,String(j+1),bx(i),yb-(j+.5)*pas,pas*.55,'#fff'); });
  c.strokeStyle='#343a40'; c.fillStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(x0,yb-nc*pas-30); c.stroke(); c.beginPath(); c.moveTo(x0,yb-nc*pas-44); c.lineTo(x0-11,yb-nc*pas-24); c.lineTo(x0+11,yb-nc*pas-24); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0,yb); c.lineTo(xF,yb); c.stroke();
  for(let k=0;k<=nc;k++){ const y=yb-k*pas, lu=num[k]||0; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x0-12,y); c.lineTo(x0,y); c.stroke();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45+.4*Math.min(1,lu)})`; c.beginPath(); c.arc(x0-20-tn*.5,y,tn*.72,0,7); c.fill(); }
    ecrire(c,String(k*grad),x0-20,y,tn*(1+.25*Math.min(1,lu)),lu>0?'#c92a2a':'#212529','right'); }
  noms.forEach((nm,i)=>{ if(icones[i]) icones[i](c,bx(i),yb+tNom*.9); else ecrire(c,nm,bx(i),yb+tNom*.85,tNom,'#1864ab'); });
  c.restore(); return {bx,yv,xF}; }
/* Le pointillé de lecture : du haut de la barre (x1, y) tout droit jusqu'à l'axe (x0), tracé de u = 0 à 1 */
function lectureSda9E(c,x1,x0,y,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([14,12]); c.lineCap='butt';
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x0-x1)*u,y); c.stroke(); c.setLineDash([]);
  if(u>=1){ c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+26,y-14); c.lineTo(x0+26,y+14); c.closePath(); c.fill(); } }
/* Une étiquette barrée (le piège) */
function barreSda9E(c,txt,x,y,t,z){ if(z<=0) return; etiquetteME(c,txt,x,y,t,{z,coul:'#868e96'}); c.save(); c.font=`800 ${t*Math.min(1.15,z)}px "Segoe UI"`; const w=c.measureText(txt).width*.6;
  c.strokeStyle='#c92a2a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w,y+t*.35); c.lineTo(x+w,y-t*.35); c.stroke(); c.restore(); }
/* Un papillon (centre x, y ; s = l'échelle, 1 ≈ 80 px) */
function papillonSda9E(c,x,y,s,coul,T=0){ const b=.55+.45*Math.abs(Math.cos(T*6)); c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2;
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*22*b,-12,24*b,20,sx*.4,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(sx*16*b,14,16*b,14,-sx*.4,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(sx*24*b,-14,6*b,0,7); c.fill(); c.fillStyle=coul; }
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,0,5,24,0,0,7); c.fill(); c.strokeStyle='#343a40'; c.beginPath(); c.moveTo(-2,-22); c.lineTo(-10,-36); c.moveTo(2,-22); c.lineTo(10,-36); c.stroke(); c.restore(); }
/* Le jardin en fleurs */
function jardinSda9E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,330,1056,390);
  for(let k=0;k<22;k++){ const x=30+k*48, y=380+(k*97)%300; c.strokeStyle='#2f9e44'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+40); c.lineTo(x,y); c.stroke();
    c.fillStyle=['#f06595','#fcc419','#ff922b','#cc5de8'][k%4]; for(let p=0;p<5;p++){ const a=p*1.257; c.beginPath(); c.arc(x+Math.cos(a)*11,y+Math.sin(a)*11,9,0,7); c.fill(); }
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); } }

FILMS['diagramme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.63,'01-question':12.05,'01b-reponse':7.985,'02-commentaire':6.8,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCompte0=m0('compté'), tPapillons0=m0('papillons'), tAxe0=m0('axe'), tDeux0=m0('deux');
  const mq=(w,n=1)=>mot('01-question',w,n), tMercrediQ=mq('mercredi');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tHautR=mr('haut'), tAxeR=mr("l'axe"), tHuitR=mr('huit'), tQuatreR=mr('Quatre'), tCarreauxR=mr('carreaux'), tChaqueR=mr('chaque'), tDeuxR=mr('deux');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tMardiC=mc('mardi'), tDis=mc('Dis-le');
  const finTitre=tCompte0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const D={x0:210,yb:560,pas:106,grad:2,nc:4,vals:[6,4,8],couls:['#f783ac','#74c0fc','#ffd43b'],noms:['lundi','mardi','mercredi'],lb:170,ecart:66,tn:50,tNom:46};
  const diag=(c,o={})=>diagSda9E(c,{...D,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien mardi ? */
      jardinSda9E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const R=diag(c,{lueurs:T>=tMardiC?[0,1,0]:[]});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,860,90,50,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tMardiC) rondNombreE(c,'?',R.bx(1),R.yv(4)-60,42,{z:zoom(T,tMardiC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question ; la réponse : du haut de la barre jusqu'à l'axe, 8 ; 4 carreaux, mais chaque carreau vaut 2 */
      const enR=T>=r; jardinSda9E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const num={}, compte={}; if(enR&&T>=tHuitR) num[4]=1;
      if(enR&&T>=tQuatreR) compte[2]=Math.min(4,1+(T-tQuatreR)/.18);
      const R=diag(c,{lueurs:enR||T>=tMercrediQ?[0,0,1]:[],num,compte});
      if(!enR&&T>=tMercrediQ) rondNombreE(c,'?',R.bx(2),R.yv(8)-56,42,{z:zoom(T,tMercrediQ,.5),coul:ORANGE});
      if(enR){ lectureSda9E(c,R.bx(2)-D.lb/2,D.x0,R.yv(8),entreE(T,tHautR,tAxeR+.3));
        if(T>=tHuitR) etiquetteME(c,'8 papillons',560,50,48,{z:zoom(T,tHuitR,.45),coul:VERT,lueur:1});
        if(T>=tCarreauxR) barreSda9E(c,'4 carreaux',262,50,42,zoom(T,tCarreauxR,.45));
        if(T>=tDeuxR) etiquetteME(c,'1 carreau = 2',480,172,42,{z:zoom(T,tDeuxR,.45),coul:BLEU,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le jardin et ses papillons ; puis mon diagramme, l'axe de 2 en 2 */
    jardinSda9E(c);
    const vols=[[180,200,'#f783ac'],[420,150,'#74c0fc'],[650,240,'#ffd43b'],[880,160,'#ff922b'],[300,320,'#cc5de8'],[760,330,'#74c0fc']];
    if(T>=tPapillons0-.3) vols.forEach(([x,y,col],i)=>papillonSda9E(c,x+30*Math.sin(T*1.3+i),y+20*Math.sin(T*2+i*2),1.25*zoom(T,tPapillons0-.3+i*.08,.4),col,T+i));
    if(T>=tPapillons0) etiquetteME(c,'les papillons',528,470,56,{z:zoom(T,tPapillons0,.45),coul:ROSE});
    if(T>=tAxe0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tAxe0,tAxe0+.3))})`; c.fillRect(0,0,1056,720);
      const num={}; if(T>=tDeux0-.2) for(let k=0;k<=4;k++) if(T>=tDeux0-.2+k*.15) num[k]=1;
      diag(c,{z:zoom(T,tAxe0-.2,.45),num});
      if(T>=tDeux0) etiquetteME(c,'de 2 en 2',860,80,50,{z:zoom(T,tDeux0,.45),coul:BLEU,lueur:1}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de'),qd(`papillons mercredi${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Du haut de la barre'),rd(`jusqu'à l'axe${NBSP}: huit.`),rd('Quatre carreaux,'),rd('mais chaque carreau'),rd(`vaut deux${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fff"/>`+
    [1,2,3,4].map(k=>`<line x1="70" y1="${250-k*50}" x2="310" y2="${250-k*50}" stroke="#d0ebff" stroke-width="3"/>`).join('')+
    `<rect x="90" y="100" width="55" height="150" fill="#f783ac"/><rect x="165" y="150" width="55" height="100" fill="#74c0fc"/><rect x="240" y="50" width="55" height="200" fill="#ffd43b"/>`+
    `<line x1="70" y1="250" x2="70" y2="30" stroke="#343a40" stroke-width="5"/><line x1="70" y1="250" x2="310" y2="250" stroke="#343a40" stroke-width="5"/>`+
    [0,1,2,3,4].map(k=>`<text x="58" y="${262-k*50}" font-family="Segoe UI" font-weight="800" font-size="32" text-anchor="end">${k*2}</text>`).join('')+
    `<text x="267" y="40" font-family="Segoe UI" font-weight="900" font-size="44" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de papillons&nbsp;?',miniC);
  return { clips,FIN,titre:'Les papillons du jardin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['8',tq('B'),tq('huit')],['6',tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tHuitR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
